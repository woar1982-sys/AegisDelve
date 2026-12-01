#!/usr/bin/env node
/* 吉利架构页 03a 品牌群 × 架构矩阵：结构 + 点击回灌 + 品牌由来时间 + 五卡 */
const fs = require('fs'), path = require('path');
const { JSDOM } = require('jsdom');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) { pass++; console.log('  ✓ ' + msg); } else { fail++; console.log('  ✗ ' + msg); } }

const dom = new JSDOM(fs.readFileSync(path.join(ROOT, 'web/geely-architecture/index.html'), 'utf8'),
  { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://aegisdelve.com/' });
const d = dom.window.document;

console.log('== 03a 章节结构 ==');
const sec = d.getElementById('bgmx');
ok(!!sec, '03a 章节 #bgmx 存在');
ok(!!sec && sec.querySelector('.sec-h .no').textContent.trim() === '03a', '章节编号为 03a');
ok(!!sec && sec.querySelector('.sec-h h2').textContent.includes('品牌群 × 架构'), '标题含「品牌群 × 架构」');
ok(!!sec && sec.nextElementSibling && sec.nextElementSibling.id === 'rivals', '03a 位于 03 产品矩阵之后、04 竞品之前');
ok(!!sec && sec.previousElementSibling && sec.previousElementSibling.id === 'models', '03a 紧随 #models');
ok(!!d.querySelector('.hd nav a[href="#bgmx"]'), '导航新增「品牌群×架构」入口');

console.log('== 互动矩阵 5×6 ==');
const table = d.getElementById('bgTable');
const body = d.getElementById('bgBody');
ok(!!table && !!body, '矩阵表 #bgTable / #bgBody 存在');
ok(!!table && table.querySelectorAll('thead th').length === 7, '表头 7 列（1 行头 + 6 架构族）');
const heads = Array.from(table.querySelectorAll('thead th:not(.rowhead)')).map(x => x.textContent.trim());
ok(JSON.stringify(heads) === JSON.stringify(['CMA 系','SPA 系','SEA 系','GEA 系','GTA','M.A.P']), '六列架构族顺序正确：' + heads.join('/'));
ok(!!body && body.querySelectorAll('tr').length === 5, '矩阵 5 行品牌群，实际 ' + (body ? body.querySelectorAll('tr').length : 0));
ok(!!body && body.querySelectorAll('tr').length === 5 && Array.from(body.querySelectorAll('tr')).every(tr => tr.querySelectorAll('td').length === 7), '每行 7 格（1 行头 + 6 架构）');
ok(!!body && body.querySelectorAll('.cell:not(.na)').length === 10, '有色格子 10 个，实际 ' + body.querySelectorAll('.cell:not(.na)').length);
ok(!!body && body.querySelectorAll('.cell.na').length === 20, '留白格子 20 个，实际 ' + body.querySelectorAll('.cell.na').length);
ok(!!body && body.querySelectorAll('.cell.main').length === 6, '主力格 6 个（领克 CMA+SPA 双主力），实际 ' + body.querySelectorAll('.cell.main').length);
ok(!!body && body.querySelectorAll('.cell.derived').length === 2, '派生格 2 个，实际 ' + body.querySelectorAll('.cell.derived').length);
ok(!!body && body.querySelectorAll('.cell.except').length === 1, '例外格 1 个（银河 E8），实际 ' + body.querySelectorAll('.cell.except').length);
ok(!!body && body.querySelectorAll('.cell.tech').length === 1, '技术蓝本格 1 个（雷达×SEA），实际 ' + body.querySelectorAll('.cell.tech').length);
ok(!!body && Array.from(body.querySelectorAll('.cell')).every(c => c.getAttribute('role') === 'button' || c.classList.contains('na')), '有色格均可聚焦点击（role=button）');
ok(!!body && Array.from(body.querySelectorAll('.cell:not(.na)')).every(c => c.getAttribute('tabindex') === '0'), '有色格支持键盘（tabindex=0）');

console.log('== 点击回灌 ==');
ok(!!body && body.querySelector('.cell.on') && body.querySelector('.cell.on').dataset.k === 'cnstar|CMA', '默认选中中国星 × CMA');
const detail = d.getElementById('bgDetail');
ok(!!detail && detail.textContent.includes('中国星 × CMA'), '默认详情条显示中国星 × CMA');
const radarCell = body.querySelector('.cell[data-k="radar|MAP"]');
ok(!!radarCell, '雷达 × M.A.P 格子存在');
if (radarCell) {
  radarCell.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));
  ok(!!detail && detail.textContent.includes('雷达 × M.A.P'), '点击后详情条回灌雷达 × M.A.P');
  ok(!!detail && detail.textContent.includes('30300 N·m/deg'), '详情含 M.A.P 扭转刚度参数');
  ok(!!detail && detail.textContent.includes('2.18 亿'), '详情含 2.18 亿收购口径');
  ok(!!body && body.querySelector('.cell.on') && body.querySelector('.cell.on').dataset.k === 'radar|MAP', '选中态转移到雷达格');
}
const galaxySea = body.querySelector('.cell[data-k="galaxy|SEA"]');
ok(!!galaxySea && galaxySea.classList.contains('except'), '银河 × SEA 为例外档');
if (galaxySea) {
  galaxySea.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));
  ok(!!detail && detail.textContent.includes('极氪 SEA ≠ 银河 GEA'), '点击例外格显示名实之辨');
}

