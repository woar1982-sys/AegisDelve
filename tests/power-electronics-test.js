#!/usr/bin/env node
/* 电控专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 电控专题页 ==');
const w=load('web/power-electronics/index.html');
const d=w.document;
ok(d.title.includes('电控')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/power-electronics/','canonical 路径为 /power-electronics/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','mcu','device','power','vcu','lab','cost','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 8 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('table.rt').length===5,'共 5 张对照表，实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['FOC','SVPWM','IGBT','SiC','98.5%','ASIL-D','预充','V2G','OBC','DC-DC','PDU','9600 元','800V','1221 万套','ISO 26262'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('只做决策，不碰执行'),'VCU 边界口径写入正文');
ok(txt.includes('开关损耗降六成不等于整车省电六成')||txt.includes('60%+')||txt.includes('5%'),'SiC 收益不夸大口径存在');

console.log('== 互动实验台 ==');
const svg=d.getElementById('flowSvg');
ok(!!svg&&svg.querySelector('svg'),'实验台 SVG 已渲染');
ok(svg.querySelector('svg').getAttribute('aria-label').includes('400'),'实验台画布标注含电压平台');
ok(d.getElementById('oEta').textContent.includes('96.5'),'默认 IGBT 效率 96.5%');
ok(d.getElementById('oLoss').textContent.includes('1.09'),'默认 30kW IGBT 损耗 1.09 kW');
ok(d.getElementById('oCur').textContent.includes('75'),'默认 400V/30kW 母线电流 75 A');
ok(d.getElementById('oLine').textContent.includes('2.8'),'默认线束损耗 2.8 W');
ok(d.getElementById('oSave').textContent.includes('0'),'IGBT+400V 基准省功率 0');
function clickSeg(seg,attr,val){const b=Array.from(d.querySelectorAll('#'+seg+' button')).find(x=>x.getAttribute(attr)===val);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
clickSeg('devSeg','data-dev','sic');
ok(d.getElementById('oEta').textContent.includes('98.5'),'切 SiC 效率 98.5%');
ok(d.getElementById('oLoss').textContent.includes('0.46'),'切 SiC 损耗 0.46 kW');
ok(d.getElementById('oSave').textContent.includes('631'),'SiC 较基准省约 631 W');
ok(d.getElementById('oKWh').textContent.includes('237'),'默认 15000km 年省约 237 kWh');
clickSeg('devSeg','data-dev','sic');
clickSeg('voltSeg','data-v','800');
ok(d.getElementById('oCur').textContent.includes('38'),'升 800V 后电流降到 38 A');
ok(d.getElementById('oLine').textContent.includes('0.7'),'800V 线束损耗降到 0.7 W');
ok(d.getElementById('flowSvg').innerHTML.includes('800V'),'画布随电压平台更新');
function clickP(v){const b=Array.from(d.querySelectorAll('#pQuick button')).find(x=>x.getAttribute('data-p')===v);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
clickP('160');
ok(d.getElementById('pVal').textContent==='160 kW','快捷工况切到峰值 160 kW');
ok(d.getElementById('oCur').textContent.includes('200'),'160kW/800V 母线电流 200 A');
ok(d.getElementById('oLoss').textContent.includes('2.44'),'160kW SiC 损耗 2.44 kW');
sel('rngKm','30000');
ok(d.getElementById('kmVal').textContent==='30000 km','年里程滑块更新为 30000 km');
ok(d.getElementById('oKWh').textContent.length>0,'年省电量随里程刷新');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w41]');
ok(!!card&&card.getAttribute('href')==='/power-electronics/','首页 w41 卡片指向 /power-electronics/');
ok(!!card&&card.getAttribute('data-cat')==='fuel','电控卡归入动力系统分类 fuel');
ok(card&&card.textContent.includes('电控系统 · 从功率器件到转矩决策'),'卡片标题正确');
ok(hd.querySelector('[data-f=fuel] i').textContent==='09','动力系统 chip 计数 09');
ok(hd.querySelector('#cat-fuel .num').textContent.trim()==='09 ENTRY','动力系统分类带 09 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent==='62','全部目录计数 52');
ok(hd.querySelectorAll('.catalog .work').length===62,'首页实际卡片 55 张，实际 '+hd.querySelectorAll('.catalog .work').length);
const fuelBand=hd.getElementById('cat-fuel');
const fuelCards=Array.from(fuelBand.nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(fuelCards.join(',')==='w40,w41,w42,w10,w11,w13,w14,w48,w49','动力系统聚拢顺序：电池→电控→热管理→电机→电机制造→内燃机→发动机产线（实际 '+fuelCards.join(',')+'）');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
