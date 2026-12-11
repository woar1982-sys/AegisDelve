#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成管理方法专题三页：APQP / NPI / GTDS。样式复用 IPD 页 <style> 块。"""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
HOME = ROOT.parent
IPD = ROOT / 'ipd' / 'index.html'

# 复用 IPD 页完整样式（含通用组件与专题补充样式）
ipd_html = IPD.read_text(encoding='utf-8')
STYLE = re.search(r'<style>(.*?)</style>', ipd_html, re.S).group(1)

OTHER = (
    '<a href="/management/ipd/">IPD · 管投资</a> ｜ '
    '<a href="/management/tnga/">TNGA · 管架构</a> ｜ '
    '<a href="/management/npds/">NPDS · 管路径</a> ｜ '
    '<a href="/management/apqp/">APQP · 管放行</a> ｜ '
    '<a href="/management/npi/">NPI · 管验证</a> ｜ '
    '<a href="/management/gtds/">GTDS · 管技术成熟度</a> ｜ '
    '<a href="/management/iso9001/">ISO9001 · 管质量体系</a>'
)

# ---------- 通用工具 ----------
def sec(no, ident, title, hint, lead, body):
    return (f'<section class="sec" id="{ident}">\n'
            f'<div class="sec-h"><span class="no">{no}</span><h2>{title}</h2><span class="hint">{hint}</span></div>\n'
            f'<p class="lead">{lead}</p>\n{body}\n</section>\n')

def make_head(title, canonical, h1, sub, tags):
    return ('<!doctype html><html lang="zh-CN" data-content-ver="1.0"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            f'<title>{title} — Aegis Delve</title>'
            f'<link rel="canonical" href="https://aegisdelve.com{canonical}"><style>{STYLE}</style></head>\n'
            '<body>\n<header><div class="hd"><a class="brand" href="/">Aegis Delve</a><nav>\n'
            + NAV[canonical] +
            '</nav></div></header>\n<main>\n<section class="hero">\n'
            f'<div class="kick">{tags[0]}</div>\n<h1>{h1}</h1>\n<p class="sub">{sub}</p>\n'
            f'<div class="tags"><span>{tags[0]}</span><span>数据口径截至 2026-12-09</span><span>单文件离线可运行</span></div>\n'
            '</section>\n')

NAV = {}

def make_page(canonical, content, footer):
    return content + '</main>\n<footer>© Aegis Delve · ' + footer + '</footer>\n<a id="backhome" href="/" title="返回作品目录">← 目录</a>\n</body></html>\n'

def write(slug, html):
    d = ROOT / slug
    d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(html, encoding='utf-8')
    print(f'wrote {d / "index.html"}  ({len(html)} bytes)')

# =====================================================================
# 1. APQP
# =====================================================================
NAV['/management/apqp/'] = (
    '<a href="#source">源流</a><a href="#frame">五阶段</a><a href="#gate">PPAP</a>'
    '<a href="#evidence">证据链</a><a href="#v3">第三版</a><a href="#pos">位置</a>'
    '<a href="#link">联动</a><a href="#land">落地</a><a href="#ref">来源</a>\n')

apqp_head = make_head(
    'APQP 先期产品质量策划 · 把变更挡在量产之前',
    '/management/apqp/',
    '"APQP 不是质量部的表格"：<em>判断它有没有落地，只看 PPAP 是不是真的拦住过量产</em>',
    '这一页讲清 APQP 从福特 AQP 到 AIAG 三版的源流、五阶段与三大控制计划、PPAP 放行机制，以及 2024 第三版改了什么。'
    '后半段把它和 VDA 6.3/6.5、IATF 16949、GVDP 放进一张表——它们不是竞争关系，是同一个证据链的不同层。',
    ('管理方法 · 投产放行专题',))

apqp_svg = '''<div class="scroll-x">
<svg viewBox="0 0 1200 420" width="1200" height="420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="APQP 五阶段与三大控制计划">
<rect width="1200" height="420" fill="#ffffff"/>
<text x="30" y="34" font-size="17" font-weight="600" fill="#183e3b">APQP 五阶段 · 相互重叠，不是串行交接</text>
<text x="30" y="58" font-size="12" fill="#647770">每一阶段的输出是下一阶段的输入；三大控制计划随成熟度切换，最终以 PPAP 批准放行量产</text>
<g font-size="12" text-anchor="middle">
<rect x="30" y="82" width="212" height="58" rx="9" fill="#e1f5ee" stroke="#007d7b"/><text x="136" y="106" font-size="13" font-weight="600" fill="#044c45">1 计划和定义</text><text x="136" y="128" fill="#307a72">顾客需求 · 可行性 · 多方论证</text>
<rect x="258" y="82" width="212" height="58" rx="9" fill="#e1f5ee" stroke="#007d7b"/><text x="364" y="106" font-size="13" font-weight="600" fill="#044c45">2 产品设计和开发</text><text x="364" y="128" fill="#307a72">DFMEA · 设计评审 · 样件</text>
<rect x="486" y="82" width="212" height="58" rx="9" fill="#e6f1fb" stroke="#185fa5"/><text x="592" y="106" font-size="13" font-weight="600" fill="#154a7c">3 过程设计和开发</text><text x="592" y="128" fill="#3a6f9e">PFMEA · MSA · 包装规范</text>
<rect x="714" y="82" width="212" height="58" rx="9" fill="#faeeda" stroke="#854f0b"/><text x="820" y="106" font-size="13" font-weight="600" fill="#854f0b">4 产品和过程确认</text><text x="820" y="128" fill="#996b28">试生产 · Cpk/Ppk · PPAP</text>
<rect x="942" y="82" width="212" height="58" rx="9" fill="#f1efe8" stroke="#5f5e5a"/><text x="1048" y="106" font-size="13" font-weight="600" fill="#5f5e5a">5 反馈评定和纠正</text><text x="1048" y="128" fill="#7d7b74">减变差 · FMEA 回写</text>
</g>
<g stroke="#88938a" stroke-width="1.5" marker-end="url(#a1)">
<defs><marker id="a1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#88938a"/></marker></defs>
<line x1="242" y1="111" x2="256" y2="111"/><line x1="470" y1="111" x2="484" y2="111"/><line x1="698" y1="111" x2="712" y2="111"/><line x1="926" y1="111" x2="940" y2="111"/>
</g>
<text x="30" y="184" font-size="13" font-weight="600" fill="#044c45">三大控制计划 · 同一份产品，三种成熟度</text>
<g font-size="11.5" text-anchor="middle">
<rect x="80" y="198" width="300" height="44" rx="7" fill="#ffffff" stroke="#007d7b" stroke-width="1.3"/><text x="230" y="216" font-weight="600" fill="#044c45">样件控制计划</text><text x="230" y="233" fill="#307a72">原型阶段 · 尺寸/材料初验</text>
<rect x="450" y="198" width="300" height="44" rx="7" fill="#ffffff" stroke="#185fa5" stroke-width="1.3"/><text x="600" y="216" font-weight="600" fill="#154a7c">试生产控制计划</text><text x="600" y="233" fill="#3a6f9e">试生产 · 全尺寸全特性检验</text>
<rect x="820" y="198" width="300" height="44" rx="7" fill="#ffffff" stroke="#854f0b" stroke-width="2"/><text x="970" y="216" font-weight="600" fill="#854f0b">生产控制计划</text><text x="970" y="233" fill="#996b28">量产 · 抽样频率与反应计划</text>
</g>
<line x1="30" y1="276" x2="1170" y2="276" stroke="#d5dfd5"/>
<text x="30" y="304" font-size="13" font-weight="600" fill="#993c1d">放行门 · PPAP 生产件批准程序</text>
<rect x="30" y="318" width="1140" height="52" rx="9" fill="#fdf8f5" stroke="#e6c9be"/>
<text x="50" y="340" font-size="12" fill="#993c1d">提交等级 1–5 由顾客指定｜全尺寸报告 · 材料报告 · PFMEA · 控制计划 · MSA · 过程能力 · 样件保证书</text>
<text x="50" y="360" font-size="12" font-weight="600" fill="#993c1d">批准的不是"这个零件合格"，而是"这个过程有能力持续做出合格件"</text>
<text x="30" y="398" font-size="12.5" font-weight="600" fill="#044c45">核心纪律：预防优于纠正 —— 把变更挡在量产之前，而不是量产后靠 8D 追</text>
</svg>
<div class="cap">APQP 五阶段 · 三大控制计划 · PPAP 放行门</div></div>'''

