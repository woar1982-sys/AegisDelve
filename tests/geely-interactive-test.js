#!/usr/bin/env node
/* 吉利架构页互动实验台：三层联动 + 点击加载 2.5D 拆解 */
const fs = require('fs'), path = require('path');
const { JSDOM } = require('jsdom');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) { pass++; console.log('  ✓ ' + msg); } else { fail++; console.log('  ✗ ' + msg); } }

const dom = new JSDOM(fs.readFileSync(path.join(ROOT, 'web/geely-architecture/index.html'), 'utf8'),
  { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://aegisdelve.com/' });
const d = dom.window.document, W = dom.window;

console.log('== 结构 ==');
ok(!!d.getElementById('lab'), '互动实验台 section #lab 存在');
ok(!!d.getElementById('archLab'), '互动容器 #archLab 存在');
ok(d.querySelectorAll('.lab-tab').length === 5, '五个架构切换按钮，实际 ' + d.querySelectorAll('.lab-tab').length);
ok(d.querySelectorAll('#labCtl input[type=range]').length === 3, '轴距/车长/车高三个滑块');
ok(d.querySelectorAll('.bw').length === 5, '五条架构带宽条');
ok(d.querySelectorAll('#labView svg').length === 1, '初始渲染一张参数化侧视 SVG');
ok(d.querySelectorAll('#labView svg g title').length === 2, '侧视图含两个锁定硬点标记');
ok(d.getElementById('labTitle').textContent.indexOf('CMA') === 0, '默认选中 CMA');
ok(d.getElementById('vWb').textContent.includes('2680–2850'), 'CMA 轴距区间来自公开车型归纳');
ok(d.querySelectorAll('#labTree .tree-b').length === 4, 'CMA 车型衍生树 4 款');
ok(d.querySelectorAll('.bw-b.on').length === 1, '带宽条高亮当前架构');
ok(d.body.textContent.includes('不代表真实工程坐标'), '数据边界声明可见');

console.log('== 切架构联动 ==');
d.querySelectorAll('.lab-tab')[2].click();
ok(d.getElementById('labTitle').textContent.indexOf('SEA / SEA-S') === 0, '切到 SEA');
ok(d.getElementById('labMeta').textContent.includes('900V'), 'SEA 官方口径同步更新');
ok(d.getElementById('vWb').textContent.includes('2650–3200'), 'SEA 轴距区间同步');
ok(d.querySelectorAll('#labTree .tree-b').length === 4, 'SEA 车型树更新');
ok(d.querySelectorAll('.lab-tab.on').length === 1 && d.querySelectorAll('.lab-tab.on')[0].dataset.i === '2', '切换按钮状态唯一');
ok(d.querySelectorAll('.bw-b.on').length === 1, '带宽高亮跟随切换');
const seaText = d.querySelector('#labView svg').textContent;
ok(seaText.includes('轴距 2930 mm') && seaText.includes('车长 4760 mm'), '侧视尺寸随架构更新');

console.log('== 滑块与车型回灌 ==');
const sWb = d.getElementById('sWb');
sWb.value = 3200; sWb.dispatchEvent(new W.Event('input', { bubbles: true }));
ok(d.querySelector('#labView svg').textContent.includes('轴距 3200 mm'), '拖滑块实时重绘轴距标注');
ok(d.getElementById('vWb').textContent.startsWith('3200'), '滑块数值显示同步');
d.querySelectorAll('#labTree .tree-b')[3].click();
ok(d.getElementById('vWb').textContent.startsWith('3200') && d.getElementById('vLn').textContent.startsWith('5209'), '点极氪 009 回灌轴距与车长');
ok(d.querySelectorAll('.tree-b.on').length === 1, '车型选中态唯一');

console.log('== 3D 爆炸拆解（点击后加载） ==');
ok(d.getElementById('isoBox').innerHTML === '', '初始不生成 3D 内容');
ok(d.getElementById('isoBox').className === 'iso-box', '初始为隐藏态');
ok(d.getElementById('isoBtn').textContent.includes('极氪 7X'), '按钮标明极氪 7X 原型');
d.getElementById('isoBtn').click();
ok(d.getElementById('isoBox').className.indexOf('on') >= 0, '点击后展开');
ok(d.querySelectorAll('#isoList li').length === 3, '生成三层说明列表');
ok(d.getElementById('isoStage') !== null, '生成 3D 舞台容器');
ok(d.getElementById('isoLoading').textContent.includes('three.js'), '显示加载状态');
ok(d.querySelectorAll('#isoBox .iso-tools button').length === 3, '提供爆炸/旋转/复位三个控件');
ok(d.querySelector('#isoBox .iso-src').textContent.includes('4800'), '标注官方尺寸来源');
d.querySelector('#isoList li[data-l="1"]').click();
ok(d.querySelectorAll('#isoList li.on').length === 1, '层选中态唯一');
ok(d.querySelector('#isoList li[data-l="1"]').className === 'on', '点击的电池层高亮');
ok(d.getElementById('isoExplode').textContent === '合拢', '爆炸控件初始为合拢按钮');
d.getElementById('isoExplode').click();
ok(d.getElementById('isoExplode').textContent === '展开爆炸', '点击后切换为展开状态');
d.getElementById('isoSpin').click();
ok(d.getElementById('isoSpin').className === 'on', '自动旋转按钮可切换');
d.getElementById('isoBtn').click();
ok(d.getElementById('isoBox').className === 'iso-box', '再次点击收起');
ok(d.getElementById('isoBtn').textContent.includes('展开 3D'), '收起后按钮文案复位');

console.log('== 3D 引擎文件 ==');
const eng = fs.readFileSync(path.join(ROOT,'web/assets/geely-explode3d.js'),'utf8');
ok(eng.includes('window.GeelyExplode3D'), '3D 引擎暴露全局接口');
ok(eng.includes('buildBody') && eng.includes('buildBattery') && eng.includes('buildEdrive'), '含车身/电池/电驱三层建模函数');
ok(eng.includes('轴距 2900 mm'), '引擎含轴距基准标注');
ok(eng.includes('THREE'), '依赖 three.js');
ok(fs.existsSync(path.join(ROOT,'web/assets/three.r160.min.js')), 'three.js 懒加载资产存在');

console.log('== 视频区未受影响 ==');
ok(d.querySelectorAll('.vgBox').length === 6, '六条视频仍在');
ok(d.body.textContent.includes('引用声明'), '引用声明仍在');

console.log('\n通过 ' + pass + ' / 失败 ' + fail);
process.exit(fail ? 1 : 0);
