/* 双栏固定画布 + 电机巡游验证：两页共用引擎改造后的结构 / 固定画布 / 巡游全流程 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require(path.join(__dirname, '..', 'node_modules', 'jsdom'));
const base = '/Users/aegisopenclaw/Projects/AegisDelve/web/';
let fail = 0;
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { fail++; console.log('  ✗ ' + m); } };

function load(rel, url) {
  const html = fs.readFileSync(base + rel, 'utf8');
  const errors = [];
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url });
  dom.window.addEventListener('error', e => errors.push(e.message || String(e)));
  return { w: dom.window, doc: dom.window.document, errors, html };
}

/* ============ 内燃机页 ============ */
console.log('[1] 内燃机页 · 双栏结构');
{
  const { w, doc, errors, html } = load('engine-plant/index.html', 'https://aegisdelve.com/engine-plant/');
  ok(errors.length === 0, '无脚本错误: ' + JSON.stringify(errors));
  ok(!!doc.getElementById('layout'), '#layout 双栏容器存在');
  ok(doc.querySelector('#stage #panel') === null, '面板已移出舞台（不再绝对覆盖）');
  ok(doc.querySelector('#stage #tourCard') === null, '状态卡已移出舞台');
  ok(!!doc.getElementById('figBox') && !!doc.getElementById('figB'), '右侧固定画布 figB 存在');
  ok(doc.getElementById('figB').getAttribute('viewBox') === '0 0 344 242', 'figB 固定 viewBox 344×242');
  ok(!!doc.getElementById('tourCard') && !doc.getElementById('tourCard').hidden, '状态卡常驻（自由浏览可见）');
  ok(html.indexOf('滚轮缩放') === -1, '提示文案不含滚轮缩放');

  console.log('[2] 内燃机页 · 固定画布渲染');
  const P = w.__PLANT__;
  const line = P.LINES.filter(l => l.id === 'blk')[0];
  const st = line.st.find(s => s[0] === 'B4');
  w.showStation(line, st);
  ok(doc.getElementById('figB').childNodes.length > 0, '点工位后 figB 有演示内容');
  ok(doc.getElementById('figB').querySelector('text') !== null, '演示含标题文字');
  const before = doc.getElementById('figB').childNodes.length;
  const st2 = line.st.find(s => s[0] === 'B2');
  w.showStation(line, st2);
  ok(doc.getElementById('figB').childNodes.length > 0, '切换到 B2 后仍有内容');
  ok(doc.getElementById('figB').getAttribute('viewBox') === '0 0 344 242', '切换后 viewBox 不变（画布固定）');
  ok(doc.getElementById('tourCard').textContent.indexOf('B2') >= 0, '自由浏览状态卡更新到 B2');
  ok(doc.getElementById('pTitle').textContent.indexOf('B2') >= 0, '解释面板标题更新到 B2');

  console.log('[3] 内燃机页 · 巡游联动');
  const T = w.__TOUR__;
  ok(T && T.TOUR.length === 73, '内燃机全厂巡游 73 站');
  T.enter();
  T.go(6);
  ok(doc.getElementById('tcCount').textContent === '07/73', '状态卡计数 07/73');
  ok(doc.getElementById('figB').childNodes.length > 0, '巡游站点自动出演示');
  ok(doc.getElementById('tcLabel').textContent.indexOf('跟单') >= 0, '巡游时状态卡标注跟单');
  T.stop();
  ok(doc.getElementById('tourBar').hidden, '退出后控制条隐藏');
  ok(!doc.getElementById('tourCard').hidden, '退出后状态卡仍常驻');
  ok(errors.length === 0, '交互零脚本错误: ' + JSON.stringify(errors));
}

/* ============ 电机页 ============ */
console.log('[4] 电机页 · 双栏结构');
{
  const { w, doc, errors, html } = load('motor-production/index.html', 'https://aegisdelve.com/motor-production/');
  ok(errors.length === 0, '无脚本错误: ' + JSON.stringify(errors));
  ok(!!doc.getElementById('layout') && !!doc.getElementById('figB'), '双栏与固定画布存在');
  ok(doc.querySelector('#stage #panel') === null, '面板已移出舞台');
  ok(doc.getElementById('figB').getAttribute('viewBox') === '0 0 344 242', 'figB 固定 viewBox');

  console.log('[5] 电机页 · 巡游');
  const T = w.__TOUR__;
  ok(!!T && T.TOUR.length === 14, '电机全厂巡游 14 站（实际 ' + (T ? T.TOUR.length : '-') + '）');
  ok(T.TOUR[0].id === 'ST1' && T.TOUR[13].id === 'EC3', '路线：冲片叠压 → 电控 EOL（5 线全覆盖）');
  ok(doc.querySelectorAll('#navbar button').length === 7, '导航 7 按钮（含电控线与巡游）');
  ok(doc.getElementById('tourNavBtn').textContent.indexOf('巡游') >= 0, '导航有巡游入口');
  T.enter();
  ok(!doc.getElementById('tourBar').hidden, '巡游启动后控制条显示');
  ok(doc.getElementById('tcCount').textContent === '01/14', '计数 01/14');
  ok(doc.getElementById('figB').childNodes.length > 0, '首站自动出演示');
  const a1 = T.TOUR.findIndex(s => s.id === 'A1');
  T.go(a1);
  ok(doc.getElementById('pBody').textContent.indexOf('P3') >= 0 || doc.getElementById('tcNote').textContent.indexOf('P3') >= 0, 'A1 站交代 P3/I3 转子汇入');
  ok(doc.getElementById('tcCount').textContent === String(a1 + 1).padStart(2, '0') + '/14', '计数随站点更新');
  const ec3 = T.TOUR.findIndex(s => s.id === 'EC3');
  T.go(ec3);
  ok(doc.getElementById('tcTitle').textContent.indexOf('EOL') >= 0, '末站电控 EOL');
  T.stop();
  ok(doc.getElementById('tourBar').hidden, '退出巡游控制条隐藏');
  ok(!doc.getElementById('tourCard').hidden, '状态卡常驻');
  ok(errors.length === 0, '交互零脚本错误: ' + JSON.stringify(errors));
}

console.log(fail === 0 ? '\nALL PASS' : '\nFAILED: ' + fail);
process.exit(fail === 0 ? 0 : 1);
