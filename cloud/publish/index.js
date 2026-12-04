/**
 * Aegis Delve 首页内容发布接口（云函数 · HTTP 访问服务）
 *
 * POST /publish
 *   { action: 'auth', pass }                 -> 校验密码
 *   { action: 'save', pass, ver, data }      -> 写入 content.json
 *   { action: 'read' }                       -> 读取当前已发布内容
 *
 * 私人写作台（密码保护，仅自己使用）：
 *   { action: 'note.list', pass }                      -> 笔记清单（不含正文）
 *   { action: 'note.get', pass, id }                   -> 读取单篇 Markdown
 *   { action: 'note.save', pass, id?, title, md }      -> 新建/保存（id 省略则新建）
 *   { action: 'note.delete', pass, id }                -> 删除
 *
 * 访客留言墙（免注册、先审后发）：
 *   { action: 'gbook.submit', nick, text, page, website } -> 匿名提交（进待审）
 *   { action: 'gbook.list' }                 -> 公开读取已通过的留言
 *   { action: 'gbook.count' }                -> 公开：待审条数（仅数字）
 *   { action: 'gbook.pending', pass }        -> 管理员读取待审列表
 *   { action: 'gbook.review', pass, id, decision } -> 审核通过/拒绝/删除
 *
 * 说明：写入目标是静态托管同一个 COS 桶的 content.json，
 * 页面同源读取该文件即可拿到最新内容，无需重新部署整站。
 */
const COS = require('cos-nodejs-sdk-v5')
const crypto = require('crypto')

const BUCKET = process.env.COS_BUCKET || ''
const REGION = process.env.COS_REGION || 'ap-shanghai'
const SECRET = process.env.EDIT_PASS || ''
const KEY = process.env.CONTENT_KEY || 'content.json'
const KEY_DRAFT = process.env.DRAFT_KEY || '_draft/kP4mWq7zX2-draft.json'
const GB_KEY = process.env.GBOOK_KEY || 'guestbook.json'
const MAX_BYTES = 256 * 1024
const RETENTION = 12 // 历史版本保留份数
const GB_MAX = 200 // 留言总条数上限（超出后淘汰最旧的已通过留言）
const GB_LIMIT_MS = 8 * 1000 // 同一 IP 两次提交的最小间隔
// 写作台：正文与索引放在隐藏前缀下，目录名由密码派生，不对外公开、不进静态导航
const NOTE_ROOT = '_notes/' + crypto.createHash('sha256').update('aegis-notes|' + SECRET).digest('hex').slice(0, 20) + '/'
const NOTE_INDEX = NOTE_ROOT + 'index.json'
const NOTE_MAX = 80 // 笔记篇数上限
const NOTE_MD_MAX = 120000 // 单篇 Markdown 字符上限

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

