/* 常用塑料包装选型页测试 */
const fs=require('fs'),{JSDOM}=require('jsdom');
let pass=0,fail=0;
function ok(c,m){if(c){pass++;}else{fail++;console.log('FAIL: '+m);}}
const html=fs.readFileSync(__dirname+'/../web/plastic-packaging/index.html','utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',
  beforeParse(w){w.fetch=()=>Promise.resolve({json:()=>Promise.resolve({ok:false})});w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=function(){};}});
const w=dom.window,d=w.document,P=w.__PP__;

console.log('===== 1. 页面骨架与数据 =====');
ok(!!P,'数据钩子 __PP__ 存在');
ok(d.title.indexOf('常用塑料包装选型')>=0,'标题含页面主题');
ok(/width=device-width/.test(html),'含 viewport meta');
ok(!!d.querySelector('link[rel=canonical]'),'含 canonical');
ok(d.querySelectorAll('section.card').length===7,'七个内容区块 + 1 个折叠来源节，实际 '+d.querySelectorAll('section.card').length);
ok(!!d.getElementById('sec-source')&&d.getElementById('sec-source').tagName==='DETAILS'&&!d.getElementById('sec-source').hasAttribute('open'),'来源节默认折叠');
['sec-share','sec-perf','sec-cost','sec-form','sec-process','sec-scene','sec-loop','sec-source'].forEach(id=>ok(!!d.getElementById(id),'区块 '+id+' 存在'));
ok(P.MATERIALS.length===6,'常用材料 6 种（PP/HDPE/LDPE/PET/PS/EPP），实际 '+P.MATERIALS.length);
const ids=P.MATERIALS.map(m=>m.id).join(',');
ok(ids==='pp,hdpe,ldpe,pet,ps,epp','材料 id 顺序 pp,hdpe,ldpe,pet,ps,epp：'+ids);
const pp=P.MATERIALS.find(m=>m.id==='pp'),pet=P.MATERIALS.find(m=>m.id==='pet');
ok(pp.dnum<pet.dnum,'PP 密度低于 PET（轻量化依据）');
ok(pp.scores[5]===5&&pet.scores[5]===2,'PP 成本优势评分高于 PET');
ok(pp.code==='5'&&pet.code==='1'&&P.MATERIALS.find(m=>m.id==='hdpe').code==='2','回收码 PP5/PET1/HDPE2 正确');
ok(P.SHARE.length===3,'市场占比三口径');
ok(Math.abs(P.SHARE[0].parts.reduce((s,p)=>s+p.v,0)-100)<0.01,'口径一合计 100%');
ok(Math.abs(P.SHARE[1].parts.reduce((s,p)=>s+p.v,0)-100)<0.01,'口径二合计 100%');
ok(Math.abs(P.SHARE[2].parts.reduce((s,p)=>s+p.v,0)-100)<0.01,'口径三合计 100%');
ok(P.SHARE[0].parts[0].n==='PP'&&P.SHARE[0].parts[0].v===59.8,'周转箱 PP 59.8%');
ok(P.SHARE[2].parts[0].n==='PE'&&P.SHARE[2].parts[0].v===32.5,'包装膜 PE 32.5%');

