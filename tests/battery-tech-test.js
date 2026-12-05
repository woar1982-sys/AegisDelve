#!/usr/bin/env node
/* 动力电池专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== 动力电池专题页 ==');
const w=load('web/battery-tech/index.html');
const d=w.document;
ok(d.title.includes('动力电池')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/battery-tech/','canonical 路径为 /battery-tech/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.1','内容版本号 1.1');
['layers','chem','pack','bms','lab','cost','safety','line','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===8,'共 9 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('table.rt').length===5,'共 5 张对照表');
const txt=d.body.textContent;
['电芯','模组','电池包','电池系统','81.2%','769.7','GB 38031—2025','GB/T 43568—2026','SOCE','40500','72%','CTB','CTC'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));

console.log('== 互动实验台 ==');
const svg=d.getElementById('packSvg');
ok(!!svg&&svg.querySelector('svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oDensity').textContent.includes('124'),'默认 LFP×CTP3.0 系统密度 124 Wh/kg');
ok(d.getElementById('oMass').textContent.includes('646'),'默认 80kWh 整包质量 646 kg');
ok(d.getElementById('oRange').textContent.includes('74.3'),'默认同重可装电量 74.3 kWh');
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
sel('selChem','ncm');
ok(d.getElementById('oDensity').textContent.includes('188'),'切三元后系统密度 188 Wh/kg');
sel('selPack','ctm');
ok(d.getElementById('oDensity').textContent.includes('155'),'切 CTM 后系统密度 155 Wh/kg');
ok(d.getElementById('oRepair').textContent.includes('1.0'),'CTM 维修成本指数 1.0');
sel('selPack','ctc');
ok(d.getElementById('oDensity').textContent.includes('200'),'切 CTC 后系统密度 200 Wh/kg');
ok(d.getElementById('oRepair').textContent.includes('3.0'),'CTC 维修成本指数 3.0');
sel('rngCap','120');
ok(d.getElementById('capVal').textContent==='120 kWh','带电量滑块更新为 120 kWh');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w40]');
ok(!!card&&card.getAttribute('href')==='/battery-tech/','首页 w40 卡片指向 /battery-tech/');
ok(!!card&&card.getAttribute('data-cat')==='fuel','电池卡归入动力系统分类 fuel');
ok(card&&card.textContent.includes('动力电池 · 从电芯化学到整车安全'),'卡片标题正确');
ok(hd.querySelector('[data-f=fuel] i').textContent==='09','动力系统 chip 计数 09');
ok(hd.querySelector('#cat-fuel .num').textContent.trim()==='09 ENTRY','动力系统分类带 09 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 52');

console.log('== 成本章 ==');
ok(!!d.querySelector('.hd nav a[href="#cost"]'),'导航含成本章入口');
['108 美元/kWh','84 美元/kWh','59.7','8.5 万元/吨','Greenbushes','刚果','石墨化','M-1','28 万吨'].forEach(t=>ok(txt.includes(t),'成本章正文含 '+t));
ok(!!d.getElementById('liChart')&&!!d.getElementById('liChart').querySelector('svg'),'碳酸锂走势图已渲染');
ok(d.getElementById('liChart').querySelectorAll('polyline').length===1,'走势图含价格折线');
ok(d.getElementById('oCathode').textContent.includes('5.40'),'默认锂价 8.5 万时正极 5.40 万元/吨');
ok(d.getElementById('oCell').textContent.includes('0.380'),'默认电芯成本 0.380 元/Wh');
function clickLi(v){const b=Array.from(d.querySelectorAll('#liQuick button')).find(x=>x.getAttribute('data-li')===v);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
clickLi('20.05');
ok(d.getElementById('liPriceVal').textContent.includes('20.1'),'点击 2026-05 高点切到 20.05 万');
ok(d.getElementById('oDelta').textContent.includes('0.075'),'锂价 20.05 万时电芯 +0.075 元/Wh');
clickLi('5.9');
ok(d.getElementById('oDelta').textContent.includes('-0.017'),'锂价 5.9 万时电芯 -0.017 元/Wh');
sel('rngCap2','100');
ok(d.getElementById('capVal2').textContent==='100 kWh','成本章带电量滑块更新为 100 kWh');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