function put(key, body, contentType) {
  return new Promise((resolve, reject) => {
    cos.putObject(
      {
        Bucket: BUCKET,
        Region: REGION,
        Key: key,
        Body: body,
        ContentType: contentType || 'application/json; charset=utf-8',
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

  if (action === 'auth' || action === 'save' || action === 'draft' || action.indexOf('note.') === 0) {
    if (!safeEqual(payload.pass, SECRET)) return reply(403, { ok: false, error: '密码不正确' })
  }

  // 留言墙：管理类 action 需要密码
  if (action === 'gbook.pending' || action === 'gbook.review') {
    if (!safeEqual(payload.pass, SECRET)) return reply(403, { ok: false, error: '密码不正确' })
  }

  if (action === 'auth') return reply(200, { ok: true })

  // ---- 访客留言墙 ----
  if (action.indexOf('gbook.') === 0) return await handleGuestbook(action, payload, event)

  // ---- 私人写作台 ----
  if (action.indexOf('note.') === 0) return await handleNotes(action, payload)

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

/* ==================== 私人写作台 ==================== */
function noteId(id) {
  return /^[A-Za-z0-9_-]{4,40}$/.test(String(id || '')) ? String(id) : ''
}

async function noteLoad() {
  const body = await download(NOTE_INDEX)
  if (!body) return { list: [] }
  try {
    const doc = JSON.parse(body)
    return doc && Array.isArray(doc.list) ? doc : { list: [] }
  } catch (e) {
    return { list: [] }
  }
}

function noteIndex(list) {
  return put(NOTE_INDEX, JSON.stringify({ list: list }))
}

function noteRemove(key) {
  return new Promise(resolve => {
    cos.deleteObject({ Bucket: BUCKET, Region: REGION, Key: key }, () => resolve())
  })
}

async function handleNotes(action, payload) {
  if (action === 'note.list') {
    const doc = await noteLoad()
    const list = doc.list
      .slice()
      .sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0))
      .slice(0, NOTE_MAX)
      .map(n => ({ id: n.id, title: n.title, time: n.time, bytes: n.bytes }))
    return reply(200, { ok: true, notes: list })
  }

  if (action === 'note.get') {
    const id = noteId(payload.id)
    if (!id) return reply(400, { ok: false, error: '笔记编号错误' })
    const md = await download(NOTE_ROOT + id + '.md')
    if (!md) return reply(404, { ok: false, error: '笔记不存在' })
    const doc = await noteLoad()
    const meta = doc.list.find(n => n.id === id) || {}
    return reply(200, { ok: true, id: id, title: meta.title || '未命名', md: md, time: meta.time || '' })
  }

  if (action === 'note.save') {
    const md = String(payload.md == null ? '' : payload.md)
    if (!md.trim()) return reply(400, { ok: false, error: '内容为空' })
    if (md.length > NOTE_MD_MAX) return reply(413, { ok: false, error: '单篇笔记过长' })
    if (Buffer.byteLength(md, 'utf8') > 400 * 1024) return reply(413, { ok: false, error: '单篇笔记过大' })
    let id = noteId(payload.id)
    const title = cleanText(payload.title, 120) || '未命名'
    const doc = await noteLoad()
    const isNew = !id
    if (isNew) {
      if (doc.list.length >= NOTE_MAX) return reply(413, { ok: false, error: '笔记数量已达上限' })
      id = crypto.randomBytes(8).toString('hex')
    }
    try {
      await put(NOTE_ROOT + id + '.md', md, 'text/markdown; charset=utf-8')
    } catch (e) {
      return reply(500, { ok: false, error: '写入失败: ' + (e.code || e.message || 'unknown') })
    }
    const now = Date.now()
    const rest = doc.list.filter(n => n.id !== id)
    rest.push({
      id: id,
      title: title,
      ts: now,
      time: ts(),
      bytes: Buffer.byteLength(md, 'utf8')
    })
    try {
      await noteIndex(rest)
    } catch (e) {
      return reply(500, { ok: false, error: '索引写入失败' })
    }
    return reply(200, { ok: true, id: id, at: ts() })
  }

  if (action === 'note.delete') {
    const id = noteId(payload.id)
    if (!id) return reply(400, { ok: false, error: '笔记编号错误' })
    const doc = await noteLoad()
    if (!doc.list.some(n => n.id === id)) return reply(404, { ok: false, error: '笔记不存在' })
    await noteRemove(NOTE_ROOT + id + '.md')
    await noteIndex(doc.list.filter(n => n.id !== id))
    return reply(200, { ok: true, id: id })
  }

  return reply(400, { ok: false, error: '未知操作' })
}

/* ==================== 访客留言墙 ==================== */

function gbDoc() {
  return { comments: [] }
}

async function gbLoad() {
  const body = await download(GB_KEY)
  if (!body) return gbDoc()
  try {
    const doc = JSON.parse(body)
    return doc && Array.isArray(doc.comments) ? doc : gbDoc()
  } catch (e) {
    return gbDoc()
  }
}

async function gbSave(doc) {
  const body = JSON.stringify(doc)
  if (Buffer.byteLength(body, 'utf8') > MAX_BYTES) throw new Error('留言簿已满')
  await put(GB_KEY, body)
}

function ipOf(event) {
  const raw =
    pick(event, 'x-forwarded-for').split(',')[0].trim() ||
    pick(event, 'x-real-ip') ||
    (event.requestContext && event.requestContext.sourceIp) ||
    ''
  return crypto.createHash('sha256').update(raw + '|' + SECRET).digest('hex').slice(0, 16)
}

function cleanText(s, max) {
  return String(s == null ? '' : s)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

function gbPublic(c) {
  return { id: c.id, nick: c.nick, text: c.text, page: c.page, time: c.time }
}

async function handleGuestbook(action, payload, event) {
  if (action === 'gbook.list') {
    const doc = await gbLoad()
    const list = doc.comments
      .filter(c => c.status === 'approved')
      .sort((a, b) => String(b.time).localeCompare(String(a.time)))
      .slice(0, 100)
      .map(gbPublic)
    return reply(200, { ok: true, comments: list })
  }

  // 公开：只返回待审条数，供首页红点显示（不含任何留言内容/IP）
  if (action === 'gbook.count') {
    const doc = await gbLoad()
    return reply(200, { ok: true, pending: doc.comments.filter(c => c.status === 'pending').length })
  }

  if (action === 'gbook.pending') {
    const doc = await gbLoad()
    const pending = doc.comments.filter(c => c.status === 'pending')
    const rejected = doc.comments.filter(c => c.status === 'rejected')
    return reply(200, {
      ok: true,
      pending: pending.map(gbPublic),
      rejected: rejected.map(gbPublic).slice(0, 20)
    })
  }

  if (action === 'gbook.submit') {
    // honeypot：机器人会填这个隐藏字段，真人看不到
    if (payload.website && String(payload.website).trim()) {
      return reply(200, { ok: true }) // 静默丢弃，不给机器人反馈
    }
    const nick = cleanText(payload.nick || '访客', 24) || '访客'
    const text = cleanText(payload.text, 500)
    if (text.length < 2) return reply(400, { ok: false, error: '留言太短' })
    const page = cleanText(payload.page, 80)
    const ip = ipOf(event)
    const now = Date.now()
    const doc = await gbLoad()

    // 限频：同一 IP 8 秒内只收一条
    const recent = doc.comments.find(c => c.ip === ip && now - c.ts < GB_LIMIT_MS)
    if (recent) return reply(429, { ok: false, error: '提交太频繁，请稍后再试' })

    const id = crypto.createHash('sha256').update(ip + '|' + now + '|' + Math.random()).digest('hex').slice(0, 12)
    doc.comments.push({
      id: id,
      nick: nick,
      text: text,
      page: page,
      ip: ip,
      status: 'pending', // 先审后发
      ts: now,
      time: ts()
    })

    // 超出上限时淘汰最旧的已通过留言
    if (doc.comments.length > GB_MAX) {
      const approved = doc.comments.filter(c => c.status === 'approved')
      if (approved.length > GB_MAX / 2) {
        const dropId = approved.sort((a, b) => a.ts - b.ts)[0].id
        doc.comments = doc.comments.filter(c => c.id !== dropId)
      }
    }

    try {
      await gbSave(doc)
    } catch (e) {
      return reply(500, { ok: false, error: '提交失败，请稍后再试' })
    }
    return reply(200, { ok: true, pending: true })
  }

  if (action === 'gbook.review') {
    const id = cleanText(payload.id, 40)
    const decision = payload.decision // approved | rejected | delete
    if (!id || ['approved', 'rejected', 'delete'].indexOf(decision) < 0) {
      return reply(400, { ok: false, error: '参数错误' })
    }
    const doc = await gbLoad()
    const found = doc.comments.find(c => c.id === id)
    if (!found) return reply(404, { ok: false, error: '留言不存在' })
    if (decision === 'delete') {
      doc.comments = doc.comments.filter(c => c.id !== id)
    } else {
      found.status = decision
    }
    await gbSave(doc)
    return reply(200, { ok: true, id: id, status: decision })
  }

  return reply(400, { ok: false, error: '未知操作' })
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
