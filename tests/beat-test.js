/* 巡游节拍回归测试：逐站停留=动画周期、同线节拍均衡、装饰动画不参与节拍 */
const {JSDOM}=require('jsdom');
const fs=require('fs');
const path=require('path');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(c,m){if(c){pass++;console.log('  ✓ '+m);}else{fail++;console.log('  ✗ '+m);}}
function load(p){return new JSDOM(fs.readFileSync(path.join(ROOT,'web',p,'index.html'),'utf8'),
 {runScripts:'dangerously',pretendToBeVisual:true}).window;}

function testPage(p){
 console.log('\n== '+p+' ==');
 const w=load(p),T=w.__TOUR__,P=w.__PLANT__,f=w.document.getElementById('figB');

 ok(!!P.BEAT&&Object.keys(P.BEAT).length>=28,'BEAT 节拍表存在（'+Object.keys(P.BEAT||{}).length+' 场景）');
 ok(typeof P.beatAlign==='function'&&typeof T.beat==='function','节拍对齐与调度钩子可访问');

 // 1. 每站停留时长 = 该工位场景动画主周期
 T.TOUR.forEach((s,i)=>{
  T.go(i);
  const as=[...f.querySelectorAll('animate,animateTransform,animateMotion')]
    .filter(a=>!a.getAttribute('data-noscale'));
  const durs=as.map(a=>parseFloat(a.getAttribute('dur'))).filter(x=>!isNaN(x));
  const main=Math.max(...durs);
  ok(Math.abs(main*1000-T.beat())<50,
     (i+1)+' '+s.id+' 停留'+T.beat()+'ms = 动画'+main+'s');
 });

 // 2. 同线工位主周期差异 ≤ 1.25×
 P.LINES.forEach(l=>{
  const ms=[];
  (l.st||[]).forEach(s=>{
   const d=P.DEMO[s[0]];if(!d||!P.SC[d[0]])return;
   P.showStation(Object.assign({},l),s);
   const as=[...f.querySelectorAll('animate,animateTransform,animateMotion')]
     .filter(a=>!a.getAttribute('data-noscale'));
   const durs=as.map(a=>parseFloat(a.getAttribute('dur'))).filter(x=>!isNaN(x));
   if(durs.length)ms.push(Math.max(...durs));
  });
  if(ms.length<2)return;
  const ratio=Math.max(...ms)/Math.min(...ms);
  ok(ratio<=1.25,'线 '+l.id+' 节拍差异 '+ratio.toFixed(2)+'× ≤1.25×');
 });

 // 3. grinding/polish 装饰动画（砂轮自转）不参与节拍，主循环走刀存在
 // 遍历所有线找 grind 工位，验证装饰动画标记
 let grindFound=false;
 for(const l of P.LINES){const g=(l.st||[]).find(s=>P.DEMO[s[0]]&&P.DEMO[s[0]][0]==='grind');
  if(g){P.showStation(Object.assign({},l),g);grindFound=true;break;}}
 if(grindFound){const spins=[...f.querySelectorAll('animateTransform[data-noscale]')];
  ok(spins.length>0,'grind 砂轮自转标记 data-noscale（不拖慢节拍）');}
}

['engine-plant','motor-production'].forEach(testPage);
console.log('\n结果: '+(fail===0?'全部通过':fail+' 项失败')+'  (pass='+pass+')');
process.exit(fail?1:0);
