#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从尺寸链页复用骨架 CSS，生成三条横切辅线独立页。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
src = (BASE / 'scm/fulfill/dimension-chain/index.html').read_text(encoding='utf-8')
STYLE = src[src.index('<style>'):src.index('</style>') + len('</style>')]

def make(path, title, canonical, kick, h1, sub, nav, sections, calcjs, pageid, footer, data_ver='1.0'):
    navhtml = '\n'.join('      <a href="#%s">%s</a>' % (a, b) for a, b in nav)
    head = '''<!doctype html>
<html lang="zh-CN" data-content-ver="%s">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>%s</title>
<link rel="canonical" href="https://aegisdelve.com%s">
%s
</head>
<body id="top">
<header>
  <div class="hd">
    <a class="brand" href="/">Aegis Delve</a>
    <nav>
%s
    </nav>
  </div>
</header>
<main>
  <div class="hero">
    <div class="kick">%s</div>
    <h1>%s</h1>
    <p class="sub">%s</p>
  </div>
%s
</main>
<footer>%s</footer>
<a id="backhome" href="/">← 返回首页</a>
<script>
%s
</script>
<script src="/assets/scor-nav.js" data-page="%s"></script>
</body>
</html>
''' % (data_ver, title, canonical, STYLE, navhtml, kick, h1, sub, sections, footer, calcjs, pageid)
    p = BASE / path
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(head, encoding='utf-8')
    print('written:', p, len(head))

# ============================================================
# 页面一：提前期链
# ============================================================
LT_NAV = [('position','定位'),('spectrum','时间谱系'),('chain','逐级传导'),('number','量化账'),('design','设计考虑点'),('pitfalls','跑偏'),('link','接站内'),('source','口径')]