apqp_sections = ''.join([
sec('01','source','源流 · 从福特 AQP 到 AIAG 三版','先正本清源',
    'APQP 不是某一家车企的内控流程。它的雏形是福特的 AQP，后来被三大车企联合标准化，成为整个北美乃至全球汽车供应链的通用语言。',
'''<div class="tl">
<div class="yr"><b>1980s初</b><span>福特汽车使用 <b>AQP</b>（Advanced Quality Planning）帮助供应商提高产品开发质量，效果不错。</span></div>
<div class="yr key"><b>1988</b><span>AIAG 提出 APQP。通用、福特、克莱斯勒专家组成任务组，联合 ASQC 汽车部门，花<b>五年</b>分析美国、欧洲、日本的设计与制造，尤其关注当时打入美国市场的日本车企。</span></div>
<div class="yr key"><b>1994</b><span>第一版 APQP 手册发布，成为 <b>QS-9000</b> 体系的主方法。同年上海通用成立，APQP 由此进入中国汽车工业。</span></div>
<div class="yr"><b>2006</b><span>ISO/TS 16949 替代 QS-9000，APQP 成为供应链强制要求。</span></div>
<div class="yr"><b>2008</b><span>APQP 第二版发布，沿用十余年。</span></div>
<div class="yr key"><b>2024-03-01</b><span>AIAG 发布<b>第三版</b>，同时把控制计划拆出为独立的 CP-1 手册——这是一个信号：控制计划本身已经复杂到需要单独成册。</span></div>
</div>
<div class="note"><b>为什么是它而不是某家 OEM 流程：</b>一家 Tier1 同时供大众、丰田、通用，不可能给每家走一套开发流程。APQP 就是那个最大公约数——主机厂要求往下传，供应商证据往上传，一套语言走完。</div>'''),

sec('02','frame','框架 · 五阶段相互重叠','不是接力赛',
    'APQP 的五个阶段常被画成串行的瀑布，但手册的原意是重叠推进：第一阶段就为第二阶段铺路。理解这一点，才不会把它做成五张签字表。',
    apqp_svg),

sec('03','gate','放行门 · PPAP 批准的不是零件','是过程能力',
    'PPAP（生产件批准程序）是 APQP 第五阶段前的最后一道闸。它决定供应商能不能正式供货——但判断对象常被搞错。',
'''<div class="two">
<div class="pane money"><h3>顾客要的是什么 <span class="en">What</span></h3><div class="big">证据齐全、过程稳定、风险可控</div>
<ul><li>提交等级 1–5，由顾客指定</li><li>全尺寸检验报告、材料/性能试验报告</li><li>PFMEA、控制计划、MSA、过程能力研究</li><li>样件保证书、包装与标签确认</li></ul></div>
<div class="pane tech"><h3>常见误解 <span class="en">Misread</span></h3><div class="big">"样品合格就可以供货了"</div>
<ul><li class="bad">样品合格 ≠ 过程有能力</li><li class="bad">一次合格 ≠ 持续合格</li><li class="bad">把 PPAP 当交资料，不做过程能力验证</li><li>真正的判断：Cpk/Ppk 达标、测量系统可信、反应计划可执行</li></ul></div>
</div>
<div class="quote"><small>划界句</small>PPAP 批准的不是零件，是过程有能力稳定做出合格件。</div>
<div class="note"><b>和 IPD 的DCP 对比：</b>DCP 问"值不值得继续投钱"，PPAP 问"有没有资格开始供货"。一个管投资流向，一个管供应资格——都是闸门，但闸的是完全不同的东西。</div>'''),

sec('04','evidence','证据链 · 三大控制计划与五大工具','结构化的证据，不是表格',
    'APQP 本质是一条证据链：要求从顾客往下传，证据从过程往上传。核心工具是五大手册，控制计划在 2024 年独立成册。',
'''<div class="layer"><div class="lb l1">策划</div><div class="lc"><b>APQP</b> 规定步骤与节奏 —— 哪一步交什么、谁负责、什么时候完成</div></div>
<div class="layer"><div class="lb l2">分析</div><div class="lc"><b>DFMEA / PFMEA</b> 预先识别失效模式；<b>MSA</b> 证明测量系统可信；<b>SPC</b> 监控过程是否受控</div></div>
<div class="layer"><div class="lb l3">放行</div><div class="lc"><b>PPAP</b> 把前面所有证据打包提交，由顾客批准量产资格</div></div>
<div class="layer"><div class="lb l4">载体</div><div class="lc"><b>控制计划</b>（样件 / 试生产 / 生产三阶段）把 FMEA 的结论落成可执行的检验频率与反应计划</div></div>
<div class="cards tri" style="margin-top:16px">
<div class="card"><h3>① 多方论证小组 <span class="en">CFT</span></h3><p>研发、工程、质量、制造、采购、材料、销售、顾客、供方共同参与。成员不是代表所在部门，而是代表一项职能。</p><div class="k"><b>作用：</b>把部门墙拆成职能网</div></div>
<div class="card"><h3>② 同步工程 <span class="en">CE</span></h3><p>产品设计与过程设计并行推进，第一阶段就为第二阶段铺路，用重叠换周期。</p><div class="k"><b>作用：</b>缩短开发周期、避免晚期更改</div></div>
<div class="card"><h3>③  feedback 闭环 <span class="en">PDCA</span></h3><p>第五阶段把量产反馈回写 FMEA 与控制计划，减变差、减报废、沉淀经验。</p><div class="k"><b>作用：</b>让第 N+1 个项目站在第 N 个项目肩上</div></div>
</div>
<div class="note"><b>划界：</b>APQP 管"步骤和证据"，FMEA 管"风险识别"，控制计划管"日常怎么控"。一棵树上的三个部位，不是三套体系。</div>'''),

sec('05','v3','第三版 · 2024 年改了什么','手册不是一成不变',
    'APQP 第三版是一次结构性扩容：控制计划独立成册，同时把采购、供应商风险、产能和变更管理正式纳入。',
'''<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:220px">变化</th><th style="width:300px">第二版（2008）</th><th>第三版（2024）</th></tr></thead>
<tbody>
<tr><td class="k">控制计划</td><td>包含在 APQP 手册内</td><td><b>独立为 CP-1 手册</b>，内容大幅扩充</td></tr>
<tr><td class="k">采购与供应商</td><td>作为过程设计的背景</td><td>新增<b>采购</b>章节、<b>高风险供应商评估</b></td></tr>
<tr><td class="k">产能</td><td>隐含在过程能力里</td><td>新增<b>产能规划</b>要求</td></tr>
<tr><td class="k">变更</td><td>散见于各阶段</td><td>新增<b>变更管理</b>章节</td></tr>
<tr><td class="k">项目度量</td><td>无独立章节</td><td>新增<b>项目指标</b>与<b>风险评估缓解计划</b></td></tr>
<tr class="trend"><td>方向</td><td colspan="2">从"产品质量策划"扩展为<b>端到端项目质量治理</b>——APQP 不再只管工程部门的事</td></tr>
</tbody></table></div>
<div class="note"><b>口径提醒：</b>第三版的英文原名仍为 APQP，中文常译"产品质量先期策划"。网络上"APQP 第四版"等说法未见 AIAG 官方确认，不采信。</div>'''),

sec('06','pos','位置 · 和 VDA / IATF / GVDP 不是竞争关系','同一个证据链的不同层',
    '把 APQP、VDA 6.3、IATF 16949 和 GVDP 放一张表比高低，是选型时最常见的错位。它们回答的是不同问题。',
'''<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:130px">体系</th><th style="width:230px">回答什么问题</th><th style="width:190px">谁强制</th><th>和 APQP 的关系</th></tr></thead>
<tbody>
<tr><td class="k">APQP</td><td>开发到投产要交哪些证据</td><td>AIAG 手册 / 顾客特殊要求</td><td>本页主体 —— 证据链本身</td></tr>
<tr><td class="k">PPAP</td><td>有没有资格开始供货</td><td>顾客批准</td><td>APQP 第四/五阶段的放行门</td></tr>
<tr><td class="k">IATF 16949</td><td>质量体系有没有建立</td><td>第三方认证</td><td>顶层框架，APQP 是其核心工具之一</td></tr>
<tr><td class="k">VDA 6.3</td><td>过程受不受控（审"因"）</td><td>德系 OEM 的 CSR 强制</td><td>横向验证 APQP 落没落地</td></tr>
<tr><td class="k">VDA 6.5</td><td>实物合不合格（验"果"）</td><td>德系 OEM 的 CSR 强制</td><td>反向验证过程审核有没有真落地</td></tr>
<tr><td class="k">GVDP</td><td>整车项目分几段、在哪放行</td><td>通用内部 / 上汽本地化</td><td>主机厂内部流程，向供应商输出 APQP 要求</td></tr>
</tbody></table></div>
<div class="note"><b>VDA 6.3 硬数据：</b>2023 版 P2–P7 共 <b>59 个提问</b>，其中 P6 生产过程占 <b>26 个</b>（权重最高）；P1 潜在供方分析用红黄绿灯，不计入 A/B/C 定级。缺陷在 VDA 6.5 中分 A（安全法规）/B（功能）/C（外观）三级，算 QKZ 质量指数。<b>以 VDA 官方文本为准</b>，培训机构的条款整理只作索引。</div>'''),

sec('07','link','联动 · 和诊断工具包接起来','证据链 = 数据 Owner + Baseline',
    '你做的 SCOR 诊断模板 V1.0 里那三个设计点——数据 Owner 署名、Baseline V1.0 标记、流程文档清单——本质和 APQP 是同一个思路。',
'''<div class="cards tri">
<div class="card"><h3>① Owner 署名</h3><p>每张表标数据 Owner / 填表人 / 审核人。责任落到具体岗位，而不是"相关部门"。</p><div class="k"><b>对应 APQP：</b>多方论证小组的职能分工</div></div>
<div class="card"><h3>② Baseline V1.0</h3><p>诊断数据打版本标记，后续变化可追溯、可对比。</p><div class="k"><b>对应 APQP：</b>三大控制计划随成熟度切换版本</div></div>
<div class="card"><h3>③ 流程文档清单</h3><p>T09 预设 25 项流程，把"有没有文档"变成可核对项。</p><div class="k"><b>对应 APQP：</b>「交付物齐全才放行」的闸门逻辑</div></div>
</div>
<div class="quote"><small>划界句</small>APQP 不是质量部的表格，是主机厂和供应商之间的通用语言。</div>
<div class="note"><b>一个可以直接用的判断：</b>看一家供应商的 APQP 是真是假，别数表格有多少份——问三个问题：① DFMEA 的结论有没有落进 PFMEA 和控制计划？② 控制计划的检验频率有没有随试生产数据调整过？③ PPAP 之后发生过设计变更，有没有重新提交？三问答不上来，资料再漂亮也是补的。</div>'''),

sec('08','land','落地 · 供应链上怎么用','六步，从立项到量产',
    'APQP 的落地顺序可以浓缩成六步。关键不是第一步做得多细，而是第五步有没有真的拦住过一次量产。',
'''<div class="panel">
<p><b>第 1 步</b> 立项时组多方论证小组，把顾客要求转成可验证的特性清单。</p>
<p><b>第 2 步</b> 产品设计与开发阶段做 DFMEA，识别设计失效模式，输出样件控制计划。</p>
<p><b>第 3 步</b> 过程设计与开发阶段做 PFMEA、MSA、过程流程图，输出试生产控制计划。</p>
<p><b>第 4 步</b> 试生产跑够批量，做 Cpk/Ppk 能力研究和全尺寸全特性检验。</p>
<p><b>第 5 步</b> 提交 PPAP，由顾客批准。<b>这一步必须保留"不批准"的权力</b>——从没退回过任何供应商，说明闸门没装。</p>
<p><b>第 6 步</b> 量产后把反馈回写 FMEA 与控制计划，进入下一轮改进。</p>
</div>
<div class="note warn"><b>四个最常见的坑：</b>把 APQP 当质量部独角戏（研发采购不进来）｜FMEA 与控制计划两张皮（风险识别了但没落进检验频率）｜PPAP 只交资料不验过程能力｜变更发生后不重新提交。</div>'''),

sec('09','ref','来源与边界','按可靠度分级',
    'APQP 有 AIAG 官方手册，但网上大量"解读"混入了各车企的本地变体。按来源分级用。',
'''<div class="srclist">
<div class="src"><b>A 级 · 一手 / 官方</b><br>AIAG《Advanced Product Quality Planning and Control Plan》第一版 1994 / 第二版 2008 / <b>第三版 2024-03-01</b>；AIAG《Control Plan CP-1》独立手册；AIAG FMEA / MSA / SPC / PPAP 系列手册；IATF 16949:2016 标准；VDA 6.3:2023 官方提问表；VDA 6.5 产品审核。</div>
<div class="src"><b>B 级 · 二手但结构可信</b><br>Wikiwand / 百度百科 APQP 词条用于交叉验证年份与阶段划分（1988 起源、1994 首版、2024 三版）｜ipdwiki APQP 起源与五大工具整理｜禅道图书馆 GVDP 解读｜中质捷 VDA 6.3 2023 条款证据对照表（明确声明以官方文本为准）｜泛亚 VDA 6.1/6.3/6.5 标准说明。</div>
<div class="src"><b>C 级 · 仅作线索</b><br>各类培训机构"APQP 第四版"及独有数字未见 AIAG 官方确认，未采信；具体企业的 APQP 实施细节多为二手转述，未作为机制依据。</div>
</div>
<div class="note warn"><b>待核实：</b>APQP 第三版五阶段的官方中文译名｜Ford AQP 原始文档（1980s）是否可公开获取｜"上海通用 1996 年引入 APQP"的一手佐证｜VDA 6.3 2023 版 59 问的官方计数。</div>
<div class="panel" style="margin-top:16px"><b>接站内：</b><br>''' + OTHER + '''
</div>'''),
])

