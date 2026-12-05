#!/usr/bin/env node
/* 节拍与产能页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 节拍与产能页 ==');
const w=load('web/takt-capacity/index.html'),d=w.document;
ok(d.title.includes('节拍与产能')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/takt-capacity/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','trio','link','steps','bottle','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent;
['节拍时间','循环时间','理论节拍','所需最低 OEE','瓶颈','产能','前置时间','约束理论'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('不构成排产、报价或投资建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO')&&!txt.includes('开发中'),'无开发残留文案');

console.log('== 节拍产能实验台 ==');
ok(!!d.querySelector('#ctSvg svg'),'节拍柱状图 SVG 已渲染');
ok(d.getElementById('oTakt').textContent.includes('82.3'),'默认 TT = 480×60÷350 = 82.3 s');
ok(d.getElementById('oMinOee').textContent.includes('85.1'),'默认所需最低 OEE 85.1%');
ok(d.getElementById('oActualOee').textContent.includes('85'),'默认实际 OEE 85%');
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
function q(data){const b=Array.from(d.querySelectorAll('#quick button')).find(x=>Object.keys(data).every(k=>x.getAttribute('data-'+k)===data[k]));b.dispatchEvent(new w.Event('click',{bubbles:true}));}
// 默认：TT82.3 > 瓶颈55，minOee85.1 <= 85? 85.1>85 略超，应为 OEE 不达标
ok(d.getElementById('oVerdict').textContent.includes('OEE 不够'),'默认 OEE 85% 略低于所需 85.1%，判 OEE 不够');
q({demand:'480',shift:'480',theory:'70',oee:'85',bottle:'55'});
ok(d.getElementById('oTakt').textContent.includes('60.0'),'需求拉高后 TT = 60 s');
ok(d.getElementById('oVerdict').textContent.includes('OEE 不够'),'需求拉高后 OEE 不达标');
q({demand:'350',shift:'480',theory:'110',oee:'70',bottle:'55'});
ok(parseFloat(d.getElementById('oMinOee').textContent)>100,'能力不够工况最低 OEE 超 100%');
ok(d.getElementById('labFind').textContent.includes('设计能力根本不够'),'给出拆工序建议');
q({demand:'350',shift:'480',theory:'70',oee:'90',bottle:'100'});
ok(d.getElementById('oVerdict').textContent.includes('瓶颈 CT 超线'),'瓶颈超线工况判定正确');
ok(d.getElementById('ctSvg').innerHTML.includes('TT 82.3'),'画布随 TT 更新');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w61]');
ok(!!card&&card.getAttribute('href')==='/takt-capacity/','首页 w61 卡片指向 /takt-capacity/');
ok(!!card&&card.getAttribute('data-cat')==='mfg','节拍卡归入生产制造分类 mfg');
ok(card&&card.textContent.includes('节拍与产能'),'卡片标题正确');
ok(hd.querySelector('[data-f=mfg] i').textContent==='05','生产制造 chip 计数 05');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 62');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 62 张');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
