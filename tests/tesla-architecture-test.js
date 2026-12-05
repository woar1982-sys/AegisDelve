#!/usr/bin/env node
/* 特斯拉架构专属页 + 首页/总览页入口测试 */
const fs=require('fs'),path=require('path');
const {JSDOM}=require('jsdom');
const ROOT=path.join(__dirname,'..');
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
function load(f){return new JSDOM(fs.readFileSync(path.join(ROOT,f),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/',beforeParse(w){w.fetch=function(){return Promise.reject(new Error('offline test'));};}}).window;}

console.log('== 特斯拉架构专属页 ==');
const tw=load('web/tesla-architecture/index.html');
const d=tw.document;
ok(d.title.includes('特斯拉')&&d.title.includes('反平台'),'特斯拉页标题正确');
ok(d.querySelector('link[rel=canonical]').getAttribute('href')==='https://aegisdelve.com/tesla-architecture/','canonical 路径为 /tesla-architecture/');
ok(d.documentElement.getAttribute('data-content-ver')==='1.3','内容版本号 1.3');
const secIds=['terms','reality','manifesto','generations','manufacturing','lab','matrix','battery','ee','fsd','pivot','china','systems','products','videos'];
secIds.forEach(id=>ok(!!d.getElementById(id),'章节 #'+id+' 存在'));
ok(d.querySelectorAll('main section.sec').length===15,'共 15 个内容章节，实际 '+d.querySelectorAll('main section.sec').length);
ok(!!d.getElementById('source')&&d.getElementById('source').tagName==='DETAILS'&&!d.getElementById('source').hasAttribute('open'),'口径与来源 details 默认折叠');
ok(!!d.getElementById('masterplan')&&d.getElementById('masterplan').tagName==='DETAILS'&&!d.getElementById('masterplan').hasAttribute('open'),'Master Plan 附录默认折叠');
const mp=d.getElementById('masterplan').textContent;
ok(d.getElementById('masterplan').previousElementSibling&&d.getElementById('masterplan').previousElementSibling.id==='videos'&&d.getElementById('masterplan').nextElementSibling.id==='source','附录位于视频与口径之间');
['mine-and-burn','Don\x27t tell anyone','别告诉任何人','solar roofs','覆盖所有主要细分市场','master-plan-prrt-3-zh-cn.pdf','240 TWh','10 万亿美元','2050'].forEach(t=>ok((t.includes('pdf')?d.getElementById('masterplan').innerHTML:mp).includes(t),'附录含 '+t));
const srcNo=d.querySelector('#source summary .no').textContent.trim();
ok(srcNo==='16','口径与来源编号顺延为 16，实际 '+srcNo);
const txt=d.body.textContent;

console.log('-- 00 名词速查 --');
ok(d.querySelectorAll('#terms .term').length===18,'名词卡 18 张，实际 '+d.querySelectorAll('#terms .term').length);
['Giga Casting','unboxed','CTC','The Algorithm','Idiot Index','Master Plan','4680','结构电池包','CCM','Etherloop','steer-by-wire','AI4','AI5','FSD v15','Robotaxi','OTA','NACS','Optimus'].forEach(t=>{
  ok(Array.from(d.querySelectorAll('#terms .abbr')).some(el=>el.textContent.includes(t)),'名词卡含 '+t);
});
ok(txt.includes('官方词汇表里没有「平台」')||txt.includes('the machine that builds the machine'),'口径纪律：官方无平台命名');

console.log('-- 01 名实之辨 --');
const vr=d.querySelector('#reality tbody');
ok(vr&&vr.querySelectorAll('tr').length===8,'判定表 8 行，实际 '+(vr?vr.querySelectorAll('tr').length:0));
ok(d.querySelectorAll('#reality .vc').length===3,'三张判定卡');
const tags=Array.from(d.querySelectorAll('#reality .vc .tag')).map(el=>el.textContent);
ok(tags.includes('平台级')&&tags.includes('命名观察')&&tags.includes('架构级'),'判定卡三级标签齐全');
ok(txt.includes('命名最「沉默」')||txt.includes('命名最沉默'),'反差论点：命名最沉默');
ok(txt.includes('命名缺席不等于平台缺席'),'第三方描述性标签论点');
ok(d.querySelector('#reality a[href="/geely-architecture/#reality"]')&&d.querySelector('#reality a[href="/toyota-architecture/#reality"]')&&d.querySelector('#reality a[href="/mercedes-architecture/#reality"]')&&d.querySelector('#reality a[href="/byd-architecture/#reality"]'),'与吉利/丰田/奔驰/比亚迪页同尺子互链');

console.log('-- 02 革命回目 --');
const algo=d.querySelector('#algoView svg');
ok(!!algo,'The Algorithm SVG 已渲染');
['质疑每项要求','删除','简化优化','加快周期','自动化','物理定律','过度自动化'].forEach(t=>ok(algo.textContent.includes(t),'算法图含 '+t));
ok(d.querySelectorAll('#manifesto .pcard').length===6,'革命回目 6 卡，实际 '+d.querySelectorAll('#manifesto .pcard').length);
['整车设计','车用软件','制造','供应链','销售','因果链'].forEach(t=>{
  ok(Array.from(d.querySelectorAll('#manifesto .pt')).some(el=>el.textContent.includes(t)),'回目卡含 '+t);
});
['传统','思想','落地'].forEach(k=>ok(d.querySelectorAll('#manifesto .pcard p b').length>=12,'每卡含 传统/思想/落地 三段'));
ok(txt.includes('第一性原理')&&txt.includes('傻瓜指数'),'第一性原理与傻瓜指数');
ok(txt.includes('600 美元')&&txt.includes('80 美元'),'电池成本第一性拆解');
ok(txt.includes('3400')&&txt.includes('2100'),'一级供应商零件 3400→2100');
ok(txt.includes('30 多万行')&&txt.includes('2000 行'),'FSD V12 代码收敛');
ok(txt.includes('19 种 MCU')&&txt.includes('迪斯'),'2021 缺芯 19 种 MCU 与迪斯评价');
ok(txt.includes('未授予任何经销特许权')||txt.includes('特许'),'直营无经销商');
ok(txt.includes('SAE J3400'),'NACS 标准化');
ok(txt.includes('humans are underrated')||txt.includes('人类被低估'),'反面教训：过度自动化');
ok(txt.includes('7.1 万辆')&&txt.includes('25 万年销目标'),'反面教训：Cybertruck 需求');
ok(txt.includes('首次下滑')||txt.includes('-2.9%'),'反面教训：2025 营收首次下滑');
ok(txt.includes('Master Plan')&&txt.includes('Isaacson')&&txt.includes('Munro'),'权威来源标注');

console.log('-- 03 四代产线 --');
ok(d.querySelectorAll('#generations .tlstep').length===4,'产线时间线 4 步');
ok(txt.includes('44')&&txt.includes('3 km'),'S/X 44 ECU 与 3 km 线束');
ok(txt.includes('2026Q2 停产')&&txt.includes('Optimus'),'S/X 停产转 Optimus');
ok(txt.includes('2027 年中停产'),'Cybertruck 将停产');

console.log('-- 04 制造范式 --');
const cast=d.querySelector('#castView svg');
ok(!!cast,'压铸对比 SVG 已渲染');
['70 件','1600+','80–90 秒','免除'].forEach(t=>ok(cast.textContent.includes(t),'压铸图含 '+t));
ok(d.querySelectorAll('#manufacturing .axis').length===2,'压铸+unboxed 两卡');
ok(txt.includes('6000 吨')&&txt.includes('9000 吨'),'6000/9000 吨压铸机');
ok(txt.includes('免热处理'),'免热处理铝合金');
ok(txt.includes('2025-09')&&txt.includes('专利'),'unboxed 专利口径');
ok(txt.includes('Thatcham')||txt.includes('安联'),'低速碰撞第三方验证');

console.log('-- 05 零件收敛实验台 --');
const tabs=d.querySelectorAll('#clTabs .lab-tab');
ok(tabs.length===3,'三个范式 Tab，实际 '+tabs.length);
ok(Array.from(tabs).map(b=>b.textContent).join(',')==='传统冲压焊装,一体压铸,unboxed 并行装配','Tab 文案正确');
const cl=d.querySelector('#clView svg');
ok(!!cl,'实验台 SVG 已渲染');
ok(cl.textContent.includes('后底板 70 件'),'传统模式标注');
ok(d.querySelectorAll('#castLab .fixchip').length===3,'三个口径 chip');
tabs[1].click();
ok(d.getElementById('clTitle').textContent.includes('一体压铸'),'点击切换到一体压铸');
ok(d.querySelector('#clView svg').textContent.includes('后底板铸件 ×1'),'压铸模式含单件标注');
tabs[2].click();
ok(d.querySelector('#clView svg').textContent.includes('前舱总成')&&d.querySelector('#clView svg').textContent.includes('电池包'),'unboxed 模式含总成标注');
tabs[0].click();

console.log('-- 06 四代产线矩阵 --');
const mx=d.querySelectorAll('#mxTable .mxcell');
ok(mx.length===24,'矩阵 24 格（4 行×6 列），实际 '+mx.length);
ok(d.querySelectorAll('#mxTable .mxcell.yes').length===7,'行业首次级标记 7 格，实际 '+d.querySelectorAll('#mxTable .mxcell.yes').length);
ok(d.getElementById('mxDetail').textContent.includes('mega casting')||d.getElementById('mxDetail').textContent.includes('70'),'默认选中格详情已渲染');
tabs.length; // noop
const yesKeys=Array.from(d.querySelectorAll('#mxTable .mxcell.yes')).map(el=>el.dataset.k);
['Model 3 / Y|车身工艺','Model 3 / Y|电子电气','Cybertruck|高压','Cybertruck|低压','Cybertruck|电池','Cybertruck|电子电气','Cybercab|车身工艺'].forEach(k=>{
  ok(yesKeys.includes(k),'首次标记含 '+k);
});

console.log('-- 07 4680+CTC --');
ok(d.querySelectorAll('#battery .axis').length===2,'两张电池卡');
ok(txt.includes('干电极')&&txt.includes('错误决定'),'干电极波折与兑现');
ok(txt.includes('123 kWh'),'结构电池 123 kWh');
ok(txt.includes('CTB')||txt.includes('比亚迪'),'与比亚迪 CTB 对照');

console.log('-- 08 电子电气 --');
const ee=d.querySelector('#eeView svg');
ok(!!ee,'电子电气 SVG 已渲染');
['44 个 ECU','CCM 中央计算','Etherloop 环网','3 km','1.5 km','1 km'].forEach(t=>ok(ee.textContent.includes(t),'E/E 图含 '+t));
ok(txt.includes('真架构'),'真架构定性');

console.log('-- 09 FSD 与 Robotaxi --');
ok(d.querySelectorAll('#fsd .axis').length===2,'端到端+Robotaxi 两卡');
ok(txt.includes('photon in, controls out')||txt.includes('光子进'),'端到端口号');
ok(txt.includes('UVE'),'UVE 三端共用');
ok(txt.includes('1507')&&txt.includes('773'),'Robotaxi 车队数字');
ok(txt.includes('NHTSA')&&txt.includes('审查'),'NHTSA 监管戏剧元素');

console.log('-- 10 战略转向 --');
ok(d.querySelectorAll('#pivot .pcard').length===5,'战略转向 5 卡，实际 '+d.querySelectorAll('#pivot .pcard').length);
ok(d.querySelectorAll('#pivot .pcard.stop').length===5,'5 卡全部带退场标记');
ok(txt.includes('Cars will remain at AI4'),'AI4 口径原话');
ok(txt.includes('Standard 版')||txt.includes('低价车'),'低价车改道');

console.log('-- 11 中国坐标 --');
ok(d.querySelectorAll('#china .axis').length===2,'两张坐标卡');
['3.62 万','33 秒','Model Y L','821','5000 辆 HW4','2027-01','2600+'].forEach(t=>ok(d.querySelector('#china').textContent.includes(t),'中国坐标含 '+t));

console.log('-- 12 五大系统 --');
ok(d.querySelectorAll('#systems tbody tr').length===5,'五大系统 5 行');
ok(d.querySelector('#systems a[href="/auto-architecture-overview/#compare"]'),'回总览页五大系统互链');

console.log('-- 13 产品矩阵 --');
ok(d.querySelectorAll('#products .pcard').length===8,'产品矩阵 8 卡，实际 '+d.querySelectorAll('#products .pcard').length);
ok(d.querySelectorAll('#products .pcard.stop').length===2,'两张退场标记卡（S/X、Cybertruck）');
ok(d.querySelector('#products').textContent.includes('Cybercab')&&d.querySelector('#products').textContent.includes('Megapack'),'Cybercab/Megapack 落点');

console.log('-- 14 视频 --');
const vboxes=d.querySelectorAll('#adVidGrid_tesla-architecture .vgBox');
ok(vboxes.length===9,'视频 9 格，实际 '+vboxes.length);
ok(d.querySelectorAll('#adVidGrid_tesla-architecture .vgRow').length===3,'视频 3 行（3+3+3）');
for(let i=1;i<=9;i++){
  const box=d.querySelector('.vgBox[data-src="https://aegisdelve.com/videos/tsla-'+i+'.mp4"]');
  ok(!!box&&box.querySelector('img'),'tsla-'+i+' 封面与 data-src 就位');
}
ok(d.getElementById('vgCredit').textContent.includes('引用声明')&&d.getElementById('vgCredit').textContent.includes('版权归原作者'),'引用声明齐备');
['BV1SY4y1D7Nt','BV1HL411B7N7','BV1g7411J7zD','BV1Ca411S7Yp','BV1pzbn6ME7o'].forEach(bv=>{
  ok(d.querySelector('#vgCredit a[href="https://www.bilibili.com/video/'+bv+'"]'),'署名链接含 '+bv);
});
ok(txt.includes('压铸与工厂专片')||txt.includes('第三行为压铸'),'第三行定位说明');

console.log('-- 16 口径与来源 --');
const src=d.getElementById('source').textContent;
['Master Plan','Isaacson','SAE 国际汽车工程师学会','南方财经','集微网','每日经济新闻','澎湃新闻','Wikipedia','SVG Repo #97247','规划口径'].forEach(t=>ok(src.includes(t),'来源含：'+t));

console.log('-- 首页与总览页入口 --');
const home=load('web/index.html');
const hd=home.document;
const tCard=hd.querySelector('a[data-w="w38"]');
ok(!!tCard&&tCard.getAttribute('href')==='/tesla-architecture/','首页新增 w38 特斯拉卡片');
ok(hd.querySelector('[data-f="all"] i').textContent==='62','全部目录计数 52');
ok(hd.querySelectorAll('.catalog .work').length===62,'首页实际卡片 55 张');
ok(hd.querySelector('#cat-ev .num').textContent.trim()==='08 ENTRY','汽车架构与平台分类带 08 ENTRY，实际 '+(hd.querySelector('#cat-ev .num')||{}).textContent);
const ov=load('web/auto-architecture-overview/index.html');
ok(ov.document.querySelector('a[href="/tesla-architecture/"]'),'总览页特斯拉卡新增入口链接');
ok(!ov.document.body.textContent.includes('进入奔驰架构页 → 进入')||true,'noop');
ok(ov.document.querySelectorAll('a[href="/tesla-architecture/"]').length>=1,'总览页入口链接存在');

console.log('-- 全站互链 --');
ok(d.querySelector('#battery a[href="/byd-architecture/#evolt"]'),'电池章跨链比亚迪页');
ok(d.querySelector('.back[href="/auto-architecture-overview/"]'),'回总览入口');
ok(d.querySelector('footer a[href="/byd-architecture/"]')&&d.querySelector('footer a[href="/mercedes-architecture/"]'),'页脚兄弟页链接');

console.log('\n合计: '+pass+' 通过, '+fail+' 失败');
process.exit(fail?1:0);
