#!/usr/bin/env node
/* 预测、计划与库存专题页 + 首页 w54 入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 预测、计划与库存专题页 ==');
const w=load('web/scm/plan/forecast-inventory/index.html'),d=w.document;
ok(d.title.includes('预测、计划与库存')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/scm/plan/forecast-inventory/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','sop','forecast','stock','lab','iface'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 6 个章节，实际 '+d.querySelectorAll('main section.sec').length);
const txt=d.body.textContent;
['S&OP','MPS','MRP','需求预测','Forecast','滚动预测','冻结区','柔性区','规划区','MAPE','Bias','追踪信号','长鞭效应','安全库存','再订货点','定量','定期','双箱','VMI','ABC-XYZ'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('预测是判断，计划是承诺，库存是缓冲'),'钉死三者关系');
ok(txt.includes('MPS/MRP 页讲的是'),'点明本页与 MPS/MRP 的分工');
ok(txt.includes('不是所有月份都可以随便改'),'滚动三区前提已写明');

console.log('== S&OP 五步与预测口径 ==');
ok(d.querySelectorAll('#sop .cards .card').length===6,'五步 + 会议设计共 6 张卡');
const st=d.querySelector('#sop').textContent;
['数据更新','需求评审','供应评审','产销预审','高层决策会'].forEach(t=>ok(st.includes(t),'S&OP 含步骤 '+t));
ok(st.includes('不受产能约束'),'需求评审口径正确');
ok(st.includes('S&OP 是流程不是软件'),'强调流程属性');
ok(d.querySelectorAll('#forecast table.rt tbody tr').length===6,'预测指标表 5 行 + 汇总行');
const ft=d.querySelector('#forecast table.rt').textContent;
['偏差 Bias','MAPE','WMAPE','追踪信号','计划达成率'].forEach(t=>ok(ft.includes(t),'预测表含 '+t));
ok(d.querySelector('#forecast .fml').textContent.includes('MAPE'),'MAPE 公式已给出');

console.log('== 安全库存与补货 ==');
ok(d.querySelector('#stock .fml').textContent.includes('SS = z'),'安全库存公式已给出');
const sk=d.querySelector('#stock').textContent;
['90%','95%','98%','99%','1.28','1.65','2.05','2.33','ROP'].forEach(t=>ok(sk.includes(t),'服务水平与 ROP 口径含 '+t));
ok(sk.includes('最后 1% 的服务水平往往比前 5% 更贵'),'边际库存成本提示');
['定量（Q/r）','定期（T）','双箱','VMI / 寄售'].forEach(t=>ok(sk.includes(t),'补货策略含 '+t));

console.log('== 安全库存实验台 ==');
ok(!!d.querySelector('#ipSvg'),'实验台 SVG 已渲染');
ok(d.getElementById('ipSS').textContent.includes('1035'),'默认 SS 为 1035 件，实际 '+d.getElementById('ipSS').textContent);
ok(d.getElementById('ipROP').textContent.includes('5235'),'默认 ROP 为 5235 件，实际 '+d.getElementById('ipROP').textContent);
ok(d.getElementById('ipHold').textContent.includes('7.3'),'默认年持有成本 7.3 万元');
function click(sel,attr,val){const b=Array.from(d.querySelectorAll(sel+' button')).find(x=>x.getAttribute(attr)===val);if(b)b.dispatchEvent(new w.Event('click',{bubbles:true}));return !!b;}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
click('#ipZ','data-z','2.33');
ok(d.getElementById('ipBuf').textContent.includes('+0.0'),'已在 99% 时加缓冲增量为零');
slide('ipD',400);slide('ipSD',100);slide('ipL',40);slide('ipSL',8);
ok(d.getElementById('ipSS').textContent.includes('7600'),'高波动参数下 SS 为 7600 件，实际 '+d.getElementById('ipSS').textContent);
ok(d.getElementById('ipROP').textContent.includes('23600'),'高波动参数下 ROP 为 23600 件');
ok(d.getElementById('ipLead').textContent.includes('21.2'),'缩短提前期节省 21.2 万元');
ok(d.getElementById('ipFind').textContent.includes('缩短提前期更划算'),'高波动场景结论指向缩短提前期');
click('#ipSeg','data-a','consumer');
ok(d.getElementById('ipHold').textContent.includes('38.3'),'消费电子场景持有成本随单价/费率变化');

console.log('== 分工与首页挂载 ==');
['/scm/transform/mps-mrp/','/scm/source/sourcing/','/scm/orchestrate/performance/'].forEach(h=>ok(!!d.querySelector('#iface a[href="'+h+'"]'),'与 '+h+' 互链'));
['/scm/','/scm/orchestrate/risk/'].forEach(h=>ok(!!d.querySelector('a[href="'+h+'"]'),'正文含 '+h+' 互链'));
ok(d.querySelectorAll('#iface .srclist li').length===4,'来源清单 4 组');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 55');
const a=hd.querySelector('a.work[href="/scm/plan/forecast-inventory/"]');
ok(!!a&&a.getAttribute('data-w')==='w54','首页存在 w54 计划卡片入口');
ok(a&&a.getAttribute('data-cat')==='supply','计划卡片归属供应链分类');
ok(a&&a.querySelectorAll('[data-edit^="w54."]').length===6,'计划卡片 6 个可编辑字段齐备');
ok(hd.querySelector('a.work[data-w="w54"]').textContent.includes('需求没钉死之前'),'卡片标题文案已挂载');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
