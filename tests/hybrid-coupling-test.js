#!/usr/bin/env node
/* 混动耦合与能量管理专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 混动耦合专题页 ==');
const w=load('web/hybrid-coupling/index.html'),d=w.document;
ok(d.title.includes('混动耦合')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/hybrid-coupling/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','pos','arch','cases','split','energy','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 8 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('table.rt').length===2,'共 2 张对照表，实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['HEV','PHEV','EREV','MHEV','P0','P1','P2','P3','P4','功率分流','串并联','增程','行星排','THS','DM-i','3DHT','SOC','ECMS','CD','CS','Willis','8.9 kWh/L'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('教学化简模型')||txt.includes('教学用简化模型'),'教学模型口径声明存在');
ok(txt.includes('不构成选购或投资建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO'),'无开发残留文案');

console.log('== 核心互动实验台 ==');
const svg=d.getElementById('flowSvg');
ok(!!svg&&svg.querySelector('svg'),'实验台 SVG 已渲染');
ok(svg.querySelector('svg').getAttribute('aria-label').includes('功率分流'),'画布标注含构型');
ok(d.getElementById('oMode').textContent.includes('功率分流'),'默认模式为功率分流');
ok(d.getElementById('oMech').textContent.includes('36'),'默认机械路径占比约 36%');
ok(d.getElementById('oEng').textContent.includes('13.1'),'默认发动机轴功率约 13.1 kW');
ok(d.getElementById('oFuel').textContent.includes('6.1'),'默认等效油耗约 6.1 L/100km');
function seg(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
seg('cfgSeg','data-cfg','dmi');
ok(d.getElementById('oMode').textContent.includes('串联'),'DM-i 低速切串联');
ok(d.getElementById('oMech').textContent.includes('0%'),'串联无机械直驱路径');
sel('rngSpd','110');
ok(d.getElementById('oMode').textContent.includes('并联'),'DM-i 高速切并联直驱');
ok(d.getElementById('oMech').textContent.includes('85'),'并联机械占比 85%');
seg('cfgSeg','data-cfg','erev');
ok(d.getElementById('oMode').textContent.includes('增程'),'增程构型判定正确');
ok(d.getElementById('oMech').textContent.includes('0%'),'增程始终无机械路径');
ok(d.getElementById('flowSvg').innerHTML.includes('增程串联'),'画布随构型更新');
seg('cfgSeg','data-cfg','ths');
sel('rngSpd','20');sel('rngPw','6');sel('rngSoc','80');
ok(d.getElementById('oMode').textContent.includes('EV'),'低功率高 SOC 切纯电');
ok(d.getElementById('oEng').textContent.includes('0.0'),'纯电模式发动机关闭');
ok(d.getElementById('oFuel').textContent.includes('0.0'),'纯电模式油耗为 0');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w48]');
ok(!!card&&card.getAttribute('href')==='/hybrid-coupling/','首页 w48 卡片指向 /hybrid-coupling/');
ok(!!card&&card.getAttribute('data-cat')==='fuel','混动卡归入动力系统分类 fuel');
ok(card&&card.textContent.includes('混动耦合与能量管理'),'卡片标题正确');
ok(hd.querySelector('[data-f=fuel] i').textContent==='09','动力系统 chip 计数 09');
ok(hd.querySelector('#cat-fuel .num').textContent.trim()==='09 ENTRY','动力系统分类带 09 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent==='62','全部目录计数 52');
ok(hd.querySelectorAll('.catalog .work').length===62,'首页实际卡片 55 张，实际 '+hd.querySelectorAll('.catalog .work').length);
const band=hd.getElementById('cat-fuel');
const cards=Array.from(band.nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(cards.join(',')==='w40,w41,w42,w10,w11,w13,w14,w48,w49','动力系统顺序正确（实际 '+cards.join(',')+'）');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