console.log('== 五张品牌群卡 ==');
const sets = d.getElementById('bgSets');
ok(!!sets && sets.querySelectorAll('.bgset').length === 5, '五张品牌群卡，实际 ' + (sets ? sets.querySelectorAll('.bgset').length : 0));
const setText = sets ? sets.textContent : '';
['中国星','领克','极氪','银河','雷达 RADAR'].forEach(x => ok(setText.includes(x), '品牌群卡含 ' + x));
ok(setText.includes('87.4 万辆') && setText.includes('87.7 万辆') && setText.includes('28.8 万辆') && setText.includes('19.6 万辆'), '四品牌群销量量级齐全');
ok(setText.includes('CMA 与 SPA 双轨并行'), '领克卡点明双轨');
ok(setText.includes('品牌归中国星，平台不是 CMA'), '雷达卡点明品牌≠平台');

console.log('== 雷达 note 与名实之辨 ==');
const noteSec = sec.querySelector('.note');
ok(!!noteSec && noteSec.textContent.includes('雷达为什么单列'), '雷达单独 note 存在');
ok(!!noteSec && noteSec.textContent.includes('M.A.P 瀚海平台') && noteSec.textContent.includes('不是 CMA'), 'note 写明 M.A.P 且不是 CMA');
ok(!!sec && sec.querySelector('.lead').textContent.includes('品牌归属 ≠ 架构归属'), '章节 lead 点明品牌归属≠架构归属');

console.log('== 四大品牌群由来与明确时间 ==');
const origin = sec.querySelector('.origin');
ok(!!origin, '由来注释块 .origin 存在');
ok(!!origin && origin.querySelector('h3').textContent.includes('四大品牌群是怎么来的'), '注释块标题含「怎么来的」');
const ot = origin ? origin.textContent : '';
const pairs = [
  ['领克','2016-10-20','柏林'],
  ['中国星','2021-07-20','误记'],
  ['极氪','2021-03-23','2021-04-15'],
  ['银河','2023-02-23','非 5 月'],
  ['四大群定型','2026-08-02','台州宣言']
];
pairs.forEach(p => {
  ok(ot.includes(p[0]), '由来表含 ' + p[0]);
  ok(ot.includes(p[1]), p[0] + ' 明确时间 ' + p[1]);
  ok(ot.includes(p[2]), p[0] + ' 由来要点「' + p[2] + '」');
});
ok(!!origin && origin.querySelectorAll('tbody tr').length === 5, '由来表 5 行，实际 ' + origin.querySelectorAll('tbody tr').length);
ok(ot.includes('6 个一级组织'), '注明销售总公司下设 6 个一级组织');
ok(ot.includes('四家品牌销售公司'), '注明四家品牌销售公司');

console.log('== 口径折叠与 03 表 ==');
const fold = d.getElementById('bgSrc');
ok(!!fold && fold.tagName === 'DETAILS' && !fold.hasAttribute('open'), '口径折叠默认关闭');
ok(!!fold && fold.textContent.includes('官方从未发布'), '折叠注明官方无对照表');
ok(!!fold && fold.textContent.includes('电子电气架构'), '折叠区分整车架构与电子电气架构');
const models = d.getElementById('models');
ok(!!models && models.textContent.includes('SEA-M'), '03 表补 SEA-M 行');
ok(!!models && models.textContent.includes('M.A.P 瀚海'), '03 表补 M.A.P 行');
ok(!!models && models.textContent.includes('下一节反过来按品牌群 → 架构组织'), '03 表串接句存在');
ok(!!models && models.querySelector('.lead').innerHTML.includes('<b>'), '串接句加粗强调');

console.log('== 首页 w33 描述 ==');
const home = new JSDOM(fs.readFileSync(path.join(ROOT, 'web/index.html'), 'utf8'), { url: 'https://aegisdelve.com/' }).window.document;
const story = home.querySelector('[data-edit="w33.story"]');
ok(!!story && story.textContent.includes('品牌群×架构维度'), '首页 w33 story 补品牌群维度');
ok(!!story && story.textContent.includes('四大品牌群由来与明确时间'), '首页 w33 story 补由来时间');

console.log('\n合计 ' + pass + ' 通过 / ' + fail + ' 失败');
process.exit(fail ? 1 : 0);
