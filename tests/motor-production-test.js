#!/usr/bin/env node
/* 电机产线页重构后专项测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 电机产线页（新范式重构）==');
const w=load('web/motor-production/index.html'),d=w.document;
ok(d.title.includes('产线')&&d.title.includes('电机'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/motor-production/','canonical 路径正确');
['def','layout-sec','proc','decide','evidence','balWall','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('.hd nav a').length===6,'顶部导航 6 个锚点');
const txt=d.body.textContent;
['名实之辨','共线','并线','四合一','换型','ATT'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('与相邻专题的边界'),'边界段存在');
ok(txt.includes('电机页')&&txt.includes('发动机产线页'),'边界段指向相邻专题');
ok(!txt.includes('待建')&&!txt.includes('TODO'),'无开发残留文案');

console.log('== 2.5D 产线资产保留 ==');
['cv','tcSvg','figB','balSvg'].forEach(id=>ok(!!d.getElementById(id),'绘图资产 #'+id+' 保留'));
ok(d.querySelectorAll('#navbar button').length>=5,'动态产线切换导航保留');
ok(!!d.getElementById('adVidGrid_motor-production'),'视频网格保留');

console.log('== 核心互动实验台 ==');
ok(d.getElementById('verdict-head').textContent.includes('转子分开'),'默认结论为转子分开');
function setr(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
setr('vol','5000');setr('chg','25');
ok(d.getElementById('verdict-head').textContent.includes('专线'),'小批量高换型切到专线结论');
ok(d.getElementById('verdict-stator-tag').textContent.includes('分线'),'定子线判定随参数更新');
ok(d.getElementById('verdict-rotor').textContent.includes('充磁'),'转子判定保持物理约束口径');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
