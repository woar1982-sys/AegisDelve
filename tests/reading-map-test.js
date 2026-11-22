/* 供应链读书地图补充页：图示 / 跳转 / 全文 / 首页挂载 */
const {JSDOM}=require('jsdom');
const fs=require('fs');
let pass=0,fail=0;
function ok(c,m){if(c){pass++;console.log('✓ '+m);}else{fail++;console.log('✗ '+m);}}
function load(p,url){
 const errs=[];
 const dom=new JSDOM(fs.readFileSync(p,'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,
  url:url||'https://aegisdelve.com/',beforeParse(w){
   w.addEventListener('error',e=>errs.push(e.message));
   w.fetch=function(){return Promise.resolve({json:function(){return Promise.resolve({ok:false});}});};
   w.scrollTo=function(){};
   w.Element.prototype.scrollIntoView=function(){this.__scrolled=true;};
  }});
 return {w:dom.window,d:dom.window.document,errs};
}

console.log('===== 1. 新页面结构与全文 =====');
{
 const {w,d,errs}=load('web/supply-chain-reading-map/index.html');
 ok(errs.length===0,'零 JS 错误 '+JSON.stringify(errs.slice(0,2)));
 ok(/供应链读书地图/.test(d.title),'标题含供应链读书地图');
 ok(d.querySelectorAll('section.sec').length===3,'三个区块：总览 / 图示 / 全文');
 ok(d.querySelectorAll('#overview .nd').length===4,'总览 4 张书卡');
 ok(d.querySelectorAll('#maps details.map').length===3,'三张专题图示');
 ok(d.querySelectorAll('#maps .nd').length===12,'每张专题 4 节点，共 12');
 const md=d.getElementById('sc-src').textContent;
 ok(md.length>8000,'内嵌笔记全文 >8000 字符，实际 '+md.length+' 字符');
 ok(!/<(Paragraph|Heading|NumberedList|BulletedList|Mark)\b/.test(md),'全文无未转换的组件标签');
 const note=d.getElementById('mdNote');
 ok(note.querySelectorAll('h1').length===1,'渲染出 1 个 h1');
 ok(note.querySelectorAll('h2').length>=5,'渲染出多个 h2');
 ok(note.querySelectorAll('[id^="blk-"]').length>=80,'块锚点 ≥80 个');
 ok(note.querySelectorAll('mark').length>=10,'原文加粗保留为高亮');
 const text=note.textContent;
 ['集成','长鞭效应','卡拉杰克矩阵','总拥有成本 TCO','丰田问题解决法','现地现物','四套书的关系'].forEach(function(k){
  ok(text.indexOf(k)>=0,'全文含关键内容：'+k);
 });
 ok(/注：这份是梳理，不是原文摘录/.test(text),'原文结尾注记完整保留');
 ok(!/KS_DOC_REVIEWS|space\/d\//.test(text),'全文不含工具协议头');
}

console.log('===== 2. 图示跳转到原文 =====');
{
 const {w,d}=load('web/supply-chain-reading-map/index.html');
 const nodes=[...d.querySelectorAll('.nd')];
 const bad=nodes.filter(function(g){
  const id=g.getAttribute('data-jump');
  return !id||!d.getElementById('blk-'+id);
 });
 ok(bad.length===0,'所有 '+nodes.length+' 个图示节点都能定位到原文块');
 const first=nodes[0],id=first.getAttribute('data-jump');
 first.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 const target=d.getElementById('blk-'+id);
 ok(target.__scrolled===true,'点击后原文块滚动到视野');
 const next=target.classList.contains('anchor')?target.nextElementSibling:target;
 ok(!!next&&(next.classList.contains('flash')||next.classList.contains('flash-inline')),'目标段落闪烁提示');
 const kb=nodes[1];
 kb.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
 ok(d.getElementById('blk-'+kb.getAttribute('data-jump')).__scrolled===true,'键盘 Enter 同样可跳转');
 const top=d.getElementById('backTop');
 top.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 ok(!!top,'回到顶部按钮存在');
}

console.log('===== 3. 首页挂载 =====');
{
 const {w,d,errs}=load('web/index.html');
 ok(errs.length===0,'首页零 JS 错误 '+JSON.stringify(errs.slice(0,2)));
 const card=d.querySelector('[data-w="w20"]');
 ok(!!card,'首页存在 w20 卡片');
 ok(card&&card.getAttribute('href')==='/supply-chain-reading-map/','卡片链接到新页');
 ok(card&&card.closest('.grid3').previousElementSibling.id==='cat-supply','卡片挂在供应链管理分类下');
 ok(d.querySelector('#cat-supply .num').textContent.trim()==='03 ENTRY','供应链管理计数 03 ENTRY');
 const supply=[...d.querySelectorAll('[data-cat="supply"]')].map(function(a){return a.getAttribute('data-w');});
 ok(supply.indexOf('w21')>=0&&supply.indexOf('w12')>=0&&supply.indexOf('w20')>=0,'供应链分类含 w21/w12/w20');
 const m=d.documentElement.textContent.match(/supply:\['([^\]]+)'\]/);
 ok(!!m&&m[1].indexOf('w12')>=0&&m[1].indexOf('w20')>=0,'顺序引擎 supply 数组含两张卡片');
 ok(/读书地图补充篇/.test(card.textContent),'卡片标题正确');
}

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
