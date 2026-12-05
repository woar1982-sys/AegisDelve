#!/usr/bin/env node
/* 数字供应链与控制塔专题页 + 首页 w57 入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 数字供应链专题页 ==');
const w=load('web/scm/orchestrate/digital/index.html'),d=w.document;
ok(d.title.includes('数字供应链')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/scm/orchestrate/digital/','canonical 路径为 /scm/orchestrate/digital/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','arch','data','loop','path','lab','iface'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
const txt=d.body.textContent;
['T/CFLP 0092','2026-04-01','三层','八大模块','EPCIS','ISO/IEC 19987','CBV','数字孪生','场景牵引','先治数'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('控制塔不是大屏'),'点出控制塔名实');
ok(txt.includes('先治数，后建塔'),'钉死建设次序');
ok(txt.includes('团体标准而非国家/国际标准'),'团标性质已说明');

console.log('== 名实与架构 ==');
const df=d.querySelector('#def').textContent;
['BI 看板','数据中台','ERP','控制塔','眼睛','数字底座','决策沙盘'].forEach(t=>ok(df.includes(t),'名实章含 '+t));
ok(d.querySelectorAll('#def .card').length===4,'名实之辨四张卡');
ok(d.querySelector('#arch svg').getAttribute('aria-label').includes('三层架构'),'架构图含无障碍标注');
const ar=d.querySelector('#arch').textContent;
['战略协同','统一管理','场景牵引','数据驱动','安全可控'].forEach(t=>ok(ar.includes(t),'五大原则含 '+t));
['智能分析','智能预测','智能决策','智能控制','智能监管','知识管理','智能自主','人机交互'].forEach(t=>ok(ar.includes(t),'八大模块含 '+t));
['全域整合','智能推演','闭环决策'].forEach(t=>ok(ar.includes(t),'核心能力含 '+t));
ok(ar.includes('没有回写与复盘'),'闭环必要性已点出');

console.log('== 数据底座与闭环 ==');
ok(d.querySelector('#data svg').getAttribute('aria-label').includes('EPCIS'),'EPCIS 图含无障碍标注');
const da=d.querySelector('#data').textContent;
['ObjectEvent','AggregationEvent','TransactionEvent','TransformationEvent','AssociationEvent'].forEach(t=>ok(da.includes(t),'EPCIS 五类事件含 '+t));
ok(da.includes('ISO/IEC 19988'),'CBV 标准编号给出');
ok(da.includes('EDI/DESADV'),'EDI 与 EPCIS 分工说明');
ok(d.querySelectorAll('#loop table.rt tbody tr').length===5,'闭环表 5 行');
const lp=d.querySelector('#loop').textContent;
['看见','理解','决策','执行','回看'].forEach(t=>ok(lp.includes(t),'闭环五步含 '+t));
ok(lp.includes('约束是不是真的'),'AI 排产边界提示');
ok(d.querySelectorAll('#path .card').length===2,'建设路径两张卡');
ok(d.querySelector('#path').textContent.includes('业务价值、实施难度、见效速度、可复制性'),'四维评估给出');

console.log('== 预警收益实验台 ==');
ok(!!d.querySelector('#dcSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('dcAlerts').textContent==='40.3 次','默认有效预警 40.3 次，实际 '+d.getElementById('dcAlerts').textContent);
ok(d.getElementById('dcBenefit').textContent==='¥806.4 万','默认避免损失 ¥806.4 万，实际 '+d.getElementById('dcBenefit').textContent);
ok(d.getElementById('dcCost').textContent==='¥80.0 万','默认成本 ¥80 万');
ok(d.getElementById('dcNet').textContent==='¥726.4 万','默认净收益 ¥726.4 万，实际 '+d.getElementById('dcNet').textContent);
function click(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);if(b)b.dispatchEvent(new w.Event('click',{bubbles:true}));return !!b;}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
click('dcScale','data-s','full');
ok(d.getElementById('dcCost').textContent==='¥720.0 万','全链路成本 ¥720 万');
ok(d.getElementById('dcNet').textContent==='¥86.4 万','全链路净收益 shrinking 到 ¥86.4 万，实际 '+d.getElementById('dcNet').textContent);
click('dcScale','data-s','small');slide('dcAct',10);
ok(d.getElementById('dcAlerts').textContent==='10.1 次','可行动比例 10% 时有效预警 10.1 次，实际 '+d.getElementById('dcAlerts').textContent);
ok(d.getElementById('dcFind').textContent.includes('瓶颈在"可行动比例"'),'低行动率提示正确');
slide('dcAct',40);slide('dcTim',20);
ok(d.getElementById('dcFind').textContent.includes('瓶颈在事件及时率'),'低及时率提示正确');

console.log('== 边界与首页挂载 ==');
['/scm/orchestrate/performance/','/scm/transform/mps-mrp/','/scm/source/sourcing/','/scm/return/reverse/','/scm/orchestrate/risk/','/scm/orchestrate/green/','/scm/transform/mps-mrp/'].forEach(h=>ok(!!d.querySelector('#iface a[href="'+h+'"]'),'与 '+h+' 互链'));
ok(d.querySelectorAll('#iface .srclist li').length===3,'来源清单 3 组');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 57，实际 '+hd.querySelector('[data-f=all] i').textContent);
ok(hd.querySelector('[data-f=supply] i').textContent==='17','供应链计数 17，实际 '+hd.querySelector('[data-f=supply] i').textContent);
ok(hd.querySelector('#cat-supply .num').textContent==='17 ENTRY','分类带 17 ENTRY');
const a=hd.querySelector('a.work[href="/scm/orchestrate/digital/"]');
ok(!!a&&a.getAttribute('data-w')==='w57','首页存在 w57 数字供应链卡片入口');
ok(a&&a.getAttribute('data-cat')==='supply','数字供应链卡片归属供应链分类');
ok(a&&a.querySelectorAll('[data-edit^="w57."]').length>=5,'数字供应链卡片可编辑字段齐备');
ok(a&&a.textContent.includes('先治数，后建塔'),'卡片标题文案已挂载');
const supplyWorks=[...hd.querySelectorAll('a.work[data-cat=supply]')].map(w=>w.getAttribute('data-w'));
ok(supplyWorks.indexOf('w57')>supplyWorks.indexOf('w56')&&supplyWorks.indexOf('w57')<supplyWorks.indexOf('w21'),'数字供应链卡片排在 w56 之后、资源地图之前，实际位置 '+supplyWorks.indexOf('w57'));
const f=load('web/scm/index.html').document;
ok(f.documentElement.outerHTML.includes('/scm/orchestrate/digital/'),'框架页挂了数字供应链链接');
ok(f.documentElement.outerHTML.includes('T/CFLP 0092'),'框架页标注团标编号');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
