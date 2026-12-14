#!/usr/bin/env node
/* 智能底盘专题页 + 首页 w44 入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 智能底盘专题页 ==');
const w=load('web/chassis-architecture/index.html');
const d=w.document;
ok(d.title.includes('底盘')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/chassis-architecture/','canonical 路径为 /chassis-architecture/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','evo','blocks','lab1','lab2','iface'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(d.querySelectorAll('table.rt').length===1,'共 1 张代际对照表，实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['机械底盘','线控底盘','智能底盘','底盘域控','EHB','EMB','SBW','BWA','Two-box','One-box','EPS','ASIL-D','FIT','GB 21670—2025','GB 17675—2025','ISO 26262','X-Y-Z','六自由度','VMC','小脑','脊髓','轮胎力圆','以太网','TSN','4.5 FIT','2.62','四重冗余'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('智驾域唯一的物理出口'),'点明底盘是智驾唯一物理出口');
ok(txt.includes('机械备份消失 ≠ 安全性下降'),'澄清机械备份与安全性关系');
ok(txt.includes('AI 不替代 ESC 而是增强它'),'明确 AI 与底层稳定控制的边界');
ok(txt.includes('归属分歧说明'),'来源章标注控制架构分歧');

console.log('== 概念关系图与演进 ==');
const relSvg=d.querySelector('#def .flow svg');
ok(!!relSvg,'四概念关系图已渲染');
ok(relSvg&&relSvg.getAttribute('aria-label').includes('底盘'),'关系图含无障碍标注');
ok(d.querySelectorAll('#evo .evo-step').length===5,'演进主线 5 个阶段');
ok(!!d.querySelector('#blocks .xyz')&&d.querySelectorAll('#blocks .xyz .mcard').length===3,'X/Y/Z 三轴卡片齐备');
ok(!!d.querySelector('#iface [href="/vehicle-tech-overview/"]'),'与整车技术总览页互链');

console.log('== 实验台 A：线控制动切换 ==');
ok(!!d.querySelector('#brSvg svg'),'制动实验台 SVG 已渲染');
ok(d.getElementById('oResp').textContent.includes('150'),'默认 One-box 响应 150 ms');
ok(d.getElementById('oDist').textContent.includes('0'),'默认 One-box 距离基准 0 m');
ok(d.getElementById('oBackup').textContent.includes('双腔主缸'),'默认机械备份为双腔主缸');
ok(d.getElementById('oRedun').textContent.includes('2'),'默认冗余 2 通道');
function seg(id,attr,v){const b=Array.from(d.querySelectorAll(id+' button')).find(x=>x.getAttribute(attr)===v);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
seg('#brSeg','data-b','emb');seg('#lvSeg','data-l','3');
ok(d.getElementById('oResp').textContent.includes('90'),'EMB 响应 90 ms');
ok(d.getElementById('oDist').textContent.includes('-2.62'),'EMB 100km/h 缩短 2.62 m');
ok(d.getElementById('oBackup').textContent.includes('无'),'EMB 无机械备份');
ok(d.getElementById('oRedun').textContent.includes('4'),'EMB 四轮互备 4 通道');
ok(d.getElementById('oAsil').textContent.includes('<1 FIT'),'EMB ASIL-D <1 FIT');
slide('rngSpd',120);
ok(d.getElementById('oDist').textContent.includes('-3.77'),'EMB@120km/h 按速度平方缩放为 -3.77 m');
seg('#brSeg','data-b','ehb1');seg('#lvSeg','data-l','3');
ok(d.getElementById('oRedun').textContent.includes('3'),'One-box L3 加 RBU 后冗余 3 通道');
seg('#brSeg','data-b','hyd');
ok(d.getElementById('oResp').textContent.includes('250'),'传统液压响应 250 ms');
ok(d.getElementById('oDist').textContent.includes('+3.3'),'传统液压 120km/h 比基准多 3.3 m');
ok(d.getElementById('oBackup').textContent.includes('人力直推'),'传统液压有人力直推备份');

console.log('== 实验台 B：域控调度与三轴联动 ==');
ok(!!d.querySelector('#vmSvg svg'),'域控实验台 SVG 已渲染');
ok(d.getElementById('oChain').textContent.includes('VMC 仲裁'),'默认变道的指令链含 VMC 仲裁');
ok(d.getElementById('oAxes').textContent.includes('X + Y'),'变道调用 X+Y 两轴');
ok(d.getElementById('oLat').textContent.includes('8'),'域控通信延迟 8 ms');
ok(d.getElementById('oAct').textContent.includes('6'),'变道域控协同 6 个执行器');
seg('#scSeg','data-s','aeb');
ok(d.getElementById('oAxes').textContent.includes('X（纵向）'),'AEB 只调用 X 轴');
ok(d.getElementById('oAct').textContent.includes('4'),'AEB 域控协同 4 个执行器');
seg('#scSeg','data-s','bt');
ok(d.getElementById('oAxes').textContent.includes('X + Y + Z'),'爆胎稳控调用三轴');
ok(d.getElementById('oAct').textContent.includes('11'),'爆胎域控协同 11 个执行器');
ok(d.getElementById('vmFind').textContent.includes('150 ms'),'结论句含 TPMS 150ms 检测');
seg('#arSeg','data-r','dist');
ok(d.getElementById('oLat').textContent.includes('40'),'分布式架构延迟 40 ms');
ok(d.getElementById('oAct').textContent.includes('10'),'分布式爆胎协同 10 个执行器');
ok(d.getElementById('oArb').textContent.includes('各自为政'),'分布式无统一仲裁');
ok(d.getElementById('vmFind').textContent.includes('轮胎力圆'),'结论句强调物理边界不可突破');

console.log('== 首页新卡片入口 ==');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f="all"] i').textContent==='63','全部目录计数 52');
ok(hd.querySelector('[data-f="veh"] i').textContent==='07','整车技术 chip 计数 07');
ok(hd.querySelector('#cat-veh .num').textContent.trim()==='07 ENTRY','整车技术分类带 07 ENTRY');
const cards=Array.from(hd.getElementById('cat-veh').nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(cards.join(',')==='w43,w44,w45,w46,w47,w51,w52','整车技术卡片顺序 w43→w52，实际 '+cards.join(','));
const wc=hd.querySelector('[data-w="w44"]');
ok(!!wc&&wc.getAttribute('href')==='/chassis-architecture/','w44 卡片指向底盘页');
ok(!!wc.querySelector('[data-edit="w44.title"]'),'w44 卡片含内容编辑字段');
ok(hd.querySelector('#cat-fuel .no').textContent==='04','动力系统分类带仍为 04');
ok(hd.querySelector('#cat-water .no').textContent==='11','中国地理分类带顺延为 11');

console.log('== 实验台 C：悬架硬点几何台 ==');
ok(!!d.getElementById('lab3'),'新增 #lab3 章节');
ok(typeof w.HPK==='object','LABSUS 运动学内核已加载');
ok(!!d.querySelector('#hpSvg svg'),'前视图 SVG 已渲染');
const hpSvg=d.querySelector('#hpSvg svg');
ok(hpSvg&&hpSvg.textContent.includes('IC 瞬心'),'标注瞬心 IC（几何求交虚拟点）');
ok(hpSvg&&hpSvg.textContent.includes('RC 侧倾中心'),'标注侧倾中心 RC');
ok(hpSvg&&hpSvg.textContent.includes('接地点'),'标注轮胎接地点');
ok(hpSvg&&hpSvg.querySelectorAll('circle').length>=8,'渲染硬点与虚拟点圆标记');
ok(/\d/.test(d.getElementById('oRC').textContent),'侧倾中心有读数 '+d.getElementById('oRC').textContent);
ok(/\d/.test(d.getElementById('oKPI').textContent),'主销内倾有读数 '+d.getElementById('oKPI').textContent);
ok(/[+-]?\d/.test(d.getElementById('oCG').textContent),'外倾增益有读数 '+d.getElementById('oCG').textContent);
const cam0=d.getElementById('oCam').textContent;
seg('#hpArch','data-a','mac');
ok(Array.from(d.querySelectorAll('#hpArch button')).find(x=>x.getAttribute('data-a')==='mac').classList.contains('on'),'切换到麦弗逊');
ok(d.getElementById('oCam').textContent!==cam0,'型式切换改变外倾读数 '+cam0+' → '+d.getElementById('oCam').textContent);
ok(!!d.querySelector('#hpSvg svg').textContent.includes('滑柱'),'麦弗逊视图标注滑柱');
slide('hpTravel',40);
ok(d.getElementById('hpTrVal').textContent.includes('40'),'轮跳滑块联动行程显示');
seg('#hpPick','data-h','UBJ');
ok(d.getElementById('hpSelVal').textContent==='UBJ','硬点选择切换');
slide('hpAdjX',30);
ok(d.querySelector('#hpSvg svg').textContent.includes('ΔX=+30'),'拖动硬点实时更新视图');
d.getElementById('hpReset').dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('hpAdjX').value==='0','恢复原始硬点');
const txt3=d.getElementById('lab3').textContent;
['虚拟点','瞬心','侧倾中心','主销','LABSUS','MIT','麦弗逊','双叉臂'].forEach(t=>ok(txt3.includes(t),'实验台说明含 '+t));
ok(!!d.querySelector('#lab3 a[href*="github.com/ZZzyy714227/Labsus"]'),'标注内核来源与许可');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