LT_SECTIONS = '''
  <!-- 01 定位 -->
  <section class="sec" id="position">
    <div class="sec-h"><span class="no">01</span><h2>定位 · 一条贯穿六段流程的时间链</h2><span class="hint">SCOR 主线画流程，提前期链画等待</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">SCOR 按 Plan / Order / Source / Transform / Fulfill / Return 组织"谁在做什么"。但还有一类问题横切其中——<b>同样一句"交期 25 天"，里面有多少天在等客户确认、等料、等机台排队、在路上？</b> 这四个答案对应四种完全不同的改法，而"25 天"把它们全抹平了。本页就是这条辅线：主挂 Order（承诺端），向下接到 Plan / Source / Transform / Fulfill / Return 每一段。</p>
    <div class="panel">
      <svg class="mapsvg" viewBox="0 0 1400 430" role="img" aria-label="提前期链逐级传导总图：订单履行周期五段加总与等待时间">
        <rect x="0" y="0" width="1400" height="430" fill="#ffffff"/>
        <text x="36" y="42" font-size="15" font-weight="600" fill="#183e3b">一条链、五段加总：加工只占一小截，等待才是大头</text>
        <rect x="36" y="72" width="1328" height="60" rx="10" fill="#f1efe8" stroke="#5f5e5a" stroke-width="0.9"/>
        <text x="700" y="99" font-size="13" font-weight="600" fill="#5f5e5a" text-anchor="middle">RS.1.1 订单履行周期 = RS.2.1 订购 + RS.2.2 采购 + RS.2.3 转换 + RS.2.4 履约 + RS.2.5 退货（L2 为加总，不是取最长）</text>
        <text x="700" y="120" font-size="11.5" fill="#88938a" text-anchor="middle">另有「停留时间」= 各流程步骤之间的等待；L2/L3 停留累加 = L1 停留</text>
        <rect x="36" y="152" width="250" height="92" rx="10" fill="#faece7" stroke="#993c1d" stroke-width="0.9"/>
        <text x="161" y="180" font-size="13" font-weight="600" fill="#993c1d" text-anchor="middle">① 订购 RS.2.1</text>
        <text x="161" y="205" font-size="11.5" fill="#5f5e5a" text-anchor="middle">客户确认 · 订单录入 · 信用</text>
        <text x="161" y="228" font-size="11" fill="#88938a" text-anchor="middle">ATP/CTP 在这里给承诺</text>
        <rect x="298" y="152" width="250" height="92" rx="10" fill="#faeeda" stroke="#854f0b" stroke-width="0.9"/>
        <text x="423" y="180" font-size="13" font-weight="600" fill="#854f0b" text-anchor="middle">② 采购 RS.2.2</text>
        <text x="423" y="205" font-size="11.5" fill="#5f5e5a" text-anchor="middle">下单 → 供应商生产 → 收货</text>
        <text x="423" y="228" font-size="11" fill="#88938a" text-anchor="middle">采购 LT 是最常陈旧的主数据</text>
        <rect x="560" y="152" width="250" height="92" rx="10" fill="#eaf3de" stroke="#3b6d11" stroke-width="0.9"/>
        <text x="685" y="180" font-size="13" font-weight="600" fill="#3b6d11" text-anchor="middle">③ 转换 RS.2.3</text>
        <text x="685" y="205" font-size="11.5" fill="#5f5e5a" text-anchor="middle">排队 · 加工 · 换型 · 齐套</text>
        <text x="685" y="228" font-size="11" fill="#88938a" text-anchor="middle">CT = WIP ÷ TH（利特尔法则）</text>
        <rect x="822" y="152" width="250" height="92" rx="10" fill="#e6f1fb" stroke="#185fa5" stroke-width="0.9"/>
        <text x="947" y="180" font-size="13" font-weight="600" fill="#185fa5" text-anchor="middle">④ 履约 RS.2.4</text>
        <text x="947" y="205" font-size="11.5" fill="#5f5e5a" text-anchor="middle">拣选 · 装运 · 在途 · 签收</text>
        <text x="947" y="228" font-size="11" fill="#88938a" text-anchor="middle">仓库订单周期 + 运输时间</text>
        <rect x="1084" y="152" width="280" height="92" rx="10" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/>
        <text x="1224" y="180" font-size="13" font-weight="600" fill="#007d7b" text-anchor="middle">⑤ 退货 RS.2.5</text>
        <text x="1224" y="205" font-size="11.5" fill="#5f5e5a" text-anchor="middle">授权 · 返回 · 检验 · 处置</text>
        <text x="1224" y="228" font-size="11" fill="#88938a" text-anchor="middle">逆向时效也要计入总周期</text>
        <rect x="36" y="264" width="645" height="70" rx="10" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/>
        <text x="358" y="291" font-size="13" font-weight="600" fill="#007d7b" text-anchor="middle">利特尔法则：WIP = 吞吐量 TH × 周期 CT（MIT John Little，1961）</text>
        <text x="358" y="316" font-size="11.5" fill="#3b3a70" text-anchor="middle">稳态系统严格成立，与到达分布、服务时间分布、工艺路线无关——压 WIP 是唯一不加产能就能缩交期的杠杆</text>
        <rect x="695" y="264" width="669" height="70" rx="10" fill="#faece7" stroke="#993c1d" stroke-width="0.9"/>
        <text x="1029" y="291" font-size="13" font-weight="600" fill="#993c1d" text-anchor="middle">断链的典型症状</text>
        <text x="1029" y="316" font-size="11.5" fill="#5f5e5a" text-anchor="middle">只报总周期 → 不知道改哪段；拿平均数承诺 → 一半订单必然迟到</text>
        <rect x="36" y="350" width="1328" height="66" rx="10" fill="#eeedfe" stroke="#5b4ec9" stroke-width="0.9"/>
        <text x="700" y="376" font-size="13" font-weight="600" fill="#26215c" text-anchor="middle">链的起点在客户承诺，终点在每一段的等待——所以要「从交期倒推」</text>
        <text x="700" y="400" font-size="11.5" fill="#3b3a70" text-anchor="middle">承诺日 = 现在 + ∑(各段 LT + 停留) + 缓冲；反过来先把每段做到"自己舒服"再报一个日期，缓冲就只能靠救火</text>
      </svg>
    </div>
    <div class="note"><b>口径先纠正一个混淆：</b><b>提前期（Lead Time）</b>是客户从下单到收货感受到的总时长，含排队与等待；<b>周期时间（Cycle Time）</b>是做完一件活的加工时间；<b>节拍（Takt Time）</b>是客户要求的产出速率。三者不是一回事——加工时间通常只占提前期的一小截，价值流图上那道「加工 / 交付」的缝隙，就是等待、库存与运输。</div>
  </section>

  <!-- 02 时间谱系 -->
  <section class="sec" id="spectrum">
    <div class="sec-h"><span class="no">02</span><h2>时间谱系 · 这条链的数字从哪来</h2><span class="hint">SCOR 的 L1/L2/L3 指标树把总周期拆成可相加的段</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">提前期链的数字不是拍脑袋：<b>SCOR 把 RS.1.1 在 L2 层拆成五段加总，还专门定义了「停留时间」来捕捉步骤之间的等待</b>；制造业侧有 1961 年就证明成立的利特尔法则。下面这张表是全页的口径底板。</p>
    <div class="tbl-wrap">
      <table class="rt">
        <thead><tr><th>层级 / 口径</th><th>定义</th><th>怎么用于这条链</th><th>依据</th></tr></thead>
        <tbody>
          <tr><td><b>RS.1.1 订单履行周期</b></td><td>客户订单履行总时间，响应性属性的旗舰指标</td><td>链的总长；ASCM 建议记分卡每个绩效属性至少有一项指标</td><td>ASCM SCOR DS · RS.1.1</td></tr>
          <tr><td>RS.2.1–2.5 五段</td><td>订购 / 采购 / 转换 / 履约 / 退货周期</td><td><b>加总关系</b>，不是取最长；每段基数不同、可压缩空间不同，所以总周期无法直接排优先级</td><td>SCOR DS L2 分解</td></tr>
          <tr><td>停留时间</td><td>各流程步骤之间的等待时间</td><td>L2/L3 停留累加等于 L1 停留——这是「25 天里到底在等什么」的正式口径</td><td>SCOR DS · Order Fulfillment Idle Time</td></tr>
          <tr><td>RS.3.44 物流订单周期</td><td>客户订单处理 + 码头到入库 + 拣选到发货 + 运输</td><td>把履约段再拆一层，定位仓内等待还是路上</td><td>SCOR DS L3</td></tr>
          <tr><td><b>Lead Time vs Cycle Time</b></td><td>LT = 下单→收货总时长；CT = 单件加工时长</td><td>单步：LT = CT + 等待。两步加工时间相同、等待不同，LT 可以差几倍</td><td>精益 / 价值流通用口径</td></tr>
          <tr><td><b>利特尔法则</b></td><td>WIP = TH × CT，或 CT = WIP ÷ TH</td><td>稳态下严格成立；在制品翻倍，交期就翻倍，产出不变</td><td>John D.C. Little, MIT, 1961</td></tr>
          <tr><td>累计提前期</td><td>从原材料到成品最长的采购 + 生产链路时长</td><td>MRP 倒排的基准；主数据里这个数陈旧，安全库存、在途、加急费全跟着错</td><td>MRP / 供应链计划通用口径</td></tr>
        </tbody>
      </table>
    </div>
    <div class="g3" style="margin-top:12px">
      <div class="icard"><div class="tag">BUS 01</div><h3>12.0 天：跨行业中位数</h3><p>APQC 开放标准基准「客户订单周期时间」，11,874 家企业样本中位数 <b>12.0 天</b>（含周末），口径为从下单到交付的平均周期天数。</p></div>
      <div class="icard"><div class="tag">BUS 02</div><h3>2–4 小时：仓内释放到发货</h3><p>运营良好的电商仓，标准订单从释放到发货 2–4 小时；某 KPI 记分卡基准为接收到发货平均 <b>&lt;6 小时</b>。总周期长不等于仓内慢。</p></div>
      <div class="icard"><div class="tag">BUS 03</div><h3>别只看平均数</h3><p>少数慢订单会严重扭曲平均值。履行指南建议<b>同时监测中位数与 P95</b>——客户感受到的是那条长尾，不是那个被拉高的均值。</p></div>
    </div>
  </section>

  <!-- 03 逐级传导 -->
  <section class="sec" id="chain">
    <div class="sec-h"><span class="no">03</span><h2>逐级传导 · 每个环节被什么卡住</h2><span class="hint">同一条链，每段的等待来源与压缩杠杆都不同</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">提前期不是抽象概念，是一串具体的等待。下面这张表是全页骨架——每一行的「断链代价」都来自 SCOR 指标口径、利特尔法则或公开基准，口径见表后说明。</p>
    <div class="tbl-wrap">
      <table class="rt">
        <thead><tr><th>环节</th><th>时间链怎么起作用</th><th>断链的代价</th></tr></thead>
        <tbody>
          <tr><td><b>Order 承诺</b></td><td>ATP/CTP 在接单时把各段 LT 与可用量算成承诺日；RS.2.1 含客户确认与订单处理</td><td>答得太满 → 后面全靠救火；超承诺直接打穿可靠性（OTIF）</td></tr>
          <tr><td><b>Plan 滚动</b></td><td>计划周期决定需求信号多久刷新一次；长周期 = 误差积累更久才被纠正</td><td>滚动不及时 → 预测误差变大 → 安全库存与加急费同时上升</td></tr>
          <tr><td><b>Source 采购</b></td><td>采购 LT = 下单 → 供应商生产 → 收货；累计 LT 决定 MRP 倒排的起点</td><td>系统值陈旧是最便宜也最见效的修复项；过期数字让安全库存、在途、加急费全错</td></tr>
          <tr><td><b>Transform 生产</b></td><td>CT = WIP ÷ TH；排队、换型、齐套等待都计入转换周期</td><td>在制品越多交期越长；投入超过产线能力的工单只延长周期，不提高产出</td></tr>
          <tr><td><b>Fulfill 履约</b></td><td>仓库订单周期（入库→拣选→发货）+ 运输时间；停留时间夹在每个步骤之间</td><td>只盯运输时长，忽略仓内等待与步骤间停留，改善打不到点上</td></tr>
          <tr><td><b>Return 逆向</b></td><td>授权→返回→检验→处置的时效，计入 RS.2.5 并影响总周期</td><td>退件在路上躺几周 → 残值缩水、现金流占死、客户体验受损</td></tr>
        </tbody>
      </table>
    </div>
    <div class="tip"><b>加总是关键：</b>RS.1.1 的价值不在数值本身，而在<b>被拆成相加的几段</b>。任何一段的改善都会直接反映到总周期上，区别只在各段天数基数与可压缩空间——所以「25 天」这个数本身没有信息量，拆开才有。</div>
  </section>

  <!-- 04 量化账 -->
  <section class="sec" id="number">
    <div class="sec-h"><span class="no">04</span><h2>量化账 · 这条辅线值多少钱</h2><span class="hint">在制品、安全库存、承诺日——三笔账都要算</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">提前期链的效果不是"看起来快"，是能折算成资金和承诺可信度的三笔账。下面是公开口径的量级，跨企业不可直接比较，但足以判断该往哪段投资源。</p>
    <div class="g3">
      <div class="icard"><div class="tag">账 01 · 在制品</div><h3>CT = WIP ÷ TH</h3><p>吞吐 25 件/天、在制 600 件 → 周期 24 天；冻结投产、WIP 降到 250 件 → 周期 <b>10 天</b>，而 30 天累计产出都是 750 件。不减产出，只减在制。</p></div>
      <div class="icard"><div class="tag">账 02 · 安全库存</div><h3>提前期是缓冲的乘数</h3><p>安全库存随提前期及其波动上升。<b>系统里那个陈旧的提前期数字</b>，会同时抬高安全库存、在途量与加急费——所以一号位指南把它列为第一优先修复项。</p></div>
      <div class="icard"><div class="tag">账 03 · 承诺</div><h3>中位数 + P95</h3><p>只看平均交期，长尾订单必然迟到。同时监控中位数与 P95，把「答应的日子守不守得住」（可靠性）放在「多快」（响应性）之前——<b>交付不准时的加速，只是把错误更快送到客户手上</b>。</p></div>
    </div>
    <div class="panel" style="margin-top:12px">
      <h3 style="font-size:15px;font-weight:500;margin:0 0 4px">交期倒推测算器 · 自己算一遍就知道该压哪段</h3>
      <p class="lead" style="margin:2px 0 6px">输入客户给的交期与各段提前期（含等待），看还剩多少缓冲。默认示例：客户要 25 天，五段合计 27 天——<b>答案是负缓冲，承诺从一开始就不成立</b>。再调各段数字，看压哪一段最划算。</p>
      <div class="calc-wrap">
        <div class="calcpane">
          <label>客户要求交期（天）</label><input id="lt-promise" type="number" value="25" min="1" max="365" step="1">
          <div class="hintline">订单接单日到客户收货日</div>
          <label>订购 RS.2.1（天）</label><input id="lt-o" type="number" value="2" min="0" max="180" step="0.5">
          <label>采购 RS.2.2（天）</label><input id="lt-s" type="number" value="12" min="0" max="180" step="0.5">
          <label>转换 RS.2.3（天）</label><input id="lt-t" type="number" value="6" min="0" max="180" step="0.5">
          <label>履约 RS.2.4（天）</label><input id="lt-f" type="number" value="4" min="0" max="180" step="0.5">
          <label>退货 RS.2.5（天，通常计 0）</label><input id="lt-r" type="number" value="3" min="0" max="180" step="0.5">
          <div class="btnrow">
            <button data-preset="25,2,12,6,4,3">默认：超承诺</button>
            <button data-preset="30,2,12,6,4,3">放宽到 30 天</button>
            <button data-preset="25,1,8,5,3,3">压缩采购+转换</button>
            <button data-preset="12,0.25,3,2,1,0">电商仓节奏</button>
          </div>
          <div class="btnrow"><button class="btn-primary" id="lt-calc">算一遍 →</button></div>
        </div>
        <div class="resultpane">
          <div class="tbl-wrap">
            <table class="mt">
              <thead><tr><th>段</th><th>天数</th><th>占总周期</th></tr></thead>
              <tbody id="lt-out"><tr><td colspan="3">点「算一遍」看结果</td></tr></tbody>
            </table>
          </div>
          <div class="rulebox" id="lt-verdict">默认示例：五段合计 27 天 &gt; 客户要的 25 天，缓冲 −2 天。切换预设看压缩哪一段最有效。</div>
        </div>
      </div>
    </div>
  </section>

  <!-- 05 设计考虑点 -->
  <section class="sec" id="design">
    <div class="sec-h"><span class="no">05</span><h2>设计考虑点 · 五条守纪律</h2><span class="hint">从交期倒推，比从各段自己舒服开始更省事</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="panel">
      <div class="step"><div class="sn">01</div><div class="sb"><b>先把总周期拆开，再谈提速。</b>「25 天」没有信息量；拆成 RS.2.1–2.5 五段加总，再拆每段的停留时间，才能回答「该改哪一段」。总周期指标只有被拆成相加的几段才可用。</div></div>
      <div class="step"><div class="sn">02</div><div class="sb"><b>承诺日倒推，不从产能正推。</b>先定客户要的日期，再倒推各段时间预算与缓冲；反过来先把每段做到"自己舒服"再报日期，最后只能靠加急和救火兑现。</div></div>
      <div class="step"><div class="sn">03</div><div class="sb"><b>压 WIP，不是加产能。</b>利特尔法则说 CT = WIP ÷ TH：产能定死后，缩短交期的唯一杠杆是在制品。投入超过产线处理能力的工单只会延长周期，不提高产出。</div></div>
      <div class="step"><div class="sn">04</div><div class="sb"><b>先修系统里那个陈旧的提前期。</b>用实际收货记录重算采购提前期（收货−下单取均值），别用合同交期。这是最便宜、收益最大的修复——安全库存、在途、加急费全是从一个过期数字算出来的。</div></div>
      <div class="step"><div class="sn">05</div><div class="sb"><b>同时看中位数与 P95，可靠性先于响应性。</b>少数慢订单会扭曲平均值；交付不准时的加速只是把错误更快送到客户手上。先把答应的日子守住，再提速。</div></div>
    </div>
    <div class="note"><b>适用边界：</b>利特尔法则要求系统稳态（平均输入≈平均输出）。产能爬坡、订单骤变、停线期不适用；尾端延迟要排队模型而非均值公式。APQC 12 天是跨行业中位数，汽车、半导体、电商仓差异极大，只可作锚点不可作目标。</div>
  </section>

  <!-- 06 跑偏 -->
  <section class="sec" id="pitfalls">
    <div class="sec-h"><span class="no">06</span><h2>跑偏案例 · 提前期链上的四种常见错法</h2><span class="hint">每种错法都能在经营分析会上找到原话</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="g2">
      <div class="icard"><div class="tag">错法 01</div><h3>拿平均数承诺交期</h3><p>「我们平均 25 天」——长尾订单被均值抹平，一半客户必然迟到。<b>教训：</b>同时看中位数与 P95，承诺按 P95 的能力给，不按平均值给。</p></div>
      <div class="icard"><div class="tag">错法 02</div><h3>把加工时间当提前期</h3><p>「这道工序 3 分钟，所以三天肯定交得完」——忽略了排队、齐套、等待与运输。<b>教训：</b>提前期含等待，周期时间才只算加工；画价值流图看那道缝隙。</p></div>
      <div class="icard"><div class="tag">错法 03</div><h3>各段各自优化，没人管总长</h3><p>采购压价换长交期、生产追求批量效率、仓库压库存——每段都局部最优，总周期却失控。<b>教训：</b>RS.1.1 是加总指标，必须用总周期倒推各段预算。</p></div>
      <div class="icard"><div class="tag">错法 04</div><h3>用 ERP 里那个没更新过的提前期</h3><p>系统值三年没改，实际收货早缩短了，安全库存还按老数算，资金白压；或反过来实际变长了，计划永远缺料。<b>教训：</b>提前期是主数据，要定期用实际收货记录重算。</p></div>
    </div>
  </section>

  <!-- 07 接站内 -->
  <section class="sec" id="link">
    <div class="sec-h"><span class="no">07</span><h2>接站内 · 和六页怎么串</h2><span class="hint">这条辅线本身不单独成立，要回到各页看具体动作</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="g2">
      <div class="icard"><div class="tag">Order · 页面一</div><h3><a href="/scm/order/management/">订单承诺与排程</a></h3><p>ATP/CTP 是承诺端的动作；本页给承诺端补上「各段时间从哪来、缓冲怎么算」。</p></div>
      <div class="icard"><div class="tag">Plan · 页面一</div><h3><a href="/scm/plan/forecast-inventory/">预测、计划与库存</a></h3><p>提前期是安全库存的输入；滚动周期决定误差多久被纠正一次。</p></div>
      <div class="icard"><div class="tag">Source · 页面一</div><h3><a href="/scm/source/sourcing/">采购与供应商</a></h3><p>采购 LT 的定义、TCO 账与本页的 RS.2.2 对应；提前期系统值要回到主数据治理。</p></div>
      <div class="icard"><div class="tag">Transform · 页面一</div><h3><a href="/scm/transform/mps-mrp/">MPS / MRP 落地</a></h3><p>累计提前期是 MRP 倒排的基准；三区（冻结/柔性/规划）划分依据是改动代价，不是距今天数。</p></div>
      <div class="icard"><div class="tag">制造侧 · CT 基础</div><h3>节拍 / 工时 / OEE</h3><p><a href="/takt-capacity/">节拍与产能</a> · <a href="/standard-time/">标准工时</a> · <a href="/oee-metrics/">OEE</a>：工位级的 CT、节拍、稼动率是本页「转换 RS.2.3」的微观基础——本页负责把它们串成链条级。</p></div>
      <div class="icard"><div class="tag">主线树</div><h3><a href="/scm/">SCOR 主线总览 ↑</a></h3><p>回到 Order 树看本页位置；提前期链标为横切辅线，不占新的 SCOR 流程编号。</p></div>
    </div>
  </section>

  <!-- 08 口径与来源 -->
  <details class="srcfold sec" id="source">
    <summary class="sec-h"><span class="no">08</span><h2>口径与来源</h2><span class="hint">点击展开 · 标准条文与数据口径</span></summary>
    <div class="panel" style="font-size:12.5px;line-height:1.75">
      <p style="margin:0 0 10px"><b style="color:var(--teal)">标准与指标（可硬引）：</b>ASCM SCOR DS 开放获取库 RS.1.1 Order Fulfillment Cycle Time（响应性旗舰指标）、RS.2.1–2.5 五段加总结构、Order Fulfillment Idle Time（停留时间）定义、RS.3.44 当前物流订单周期；SCOR DS 绩效属性中可靠性（RL）与响应性（RS）的先后关系。</p>
      <p style="margin:0 0 10px"><b style="color:var(--teal)">方法与定律：</b>John D.C. Little, 1961, MIT Sloan, Little's Law：L = λW，制造业写法 WIP = TH × CT，稳态系统严格成立，不依赖到达/服务时间分布。价值流图（VSM）中加工时间与交付周期的口径区分（Lead Time = Cycle Time + 等待）。</p>
      <p style="margin:0"><b style="color:var(--teal)">基准数据口径：</b>APQC 开放标准基准「客户订单周期时间（天）」，11,874 家企业跨行业样本中位数 12.0 天（含周末）；仓库层面实践者目标（标准订单释放到发货 2–4 小时、接收到发货均值 &lt;6 小时）来自公开 KPI 记分卡与仓储研究，属实践目标而非行业基准。测算器为教学用的简化加总模型，不含并行段、概率分布与资源约束。</p>
    </div>
  </details>
'''

