#!/usr/bin/env node
/* 供应链领域框架总览页 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== scm-framework 页面 ==');
const w=load('web/scm/index.html');
w.Element.prototype.scrollIntoView=function(){};
const d=w.document;
ok(d.title.includes('领域框架总览'),'标题含页面名');
['overview','domains','pages','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
/* 新框架页为 SCOR 主线重写版：12 张领域卡 + 10 个总览节点，无测试钩子 */
const nodes=[].slice.call(d.querySelectorAll('#overview .nd[data-goto]'));
ok(nodes.length===10,'总览图 10 个可点节点，实际 '+nodes.length);
const gotos=nodes.map(n=>n.getAttribute('data-goto'));
ok(gotos.every(id=>!!d.getElementById(id)),'所有总览节点都有对应目标：'+gotos.join(','));
['t-plan','t-transform','t-fulfill','t-return','t-orch'].forEach(id=>ok(gotos.includes(id),'总览含 SCOR 节点 '+id));
const svg=d.querySelector('#overview svg');
ok(svg&&svg.getAttribute('viewBox')==='0 0 1400 584','总览图 viewBox 固定');
ok(!!d.getElementById('terms')&&!!d.getElementById('deepdive'),'名词深度解读与术语表章节存在');
let scrolled=0;
w.Element.prototype.scrollIntoView=function(){scrolled++;};
nodes[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(scrolled>=1,'点总览节点触发 scrollIntoView');
ok(d.querySelectorAll('.fchip').length===0,'覆盖状态筛选器已移除');
ok(!d.getElementById('dcnt'),'覆盖计数文案已移除');
function cards(){return [].slice.call(d.querySelectorAll('.dcard'));}
ok(cards().length===12,'渲染 12 块领域卡，实际 '+cards().length);
ok(d.querySelectorAll('.dcard .st').length===0,'领域卡无覆盖状态徽章');
ok(!d.querySelector('.dcard .gapnote'),'领域卡无「缺口」标注');

/* 参考资料 */
const pcs=[].slice.call(d.querySelectorAll('#pages .pcard'));
ok(pcs.length===4,'参考资料 4 张卡（含本页），实际 '+pcs.length);
const links=pcs.map(p=>p.querySelector('a.go').getAttribute('href'));
ok(links.includes('/scm/books/')&&links.includes('/scm/reading-map/')&&links.includes('/scm/resource-map/'),'三份参考资料链接齐全');
ok(d.getElementById('source').textContent.includes('SCOR DS')&&d.getElementById('source').textContent.includes('材料选型')&&!d.getElementById('source').textContent.includes('覆盖判断'),'口径节保留来源与边界、去掉覆盖判断记录');

/* SCOR DS 英文全称：首屏、术语表、深度解读出处 */
const SCOR_FULL='Supply Chain Operations Reference Digital Standard';
ok(d.querySelector('.hero .sub').textContent.includes('SCOR DS（'+SCOR_FULL+'）'),'首屏首次出现 SCOR DS 已补官方英文全称');
const scordsRow=[].slice.call(d.querySelectorAll('#terms .rt tbody tr')).filter(r=>r.cells[0]&&r.cells[0].textContent.trim()==='SCOR DS')[0];
ok(!!scordsRow&&scordsRow.cells[1].textContent.trim()===SCOR_FULL,'缩写术语表补 SCOR DS 官方英文全称');
ok(!!scordsRow&&scordsRow.cells[2].textContent.trim()==='供应链运营参考数字化标准','缩写术语表补 SCOR DS 标准中文');
ok(d.getElementById('deepdive').textContent.includes('The purpose and structure of the Supply Chain Operations Reference Digital Standard (SCOR DS) framework.'),'深度解读附 ASCM 官网原句');

/* 名词深度解读第五节：全球供应链权威组织速查（国际 7 + 国内 5） */
const deep=d.getElementById('deepdive'),deepTxt=deep.textContent;
ok(deepTxt.includes('五、全球供应链权威组织速查'),'深度解读新增第五节「全球供应链权威组织速查」');
const orgTable=[].slice.call(deep.querySelectorAll('table.rt')).pop();
ok(!!orgTable,'第五节含权威组织速查表');
const orgRows=orgTable?[].slice.call(orgTable.querySelectorAll('tbody tr')):[];
ok(orgRows.length===14,'组织表 2 个分组行 + 12 家组织，实际 '+orgRows.length);
ok(deepTxt.includes('国际组织 · 7 家')&&deepTxt.includes('中国组织 · 5 家'),'分组标题标出 7 家国际 + 5 家国内');
['ISO 国际标准化组织','ITU 国际电信联盟','GS1','ASCM','CSCMP','WCO 世界海关组织','UN/CEFACT（UNECE）','市场监管总局 / 国家标准委（SAMR/SAC）','中国物流与采购联合会 CFLP','中国物品编码中心（GS1 China）','SAC/TC 573 现代供应链标准工作组','中国标准化研究院 / SAC/TC 151'].forEach(n=>ok(deepTxt.includes(n),'组织表含 '+n));
ok(deepTxt.includes('ISO/IEC 19987:2024')&&deepTxt.includes('ITU-T Y.4910'),'表内标准带可核验编号');
ok(deepTxt.includes('国际秘书处设在中国国家标准委（SAC）')&&deepTxt.includes('国内技术对口'),'ISO/TC 344 秘书处口径正确（SAC 国际 / 中物联国内对口）');
ok(deepTxt.includes('没有一个统一的「全国供应链管理标准化技术委员会」'),'纠正「全国统一供应链标委会」误传');
ok(!deepTxt.includes('GB/T 24420-2026'),'未写入未核实的 GB/T 24420-2026');

/* 首页挂载 */
console.log('== 首页挂载 ==');
const hd=new JSDOM(fs.readFileSync(path.join(ROOT,'web/index.html'),'utf8'),{url:'https://aegisdelve.com/'}).window.document;
const card=hd.querySelector('a.work[data-w="w24"]');
ok(!!card,'首页有 w24 卡片');
if(card){
  ok(card.getAttribute('href')==='/scm/','w24 指向 /scm/');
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
