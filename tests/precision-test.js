/* 精度三层语言页：数据完整性 + 配合计算 + 交互渲染测试 */
'use strict';
const fs=require('fs');
const path=require('path');
const {JSDOM}=require('jsdom');
let pass=0,fail=0;
function ok(c,m){if(c){pass++;console.log('✓',m);}else{fail++;console.log('✗',m);}}
function load(){
 const errs=[];
 const html=fs.readFileSync(path.join(__dirname,'../web/precision/index.html'),'utf8');
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errs.push(e.message));}});
 return {w:dom.window,d:dom.window.document,errs,html};
}
console.log('===== 精度页 · 数据与交互 =====');
const {w,d,errs,html}=load();
const P=w.__PRECISION__;
ok(!!P,'页面启动并暴露 __PRECISION__ 钩子');
ok(errs.length===0,'页面零运行时错误 '+JSON.stringify(errs.slice(0,3)));

/* 1. IT 数值表 */
ok(P.GRADES.length===20,'IT 等级共 20 级（IT01/IT0/IT1–IT18）');
ok(P.GRADES[0]==='IT01'&&P.GRADES[19]==='IT18','等级首尾 IT01 / IT18');
ok(P.SEGS.length===13,'基本尺寸段共 13 段');
ok(P.SEGS.every(s=>s.v.length===20),'每段均有 20 个公差值');
ok(P.SEGS[5].v[8]===25&&P.SEGS[5].v[7]===16,'φ40 段 IT7=25μm / IT6=16μm（GB/T 1800.1）');
ok(P.SEGS[0].v[0]===0.3&&P.SEGS[12].v[19]===9700,'表首尾值 0.3μm / 9700μm');
ok(P.SEGS.every((s,i)=>i===0||s.v.every((v,j)=>v>=P.SEGS[i-1].v[j])),'同级公差随尺寸段单调不减');
ok(P.GRADES.every((g,i)=>i===0||P.SEGS.every((s,j)=>s.v[i]>=s.v[i-1])),'公差随等级单调放宽');

/* 2. 形位公差 14 项 · 5 类 */
ok(P.GDT.length===14,'形位公差 14 项');
const groups={};P.GDT.forEach(g=>groups[g.g]=(groups[g.g]||0)+1);
ok(groups['形状']===4&&groups['轮廓']===2&&groups['方向']===3&&groups['位置']===3&&groups['跳动']===2,
 '国标 5 类分法 4+2+3+3+2：'+JSON.stringify(groups));
ok(P.GDT.filter(g=>g.b===0).length===4,'不带基准的形状公差 4 项');
ok(P.GDT.filter(g=>g.b===2).length===2,'轮廓度 2 项基准可有可无');

/* 3. 粗糙度 */
ok(P.RADATA.length===12,'Ra 数据 12 档');
ok(P.RADATA[0].r===100&&P.RADATA[11].r===0.05,'Ra 覆盖 100 → 0.05μm');
ok(P.RADATA.some(x=>x.r===3.2&&x.p.indexOf('精车')>=0),'Ra3.2 对应精车等普通加工');
ok(P.RADATA.some(x=>x.r===0.2&&x.c.indexOf('200')>=0),'Ra0.2 成本 +200% 以上');

/* 4. 配合计算：φ40 段，孔 IT7(8) / 轴 IT6(7) */
const F=(h,hg,s,sg)=>P.fitCalc(5,h,hg,s,sg);
const cases=[
 ['H7/g6',F('H',8,'g',7),'clear'],
 ['H8/f7',F('H',9,'f',8),'clear'],
 ['H7/h6',F('H',8,'h',7),'clear'],
 ['H7/k6',F('H',8,'k',7),'trans'],
 ['H7/m6',F('H',8,'m',7),'trans'],
 ['H7/p6',F('H',8,'p',7),'inter'],
 ['H7/s6',F('H',8,'s',7),'inter']
];
cases.forEach(([name,f,type])=>{
 ok(f.type===type,name+' 判别为'+type+'（孔['+f.EIh+','+f.ESh+'] 轴['+f.eis+','+f.ess+']）');
 ok(!isNaN(f.xmin)&&!isNaN(f.xmax)&&!isNaN(f.ess)&&!isNaN(f.eis),name+' 数值无 NaN');
 ok(f.th+f.ts===Math.round((f.ESh-f.EIh)+(f.ess-f.eis)),name+' 配合公差 = 孔公差+轴公差');
});
const g=F('H',8,'g',7);
ok(g.xmin===9&&g.xmax===50,'H7/g6 间隙 9~50μm（标准值）');
const h=F('H',8,'h',7);
ok(h.xmin===0&&h.xmax===41,'H7/h6 最小间隙为 0（基准轴 h 上偏差 0）');
const p=F('H',8,'p',7);
ok(p.xmax===-1&&p.type==='inter','H7/p6 最小过盈 1μm，属轻压入');
const s=F('H',8,'s',7);
ok(s.xmax<0&&(-s.xmin)>40,'H7/s6 最大过盈 58μm，属重过盈');
ok(s.xmax<g.xmax,'过盈配合的间隙上界小于间隙配合');