LT_JS = '''(function(){
 var $=function(id){return document.getElementById(id)};
 var calc=$('lt-calc'); if(!calc) return;
 function run(){
  var p=+$('lt-promise').value||0;
  var segs=[['订购 RS.2.1',+$('lt-o').value||0],['采购 RS.2.2',+$('lt-s').value||0],['转换 RS.2.3',+$('lt-t').value||0],['履约 RS.2.4',+$('lt-f').value||0],['退货 RS.2.5',+$('lt-r').value||0]];
  var total=segs.reduce(function(s,x){return s+x[1]},0);
  $('lt-out').innerHTML=segs.map(function(x){
    var pct=total? (x[1]/total*100).toFixed(0):'0';
    return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+pct+'%</td></tr>';
  }).join('')+'<tr><td><b>合计</b></td><td><b>'+total+'</b></td><td>100%</td></tr>';
  var buf=p-total, largest=segs.slice().sort(function(a,b){return b[1]-a[1]})[0];
  $('lt-verdict').innerHTML='客户要 <b>'+p+'</b> 天，五段合计 <b>'+total+'</b> 天 → 缓冲 <b>'+buf+'</b> 天。'+
   (buf<0?'这是<b>负缓冲</b>：承诺从一开始就不成立，只能靠加急救火。':(buf<3?'缓冲不足 3 天，任何一段波动都会打穿承诺。':'缓冲充足，可考虑用更短交期换竞争力。'))+
   ' 当前最长段是 <b>'+largest[0]+'</b>（'+largest[1]+' 天，占 '+(total?(largest[1]/total*100).toFixed(0):0)+'%）；在产能不变时，压缩它比压别的段更有效。';
 }
 calc.addEventListener('click',run);
 document.querySelectorAll('[data-preset]').forEach(function(b){
   b.addEventListener('click',function(){
     var v=this.getAttribute('data-preset').split(',');
     ['lt-promise','lt-o','lt-s','lt-t','lt-f','lt-r'].forEach(function(id,i){$(id).value=v[i]});
     run();
   });
 });
 run();
})();'''

make('scm/order/lead-time/index.html',
     '提前期链 · 从客户交期倒推到每一段等待 — Aegis Delve',
     '/scm/order/lead-time/',
     '供应链 · Order 订购 · 横切辅线',
     '提前期链 · <em>从客户交期倒推到每一段等待</em>',
     '一句「交期 25 天」抹掉了等待、排队、在途和确认——它们对应四种完全不同的改法。这条辅线把总周期拆成 SCOR 五段加总，用利特尔法则把在制品和交期连起来：加工只占一小截，等待才是大头。',
     LT_NAV, LT_SECTIONS, LT_JS, 'order-p2',
     '提前期链 · Order 订购横切辅线 ｜ Aegis Delve ｜ 数据口径以 SCOR 指标定义与公开基准为准')

# ============================================================
# 页面二：质量成本链
# ============================================================
QC_NAV = [('position','定位'),('spectrum','质量谱系'),('chain','逐级传导'),('number','量化账'),('design','设计考虑点'),('pitfalls','跑偏'),('link','接站内'),('source','口径')]

