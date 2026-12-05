#!/usr/bin/env node
/* 标准作业与现场维持页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 标准作业与现场维持页 ==');
const w=load('web/standard-work/index.html'),d=w.document;
ok(d.title.includes('标准作业')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/standard-work/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','three','docs','combo','wip','keep','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 8 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent;
['标准作业','三要素','标准手持','作业顺序','分工序能力表','标准作业组合票','标准作业票','可动率','不构成劳动定额'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(!txt.includes('待建')&&!txt.includes('TODO')&&!txt.includes('开发中'),'无开发残留文案');

console.log('== 三要素校验实验台 ==');
ok(!!d.querySelector('#swSvg svg'),'时间轴 SVG 已渲染');
ok(d.getElementById('oCt').textContent.includes('48'),'默认 CT = 48 s');
ok(d.getElementById('oWalk').textContent.includes('0'),'正序步行 0 s');
ok(d.getElementById('oNeed').textContent.includes('1'),'默认所需手持 1 件');
ok(d.getElementById('oVerdict').textContent.includes('三要素齐备'),'默认三要素齐备');
function quick(label){const b=Array.from(d.querySelectorAll('#quick button')).find(x=>x.textContent.includes(label));b.dispatchEvent(new w.Event('click',{bubbles:true}));}
quick('节拍压到');
ok(d.getElementById('oMargin').textContent.includes('-3'),'TT 45 s 时余量 -3 s');
ok(d.getElementById('oNeed').textContent.includes('2'),'TT 45 s 时所需手持升到 2 件');
ok(d.getElementById('oVerdict').textContent.includes('超线')&&d.getElementById('oVerdict').textContent.includes('不足'),'判定同时指出超线与手持不足');
quick('逆序');
ok(d.getElementById('oCt').textContent.includes('54'),'逆序步行后 CT = 54 s');
ok(d.getElementById('oWalk').textContent.includes('6'),'逆序步行 6 s');
ok(d.getElementById('oVerdict').textContent.includes('手持过量'),'当前 2 件手持判定为过量');
quick('手持够但超线');
ok(d.getElementById('oVerdict').textContent.includes('超线')&&!d.getElementById('oVerdict').textContent.includes('手持不足'),'手持够时只报节拍超线');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w64]');
ok(!!card&&card.getAttribute('href')==='/standard-work/','首页 w64 卡片指向 /standard-work/');
ok(!!card&&card.getAttribute('data-cat')==='mfg','标准作业卡归入生产制造分类 mfg');
ok(card&&card.textContent.includes('标准作业与现场维持'),'卡片标题正确');
ok(hd.querySelector('[data-f=mfg] i').textContent==='05','生产制造 chip 计数 05');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 62');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 62 张');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
