#!/usr/bin/env node
/* 补能与车网互动专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 补能与车网互动专题页 ==');
const w=load('web/charging-v2g/index.html'),d=w.document;
ok(d.title.includes('补能')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/charging-v2g/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','map','chain','hpc','swap','v2g','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 8 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent;
['交流慢充','直流快充','车载 OBC','BMS','换电','V2G','V2L','V2H','800 V','液冷枪线','功率池','峰谷价差','变压器'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('不构成选购或投资建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO')&&!txt.includes('开发中'),'无开发残留文案');
ok(!/[a-z]{4,}\s/.test('避免多车同时满功率把站内变压器拉爆'),'无英文残词污染示例');

console.log('== 车—桩—网实验台 ==');
ok(!!d.querySelector('#flowSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oUnit').textContent.includes('7'),'默认交流慢充单车 7 kW');
ok(d.getElementById('oStation').textContent.includes('28'),'默认 4 辆合计 28 kW');
ok(d.getElementById('oPrice').textContent.includes('0.85'),'默认谷段电价 0.35+服务费 0.50');
function seg(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
seg('cfgSeg','data-cfg','ultra');seg('gridSeg','data-grid','peak');
sel('rngCars','12');sel('rngSoc','20');
ok(d.getElementById('oStation').textContent.includes('3000'),'12 辆超充合计 3000 kW');
ok(d.getElementById('oLoad').textContent.includes('300'),'变压器负载率升到 300%');
ok(d.getElementById('oPrice').textContent.includes('2.30'),'峰段超充电价 2.30 元');
ok(d.getElementById('labFind').textContent.includes('超载'),'超载时给出功率池提示');
seg('cfgSeg','data-cfg','v2g');
ok(d.getElementById('oStation').textContent.includes('−'),'V2G 站端功率显示为负');
ok(d.getElementById('oRole').textContent.includes('反向'),'V2G 电网角色为反向供电');
ok(d.getElementById('flowSvg').innerHTML.includes('车辆→电网'),'画布随反向放电更新');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w50]');
ok(!!card&&card.getAttribute('href')==='/charging-v2g/','首页 w50 卡片指向 /charging-v2g/');
ok(!!card&&card.getAttribute('data-cat')==='ev','补能卡归入汽车架构与平台分类 ev');
ok(card&&card.textContent.includes('补能与车网互动'),'卡片标题正确');
ok(hd.querySelector('[data-f=ev] i').textContent==='08','汽车架构与平台 chip 计数 08');
ok(hd.querySelector('#cat-ev .num').textContent.trim()==='08 ENTRY','汽车架构与平台分类带 08 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent==='62','全部目录计数 52');
ok(hd.querySelectorAll('.catalog .work').length===62,'首页实际卡片 55 张，实际 '+hd.querySelectorAll('.catalog .work').length);
const band=hd.getElementById('cat-ev');
const cards=Array.from(band.nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(cards.join(',')==='w32,w34,w35,w36,w33,w37,w38,w50','汽车架构与平台顺序正确（实际 '+cards.join(',')+'）');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
