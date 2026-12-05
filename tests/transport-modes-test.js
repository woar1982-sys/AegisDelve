#!/usr/bin/env node
/* 运输方式页(w31) + 首页挂载测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/'}).window;}

console.log('== 页面结构 ==');
const w=load('web/scm/fulfill/transport/index.html');
const d=w.document,P=w.__TM__;
ok(d.title.includes('运输与装载'),'标题含运输与装载（已并入装载率实验台）');
ok(!!d.querySelector('link[rel=canonical][href="https://aegisdelve.com/scm/fulfill/transport/"]'),'canonical 指向新页');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['position','road','inland','sea','railair','multi','chooser','link','source'].forEach(id=>ok(!!d.getElementById(id),'章节存在 #'+id));
ok(d.querySelectorAll('section.sec').length===13,'共 14 节，实际 '+d.querySelectorAll('section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent.replace(/\s+/g,'');
['厢式货车','平板车','高栏','冷藏','罐式','集装箱拖车','甩挂','驳船','江海直达','TEU','CY','CFS','班轮','租船','中欧班列','腹舱','全货机','海铁联运','江海联运','公铁联运','一次委托','一份单证','一次保险','全程责任'].forEach(k=>{
  ok(txt.indexOf(k.replace(/\s/g,''))>=0,'正文含关键概念 '+k);
});
ok(!/v\d+\.\d+/.test(d.querySelector('footer').textContent),'页脚无开发版本号');

console.log('== SVG 白底 ==');
[].slice.call(d.querySelectorAll('svg')).forEach((svg,i)=>{
  const rect=svg.querySelector('rect');
  ok(!!rect&&rect.getAttribute('fill')==='#ffffff','SVG#'+i+' 首层白底');
});

console.log('== 车型切换器 ==');
ok(!!P&&P.getVehicleCount()===7,'共 7 种车型，实际 '+(P&&P.getVehicleCount()));
const vb=[].slice.call(d.querySelectorAll('#vehbar .vehbtn'));
ok(vb.length===7,'车型按钮 7 个，实际 '+vb.length);
ok(vb[0].classList.contains('on'),'默认选中厢式货车');
ok(d.getElementById('vehinfo').textContent.indexOf('厢式货车')>=0,'默认展示厢式货车');
vb[6].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(vb[6].classList.contains('on')&&!vb[0].classList.contains('on'),'点击切到甩挂运输');
ok(d.getElementById('vehinfo').textContent.indexOf('甩挂运输')>=0,'详情区更新为甩挂运输');
ok(d.querySelector('#vehcanvas svg')!==null,'车型 SVG 已渲染');

console.log('== 可点链路图 ==');
ok(P.getNodeCount()===7,'链路 7 节点，实际 '+P.getNodeCount());
const nd=d.querySelectorAll('#chainnodes .nd');
ok(nd.length===7,'链路节点元素 7 个，实际 '+nd.length);
nd[3].dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('ndetail').textContent.indexOf('港口 / CY')>=0,'点第4节点显示港口详情');

console.log('== 规则选型器 ==');
const sel=(id,v)=>{d.getElementById(id).value=v;};
sel('cargo','cold');sel('dist','long');d.getElementById('doPick').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('result').textContent.indexOf('冷藏箱')>=0,'冷链长途推荐含冷藏箱');
sel('cargo','bulk');sel('dist','long');d.getElementById('doPick').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('result').textContent.indexOf('驳船')>=0,'大宗长途推荐含水运');
sel('cargo','general');sel('dist','short');d.getElementById('doPick').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('result').textContent.indexOf('门到门')>=0,'普通短途推荐含门到门');
ok(d.getElementById('result').textContent.indexOf('风险提醒')>=0,'结果含风险提醒');

console.log('== 站内核验与首页挂载 ==');
ok(d.querySelectorAll('#link .cardlink').length===5,'站内跳转链接 5 个');
const hi=new JSDOM(fs.readFileSync(path.join(ROOT,'web/index.html'),'utf8'),{url:'https://aegisdelve.com/'}).window.document;
ok(!!hi.querySelector('a.work[href="/scm/fulfill/transport/"][data-w="w31"]'),'首页有 w31 卡片入口');
ok(hi.querySelector('[data-edit="w31.title"]')!==null,'首页 w31 卡片标题可编辑');
const supplyChip=[].slice.call(hi.querySelectorAll('.chip')).find(c=>c.getAttribute('data-f')==='supply');
ok(supplyChip&&supplyChip.querySelector('i').textContent.trim()==='17','供应链 chip 计数为 17');
const band=hi.getElementById('cat-supply');
ok(band&&band.querySelector('.num').textContent.trim()==='17 ENTRY','供应链分类条 17 ENTRY');
const cfg=fs.readFileSync(path.join(ROOT,'web/index.html'),'utf8').match(/supply:\[([^\]]+)\]/);
ok(!!cfg&&cfg[1].split(',').map(x=>x.trim().replace(/'/g,'')).includes('w31'),'首页 supply 数组含 w31');

ok(d.body.textContent.includes('333 kg'),'公路门槛 333 kg/m³ 已写明');
ok(d.body.textContent.includes('167 kg'),'航空门槛 167 kg/m³ 已写明');
ok(d.body.textContent.includes('1000 kg'),'水路门槛 1 t/m³ 已写明');
ok(d.body.textContent.includes('1.133 m³/t'),'国际航运惯例积载因数已写明');
ok(d.body.textContent.includes('6000'),'航空 6000 cm³ 折 1 kg 已写明');
ok(d.body.textContent.includes('《汽车货物运输规则》'),'公路口径标注规章来源');
ok(d.body.textContent.includes('《中国民用航空货物国内运输规则》'),'航空口径标注规章来源');
ok(d.body.textContent.includes('泡货／轻泡货物'),'泡与抛的用字说明已写');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
