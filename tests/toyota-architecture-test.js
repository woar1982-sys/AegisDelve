#!/usr/bin/env node
/* 丰田架构专属页 + 首页/总览页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== 丰田架构专属页 ==');
const ty=load('web/toyota-architecture/index.html');
const d=ty.document;
ok(d.title.includes('丰田')&&d.title.includes('多动力共线'),'丰田页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/toyota-architecture/','canonical 路径为 /toyota-architecture/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
const secIds=['terms','reality','organization','family','multipower','matrix','arene','china','systems','products','fcev','videos'];
secIds.forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===12,'共 12 个内容章节');
const org=d.getElementById('organization');
ok(org&&org.querySelectorAll('.axis').length===2,'组织先行 CE 一分为二两栏');
ok(org&&org.textContent.includes('不良率降至 1/10')&&org.textContent.includes('34 万员工'),'组织先行含不良率与 34 万员工重排');
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'口径与来源 details 默认折叠');
const txt=d.body.textContent;

console.log('== 00 名词速查（权威全称前置） ==');
const terms=d.querySelectorAll('#terms .term');
ok(terms.length>=18,'术语卡 '+terms.length+' 张（≥18）');
ok(d.querySelectorAll('#terms .termgrp').length===4,'术语分 4 组（体系/平台/动力/软件）');
['Toyota New Global Architecture','Daihatsu New Global Architecture','Toyota Hybrid System','Electric Four-Wheel Drive','Steer-by-Wire','Arene OS','Toyota Safety Sense'].forEach(t=>ok(txt.includes(t),'全称存在：'+t));
ok((d.getElementById('terms').compareDocumentPosition(d.getElementById('reality')) & 4)!==0,'名词区位于名实之辨之前');

console.log('== 01 名实之辨（开篇） ==');
ok(d.querySelectorAll('#reality table.rt tbody tr').length===5,'名实之辨表 5 行');
ok(d.querySelectorAll('#reality .verdict .vc').length===3,'三张作用域判定卡');
['ISO 42010','program of structural innovation','GA-N','够得上架构','仍是平台'].forEach(t=>ok(txt.includes(t),'名实之辨含：'+t));
ok(d.getElementById('terms').nextElementSibling===d.getElementById('reality'),'名实之辨紧随名词之后、位于开篇');

console.log('== 02 平台族谱与带宽 ==');
ok(d.querySelectorAll('#family .fcard').length===6,'平台族谱 6 张卡');
['GA-B','GA-C','GA-K','GA-L','GA-F','e-TNGA'].forEach(t=>ok(txt.includes(t),'族谱含 '+t));
ok(txt.includes('GA-N')&&txt.includes('脚注'),'GA-N 争议以脚注处理');

console.log('== 互动 A：多动力共线实验台 ==');
ok(d.querySelectorAll('#mpTabs .lab-tab').length===4,'实验台 4 种动力 tab');
ok(d.querySelectorAll('#mpView svg').length===1,'实验台侧影 SVG 已渲染（JS 无错）');
ok(d.querySelectorAll('#mpView svg circle').length>=4,'侧影含车轮与锁定圆点');
ok(d.querySelectorAll('#mpLab .fixchip').length===3,'三项锁定骨架 chip');
ok(d.getElementById('mpVar').textContent.length>20,'变量说明已渲染');

console.log('== 互动 B：平台族 × 动力带矩阵 ==');
ok(d.querySelectorAll('#mxTable thead th').length===7,'矩阵 6 列 + 动力形式列');
ok(d.querySelectorAll('#mxTable tbody tr').length===5,'矩阵 5 行动力形式');
ok(d.querySelectorAll('#mxTable .mxcell').length===30,'矩阵 30 个可点格子');
ok(d.querySelectorAll('#mxTable .mxcell.yes').length>=14,'明确量产落点 ≥14 格');
ok(d.querySelectorAll('#mxTable .mxcell.part').length===3,'预留/争议 3 格（e-TNGA 的 HEV/PHEV/FCEV）');
ok(d.getElementById('mxDetail').textContent.includes('GA-K'),'详情面板默认已渲染');

console.log('== 05 Arene 第三轴 ==');
ok(d.querySelectorAll('#arene .tline .tlstep').length===5,'Arene 时间轴 5 个节点');
ok(d.querySelectorAll('#arene .axes .axis').length===2,'体系/平台 与 软件 两轴');
['TOOLS','SDK','UI','RAV4','雷克萨斯 ES','50 款车型','1000 万辆','LF-ZC'].forEach(t=>ok(txt.includes(t),'Arene 节含：'+t));

console.log('== 06 中国合资体系再整合 ==');
ok(d.querySelectorAll('#china .axes .axis').length===2,'中国节点 2 张卡');
['一汽','丰田','广汽','VEGA','2026-10-08'].forEach(t=>ok(txt.includes(t),'中国节含：'+t));

console.log('== 07/08 纵深表与产品矩阵 ==');
ok(d.querySelectorAll('#systems table.rt tbody tr').length===5,'五大系统表 5 行');
ok(d.querySelectorAll('#products .pcard').length===6,'产品矩阵 6 张卡');

console.log('== 09 视频（复用 2 + 新下载 4） ==');
ok(d.querySelectorAll('.vgBox').length===6,'6 条视频');
ok(d.querySelectorAll('.adVidGrid .vgRow').length===2,'视频 2 行（3+3）');
const srcs=[].slice.call(d.querySelectorAll('.vgBox')).map(b=>b.dataset.src);
ok(srcs[0].includes('b6-arch-3')&&srcs[1].includes('b6-arch-6'),'复用 b6-arch-3 / b6-arch-6（丰田专属）');
ok(['b11-1','b11-2','b11-3','b11-4'].every((n,i)=>srcs[i+2]&&srcs[i+2].includes(n+'.mp4')),'新增 b11-1/2/3/4 顺序正确');
ok(d.querySelectorAll('.vgCredit a').length===6,'引用声明含 6 位原作者链接');
['白日梦实验室','车经社','几何平方','符文车手龙兄','夜空的另一邊','魔都宅急送'].forEach(t=>ok(txt.includes(t),'署名含 '+t));

console.log('== 首页与总览页入口 ==');
const home=load('web/index.html').document;
const tyCard=home.querySelector('a.work[data-w="w35"]');
ok(!!tyCard,'首页新增 w35 丰田卡片');
ok(tyCard&&tyCard.getAttribute('href')==='/toyota-architecture/','首页卡片链接正确');
ok(tyCard&&tyCard.textContent.includes('多动力共线'),'首页卡片标题正确');
ok(home.querySelector('[data-f="all"] i').textContent==='63','全部目录计数 52');
ok(home.querySelector('[data-f="ev"] i').textContent==='08','汽车架构与平台计数 08');
const ov=load('web/auto-architecture-overview/index.html').document;
ok([].slice.call(ov.querySelectorAll('.dcard a')).some(a=>a.getAttribute('href')==='/toyota-architecture/'),'总览页丰田卡片有入口');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
