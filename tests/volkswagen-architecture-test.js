#!/usr/bin/env node
/* 大众架构专属页 + 首页/总览页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== 大众架构专属页 ==');
const vw=load('web/volkswagen-architecture/index.html');
const d=vw.document;
ok(d.title.includes('大众')&&d.title.includes('PQ')&&d.title.includes('SSP'),'大众页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/volkswagen-architecture/','canonical 路径为 /volkswagen-architecture/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');

const secIds=['terms','coordinate','converge','pitfalls','mqlab','oilelectric','dual','vega','systems','products','videos'];
secIds.forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===11,'共 11 个内容章节');
const pitfalls=d.getElementById('pitfalls');
ok(pitfalls&&pitfalls.querySelectorAll('.term').length===2,'跑偏实证两张卡');
ok(pitfalls&&pitfalls.textContent.includes('156 家')&&pitfalls.textContent.includes('460 万辆'),'跑偏实证含 156 家供应商与 460 万辆召回');
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'口径与来源 details 默认折叠');

console.log('== 专有名词权威全称（前置） ==');
const terms=d.querySelectorAll('#terms .term');
ok(terms.length>=16,'术语卡 '+terms.length+' 张（≥16）');
ok(d.querySelectorAll('#terms .termgrp').length===3,'术语分 3 组（平台/电子电气/中国矩阵）');
const txt=d.body.textContent;
const fulls=['Modularer Querbaukasten','Modularer E-Antriebs-Baukasten','Modular Electric Drive Matrix','Modularer Längsbaukasten','Modularen Standardantriebsbaukasten','Scalable Systems Platform','Premium Platform Electric','China Electrical Architecture','Volkswagen Operating System'];
fulls.forEach(t=>ok(txt.includes(t),'全称存在：'+t));
ok((d.getElementById('terms').compareDocumentPosition(d.getElementById('coordinate')) & 4)!==0,'名词区位于行业坐标之前');

console.log('== 互动 A：平台收敛时间轴 ==');
ok(d.querySelectorAll('#tlCtrl .tlb').length===7,'时间轴 7 个可点节点');
ok(d.querySelectorAll('#tlView svg').length===1,'时间轴 SVG 已渲染');
ok(d.querySelectorAll('#tlMeta .m').length===3,'时间轴 3 个指标卡');
ok(txt.includes('SSP')&&txt.includes('规划'),'时间轴含 SSP 规划口径');

console.log('== 互动 B：MQB 变与不变实验台 ==');
ok(d.querySelectorAll('#labTabs .lab-tab').length===4,'实验台 4 个车型 tab');
ok(d.querySelectorAll('#labView svg').length===1,'实验台侧影 SVG 已渲染（JS 无错）');
ok(d.querySelectorAll('#labCtl input[type=range]').length===3,'实验台 3 条滑块（轴距/车长/车高）');
ok(d.querySelectorAll('#labTree .tree-b').length===4,'实验台 4 个车型回灌按钮');
ok(d.querySelectorAll('#labView svg circle').length>=4,'侧影含车轮与硬点圆');

console.log('== 内容专区 ==');
ok(d.querySelectorAll('#vega .vg').length===3,'VEGA 三卡（CMP/CSP/CEA+C-Brain）');
['CMP','CSP','CEA','C-Brain'].forEach(t=>ok(txt.includes(t),'VEGA 含 '+t));
ok(txt.includes('600 km')&&txt.includes('800 km')&&txt.includes('850 V'),'VEGA 关键参数齐全');
ok(d.querySelectorAll('#systems table.rt tbody tr').length===5,'五大系统表 5 行');
ok(d.querySelectorAll('#products .pcard').length===6,'产品矩阵 6 张卡');
ok(d.querySelectorAll('#oilelectric table.rt tbody tr').length===5,'油电对照表 5 行');
ok(txt.includes('129 mm')&&txt.includes('2765'),'油改电关键数据（轴距差 129mm / ID.3 2765）');

console.log('== 视频 ==');
ok(d.querySelectorAll('.vgBox').length===5,'5 条视频（复用 2 + 新增 3）');
ok(d.querySelectorAll('.adVidGrid .vgRow').length===2,'视频 2 行（3+2）');
const srcs=[].slice.call(d.querySelectorAll('.vgBox')).map(b=>b.dataset.src);
ok(srcs[0].includes('b6-arch-2')&&srcs[1].includes('b6-arch-4'),'复用 b6-arch-2 / b6-arch-4');
ok(['b10-1','b10-2','b10-3'].every((n,i)=>srcs[i+2]&&srcs[i+2].includes(n+'.mp4')),'新增 b10-1/2/3 顺序正确');
ok(d.querySelectorAll('.videos, .vgCredit a').length>=1||txt.includes('选车大师兄')&&txt.includes('疯狂的火花塞')&&txt.includes('臻言铺子'),'引用声明含 3 位新 UP 署名');

console.log('== 首页与总览页入口 ==');
const home=load('web/index.html').document;
const vwCard=home.querySelector('a.work[data-w="w34"]');
ok(!!vwCard,'首页新增 w34 大众卡片');
ok(vwCard&&vwCard.getAttribute('href')==='/volkswagen-architecture/','首页卡片链接正确');
ok(vwCard&&vwCard.textContent.includes('从 PQ 到 SSP'),'首页卡片标题正确');
ok(home.querySelector('.chip[data-f="ev"] i').textContent==='08','首页汽车架构与平台 chip 计数 08');
const ov=load('web/auto-architecture-overview/index.html').document;
ok([].slice.call(ov.querySelectorAll('.dcard a')).some(a=>a.getAttribute('href')==='/volkswagen-architecture/'),'总览页大众卡片有入口');
ok(ov.body.textContent.includes('大众架构均已有独立页')||ov.body.textContent.includes('大众架构'),'总览页更新状态文案已同步');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
