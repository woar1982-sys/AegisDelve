#!/usr/bin/env node
/* MPS/MRP 落地页 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== mps-mrp 页面结构 ==');
const w=load('web/scm/transform/mps-mrp/index.html');
const d=w.document;
ok(d.title.includes('主生产计划')&&d.title.includes('物料需求'),'标题含 MPS 与 MRP');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/scm/transform/mps-mrp/"]'),'canonical 指向新页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['hierarchy','mps','engine','line','benchmark','pitfalls','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('svg.mapsvg').length>=5,'主图 ≥5 张（含并入的调研页图示），实际 mapsvg '+d.querySelectorAll('svg.mapsvg').length);
ok(d.querySelectorAll('svg').length>=5,'SVG 图示总数 ≥5，实际 '+d.querySelectorAll('svg').length);
const txt=d.body.textContent.replace(/\s+/g,'');
['S&OP','时间围栏','粗能力','毛需求','净需求','提前期','低层码','MRP 紧张症','工位'].forEach(k=>{
  ok(txt.indexOf(k.replace(/\s/g,''))>=0,'正文含关键概念 '+k);
});
ok(!/v\\d+\\.\\d+/.test(d.querySelector('footer').textContent),'页脚无开发版本号');

console.log('== 双 Tab：概念主线 / 计算可选 ==');
const tabs=[].slice.call(d.querySelectorAll('#engineTabs .tab'));
ok(tabs.length===2,'MRP 节有 2 个 Tab，实际 '+tabs.length);
ok(tabs[0].getAttribute('data-tab')==='method'&&tabs[0].classList.contains('on'),'默认选中「方法与步骤」');
ok(tabs[1].getAttribute('data-tab')==='calc'&&!tabs[1].classList.contains('on'),'「展开计算」默认未选中');
ok(d.getElementById('tab-method').classList.contains('on'),'默认显示方法面板');
ok(!d.getElementById('tab-calc').classList.contains('on'),'计算面板默认隐藏');
ok(!!d.querySelector('#tab-method .panel'),'方法面板有内容区块');
const methodText=d.getElementById('tab-method').textContent.replace(/\s+/g,'');
['毛需求从哪来','可用库存怎么算','净需求逐周滚动','批量与提前期一起定','落地五步','清主数据','定口径','滚动运算','下发执行','闭环回报'].forEach(k=>{
  ok(methodText.indexOf(k)>=0,'方法面板含描述性步骤 '+k);
});
ok(methodText.indexOf('√')<0&&methodText.indexOf('ceil(')<0,'方法面板不放数学公式，公式留在计算 Tab');
ok(!!d.querySelector('#tab-calc .calc-wrap')&&!!d.querySelector('#tab-calc #mrpTable'),'参数与展开表位于计算 Tab 内');
ok(!!d.querySelector('#tab-calc .fml'),'批量公式位于计算 Tab 内');
ok(!d.querySelector('#tab-method #mrpTable'),'方法 Tab 内没有计算表');
tabs[1].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-calc').classList.contains('on')&&!d.getElementById('tab-method').classList.contains('on'),'点击切到计算 Tab');
ok(tabs[1].classList.contains('on')&&!tabs[0].classList.contains('on'),'Tab 按钮高亮同步切换');
tabs[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('tab-method').classList.contains('on')&&!d.getElementById('tab-calc').classList.contains('on'),'点击切回方法 Tab');
ok(typeof w.__MRP__.switchTab==='function','暴露 switchTab 钩子');

console.log('== 行业标杆做法 ==');
const bm=d.getElementById('benchmark');
ok(!!bm,'存在行业做法章节');
ok(bm.textContent.includes('平准化')&&bm.textContent.includes('稳定节拍'),'含丰田平准化与节拍');
ok(bm.textContent.includes('延迟差异化')&&bm.textContent.includes('模块化 BOM'),'含延迟差异化与模块化 BOM');
ok(bm.textContent.includes('S&OP')&&bm.textContent.includes('时间围栏'),'含计划分层与时间围栏');
ok(bm.textContent.includes('完美订单履行率'),'含 SCOR 绩效反向校验');
ok(bm.textContent.includes('日滚动')&&bm.textContent.includes('执行实时回写'),'含日滚动闭环');
ok(bm.querySelectorAll('.icard').length===6,'行业做法共 6 张卡，实际 '+bm.querySelectorAll('.icard').length);
ok(!!d.querySelector('.hd nav a[href="#benchmark"]'),'导航含行业做法入口');
const bmSecs=[].slice.call(d.querySelectorAll('.sec-h .no')).map(x=>x.textContent.trim());
ok(bmSecs.join(',')==='01,02,03,04,05,06,07,08','八节编号连续：'+bmSecs.join(','));

console.log('== 默认 MRP 计算 ==');
ok(w.__MRP__&&typeof w.__MRP__.calc==='function','暴露 __MRP__ 测试钩子');
const P=w.__MRP__;
const rows=P.getRows();
ok(rows.length===6,'默认渲染 6 周，实际 '+rows.length);
ok(d.querySelectorAll('#mrpBody tr').length===6,'表格渲染 6 行');
ok(d.querySelectorAll('#mrpBody tr:first-child td').length===7,'表格 7 列（项目+6周）');
ok(rows[0].gr===40&&rows[1].gr===50&&rows[2].gr===60,'毛需求读入正确');
ok(rows[0].sr===40&&rows[2].sr===80,'计划接收读入正确 1:40,3:80');
ok(rows[0].nr===0&&rows[0].pab===60,'W1：库存+在途覆盖需求，净需求 0');
ok(rows[1].nr===10&&rows[1].pab===20,'W2：缺口 10，补后库存回到安全库存 20');
ok(rows[2].nr===0&&rows[2].pab===40,'W3：80 在途到货，库存 40');
ok(rows[3].nr===30&&rows[3].pab===20,'W4：缺口 30');
ok(rows[4].nr===40&&rows[5].nr===40,'W5/W6 各缺 40');
ok(rows[0].por===10&&rows[2].por===30&&rows[3].por===40&&rows[4].por===40,'提前期 1 周：下达前移一格');
ok(rows.every(r=>r.pab>=20),'LFL 下各周预计可用库存不低于安全库存 20');
ok(d.querySelector('#ruleNote').textContent.includes('LFL'),'规则说明显示 LFL');

console.log('== 批量规则切换 ==');
P.setPreset('FOQ');
let foq=P.getRows();
ok(d.querySelector('#pRule').value==='FOQ','FOQ 预设切换下拉');
ok(foq[0].por===50&&foq[2].por===50,'FOQ 固定批量 50：下达按 50 取整');
ok(foq[1].porc===50,'W2 净需求 10 → 计划接收向上取整到 50');
ok(d.querySelector('#ruleNote').textContent.includes('固定批量'),'规则说明切到 FOQ');
P.setPreset('POQ');
let poq=P.getRows();
ok(d.querySelector('#pRule').value==='POQ','POQ 预设切换下拉');
ok(poq[0].porc===10&&poq[2].porc===30,'POQ 每 2 周汇总：W1=10，W3=0+30');
ok(poq[1].porc===0&&poq[3].porc===0,'POQ 非周期起点不下单');
P.setPreset('LFL');
ok(P.getRows()[0].por===10,'切回 LFL 恢复基准结果');

console.log('== 参数交互与边界 ==');
const init=w.document.getElementById('pInit');
init.value='0';init.dispatchEvent(new w.Event('input',{bubbles:true}));
ok(P.getParams().init===0,'输入事件更新期初库存');
ok(P.getRows()[0].nr>0,'期初库存归零后出现缺口');
init.value='60';init.dispatchEvent(new w.Event('change',{bubbles:true}));
ok(P.getParams().init===60,'change 事件同样生效');
const gr=w.document.getElementById('pGR');
gr.value='10,10';gr.dispatchEvent(new w.Event('input',{bubbles:true}));
ok(P.getParams().gr.length===6&&P.getParams().gr[1]===10&&P.getParams().gr[2]===0,'毛需求不足 6 周时补零');
gr.value='40,50,60,50,40,40';gr.dispatchEvent(new w.Event('input',{bubbles:true}));
const sr=w.document.getElementById('pSR');
sr.value='bad,2:20,9:99';sr.dispatchEvent(new w.Event('input',{bubbles:true}));
ok(P.getParams().sr[1]===20&&P.getParams().sr[8]===undefined,'非法/越界计划接收被忽略');
sr.value='1:40,3:80';sr.dispatchEvent(new w.Event('input',{bubbles:true}));

console.log('== calc 独立计算（不改页面状态） ==');
const before=JSON.stringify(P.getParams());
const r=P.calc({init:0,ss:0,lt:0,rule:'LFL',gr:[10,20,30],sr:[0,0,0]});
ok(r.length===6,'calc 补齐 6 周');
ok(r[0].nr===10&&r[1].nr===20&&r[2].nr===30,'零库存零安全库存时净需求=毛需求');
ok(r[0].por===10&&r[1].por===20&&r[2].por===30,'提前期 0 时下达与接收同周');
ok(JSON.stringify(P.getParams())===before,'calc 不污染页面当前参数');
const short=P.calc({init:0,ss:0,lt:2,rule:'LFL',gr:[0,0,10,0,0,0],sr:[0,0,0,0,0,0]});
ok(short[2].nr===10&&short[2].por===0&&short[0].por===10,'提前期 2 周：第 3 周需求在第 1 周下达');
const tooLate=P.calc({init:0,ss:0,lt:2,rule:'LFL',gr:[10,0,0,0,0,0],sr:[0,0,0,0,0,0]});
ok(tooLate[0].nr===10&&tooLate.every(x=>x.por===0),'需求落在计划窗口之前时不伪造成下达');
const neg=P.calc({init:0,ss:0,lt:1,rule:'LFL',gr:[0,0,0],sr:[0,0,50]});
ok(neg.every(x=>x.nr===0),'未来在途不会凭空产生负净需求');

console.log('== 图表与首屏可读性 ==');
ok(d.querySelectorAll('#mrpChart rect').length>=13,'柱状图有坐标线与柱体，实际 '+d.querySelectorAll('#mrpChart rect').length);
ok(d.querySelector('#mrpChart').textContent.includes('W6'),'图表含 W6 刻度');
ok(d.querySelector('#mrpChart').getAttribute('viewBox')==='0 0 1200 300','图表 viewBox 固定，等比放大');
const svgs=[].slice.call(d.querySelectorAll('svg'));
ok(svgs.every(s=>s.querySelector('rect')&&s.querySelector('rect').getAttribute('width')==='100%'||s.getAttribute('viewBox')),'所有 SVG 有 viewBox 或白底矩形');
ok(svgs.every(s=>s.textContent.length>0),'所有 SVG 含可读文字');

console.log('== 站内互链 ==');
['/engine-plant/','/motor-production/','/scm/resource-map/','/scm/'].forEach(h=>{
  ok(!!d.querySelector('a[href="'+h+'"]'),'存在站内链接 '+h);
});

console.log('== 首页挂载 ==');
const hw=load('web/index.html',{runScripts:'outside-only'});
const hd=hw.document;
const card=hd.querySelector('.work[data-w="w25"]');
ok(!!card,'首页存在 w25 卡片');
if(card){
 ok(card.getAttribute('href')==='/scm/transform/mps-mrp/','w25 指向 /scm/transform/mps-mrp/');
 ok(card.textContent.includes('MPS'),'卡片标题含 MPS');
 ok(card.getAttribute('data-cat')==='supply','卡片归入供应链分类');
 const edits=card.querySelectorAll('[data-edit^="w25."]');
 ok(edits.length>=4,'w25 卡片含 '+edits.length+' 个可编辑字段');
}
const supplyCount=hd.querySelectorAll('.work[data-cat=supply]').length;
ok(parseInt(hd.querySelector('[data-f=supply] i').textContent,10)===supplyCount,'供应链分类计数与实际卡片数一致（'+supplyCount+'）');
ok(hd.querySelector('#cat-supply .num').textContent.trim().indexOf(String(supplyCount).padStart(2,'0'))>=0,'cat-band 计数与卡片数一致');
ok(hd.querySelector('[data-f=all] i').textContent===String(hd.querySelectorAll('.catalog .work').length),'全部目录计数与实际卡片数一致');
const om=hd.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
ok(!!om&&om[1].indexOf("'w25'")>=0,'顺序引擎 supply 数组含 w25：'+(om&&om[1]));
const order=om&&om[1].split(',').map(s=>s.trim().replace(/'/g,''));
if(order){
 const expect=['w24','w30','w53','w54','w25','w28','w59','w26','w31','w27','w29','w55','w56','w57','w21','w12','w20'];
 ok(order.join(',')===expect.join(','),'供应链顺序为总纲→战略→采购→计划→订单→物流→包装→风险→绩效→绿色→数字→参考资料：'+order.join(','));
}
const works=[].slice.call(hd.querySelectorAll('.work[data-cat=supply]'));
ok(works.length===supplyCount,'供应链卡片数与分类计数一致，实际 '+works.length);
ok(works[4]===card||works[4].getAttribute('data-w')==='w25','w25 在 DOM 中排第五位（总纲、战略、采购、计划之后）');
ok(works.map(w=>w.getAttribute('data-w')).join(',')==='w24,w30,w53,w54,w25,w28,w59,w26,w31,w27,w29,w55,w56,w57,w21,w12,w20','DOM 顺序与逻辑顺序一致，参考资料与调研页置底');

console.log('\n通过 '+pass+' 项，失败 '+fail+' 项');
process.exit(fail?1:0);
