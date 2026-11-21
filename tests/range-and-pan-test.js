/* 范围自适应巡游 + 视口平移边界：两页通用验证 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require(path.join(__dirname, '..', 'node_modules', 'jsdom'));
const base = '/Users/aegisopenclaw/Projects/AegisDelve/web/';
let fail = 0;
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { fail++; console.log('  ✗ ' + m); } };
function load(rel) {
  const errors = [];
  const dom = new JSDOM(fs.readFileSync(base + rel, 'utf8'),
    { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://aegisdelve.com/' });
  dom.window.addEventListener('error', e => errors.push(e.message || String(e)));
  return { w: dom.window, doc: dom.window.document, errors };
}
const click = (w, el) => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));

function testPage(rel, label, lineExpect) {
  console.log('\n== ' + label + ' ==');
  const { w, doc, errors } = load(rel);
  const T = w.__TOUR__, P = w.__PLANT__;
  const navs = [].slice.call(doc.querySelectorAll('#navbar button'));

  /* --- 巡游范围 --- */
  console.log('[范围]');
  ok(T.scope() === 'all', '默认范围 = 全厂');
  const total = P.LINES.reduce((a, l) => a + l.st.length, 0);
  ok(T.TOUR.length === total, '全厂巡游覆盖 ' + total + ' 个工位');

  P.LINES.forEach((l, idx) => {
    T.setScope(l.id);
    const ids = T.TOUR.map(s => s.id);
    const want = l.st.map(s => s[0]);
    ok(JSON.stringify(ids) === JSON.stringify(want),
       '选中「' + l.name + '」→ 只巡游该线 ' + want.length + ' 站，顺序一致');
    ok(doc.querySelectorAll('#tourTrack .tb-seg').length === want.length,
       '  进度条段数随范围更新为 ' + want.length);
    ok(T.TOUR.every(s => s.line === l.id), '  每站都归属该线');
    // 状态卡切到该线工件，不再固定显示主工件
    T.go(0);
    const label2 = doc.getElementById('tcLabel').textContent;
    ok(label2.indexOf(l.name.replace(/^[①②③④⑤⑥⑦⑧]\s*/, '').split(' · ')[0]) >= 0,
       '  状态卡标注改用该线工件: ' + label2);
  });

  /* --- 导航点击联动 --- */
  console.log('[导航联动]');
  T.setScope('all');
  const lineBtn = navs[1];
  click(w, lineBtn);
  ok(T.scope() === P.LINES[0].id && T.TOUR.length === P.LINES[0].st.length,
     '点导航产线 → 巡游范围随之切换');
  const allBtn = navs[0];
  click(w, allBtn);
  ok(T.scope() === 'all' && T.TOUR.length === total, '点「全厂」→ 恢复全线巡游');
  // 巡游中点导航：以新范围从头重启
  T.enter(); T.go(3);
  click(w, navs[2]);
  ok(T.state().playing && T.state().idx === 0 && T.scope() === P.LINES[1].id,
     '巡游中切换产线 → 用新范围从第 1 站重启');
  T.stop();

  /* --- 视口平移边界 --- */
  console.log('[视口边界]');
  const C = P.CONTENT, lim = P.limitBox;
  ok(!!C && typeof lim === 'function', '内容包围盒与约束函数可访问');
  const w0 = 1000, h0 = 600;
  const left = lim({ x: -999999, y: -999999, w: w0, h: h0 });
  const right = lim({ x: 999999, y: 999999, w: w0, h: h0 });
  ok(left.x >= C.x0 - w0 && left.x <= C.x1, '向左越界被夹回内容区（x=' + left.x.toFixed(0) + '）');
  ok(right.x <= C.x1 && right.x + right.w >= C.x0, '向右越界被夹回内容区（x=' + right.x.toFixed(0) + '）');
  ok(left.y >= C.y0 - h0 && right.y + right.h <= C.y1 + h0, '纵向同样受约束');
  ok(left.w === w0 && left.h === h0, '约束只改位置、不改缩放（手势缩放已取消）');
  const mid = lim({ x: (C.x0 + C.x1) / 2 - w0 / 2, y: (C.y0 + C.y1) / 2 - h0 / 2, w: w0, h: h0 });
  ok(Math.abs(mid.x - ((C.x0 + C.x1) / 2 - w0 / 2)) < 1, '内容区内的视口不被改动');

  // 真实拖拽：大幅拖出后 viewBox 仍贴着内容
  const cv = doc.getElementById('cv');
  cv.clientWidth = 1000; cv.clientHeight = 600;
  const pe = (type, x, y) => {
    const e = new w.Event(type, { bubbles: true });
    Object.defineProperty(e, 'pointerId', { value: 1 });
    Object.defineProperty(e, 'clientX', { value: x });
    Object.defineProperty(e, 'clientY', { value: y });
    cv.dispatchEvent(e);
  };
  cv.setPointerCapture = function () {};
  pe('pointerdown', 500, 300);
  pe('pointermove', 500 - 99999, 300 - 99999);
  const vb = P.getVB();
  ok(vb.x >= C.x0 - vb.w * .21 && vb.y >= C.y0 - vb.h * .21,
     '实际拖拽到极远处仍不脱离内容（x=' + vb.x.toFixed(0) + ', y=' + vb.y.toFixed(0) + '）');
  // 反向小步拖动立即响应（无死区）
  const xAtEdge = vb.x;
  pe('pointermove', 500 - 99999 + 100, 300 - 99999 + 100);
  ok(P.getVB().x < xAtEdge, '触边后反向小步拖动立即回移，无拖拽死区（Δx=' + (P.getVB().x - xAtEdge).toFixed(0) + '）');
  pe('pointerup', 500, 300);

  ok(errors.length === 0, '零脚本错误: ' + JSON.stringify(errors.slice(0, 3)));
}

testPage('engine-plant/index.html', '内燃机产线页', 8);
testPage('motor-production/index.html', '电机产线页', 5);
console.log('\n结果: ' + (fail === 0 ? '全部通过' : fail + ' 项失败'));
process.exit(fail ? 1 : 0);
