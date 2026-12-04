#!/usr/bin/env node
/* 供应链模型资源地图页面 + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,opts){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),Object.assign({runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'},opts||{})).window;}

console.log('== scm-resources 页面 ==');
const w=load('web/scm-resources/index.html');
w.Element.prototype.scrollIntoView=function(){};
const d=w.document;
ok(d.title.includes('供应链模型资源地图'),'标题含页面名');
['overview','sec-scor','sec-mit','sec-case','sec-hand','sec-data','sec-cn','sec-path'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(w.__SCMR__&&typeof w.__SCMR__.setFilter==='function','暴露 __SCMR__ 测试钩子');

/* 总览图：10 个节点可跳 */
const ovNodes=d.querySelectorAll('#overview .nd[data-goto]');
ok(ovNodes.length===10,'总览图 10 个可点节点，实际 '+ovNodes.length);
const targets=new Set([].map.call(ovNodes,n=>n.getAttribute('data-goto')));
ok(targets.has('sec-scor')&&targets.has('sec-mit')&&targets.has('sec-case')&&targets.has('sec-hand')&&targets.has('sec-data')&&targets.has('sec-cn'),'节点指向 6 个资源章节目标');
let fired=0;
d.querySelectorAll('.nd[data-goto]').forEach(g=>g.addEventListener('click',()=>fired++));
ovNodes[0].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(fired>=1,'总览节点点击触发跳转处理器');

/* 筛选 */
ok(w.__SCMR__.chips.join()==='all,frame,model,case,hand,data','筛选 chips 六档齐备');
const rcards=[].slice.call(d.querySelectorAll('.rcard'));
ok(rcards.length===12,'资源卡 12 张（已移除规划占位卡），实际 '+rcards.length);
const useCount={};
rcards.forEach(c=>{const u=c.getAttribute('data-use');useCount[u]=(useCount[u]||0)+1;});
ok(useCount.frame===4,'框架标准卡 4 张（SCOR+中物联3），实际 '+(useCount.frame||0));
ok(useCount.model===2,'学术建模卡 2 张，实际 '+(useCount.model||0));
ok(useCount.case===3,'行业案例卡 3 张，实际 '+(useCount.case||0));
ok(useCount.hand===2,'动手模型卡 2 张，实际 '+(useCount.hand||0));
w.__SCMR__.setFilter('frame');
ok(d.querySelectorAll('.rcard.dim').length===rcards.length-4,'筛选 frame 后其余卡片置灰，实际置灰 '+d.querySelectorAll('.rcard.dim').length);
ok(d.querySelector('.rcard[data-use=frame]:not(.dim)'),'frame 卡保持点亮');
ok(d.getElementById('fcnt').textContent.includes('4'),'计数文案显示 4 项');
w.__SCMR__.setFilter('data');
ok(d.querySelectorAll('.rcard[data-use=data]:not(.dim)').length===1,'筛选 data 点亮 1 张卡');
w.__SCMR__.setFilter('all');
ok(d.querySelectorAll('.rcard.dim').length===0,'恢复全部无置灰');
/* 键盘操作筛选 */
const chipF=d.querySelector('.fchip[data-f=case]');
chipF.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
ok(d.querySelectorAll('.rcard[data-use=case]:not(.dim)').length===3,'键盘 Enter 触发 case 筛选');

/* 公式卡与 SCOR 图 */
const fmas=d.querySelectorAll('details.fma');
ok(fmas.length===5,'5 张模型公式卡，实际 '+fmas.length);
ok(fmas[0].open&&fmas[0].textContent.includes('EOQ'),'EOQ 公式卡默认展开');
ok(fmas[0].textContent.includes('√( 2DS / H )'),'EOQ 公式正确');
ok(fmas[1].textContent.includes('Cu / (Cu + Co)'),'报童临界比公式正确');
ok(fmas[2].textContent.includes('Wagner-Whitin'),'动态批量卡到位');
ok(fmas[3].textContent.includes('Echelon'),'多级库存 echelon 概念到位');
ok(fmas[4].textContent.includes('Clarke-Wright'),'VRP 节约算法到位');
ok(d.querySelectorAll('#sec-scor .nd').length===6,'SCOR 图 6 类执行流程可点，实际 '+d.querySelectorAll('#sec-scor .nd').length);
ok(d.querySelector('#sec-scor').textContent.includes('Orchestrate')&&d.querySelector('#sec-scor').textContent.includes('退货'),'SCOR 七类口径齐全');
ok(d.querySelector('#sec-case').textContent.includes('25%')&&d.querySelector('#sec-case').textContent.includes('ROPA'),'Gartner 评分公式拆解到位');

