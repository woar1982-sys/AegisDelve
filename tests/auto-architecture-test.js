#!/usr/bin/env node
/* 汽车架构平台总览 + 吉利独立页 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== 汽车架构平台页面 ==');
const ov=load('web/auto-architecture-overview/index.html');
const ge=load('web/geely-architecture/index.html');
ok(ov.document.title.includes('六家车企总览'),'总览页标题正确');
ok(ge.document.title.includes('吉利'),'吉利页标题正确');
['concepts','mainline','groups','compare','route','source'].forEach(id=>ok(!!ov.document.getElementById(id),'总览页章节 #'+id));
['overview','timeline','models','rivals','next','source'].forEach(id=>ok(!!ge.document.getElementById(id),'吉利页章节 #'+id));
ok(ov.document.querySelectorAll('.dcard').length===6,'总览页六家车企卡片，实际 '+ov.document.querySelectorAll('.dcard').length);
ok(ov.document.querySelectorAll('.sysTab').length===6,'总览页 6 个系统切换标签，实际 '+ov.document.querySelectorAll('.sysTab').length);
ok(ov.document.querySelectorAll('.sysPanel').length===6,'总览页 6 个系统面板，实际 '+ov.document.querySelectorAll('.sysPanel').length);
ok(ov.document.querySelectorAll('.sysPanel .scroll-x table').length===6,'每个系统一张二级维度表，实际 '+ov.document.querySelectorAll('.sysPanel .scroll-x table').length);
ok(ov.document.querySelectorAll('.sysPanel tr.trend').length===6,'每个系统一条未来方向行，实际 '+ov.document.querySelectorAll('.sysPanel tr.trend').length);
const cardNames=[].slice.call(ov.document.querySelectorAll('.dcard h3')).map(h=>h.textContent.trim());
ok(cardNames.join(',')==='大众,丰田,奔驰,吉利,比亚迪,特斯拉','六家顺序：大众打头（行业基线）、丰田第二、奔驰第三，实际 '+cardNames.join(','));
ok(ov.document.querySelector('.dgrid')&&ov.document.defaultView.getComputedStyle(ov.document.querySelector('.dgrid')).gridTemplateColumns.split(' ').length===3,'dgrid 三列布局');
[].slice.call(ov.document.querySelectorAll('.sysPanel table thead')).forEach(function(h,i){
  var cols=[].slice.call(h.querySelectorAll('th')).map(function(th){return th.textContent.trim();}).slice(1).join(',');
  ok(cols==='大众,丰田,奔驰,吉利,比亚迪,特斯拉','表'+(i+1)+'列顺序为新序，实际 '+cols);
});
ok(ov.document.body.textContent.includes('五大系统'),'总览页声明五大系统口径');
ok(ov.document.body.textContent.includes('Premium Drive'),'总览页补充专业评价口径');
ok(!ov.document.body.textContent.includes('五家集团')&&!ov.document.body.textContent.includes('理想'),'总览页无残留五家/理想旧文案');
ok(ov.document.body.textContent.includes('行业主线')&&ov.document.body.textContent.includes('A00/A0/A/B/C/D'),'总览页含行业主线与大众分级口径');
ok(ov.document.querySelectorAll('#mainline .epoch').length===6,'主线时间轴 6 个阶段卡片');
ok(ov.document.querySelectorAll('#groups .dcard .row b').length>=6&&[].slice.call(ov.document.querySelectorAll('#groups .dcard .row b')).some(b=>b.textContent==='解法'),'六家解法已整合进 02 卡片');
ok(!ov.document.body.textContent.includes('六家分叉 · 同一道题的六种解法'),'主线章节不再重复六家分叉说明');
ok(ov.document.querySelectorAll('#mainline svg rect[fill="#ffffff"]').length===1,'主线 SVG 自带浅色背景');
ok(ov.document.querySelectorAll('#concepts .cfigure svg rect[fill="#ffffff"]').length===2,'概念章节两张 SVG 自带浅色背景');
ok(ov.document.querySelectorAll('#concepts .cbox').length===3,'概念章节平台/架构/硬点三张定义卡');
ok(ov.document.body.textContent.includes('设计硬点')&&ov.document.body.textContent.includes('安装装配硬点'),'概念章节含硬点权威定义与四分类');
ok(!ov.document.body.textContent.includes('资料待收集')&&!ov.document.body.textContent.includes('PENDING'),'总览页无开发中占位描述');
ok(!ge.document.body.textContent.includes('五家集团总览'),'吉利页无五家旧链接');
ok(ov.document.querySelectorAll('#concepts .clayer').length===3,'概念章节硬点三层次');
ok(ov.document.body.textContent.includes('瞬心')&&ov.document.body.textContent.includes('侧倾中心'),'补入硬点派生虚拟点本质（瞬心/侧倾中心）');
ok(ov.document.body.textContent.includes('虚拟主销轴线'),'点明虚拟主销是求交虚拟点');
ok(ov.document.body.textContent.includes('求交')&&ov.document.body.textContent.includes('以偏概全'),'口径收紧：不把硬点全说成虚拟点');
ok(ov.document.body.textContent.includes('麦弗逊没有上摆臂')&&ov.document.body.textContent.includes('滑柱'),'补入不同悬挂硬点算法差异');
ok(!!ov.document.querySelector('#concepts a[href="/chassis-architecture/#lab3"]'),'互链到悬架硬点几何台');

ok(ov.document.querySelectorAll('#concepts .ctable tbody tr').length===5,'概念章节油电对照 5 个维度');
ok(!ov.document.body.textContent.includes('视频里的对应解释'),'概念章节已删除视频对应解释块');
ok(!ov.document.body.textContent.includes('本节来源'),'概念章节已删除本节来源块');
ok(ov.document.querySelector('#source').tagName==='DETAILS'&&!ov.document.querySelector('#source').hasAttribute('open'),'05 口径与来源默认折叠');
ok(ov.document.body.textContent.includes('前轮中心')&&ov.document.body.textContent.includes('后倾 12°'),'概念章节含 MQB 固定硬点口径');
ok(ov.document.body.textContent.includes('硬点')&&ov.document.body.textContent.includes('油改电'),'概念章节含硬点与油改电概念');
[].slice.call(ov.document.querySelectorAll('.sysPanel table thead')).forEach(function(h,i){
  ok(h.textContent.includes('大众')&&!h.textContent.includes('理想'),'表'+(i+1)+'列头为大众');
});
const tab3=ov.document.querySelectorAll('.sysTab')[2];tab3.click();
ok(tab3.getAttribute('aria-selected')==='true'&&ov.document.getElementById('p2').classList.contains('on')&&!ov.document.getElementById('p0').classList.contains('on'),'点击系统标签可切换面板');
ok(ge.document.querySelectorAll('#overview .scroll-x table tbody tr').length===10,'吉利页对照表 10 个维度，实际 '+ge.document.querySelectorAll('#overview .scroll-x table tbody tr').length);
ok(ge.document.querySelectorAll('#timeline .qa-item').length===3,'吉利页血缘三问三答 3 条，实际 '+ge.document.querySelectorAll('#timeline .qa-item').length);
ok(!ge.document.body.textContent.includes(' tuned '),'吉利页副标题无中英混杂 tuned');
ok(ge.document.body.textContent.includes('两个够得上架构，三个是平台'),'吉利页标题用名实分级新口径');
ok(ge.document.querySelectorAll('#reality .scroll-x table tbody tr').length===5,'吉利页名实之辨表 5 个底座，实际 '+ge.document.querySelectorAll('#reality .scroll-x table tbody tr').length);
ok(ge.document.body.textContent.includes('名实之辨')&&ge.document.body.textContent.includes('SPA platform'),'吉利页名实之辨含 SPA platform 官方口径');
ok(ov.document.querySelectorAll('.vgBox').length===13,'总览页 13 条视频（8+5），实际 '+ov.document.querySelectorAll('.vgBox').length);
ok(ov.document.querySelectorAll('.adVidGrid .vgRow').length===5,'总览页视频 5 行（3+3+2+3+2），实际 '+ov.document.querySelectorAll('.adVidGrid .vgRow').length);
ok(ov.document.querySelectorAll('.adVidGrid .vgSub').length===1,'汽车茶谈系列小标题存在');
ok(ov.document.body.textContent.includes('汽车茶谈系列'),'视频区标注汽车茶谈系列');
ok(ge.document.querySelectorAll('.vgBox').length===6,'吉利页 6 条视频');
const vids=[].slice.call(ov.document.querySelectorAll('.vgBox')).map(b=>b.dataset.src);
ok(vids.slice(0,8).every((s,i)=>s.includes('b6-arch-'+(i+1)+'.mp4')),'总览页前 8 条视频按 b6-arch-1~8 顺序');
ok(vids.slice(8).every((s,i)=>s.includes('b9-'+(i+1)+'.mp4')),'总览页后 5 条视频按 b9-1~5 顺序');
ok(ov.document.body.textContent.includes('一把顶级汽车座椅含金量有多恐怖')&&ov.document.body.textContent.includes('全线控底盘和全主动悬架'),'引用声明含汽车茶谈新视频署名');
ok(!ov.document.body.textContent.includes('b5-auto-overview'),'总览页不再引用旧吉利单视频');
ok(ov.document.body.textContent.includes('吉利集团平台大全已移至吉利独立页'),'总览页声明吉利视频已迁移');
const srcs=[].slice.call(ge.document.querySelectorAll('.vgBox')).map(b=>b.dataset.src);
ok(srcs.length===6&&srcs.every((s,i)=>s.includes('b5-geely-arch-'+(i+1)+'.mp4')),'吉利页六条视频顺序正确');
ok(ge.document.body.textContent.includes('引用声明'),'吉利页含引用声明');
ok(!ov.document.body.textContent.includes('资料待收集'),'总览页不再标注开发中状态');

console.log('== 首页挂载与计数 ==');
const hd=load('web/index.html').document;
const w32=hd.querySelector('[data-w="w32"]'),w33=hd.querySelector('[data-w="w33"]');
ok(w32&&w32.dataset.cat==='ev'&&w32.getAttribute('href')==='/auto-architecture-overview/','总览页卡片挂载到 ev 分类');
ok(w33&&w33.dataset.cat==='ev'&&w33.getAttribute('href')==='/geely-architecture/','吉利页卡片挂载到 ev 分类');
ok(hd.querySelector('[data-f="all"] i').textContent==='65','全部目录计数 65');
ok(hd.querySelector('[data-f="ev"] i').textContent==='10','汽车架构与平台计数 10');
ok(hd.querySelectorAll('.catalog .work').length===65,'首页实际卡片 65 张');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
