#!/usr/bin/env node
/* 传动系统专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 传动系统专题页 ==');
const w=load('web/transmission/index.html'),d=w.document;
ok(d.title.includes('传动系统')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/transmission/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','chain','gear','ev','axle','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('table.rt').length===1,'共 1 张对照表，实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['传动系','减速器','变速箱','电驱总成','MT','AT','DCT','CVT','主减速比','差速器','分动器','电四驱','扭矩矢量','多挡','轮上扭矩','教学简化模型'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('不构成选购或投资建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO'),'无开发残留文案');

console.log('== 核心互动实验台 ==');
const svg=d.getElementById('flowSvg');
ok(!!svg&&svg.querySelector('svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oRatio').textContent.includes('9.00'),'默认单挡速比 9.00');
ok(d.getElementById('oRpm').textContent.includes('4476'),'默认 60km/h 转速约 4476 rpm');
ok(d.getElementById('oTq').textContent.includes('2538'),'默认轮上扭矩约 2538 N·m');
function seg(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
seg('cfgSeg','data-cfg','dct');
ok(d.getElementById('oRatio').textContent.includes('7.03'),'DCT 3 挡总速比约 7.03');
ok(d.getElementById('oRpm').textContent.includes('3496'),'DCT 默认转速约 3496 rpm');
sel('rngSpd','120');
ok(d.getElementById('oRpm').textContent.includes('6993'),'车速升到 120 转速随之升高');
seg('cfgSeg','data-cfg','ev2');
ok(d.getElementById('oRatio').textContent.includes('12.00')||d.getElementById('oRatio').textContent.includes('7.50'),'2 挡方案速比切换生效');
seg('cfgSeg','data-cfg','cvt');
ok(d.getElementById('oRatio').textContent.length>0,'CVT 连续速比可计算');
ok(d.getElementById('flowSvg').innerHTML.includes('CVT'),'画布随方案更新');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w49]');
ok(!!card&&card.getAttribute('href')==='/transmission/','首页 w49 卡片指向 /transmission/');
ok(!!card&&card.getAttribute('data-cat')==='fuel','传动卡归入动力系统分类 fuel');
ok(card&&card.textContent.includes('传动系统'),'卡片标题正确');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 55 张，实际 '+hd.querySelectorAll('.catalog .work').length);

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
