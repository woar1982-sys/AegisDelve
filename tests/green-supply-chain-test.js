#!/usr/bin/env node
/* 绿色供应链与 CBAM 专题页 + 首页 w56 入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 绿色供应链专题页 ==');
const w=load('web/scm/orchestrate/green/index.html'),d=w.document;
ok(d.title.includes('绿色供应链')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/scm/orchestrate/green/','canonical 路径为 /scm/orchestrate/green/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','cbam','carbon','power','passport','lab','iface'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
const txt=d.body.textContent;
['CBAM','50 吨','欧盟','EU ETS','2027-09-30','证书','绿电','PPA','绿证','数字电池护照','2027-02-18','71 个数据点'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
['绿色供应链','碳足迹'].forEach(t=>ok(txt.includes(t),'名实之辨含 '+t));
ok(txt.includes('买了证书只代表支付了碳价'),'点出合规≠环保');
ok(txt.includes('有成本、无证书支出'),'强调 2026 付款时点误区');

console.log('== CBAM 规则与碳核算 ==');
ok(d.querySelector('#cbam svg').getAttribute('aria-label').includes('CBAM 时间线'),'时间线图含无障碍标注');
const cb=d.querySelector('#cbam').textContent;
['2026-01-01','2026-03-31','2027-02-01','2027-09-30','€75.36','€75.28','97.5%','2034'].forEach(t=>ok(cb.includes(t),'CBAM 章含 '+t));
ok(d.querySelectorAll('#cbam table.rt tbody tr').length===5,'CBAM 规则表 5 行');
ok(cb.includes('追溯适用全年'),'50 吨阈值追溯口径已写出');
ok(cb.includes('电力与氢不适用'),'电力与氢豁免例外已写出');
const fml=d.querySelector('#carbon .fml').textContent;
['隐含排放','CBAM factor','应税排放'].forEach(t=>ok(fml.includes(t),'公式区含 '+t));
ok(d.querySelector('#carbon .note').textContent.includes('绿电不能当万能抵扣券'),'绿电抵扣边界提示');

console.log('== 绿电与电池护照 ==');
ok(d.querySelectorAll('#power table.rt tbody tr').length===3,'绿电三种方式表 3 行');
const pw=d.querySelector('#power').textContent;
['自建光伏','PPA','绿证'].forEach(t=>ok(pw.includes(t),'绿电章含 '+t));
ok(pw.includes('不等于零碳用能声明'),'绿证使用边界已点明');
const ps=d.querySelector('#passport').textContent;
['唯一识别码','再生材料','暂不填报','供应链'].forEach(t=>ok(ps.includes(t),'电池护照章含 '+t));
ok(d.querySelectorAll('#passport .card').length===2,'电池护照两张卡');

console.log('== CBAM 碳成本实验台 ==');
ok(!!d.querySelector('#gcSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('gcEmbed').textContent==='21,600 tCO₂e','默认隐含排放 21,600，实际 '+d.getElementById('gcEmbed').textContent);
ok(d.getElementById('gcFactor').textContent==='97.5%','默认 CBAM factor 97.5%');
ok(d.getElementById('gcTaxable').textContent==='540 tCO₂e','默认应税排放 540');
ok(d.getElementById('gcCost').textContent==='€40,694','默认证书成本 €40,694，实际 '+d.getElementById('gcCost').textContent);
ok(d.getElementById('gcPerTon').textContent==='€3.39/t','默认每吨成本 €3.39');
function click(id,attr,val){const b=Array.from(d.querySelectorAll('#'+id+' button')).find(x=>x.getAttribute(attr)===val);if(b)b.dispatchEvent(new w.Event('click',{bubbles:true}));return !!b;}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
slide('gcYear',2034);
ok(d.getElementById('gcFactor').textContent==='0.0%','2034 年 factor 归零');
ok(d.getElementById('gcCost').textContent==='€1,627,776','2034 年成本翻约 40 倍，实际 '+d.getElementById('gcCost').textContent);
ok(d.getElementById('gcFind').textContent.includes('接近全额计费'),'2034 结论提示到位');
click('gcSeg','data-a','alu');
ok(d.getElementById('gcEmbed').textContent==='103,200 tCO₂e','切铝后排放强度 8.6，隐含 103,200，实际 '+d.getElementById('gcEmbed').textContent);
ok(d.getElementById('gcIntV').textContent==='8.60 tCO₂e/t','铝的排放强度显示正确，实际 '+d.getElementById('gcIntV').textContent);
click('gcData','data-d','default');
ok(d.getElementById('gcEmbed').textContent==='129,000 tCO₂e','缺省值 +25% 后隐含 129,000，实际 '+d.getElementById('gcEmbed').textContent);

console.log('== 边界与首页挂载 ==');
['/battery-tech/','/scm/source/sourcing/','/scm/orchestrate/performance/','/scm/orchestrate/risk/','/scm/'].forEach(h=>ok(!!d.querySelector('#iface a[href="'+h+'"]'),'与 '+h+' 互链'));
ok(d.querySelectorAll('#iface .srclist li').length===3,'来源清单 3 组');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f=all] i').textContent==='62','全部目录计数 56，实际 '+hd.querySelector('[data-f=all] i').textContent);
ok(hd.querySelector('[data-f=supply] i').textContent==='17','供应链计数 17，实际 '+hd.querySelector('[data-f=supply] i').textContent);
ok(hd.querySelector('#cat-supply .num').textContent==='17 ENTRY','分类带 17 ENTRY');
const a=hd.querySelector('a.work[href="/scm/orchestrate/green/"]');
ok(!!a&&a.getAttribute('data-w')==='w56','首页存在 w56 绿色供应链卡片入口');
ok(a&&a.getAttribute('data-cat')==='supply','绿色供应链卡片归属供应链分类');
ok(a&&a.querySelectorAll('[data-edit^="w56."]').length>=5,'绿色供应链卡片可编辑字段齐备');
ok(a&&a.textContent.includes('碳成本进采购单'),'卡片标题文案已挂载');
const supplyWorks=[...hd.querySelectorAll('a.work[data-cat=supply]')].map(w=>w.getAttribute('data-w'));
ok(supplyWorks.indexOf('w56')<supplyWorks.indexOf('w21'),'绿色供应链卡片排在资源地图之前');
const f=load('web/scm/index.html').document;
ok(f.documentElement.outerHTML.includes('/scm/orchestrate/green/'),'框架页挂了绿色供应链链接');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
