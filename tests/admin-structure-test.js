#!/usr/bin/env node
/* 只读结构总览：清单数据 + /admin/ 页面渲染与筛选 */
const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..');
const DATA=path.join(ROOT,'web/assets/admin/structure.json');
const doc=JSON.parse(fs.readFileSync(DATA,'utf8'));
let pass=0,fail=0;
function ok(cond,msg){if(cond){pass++;console.log('  ✓ '+msg);}else{fail++;console.log('  ✗ '+msg);}}
const wait=()=>new Promise(r=>setTimeout(r,60));

console.log('== 结构清单数据 ==');
const allPages=doc.categories.reduce((a,c)=>a+c.pages.length,0);
const allSecs=doc.categories.reduce((a,c)=>a+c.pages.reduce((b,p)=>b+p.sections.length,0),0);
ok(doc.stats.categories===doc.categories.length,'分类统计一致');
ok(doc.stats.pages===allPages&&allPages===63,'页面统计一致（'+allPages+'）');
ok(doc.stats.sections===allSecs&&allSecs>350,'章节统计一致（'+allSecs+'）');
ok(doc.stats.issues===doc.issues.length,'异常统计一致');
ok(/^\d{4}-\d{2}-\d{2} /.test(doc.generatedAt),'带生成时间');
const toyota=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/toyota-architecture/');
ok(toyota.sections.filter(s=>s.no==='10').length===1&&toyota.sections.some(s=>s.no==='11'),'丰田 10/11 号已分开，无重号');
const geely=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/geely-architecture/');
ok(geely.sections.some(s=>s.no==='01a')&&geely.sections.some(s=>s.no==='口径'),'吉利子编号与口径标签列为合法写法');
const mrp=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/scm/transform/mps-mrp/');
ok(mrp.sections.some(s=>s.no==='07.4'),'SCM 调研节从标题提取出 07.4 编号');
ok(doc.stats.errors===0&&doc.stats.issues===0,'结构异常全清零（历史 28 条 + 旧版缺号提示均已修复）');

console.log('== 旧版写法章节识别 ==');
const gear=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/gear-design/');
ok(gear.sections.length===6&&gear.sections[0].no==='01'&&gear.sections[0].title.includes('渐开线'),'tab 页章节按标签名识别（齿轮 6 节）');
const econ=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/starship/economics/');
ok(econ.sections.length===7&&econ.sections.map(s=>s.no).join(',')==='01,02,03,04,05,06,07','星舰经济性 h3 已原生编号 01–07');
const plastic=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/plastic-packaging/');
ok(plastic.sections.length===8&&plastic.sections[4].title.includes('塑料成型主要工艺'),'塑料包装 card+sec-h 写法识别 8 节');
const steel=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/steel-lab/');
ok(steel.sections.length===5&&steel.sections.map(s=>s.no).join(',')==='01,02,03,04,05','钢实验室编号卡片 01–05 齐全');
const minj=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/minjiang/');
ok(minj.sections.length===4&&minj.sections.map(s=>s.no).join(',')==='01,02,03,04','岷江页 h2 卡 + 面板编号合并为 01–04');
const bolt=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/bolt-lab/');
ok(bolt.sections.length===4&&bolt.sections[0].title.includes('实验台'),'螺栓实验台 tab 前缀差异已兼容');
const tensile=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/tensile-lab/');
ok(tensile.sections.map(s=>s.no).join(',')==='01,02,03'&&tensile.sections.every(s=>s.title),'拉伸实验台 tab 已原生编号 01–03');
const mech=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/mechanics-basics/');
ok(mech.sections.map(s=>s.no).join(',')==='01,02,03,04','力学基础 tab 已原生编号 01–04');
const cg=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/china-geography/');
ok(cg.sections.some(s=>s.no==='01a')&&cg.issues.length===0,'中国地理读法卡改为子编号 01a，不再与面板 03 撞号');
ok(!!doc.home&&doc.home.cats.length===11&&!!doc.home.cards.w1,'清单带首页固定排序块');
const oee=doc.categories.flatMap(c=>c.pages).find(p=>p.href==='/oee-metrics/');
ok(oee&&oee.sections.length===8,'OEE 页 8 节');
ok(oee.sections[2].no==='02'&&oee.sections[2].title.includes('OEE 三率'),'OEE 页节号与标题正确');
ok(oee.sections[7].foldable&&oee.sections[7].foldDefault===false,'口径节标记默认折叠');
const unl=doc.categories.filter(c=>c.id==='unlisted');
ok(unl.length===0||unl[0].pages.length===0,'全部页面均已收录（或未收录组为空）');

