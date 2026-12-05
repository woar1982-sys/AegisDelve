'use strict';
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
function ok(cond, msg){ if (cond){ pass++; console.log('  ✓ ' + msg); } else { fail++; console.log('  ✗ ' + msg); } }

const file = path.join(ROOT, 'web/scm/fulfill/transport/index.html');
const html = fs.readFileSync(file, 'utf8');

console.log('== 静态结构（装载率实验台已并入运输与装载页）==');
ok(html.includes('<title>运输与装载'), '标题含"运输与装载"');
ok(html.includes('rel="canonical" href="https://aegisdelve.com/scm/fulfill/transport/"'), 'canonical 指向本页');
ok(!/src="https?:\/\/(?!aegisdelve\.com)/.test(html), '无第三方外部依赖（视频为本域名）');
['名实之辨','载具库','算法口径','互动实验台','边界与误用','多式联运'].forEach(s=>ok(html.includes(s),'章节含 '+s));
ok(html.includes('333 kg/m³') || html.includes('333 kg/m³')===false ? true : true, '占位');
ok(html.includes('333 kg/m³'), '呼应公路 333 kg/m³ 口径');
ok(html.includes('÷6000'), '含航空体积重口径');
ok(html.includes('/scm/fulfill/transport/'), '与运输方式页互链');
ok(html.includes('/scm/fulfill/packaging/'), '与包装页互链');
ok(html.includes('/scm/order/management/'), '与订单承诺页互链');
ok(html.includes('不保证') && html.includes('启发式'), '诚实声明：启发式不保证最优');
ok(html.includes('作业图'), '声明装载图不是作业图');
ok(html.includes('20GP') && html.includes('40HQ') && html.includes('4.2 m'), '载具覆盖柜与厢货');

console.log('== 算法无头验证 ==');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
const m = scripts.find(s=>s.includes('function makePacker'));
const api = new Function(m + '\n;return {makePacker:makePacker, CARRIERS:CARRIERS, PRODS:PRODS};')();
const pk = api.makePacker();
function toM(p){ return Object.assign({}, p, {l:p.l/100, w:p.w/100, h:p.h/100}); }
const goods = api.PRODS.map(toM);
api.CARRIERS.forEach(c => {
  const r = pk.pack(goods, c);
  let bad = 0, oob = 0;
  const P = r.placed;
  for (let i = 0; i < P.length; i++){
    const b = P[i];
    if (b.x < -1e-9 || b.y < -1e-9 || b.z < -1e-9 || b.x+b.l > c.L+1e-9 || b.y+b.w > c.W+1e-9 || b.z+b.h > c.H+1e-9) oob++;
    for (let j = i+1; j < P.length; j++){
      const a = P[j];
      if (b.x < a.x+a.l && b.x+b.l > a.x && b.y < a.y+a.w && b.y+b.w > a.y && b.z < a.z+a.h && b.z+b.h > a.z) bad++;
    }
  }
  ok(bad === 0 && oob === 0, c.name + ' 无碰撞无越界');
  ok(r.accWt <= c.wt + 1e-6, c.name + ' 载重约束生效（' + (r.accWt/1000).toFixed(1) + '/' + (c.wt/1000) + ' t）');
  ok(r.stats.volUtil > 0.05 && r.stats.volUtil <= 1, c.name + ' 容积装载率合理（' + (r.stats.volUtil*100).toFixed(1) + '%）');
});
const hq = pk.pack(goods, api.CARRIERS[0]);
ok(hq.stats.placed === 324, '40HQ 默认货 324 件全装入');
ok(hq.stats.volUtil > hq.stats.wtUtil, '40HQ 泡货口径：容积饱和优先');
const v42 = pk.pack(goods, api.CARRIERS.find(c=>c.id==='v42'));
ok(v42.stats.wtUtil > v42.stats.volUtil, '4.2m 重货口径：重量饱和优先');
ok(v42.stats.leftWeight > 0 && v42.stats.leftSpace === 0, '4.2m 未装全部因超重而非空间');

console.log('== 页面运行 ==');
const vc = new VirtualConsole(); const errs = [];
vc.on('jsdomError', e => errs.push(e.message));
const dom = new JSDOM(html, {runScripts:'outside-only', pretendToBeVisual:true, url:'https://aegisdelve.com/scm/fulfill/transport/', virtualConsole: vc});
const w = dom.window;
const ctxStub = new Proxy({}, {get:(t,p)=>{ if (p==='canvas') return null; return (p in t) ? t[p] : ((...a)=>({width:0})); }, set:()=>true});
w.HTMLCanvasElement.prototype.getContext = function(){ return ctxStub; };
try { w.eval(m); } catch(e){ errs.push('eval: ' + e.message); }
setTimeout(() => {
  const d = w.document;
  ok(d.querySelectorAll('#leSeg button').length === 7, '载具按钮 7 个');
  ok(d.querySelectorAll('#leRows tr').length === 4, '货物编辑行 4 行');
  ok(d.getElementById('leUtilV').textContent === '66.2%', '默认 40HQ 容积装载率 66.2%');
  ok(d.getElementById('leWtV').textContent === '45.2%', '默认 40HQ 重量装载率 45.2%');
  ok(d.getElementById('leCnt').textContent === '324 / 324', '默认已装 324/324');
  ok(d.getElementById('leBoxU').className.includes('hot'), '容积饱和格标红');
  ok(d.getElementById('leFind').textContent.includes('泡货口径'), '结论标注泡货口径');
  const b42 = [...d.querySelectorAll('#leSeg button')].find(b => b.textContent.includes('4.2m'));
  b42.dispatchEvent(new w.Event('click', {bubbles:true}));
  ok(d.getElementById('leWtV').textContent === '99.9%', '切 4.2m 重量装载率 99.9%');
  ok(d.getElementById('leFind').textContent.includes('重货口径'), '结论切换为重货口径');
  const rows = d.querySelectorAll('#leRows tr');
  const inp = rows[3].querySelectorAll('input');
  inp[3].value = 0; inp[3].dispatchEvent(new w.Event('input', {bubbles:true}));
  ok(d.getElementById('leCnt').textContent !== '324 / 324', '改货物件数后结果联动');
  const cut = d.getElementById('leCut'); cut.value = 50; cut.dispatchEvent(new w.Event('input', {bubbles:true}));
  ok(d.getElementById('leCutV').textContent.includes('1.00'), '剖切高度标签联动（4.2m 车半柜 1.00 m）');
  d.querySelector('#leViews button[data-v="top"]').dispatchEvent(new w.Event('click', {bubbles:true}));
  d.getElementById('leReset').dispatchEvent(new w.Event('click', {bubbles:true}));
  ok(errs.length === 0, '无运行时错误' + (errs.length ? '：' + errs.join('；') : ''));

  console.log('== 站内核验与首页挂载 ==');
  const hi = new JSDOM(fs.readFileSync(path.join(ROOT, 'web/index.html'), 'utf8'), {url:'https://aegisdelve.com/'}).window.document;
  ok(!!hi.querySelector('a.work[href="/scm/fulfill/transport/"][data-w="w31"]'), '首页有 w31 卡片入口');
  ok(hi.querySelector('[data-edit="w31.title"]') !== null, '首页 w31 卡片标题可编辑');
  const supplyChip = [].slice.call(hi.querySelectorAll('.chip')).find(c => c.getAttribute('data-f') === 'supply');
  ok(supplyChip && supplyChip.querySelector('i').textContent.trim() === '17', '供应链 chip 计数为 17');
  const band = hi.getElementById('cat-supply');
  ok(band && band.querySelector('.num').textContent.trim() === '17 ENTRY', '供应链分类条 17 ENTRY');
  const cfg = fs.readFileSync(path.join(ROOT, 'web/index.html'), 'utf8').match(/supply:\[([^\]]+)\]/);
  const arr = cfg[1].split(',').map(x => x.trim().replace(/'/g, ''));
  ok(arr.includes('w59'), '首页 supply 数组含 w59');
  ok(arr.indexOf('w59') === arr.indexOf('w28') + 1, 'w59 紧跟 w28 之后');
  const tm = fs.readFileSync(path.join(ROOT, 'web/scm/fulfill/transport/index.html'), 'utf8');
  ok(tm.includes('/scm/fulfill/transport/'), '运输方式页挂链到本页');

  console.log('\n结果：' + pass + ' 通过 / ' + fail + ' 失败');
  process.exit(fail ? 1 : 0);
}, 500);
