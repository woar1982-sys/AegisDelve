/* 岷江页：三套节点统一为「NODES 全局编号 01–20」+ 布局改版一致性测试 */
'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const {JSDOM}=require('jsdom');

let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('✓',msg);}else{fail++;console.log('✗',msg);}}

function ctxStub(){
  const cache={};
  return new Proxy({canvas:{width:1200,height:800}},{
    get(t,k){
      if(k in t)return t[k];
      if(k==='measureText')return()=>({width:12});
      if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});
      if(k==='getImageData')return()=>({data:new Uint8ClampedArray(4)});
      if(!(k in cache))cache[k]=function(){};
      return cache[k];
    },
    set(t,k,v){t[k]=v;return true;}
  });
}
function load(){
  const errs=[];
  const html=fs.readFileSync(path.join(__dirname,'../web/minjiang/index.html'),'utf8');
  const dom=new JSDOM(html,{
    runScripts:'dangerously',pretendToBeVisual:true,
    beforeParse(w){
      w.HTMLCanvasElement.prototype.getContext=function(){return ctxStub();};
      w.Element.prototype.scrollIntoView=function(){};
      w.addEventListener('error',e=>errs.push(e.message));
    }
  });
  return {w:dom.window,d:dom.window.document,errs};
}

console.log('===== 岷江页 · 节点编号统一 =====');
const {w,d,errs}=load();
const M=w.__MJ__;
ok(!!M,'页面启动并暴露数据钩子 __MJ__');
ok(errs.length===0,'页面无运行时错误 '+JSON.stringify(errs.slice(0,2)));

// 1. 唯一数据源：NODES 20 站，编号 01–20 连续唯一
const N=M.NODES;
ok(N.length===20,'NODES 共 20 站');
ok(N.every((n,i)=>n.no===String(i+1).padStart(2,'0')),'全局编号 01–20 连续且与 NODES 顺序一致');
ok(new Set(N.map(n=>n.no)).size===20,'全局编号唯一无重复');
ok(N.every(n=>M.NODEMAP[n.id]===n),'NODEMAP 与 NODES 同源');

// 2. 主线索引与导览路线：站点全部来自 NODES，编号稳定不随路线重排
const MAIN=M.MAIN;
ok(MAIN.length===9,'主线索引 9 站保留（旧时间轴对照）');
const routes=M.ROUTES;
ok(routes.south.length===14,'南线导览 14 站');
ok(routes.north.length===12,'北线导览 12 站');
[['south',routes.south],['north',routes.north]].forEach(([k,list])=>{
  ok(list.every(id=>M.NODEMAP[id]),k+'线全部站点均在 NODES 中');
  const nos=list.map(id=>M.NODEMAP[id].no);
  ok(new Set(nos).size===nos.length,k+'线内编号不重复');
  ok(nos[0]==='01'&&nos[nos.length-1]==='20',k+'线首尾编号固定 01/20');
});
// 切路线不改变任何站的全局编号
const before=M.NODEMAP['hejiang'].no;
M.state.route='north';M.tourGo(7);
ok(M.NODEMAP['hejiang'].no===before,'切换路线后合江亭全局编号不变');
const northIdx=routes.north.indexOf('hejiang');
M.tourGo(northIdx);
ok(d.getElementById('tourNavLabel').textContent.indexOf(M.NODEMAP['hejiang'].no)>=0,
  '导览标签显示全局编号：'+d.getElementById('tourNavLabel').textContent);

// 3. 全链分叉图：20 站全部上树，五组虚线框，连线与分支正确
const tnodes=[...d.querySelectorAll('.tnode')];
ok(tnodes.length===20,'分叉图渲染 20 个节点，实际 '+tnodes.length);
ok(new Set(tnodes.map(g=>g.getAttribute('data-node'))).size===20,'分叉图节点与 NODES 一一同源不重复');
const treeNos=tnodes.map(g=>g.querySelector('.tno').textContent).sort();
ok(treeNos.join(',')===N.map(n=>n.no).join(','),'分叉图编号与全局 01–20 完全一致');
ok(d.querySelectorAll('.tgroup').length===5,'虚线分组框 5 个，实际 '+d.querySelectorAll('.tgroup').length);
const lbs=[...d.querySelectorAll('.tgroupLb')].map(t=>t.textContent).join('|');
ok(/外江/.test(lbs)&&/出流域/.test(lbs)&&/北线/.test(lbs)&&/南线/.test(lbs)&&/汇合/.test(lbs),'分组标签齐全：'+lbs);
ok(d.querySelectorAll('.tnode.out').length===2,'出流域两站（蒲阳河/毗河）虚线样式，实际 '+d.querySelectorAll('.tnode.out').length);
ok(d.querySelectorAll('.tnode.merge').length===3,'汇合站三处金色样式，实际 '+d.querySelectorAll('.tnode.merge').length);
ok(d.querySelectorAll('.tedge').length===22,'连线 22 条（含江安河虚线支流），实际 '+d.querySelectorAll('.tedge').length);
ok(d.querySelectorAll('.tedge.feed').length===1,'江安河支流虚线 1 条');
ok(d.querySelector('.tedge.feed')&&d.querySelector('.tedge.feed').getAttribute('d').indexOf('L')>=0,'支流连线为折线路径');
ok(!!d.querySelector('#treeWrap svg'),'分叉图 SVG 挂载于 treeWrap');

