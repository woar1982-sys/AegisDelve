#!/usr/bin/env node
/* 四化成熟度评分卡独立页 + SDV 重点章节 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== 四化成熟度评分卡页 ==');
const w=load('web/four-modernization-score/index.html');
const d=w.document;
ok(d.title.includes('四化成熟度评分卡'),'页面标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/four-modernization-score/','canonical 正确');
['boundary','dims','modifier','sdv','scorelab','presets','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id));
ok(d.querySelectorAll('main section.sec').length===6,'共 6 个内容章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'口径与来源默认折叠');
const nav=[].slice.call(d.querySelectorAll('.hd nav a')).map(a=>a.getAttribute('href'));
ok(nav.join(',')==='#boundary,#dims,#modifier,#sdv,#scorelab,#presets,#source','顶锚导航完整，实际 '+nav.join(','));
ok(d.body.textContent.includes('教学量表 · 非行业评级'),'诚实边界：非行业评级');

console.log('== 六维与两道修正 ==');
const rows=d.querySelectorAll('#dims table.rt tbody tr');
ok(rows.length===6,'六个评分维度，实际 '+rows.length);
const dimNames=[].slice.call(rows).map(r=>r.querySelector('td').textContent.trim());
ok(dimNames.join(',')==='① 零件标准化,② 功能系列化,③ 结构模块化,④ 电气通用化,⑤ 组织保障,⑥ 终验','维度顺序正确，实际 '+dimNames.join(','));
const dimHead=[].slice.call(d.querySelectorAll('#dims table.rt thead th')).map(th=>th.textContent);
ok(dimHead[1].includes('5 分')&&dimHead[2].includes('3 分')&&dimHead[3].includes('1 分'),'三档判据列头正确');
[].slice.call(rows).forEach(function(r,i){
  const tds=r.querySelectorAll('td');
  ok(tds.length===4&&tds[1].textContent.length>10&&tds[2].textContent.length>4&&tds[3].textContent.length>4,'维度'+(i+1)+'含三档判据');
});
ok(d.body.textContent.includes('规模是底数')&&d.body.textContent.includes('质量是一票否决'),'两道修正标题在正文');
ok(d.body.textContent.includes('156 家方向盘供应商')&&d.body.textContent.includes('0.7'),'规模修正含封面值与小规模系数');
ok(d.body.textContent.includes('460 万辆')&&d.body.textContent.includes('封顶跑偏'),'质量否决含召回实证与封顶规则');
ok(d.body.textContent.includes('降本红利被价格战')&&d.body.textContent.includes('扣 10 分'),'降本去向修正规则在正文');

console.log('== SDV 重点章节 ==');
ok(d.body.textContent.includes('软件定义汽车 · 第四化的两次升维'),'SDV 独立章节标题在正文');
ok(d.body.textContent.includes('没有第五化'),'明确"没有第五化"结论');
ok(d.body.textContent.includes('包括可编程电子元件')&&d.body.textContent.includes('ISO 26262'),'标准层证据：E/E 含可编程电子');
ok(d.body.textContent.includes('中央计算 + 区域控制器'),'革新点①架构形态');
ok(d.body.textContent.includes('跨域功能开发从半年压到 2 周'),'革新点②SOA 数据');
ok(d.body.textContent.includes('HW3 内存带宽仅 HW4 的 1/8'),'算力预埋边界证据');
ok(d.body.textContent.includes('第一次升维')&&d.body.textContent.includes('第二次升维'),'两次升维子标题');
ok(d.body.textContent.includes('T/CAAMTB 386-2026')&&d.body.textContent.includes('原子服务'),'第一次升维：原子服务团标');
ok(d.body.textContent.includes('SkyOS')&&d.body.textContent.includes('华为乾崑'),'第二次升维：平台先行实证');
ok(d.body.textContent.includes('车型层')&&d.body.textContent.includes('平台层')&&d.body.textContent.includes('速成车'),'车型层/平台层两道时序边界');
ok(d.body.textContent.includes('设计权反转了，户口没迁走'),'软件独立化核心划界句');
ok(d.querySelectorAll('#sdv table.rt').length===2,'SDV 章节两张对照表');
ok(d.body.textContent.includes('落到评分卡')&&d.body.textContent.includes('最多给 3 分'),'SDV 结论接回第④维打分');

console.log('== 实验台计算 ==');
ok(d.querySelectorAll('.ctl input[type=range]').length===6,'六个滑块');
ok(d.querySelectorAll('#scaleBtns button').length===3,'三档规模按钮');
ok(!!d.getElementById('qualityVeto')&&!!d.getElementById('costEaten'),'两道修正开关存在');
ok(d.getElementById('radarPoly').getAttribute('points').length>0,'雷达图多边形已绘制');
ok(d.querySelectorAll('#radar rect[fill="#ffffff"]').length===1,'雷达 SVG 自带浅色背景');
ok(d.getElementById('oBase').textContent.includes('18')&&d.getElementById('oGrade').textContent==='跑偏','初始态：18/30 判跑偏');
// 六维全 5 分 + 大规模 = 100 标杆
for(let i=0;i<6;i++){d.getElementById('r'+i).value=5;d.getElementById('r'+i).dispatchEvent(new w.Event('input'));}
d.querySelector('#scaleBtns button[data-scale="1"]').click();
ok(d.getElementById('oBase').textContent.includes('30')&&d.getElementById('oFinal').textContent.includes('100')&&d.getElementById('oGrade').textContent==='标杆','全 5 分 + 大规模 = 100 标杆');
// 勾质量否决 → 封顶跑偏
d.getElementById('qualityVeto').checked=true;d.getElementById('qualityVeto').dispatchEvent(new w.Event('change'));
ok(d.getElementById('oGrade').textContent==='跑偏（一票否决）'&&parseInt(d.getElementById('oFinal').textContent)<=55,'质量否决封顶 ≤55');
d.getElementById('qualityVeto').checked=false;d.getElementById('qualityVeto').dispatchEvent(new w.Event('change'));
// 勾降本被吃掉 → 扣 10
const before=parseInt(d.getElementById('oFinal').textContent);
d.getElementById('costEaten').checked=true;d.getElementById('costEaten').dispatchEvent(new w.Event('change'));
ok(parseInt(d.getElementById('oFinal').textContent)===before-10,'降本被吃掉扣 10 分');
ok(d.getElementById('labFind').textContent.includes('短板诊断'),'短板诊断输出');

console.log('== 快捷工况 ==');
ok(d.querySelectorAll('#quick button').length===5,'五个样本按钮');
d.querySelector('#quick button[data-p=tnga]').click();
ok(d.getElementById('oBase').textContent.includes('28')&&d.getElementById('oGrade').textContent==='标杆','丰田 TNGA：28/30 标杆');
d.querySelector('#quick button[data-p=mqb]').click();
ok(d.getElementById('costEaten').checked===true&&d.getElementById('oFinal').textContent.includes('63'),'大众 MQB：自动勾选降本被吃掉，63 分');
d.querySelector('#quick button[data-p=cmf]').click();
ok(d.getElementById('qualityVeto').checked===true&&d.getElementById('oGrade').textContent==='跑偏（一票否决）','日产 CMF：自动触发一票否决');
d.querySelector('#quick button[data-p=leap]').click();
ok(d.getElementById('oScaleName').textContent==='中规模'&&d.getElementById('oBase').textContent.includes('24'),'零跑：中规模档、24/30');
ok(d.body.textContent.includes('示意打分')&&d.body.textContent.includes('不应据此互相排名'),'样本分数诚实边界');

console.log('== 站点接入 ==');
const home=load('web/index.html');
const card=home.document.querySelector('a.work[data-w="w66"]');
ok(!!card&&card.getAttribute('href')==='/four-modernization-score/','首页 w66 卡片指向新页');
ok(card&&card.getAttribute('data-cat')==='ev','新卡片挂在 ev 分类');
ok(card&&[].slice.call(card.querySelectorAll('[data-edit]')).every(n=>n.getAttribute('data-edit').startsWith('w66.')),'新卡片可编辑字段均用 w66 前缀');
ok(home.document.body.textContent.includes('四化成熟度评分卡'),'首页卡片标题可见');
ok(home.document.querySelectorAll('a.work').length===65,'首页共 65 张工作卡，实际 '+home.document.querySelectorAll('a.work').length);
const ov=load('web/auto-architecture-overview/index.html');
ok(!!ov.document.querySelector('a[href="/four-modernization-score/"]'),'架构总览页有入口链接');
ok(ov.document.body.textContent.includes('想自己动手打一遍分'),'总览页入口引导语在正文');

console.log('\n结果: '+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
