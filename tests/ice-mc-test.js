/* ice-engine 页功能验证：DOM 桩 + 自检 + 多缸数据校验 */
const fs = require('fs');
const html = fs.readFileSync('/Users/aegisopenclaw/Projects/AegisDelve/web/ice-engine/index.html', 'utf8');

/* ---------- 通用 2D 上下文桩 ---------- */
function ctxStub() {
  return new Proxy({}, {
    get(t, p) {
      if (p === 'canvas') return {};
      return (...a) => undefined;
    },
    set() { return true; }
  });
}
function elStub(id) {
  const listeners = {};
  return {
    id,
    clientWidth: 320, clientHeight: 200, width: 320, height: 200,
    style: {}, dataset: {}, hidden: false, textContent: '', innerHTML: '',
    setAttribute() {}, getAttribute() { return null; },
    querySelector() { return elStub('sub'); },
    classList: { add() {}, remove() {}, toggle() {} },
    addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    _listeners: listeners,
    insertBefore() {}, focus() {},
    getContext: () => ctxStub()
  };
}
const els = {};
global.document = {
  getElementById(id) { return els[id] || (els[id] = elStub(id)); },
  querySelectorAll() { return []; },
  createElementNS() { return elStub('svg'); },
  addEventListener() {},
  body: { fontFamily: 'sans' }
};
global.getComputedStyle = () => ({ fontFamily: 'sans' });
global.window = global;
global.requestAnimationFrame = () => 0;
let errors = [];
global.addEventListener = (ev, fn) => { (global._winL = global._winL || {})[ev] = fn; };

/* ---------- 抽取并执行内联脚本 ---------- */
const re = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g;
let m, i = 0, scripts = [];
while ((m = re.exec(html))) { if (m[1].trim()) scripts.push(m[1]); }
console.log('inline scripts:', scripts.length);

scripts.forEach((code, idx) => {
  try { new Function(code)(); console.log('script', idx + 1, 'OK,', code.length, 'chars'); }
  catch (e) { errors.push(`script ${idx + 1}: ${e.message}`); console.log('script', idx + 1, 'FAIL:', e.message); }
});

/* ---------- 主引擎自检 ---------- */
const ICE = global.window.__ICE__;
if (!ICE) { console.log('FAIL: __ICE__ missing'); process.exit(1); }
const sc = ICE.selfCheck();
console.log('\n=== 数值自检 ===');
sc.items.forEach(it => console.log((it.pass ? 'PASS' : 'FAIL') + ' | ' + it.name + ' | ' + it.detail));
console.log('all pass:', sc.all);

/* 飞轮曲线连续性抽查 */
let jump = 0, prev = ICE.FW.omega(0);
for (let d = 1; d <= 720; d++) { const v = ICE.FW.omega(d); if (Math.abs(v - prev) > 200) jump++; prev = v; }
console.log('flywheel max-jump anomalies:', jump, '| omega(0)=', ICE.FW.omega(0).toFixed(1), 'omega(720)=', ICE.FW.omega(720).toFixed(1), '(应相等)');

/* ---------- 多缸数据校验 ---------- */
const MC = global.window.__MC__;
console.log('\n=== 多缸配置 ===');
let ok = true;
MC.CFGS.forEach(cfg => {
  const offs = cfg.order.map(c => cfg.offs[c]);
  const expect = cfg.order.map((_, k) => k * cfg.interval);
  const offsOk = JSON.stringify(offs) === JSON.stringify(expect);
  const pinDedup = new Set(cfg.order.map(c => ((360 - cfg.offs[c] % 360) % 360).toFixed(0)));
  console.log(`${cfg.id} n=${cfg.n} interval=${cfg.interval}° overlap=${cfg.overlap}° offs=[${offs}] offsOk=${offsOk} distinctPins=${pinDedup.size} verdict=${cfg.verdict.length > 10}`);
  if (!offsOk) ok = false;
});
/* 点火覆盖检验：统计各配置 720° 内断档角度 */
MC.CFGS.forEach(cfg => {
  let idle = 0, dual = 0;
  for (let th = 0; th < 720; th += 1) {
    const firing = cfg.order.filter(c => MC.mod720(th - cfg.offs[c]) < 180);
    if (!firing.length) idle++;
    if (firing.length >= 2) dual++;
  }
  console.log(`${cfg.id}: 断档 ${idle}° / 双缸同做功 ${dual}°（360°/720° 采样）`);
});
/* 曲拐销相位（按缸序，θ=0 时刻）：与页面绘制约定一致 pin=（−o_i) mod 360 */
const expectCrank = {
  L2: [0, 0],
  L3: [0, 120, 240],                 /* 等间距 120° */
  L4: [0, 180, 180, 0],              /* 1&4 同相、2&3 同相 */
  L5: [0, 216, 144, 72, 288],        /* 等间距 72° */
  L6: [0, 240, 120, 120, 240, 0]     /* 1&6、2&5、3&4 两两正对 */
};
MC.CFGS.filter(cfg => expectCrank[cfg.id]).forEach(cfg => {
  const pins = cfg.order.map(() => 0);
  cfg.order.forEach(cyl => { pins[cyl - 1] = (360 - cfg.offs[cyl] % 360) % 360; });
  const okP = JSON.stringify(pins) === JSON.stringify(expectCrank[cfg.id]);
  console.log(`${cfg.id} 曲拐销相位(缸序) [${pins}] 期望 [${expectCrank[cfg.id]}] => ${okP ? 'OK' : 'MISMATCH'}`);
  if (!okP) ok = false;
});
/* PH2ST 映射：θ=o_i 时该缸应在做功(2) */
const stAt = (cfg, cyl, th) => MC.PH2ST[Math.floor(MC.mod720(th - cfg.offs[cyl]) / 180)];
const L4 = MC.CFGS.find(c => c.id === 'L4');
const mapOk = stAt(L4, 1, 0) === 2 && stAt(L4, 3, 180) === 2 && stAt(L4, 4, 360) === 2 && stAt(L4, 2, 540) === 2;
console.log('PH2ST 点火映射（L4 @ 1-3-4-2）:', mapOk ? 'OK' : 'FAIL');
if (!mapOk) ok = false;

console.log('\nerrors:', errors.length, '| config ok:', ok);
process.exit(errors.length || !sc.all || !ok ? 1 : 0);
