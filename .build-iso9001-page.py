# -*- coding: utf-8 -*-
"""复用 IPD 页 CSS 骨架，生成 /management/iso9001/ 质量体系深度页。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
ipd = (BASE / 'management/ipd/index.html').read_text(encoding='utf-8')
style = ipd.split('<style>')[1].split('</style>')[0]

# 本页用到但 IPD 样式未定义的类，从 incoterms/transport 页搬现成定义
style += '''
.two,.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}
.icard{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:16px 18px}
.icard .tag,.tag{font:11px/1.4 ui-monospace,monospace;letter-spacing:.08em;color:var(--teal)}
.icard h3{font-size:16px;font-weight:500;margin:7px 0}
.icard p{font-size:12.5px;color:var(--muted);margin:6px 0}
.icard b{color:var(--ink);font-weight:500}
.notes{display:grid;gap:10px;margin-top:12px}
.cardlink{display:inline-block;font-size:12.5px;text-decoration:none;border:1px solid #b7ddd6;background:var(--tealbg);color:var(--teal);border-radius:999px;padding:4px 12px;margin:6px 6px 0 0}
.cardlink:hover{background:#cdeee5}
.cardrow{display:flex;flex-wrap:wrap;gap:4px}
@media(max-width:760px){.two,.g2{grid-template-columns:1fr}}
'''

def make_head(title, canon):
    return ('<!doctype html><html lang="zh-CN" data-content-ver="1.0"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            f'<title>{title}</title><link rel="canonical" href="{canon}">'
            '<style>' + style + '</style></head>\n')

NAV = ('<a href="#origin">源流</a><a href="#evolve">五版演化</a><a href="#clause">十章骨架</a>'
       '<a href="#qmp">七原则</a><a href="#ts">TS 血缘</a><a href="#iatf">IATF</a>'
       '<a href="#trans">2026 转版</a><a href="#audit">内审实操</a><a href="#myth">误区</a>'
       '<a href="#quote">划界句</a><a href="#ref">来源</a>')

SVG = '''
<div style="margin:18px 0;overflow-x:auto">
<svg viewBox="0 0 1200 470" width="1200" height="470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="质量体系演化图：上排从1959年MIL-Q-9858军标到2015版ISO9001六个节点，下排展示IATF16949的三层叠加结构">
<rect width="1200" height="470" fill="#ffffff"/>
<text x="28" y="34" font-size="15" font-weight="600" fill="#183e3b">ISO 9001 演化主线 · 军标 → 国标 → 国际标准 → 行业标准</text>
<text x="28" y="56" font-size="11" fill="#647770">每一次升级都不是理念进步，是采购范围扩大、供应链变长逼出来的</text>

<line x1="40" y1="120" x2="1160" y2="120" stroke="#88938a" stroke-width="2"/>
<g font-size="10.5" text-anchor="middle" fill="#183e3b">
  <circle cx="80" cy="120" r="6" fill="#854f0b"/><text x="80" y="106" font-weight="600" fill="#854f0b">1959</text><text x="80" y="145">MIL-Q-9858</text><text x="80" y="160" font-size="9" fill="#647770">美国军标</text>
  <circle cx="270" cy="120" r="6" fill="#854f0b"/><text x="270" y="106" font-weight="600" fill="#854f0b">1979</text><text x="270" y="145">BS 5750</text><text x="270" y="160" font-size="9" fill="#647770">英国国标</text>
  <circle cx="460" cy="120" r="6" fill="#007d7b"/><text x="460" y="106" font-weight="600" fill="#007d7b">1987</text><text x="460" y="145">ISO 9000 系列</text><text x="460" y="160" font-size="9" fill="#647770">9001/9002/9003</text>
  <circle cx="650" cy="120" r="6" fill="#007d7b"/><text x="650" y="106" font-weight="600" fill="#007d7b">2000</text><text x="650" y="145">三标合一</text><text x="650" y="160" font-size="9" fill="#647770">过程方法+PDCA</text>
  <circle cx="840" cy="120" r="6" fill="#185fa5"/><text x="840" y="106" font-weight="600" fill="#185fa5">2015</text><text x="840" y="145">HLS+风险思维</text><text x="840" y="160" font-size="9" fill="#647770">十章骨架</text>
  <circle cx="1080" cy="120" r="7" fill="#993c1d"/><text x="1080" y="106" font-weight="600" fill="#993c1d">2026-09-16</text><text x="1080" y="145">第六版发布</text><text x="1080" y="160" font-size="9" fill="#647770">2015 版撤销</text>
</g>

<line x1="40" y1="212" x2="1160" y2="212" stroke="#d5dfd5" stroke-width="1"/>
<text x="28" y="244" font-size="14" font-weight="600" fill="#183e3b">三层叠加 · IATF 16949 不是"汽车版 ISO 9001"</text>
<g font-size="11">
  <rect x="60" y="262" width="1080" height="42" rx="8" fill="#e1f5ee" stroke="#007d7b"/>
  <text x="76" y="289" fill="#044c45" font-weight="600">第一层　ISO 9001:2015</text><text x="420" y="289" fill="#044c45">通用质量管理体系要求 · 十章 · 七原则 · 过程方法</text>
  <rect x="100" y="312" width="1000" height="42" rx="8" fill="#e6f1fb" stroke="#185fa5"/>
  <text x="116" y="339" fill="#154a7c" font-weight="600">第二层　汽车行业附加要求</text><text x="470" y="339" fill="#154a7c">CSR · 产品安全 · 变更管理 · 制造现场</text>
  <rect x="140" y="362" width="920" height="42" rx="8" fill="#faeeda" stroke="#854f0b"/>
  <text x="156" y="389" fill="#854f0b" font-weight="600">第三层　顾客特定要求 CSR</text><text x="500" y="389" fill="#854f0b">整车厂各自的要求 · 一家供应商多套 CSR</text>
</g>
<text x="28" y="438" font-size="10.5" fill="#647770">发布权移交：1999 年 ISO/TS 16949 是 ISO 的技术规范 → 2016 年 IATF 16949 由 IATF 自己发布</text>
<text x="28" y="456" font-size="10.5" fill="#993c1d">2026 换版：2015 证书最后有效 2029-09-30；2028-03-31 起新发证书只能按 2026 版（Global ACI TECH-3-TR）</text>
</svg>
</div>
'''

BODY = '''
<body>
<header><div class="hd"><a class="brand" href="/">Aegis Delve</a><nav>
''' + NAV + '''
</nav></div></header>
<main>
<section class="hero">
<div class="kick">管理方法 · 质量体系专题</div>
<h1>"ISO 9001 不是产品质量标准"：<em>它证明的是体系在跑，不是产品在好</em></h1>
<p class="sub">从 1959 年美国军标 MIL-Q-9858 到 2026 年第六版，质量体系标准七十年只在回答一个问题——采购方凭什么信一个陌生供应商。这一页讲清五次换版各自补的洞、十章骨架与七原则的咬合、TS16949 到 IATF 16949 的血缘，以及 2026 换版对内审员的六条实操判断。</p>
<div class="tags"><span>MANAGEMENT · 管理方法</span><span>数据口径截至 2026-12-11</span><span>单文件离线可运行</span></div>
</section>

<section class="sec" id="origin">
<div class="sec-h"><span class="no">01</span><h2>源流 · 一套"防吵架"的工具</h2><span class="hint">从军标到国际标准</span></div>
<p class="lead">ISO 9001 的起点不是"追求卓越"，是防止质量事故、说清责任边界。1950 年代美国国防部采购武器，承包商各写各的质量方案，军方无法横向比较，出问题也说不清是设计错、制造错还是检验漏。</p>
<div class="tl">
<div class="yr key"><b>1959</b><span>美国国防部发布 <b>MIL-Q-9858《质量大纲要求》</b>——把"你要怎么保证质量"写成可审核清单。质量管理体系标准的第一块砖。</span></div>
<div class="yr"><b>1960s 末</b><span>MIL-Q-9858 修订为 <b>NATO AQAP 系列</b>；1974 年再修订为英国 <b>BS 5179 指南性系列</b>。</span></div>
<div class="yr key"><b>1979</b><span>BS 5179 修订为 <b>BS 5750 要求性系列</b>（BSI 发布）——从"你可以这么做"变成"你必须做到这些"，一字之差，质量体系从建议书变成可审核、可认证的凭据。</span></div>
<div class="yr key"><b>1987</b><span>ISO 以 BS 5750 为基础发布 <b>ISO 9000 系列</b>。注意首版是<b>三个独立标准</b>：9001 含设计开发全过程 / 9002 生产安装 / 9003 最终检验，三选一而非三级深浅。</span></div>
</div>
<div class="quote"><small>划界句</small>ISO 9001 不是"最好的质量管理方法"，是"采购方最低限度能信你"的通用凭证。</div>
<div class="note"><b>两次被讲错的地方：</b>① 1987—1994 年的 9001/9002/9003 是三选一，2000 年才合成一本、按过程裁剪；② 从指南到要求是 BS 5179→BS 5750 这一步，不是 ISO 成立才有的。</div>
</section>

<section class="sec" id="evolve">
<div class="sec-h"><span class="no">02</span><h2>五版演化 · 每一版都在补一个洞</h2><span class="hint">不是理念进步，是代价变大</span></div>
''' + SVG + '''
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:80px">版本</th><th style="width:100px">发布</th><th>核心变化</th><th>补的洞</th></tr></thead>
<tbody>
<tr><td class="k">第一版</td><td>1987</td><td>以 BS 5750 为基础，9001/9002/9003 三标准</td><td>国际贸易缺通用质量语言</td></tr>
<tr><td class="k">第二版</td><td>1994</td><td>引入预防措施概念，强化质量保证体系</td><td>只管结果不管预防</td></tr>
<tr><td class="k">第三版</td><td>2000</td><td><b>三标合一</b>；过程方法 + PDCA；顾客满意与持续改进成中心</td><td>按要素罗列导致文件孤岛、部门墙</td></tr>
<tr><td class="k">第四版</td><td>2008</td><td>不引入新要求，澄清 2000 版表述、改善与 ISO 14001 兼容</td><td>版本歧义、多体系整合困难</td></tr>
<tr><td class="k">第五版</td><td>2015-09-22</td><td>高阶结构 HLS；基于风险的思维；组织环境与领导作用入正文；文件松绑</td><td>体系无法整合、文件负担过重</td></tr>
<tr><td class="k">修正案</td><td>2024</td><td>Amd 1：气候变化是否相关写入 4.1/4.2，一次改 31 项管理体系标准</td><td>气候成为组织环境现实因素</td></tr>
<tr><td class="k">第六版</td><td>2026-09-16</td><td>质量文化+领导力+道德行为；风险与机遇分开；新增资料性附录 A</td><td>数字化、韧性、道德治理</td></tr>
</tbody></table></div>
</section>

<section class="sec" id="clause">
<div class="sec-h"><span class="no">03</span><h2>十章骨架 · PDCA 套在大循环外面</h2><span class="hint">4 问为什么 · 5-8 问做没做 · 9-10 问怎么改</span></div>
<p class="lead">标准的十章不是随便排的。前 3 章是地基（范围/引用/术语），第 4 章起才是实质要求。2015 版与 2026 版都沿用这十章。</p>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:60px">章</th><th style="width:140px">标题</th><th>内审要看的核心问题</th><th style="width:70px">PDCA</th></tr></thead>
<tbody>
<tr><td class="k">1</td><td>范围</td><td>体系边界与适用性说明是否成立</td><td>—</td></tr>
<tr><td class="k">2</td><td>规范性引用文件</td><td>引用文件是否现行有效（ISO 9000:2026 术语基础）</td><td>—</td></tr>
<tr><td class="k">3</td><td>术语和定义</td><td>风险＝不确定性的影响；成文信息</td><td>—</td></tr>
<tr><td class="k">4</td><td><b>组织环境</b></td><td>4.1 内外部因素；4.2 相关方需求；4.3 体系范围；4.4 体系及其过程</td><td>输入</td></tr>
<tr><td class="k">5</td><td><b>领导作用</b></td><td>5.1 领导与承诺；5.2 质量方针；5.3 岗位职责权限</td><td>P</td></tr>
<tr><td class="k">6</td><td><b>策划</b></td><td>6.1 应对风险和机遇；6.2 质量目标；6.3 变更策划</td><td><b>P</b></td></tr>
<tr><td class="k">7</td><td><b>支持</b></td><td>7.1 资源；7.2 能力；7.3 意识；7.4 沟通；7.5 成文信息</td><td><b>D</b></td></tr>
<tr><td class="k">8</td><td><b>运行</b></td><td>8.1 运行策划；8.2 产品服务要求；8.3 设计开发；8.4 外部提供控制；8.5 生产服务提供；8.6 放行；8.7 不合格输出</td><td><b>D</b></td></tr>
<tr><td class="k">9</td><td><b>绩效评价</b></td><td>9.1 监视测量（含顾客满意）；9.2 <b>内部审核</b>；9.3 <b>管理评审</b></td><td><b>C</b></td></tr>
<tr><td class="k">10</td><td><b>改进</b></td><td>10.1 总则；10.2 不合格和纠正措施；10.3 持续改进</td><td><b>A</b></td></tr>
</tbody></table></div>
<div class="note"><b>两条最容易讲错的边界：</b>① 4.2 相关方要"理解"，但除顾客和适用法规外<b>不要求全部满足</b>——把"识别了"写成"都满足了"是常见误判；② 8.4"外部提供"覆盖外包过程和服务，只查采购订单会漏掉外协热处理、外租仓储这些真正风险点。</div>
<div class="quote"><small>划界句</small>4 章问"你为什么这么定"，5—8 章问"你是不是这么干"，9—10 章问"干得好不好、怎么改"。</div>
</section>

<section class="sec" id="qmp">
<div class="sec-h"><span class="no">04</span><h2>七项原则 · 条款的"为什么"</h2><span class="hint">不按优先级排列</span></div>
<p class="lead">ISO 官方明确：七项原则不按优先级排列，重要程度因组织而异、随时间而变。2008 版是八项，2015 版把"与供方互利"改为"关系管理"——不是少一条，是合并和扩容。</p>
<div class="g2">
<div class="icard"><div class="tag">QMP 1-3</div><h3>方向与人</h3><p><b>以顾客为关注焦点</b>：满足要求并努力超越期望。<br><b>领导作用</b>：建立统一宗旨与方向，创造全员能实现目标的内部环境。<br><b>全员积极参与</b>：各级人员胜任、授权、参与，是创造价值的条件。</p></div>
<div class="icard"><div class="tag">QMP 4-7</div><h3>方法与关系</h3><p><b>过程方法</b>：把活动当相互关联的过程管理，而非孤立任务。<br><b>改进</b>：持续改进是过程，不是一次性成就。<br><b>循证决策</b>：以可靠证据而非假设决策。<br><b>关系管理</b>：与顾客、供方、监管、社区等建立牢固关系。</p></div>
</div>
<div class="quote"><small>划界句</small>七项原则是"为什么这么要求"，十章条款是"具体要做什么"——背条款不背原则，审核永远只能查表不能判断。</div>
</section>

<section class="sec" id="ts">
<div class="sec-h"><span class="no">05</span><h2>TS16949 血缘 · 四套地区标准揉成一套</h2><span class="hint">重复认证的代价逼出来的</span></div>
<p class="lead">汽车供应链早年各家为政：北美 QS-9000、德国 VDA 6.1、意大利 AVSQ、法国 EAQF。一家供应商给欧美多家整车厂供货，要准备多套体系、接受多次审核——这不是质量问题，是重复认证的成本问题。</p>
<div class="tl">
<div class="yr key"><b>1996</b><span>主要整车厂与行业协会成立 <b>IATF（国际汽车工作组）</b>，目标是协调国际汽车质量体系规范。</span></div>
<div class="yr"><b>1999</b><span>IATF 创建 <b>ISO/TS 16949 第一版</b>，把四套体系协调成一套。</span></div>
<div class="yr"><b>2002-03-01</b><span>ISO 与 IATF 联合发布 <b>ISO/TS 16949:2002</b>，基于 ISO 9001:2000。同年 4 月三大汽车在底特律宣布供应商须取得该认证。</span></div>
<div class="yr"><b>2009-06-15</b><span>第三版 ISO/TS 16949:2009，融入 ISO 9001:2008。</span></div>
<div class="yr key"><b>2016-10-01</b><span>IATF 发布 <b>IATF 16949:2016</b>，取消并取代 ISO/TS 16949:2009，基于 ISO 9001:2015。</span></div>
</div>
<div class="note warn"><b>最容易讲错的一条：</b>从 ISO/TS 到 IATF <b>不只是改名，是发布主体变了</b>。ISO/TS 16949 是 ISO 的技术规范；IATF 16949:2016 是 IATF 自己发布的标准，ISO 不再是发布方。所以"TS16949 证书"在 2016 年后已过时，现行有效的是 IATF 16949:2016——口语简称可留，标准名不能混。</div>
<div class="quote"><small>划界句</small>TS16949 是 ISO 的技术规范，IATF16949 是汽车行业自己的标准——改名背后是发布权从 ISO 交到了 IATF。</div>
</section>

<section class="sec" id="iatf">
<div class="sec-h"><span class="no">06</span><h2>IATF 16949 · 三层叠加，不是汽车版 9001</h2><span class="hint">ISO 9001 + 行业附加 + 顾客特定</span></div>
<p class="lead">IATF 16949 的十章结构与 ISO 9001:2015 完全对齐，汽车特殊要求以"附加要求"嵌入对应条款。它不替代 ISO 9001，是叠在它上面。</p>
<div class="two">
<div class="icard"><div class="tag">结构</div><h3>三层怎么叠</h3><p><b>第一层</b> ISO 9001 通用要求；<b>第二层</b> 汽车行业附加（CSR 识别、产品安全、变更管理、应急计划、制造现场可行性评审、内审员资格）；<b>第三层</b> 各整车厂顾客特定要求 CSR。</p></div>
<div class="icard"><div class="tag">工具</div><h3>五大核心工具</h3><p>APQP / PPAP / FMEA / SPC / MSA。注意：工具本身多由 AIAG 手册规定，<b>不是 IATF 标准正文逐条写出</b>——把工具手册当标准条款引用是常见错误。</p></div>
</div>
<div class="quote"><small>划界句</small>IATF 16949 不是"汽车版 ISO 9001"，是"ISO 9001 + 汽车行业附加要求 + 顾客特定要求"的三层叠加。</div>
</section>

<section class="sec" id="trans">
<div class="sec-h"><span class="no">07</span><h2>2026 转版 · 内审员盯死这张时间表</h2><span class="hint">IAF 与 ILAC 已合并为 Global ACI</span></div>
<p class="lead">ISO 9001:2026 于 2026-09-16 发布（第六版，36 页），2015 版同日撤销。转版要求由 Global ACI（IAF/ILAC 合并后机构）强制文件 TECH-3-TR 规定，2026-09-16 生效。</p>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:180px">时间节点</th><th>要求</th></tr></thead>
<tbody>
<tr><td class="k">2026-09-16</td><td>2026 版发布；2015 版撤销；Amd 1:2024 同时被取代并入新版</td></tr>
<tr><td class="k">2027-03-31</td><td>认可机构（AB）准备好评审、宣布转版流程</td></tr>
<tr><td class="k">2027-06-30</td><td>认证机构（CAB）提交转版声明与支持文件</td></tr>
<tr><td class="k">2027-09-30</td><td>AB 完成对 CAB 的转版决定</td></tr>
<tr><td class="k"><b>2028-03-31</b></td><td><b>此后新证书 / 初次认证只能按 2026 版</b>，不再签发 2015 版新证书</td></tr>
<tr><td class="k">2028-09-30</td><td>CAB 完成对其获证客户的转版</td></tr>
<tr><td class="k"><b>2029-09-30</b></td><td><b>2015 版证书最后有效期</b>，三年过渡期结束</td></tr>
</tbody></table></div>
<div class="note warn"><b>日期口径提醒：</b>网上常见"2027-03-31 起新发只能 2026 版"的转述，与 Global ACI 强制文件原文（18 months / 31 March 2028）不符。本页以 Global ACI 原文为准。</div>
<p class="lead" style="margin-top:14px"><b>2026 版五个具体变化：</b>① 最高管理者在质量文化与道德行为上的作用被明确（7.3 新增 organizational quality culture and ethical behaviour）；② 风险与机遇分别设置，不再捆成一条；③ 6.3 变更策划新增 e) 如何监视评价、f) 变更沟通、g) 如何评审结果；④ 9.3.2 管理评审输入由"考虑"改为"shall include"并新增相关方需求变化；⑤ 新增资料性附录 A 解释条款意图，<b>不增加任何要求</b>。</p>
<div class="quote"><small>划界句</small>2026 版的篇幅增加主要在附录 A——那是解释，不是新要求；把附录当条款加码，是转版期最典型的过度反应。</div>
</section>

<section class="sec" id="audit">
<div class="sec-h"><span class="no">08</span><h2>内审实操 · 转版期六条判断</h2><span class="hint">对内审员最直接的部分</span></div>
<div class="two">
<div class="icard"><div class="tag">判断 1-3</div><h3>准则与文件</h3><p><b>①</b> 客户未主动申请转版前，监督审核仍按 2015 版为准则，可结合监督同步申请转版审核。<br><b>②</b> 无需全盘重写体系文件——演进式修订，对照识别差距、在原文件上增补即可。<br><b>③</b> 提前升版不等于不符合：审核准则仍是 2015 版时，只要运行满足 2015 要求，文件提前升版不判不符合。</p></div>
<div class="icard"><div class="tag">判断 4-6</div><h3>证据与边界</h3><p><b>④</b> 质量文化不能只停留在宣导——需管理层推动、全员知晓、落地实践的可核查证据。<br><b>⑤</b> 气候变化不能一句"不相关"带过——必须系统评估并留存书面理由，评估记录是审核必备证据。<br><b>⑥</b> 风险与机遇分开 ≠ 必须做两张表——标准未强制独立表单或新增二阶程序文件。</p></div>
</div>
<div class="note"><b>汽车行业双时钟：</b>IATF 16949 第二版计划 2027 年中发布（SC-2026-005 公报），过渡期结束与 ISO 9001 换版同步（2029-09-30）。汽车零部件企业的 ISO 转版与 IATF 转版要一起排，不能各做各的。</div>
<div class="quote"><small>划界句</small>2026 版不是让你重建体系，是让你把"领导、文化、变更、风险与机遇"这四件事从 wallpaper 变成 evidence。</div>
</section>

<section class="sec" id="myth">
<div class="sec-h"><span class="no">09</span><h2>破除十二条常见误区</h2><span class="hint">内审现场最常撞上的</span></div>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:44px">#</th><th style="width:280px">误区</th><th>正解</th></tr></thead>
<tbody>
<tr><td class="k">1</td><td>ISO 9001 是产品质量标准</td><td>管的是质量管理体系要求，不规定产品技术指标</td></tr>
<tr><td class="k">2</td><td>通过认证 = 产品质量好</td><td>认证只证明体系符合标准，不保证每批产品合格</td></tr>
<tr><td class="k">3</td><td>2015 版取消了质量手册</td><td>取消的是强制名称和固定格式，改成"成文信息"</td></tr>
<tr><td class="k">4</td><td>基于风险思维 = 必须建风险管理程序</td><td>不要求正式风险管理程序，也不要求固定风险矩阵</td></tr>
<tr><td class="k">5</td><td>相关方需求都要满足</td><td>要识别、要评价哪些转化为体系要求；除顾客和法规外不要求全部满足</td></tr>
<tr><td class="k">6</td><td>只适用制造业</td><td>适用任何规模行业类型，含服务、医疗、教育、公共部门</td></tr>
<tr><td class="k">7</td><td>认证是强制的</td><td>自愿；非认证组织实施也能获益</td></tr>
<tr><td class="k">8</td><td>要求用 AI / 数字工具</td><td>不要求任何特定技术，只要求把技术当潜在风险或机遇考虑</td></tr>
<tr><td class="k">9</td><td>正在变成气候标准</td><td>仍是质量管理体系标准；只要求判断气候是否相关议题</td></tr>
<tr><td class="k">10</td><td>TS16949 是 ISO9001 的升级版</td><td>是行业附加要求叠加，非通用升级；非汽车企业不需要</td></tr>
<tr><td class="k">11</td><td>新版发布 = 老证书立即失效</td><td>三年过渡期至 2029-09-30</td></tr>
<tr><td class="k">12</td><td>八大原则沿用至今</td><td>2015 起是七项，"与供方互利"改为"关系管理"，合并扩容</td></tr>
</tbody></table></div>
</section>

<section class="sec" id="quote">
<div class="sec-h"><span class="no">10</span><h2>划界句 · 把整页收成十二句</h2><span class="hint">讲概念 · 破误区 · 一口气说完</span></div>
<div class="notes">
<div class="note"><b>01</b> ISO 9001 不是"最好的质量管理方法"，是"采购方最低限度能信你"的通用凭证。</div>
<div class="note"><b>02</b> 1987—1994 年的 9001/9002/9003 是三选一，不是三级深浅；2000 年起才合成一本、按过程裁剪。</div>
<div class="note"><b>03</b> 2000 版把"质量管理"从管部门改成了管过程——要素会全部合格，过程才会真正跑通。</div>
<div class="note"><b>04</b> 2015 版把"质量手册"改叫"成文信息"，不是取消文件，是取消文件的固定格式。</div>
<div class="note"><b>05</b> 2026 版的篇幅增加主要在附录 A——那是解释，不是新要求；把附录当条款加码，是转版期最典型的过度反应。</div>
<div class="note"><b>06</b> 4 章问"你为什么这么定"，5—8 章问"你是不是这么干"，9—10 章问"干得好不好、怎么改"。</div>
<div class="note"><b>07</b> 七项原则是"为什么这么要求"，十章条款是"具体要做什么"——背条款不背原则，审核永远只能查表不能判断。</div>
<div class="note"><b>08</b> TS16949 是 ISO 的技术规范，IATF16949 是汽车行业自己的标准——改名背后是发布权从 ISO 交到了 IATF。</div>
<div class="note"><b>09</b> IATF 16949 不是"汽车版 ISO 9001"，是"ISO 9001 + 汽车行业附加要求 + 顾客特定要求"的三层叠加。</div>
<div class="note"><b>10</b> 2026 版不是让你重建体系，是让你把"领导、文化、变更、风险与机遇"这四件事从 wallpaper 变成 evidence。</div>
<div class="note"><b>11</b> 认证证明的是体系在跑，不是产品在好——这两件事差着整条产线。</div>
<div class="note"><b>12</b> 标准不写"你必须怎么做"，只写"你必须证明你在做"——质量管理最终是证据管理。</div>
</div>
</section>

<section class="sec" id="ref">
<div class="sec-h"><span class="no">11</span><h2>来源与边界</h2><span class="hint">A/B/C 分级 · 待核实不写死</span></div>
<div class="src">
<div class="srclist"><b>A 级 · 官方 / 原始规则</b><br>ISO 官网标准详情页 ISO 9001:2015（standard/62085）与 ISO 9001:2026（standard/88464）：状态、发布日、版次、页数、FAQ、生命周期时间线｜ISO 官网《Quality management principles》（pub100080）：七项原则原文｜ISO 9001:2015 官方 OBP 在线浏览平台：十章目录与引言原文｜ISO 9001:2015 for Small Enterprises 官方预览 PDF｜Global ACI 强制文件 TECH-3-TR_2029-09-30 (M) ISO 9001:2026 Transition：转版时间表与条款 6.3/7.3/9.3.2 改动｜标准信息服务网（市场监管总局审评中心）2026-09-23 新版发布解读｜中国质量认证中心（CQC）IATF 16949 认证简介</div>
<div class="srclist"><b>B 级 · 权威机构解读</b><br>SGS 通标《ISO 9001:2026 核心变化要点 高频问题答疑》｜AFNOR International 中文版转版解读｜QPortal 转版日期核对与 ISO 9000:2026 说明｜Advisera 2015 vs 2008 对比信息图（源流链）｜中国质量新闻网 2015 版解读（22 个通用术语）｜卓越质量智库十章逻辑解读｜格略咨询 IATF16949 第二版公报解读</div>
<div class="srclist"><b>C 级 · 行业媒体 / 百科</b><br>百度百科、搜狗百科相关词条——仅作线索，页面不写死年份。</div>
</div>
<div class="note warn"><b>待核实（页面不写死）：</b>① 发布日 9/16 vs 国内宣贯 10/23 两说；② 证书数量 ISO 官网 100 万 / AFNOR 147 万 / 百度 89 万，统计口径不同；③ 国内 GB/T 19001 换版"在研"，未见正式发布日；④ IATF 16949 第二版仅公报方向、无正式文本；⑤ QS-9000 首版 1987/1994 两说，页面写"1990 年代"；⑥ NATO AQAP 首版 1968/1969 两说；⑦ 气候修正案写入 4.1 还是 4.2 两说；⑧"新发证书只能 2026 版"日期国内转述 2027-03-31 与 Global ACI 2028-03-31 冲突，本页以 Global ACI 为准。</div>
<div class="cardrow" style="margin-top:16px">
<a class="cardlink" href="/management/ipd/">IPD · 管投资流向</a>
<a class="cardlink" href="/management/tnga/">TNGA · 管技术底座</a>
<a class="cardlink" href="/management/npds/">NPDS · 管开发路径</a>
<a class="cardlink" href="/management/apqp/">APQP · 管投产放行</a>
<a class="cardlink" href="/management/npi/">NPI · 管消费电子硬件验证</a>
<a class="cardlink" href="/management/gtds/">GTDS · 管技术成熟度门禁</a>
<a class="cardlink" href="/scm/orchestrate/quality-cost/">质量成本 · 横切辅线</a>
<a class="cardlink" href="/scm/">SCOR 主线树 · Fulfill 履约</a>
</div>
</section>

</main>
<footer>© Aegis Delve · 管理方法 · ISO 9001 与 IATF 16949 质量体系</footer>
<a id="backhome" href="/" title="返回作品目录">← 目录</a>
</body></html>
'''

out = BASE / 'management/iso9001/index.html'
out.parent.mkdir(parents=True, exist_ok=True)
head = make_head('ISO 9001 与 IATF 16949 质量体系深度调研 — Aegis Delve',
                 'https://aegisdelve.com/management/iso9001/')
out.write_text(head + BODY, encoding='utf-8')
print('written:', out, out.stat().st_size, 'bytes')
