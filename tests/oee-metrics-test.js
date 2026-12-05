#!/usr/bin/env node
/* 生产效率指标体系页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 生产效率指标体系页 ==');
const w=load('web/oee-metrics/index.html'),d=w.document;
ok(d.title.includes('生产效率指标')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/oee-metrics/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','time','oee','rate','prod','trap','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 8 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent;
['OEE','时间开动率','性能开动率','合格品率','稼动率','可动率','开动率','TEEP','UPH','UPPH','六大损失','分母'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('不构成考核、结算或投资建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO')&&!txt.includes('开发中'),'无开发残留文案');

console.log('== OEE 计算实验台 ==');
ok(!!d.querySelector('#timeSvg svg'),'时间分解 SVG 已渲染');
ok(d.getElementById('oLoad').textContent.includes('430'),'默认负荷时间 430 min');
ok(d.getElementById('oRun').textContent.includes('360'),'默认稼动时间 360 min');
ok(d.getElementById('oA').textContent.includes('83.7'),'默认时间开动率 83.7%');
ok(d.getElementById('oP').textContent.includes('83.3'),'默认性能开动率 83.3%');
ok(d.getElementById('oQ').textContent.includes('97.5'),'默认合格品率 97.5%');
ok(d.getElementById('oOee').textContent.includes('68.0'),'默认 OEE 68.0%');
ok(d.getElementById('oCheck').textContent.includes('68.0')&&d.getElementById('oCheck').textContent.includes('✓'),'化简式校验 68.0% ✓');
ok(d.getElementById('oGood').textContent.includes('585'),'默认良品数 585');
function sel(id,val){const e=d.getElementById(id);e.value=val;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
function q(data){const b=Array.from(d.querySelectorAll('#quick button')).find(x=>Object.keys(data).every(k=>x.getAttribute('data-'+k)===data[k]));b.dispatchEvent(new w.Event('click',{bubbles:true}));}
q({shift:'480',plan:'40',fail:'10',setup:'12',takt:'28',out:'820',qual:'99'});
ok(d.getElementById('labFind').textContent.includes('世界级'),'趋近世界级工况给出正确判定');
ok(!d.getElementById('oCheck').textContent.includes('≠'),'世界级工况化简式仍自洽');
sel('rngOut','2000');
ok(d.getElementById('labFind').textContent.includes('口径不自洽'),'产量超上限时提示口径不自洽');
ok(parseFloat(d.getElementById('oP').textContent)>100,'性能开动率被顶到 100% 以上');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w60]');
ok(!!card&&card.getAttribute('href')==='/oee-metrics/','首页 w60 卡片指向 /oee-metrics/');
ok(!!card&&card.getAttribute('data-cat')==='mfg','指标卡归入生产制造分类 mfg');
ok(card&&card.textContent.includes('生产效率指标体系'),'卡片标题正确');
ok(hd.querySelector('[data-f=mfg] i').textContent==='05','生产制造 chip 计数 05');
ok(hd.querySelector('#cat-mfg .num').textContent.trim()==='05 ENTRY','生产制造分类带 05 ENTRY');
ok(hd.querySelector('[data-f=all] i').textContent==='62','全部目录计数 62');
ok(hd.querySelectorAll('.catalog .work').length===62,'首页实际卡片 62 张，实际 '+hd.querySelectorAll('.catalog .work').length);
const band=hd.getElementById('cat-mfg');
const cards=Array.from(band.nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(cards.join(',')==='w60,w61,w62,w63,w64','生产制造卡片顺序正确（实际 '+cards.join(',')+'）');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
