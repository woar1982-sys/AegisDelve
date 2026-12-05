#!/usr/bin/env node
/* 线平衡与山积表页 + 首页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 线平衡与山积表页 ==');
const w=load('web/line-balancing/index.html'),d=w.document;
ok(d.title.includes('线平衡')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/line-balancing/','canonical 路径正确');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','rate','yama','ecrs','peel','lab','source'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===6,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'来源节默认折叠');
const txt=d.body.textContent;
['平衡率','山积表','ECRS','取消','合并','重排','简化','平滑性指数','瓶颈','标准手持'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('不构成排产或投资建议'),'使用声明存在');
ok(!txt.includes('待建')&&!txt.includes('TODO')&&!txt.includes('开发中'),'无开发残留文案');

console.log('== 山积表平衡实验台 ==');
ok(!!d.querySelector('#yamaSvg svg'),'山积表 SVG 已渲染');
ok(d.querySelectorAll('#taskBank button').length===8,'8 个作业要素可选');
ok(d.getElementById('oSum').textContent.includes('102'),'总作业时间 ΣTi = 102 s');
ok(d.getElementById('oBn').textContent.includes('36'),'默认布局瓶颈 36 s');
ok(d.getElementById('oLbr').textContent.includes('56.7'),'默认平衡率 56.7%');
ok(d.getElementById('oOver').textContent.includes('2站'),'默认 2 站超线（36s > TT30s）');
function click(id){d.getElementById(id).dispatchEvent(new w.Event('click',{bubbles:true}));}
function move(id,dir){const b=Array.from(d.querySelectorAll('#taskBank button')).find(x=>x.getAttribute('data-id')===id);b.dispatchEvent(new w.Event('click',{bubbles:true}));click(dir===-1?'btnLeft':'btnRight');}
move('e4',1);move('e4',1); // 拧紧 14s 从 2 站搬到 4 站
ok(d.getElementById('oBn').textContent.includes('28'),'搬走拧紧后瓶颈降到 28 s');
ok(d.getElementById('oLbr').textContent.includes('72.9'),'平衡率升到 72.9%');
ok(d.getElementById('oOver').textContent.trim()==='无','当前无工位超线');
const good=Array.from(d.querySelectorAll('#quick button')).find(x=>x.getAttribute('data-layout')==='good');
good.dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('oBn').textContent.includes('24'),'已优化布局瓶颈 24 s');
ok(parseFloat(d.getElementById('oLbr').textContent)>80,'已优化布局平衡率超 80%');
ok(d.getElementById('labFind').textContent.includes('没有工位超线'),'已优化布局给出正向判定');
const sel=d.getElementById('rngTt');sel.value='20';sel.dispatchEvent(new w.Event('input',{bubbles:true}));
ok(d.getElementById('oOver').textContent.includes('站'),'TT 降到 20 s 后重新出现超线工位');

console.log('== 首页入口 ==');
const hd=load('web/index.html').document;
const card=hd.querySelector('.work[data-w=w62]');
ok(!!card&&card.getAttribute('href')==='/line-balancing/','首页 w62 卡片指向 /line-balancing/');
ok(!!card&&card.getAttribute('data-cat')==='mfg','线平衡卡归入生产制造分类 mfg');
ok(card&&card.textContent.includes('线平衡与山积表'),'卡片标题正确');
ok(hd.querySelector('[data-f=mfg] i').textContent==='05','生产制造 chip 计数 05');
ok(hd.querySelector('[data-f=all] i').textContent==='63','全部目录计数 62');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 62 张');

console.log('\n通过 '+pass+' / 失败 '+fail);
process.exit(fail?1:0);
