/* 工位工时平衡墙验证：示意CT数据/三虚线/瓶颈标红/平衡率/线体切换/巡游联动 */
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

function testPage(rel, label) {
  console.log('\n== ' + label + ' ==');
  const { w, doc, errors } = load(rel);
  const B = w.__BAL__, T = w.__TOUR__, P = w.__PLANT__;
  ok(!!B && typeof B.stats === 'function', '__BAL__ 钩子存在');
  ok(!!doc.getElementById('balWall'), '工时平衡墙区域存在（页面下方）');
  ok(doc.querySelectorAll('#stage #balWall').length === 0, '平衡墙在布局图之外、页面底部共用区域');

  console.log('[1] 工位数与虚线');
  P.LINES.forEach(l => {
    B.show(l.id, null);
    const st = B.stats(l.id);
    const bars = doc.querySelectorAll('#balSvg rect').length;
    const dash = doc.querySelectorAll('#balSvg line[stroke-dasharray="7,4"]').length;
    ok(bars === l.st.length, l.id + ' 柱数=' + l.st.length + '（实际 ' + bars + '）');
    ok(dash === 3, '  三条虚线（最低/最高/整线节拍）');
    ok(doc.getElementById('balLine').textContent.indexOf(l.name.replace(/^[①②③④⑤]\s*/, '').split(' · ')[0]) >= 0,
       '  标题切到该线: ' + doc.getElementById('balLine').textContent);
  });

  console.log('[2] 数据合理性');
  P.LINES.forEach(l => {
    const st = B.stats(l.id), cts = st.arr.map(x => x.ct);
    ok(cts.every(c => c >= 20 && c <= 65), l.id + ' CT 均在 20~65s 示意区: ' + Math.min(...cts) + '~' + Math.max(...cts));
    ok(st.min === Math.min(...cts) && st.max === Math.max(...cts), '  最低/最高取值正确');
    ok(st.att > st.max && st.att <= Math.ceil(st.max * 1.06), '  整线节拍 ' + st.att + 's 略高于瓶颈 ' + st.max + 's（约5%余量）');
    const rate = cts.reduce((a, b) => a + b, 0) / (st.max * cts.length) * 100;
    ok(Math.abs(st.rate - rate) < .01, '  平衡率 ' + st.rate.toFixed(1) + '% = ΣCT/(瓶颈CT×工位数)');
    ok(st.bn.length >= 1 && st.arr.filter(x => x.ct === st.max).length === st.bn.length,
       '  瓶颈工位 ' + st.bn.join('/') + ' 与实际最高柱一致');
  });

  console.log('[3] 虚线文本标注');
  const st0 = B.stats(P.LINES[0].id);
  B.show(P.LINES[0].id, null);
  const txt = doc.getElementById('balSvg').textContent;
  ok(txt.indexOf('整线节拍 ' + st0.att + 's') >= 0, '标出整线节拍 ' + st0.att + 's');
  ok(txt.indexOf('最高 ' + st0.max + 's') >= 0 && txt.indexOf('瓶颈') >= 0, '标出最高工时与瓶颈');
  ok(txt.indexOf('最低 ' + st0.min + 's') >= 0, '标出最低工时 ' + st0.min + 's');
  ok(doc.getElementById('balRate').textContent.indexOf(st0.rate.toFixed(1)) >= 0, '页头显示平衡率');
  const reds = [...doc.querySelectorAll('#balSvg rect')].filter(r => r.getAttribute('fill') === '#F09595');
  ok(reds.length === st0.bn.length, '瓶颈柱标红（' + reds.length + ' 根）');

  console.log('[4] 导航选线 + 巡游跨线联动');
  const navs = [].slice.call(doc.querySelectorAll('#navbar button'));
  navs[2].dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
  ok(doc.getElementById('balLine').textContent.indexOf(P.LINES[1].name.split(' · ')[0]) >= 0,
     '点导航第二条线 → 平衡墙切到该线');
  T.setScope('all');
  // 依次跳到每条线的首工位，验证平衡墙跟随
  let follow = 0;
  P.LINES.forEach(l => {
    const id = l.st[0][0], k = T.TOUR.findIndex(s => s.id === id);
    if (k < 0) return;
    T.go(k);
    if (doc.getElementById('balLine').textContent.indexOf(l.name.split(' · ')[0]) >= 0) follow++;
  });
  ok(follow === P.LINES.length, '全厂巡游走遍 ' + P.LINES.length + ' 条线，平衡墙逐线跟随（' + follow + '/' + P.LINES.length + '）');
  const someId = P.LINES[1].st[2][0];
  const kk = T.TOUR.findIndex(s => s.id === someId);
  T.go(kk);
  const active = [...doc.querySelectorAll('#balSvg rect')].filter(r => r.getAttribute('stroke-width') === '2');
  ok(active.length === 1, '当前巡游工位柱高亮（1 根）');
  const actTitle = [...doc.querySelectorAll('#balSvg title')].find(t => t.textContent.indexOf(someId + ' ') === 0);
  ok(!!actTitle, '高亮工位为当前站 ' + someId);

  console.log('[5] 自由浏览点工位也联动');
  T.stop();
  const target = P.LINES[P.LINES.length - 1].st[0];
  P.showStation(Object.assign({}, P.LINES[P.LINES.length - 1]), target);
  ok(doc.getElementById('balLine').textContent.indexOf(P.LINES[P.LINES.length - 1].name.split(' · ')[0]) >= 0,
     '自由浏览点末条线工位 → 平衡墙切换');

  ok(errors.length === 0, '零脚本错误: ' + JSON.stringify(errors.slice(0, 3)));
}

testPage('engine-plant/index.html', '内燃机产线页');
testPage('motor-production/index.html', '电机产线页');
console.log('\n结果: ' + (fail === 0 ? '全部通过' : fail + ' 项失败'));
process.exit(fail ? 1 : 0);
