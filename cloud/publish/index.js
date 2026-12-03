/**
 * Aegis Delve 首页内容发布接口（云函数 · HTTP 访问服务）
 *
 * POST /publish
 *   { action: 'auth', pass }                 -> 校验密码
 *   { action: 'save', pass, ver, data }      -> 写入 content.json
 *   { action: 'read' }                       -> 读取当前已发布内容
 *
 * 说明：写入目标是静态托管同一个 COS 桶的 content.json，
 * 页面同源读取该文件即可拿到最新内容，无需重新部署整站。
 */
const COS = require('cos-nodejs-sdk-v5')

const BUCKET = process.env.COS_BUCKET || ''
const REGION = process.env.COS_REGION || 'ap-shanghai'
const SECRET = process.env.EDIT_PASS || ''
const KEY = process.env.CONTENT_KEY || 'content.json'
const KEY_DRAFT = process.env.DRAFT_KEY || '_draft/kP4mWq7zX2-draft.json'
const MAX_BYTES = 256 * 1024
const RETENTION = 12 // 历史版本保留份数

const cos = new COS({
  SecretId: process.env.TENCENTCLOUD_SECRETID,
  SecretKey: process.env.TENCENTCLOUD_SECRETKEY,
  SecurityToken: process.env.TENCENTCLOUD_SESSIONTOKEN
})

// CORS 由 CloudBase 网关统一处理（回显 Origin）。
// 注意：函数内不要再返回 Access-Control-* 头，否则网关会合并成 "origin,*" 非法值，
// 导致浏览器拒绝响应（Safari 报 Load failed）。
function reply(code, obj) {
  return {
    statusCode: code,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(obj)
  }
}

function pick(event, name) {
  const h = event.headers || {}
  for (const k of Object.keys(h)) {
    if (k.toLowerCase() === name.toLowerCase()) return h[k]
  }
  return ''
}

function readBody(event) {
  if (!event.body) return ''
  return event.isBase64Encoded
    ? Buffer.from(event.body, 'base64').toString('utf8')
    : String(event.body)
}

function put(key, body) {
  return new Promise((resolve, reject) => {
    cos.putObject(
      {
        Bucket: BUCKET,
        Region: REGION,
        Key: key,
        Body: body,
        ContentType: 'application/json; charset=utf-8',
        CacheControl: 'no-store, no-cache, must-revalidate, max-age=0'
      },
      (err, data) => (err ? reject(err) : resolve(data))
    )
  })
}

function safeEqual(a, b) {
  const x = Buffer.from(String(a || ''), 'utf8')
  const y = Buffer.from(String(b || ''), 'utf8')
  if (x.length !== y.length) return false
  let diff = 0
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i]
  return diff === 0
}

