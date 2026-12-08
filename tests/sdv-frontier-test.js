#!/usr/bin/env node
/* 软件定义汽车独立页 + 双向引用 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== SDV 独立页骨架 ==');
const w=load('web/software-defined-vehicle/index.html');
const d=w.document;
ok(d.title.includes('软件定义汽车'),'页面标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/software-defined-vehicle/','canonical 正确');
['conclusion','board','route','pits','future','frame','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id));
ok(d.querySelectorAll('main section.sec').length===6,'共 6 个内容章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'口径与来源默认折叠');
const nav=[].slice.call(d.querySelectorAll('.hd nav a')).map(a=>a.getAttribute('href'));
ok(nav.join(',')==='#conclusion,#board,#route,#pits,#future,#frame,#source','顶锚导航完整，实际 '+nav.join(','));
ok(d.body.textContent.includes('事实 / 高管口径 / 厂商自测 / 媒体推演 分级'),'证据分级诚实边界');

console.log('== 三句话结论与当前牌面 ==');
ok(d.body.textContent.includes('更新权从交付那一刻转移到车企云端'),'结论①更新权转移');
ok(d.body.textContent.includes('法规先选了边'),'结论②法规选边');
ok(d.body.textContent.includes('话术跑在责任前面'),'结论③最大风险');
ok(d.body.textContent.includes('FSD V15')&&d.body.textContent.includes('2026-11-21'),'特斯拉 V15 推送日期');
ok(d.body.textContent.includes('100 亿')&&d.body.textContent.includes('高管口径'),'参数量标注高管口径');
ok(d.body.textContent.includes('25 倍')&&d.body.textContent.includes('Electrek'),'25 倍提升标注质疑');
ok(d.body.textContent.includes('Tesla Reality View')&&d.body.textContent.includes('像素进、像素出'),'Reality View 世界模型下放');
ok(d.body.textContent.includes('HW3')&&d.body.textContent.includes('v14.3 Lite'),'HW3 停在旧版');
ok(d.body.textContent.includes('7000')&&d.body.textContent.includes('集体索赔'),'荷兰车主索赔');
ok(d.body.textContent.includes('AI5')&&d.body.textContent.includes('Optimus')&&d.body.textContent.includes('不进车'),'AI5 给 Optimus 不进车');
ok(d.body.textContent.includes('713 倍')&&d.body.textContent.includes('2.71 亿英里'),'规模差 713 倍');
ok(d.body.textContent.includes('6.4 万元')&&d.body.textContent.includes('L2 级组合驾驶辅助'),'中国版单列 L2 口径');
ok(d.body.textContent.includes('ADS 5')&&d.body.textContent.includes('启境 GT7'),'华为 ADS 5 首发');
ok(d.body.textContent.includes('896 线双光路激光雷达')&&d.body.textContent.includes('八大冗余'),'ADS 5 硬件规格');
ok(d.body.textContent.includes('200 万台')&&d.body.textContent.includes('3.7 倍'),'搭载量与增速');
ok(d.body.textContent.includes('1150 亿')&&d.body.textContent.includes('引望'),'引望估值与股权');
ok(d.body.textContent.includes('合署办公')&&d.body.textContent.includes('IPD/IPMS'),'软件平台先行最新实证');
ok(d.body.textContent.includes('华大地魔')&&d.body.textContent.includes('67.9%')&&d.body.textContent.includes('65%'),'方案商格局');
ok(d.body.textContent.includes('不是同一分母')&&d.body.textContent.includes('不要拿两个数做差'),'市占率口径提醒');

console.log('== 技术路线与七条坑 ==');
ok(d.querySelectorAll('#route table.rt tbody tr').length===6,'路线对照表 6 行');
ok(d.body.textContent.includes('WEWA 2.0')&&d.body.textContent.includes('MindVLA')&&d.body.textContent.includes('VLA'),'路线含华为/理想 VLA');
ok(d.body.textContent.includes('三个分岔口')&&d.body.textContent.includes('激光雷达'),'技术分岔口');
ok(d.body.textContent.includes('22%')&&d.body.textContent.includes('49%'),'麦肯锡专家调查');
ok(d.body.textContent.includes('中国 L3 强标要求多传感器冗余备份'),'法规先选边口径');
ok(d.querySelectorAll('#pits .qitem').length===7,'七条坑，实际 '+d.querySelectorAll('#pits .qitem').length);
ok(d.body.textContent.includes('140 亿欧元')&&d.body.textContent.includes('重复开发六次'),'CARIAD 组织失败');
ok(d.body.textContent.includes('116887')&&d.body.textContent.includes('271 号'),'小米召回与最高法指导案例');
ok(d.body.textContent.includes('不到 38%')&&d.body.textContent.includes('18 个月'),'OTA 兑现率');
ok(d.body.textContent.includes('62%')&&d.body.textContent.includes('72%'),'越更越卡数据');
ok(d.body.textContent.includes('极越')&&d.body.textContent.includes('商业责任主体不能先行缺位'),'软件先行反例');

console.log('== 八条跑偏方向与判断框架 ==');
ok(d.querySelectorAll('#future table.rt tbody tr').length===8,'八条跑偏方向，实际 '+d.querySelectorAll('#future table.rt tbody tr').length);
ok(d.body.textContent.includes('虚假安全感')&&d.body.textContent.includes('L2.999'),'跑偏①②');
ok(d.body.textContent.includes('GB 47955')&&d.body.textContent.includes('GB 44721')&&d.body.textContent.includes('2027-01')&&d.body.textContent.includes('2027-07'),'两项强标时间');
ok(d.body.textContent.includes('90%')&&d.body.textContent.includes('32.9%'),'软件毛利率对照');
ok(d.body.textContent.includes('剪刀差'),'技术曲线与责任曲线剪刀差');
ok(d.querySelectorAll('#frame .qitem').length===4,'判断框架四问');
ok((d.getElementById('frame').textContent.match(/设计权反转了，户口没迁走/g)||[]).length===1,'划界句在正文');
ok(d.body.textContent.includes('共用大脑不等于共用经验'),'划界句②');
ok(d.body.textContent.includes('看涨期权，行权期由芯片迭代决定'),'划界句③');

console.log('== 双向引用与口径来源 ==');
ok(!!d.querySelector('a[href="/four-modernization-score/"]'),'SDV 页回链评分卡页');
ok(d.body.textContent.includes('两份不合并，双向引用'),'分开不合并的口径说明');
const src=d.getElementById('source').textContent;
ok(src.includes('GB 44721')&&src.includes('最高人民法院第 48 批'),'来源含强标与最高法');
ok(src.includes('诚实缺口')&&src.includes('无法独立验证'),'诚实缺口标注');
ok(src.includes('不可直接比较')&&src.includes('分母不同'),'禁比规则');
ok(src.includes('汽车四化调研报告'),'来源含四化报告交叉引用');

console.log('== 评分卡页回链 ==');
const sc=load('web/four-modernization-score/index.html').document;
ok(!!sc.querySelector('a[href="/software-defined-vehicle/"]'),'评分卡页 03 节链接到 SDV 页');
ok(sc.body.textContent.includes('方法论接口，不是全景'),'评分卡页标注分工');
ok(sc.body.textContent.includes('没有第五化'),'评分卡页仍保持新口径');
ok(!!sc.querySelector('.note.info'),'评分卡页 info 样式类已加');

console.log('== 站点接入 ==');
const home=load('web/index.html');
const card=home.document.querySelector('a.work[data-w="w67"]');
ok(!!card&&card.getAttribute('href')==='/software-defined-vehicle/','首页 w67 卡片指向新页');
ok(card&&card.getAttribute('data-cat')==='ev','新卡片挂在 ev 分类');
ok(card&&[].slice.call(card.querySelectorAll('[data-edit]')).every(n=>n.getAttribute('data-edit').startsWith('w67.')),'新卡片可编辑字段均用 w67 前缀');
ok(home.document.body.textContent.includes('软件定义汽车 · 当前进展'),'首页卡片标题可见');
ok(home.document.querySelectorAll('a.work').length===65,'首页共 65 张工作卡，实际 '+home.document.querySelectorAll('a.work').length);
const order=home.document.body.textContent;
ok(order.includes("'w67'"),'ev 分类序列含 w67');

console.log('\n结果: '+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
