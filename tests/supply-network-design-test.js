#!/usr/bin/env node
/* 战略与网络设计页(w30) + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== 页面结构 ==');
const w=load('web/supply-network-design/index.html');
const d=w.document,P=w.__SND__;
ok(d.title.includes('战略')&&d.title.includes('网络设计'),'标题含战略与网络设计');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/supply-network-design/"]'),'canonical 指向新页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['position','structure','method','link','benchmark','pitfalls','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('svg.mapsvg').length>=3,'主图 ≥3 张，实际 '+d.querySelectorAll('svg.mapsvg').length);
d.querySelectorAll('svg.mapsvg').forEach(function(s,i){
  ok(s.querySelector('rect[x="0"][y="0"]')!==null,'主图 '+(i+1)+' 有白底覆盖层');
});
const txt=d.body.textContent.replace(/\s+/g,'');
['战略','网络设计','集中','分散','延迟差异化','资产','复杂度','选址','产能','压力测试','前端防杂','后端减重'].forEach(k=>{
  ok(txt.indexOf(k)>=0,'正文含关键概念 '+k);
});
ok(d.querySelector('footer').textContent.includes('v1.0'),'页脚有可见版本号 v1.0');

console.log('== 定位与结构形态 ==');
const posText=d.getElementById('position').textContent.replace(/\s+/g,'');
['战略层','战术层','执行层'].forEach(k=>ok(posText.indexOf(k)>=0,'定位节含决策层次 '+k));
ok(posText.indexOf('w30')>=0,'定位节标注本页 w30');
ok(posText.indexOf('w12')>=0&&posText.indexOf('w20')>=0,'定位节关联 w12/w20 理论来源');
ok(posText.indexOf('w26')>=0,'定位节声明与 w26 分工');
const stText=d.getElementById('structure').textContent.replace(/\s+/g,'');
['集中式','分散式','延迟差异化'].forEach(k=>ok(stText.indexOf(k)>=0,'结构形态节含 '+k));
ok(stText.indexOf('资产轻重')>=0&&stText.indexOf('复杂度')>=0,'结构形态节含资产与复杂度概念');

console.log('== 双 Tab：方法主线 / 计算可选 ==');
const tabs=[].slice.call(d.querySelectorAll('#methodTabs .tab'));
ok(tabs.length===2,'规划方法节有 2 个 Tab，实际 '+tabs.length);
ok(tabs[0].getAttribute('data-tab')==='steps'&&tabs[0].classList.contains('on'),'默认选中「方法与步骤」');
ok(tabs[1].getAttribute('data-tab')==='calc'&&!tabs[1].classList.contains('on'),'「展开计算」默认未选中');
ok(d.getElementById('tab-steps').classList.contains('on'),'默认显示方法面板');
ok(!d.getElementById('tab-calc').classList.contains('on'),'计算面板默认隐藏');
const stepsText=d.getElementById('tab-steps').textContent.replace(/\s+/g,'');
['读需求与约束','定目标并排优先级','划需求区域与供应分区','选结构形态与层级数','选址与产能配置','定库位与流路','压力测试与滚动复评'].forEach(k=>{
  ok(stepsText.indexOf(k)>=0,'方法主线含步骤 '+k);
});
ok(stepsText.indexOf('总成本=')<0&&stepsText.indexOf('平方根')<0,'方法面板不放数学公式');
ok(!d.querySelector('#tab-steps #structBody')&&!d.querySelector('#tab-steps #nodeBody'),'方法 Tab 内没有计算器');
ok(!!d.querySelector('#tab-calc #structBody')&&!!d.querySelector('#tab-calc #nodeBody'),'计算区位于计算 Tab 内');
tabs[1].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-calc').classList.contains('on'),'点击切到计算 Tab');
tabs[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-steps').classList.contains('on'),'点击切回方法 Tab');
ok(typeof P.switchTab==='function','暴露 switchTab 钩子');
P.switchTab('calc');ok(d.getElementById('tab-calc').classList.contains('on'),'钩子 switchTab 可用');

console.log('== 集中 vs 分散总成本 ==');
const s=P.getStruct();
ok(Math.abs(s.centralTotal-1285150.68)<2,'集中式总成本约 128.5 万元');
ok(Math.abs(s.distributedTotal-906575.34)<2,'分散式总成本约 90.7 万元');
ok(s.diff<0&&s.winner==='分散式','默认参数下分散式更优');
ok(d.querySelectorAll('#structBody tr').length===5,'成本对比表 5 行');
ok(d.getElementById('structRule').textContent.indexOf('分散式')>=0,'结论指向分散式');
// 提高分散固定成本后翻盘
d.getElementById('cF2').value='600000';
const s2=P.calcStruct();
ok(s2.winner==='集中式'&&d.getElementById('structRule').textContent.indexOf('集中式')>=0,'固定成本升高后结论翻盘');

console.log('== 节点数曲线 ==');
const n=P.getNodes();
ok(n.rows===12,'比较 1–12 个节点');
ok(n.best===4,'默认最优节点数为 4');
ok(Math.abs(n.bestTotal-666575.34)<2,'最优总成本约 66.7 万元');
ok(d.querySelectorAll('#nodeBody tr').length===12,'节点数表 12 行');
ok(d.querySelectorAll('#nodeBody tr.best').length===1,'最优行有高亮');
ok(d.querySelectorAll('#nodeChart circle').length===12,'曲线图 12 个节点标记');
ok(d.getElementById('nodeRule').textContent.indexOf('4 个')>=0,'结论给出最优节点数');
// 上限改为 3
d.getElementById('nMax').value='3';
const n2=P.calcNodes();
ok(n2.rows.length===3&&n2.best===3,'比较上限改为 3 时最优为 3');

console.log('== 行业做法与误区 ==');
ok(d.querySelectorAll('#benchmark .icard').length===6,'行业做法 6 张卡');
ok(d.querySelectorAll('#pitfalls .rt tbody tr').length===6,'常见误区 6 行');
ok(d.getElementById('pitfalls').textContent.indexOf('组织架构')>=0,'误区覆盖按组织定仓');
ok(d.getElementById('benchmark').textContent.indexOf('复杂度')>=0,'行业做法关联复杂度');

console.log('== 接站内 ==');
ok(d.getElementById('link').textContent.indexOf('w12')>=0,'关联五本书 w12');
ok(d.getElementById('link').textContent.indexOf('w25')>=0,'关联 MPS/MRP w25');
ok(d.getElementById('link').textContent.indexOf('w29')>=0,'关联风险韧性 w29');
ok(d.querySelector('#link a[href="/scm-framework/"]')!==null,'链接框架页');

console.log('== 首页挂载 ==');
const hw=load('web/index.html',{runScripts:'outside-only'});
const hd=hw.document;
const card=hd.querySelector('.work[data-w="w30"]');
ok(!!card,'首页存在 w30 卡片');
ok(card&&card.getAttribute('href')==='/supply-network-design/','w30 指向 /supply-network-design/');
const supplyWorks=[].slice.call(hd.querySelectorAll('.work[data-cat=supply]'));
ok(supplyWorks.length>=9,'供应链卡片数 ≥9，实际 '+supplyWorks.length);
const allChip=hd.querySelector('.chip[data-f="all"] i');
ok(allChip&&parseInt(allChip.textContent,10)===hd.querySelectorAll('.catalog .work').length,'全部目录计数与实际一致');
const supplyChip=hd.querySelector('.chip[data-f="supply"] i');
ok(supplyChip&&parseInt(supplyChip.textContent,10)===supplyWorks.length,'供应链计数与实际一致');
const band=hd.querySelector('#cat-supply .num');
ok(band&&band.textContent.indexOf(String(supplyWorks.length).padStart(2,'0')+' ENTRY')>=0,'cat-band 计数与实际一致');
const order=hd.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
ok(order&&order[1].indexOf("'w30'")>=0,'顺序数组 supply 含 w30');

console.log('\n结果: '+pass+' 通过, '+fail+' 失败');
process.exit(fail?1:0);
