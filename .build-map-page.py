from pathlib import Path

ROOT = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
SRC = ROOT / 'scm/orchestrate/quality-cost/index.html'
DST = ROOT / 'scm/orchestrate/map/index.html'

src = SRC.read_text()
style = src.split('<style>')[1].split('</style>')[0]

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
<rect x="70" y="150" width="138" height="56" rx="8" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/><rect x="220" y="150" width="138" height="56" rx="8" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/><rect x="370" y="150" width="138" height="56" rx="8" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/><rect x="520" y="150" width="138" height="56" rx="8" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/>
<text x="139" y="170" font-size="12" font-weight="600" fill="#044c45" text-anchor="middle">尺寸链</text><text x="139" y="190" font-size="11" fill="#307a72" text-anchor="middle">箱→托盘→整车</text>
<text x="289" y="170" font-size="12" font-weight="600" fill="#044c45" text-anchor="middle">提前期链</text><text x="289" y="190" font-size="11" fill="#307a72" text-anchor="middle">交期倒推各段</text>
<text x="439" y="170" font-size="12" font-weight="600" fill="#044c45" text-anchor="middle">质量成本链</text><text x="439" y="190" font-size="11" fill="#307a72" text-anchor="middle">缺陷代价放大</text>
<text x="589" y="170" font-size="12" font-weight="600" fill="#044c45" text-anchor="middle">资金链</text><text x="589" y="190" font-size="11" fill="#307a72" text-anchor="middle">C2C 占款</text>
<text x="70" y="225" font-size="14" font-weight="600" fill="#183e3b">次辅线 · 三条挂节（依附现有页，不单列页）</text>
<rect x="70" y="238" width="185" height="56" rx="8" fill="#f0f2f1" stroke="#88938a" stroke-width="0.9"/><rect x="265" y="238" width="185" height="56" rx="8" fill="#f0f2f1" stroke="#88938a" stroke-width="0.9"/><rect x="460" y="238" width="185" height="56" rx="8" fill="#f0f2f1" stroke="#88938a" stroke-width="0.9"/>
<text x="162" y="258" font-size="12" font-weight="600" fill="#3c4541" text-anchor="middle">变更代价链</text><text x="162" y="278" font-size="11" fill="#6b7570" text-anchor="middle">三区 = 三种改动代价</text>
<text x="357" y="258" font-size="12" font-weight="600" fill="#3c4541" text-anchor="middle">追溯批次链</text><text x="357" y="278" font-size="11" fill="#6b7570" text-anchor="middle">召回半径倒推粒度</text>
<text x="552" y="258" font-size="12" font-weight="600" fill="#3c4541" text-anchor="middle">单据链</text><text x="552" y="278" font-size="11" fill="#6b7570" text-anchor="middle">订单到 RMA 一条线</text>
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
      <a href="#link">接站内</a>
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
    <div class="tip"><b>读图顺序：</b>先从上往下看主线——这是流程；再看中层——四条线各自横切全部六段，不是第六、第七个流程；最后看底层——三条次辅线只落在相关页的某一节里。<b>层级不同，不是并列关系。</b></div>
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
    <div class="sec-h"><span class="no">06</span><h2>接站内 · 从地图出发怎么用</h2><span class="hint">三条入口，各去各的地方</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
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
<script src="/assets/scor-nav.js" data-page="orch-map"></script>
</body>
</html>
'''

html = ('<!doctype html>\n<html lang="zh-CN" data-content-ver="1.0">\n<head>\n'
        '<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<title>横切地图 · 主线、辅线与次辅线怎么编织 — Aegis Delve</title>\n'
        '<link rel="canonical" href="https://aegisdelve.com/scm/orchestrate/map/">\n'
        '<style>' + style + '</style>\n</head>\n<body id="top">\n' + BODY)

DST.parent.mkdir(parents=True, exist_ok=True)
DST.write_text(html)
print('written', DST, len(html), 'bytes')