// 4. 分叉图交互：点节点联动信息卡与沙盘，高亮唯一
const target=d.querySelector('.tnode[data-node="songxian"]');
target.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(M.state.sel==='songxian','点分叉图节点选中对应站点');
ok(d.getElementById('infoNo').textContent==='14','信息卡同步显示全局编号 14，实际 '+d.getElementById('infoNo').textContent);
ok(d.querySelectorAll('.tnode.on').length===1&&d.querySelector('.tnode.on').getAttribute('data-node')==='songxian','高亮唯一且落在送仙桥');
M.selectNode('pihe');
ok(d.querySelector('.tnode.on').getAttribute('data-node')==='pihe','速览/沙盘选择也回写分叉图高亮');

// 5. 导览控制：默认每站 8 秒 / 可设 x 秒 / 上一站下一站 / 站名标签
ok(M.tour.dwell===8,'默认每站停留 8 秒，实际 '+M.tour.dwell);
const dwell=d.getElementById('tourDwell');
ok(!!dwell&&dwell.value==='8','速度输入框默认显示 8');
dwell.value='12';dwell.dispatchEvent(new w.Event('input',{bubbles:true}));
ok(M.tour.dwell===12,'每站 12 秒设置生效，实际 '+M.tour.dwell);
dwell.value='3';dwell.dispatchEvent(new w.Event('change',{bubbles:true}));
ok(M.tour.dwell===3,'change 事件同样生效');
dwell.value='8';dwell.dispatchEvent(new w.Event('change',{bubbles:true}));
M.state.route='south';M.tourGo(4);
const at4=M.state.sel;
d.getElementById('tourNext').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(M.state.sel===routes.south[5],'下一站按钮前进一站，实际 '+M.state.sel);
d.getElementById('tourPrev').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(M.state.sel===at4,'上一站按钮退回原站，实际 '+M.state.sel);
ok(!M.tour.playing,'手动切站会暂停自动导览');
ok(d.getElementById('tourNavLabel').textContent===M.NODEMAP[at4].no+' · '+M.NODEMAP[at4].name,
  '标签显示具体编号和站名：'+d.getElementById('tourNavLabel').textContent);

// 6. 页面说明文案与新布局结构
const note=d.querySelector('.viewNote');
ok(!!note&&/01–20/.test(note.textContent),'页面含编号说明段');
ok(/20 站全部画出/.test(note.textContent)&&/14 \/ 12 站/.test(note.textContent),'说明段覆盖分叉图 20 站与导览 14/12 站');
ok(/五组/.test(note.textContent),'说明段点明五组虚线框');
ok(/全链分叉图 · 20 站/.test(d.querySelector('.treeCard .sectionHead b').textContent),'分叉图标题标明 20 站');

console.log('===== 岷江页 · 布局改版 =====');
// 7. 目录入口只保留左下角悬浮；工具栏注释与页头/页脚链接删除
const links=[...d.querySelectorAll('a')].filter(a=>/作品目录/.test(a.textContent));
ok(links.length===0,'「← 作品目录」链接全部移除，实际残留 '+links.length);
ok(!!d.getElementById('backhome'),'左下角悬浮「← 目录」保留');
ok(!d.querySelector('.toolbar')&&!d.querySelector('.backlink')&&!d.querySelector('.help'),'旧工具栏与注释整体移除');
ok(!/水分开，绕城一圈，又回来/.test(d.body.textContent),'「水分开绕一圈又回来」注释已删除');

