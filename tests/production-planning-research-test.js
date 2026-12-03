#!/usr/bin/env node
/* 生产计划调研页 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){
  const errors=[];
  const dom=new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'});
  dom.window.addEventListener('error',e=>errors.push(e.message||String(e)));
  return {w:dom.window,d:dom.window.document,errors};
}

console.log('== 生产计划调研页 ==');
const {w,d,errors}=load('web/production-planning-research/index.html');
w.Element.prototype.scrollIntoView=function(){};
ok(errors.length===0,'页面零 JS 错误 '+JSON.stringify(errors.slice(0,2)));
ok(d.title.includes('生产计划调研'),'标题含页面名');
['overview','sec-road','sec-factory','sec-plan','sec-benchmark','sec-deep','sec-takeaway'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelector('.hero .kick').textContent.includes('生产计划调研'),'eyebrow 中文化');
ok(!/^\s*[A-Z]{4,}/.test(d.querySelector('.hero .kick').textContent.trim()),'首屏无英文 kick');

const cards=[].slice.call(d.querySelectorAll('.vcard'));
ok(cards.length===26,'片源卡 26 张，实际 '+cards.length);
const counts={road:0,factory:0,plan:0};
cards.forEach(c=>{const k=c.getAttribute('data-cat');if(k in counts)counts[k]++;});
ok(counts.road===8&&counts.factory===10&&counts.plan===8,'三线数量为 8/10/8，实际 '+counts.road+'/'+counts.factory+'/'+counts.plan);
ok(d.querySelectorAll('#sec-road .vcard').length===8&&d.querySelectorAll('#sec-factory .vcard').length===10&&d.querySelectorAll('#sec-plan .vcard').length===8,'章节内卡片数与筛选标签一致');
cards.forEach(c=>ok(c.querySelector('h3')&&c.querySelector('.why')&&c.querySelector('.pts'),'卡片写明片名、定位与看点：'+(c.querySelector('h3')||{}).textContent));

const ext=[].slice.call(d.querySelectorAll('a[href^="http"]'));
ok(ext.length>=26,'外链不少于 26 条，实际 '+ext.length);
ok(ext.every(a=>a.getAttribute('target')==='_blank'&&/noopener/.test(a.getAttribute('rel')||'')),'所有外链均带 _blank 与 noopener');
ok(d.querySelector('.vcard.dead')&&d.querySelector('.vcard.dead').textContent.includes('已下架'),'失效片源明确标注已下架');

console.log('== 标杆模式对照 ==');
const nav=d.querySelector('.hd nav a[href="#sec-benchmark"]');
ok(!!nav&&nav.textContent.trim()==='标杆模式','导航含标杆模式入口');
const benchSec=d.getElementById('sec-benchmark');
ok(!!benchSec&&benchSec.querySelector('.sec-h h2').textContent.includes('04'),'标杆模式章节编号 04');
ok(d.getElementById('sec-deep').querySelector('h2').textContent.includes('05'),'策略深挖章节编号 05');
ok(d.getElementById('sec-takeaway').querySelector('h2').textContent.includes('06'),'调研结论顺延为 06');
ok(!!d.querySelector('.hd nav a[href="#sec-deep"]'),'导航含策略深挖入口');
const cmps=[].slice.call(benchSec.querySelectorAll('.cmp'));
ok(cmps.length===2,'丰田与本田两张对照卡，实际 '+cmps.length);
ok(cmps[0].classList.contains('toyota')&&cmps[0].querySelector('.verd').textContent.includes('基本准确'),'丰田卡标注基本准确');
ok(cmps[1].classList.contains('honda')&&cmps[1].querySelector('.verd').textContent.includes('收窄'),'本田卡标注方向对但需收窄');
ok(cmps[0].textContent.includes('ALC')&&cmps[0].textContent.includes('物流平准化'),'丰田卡含 ALC 与物流平准化修正');
ok(cmps[1].textContent.includes('60 台')&&cmps[1].textContent.includes('一天切换 3–4 次'),'本田卡含 KEY 与切换频次');
ok(cmps[1].textContent.includes('换平台清线')&&cmps[1].textContent.includes('画等号'),'本田卡含清线与成台套口径修正');
ok(benchSec.querySelectorAll('.bench .tbox').length===4,'其他标杆 4 张卡');
ok(benchSec.querySelectorAll('.window .wstep').length===4,'四层计划窗 4 档');
ok(benchSec.querySelector('.wstep.lock')&&benchSec.querySelector('.wstep.lock').textContent.includes('两日流水号'),'执行锁定层为两日流水号');
ok(benchSec.querySelector('.note').textContent.includes('GERPISA'),'标注调研依据来源');

console.log('== 三家排产策略深挖 ==');
const deep=d.getElementById('sec-deep');
ok(!!deep&&deep.querySelector('.sec-h h2').textContent.includes('策略深挖'),'深挖章节存在');
ok(deep.querySelector('.deep-nav').querySelectorAll('a').length===4,'章节内四个跳转锚点');
ok(deep.querySelectorAll('.wm .tbox').length===3,'总纲三卡');
const fams=[].slice.call(deep.querySelectorAll('.fam'));
ok(fams.length===3,'三家详情卡 3 张，实际 '+fams.length);
ok(fams[0].id==='deep-toyota'&&fams[1].id==='deep-honda'&&fams[2].id==='deep-tesla','三家锚点齐全');
fams.forEach(f=>{
  ok(f.querySelectorAll('.fam-col').length>=2&&!!f.querySelector('.land'),f.querySelector('h4').textContent+' 含前提/开展/落地');
  ok(f.querySelectorAll('.facts div').length>=6,f.querySelector('h4').textContent+' 含落地数据点');
});
const tf=fams[0].textContent,hf=fams[1].textContent,sf=fams[2].textContent;
ok(tf.includes('6 万人')&&tf.includes('673 个')&&tf.includes('7–8 天')&&tf.includes('23%'),'丰田含预测、日均衡、旬订货与日订货数字');
ok(tf.includes('489 万辆')&&tf.includes('5.5 万辆')&&tf.includes('58 秒'),'丰田含效果与反证数字');
ok(hf.includes('60 台')&&hf.includes('78%')&&hf.includes('45.5%')&&hf.includes('50.1 秒'),'本田含 KEY、本地化与第三工厂数字');
ok(hf.includes('4,143 亿日元')&&hf.includes('72 小时')&&hf.includes('±30%'),'本田含亏损与合同弹性补丁');
ok(sf.includes('70 余件')&&sf.includes('87%')&&sf.includes('98%')&&sf.includes('6 周'),'特斯拉含零件削减、出口占比与爬坡数字');
ok(deep.querySelectorAll('.tbl-wrap table').length===2,'库存流水账与横向对照两张表');
ok(deep.querySelector('.tbl-wrap table').textContent.includes('50,363'),'库存表含 2026 Q1 最大库存');
ok(deep.querySelectorAll('.takeaway .tbox').length===3,'三条判断卡');
ok(deep.textContent.includes('我把需求整形')&&deep.textContent.includes('我把产能搬家')&&deep.textContent.includes('我把工序砍掉'),'沟通口径三句话齐全');
ok(deep.textContent.includes('不构成投资建议'),'标注资料口径与免责');
ok(ext.every(a=>a.getAttribute('target')==='_blank'&&/noopener/.test(a.getAttribute('rel')||'')),'深挖章节无违规外链');

console.log('== 筛选与总览跳转 ==');
const chips=[].slice.call(d.querySelectorAll('.fchip'));
ok(chips.length===4,'筛选条四档，实际 '+chips.length);
chips[1].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(d.querySelectorAll('.vcard.dim').length===18,'筛选城市道路后其余 18 张置灰，实际 '+d.querySelectorAll('.vcard.dim').length);
ok(d.querySelectorAll('.vcard[data-cat=road]:not(.dim)').length===8,'城市道路 8 张保持点亮');
ok(d.getElementById('fcnt').textContent.includes('8'),'计数文案显示 8 条');
chips[0].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(d.querySelectorAll('.vcard.dim').length===0,'恢复全部无置灰');
const nodes=d.querySelectorAll('#overview .nd[data-goto]');
ok(nodes.length===3,'总览图 3 个可点线索块，实际 '+nodes.length);
ok([].map.call(nodes,n=>n.getAttribute('data-goto')).join(',')==='sec-road,sec-factory,sec-plan','总览节点指向三个章节');
let jumped=0;
nodes.forEach(n=>n.addEventListener('click',()=>jumped++));
nodes[2].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(jumped===1,'总览节点点击触发跳转');
ok(!!d.getElementById('backhome')&&d.getElementById('backhome').getAttribute('href')==='/','左下角返回目录按钮存在');

console.log('== 首页挂载 ==');
const home=load('web/index.html'),hd=home.d;
const card=hd.querySelector('a.work[data-w="w39"]');
ok(!!card,'首页存在 w39 卡片');
ok(card&&card.getAttribute('href')==='/production-planning-research/','卡片链接到新页');
ok(card&&card.getAttribute('data-cat')==='supply','卡片归入供应链分类');
ok(card&&card.closest('.grid3').previousElementSibling.id==='cat-supply','卡片挂在供应链管理分类下');
const supply=[].slice.call(hd.querySelectorAll('.work[data-cat=supply]'));
ok(supply[supply.length-1]===card,'新卡片位于供应链分类最后一位');
ok(supply.length===12,'供应链卡片数 12，实际 '+supply.length);
ok(hd.querySelector('[data-f=supply] i').textContent.trim()==='12','供应链 chip 计数 12');
ok(hd.querySelector('#cat-supply .num').textContent.trim()==='12 ENTRY','供应链分类条 12 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent.trim()==='52','全部目录计数 52');
const cfg=fs.readFileSync(path.join(ROOT,'web/index.html'),'utf8').match(/supply:\[([^\]]+)\]/);
ok(!!cfg&&cfg[1].split(',').map(s=>s.trim()).pop()==="'w39'",'顺序引擎 supply 数组以 w39 收尾');
ok(card&&card.querySelectorAll('[data-edit^="w39."]').length>=4,'w39 卡片含可编辑字段');

console.log('\n通过 '+pass+' 项，失败 '+fail+' 项');
process.exit(fail?1:0);
