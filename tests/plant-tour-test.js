/* engine-plant 跟单巡游验证：19 站路线 + 状态卡 + 播放控制 + 工位联动 + 零错误 */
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

console.log('[1] 初始化');
ok(!!T && !!P, '__TOUR__/__PLANT__ 调试钩子存在');
ok(errors.length === 0, '无脚本错误: ' + JSON.stringify(errors));
ok(doc.getElementById('tourNavBtn') && doc.getElementById('tourNavBtn').textContent.indexOf('跟单巡游') >= 0, '导航有跟单巡游入口');
ok(doc.querySelectorAll('#navbar button').length === 10, '导航 10 个按钮（全厂+8线+巡游）');
ok(doc.getElementById('tourBar').hidden && !doc.getElementById('tourCard').hidden, '默认不进巡游、手点播放（状态卡常驻）');

console.log('[2] 路线表');
ok(T.TOUR.length === 19, '路线 19 站（实际 ' + T.TOUR.length + '）');
const ph = {};
T.TOUR.forEach(s => ph[s.ph] = (ph[s.ph] || 0) + 1);
ok(ph['机加'] === 6 && ph['主装'] === 11 && ph['终检'] === 2, '分段 6+11+2: ' + JSON.stringify(ph));
const allIds = (() => { const a = []; P.LINES.forEach(l => l.st.forEach(s => a.push(s[0]))); return a; })();
const bad = T.TOUR.filter(s => allIds.indexOf(s.id) < 0).map(s => s.id);
ok(bad.length === 0, '19 站全部对应真实工位（异常: ' + bad.join(',') + '）');
const noDemo = T.TOUR.filter(s => !P.DEMO[s.id]).map(s => s.id);
ok(noDemo.length === 0, '19 站全部附过程演示（缺: ' + noDemo.join(',') + '）');
ok(doc.querySelectorAll('#tourTrack .tb-seg').length === 19, '进度条 19 段');

console.log('[3] 逐站渲染 + 状态卡');
let drawOk = 0;
T.TOUR.forEach((s, i) => {
  try {
    T.go(i);
    const card = doc.getElementById('tcSvg');
    if (card.childNodes.length > 0 && doc.getElementById('tcTitle').textContent.indexOf(s.t) >= 0) drawOk++;
  } catch (e) { errors.push(i + ':' + e.message); }
});
ok(drawOk === 19, '19/19 站状态卡与文案渲染');
ok(doc.getElementById('tcCount').textContent === '19/19', '末站计数 19/19');
ok(doc.getElementById('tcParts').textContent.indexOf('合格下线') >= 0, '末站工件状态为合格下线');
ok(errors.length === 0, '逐站零错误: ' + JSON.stringify(errors.slice(0, 3)));

console.log('[4] 状态卡逐步长出零件');
T.go(0); const n0 = doc.getElementById('tcSvg').childNodes.length;
T.go(3); const n3 = doc.getElementById('tcSvg').childNodes.length;
T.go(18); const n18 = doc.getElementById('tcSvg').childNodes.length;
ok(n0 < n3 && n3 < n18, '缸体图示零件数随工序递增: ' + [n0, n3, n18].join('<'));
T.go(10);
ok(doc.getElementById('tcParts').textContent.indexOf('PA5') >= 0, 'M6 站标注 PA5 分装汇入');
T.go(12);
ok(doc.getElementById('tcParts').textContent.indexOf('GA8') >= 0, 'M10 站标注 GA8 分装汇入');

console.log('[5] 播放控制');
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
doc.querySelectorAll('#tourTrack .tb-seg')[18].dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
ok(T.state().idx === 18, '进度条跳到 19 站');
click('tourReset');
ok(T.state().idx === 0, '重置回 01 站');

console.log('[6] 与工位/面板联动');
click('tourNavBtn');
const stnEls = doc.querySelectorAll('.stn');
stnEls.forEach(el => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })));
ok(T.state().idx === -1 || !T.state().playing, '点路线外工位后巡游停止/暂停');
click('tourPlay');
T.go(10);
ok(!doc.getElementById('panel').hidden, '巡游定位工位的详情面板展开');
ok(doc.getElementById('pTitle').textContent.indexOf('M6') >= 0, '面板标题为 M6');
T.stop();
ok(doc.getElementById('tourBar').hidden && !doc.getElementById('tourCard').hidden, '退出后控制条隐藏、状态卡常驻');
ok(doc.getElementById('panel').hidden, '退出后面板关闭');
ok(errors.length === 0, '交互零错误: ' + JSON.stringify(errors.slice(0, 3)));

console.log(fail === 0 ? '\nALL PASS' : '\nFAILED: ' + fail);
process.exit(fail === 0 ? 0 : 1);
