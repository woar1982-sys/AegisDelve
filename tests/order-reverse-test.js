#!/usr/bin/env node
/* 订单承诺与逆向物流（原合并页已拆为两页）+ 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== 订单承诺页 /scm/order/management/ ==');
const w=load('web/scm/order/management/index.html'),d=w.document,P=w.__OM__;
ok(d.title.includes('订单承诺')&&d.title.includes('Aegis Delve'),'标题含订单承诺与排程');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/scm/order/management/"]'),'canonical 指向订单承诺页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['position','promise','method','link','benchmark','pitfalls','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('svg.mapsvg').length>=2,'主图 ≥2 张，实际 '+d.querySelectorAll('svg.mapsvg').length);
const txt=d.body.textContent.replace(/\s+/g,'');
['ATP','CTP','订单承诺','履约','交期','排程'].forEach(k=>ok(txt.indexOf(k)>=0,'正文含关键概念 '+k));
const posText=d.getElementById('position').textContent.replace(/\s+/g,'');
['Plan','Order','Source','Transform','Fulfill','Return'].forEach(k=>ok(posText.indexOf(k)>=0,'定位节含 SCOR 流程 '+k));

console.log('== 双 Tab：方法主线 / 计算可选 ==');
const tabs=[].slice.call(d.querySelectorAll('#methodTabs .tab'));
ok(tabs.length===2,'规划方法节有 2 个 Tab，实际 '+tabs.length);
ok(tabs[0]&&tabs[0].getAttribute('data-tab')==='steps'&&tabs[0].classList.contains('on'),'默认选中「方法与步骤」');
ok(tabs[1]&&tabs[1].getAttribute('data-tab')==='calc'&&!tabs[1].classList.contains('on'),'「展开计算」默认未选中');
ok(d.getElementById('tab-steps').classList.contains('on'),'默认显示方法面板');
ok(!d.getElementById('tab-calc').classList.contains('on'),'计算面板默认隐藏');
const stepsText=d.getElementById('tab-steps').textContent.replace(/\s+/g,'');
['接单并校验','算ATP/CTP答交期','订单排程与分配'].forEach(k=>ok(stepsText.indexOf(k)>=0,'履约方法含步骤 '+k));
ok(d.getElementById('tab-steps').textContent.indexOf('ATP =')<0,'方法面板不放数学公式');
ok(!!d.querySelector('#tab-calc .calc-wrap')&&!!d.getElementById('atpBody'),'计算区与 ATP 表位于计算 Tab 内');
tabs[1].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-calc').classList.contains('on')&&!d.getElementById('tab-steps').classList.contains('on'),'点击切到计算 Tab');
tabs[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-steps').classList.contains('on'),'点击切回方法 Tab');
ok(typeof P.switchTab==='function','暴露 switchTab 钩子');
P.switchTab('calc');ok(d.getElementById('tab-calc').classList.contains('on'),'钩子 switchTab 可用');

console.log('== ATP / CTP 计算 ==');
const a=P.getATP();
ok(a&&a.atp===20,'默认 ATP = 50 + 30 − 60 = 20');
ok(a&&a.ok===true&&a.via==='CTP'&&a.fillAt===2,'ATP 不足走 CTP，第 2 期补足');
ok(d.querySelectorAll('#atpBody tr').length===6,'ATP 结果表 6 行');
d.getElementById('aInquire').value='15';
const a2=P.calcATP();
ok(a2&&a2.atp===20&&a2.ok&&a2.via==='ATP'&&a2.fillAt===1,'询单 15 ≤ ATP 20：现货即可承诺');
d.getElementById('aInquire').value='200';
const a3=P.calcATP();
ok(a3&&a3.ok===false&&a3.due===2,'询单 200、交期第2期：无法满足');
ok(d.getElementById('atpRule').textContent.indexOf('延后交期')>=0,'无法满足给出延后/加班等建议');
d.getElementById('aInquire').value='55';d.getElementById('aDue').value='1';
const a4=P.calcATP();
ok(a4&&a4.ok&&a4.via==='CTP'&&a4.fillAt===1,'缺口 35，第1期产能 40 补足');
ok(d.getElementById('benchmark').textContent.indexOf('ATP')>=0,'行业做法关联承诺口径');

console.log('== 逆向物流页 /scm/return/reverse/ ==');
const wr=load('web/scm/return/reverse/index.html'),dr=wr.document,PR=wr.__RR__;
ok(dr.title.includes('逆向物流')&&dr.title.includes('Aegis Delve'),'标题含逆向物流');
ok(!!dr.querySelector('link[rel=canonical][href="https://aegisdelve.com/scm/return/reverse/"]'),'canonical 指向逆向物流页');
['position','flow','method','link','benchmark','pitfalls','source'].forEach(id=>ok(!!dr.getElementById(id),'章节存在 #'+id));
const rtxt=dr.body.textContent.replace(/\s+/g,'');
['RMA','退货','回收','净回收价值','分级'].forEach(k=>ok(rtxt.indexOf(k)>=0,'正文含关键概念 '+k));
const r=P.getReturn?P.getReturn():PR.getReturn();
ok(r&&r.nResale===500&&r.nRepair===250&&r.nScrap===150&&r.nDispose===100,'分流件数：500/250/150/100');
ok(r&&r.nResale+r.nRepair+r.nScrap+r.nDispose===1000,'件数守恒 = 1000');
ok(r&&r.gross===111750,'回收价值小计 111750 元');
ok(r&&r.reverse===-8000,'逆向处理成本 −8000 元');
ok(r&&r.net===103750,'净回收价值 103750 元');
ok(r&&r.valid===true,'默认参数合法');
ok(dr.querySelectorAll('#retBody tr').length===7,'退货结果表 7 行');
ok(dr.querySelectorAll('#retChart rect').length===5,'退货价值图 5 个柱/形状');
dr.getElementById('rResale').value='80';dr.getElementById('rRepair').value='25';dr.getElementById('rScrap').value='15';
const r2=PR.calcReturn();
ok(r2&&r2.valid===false&&r2.nDispose<0,'比例超 100%：报废件数为负、判为非法');
ok(dr.getElementById('retRule').textContent.indexOf('超过 100%')>=0,'非法参数给出提示');
dr.getElementById('rResale').value='0';dr.getElementById('rRepair').value='0';dr.getElementById('rScrap').value='0';
dr.getElementById('rDisposeCost').value='50';dr.getElementById('rReverseCost').value='20';
const r3=PR.calcReturn();
ok(r3&&r3.net<0,'全是报废且高处置成本：净回收为负');
ok(dr.getElementById('retRule').textContent.indexOf('为负')>=0,'负净回收给出改进建议');

console.log('== 首页挂载 ==');
const hw=load('web/index.html',{runScripts:'outside-only'});
const hd=hw.document;
const card=hd.querySelector('.work[data-w="w28"]');
ok(!!card&&card.getAttribute('href')==='/scm/order/management/','首页 w28 指向 /scm/order/management/');
const rev=hd.querySelector('.work[data-w="w59"]');
ok(!!rev&&rev.getAttribute('href')==='/scm/return/reverse/','首页 w59 指向 /scm/return/reverse/');
const supplyWorks=[].slice.call(hd.querySelectorAll('.work[data-cat=supply]'));
ok(supplyWorks.length===17,'供应链卡片数 17，实际 '+supplyWorks.length);
const allChip=hd.querySelector('.chip[data-f="all"] i');
ok(allChip&&parseInt(allChip.textContent,10)===hd.querySelectorAll('.catalog .work').length,'全部目录计数与实际一致');
const supplyChip=hd.querySelector('.chip[data-f="supply"] i');
ok(supplyChip&&parseInt(supplyChip.textContent,10)===supplyWorks.length,'供应链计数与实际一致');
const band=hd.querySelector('#cat-supply .num');
ok(band&&band.textContent.indexOf(String(supplyWorks.length).padStart(2,'0')+' ENTRY')>=0,'cat-band 计数与实际一致');
const order=hd.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
ok(order&&order[1].indexOf("'w28'")>=0,'顺序数组 supply 含 w28');

console.log('\n结果: '+pass+' 通过, '+fail+' 失败');
process.exit(fail?1:0);
