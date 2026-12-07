#!/usr/bin/env node
/* 比亚迪架构专属页 + 首页/总览页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== 比亚迪架构专属页 ==');
const bw=load('web/byd-architecture/index.html');
const d=bw.document;
ok(d.title.includes('比亚迪')&&d.title.includes('垂直整合'),'比亚迪页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/byd-architecture/','canonical 路径为 /byd-architecture/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.0','内容版本号 1.0');
const secIds=['terms','reality','history','evolt','dm','mp','matrix','power','xuanji','china','systems','products','videos'];
secIds.forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===13,'共 13 个内容章节');
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'口径与来源 details 默认折叠');
const txt=d.body.textContent;

console.log('-- 00 名词速查 --');
ok(d.querySelectorAll('#terms .term').length===18,'名词卡 18 张，实际 '+d.querySelectorAll('#terms .term').length);
['e平台 3.0 Evo','超级 e平台','第五代 DM','DMO','CTB','易四方 / e⁴','云辇','璇玑架构','璇玑 A3','天神之眼','兆瓦闪充','弗迪系'].forEach(t=>{
  ok(Array.from(d.querySelectorAll('#terms .abbr')).some(el=>el.textContent.includes(t)),'名词卡含 '+t);
});
ok(txt.includes('比亚迪唯一自称「架构」的命名')||txt.includes('唯一自称「架构」'),'口径纪律：璇玑唯一自称架构');
ok(txt.includes('CTB 是车身技术，不是平台'),'口径纪律：CTB 不是平台');

console.log('-- 01 名实之辨 --');
const vr=d.querySelector('#reality tbody');
ok(vr&&vr.querySelectorAll('tr').length===10,'判定表 10 行，实际 '+(vr?vr.querySelectorAll('tr').length:0));
ok(d.querySelectorAll('#reality .vc').length===3,'三张判定卡');
const tags=Array.from(d.querySelectorAll('#reality .vc .tag')).map(el=>el.textContent);
ok(tags.includes('平台级')&&tags.includes('技术级')&&tags.includes('架构级'),'判定卡三级标签齐全');
ok(txt.includes('命名最「诚实」')||txt.includes('命名最诚实'),'反差论点：命名最诚实');
ok(d.querySelector('#reality').textContent.includes('媒体拔高'),'反向拔高警示');
ok(d.querySelector('#reality a[href="/geely-architecture/#reality"]')&&d.querySelector('#reality a[href="/toyota-architecture/#reality"]')&&d.querySelector('#reality a[href="/mercedes-architecture/#reality"]'),'与吉利/丰田/奔驰页同尺子互链');

console.log('-- 02 垂直整合史 --');
ok(d.querySelectorAll('#history .tlstep').length===8,'时间线 8 步，实际 '+d.querySelectorAll('#history .tlstep').length);
ok(txt.includes('1995')&&txt.includes('收购秦川')&&txt.includes('弗迪'),'1995/秦川/弗迪节点');
ok(txt.includes('1650 万'),'2026 累销 1650 万增量');
ok(txt.includes('全球第二大手机电池代工厂')||txt.includes('诺基亚'),'冷知识：电池代工出身');

console.log('-- 03 e平台电压演进 --');
const ev=d.querySelector('#evoltView svg');
ok(!!ev,'电压台阶 SVG 已渲染');
ok(ev.querySelectorAll('rect').length>=5,'台阶 ≥5 盒');
ok(ev.textContent.includes('400V 级')&&ev.textContent.includes('800V')&&ev.textContent.includes('1000V'),'三级电压标注');
ok(txt.includes('800V 归属 3.0 Evo')&&txt.includes('1000V 归属超级 e平台'),'电压归属口径纪律');

console.log('-- 04 DM 混动三代 --');
ok(d.querySelectorAll('#dm .tlstep').length===4,'DM 时间线 4 步');
ok(txt.includes('全球首款量产插电混动')&&txt.includes('2008'),'F3DM 2008 全球首款插混');
ok(txt.includes('46.06%')&&txt.includes('2.9L')&&txt.includes('2100'),'第五代 DM 三项官方数据');
ok(d.querySelector('#dm a[href="/toyota-architecture/#multipower"]'),'与丰田页 THS 跨页互链');

console.log('-- 05 DM-i 能量流实验台 --');
const tabs=d.querySelectorAll('#mpTabs .lab-tab');
ok(tabs.length===4,'四个模式 Tab，实际 '+tabs.length);
ok(Array.from(tabs).map(b=>b.textContent).join(',')==='EV 纯电,串联,并联,直驱','Tab 文案：EV/串联/并联/直驱');
const mp=d.querySelector('#mpView svg');
ok(!!mp,'实验台 SVG 已渲染');
['EHS','刀片电池','油箱','1.5L','驾驶舱地板基准（锁定）','座椅点（锁定）'].forEach(t=>ok(mp.textContent.includes(t),'SVG 含 '+t));
ok(mp.textContent.includes('放电')&&mp.textContent.includes('驱动'),'EV 模式能量流标注');
ok(d.querySelectorAll('#mpLab .fixchip').length===3,'三个锁定 chip');
// 点击串联 Tab 验证切换
tabs[1].click();
ok(d.getElementById('mpTitle').textContent.includes('串联'),'点击 Tab 切换到串联');
ok(d.querySelector('#mpView svg').textContent.includes('发电')&&d.querySelector('#mpView svg').textContent.includes('充电'),'串联模式含发电/充电标注');
tabs[3].click();
ok(d.querySelector('#mpView svg').textContent.includes('直驱')&&d.querySelector('#mpView svg').textContent.includes('回血'),'直驱模式含直驱/回血标注');
tabs[0].click();

console.log('-- 06 电压×平台矩阵 --');
const mx=d.querySelectorAll('#mxTable .mxcell');
ok(mx.length===30,'矩阵 30 格（6 行×5 列），实际 '+mx.length);
ok(d.querySelectorAll('#mxTable .mxcell.yes').length===7,'全球首个级标记 7 格，实际 '+d.querySelectorAll('#mxTable .mxcell.yes').length);
ok(d.getElementById('mxDetail').textContent.includes('全球首款量产八合一'),'默认选中格详情已渲染');
mx[0].click();
ok(d.getElementById('mxDetail').textContent.includes('e平台 3.0'),'点击格切换详情');
ok(d.querySelector('#matrix').textContent.includes('易四方算不算平台'),'争议行读法说明');

console.log('-- 07 易四方 + 云辇 --');
const e4=d.querySelector('#e4View svg');
ok(!!e4,'易四方俯视 SVG 已渲染');
ok((e4.textContent.match(/电机/g)||[]).length>=4,'四电机标注');
ok(e4.textContent.includes('原地掉头')&&e4.textContent.includes('爆胎续行'),'原地掉头/爆胎续行标注');
ok(d.querySelectorAll('#power .axis').length===2,'易四方/云辇两张说明卡');
['云辇-C','云辇-A','云辇-P','云辇-X'].forEach(t=>ok(d.querySelector('#power').textContent.includes(t),'云辇 '+t+' 说明'));
ok(d.querySelector('#power').textContent.includes('安全冗余'),'炫技 vs 安全冗余两面呈现');

console.log('-- 08 璇玑与天神之眼 --');
const xj=d.querySelector('#xjView svg');
ok(!!xj,'璇玑 SVG 已渲染');
['一脑 · 中央大脑','车端 AI','云端 AI','车联网','5G 网','卫星网','传感链','控制链','数据链','机械链'].forEach(t=>ok(xj.textContent.includes(t),'璇玑图含 '+t));
const dj=d.querySelectorAll('#xuanji tbody tr');
ok(dj.length===3,'天神之眼 A/B/C 三行，实际 '+dj.length);
ok(d.querySelector('#xuanji').textContent.includes('DiPilot 600')&&d.querySelector('#xuanji').textContent.includes('DiPilot 300')&&d.querySelector('#xuanji').textContent.includes('DiPilot 100'),'三档官方代号');
ok(d.querySelector('#xuanji').textContent.includes('2026-11-04')&&d.querySelector('#xuanji').textContent.includes('辟谣'),'2026 官方辟谣增量');
ok(d.querySelector('#xuanji').textContent.includes('双兜底'),'城市领航+智能泊车双兜底');

console.log('-- 09 中国坐标 --');
ok(d.querySelectorAll('#china .axis').length===2,'两张坐标卡');
['全民智驾','6.98 万','20000 座闪充站','1360 kW','地平线','1650 万','鼎曜'].forEach(t=>ok(d.querySelector('#china').textContent.includes(t),'中国坐标含 '+t));

console.log('-- 10 五大系统 --');
ok(d.querySelectorAll('#systems tbody tr').length===5,'五大系统 5 行');
ok(d.querySelector('#systems a[href="/auto-architecture-overview/#compare"]'),'回总览页五大系统互链');

console.log('-- 11 产品矩阵 --');
ok(d.querySelectorAll('#products .pcard').length===9,'产品矩阵 9 卡，实际 '+d.querySelectorAll('#products .pcard').length);
ok(d.querySelector('#products').textContent.includes('仰望 U8')&&d.querySelector('#products').textContent.includes('豹 5'),'U8/豹5 落点');

console.log('-- 12 视频 --');
const vboxes=d.querySelectorAll('#adVidGrid_byd-architecture .vgBox');
ok(vboxes.length===6,'视频 6 格，实际 '+vboxes.length);
for(let i=1;i<=6;i++){
  const box=d.querySelector('.vgBox[data-src="https://aegisdelve.com/videos/byd-'+i+'.mp4"]');
  ok(!!box,'byd-'+i+' 视频挂载');
  ok(box&&box.querySelector('img')&&box.querySelector('img').getAttribute('src').includes('byd-'+i+'-poster'),'byd-'+i+' 封面');
}
ok(vboxes[0].getAttribute('data-src').includes('byd-1.mp4'),'懒加载 data-src 模式');
const credit=d.getElementById('vgCredit').innerHTML;
['BV1VJ4m1A76b','BV1toV66YEHD','BV1nB4y1W7Ma','BV1fs4y147bn','BV1xnJe6xEP2','BV1nacHesExK'].forEach(bv=>ok(credit.includes(bv),'引用声明含 '+bv));
['阜成路115号','我爱小迪z','嘿电HIEV','电动知士','POVDrive','向北不断电'].forEach(n=>ok(credit.includes(n),'署名含 '+n));
ok(credit.includes('版权归原作者所有'),'引用声明齐全');

console.log('-- 13 来源折叠 --');
const src=d.getElementById('source').innerHTML;
['byd.com/cn/news/2025/detail567','chinanews.com.cn','cnr.cn','byd.com/za/news-list/byd-dipilot','news.qq.com/rain/a/20261105A0CXS600','svgrepo.com/svg/97247'].forEach(u=>ok(src.includes(u),'来源含 '+u));
ok(src.includes('规划口径'),'规划口径声明');

console.log('== 首页接入 ==');
const home=load('web/index.html');
const hd=home.document;
ok(hd.querySelector('[data-f="all"] i').textContent==='63','全部目录计数 52');
ok(hd.querySelector('[data-f="ev"] i').textContent==='08','汽车架构与平台计数 08');
ok(hd.querySelectorAll('.catalog .work').length===63,'首页实际卡片 55 张');
const w37=hd.querySelector('[data-w="w37"]');
ok(!!w37&&w37.getAttribute('href')==='/byd-architecture/','w37 卡片指向 /byd-architecture/');
ok(w37&&w37.querySelector('h3').textContent.includes('比亚迪'),'w37 标题含比亚迪');
ok(w37&&w37.querySelector('.go').textContent.includes('比亚迪页'),'w37 入口文案');
const evBand=hd.querySelector('#cat-ev');
ok(evBand&&evBand.querySelector('.num').textContent.trim()==='08 ENTRY','新能源带 08 ENTRY');
ok(evBand&&evBand.querySelector('.no').textContent==='02','新能源带分类序号 02（驱动带 03）');
ok(hd.querySelector('#cat-fuel .no').textContent==='04','驱动带序号 04');
ok(hd.querySelector('#cat-supply .no').textContent==='10','供应链带序号 10（生产制造分类插入后顺延）');

console.log('== 总览页接入 ==');
const ov=load('web/auto-architecture-overview/index.html');
const od=ov.document;
const bydCard=Array.from(od.querySelectorAll('.dcard')).find(c=>c.querySelector('h3')&&c.querySelector('h3').textContent==='比亚迪');
ok(!!bydCard,'总览页比亚迪卡存在');
ok(bydCard&&bydCard.querySelector('a[href="/byd-architecture/"]'),'比亚迪卡含进入专属页入口');
ok(bydCard&&bydCard.textContent.includes('璇玑架构'),'比亚迪卡电子口径');

console.log('== 垂直整合反哺：另一条成本曲线 ==');
const bydPage=load('web/byd-architecture/index.html').document;
const hist=bydPage.getElementById('history');
ok(hist&&hist.textContent.includes('两个独立变量'),'垂直整合史声明通用率与自研深度是两个独立变量');
ok(hist&&hist.textContent.includes('10 个百分点')&&hist.textContent.includes('16.6%'),'反哺含零跑 10 个点与吉利 16.6% 对照');

console.log('\n结果: '+pass+' 通过, '+fail+' 失败');
process.exit(fail?1:0);
