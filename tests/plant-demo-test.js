/* engine-plant 页验证：73 工位演示全覆盖 + 场景类型存在 + 点击出浮层 + 零脚本错误 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require(path.join(__dirname, '..', 'node_modules', 'jsdom'));

const html = fs.readFileSync('/Users/aegisopenclaw/Projects/AegisDelve/web/engine-plant/index.html', 'utf8');

const errors = [];
const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  url: 'https://aegisdelve.com/engine-plant/'
});
dom.window.addEventListener('error', e => errors.push(e.message || String(e)));

const w = dom.window, doc = w.document;
const P = w.__PLANT__;
let fail = 0;
const ok = (cond, msg) => { if (cond) { console.log('  ✓ ' + msg); } else { fail++; console.log('  ✗ ' + msg); } };

/* ---------- 1. 页面初始化 ---------- */
console.log('[1] 初始化');
ok(!!P, '__PLANT__ 调试钩子存在');
ok(errors.length === 0, '无脚本错误: ' + JSON.stringify(errors));
ok(doc.querySelectorAll('#navbar button').length === 10, '导航 10 个按钮（全厂+8 线+跟单巡游）');

/* ---------- 2. 工位总数与 DEMO 覆盖 ---------- */
console.log('[2] 全工位覆盖');
const stations = [];
P.LINES.forEach(l => l.st.forEach(s => stations.push({ l, s })));
ok(stations.length === 73, '工位总数 73（实际 ' + stations.length + '）');
const missing = stations.filter(x => !P.DEMO[x.s[0]]).map(x => x.s[0]);
ok(missing.length === 0, 'DEMO 覆盖全部工位（缺: ' + missing.join(',') + '）');
const unknown = Object.keys(P.DEMO).filter(k => !P.SC[P.DEMO[k][0]]);
ok(unknown.length === 0, '所有 DEMO 映射的场景类型都存在于 SC（异常: ' + unknown.join(',') + '）');
const unused = Object.keys(P.DEMO).filter(k => !stations.find(x => x.s[0] === k));
ok(unused.length === 0, 'DEMO 无多余键（多余: ' + unused.join(',') + '）');
const types = {};
stations.forEach(x => { const t = P.DEMO[x.s[0]][0]; types[t] = (types[t] || 0) + 1; });
console.log('  · 场景使用分布:', Object.entries(types).sort((a, b) => b[1] - a[1]).map(e => e[0] + '×' + e[1]).join(' '));

/* ---------- 3. 逐工位 showStation + demoShow（73 个全跑） ---------- */
console.log('[3] 逐工位演示渲染');
let rendered = 0;
stations.forEach(x => {
  try {
    P.showStation(x.l, x.s);
    const gDemo = doc.querySelectorAll('#cv > g').length; // 结构性检查
    if (P.DEMO[x.s[0]] && gDemo > 0) rendered++;
  } catch (e) { errors.push(x.s[0] + ': ' + e.message); }
});
ok(rendered === 73, '73/73 工位演示渲染无异常');
ok(errors.length === 0, '逐工位运行零错误: ' + JSON.stringify(errors.slice(0, 3)));

/* ---------- 4. DOM 点击模拟（含 bubbles 事件委托链） ---------- */
console.log('[4] 点击交互');
const stnEls = doc.querySelectorAll('.stn');
ok(stnEls.length === 73, '场景中 73 个工位牌可点击（实际 ' + stnEls.length + '）');
let clickOk = 0;
stnEls.forEach(el => {
  try {
    el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
    clickOk++;
  } catch (e) { errors.push('click: ' + e.message); }
});
ok(clickOk === 73, '73/73 工位牌点击无异常');
ok(!doc.getElementById('panel').hidden, '点击后面板已展开');
ok(errors.length === 0, '点击零错误');

/* ---------- 5. 关闭浮层 ---------- */
console.log('[5] 关闭');
doc.getElementById('pClose').dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
ok(doc.getElementById('panel').hidden, 'pClose 关闭面板');
P.demoHide();
ok(errors.length === 0, '关闭零错误');

console.log(fail === 0 ? '\nALL PASS' : '\nFAILED: ' + fail);
process.exit(fail === 0 ? 0 : 1);
