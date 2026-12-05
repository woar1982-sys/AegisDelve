#!/usr/bin/env node
/* 物流网络与仓储配送页(w26) + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== 页面结构 ==');
const w=load('web/scm/fulfill/logistics/index.html');
const d=w.document,P=w.__LOG__;
ok(d.title.includes('物流网络')&&d.title.includes('仓储配送'),'标题含物流网络与仓储配送');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/scm/fulfill/logistics/"]'),'canonical 指向新页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['position','network','method','link','benchmark','pitfalls','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('svg.mapsvg').length>=3,'主图 ≥3 张，实际 '+d.querySelectorAll('svg.mapsvg').length);
const txt=d.body.textContent.replace(/\s+/g,'');
['SCOR DS','Fulfill','工厂成品仓','区域配送中心','前置仓','重心法','节约法','越库','Milk Run','装载率','逆向物流'].forEach(k=>{
  ok(txt.indexOf(k.replace(/\s/g,''))>=0,'正文含关键概念 '+k);
});
ok(!/v\\d+\\.\\d+/.test(d.querySelector('footer').textContent),'页脚无开发版本号');

console.log('== 双 Tab：方法主线 / 计算可选 ==');
const tabs=[].slice.call(d.querySelectorAll('#methodTabs .tab'));
ok(tabs.length===2,'规划方法节有 2 个 Tab，实际 '+tabs.length);
ok(tabs[0].getAttribute('data-tab')==='steps'&&tabs[0].classList.contains('on'),'默认选中「方法与步骤」');
ok(tabs[1].getAttribute('data-tab')==='calc'&&!tabs[1].classList.contains('on'),'「展开计算」默认未选中');
ok(d.getElementById('tab-steps').classList.contains('on'),'默认显示方法面板');
ok(!d.getElementById('tab-calc').classList.contains('on'),'计算面板默认隐藏');
const stepsText=d.getElementById('tab-steps').textContent.replace(/\s+/g,'');
['需求聚合与分层','确定网络层级','节点选址与数量','库存落位','运输与配送方案','闭环与复评'].forEach(k=>{
  ok(stepsText.indexOf(k)>=0,'方法面板含描述性步骤 '+k);
});
ok(stepsText.indexOf('√')<0&&stepsText.indexOf('Σ(')<0,'方法面板不放数学公式');
ok(!!d.querySelector('#tab-calc .calc-wrap')&&!!d.getElementById('nodeBody'),'参数与节点表位于计算 Tab 内');
ok(!!d.getElementById('centerBody')&&!!d.getElementById('savingBody'),'重心与节约结果位于计算 Tab 内');
ok(!d.querySelector('#tab-steps #nodeBody'),'方法 Tab 内没有计算器');
tabs[1].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-calc').classList.contains('on')&&!d.getElementById('tab-steps').classList.contains('on'),'点击切到计算 Tab');
ok(tabs[1].classList.contains('on')&&!tabs[0].classList.contains('on'),'Tab 高亮同步切换');
tabs[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-steps').classList.contains('on'),'点击切回方法 Tab');
ok(typeof P.switchTab==='function','暴露 switchTab 钩子');
P.switchTab('calc');ok(d.getElementById('tab-calc').classList.contains('on'),'钩子 switchTab 可用');

console.log('== 重心法选址 ==');
ok(P.getNodes().length===5,'默认 5 个需求点，实际 '+P.getNodes().length);
ok(d.querySelectorAll('#nodeBody tr').length===5,'节点表渲染 5 行');
const c=P.calcCenter();
ok(Math.abs(c.x-79.33)<0.02&&Math.abs(c.y-25.67)<0.02,'重心 = (79.3,25.7)，实际 ('+c.x.toFixed(2)+','+c.y.toFixed(2)+')');
ok(d.querySelectorAll('#centerBody tr').length===4,'结果表 4 行（X/Y/货量/指数）');
ok(d.querySelectorAll('#plotNodes circle').length===5,'图上有 5 个需求点');
ok(d.querySelectorAll('#plotCenter path').length===1,'图上标出推荐仓址');
d.getElementById('addNode').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(P.getNodes().length===6&&d.querySelectorAll('#nodeBody tr').length===6,'加点后节点与表格同步为 6');
d.querySelectorAll('#nodeBody tr')[5].querySelector('button').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(P.getNodes().length===5,'删除节点后回到 5');
const c2=P.calcCenter();ok(Math.abs(c2.x-79.33)<0.02,'改节点后重算重心一致');

console.log('== 节约法路径 ==');
const s0=P.calcSaving();
ok(s0.sep===140&&s0.merged===90&&s0.save===50,'默认距离：分开140/合并90/节约50');
ok(d.querySelectorAll('#savingBody tr').length===3,'节约表 3 行');
d.getElementById('dOA').value='100';d.getElementById('dOB').value='100';d.getElementById('dAB').value='300';
const s1=P.calcSaving();
ok(s1.save<0,'两点在仓两侧时合并不划算，节约 '+s1.save);
ok(d.getElementById('savingRule').textContent.indexOf('不划算')>=0,'结论文案随结果变化');

console.log('== 行业做法与误区 ==');
const bm=d.getElementById('benchmark');
ok(bm.querySelectorAll('.icard').length===6,'行业做法 6 张卡，实际 '+bm.querySelectorAll('.icard').length);
['仓网下沉','保税仓','Milk Run','越库','网络复评','逆向物流'].forEach(k=>ok(bm.textContent.indexOf(k)>=0,'行业做法含 '+k));
const pf=d.getElementById('pitfalls');
ok(pf.querySelectorAll('table.rt tbody tr').length===6,'误区表 6 行，实际 '+pf.querySelectorAll('table.rt tbody tr').length);
ok(pf.textContent.indexOf('仓越多越近越好')>=0&&pf.textContent.indexOf('仓网一次定终身')>=0,'误区含首尾两条');

console.log('== 接站内与来源 ==');
const link=d.getElementById('link');
ok(link.querySelectorAll('a.cardlink').length===7,'接站内 7 个链接');
['/scm/transform/mps-mrp/','/engine-plant/','/motor-production/','/plastic-packaging/','/scm/'].forEach(h=>ok(link.querySelector('a[href="'+h+'"]')!==null,'含链接 '+h));
ok(d.getElementById('source').textContent.indexOf('CC BY-NC-ND')>=0,'来源节声明 SCOR DS 许可');

console.log('== 首页挂载 ==');
const hd=load('web/index.html',{runScripts:'outside-only'}).document;
const card=hd.querySelector('.work[data-w="w26"]');
ok(!!card,'首页存在 w26 卡片');
if(card){
  ok(card.getAttribute('href')==='/scm/fulfill/logistics/','w26 卡片指向新页');
  ok(card.textContent.includes('物流'),'w26 卡片标题含物流');
}
const allChip=hd.querySelector('.chip[data-f="all"] i');
ok(allChip&&parseInt(allChip.textContent,10)===hd.querySelectorAll('.catalog .work').length,'全部目录计数与实际卡片数一致');
const supplyChip=hd.querySelector('.chip[data-f="supply"] i');
const supplyN=hd.querySelectorAll('.work[data-cat=supply]').length;
ok(supplyChip&&parseInt(supplyChip.textContent,10)===supplyN,'供应链计数与实际卡片数一致（'+supplyN+'）');
const band=hd.querySelector('#cat-supply .num');
ok(band&&band.textContent.includes(String(supplyN).padStart(2,'0')),'cat-band 计数与卡片数一致');
const order=hd.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
ok(order&&order[1].indexOf("'w26'")>=0,'顺序数组含 w26');
ok(order&&order[1].indexOf("'w24'")===0&&order[1].indexOf("'w25'")>0,'w24/w25 仍在框架页之后');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
