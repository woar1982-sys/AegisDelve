/* SCOR 坐标条 · 全站组件 V1.0
   用法：页面 </body> 前加 <script src="/assets/scor-nav.js" data-page="页ID"></script>
   页ID 必须在下面 PAGES 表里注册；未注册则不渲染。 */
(function(){
 'use strict';
 var PAGES={
  'orch-strategy' :{group:'统筹 Orchestrate',coord:'OE1 战略 / OE7 网络设计 · 页面一',name:'战略与网络设计',siblings:[],crosses:[['主线树','/scm/']]},
  'orch-map'      :{group:'统筹 Orchestrate',coord:'Orchestrate · 页面零（全局地图）',name:'横切地图：主线与辅线怎么编织',siblings:[['战略与网络设计（页面一）','/scm/orchestrate/strategy/'],['绩效度量（页面二）','/scm/orchestrate/performance/']],crosses:[['SCOR 主线树','/scm/'],['资源地图（外部资料）','/scm/resource-map/'],['尺寸链','/scm/fulfill/dimension-chain/'],['提前期链','/scm/order/lead-time/'],['质量成本链','/scm/orchestrate/quality-cost/'],['资金链','/scm/orchestrate/cash-cycle/']]},
  'orch-perf'     :{group:'统筹 Orchestrate',coord:'OE3 绩效与持续改进 · 页面一',name:'绩效度量',siblings:[],crosses:[['主线树','/scm/'],['数字供应链','/scm/orchestrate/digital/']]},
  'orch-risk'     :{group:'统筹 Orchestrate',coord:'OE9 风险 · 页面一',name:'风险与业务连续性',siblings:[],crosses:[['主线树','/scm/'],['物流网络','/scm/fulfill/logistics/']]},
  'orch-green'    :{group:'统筹 Orchestrate + Return',coord:'OE8 合规 / OE10 ESG / OE13 循环 · 页面一 ｜ Return 页面二',name:'绿色供应链与 CBAM',siblings:[['逆向物流','/scm/return/reverse/']],crosses:[['采购与供应商','/scm/source/sourcing/'],['主线树','/scm/']]},
  'orch-digital'  :{group:'统筹 Orchestrate',coord:'OE4 数据技术 / OE2 业务规则 · 页面一',name:'数字供应链与控制塔',siblings:[],crosses:[['绩效度量','/scm/orchestrate/performance/'],['主线树','/scm/']]},
  'plan-p1'       :{group:'Plan 计划',coord:'Plan · 页面一',name:'预测、计划与库存',siblings:[['MPS/MRP（页面二）','/scm/transform/mps-mrp/']],crosses:[['Transform','/scm/transform/mps-mrp/'],['Source','/scm/source/sourcing/'],['Fulfill','/scm/fulfill/logistics/']]},
  'order-p1'      :{group:'Order 订购',coord:'Order · 页面一',name:'订单承诺与排程',siblings:[['提前期链（页面二 · 横切辅线）','/scm/order/lead-time/']],crosses:[['MPS/MRP（CTP 源头）','/scm/transform/mps-mrp/'],['物流网络','/scm/fulfill/logistics/'],['逆向物流','/scm/return/reverse/']]},
  'order-p2'      :{group:'Order 订购 · 横切辅线',coord:'Order · 页面二（横切全链）',name:'提前期链：从交期倒推等待',siblings:[['订单承诺（页面一）','/scm/order/management/']],crosses:[['资金链（姊妹页）','/scm/orchestrate/cash-cycle/'],['MPS/MRP（转换段）','/scm/transform/mps-mrp/'],['预测计划与库存','/scm/plan/forecast-inventory/']]},
  'orch-quality'  :{group:'统筹 Orchestrate · 横切辅线',coord:'Orchestrate · 页面二（OE3 绩效 · 横切四段）',name:'质量成本链：缺陷代价的量级',siblings:[['绩效度量（页面一）','/scm/orchestrate/performance/']],crosses:[['采购与供应商','/scm/source/sourcing/'],['逆向物流','/scm/return/reverse/'],['整车验证（跨分类）','/vehicle-validation/']]},
  'orch-cash'     :{group:'统筹 Orchestrate · 横切辅线',coord:'Orchestrate · 页面三（OE3 / OE11 · 横切五段）',name:'资金链：现金周转期 AM.1.1',siblings:[['绩效度量（页面一）','/scm/orchestrate/performance/'],['质量成本链（页面二）','/scm/orchestrate/quality-cost/']],crosses:[['提前期链（姊妹页）','/scm/order/lead-time/'],['采购与供应商','/scm/source/sourcing/'],['预测计划与库存','/scm/plan/forecast-inventory/']]},
  'source-p1'     :{group:'Source 采购',coord:'Source · 页面一',name:'采购与供应商',siblings:[],crosses:[['绿色采购（OE8）','/scm/orchestrate/green/'],['MPS/MRP','/scm/transform/mps-mrp/']]},
  'transform-p1'  :{group:'Transform 生产 + Plan',coord:'Transform · 页面一 ｜ Plan · 页面二',name:'MPS/MRP 落地（含延伸调研）',siblings:[['内燃机产线（页面二）','/engine-plant/'],['预测计划与库存','/scm/plan/forecast-inventory/']],crosses:[['Order（ATP/CTP）','/scm/order/management/']]},
  'transform-p2'  :{group:'Transform 生产',coord:'Transform · 页面二',name:'内燃机产线（跨分类实证）',siblings:[['MPS/MRP（页面一）','/scm/transform/mps-mrp/']],crosses:[['物流网络','/scm/fulfill/logistics/']]},
  'fulfill-p1'    :{group:'Fulfill 履约',coord:'Fulfill · 页面一（含履约执行四步）',name:'物流网络与仓储配送',siblings:[['运输与装载（页面二）','/scm/fulfill/transport/'],['包装与单元化（页面三）','/scm/fulfill/packaging/'],['尺寸链（页面四）','/scm/fulfill/dimension-chain/',['海关制度史（页面六）','/scm/fulfill/customs-history/']]],crosses:[['订单承诺','/scm/order/management/'],['逆向物流','/scm/return/reverse/']]},
  'fulfill-p2'    :{group:'Fulfill 履约',coord:'Fulfill · 页面二',name:'运输与装载（含 3D 实验台）',siblings:[['物流网络（页面一）','/scm/fulfill/logistics/'],['包装与单元化（页面三）','/scm/fulfill/packaging/'],['尺寸链（页面四）','/scm/fulfill/dimension-chain/',['海关制度史（页面六）','/scm/fulfill/customs-history/']]],crosses:[['MPS/MRP（发运批量）','/scm/transform/mps-mrp/']]},
  'fulfill-p3'    :{group:'Fulfill 履约',coord:'Fulfill · 页面三',name:'包装与单元化',siblings:[['物流网络（页面一）','/scm/fulfill/logistics/'],['运输与装载（页面二）','/scm/fulfill/transport/'],['尺寸链（页面四）','/scm/fulfill/dimension-chain/'],['贸易术语（页面五）','/scm/fulfill/incoterms/',['海关制度史（页面六）','/scm/fulfill/customs-history/']]],crosses:[['逆向物流（容器回流）','/scm/return/reverse/'],['材料选型（跨分类）','/plastic-packaging/']]},
  'fulfill-p5'    :{group:'Fulfill 履约',coord:'Fulfill · 页面五（贸易条款层）',name:'贸易术语 · 风险转移不等于物权转移',siblings:[['物流网络（页面一）','/scm/fulfill/logistics/'],['运输与装载（页面二）','/scm/fulfill/transport/'],['包装与单元化（页面三）','/scm/fulfill/packaging/'],['尺寸链（页面四）','/scm/fulfill/dimension-chain/',['海关制度史（页面六）','/scm/fulfill/customs-history/']]],crosses:[['SCOR 主线树','/scm/'],['订单承诺（交付条件）','/scm/order/management/'],['历史子页（一百年信任工程）','/scm/fulfill/incoterms/history/'],['付款方式与信用证（钱账层）','/scm/fulfill/payment/']]},
  'fulfill-p5h'   :{group:'Fulfill 履约',coord:'Fulfill · 页面五附（贸易条款史）',name:'贸易条款史 · 一张纸、一船货、一百年的信任工程',siblings:[['贸易术语主页面','/scm/fulfill/incoterms/'],['物流网络（页面一）','/scm/fulfill/logistics/'],['运输与装载（页面二）','/scm/fulfill/transport/'],['海关制度史（页面六）','/scm/fulfill/customs-history/']],crosses:[['SCOR 主线树','/scm/'],['单据与货权（主页第 10 节）','/scm/fulfill/incoterms/#docs'],['付款方式与信用证（钱账层）','/scm/fulfill/payment/']]},
  'fulfill-p5p'   :{group:'Fulfill 履约',coord:'Fulfill · 页面五附二（付款与信用证）',name:'付款方式与信用证 · 谁替谁担保',siblings:[['贸易术语主页面（页面五）','/scm/fulfill/incoterms/'],['贸易条款史（页面五附）','/scm/fulfill/incoterms/history/'],['海关制度史（页面六）','/scm/fulfill/customs-history/']],crosses:[['SCOR 主线树','/scm/'],['资金链 · 现金周转期','/scm/orchestrate/cash-cycle/'],['单据与货权（术语主页）','/scm/fulfill/incoterms/#docs']]},
  'fulfill-p6'    :{group:'Fulfill 履约',coord:'Fulfill · 页面六（国门制度层）',name:'海关制度史 · 一道门三次扩容',siblings:[['物流网络（页面一）','/scm/fulfill/logistics/'],['运输与装载（页面二）','/scm/fulfill/transport/'],['包装与单元化（页面三）','/scm/fulfill/packaging/'],['尺寸链（页面四）','/scm/fulfill/dimension-chain/'],['贸易术语（页面五）','/scm/fulfill/incoterms/']],crosses:[['SCOR 主线树','/scm/'],['订单承诺（交付条件）','/scm/order/management/']]},
  'fulfill-p4'    :{group:'Fulfill 履约 · 横切辅线',coord:'Fulfill · 页面四（横切 Transport / Fulfill / Transform）',name:'尺寸链：箱型到整车与线边',siblings:[['物流网络（页面一）','/scm/fulfill/logistics/'],['运输与装载（页面二）','/scm/fulfill/transport/'],['包装与单元化（页面三）','/scm/fulfill/packaging/',['海关制度史（页面六）','/scm/fulfill/customs-history/']]],crosses:[['内燃机产线（厂内物流）','/engine-plant/'],['材料选型（跨分类）','/plastic-packaging/']]},
  'return-p1'     :{group:'Return 退货',coord:'Return · 页面一',name:'逆向物流',siblings:[['绿色供应链（页面二 · OE13）','/scm/orchestrate/green/']],crosses:[['订单承诺（RMA）','/scm/order/management/'],['包装单元化','/scm/fulfill/packaging/']]},
  'res-books'     :{group:'资料支线',coord:'实操方法层',name:'五本书',siblings:[['读书地图','/scm/reading-map/'],['资源地图','/scm/resource-map/']],crosses:[['主线树','/scm/']]},
  'res-reading'   :{group:'资料支线',coord:'理论与领导力层',name:'读书地图',siblings:[['五本书','/scm/books/'],['资源地图','/scm/resource-map/']],crosses:[['主线树','/scm/']]},
  'res-resmap'    :{group:'资料支线',coord:'工具与口径层',name:'模型资源地图',siblings:[['五本书','/scm/books/'],['读书地图','/scm/reading-map/']],crosses:[['主线树','/scm/']]}
 };
 function $(s){return document.querySelector(s);}
 var id=(document.currentScript&&document.currentScript.getAttribute('data-page'))||document.body.getAttribute('data-scor');
 var p=PAGES[id]; if(!p) return;
 var esc=function(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');};
 var h='<span class="sn-g">'+esc(p.group)+'</span><span class="sn-c">'+esc(p.coord)+'</span><span class="sn-n">'+esc(p.name)+'</span>';
 (p.siblings||[]).forEach(function(x){h+='<a class="sn-a" href="'+x[1]+'">'+esc(x[0])+' →</a>';});
 h+='<span class="sn-x">交叉：</span>';
 (p.crosses||[]).forEach(function(x){h+='<a class="sn-a sn-xa" href="'+x[1]+'">'+esc(x[0])+' →</a>';});
 h+='<a class="sn-home" href="/scm/">主线树 ↗</a>';
 var css=document.createElement('style');
 css.textContent='.scor-nav{max-width:min(1760px,calc(100vw - 40px));margin:0 auto;padding:8px 10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;font:12px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;background:#fafbf6;border:1px solid #d5dfd5;border-top:0;border-radius:0 0 12px 12px;position:relative;z-index:29}'
  +'.scor-nav .sn-g{background:#eeedfe;color:#26215c;border-radius:999px;padding:3px 10px;font-weight:500;white-space:nowrap}'
  +'.scor-nav .sn-c{color:#647770;white-space:nowrap}'
  +'.scor-nav .sn-n{color:#183e3b;font-weight:500;white-space:nowrap}'
  +'.scor-nav .sn-a{color:#007d7b;text-decoration:none;border:1px solid #b7ddd6;background:#e1f5ee;border-radius:999px;padding:3px 10px;white-space:nowrap}'
  +'.scor-nav .sn-a:hover{background:#cdeee5}'
  +'.scor-nav .sn-x{color:#88938a;white-space:nowrap}'
  +'.scor-nav .sn-xa{background:transparent}'
  +'.scor-nav .sn-home{margin-left:auto;color:#fff;background:#007d7b;text-decoration:none;border-radius:999px;padding:3px 12px;white-space:nowrap}'
  +'@media(max-width:820px){.scor-nav{font-size:11px}.scor-nav .sn-c{display:none}}';
 document.head.appendChild(css);
 var bar=document.createElement('div');
 bar.className='scor-nav';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','SCOR 坐标');
 bar.innerHTML=h;
 var main=$('main');
 if(main){main.insertBefore(bar,main.firstChild);}
 else if($('header')){$('header').insertAdjacentElement('afterend',bar);}
})();