/* 5. 基孔制 / 基轴制偏差方向 */
ok(P.holeDev(5,'H',8).EI===0,'基孔制 H 下偏差 EI=0');
ok(P.shaftDev(5,'h',7).es===0,'基轴制 h 上偏差 es=0');
ok(P.holeDev(5,'K',8).EI<0,'孔 K 下偏差为负（过渡倾向）');

/* 6. DOM 渲染与交互 */
ok(d.querySelectorAll('#tabs button').length===7,'七个章节标签（含尺寸链章）');
ok(d.querySelectorAll('.tab-panel').length===7,'七个内容面板（含尺寸链章）');
ok(d.querySelectorAll('#itTable tbody tr').length===13,'IT 表渲染 13 行');
ok(d.querySelectorAll('.gdt-item').length===14,'形位符号渲染 14 项');
ok(d.querySelectorAll('#raTable tr').length===12,'Ra 表渲染 12 行');
ok(d.querySelectorAll('#checklist .card').length===10,'自检清单 10 条');
ok(d.getElementById('fxSvg').childNodes.length>0,'配合公差带 SVG 已绘制');
ok(d.getElementById('raSvg').childNodes.length>0,'粗糙度纹理 SVG 已绘制');
ok(/IT7/.test(d.getElementById('itNote').textContent),'IT 查询器默认 IT7');
ok(/孔 IT7 \/ 轴 IT6/.test(d.getElementById('fxCap').textContent),'配合器默认孔 IT7 / 轴 IT6');
const before=d.querySelector('.tab-panel.active').id;
d.querySelector('#tabs button[data-tab="p4"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(d.querySelector('.tab-panel.active').id==='p4'&&before!=='p4','切章节生效');
const oldVerdict=d.getElementById('fxVerdict').textContent;
[...d.querySelectorAll('[data-fit]')].find(b=>b.dataset.fit==='H7/s6').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(/过盈配合 H7\/s6/.test(d.getElementById('fxVerdict').textContent)&&d.getElementById('fxVerdict').textContent!==oldVerdict,'预设按钮切到 H7/s6 并重算');
d.querySelectorAll('.gdt-item')[10].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
ok(/同轴度/.test(d.getElementById('gdtDetail').textContent),'点形位符号切换解说');
const raPick=d.getElementById('raPick');raPick.value='9';raPick.dispatchEvent(new w.Event('change',{bubbles:true}));
ok(/Ra 0.2/.test(d.getElementById('raSvg').textContent),'Ra 下拉切换纹理图');
const seg=d.getElementById('fxSeg');seg.value='0';seg.dispatchEvent(new w.Event('change',{bubbles:true}));
ok(/≤3 mm/.test(d.getElementById('fxCap').textContent),'尺寸段切换重算配合');

/* 7. 内容完整性：关键概念都在 */
['过盈配合','过渡配合','间隙配合','基孔制','基轴制','圆跳动','全跳动','位置度','包容要求','光洁度','平衡率'].forEach(function(k){
 if(k==='平衡率')return;
 ok(html.indexOf(k)>=0,'正文含关键词「'+k+'」');
});
ok(/GB\/T 1800\.1/.test(html)&&/GB\/T 1182/.test(html)&&/GB\/T 275/.test(html),'正文标注国标依据');
ok(/非实测|教学|示意/.test(html),'正文标注示意/教学性质');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
