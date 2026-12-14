from pathlib import Path

ROOT = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
SRC = ROOT / 'scm/orchestrate/quality-cost/index.html'
DST = ROOT / 'scm/orchestrate/map/index.html'

src = SRC.read_text()
style = src.split('<style>')[1].split('</style>')[0]

EXTRA_CSS = '''
.mapsvg .hit{cursor:pointer}
.mapsvg .hit:hover rect{stroke-width:2.4;filter:brightness(0.97)}
.mapsvg .hit:focus{outline:none}
.mapsvg .hit:focus rect{stroke-width:2.4}
.quick{margin-top:14px;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px 18px}
.quick-h{display:flex;align-items:baseline;gap:12px;margin-bottom:10px;flex-wrap:wrap}
.quick-h .no{font:11px/1 ui-monospace,monospace;letter-spacing:.1em;color:var(--teal)}
.quick-h h3{font-size:16px;font-weight:500;margin:0}
.quick .row{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin:10px 0}
.quick .row label{font-size:12px;color:var(--muted);display:block;margin-bottom:3px}
.quick .row input{font:13px/1.5 ui-monospace,Menlo,monospace;width:112px;padding:5px 8px;border:1px solid var(--line);border-radius:7px;background:#fff;color:var(--ink)}
.quick .row button{font-size:12px;background:var(--teal);color:#fff;border:0;border-radius:999px;padding:7px 16px}
.quick .hintline{font-size:11.5px;color:var(--dim);line-height:1.6;margin:6px 0 0}
.quick .verdict{font-size:13px;line-height:1.7;margin-top:10px;padding:10px 12px;background:var(--tealbg);border-left:3px solid var(--teal);border-radius:6px;color:#155e5c}
.quick .verdict b{color:var(--teal)}
.quick .srcline{font-size:11.5px;color:var(--dim);margin:8px 0 0}
.quick .gotop{font-size:12.5px;color:var(--teal);text-decoration:none;display:inline-block;margin-top:10px}
.quick .gotop:hover{text-decoration:underline}
.quick .chip{display:inline-block;font-size:11.5px;color:var(--teal);background:var(--tealbg);border:1px solid #b7ddd6;border-radius:999px;padding:2px 10px;margin-right:6px}
.quick .chip.g{color:var(--dim);background:var(--graybg);border-color:var(--line)}
'''