QC_SECTIONS = '''
  <!-- 01 定位 -->
  <section class="sec" id="position">
    <div class="sec-h"><span class="no">01</span><h2>定位 · 一条贯穿四段作业的成本链</h2><span class="hint">SCOR 主线画流程，质量成本链画代价</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">SCOR 按 Plan / Order / Source / Transform / Fulfill / Return 组织"谁在做什么"。但还有一类问题横切其中——<b>同一个缺陷，在供应商那里发现花 1 块，在产线上发现花 10 块，流到客户手里花 100 块。</b> 这条成本不出现在流程图里，却决定了每一步的返工、报废、停线、退货与索赔。本页就是这条辅线：主挂 Orchestrate（统筹层质量与绩效），向下接到 Source / Transform / Fulfill / Return 四段。</p>
    <div class="panel">
      <svg class="mapsvg" viewBox="0 0 1400 430" role="img" aria-label="质量成本链逐级放大总图：缺陷在四个阶段被发现的代价差">
        <rect x="0" y="0" width="1400" height="430" fill="#ffffff"/>
        <text x="36" y="42" font-size="15" font-weight="600" fill="#183e3b">一条链、四个发现点：同一个缺陷，越晚被发现代价越大</text>
        <rect x="36" y="72" width="1328" height="58" rx="10" fill="#f1efe8" stroke="#5f5e5a" stroke-width="0.9"/>
        <text x="700" y="99" font-size="13" font-weight="600" fill="#5f5e5a" text-anchor="middle">PAF 四类：预防 / 鉴定 / 内部失败 / 外部失败 —— 按「问题发生前 / 发生后」划一条线</text>
        <text x="700" y="119" font-size="11.5" fill="#88938a" text-anchor="middle">钱早就花出去了，区别只在花在预防还是花在失败；后两类常分散在不同部门账上，没人加总</text>
        <rect x="36" y="150" width="310" height="92" rx="10" fill="#eaf3de" stroke="#3b6d11" stroke-width="0.9"/>
        <text x="191" y="178" font-size="13" font-weight="600" fill="#3b6d11" text-anchor="middle">① 源头预防 · 1 元</text>
        <text x="191" y="203" font-size="11.5" fill="#5f5e5a" text-anchor="middle">设计防错 · 工艺评审 · 供应商评估</text>
        <text x="191" y="226" font-size="11" fill="#88938a" text-anchor="middle">Source / Transform 早期：最便宜的一块</text>
        <rect x="360" y="150" width="310" height="92" rx="10" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/>
        <text x="515" y="178" font-size="13" font-weight="600" fill="#007d7b" text-anchor="middle">② 过程发现 · 10 元</text>
        <text x="515" y="203" font-size="11.5" fill="#5f5e5a" text-anchor="middle">来料检验 · 过程巡检 · 首件确认</text>
        <text x="515" y="226" font-size="11" fill="#88938a" text-anchor="middle">问题照样发生，只是被筛出来</text>
        <rect x="684" y="150" width="310" height="92" rx="10" fill="#faeeda" stroke="#854f0b" stroke-width="0.9"/>
        <text x="839" y="178" font-size="13" font-weight="600" fill="#854f0b" text-anchor="middle">③ 出厂前失败 · 100 元级</text>
        <text x="839" y="203" font-size="11.5" fill="#5f5e5a" text-anchor="middle">返工 · 报废 · 停线 · 紧急空运</text>
        <text x="839" y="226" font-size="11" fill="#88938a" text-anchor="middle">分散记在制造成本、运费、人工里</text>
        <rect x="1008" y="150" width="356" height="92" rx="10" fill="#faece7" stroke="#993c1d" stroke-width="0.9"/>
        <text x="1186" y="178" font-size="13" font-weight="600" fill="#993c1d" text-anchor="middle">④ 客户端失败 · 最贵</text>
        <text x="1186" y="203" font-size="11.5" fill="#5f5e5a" text-anchor="middle">退货 · 索赔 · 召回 · 客户流失 · 品牌损伤</text>
        <text x="1186" y="226" font-size="11" fill="#88938a" text-anchor="middle">召回半径取决于批次谱系与追溯粒度</text>
        <path d="M391 196 L405 196" stroke="#88938a" stroke-width="1.4" marker-end="url(#qar)"/>
        <path d="M715 196 L729 196" stroke="#88938a" stroke-width="1.4" marker-end="url(#qar)"/>
        <path d="M1039 196 L1053 196" stroke="#88938a" stroke-width="1.4" marker-end="url(#qar)"/>
        <rect x="36" y="262" width="645" height="72" rx="10" fill="#faeeda" stroke="#854f0b" stroke-width="0.9"/>
        <text x="358" y="289" font-size="13" font-weight="600" fill="#854f0b" text-anchor="middle">1 : 10 : 100 —— 方向可信，数字是量级示意</text>
        <text x="358" y="314" font-size="11.5" fill="#5f5e5a" text-anchor="middle">framing 出自 Labovitz &amp; Chang 1992；实测支撑是 Boehm 1976/81 的 1:5～1:200 区间，不能当精算公式</text>
        <rect x="695" y="262" width="669" height="72" rx="10" fill="#eeedfe" stroke="#5b4ec9" stroke-width="0.9"/>
        <text x="1029" y="289" font-size="13" font-weight="600" fill="#26215c" text-anchor="middle">RTY = ∏ FPY —— 缺陷在长流程里指数级累积</text>
        <text x="1029" y="314" font-size="11.5" fill="#3b3a70" text-anchor="middle">每道 0.99：10 道 → 0.91；50 道 → 0.60；1000 个零件各 0.99 → 整机无故障仅 0.00004</text>
        <rect x="36" y="354" width="1328" height="62" rx="10" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/>
        <text x="700" y="380" font-size="13" font-weight="600" fill="#007d7b" text-anchor="middle">链的起点在设计，终点在客户手里——所以要「从客户端倒推」</text>
        <text x="700" y="403" font-size="11.5" fill="#155e5c" text-anchor="middle">先定客户质量要求与过程能力（Cpk≥1.33），再定来料标准与检验点；把钱往预防端挪，不是出货前加检验</text>
        <defs><marker id="qar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#88938a"/></marker></defs>
      </svg>
    </div>
    <div class="note"><b>口径先纠正一个误用：</b>1:10:100 最常被误读成「多加检验就便宜」。它说的是<b>问题越早处理代价越小，而最早的处理方式是让问题不发生</b>——把防错做进工装和流程。多加几道检验是下游动作，问题照样发生，只是被筛出来，该花的成本照样花。另外这三个数是<b>量级示意，不是测量结果</b>；拿它去算「投 1 省 100」的 ROI，方向对、数字经不起推敲。</div>
  </section>

  <!-- 02 质量谱系 -->
  <section class="sec" id="spectrum">
    <div class="sec-h"><span class="no">02</span><h2>质量谱系 · 这条链的数字从哪来</h2><span class="hint">ASQ 的 PAF 四类 + 六西格玛的直通率体系</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">质量成本链的数字有两套体系：<b>一套管钱（PAF 四类），一套管率（FPY / RTY / PPM / Cpk）</b>。前者告诉你钱花在哪，后者告诉你缺陷在哪一层累积。两套叠加才是完整的一条链。</p>
    <div class="tbl-wrap">
      <table class="rt">
        <thead><tr><th>层级 / 口径</th><th>定义</th><th>怎么用于这条链</th><th>依据</th></tr></thead>
        <tbody>
          <tr><td><b>预防成本</b></td><td>为不让问题发生花的钱：工艺评审、培训、防错、供应商评估、首件确认</td><td>最便宜的一块，杠杆最高；向北美企业只占很小比例</td><td>ASQ · PAF 四类</td></tr>
          <tr><td>鉴定成本</td><td>为发现问题花的钱：来料检验、过程巡检、成品测试、量具校准</td><td>企业通常只看得见这块（检验员工资是明账）；规模是质量等级的<b>反指标</b></td><td>ASQ · PAF 四类</td></tr>
          <tr><td><b>内部失败成本</b></td><td>出厂前发现问题的损失：返工、报废、停机、重检、加班、紧急补料</td><td>分散记在制造成本 / 运费 / 人工里，没人加总</td><td>ASQ · PAF 四类</td></tr>
          <tr><td><b>外部失败成本</b></td><td>出厂后才发现：退货、索赔、售后、召回、客户流失、声誉损伤</td><td>代价最高；客户流失最难量化却往往最大</td><td>ASQ · PAF 四类</td></tr>
          <tr><td>FPY 一次通过率</td><td>一次做对、不经返工就通过某工序的比例</td><td>返工后合格仍计失败——揭示过程能力，不被终检合格率掩盖</td><td>精益 / 六西格玛</td></tr>
          <tr><td><b>RTY 直通率</b></td><td><b>RTY = FPY₁ × FPY₂ × … × FPYₙ</b></td><td>长流程里缺陷指数级累积；每道 0.99 × 10 道 = 0.91，× 50 道 = 0.60</td><td>六西格玛标准口径</td></tr>
          <tr><td>Cpk 过程能力指数</td><td>过程满足规格要求的能力，汽车行业常要求 ≥1.33</td><td>从客户端质量要求倒推过程能力，再倒推来料标准</td><td>IATF 16949 / 六西格玛</td></tr>
          <tr><td>COPQ 质量成本</td><td>四类 PAF 之和，常以占销售额比例表达</td><td>ASQ 公开资料经验区间：<b>10–20% 销售额</b>（非精确值，行业差异大）</td><td>ASQ 公开资料</td></tr>
        </tbody>
      </table>
    </div>
    <div class="g3" style="margin-top:12px">
      <div class="icard"><div class="tag">BUS 01</div><h3>0.99⁵⁰ ≈ 0.60</h3><p>50 个零件各 1% 次品率，整机一次合格概率只有 <b>60%</b>——100 台里 40 台要返工。1000 个零件各 0.99，整机无故障仅 0.00004。这是「1% 文化」的真相。</p></div>
      <div class="icard"><div class="tag">BUS 02</div><h3>终检合格率是危险的掩盖</h3><p>FPY 揭示过程能力，终检合格率只揭示结果。<b>返工后合格在终检里算合格，在 FPY 里算失败</b>——低 FPY 意味着存在一个靠返工撑起来的「隐性工厂」。</p></div>
      <div class="icard"><div class="tag">BUS 03</div><h3>检验规模是反指标</h3><p>来料检验人力越大，说明对供应商质量系统的信任越低、历史质量记录越差。<b>检验本身不产生价值</b>，它只告诉你这批料有没有问题。</p></div>
    </div>
  </section>

  <!-- 03 逐级传导 -->
  <section class="sec" id="chain">
    <div class="sec-h"><span class="no">03</span><h2>逐级传导 · 每个环节被什么卡住</h2><span class="hint">同一个缺陷，在不同环节被发现，代价差几个量级</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">质量成本不是抽象概念，是一串具体的损失。下面这张表是全页骨架——每一行的「断链代价」都来自 PAF 分类、行业经验或公开案例，口径见表后说明。</p>
    <div class="tbl-wrap">
      <table class="rt">
        <thead><tr><th>环节</th><th>质量链怎么起作用</th><th>断链的代价</th></tr></thead>
        <tbody>
          <tr><td><b>Source 来料</b></td><td>供应商评估、首件确认（PPAP/FAI）是预防；来料检验是鉴定；来料不良的分拣、停线、紧急空运是内部失败</td><td>来料不良流入产线 → 停线待料 + 紧急空运溢价 + 交期延误叠加</td></tr>
          <tr><td><b>Transform 过程</b></td><td>每道工序 FPY 连乘成 RTY；Cpk&lt;1.33 时首效系统性下滑；返工后合格仍计 FPY 失败</td><td>每道 0.99、50 道 → 整机一次合格仅 60%；隐性工厂靠返工撑产出</td></tr>
          <tr><td><b>Fulfill 装运</b></td><td>包装与装载质量决定运输破损；错拣、漏拣、单证错误都计入外部失败前哨</td><td>破损在客户端才暴露 → 退货运费 + 索赔 + 下次订单流失</td></tr>
          <tr><td><b>Return 召回</b></td><td>批次谱系与追溯粒度决定召回半径；退件检验与处置是外部失败成本的兑现</td><td>追溯粒度粗 → 小缺陷扩成大召回（460 万辆螺丝召回是极端案例）</td></tr>
          <tr><td><b>Plan 目标</b></td><td>质量目标要拆成各段 FPY 与 Cpk 预算，从客户端倒推，而不是平均分配合格率</td><td>只给总目标不拆段 → 各段都「差不多合格」，乘起来一塌糊涂</td></tr>
        </tbody>
      </table>
    </div>
    <div class="tip"><b>三处误用要避开：</b>① 把 1:10:100 当精确值做 ROI 精算；② 把「预防便宜」听成「检验便宜」——多加检验不消除问题，只是筛出来；③ 引用时张冠李戴——严谨说法是 Labovitz &amp; Chang 提出 framing、Boehm 提供实测曲线，IBM SSI 那组数文档薄弱。<b>方向可信，数字是量级。</b></div>
  </section>

  <!-- 04 量化账 -->
  <section class="sec" id="number">
    <div class="sec-h"><span class="no">04</span><h2>量化账 · 这条辅线值多少钱</h2><span class="hint">COPQ、直通率、召回半径——三笔账都要算</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">质量成本链的效果不是"质量部门的事"，是能折算成销售额百分比和三包支出的账。下面是公开口径的量级，跨企业不可直接比较，但足以判断该把钱往哪端挪。</p>
    <div class="g3">
      <div class="icard"><div class="tag">账 01 · COPQ</div><h3>占销售额 10–20%</h3><p>ASQ 公开资料经验区间：不少企业质量成本加起来占销售额 <b>10–20%</b>。问题是后两类（内部/外部失败）分散在不同部门账上，账上永远看不到全貌。</p></div>
      <div class="icard"><div class="tag">账 02 · 直通率</div><h3>0.99⁵⁰ ≈ 60%</h3><p>每道工序 99% 一次合格，50 道工序的整机直通率只剩 <b>60%</b>；每道工序 95%，10 道就掉到 59.8%。长流程对单工序良率极其敏感。</p></div>
      <div class="icard"><div class="tag">账 03 · 发现时机</div><h3>1 → 10 → 100</h3><p>缺陷在晶圆测试筛除只需几分钱；流到客户现场，退货、物流、故障分析、更换、声誉损失层层叠加，代价可到 <b>万倍</b>（半导体行业口径）。</p></div>
    </div>
    <div class="panel" style="margin-top:12px">
      <h3 style="font-size:15px;font-weight:500;margin:0 0 4px">直通率测算器 · 自己算一遍就知道 1% 有多贵</h3>
      <p class="lead" style="margin:2px 0 6px">输入工序数与单工序 FPY，看连乘后的整机直通率。默认示例：50 道工序、每道 99%，整机直通率只有 60.4%——<b>每 100 台有近 40 台要返工</b>。这就是「看起来每道都合格」的真相。</p>
      <div class="calc-wrap">
        <div class="calcpane">
          <label>工序数 n</label><input id="qc-n" type="number" value="50" min="1" max="2000" step="1">
          <label>单工序 FPY（%）</label><input id="qc-fpy" type="number" value="99" min="1" max="100" step="0.1">
          <div class="hintline">汽车整车 50–100 道工序；电子装配可达数百</div>
          <div class="btnrow">
            <button data-preset="10,99">10 道 × 99%</button>
            <button data-preset="50,99">50 道 × 99%</button>
            <button data-preset="1000,99">1000 零件 × 99%</button>
            <button data-preset="50,99.9">50 道 × 99.9%</button>
            <button data-preset="10,95">10 道 × 95%</button>
          </div>
          <div class="btnrow"><button class="btn-primary" id="qc-calc">算直通率 →</button></div>
        </div>
        <div class="resultpane">
          <div class="tbl-wrap">
            <table class="mt">
              <thead><tr><th>指标</th><th>数值</th></tr></thead>
              <tbody id="qc-out"><tr><td colspan="2">点「算直通率」看结果</td></tr></tbody>
            </table>
          </div>
          <div class="rulebox" id="qc-verdict">默认：50 道 × 99% → RTY ≈ 60.4%，意味着 100 台里有近 40 台需要返工才能出货。切到「50 道 × 99.9%」，看单工序 improvement 一个数量级、整机直通率跳到多少。</div>
        </div>
      </div>
    </div>
  </section>

  <!-- 05 设计考虑点 -->
  <section class="sec" id="design">
    <div class="sec-h"><span class="no">05</span><h2>设计考虑点 · 五条守纪律</h2><span class="hint">从客户端倒推，比从终检开始救火更省事</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="panel">
      <div class="step"><div class="sn">01</div><div class="sb"><b>钱往预防端挪，不是出货前加检验。</b>1:10:100 说的是问题越早处理代价越小，最早的处理方式是让问题不发生——把防错做进工装和流程。多加检验是下游动作，问题照样发生，该花的成本照样花。</div></div>
      <div class="step"><div class="sn">02</div><div class="sb"><b>算 RTY，不算终检合格率。</b>终检合格率把返工后的合格算成合格，掩盖了隐性工厂。FPY 揭示过程能力；<b>RTY = ∏FPY</b> 才反映长流程的真实一次通过水平。</div></div>
      <div class="step"><div class="sn">03</div><div class="sb"><b>从客户端质量要求倒推过程能力与来料标准。</b>先定终端质量目标与 Cpk（汽车常要求 ≥1.33），再拆各段 FPY 预算，最后定来料检验强度——不是平均分配合格率，更不是「各段差不多就行」。</div></div>
      <div class="step"><div class="sn">04</div><div class="sb"><b>把 COPQ 归集到一处，否则账上永远看不到全貌。</b>返工记在制造成本、紧急空运记在运费、退货记在销售费用、索赔记在服务费——没人加总，决策时看到的永远只是采购报价和检验员工资。</div></div>
      <div class="step"><div class="sn">05</div><div class="sb"><b>检验规模当反指标看，召回半径当设计输入。</b>来料检验越大，说明对供应商质量系统越不信任；批次谱系与追溯粒度决定召回半径——小缺陷不该扩成大召回，这是 Source 与 Return 两端共同的设计约束。</div></div>
    </div>
    <div class="note"><b>适用边界：</b>1:10:100 与 10–20% COPQ 是经验区间，行业差异极大（食品加工缺陷等不到客户手里就先坏在库里，倍数可能只有几倍）。用它判断方向、排优先级可以，用它做精确 ROI、向老板要预算要落回自己厂里的实测数据。</div>
  </section>

  <!-- 06 跑偏 -->
  <section class="sec" id="pitfalls">
    <div class="sec-h"><span class="no">06</span><h2>跑偏案例 · 质量链上的四种常见错法</h2><span class="hint">每种错法都能在车间和财务报表里找到实物</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="g2">
      <div class="icard"><div class="tag">错法 01</div><h3>出货前加检验当质量改善</h3><p>问题一多就加检验、加人、加流程，钱花出去了，问题照旧。<b>教训：</b>检验只筛不改；钱要花在让问题不发生的预防端。</p></div>
      <div class="icard"><div class="tag">错法 02</div><h3>拿终检合格率当质量水平</h3><p>终检 98% 看起来不错，FPY 可能只有 85%——13 个点是靠返工撑出来的。<b>教训：</b>看 FPY / RTY，才看得到隐性工厂。</p></div>
      <div class="icard"><div class="tag">错法 03</div><h3>拿 1:10:100 算精确回报</h3><p>「投 1 块省 100 块」去向老板要预算，方向没错，数字经不起推敲。<b>教训：</b>那是量级示意不是测量值，真实倍数要看自己厂里的数据；Boehm 实测区间是 1:5～1:200。</p></div>
      <div class="icard"><div class="tag">错法 04</div><h3>批次谱系太粗，小缺陷变大召回</h3><p>追溯只到批次不到单件，一个零件问题就要召回整批甚至全系。<b>教训：</b>召回半径是设计出来的——追溯粒度要在 Source 和 Transform 两端就定下来。</p></div>
    </div>
  </section>

  <!-- 07 接站内 -->
  <section class="sec" id="link">
    <div class="sec-h"><span class="no">07</span><h2>接站内 · 和五页怎么串</h2><span class="hint">这条辅线本身不单独成立，要回到各页看具体动作</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="g2">
      <div class="icard"><div class="tag">Source · 页面一</div><h3><a href="/scm/source/sourcing/">采购与供应商</a></h3><p>来料检验费是鉴定成本，源头把控是预防成本——前者永远便宜于后者；供应商评估与首件确认在本页。</p></div>
      <div class="icard"><div class="tag">Return · 页面一</div><h3><a href="/scm/return/reverse/">逆向物流</a></h3><p>退货五步与净回收价值是外部失败成本的兑现；批次谱系决定召回半径。</p></div>
      <div class="icard"><div class="tag">Orchestrate · 页面一</div><h3><a href="/scm/orchestrate/performance/">绩效度量</a></h3><p>COPQ 属于成本类指标；质量成本要拆到 L2/L3 才能从症状走到根因。</p></div>
      <div class="icard"><div class="tag">整车验证（跨分类）</div><h3><a href="/vehicle-validation/">整车验证</a></h3><p>「问题在哪一层被发现，代价差几个量级」的实物证据；本页给那条规律配上成本账。</p></div>
      <div class="icard"><div class="tag">制造侧 · 产线实证</div><h3>产线实证</h3><p><a href="/engine-plant/">内燃机产线</a> · <a href="/motor-production/">电机产线</a>：工位 FPY、返工堆积、停线待料是质量成本链在车间里的落点。</p></div>
      <div class="icard"><div class="tag">主线树</div><h3><a href="/scm/">SCOR 主线总览 ↑</a></h3><p>回到 Orchestrate 树看本页位置；质量成本链标为横切辅线，不占新的 SCOR 流程编号。</p></div>
    </div>
  </section>

  <!-- 08 口径与来源 -->
  <details class="srcfold sec" id="source">
    <summary class="sec-h"><span class="no">08</span><h2>口径与来源</h2><span class="hint">点击展开 · 标准条文与数据口径</span></summary>
    <div class="panel" style="font-size:12.5px;line-height:1.75">
      <p style="margin:0 0 10px"><b style="color:var(--teal)">分类与体系（可硬引）：</b>ASQ（美国质量学会）质量成本 PAF 四类——预防 / 鉴定 / 内部失败 / 外部失败；六西格玛 FPY / RTY / DPU / DPO / DPMO / PPM 体系；IATF 16949 汽车行业过程能力要求（Cpk ≥ 1.33 常用口径）。</p>
      <p style="margin:0 0 10px"><b style="color:var(--teal)">1-10-100 的出处（诚实标注）：</b>framing 出自 George Labovitz &amp; Yu Sang Chang with Victor Rosansky, <i>Making Quality Work</i>, Harper Business, 1992；有实测数据支撑的是 Barry Boehm 1976/1981 cost-of-change 曲线（各阶段 1:5～1:200）；常被引用的 IBM Systems Sciences Institute 数字「广泛流传但文档薄弱」。三者方向一致，但只有 Boehm 的工作带实测数据。</p>
      <p style="margin:0"><b style="color:var(--teal)">数据口径：</b>「质量成本占销售额 10–20%」是 ASQ 公开资料的行业经验区间，非精确值；RTY = ∏FPY 为连乘口径，0.99ⁿ 系列为公开教材算例；召回半径案例（460 万辆螺丝召回）来自 2026-10 NHTSA 公开数据，见站内四化调研报告。测算器为纯连乘教学模型，不含返工再投入、检验逃逸率与批量分层。</p>
    </div>
  </details>
'''

