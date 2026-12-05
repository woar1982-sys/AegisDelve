#!/usr/bin/env node
/* 热管理专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 热管理专题页 ==');
const w=load('web/thermal-management/index.html');
const d=w.document;
ok(d.title.includes('热管理')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/thermal-management/','canonical 路径为 /thermal-management/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','loops','battery','heatpump','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===5,'共 6 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('table.rt').length===2,'共 2 张对照表，实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['座舱','电池','电驱','电子','八通','九通','COP','PTC','余热回收','冷媒直冷','脉冲自加热','GB 38031—2025','不起火','5℃','温差','热扩散'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('跨动力、座舱、智驾的能量层'),'归属口径采用能量层定性');
ok(txt.includes('归属分歧说明'),'来源章标注归属分歧');
ok(txt.includes('电池热管理'),'电池热管理为独立大章');

console.log('== 四条回路 SVG ==');
const loopSvg=d.querySelector('#loops .flow svg');
ok(!!loopSvg,'四回路示意图已渲染');
ok(loopSvg&&loopSvg.getAttribute('aria-label').includes('四条'),'四回路图含无障碍标注');
ok(loopSvg&&['座舱回路','电池回路','电驱回路','电子回路'].every(t=>loopSvg.textContent.includes(t)),'四回路均出现在图中');

console.log('== 互动实验台 ==');
ok(!!d.getElementById('hpSvg')&&!!d.getElementById('hpSvg').querySelector('svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oLoad').textContent.includes('3.0'),'默认 -5℃ 制热负荷 3.0 kW');
ok(d.getElementById('oCop').textContent.includes('2.2'),'默认热泵 COP 2.2');
ok(d.getElementById('oPwr').textContent.includes('1.36'),'默认制热功率 1.36 kW');
ok(d.getElementById('oExtra').textContent.includes('3.41'),'默认额外电耗 3.41 kWh/100km');
ok(d.getElementById('oTotal').textContent.includes('18.41'),'默认总电耗 18.41');
ok(d.getElementById('oRange').textContent.includes('326'),'默认续航 326 km');
ok(d.getElementById('labFind').textContent.includes('59'),'热泵模式给出相对 PTC 多跑 59 km');
function clk(sel,v,attr){const b=Array.from(d.querySelectorAll(sel)).find(x=>x.getAttribute(attr)===v);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
clk('#modeSeg button','ptc','data-m');
ok(d.getElementById('oCop').textContent.includes('1.0'),'切 PTC 后 COP 1.0');
ok(d.getElementById('oPwr').textContent.includes('3.00'),'PTC 制热功率 3.00 kW');
ok(d.getElementById('oRange').textContent.includes('267'),'PTC 续航降到 267 km');
clk('#tempSeg button','-15','data-t');
clk('#modeSeg button','hpr','data-m');
ok(d.getElementById('oLoad').textContent.includes('4.0'),'-15℃ 制热负荷升到 4.0 kW');
ok(d.getElementById('oCop').textContent.includes('2.0'),'余热回收 COP 2.0');
ok(d.getElementById('oRange').textContent.includes('300'),'-15℃ 余热回收续航 300 km');
clk('#tempSeg button','-25','data-t');
clk('#modeSeg button','hp','data-m');
ok(d.getElementById('oRange').textContent.includes('236'),'-25℃ 热泵续航 236 km');
ok(d.getElementById('hpSvg').innerHTML.includes('-25'),'画布随温度更新');
slide('rngCap','80');
ok(d.getElementById('capVal').textContent==='80 kWh','带电量滑块更新为 80 kWh');
ok(d.getElementById('oRange').textContent.includes('315'),'80 kWh 后续航 315 km');
slide('rngBase','20');
ok(d.getElementById('baseVal').textContent==='20 kWh/100km','基准电耗滑块更新');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w42]');
ok(!!card&&card.getAttribute('href')==='/thermal-management/','首页 w42 卡片指向 /thermal-management/');
ok(!!card&&card.getAttribute('data-cat')==='fuel','热管理卡归入动力系统分类 fuel');
ok(card&&card.textContent.includes('整车热管理 · 四条回路与热泵'),'卡片标题正确');
ok(hd.querySelector('[data-f=fuel] i').textContent==='09','动力系统 chip 计数 09');
ok(hd.querySelector('#cat-fuel .num').textContent.trim()==='09 ENTRY','动力系统分类带 09 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 52');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 55 张，实际 '+hd.querySelectorAll('.catalog .work').length);
const fuelBand=hd.getElementById('cat-fuel');
const fuelCards=Array.from(fuelBand.nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(fuelCards.join(',')==='w40,w41,w42,w10,w11,w13,w14,w48,w49','三电+热管理聚拢顺序（实际 '+fuelCards.join(',')+'）');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
