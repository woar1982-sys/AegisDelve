#!/usr/bin/env node
/* 供应链绩效度量专题页 + 首页 w55 入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 供应链绩效度量专题页 ==');
const w=load('web/scm/orchestrate/performance/index.html'),d=w.document;
ok(d.title.includes('供应链绩效度量')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/scm/orchestrate/performance/','canonical 路径为 /scm/orchestrate/performance/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','attrs','tree','metrics','lab','iface'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 6 个章节，实际 '+d.querySelectorAll('main section.sec').length);
const txt=d.body.textContent;
['SCOR DS 14.0','八属性','可靠性','响应性','敏捷性','成本','利润','资产','环境','社会','L1','L2','L3','OTIF','完美订单','CCC','库存周转','KPI'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('度量的目的不是让每个部门都拿到一个好看的数'),'钉死度量主线');
ok(txt.includes('经典五属性 = RL / RS / AG / CO / AM'),'两套口径并列说明');
ok(txt.includes('五个属性不能同时最优'),'点出权衡核心');

console.log('== 八属性与指标树 ==');
ok(d.querySelector('#attrs svg').getAttribute('aria-label').includes('八项绩效属性'),'八属性图含无障碍标注');
const attrs=d.querySelector('#attrs').textContent;
['韧性 Resilience','经济 Economic','可持续 Sustainability','RL','RS','AG','CO','PR','AM','EV','SC'].forEach(t=>ok(attrs.includes(t),'八属性章含 '+t));
ok(d.querySelectorAll('#attrs table.rt tbody tr').length===8,'属性对照表 8 行');
ok(attrs.includes('AG.1.1')&&attrs.includes('AM.1.1')&&attrs.includes('PR.1.1'),'L1 指标代码给出');
ok(d.querySelectorAll('#tree table.rt tbody tr').length===5,'指标树表 4 层 + 汇总行');
const tree=d.querySelector('#tree').textContent;
['L1 战略旗舰','L2 诊断分解','L3 流程要素','L4 企业自定义'].forEach(t=>ok(tree.includes(t),'指标树含 '+t));
ok(tree.includes('指标可诊断，不等于指标可归罪'),'指标使用边界提示');

console.log('== 指标口径 ==');
const mf=d.querySelector('#metrics .fml').textContent;
['OTIF =','完美订单 =','CCC（现金周转周期）=','库存周转率 ='].forEach(t=>ok(mf.includes(t),'公式区含 '+t));
ok(d.querySelector('#metrics').textContent.includes('45 + 38 − 60 = 23 天'),'CCC 示例已给出');
ok(d.querySelectorAll('#metrics table.rt tbody tr').length===5,'混淆指标表 4 行 + 汇总行');
ok(d.querySelector('#metrics .panel').textContent.includes('停线两次'),'权衡示例已给出');

console.log('== 指标权衡实验台 ==');
ok(!!d.querySelector('#pfSvg'),'实验台 SVG 已渲染');
ok(d.getElementById('pfPerfect').textContent==='92.6%','默认完美订单 92.6%，实际 '+d.getElementById('pfPerfect').textContent);
ok(d.getElementById('pfTurn').textContent.includes('8.1'),'默认库存周转 8.1 次');
ok(d.getElementById('pfCCC').textContent.includes('23'),'默认 CCC 23 天');
ok(d.getElementById('pfExp').textContent.includes('0.5'),'默认加急 0.5 次');
function click(sel,attr,val){const b=Array.from(d.querySelectorAll(sel+' button')).find(x=>x.getAttribute(attr)===val);if(b)b.dispatchEvent(new w.Event('click',{bubbles:true}));return !!b;}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
slide('pfSL',99);slide('pfDIO',20);slide('pfDoc',100);click('#pfMode','data-m','cost');
ok(d.getElementById('pfPerfect').textContent==='98.5%','服务/单据拉满后完美订单 98.5%，实际 '+d.getElementById('pfPerfect').textContent);
ok(d.getElementById('pfTurn').textContent.includes('18.3'),'DIO=20 时周转 18.3 次');
ok(d.getElementById('pfCCC').textContent.includes('-2'),'CCC 可为负，实际 '+d.getElementById('pfCCC').textContent);
ok(d.getElementById('pfCost').textContent.includes('26'),'成本优先模式下成本指数 26');
click('#pfSeg','data-a','consumer');
ok(d.getElementById('pfCCC').textContent.includes('13'),'消费电子 DSO/DPO 不同，CCC 变 13 天');
ok(d.getElementById('pfPerfect').textContent==='98.0%','消费电子完好率口径 0.990');

console.log('== 边界与首页挂载 ==');
['/scm/source/sourcing/','/scm/plan/forecast-inventory/','/scm/transform/mps-mrp/','/scm/return/reverse/','/scm/orchestrate/risk/','/scm/','/scm/resource-map/'].forEach(h=>ok(!!d.querySelector('#iface a[href="'+h+'"]'),'与 '+h+' 互链'));
ok(d.querySelectorAll('#iface .srclist li').length===3,'来源清单 3 组');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f=all] i').textContent==='62','全部目录计数 55');
const a=hd.querySelector('a.work[href="/scm/orchestrate/performance/"]');
ok(!!a&&a.getAttribute('data-w')==='w55','首页存在 w55 绩效卡片入口');
ok(a&&a.getAttribute('data-cat')==='supply','绩效卡片归属供应链分类');
ok(a&&a.querySelectorAll('[data-edit^="w55."]').length===6,'绩效卡片 6 个可编辑字段齐备');
ok(a&&a.textContent.includes('指标不是越多越好'),'卡片标题文案已挂载');
const f=load('web/scm/index.html').document;
ok(f.documentElement.outerHTML.includes('/scm/orchestrate/performance/'),'框架页挂了绩效度量链接');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