QC_JS = '''(function(){
 var $=function(id){return document.getElementById(id)};
 var calc=$('qc-calc'); if(!calc) return;
 function run(){
  var n=+$('qc-n').value||0, f=+$('qc-fpy').value||0;
  if(n<=0||f<=0||f>100){$('qc-out').innerHTML='<tr><td colspan="2">请输入有效值</td></tr>';return;}
  var q=f/100, rty=Math.pow(q,n), d=(1-rty)*100;
  $('qc-out').innerHTML=
   '<tr><td>工序数 n</td><td>'+n+'</td></tr>'+
   '<tr><td>单工序 FPY</td><td>'+f+'%</td></tr>'+
   '<tr><td><b>整机 RTY</b></td><td class="'+(rty<0.7?'warn':(rty>0.95?'hit':''))+'"><b>'+(rty*100).toFixed(2)+'%</b></td></tr>'+
   '<tr><td>需返工比例</td><td>'+d.toFixed(2)+'%</td></tr>'+
   '<tr><td>每 100 台需返工</td><td>'+(d*0.01*100).toFixed(1)+' 台</td></tr>';
  $('qc-verdict').innerHTML='<b>'+n+'</b> 道工序、每道 <b>'+f+'%</b> FPY → 整机直通率 <b>'+(rty*100).toFixed(2)+'%</b>，每 100 台约 <b>'+(d*0.01*100).toFixed(1)+'</b> 台要返工。'+
   (rty<0.7?'<b>隐性工厂已经形成</b>：终检合格率会被返工撑得很漂亮，但过程能力很差。':(rty>0.95?'一次通过水平健康，继续保持防错投入。':'有改进空间：把 FPY 提高 0.1 个百分点，比在终检多加一道人有效得多。'));
 }
 calc.addEventListener('click',run);
 document.querySelectorAll('[data-preset]').forEach(function(b){
   b.addEventListener('click',function(){
     var v=this.getAttribute('data-preset').split(',');
     $('qc-n').value=v[0];$('qc-fpy').value=v[1];run();
   });
 });
 run();
})();'''

