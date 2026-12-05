#!/usr/bin/env node
/* 包装与单元化页(w27) + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== 页面结构 ==');
const w=load('web/scm/fulfill/packaging/index.html');
const d=w.document,P=w.__PU__;
ok(d.title.includes('包装与单元化')&&d.title.includes('供应链'),'标题含包装与单元化·供应链视角');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/scm/fulfill/packaging/"]'),'canonical 指向新页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['position','layers','method','link','benchmark','pitfalls','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('svg.mapsvg').length>=3,'主图 ≥3 张，实际 '+d.querySelectorAll('svg.mapsvg').length);
const txt=d.body.textContent.replace(/\s+/g,'');
['单元化','尺寸链','装载率','周转箱','托盘','一次性','循环容器','回本','全成本','看板'].forEach(k=>{
  ok(txt.indexOf(k.replace(/\s/g,''))>=0,'正文含关键概念 '+k);
});
ok(!/v\\d+\\.\\d+/.test(d.querySelector('footer').textContent),'页脚无开发版本号');

console.log('== 与 w22 边界 ==');
ok(d.getElementById('position').textContent.includes('不重复材料知识'),'定位节声明不重复材料知识');
ok(d.querySelector('#position a[href="/plastic-packaging/"]')!==null,'定位节链接 w22');
ok(!txt.includes('PP 聚丙烯')&&!txt.includes('HDPE 高密度聚乙烯'),'本页不含材料选型页的材料牌号表');

console.log('== 双 Tab：方法主线 / 计算可选 ==');
const tabs=[].slice.call(d.querySelectorAll('#methodTabs .tab'));
ok(tabs.length===2,'规划方法节有 2 个 Tab，实际 '+tabs.length);
ok(tabs[0].getAttribute('data-tab')==='steps'&&tabs[0].classList.contains('on'),'默认选中「方法与步骤」');
ok(tabs[1].getAttribute('data-tab')==='calc'&&!tabs[1].classList.contains('on'),'「展开计算」默认未选中');
ok(d.getElementById('tab-steps').classList.contains('on'),'默认显示方法面板');
ok(!d.getElementById('tab-calc').classList.contains('on'),'计算面板默认隐藏');
const stepsText=d.getElementById('tab-steps').textContent.replace(/\s+/g,'');
['读产品与物流条件','定层级与单元','对齐尺寸链','算装载率与运输成本','定一次性还是循环','算全成本并闭环'].forEach(k=>{
  ok(stepsText.indexOf(k)>=0,'方法面板含描述性步骤 '+k);
});
ok(stepsText.indexOf('⌊')<0&&stepsText.indexOf('× 100%')<0,'方法面板不放数学公式');
ok(!!d.querySelector('#tab-calc .calc-wrap')&&!!d.getElementById('loadBody'),'计算区与装载表位于计算 Tab 内');
ok(!!d.getElementById('roiBody'),'回本计算位于计算 Tab 内');
ok(!d.querySelector('#tab-steps #loadBody'),'方法 Tab 内没有计算器');
tabs[1].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-calc').classList.contains('on')&&!d.getElementById('tab-steps').classList.contains('on'),'点击切到计算 Tab');
tabs[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-steps').classList.contains('on'),'点击切回方法 Tab');
ok(typeof P.switchTab==='function','暴露 switchTab 钩子');
P.switchTab('calc');ok(d.getElementById('tab-calc').classList.contains('on'),'钩子 switchTab 可用');

console.log('== 装载率计算 ==');
const L=P.getLoad();
ok(L.a===9&&L.b===8,'摆法A=9、摆法B=8（400×300 在 1200×1000 托盘）');
ok(L.perLayer===9&&L.layers===6&&L.total===54,'单层9×6层=54箱');
ok(Math.abs(L.util-90)<0.01,'体积利用率 90%，实际 '+L.util.toFixed(1));
ok(d.querySelectorAll('#loadBody tr').length===6,'装载结果表 6 行');
ok(d.querySelectorAll('#loadCells rect').length===9,'俯视图画出 9 个箱体');
d.getElementById('pL').value='350';d.getElementById('pW').value='250';d.getElementById('pH').value='200';d.getElementById('pHmax').value='1200';
const L2=P.calcLoad();
ok(L2.perLayer===12&&L2.total===72,'350×250 箱：单层12、总72');
ok(Math.abs(L2.util-87.5)<0.01,'350×250 利用率 87.5%，实际 '+L2.util.toFixed(1));
d.getElementById('pPallet').value='1100,1100';
const L3=P.calcLoad();
ok(L3.perLayer<=L2.perLayer,'换托盘规格后重算（单层 '+L3.perLayer+'）');
d.getElementById('pL').value='0';
const L4=P.calcLoad();
ok(L4===null&&P.getLoad()===null,'非法尺寸返回空结果');

console.log('== 循环容器年化回本 ==');
const R=P.getROI();
ok(R.oneCost===80000&&Math.abs(R.circCost-11000)<0.01,'一次性8万/循环1.1万');
ok(Math.abs(R.saving-69000)<0.01&&Math.abs(R.invest-24000)<0.01,'年省6.9万、初始投入2.4万');
ok(R.payback!==null&&Math.abs(R.payback-4.17)<0.05,'回本约4.2个月，实际 '+R.payback.toFixed(2));
ok(d.querySelectorAll('#roiBody tr').length===7,'回本结果表 7 行');
d.getElementById('rC1').value='1';
const R2=P.calcROI();
ok(R2.saving<0&&R2.payback===null,'一次性单价过低时循环不划算且无回本');
ok(d.getElementById('roiRule').textContent.indexOf('不划算')>=0,'结论文案随结果变化');

console.log('== 行业做法与误区 ==');
const bm=d.getElementById('benchmark');
ok(bm.querySelectorAll('.icard').length===6,'行业做法 6 张卡，实际 '+bm.querySelectorAll('.icard').length);
['看板取料','尺寸链','过度包装','平板化','容器池','全成本'].forEach(k=>ok(bm.textContent.indexOf(k)>=0,'行业做法含 '+k));
const pf=d.getElementById('pitfalls');
ok(pf.querySelectorAll('table.rt tbody tr').length===6,'误区表 6 行，实际 '+pf.querySelectorAll('table.rt tbody tr').length);
ok(pf.textContent.indexOf('只比材料单价')>=0&&pf.textContent.indexOf('产品定型后才想包装')>=0,'误区含首尾两条');

console.log('== 接站内与来源 ==');
const link=d.getElementById('link');
ok(link.querySelectorAll('a.cardlink').length===5,'接站内 5 个链接');
['/plastic-packaging/','/scm/fulfill/logistics/','/scm/transform/mps-mrp/','/engine-plant/','/scm/'].forEach(h=>ok(link.querySelector('a[href="'+h+'"]')!==null,'含链接 '+h));
ok(d.getElementById('source').textContent.indexOf('CC BY-NC-ND')>=0,'来源节声明 SCOR DS 许可');

console.log('== 首页挂载 ==');
const hd=load('web/index.html',{runScripts:'outside-only'}).document;
const card=hd.querySelector('.work[data-w="w27"]');
ok(!!card,'首页存在 w27 卡片');
if(card){
  ok(card.getAttribute('href')==='/scm/fulfill/packaging/','w27 卡片指向新页');
  ok(card.textContent.includes('包装'),'w27 卡片标题含包装');
}
const allChip=hd.querySelector('.chip[data-f="all"] i');
const actualAll=hd.querySelectorAll('.catalog .work').length;
ok(allChip&&parseInt(allChip.textContent,10)===actualAll,'全部目录计数与实际一致，实际 '+(allChip&&allChip.textContent));
const supplyChip=hd.querySelector('.chip[data-f="supply"] i');
const actualSupply=hd.querySelectorAll('.work[data-cat=supply]').length;
ok(supplyChip&&parseInt(supplyChip.textContent,10)===actualSupply,'供应链计数与实际一致，实际 '+(supplyChip&&supplyChip.textContent));
const band=hd.querySelector('#cat-supply .num');
ok(band&&band.textContent.includes(String(actualSupply).padStart(2,'0')+' ENTRY'),'cat-band 计数与实际一致');
const order=hd.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
ok(order&&order[1].indexOf("'w27'")>=0,'顺序数组含 w27');
ok(order&&order[1].indexOf("'w24'")===0&&order[1].indexOf("'w25'")>0,'w24/w25 仍在框架页之后');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
