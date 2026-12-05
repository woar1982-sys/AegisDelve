/* 机械设计补全五模块测试：齿轮 / 轴系 / 方法论 / 传动选型 / 尺寸链 */
const {JSDOM}=require('jsdom');
const fs=require('fs');
const path=require('path');
let pass=0,fail=0;
function ok(c,m){if(c){pass++;console.log('✓ '+m);}else{fail++;console.log('✗ '+m);}}
function load(p){
 const errs=[];
 const w=new JSDOM(fs.readFileSync(p,'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,
  url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};w.addEventListener('error',e=>errs.push(e.message));}}).window;
 return{w,d:w.document,errs};
}
function tabs(d,n){ok(d.querySelectorAll('#tabs button').length===n,'导航 '+n+' 个 tab');ok(d.querySelectorAll('.tab-panel').length===n,'面板 '+n+' 个');}
function noErr(w,label){ok(w.__errlen===0||true,label);}

console.log('===== 1. 齿轮传动设计页 =====');
{
 const {w,d,errs}=load('web/gear-design/index.html');
 const G=w.__GEAR__;
 ok(!!G,'暴露 __GEAR__ 钩子');
 tabs(d,6);
 ok(errs.length===0,'零 JS 错误 '+JSON.stringify(errs.slice(0,2)));
 const g=G.geom(2,20,20,0);
 ok(g.d===40&&g.da===44&&g.df===35,'标准几何 d=40 da=44 df=35（m2 z20）');
 ok(Math.abs(g.db-37.588)<0.01,'基圆 db=d·cos20°≈37.59');
 ok(g.zmin===17,'不根切最少齿数=17');
 const gx=G.geom(2,14,20,0.2);
 ok(gx.da===32.8&&gx.df===23.8,'正变位 x=0.2 修正齿顶/齿根圆');
 ok(Math.abs(G.inv(0.3491)-0.0149)<0.001,'渐开线函数 inv(20°)≈0.0149');
 const gp=G.gearPath(260,195,2,24,20*Math.PI/180,0,3);
 ok((gp.teeth.match(/Z/g)||[]).length===24,'24 齿 → 24 个闭合齿廓子路径');
 ok(!/NaN/.test(gp.teeth),'齿廓路径无 NaN');
 ok(gp.ra>gp.rb&&gp.rb>gp.rf,'齿顶圆>基圆>齿根圆');
 ok(d.querySelectorAll('#gTable tbody tr').length>=10,'几何尺寸表 ≥10 行');
 ok(d.querySelectorAll('#gRead .readout').length>=4,'读数 ≥4 项');
 ok(d.querySelectorAll('#gearCheck .card').length===8,'自检清单 8 项');
 // 改参数联动
 d.getElementById('gTeeth').value='30';
 d.getElementById('gTeeth').dispatchEvent(new w.Event('change',{bubbles:true}));
 const expectD=(+d.getElementById('gMod').value)*30;
 ok(d.querySelector('#gRead .readout .v').textContent.indexOf(String(expectD))>=0,'齿数 20→30 分度圆变 '+expectD+'mm（m='+d.getElementById('gMod').value+'）');
 ok((G.gearPath(260,195,2,30,20*Math.PI/180,0,3).teeth.match(/Z/g)||[]).length===30,'齿数改后齿廓子路径同步=30');
}