SVG = '''<svg class="mapsvg" viewBox="0 0 680 336" role="img" aria-label="三层编织总图：主线六流程、四条横切辅线、三条挂节次辅线">
<rect x="0" y="0" width="680" height="336" fill="#ffffff"/>
<line x1="48" y1="44" x2="48" y2="294" stroke="#c9d2cd" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="48" cy="80" r="3.5" fill="#185fa5"/><circle cx="48" cy="178" r="3.5" fill="#007d7b"/><circle cx="48" cy="266" r="3.5" fill="#88938a"/>
<text x="70" y="40" font-size="14" font-weight="600" fill="#183e3b">主线 · 六流程骨架（SCOR DS）</text>
<rect x="70" y="52" width="570" height="56" rx="10" fill="#e8f1fb" stroke="#185fa5" stroke-width="0.9"/>
<line x1="165" y1="64" x2="165" y2="96" stroke="#a9c7e8" stroke-width="0.9"/><line x1="260" y1="64" x2="260" y2="96" stroke="#a9c7e8" stroke-width="0.9"/><line x1="355" y1="64" x2="355" y2="96" stroke="#a9c7e8" stroke-width="0.9"/><line x1="450" y1="64" x2="450" y2="96" stroke="#a9c7e8" stroke-width="0.9"/><line x1="545" y1="64" x2="545" y2="96" stroke="#a9c7e8" stroke-width="0.9"/>
<text x="117" y="73" font-size="11" fill="#3a6b9f" text-anchor="middle">Plan</text><text x="117" y="91" font-size="12" font-weight="600" fill="#123a63" text-anchor="middle">计划</text>
<text x="212" y="73" font-size="11" fill="#3a6b9f" text-anchor="middle">Order</text><text x="212" y="91" font-size="12" font-weight="600" fill="#123a63" text-anchor="middle">订购</text>
<text x="307" y="73" font-size="11" fill="#3a6b9f" text-anchor="middle">Source</text><text x="307" y="91" font-size="12" font-weight="600" fill="#123a63" text-anchor="middle">采购</text>
<text x="402" y="73" font-size="11" fill="#3a6b9f" text-anchor="middle">Transform</text><text x="402" y="91" font-size="12" font-weight="600" fill="#123a63" text-anchor="middle">生产</text>
<text x="497" y="73" font-size="11" fill="#3a6b9f" text-anchor="middle">Fulfill</text><text x="497" y="91" font-size="12" font-weight="600" fill="#123a63" text-anchor="middle">履约</text>
<text x="592" y="73" font-size="11" fill="#3a6b9f" text-anchor="middle">Return</text><text x="592" y="91" font-size="12" font-weight="600" fill="#123a63" text-anchor="middle">退货</text>
<text x="70" y="137" font-size="14" font-weight="600" fill="#183e3b">辅线 · 四条横切量纲（独立页，不占流程编号）</text>
<g class="hit" data-line="dim"><rect x="70" y="150" width="138" height="56" rx="8" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/><text x="139" y="170" font-size="12" font-weight="600" fill="#044c45" text-anchor="middle">尺寸链</text><text x="139" y="190" font-size="11" fill="#307a72" text-anchor="middle">箱→托盘→整车</text></g>
<g class="hit" data-line="lead"><rect x="220" y="150" width="138" height="56" rx="8" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/><text x="289" y="170" font-size="12" font-weight="600" fill="#044c45" text-anchor="middle">提前期链</text><text x="289" y="190" font-size="11" fill="#307a72" text-anchor="middle">交期倒推各段</text></g>
<g class="hit" data-line="quality"><rect x="370" y="150" width="138" height="56" rx="8" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/><text x="439" y="170" font-size="12" font-weight="600" fill="#044c45" text-anchor="middle">质量成本链</text><text x="439" y="190" font-size="11" fill="#307a72" text-anchor="middle">缺陷代价放大</text></g>
<g class="hit" data-line="cash"><rect x="520" y="150" width="138" height="56" rx="8" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/><text x="589" y="170" font-size="12" font-weight="600" fill="#044c45" text-anchor="middle">资金链</text><text x="589" y="190" font-size="11" fill="#307a72" text-anchor="middle">C2C 占款</text></g>
<text x="70" y="225" font-size="14" font-weight="600" fill="#183e3b">次辅线 · 三条挂节（依附现有页，不单列页）</text>
<g class="hit" data-line="change"><rect x="70" y="238" width="185" height="56" rx="8" fill="#f0f2f1" stroke="#88938a" stroke-width="0.9"/><text x="162" y="258" font-size="12" font-weight="600" fill="#3c4541" text-anchor="middle">变更代价链</text><text x="162" y="278" font-size="11" fill="#6b7570" text-anchor="middle">三区 = 三种改动代价</text></g>
<g class="hit" data-line="trace"><rect x="265" y="238" width="185" height="56" rx="8" fill="#f0f2f1" stroke="#88938a" stroke-width="0.9"/><text x="357" y="258" font-size="12" font-weight="600" fill="#3c4541" text-anchor="middle">追溯批次链</text><text x="357" y="278" font-size="11" fill="#6b7570" text-anchor="middle">召回半径倒推粒度</text></g>
<g class="hit" data-line="doc"><rect x="460" y="238" width="185" height="56" rx="8" fill="#f0f2f1" stroke="#88938a" stroke-width="0.9"/><text x="552" y="258" font-size="12" font-weight="600" fill="#3c4541" text-anchor="middle">单据链</text><text x="552" y="278" font-size="11" fill="#6b7570" text-anchor="middle">订单到 RMA 一条线</text></g>
<text x="70" y="316" font-size="12" fill="#647770">平衡顺序：主线 → 辅线 → 次辅线；冲突先保 OTIF / 占款 / 质量底线</text>
</svg>'''

