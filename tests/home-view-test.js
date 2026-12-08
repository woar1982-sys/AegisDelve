#!/usr/bin/env node
/* 访客自定义显示：两级隐藏、两种模式、持久化、编辑模式强制全显 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(ROOT,'web/index.html'),'utf8');
let pass=0,fail=0;
function ok(c,m){if(c){pass++;console.log('  ✓ '+m);}else{fail++;console.log('  ✗ '+m);}}
const wait=()=>new Promise(r=>setTimeout(r,60));

function boot(stored){
  const vc=new VirtualConsole();vc.on('jsdomError',()=>{});
  return new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc,
    beforeParse(w){
      w.fetch=()=>Promise.reject(new Error('offline test'));
      if(stored)w.localStorage.setItem('aegisdelve.view.v1',stored);
    }});
}
function click(d,el){el.dispatchEvent(new (el.ownerDocument.defaultView.Event)('click',{bubbles:true}));}
function change(d,el){el.dispatchEvent(new (el.ownerDocument.defaultView.Event)('change',{bubbles:true}));}
function band(d,cid){return d.getElementById('cat-'+cid);}
function works(d,cid){const g=band(d,cid).nextElementSibling;return Array.from(g.querySelectorAll('.work'));}
function visibleBands(d){return Array.from(d.querySelectorAll('.catalog>.cat-band')).filter(b=>!b.classList.contains('view-hidden'));}
function visibleWorks(d,cid){return works(d,cid).filter(w=>!w.classList.contains('view-hidden'));}
function tick(d,kind,id,val){
  const el=d.querySelector('#viewPanel input[data-k="'+kind+'"][data-id="'+id+'"]');
  if(!el)throw new Error('找不到复选框 '+kind+' '+id);
  el.checked=val;change(d,el);
}

(async()=>{
  console.log('== 初始状态 ==');
  let dom=boot(null),d=dom.window.document;
  await wait();
  const V=dom.window.AegisView;
  ok(!!V,'AegisView 引擎已加载');
  ok(visibleBands(d).length===11,'默认 11 个分类全显示');
  ok(visibleWorks(d,'aero').length===2&&visibleWorks(d,'supply').length===17,'默认所有卡片全显示');
  ok(d.getElementById('viewEmpty').hidden,'默认不显示空状态提示');
  ok(d.getElementById('viewBtn').textContent.includes('自定义显示'),'导览标题栏有自定义显示入口');

  console.log('== 减法模式：分类级隐藏 ==');
  click(d,d.getElementById('viewBtn'));
  ok(d.getElementById('viewPanel').classList.contains('open'),'点入口打开面板');
  ok(!!d.querySelector('#viewPanel input[data-k="c"][data-id="aero"]'),'面板列出分类复选框');
  tick(d,'c','aero',true);
  ok(band(d,'aero').classList.contains('view-hidden'),'隐藏分类后整条分类带消失');
  ok(visibleWorks(d,'aero').length===0,'隐藏分类后其下所有卡片不可见');
  ok(visibleBands(d).length===10,'剩余 10 个分类可见');
  ok(visibleBands(d)[0].id==='cat-ev'&&visibleBands(d)[0].querySelector('.no').textContent==='01','隐藏后分类编号重排从 01 开始');
  ok(d.querySelector('#chips .chip[data-f="aero"]').classList.contains('view-hidden'),'导览 chip 同步隐藏');
  ok(d.querySelector('#chips .chip[data-f="all"] i').textContent===String(65-2),'全部目录计数扣除隐藏卡片');

  console.log('== 减法模式：页面级隐藏 ==');
  tick(d,'p','w1',true);
  ok(works(d,'aero').find(w=>w.getAttribute('data-w')==='w1').classList.contains('view-hidden'),'页面级隐藏生效（即便分类已隐藏）');
  tick(d,'p','w32',true);
  ok(visibleWorks(d,'ev').length===9,'隐藏单卡后该分类剩 9 张卡');
  ok(d.querySelector('#chips .chip[data-f="ev"] i').textContent==='09','该分类 chip 计数同步更新');
  ok(d.querySelector('#chips .chip[data-f="all"] i').textContent===String(65-2-1),'全部目录计数再扣可见单卡（w1 已随分类隐藏）');

  console.log('== 持久化 ==');
  const saved=dom.window.localStorage.getItem('aegisdelve.view.v1');
  ok(!!saved&&JSON.parse(saved).h.c.includes('aero'),'配置写入本机存储');
  dom.window.close();
  dom=boot(saved);d=dom.window.document;
  await wait();
  ok(band(d,'aero').classList.contains('view-hidden'),'重开页面后隐藏状态保留');
  ok(visibleWorks(d,'ev').length===9,'重开页面后单卡隐藏保留');
  ok(!!d.getElementById('viewBtn').querySelector('.badge'),'入口显示配置数量角标');

  console.log('== 只看所选模式 ==');
  click(d,d.getElementById('viewBtn'));
  click(d,d.querySelector('#viewPanel button[data-mode="only"]'));
  ok(d.querySelector('#viewPanel button[data-mode="only"]').classList.contains('on'),'切换到只看所选模式');
  ok(visibleBands(d).length===11,'未勾选任何项时全部显示（避免白屏）');
  tick(d,'c','supply',true);
  ok(visibleBands(d).length===1&&visibleBands(d)[0].id==='cat-supply','只看所选：仅供应链分类可见');
  ok(visibleBands(d)[0].querySelector('.no').textContent==='01','只看所选下重排编号为 01');
  ok(d.getElementById('viewEmpty').hidden,'还有可见分类时不显示空状态');
  tick(d,'c','supply',false);
  tick(d,'c','ev',true);
  tick(d,'c','aero',true);
  ok(visibleBands(d).map(b=>b.id).join(',')==='cat-aero,cat-ev','只看所选：可同时保留两个分类');
  click(d,d.querySelector('#viewPanel button[data-mode="hide"]'));
  ok(visibleBands(d).length===10&&band(d,'aero').classList.contains('view-hidden'),'切回减法模式后原隐藏配置独立生效');

  console.log('== 恢复全部与兜底 ==');
  click(d,d.querySelector('#viewPanel button[data-act="reset"]'));
  ok(visibleBands(d).length===11&&visibleWorks(d,'aero').length===2,'恢复全部后所有内容可见');
  ok(!d.getElementById('viewBtn').querySelector('.badge'),'恢复后角标消失');
  const s=V.state();s.m='hide';s.h.c=Array.from(d.querySelectorAll('.catalog>.cat-band')).map(b=>b.id.slice(4));
  dom.window.localStorage.setItem('aegisdelve.view.v1',JSON.stringify(s));
  dom.window.close();
  dom=boot(JSON.stringify(s));d=dom.window.document;
  await wait();
  ok(visibleBands(d).length===0,'全部隐藏时确实没有可见分类');
  ok(!d.getElementById('viewEmpty').hidden,'全隐藏时显示兜底提示');
  ok(!!d.getElementById('viewRestore'),'兜底提示里有恢复全部按钮');
  click(d,d.getElementById('viewRestore'));
  ok(visibleBands(d).length===11&&d.getElementById('viewEmpty').hidden,'点恢复全部后回到全显示');

  console.log('== 编辑模式强制全显 ==');
  const cfg=JSON.stringify({m:'hide',h:{c:['aero'],p:['w32']},o:{c:[],p:[]}});
  dom.window.close();
  dom=boot(cfg);d=dom.window.document;
  await wait();
  d.body.classList.add('editing');
  await wait();
  ok(visibleBands(d).length===11,'编辑模式下隐藏配置暂不生效，全部可见');
  ok(visibleWorks(d,'aero').length===2&&visibleWorks(d,'ev').length===10,'编辑模式下所有卡片可见');
  ok(d.getElementById('viewBtn').classList.contains('view-btn'),'编辑模式下入口按钮仍保留但 CSS 隐藏');
  d.body.classList.remove('editing');
  await wait();
  ok(band(d,'aero').classList.contains('view-hidden')&&visibleWorks(d,'ev').length===9,'退出编辑模式后隐藏配置恢复生效');

  console.log('\n通过 '+pass+' 项，失败 '+fail+' 项');
  dom.window.close();
  process.exit(fail?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
