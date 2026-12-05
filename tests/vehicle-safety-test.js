#!/usr/bin/env node
/* 整车安全体系专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 整车安全体系专题页 ==');
const w=load('web/vehicle-safety/index.html'),d=w.document;
ok(d.title.includes('整车安全体系')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/vehicle-safety/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','trio','asil','fusa','sotif','cyber','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 8 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent;
['功能安全','预期功能安全','网络安全','ISO 26262','ISO 21448','21434','ASIL','严重度','暴露度','可控性','安全目标','SOTIF','TARA','OTA','质量管理'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('不构成功能安全开发、认证或合规建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO')&&!txt.includes('开发中'),'无开发残留文案');

console.log('== ASIL 判定实验台 ==');
ok(!!d.querySelector('#flowSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oAsil').textContent==='D','默认 S3·E4·C3 判为 ASIL D');
ok(d.getElementById('oScore').textContent==='36','默认教学分值 36');
ok(d.getElementById('oMech').textContent.includes('冗余'),'ASIL D 要求独立冗余');
function seg(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
const q=Array.from(d.querySelectorAll('#quick button')).find(x=>x.getAttribute('data-cfg')==='hmi');
q.dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('oAsil').textContent==='QM','座舱黑屏 S0 判为 QM');
ok(d.getElementById('oCost').textContent.includes('100'),'QM 成本指数 100');
sel('rngS','2');
ok(d.getElementById('oAsil').textContent==='B','S2·E3·C2 教学映射为 B');
seg('mechSeg','data-mech','redun');
ok(d.getElementById('oCov').textContent.includes('92'),'独立冗余覆盖度 92%');
ok(d.getElementById('labFind').textContent.includes('ASIL 由危害决定'),'结论强调等级不由机制决定');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w51]');
ok(!!card&&card.getAttribute('href')==='/vehicle-safety/','首页 w51 卡片指向 /vehicle-safety/');
ok(!!card&&card.getAttribute('data-cat')==='veh','安全卡归入整车技术分类 veh');
ok(card&&card.textContent.includes('整车安全体系'),'卡片标题正确');
ok(hd.querySelector('[data-f=veh] i').textContent==='07','整车技术 chip 计数 07');
ok(hd.querySelector('#cat-veh .num').textContent.trim()==='07 ENTRY','整车技术分类带 07 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 52');
const band=hd.getElementById('cat-veh');
const cards=Array.from(band.nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(cards.join(',')==='w43,w44,w45,w46,w47,w51,w52','整车技术顺序正确（实际 '+cards.join(',')+'）');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