// 8. 左右布局：沙盘占主 + 右栏两卡
ok(!!d.querySelector('.workbench'),'新双栏布局 workbench 存在');
const stageEl=d.getElementById('stage'),sideCol=d.querySelector('.sideCol');
ok(!!stageEl&&!!sideCol,'沙盘与右栏并存');
ok(stageEl.parentElement.classList.contains('workbench'),'沙盘在左栏（workbench 直接子级）');
ok(sideCol.children.length===2,'右栏两张卡片（追踪一滴水 / 顺着水走一遍）');
ok(!!sideCol.querySelector('.tourCard')&&!!sideCol.querySelector('.sideInfo'),'右栏为导览卡+信息卡');
ok(!!sideCol.querySelector('#tourPlay')&&!!sideCol.querySelector('#tourPrev')&&!!sideCol.querySelector('#tourNext'),'开始/上一站/下一站按钮随导览卡入右栏');
ok(!!sideCol.querySelector('#tourDwell')&&!!sideCol.querySelector('#tourNavLabel'),'每站秒数设置与站名标签在导览卡');
ok(d.querySelector('.sideInfo .jiKicker')&&/当前节点/.test(d.querySelector('.sideInfo .jiKicker').textContent),'「03 顺着水走一遍」信息卡在右栏');
ok(!d.getElementById('nodePick')&&!d.getElementById('infoRoute')&&!d.getElementById('tourName')&&!d.getElementById('tourStep'),'03 速览下拉/上一站下一站/点击开始导览均已删除');
ok(!!d.querySelector('.tourCard #tourBar'),'进度条随导览卡归入 01');

// 9. 沙盘悬浮面板：视角/开关/水流按钮入图
ok(!!d.getElementById('ovPanel'),'「02 换个角度看」悬浮面板在沙盘上');
ok(d.querySelectorAll('#ovPanel [data-view]').length===3,'视角预设 3 键入面板');
ok(d.querySelectorAll('#ovPanel .toggle input').length===5,'5 个显示开关入面板');
ok(!!d.getElementById('pause')&&!!d.getElementById('resetView')&&!!d.getElementById('fsToggle'),'暂停/重置视角/全屏按钮在沙盘面板内');
const fold=d.getElementById('ovFold');
fold.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(d.getElementById('ovPanel').classList.contains('folded'),'面板可收起');
fold.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(!d.getElementById('ovPanel').classList.contains('folded'),'面板可再展开');

// 10. 四条走向说明入沙盘：点按跳该线第一站
const bo=[...d.querySelectorAll('.boItem')];
ok(bo.length===4,'沙盘内 4 条走向说明，实际 '+bo.length);
ok(bo.every(el=>el.getAttribute('data-go')),'每条说明带跳转目标');
ok(d.querySelector('.boItem[data-go="juma"]')&&d.querySelector('.boItem[data-go="baitiao"]')&&d.querySelector('.boItem[data-go="puyang"]')&&d.querySelector('.boItem[data-go="waijiang"]'),'四条目标为南/北/出流域/外江首站');
bo[1].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(M.state.sel==='juma','点「南线」说明跳到走马河');
ok(!d.querySelector('.branchRow')&&!d.querySelector('.timeline'),'旧 branchRow 标签行已从页面移除');

// 11. 既有联动回归：导览推进→沙盘与分叉图同步
M.state.route='south';M.tourGo(3);
ok(M.state.sel===routes.south[3],'导览第 4 站选中正确');
ok(d.querySelector('.tnode.on').getAttribute('data-node')===routes.south[3],'分叉图高亮跟随导览');

console.log('===== 岷江页 · 图库全屏与图片缩放 =====');
ok(!!w.__PW__,'图库灯箱暴露 __PW__ 测试钩子');
const lb=d.getElementById('pwLightbox'),big=d.getElementById('pwBig');
const cssText=[...d.querySelectorAll('style')].map(function(s){return s.textContent;}).join('\n');
ok(/\.pwLightbox\s*\{[^}]*touch-action\s*:\s*none/.test(cssText),'灯箱禁用浏览器手势');
ok(/\.pwLightbox\s*\{[^}]*padding\s*:\s*0/.test(cssText),'灯箱无内边距，图片可用满整屏');
w.__PW__.open(d.querySelector('.pw-item'));
ok(lb.classList.contains('show'),'点击图库进入全屏');
ok(d.documentElement.classList.contains('pw-locked')&&d.body.classList.contains('pw-locked'),'全屏期间锁定页面双指缩放');
const fit=w.__PW__.fitInfo(),expect=Math.min(w.innerWidth/864,w.innerHeight/1152);
ok(Math.abs(fit.scale-expect)<1e-9,'按视口等比撑满，scale='+fit.scale.toFixed(4));
ok(Math.abs(fit.x)<1e-6||Math.abs(fit.y)<1e-6,'图片至少一边顶到屏幕边缘（另一方向留白）');
ok(fit.w<=fit.vw+1e-6&&fit.h<=fit.vh+1e-6,'图片完全落在屏幕内，不越界');
w.__PW__.shut();
ok(!lb.classList.contains('show')&&!d.documentElement.classList.contains('pw-locked')&&!d.body.classList.contains('pw-locked'),
  '退出后灯箱关闭且页面触摸/滚动状态恢复');
ok(big.style.transform===''&&big.style.width===''&&big.style.height===''&&!big.hasAttribute('src'),
  '退出后大图样式与 src 清空，不残留放大');
const st=w.__PW__.status();
ok(!st.shown&&st.scale===1&&st.tx===0&&st.ty===0,'退出后缩放/位移状态归零');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