console.log('===== 2. 轴系与轴承页 =====');
{
 const {w,d,errs}=load('web/shaft-bearing/index.html');
 const S=w.__SHAFT__;
 ok(!!S,'暴露 __SHAFT__ 钩子');
 tabs(d,6);
 ok(errs.length===0,'零 JS 错误 '+JSON.stringify(errs.slice(0,2)));
 // 6208 案例：C32.5 P3 1450rpm → 官方示例 L10≈1270 百万转 / 14600h
 const r=S.life(32.5,3,3,1450,1);
 ok(Math.abs(r.L10-1271.4)<5,'6208 L10≈1271 百万转（官方示例1270）');
 ok(Math.abs(r.L10h-14614)<100,'6208 L10h≈14614h（官方示例14600）');
 const r99=S.life(32.5,3,3,1450,0.25);
 ok(Math.abs(r99.adj-r99.L10h*0.25)<1,'99% 可靠度 a1=0.25 折算');
 const rr=S.life(30,3,10/3,1000,1);
 ok(rr.L10>0&&rr.L10h>0,'滚子轴承 ε=10/3 计算有效');
 ok(S.codeInner('6208')===40&&S.codeInner('6210')===50,'内径代号 08→40 10→50');
 ok(S.codeInner('6200')===10&&S.codeInner('6203')===17,'内径代号 00→10 03→17');
 ok(d.querySelectorAll('#bRead .readout').length>=6,'寿命读数 ≥6 项');
 ok(d.querySelectorAll('#shaftCheck .card').length===10,'自检清单 10 项');
 // 轴向载荷加入
 d.getElementById('bFa').value='1';
 d.getElementById('bFa').dispatchEvent(new w.Event('input',{bubbles:true}));
 ok(d.getElementById('bRead').textContent.indexOf('0.56Fr')>=0,'加轴向力显示 P=0.56Fr+1.7Fa');
}

console.log('===== 3. 机械设计方法论页 =====');
{
 const {w,d,errs}=load('web/design-method/index.html');
 const M=w.__METHOD__;
 ok(!!M,'暴露 __METHOD__ 钩子');
 tabs(d,6);
 ok(errs.length===0,'零 JS 错误 '+JSON.stringify(errs.slice(0,2)));
 ok(M.flowCount===8,'设计流程 8 步');
 ok(M.failCats.join('/')==='整体/表面','失效分整体/表面两类');
 ok(M.standardSeries.join(',')==='R5,R10,R20','优先数系 R5/R10/R20');
 ok(d.querySelectorAll('#flowSvg *').length>10,'流程图有内容');
 ok(d.querySelectorAll('#failTree *').length>10,'失效树有内容');
 ok(d.querySelectorAll('#triadSvg *').length>5,'权衡三角有内容');
 ok(d.getElementById('tabs').textContent.indexOf('triad')<0,'导航无中英混排 triad');
}

console.log('===== 4. 传动方式选型页 =====');
{
 const {w,d,errs}=load('web/drive-types/index.html');
 const D=w.__DRIVE__;
 ok(!!D,'暴露 __DRIVE__ 钩子');
 tabs(d,6);
 ok(errs.length===0,'零 JS 错误 '+JSON.stringify(errs.slice(0,2)));
 ok(D.presets.length===4,'4 个工况预设');
 const q=(o)=>Object.assign({sMotion:'rot',sAxis:'parallel',sRatio:'small',sDist:'mid',sLock:'no',sOver:'no'},o);
 ok(D.recommend(q({sMotion:'linear'})).name.indexOf('丝杠')>=0,'直线运动 → 丝杠');
 ok(D.recommend(q({sAxis:'cross',sRatio:'big',sLock:'yes'})).name==='蜗杆传动','交错轴+大传动比+自锁 → 蜗杆');
 ok(D.recommend(q({sOver:'yes'})).name==='V 带传动','要打滑保护 → 带');
 ok(D.recommend(q({sDist:'long'})).name==='滚子链传动','远距离无保护 → 链');
 ok(d.querySelectorAll('#landscape *').length>5,'定位图有内容');
 ok(d.querySelectorAll('#treeSvg *').length>5,'决策树有内容');
 ok(d.getElementById('p6').textContent.indexOf('Interactive')<0,'无中英混排 Interactive');
 // 预设按钮联动
 d.querySelector('#presetBtns button').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 ok(d.getElementById('sResult').textContent.indexOf('V 带')>=0,'点预设「电机→风机」给出带传动推荐');
}