BODY = '''<header>
  <div class="hd">
    <a class="brand" href="/">Aegis Delve</a>
    <nav>
      <a href="#position">定位</a>
      <a href="#weave">三层编织</a>
      <a href="#relation">关系</a>
      <a href="#priority">优先级</a>
      <a href="#measure">衡量</a>
      <a href="#link">相关页面</a>
      <a href="#source">口径</a>
    </nav>
  </div>
</header>
<main>
  <div class="hero">
    <div class="kick">供应链 · Orchestrate 统筹 · 全局地图</div>
    <h1>横切地图 · <em>主线、辅线与次辅线怎么编织</em></h1>
    <p class="sub">详细机制都在各自页面里。这一页只做一件事：给一张地图——三层分别是什么、彼此什么关系、冲突时保谁、各条账在哪衡量。</p>
  </div>

  <section class="sec" id="position">
    <div class="sec-h"><span class="no">01</span><h2>定位 · 一张地图，不是第九条辅线</h2><span class="hint">目录树答「去哪」，这张图答「为什么这么分」</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">站点现在有 <b>6 条主线流程</b>、<b>4 条独立辅线页</b>、<b>3 条挂节次辅线</b>。<a href="/scm/">SCOR 索引页</a>是目录树，按流程把页面挂起来；本页不重复那份目录，而是回答目录回答不了的问题：辅线为什么横切、优先级怎么排、每条线的账在哪看。</p>
    <div class="g3">
      <div class="icard"><div class="tag">主线 · 流程骨架</div><h3>Plan → Order → Source → Transform → Fulfill → Return</h3><p>SCOR DS 的七类顶层要素之一套执行流程。回答<b>谁在做什么</b>，是站点的编号骨架。</p></div>
      <div class="icard"><div class="tag">辅线 · 横切量纲</div><h3>尺寸 / 时间 / 质量代价 / 占款</h3><p>同一段作业的不同观察面。回答<b>这段做得好不好、代价在哪</b>，不占 SCOR 流程编号。</p></div>
      <div class="icard"><div class="tag">次辅线 · 挂节</div><h3>改一次 / 追到多细 / 单据对不对</h3><p>量纲不够纯或重叠偏重，依附现有页讲清即可，<b>不单列页</b>。</p></div>
    </div>
    <div class="note"><b>边界：</b>本页不重算任何数字、不重写任何机制。要动手看测算器、看口径、看跑偏案例，一律回到各辅线页。</div>
  </section>

  <section class="sec" id="weave">
    <div class="sec-h"><span class="no">02</span><h2>三层编织 · 骨架、量纲、挂节</h2><span class="hint">左侧一条脊线，把三层串成一个系统</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    ''' + SVG + '''
    <div class="tip"><b>读图顺序：</b>先从上往下看主线——这是流程；再看中层——四条线各自横切全部六段，不是第六、第七个流程；最后看底层——三条次辅线只落在相关页的某一节里。<b>层级不同，不是并列关系。</b> <b>点任意一条辅线或次辅线，下面展开它的量化账。</b></div>
    <div class="quick" id="quick">
      <div class="quick-h"><span class="no">QUICK LOOK</span><h3 id="q-title">点图上一条线，看它的账</h3><a class="back-top" href="#weave">收起 ↑</a></div>
      <div id="q-body"><p style="font-size:12.5px;color:var(--muted);margin:0">四条辅线这里放极简版测算器——只算最关键的那一步，完整口径与边界回各页看；三条次辅线没有独立测算器，这里只给口径与落点。</p></div>
    </div>
  </section>

  <section class="sec" id="relation">
    <div class="sec-h"><span class="no">03</span><h2>关系 · 主线是流程，辅线是量纲</h2><span class="hint">同一段作业，四把尺子各量一遍</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">以 <b>Source 采购</b>这一段为例：主线只问「有没有按计划买到」；四条辅线分别问「包装模数对不对」「供应商提前期准不准」「来料缺陷在哪被发现」「这笔预付款占了多少天款」。同一件事，四把尺子，不冲突——它们量的是不同维度。</p>
    <div class="tbl-wrap"><table class="rt"><thead><tr><th>观察面</th><th>在 Source 段问什么</th><th>量纲</th><th>设计约束</th></tr></thead><tbody>
      <tr><td><a href="/scm/fulfill/dimension-chain/">尺寸链</a></td><td>来料的箱型、托盘模数能不能直接上线边</td><td>mm / 模数</td><td>从线边工位倒推包装与托盘</td></tr>
      <tr><td><a href="/scm/order/lead-time/">提前期链</a></td><td>供应商报的 LT 是不是系统里那个数</td><td>天</td><td>从客户交期倒推各段时间预算</td></tr>
      <tr><td><a href="/scm/orchestrate/quality-cost/">质量成本链</a></td><td>缺陷在来料发现还是流到产线才发现</td><td>PPM / 元</td><td>来料检验规模当供应商质量系统的反指标</td></tr>
      <tr><td><a href="/scm/orchestrate/cash-cycle/">资金链</a></td><td>预付款与账期把现金压了多久</td><td>天 / 元</td><td>从现金流预算倒推账期与库存天数</td></tr>
    </tbody></table></div>
    <div class="note"><b>副线不是流程：</b>辅线不新增 SCOR 流程编号，也不改 Plan/Order/… 的顺序。它们横跨多段，是把流程「量出来」的维度——这与<a href="/scm/orchestrate/performance/">绩效页</a>的指标树不同：指标树量结果，辅线量过程里的结构约束。</div>
  </section>

  <section class="sec" id="priority">
    <div class="sec-h"><span class="no">04</span><h2>优先级 · 冲突时保什么</h2><span class="hint">主线 > 辅线 > 次辅线</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">三个层级同时优化是不可能的：压提前期可能牺牲质量成本，缩占款可能牺牲柔性，改包装模数可能牵动整条线。需要一个明确的优先顺序，否则每条线都会说自己最重要。</p>
    <div class="step"><div class="sn">01</div><div class="sb"><b>先保主线的底线：</b>OTIF、现金周转、质量安全。这些是对客户和股东的直接承诺，辅线优化不得越过这条线。</div></div>
    <div class="step"><div class="sn">02</div><div class="sb"><b>辅线是优化视角，不是第二套 KPI：</b>尺寸、提前期、质量成本、占款各自服务主线目标。若某条辅线的局部最优伤害了主线结果，让位。</div></div>
    <div class="step"><div class="sn">03</div><div class="sb"><b>次辅线不单独设考核：</b>变更代价、追溯粒度、单证准确依附宿主页。它们提供设计约束，不建独立目标。</div></div>
    <div class="tbl-wrap" style="margin-top:14px"><table class="rt"><thead><tr><th>典型冲突</th><th>谁让位</th><th>判断依据</th></tr></thead><tbody>
      <tr><td>压交期 vs 质量成本</td><td>质量底线不让；交期靠缓冲与产能调，不靠跳过检验</td><td>外部失败成本的代价量级远大于加急费</td></tr>
      <tr><td>缩占款 vs 柔性插单</td><td>看主线 OTIF：保交付所必需的柔性，占款让位</td><td>现金周转期是结果指标，服务交付而非相反</td></tr>
      <tr><td>包装标准化 vs 线边特殊件</td><td>先统一看不见的（托盘、模数），看得见的留差异</td><td>共享率越高，召回半径与改动代价越大</td></tr>
    </tbody></table></div>
  </section>

  <section class="sec" id="measure">
    <div class="sec-h"><span class="no">05</span><h2>衡量 · 哪条账在哪页</h2><span class="hint">一张索引表，不重算</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">每条线都有自己的量化账与测算器。本页只做索引：想看某条账怎么算，直接点过去。</p>
    <div class="tbl-wrap"><table class="rt"><thead><tr><th>层级</th><th>线</th><th>核心口径</th><th>测算器 / 账</th><th>落点</th></tr></thead><tbody>
      <tr><td>辅线</td><td><a href="/scm/fulfill/dimension-chain/">尺寸链</a></td><td>600×400 基础模数；同向整数铺法 4 只 / 托盘 = 80%</td><td>托盘铺箱测算器</td><td>Fulfill 页面四</td></tr>
      <tr><td>辅线</td><td><a href="/scm/order/lead-time/">提前期链</a></td><td>SCOR RS.1.1 五段加总；WIP = TH × CT</td><td>交期倒推负缓冲</td><td>Order 页面二</td></tr>
      <tr><td>辅线</td><td><a href="/scm/orchestrate/quality-cost/">质量成本链</a></td><td>ASQ PAF 四类；RTY = ∏FPY</td><td>直通率 / 返工台数</td><td>Orchestrate 页面二</td></tr>
      <tr><td>辅线</td><td><a href="/scm/orchestrate/cash-cycle/">资金链</a></td><td>SCOR AM.1.1：DOI + DSO − DPO</td><td>现金周转期占款</td><td>Orchestrate 页面三</td></tr>
      <tr><td>次辅线</td><td>变更代价链</td><td>三区 = 三种改动代价的分区</td><td>无独立测算器</td><td><a href="/scm/plan/forecast-inventory/">计划页</a>第 08 节</td></tr>
      <tr><td>次辅线</td><td>追溯批次链</td><td>召回半径 ← 批次粒度；EU 2023/1542 2027-02-18</td><td>无独立测算器</td><td><a href="/scm/orchestrate/green/">绿色页</a> + <a href="/scm/orchestrate/quality-cost/">质量成本页</a></td></tr>
      <tr><td>次辅线</td><td>单据链</td><td>Perfect Order 的单证完整准确；EPCIS 事件证据</td><td>无独立测算器</td><td><a href="/scm/orchestrate/digital/">数字页</a>数据底座节</td></tr>
    </tbody></table></div>
    <div class="tip"><b>主线的衡量：</b>六流程的结果指标看<a href="/scm/orchestrate/performance/">绩效页</a>的三类八项与 L1/L2/L3 指标树。本表只列辅线与次辅线，避免两套指标口径混在一处。</div>
  </section>

  <section class="sec" id="link">
    <div class="sec-h"><span class="no">06</span><h2>相关页面 · 从地图出发怎么用</h2><span class="hint">三条入口，各去各的地方</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="g2">
      <div class="icard"><div class="tag">入口一 · 找页面</div><h3><a href="/scm/">SCOR 主线树</a></h3><p>按流程编号找页最快：统筹与六要素各挂各页，本图不重复那份目录。</p></div>
      <div class="icard"><div class="tag">入口二 · 看机制</div><h3><a href="/scm/orchestrate/strategy/">顶层结构</a> · <a href="/scm/orchestrate/performance/">绩效度量</a></h3><p>想知道统筹层怎么定结构、怎么定指标，回到这两页；本图只讲辅线怎么挂上去。</p></div>
      <div class="icard"><div class="tag">入口三 · 找资料</div><h3><a href="/scm/resource-map/">资源地图</a></h3><p>标准原文、论文、数据集、公开案例在那页；那是外部学习资源，不是站内页面关系。</p></div>
      <div class="icard"><div class="tag">回主线</div><h3><a href="/scm/">SCOR 主线总览 ↑</a></h3><p>本页标为 Orchestrate 的全局地图，不占新的 SCOR 流程编号。</p></div>
    </div>
    <a class="cardlink" href="/scm/fulfill/dimension-chain/">尺寸链</a>
    <a class="cardlink" href="/scm/order/lead-time/">提前期链</a>
    <a class="cardlink" href="/scm/orchestrate/quality-cost/">质量成本链</a>
    <a class="cardlink" href="/scm/orchestrate/cash-cycle/">资金链</a>
  </section>

  <details class="srcfold sec" id="source">
    <summary class="sec-h"><span class="no">07</span><h2>口径与来源</h2><span class="hint">点击展开 · 分类依据与各页口径</span></summary>
    <div class="panel" style="font-size:12.5px;line-height:1.75">
      <p style="margin:0 0 10px"><b style="color:var(--teal)">分类依据：</b>横切辅线的判定尺子有六条——横切 ≥3 个执行段、统一量纲、逐级传导放大、可量化账、能从终点倒推、流程图上不画却决定每段效率。六条全中做独立页；四到五条中或重叠偏重做挂节。判定过程见站内《供应链横切辅线缺口调查》。</p>
      <p style="margin:0 0 10px"><b style="color:var(--teal)">各页硬口径：</b>SCOR DS RS.1.1（订单履行周期五段）、AM.1.1（现金周转期 = DOI + DSO − DPO）见 ASCM 开放获取库；Little's Law（WIP = TH × CT）出自 John D.C. Little 1961；ASQ 质量成本 PAF 四类与 COPQ 10–20% 经验区间；EU 2023/1542 数字电池护照 2027-02-18。</p>
      <p style="margin:0"><b style="color:var(--teal)">口径纪律：</b>1:10:100、COPQ 占比、行业基准数字一律标注「量级示意 / 经验区间」；硬引只引有原文的标准条文。各辅线页的详细来源与测算器边界在各自页尾「口径与来源」节。</p>
    </div>
  </details>
</main>
<a id="backhome" href="/">← 返回首页</a>
<footer>© Aegis Delve · 供应链 · Orchestrate 统筹</footer>
<script>
(function(){
 var DATA={
  dim:{title:'尺寸链 · 这一只箱在托盘上铺几只',kind:'calc',
   inputs:[['L','箱长 mm',600],['W','箱宽 mm',400]],
   hint:'托盘固定 1200×1000；只算同向整数铺法，混排可达的 96% 回尺寸链页看。',
   calc:function(v){
    var L=+v.L||600,W=+v.W||400,nx=Math.floor(1200/L),ny=Math.floor(1000/W),n=nx*ny;
    var use=(n*L*W/1200000*100);
    return {rows:'<tr><td>同向铺法</td><td>'+nx+' × '+ny+' = <b>'+n+' 只</b></td></tr><tr><td>托盘利用率</td><td class="'+(use<85?'warn':(use>94?'hit':''))+'"><b>'+use.toFixed(1)+'%</b></td></tr>',
     verdict:'600×400 同向铺 4 只 = <b>80%</b>，想上 96% 得约数箱混排。<b>看不见的（托盘、模数）往死里统一，看得见的留差异。</b>'};
   },
   href:'/scm/fulfill/dimension-chain/'},
  lead:{title:'提前期链 · 交期倒推还剩多少缓冲',kind:'calc',
   inputs:[['cust','客户交期（天）',21],['src','采购 LT',7],['mfg','生产 LT',5],['ful','在途 + 履约 LT',4],['ord','订单处理 LT',1]],
   hint:'SCOR RS.1.1 五段加总；安全库存随 LT 及其波动上升，慢一天要在多处付账。',
   calc:function(v){
    var sum=(+v.src||0)+(+v.mfg||0)+(+v.ful||0)+(+v.ord||0),gap=(+v.cust||0)-sum;
    return {rows:'<tr><td>各段 LT 加总</td><td><b>'+sum+' 天</b></td></tr><tr><td>剩余缓冲</td><td class="'+(gap<0?'warn':'hit')+'"><b>'+gap+' 天</b></td></tr>',
     verdict:gap<0?'<b>负缓冲：交期根本兜不住。</b>先拆各段 LT 看哪段是历史遗留值，别拿加急费填系统的坑。':'缓冲 ' + gap + ' 天：<b>交期不是拍出来的，是算出来的</b>——先核系统 LT 与实测的差。'};
   },
   href:'/scm/order/lead-time/'},
  quality:{title:'质量成本链 · 工序连乘后还剩多少直通率',kind:'calc',
   inputs:[['n','工序数',50],['f','单工序 FPY %',99]],
   hint:'RTY = ∏FPY；1:10:100 是量级示意，不是精算。完整 PAF 口径回质量成本链页。',
   calc:function(v){
    var n=+v.n||1,f=+v.f||100,q=Math.pow(f/100,n),bad=(1-q)*100;
    return {rows:'<tr><td>整机 RTY</td><td class="'+(q<0.7?'warn':(q>0.95?'hit':''))+'"><b>'+(q*100).toFixed(2)+'%</b></td></tr><tr><td>需返工比例</td><td>'+bad.toFixed(2)+'%</td></tr>',
     verdict:q<0.7?'<b>隐性工厂已经形成：</b>终检合格率靠返工撑得住，过程能力其实很差。每道 99% 看着都好，连乘 ' + n + ' 道就塌了。':'直通率健康。<b>把 FPY 提 0.1 个点，比终检多加一道人有效得多。</b>'};
   },
   href:'/scm/orchestrate/quality-cost/'},
  cash:{title:'资金链 · 现金被压了多少天',kind:'calc',
   inputs:[['doi','库存天数 DOI',45],['dso','应收天数 DSO',38],['dpo','应付天数 DPO',30]],
   hint:'SCOR AM.1.1：C2C = DOI + DSO − DPO；三段里只有 DPO 做减法，压账期从来不是免费的。',
   calc:function(v){
    var doi=+v.doi||0,dso=+v.dso||0,dpo=+v.dpo||0,c=doi+dso-dpo;
    return {rows:'<tr><td>DOI + DSO − DPO</td><td>'+doi+' + '+dso+' − '+dpo+'</td></tr><tr><td>现金周转期</td><td class="'+(c>60?'warn':'hit')+'"><b>'+c+' 天</b></td></tr>',
     verdict:'压 WIP 一个动作，同时缩交期和占款——<b>库存是现金的物化</b>。压 DPO 换来的天数，供应商迟早从价格里拿回去。'};
   },
   href:'/scm/orchestrate/cash-cycle/'},
  change:{title:'变更代价链 · 挂节，无独立测算器',kind:'note',
   text:'<p style="font-size:12.5px;color:var(--muted);margin:0 0 8px">三区不是三种排产优先级，是三种<b>改动代价的分区</b>：冻结区改一次要停线、柔性区改一次要换模、规划区改一次只改数字。量纲是「改一次的代价」，时间/钱混用，所以只做节不单列页。</p><p style="font-size:12.5px;color:var(--muted);margin:0"><span class="chip">口径</span>插单、换型、改单走同一条账　<span class="chip">落点</span>计划页第 08 节 · MPS/MRP 三区 · 线平衡 SMED</p>',
   href:'/scm/plan/forecast-inventory/'},
  trace:{title:'追溯批次链 · 挂节，无独立测算器',kind:'note',
   text:'<p style="font-size:12.5px;color:var(--muted);margin:0 0 8px"><b>召回半径是设计出来的，不是事故后划出来的。</b>从客户端可接受的召回范围倒推，才知道原料批次、生产批次、发运单要挂到多细——唯一识别码不只是合规字段，它决定追溯粒度。</p><p style="font-size:12.5px;color:var(--muted);margin:0"><span class="chip">口径</span>EU 2023/1542 · 2027-02-18　<span class="chip">落点</span>绿色页（政策端） + 质量成本页（成本端）</p>',
   href:'/scm/orchestrate/green/'},
  doc:{title:'单据链 · 挂节，无独立测算器',kind:'note',
   text:'<p style="font-size:12.5px;color:var(--muted);margin:0 0 8px">Perfect Order 要求按时、按质、按量、<b>单证完整准确</b>、无货损。订单 → 采购单 → 工单 → 发货单 → RMA 是一条单据链；信息在节点间失真就是牛鞭，EPCIS 事件给它补上「实际发生了什么」的证据。</p><p style="font-size:12.5px;color:var(--muted);margin:0"><span class="chip">口径</span>单证在节点生成时校验，不靠事后补　<span class="chip">落点</span>数字页数据底座 · 订单承诺页 · 逆向页</p>',
   href:'/scm/orchestrate/digital/'}
 };
 var box=document.getElementById('quick'),ttl=document.getElementById('q-title'),body=document.getElementById('q-body');
 function table(rows){return '<div class="tbl-wrap" style="margin-top:10px"><table class="mt"><tbody>'+rows+'</tbody></table></div>';}
 function open(key){
  var d=DATA[key];if(!d)return;
  ttl.textContent=d.title;
  if(d.kind==='calc'){
   var ins=d.inputs.map(function(a){return '<div><label>'+a[1]+'</label><input id="q-'+a[0]+'" type="number" value="'+a[2]+'"></div>';}).join('');
   body.innerHTML='<div class="row">'+ins+'<button id="q-run">算一遍</button></div>'+
    '<p class="hintline">'+d.hint+'</p><div id="q-out"></div><a class="gotop" href="'+d.href+'">完整口径与测算器边界 →</a>';
   function run(){var v={};d.inputs.forEach(function(a){v[a[0]]=document.getElementById('q-'+a[0]).value;});var r=d.calc(v);
    document.getElementById('q-out').innerHTML=table(r.rows)+'<div class="verdict">'+r.verdict+'</div>';}
   document.getElementById('q-run').addEventListener('click',run);
   d.inputs.forEach(function(a){document.getElementById('q-'+a[0]).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});
   run();
  }else{
   body.innerHTML=d.text+'<a class="gotop" href="'+d.href+'">回宿主页看细节 →</a>';
  }
  if(box.scrollIntoView)box.scrollIntoView({behavior:'smooth',block:'nearest'});
 }
 document.querySelectorAll('.mapsvg .hit').forEach(function(g){
  g.setAttribute('tabindex','0');g.setAttribute('role','button');
  g.addEventListener('click',function(){open(this.getAttribute('data-line'));});
  g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(this.getAttribute('data-line'));}});
 });
})();
</script>
<script src="/assets/scor-nav.js" data-page="orch-map"></script>
</body>
</html>
'''

html = ('<!doctype html>\n<html lang="zh-CN" data-content-ver="1.0">\n<head>\n'
        '<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<title>横切地图 · 主线、辅线与次辅线怎么编织 — Aegis Delve</title>\n'
        '<link rel="canonical" href="https://aegisdelve.com/scm/orchestrate/map/">\n'
        '<style>' + style + EXTRA_CSS + '</style>\n</head>\n<body id="top">\n' + BODY)

DST.parent.mkdir(parents=True, exist_ok=True)
DST.write_text(html)
print('written', DST, len(html), 'bytes')
