/* 岷江页：三套节点统一为「NODES 全局编号 01–20」的一致性测试 */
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

// 2. 主线视图：9 站，编号沿用全局（跳号）
const MAIN=M.MAIN;
ok(MAIN.length===9,'主线视图 9 站');
const globalNos=MAIN.map(id=>M.NODEMAP[id].no);
ok(globalNos.join(',')==='01,02,05,12,14,16,17,19,20','主线编号沿用全局并跳号：'+globalNos.join(','));
ok(MAIN.every(id=>M.NODEMAP[id]),'主线每一站都能在 NODES 中找到（无孤儿节点）');

// 3. 导览路线：站点全部来自 NODES，编号稳定不随路线重排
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
ok(d.getElementById('tourStep').textContent.indexOf('全局 '+M.NODEMAP['hejiang'].no)>=0,
  '导览进度显示全局编号：'+d.getElementById('tourStep').textContent);

// 4. 时间轴渲染：9 张卡片，编号=全局号，点击联动信息卡编号
const cards=d.querySelectorAll('.tlNode');
ok(cards.length===9,'时间轴渲染 9 张卡片');
ok([...d.querySelectorAll('.tlNode .n')].map(x=>x.textContent).join(',')===globalNos.join(','),
  '时间轴卡片编号与全局编号一致');
ok(cards[0].title.indexOf('全局节点 01')>=0,'卡片提示说明全局编号');
cards[2].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(M.state.sel===MAIN[2],'点时间轴卡片选中对应站点');
ok(d.getElementById('infoNo').textContent===M.NODEMAP[MAIN[2]].no,
  '信息卡同步显示该站全局编号 '+d.getElementById('infoNo').textContent);

// 5. 速览下拉：20 项，文本带全局编号，选择联动
const opts=d.querySelectorAll('#nodePick option');
ok(opts.length===20,'速览下拉 20 项');
ok(opts[0].textContent.startsWith('01 '),'首项带编号：'+opts[0].textContent);
ok(opts[19].textContent.startsWith('20 '),'末项带编号：'+opts[19].textContent);
ok([...opts].every((o,i)=>o.textContent.startsWith(N[i].no+' ')),'下拉每项编号与 NODES 一一对应');
const sel=d.getElementById('nodePick');
sel.value='pihe';sel.dispatchEvent(new w.Event('change',{bubbles:true}));
ok(M.state.sel==='pihe','速览选择可跳到支流站');
ok(d.getElementById('infoNo').textContent===M.NODEMAP['pihe'].no,'支流站信息卡编号同步（09）');

// 6. 页面说明文案：三套视图层级讲清楚
const note=d.querySelector('.viewNote');
ok(!!note&&/01–20/.test(note.textContent),'页面含编号说明段');
ok(/9 站/.test(note.textContent)&&/14 \/ 12 站/.test(note.textContent)&&/20 站/.test(note.textContent),
  '说明段覆盖 9 / 14·12 / 20 三层视图');
ok(/主线 9 站/.test(d.querySelector('.journeyCard .sectionHead b').textContent),'时间轴标题标明主线 9 站');
ok(/20 站（全局编号）/.test(d.querySelector('label[for="nodePick"]').textContent),'速览标签标明 20 站全局编号');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