console.log('===== 2. 图表渲染 =====');
ok(d.querySelectorAll('#shareBars rect').length===10,'占比图 10 段（2+2+5+1 未用）实际 '+d.querySelectorAll('#shareBars rect').length);
ok(d.querySelectorAll('#radar polygon').length===11,'雷达图 5 网格 + 6 材料 = 11');
ok(d.querySelectorAll('#perfTable tbody tr').length===6,'性能表 6 行');
ok(d.querySelectorAll('#costTable tbody tr').length===6,'成本表 6 行');
ok(d.querySelectorAll('#costBars rect').length===24,'成本图 6 材料 × 4 段');
ok(d.querySelectorAll('#formCards .rec-card').length===6,'形态映射 6 卡');
ok(d.querySelectorAll('#sceneOpts button').length===6,'场景选项 6 个');
ok(d.querySelectorAll('#sourceList details').length===4,'来源分组 4 组');
ok(d.querySelectorAll('#processTable tbody tr').length===7,'工艺表 7 行');
ok(d.querySelectorAll('#processOpts button').length===7,'工艺反查按钮 7 个');
ok(d.querySelectorAll('#moldDiagram rect, #moldDiagram path, #moldDiagram ellipse').length>=10,'三种模具结构示意已绘制');
ok(!!w.__PP_PROCESS__&&w.__PP_PROCESS__.PROCESSES.length===7,'工艺数据钩子 7 项');
ok(w.__PP_PROCESS__.PROCESSES[0].k==='注塑'&&w.__PP_PROCESS__.PROCESSES[2].k==='挤出吹塑 EBM','工艺顺序注塑/挤出/挤出吹塑');
ok(html.includes('夹坯口')&&html.includes('真空孔')&&html.includes('蒸汽熔结'),'工艺正文含模具细节口径');
ok(d.querySelectorAll('#breakeven line').length>10,'盈亏平衡曲线已绘制');
ok(/--wide:min\(1760px/.test(html),'响应式满宽变量 1760px');
ok(!/max-width:1080px/.test(html),'无 1080px 锁宽');

console.log('===== 3. 材料切换联动 =====');
w.__PP_SELECT_MAT__('pet');
ok(d.querySelector('#matChips button.on').textContent==='PET','切换后 chip 高亮 PET');
ok(d.querySelector('#perfTable tr.hl').getAttribute('data-row')==='pet','切换后表格高亮 PET 行');
const radarPets=[...d.querySelectorAll('#radar polygon')].slice(-6);
ok(radarPets[3].getAttribute('fill')==='#854f0b','雷达图高亮 PET 色（第 4 个材料）');
ok(radarPets[3].getAttribute('stroke-width')==='3','PET 多边形加粗');
w.__PP_SELECT_MAT__('pp');
ok(d.querySelector('#perfTable tr.hl').getAttribute('data-row')==='pp','切回 PP 高亮');

console.log('===== 4. 场景反查 =====');
w.__PP_SELECT_SCENE__('ecu');
ok(d.querySelector('#sceneCard h3').textContent.indexOf('电控单元')>=0,'切到电控场景');
ok(d.querySelector('#sceneCard').innerHTML.indexOf('10⁹–10¹¹')>=0,'电控场景含 ESD 电阻值');
ok(d.querySelector('#sceneCard').innerHTML.indexOf('10⁴')>=0,'电控场景含导电泡棉阻值');
w.__PP_SELECT_SCENE__('battery');
ok(d.querySelector('#sceneCard h3').textContent.indexOf('电池包')>=0,'切回电池场景');
ok(d.querySelector('#sceneCard').innerHTML.indexOf('阻燃')>=0,'电池场景提示阻燃');

console.log('===== 5. 盈亏平衡计算 =====');
const r0=w.__PP_CALC__(1);
ok(r0.oneway===8&&Math.abs(r0.loop-120.7)<0.01,'1 次：一次性 8 / 循环 120.7');
ok(Math.abs(r0.be-16.438)<0.05,'平衡点 ≈16.4 次：'+r0.be.toFixed(2));
w.__PP_CALC__(10);
ok(d.getElementById('verdict').textContent.indexOf('一次性更省')>=0,'10 次判一次性更省');
w.__PP_CALC__(30);
ok(d.getElementById('verdict').textContent.indexOf('循环更省')>=0,'30 次判循环更省');

console.log('===== 6. 全屏查看器 =====');
const LB=w.__PP_LB__;
ok(!!LB&&LB.svgs.length===5,'查看器接管 5 张图，实际 '+(LB&&LB.svgs.length));
ok(d.querySelectorAll('.zoom-btn').length===5,'每图恰好 1 个放大按钮，实际 '+d.querySelectorAll('.zoom-btn').length);
d.querySelectorAll('.zoom-btn')[1].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(LB.state().on&&LB.state().hasClip,'点按钮打开查看器');
ok(d.getElementById('lbTitle').textContent==='性能雷达图','标题显示对应图名');
const k0=LB.state().k;
d.querySelector('.lb-bar [data-act="in"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(LB.state().k>k0,'放大按钮增大缩放');
d.querySelector('.lb-bar [data-act="reset"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(Math.abs(LB.state().k-k0)<1e-6,'复位回到 fit 缩放');
function pe(type,x,y){return new w.MouseEvent(type,{bubbles:true,clientX:x,clientY:y,pointerId:1,pointerType:'mouse'});}
const st=d.getElementById('lbStage'),tx0=LB.state().tx,ty0=LB.state().ty;
st.dispatchEvent(pe('pointerdown',100,100));st.dispatchEvent(pe('pointermove',180,150));st.dispatchEvent(pe('pointerup',180,150));
ok(Math.abs(LB.state().tx-tx0-80)<1&&Math.abs(LB.state().ty-ty0-50)<1,'拖拽平移 +80/+50');
d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
ok(!LB.state().on&&!LB.state().hasClip,'ESC 关闭并清理');

console.log('===== 7. 数据来源完整性 =====');
const links=[...d.querySelectorAll('#sourceList a')];
ok(links.length===20,'来源链接 20 条，实际 '+links.length);
ok(links.every(a=>/^https?:\/\//.test(a.href)),'全部来源为 http(s) 链接');
ok(links.every(a=>a.target==='_blank'&&a.rel==='noreferrer'),'全部外链新窗口 + noreferrer');
ok(/IATF 16949/.test(html)&&/ISTA/.test(html),'免责说明含 IATF/ISTA 验证口径');
ok(html.indexOf('data-content-ver="1.0"')>=0,'内容版本标记 1.0');

console.log('\n通过 '+pass+' 项，失败 '+fail+' 项');
process.exit(fail?1:0);