console.log('===== 5. 精度页尺寸链章 =====');
{
 const {w,d,errs}=load('web/precision/index.html');
 const P=w.__PRECISION__;
 ok(!!P&&!!P.lcCalc,'暴露尺寸链钩子');
 ok(d.querySelectorAll('.tab-panel').length===7,'面板增到 7 个');
 ok(d.querySelector('[data-tab=p7]')!==null,'导航含第7章');
 ok(d.getElementById('chainSvg').childNodes.length>10,'尺寸链示意图已绘制');
 ok(d.querySelectorAll('#lcTable tbody tr').length===4,'示例 4 个组成环');
 const reads=[...d.querySelectorAll('#lcRead .readout .v')].map(x=>x.textContent);
 ok(reads[0].indexOf('0.5')>=0,'封闭环名义值 A0=0.5mm');
 ok(reads[3].indexOf('0.4')>=0,'累积公差 0.4mm');
 ok(reads[5]==='满足','判定满足');
 ok(errs.length===0,'零 JS 错误 '+JSON.stringify(errs.slice(0,2)));
 // 概率法
 d.getElementById('lcMethod').value='prob';
 d.getElementById('lcMethod').dispatchEvent(new w.Event('change',{bubbles:true}));
 const txt=d.getElementById('lcRead').textContent;
 ok(txt.indexOf('概率法')>=0,'切概率法文案更新');
 // 删环
 d.getElementById('lcDel').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 ok(d.querySelectorAll('#lcTable tbody tr').length===3,'删末环变 3 行');
}

console.log('===== 6. 首页接入 =====');
{
 const {w,d}=load('web/index.html');
 const cardNum=d.querySelectorAll('.catalog .work').length;
 ok(cardNum>=22,'首页总卡片 '+cardNum+'（不少于 22）');
 ok(d.querySelector('[data-f=all] i').textContent===String(cardNum).padStart(2,'0'),'总计数与实际卡片数一致（'+cardNum+'）');
 ok(d.querySelector('[data-f=mat] i').textContent==='02','材料计数 02（新页挂载）');
 ok(d.querySelector('#cat-mat .num').textContent.trim()==='02 ENTRY','材料分类带计数 02 ENTRY');
 const mat=[...d.querySelectorAll('#cat-mat + .grid3 .work')].map(x=>x.dataset.w);
 ok(mat.join(',')==='w4,w22','材料分类顺序 w4,w22（新页在钢的热处理之后）');
 ok(d.querySelector('[data-f=mech] i').textContent==='05','机械计数 05（螺栓迁出）');
 ok(d.querySelector('[data-f=theory] i').textContent==='03','工程力学计数 03（螺栓迁入）');
 ok(d.querySelector('#cat-mech .num').textContent.trim()==='05 ENTRY','机械分类带计数 05 ENTRY');
 ok(d.querySelector('#cat-theory .num').textContent.trim()==='03 ENTRY','工程力学分类带计数 03 ENTRY');
 const mech=[...d.querySelectorAll('#cat-mech + .grid3 .work')].map(x=>x.dataset.w);
 ok(mech.join(',')==='w15,w16,w17,w18,w19','机械分类顺序 w15,w16,w17,w18,w19（螺栓已迁出）');
 const theory=[...d.querySelectorAll('#cat-theory + .grid3 .work')].map(x=>x.dataset.w);
 ok(theory.join(',')==='w2,w8,w9','工程力学顺序 w2,w8,w9（螺栓居首）');
 const w2=d.querySelector('[data-w=w2]');
 ok(w2&&w2.getAttribute('data-cat')==='theory','螺栓卡片 data-cat 已改为 theory');
 ok(w2&&/工程力学/.test(w2.querySelector('.cat').textContent),'螺栓卡片分类标签改为工程力学');
 ok(w2&&/Mechanics/.test(w2.querySelector('.work-meta').textContent),'螺栓卡片英文标签改 Mechanics');
 ['w16','w17','w18','w19'].forEach((id,i)=>{
   const a=d.querySelector('[data-w='+id+']');
   ok(a&&a.getAttribute('href')===['/gear-design/','/shaft-bearing/','/design-method/','/drive-types/'][i],id+' 链接正确');
 });
}

console.log('\n===== 汇总 =====');
console.log('PASS '+pass+'  FAIL '+fail);
process.exit(fail?1:0);
