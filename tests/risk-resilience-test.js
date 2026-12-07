#!/usr/bin/env node
/* 风险韧性与业务连续性页(w29) + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== 页面结构 ==');
const w=load('web/scm/orchestrate/risk/index.html');
const d=w.document,P=w.__RES__;
ok(d.title.includes('风险')&&d.title.includes('业务连续性'),'标题含风险与业务连续性');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/scm/orchestrate/risk/"]'),'canonical 指向新页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['position','riskmap','method','link','benchmark','pitfalls','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('svg.mapsvg').length>=3,'主图 ≥3 张，实际 '+d.querySelectorAll('svg.mapsvg').length);
d.querySelectorAll('svg.mapsvg').forEach(function(s,i){
  ok(s.querySelector('rect[x="0"][y="0"]')!==null,'主图 '+(i+1)+' 有白底覆盖层');
});
const txt=d.body.textContent.replace(/\s+/g,'');
['风险','韧性','业务连续性','中断','冗余','可见性','柔性','恢复','压力测试','单点','业务影响分析','恢复时间'].forEach(k=>{
  ok(txt.indexOf(k)>=0,'正文含关键概念 '+k);
});
ok(!/v\\d+\\.\\d+/.test(d.querySelector('footer').textContent),'页脚无开发版本号');

console.log('== 定位与风险地图 ==');
const posText=d.getElementById('position').textContent.replace(/\s+/g,'');
['Plan','Order','Source','Transform','Fulfill','Return'].forEach(k=>ok(posText.indexOf(k)>=0,'定位节含 SCOR 流程 '+k));
ok(posText.indexOf('本页·风险韧性')>=0,'定位节标注本页风险韧性');
ok(posText.indexOf('统筹层')>=0,'定位节声明统筹层视角属性（SCOR DS 口径）');
const mapText=d.getElementById('riskmap').textContent.replace(/\s+/g,'');
['供应中断','运营故障','需求波动','物流受阻','外部事件','合规与信息'].forEach(k=>ok(mapText.indexOf(k)>=0,'风险地图含风险源 '+k));
['可见性','冗余','柔性','恢复'].forEach(k=>ok(mapText.indexOf(k)>=0,'风险地图含韧性能力 '+k));
ok(mapText.indexOf('共享率越高，单点缺陷的召回半径越大')>=0,'风险地图含共用件缺陷放大跨域金句');
ok(mapText.indexOf('460万辆')>=0,'共用件缺陷放大含 460 万辆召回实证');

console.log('== 双 Tab：方法主线 / 计算可选 ==');
const tabs=[].slice.call(d.querySelectorAll('#methodTabs .tab'));
ok(tabs.length===2,'规划方法节有 2 个 Tab，实际 '+tabs.length);
ok(tabs[0].getAttribute('data-tab')==='steps'&&tabs[0].classList.contains('on'),'默认选中「方法与步骤」');
ok(tabs[1].getAttribute('data-tab')==='calc'&&!tabs[1].classList.contains('on'),'「展开计算」默认未选中');
ok(d.getElementById('tab-steps').classList.contains('on'),'默认显示方法面板');
ok(!d.getElementById('tab-calc').classList.contains('on'),'计算面板默认隐藏');
const stepsText=d.getElementById('tab-steps').textContent.replace(/\s+/g,'');
['画链路与定边界','识别风险源与暴露点','做业务影响分析','选韧性策略','定目标与预案','演练、监控与复盘'].forEach(k=>{
  ok(stepsText.indexOf(k)>=0,'方法主线含步骤 '+k);
});
ok(stepsText.indexOf('期望年损失')<0&&stepsText.indexOf('安全库存按')<0,'方法面板不放数学公式');
ok(!d.querySelector('#tab-steps #lossBody')&&!d.querySelector('#tab-steps #bufBody'),'方法 Tab 内没有计算器');
ok(!!d.querySelector('#tab-calc #lossBody')&&!!d.querySelector('#tab-calc #bufBody'),'计算区位于计算 Tab 内');
tabs[1].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-calc').classList.contains('on')&&!d.getElementById('tab-steps').classList.contains('on'),'点击切到计算 Tab');
tabs[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-steps').classList.contains('on'),'点击切回方法 Tab');
ok(typeof P.switchTab==='function','暴露 switchTab 钩子');
P.switchTab('calc');ok(d.getElementById('tab-calc').classList.contains('on'),'钩子 switchTab 可用');

console.log('== 中断损失与冗余权衡 ==');
const l=P.getLoss();
ok(Math.abs(l.el1-240)<1e-6,'单源期望年损失 = 12% × 2000 = 240 万元');
ok(Math.abs(l.el2-36)<1e-6,'双源期望年损失 = 3% × 1200 = 36 万元');
ok(Math.abs(l.avoided-204)<1e-6,'每年避免损失 204 万元');
ok(Math.abs(l.cost-120)<1e-6,'冗余年成本 120 万元');
ok(Math.abs(l.net-84)<1e-6,'年净收益 84 万元');
ok(Math.abs(l.roi-70)<1e-6,'投入回报率 70%');
ok(d.querySelectorAll('#lossBody tr').length===6,'损失结果表 6 行');
ok(d.getElementById('lossRule').textContent.indexOf('值得做')>=0,'正收益给出肯定结论');
// 不划算场景
d.getElementById('bCost').value='400';
const l2=P.calcLoss();
ok(l2.net<0&&d.getElementById('lossRule').textContent.indexOf('不划算')>=0,'成本高时给出不划算建议');

console.log('== 恢复目标与缓冲库存 ==');
const b=P.getBuffer();
ok(Math.abs(b.ss-271.12)<1,'默认恢复期安全库存约 271 件');
ok(Math.abs(b.single-6271.12)<1,'单源需备约 6271 件');
ok(b.early===23&&b.cover===7,'备源提前 23 天、需自顶 7 天');
ok(Math.abs(b.dual-1530.97)<1,'双源需备约 1531 件');
ok(Math.abs(b.reduction-4740.16)<1,'缓冲降低约 4740 件');
ok(b.pct>75&&b.pct<76,'降低比例约 75.6%');
ok(d.querySelectorAll('#bufBody tr').length===6,'缓冲结果表 6 行');
// 备源到场晚于恢复时间
d.getElementById('bLead2').value='40';
const b2=P.calcBuffer();
ok(b2.early===0&&b2.cover===30&&b2.reduction===0,'备源不比单源快时不降低缓冲');
ok(d.getElementById('bufRule').textContent.indexOf('缩短恢复时间')>=0,'无效备源给出改进建议');

console.log('== 行业做法与误区 ==');
ok(d.querySelectorAll('#benchmark .icard').length===6,'行业做法 6 张卡');
ok(d.querySelectorAll('#pitfalls .rt tbody tr').length===6,'常见误区 6 行');
ok(d.getElementById('pitfalls').textContent.indexOf('库存')>=0,'误区覆盖囤库存');
ok(d.getElementById('benchmark').textContent.indexOf('可见性')>=0,'行业做法关联可见性');

console.log('== 接站内 ==');
ok(d.getElementById('link').textContent.indexOf('资源地图')>=0,'关联资源地图');
ok(d.getElementById('link').textContent.indexOf('MPS/MRP')>=0,'关联 MPS/MRP');
ok(d.getElementById('link').textContent.indexOf('履约逆向')>=0,'关联履约逆向');
ok(d.querySelector('#link a[href="/scm/"]')!==null,'链接框架页');

console.log('== 首页挂载 ==');
const hw=load('web/index.html',{runScripts:'outside-only'});
const hd=hw.document;
const card=hd.querySelector('.work[data-w="w29"]');
ok(!!card,'首页存在 w29 卡片');
ok(card&&card.getAttribute('href')==='/scm/orchestrate/risk/','w29 指向 /scm/orchestrate/risk/');
const supplyWorks=[].slice.call(hd.querySelectorAll('.work[data-cat=supply]'));
ok(supplyWorks.length>=8,'供应链卡片数 ≥8，实际 '+supplyWorks.length);
const allChip=hd.querySelector('.chip[data-f="all"] i');
ok(allChip&&parseInt(allChip.textContent,10)===hd.querySelectorAll('.catalog .work').length,'全部目录计数与实际一致');
const supplyChip=hd.querySelector('.chip[data-f="supply"] i');
ok(supplyChip&&parseInt(supplyChip.textContent,10)===supplyWorks.length,'供应链计数与实际一致');
const band=hd.querySelector('#cat-supply .num');
ok(band&&band.textContent.indexOf(String(supplyWorks.length).padStart(2,'0')+' ENTRY')>=0,'cat-band 计数与实际一致');
const order=hd.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
ok(order&&order[1].indexOf("'w29'")>=0,'顺序数组 supply 含 w29');

console.log('\n结果: '+pass+' 通过, '+fail+' 失败');
process.exit(fail?1:0);