function ts() {
  const d = new Date(Date.now() + 8 * 3600 * 1000)
  const p = n => String(n).padStart(2, '0')
  return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}-${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}`
}

async function handle(event) {
  const method = String(
    event.httpMethod || (event.requestContext && event.requestContext.httpMethod) || 'POST'
  ).toUpperCase()

  if (method === 'OPTIONS') return { statusCode: 204, headers: {}, body: '' }
  if (method !== 'POST') return reply(405, { ok: false, error: '只接受 POST' })

  if (!BUCKET || !SECRET) return reply(500, { ok: false, error: '函数环境变量未配置' })

  let payload
  try {
    payload = JSON.parse(readBody(event) || '{}')
  } catch (e) {
    return reply(400, { ok: false, error: '请求内容不是合法 JSON' })
  }

  const action = payload.action || 'save'

  if (action === 'auth' || action === 'save' || action === 'draft') {
    if (!safeEqual(payload.pass, SECRET)) return reply(403, { ok: false, error: '密码不正确' })
  }

  if (action === 'auth') return reply(200, { ok: true })

  if (action === 'read') {
    const body = await download(KEY)
    if (!body) return reply(200, { ok: true, empty: true })
    return reply(200, { ok: true, content: JSON.parse(body) })
  }

  if (action === 'read-draft') {
    const body = await download(KEY_DRAFT)
    if (!body) return reply(200, { ok: true, empty: true })
    return reply(200, { ok: true, content: JSON.parse(body) })
  }

  // ---- save ----
  const data = payload.data
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return reply(400, { ok: false, error: '缺少要保存的内容' })
  }
  const keys = Object.keys(data)
  if (!keys.length) return reply(400, { ok: false, error: '内容为空' })
  if (keys.length > 400) return reply(400, { ok: false, error: '字段过多' })
  for (const k of keys) {
    if (typeof data[k] !== 'string') return reply(400, { ok: false, error: '字段格式错误: ' + k })
    if (data[k].length > 20000) return reply(400, { ok: false, error: '单段文字过长: ' + k })
  }

  const doc = {
    ver: String(payload.ver || '1'),
    v: Date.now(),
    at: ts(),
    data: data
  }
  const body = JSON.stringify(doc)
  if (Buffer.byteLength(body, 'utf8') > MAX_BYTES) {
    return reply(413, { ok: false, error: '内容过大' })
  }

  try {
    // draft 只写暂存文件（不进 content.json、不留历史版本、不影响访客）
    await put(action === 'draft' ? KEY_DRAFT : KEY, body)
    if (action !== 'draft') {
      // 顺带留一份历史版本，方便回滚
      try {
        await put('history/' + doc.at + '-' + doc.ver + '.json', body)
        await pruneHistory()
      } catch (e) {
        /* 历史版本失败不影响主流程 */
      }
    }
  } catch (e) {
    return reply(500, { ok: false, error: '写入失败: ' + (e.code || e.message || 'unknown') })
  }

  return reply(200, { ok: true, v: doc.v, at: doc.at })
}

function download(key) {
  return new Promise(resolve => {
    cos.getObject(
      { Bucket: BUCKET, Region: REGION, Key: key },
      (err, data) => (err ? resolve('') : resolve(data.Body ? data.Body.toString('utf8') : ''))
    )
  })
}

async function pruneHistory() {
  const list = await new Promise((resolve, reject) => {
    cos.getBucket(
      { Bucket: BUCKET, Region: REGION, Prefix: 'history/' },
      (err, data) => (err ? reject(err) : resolve(data.Contents || []))
    )
  })
  if (list.length <= RETENTION) return
  const sorted = list.sort((a, b) => String(b.Key).localeCompare(String(a.Key)))
  const drop = sorted.slice(RETENTION)
  await Promise.all(
    drop.map(
      it =>
        new Promise(resolve => {
          cos.deleteObject({ Bucket: BUCKET, Region: REGION, Key: it.Key }, () => resolve())
        })
    )
  )
}


/* ---------- 形态一：事件调用（云函数 invoke / API 网关） ---------- */
exports.main = handle

/* ---------- 形态二：Web 函数（SCF Web Function，HTTP 直连） ---------- */
function startServer() {
  const http = require('http')
  const port = Number(process.env.PORT) || 9000
  http
    .createServer((req, res) => {
      let raw = ''
      req.on('data', c => {
        raw += c
        if (raw.length > 1e6) req.destroy()
      })
      req.on('end', async () => {
        let out
        try {
          out = await handle({
            httpMethod: req.method,
            headers: req.headers,
            body: raw,
            isBase64Encoded: false
          })
        } catch (e) {
          out = { statusCode: 500, headers: {}, body: JSON.stringify({ ok: false, error: String(e && e.message) }) }
        }
        res.writeHead(out.statusCode || 200, out.headers || { 'Content-Type': 'application/json; charset=utf-8' })
        res.end(out.body || '')
      })
    })
    .listen(port, '0.0.0.0', () => console.log('publish service listening on ' + port))
}

if (require.main === module) startServer()
