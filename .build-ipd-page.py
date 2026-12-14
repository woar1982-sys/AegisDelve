# -*- coding: utf-8 -*-
"""从 vehicle-safety 页抽 CSS 骨架，生成 /management/ipd/ 深度调研页。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
src = (BASE / 'vehicle-safety/index.html').read_text(encoding='utf-8')
style = src.split('<style>')[1].split('</style>')[0]

# 追加本页专用样式
style += '''
.hero h1 em{color:#993c1d}
#backhome{position:fixed;left:14px;bottom:14px;z-index:50;display:inline-flex;align-items:center;padding:8px 15px;border-radius:999px;font:12.5px/1 -apple-system,BlinkMacSystemFont,"PingFang SC","Segoe UI",Arial,sans-serif;text-decoration:none;color:var(--ink);background:rgba(255,255,255,.94);border:1px solid var(--line);box-shadow:0 2px 8px rgba(0,0,0,.06)}
.tl{position:relative;margin:18px 0 6px;padding-left:26px}
.tl:before{content:"";position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:var(--line)}
.tl .yr{position:relative;margin:0 0 12px;padding:9px 14px;background:var(--paper);border:1px solid var(--line);border-radius:10px}
.tl .yr:before{content:"";position:absolute;left:-24px;top:16px;width:10px;height:10px;border-radius:50%;background:var(--amber);border:2px solid var(--paper)}
.tl .yr b{color:var(--amber);font:600 12.5px/1 ui-monospace,Menlo,monospace;margin-right:10px}
.tl .yr span{font-size:12.5px;color:var(--muted)}
.tl .yr.key{background:#faeeda;border-color:#dfc491}
.tl .yr.key span{color:var(--ink)}
.layer{display:grid;grid-template-columns:90px 1fr;gap:10px;align-items:stretch;margin:8px 0}
.layer .lb{display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;border-radius:9px;padding:8px;text-align:center}
.layer .lc{background:var(--paper);border:1px solid var(--line);border-radius:9px;padding:11px 14px;font-size:12.5px;color:var(--muted)}
.layer .lc b{color:var(--ink);font-weight:500}
.l1{background:#e1f5ee;color:#044c45}.l2{background:#e6f1fb;color:#154a7c}.l3{background:#faeeda;color:#854f0b}.l4{background:#f1efe8;color:#5f5e5a}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}
.two .pane{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:16px 18px}
.two .pane h3{font-size:15px;font-weight:500;margin:0 0 8px}
.two .pane.money{border-top:3px solid var(--teal)}
.two .pane.tech{border-top:3px solid var(--blue)}
.two .pane .big{font-size:13px;font-weight:500;color:var(--ink);margin:8px 0}
.two .pane ul{margin:8px 0 0;padding-left:18px;font-size:12.5px;color:var(--muted)}
.two .pane li{margin:5px 0}
.quote{font-size:15px;line-height:1.8;color:var(--ink);background:#faeeda;border-left:4px solid var(--amber);padding:14px 18px;border-radius:0 10px 10px 0;margin:14px 0}
.quote small{display:block;font-size:11.5px;color:var(--amber);letter-spacing:.12em;margin-bottom:6px}
.bad{color:#993c1d;font-weight:500}.good{color:#0b6b52;font-weight:500}
.scroll-x table.wide{min-width:1180px}
table.rt td.k{font-weight:500;color:var(--ink);white-space:nowrap}
.chip{display:inline-block;font-size:11px;border-radius:999px;padding:2px 9px;margin:2px 4px 2px 0;background:var(--tealbg);color:#044c45;border:1px solid #9fd2bd}
.chip.g{background:#f1efe8;color:#5f5e5a;border-color:#d5d0bf}
@media(max-width:900px){.two{grid-template-columns:1fr}.layer{grid-template-columns:70px 1fr}}
'''

TITLE = 'IPD 集成产品开发 · 从华为实践到世界主流体系对比 — Aegis Delve'
CANON = 'https://aegisdelve.com/management/ipd/'

BODY = '''
<body>
<header><div class="hd"><a class="brand" href="/">Aegis Delve</a><nav>
<a href="#source">源流</a><a href="#frame">框架</a><a href="#gate">双轨评审</a><a href="#org">组织</a><a href="#data">口径</a><a href="#world">九体系</a><a href="#matrix">对比</a><a href="#land">落地</a><a href="#ref">来源</a>
</nav></div></header>
<main>
<section class="hero">
<div class="kick">管理方法 · 产品开发体系专题</div>
<h1>"IPD 不只是一张流程图"：<em>判断它有没有落地，只看 DCP 上有没有真砍过项目</em></h1>
<p class="sub">这一页讲清 IPD 从 PACE 到 IBM 再到华为的源流、四层结构、六阶段与双轨评审、IPMT/PDT 的权责切开，以及最容易被误传的成效数字。后半段把世界上九种主流产品开发体系放进一张对比表——它们其实在回答三个不同层次的问题。</p>
<div class="tags"><span>MANAGEMENT · 管理方法</span><span>数据口径截至 2026-12-08</span><span>单文件离线可运行</span></div>
</section>

<section class="sec" id="source">
<div class="sec-h"><span class="no">01</span><h2>源流 · IPD 不是 IBM 原创，也不是一张表单</h2><span class="hint">先正本清源</span></div>
<p class="lead">从 PACE 到并行工程，从 IBM 到华为——每一步都有明确年份和一手出处。很多"1998 年华为导入 IPD"的说法，其实把诊断年和启动年混了。</p>
<div class="tl">
<div class="yr key"><b>1986</b><span>PRTM 创始人 Michael E. McGrath 等提出 <b>PACE</b>（产品及周期优化法），七要素互相依赖，成为 IPD 的理论母体。</span></div>
<div class="yr"><b>1988</b><span>美国国家防御分析研究所（IDA）完整提出<b>并行工程</b>概念：设计开始就考虑全生命周期。</span></div>
<div class="yr key"><b>1992</b><span>IBM 在营收停滞、利润骤降的困境下，以 PACE 为底、吸收并行工程，形成 <b>IPD</b>。目标：上市时间压一半、研发费用砍一半。</span></div>
<div class="yr"><b>1997 底</b><span>任正非赴美考察休斯、朗讯、惠普、IBM；最后一站 IBM 用一整天介绍管理体系。</span></div>
<div class="yr"><b>1998</b><span>IBM 对华为做组织诊断（46 位客户、16 次访谈、30 封邮件问卷），9 月 20 日发布诊断报告。<b>这是顶层设计与诊断年，不是正式启动年。</b></span></div>
<div class="yr key"><b>1999-03</b><span>华为 IPD 变革项目<b>正式启动</b>（清华经管论文与夏忠毅书一致）。</span></div>
<div class="yr"><b>2000-05-17</b><span>第一个 IPD 试点项目 MSC6.0 启动。</span></div>
<div class="yr"><b>2003</b><span>IPD 在华为全面推行，此后二十多年持续迭代。</span></div>
</div>
<div class="notes">
<div class="note"><b>一手著作：</b>夏忠毅《从偶然到必然：华为研发投资与管理实践》，清华大学出版社 2019 首版 / 2025 升级版。作者是华为 IPD 核心组成员、首批 6 级流程专家，徐直军作序。网上那些"机场书店式"的华为研发书，多是他明确批评的道听途说。</div>
</div>
</section>

<section class="sec" id="frame">
<div class="sec-h"><span class="no">02</span><h2>框架 · 四层结构，缺一层就跑不动</h2><span class="hint">大多数企业只学了第二层</span></div>
<p class="lead">IPD 是四层拼图。只学流程层（画六阶段、开评审会），丢了理念层和组织层，结果就是部门墙一点没倒。</p>
<div class="layer"><div class="lb l1">理念层</div><div class="lc"><b>开发是投资 · 市场驱动 · 跨部门协同 · 异步开发 · CBB 复用 · 结构化流程</b></div></div>
<div class="layer"><div class="lb l2">流程层</div><div class="lc">六阶段主流程 + MM（市场管理）与 RM（需求管理）作为输入；<b>DCP 管钱、TR 管技术</b>两条评审线并行</div></div>
<div class="layer"><div class="lb l3">组织层</div><div class="lc"><b>IPMT</b>（决策权）/ <b>PMT</b>（规划权）/ <b>PDT</b>（执行权）/ <b>LMT</b>（生命周期）</div></div>
<div class="layer"><div class="lb l4">工具层</div><div class="lc">$APPEALS 需求分析 · CBB 共享货架 · PPM 组合管理 · 三级计划 · 需求变更控制</div></div>

<div class="scroll-x" style="margin-top:18px">
<svg viewBox="0 0 1200 400" width="1200" height="400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IPD 六阶段主流程与双轨评审">
<rect width="1200" height="400" fill="#ffffff"/>
<text x="30" y="34" font-size="17" font-weight="600" fill="#183e3b">IPD 主流程：六个阶段 · 四个决策门 · 双轨评审</text>
<text x="30" y="58" font-size="12" fill="#647770">阶段内活动可并行可迭代；过闸门必须交付合格证据件——不是"上一道做完才能做下一道"</text>
<!-- 六阶段 -->
<g font-size="12" text-anchor="middle">
<rect x="30" y="88" width="168" height="62" rx="9" fill="#e1f5ee" stroke="#007d7b" stroke-width="1"/>
<text x="114" y="112" font-size="13" font-weight="600" fill="#044c45">概念 Concept</text><text x="114" y="134" fill="#307a72">验证机会 · 初步业务计划</text>
<rect x="222" y="88" width="168" height="62" rx="9" fill="#e1f5ee" stroke="#007d7b" stroke-width="1"/>
<text x="306" y="112" font-size="13" font-weight="600" fill="#044c45">计划 Plan</text><text x="306" y="134" fill="#307a72">需求转规格 · 定目标成本</text>
<rect x="414" y="88" width="168" height="62" rx="9" fill="#e6f1fb" stroke="#185fa5" stroke-width="1"/>
<text x="498" y="112" font-size="13" font-weight="600" fill="#154a7c">开发 Develop</text><text x="498" y="134" fill="#3a6f9e">详细设计 · 软硬并行</text>
<rect x="606" y="88" width="168" height="62" rx="9" fill="#e6f1fb" stroke="#185fa5" stroke-width="1"/>
<text x="690" y="112" font-size="13" font-weight="600" fill="#154a7c">验证 Verify</text><text x="690" y="134" fill="#3a6f9e">系统测试 · Beta · 试产</text>
<rect x="798" y="88" width="168" height="62" rx="9" fill="#faeeda" stroke="#854f0b" stroke-width="1"/>
<text x="882" y="112" font-size="13" font-weight="600" fill="#854f0b">发布 Launch</text><text x="882" y="134" fill="#996b28">量产爬坡 · 上市准备</text>
<rect x="990" y="88" width="168" height="62" rx="9" fill="#f1efe8" stroke="#5f5e5a" stroke-width="1"/>
<text x="1074" y="112" font-size="13" font-weight="600" fill="#5f5e5a">生命周期 Lifecycle</text><text x="1074" y="134" fill="#7d7b74">经营改进 · 有序退市</text>
</g>
<g stroke="#88938a" stroke-width="1.5" marker-end="url(#ar)">
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#88938a"/></marker></defs>
<line x1="198" y1="119" x2="220" y2="119"/><line x1="390" y1="119" x2="412" y2="119"/><line x1="582" y1="119" x2="604" y2="119"/><line x1="774" y1="119" x2="796" y2="119"/><line x1="966" y1="119" x2="988" y2="119"/>
</g>
<!-- DCP 决策门 -->
<text x="30" y="190" font-size="13" font-weight="600" fill="#044c45">DCP 决策门 · IPMT 评"值不值得继续投钱"</text>
<g font-size="11.5" text-anchor="middle">
<rect x="80" y="204" width="150" height="42" rx="7" fill="#ffffff" stroke="#007d7b" stroke-width="1.3"/><text x="155" y="222" font-weight="600" fill="#044c45">CDCP 概念决策</text><text x="155" y="239" fill="#307a72">初步业务计划通过</text>
<rect x="272" y="204" width="150" height="42" rx="7" fill="#ffffff" stroke="#007d7b" stroke-width="2"/><text x="347" y="222" font-weight="600" fill="#044c45">PDCP 计划决策</text><text x="347" y="239" fill="#993c1d">最关键的一关</text>
<rect x="656" y="204" width="150" height="42" rx="7" fill="#ffffff" stroke="#007d7b" stroke-width="1.3"/><text x="731" y="222" font-weight="600" fill="#044c45">ADCP 可获得性</text><text x="731" y="239" fill="#307a72">验证通过可发布</text>
<rect x="1040" y="204" width="150" height="42" rx="7" fill="#ffffff" stroke="#007d7b" stroke-width="1.3"/><text x="1115" y="222" font-weight="600" fill="#044c45">LDCP 生命周期结束</text><text x="1115" y="239" fill="#307a72">停售/停产/停服</text>
</g>
<!-- TR -->
<text x="30" y="292" font-size="13" font-weight="600" fill="#154a7c">TR 技术评审 · 专家评"技术和证据是否过关"</text>
<g font-size="11.5" text-anchor="middle">
<rect x="410" y="306" width="80" height="38" rx="7" fill="#e6f1fb" stroke="#185fa5"/><text x="450" y="330" fill="#154a7c">TR3–TR5</text>
<rect x="510" y="306" width="80" height="38" rx="7" fill="#e6f1fb" stroke="#185fa5"/><text x="550" y="330" fill="#154a7c">TR6</text>
</g>
<text x="620" y="330" font-size="12" fill="#647770">TR 的结论是 DCP 的输入，但 TR 通过 ≠ DCP 必须通过</text>
<line x1="30" y1="364" x2="1170" y2="364" stroke="#d5dfd5"/>
<text x="30" y="388" font-size="12.5" font-weight="600" fill="#993c1d">判断落地的唯一信号：DCP 上是否真的发生过"终止"决策 —— 从没砍过项目，说明评审只是走过场</text>
</svg>
</div>
<div class="cap">IPD 六阶段主流程 · 四个 DCP 决策门 · 双轨评审示意</div>
</section>

<section class="sec" id="gate">
<div class="sec-h"><span class="no">03</span><h2>双轨评审 · DCP 管钱，TR 管技术</h2><span class="hint">IPD 最核心也最容易被学歪的机制</span></div>
<p class="lead">传统门径流程只有一道关，IPD 把它拆成两条互相咬合的线：一条问"值不值得继续投"，一条问"技术过关没有"。两条线结论可以不一致——这正是它的价值。</p>
<div class="two">
<div class="pane money"><h3>DCP 决策评审 <span class="en">Decision Check Point</span></h3><div class="big">谁评：IPMT 高层跨部门团队</div>
<ul><li>评什么：值不值得继续投钱、何时止损</li><li>看什么：市场、战略、IRR/NPV、风险</li><li>结论：继续 / 终止 / 改向 / 调资源</li><li class="bad">出错后果：投错方向，资源全废</li></ul></div>
<div class="pane tech"><h3>TR 技术评审 <span class="en">Technical Review</span></h3><div class="big">谁评：技术专家 + PDT 核心成员</div>
<ul><li>评什么：技术与证据是否支撑商业判断</li><li>看什么：需求、架构、设计质量、成熟度</li><li>结论：通过 / 挂起 / 带条件通过</li><li class="bad">出错后果：技术风险后置，返工成本暴增</li></ul></div>
</div>
<div class="quote"><small>划界句</small>TR 问"做得出来吗"，DCP 问"值得做下去吗"。两个问题都答"是"，项目才往前走。</div>
<div class="note"><b>三个常见误解：</b>① 把 DCP 当技术汇报会——没人关心市场回报；② 把 DCP 当领导拍板会——技术风险被忽略；③ 以为 TR 数量越多越好——数量不重要，"带证据过闸机"才重要（评审组只能说"某某输入缺失，无法判断"，不能凭感觉说"我觉得可以"）。</div>
</section>

<section class="sec" id="org">
<div class="sec-h"><span class="no">04</span><h2>组织与支柱 · 把决策权、规划权、执行权切开</h2><span class="hint">流程只是骨架，组织才是肌肉</span></div>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:110px">层级</th><th style="width:180px">团队</th><th>核心职责</th><th style="width:230px">空架子的信号</th></tr></thead>
<tbody>
<tr><td class="k">决策层</td><td>IPMT 集成组合管理团队</td><td>各部门最高主管组成，管战略方向、投资组合、资源调配；在 DCP 上做继续/终止/改向决策</td><td>没有专职秘书机构（一般由战略与市场部门承担）支撑</td></tr>
<tr><td class="k">规划层</td><td>PMT 产品管理团队</td><td>管产品线规划与运营，制定业务计划与产品路标，承接战略到具体产品</td><td>路标与投资组合脱节，产品线各说各话</td></tr>
<tr><td class="k">执行层</td><td>PDT 产品开发团队</td><td>重量级跨职能团队，从概念组建到发布，对产品商业成功负责；上市后由 LMT 承接</td><td>成员兼职挂名、经理无实权、接力式交付</td></tr>
<tr><td class="k">大公司</td><td>PL-IPMT 产品线级</td><td>多产品线并行时按产品线设二级 IPMT</td><td>所有产品线共用一套决策节奏，堵在高层</td></tr>
</tbody></table></div>
<div class="quote"><small>划界句</small>IPMT 管"要不要继续投"，PDT 管"把事情做成"。高层既拍板又救火、项目经理既没权又背锅，都是权责没切开。</div>
<div class="cards tri" style="margin-top:16px">
<div class="card"><h3>① MM + $APPEALS <span class="en">输入端</span></h3><p>MM 回答"做什么"，从理解市场、细分、组合分析到产品路标。$APPEALS 把客户价值拆成 8 维：价格、可获得性、包装、性能、易用性、保证性、生命周期成本、社会接受度。</p><div class="k"><b>作用：</b>把模糊诉求转成可量化、可排序的产品特性</div></div>
<div class="card"><h3>② 异步开发 + CBB <span class="en">复用端</span></h3><p>异步开发把技术开发与产品开发分离、软硬件解耦并行。CBB（共用基础模块）分模块、平台、货架三级复用已验证的零部件、技术与设计成果。</p><div class="k"><b>作用：</b>缩短周期、降成本、降技术风险</div></div>
<div class="card"><h3>③ PPM 投资组合管理 <span class="en">止损端</span></h3><p>用 NPV、IRR、战略匹配度对所有在研项目动态排序，阶段性砍掉低价值项目。</p><div class="k"><b>作用：</b>"产品开发是投资"这句话真正落地的地方</div></div>
</div>
<div class="note"><b>划界：</b>CBB 是复用已有答案，异步开发是提前提出问题。只建货架不改开发顺序，复用率上不去。</div>
</section>

<section class="sec" id="data">
<div class="sec-h"><span class="no">05</span><h2>口径纠错 · 哪些数字能用，哪些是张冠李戴</h2><span class="hint">本次调研最大的发现</span></div>
<p class="lead">网上流传的一组漂亮数字，其实出自 PRTM 对 PACE 客户的统计，被大量二手文章误植为"华为 IPD 成效"。IBM 咨询费更是四种说法打架。</p>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:300px">流传说法</th><th style="width:290px">实际出处</th><th>判断</th></tr></thead>
<tbody>
<tr><td>上市缩短 40~60%、浪费减少 50~80%、生产率提高 25~30%、新产品收益增加 100%</td><td>PRTM 对 <b>PACE 客户群</b>的统计</td><td><span class="bad">✗ 误植</span> 可作 PACE 行业基准，不能作华为业绩</td></tr>
<tr><td>研发项目平均周期缩短 50%、产品故障率减少 95%</td><td>《从偶然到必然》及转述，指向华为推行 IPD 数年后</td><td><span class="good">一手著作口径</span>，但公开渠道未见逐项统计方法，宜写"据该书披露"</td></tr>
<tr><td>2000 年试点总结：研发总周期缩短约 50%</td><td>证券时报等报道</td><td>二手报道，口径不明</td></tr>
<tr><td>故障率从 10.4% 降至 0.3%（2005）、模块共享率 50%</td><td>研究报告站聚合</td><td>二手聚合，原始数据不可追</td></tr>
<tr><td>IBM 咨询费：20 亿元 / 4800 万美元 / 首期 4000 万美元 / 近 6 亿美元</td><td>不同报道差异极大</td><td><span class="bad">口径混乱</span>，不建议引用具体金额</td></tr>
</tbody></table></div>
<div class="note"><b>口径纪律：</b>讲机制可以肯定，讲数字必须带出处。IPD 的价值是机制层面的，不是靠一组漂亮数字证明的。</div>
<div class="note"><b>一手作者的自我警告：</b>夏忠毅在书中写，华为进入"无人区"后，创新和技术驱动将发挥越来越重要的作用，曾经完善的以客户需求为导向的流程与管理体系也会面临诸多挑战。IPD 擅长把不确定性压缩成可管理的投资；进入真正的未知领域时，它的前端判断力本身也要被重新审视。</div>
</section>

<section class="sec" id="world">
<div class="sec-h"><span class="no">06</span><h2>世界主流体系 · 九个体系，三个层次</h2><span class="hint">放一张表里比高低，本身就是错位</span></div>
<p class="lead">所有产品开发体系其实在回答三个不同层次的问题——做什么（方向与投资）、怎么做（执行与节奏）、能力到什么水平（元层评估）。把它们混为一谈是选型时最常见的错误。</p>
<div class="layer"><div class="lb l3">做什么</div><div class="lc"><b>Stage-Gate 门径管理 · IPD / PACE · 设计思维双钻 · 精益创业 · 组合管理 PPM</b></div></div>
<div class="layer"><div class="lb l2">怎么做</div><div class="lc"><b>敏捷 / Scrum / SAFe · 精益产品开发 LPD · 并行工程 CE · 瀑布</b></div></div>
<div class="layer"><div class="lb l4">能力水位</div><div class="lc"><b>CMMI / CMMI-DEV</b> —— 衡量过程成熟度，不回答"产品该不该做"</div></div>
<div class="quote"><small>划界句</small>把这三层放一张表里比"谁更好"，等于拿方向盘跟发动机比高低。</div>

<div class="cards" style="margin-top:16px">
<div class="card"><h3>PACE <span class="en">1986 · PRTM</span></h3><p>McGrath 提出，七要素互相依赖：阶段评审、核心小组、结构化流程、开发工具、产品战略、技术管理、管道管理。</p><div class="k"><b>定位：</b>IPD 的理论母体</div></div>
<div class="card"><h3>Stage-Gate <span class="en">1986/1988 · Cooper</span></h3><p>阶段 + 关口，Go/Kill/Hold/Recycle。1994 年第三代 6F；现行 Discovery-to-Launch 含 Stage 0–5 与六项关口标准。</p><div class="k"><b>定位：</b>通用创新流程框架，功能中立</div></div>
<div class="card"><h3>精益产品开发 <span class="en">1994 · Ward / Liker</span></h3><p>首席工程师（ESD）+ 基于集合的并行工程 SBCE + LAMDA（观察/询问/建模/讨论/行动）。前期慢、后期快。</p><div class="k"><b>定位：</b>用知识积累把"想清楚"工程化</div></div>
<div class="card"><h3>敏捷 / SAFe <span class="en">2001 / 6.0</span></h3><p>短迭代、持续交付、欢迎变更。SAFe 扩到团队→ART→解决方案→投资组合四层，含 PI Planning、WSJF、持续交付流水线。</p><div class="k"><b>定位：</b>需求不确定时的执行层</div></div>
<div class="card"><h3>双钻模型 <span class="en">2003/2004 · Design Council</span></h3><p>两次发散→收敛：第一颗钻石找对问题（Discover→Define），第二颗找对方案（Develop→Deliver）。</p><div class="k"><b>口径：</b>2003 发起、2004 公开；常见"2005"是二手说法</div></div>
<div class="card"><h3>精益创业 <span class="en">2011 · Eric Ries</span></h3><p>Build–Measure–Learn 循环、MVP、经验证的学习、创新核算。SAFe 官方在产品创新流里直接用了它。</p><div class="k"><b>定位：</b>验证商业假设，不是交付流程</div></div>
<div class="card"><h3>瀑布 <span class="en">1970 · Royce</span></h3><p>需求→设计→编码→测试→维护顺序推进。Royce 原文强调阶段间要有反馈，后人简化成线性才有了"太僵化"的批评。</p><div class="k"><b>适用：</b>需求稳定、合规要求高</div></div>
<div class="card"><h3>CMMI <span class="en">SEI</span></h3><p>衡量研发过程成熟度 1–5 级，回答"能力处于什么水平"。不含人员管理，IPD 含对 IPMT/PDT 的考评。</p><div class="k"><b>划界：</b>CMMI 量水位，IPD 管流向</div></div>
</div>
</section>

<section class="sec" id="matrix">
<div class="sec-h"><span class="no">07</span><h2>横向对比 · 九体系一张表</h2><span class="hint">按七个维度排开</span></div>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:120px">体系</th><th style="width:190px">回答什么问题</th><th style="width:210px">决策机制</th><th style="width:110px">节奏单位</th><th style="width:180px">核心复用机制</th><th style="width:200px">最适合</th><th>主要失败模式</th></tr></thead>
<tbody>
<tr><td class="k">IPD</td><td>做什么 + 值不值得继续投</td><td>DCP 投/停 + TR 技术闸机</td><td>阶段（6 段）</td><td>CBB 三级货架 + 异步开发</td><td>复杂软硬件、多产品线、大投入</td><td>流程空转、PDT 挂名、从不砍项目</td></tr>
<tr><td class="k">PACE</td><td>产品开发流程怎么优化</td><td>阶段评审 + 管道管理</td><td>阶段</td><td>结构化流程 + 核心小组</td><td>各类产品开发的流程基准</td><td>七要素只做几项</td></tr>
<tr><td class="k">Stage-Gate</td><td>创新漏斗怎么管</td><td>Gate Go/Kill/Hold/Recycle</td><td>阶段（0–5）</td><td>组合优选 + 通用评分卡</td><td>消费品、快消、泛行业创新</td><td>关口变汇报会、审批无资源</td></tr>
<tr><td class="k">LPD</td><td>怎么又快又好又便宜地设计</td><td>首席工程师 + SBCE 逐轮收窄</td><td>学习循环</td><td>研究图纸 + 知识复用 + 供应商早介入</td><td>复杂物理产品、汽车/制造</td><td>单点抄袭、制造精益工具硬搬上游</td></tr>
<tr><td class="k">敏捷 / SAFe</td><td>需求变化时怎么持续交付</td><td>PO 排序 + PI Planning + WSJF</td><td>迭代 / PI</td><td>持续交付流水线 + 架构跑道</td><td>软件、数字产品、可频繁验证</td><td>长周期切成几个会、迭代不短、回顾不改</td></tr>
<tr><td class="k">双钻</td><td>问题找对了吗、方案找对了吗</td><td>发散/收敛的节奏判断</td><td>双钻四阶段</td><td>原型与用户研究</td><td>早期探索、体验与需求模糊</td><td>跳过第一颗钻石直接想解法</td></tr>
<tr><td class="k">精益创业</td><td>这个商业假设成立吗</td><td>Build–Measure–Learn + MVP</td><td>验证循环</td><td>经验证的学习 + 创新核算</td><td>新业务、高不确定性</td><td>把 MVP 做成半成品就上市</td></tr>
<tr><td class="k">瀑布</td><td>需求固定时怎么可控交付</td><td>阶段产出签收</td><td>阶段</td><td>文档与里程碑</td><td>合规、需求稳定、变更昂贵</td><td>用在需求高频变化场景</td></tr>
<tr><td class="k">CMMI</td><td>研发能力到了几级</td><td>过程域评估</td><td>成熟度等级</td><td>过程制度化</td><td>能力评估与持续改进</td><td>为拿等级而做文档</td></tr>
</tbody></table></div>
<div class="note"><b>三组关键辨析：</b>① <b>IPD vs Stage-Gate</b>——Stage-Gate 是流程框架，IPD 是经营体系，多了组织重构、技术双轨和平台复用。② <b>IPD vs LPD</b>——IPD 用投资决策驱动（靠 DCP 砍项目），LPD 用知识积累驱动（靠首席工程师与 SBCE 把方案空间探索透）。③ <b>IPD vs 敏捷</b>——IPD 是宏观决策层，敏捷是微观执行层，冲突只发生在把 IPD 阶段当不可迭代瀑布来跑时。</div>
</section>

<section class="sec" id="land">
<div class="sec-h"><span class="no">08</span><h2>落地 · 选型四维度与六步顺序</h2><span class="hint">比"买哪套"更重要</span></div>
<div class="cards">
<div class="card"><h3>① 产品复杂度</h3><p>软硬件协同、零部件多、供应商多 → IPD / LPD；纯软件 → 敏捷 / 精益创业。</p></div>
<div class="card"><h3>② 不确定性类型</h3><p>技术不确定 → SBCE / 原型；市场不确定 → 双钻 / 精益创业；投资不确定 → IPD / Stage-Gate。</p></div>
<div class="card"><h3>③ 组织准备度</h3><p>有没有 PDT 经理型复合人才、产品经理、系统工程师；需求与评审有没有基本秩序。没有就先补人。</p></div>
<div class="card"><h3>④ 规模</h3><p>50 人以下抓需求管理与立项评审两个点；50–500 人上标准版；500 人以上再谈组合管理与平台化。</p></div>
</div>
<div class="panel" style="margin-top:16px">
<p><b>第 0 步</b> 统一认知：产品开发是全公司的事，不是研发部的事。</p>
<p><b>第 1 步</b> 选 1–2 个边界清楚的中等复杂度项目试点，跑完整流程 3–6 个月。</p>
<p><b>第 2 步</b> 验三件事：机会是否来自可验证需求 / 关键取舍是否在投入前完成 / 跨部门是否真做了承诺。</p>
<p><b>第 3 步</b> 让评审有"不通过就停"的实权——没有这一步，后面全是形式。</p>
<p><b>第 4 步</b> 用系统承载流程：需求、评审、变更在同一处，不散落在文档和聊天记录。</p>
<p><b>第 5 步</b> 先僵化 → 后优化 → 再固化。理解系统之前不要裁剪系统。</p>
</div>
<div class="quote"><small>一句话结论</small>所有产品开发体系都在解决同一个矛盾：前期想清楚的代价，和后期返工的代价，哪个更贵。IPD 的答案是用投资决策把"想清楚"制度化；精益是用知识积累把它工程化；敏捷是用快速迭代把"想清楚"推迟到能验证的时候。</div>
<div class="note"><b>四个最常见的坑：</b>把六阶段当瀑布跑（变成签字流程）｜只建流程不建组织（PDT 挂名）｜商业决策与技术评审混为一谈（投错方向或风险后置）｜急于"本土化"删评审（用旧习惯消解体系约束）。</div>
</section>

<section class="sec" id="ref">
<div class="sec-h"><span class="no">09</span><h2>来源与边界</h2><span class="hint">按可靠度分级</span></div>
<div class="srclist">
<div class="src"><b>A 级 · 一手 / 官方</b><br>夏忠毅《从偶然到必然：华为研发投资与管理实践》清华大学出版社 2019 / 2025（作者为华为 IPD 核心组成员，徐直军作序）｜清华经管《华为的变与不变》｜Stage-Gate International 官方流程页｜Scaled Agile 官方 SAFe 6.0 与 Product Development Flow｜Design Council 官方 History of the Double Diamond｜Aston University 精益设计工程文献综述</div>
<div class="src"><b>B 级 · 二手但结构可信</b><br>「企业架构与流程管理」IPD 深度解读（四层结构、双轨评审、落地四坑）｜ipdwiki / IPD 百科（PACE 七要素、CE 起源）｜MBA 智库（PACE、Stage-Gate 术语与 6F）｜Ward et al. 1994 ASME / 1995 MIT Sloan SBCE 综述｜Lean Enterprise Institute / James Morgan 2026 复盘｜禅道、GitFox（IPD 与 CMMI / 敏捷的分层关系）</div>
<div class="src"><b>C 级 · 仅作线索</b><br>百度百科相关词条用于交叉验证术语与年份，其中成效数字一律回溯 A/B 级来源；各类"IPD 白皮书"聚合站数据口径不明，未采信其独有数字。</div>
</div>
<div class="note warn"><b>待核实：</b>IBM 咨询费准确金额（四种说法并存）｜DCP 数量（主流四关，部分资料列五关）｜"周期缩短 50% / 故障率降 95%"的统计方法｜特斯拉、苹果等公司的产品开发体系（公开资料多为二手推测，未纳入对比）。</div>
<div class="panel" style="margin-top:16px">
<b>相关页面：</b>
<a href="/scm/">供应链管理 · SCOR 主线树</a> ｜
<a href="/scm/orchestrate/map/">横切地图 · 主线与辅线怎么编织</a> ｜
<a href="/scm/orchestrate/performance/">绩效度量 · 指标树与权衡</a> ｜
<a href="/scm/transform/mps-mrp/">MPS/MRP · 计划与物料</a> ｜
<a href="/management/tnga/">TNGA · 管技术底座</a> ｜
<a href="/management/npds/">NPDS · 管开发路径</a> ｜
<a href="/management/apqp/">APQP · 管投产放行</a> ｜
<a href="/management/npi/">NPI · 管消费电子硬件验证</a> ｜
<a href="/management/gtds/">GTDS · 管技术成熟度门禁</a> ｜
<a href="/management/iso9001/">ISO9001 · 管质量体系</a> ｜
<a href="/design-method/">机械设计方法论 · 从需求到图纸的决策链</a>
</div>
</section>

</main>
<footer>© Aegis Delve · 管理方法 · IPD 集成产品开发</footer>
<a id="backhome" href="/" title="返回作品目录">← 目录</a>
</body></html>
'''

out = BASE / 'management/ipd/index.html'
out.parent.mkdir(parents=True, exist_ok=True)
head = ('<!doctype html><html lang="zh-CN" data-content-ver="1.0"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        f'<title>{TITLE}</title><link rel="canonical" href="{CANON}">'
        '<style>' + style + '</style></head>\n')
out.write_text(head + BODY, encoding='utf-8')
print('written:', out, out.stat().st_size, 'bytes')
