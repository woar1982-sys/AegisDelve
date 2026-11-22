/* 回归：工位点击必须能触发右侧固定图示（指针捕获不能落在 svg 根节点） */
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
function pointer(w, type, target, x, y) {
  const e = new w.Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(e, 'pointerId', { value: 1 });
  Object.defineProperty(e, 'clientX', { value: x });
  Object.defineProperty(e, 'clientY', { value: y });
  target.dispatchEvent(e);
}
function mouseClick(w, target) {
  target.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
}

async function testPage(rel, label, expectFirst) {
  console.log('\n== ' + label + ' ==');
  const { w, doc, errors } = load(rel);
  const cv = doc.getElementById('cv');
  cv.clientWidth = 1000; cv.clientHeight = 600;
  const P = w.__PLANT__, T = w.__TOUR__;
  const fig = doc.getElementById('figB'), panel = doc.getElementById('panel');

  /* 记录指针捕获到底落在谁身上：根 svg = 故障，子元素 = 正常 */
  let rootCap = 0, capEl = null;
  cv.setPointerCapture = function () { rootCap++; };
  [].forEach.call(cv.querySelectorAll('*'), function (n) {
    n.setPointerCapture = function () { capEl = n; };
  });

  const stations = [].slice.call(cv.querySelectorAll('.stn'));
  const g = stations.filter(n => n.textContent.trim().indexOf(expectFirst) === 0)[0] || stations[0];
  const sid = g.textContent.trim();

  /* 1. 真·点击序列：pointerdown → pointerup → click（浏览器把 click 派发给捕获目标） */
  pointer(w, 'pointerdown', g, 400, 300);
  ok(rootCap === 0, 'pointerdown 不再把指针捕获固定在 svg 根节点');
  ok(capEl === g, '捕获目标为真正按下的工位 g（click 可冒泡到监听器）');
  pointer(w, 'pointerup', g, 400, 300);
  mouseClick(w, capEl || g);
  ok(!panel.hidden, '点击工位后解释面板打开');
  ok(doc.getElementById('pTitle').textContent.indexOf(sid) >= 0, '面板标题切到 ' + sid);
  ok(fig.childNodes.length > 0 && !!fig.querySelector('text'), '右侧固定图示 figB 已绘制过程演示');
  ok(doc.getElementById('pBody').textContent.indexOf('右侧固定画布展开') >= 0, '面板提示右侧图示已展开');

  /* 1b. 两页手动点击都按整条产线取景，而不是怼到单个立方体 */
  {
    const line = P.LINES.filter(l => l.st.some(s => s[0] === sid))[0];
    await new Promise(r => setTimeout(r, 520));
    const v = P.getVB();
    /* 按真实绘制范围校验：立方体四角底座 + 工位牌顶 + 路径端点，不能只看工位中心 */
    const dirOf = s => {
      const arr = line.closed ? line.path.concat([line.path[0]]) : line.path;
      let best = null, bd = 1e9;
      arr.slice(0, -1).forEach((a, i) => {
        const b = arr[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1;
        const t = Math.max(0, Math.min(1, ((s[1] - a[0]) * dx + (s[2] - a[1]) * dy) / l2));
        const px = a[0] + dx * t, py = a[1] + dy * t;
        const d = (s[1] - px) ** 2 + (s[2] - py) ** 2;
        if (d < bd) { bd = d; best = [dx, dy, l2]; }
      });
      const L = Math.sqrt(best[2]) || 1;
      return [best[0] / L, best[1] / L];
    };
    const pts = [];
    line.st.forEach(s => {
      const d = dirOf(s), px = -d[1], py = d[0];
      [[1.5, 1.1], [1.5, -1.1], [-1.5, -1.1], [-1.5, 1.1]].forEach(c => {
        const x = s[1] + d[0] * c[0] + px * c[1], y = s[2] + d[1] * c[0] + py * c[1];
        pts.push([(x - y) * 20, (x + y) * 10]);
      });
      pts.push([(s[1] - s[2]) * 20, (s[1] + s[2]) * 10 - 5.2 * 16]);
    });
    (line.closed ? line.path.concat([line.path[0]]) : line.path)
      .forEach(q => pts.push([(q[0] - q[1]) * 20, (q[0] + q[1]) * 10]));
    const inside = pts.every(p => p[0] >= v.x && p[0] <= v.x + v.w && p[1] >= v.y && p[1] <= v.y + v.h);
    ok(inside, '整条产线从首到尾完整入画（含立方体底座与工位牌，无截断）');
    const fullW = label.indexOf('电机') >= 0 ? 1620 : 3020;
    ok(v.w > 300 && v.w < fullW * 0.7,
       '镜头只到产线级，不再放大单工位（viewBox 宽 ' + v.w.toFixed(0) + ' / 全厂 ' + fullW + '）');
    ok(doc.querySelectorAll('.stn.line-focus').length === line.st.length,
       '该线全部工位标签同比放大高亮（' + line.st.length + ' 个）');
    ok(!!doc.querySelector('.line-lbl.line-focus'), '产线名标签同步放大高亮');
  }

  /* 2. 拖拽不应误触工位：移动超过阈值后，随后的 click 被 dragMoved 拦下 */
  P.demoHide(); panel.hidden = true;
  pointer(w, 'pointerdown', g, 400, 300);
  pointer(w, 'pointermove', g, 620, 420);
  pointer(w, 'pointerup', g, 620, 420);
  mouseClick(w, g);
  ok(fig.childNodes.length === 0 && panel.hidden, '拖拽后的 click 被拦截，不误开图示');
  await new Promise(r => setTimeout(r, 70));

  /* 3. 巡游仍按代码路径正常绘制，且点击可随时接管 */
  T.enter(); T.go(1);
  ok(fig.childNodes.length > 0, '巡游第 2 站自动出演示（原路径不受影响）');
  if (label.indexOf('电机') >= 0) {
    await new Promise(r => setTimeout(r, 520));
    ok(P.getVB().w < 420, '巡游仍逐站跟随，取景比手动点选更近（viewBox 宽 ' + P.getVB().w.toFixed(0) + '）');
  }
  T.stop();
  pointer(w, 'pointerdown', g, 400, 300);
  pointer(w, 'pointerup', g, 400, 300);
  mouseClick(w, g);
  ok(!panel.hidden && fig.childNodes.length > 0, '退出巡游后手动点击仍可恢复图示');

  ok(errors.length === 0, '零脚本错误: ' + JSON.stringify(errors.slice(0, 3)));
}

(async function () {
  await testPage('motor-production/index.html', '电机产线页', 'ST1');
  await testPage('engine-plant/index.html', '内燃机产线页', 'B1');
  console.log(fail === 0 ? '\nALL PASS' : '\nFAILED: ' + fail);
  process.exit(fail ? 1 : 0);
})();