write('apqp', make_page('/management/apqp/', apqp_head + ''.join(apqp_sections),
                        '管理方法 · APQP 先期产品质量策划'))

# =====================================================================
# 2. NPI
# =====================================================================
NAV['/management/npi/'] = (
    '<a href="#axi">公理</a><a href="#frame">九阶段</a><a href="#gate">三道门</a>'
    '<a href="#exit">放行</a><a href="#samsung">三星对照</a><a href="#scope">口径</a>'
    '<a href="#auto">对照汽车</a><a href="#land">落地</a><a href="#ref">来源</a>\n')

npi_head = make_head(
    'NPI 新产品导入 · EVT/DVT/PVT 三道门',
    '/management/npi/',
    '"NPI 不是一套流程"：<em>判断它有没有落地，只看 DVT 有没有真的冻过 BOM</em>',
    '这一页讲清消费电子硬件从 POC 到 EOL 的九阶段、EVT/DVT/PVT 三道门各自验什么、变更成本指数上升的公理，'
    '以及三星官方 PLC 的对照。后半段把消费电子和汽车的验证哲学放在一起——一个靠分层放行，一个靠长周期重验证。',
    ('管理方法 · 消费电子硬件专题',))

npi_svg = '''<div class="scroll-x">
<svg viewBox="0 0 1200 440" width="1200" height="440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="消费电子硬件 NPI 九阶段与三道验证门">
<rect width="1200" height="440" fill="#ffffff"/>
<text x="30" y="34" font-size="17" font-weight="600" fill="#183e3b">NPI 九阶段 · 从概念验证到生命周期终结</text>
<text x="30" y="58" font-size="12" fill="#647770">业内通行重构（苹果从未公开官方流程手册）；变更成本随阶段推进指数上升</text>
<g font-size="11.5" text-anchor="middle">
<rect x="30" y="82" width="122" height="46" rx="7" fill="#f1efe8" stroke="#5f5e5a"/><text x="91" y="102" font-weight="600" fill="#5f5e5a">POC</text><text x="91" y="119" fill="#7d7b74">概念验证</text>
<rect x="162" y="82" width="122" height="46" rx="7" fill="#f1efe8" stroke="#5f5e5a"/><text x="223" y="102" font-weight="600" fill="#5f5e5a">PROTO</text><text x="223" y="119" fill="#7d7b74">整机原型</text>
<rect x="294" y="82" width="122" height="46" rx="7" fill="#e6f1fb" stroke="#185fa5" stroke-width="2"/><text x="355" y="102" font-weight="600" fill="#154a7c">EVT</text><text x="355" y="119" fill="#3a6f9e">工程验证</text>
<rect x="426" y="82" width="122" height="46" rx="7" fill="#faeeda" stroke="#854f0b" stroke-width="2"/><text x="487" y="102" font-weight="600" fill="#854f0b">DVT</text><text x="487" y="119" fill="#996b28">设计验证</text>
<rect x="558" y="82" width="122" height="46" rx="7" fill="#e1f5ee" stroke="#007d7b" stroke-width="2"/><text x="619" y="102" font-weight="600" fill="#044c45">PVT</text><text x="619" y="119" fill="#307a72">生产验证</text>
<rect x="690" y="82" width="122" height="46" rx="7" fill="#e1f5ee" stroke="#007d7b"/><text x="751" y="102" font-weight="600" fill="#044c45">MP</text><text x="751" y="119" fill="#307a72">量产</text>
<rect x="822" y="82" width="122" height="46" rx="7" fill="#f1efe8" stroke="#5f5e5a"/><text x="883" y="102" font-weight="600" fill="#5f5e5a">EOP</text><text x="883" y="119" fill="#7d7b74">停产</text>
<rect x="954" y="82" width="122" height="46" rx="7" fill="#f1efe8" stroke="#5f5e5a"/><text x="1015" y="102" font-weight="600" fill="#5f5e5a">Service</text><text x="1015" y="119" fill="#7d7b74">售后支持</text>
<rect x="1086" y="82" width="84" height="46" rx="7" fill="#f1efe8" stroke="#5f5e5a"/><text x="1128" y="102" font-weight="600" fill="#5f5e5a">EOL</text><text x="1128" y="119" fill="#7d7b74">退役</text>
</g>
<g stroke="#88938a" stroke-width="1.3" marker-end="url(#a2)">
<defs><marker id="a2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#88938a"/></marker></defs>
<line x1="152" y1="105" x2="160" y2="105"/><line x1="284" y1="105" x2="292" y2="105"/><line x1="416" y1="105" x2="424" y2="105"/><line x1="548" y1="105" x2="556" y2="105"/><line x1="680" y1="105" x2="688" y2="105"/><line x1="812" y1="105" x2="820" y2="105"/><line x1="944" y1="105" x2="952" y2="105"/><line x1="1076" y1="105" x2="1084" y2="105"/>
</g>
<text x="30" y="172" font-size="13" font-weight="600" fill="#993c1d">三道门 · 验的不是同一件事</text>
<g font-size="11.5" text-anchor="middle">
<rect x="250" y="186" width="210" height="60" rx="8" fill="#ffffff" stroke="#185fa5" stroke-width="1.5"/><text x="355" y="206" font-weight="600" fill="#154a7c">EVT · 设计能不能跑</text><text x="355" y="224" fill="#3a6f9e">工程样机 · 电气/结构/热/EMI</text><text x="355" y="240" fill="#3a6f9e">建 Issue→ECN→Re-test 闭环</text>
<rect x="490" y="186" width="210" height="60" rx="8" fill="#ffffff" stroke="#854f0b" stroke-width="2"/><text x="595" y="206" font-weight="600" fill="#854f0b">DVT · 设计能不能造</text><text x="595" y="224" fill="#996b28">量产材料工艺 · 法规与可靠性</text><text x="595" y="240" fill="#993c1d">冻 M-BOM · FAI 通过</text>
<rect x="730" y="186" width="210" height="60" rx="8" fill="#ffffff" stroke="#007d7b" stroke-width="1.5"/><text x="835" y="206" font-weight="600" fill="#044c45">PVT · 工厂能不能稳定造</text><text x="835" y="224" fill="#307a72">量产方式小规模跑一遍</text><text x="835" y="240" fill="#307a72">节拍 · FPY · 物料到位率</text>
</g>
<line x1="30" y1="278" x2="1170" y2="278" stroke="#d5dfd5"/>
<text x="30" y="306" font-size="13" font-weight="600" fill="#044c45">贯穿全程的公理 · 变更成本随时间指数上升</text>
<rect x="30" y="320" width="1140" height="46" rx="9" fill="#fdf8f5" stroke="#e6c9be"/>
<text x="50" y="348" font-size="12.5" fill="#993c1d">早期改电路便宜；量产后一个设计失误 = 返修 + 模具报废 + 品牌损失。所有门都是为在成本爆炸前把问题拦住。</text>
<text x="30" y="395" font-size="12.5" font-weight="600" fill="#044c45">判断落地：DVT 有没有真的冻过 BOM、PVT 有没有真的卡过节拍——从没卡过，说明门只是形式</text>
</svg>
<div class="cap">消费电子硬件 NPI 九阶段 · EVT/DVT/PVT 三道门（业内通行重构）</div></div>'''