make('scm/orchestrate/quality-cost/index.html',
     '质量成本链 · 缺陷在哪被发现，代价差几个量级 — Aegis Delve',
     '/scm/orchestrate/quality-cost/',
     '供应链 · Orchestrate 统筹 · 横切辅线',
     '质量成本链 · <em>缺陷在哪被发现，代价差几个量级</em>',
     '同一个缺陷，在供应商那里发现花 1 块，在产线上发现花 10 块，流到客户手里花 100 块。这条成本不出现在流程图里，却决定了每一步的返工、报废、停线与索赔——数字是量级示意，方向却经得起推敲。',
     QC_NAV, QC_SECTIONS, QC_JS, 'orch-quality',
     '质量成本链 · Orchestrate 统筹横切辅线 ｜ Aegis Delve ｜ 数据口径以 ASQ PAF 与公开实测为准')

# ============================================================
# 页面三：资金链
# ============================================================
CA_NAV = [('position','定位'),('spectrum','资金谱系'),('chain','逐级传导'),('number','量化账'),('design','设计考虑点'),('pitfalls','跑偏'),('link','接站内'),('source','口径')]

CA_SECTIONS = '''
  <!-- 01 定位 -->
  <section class="sec" id="position">
    <div class="sec-h"><span class="no">01</span><h2>定位 · 一条贯穿五段流程的资金链</h2><span class="hint">SCOR 主线画物流，资金链画占用</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">SCOR 按 Plan / Order / Source / Transform / Fulfill / Return 组织"谁在做什么"。但还有一类问题横切其中——<b>原材料变成现金要多久？账期、在制品、在途库存、应收天数，任何一段拉长，净营运资本就多压一块。</b> 这条链不出现在流程图里，SCOR 六要素图上没有「钱」这个框，但每个节点都在占用或释放现金。本页主挂 Orchestrate（统筹层 OE3 绩效 / OE11 企业业务计划），向下接到 Source / Transform / Fulfill / Order / Plan 五段。</p>
    <div class="panel">
      <svg class="mapsvg" viewBox="0 0 1400 430" role="img" aria-label="资金链逐级传导总图：现金周转期三段公式与五段占用">
        <rect x="0" y="0" width="1400" height="430" fill="#ffffff"/>
        <text x="36" y="42" font-size="15" font-weight="600" fill="#183e3b">一条链、三段公式：现金周转期 = 库存天数 + 应收天数 − 应付天数</text>
        <rect x="36" y="72" width="1328" height="62" rx="10" fill="#f1efe8" stroke="#5f5e5a" stroke-width="0.9"/>
        <text x="700" y="100" font-size="14" font-weight="600" fill="#5f5e5a" text-anchor="middle">SCOR DS · AM.1.1 Cash-to-Cash Cycle Time = DOI + DSO − DPO</text>
        <text x="700" y="121" font-size="11.5" fill="#88938a" text-anchor="middle">下级：AM.2.1 DSO · AM.2.2 DOI · AM.2.3 DPO —— 唯一一个源数据业务系统已全都有、只需导入变换的 SCOR 指标</text>
        <rect x="36" y="154" width="310" height="92" rx="10" fill="#faeeda" stroke="#854f0b" stroke-width="0.9"/>
        <text x="191" y="182" font-size="13" font-weight="600" fill="#854f0b" text-anchor="middle">① Source · DPO 应付</text>
        <text x="191" y="207" font-size="11.5" fill="#5f5e5a" text-anchor="middle">付款账期：欠供应商的钱</text>
        <text x="191" y="230" font-size="11" fill="#88938a" text-anchor="middle">公式里唯一做减法的一段</text>
        <rect x="360" y="154" width="310" height="92" rx="10" fill="#eaf3de" stroke="#3b6d11" stroke-width="0.9"/>
        <text x="515" y="182" font-size="13" font-weight="600" fill="#3b6d11" text-anchor="middle">② Transform · WIP</text>
        <text x="515" y="207" font-size="11.5" fill="#5f5e5a" text-anchor="middle">在制品占款：投产未完工</text>
        <text x="515" y="230" font-size="11" fill="#88938a" text-anchor="middle">CT = WIP ÷ TH，压 WIP 同时缩交期</text>
        <rect x="684" y="154" width="310" height="92" rx="10" fill="#e6f1fb" stroke="#185fa5" stroke-width="0.9"/>
        <text x="839" y="182" font-size="13" font-weight="600" fill="#185fa5" text-anchor="middle">③ Fulfill · 在途 + DOI</text>
        <text x="839" y="207" font-size="11.5" fill="#5f5e5a" text-anchor="middle">成品库存与在途货物占款</text>
        <text x="839" y="230" font-size="11" fill="#88938a" text-anchor="middle">仓网分层与运输时长直接影响天数</text>
        <rect x="1008" y="154" width="356" height="92" rx="10" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/>
        <text x="1186" y="182" font-size="13" font-weight="600" fill="#007d7b" text-anchor="middle">④ Order · DSO 应收</text>
        <text x="1186" y="207" font-size="11.5" fill="#5f5e5a" text-anchor="middle">发货到回款的天数</text>
        <text x="1186" y="230" font-size="11" fill="#88938a" text-anchor="middle">客户账期与单证完整度决定回款速度</text>
        <rect x="36" y="266" width="645" height="72" rx="10" fill="#eeedfe" stroke="#5b4ec9" stroke-width="0.9"/>
        <text x="358" y="293" font-size="13" font-weight="600" fill="#26215c" text-anchor="middle">周期越长，需要的净营运资本越多</text>
        <text x="358" y="318" font-size="11.5" fill="#3b3a70" text-anchor="middle">现金周转期拉长 → 相对流动负债需要更多流动资产 → 同样的利润要用更多的钱去撑</text>
        <rect x="695" y="266" width="669" height="72" rx="10" fill="#faece7" stroke="#993c1d" stroke-width="0.9"/>
        <text x="1029" y="293" font-size="13" font-weight="600" fill="#993c1d" text-anchor="middle">断链的典型症状</text>
        <text x="1029" y="318" font-size="11.5" fill="#5f5e5a" text-anchor="middle">为压账期挤供应商 → 交期、质量、响应度连本带利回到自己头上</text>
        <rect x="36" y="358" width="1328" height="58" rx="10" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.9"/>
        <text x="700" y="384" font-size="13" font-weight="600" fill="#007d7b" text-anchor="middle">链的起点在付款，终点在回款——所以要「从现金流预算倒推」各环节账期与库存天数</text>
        <text x="700" y="406" font-size="11.5" fill="#155e5c" text-anchor="middle">口径比数值重要：先统一 DIO / DSO / DPO 的算法，再谈数字；BI 看板要等数据稳了再上</text>
      </svg>
    </div>
    <div class="note"><b>口径先纠正一个混淆：</b><b>Cash-to-Cash Cycle Time</b>（ASCM SCOR DS AM.1.1）与常见的 <b>Cash Conversion Cycle</b> 基本同义，都描述从付出现金到收到现金的平均时间。三段里只有 DPO 做减法——<b>压供应商账期看似免费，其实只是把资金占用转移给了链条伙伴</b>，代价会以交期、质量、响应度的形式回到你头上。</div>
  </section>

  <!-- 02 资金谱系 -->
  <section class="sec" id="spectrum">
    <div class="sec-h"><span class="no">02</span><h2>资金谱系 · 这条链的数字从哪来</h2><span class="hint">SCOR DS 资产管理属性的官方指标树</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">资金链的数字有硬出处：<b>SCOR DS 把现金周转期放在资产管理（AM）属性下，指标编号 AM.1.1，还有三个下级指标 AM.2.1–2.3</b>。它的源数据来自总账、应收、应付、采购、生产报表与 CRM——业务系统里本来就有，只是没人把它串成一条链。</p>
    <div class="tbl-wrap">
      <table class="rt">
        <thead><tr><th>指标 / 口径</th><th>SCOR 定义</th><th>怎么用于这条链</th><th>来源系统</th></tr></thead>
        <tbody>
          <tr><td><b>AM.1.1 现金周转期</b></td><td>原材料投资流回公司所需时间；服务则为从付费到收款的时间</td><td>链的总长；资产管理属性的核心价值指标</td><td>总账 / 应收 / 应付 / 采购 / 生产报表 / CRM</td></tr>
          <tr><td>AM.2.1 DSO 应收天数</td><td>销售未付款天数</td><td>Order 段：发货到回款；单证完整度直接影响</td><td>应收账款系统</td></tr>
          <tr><td>AM.2.2 DOI 库存供应天数</td><td>以标准成本计算的存货可供天数</td><td>Plan / Transform / Fulfill 段：原料 + WIP + 成品 + 在途</td><td>总账 / 生产报表</td></tr>
          <tr><td>AM.2.3 DPO 应付天数</td><td>采购原料的平均付款天数</td><td>Source 段：公式里唯一做减法的一段</td><td>应付账款系统</td></tr>
          <tr><td>库存周转次数</td><td>年销售成本 ÷ 平均库存金额</td><td>快消 ≥12 次/年、工业品 ≥6 次/年是常用基准锚点</td><td>财务 / 一号位指南诊断基准</td></tr>
          <tr><td>库存占用资金</td><td>原料 + WIP + 成品 + 在途占用的资金总额</td><td>现金链里「看得见的钱」；呆滞与跌价是隐藏部分</td><td>财务 / 库存台账</td></tr>
          <tr><td>TCO 总拥有成本</td><td>采购价之外的全周期成本</td><td>Source 段的价值视角；与 DPO 共同决定采购的真实资金代价</td><td>采购 / 站内采购页</td></tr>
        </tbody>
      </table>
    </div>
    <div class="g3" style="margin-top:12px">
      <div class="icard"><div class="tag">BUS 01</div><h3>唯一「系统里全都有」的 SCOR 指标</h3><p>ASCM 原文明确：与其他 SCOR 指标不同，现金周转期的源数据通常<b>已被业务运营系统捕获</b>——不需要新建采集，只需导入并做变换。这是它适合做第一张资金看板的原因。</p></div>
      <div class="icard"><div class="tag">BUS 02</div><h3>口径比数值重要</h3><p>先统一 DIO / DSO / DPO 的算法，再谈数字；BI 看板等数据稳了再上，否则只是<b>把烂数据制度化</b>。这是诊断模板里反复强调的纪律。</p></div>
      <div class="icard"><div class="tag">BUS 03</div><h3>零和误读</h3><p>竞争单元是链条，链内不是零和博弈——压榨供应商省下的钱，会以交期、质量、响应度的形式连本带利回到你头上。链条优化分的是做大的增量。</p></div>
    </div>
  </section>

  <!-- 03 逐级传导 -->
  <section class="sec" id="chain">
    <div class="sec-h"><span class="no">03</span><h2>逐级传导 · 每个环节怎么占用现金</h2><span class="hint">资金链不是财务部门的事，是五段作业的共同结果</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">资金链不是抽象概念，是一串具体的占款。下面这张表是全页骨架——每一行的"占款机制"都来自 SCOR AM.1.1 的定义与运营实践，口径见表后说明。</p>
    <div class="tbl-wrap">
      <table class="rt">
        <thead><tr><th>环节</th><th>资金链怎么起作用</th><th>断链的代价</th></tr></thead>
        <tbody>
          <tr><td><b>Source 采购</b></td><td>DPO 应付天数决定付款节奏；账期谈判与框架协议直接影响公式里唯一的减项</td><td>过度压账期 → 供应商降优先级、交期拉长、质量波动，损失以别的形式回来</td></tr>
          <tr><td><b>Transform 生产</b></td><td>WIP = TH × CT：在制品数量直接等于占款天数 × 产出速率</td><td>在制堆积 → 现金躺在车间、交期变长、呆滞与报废风险同步上升</td></tr>
          <tr><td><b>Fulfill 履约</b></td><td>成品库存与在途货物计入 DOI；仓网层数与运输时长决定在途天数</td><td>多层仓网 + 长在途 → 库存天数翻倍，资金被压在路上和仓库里</td></tr>
          <tr><td><b>Order 承诺</b></td><td>DSO = 发货到回款；单证完整准确是 Perfect Order 的一项，缺单就压回款</td><td>超承诺、错单证 → 客户拒付或延迟付款 → DSO 拉长</td></tr>
          <tr><td><b>Plan 计划</b></td><td>库存天数目标、补货策略与安全库存水平，直接设定 DOI 的基线</td><td>预测误差大 → 安全库存高 → DOI 上升 → 现金周转期拉长</td></tr>
          <tr><td><b>Return 逆向</b></td><td>退件在返回、检验、处置期间占款；净回收价值决定最终是回血还是失血</td><td>退件积压数周 → 残值缩水 + 现金占死，双重损失</td></tr>
        </tbody>
      </table>
    </div>
    <div class="tip"><b>和提前期链是对仗姊妹页：</b>提前期链用「天」串起六段流程，资金链用「天 + 元」串起五段占款。<b>利特尔法则在两边都成立</b>——WIP 越多，生产周期越长，占用资金也越多。压 WIP 这一个动作，同时改善交期和现金。</div>
  </section>

  <!-- 04 量化账 -->
  <section class="sec" id="number">
    <div class="sec-h"><span class="no">04</span><h2>量化账 · 这条辅线值多少钱</h2><span class="hint">周转期、库存周转、占款金额——三笔账都要算</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <p class="lead">资金链的效果不是"财务口径更好看"，是能折算成净营运资本的真金白银。下面是公开口径的量级，跨企业不可直接比较，但足以判断该往哪一段动手。</p>
    <div class="g3">
      <div class="icard"><div class="tag">账 01 · 周转期</div><h3>DOI + DSO − DPO</h3><p>SCOR AM.1.1 官方公式。周期越长，需要的流动资产相对流动负债越多——<b>同样的利润要用更多的钱去撑</b>。三段里任何一段动一天，都直接改账。</p></div>
      <div class="icard"><div class="tag">账 02 · 库存</div><h3>快消 ≥12 / 工业品 ≥6</h3><p>库存周转次数常用基准（次/年）。诊断模板把「库存周转、库存天数、呆滞额」列为新任一号位必须建立的五项基线之一，<b>口径比数值重要</b>。</p></div>
      <div class="icard"><div class="tag">账 03 · 主数据</div><h3>提前期错 → 资金错</h3><p>系统里陈旧的提前期让安全库存、在途、加急费全错——<b>安全库存是现金流的一个闸门</b>，闸门开多大，由一个过期数字决定。</p></div>
    </div>
    <div class="panel" style="margin-top:12px">
      <h3 style="font-size:15px;font-weight:500;margin:0 0 4px">现金周转期测算器 · 自己算一遍就知道钱压在哪</h3>
      <p class="lead" style="margin:2px 0 6px">输入三段天数与日均资金占用，看现金周转期与占款金额。默认示例：DOI 45 天 + DSO 38 天 − DPO 30 天 = 53 天；日均占用 10 万 → <b>530 万现金被压在链上</b>。切换预设看压缩哪一段最有效。</p>
      <div class="calc-wrap">
        <div class="calcpane">
          <label>库存供应天数 DOI</label><input id="ca-doi" type="number" value="45" min="0" max="365" step="1">
          <label>应收天数 DSO</label><input id="ca-dso" type="number" value="38" min="0" max="365" step="1">
          <label>应付天数 DPO</label><input id="ca-dpo" type="number" value="30" min="0" max="365" step="1">
          <label>日均资金占用（万元）</label><input id="ca-cost" type="number" value="10" min="0" max="10000" step="0.5">
          <div class="hintline">SCOR AM.1.1 = DOI + DSO − DPO；占款 = 周转期 × 日均占用</div>
          <div class="btnrow">
            <button data-preset="45,38,30,10">默认：53 天</button>
            <button data-preset="30,38,30,10">压库存 15 天</button>
            <button data-preset="45,20,30,10">催应收 18 天</button>
            <button data-preset="45,38,45,10">谈账期 +15 天</button>
          </div>
          <div class="btnrow"><button class="btn-primary" id="ca-calc">算一遍 →</button></div>
        </div>
        <div class="resultpane">
          <div class="tbl-wrap">
            <table class="mt">
              <thead><tr><th>指标</th><th>数值</th></tr></thead>
              <tbody id="ca-out"><tr><td colspan="2">点「算一遍」看结果</td></tr></tbody>
            </table>
          </div>
          <div class="rulebox" id="ca-verdict">默认：45 + 38 − 30 = 53 天，日均占用 10 万 → 530 万现金压在链上。切换预设看「压库存 / 催应收 / 谈账期」哪个动作最有效。</div>
        </div>
      </div>
    </div>
  </section>

  <!-- 05 设计考虑点 -->
  <section class="sec" id="design">
    <div class="sec-h"><span class="no">05</span><h2>设计考虑点 · 五条守纪律</h2><span class="hint">从现金流预算倒推，比从财务月结倒查更省事</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="panel">
      <div class="step"><div class="sn">01</div><div class="sb"><b>先统一口径，再谈数字。</b>把 DIO / DSO / DPO 的算法写死（库存按标准成本、应收按发货日、应付按采购付款条件），不同口径的数不能相加。BI 看板等数据稳了再上，否则只是把烂数据制度化。</div></div>
      <div class="step"><div class="sn">02</div><div class="sb"><b>压 DPO 不是免费的。</b>账期是链条内的讨价还价，不是零和博弈——压榨供应商省下的钱，会以交期、质量、响应度的形式连本带利回到你头上。优先从库存天数与应收天数里找空间。</div></div>
      <div class="step"><div class="sn">03</div><div class="sb"><b>库存是现金的物化，呆滞是冻死的现金。</b>安全库存、在途、成品仓每一层都在占用资金；把库存周转、库存天数、呆滞额列为基线指标，先算清「钱压在哪」，再谈优化。</div></div>
      <div class="step"><div class="sn">04</div><div class="sb"><b>压 WIP 一个动作，同时改善交期和现金。</b>利特尔法则 CT = WIP ÷ TH：在制品少了，生产周期短了，占款也少了。这是资金链与提前期链的共同杠杆。</div></div>
      <div class="step"><div class="sn">05</div><div class="sb"><b>从现金流预算倒推各环节账期与库存天数。</b>先定目标和约束，再倒推 Source 账期、Plan 库存目标、Order 回款政策；反过来先让每段自己定，最后汇总出来的周转期一定超预算。</div></div>
    </div>
    <div class="note"><b>适用边界：</b>SCOR AM.1.1 是价值指标，用于基准比较与资产管理的战略方向，不替代详细现金流量表；跨行业比较要注意商业模式差异（直销 vs 经销、现款 vs 账期）。测算器为教学用的简化加总模型，日均占用取常数，不含季节性波动、贴现与汇率影响。</div>
  </section>

  <!-- 06 跑偏 -->
  <section class="sec" id="pitfalls">
    <div class="sec-h"><span class="no">06</span><h2>跑偏案例 · 资金链上的四种常见错法</h2><span class="hint">每种错法都能在经营分析会上找到原话</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="g2">
      <div class="icard"><div class="tag">错法 01</div><h3>把压账期当免费降本</h3><p>「供应商账期从 30 压到 60，一年省几百万」——没算交期拉长、质量波动和产能优先级下降的代价。<b>教训：</b>链条内不是零和，省下的会以别的形式回来。</p></div>
      <div class="icard"><div class="tag">错法 02</div><h3>数据没治理就上资金看板</h3><p>各系统口径不一，DIO / DSO / DPO 算法没写死，看板把烂数据制度化，越看越错。<b>教训：</b>先统一口径、建立基线，再谈可视化。</p></div>
      <div class="icard"><div class="tag">错法 03</div><h3>只看库存金额，不看呆滞与跌价</h3><p>库存账面上是资产，呆滞三年就变成冻死的现金。<b>教训：</b>把呆滞额与跌价准备列为基线指标，库存周转次数与天数一起看。</p></div>
      <div class="icard"><div class="tag">错法 04</div><h3>超承诺、错单证，回款慢了还不知道</h3><p>单证不完整导致客户拒付或延迟付款，DSO 悄悄拉长。<b>教训：</b>Perfect Order 里「单证完整准确」不是形式主义，它直接连着回款。</p></div>
    </div>
  </section>

  <!-- 07 接站内 -->
  <section class="sec" id="link">
    <div class="sec-h"><span class="no">07</span><h2>接站内 · 和五页怎么串</h2><span class="hint">这条辅线本身不单独成立，要回到各页看具体动作</span><a class="back-top" href="#top">回到顶部 ↑</a></div>
    <div class="g2">
      <div class="icard"><div class="tag">Orchestrate · 页面一</div><h3><a href="/scm/orchestrate/performance/">绩效度量</a></h3><p>AM.1.1 属于资产管理属性；指标树把「症状」拆到 L2/L3 根因，本页给资金类指标补上链条视角。</p></div>
      <div class="icard"><div class="tag">Source · 页面一</div><h3><a href="/scm/source/sourcing/">采购与供应商</a></h3><p>TCO 账与账期谈判是 Source 段的资金动作；DPO 只是公式里的减项，不是免费的午餐。</p></div>
      <div class="icard"><div class="tag">Order · 页面一</div><h3><a href="/scm/order/management/">订单承诺与排程</a></h3><p>超承诺导致拒付与延迟付款，DSO 直接受损；单证完整准确是回款的前提。</p></div>
      <div class="icard"><div class="tag">Plan · 页面一</div><h3><a href="/scm/plan/forecast-inventory/">预测、计划与库存</a></h3><p>安全库存与补货策略设定 DOI 基线；预测误差大 → 库存高 → 现金周转期长。</p></div>
      <div class="icard"><div class="tag">姊妹页 · 提前期链</div><h3><a href="/scm/order/lead-time/">提前期链</a></h3><p>一个用「天」串，一个用「天 + 元」串；利特尔法则在两边都成立——压 WIP 同时改善交期和现金。</p></div>
      <div class="icard"><div class="tag">主线树</div><h3><a href="/scm/">SCOR 主线总览 ↑</a></h3><p>回到 Orchestrate 树看本页位置；资金链标为横切辅线，不占新的 SCOR 流程编号。</p></div>
    </div>
  </section>

  <!-- 08 口径与来源 -->
  <details class="srcfold sec" id="source">
    <summary class="sec-h"><span class="no">08</span><h2>口径与来源</h2><span class="hint">点击展开 · 标准条文与数据口径</span></summary>
    <div class="panel" style="font-size:12.5px;line-height:1.75">
      <p style="margin:0 0 10px"><b style="color:var(--teal)">标准（可硬引）：</b>ASCM SCOR DS 开放获取库 · AM.1.1 Cash-to-Cash Cycle Time：定义为原材料投资流回公司所需时间，公式 = Inventory Days of Supply + Days Sales Outstanding − Days Payable Outstanding；下级指标 AM.2.1 DSO / AM.2.2 Inventory Days of Supply / AM.2.3 DPO；关联流程 OE3 绩效与持续改进、OE6 合同与协议、OE9 风险、OE10 ESG、OE11 企业业务计划、P / O / S / T / F / R1。</p>
      <p style="margin:0 0 10px"><b style="color:var(--teal)">数据可得性（ASCM 原文要点）：</b>与其他 SCOR 指标不同，现金周转期的源数据通常已被业务运营系统捕获——总账、应收、应付、采购、生产报表、CRM——通过导入并变换即可计算，无需新建采集流程。</p>
      <p style="margin:0"><b style="color:var(--teal)">基准数据口径：</b>库存周转（快消 ≥12 次/年、工业品 ≥6 次/年）、OTIF ≥95%、账实准确率 ≥99.2% 为站内《供应链一号位入职操作指南》采用的行业基准锚点，仅供定位、非行业统一标准。利特尔法则 WIP = TH × CT（John D.C. Little, MIT, 1961）在稳态下成立。测算器为教学简化模型，日均占用取常数，不含季节性、贴现与汇率。</p>
    </div>
  </details>
'''

