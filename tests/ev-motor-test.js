#!/usr/bin/env node
/* 电机页重构后专项测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 电机页（新范式重构）==');
const w=load('web/ev-motor/index.html'),d=w.document;
ok(d.title.includes('永磁同步')&&d.title.includes('感应异步'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/ev-motor/','canonical 路径正确');
['def','scene','compare','combo','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===5,'共 6 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('.hd nav a').length===6,'顶部导航 6 个锚点');
const txt=d.body.textContent;
['名实之辨','同步','异步','弱磁','稀土','转差'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('与相邻专题的边界'),'边界段存在');
ok(txt.includes('传动系统页')&&txt.includes('混动耦合页'),'边界段指向相邻专题');
ok(!txt.includes('待建')&&!txt.includes('TODO'),'无开发残留文案');

console.log('== 3D 与剖面资产保留 ==');
ok(!!d.getElementById('gl'),'Three.js 整车 canvas 保留');
ok(!!d.getElementById('curve'),'效率曲线 canvas 保留');
ok(d.querySelectorAll('.motor-card svg').length>=2,'两种电机剖面 SVG 保留');
ok(!!d.getElementById('adVidGrid_ev-motor'),'视频网格保留');

console.log('== 核心互动实验台 ==');
ok(!!d.querySelector('#labSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oEff').textContent.includes('95'),'默认市区单永磁效率 95%');
ok(d.getElementById('oRare').textContent.includes('1'),'默认稀土用量 1 份');
function seg(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
seg('caseSeg','data-c','high');seg('labFront','data-t','im');seg('labRear','data-t','pmsm');
ok(d.getElementById('oHigh').textContent.includes('94'),'高速工况效率显示 94%');
ok(d.getElementById('oVerdict').textContent.includes('双电机'),'组合判定为双电机');
ok(d.getElementById('oCost').textContent.includes('3.15'),'双电机成本系数 3.15');
ok(d.getElementById('labFind').textContent.includes('前异步巡航断电随动'),'结论随组合更新');
ok(d.getElementById('labSvg').innerHTML.includes('94%'),'画布随工况更新');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