npi_sections = ''.join([
sec('01','axi','公理 · 变更成本随时间指数上升','整套体系的地基',
    'NPI 的所有门都建立在同一个判断上：问题发现得越晚，代价越大。这不是经验之谈，是可以画成曲线的成本结构。',
'''<div class="layer"><div class="lb l1">早期</div><div class="lc">改电路、改结构，代价是<b>几张图纸和几天时间</b>——POC / PROTO 阶段</div></div>
<div class="layer"><div class="lb l2">中期</div><div class="lc">改模具、改器件，代价是<b>几十万到几百万的 tooling 与重新验证</b>——EVT / DVT 阶段</div></div>
<div class="layer"><div class="lb l3">量产</div><div class="lc">改已出货产品，代价是<b>返修 + 召回 + 品牌损失</b>，无法用钱精确计量</div></div>
<div class="layer"><div class="lb l4">公理</div><div class="lc"><b>把变更挡在成本爆炸之前</b>——这就是所有验证门存在的唯一理由</div></div>
<div class="quote"><small>划界句</small>NPI 的门不是为了"多一次评审"，是为了让最贵的错误在最便宜的时候被发现。</div>
<div class="note"><b>和汽车体系的对照：</b>汽车用长周期（39 个月）+ 大量实车验证来压低晚期变更概率；消费电子用快速迭代 + 严格分层放行来压低晚期变更代价。目标相同，路径相反。</div>'''),

sec('02','frame','框架 · 九阶段从 POC 到 EOL','产品全生命周期，不止到量产',
    '大多数"NPI 流程"只画到量产，但完整的硬件生命周期有九个阶段，后面还有停产、售后和退役——这几段恰恰最影响总拥有成本。',
    npi_svg),

sec('03','gate','三道门 · EVT / DVT / PVT 验的不是同一件事','最容易混为一谈',
    'EVT、DVT、PVT 三个缩写到处都在用，但很少有人说清它们的分工。一句话：验设计能不能跑、验设计能不能造、验工厂能不能稳定造。',
'''<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:110px">门</th><th style="width:220px">验什么</th><th style="width:220px">样机状态</th><th>核心放行条件</th></tr></thead>
<tbody>
<tr><td class="k">EVT 工程验证</td><td>电气/结构/热/EMI 等系统性问题</td><td>接近量产材料与工艺的工程样机，一定批量</td><td>建立 Issue→Root-Cause→ECN→Re-test 闭环；关键缺陷有修复计划并回归验证</td></tr>
<tr><td class="k">DVT 设计验证</td><td>法规合规与可靠性，锁定量产设计</td><td>量产材料与工艺，模具试制 + 首件检验</td><td><b>M-BOM 冻结</b>、FAI 通过、法规/可靠性通过或有批准整改方案</td></tr>
<tr><td class="k">PVT 生产验证</td><td>人、机、料、法、环是否全部稳定</td><td>用最终 SOP、测试站、人员配置跑第一批量</td><td>连续批次良率稳定、节拍达标、测试稳定、物料到位率满足量产</td></tr>
<tr><td class="k">MP 量产</td><td>转入运营常态</td><td>规模化生产</td><td>关注 Ramp-up、OEE、FPY/DPPM/RMA、ECO 持续降本</td></tr>
</tbody></table></div>
<div class="quote"><small>划界句</small>EVT 验设计能不能跑，DVT 验设计能不能造，PVT 验工厂能不能稳定造。</div>
<div class="note"><b>一个典型踩坑：</b>EVT 样机由人工装配替代生产工艺，会掩盖真实工艺缺陷；EMI/热问题拖到 DVT/PVT 再解，代价翻几倍。反过来，DVT 过早冻结设计，后续修模成本飙升。门的节奏本身就是权衡。</div>'''),

sec('04','exit','放行 · 门靠证据过，不靠汇报过','Exit Criteria 比阶段名重要',
    '阶段名称谁都会写，真正决定流程有没有 teeth 的，是每道门的量化放行标准。',
'''<div class="cards">
<div class="card"><h3>POC → PROTO</h3><p>关键假设验证通过（或明确不可行并列出替代）；关键路径可重复复现（常见要求 ≥3 次）；至少有一条技术与供应链路径可进入工程原型。</p><div class="k"><b>常见坑：</b>把一次性可演示的 POC 当可复制的工程方案</div></div>
<div class="card"><h3>PROTO → EVT</h3><p>核心用户流程在原型上可重复复现；关键缺陷可定位并定义修复优先级；关键器件至少有一条替代或长期供货评估。</p><div class="k"><b>常见坑：</b>原型太手工，掩盖真实装配与公差问题</div></div>
<div class="card"><h3>EVT → DVT</h3><p>关键功能通过率达项目目标（常见 ≥90%+）；关键缺陷定位并有 ECN 修复计划且回归验证通过；关键物料有明确供货路径或第二源。</p><div class="k"><b>常见坑：</b>热/EMI 问题后移，在 DVT/PVT 引爆</div></div>
<div class="card"><h3>DVT → PVT</h3><p>法规与可靠性通过或有批准整改方案；模具首件 FAI 通过；M-BOM 冻结；关键供应商通过资格审核。</p><div class="k"><b>常见坑：</b>低估法规失败的时间与成本</div></div>
<div class="card"><h3>PVT → MP</h3><p>连续若干批次良率稳定达标；产线节拍与测试稳定；物料到位率满足量产需求。</p><div class="k"><b>常见坑：</b>用人工兜底掩盖工艺或自动化问题</div></div>
<div class="card"><h3>MP → EOP/EOL</h3><p>执行 Last Time Buy、确认供应商 EOL Notice；备件库存与维修网络就位；发布终止公告、归档设计与测试资料、关闭支持系统。</p><div class="k"><b>常见坑：</b>量产后不考虑备件，售后成本失控</div></div>
</div>
<div class="note"><b>口径：</b>上面的百分比与次数来自行业通行重构（见来源页），不是苹果官方公布的阈值。落项目时应按产品风险等级自行标定。</div>'''),

sec('05','samsung','三星对照 · 唯一有官方文件的消费电子 PLC','民间版 vs 官方版',
    '苹果的 NPI 流程从来不是公开文件，所有细节都是业内重构。三星半导体则把产品生命周期写进了官方质量手册——这是唯一 A 级出处。',
'''<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:140px">维度</th><th style="width:330px">苹果 NPI（业内重构）</th><th>三星 PLC（官方 Quality Handbook）</th></tr></thead>
<tbody>
<tr><td class="k">阶段数</td><td>九阶段：POC/PROTO/EVT/DVT/PVT/MP/EOP/Service/EOL</td><td>四阶段：Concept / Plan / Development / Production</td></tr>
<tr><td class="k">里程碑</td><td>每道门有 Exit Criteria，Go/No-Go 决策</td><td><b>PKA、DIA 两个里程碑</b>门禁</td></tr>
<tr><td class="k">产出</td><td>原型/EVT 报告/法规可靠性报告/FAI/M-BOM/PVT 批次报告</td><td>资格计划/设计评审记录/工程样品验证评审/资格报告/控制计划/开发完成报告</td></tr>
<tr><td class="k">理念</td><td>变更成本指数上升，门为拦变更</td><td>漏斗图：概念计划段尽量多收想法，开发生产段把问题最小化</td></tr>
<tr><td class="k">来源级别</td><td><span class="bad">B 级</span> 供应链媒体 + 业内重构</td><td><span class="good">A 级</span> 三星半导体官网 PDF</td></tr>
</tbody></table></div>
<div class="quote"><small>划界句</small>苹果给了行业一套事实标准，三星给了行业一份可引用的文件——别把前者当官方，也别把后者当全部。</div>'''),

sec('06','scope','口径 · 苹果没有官方 NPI 手册','必须写清楚',
    '这一点直接影响资料的可信度分层，也是这一页最需要诚实的地方。',
'''<div class="note warn"><b>硬事实：</b>苹果公司从未公开发布名为"NPI 流程手册"的文件。EVT/DVT/PVT 及其放行标准是消费电子行业多年形成的通行做法，经供应链媒体、代工厂工程师、第三方培训机构整理重构。<b>可以直接引用机制，不可以直接引用为"苹果官方规定"。</b></div>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:250px">说法</th><th style="width:330px">实际状态</th><th>用法</th></tr></thead>
<tbody>
<tr><td class="k">"苹果 NPI 分 EVT/DVT/PVT 三段"</td><td>行业通行重构，与供应链报道一致</td><td><span class="good">可用</span>，标注"业内通行"</td></tr>
<tr><td class="k">"苹果规定 EVT 通过率必须 ≥90%"</td><td>具体阈值无官方来源</td><td><span class="bad">不可引用</span>，作为项目自定义示例</td></tr>
<tr><td class="k">"iPhone 17 Air 已进入富士康 NPI 阶段"</td><td>DigiTimes / 9to5Mac / IT之家等媒体报道</td><td><span class="good">可用</span>，作为阶段存在性的旁证</td></tr>
<tr><td class="k">"苹果 NPI 手册（某某版）"</td><td>未见官方发布</td><td><span class="bad">不采信</span></td></tr>
</tbody></table></div>'''),

sec('07','auto','对照汽车 · 两种验证哲学','分层放行 vs 长周期重验证',
    '消费电子和汽车面对同一个矛盾——前期想清楚的代价 vs 后期返工的代价——但给出了几乎相反的答案。',
'''<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:150px">维度</th><th style="width:430px">消费电子 NPI</th><th>汽车 GVDP / GPDS</th></tr></thead>
<tbody>
<tr><td class="k">典型周期</td><td>一年一代，快速迭代</td><td>全新车约 39 个月（公开解读）；福特 GPDS 古法 253 周</td></tr>
<tr><td class="k">验证策略</td><td>分层放行：EVT/DVT/PVT 各验一件事，快速收敛</td><td>长周期重验证：多路样车、真实耐久、极端气候、盐雾腐蚀</td></tr>
<tr><td class="k">设计冻结</td><td>DVT 冻 M-BOM，晚冻代价高但周期短</td><td>造型 FC0–FC5 八道关；数据按节点分级发布</td></tr>
<tr><td class="k">量产放行</td><td>PVT 验节拍 + 良率稳定</td><td>PPAP 零件批准 + LR/TT/LS/PP/J1 投产五步</td></tr>
<tr><td class="k">不可压缩项</td><td>法规与可靠性测试</td><td>耐久里程、季节等待、盐雾小时数——<b>纯粹用时间换</b>，算法替代不了</td></tr>
<tr class="trend"><td>根本差异</td><td>产品是<b>快速迭代的耐用品</b>，错误代价主要落在舆论与召回</td><td>产品是<b>长寿命安全件</b>，错误代价主要落在人命与召回</td></tr>
</tbody></table></div>
<div class="note"><b>一句话：</b>消费电子可以"先上再改"，汽车不行。把消费电子的迭代节奏硬套到汽车上，省下来的那几周，最后会让第一批用户替你做耐久试验。</div>'''),

sec('08','land','落地 · 硬件团队怎么用','从三件事开始',
    '不需要一上来就建九阶段完整体系。先做三件最有杠杆的事。',
'''<div class="panel">
<p><b>第一件：给每道门写 Exit Criteria。</b>不要写"设计评审通过"，写"关键功能通过率 ≥X%、关键缺陷 100% 有 ECN 且回归验证通过"。没有量化标准的门，一定变汇报会。</p>
<p><b>第二件：把 DVT 的 BOM 冻结当成硬约束。</b>从 DVT 开始，任何 BOM 变更必须走 ECN 并评估模具/法规/可靠性影响。这一条做到位，就能挡掉大部分晚期返工。</p>
<p><b>第三件：PVT 用真正的量产方式跑。</b>最终 SOP、正式测试站、正式人员配置。任何"人工兜底"都会掩盖工艺缺陷，把问题推给量产。</p>
</div>
<div class="quote"><small>判断落地</small>DVT 有没有真的冻过 BOM、PVT 有没有真的卡过节拍——从没卡过，说明门只是墙上的字。</div>
<div class="note warn"><b>四个最常见的坑：</b>把 POC 演示当工程方案｜EVT 用手工装配掩盖工艺问题｜DVT 过早冻结导致修模成本飙升｜PVT 用人工兜底让良率虚高。</div>'''),

sec('09','ref','来源与边界','按可靠度分级',
    '苹果侧全为 B 级，三星侧有 A 级官方文件。分级写清楚，别混用。',
'''<div class="srclist">
<div class="src"><b>A 级 · 一手 / 官方</b><br>Samsung Semiconductor《Quality Handbook》Rev.05（Product Life Cycle 四阶段 + PKA/DIA 里程碑 + 资格计划/控制计划输出）｜Samsung Semiconductor《Quality Handbook》2005 版佐证四阶段一致性。</div>
<div class="src"><b>B 级 · 二手但结构可信</b><br>「3C 供应链」公众号《苹果硬件开发全流程拆解：POC、PROTO、EVT、DVT、PVT、MP、EOP、Service、EOL》（2026）｜DigiTimes / 9to5Mac / IT之家关于 iPhone 17 Air 在富士康进入 NPI（EVT/DVT/PVT）阶段的连续报道｜电子发烧友、与非网关于 EVT/DVT/PVT/MP 术语的系列整理｜百度百科「工程验证测试阶段」词条交叉验证。</div>
<div class="src"><b>C 级 · 仅作线索</b><br>各类"苹果官方 NPI 手册"及未署名的门槛数值，未采信为官方规定，仅作项目自定义示例。</div>
</div>
<div class="note warn"><b>待核实：</b>EVT/DVT/PVT 放行量化阈值（FPY/DPPM 具体值）是否有可引用一手来源｜三星 PKA/DIA 缩写的官方全称｜EOP 与 Service 阶段的时间边界在官方文件中的定义。</div>
<div class="panel" style="margin-top:16px"><b>接站内：</b><br>''' + OTHER + '''
</div>'''),
])

