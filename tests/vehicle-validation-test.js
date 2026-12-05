#!/usr/bin/env node
/* 整车验证与试验专题页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 整车验证与试验专题页 ==');
const w=load('web/vehicle-validation/index.html'),d=w.document;
ok(d.title.includes('整车验证与试验')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/vehicle-validation/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','pyr','crash','dura','env','sim','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 8 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent;
['验证','确认','标定','仿真','验证金字塔','碰撞','假人','侵入量','耐久','路谱','台架','环境舱','电磁兼容','CAE','HIL','场景库'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('不构成立项、报价或认证建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO')&&!txt.includes('开发中'),'无开发残留文案');

console.log('== 验证方案取舍实验台 ==');
ok(!!d.querySelector('#flowSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oCost').textContent.includes('39'),'默认零件碰撞 4 组 30% 仿真成本约 39');
ok(d.getElementById('oTime').textContent.includes('5'),'默认周期约 5 周');
function seg(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
seg('cfgSeg','data-cfg','veh');seg('typeSeg','data-type','crash');
sel('rngSamp','6');sel('rngSim','20');
ok(d.getElementById('oCost').textContent.includes('1566'),'整车碰撞 6 组成本约 1566');
ok(d.getElementById('oTime').textContent.includes('32'),'整车碰撞周期约 32 周');
ok(d.getElementById('oConf').textContent.includes('85'),'整车层级置信度 85%');
ok(d.getElementById('flowSvg').innerHTML.includes('整车试验'),'画布高亮当前层级');
sel('rngSim','90');
ok(d.getElementById('oConf').textContent.includes('61'),'高仿真占比使置信度降到 61%');
ok(d.getElementById('labFind').textContent.includes('物理确认'),'结论强调不能省物理确认');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w52]');
ok(!!card&&card.getAttribute('href')==='/vehicle-validation/','首页 w52 卡片指向 /vehicle-validation/');
ok(!!card&&card.getAttribute('data-cat')==='veh','验证卡归入整车技术分类 veh');
ok(card&&card.textContent.includes('整车验证与试验'),'卡片标题正确');
ok(hd.querySelector('[data-f=veh] i').textContent==='07','整车技术 chip 计数 07');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 52');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 55 张，实际 '+hd.querySelectorAll('.catalog .work').length);

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
