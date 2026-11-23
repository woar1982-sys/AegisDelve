#!/usr/bin/env node
/* 供应链领域框架总览页 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== scm-framework 页面 ==');
const w=load('web/scm-framework/index.html');
w.Element.prototype.scrollIntoView=function(){};
const d=w.document;
ok(d.title.includes('领域框架总览'),'标题含页面名');
['overview','domains','pages','roadmap','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(w.__SCF__&&typeof w.__SCF__.render==='function','暴露 __SCF__ 测试钩子');

/* 领域数据：10 块、状态分布、SCOR 六流程映射 */
const DM=w.__SCF__.DOMAINS;
ok(DM.length===10,'领域卡 10 块，实际 '+DM.length);
const byState=s=>DM.filter(x=>x.state===s).length;
ok(byState('full')===10,'已覆盖 10 块（十块领域全齐），实际 '+byState('full'));
ok(byState('part')===0,'部分覆盖 0 块，实际 '+byState('part'));
ok(byState('gap')===0,'待建 0 块（主干六格已补齐），实际 '+byState('gap'));
ok(DM.map(x=>x.id).join()==='d-1,d-2,d-3,d-4,d-5,d-6,d-7,d-8,d-9,d-10','领域编号 d-1..d-10 连续');
['MPS / MRP','物流','包装','逆向'].forEach(k=>{
  const f=DM.filter(x=>x.state==='full');
  ok(f.some(x=>x.name.includes(k.split(' ')[0])||x.has.includes(k.replace('MPS / MRP','MRP'))),'已覆盖含关键领域 '+k);
});
['d-4','d-5','d-6','d-7'].forEach(id=>{
  const x=DM.filter(o=>o.id===id)[0];
  ok(x&&x.state==='full'&&x.links.length>0,'补页领域 '+id+' 标为已覆盖且挂了链接');
});

/* 总览图：统筹层 + 6 流程 + 3 横切，共 10 个可点节点，目标都存在 */
const nodes=[].slice.call(d.querySelectorAll('#overview .nd[data-goto]'));
ok(nodes.length===10,'总览图 10 个可点节点，实际 '+nodes.length);
const gotos=nodes.map(n=>n.getAttribute('data-goto'));
ok(gotos.every(id=>!!d.getElementById(id)),'所有总览节点都有对应领域卡：'+gotos.join(','));
ok(gotos[0]==='d-1','统筹层指向 d-1 战略与网络设计');
ok(gotos[1]==='d-2','Plan 计划指向 d-2 预测计划库存（非 d-3）');
ok(gotos.indexOf('d-4')>=0&&gotos.indexOf('d-5')>=0,'Transform/Fulfill 指向生产与物流缺口');
/* SVG 状态色：绿/琥珀/灰虚线都要出现 */
const svg=d.querySelector('#overview svg');
ok(svg&&svg.innerHTML.includes('#3b6d11'),'SVG 有已覆盖绿');
ok(svg&&svg.innerHTML.includes('#854f0b'),'SVG 有部分覆盖琥珀');
ok(svg&&!svg.innerHTML.includes('stroke-dasharray'),'SVG 主干六格已无灰虚线待建框');
ok(svg&&svg.innerHTML.includes('#534ab7'),'SVG 有统筹层紫');
ok(svg&&svg.getAttribute('viewBox')==='0 0 1400 700','总览图 viewBox 固定');

