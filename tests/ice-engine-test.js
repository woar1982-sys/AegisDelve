#!/usr/bin/env node
/* 内燃机页重构后专项测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 内燃机页（新范式重构）==');
const w=load('web/ice-engine/index.html'),d=w.document;
ok(d.title.includes('四冲程')&&d.title.includes('内燃机'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/ice-engine/','canonical 路径正确');
['def','engine','selfcheck','cycle','notes','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('.hd nav a').length===5,'顶部导航 5 个锚点');
const txt=d.body.textContent;
['名实之辨','冲程','行程','缸压','转矩','压缩比','增压比','示功图'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('与相邻专题的边界'),'边界段存在');
ok(txt.includes('传动系统页')&&txt.includes('发动机产线页'),'边界段指向相邻专题');
ok(!txt.includes('待建')&&!txt.includes('TODO'),'无开发残留文案');

console.log('== 解剖台与多缸资产保留 ==');
['phase','pv','torque','disp','flywheel','mcCrank','mcBeat'].forEach(id=>ok(!!d.getElementById(id),'canvas 资产 #'+id+' 保留'));
ok(d.querySelectorAll('.tabbar button').length===2,'单缸/多缸 tab 保留');
ok(!!d.getElementById('tabA')&&!!d.getElementById('tabB'),'tabA/tabB 容器保留');
ok(!!d.getElementById('adVidGrid_ice-engine'),'视频网格保留');

console.log('== 核心互动实验台 ==');
ok(!!d.querySelector('#labSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oOtto').textContent.includes('61.0'),'默认 Otto 效率 61.0%');
ok(d.getElementById('oKnock').textContent.includes('中'),'默认爆震风险为中');
function setr(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
setr('rngEps','13');setr('rngLoad','100');
ok(d.getElementById('oOtto').textContent.includes('64.2'),'压缩比 13 时 Otto 效率 64.2%');
ok(d.getElementById('oKnock').textContent.includes('高'),'高压缩比全负荷爆震风险为高');
ok(d.getElementById('labFind').textContent.includes('退点火提前角'),'结论含标定建议');
d.getElementById('tabBtnB').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tabB').hidden===false&&d.getElementById('tabA').hidden===true,'多缸 tab 切换正常');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
