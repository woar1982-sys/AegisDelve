#!/usr/bin/env node
/* 自动驾驶专题页 + 首页 w45 入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 自动驾驶专题页 ==');
const w=load('web/autonomous-driving/index.html');
const d=w.document;
ok(d.title.includes('自动驾驶')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/autonomous-driving/','canonical 路径为 /autonomous-driving/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','chain','safety','data','lab','iface'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 6 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(d.querySelectorAll('table.rt').length===1,'共 1 张安全标准对照表，实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['GB/T 40429','GB 44721—2026','L2','L3','Robotaxi','ADAS','NOA','FSD','L2.9','ISO 26262','ASIL-D','SOTIF','21448','ISO/SAE 21434','影子模式','端到端','VLA','世界模型','ODD','Fail-operational','轮胎力圆','TSN','VMC','3.08 亿','4.01 亿','320 万单','20.46 万元','70.5%','34.2%','2027 年 7 月 1 日'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('驾驶主体是人'),'明确量产全场景仍为 L2 且人担责');
ok(txt.includes('单车盈利转正 ≠ 公司盈利'),'澄清 Robotaxi 商业边界');
ok(txt.includes('硬件达标只是必要条件'),'实验台前置声明硬件≠上市');
ok(txt.includes('口径分歧说明'),'来源章标注路线与统计口径分歧');
ok(txt.includes('本页不写'),'明确不写算法教程的边界声明');

console.log('== 分级与三层链路 ==');
ok(d.querySelectorAll('#def .lvl-step').length===6,'L0–L5 共 6 级');
ok(d.querySelectorAll('#def .cards .card').length===4,'四个营销词卡片齐备');
ok(d.querySelectorAll('#chain .flow svg').length===3,'感知/决策/执行三张链路图齐备');
const svgs=Array.from(d.querySelectorAll('#chain .flow svg'));
ok(svgs.every(s=>s.getAttribute('aria-label')&&s.querySelector('rect')),'三张链路图均有无障碍标注与浅色底');
ok(svgs[0].getAttribute('aria-label').includes('感知'),'链路图 A 为感知层');
ok(svgs[1].getAttribute('aria-label').includes('决策'),'链路图 B 为决策层');
ok(svgs[2].getAttribute('aria-label').includes('执行'),'链路图 C 为执行层');
ok(txt.includes('底盘是唯一物理出口'),'点明底盘唯一物理出口');
ok(!!d.querySelector('#chain [href="/chassis-architecture/#iface"]'),'与底盘页跨域接口互链');

console.log('== 安全三件套 ==');
ok(d.querySelectorAll('#safety .mcard').length===3,'三道防线卡片齐备');
const st=d.querySelector('#safety table.rt').textContent;
['硬件随机失效','性能局限','外部恶意攻击','ASIL A → D','TARA','PMHF','SOTIF'].forEach(t=>ok(st.includes(t),'对照表含 '+t));
ok(d.querySelector('#safety table.rt tr.trend')!==null,'对照表有汇总行');
ok(txt.includes('26262 保证'),'三件套一句话总结存在');

console.log('== 联动实验台 ==');
ok(!!d.querySelector('#adSvg svg'),'实验台 SVG 已渲染');
const ids=['oCh','oType','oNeed','oRatio','oDegr','oResp'];
function show(){return ids.map(i=>d.getElementById(i).textContent.trim()).join(' | ');}
ok(d.getElementById('oCh').textContent.includes('11V / 5R / 1L'),'默认融合方案 11V/5R/1L');
ok(d.getElementById('oType').textContent.includes('3'),'默认异构 3 类');
ok(d.getElementById('oNeed').textContent.includes('300'),'默认城市 NOA 门槛 300 TOPS');
ok(d.getElementById('oRatio').textContent.includes('1.69'),'默认算力裕度 1.69×');
ok(d.getElementById('oResp').textContent.includes('驾驶人'),'城市 NOA 责任主体为驾驶人');
function seg(id,attr,v){const b=Array.from(d.querySelectorAll(id+' button')).find(x=>x.getAttribute(attr)===v);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
seg('#ssSeg','data-s','cam');
ok(d.getElementById('oType').textContent.includes('1'),'切纯视觉后异构降为 1 类');
ok(d.getElementById('adFind').textContent.includes('异构感知少于 2 类'),'纯视觉跑城市 NOA 判定冗余不足');
seg('#ssSeg','data-s','full');seg('#fnSeg','data-f','l3');slide('rngTops',1000);
ok(d.getElementById('oNeed').textContent.includes('500'),'L3 门槛 500 TOPS');
ok(d.getElementById('oRatio').textContent.includes('2'),'1000 TOPS 对 L3 裕度 2×');
ok(d.getElementById('oDegr').textContent.includes('Fail-operational'),'L3 失效降级为 Fail-operational');
ok(d.getElementById('oResp').textContent.includes('系统'),'L3 责任主体为系统');
ok(d.getElementById('adFind').textContent.includes('硬件层面达到'),'全冗余上 L3 判定达标');
seg('#ssSeg','data-s','fusion');slide('rngTops',400);
ok(d.getElementById('adFind').textContent.includes('算力低于 500 TOPS'),'融合方案 400 TOPS 上 L3 判定算力不足');
seg('#ssSeg','data-s','cam');slide('rngTops',508);
ok(d.getElementById('adFind').textContent.includes('硬件未达标'),'纯视觉 L3 仍不达标（缺冗余通道）');
ok(d.getElementById('adFind').textContent.includes('非视觉冗余通道'),'明确指出缺非视觉冗余通道');
const q=Array.from(d.querySelectorAll('#adQuick button')).find(x=>x.getAttribute('data-f')==='city'&&x.getAttribute('data-s')==='cam');
q.dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('topsVal').textContent.includes('300'),'快捷按钮同步算力滑块为 300 TOPS');
ok(d.getElementById('oCh').textContent.includes('8V / 0R / 0L'),'快捷按钮同步传感器配置为纯视觉');

console.log('== 跨域接口与来源 ==');
['/vehicle-tech-overview/','/power-electronics/','/thermal-management/','/auto-architecture-overview/'].forEach(h=>ok(!!d.querySelector('#iface a[href="'+h+'"]'),'与 '+h+' 互链'));
ok(d.querySelectorAll('#iface .srclist li').length===4,'来源清单 4 组');
ok(!!d.querySelector('#iface .note.warn'),'来源章有分歧说明');

console.log('== 首页挂载 ==');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f=all] i').textContent==='52','全部目录计数 52，实际 '+hd.querySelector('[data-f=all] i').textContent);
ok(hd.querySelector('[data-f=veh] i').textContent==='07','整车技术 chip 计数 07');
ok(hd.querySelector('#cat-veh .num').textContent.trim()==='07 ENTRY','整车技术分类带 07 ENTRY');
const a=hd.querySelector('a.work[href="/autonomous-driving/"]');
ok(!!a,'首页存在智驾卡片入口');
ok(a&&a.getAttribute('data-w')==='w45','智驾卡片编号 w45');
ok(a&&a.getAttribute('data-cat')==='veh','智驾卡片归属整车技术分类');
ok(a&&a.querySelector('[data-edit="w45.title"]')!==null,'智驾卡片标题可编辑字段存在');
ok(a&&a.querySelectorAll('[data-edit^="w45."]').length===6,'智驾卡片 6 个可编辑字段齐备');
const vehCards=Array.from(hd.querySelectorAll('#cat-veh + .grid3 .work')).map(x=>x.getAttribute('data-w'));
ok(vehCards.join(',')==='w43,w44,w45,w46,w47,w51,w52','整车技术顺序 w43→w52，实际 '+vehCards.join(','));

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
