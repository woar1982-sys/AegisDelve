#!/usr/bin/env node
/* 标准工时与作业测定页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 标准工时与作业测定页 ==');
const w=load('web/standard-time/index.html'),d=w.document;
ok(d.title.includes('标准工时')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/standard-time/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','compose','stopwatch','sampling','pts','ethic','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 8 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent;
['观测时间','正常时间','标准时间','评定系数','宽放率','秒表','工作抽样','MODAPTS','21 MOD','0.129','不偷偷测','不构成劳动定额'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(!txt.includes('待建')&&!txt.includes('TODO')&&!txt.includes('开发中'),'无开发残留文案');

console.log('== 标准工时计算实验台 ==');
ok(!!d.querySelector('#stSvg svg'),'标准时间构成 SVG 已渲染');
ok(d.getElementById('oSt').textContent.includes('15.09'),'默认 ST = 15.09 s');
ok(d.getElementById('oCap').textContent.includes('1908'),'默认日产能 1908 件');
ok(parseFloat(d.getElementById('oNt').textContent)>13&&parseFloat(d.getElementById('oNt').textContent)<13.2,'默认正常时间约 13.13 s');
function quick(label){const b=Array.from(d.querySelectorAll('#quick button')).find(x=>x.textContent.includes(label));b.dispatchEvent(new w.Event('click',{bubbles:true}));}
quick('MOD');
ok(d.getElementById('oNt').textContent.includes('2.71'),'MOD 工况正常时间 2.71 s');
ok(d.getElementById('oSt').textContent.includes('4.92'),'MOD 工况标准时间 4.92 s');
quick('评定偏慢');
ok(d.getElementById('oNt').textContent.includes('10.00'),'评定 80% 时正常时间 10.00 s');
ok(d.getElementById('oSt').textContent.includes('11.50'),'评定 80% 时标准时间 11.50 s');
ok(d.getElementById('labFind').textContent.includes('评定系数低于 95%'),'给出偏慢评定提示');
const rng=d.getElementById('rngAllow');rng.value='30';rng.dispatchEvent(new w.Event('input',{bubbles:true}));
ok(d.getElementById('labFind').textContent.includes('宽放率超过 20%'),'高宽放给出提示');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w63]');
ok(!!card&&card.getAttribute('href')==='/standard-time/','首页 w63 卡片指向 /standard-time/');
ok(!!card&&card.getAttribute('data-cat')==='mfg','标准工时卡归入生产制造分类 mfg');
ok(card&&card.textContent.includes('标准工时与作业测定'),'卡片标题正确');
ok(hd.querySelector('[data-f=mfg] i').textContent==='05','生产制造 chip 计数 05');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 62');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 62 张');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
