/* 真实布局对标 + 90° 正交折角验证
   - 内燃机：江淮 2.0CTI 一字流（机加平行 → 装配 → 热试东移）
   - 电机：零跑四合一（补电控线，四工序同厂区）
   - 所有跨产线虚线连接投影后一律走 H+V 折角（无斜线 L） */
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

console.log('[1] 内燃机页 · 江淮一字流布局');
{
  const { w, doc, errors, html } = load('engine-plant/index.html', 'https://aegisdelve.com/engine-plant/');
  const P = w.__PLANT__;
  ok(!!P, '__PLANT__ 钩子存在');
  ok(errors.length === 0, '加载零脚本错误: ' + JSON.stringify(errors));

  // 机加平行区（4 条线 y=4/13/22/31）+ 主装配 + 热试 + 分装
  const mach = P.LINES.filter(l => l.zone === 'mach');
  ok(mach.length === 4, '机加平行线 4 条（缸盖/缸体/曲轴/连杆凸轮）');
  const ys = mach.map(l => l.path[0][1]).sort((a, b) => a - b);
  ok(JSON.stringify(ys) === '[4,13,22,31]', '机加线平行排布 y=4/13/22/31');
  const testL = P.LINES.filter(l => l.id === 'test')[0];
  ok(!!testL && testL.path[0][0] >= 90, '热试线东移到装配线之后（x≥90）');
  ok(testL.st.every(s => s[2] >= 16 && s[2] <= 20), '热试 3 站同处热试区带');
  const mainL = P.LINES.filter(l => l.id === 'main')[0];
  ok(mainL.path[0][0] < testL.path[0][0], '主装配在热试线西侧（一字流顺序）');

  // 分区底板标签含对标关键词
  const plateTexts = Array.from(doc.querySelectorAll('.zone-lbl text')).map(t => t.textContent).join('|');
  ok(plateTexts.indexOf('机加平行区') >= 0, '分区标注「机加平行区」');
  ok(plateTexts.indexOf('线旁 SPS') >= 0, '分装线标注线旁 SPS 配送');
  ok(html.indexOf('江淮 2.0CTI') >= 0, '副标题/来源标注江淮 2.0CTI 对标');
  ok(w.ZONES && w.ZONES.mach, '机加区文案存在');

  // 90° 折角：gArrow 内 path 的 d 必须为 M..H..V..（无斜线 L）
  const arrows = Array.from(doc.querySelectorAll('#cv path[stroke-dasharray="5,4"]'))
    .filter(p => p.getAttribute('marker-end') === 'url(#ar)');
  ok(arrows.length >= 5, '物流虚线连线 ' + arrows.length + ' 条（≥5）');
  const bad = arrows.map(p => p.getAttribute('d')).filter(d => !/^M[\d.\- ]+H[\d.\- ]+V[\d.\- ]+$/.test(d));
  ok(bad.length === 0, '所有跨产线虚线为 90° 正交折角（无斜线）: ' + JSON.stringify(bad));
}

console.log('[2] 电机页 · 零跑四合一 + 折角');
{
  const { w, doc, errors, html } = load('motor-production/index.html', 'https://aegisdelve.com/motor-production/');
  const P = w.__PLANT__;
  ok(!!P, '__PLANT__ 钩子存在');
  ok(errors.length === 0, '加载零脚本错误: ' + JSON.stringify(errors));

  // 四工序集中：定子 + PMSM + IM + 电控 + 总装 = 5 线（转子两线）
  const ids = P.LINES.map(l => l.id);
  ok(ids.indexOf('ctrl') >= 0 && ids.indexOf('assm') >= 0, '电控线与总装线均存在');
  ok(P.LINES.length === 5, '共 5 条线：定子/PMSM/IM/电控/总装');
  const ctrl = P.LINES.filter(l => l.id === 'ctrl')[0];
  ok(ctrl && ctrl.st.length === 3, '电控线 3 工位（PCBA/灌封/EOL）');
  ok(ctrl.st.every(s => !!P.DEMO[s[0]]), '电控 3 工位均有过程演示');
  ok(w.ZONES.ctrl && w.ZONES.ctrl.desc.indexOf('四合一') >= 0, '电控区文案标注四合一');
  ok(html.indexOf('零跑') >= 0 && html.indexOf('四合一') >= 0, '页面标注零跑四合一来源');

  // 90° 折角
  const arrows = Array.from(doc.querySelectorAll('#cv path[stroke-dasharray="5,4"]'))
    .filter(p => p.getAttribute('marker-end') === 'url(#ar)');
  ok(arrows.length >= 4, '物流虚线连线 ' + arrows.length + ' 条（含电控汇入）');
  const bad = arrows.map(p => p.getAttribute('d')).filter(d => !/^M[\d.\- ]+H[\d.\- ]+V[\d.\- ]+$/.test(d));
  ok(bad.length === 0, '所有跨产线虚线为 90° 正交折角（无斜线）: ' + JSON.stringify(bad));
}

console.log('\n' + (fail === 0 ? 'ALL PASS' : 'FAIL: ' + fail));
process.exit(fail === 0 ? 0 : 1);
