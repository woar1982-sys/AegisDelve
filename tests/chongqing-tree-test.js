'use strict';
/* 重庆页（众水汇成一江）改版测试：双栏布局 + 悬浮面板 + 全链分叉图 18 站 + 全局编号 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
let pass=0,fail=0;
function ok(c,m){if(c){pass++;}else{fail++;console.log('✗ '+m);}}

function ctxStub(){const cache={};return new Proxy({canvas:{width:1200,height:800}},{
  get(t,k){if(k in t)return t[k];
    if(k==='measureText')return()=>({width:12});
    if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});
    if(k==='getImageData')return()=>({data:new Uint8ClampedArray(4)});
    if(!(k in cache))cache[k]=function(){};return cache[k];},
  set(t,k,v){t[k]=v;return true;}});}

function load(rel){
  const cap=[];
  const dom=new JSDOM(fs.readFileSync(path.join(__dirname,'..',rel),'utf8'),{
    runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/chongqing/',
    beforeParse(w){
      w.HTMLCanvasElement.prototype.getContext=function(){return ctxStub();};
      w.Element.prototype.scrollIntoView=function(){};
      w.Element.prototype.setPointerCapture=function(id){cap.push(id);};
    }});
  return {w:dom.window,d:dom.window.document,cap};
}

const {w,d,cap}=load('web/chongqing/index.html');

setTimeout(function(){
  /* 标题 */
  ok(d.title.startsWith('重庆：众水汇成一江'),'页面标题带「重庆：」前缀，实际 '+d.title);
  ok(d.querySelector('h1').textContent.startsWith('重庆：'),'h1 带「重庆：」前缀');
  /* 作品目录入口只留左下角悬浮 */
  const links=[...d.querySelectorAll('a')].filter(a=>a.textContent.includes('作品目录'));
  ok(links.length===0,'页内无「← 作品目录」链接（悬浮 backhome 保留）');
  ok(!!d.getElementById('backhome'),'左下角悬浮目录保留');
  /* 双栏布局 */
  ok(!!d.querySelector('.app .workbench .stage'),'沙盘在 workbench 左栏');
  ok(!!d.querySelector('.workbench .sideCol .tourCard'),'01 追踪一滴水在右栏');
  ok(!!d.querySelector('.workbench .sideCol .sideInfo'),'03 顺着水走一遍在右栏');
  ok(!d.querySelector('.toolbar')&&!d.querySelector('.viewBar'),'旧工具栏与视角条已移除');
  ok(!d.querySelector('.timeline')&&!d.querySelector('.branchRow'),'旧时间轴与 branchRow 已移除');
  /* 悬浮面板 */
  ok(!!d.getElementById('ovPanel')&&d.getElementById('ovPanel').querySelector('[data-view=iso]'),'02 视角面板悬浮沙盘内');
  ok(d.querySelectorAll('#ovPanel .toggle input').length===5,'面板 5 个显示开关');
  ok(!!d.getElementById('ovBtns')||d.querySelector('.ovBtns'),'面板含暂停/重置/全屏按钮');
  const fold=d.getElementById('ovFold');
  fold.dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(d.getElementById('ovPanel').classList.contains('folded'),'折叠按钮生效');
  fold.dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(!d.getElementById('ovPanel').classList.contains('folded'),'再点展开');
  /* pointerdown 守卫：面板内按下不捕获指针 */
  const capLen=cap.length;
  d.getElementById('swFlow').dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(cap.length===capLen,'面板内 pointerdown 不被沙盘 setPointerCapture 捕获');
  const topBtn=d.querySelector('[data-view="top"]');
  topBtn.dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(topBtn.classList.contains('active'),'视角切换生效');
  /* 走向说明悬浮卡 */
  const bo=[...d.querySelectorAll('.boItem')];
  ok(bo.length===4,'四条走向说明悬浮沙盘内，实际 '+bo.length);
  ok(d.querySelector('.boItem[data-go="jiangjin"]')&&d.querySelector('.boItem[data-go="guangyuan"]')&&d.querySelector('.boItem[data-go="wujiang_n"]')&&d.querySelector('.boItem[data-go="yichang"]'),'四条目标为长江线/嘉陵江线/南岸支流/出图去向首站');
  d.querySelector('.boItem[data-go="wujiang_n"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  ok(d.getElementById('infoName').textContent.includes('乌江'),'点南岸支流跳到乌江节点');
  /* 全局编号 */
  const M=w.__CQ__||null;
  ok(d.getElementById('infoNo').textContent.length===2,'infoNo 显示全局两位编号');
  const nos=[...d.querySelectorAll('.tnode .tno')].map(t=>t.textContent);
  ok(nos.length===18&&new Set(nos).size===18,'分叉图 18 站编号唯一');
  ok(nos[0]==='01'&&nos[nos.length-1]==='18','编号 01–18 覆盖');
  /* 分叉图 */
  const tnodes=[...d.querySelectorAll('.tnode')];
  ok(tnodes.length===18,'分叉图渲染 18 个节点');
  ok(new Set(tnodes.map(g=>g.getAttribute('data-node'))).size===18,'分叉图节点与 NODES 一一同源');
  ok(d.querySelectorAll('.tgroup').length===6,'虚线分组框 6 个，实际 '+d.querySelectorAll('.tgroup').length);
  const lbs=[...d.querySelectorAll('.tgroupLb')].map(t=>t.textContent).join('|');
  ok(lbs.includes('嘉陵江上游')&&lbs.includes('涪江')&&lbs.includes('渠江')&&lbs.includes('长江干流')&&lbs.includes('乌江'),'分组名齐全');
  ok(d.querySelectorAll('.tedge').length===17,'连线 17 条，实际 '+d.querySelectorAll('.tedge').length);
  ok(d.querySelectorAll('.tnode.merge').length===3,'汇合站三处金色样式（合川/朝天门/涪陵）');
  /* 04 布局紧凑化：06/08/09 右移到 col2-4、04/05 收拢为相邻 col0-1、朝天门左移到 col2。
     POS 通过列坐标体现：同一行内按编号从左到右递增排列，不再为磁器口-朝天门垂直对齐让路。 */
  function nodeX(id){const g=d.querySelector('.tnode[data-node="'+id+'"] .box');return +g.getAttribute('x');}
  function nodeY(id){const g=d.querySelector('.tnode[data-node="'+id+'"] .box');return +g.getAttribute('y');}
  ok(nodeX('hechuan')>nodeX('fujiang_n')&&nodeX('hechuan')>nodeX('qujiang_n'),'合川在涪江/渠江右侧，三条北翼来水收拢紧凑');
  ok(nodeX('beibei')>nodeX('hechuan')&&nodeX('ciqikou')>nodeX('beibei'),'嘉陵江下游 06→08→09 从左到右递增右移');
  ok(nodeX('chaotianmen')<nodeX('ciqikou'),'朝天门已左移，不再与磁器口同列垂直对齐');
  ok(Math.abs(nodeX('fujiang_n')-nodeX('qujiang_n'))<150,'涪江/渠江为相邻列，位置从容');
  ok(nodeY('chaotianmen')===nodeY('jiangjin')&&nodeY('chaotianmen')===nodeY('fuling'),'长江干流共行，编号 01/10/13 同基准');
  /* 几何校验：连线不穿框、端点在框边缘 */
  const svg=d.querySelector('#treeWrap svg');
  const boxes=[...d.querySelectorAll('.tnode .box')].map(r=>({x:+r.getAttribute('x'),y:+r.getAttribute('y'),w:+r.getAttribute('width'),h:+r.getAttribute('height')}));
  const EPS=0.6;
  function onBorder(px,py,b){const onV=Math.abs(px-b.x)<EPS||Math.abs(px-(b.x+b.w))<EPS;const onH=Math.abs(py-b.y)<EPS||Math.abs(py-(b.y+b.h))<EPS;const inX=px>b.x-EPS&&px<b.x+b.w+EPS;const inY=py>b.y-EPS&&py<b.y+b.h+EPS;return inX&&inY&&((onV&&inY)||(onH&&inX));}
  let bad=0;
  [...svg.querySelectorAll('.tedge')].forEach(function(p){
    const segs=p.getAttribute('d').slice(1).split(' L ').map(function(s){return s.split(' ').map(Number);});
    segs.forEach(function(a,si){
      const b2=segs[si+1];if(!b2)return;
      boxes.forEach(function(b){
        for(let t=0.05;t<1;t+=0.05){
          const px=a[0]+(b2[0]-a[0])*t,py=a[1]+(b2[1]-a[1])*t;
          if(px>b.x+EPS&&px<b.x+b.w-EPS&&py>b.y+EPS&&py<b.y+b.h-EPS&&!onBorder(px,py,b)){bad++;t=9;}
        }
      });
    });
    const s0=segs[0],se=segs[segs.length-1];
    if(!boxes.some(function(b){return onBorder(s0[0],s0[1],b);})||!boxes.some(function(b){return onBorder(se[0],se[1],b);}))bad++;
  });
  ok(bad===0,'连线零穿框且端点都在框边缘，违规 '+bad);
  /* 高亮联动 */
  d.querySelector('.tnode[data-node="hechuan"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  ok(d.querySelectorAll('.tnode.on').length===1&&d.querySelector('.tnode.on').getAttribute('data-node')==='hechuan','点分叉图高亮唯一');
  ok(d.getElementById('infoName').textContent.includes('合川'),'信息卡同步合川');
  ok(d.getElementById('infoNo').textContent==='06','全局编号 06 同步');
  /* 导览跟随：切北线后 resetTour 回朝天门（北线第 8 站），按 → 走下一站涪陵 */
  d.querySelector('[data-route="north"]').dispatchEvent(new w.Event('click',{bubbles:true}));
  w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight'}));
  ok(d.querySelector('.tnode.on').getAttribute('data-node')==='fuling','切嘉陵江线后按 → 高亮走北线下一站涪陵');
  /* 导览控制：默认每站 8 秒 / 可设 x 秒 / 上一站下一站 / 站名标签 / 03 精简 */
  const MM=w.__CQ__;
  ok(!!MM&&MM.tour.dwell===8,'默认每站停留 8 秒');
  const dwell=d.getElementById('tourDwell');
  ok(!!dwell&&dwell.value==='8','速度输入框默认 8');
  dwell.value='15';dwell.dispatchEvent(new w.Event('input',{bubbles:true}));
  ok(MM.tour.dwell===15,'每站 15 秒设置生效');
  dwell.value='8';dwell.dispatchEvent(new w.Event('change',{bubbles:true}));
  const sel2=d.querySelector('[data-route="south"]');
  sel2.dispatchEvent(new w.Event('click',{bubbles:true}));
  d.getElementById('tourNext').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  ok(d.querySelector('.tourCard #tourNavLabel').textContent.indexOf(' · ')>0,'下一站按钮更新站名标签：'+d.querySelector('.tourCard #tourNavLabel').textContent);
  d.getElementById('tourPrev').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  ok(!MM.tour.playing,'手动切站暂停自动导览');
  ok(!!d.querySelector('.tourCard #tourBar'),'进度条归入 01 导览卡');
  ok(!d.getElementById('nodePick')&&!d.getElementById('infoRoute')&&!d.getElementById('tourName')&&!d.getElementById('tourStep'),'03 速览/上一站下一站/点击开始导览全部删除');
  /* 图例右移与脚注等高 */
  const rules=[...d.querySelector('style').sheet.cssRules];
  const lgCss=rules.some(r=>r.selectorText==='.stageLegend'&&r.style.right==='14px'&&r.style.bottom==='12px');
  ok(lgCss,'图例右下定位与脚注同高');
  ok(rules.some(r=>r.selectorText==='.stageFoot'&&r.style.bottom==='12px'),'脚注 bottom 12px');
  ok(!rules.some(r=>r.selectorText==='.stageLegend'&&r.style.left==='50%'),'图例不再居中');
  /* 图示右移避让 02 面板：proj 的 x 基准含 shiftX()，02 面板自身定位不动 */
  ok(typeof MM.shiftX==='function','暴露 shiftX 右移钩子');
  const ovCss=rules.find(r=>r.selectorText==='.ovPanel');
  ok(ovCss&&ovCss.style.left==='12px'&&ovCss.style.top==='12px','02 悬浮面板仍在左上原定位（未改动）');
  ok(ovCss&&ovCss.style.width==='212px','02 面板宽度保持 212px');
  const shiftSrc=fs.readFileSync(path.join(__dirname,'../web/chongqing/index.html'),'utf8');
  ok(/W\/2\+shiftX\(\)\+\(x1-BASE\.cx\)\*S/.test(shiftSrc),'沙盘投影 x 基准已加入右移偏移');
  console.log('结果：'+pass+' 通过 / '+fail+' 失败');
  process.exit(fail?1:0);
},400);