/* 许可与外链 */
const html=d.documentElement.innerHTML;
ok(html.includes('CC BY-NC-ND 4.0'),'SCOR 许可标注');
ok(html.includes('CC0'),'啤酒游戏 CC0 标注');
ok(html.includes('MIT'),'ISOMORPH MIT 标注');
ok(html.includes('CC BY 4.0'),'数据集 CC BY 4.0 标注');
const exts=[].slice.call(d.querySelectorAll('a[target="_blank"]'));
ok(exts.length>=12,'外链 ≥12 个，实际 '+exts.length);
ok(exts.every(a=>a.rel.includes('noopener')),'全部外链带 rel=noopener');
['https://scor.ascm.org/','https://ctl.mit.edu/publications','https://jncohen.github.io/supply-chain-simulation/','https://github.com/tuhinsahai/ISOMORPH','https://www.gartner.com/'].forEach(u=>ok(exts.some(a=>a.href.startsWith(u)),'关键外链存在 '+u));
ok(d.querySelectorAll('.dtable tbody tr').length===5,'数据集表 5 行，实际 '+d.querySelectorAll('.dtable tbody tr').length);
ok(html.includes('合成数据'),'合成数据警示到位');
ok(!!d.getElementById('backhome'),'浮动目录按钮存在');

console.log('== 首页挂载 ==');
const d2=new JSDOM(fs.readFileSync(path.join(ROOT,'web/index.html'),'utf8'),{url:'https://aegisdelve.com/'}).window.document;
const m=d2.documentElement.textContent.match(/supply:\[([^\]]+)\]/);
ok(!!m&&m[1].split(',').indexOf("'w21'")>=0,'顺序引擎 supply 数组含 w21');
const supplyWorks=[].slice.call(d2.querySelectorAll('.work[data-cat=supply]'));
const supplyW=supplyWorks.map(x=>x.getAttribute('data-w'));
ok(supplyW.indexOf('w21')>=0&&supplyW.indexOf('w12')>=0&&supplyW.indexOf('w20')>=0,'供应链分类含 w21/w12/w20');
const supNode=d2.querySelector('.work[data-w=w21]');
ok(supNode&&supNode.getAttribute('href')==='/scm-resources/','w21 指向 /scm-resources/');
ok(d2.querySelector('[data-f=supply] i').textContent===String(supplyWorks.length).padStart(2,'0'),'分类计数与实际卡片数一致（'+supplyWorks.length+'）');
const allWorks=d2.querySelectorAll('.catalog .work').length;
ok(d2.querySelector('[data-f=all] i').textContent===String(allWorks).padStart(2,'0'),'全部计数与实际卡片数一致（'+allWorks+'）');
ok(d2.querySelector('#cat-supply .num').textContent.trim()===String(supplyWorks.length).padStart(2,'0')+' ENTRY','cat-band 计数与实际一致');
ok(d2.querySelector('[data-edit="w21.title"]').textContent.includes('供应链模型资源地图'),'w21 卡片标题正确');
ok(d2.querySelectorAll('[data-edit^="w21."]').length>=6,'w21 卡片 6 个可编辑字段齐备');

console.log('== 三页响应式满宽（1080p / MBA 13 自适应） ==');
['web/scm-resources/index.html','web/supply-chain/index.html','web/supply-chain-reading-map/index.html'].forEach(function(f){
  const css=[].slice.call(new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{url:'https://aegisdelve.com/'}).window.document.querySelectorAll('style')).map(s=>s.textContent).join('\n');
  const name=f.split('/')[1];
  ok(/--wide:\s*min\(1760px,calc\(100vw - 40px\)\)/.test(css),name+' 定义 --wide:min(1760px,calc(100vw - 40px))');
  ok(/main\{max-width:var\(--wide\)/.test(css),name+' main 用 --wide 自适应宽');
  ok(/\.hd\{max-width:var\(--wide\)/.test(css),name+' 页头用 --wide');
  ok(!/max-width:1080px/.test(css),name+' 不再有 1080px 固定宽');
  ok(/\.mapsvg\{width:100%;height:auto/.test(css),name+' 图示 100% 宽等比放大');
});

console.log('\n通过 '+pass+' 项，失败 '+fail+' 项');
process.exit(fail?1:0);