write('npi', make_page('/management/npi/', npi_head + ''.join(npi_sections),
                       '管理方法 · NPI 新产品导入'))

# =====================================================================
# 3. GTDS
# =====================================================================
NAV['/management/gtds/'] = (
    '<a href="#rule">规矩</a><a href="#dual">双轨</a><a href="#gpds">GPDS</a>'
    '<a href="#data">硬数据</a><a href="#cut">压缩</a><a href="#compare">对照</a>'
    '<a href="#line">划界</a><a href="#land">落地</a><a href="#ref">来源</a>\n')

gtds_head = make_head(
    'GTDS + GPDS · 新技术先毕业，车型项目只做集成',
    '/management/gtds/',
    '"新技术不许在车型项目里做验证"：<em>福特最该被抄走的一条规矩</em>',
    '这一页讲清福特 GTDS（全球技术开发体系）的四步技术毕业流程、AR 必须早于 PSC 的硬规矩、GPDS 的四个阶段与投产五步，'
    '以及三种"省时间"为什么性质完全不同。后半段把它和 IPD 的异步开发、丰田的 SBCE 放一起——同一个道理的三种表达。',
    ('管理方法 · 技术成熟度门禁专题',))

gtds_svg = '''<div class="scroll-x">
<svg viewBox="0 0 1200 430" width="1200" height="430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="福特 GTDS 技术线与 GPDS 产品线的双轨关系">
<rect width="1200" height="430" fill="#ffffff"/>
<text x="30" y="34" font-size="17" font-weight="600" fill="#183e3b">福特双轨 · 技术先毕业（GTDS），车型项目只做集成（GPDS）</text>
<text x="30" y="58" font-size="12" fill="#647770">两条线各自跑，交汇点是一条硬规矩：应用就绪 AR 必须早于项目战略确认 PSC</text>
<text x="30" y="98" font-size="13" font-weight="600" fill="#154a7c">上轨 · GTDS 全球技术开发体系</text>
<g font-size="11.5" text-anchor="middle">
<rect x="30" y="112" width="250" height="54" rx="8" fill="#e6f1fb" stroke="#185fa5"/><text x="155" y="134" font-weight="600" fill="#154a7c">TKO 技术启动</text><text x="155" y="153" fill="#3a6f9e">批准时间 · 资源 · 战略对齐</text>
<rect x="310" y="112" width="250" height="54" rx="8" fill="#e6f1fb" stroke="#185fa5"/><text x="435" y="134" font-weight="600" fill="#154a7c">RCS 需求与概念选定</text><text x="435" y="153" fill="#3a6f9e">定义通用需求 · 选唯一概念</text>
<rect x="590" y="112" width="250" height="54" rx="8" fill="#e6f1fb" stroke="#185fa5"/><text x="715" y="134" font-weight="600" fill="#154a7c">CR 概念就绪</text><text x="715" y="153" fill="#3a6f9e">验稳健性 · 定第一个搭载车型</text>
<rect x="870" y="112" width="250" height="54" rx="8" fill="#faeeda" stroke="#854f0b" stroke-width="2"/><text x="995" y="134" font-weight="600" fill="#854f0b">AR 应用就绪</text><text x="995" y="153" fill="#996b28">对具体车型验稳 · 评成熟度风险</text>
</g>
<g stroke="#88938a" stroke-width="1.3" marker-end="url(#a3)">
<defs><marker id="a3" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#88938a"/></marker></defs>
<line x1="280" y1="139" x2="308" y2="139"/><line x1="560" y1="139" x2="588" y2="139"/><line x1="840" y1="139" x2="868" y2="139"/>
</g>
<line x1="995" y1="168" x2="995" y2="228" stroke="#993c1d" stroke-width="2" stroke-dasharray="5 3"/>
<text x="1008" y="204" font-size="12" font-weight="600" fill="#993c1d">AR &lt; PSC</text>
<text x="30" y="256" font-size="13" font-weight="600" fill="#044c45">下轨 · GPDS 全球产品开发体系</text>
<g font-size="11.5" text-anchor="middle">
<rect x="30" y="270" width="266" height="52" rx="8" fill="#e1f5ee" stroke="#007d7b"/><text x="163" y="292" font-weight="600" fill="#044c45">Planning 策划</text><text x="163" y="311" fill="#307a72">消费者需求 → 产品规格</text>
<rect x="316" y="270" width="266" height="52" rx="8" fill="#e1f5ee" stroke="#007d7b"/><text x="449" y="292" font-weight="600" fill="#044c45">Development 开发</text><text x="449" y="311" fill="#307a72">DPA / CAE 虚拟工程</text>
<rect x="602" y="270" width="266" height="52" rx="8" fill="#e1f5ee" stroke="#007d7b"/><text x="735" y="292" font-weight="600" fill="#044c45">Validation 验证</text><text x="735" y="311" fill="#307a72">实车 + 耐久 + 极端气候</text>
<rect x="888" y="270" width="266" height="52" rx="8" fill="#e1f5ee" stroke="#007d7b"/><text x="1021" y="292" font-weight="600" fill="#044c45">Launch 投产</text><text x="1021" y="311" fill="#307a72">LR → TT → LS → PP → J1</text>
</g>
<g stroke="#88938a" stroke-width="1.3" marker-end="url(#a3)">
<line x1="296" y1="296" x2="314" y2="296"/><line x1="582" y1="296" x2="600" y2="296"/><line x1="868" y1="296" x2="886" y2="296"/>
</g>
<line x1="30" y1="348" x2="1170" y2="348" stroke="#d5dfd5"/>
<text x="30" y="375" font-size="13" font-weight="600" fill="#993c1d">硬规矩：新技术不许在车型项目里做验证；车型项目只集成已经成熟的技术。供应商技术同样适用。</text>
<text x="30" y="404" font-size="12" fill="#647770">技术不成熟的账不会消失，只会换个人付 —— 本该在技术流程暴露的问题，被推到车型流程、再推到用户手里</text>
</svg>
<div class="cap">福特 GTDS 技术线 · GPDS 产品线 · AR&lt;PSC 硬约束</div></div>'''