/* 总览点击 → 滚动 + 高亮 */
let scrolled=0;
w.Element.prototype.scrollIntoView=function(){scrolled++;};
nodes[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(scrolled>=1,'点总览节点触发 scrollIntoView');

/* 筛选 chip */
const chips=[].slice.call(d.querySelectorAll('.fchip'));
ok(chips.length===4,'筛选 4 档，实际 '+chips.length);
function cards(){return [].slice.call(d.querySelectorAll('.dcard'));}
ok(cards().length===10,'默认渲染 10 块领域卡，实际 '+cards().length);
const chipGap=d.querySelector('.fchip[data-f=gap]');
chipGap.dispatchEvent(new w.Event('click',{bubbles:true}));
ok(cards().length===0,'筛选 gap 后渲染 0 块（无待建），实际 '+cards().length);
d.querySelector('.fchip[data-f=full]').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(cards().length===10&&cards().every(c=>c.getAttribute('data-state')==='full'),'full 筛选 10 块全为已覆盖');
d.querySelector('.fchip[data-f=all]').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(cards().length===10,'恢复全部 10 块');
ok(d.getElementById('dcnt').textContent.includes('待建 0'),'计数文案含待建 0');

/* 三页归位 + 路线图 */
const pcs=[].slice.call(d.querySelectorAll('#pages .pcard'));
ok(pcs.length===4,'三页归位 4 张卡（含本页），实际 '+pcs.length);
const links=pcs.map(p=>p.querySelector('a.go').getAttribute('href'));
ok(links.includes('/supply-chain/')&&links.includes('/supply-chain-reading-map/')&&links.includes('/scm-resources/'),'三张已有页链接齐全');
const rows=[].slice.call(d.querySelectorAll('#roadmap table.rt tbody tr'));
ok(rows.length===6,'路线图 6 条建议，实际 '+rows.length);
ok(rows.filter(r=>r.querySelector('.pri.done')).length===6,'六项建议全部标为已完成');
ok(rows.filter(r=>r.querySelector('.pri.p2')).length===0,'无剩余待建建议');
ok(rows.some(r=>r.innerHTML.indexOf('/risk-resilience/')>=0),'风险韧性已挂 w29 链接');
ok(rows.some(r=>r.innerHTML.indexOf('/supply-network-design/')>=0),'战略网络设计已挂 w30 链接');
const rt=d.getElementById('roadmap').textContent;
ok(rt.includes('MPS')&&rt.includes('物流')&&rt.includes('包装')&&rt.includes('逆向')&&rt.includes('韧性'),'路线图含五大补页方向');
ok(d.getElementById('source').textContent.includes('SCOR DS')&&d.getElementById('source').textContent.includes('w22'),'口径节声明 SCOR 骨架与 w22 边界');

/* 首页挂载 */
console.log('== 首页挂载 ==');
const hd=new JSDOM(fs.readFileSync(path.join(ROOT,'web/index.html'),'utf8'),{url:'https://aegisdelve.com/'}).window.document;
const card=hd.querySelector('a.work[data-w="w24"]');
ok(!!card,'首页有 w24 卡片');
if(card){
  ok(card.getAttribute('href')==='/scm-framework/','w24 指向 /scm-framework/');
  ok(card.getAttribute('data-cat')==='supply','w24 归在 supply 分类');
  ok(card.textContent.includes('一整套框架'),'w24 卡片标题含框架');
  const order=hd.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
  ok(order&&order[1].includes('w24'),'顺序引擎 supply 数组含 w24');
  ok(order&&order[1].indexOf("'w24'")===0,'w24 置于供应链分类首位（框架先行）');
  const supplyChip=hd.querySelector('.rail .chip[data-f="supply"]');
  const supplyCount=hd.querySelectorAll('.work[data-cat="supply"]').length;
  ok(supplyChip&&supplyChip.textContent.indexOf(String(supplyCount).padStart(2,'0'))>=0,'供应链 chip 计数与实际卡片数一致（'+supplyCount+'）');
  const band=hd.querySelector('#cat-supply .num');
  ok(band&&band.textContent.indexOf(String(supplyCount).padStart(2,'0')+' ENTRY')>=0,'供应链 band 计数与卡片数一致');
  const allChip=hd.querySelector('.chip[data-f="all"]');
  const allCount=hd.querySelectorAll('.catalog .work').length;
  ok(allChip&&allChip.textContent.indexOf(String(allCount))>=0,'全部目录计数与实际卡片数一致（'+allCount+'）');
  ok(order&&order[1].indexOf("'w25'")>order[1].indexOf("'w24'"),'w25 紧随框架页之后（P0 补页先落地）');
}

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
