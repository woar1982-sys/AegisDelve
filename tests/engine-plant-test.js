#!/usr/bin/env node
/* 发动机产线页重构后专项测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 发动机产线页（新范式重构）==');
const w=load('web/engine-plant/index.html'),d=w.document;
ok(d.title.includes('四缸')&&d.title.includes('生产制造'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/engine-plant/','canonical 路径正确');
['def','layout-sec','process','lab','balWall','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===5,'共 6 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('.hd nav a').length===6,'顶部导航 6 个锚点');
const txt=d.body.textContent;
['名实之辨','机加','装配','一字流','SPS','毛坯','热试'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('与相邻专题的边界'),'边界段存在');
ok(txt.includes('内燃机页')&&txt.includes('电机产线页'),'边界段指向相邻专题');
ok(!txt.includes('待建')&&!txt.includes('TODO'),'无开发残留文案');

console.log('== 2.5D 产线资产保留 ==');
['cv','tcSvg','figB','balSvg'].forEach(id=>ok(!!d.getElementById(id),'绘图资产 #'+id+' 保留'));
ok(d.querySelectorAll('#navbar button').length>=5,'动态产线切换导航保留');
ok(!!d.getElementById('adVidGrid_engine-plant'),'视频网格保留');

console.log('== 核心互动实验台 ==');
ok(!!d.querySelector('#labSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oAtt').textContent.includes('54.0'),'默认单线所需节拍 54.0 秒');
ok(d.getElementById('oLines').textContent.includes('4'),'默认需要 4 条线');
ok(d.getElementById('oUtil').textContent.includes('83.3'),'默认瓶颈利用率 83.3%');
function setr(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
setr('rngQ','55');setr('rngCt','280');
ok(d.getElementById('oLines').textContent.includes('10'),'55 万台 + 280 秒需 10 条线');
ok(d.getElementById('oVerdict').textContent.includes('瓶颈吃紧'),'高负荷下判定为瓶颈吃紧');
ok(d.getElementById('labFind').textContent.includes('必须并线'),'结论含并线建议');
ok(d.getElementById('labSvg').innerHTML.includes('10 条线'),'画布随参数更新');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