CA_JS = '''(function(){
 var $=function(id){return document.getElementById(id)};
 var calc=$('ca-calc'); if(!calc) return;
 function run(){
  var doi=+$('ca-doi').value||0, dso=+$('ca-dso').value||0, dpo=+$('ca-dpo').value||0, cost=+$('ca-cost').value||0;
  var c2c=doi+dso-dpo, cash=c2c*cost;
  $('ca-out').innerHTML=
   '<tr><td>DOI 库存天数</td><td>'+doi+' 天</td></tr>'+
   '<tr><td>DSO 应收天数</td><td>'+dso+' 天</td></tr>'+
   '<tr><td>DPO 应付天数</td><td>−'+dpo+' 天</td></tr>'+
   '<tr><td><b>AM.1.1 现金周转期</b></td><td class="'+(c2c>60?'warn':(c2c<30?'hit':''))+'"><b>'+c2c+' 天</b></td></tr>'+
   '<tr><td><b>占用资金</b></td><td><b>'+cash.toFixed(1)+' 万元</b></td></tr>';
  $('ca-verdict').innerHTML='<b>'+doi+' + '+dso+' − '+dpo+' = '+c2c+'</b> 天，日均占用 '+cost+' 万 → <b>'+cash.toFixed(1)+' 万现金</b>压在链上。'+
   (c2c<0?'周转期为负：供应商在给你垫资，检查这是否可持续。':(c2c>60?'周期偏长：优先看 DOI（压 WIP 与呆滞）与 DSO（单证与回款），别先挤供应商。':'周期可控：继续把口径做稳，再看数据治理后能否进一步压缩。'));
 }
 calc.addEventListener('click',run);
 document.querySelectorAll('[data-preset]').forEach(function(b){
   b.addEventListener('click',function(){
     var v=this.getAttribute('data-preset').split(',');
     ['ca-doi','ca-dso','ca-dpo','ca-cost'].forEach(function(id,i){$(id).value=v[i]});
     run();
   });
 });
 run();
})();'''

make('scm/orchestrate/cash-cycle/index.html',
     '资金链 · 从付款到回款，一条没人画的链 — Aegis Delve',
     '/scm/orchestrate/cash-cycle/',
     '供应链 · Orchestrate 统筹 · 横切辅线',
     '资金链 · <em>从付款到回款，一条没人画的链</em>',
     'SCOR 六要素图上没有「钱」这个框，但每个节点都在占用或释放现金。AM.1.1 = 库存天数 + 应收天数 − 应付天数——三段里只有 DPO 做减法，而压账期从来不是免费的。',
     CA_NAV, CA_SECTIONS, CA_JS, 'orch-cash',
     '资金链 · Orchestrate 统筹横切辅线 ｜ Aegis Delve ｜ 数据口径以 SCOR DS AM.1.1 为准')


