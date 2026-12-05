#!/usr/bin/env node
/* 整车技术总览页 + 首页新分类入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f,ls){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc,beforeParse(w){if(ls)w.localStorage.setItem('aegisdelve.order.v2',ls);}}).window;}

console.log('== 整车技术总览页 ==');
const w=load('web/vehicle-tech-overview/index.html');
const d=w.document;
ok(d.title.includes('整车技术')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/vehicle-tech-overview/','canonical 路径为 /vehicle-tech-overview/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','evo','orth','constraint','lab','software','map'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===7,'共 7 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(d.querySelectorAll('table.rt').length===2,'共 2 张对照表，实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['ECU','DCU','域控制器','区域控制器','中央计算','博世','模块化','集成化','跨域融合','车云计算','诸侯制','郡县制','正交','TSN','CAN-FD','SOA','SOME/IP','双路独立供电','L3','线束','OTA','GB 44495'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('域是 E/E 架构的"内容"'),'点明域与架构的层级关系');
ok(txt.includes('EP 五域')===false&&txt.includes('博世五域'),'博世五域口径出现');
ok(txt.includes('正交辨析')&&txt.includes('不是新旧替代关系'),'域/区域正交辨析明确');
ok(txt.includes('CAN 不会被以太网全面取代'),'说明 CAN 分层存续');
ok(txt.includes('与相邻专题的边界'),'来源章标注边界');

console.log('== 演进主线与正交图 SVG ==');
const evoSvg=d.querySelector('#evo .flow svg');
ok(!!evoSvg,'四代拓扑演进图已渲染');
ok(evoSvg&&evoSvg.getAttribute('aria-label').includes('E/E'),'演进图含无障碍标注');
ok(evoSvg&&evoSvg.textContent.includes('中央计算平台')&&evoSvg.textContent.includes('区域'),'演进图含中央计算与区域控制');
const orthSvg=d.querySelector('#orth .flow svg');
ok(!!orthSvg,'正交辨析图已渲染');
ok(orthSvg&&orthSvg.textContent.includes('诸侯制')&&orthSvg.textContent.includes('郡县制'),'正交图含两种切法类比');
ok(d.querySelectorAll('#evo .evo-step').length===6,'博世六阶段各占一格');

console.log('== 功能域地图 ==');
ok(d.querySelectorAll('#map .mcard').length===4,'功能域地图 4 张卡片');
ok(txt.includes('/auto-architecture-overview/')||d.querySelector('#map a[href="/auto-architecture-overview/"]'),'地图串联整车架构总览页');
ok(!!d.querySelector('#map a[href="/power-electronics/"]'),'地图串联电控页');
ok(!!d.querySelector('#map a[href="/thermal-management/"]'),'地图串联热管理页');
ok(txt.includes('口径分歧说明'),'来源章标注编辑口径分歧');

console.log('== 核心实验台 ==');
ok(!!d.getElementById('topoSvg')&&!!d.getElementById('topoSvg').querySelector('svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oEcu').textContent.includes('25'),'默认域集中/40项 → 25 个节点');
ok(d.getElementById('oHar').textContent.includes('1690'),'默认线束 1690 m');
ok(d.getElementById('oOta').textContent.includes('30'),'默认 OTA 30 min');
ok(d.getElementById('oUtil').textContent.includes('25'),'默认算力利用率 25%');
ok(d.getElementById('oPhys').textContent.includes('400'),'默认 L3 需部署 400 TOPS');
function clk(sel,v,attr){const b=Array.from(d.querySelectorAll(sel)).find(x=>x.getAttribute(attr)===v);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
clk('#archSeg button','zonal','data-a');
ok(d.getElementById('oEcu').textContent.includes('15'),'切中央+区域 → 15 个节点');
ok(d.getElementById('oHar').textContent.includes('1300'),'中央+区域线束 1300 m');
ok(d.getElementById('oOta').textContent.includes('10'),'中央+区域 OTA 10 min');
ok(d.getElementById('oUtil').textContent.includes('60'),'中央+区域算力利用率 60%');
ok(d.getElementById('oPhys').textContent.includes('167'),'L3 只需部署 167 TOPS');
clk('#archSeg button','flat','data-a');
ok(d.getElementById('oEcu').textContent.includes('100'),'切分布式 → 100 个 ECU');
ok(d.getElementById('oHar').textContent.includes('2600'),'分布式线束 2600 m');
ok(d.getElementById('oOta').textContent.includes('150'),'分布式 OTA 150 min');
ok(d.getElementById('oPhys').textContent.includes('2000'),'分布式 L3 需部署 2000 TOPS');
clk('#archSeg button','zonal','data-a');
clk('#powSeg button','500','data-p');
ok(d.getElementById('oPhys').textContent.includes('833'),'L4 需部署 833 TOPS');
slide('rngFun',70);
ok(d.getElementById('oEcu').textContent.includes('23'),'70 项功能中央+区域 → 23 个节点');
ok(d.getElementById('oHar').textContent.includes('2275'),'70 项功能线束 2275 m');
ok(d.getElementById('labFind').textContent.includes('分布式需 175 个 ECU'),'结论句给出同功能数下分布式对比');

console.log('== 首页新分类入口 ==');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f="all"] i').textContent==='63','全部目录计数 52');
ok(!!hd.querySelector('[data-f="veh"]'),'整车技术 chip 存在');
ok(hd.querySelector('[data-f="veh"] i').textContent==='07','整车技术 chip 计数 07');
ok(!!hd.getElementById('cat-veh'),'整车技术分类带存在');
ok(hd.querySelector('#cat-veh .num').textContent.trim()==='07 ENTRY','整车技术分类带 07 ENTRY');
ok(hd.querySelector('#cat-veh .no').textContent==='03','整车技术分类带序号 03');
ok(hd.querySelector('#cat-fuel .no').textContent==='04','动力系统分类带顺延为 04');
ok(hd.querySelector('#cat-water .no').textContent==='11','中国地理分类带顺延为 11');
ok(hd.querySelector('[data-f="fuel"] i').textContent==='09','动力系统 chip 计数 09');
const vehCards=Array.from(hd.getElementById('cat-veh').nextElementSibling.querySelectorAll('.work')).map(x=>x.getAttribute('data-w'));
ok(vehCards.join(',')==='w43,w44,w45,w46,w47,w51,w52','整车技术卡片顺序 w43→w52，实际 '+vehCards.join(','));
const wc=hd.querySelector('[data-w="w43"]');
ok(!!wc&&wc.getAttribute('href')==='/vehicle-tech-overview/','w43 卡片指向总览页');
ok(!!wc.querySelector('[data-edit="w43.title"]'),'w43 卡片含内容编辑字段');
const cats=Array.from(hd.querySelectorAll('.catalog > .cat-band')).map(b=>b.id.replace('cat-',''));
ok(cats.join(',')==='aero,ev,veh,fuel,mfg,mech,theory,mat,chip,supply,water','分类顺序正确（整车技术插在新能源与动力系统之间）');

console.log('== 老用户本地旧排序容错 ==');
const old=JSON.stringify({cats:['aero','ev','fuel','mech','theory','mat','chip','supply','water'],cards:{aero:['w1'],ev:['w32','w34','w35','w36','w33','w37','w38'],fuel:['w40','w41','w42','w10','w11','w13','w14'],mech:['w15','w16','w17','w18','w19'],theory:['w2','w8','w9'],mat:['w4','w22'],chip:['w7'],supply:['w24','w30','w25','w28','w26','w31','w27','w29','w21','w12','w20','w39'],water:['w3','w5','w6']}});
const od=load('web/index.html',old).document;
const ocats=Array.from(od.querySelectorAll('.catalog > .cat-band')).map(b=>b.id.replace('cat-',''));
ok(ocats.join(',')==='aero,ev,veh,fuel,mfg,mech,theory,mat,chip,supply,water','旧排序下新分类自动插入正确位置');
ok(od.querySelector('[data-f="all"] i').textContent==='63','旧排序下全部计数 52');

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
