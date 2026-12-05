#!/usr/bin/env node
/* 采购与供应商专题页 + 首页 w53 入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 采购与供应商专题页 ==');
const w=load('web/scm/source/sourcing/index.html'),d=w.document;
ok(d.title.includes('采购与供应商')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/scm/source/sourcing/','canonical 路径为 /scm/source/sourcing/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','matrix','life','tco','lab','iface'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 6 个章节，实际 '+d.querySelectorAll('main section.sec').length);
const txt=d.body.textContent;
['SCOR DS','Source','寻源','Sourcing','Procurement','SRM','Kraljic','杠杆','战略','瓶颈','常规','PPAP','8D','三单匹配','SRM + ERP + MES','TCO','TCC','CBAM','50 吨','75.36','2027-09-30','2026-01-01'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('Source 是把外部的产品与服务接进链条的全过程'),'钉死 Source 不是寻源的主线');
ok(txt.includes('采购下单属于 Source 内部动作，不是 Order'),'术语边界明确');
ok(txt.includes('绿色供应链与 CBAM 的完整合规线留到下一批'),'明确绿色供应链留到下一批');
ok(txt.includes('单价最低 ≠ 总成本最低'),'TCO 结论已写入正文');

console.log('== 六步链与品类矩阵 ==');
ok(d.querySelector('#def .flow svg').getAttribute('aria-label').includes('Source 六步动作链'),'六步动作链图含无障碍标注');
const dt=d.querySelector('#def').textContent;
['采购 Procuring','订购 Ordering','排程交付','接收 Receipt','转移 / 付款'].forEach(t=>ok(dt.includes(t),'动作链含 '+t));
const ms=d.querySelector('#matrix svg');
ok(!!ms&&ms.getAttribute('aria-label').includes('Kraljic'),'Kraljic 矩阵图已渲染');
const mt=d.querySelector('#matrix').textContent;
['动力电池电芯','标准紧固件','MRO 辅料','专用传感器'].forEach(t=>ok(mt.includes(t),'四象限含汽车品类 '+t));
ok(d.querySelectorAll('#matrix table.rt tbody tr').length===5,'象限策略表 4 行 + 汇总行');

console.log('== 生命周期与成本口径 ==');
ok(d.querySelectorAll('#life table.rt tbody tr').length===6,'生命周期表 5 阶段 + 汇总行');
const lt=d.querySelector('#life table.rt').textContent;
['寻源准入','定点合同','量产交付','绩效考核','改进 / 退出'].forEach(t=>ok(lt.includes(t),'生命周期含 '+t));
ok(d.querySelectorAll('#life .bcard').length===2,'8D 与三单匹配两张卡');
ok(d.querySelector('#tco .fml').textContent.includes('TCC = TCO + 碳成本'),'TCO/TCC 公式已给出');
ok(d.querySelector('#tco .panel').textContent.includes('590')==false,'正文未写死实验台参数');

console.log('== TCO 实验台 ==');
ok(!!d.querySelector('#ssSvg'),'实验台 SVG 已渲染');
ok(d.getElementById('ssWinner').textContent.includes('A'),'默认参数下 A 单价最低且 TCO 最低');
ok(d.getElementById('ssA').textContent.includes('万'),'A 的 TCO 已显示');
ok(d.getElementById('ssFind').textContent.includes('低价方案胜出'),'默认结论如实说明低价胜出');
function click(sel,attr,val){const b=Array.from(d.querySelectorAll(sel+' button')).find(x=>x.getAttribute(attr)===val);if(b)b.dispatchEvent(new w.Event('click',{bubbles:true}));return !!b;}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
slide('ssScrap',40);slide('ssVol',60);slide('ssCarbon',1200);
ok(d.getElementById('ssWinner').textContent.includes('B'),'高停线成本 + 大批量时 B 反超');
ok(d.getElementById('ssFind').textContent.includes('单价最低 ≠ 总成本最低'),'翻盘结论点出核心');
click('#ssTgl','data-f','default');
ok(d.getElementById('ssFind').textContent.includes('默认系数 ×1.6'),'碳数据缺失系数生效');
click('#ssSeg','data-a','consumer');
ok(d.getElementById('ssScrapV').textContent.includes('0.5'),'切换到消费电子后停线成本预设同步变化');

console.log('== 跨域接口与首页挂载 ==');
['/scm/transform/mps-mrp/','/scm/return/reverse/','/scm/orchestrate/risk/','/scm/','/scm/plan/forecast-inventory/','/scm/orchestrate/performance/'].forEach(h=>ok(!!d.querySelector('#iface a[href="'+h+'"]'),'与 '+h+' 互链'));
ok(d.querySelectorAll('#iface .srclist li').length===4,'来源清单 4 组');
ok(d.querySelector('#iface .footnav').textContent.includes('绩效度量'),'底部导航指向下一页');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f=all] i').textContent==='62','全部目录计数 55，实际 '+hd.querySelector('[data-f=all] i').textContent);
ok(hd.querySelector('[data-f=supply] i').textContent==='17','供应链 chip 计数 17');
ok(hd.querySelector('#cat-supply .num').textContent.trim()==='17 ENTRY','供应链分类带 17 ENTRY');
const a=hd.querySelector('a.work[href="/scm/source/sourcing/"]');
ok(!!a&&a.getAttribute('data-w')==='w53','首页存在 w53 采购卡片入口');
ok(a&&a.getAttribute('data-cat')==='supply','采购卡片归属供应链分类');
ok(a&&a.querySelectorAll('[data-edit^="w53."]').length===6,'采购卡片 6 个可编辑字段齐备');
const order=Array.from(hd.querySelectorAll('#cat-supply + .grid3 .work')).map(x=>x.getAttribute('data-w'));
ok(order.join(',')==='w24,w30,w53,w54,w25,w28,w59,w26,w31,w27,w29,w55,w56,w57,w21,w12,w20','供应链顺序正确，实际 '+order.join(','));

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
