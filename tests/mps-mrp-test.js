#!/usr/bin/env node
/* MPS/MRP 落地页 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== mps-mrp 页面结构 ==');
const w=load('web/mps-mrp/index.html');
const d=w.document;
ok(d.title.includes('主生产计划')&&d.title.includes('物料需求'),'标题含 MPS 与 MRP');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/mps-mrp/"]'),'canonical 指向新页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['hierarchy','mps','engine','line','pitfalls','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('svg.mapsvg').length===5,'五张主图（体系/围栏/运算/链路/BOM），实际 mapsvg '+d.querySelectorAll('svg.mapsvg').length);
ok(d.querySelectorAll('svg').length>=5,'SVG 图示总数 ≥5，实际 '+d.querySelectorAll('svg').length);
const txt=d.body.textContent.replace(/\s+/g,'');
['S&OP','时间围栏','粗能力','毛需求','净需求','提前期','低层码','MRP 紧张症','工位'].forEach(k=>{
  ok(txt.indexOf(k.replace(/\s/g,''))>=0,'正文含关键概念 '+k);
});
ok(d.querySelector('footer').textContent.includes('v1.0'),'页脚有可见版本号');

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
['/engine-plant/','/motor-production/','/scm-resources/','/scm-framework/'].forEach(h=>{
  ok(!!d.querySelector('a[href="'+h+'"]'),'存在站内链接 '+h);
});

console.log('== 首页挂载 ==');
const hw=load('web/index.html',{runScripts:'outside-only'});
const hd=hw.document;
const card=hd.querySelector('.work[data-w="w25"]');
ok(!!card,'首页存在 w25 卡片');
if(card){
 ok(card.getAttribute('href')==='/mps-mrp/','w25 指向 /mps-mrp/');
 ok(card.textContent.includes('MPS'),'卡片标题含 MPS');
 ok(card.getAttribute('data-cat')==='supply','卡片归入供应链分类');
 const edits=card.querySelectorAll('[data-edit^="w25."]');
 ok(edits.length>=4,'w25 卡片含 '+edits.length+' 个可编辑字段');
}
ok(hd.querySelector('[data-f=supply] i').textContent==='05','供应链分类计数 05');
ok(hd.querySelector('#cat-supply .num').textContent.trim()==='05 ENTRY','cat-band 显示 05 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent===String(hd.querySelectorAll('.catalog .work').length),'全部目录计数与实际卡片数一致');
const om=hd.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
ok(!!om&&om[1].indexOf("'w25'")>=0,'顺序引擎 supply 数组含 w25：'+(om&&om[1]));
const order=om&&om[1].split(',').map(s=>s.trim().replace(/'/g,''));
if(order){
 ok(order[0]==='w24'&&order[1]==='w25','框架页在前、MPS/MRP 紧随其后');
}
const works=[].slice.call(hd.querySelectorAll('.work[data-cat=supply]'));
ok(works.length===5,'供应链共 5 张卡片，实际 '+works.length);
ok(works[1]===card||works[1].getAttribute('data-w')==='w25','w25 在 DOM 中排第二位');

console.log('\n通过 '+pass+' 项，失败 '+fail+' 项');
process.exit(fail?1:0);