console.log('== /admin/ 页面 ==');
const html=fs.readFileSync(path.join(ROOT,'web/admin/index.html'),'utf8');
const vc=new VirtualConsole();vc.on('jsdomError',()=>{});
const savedCats=['supply'].concat(doc.home.cats.map(c=>c.id).filter(x=>x!=='supply'));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://aegisdelve.com/admin/',virtualConsole:vc,
  beforeParse(w){
    w.sessionStorage.setItem('aegisNotePass','unit-test');
    w.localStorage.setItem('aegisdelve.order.v2',JSON.stringify({cats:savedCats}));
    w.fetch=function(url){
      if(String(url).indexOf('/assets/admin/structure.json')>=0)return Promise.resolve({ok:true,json:()=>Promise.resolve(doc)});
      return Promise.resolve({ok:true,json:()=>Promise.resolve({ok:true})});
    };
  }});
const w=dom.window,d=w.document;
ok(d.querySelector('meta[name=robots]').content.includes('noindex'),'管理台页面 noindex');
ok(!!d.getElementById('gate')&&!!d.getElementById('tree'),'密码门与结构树容器存在');

(async()=>{
  await wait();
  ok(d.getElementById('gate').hidden&&!d.getElementById('app').hidden,'会话内密码校验后自动进入');
  ok(d.querySelectorAll('#tree details.cat').length===doc.categories.length,'渲染出全部分类');
  ok(d.querySelectorAll('#tree details.page').length===63,'渲染出全部 63 页');
  ok(d.querySelectorAll('#tree table.sec tbody tr').length>=350,'渲染出全部章节行');
  ok(d.getElementById('stats').textContent.includes(String(doc.stats.sections)),'统计卡显示章节总数');
  const body=d.getElementById('tree').textContent;
  ok(body.includes('OEE 三率 · 六大损失')&&body.includes('时间分层'),'章节标题可见');
  ok(body.includes('默认折叠')&&body.includes('常驻'),'折叠状态与常驻状态都可见');
  ok(d.getElementById('issues').querySelectorAll('.issue').length===doc.issues.length,'异常清单条数一致');
  ok(d.getElementById('issueBox').textContent.includes('异常清单'),'异常面板存在');

  const q=d.getElementById('q');
  q.value='OEE';q.dispatchEvent(new w.Event('input',{bubbles:true}));
  const filtered=d.querySelectorAll('#tree details.page').length;
  ok(filtered>0&&filtered<63,'搜索可过滤页面（'+filtered+' 页）');
  q.value='';q.dispatchEvent(new w.Event('input',{bubbles:true}));

  const bad=d.getElementById('onlyBad');
  bad.dispatchEvent(new w.Event('click',{bubbles:true}));
  const badPages=d.querySelectorAll('#tree details.page').length;
  ok(badPages===0&&d.getElementById('tree').textContent.includes('没有匹配的页面'),'异常清零后筛选无结果');
  bad.dispatchEvent(new w.Event('click',{bubbles:true}));

  d.getElementById('collapseAll').dispatchEvent(new w.Event('click',{bubbles:true}));
  ok([].every.call(d.querySelectorAll('#tree details'),x=>!x.open),'全部折叠生效');
  d.getElementById('expandAll').dispatchEvent(new w.Event('click',{bubbles:true}));
  ok([].every.call(d.querySelectorAll('#tree details'),x=>x.open),'全部展开生效');

  console.log('== 编辑原型 ==');
  ok(d.getElementById('editApp').hidden,'编辑原型默认隐藏');
  d.getElementById('mode').dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(!d.getElementById('editApp').hidden&&d.getElementById('app').hidden,'切入编辑原型');
  ok(d.querySelectorAll('#editTree .tpage').length===63,'左树渲染全部 63 页');
  const tpage=d.querySelector('#editTree .tpage[data-href="/oee-metrics/"]');
  ok(!!tpage,'左树含 OEE 页入口');
  tpage.dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(d.querySelectorAll('#editPane .orow').length===8,'右侧大纲渲染 OEE 8 节');
  const no0=d.querySelectorAll('#editPane .ono')[0];
  no0.value='09';no0.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok((w.localStorage.getItem('aegisStructureDraft')||'').includes('09'),'改号写入本机草稿');
  ok(d.getElementById('editStatus').textContent.includes('处改动'),'变更计数可见');
  const no1=d.querySelectorAll('#editPane .ono')[1];
  no1.value='09';no1.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(!!d.querySelector('#editPane .ono.bad')&&d.getElementById('editMsg').textContent.includes('编号重复'),'重复编号高亮并提示');
  const foldBtn=d.querySelectorAll('#editPane .ofold')[7],before=foldBtn.textContent;
  foldBtn.dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(d.querySelectorAll('#editPane .ofold')[7].textContent!==before,'口径节默认折叠可切换');
  const r2=d.querySelectorAll('#editPane .orow'),id1=r2[1].getAttribute('data-id'),id2=r2[2].getAttribute('data-id');
  r2[1].querySelector('.grip').dispatchEvent(new w.Event('dragstart',{bubbles:true}));
  r2[2].dispatchEvent(new w.Event('dragover',{bubbles:true}));
  r2[2].dispatchEvent(new w.Event('drop',{bubbles:true}));
  const r3=d.querySelectorAll('#editPane .orow');
  ok(r3[1].getAttribute('data-id')===id2&&r3[2].getAttribute('data-id')===id1,'拖拽调整章节顺序');
  d.getElementById('editUndo').dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(d.querySelectorAll('#editPane .orow')[1].getAttribute('data-id')===id1,'撤销恢复原顺序');
  w.confirm=()=>true;
  d.getElementById('editReset').dispatchEvent(new w.Event('click',{bubbles:true}));
  ok(!w.localStorage.getItem('aegisStructureDraft'),'重置清空本机草稿');
  ok(d.querySelectorAll('#editPane .ono')[0].value==='00','重置恢复原编号');
  ok(html.includes('草稿只存在这台设备'),'编辑态明确标注不发布');

  console.log('== 页面编号与排序 ==');
  const firstCat=d.querySelector('#tree details.cat');
  ok(firstCat&&firstCat.querySelector('summary').textContent.includes('供应链管理')&&firstCat.querySelector('summary .no').textContent==='01','总览按首页显示顺序排列（供应链管理显示 01）');
  ok(firstCat.querySelector('summary').textContent.includes('固定 10'),'显示序号旁标注固定编号（固定 10）');
  const pnos=[...d.querySelectorAll('#tree details.page .pno')].map(x=>x.textContent);
  ok(pnos.length===63&&pnos[0]==='01'&&pnos[1]==='02','总览页面带显示序号（63 个，前两页 01/02）');
  ok(firstCat.querySelector('.page .pno').textContent==='01','分类内首页显示序号为 01');
  const tnos=[...d.querySelectorAll('#editTreeList .tpage .tno')];
  ok(tnos.length===63&&tnos[0].textContent==='01','左树页面带编号（63 个）');
  const tp=[...d.querySelectorAll('#editTreeList .tpage')];
  const pid1=tp[0].getAttribute('data-href'),pid2=tp[1].getAttribute('data-href');
  ok(tp[0].getAttribute('data-cat')===tp[1].getAttribute('data-cat'),'前两个页面同属一个分类');
  tp[0].dispatchEvent(new w.Event('dragstart',{bubbles:true}));
  tp[1].dispatchEvent(new w.Event('dragover',{bubbles:true}));
  tp[1].dispatchEvent(new w.Event('drop',{bubbles:true}));
  const tp2=[...d.querySelectorAll('#editTreeList .tpage')];
  ok(tp2[0].getAttribute('data-href')===pid2&&tp2[1].getAttribute('data-href')===pid1,'左树拖拽调换页面顺序');
  ok(tp2[0].querySelector('.tno').textContent==='01'&&tp2[1].querySelector('.tno').textContent==='02','调换后编号自动重排');
  d.getElementById('editUndo').dispatchEvent(new w.Event('click',{bubbles:true}));
  const tp3=[...d.querySelectorAll('#editTreeList .tpage')];
  ok(tp3[0].getAttribute('data-href')===pid1&&tp3[1].getAttribute('data-href')===pid2,'撤销恢复页面顺序');

  const robots=fs.readFileSync(path.join(ROOT,'web/robots.txt'),'utf8');
  ok(robots.includes('Disallow: /admin/'),'robots 屏蔽管理台');
  const editor=fs.readFileSync(path.join(ROOT,'web/editor/index.html'),'utf8');
  ok(editor.includes('href="/admin/"'),'写作台有管理台入口');

  console.log('\n通过 '+pass+' / 失败 '+fail);
  process.exit(fail?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
