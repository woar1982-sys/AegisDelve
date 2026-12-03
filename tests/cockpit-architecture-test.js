#!/usr/bin/env node
/* 智能座舱专题页 + 首页 w46 入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){const vc=new VirtualConsole();vc.on('jsdomError',()=>{});return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',virtualConsole:vc}).window;}

console.log('== 智能座舱专题页 ==');
const w=load('web/cockpit-architecture/index.html');
const d=w.document;
ok(d.title.includes('座舱')&&d.title.includes('Aegis Delve'),'页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/cockpit-architecture/','canonical 路径为 /cockpit-architecture/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
['def','bridge','chain','lab','iface'].forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===5,'共 5 个章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(d.querySelectorAll('table.rt').length===2,'共 2 张对照表（双芯/权限），实际 '+d.querySelectorAll('table.rt').length);
const txt=d.body.textContent;
['座舱域控','CDC','舱驾一体','SoC','MCU','Hypervisor','QNX','ASIL-D','ASIL-B','一芯多屏','AUTOSAR','Function Calling','DMS','OMS','8295','8155','8775P','安全闸门','确定性','权限','麦克风','声源定位','63.2%','527 亿','30 TOPS','10 块屏','16 路','灯具','紧耦合','纯 HMI'].forEach(t=>ok(txt.includes(t),'正文含关键内容 '+t));
ok(txt.includes('机械四分法里没有对应物'),'点明座舱是纯 HMI 域的定性');
ok(txt.includes('座舱发请求、车控域执行'),'点明双芯桥主线');
ok(txt.includes('大模型再聪明，它也无权直接驱动任何一个执行器'),'钉死权限边界结论');
ok(txt.includes('SoC 负责"聪明"，MCU 负责"活着"'),'双芯分工一句话');
ok(txt.includes('安全等级错配'),'舱驾一体代价如实呈现');
ok(txt.includes('口径分歧说明'),'来源章标注叫法分歧');
ok(txt.includes('本页不写'),'明确不写 UI 教程的边界声明');

console.log('== 名实与三条路线 ==');
ok(d.querySelectorAll('#def .cards .card').length===4,'四个概念卡片齐备');
ok(txt.includes('单 SoC（出货量最大'),'单 SoC 路线');
ok(txt.includes('双 SoC（旗舰定位'),'双 SoC 路线');
ok(txt.includes('单芯片舱驾一体（跨界融合）'),'舱驾一体路线');
ok(txt.includes('芯片份额 ≠ 体验上限'),'软件调校差异的提醒');

console.log('== 双芯桥 ==');
const bridgeSvg=d.querySelector('#bridge .flow svg');
ok(!!bridgeSvg,'双芯桥架构图已渲染');
ok(bridgeSvg&&bridgeSvg.getAttribute('aria-label').includes('双芯桥'),'架构图含无障碍标注');
ok(d.querySelectorAll('#bridge .bcard').length===2,'SoC/MCU 两张分工卡');
const bt=d.querySelector('#bridge table.rt').textContent;
['操作系统','算力与响应','失效后果','功能安全','ECC','看门狗'].forEach(t=>ok(bt.includes(t),'双芯对照表含 '+t));
ok(txt.includes('26262'),'仪表虚拟机侧 ASIL-D 认证口径');

console.log('== 控车链路与权限 ==');
ok(d.querySelectorAll('#chain table.rt tbody tr').length===4,'权限三级表 3 行 + 汇总行');
const pt=d.querySelector('#chain table.rt').textContent;
['高危 · 无权触碰','中危 · 受约束执行','低危 · 自由调用','独立于大模型'].forEach(t=>ok(pt.includes(t),'权限表含 '+t));
ok(txt.includes('26% → 48%'),'免唤醒语音渗透率数据');
ok(txt.includes('禁止语音关闭灯具'),'法规案例落地');

console.log('== 联动实验台 ==');
ok(!!d.querySelector('#cpSvg svg'),'实验台 SVG 已渲染');
ok(d.getElementById('oNeed').textContent.includes('14'),'默认 4 屏+DMS 需求 14 TOPS');
ok(d.getElementById('oHave').textContent.includes('9'),'默认 8155 级供给 9 TOPS');
ok(d.getElementById('oEcu').textContent.includes('2'),'默认收拢为 2 个 ECU');
ok(d.getElementById('cpFind').textContent.includes('算力不足'),'默认配置判定算力不足（8155 跑不动 4 屏+DMS）');
ok(d.getElementById('cpFind').textContent.includes('MCU 转译执行'),'结论含 MCU 执行不变量');
function seg(id,attr,v){const b=Array.from(d.querySelectorAll(id+' button')).find(x=>x.getAttribute(attr)===v);b.dispatchEvent(new w.Event('click',{bubbles:true}));}
function slide(id,v){const e=d.getElementById(id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));}
seg('#arSeg','data-a','s8295');slide('rngScr',8);
const llm=Array.from(d.querySelectorAll('#featTgl button')).find(x=>x.getAttribute('data-f')==='llm');llm.dispatchEvent(new w.Event('click',{bubbles:true}));
const d3=Array.from(d.querySelectorAll('#featTgl button')).find(x=>x.getAttribute('data-f')==='d3');d3.dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('oNeed').textContent.includes('50'),'8295/8屏+LLM+3D 需求 50 TOPS');
ok(d.getElementById('cpFind').textContent.includes('超出 30 TOPS 供给'),'判定超出 20 TOPS 需升级架构');
const q=Array.from(d.querySelectorAll('#cpQuick button')).find(x=>x.getAttribute('data-a')==='fus');q.dispatchEvent(new w.Event('click',{bubbles:true}));
ok(d.getElementById('oIso').textContent.includes('物理隔离最弱'),'舱驾一体隔离最弱判定');
ok(d.getElementById('cpFind').textContent.includes('安全等级错配'),'结论点出安全等级错配');
seg('#arSeg','data-a','dist');
ok(d.getElementById('oHave').textContent.includes('每屏自带'),'分布式不计入统一算力池');
ok(d.getElementById('cpFind').textContent.includes('各自为政')||d.getElementById('oGate').textContent.includes('各自为政'),'分布式车控各功能盒各自为政');
ok(d.getElementById('cpFind').textContent.includes('MCU 转译执行'),'结论含 MCU 执行不变量');
seg('#arSeg','data-a','dual');
ok(d.getElementById('oGate').textContent.includes('MCU 安全闸门'),'域控架构下车控通道为 MCU 安全闸门');

console.log('== 跨域接口与来源 ==');
['/vehicle-tech-overview/','/chassis-architecture/#iface','/autonomous-driving/','/auto-architecture-overview/'].forEach(h=>ok(!!d.querySelector('#iface a[href="'+h+'"]'),'与 '+h+' 互链'));
ok(d.querySelectorAll('#iface .srclist li').length===4,'来源清单 4 组');
ok(!!d.querySelector('#iface .note.warn'),'来源章有分歧说明');

console.log('== 首页挂载 ==');
const hd=load('web/index.html').document;
ok(hd.querySelector('[data-f=all] i').textContent==='52','全部目录计数 52，实际 '+hd.querySelector('[data-f=all] i').textContent);
ok(hd.querySelector('[data-f=veh] i').textContent==='07','整车技术 chip 计数 07');
ok(hd.querySelector('#cat-veh .num').textContent.trim()==='07 ENTRY','整车技术分类带 07 ENTRY');
const a=hd.querySelector('a.work[href="/cockpit-architecture/"]');
ok(!!a,'首页存在座舱卡片入口');
ok(a&&a.getAttribute('data-w')==='w46','座舱卡片编号 w46');
ok(a&&a.getAttribute('data-cat')==='veh','座舱卡片归属整车技术分类');
ok(a&&a.querySelectorAll('[data-edit^="w46."]').length===6,'座舱卡片 6 个可编辑字段齐备');
const vehCards=Array.from(hd.querySelectorAll('#cat-veh + .grid3 .work')).map(x=>x.getAttribute('data-w'));
ok(vehCards.join(',')==='w43,w44,w45,w46,w47,w51,w52','整车技术顺序 w43→w52，实际 '+vehCards.join(','));
const fuelCards=Array.from(hd.querySelectorAll('#cat-fuel + .grid3 .work')).map(x=>x.getAttribute('data-w'));
ok(fuelCards.join(',')==='w40,w41,w42,w10,w11,w13,w14,w48,w49','动力系统顺序（新页末尾），实际 '+fuelCards.join(','));

console.log('\n结果：'+pass+' 通过 / '+fail+' 失败');
process.exit(fail?1:0);
