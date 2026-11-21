/* engine-plant 巡游验证：全厂 73 站 + 范围自适应 + 状态卡 + 播放控制 + 零错误 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require(path.join(__dirname, '..', 'node_modules', 'jsdom'));

const html = fs.readFileSync('/Users/aegisopenclaw/Projects/AegisDelve/web/engine-plant/index.html', 'utf8');
const errors = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://aegisdelve.com/engine-plant/' });
dom.window.addEventListener('error', e => errors.push(e.message || String(e)));

const w = dom.window, doc = w.document;
const T = w.__TOUR__, P = w.__PLANT__;
let fail = 0;
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { fail++; console.log('  ✗ ' + m); } };
const click = id => doc.getElementById(id).dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
const navBtns = () => [].slice.call(doc.querySelectorAll('#navbar button'));

console.log('[1] 初始化');
ok(!!T && !!P, '__TOUR__/__PLANT__ 调试钩子存在');
ok(errors.length === 0, '无脚本错误: ' + JSON.stringify(errors));
ok(!!doc.getElementById('tourNavBtn'), '导航有跟单巡游入口');
ok(navBtns().length === 10, '导航 10 个按钮（全厂+8线+巡游）');
ok(doc.getElementById('tourBar').hidden && !doc.getElementById('tourCard').hidden, '默认不进巡游、状态卡常驻');

console.log('[2] 全厂默认 = 全部 73 站按产线顺序');
const total = P.LINES.reduce((a, l) => a + l.st.length, 0);
ok(T.TOUR.length === total && total === 73, '全厂 ' + T.TOUR.length + ' 站 = 全部工位 73');
const expected = [].concat.apply([], P.LINES.map(l => l.st.map(s => s[0])));
ok(JSON.stringify(T.TOUR.map(s => s.id)) === JSON.stringify(expected), '站点顺序 = 导航栏产线顺序（缸体→缸盖→曲轴→连杆凸轮→主装→缸盖分装→活塞分装→热试）');
ok(T.TOUR[0].id === 'B1' && T.TOUR[T.TOUR.length - 1].id === 'T3', '首站 B1 / 末站 T3');
const ph = {};
T.TOUR.forEach(s => ph[s.ph] = (ph[s.ph] || 0) + 1);
ok(ph['机加'] === 40 && ph['分装'] === 14 && ph['主装'] === 16 && ph['终检'] === 3,
   '分段 机加40 + 分装14 + 主装16 + 终检3: ' + JSON.stringify(ph));
const noDemo = T.TOUR.filter(s => !P.DEMO[s.id]).map(s => s.id);
ok(noDemo.length === 0, '73 站全部附过程演示（缺: ' + noDemo.join(',') + '）');
ok(doc.querySelectorAll('#tourTrack .tb-seg').length === 73, '进度条 73 段');

console.log('[3] 逐站渲染 + 状态卡');
let drawOk = 0;
T.TOUR.forEach((s, i) => {
  try {
    T.go(i);
    const card = doc.getElementById('tcSvg');
    if (card.childNodes.length > 0 && doc.getElementById('tcTitle').textContent.indexOf(s.t) >= 0) drawOk++;
  } catch (e) { errors.push(i + ':' + e.message); }
});
ok(drawOk === 73, '73/73 站状态卡与文案渲染（实际 ' + drawOk + '）');
ok(doc.getElementById('tcCount').textContent === '73/73', '末站计数 73/73');
ok(doc.getElementById('tcParts').textContent.indexOf('合格下线') >= 0, '末站工件状态为合格下线');
ok(errors.length === 0, '逐站零错误: ' + JSON.stringify(errors.slice(0, 3)));

console.log('[4] 状态卡逐步长出零件（全厂整机叙事）');
T.go(0);  const n0 = doc.getElementById('tcSvg').childNodes.length;
T.go(3);  const n3 = doc.getElementById('tcSvg').childNodes.length;
T.go(18); const n18 = doc.getElementById('tcSvg').childNodes.length;
ok(n0 < n3 && n3 < n18, '缸体图示零件数随工序递增: ' + [n0, n3, n18].join('<'));
const m6 = T.TOUR.findIndex(s => s.id === 'M6'), m10 = T.TOUR.findIndex(s => s.id === 'M10');
T.go(m6);
ok(doc.getElementById('tcParts').textContent.indexOf('PA5') >= 0, 'M6 站标注 PA5 分装汇入');
T.go(m10);
ok(doc.getElementById('tcParts').textContent.indexOf('GA8') >= 0, 'M10 站标注 GA8 分装汇入');

console.log('[5] 播放控制');
T.setScope('all');
click('tourNavBtn');
ok(T.state().playing && !doc.getElementById('tourBar').hidden, '点入口进入并播放');
ok(T.state().idx === 0, '从 01 站开始');
click('tourPlay');
ok(!T.state().playing && doc.getElementById('tourPlay').textContent === '▶', '播放键暂停');
click('tourNext');
ok(T.state().idx === 1, '下一站');
click('tourPrev');
ok(T.state().idx === 0, '上一站');
click('tourSpeed'); click('tourSpeed');
ok(T.state().speed === 4 && doc.getElementById('tourSpeed').textContent === '4×', '倍速 1→2→4');
doc.querySelectorAll('#tourTrack .tb-seg')[72].dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
ok(T.state().idx === 72, '进度条跳到 73 站');
click('tourReset');
ok(T.state().idx === 0, '重置回 01 站');

console.log('[6] 与工位/面板联动');
navBtns()[3].dispatchEvent(new w.MouseEvent('click', { bubbles: true })); // 曲轴线
ok(T.scope() === 'crank' && T.TOUR.length === 10, '点曲轴线 → 范围收窄为 10 站');
T.enter();
ok(!T.state().playing || T.state().idx === 0, '进巡游从该线首站开始');
const outStn = [...doc.querySelectorAll('.stn')].find(el => el.textContent.indexOf('B4') >= 0);
outStn.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
ok(T.state().idx === -1 || !T.state().playing, '点范围外工位（B4）后巡游停止/暂停');
T.go(0);
ok(!doc.getElementById('panel').hidden, '巡游定位工位的详情面板展开');
ok(doc.getElementById('pTitle').textContent.indexOf('C1') >= 0, '面板标题为 C1');
T.stop();
ok(doc.getElementById('tourBar').hidden && !doc.getElementById('tourCard').hidden, '退出后控制条隐藏、状态卡常驻');
ok(doc.getElementById('panel').hidden, '退出后面板关闭');
ok(errors.length === 0, '交互零错误: ' + JSON.stringify(errors.slice(0, 3)));

console.log(fail === 0 ? '\nALL PASS' : '\nFAILED: ' + fail);
process.exit(fail === 0 ? 0 : 1);