gtds_sections = ''.join([
sec('01','rule','规矩 · AR 必须早于 PSC','整套体系最贵的一条',
    '福特这套体系里最值得抄走的不是某个节点编号，而是一条看起来很"慢"的规矩：新技术不许在车型项目里做验证。',
'''<div class="quote"><small>原文转述</small>GTDS 四步 TKO → RCS → CR → AR。<b>AR（应用就绪）必须在车型项目的 PSC（项目战略确认）之前完成。</b>这条要求同样适用于供应商开发的技术。</div>
<div class="two">
<div class="pane money"><h3>翻译成人话</h3><div class="big">车型项目只集成已经成熟的技术</div>
<ul><li>任何"对福特而言全新"的技术，先在 GTDS 走完四步</li><li>CR 阶段就要确定第一个搭载它的车型项目</li><li>AR 阶段验证它对那个具体车型需求的稳健性</li><li>过了 AR，才允许进入车型项目的 PSC</li></ul></div>
<div class="pane tech"><h3>为什么反直觉</h3><div class="big">现在车企普遍把"新技术首发"当卖点</div>
<ul><li>新电池化学 + 新域控芯片 + 新线控底盘 + 新压铸工艺同步开发</li><li class="bad">车型的节点于是变成了技术验证的节点</li><li class="bad">本该在技术流程暴露的问题，被推到车型流程</li><li class="bad">本该在车型流程暴露的问题，被推到用户手里</li></ul></div>
</div>
<div class="note"><b>代价：</b>这套规矩意味着新技术不能靠"首发"抢市场窗口，必须提前一到两年开始技术培育。在"什么都等首发"的竞争环境里，多数企业做不到——但这不意味着规矩错了，只意味着风险被转移了。</div>'''),

sec('02','dual','双轨 · 技术线与产品线分开跑','两个体系，两个 Job#1',
    '福特把"技术开发"和"产品开发"拆成两套独立体系，各自有节点、各自有放行门。这是理解 AR<PSC 的前提。',
    gtds_svg),

sec('03','gpds','GPDS · 四段与投产五步','从策划到 J1',
    'GPDS 把整车开发分成 Planning / Development / Validation / Launch 四段，投产段再细成五个节点。',
'''<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:130px">阶段/节点</th><th style="width:170px">时点（相对 J1）</th><th>核心内容</th></tr></thead>
<tbody>
<tr><td class="k">Planning</td><td>—</td><td>分析消费者需求、定义产品规格、完成设计</td></tr>
<tr><td class="k">Development</td><td>—</td><td>DPA / CAE 虚拟工程，预测并解决潜在生产问题</td></tr>
<tr><td class="k">Validation</td><td>—</td><td>制造实车，做发动机、耐久等各类测试</td></tr>
<tr><td class="k">LR 投产准备就绪</td><td>J1 − 24 周</td><td>制造工装与设施就绪，跨职能确认可进入车身合拼和总装工装试制</td></tr>
<tr><td class="k">TT 工装试制</td><td>J1 − 21 周</td><td>批准开始工装试制，成本目标签署，厂房设施改造完成</td></tr>
<tr><td class="k">LS 投产签署</td><td>J1 − 12 周</td><td>确认颜色、纹理、光泽、材质，确认工装试制完成</td></tr>
<tr><td class="k">PP 试生产</td><td>J1 − 10 周</td><td>用硬工装零件验证产品工装、设备、设施、系统和工艺的能力</td></tr>
<tr class="trend"><td>J1 量产第一台</td><td>0 周</td><td>正式量产</td></tr>
</tbody></table></div>
<div class="note"><b>动力总成另有一条线：</b>uMR、uPS、uPSC、uPTC、uPA、uDC、uTD、uLR、uLS、uJ1——起点在整车 Job#1 前 <b>208 周</b>，自己的 Job#1 在整车 J1 前 <b>9 周</b>。发动机得先量产，才有东西装车。</div>'''),

sec('04','data','硬数据 · 哪些时间真的省不掉','38 周净减，28 周修模',
    '这套体系的时间账最有价值——它把"可以压缩的"和"压缩不了的"分得很清楚。',
'''<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:230px">数字</th><th style="width:230px">是什么</th><th>说明</th></tr></thead>
<tbody>
<tr><td class="k">253 周 ≈ 4 年 10 个月</td><td>福特 GPDS 古法全周期</td><td>动力总成线 199 周；造型线 111 周；二者与整车线并行</td></tr>
<tr><td class="k">199 周 ≈ 3.8 年</td><td>动力总成立项到可装车</td><td>纯电省掉大部分燃烧标定、排放与 OBD 认证</td></tr>
<tr><td class="k">111 周 ≈ 2 年 3 个月</td><td>造型从项目启动到最终外观批准</td><td>FC0–FC5 六道可行性关 + AA / FAA 两道外观批准</td></tr>
<tr><td class="k">28 周</td><td>模具质量循环</td><td>首件上检具→首批合格冲压件 12 周；→工装试制物料需求日 16 周。纯用来修模、调间隙、验回弹</td></tr>
<tr><td class="k">6 周</td><td>改完重验窗口</td><td>设计验证全部完成签署与下一节点之间，专门留给"改完再验一遍"</td></tr>
<tr class="trend"><td>净减 38 周</td><td>GPDS 3.0 相对 2.5 版目标</td><td>方式是删掉 61 项交付物、一个管理里程碑降级为检查点，<b>前提是不压缩"给工程的时间"</b></td></tr>
</tbody></table></div>
<div class="note"><b>口径：</b>以上数字来自 2026-09 行业深度拆解（B 级），不是福特官方发布的流程手册。可作机制分析与量级参考，不宜当作正式承诺值。</div>'''),

sec('05','cut','压缩 · 三种"省时间"性质完全不同','最可直接用的分析框架',
    '把"周期变短了"这句话拆开，至少有三种完全不同的原因。混在一起谈，就会把效率当成赌博。',
'''<div class="cards tri">
<div class="card"><h3>① 合理压缩 <span class="en">协调成本</span></h3><p>组织扁平、决策链短。福特要 48 周走完的三道会，是因为要在 83 个团队之间对齐；能让老板一个下午拍板的公司，不需要 48 周。</p><div class="k"><b>省的是：</b>开会和协调，不是工程</div></div>
<div class="card"><h3>② 危险压缩 <span class="en">算账时间</span></h3><p>跳过 QCWF 闭合，先定售价和上市日期再反推目标。典型死循环：重量超标→续航不达标→加电池→更重→再加电池。</p><div class="k"><b>省的是：</b>可行性算账，后面靠减配找回来</div></div>
<div class="card"><h3>③ 假压缩 <span class="en">问题转移</span></h3><p>抄造型、找供应链拼起来就卖。DV/PV 并行跑、样车台数砍掉、改完不重验。</p><div class="k"><b>省的是：</b>什么都没省，只是把验证推给用户</div></div>
</div>
<div class="quote"><small>划界句</small>省下来的如果是开会时间，那叫效率；省下来的如果是算账时间，那叫赌博。</div>
<div class="note"><b>不可压缩项：</b>耐久里程要真跑；−40℃ 到 +50℃ 极端气候要等季节、去现场；高原试验要上高原；盐雾腐蚀要待够小时数；NVH 老化要开到几万公里再测一遍。<b>一辆车在盐雾箱里该待多久就是多久，这件事不会因为你有算力而变快。</b></div>'''),

sec('06','compare','对照 · 同一个道理的三种表达','GTDS vs 异步开发 vs SBCE',
    '福特 GTDS、华为 IPD 的异步开发、丰田的 SBCE，看起来是三套术语，其实在解决同一个问题：别让不成熟的技术污染产品开发。',
'''<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:150px">体系</th><th style="width:260px">机制</th><th style="width:240px">怎么"切开"</th><th>代价</th></tr></thead>
<tbody>
<tr><td class="k">福特 GTDS</td><td>技术四步毕业 TKO→RCS→CR→AR</td><td>硬规矩：<b>AR 必须早于 PSC</b>，技术线 separate 于产品线</td><td>新技术不能靠首发抢窗口</td></tr>
<tr><td class="k">IPD 异步开发</td><td>技术开发与产品开发分离、软硬件解耦并行</td><td>用 CBB 三级货架复用已验证的技术与模块</td><td>前期要投入建货架</td></tr>
<tr><td class="k">丰田 SBCE</td><td>集合式并行工程，同时保留多方案逐步收窄</td><td>用延迟决策与大量样件把方案空间探索透</td><td>前期慢、样件多、看起来"笨"</td></tr>
<tr class="trend"><td>共同点</td><td colspan="3">都拒绝"在产品项目里边做边试技术"——区别只是切法：福特切<b>时间顺序</b>，IPD 切<b>组织与复用</b>，丰田切<b>方案空间</b></td></tr>
</tbody></table></div>
<div class="note"><b>划界：</b>GTDS 是准入门（技术没毕业不许进）；CBB 是货架（毕业的技术放哪）；SBCE 是探索法（怎么让技术更快毕业）。三者互补，不互相替代。</div>'''),

sec('07','line','划界 · 技术不成熟的账不会消失','只会换个人付',
    '这一节只有一句话，但它是整套体系的理论内核。',
'''<div class="quote"><small>主讲级划界句</small>技术不成熟的账不会消失，只会换个人付。<br>本该在技术流程里暴露的问题，被推到了车型流程里；本该在车型流程里暴露的问题，被推到了用户手里。</div>
<div class="note"><b>为什么现在的中国车企很难照做：</b>市场节奏要求"什么都等首发"，新电池、新芯片、新底盘同步开发几乎是常态。福特这条规矩的价值不在于"照抄"，而在于让你看清楚：压缩周期的收益是确定的，而跳过技术成熟的代价只是被延后、被转移——转移到量产爬坡、转移到售后、转移到品牌。</div>'''),

sec('08','land','落地 · 技术门禁怎么设','给四类企业各一条建议',
    '不是每家公司都需要完整的 GTDS。按技术复杂度选切入方式。',
'''<div class="panel">
<p><b>做整车/复杂硬件：</b>给每项新技术建独立的技术成熟度档案，明确 TKO/CR/AR 三道门，设"未完成 AR 不许进项目 PSC"的硬规矩。</p>
<p><b>做消费电子硬件：</b>把 GTDS 的 CR/AR 对应到 EVT/DVT——新器件、新工艺先在 EVT 验稳，DVT 只做集成验证，不要把器件验证压到 PVT。</p>
<p><b>做零部件供应：</b>把顾客的 APQP 要求和自己的技术门禁对齐：DFMEA 识别的新技术风险，必须在 PPAP 前有验证证据。</p>
<p><b>小团队：</b>至少做一件事——把"新技术"和"新项目"分开记账。哪怕没有正式流程，也要能回答"这个技术是在哪个项目里被验证成熟的"。</p>
</div>
<div class="note warn"><b>四个最常见的坑：</b>把技术验证塞进车型节点（车型节点变技术节点）｜供应商技术不走自家门禁（"客户指定"不是免检牌）｜AR 通过后技术需求还在变｜为了首发把 AR 和 PSC 倒过来。</div>'''),

sec('09','ref','来源与边界','按可靠度分级',
    'GTDS 的框架来自福特体系，但公开细节多为行业深度拆解。口径要写清。',
'''<div class="srclist">
<div class="src"><b>A 级 · 一手 / 官方</b><br>本页暂无可公开引用的福特官方 GTDS / GPDS 流程手册。术语与节点编号来自业内公开使用的体系名称，不作为官方文件引用。</div>
<div class="src"><b>B 级 · 二手但结构可信</b><br>OFweek 新能源汽车网 / 腾讯新闻 / 与非网《古法造车要 4 年 10 个月：今天的"速成车"，到底速成在哪一段？》系列深度拆解（2026-09）：GTDS 四步 TKO/RCS/CR/AR、AR<PSC、动力总成 199 周、造型 111 周、FC0–FC5、投产 LR/TT/LS/PP/J1、GPDS 3.0 删 61 项交付物与净减 38 周｜国立台湾大学 BIME 福特六和总工程师演讲纪要（GPDS 四阶段 Planning/Development/Validation/Launch）。</div>
<div class="src"><b>C 级 · 仅作线索</b><br>各类"福特内部流程文件"转述与截图，未见官方来源，未采信其独有数字。</div>
</div>
<div class="note warn"><b>待核实：</b>"QCWF 闭合"的原始术语出处｜GTDS 四步的官方全称与缩写定义｜GPDS 3.0 删除 61 项交付物的原始清单｜福特是否公开发布过 GTDS 流程框架图。</div>
<div class="panel" style="margin-top:16px"><b>接站内：</b><br>''' + OTHER + '''
</div>'''),
])

write('gtds', make_page('/management/gtds/', gtds_head + ''.join(gtds_sections),
                        '管理方法 · GTDS 技术成熟度门禁'))
