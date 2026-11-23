#!/usr/bin/env node
/* 履约订单与逆向物流页(w28) + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== 页面结构 ==');
const w=load('web/order-reverse/index.html');
const d=w.document,P=w.__OR__;
ok(d.title.includes('履约订单')&&d.title.includes('逆向物流'),'标题含履约订单与逆向物流');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/order-reverse/"]'),'canonical 指向新页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['position','flow','method','link','benchmark','pitfalls','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('svg.mapsvg').length>=3,'主图 ≥3 张，实际 '+d.querySelectorAll('svg.mapsvg').length);
const txt=d.body.textContent.replace(/\s+/g,'');
['ATP','CTP','订单承诺','履约','逆向物流','退货','回收','ATP','分级','RMA','净回收价值'].forEach(k=>{
  ok(txt.indexOf(k.replace(/\s/g,''))>=0,'正文含关键概念 '+k);
});
ok(d.querySelector('footer').textContent.includes('v1.0'),'页脚有可见版本号 v1.0');

console.log('== 主干六流程归位 ==');
const posText=d.getElementById('position').textContent.replace(/\s+/g,'');
['Plan','Order','Source','Transform','Fulfill','Return'].forEach(k=>ok(posText.indexOf(k)>=0,'定位节含 SCOR 流程 '+k));
ok(posText.indexOf('本页w28')>=0,'定位节标注本页补 Order / Return');
ok(posText.indexOf('框架页')>=0||posText.indexOf('w24')>=0,'定位节关联框架页');

console.log('== 双 Tab：方法主线 / 计算可选 ==');
const tabs=[].slice.call(d.querySelectorAll('#methodTabs .tab'));
ok(tabs.length===2,'规划方法节有 2 个 Tab，实际 '+tabs.length);
ok(tabs[0].getAttribute('data-tab')==='steps'&&tabs[0].classList.contains('on'),'默认选中「方法与步骤」');
ok(tabs[1].getAttribute('data-tab')==='calc'&&!tabs[1].classList.contains('on'),'「展开计算」默认未选中');
ok(d.getElementById('tab-steps').classList.contains('on'),'默认显示方法面板');
ok(!d.getElementById('tab-calc').classList.contains('on'),'计算面板默认隐藏');
const stepsText=d.getElementById('tab-steps').textContent.replace(/\s+/g,'');
['接单并校验','算ATP/CTP答交期','订单排程与分配','拣配与包装','发运与在途跟踪','签收结算与闭环'].forEach(k=>{
  ok(stepsText.indexOf(k)>=0,'正向履约方法含步骤 '+k);
});
['退货授权（RMA）','回收运输与接收','检测与分级','处置执行','退款结算与信息回流'].forEach(k=>{
  ok(stepsText.indexOf(k.replace(/（/g,'（').replace(/）/g,'）'))>=0,'逆向回收方法含步骤 '+k);
});
ok(stepsText.indexOf('可以使用')<0,'方法面板以描述语言为主');
ok(stepsText.indexOf('ATP =')<0&&stepsText.indexOf('净回收价值 =')<0,'方法面板不放数学公式');
ok(!!d.querySelector('#tab-calc .calc-wrap')&&!!d.getElementById('atpBody'),'计算区与 ATP 表位于计算 Tab 内');
ok(!!d.getElementById('retBody'),'退货分流计算位于计算 Tab 内');
ok(!d.querySelector('#tab-steps #atpBody')&&!d.querySelector('#tab-steps #retBody'),'方法 Tab 内没有计算器');
tabs[1].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-calc').classList.contains('on')&&!d.getElementById('tab-steps').classList.contains('on'),'点击切到计算 Tab');
tabs[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-steps').classList.contains('on'),'点击切回方法 Tab');
ok(typeof P.switchTab==='function','暴露 switchTab 钩子');
P.switchTab('calc');ok(d.getElementById('tab-calc').classList.contains('on'),'钩子 switchTab 可用');

console.log('== ATP / CTP 计算 ==');
const a=P.getATP();
ok(a.atp===20,'默认 ATP = 50 + 30 − 60 = 20');
ok(a.ok===true&&a.via==='CTP'&&a.fillAt===2,'ATP 不足走 CTP，第 2 期补足');
ok(d.querySelectorAll('#atpBody tr').length===6,'ATP 结果表 6 行');
// ATP 足够场景
d.getElementById('aInquire').value='15';
const a2=P.calcATP();
ok(a2.atp===20&&a2.ok&&a2.via==='ATP'&&a2.fillAt===1,'询单 15 ≤ ATP 20：现货即可承诺');
// 交期内无法满足
d.getElementById('aInquire').value='200';
const a3=P.calcATP();
ok(a3.ok===false&&a3.due===2,'询单 200、交期第2期：无法满足');
ok(d.getElementById('atpRule').textContent.indexOf('延后交期')>=0,'无法满足给出延后/加班等建议');
// 单期即可满足（产能足够）
d.getElementById('aInquire').value='55';
d.getElementById('aDue').value='1';
const a4=P.calcATP();
ok(a4.ok&&a4.via==='CTP'&&a4.fillAt===1,'缺口 35，第1期产能 40 补足');

console.log('== 退货分流计算 ==');
const r=P.getReturn();
ok(r.nResale===500&&r.nRepair===250&&r.nScrap===150&&r.nDispose===100,'分流件数：500/250/150/100');
ok(r.nResale+r.nRepair+r.nScrap+r.nDispose===1000,'件数守恒 = 1000');
ok(r.gross===111750,'回收价值小计 111750 元');
ok(r.reverse===-8000,'逆向处理成本 −8000 元');
ok(r.net===103750,'净回收价值 103750 元');
ok(r.valid===true,'默认参数合法');
ok(d.querySelectorAll('#retBody tr').length===7,'退货结果表 7 行');
ok(d.querySelectorAll('#retChart rect').length===5,'退货价值图 5 个柱/形状');
// 超比例校验
d.getElementById('rResale').value='80';
d.getElementById('rRepair').value='25';
d.getElementById('rScrap').value='15';
const r2=P.calcReturn();
ok(r2.valid===false&&r2.nDispose<0,'比例超 100%：报废件数为负、判为非法');
ok(d.getElementById('retRule').textContent.indexOf('超过 100%')>=0,'非法参数给出提示');
// 负净回收场景
d.getElementById('rResale').value='0';d.getElementById('rRepair').value='0';d.getElementById('rScrap').value='0';
d.getElementById('rDisposeCost').value='50';d.getElementById('rReverseCost').value='20';
const r3=P.calcReturn();
ok(r3.net<0,'全是报废且高处置成本：净回收为负');
ok(d.getElementById('retRule').textContent.indexOf('为负')>=0,'负净回收给出改进建议');

console.log('== 行业做法与误区 ==');
ok(d.querySelectorAll('#benchmark .icard').length===6,'行业做法 6 张卡');
ok(d.querySelectorAll('#pitfalls .rt tbody tr').length===6,'常见误区 6 行');
ok(d.getElementById('pitfalls').textContent.indexOf('逆向')>=0,'误区覆盖逆向');
ok(d.getElementById('benchmark').textContent.indexOf('ATP')>=0,'行业做法关联承诺口径');

console.log('== 接站内 ==');
ok(d.getElementById('link').textContent.indexOf('w25')>=0,'关联 MPS/MRP w25');
ok(d.getElementById('link').textContent.indexOf('w26')>=0,'关联物流 w26');
ok(d.getElementById('link').textContent.indexOf('w27')>=0,'关联包装 w27');
ok(d.querySelector('#link a[href="/scm-framework/"]')!==null,'链接框架页');

console.log('== 首页挂载 ==');
const hw=load('web/index.html',{runScripts:'outside-only'});
const hd=hw.document;
const card=hd.querySelector('.work[data-w="w28"]');
ok(!!card,'首页存在 w28 卡片');
ok(card&&card.getAttribute('href')==='/order-reverse/','w28 指向 /order-reverse/');
const supplyWorks=[].slice.call(hd.querySelectorAll('.work[data-cat=supply]'));
ok(supplyWorks.length>=7,'供应链卡片数 ≥7，实际 '+supplyWorks.length);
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
