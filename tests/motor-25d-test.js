/* motor-production 2.5D 页验证：14 工位演示全覆盖 + 点击 + 决策器 + 零脚本错误 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require(path.join(__dirname, '..', 'node_modules', 'jsdom'));

const html = fs.readFileSync('/Users/aegisopenclaw/Projects/AegisDelve/web/motor-production/index.html', 'utf8');

const errors = [];
const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  url: 'https://aegisdelve.com/motor-production/'
});
dom.window.addEventListener('error', e => errors.push(e.message || String(e)));

const w = dom.window, doc = w.document;
const P = w.__PLANT__;
let fail = 0;
const ok = (cond, msg) => { if (cond) { console.log('  ✓ ' + msg); } else { fail++; console.log('  ✗ ' + msg); } };

/* ---------- 1. 初始化 ---------- */
console.log('[1] 初始化');
ok(!!P, '__PLANT__ 调试钩子存在');
ok(errors.length === 0, '无脚本错误: ' + JSON.stringify(errors));
ok(doc.querySelectorAll('#navbar button').length === 7, '导航 7 个按钮（全厂+5 线+巡游）');
ok(!doc.getElementById('gl'), 'Three.js canvas 已移除');
ok(doc.body.textContent.indexOf('three.js') === -1, '页面不再引用 three.js');

/* ---------- 2. 工位总数与 DEMO 覆盖 ---------- */
console.log('[2] 全工位覆盖');
const stations = [];
P.LINES.forEach(l => l.st.forEach(s => stations.push({ l, s })));
ok(stations.length === 14, '工位总数 14（实际 ' + stations.length + '）');
const missing = stations.filter(x => !P.DEMO[x.s[0]]).map(x => x.s[0]);
ok(missing.length === 0, 'DEMO 覆盖全部工位（缺: ' + missing.join(',') + '）');
const unknown = Object.keys(P.DEMO).filter(k => !P.SC[P.DEMO[k][0]]);
ok(unknown.length === 0, '所有 DEMO 映射场景存在于 SC（异常: ' + unknown.join(',') + '）');
/* 电机专属场景存在 */
['hairpin', 'laser', 'magnet', 'magnetize', 'cast'].forEach(t => ok(!!P.SC[t], '电机专属场景 ' + t + ' 存在'));
/* 核心专业口径 */
const zoneText = JSON.stringify(P.ZONES.rotor.desc);
ok(zoneText.indexOf('5mT') > -1 && zoneText.indexOf('660') > -1, '转子区文案保留无磁区/熔铝温度口径');

/* ---------- 3. 逐工位 showStation + demoShow ---------- */
console.log('[3] 逐工位演示渲染');
let rendered = 0;
stations.forEach(x => {
  try {
    P.showStation(x.l, x.s);
    rendered++;
  } catch (e) { errors.push(x.s[0] + ': ' + e.message); }
});
ok(rendered === 14, '14/14 工位演示渲染无异常');
ok(errors.length === 0, '逐工位运行零错误: ' + JSON.stringify(errors.slice(0, 3)));

/* ---------- 4. DOM 点击模拟 ---------- */
console.log('[4] 点击交互');
const stnEls = doc.querySelectorAll('.stn');
ok(stnEls.length === 14, '场景中 14 个工位牌可点击（实际 ' + stnEls.length + '）');
stnEls.forEach(el => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })));
ok(!doc.getElementById('panel').hidden, '点击后面板已展开');
ok(errors.length === 0, '点击零错误');

/* ---------- 5. 决策器 ---------- */
console.log('[5] 决策器');
ok(doc.getElementById('verdict-head').textContent.indexOf('推荐') > -1, '默认结论：转子分开、定子与总装共线');
const chg = doc.getElementById('chg');
chg.value = 20;
chg.dispatchEvent(new w.Event('input', { bubbles: true }));
ok(doc.getElementById('verdict-stator-tag').textContent === '建议分线', '换型 20 次/月 → 定子建议分线');
chg.value = 2;
chg.dispatchEvent(new w.Event('input', { bubbles: true }));
ok(doc.getElementById('verdict-stator-tag').textContent === '可共线', '换型 2 次/月 → 定子可共线');
ok(errors.length === 0, '决策器零错误');

/* ---------- 6. 下方内容保留 ---------- */
console.log('[6] 内容保留');
ok(doc.querySelectorAll('.proc tbody tr').length === 3, '工艺对照表 3 行');
ok(doc.querySelectorAll('.reason').length === 2, '三条硬证据区块保留');
ok(doc.querySelectorAll('.src li').length >= 5, '资料来源列表保留');

console.log(fail === 0 ? '\nALL PASS' : '\nFAILED: ' + fail);
process.exit(fail === 0 ? 0 : 1);
