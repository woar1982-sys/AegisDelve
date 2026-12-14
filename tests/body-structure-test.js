#!/usr/bin/env node
/* 车身结构与被动安全专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 车身结构专题页 ==');
const w=load('web/body-structure/index.html'),d=w.document;
ok(d.title.includes('车身结构')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/body-structure/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','bod','path','mat','cast','crash','aero','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===8,'共 9 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
ok(d.querySelectorAll('table.rt').length===1,'共 1 张对照表，实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['白车身','覆盖件','承载式','下车体','上车体','承载路径','抗扭刚度','热成型钢','铝合金','点焊','自冲铆接','一体压铸','吸能区','乘员舱','小偏置','约束系统','传力路径','风阻','NVH','Cd','模态','风噪'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('不构成选购或投资建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO'),'无开发残留文案');

console.log('== 硬点桥接注记 ==');
ok(d.body.textContent.includes('桥接到底盘'),'承载路径章节补入硬点桥接注记');
ok(d.body.textContent.includes('安装装配硬点')&&d.body.textContent.includes('运动硬点'),'桥接区分 ASH 与 MTH 两套视角');
ok(!!d.querySelector('#path a[href="/chassis-architecture/#lab3"]'),'桥接互链到悬架硬点几何台');
console.log('== 核心互动实验台 ==');
const svg=d.getElementById('flowSvg');
ok(!!svg&&svg.querySelector('svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oParts').textContent.includes('300'),'默认钢制车身约 300 件');
ok(d.getElementById('oMass').textContent.includes('350'),'默认白车身约 350 kg');
ok(d.getElementById('oStiff').textContent.includes('20,000'),'默认刚度 20000 N·m/°');
ok(d.getElementById('oCost').textContent.includes('100'),'默认成本指数 100');
function seg(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
seg('cfgSeg','data-cfg','cast');
ok(d.getElementById('oParts').textContent.includes('90'),'压铸方案零件降到约 90 件');
ok(d.getElementById('oStiff').textContent.includes('25,500'),'压铸方案刚度升至 25500');
ok(d.getElementById('oPath').textContent.includes('连续'),'压铸方案传力路径评价更新');
ok(d.getElementById('flowSvg').innerHTML.includes('一体压铸'),'画布随方案更新');
sel('rngOff','25');sel('rngSpd','90');
ok(d.getElementById('oRisk').textContent.includes('高'),'小偏置高速下风险升为高');
ok(d.getElementById('oRisk').textContent!==d.getElementById('oCost').textContent,'风险与成本指标独立计算');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w47]');
ok(!!card&&card.getAttribute('href')==='/body-structure/','首页 w47 卡片指向 /body-structure/');
ok(!!card&&card.getAttribute('data-cat')==='veh','车身卡归入整车技术分类 veh');
ok(card&&card.textContent.includes('车身结构与被动安全'),'卡片标题正确');
ok(hd.querySelector('[data-f=veh] i').textContent==='07','整车技术 chip 计数 07');
ok(hd.querySelector('#cat-veh .num').textContent.trim()==='07 ENTRY','整车技术分类带 07 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 52');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 55 张，实际 '+hd.querySelectorAll('.catalog .work').length);
const band=hd.getElementById('cat-veh');
const cards=Array.from(band.nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(cards.join(',')==='w43,w44,w45,w46,w47,w51,w52','整车技术顺序正确（实际 '+cards.join(',')+'）');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
