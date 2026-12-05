#!/usr/bin/env node
/* 奔驰架构专属页 + 首页/总览页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== 奔驰架构专属页 ==');
const mb=load('web/mercedes-architecture/index.html');
const d=mb.document;
ok(d.title.includes('奔驰')&&d.title.includes('收敛'),'奔驰页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/mercedes-architecture/','canonical 路径为 /mercedes-architecture/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
const secIds=['terms','reality','converge','lesson','mma','timeline','mbos','china','systems','products','videos'];
secIds.forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===11,'共 11 个内容章节');
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'口径与来源 details 默认折叠');
const txt=d.body.textContent;

console.log('== 00 名词速查（权威全称前置） ==');
const terms=d.querySelectorAll('#terms .term');
ok(terms.length>=17,'术语卡 '+terms.length+' 张（≥17）');
ok(d.querySelectorAll('#terms .termgrp').length===4,'术语分 4 组（燃油平台/纯电平台/技术/软件）');
['Mercedes-Benz Front-wheel-drive Architecture','Mercedes-Benz Rear-wheel-drive Architecture','Mercedes-Benz Modular Architecture','Mercedes-Benz Electric Architecture','Mercedes-Benz Operating System','Electric Drive Unit 2.0','Disconnect Unit','8F-eDCT','Mercedes-Benz User Experience','MB.DRIVE','MB.CHARGE'].forEach(t=>ok(txt.includes(t),'全称存在：'+t));
ok(txt.includes('M = Mercedes-Benz')||txt.includes('M 指 Mercedes-Benz'),'冷知识：官方 M=Mercedes-Benz 而非 Modular');
ok((d.getElementById('terms').compareDocumentPosition(d.getElementById('reality')) & 4)!==0,'名词区位于名实之辨之前');

console.log('== 01 名实之辨（开篇） ==');
ok(d.querySelectorAll('#reality table.rt tbody tr').length===6,'名实之辨表 6 行');
ok(d.querySelectorAll('#reality .verdict .vc').length===3,'三张作用域判定卡');
['ISO 42010','400V','800V','软件架构','平台级','架构级'].forEach(t=>ok(txt.includes(t),'名实之辨含：'+t));
ok(d.getElementById('terms').nextElementSibling===d.getElementById('reality'),'名实之辨紧随名词之后、位于开篇');

console.log('== 02 收敛史 ==');
ok(d.querySelectorAll('#converge .tline .tlstep').length===6,'收敛史时间轴 6 个节点');
['九个平台','四大支柱','MFA2','EVA','MMA','MB.EA'].forEach(t=>ok(txt.includes(t),'收敛史含：'+t));

console.log('== 03 EVA 的教训 ==');
ok(d.querySelectorAll('#lesson .axes .axis').length===2,'技术账/战略账两张卡');
['400V','搁置','不会停止开发','50 亿欧元','2030','退市'].forEach(t=>ok(txt.includes(t),'EVA 教训含：'+t));

console.log('== 互动 B：MMA 效率实验台 ==');
ok(d.querySelectorAll('#mpTabs .lab-tab').length===2,'实验台 2 种动力 tab（BEV / 48V 混动）');
ok(d.querySelectorAll('#mpView svg').length===1,'实验台侧影 SVG 已渲染（JS 无错）');
ok(d.querySelectorAll('#mpView svg circle').length>=4,'侧影含车轮与锁定圆点');
ok(d.querySelectorAll('#mpLab .fixchip').length===3,'三项锁定骨架 chip');
ok(d.getElementById('mpVar').textContent.length>20,'变量说明已渲染');
['85 kWh','EDU','800V'].forEach(t=>ok(d.getElementById('mpVar').textContent.includes(t)||txt.includes(t),'BEV 变量含：'+t));

console.log('== 互动 A：平台 × 时间轴矩阵（搁置/退市标记） ==');
ok(d.querySelectorAll('#tlTable thead th').length===8,'时间轴 7 列年份 + 平台列');
ok(d.querySelectorAll('#tlTable tbody tr').length===7,'时间轴 7 行平台');
ok(d.querySelectorAll('#tlTable .mxcell').length===49,'时间轴 49 个可点格子');
ok(d.querySelectorAll('#tlTable .mxcell.yes').length>=15,'明确量产落点 ≥15 格');
ok(d.querySelectorAll('#tlTable .mxcell.cut').length===1,'「搁置」标记 1 格（MB.EA-Large × 2024）');
ok(d.querySelectorAll('#tlTable .mxcell.out').length===1,'「退市」标记 1 格（EVA × 2026）');
ok(d.getElementById('tlDetail').textContent.includes('MB.EA-Large'),'详情面板默认渲染搁置格');

console.log('== 06 MB.OS 四域 ==');
ok(d.querySelectorAll('#mbos .axes .axis').length===2,'四域卡与节奏卡');
ok(!!d.querySelector('#domView svg'),'四域 SVG 静态图已渲染');
['智能座舱','自动驾驶','车身舒适','行车与充电','8295','Orin','80%','chip-to-cloud'].forEach(t=>ok(txt.includes(t),'MB.OS 节含：'+t));

console.log('== 07 中国坐标 ==');
ok(d.querySelectorAll('#china .axes .axis').length===2,'产品/体系两卡');
['3027','6 座','34.9 万','Momenta','850 km','105 亿','2000 人','油电同质、油电同智'].forEach(t=>ok(txt.includes(t),'中国坐标含：'+t));

console.log('== 08 五大系统纵深表 ==');
ok(d.querySelectorAll('#systems table.rt tbody tr').length===5,'五大系统 5 行');
['Drive Pilot','L2++','EDU 2.0','AIRMATIC','万兆以太网'].forEach(t=>ok(txt.includes(t),'系统表含：'+t));

console.log('== 09 产品矩阵 ==');
ok(d.querySelectorAll('#products .pcard').length===9,'产品矩阵 9 张卡');
['MFA','MRA','MHA','MSA','EVA','MMA','MB.EA','AMG.EA','VAN.EA'].forEach(t=>ok(txt.includes(t),'产品矩阵含：'+t));

console.log('== 10 视频（全新下载 4 条） ==');
const vids=[...d.querySelectorAll('#videos .vgBox')];
ok(vids.length===4,'视频 4 格');
vids.forEach((v,i)=>{ok((v.dataset.src||'').includes('/videos/mb-'+(i+1)+'.mp4'),'视频 '+(i+1)+' 指向 mb-'+(i+1)+'.mp4');});
const credit=d.getElementById('vgCredit').innerHTML;
['邵年NK','陈庚auto','凤凰车研所','智能车研究所志豪','版权归原作者所有','BV1J417zmEn5','BV1Vo1xzFEWt','BV1QAMq65Efw','BV1G418zKEvs'].forEach(t=>ok(credit.includes(t),'引用声明含：'+t));

console.log('== 11 口径与来源 ==');
const src=d.getElementById('source').innerHTML;
['奔驰中国官网 EQE 页','group.mercedes-benz.com','德国商报','中国汽车报','国际金融报','新华网','SVG Repo #97247','规划口径'].forEach(t=>ok(src.includes(t),'来源含：'+t));

console.log('== 首页与总览页接入 ==');
const home=load('web/index.html');
const hd=home.document;
const mbCard=hd.querySelector('.catalog a[data-w="w36"]');
ok(!!mbCard&&mbCard.getAttribute('href')==='/mercedes-architecture/','首页新增 w36 奔驰卡片');
ok(hd.querySelector('[data-f="all"] i').textContent==='62','全部目录计数 52');
ok(hd.querySelector('[data-f="ev"] i').textContent==='08','汽车架构与平台计数 08');
ok(hd.querySelectorAll('.catalog .work').length===62,'首页实际卡片 55 张');

const ov=load('web/auto-architecture-overview/index.html').document;
ok(ov.body.textContent.includes('进入奔驰架构页'),'总览页奔驰卡片含入口');
ok(ov.body.textContent.includes('EVA/EVA2 400V · MMA/MB.EA 800V'),'总览页电压口径已修正（EVA 400V）');
ok(!ov.body.textContent.includes('EVA2 800V'),'总览页不再出现 EVA2 800V 错误口径');
ok(ov.body.textContent.includes('400V（EVA）→ 800V（MMA / MB.EA）'),'五大系统电压表已修正');

console.log('\n'+pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
