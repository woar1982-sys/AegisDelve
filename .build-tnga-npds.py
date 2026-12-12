# -*- coding: utf-8 -*-
"""复用 IPD 页 CSS 骨架，生成 /management/tnga/ 与 /management/npds/ 两页。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
ipd = (BASE / 'management/ipd/index.html').read_text(encoding='utf-8')
style = ipd.split('<style>')[1].split('</style>')[0]

def make_head(title, canon):
    return ('<!doctype html><html lang="zh-CN" data-content-ver="1.0"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            f'<title>{title}</title><link rel="canonical" href="{canon}">'
            '<style>' + style + '</style></head>\n')

NAV_TNGA = ('<a href="#place">定位</a><a href="#time">时间线</a><a href="#three">三领域</a>'
            '<a href="#arch">谱系</a><a href="#ce">CE 一分为二</a><a href="#data">量化账</a>'
            '<a href="#edge">边界</a><a href="#tpds">TPDS 方法</a><a href="#rel">三页关系</a><a href="#ref">来源</a>')
NAV_NPDS = ('<a href="#place">定位</a><a href="#time">来源链</a><a href="#voice">一手口述</a>'
            '<a href="#frame">流程骨架</a><a href="#gate">机制</a><a href="#data">量化账</a>'
            '<a href="#edge">边界</a><a href="#gvdp">GVDP 对照</a><a href="#rel">三页关系</a><a href="#ref">来源</a>')

TNGA_SVG = '''
<div class="scroll-x" style="margin-top:18px">
<svg viewBox="0 0 1200 400" width="1200" height="400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TNGA 把 CE 制度一分为二：看得见的归主工程师，看不见的归架构">
<rect width="1200" height="400" fill="#ffffff"/>
<text x="30" y="34" font-size="17" font-weight="600" fill="#183e3b">TNGA 的核心一刀：看得见的归 CE，看不见的归架构</text>
<text x="30" y="58" font-size="12" fill="#647770">不是取消主工程师制度，而是把它一分为二——差异化留给车，重复劳动交给架构</text>
<!-- 改革前 -->
<text x="30" y="92" font-size="13" font-weight="600" fill="#993c1d">改革前 · 一位 CE 扛一台车</text>
<rect x="30" y="104" width="180" height="52" rx="9" fill="#faeeda" stroke="#854f0b"/>
<text x="120" y="126" font-size="13" font-weight="600" fill="#854f0b" text-anchor="middle">CE 主工程师</text>
<text x="120" y="145" font-size="11" fill="#996b28" text-anchor="middle">企划 → 设计 → 动力 → 匹配</text>
<g font-size="11.5" fill="#5f5e5a">
<rect x="250" y="104" width="112" height="52" rx="8" fill="#f1efe8" stroke="#a8a49a"/><text x="306" y="134" text-anchor="middle">车型 A</text>
<rect x="374" y="104" width="112" height="52" rx="8" fill="#f1efe8" stroke="#a8a49a"/><text x="430" y="134" text-anchor="middle">车型 B</text>
<rect x="498" y="104" width="112" height="52" rx="8" fill="#f1efe8" stroke="#a8a49a"/><text x="554" y="134" text-anchor="middle">车型 C</text>
<rect x="622" y="104" width="112" height="52" rx="8" fill="#f1efe8" stroke="#a8a49a"/><text x="678" y="134" text-anchor="middle">…</text>
</g>
<text x="770" y="126" font-size="12" fill="#993c1d">≈100 个平台 · 800 种发动机</text>
<text x="770" y="145" font-size="11.5" fill="#647770">各自为政，协调成本爆炸</text>
<line x1="30" y1="174" x2="1170" y2="174" stroke="#d5dfd5"/>
<!-- 改革后 -->
<text x="30" y="202" font-size="13" font-weight="600" fill="#044c45">改革后 · 一只车轮管个性，一只车轮管共性</text>
<rect x="30" y="216" width="530" height="96" rx="10" fill="#e1f5ee" stroke="#007d7b" stroke-width="1.2"/>
<text x="50" y="240" font-size="13" font-weight="600" fill="#044c45">看得见的部分 · 主 CE 负责</text>
<text x="50" y="262" font-size="11.5" fill="#307a72">外形 · 内饰 · 科技配置 · 品牌性格</text>
<text x="50" y="288" font-size="11.5" fill="#307a72">保证每款车"不一样"——差异化的源头</text>
<rect x="580" y="216" width="590" height="96" rx="10" fill="#e6f1fb" stroke="#185fa5" stroke-width="1.2"/>
<text x="600" y="240" font-size="13" font-weight="600" fill="#154a7c">看不见的部分 · TNGA 架构统一</text>
<text x="600" y="262" font-size="11.5" fill="#3a6f9e">底盘 · 发动机 · 变速器 · 座高与五种驾驶舱布局</text>
<text x="600" y="288" font-size="11.5" fill="#3a6f9e">按车型大小分组匹配——共性从设计源头统一</text>
<g font-size="11.5" text-anchor="middle">
<rect x="30" y="330" width="168" height="34" rx="7" fill="#ffffff" stroke="#185fa5"/><text x="114" y="352" fill="#154a7c">GA-B 小型</text>
<rect x="212" y="330" width="168" height="34" rx="7" fill="#ffffff" stroke="#185fa5"/><text x="296" y="352" fill="#154a7c">GA-C 紧凑</text>
<rect x="394" y="330" width="168" height="34" rx="7" fill="#ffffff" stroke="#185fa5"/><text x="478" y="352" fill="#154a7c">GA-K 中型</text>
<rect x="576" y="330" width="168" height="34" rx="7" fill="#ffffff" stroke="#185fa5"/><text x="660" y="352" fill="#154a7c">GA-L 豪华后驱</text>
<rect x="758" y="330" width="168" height="34" rx="7" fill="#ffffff" stroke="#185fa5"/><text x="842" y="352" fill="#154a7c">GA-F 越野</text>
<rect x="940" y="330" width="230" height="34" rx="7" fill="#faeeda" stroke="#854f0b"/><text x="1055" y="352" fill="#854f0b">e-TNGA · 燃油逻辑的延伸</text>
</g>
<text x="30" y="388" font-size="12.5" font-weight="600" fill="#993c1d">动力总成与底盘从一开始就合并研发——不为了某一项性能牺牲另一项，打破二律背反</text>
</svg>
</div>
<div class="cap">TNGA 架构示意 · CE 一分为二与六个平台分组（白底矢量，可放大）</div>
'''

NPDS_SVG = '''
<div class="scroll-x" style="margin-top:18px">
<svg viewBox="0 0 1200 400" width="1200" height="400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NPDS 四阶段主线、里程碑门与三层流程结构">
<rect width="1200" height="400" fill="#ffffff"/>
<text x="30" y="34" font-size="17" font-weight="600" fill="#183e3b">NPDS 流程骨架：四阶段 · 里程碑门 · 三层流程定义</text>
<text x="30" y="58" font-size="12" fill="#647770">主线从 PSI 到 FSR；每个阶段回答"做到什么程度"，交付物有标准——这是李传海口中体系的核心</text>
<!-- 四阶段 -->
<g font-size="12" text-anchor="middle">
<rect x="30" y="84" width="262" height="60" rx="9" fill="#e1f5ee" stroke="#007d7b" stroke-width="1.2"/>
<text x="161" y="108" font-size="14" font-weight="600" fill="#044c45">① 策略 / 概念</text><text x="161" y="130" fill="#307a72">PSI → PTR → PSF · 先分析平台化策略</text>
<rect x="312" y="84" width="262" height="60" rx="9" fill="#e1f5ee" stroke="#007d7b" stroke-width="1.2"/>
<text x="443" y="108" font-size="14" font-weight="600" fill="#044c45">② 工程</text><text x="443" y="130" fill="#307a72">MR → PS → PC → PA · 设计/验证/样车</text>
<rect x="594" y="84" width="262" height="60" rx="9" fill="#e6f1fb" stroke="#185fa5" stroke-width="1.2"/>
<text x="725" y="108" font-size="14" font-weight="600" fill="#154a7c">③ 工业化</text><text x="725" y="130" fill="#3a6f9e">LR → LS → J1 · 投产准备 / 量产批准</text>
<rect x="876" y="84" width="294" height="60" rx="9" fill="#f1efe8" stroke="#5f5e5a" stroke-width="1.2"/>
<text x="1023" y="108" font-size="14" font-weight="600" fill="#5f5e5a">④ 项目收口</text><text x="1023" y="130" fill="#7d7b74">OKtB → FSR · 最终状态报告</text>
</g>
<g stroke="#88938a" stroke-width="1.5" marker-end="url(#arn)">
<defs><marker id="arn" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#88938a"/></marker></defs>
<line x1="292" y1="114" x2="310" y2="114"/><line x1="574" y1="114" x2="592" y2="114"/><line x1="856" y1="114" x2="874" y2="114"/>
</g>
<!-- 里程碑门 -->
<text x="30" y="182" font-size="13" font-weight="600" fill="#044c45">项目级里程碑门 · 吉利公开口径：11 个里程碑 + 16 个业务职能流程框架</text>
<g font-size="11" text-anchor="middle">
<rect x="30" y="196" width="180" height="40" rx="7" fill="#ffffff" stroke="#007d7b"/><text x="120" y="221" fill="#044c45">PSI 项目策略意图</text>
<rect x="224" y="196" width="180" height="40" rx="7" fill="#ffffff" stroke="#007d7b"/><text x="314" y="221" fill="#044c45">MR 管理评审</text>
<rect x="418" y="196" width="180" height="40" rx="7" fill="#ffffff" stroke="#007d7b"/><text x="508" y="221" fill="#044c45">PA 项目批准</text>
<rect x="612" y="196" width="180" height="40" rx="7" fill="#ffffff" stroke="#007d7b"/><text x="702" y="221" fill="#044c45">LR 投产验收</text>
<rect x="806" y="196" width="180" height="40" rx="7" fill="#ffffff" stroke="#007d7b"/><text x="896" y="221" fill="#044c45">J1 量产批准</text>
<rect x="1000" y="196" width="170" height="40" rx="7" fill="#ffffff" stroke="#007d7b"/><text x="1085" y="221" fill="#044c45">FSR 最终状态</text>
</g>
<!-- 三层 -->
<text x="30" y="272" font-size="13" font-weight="600" fill="#154a7c">三层流程定义 · 越往下越细</text>
<rect x="30" y="286" width="1140" height="30" rx="7" fill="#e1f5ee" stroke="#007d7b"/>
<text x="48" y="306" font-size="11.5" fill="#044c45">L1 业务层级 · 里程碑与时间节点（"什么时候到什么状态"）</text>
<rect x="30" y="322" width="1140" height="30" rx="7" fill="#e6f1fb" stroke="#185fa5"/>
<text x="48" y="342" font-size="11.5" fill="#154a7c">L2 职能层级 · 各业务模块间怎么握手、交付物标准是什么</text>
<rect x="30" y="358" width="1140" height="30" rx="7" fill="#faeeda" stroke="#854f0b"/>
<text x="48" y="378" font-size="11.5" fill="#854f0b">L3 方法工具层 · 具体流程、方法、模板与检查项</text>
</svg>
</div>
<div class="cap">NPDS 流程骨架示意 · 四阶段与三层定义（白底矢量，可放大）</div>
'''

TNGA_BODY = '''
<body>
<header><div class="hd"><a class="brand" href="/">Aegis Delve</a><nav>
''' + NAV_TNGA + '''
</nav></div></header>
<main>
<section class="hero">
<div class="kick">管理方法 · 架构驱动专题</div>
<h1>"TNGA 不是一个平台"：<em>它把 CE 制度一分为二，让看得见的归主工程师、看不见的归架构</em></h1>
<p class="sub">这一页讲清 TNGA 从 2008 年危机反思到 2015 年正式发布的真实时间线、商品/生产/采购三领域改革、六个平台分组与 CE 一分为二的机制，以及最容易被误传的量化口径。最后写它的边界——燃油时代的架构红利，如何变成纯电时代的枷锁，并补上底层的 TPDS 开发方法。</p>
<div class="tags"><span>MANAGEMENT · 管理方法</span><span>数据口径截至 2026-12-09</span><span>单文件离线可运行</span></div>
</section>

<section class="sec" id="place">
<div class="sec-h"><span class="no">01</span><h2>定位 · 不是平台，是结构改革</h2><span class="hint">先正本清源</span></div>
<p class="lead">丰田官网原文说得很直白：TNGA 是一项"结构改革项目（program of structural innovation）"，从改变汽车基础架构开始，重做动力总成与底盘。把 TNGA 说成一个平台，等于把 IPD 说成一套表单。</p>
<div class="quote"><small>官方原文</small>"TNGA is a program of structural innovation, starting with changing the basic architecture of vehicles. Through TNGA, we are completely remaking the powertrain unit (engine, transmission, HEV unit) and basic frames (chassis)."</div>
<div class="two">
<div class="pane"><h3>它是什么</h3><ul><li>全公司结构改革项目，覆盖研发、设计、生产、采购</li><li>重做动力总成（发动机/变速器/HEV 单元）与底盘</li><li>一体化产品开发，提升"行驶、转向、停止"基本性能</li><li>省下的开发资源再投回质量与商品力（TNGA 循环）</li></ul></div>
<div class="pane"><h3>它不是什么</h3><ul><li><span class="bad">不是</span>单一平台——平台只是它的技术底座那一层</li><li><span class="bad">不是</span>1998/2010/2012 年"创立"——四年说的是四件事</li><li><span class="bad">不是</span>只管研发——生产与采购是它的一半</li><li><span class="bad">不是</span>取消 CE 制度——是把它一分为二</li></ul></div>
</div>
<div class="note"><b>中文名口径：</b>丰田中国官方写「<b>丰巢概念</b>」（蜂的谐音 + 家），部分媒体写成"蜂巢概念"。这里采用官方写法——这跟"长×宽"那类口误同类。</div>
</section>

<section class="sec" id="time">
<div class="sec-h"><span class="no">02</span><h2>时间线 · 四个年份说的是四件事</h2><span class="hint">不要写"某年创立"</span></div>
<p class="lead">丰田自己也没有给过一个"创立日"。写时间线比写创立年更诚实。</p>
<div class="tl">
<div class="yr"><b>2008</b><span>雷曼危机后，执行副社长加藤光久追溯为思想起点："公司必须改变方向。"（丰田英国杂志访谈）</span></div>
<div class="yr"><b>2009—2011</b><span>平台与动力总成的重构设计过程。</span></div>
<div class="yr key"><b>2015-04-15</b><span>丰田北美新闻稿首次以 TNGA 名义公布制造重组（墨西哥 10 亿美元卡罗拉工厂）。<b>官方文本中的首次公开。</b></span></div>
<div class="yr key"><b>2015 秋</b><span>法兰克福车展 Press Kit 系统对外阐释；第四代普锐斯成为首款 TNGA 车。</span></div>
<div class="yr"><b>2016-04</b><span>导入产品别内部公司制度，原 CE 被重新分配到各内部公司。</span></div>
<div class="yr"><b>2017-04</b><span>中国发布中文名"丰巢概念"（上海车展前"TNGA 丰巢之夜"）。</span></div>
<div class="yr"><b>2023</b><span>第五代普锐斯采用第二代 TNGA 平台；官方现称已应用于 40+ 车型。</span></div>
</div>
<div class="note"><b>怎么讲这段时间：</b>说"2015 年正式对外发布、第四代普锐斯首款落地"，不说"某年创立"。</div>
</section>

<section class="sec" id="three">
<div class="sec-h"><span class="no">03</span><h2>三领域 · 商品、生产、采购一起改</h2><span class="hint">只讲研发就少了一半</span></div>
<p class="lead">TNGA 之所以叫"结构改革"，是因为它同时动了三处：商品怎么定、车怎么造、供应商怎么合作。丰田英国媒体中心称其为"TPS 自 1948 年以来最根本的改进"。</p>
<div class="cards">
<div class="card"><h3>① 商品 <span class="en">看得见的部分</span></h3><p>主 CE 继续负责外形、内饰、科技配置，保证每款车的个性。共享只发生在视线以下——设计师保留外观自由。</p><div class="k"><b>关键：</b>差异化与共性分开管理</div></div>
<div class="card"><h3>② 生产 <span class="en">TPS 的最大改进</span></h3><p>地板式装配线替代吊装线，工厂更小更灵活，同一条线混产多车型；设计变更与规格调整更容易、更快。</p><div class="k"><b>关键：</b>工厂跟着架构走，不是架构迁就工厂</div></div>
<div class="card"><h3>③ 采购 <span class="en">供应商极早期介入</span></h3><p>供应商在架构与部件布局阶段就进入；零件种类大幅压缩，省下的成本回投商品力，形成 TNGA 循环。</p><div class="k"><b>关键：</b>省下来的钱不是利润，是下一款车的质感</div></div>
</div>
<div class="note"><b>TNGA 循环：</b>提高基本性能 → 零部件通用化 → 与供应商协同提效 → 提升产品竞争力 → 省下的资源再投回产品。这是一条闭环，不是一次降本。</div>
</section>

<section class="sec" id="arch">
<div class="sec-h"><span class="no">04</span><h2>架构谱系 · 一组架构，不是一个平台</h2><span class="hint">共享在视线以下</span></div>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:130px">架构</th><th style="width:250px">覆盖车型</th><th>说明</th></tr></thead>
<tbody>
<tr><td class="k">GA-B</td><td>A/B 段小型车</td><td>Yaris、Aygo X、雷克萨斯 LBX</td></tr>
<tr><td class="k">GA-C</td><td>C 段紧凑车</td><td>卡罗拉、C-HR</td></tr>
<tr><td class="k">GA-K</td><td>中型车</td><td>凯美瑞、RAV4、亚洲龙</td></tr>
<tr><td class="k">GA-L</td><td>后驱豪华</td><td>雷克萨斯 LS / LC</td></tr>
<tr><td class="k">GA-F</td><td>越野与皮卡</td><td>Land Cruiser、Tacoma</td></tr>
<tr><td class="k">e-TNGA</td><td>电动化延伸</td><td>从 TNGA 衍生，非原生纯电平台——见"边界"节</td></tr>
</tbody></table></div>
<div class="panel" style="margin-top:14px">
<p><b>统一规则：</b>按座高分组，转向、换挡、踏板、座椅骨架、气囊等看不见的部件共用。</p>
<p><b>五种驾驶舱布局：</b>从紧凑跑车到 SUV，踏板、转向柱、驾驶座位置归纳为五种——过去每款车都要做毫米级调整，现在架构先给一个符合人体工学的组合，再做细节微调。</p>
</div>
<div class="quote"><small>划界句</small>TNGA 让"同平台不同脸"成立——外观自由留给设计师，共享只发生在视线以下。</div>
</section>

<section class="sec" id="ce">
<div class="sec-h"><span class="no">05</span><h2>CE 一分为二 · 这是 TNGA 真正的组织刀口</h2><span class="hint">比平台叙事更值得学的一节</span></div>
<p class="lead">改革前，一位 CE 对一款车从企划、设计到动力总成匹配全流程负责。车型一多，每个 CE 各自为政——100 多个平台、800 种发动机、部门间协调成本爆炸。</p>
''' + TNGA_SVG + '''
<div class="two" style="margin-top:16px">
<div class="pane money"><h3>看得见的 · 仍由主 CE 负责</h3><div class="big">外形 / 内饰 / 科技配置</div><ul><li>保证差异化，每款车有自己的性格</li><li>直接面对市场与用户需求</li><li>组织载体：产品别内部公司制（2016-04）</li></ul></div>
<div class="pane tech"><h3>看不见的 · 由 TNGA 架构统一</h3><div class="big">底盘 / 发动机 / 变速器</div><ul><li>按车型大小分组匹配，从源头砍冗余</li><li>动力总成与底盘从一开始合并研发</li><li>小野雅重："不为了某一项性能牺牲另一项"</li></ul></div>
</div>
<div class="note"><b>关系：</b>TNGA 负责车辆核心技术的开发和应用（自上而下），CE 负责让每款车与众不同（自下而上）——丰田内部把两者称为"制造更好汽车的两只车轮"。</div>
</section>

<section class="sec" id="data">
<div class="sec-h"><span class="no">06</span><h2>量化账 · 哪些数字能用，哪些要标"行业口径"</h2><span class="hint">官方只给方向，媒体给了百分比</span></div>
<p class="lead">丰田官方通篇只说"减少开发资源并再投回质量与产品力"，<b>没有给出具体百分比</b>。所有具体数字都来自媒体与行业转述，引用时都要标口径。</p>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:200px">数字</th><th style="width:360px">出处</th><th style="width:110px">级别</th><th>怎么用这个数</th></tr></thead>
<tbody>
<tr><td class="k">100 → 5 平台</td><td>加藤光久访谈确认"100 platforms and sub-platforms"，收敛为 5 个 TNGA 平台</td><td>A + B</td><td><span class="good">✓ 可引用</span>，注明"丰田高管口径"</td></tr>
<tr><td class="k">800 → 9 款 17 版发动机</td><td>维基、易车等多方一致</td><td>B</td><td><span class="good">✓ 可引用</span>，标 B</td></tr>
<tr><td class="k">通用率 20–30% → 70–80%</td><td>小野雅重在元町工厂现场说明</td><td>B</td><td><span class="good">✓ 可引用</span>，注明"目标值"</td></tr>
<tr><td class="k">开发时间缩短 20%+</td><td>多家媒体转述丰田口径</td><td>B</td><td>⚠ 可作丰田口径引用</td></tr>
<tr><td class="k">车身刚性 +60%</td><td>丰田英国官方对新普锐斯的表述</td><td>A</td><td><span class="good">✓ 用官方值更稳</span>（另有 30–65% 的媒体口径）</td></tr>
<tr><td class="k">燃效 +20%、动力 +10%</td><td>2.5L+8AT 与 2.5L 混动组合，伊势清贵现场说明</td><td>B</td><td><span class="good">✓ 可引用</span></td></tr>
<tr><td class="k">成本降低 20% / 投入降低 40%</td><td>二手文章互相抄，无官方对应表述</td><td>C</td><td><span class="bad">✗ 不采信</span></td></tr>
</tbody></table></div>
<div class="note"><b>口径纪律：</b>讲机制可以肯定，讲数字必须带主语。"丰田高管口径的平台收敛" ≠ "丰田官方公布的开发成本下降"。</div>
</section>

<section class="sec" id="edge">
<div class="sec-h"><span class="no">07</span><h2>边界 · 架构越成功，转身越重</h2><span class="hint">成功孕育下一次变革的阻力</span></div>
<p class="lead">TNGA 是燃油与 HEV 时代的架构红利：共享逻辑、发动机舱布局、平台分组，都围绕燃油动力总成优化。它的成功，恰恰是它在纯电时代的枷锁。</p>
<div class="two">
<div class="pane tech"><h3>架构锁定</h3><div class="big">e-TNGA 不是原生纯电平台</div><ul><li>行业批评：bZ3 / bZ4X "从架构那一刻起，天花板已被定死"</li><li>丰田工程师承认：e-TNGA 能同线生产燃油与混动，但限制了工厂创新</li><li>丰田章男：电动车"需要独立于现有车型之外"来造</li></ul></div>
<div class="pane money"><h3>放权来得太晚</h3><div class="big">2025 年才有 RCE 中国首席工程师</div><ul><li>中国工程师获得车型定义、技术路线与预算自主权</li><li>铂智 3X、bZ5 由 RCE 主导</li><li>但全球研发资源仍压在 HEV 上——架构层面的本地化更晚一步</li></ul></div>
</div>
<div class="quote"><small>划界句</small>架构越成功，转身越重。TNGA 把看不见的部分统一了，也把看不见的退路一起统一掉了。</div>
<div class="note"><b>与 IPD 页对照：</b>IPD 的失败模式是"评审走过场、从不砍项目"；TNGA 的失败模式是"架构太成功，路径依赖锁死转身"。前者是治理失效，后者是成功本身的代价。</div>
</section>

<section class="sec" id="tpds">
<div class="sec-h"><span class="no">08</span><h2>方法 · TNGA 是架构，TPDS 是怎么把车造出来</h2><span class="hint">架构定天花板，方法定效率</span></div>
<p class="lead">TNGA 回答"用什么底座造"，TPDS（丰田产品开发体系）回答"怎么组织人去造"。只学架构不学方法，共享出来的共性也没人用得好。</p>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:110px">体系</th><th style="width:190px">回答什么问题</th><th style="width:280px">核心机制</th><th>失败模式</th></tr></thead>
<tbody>
<tr><td class="k">TNGA</td><td>用什么底座造</td><td>看得见的归主 CE，看不见的归架构；底盘与动力总成合并研发</td><td>架构锁定，燃油红利变纯电枷锁</td></tr>
<tr><td class="k">TPDS</td><td>怎么组织开发</td><td>主查制度 + obeya 大部屋 + 集合式并行工程</td><td>决策慢、样件多，吃不了"先干再说"的急活</td></tr>
</tbody></table></div>
<div class="two">
<div class="pane tech"><h3>主查 + obeya · 把决策搬进同一个房间</h3><div class="big">至少每两天全队碰一次</div><ul><li>主查（chief engineer）对整车负责，横向调动职能资源</li><li>普锐斯项目把主查、设计、评价、制造放进同一间大部屋，CAD 终端进屋</li><li>内山田武说法：obeya 是作战室，不是会议室</li></ul></div>
<div class="pane money"><h3>集合式并行工程 · 反直觉的笨办法</h3><div class="big">同时推进一组方案，不是单点迭代</div><ul><li>设计师同时考虑一组方案（set），逐步淘汰劣解，收窄到最终方案</li><li>看起来笨：延迟决策、模糊沟通、大量样件</li><li>实际更快更便宜——论文转述开发生产率约为对手 4 倍（B 级转述，需回原文核对）</li></ul></div>
</div>
<div class="quote"><small>划界句</small>TNGA 统一了看不见的部分，TPDS 决定了这些共性怎么被用起来。架构定天花板，方法定效率。</div>
<div class="note"><b>硬出处（A 级 · 三篇原始论文）：</b>Ward, Liker, Cristiano, Sobek, <i>The Second Toyota Paradox: How Delaying Decisions Can Make Better Cars Faster</i>, Sloan Management Review 36(3), 1995 ｜ Sobek, Liker, Ward, <i>Another Look at Toyota's Integrated Product Development</i>, HBR 76, 1998 ｜ Sobek, Ward, Liker, <i>Toyota's Principles of Set-Based Concurrent Engineering</i>, SMR 40, 1999。</div>
<div class="note warn"><b>口径提醒：</b>"开发生产率约为对手 4 倍"是论文概括转述，不是丰田官方口径；"衍生车开发周期 ≤12 个月"来自内山田武访谈转述（B 级）。两者都不作硬数字。</div>
</section>

<section class="sec" id="rel">
<div class="sec-h"><span class="no">09</span><h2>三页关系 · IPD、NPDS、TNGA 不在同一层</h2><span class="hint">不能比高低</span></div>
<p class="lead">上一页讲 IPD（投资治理），本页讲 TNGA（技术底座），下一页讲 NPDS（流程执行）。三者回答三个不同问题。</p>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:110px">体系</th><th style="width:210px">回答什么问题</th><th style="width:130px">层级</th><th style="width:250px">核心机制</th><th>失败模式</th></tr></thead>
<tbody>
<tr><td class="k">IPD</td><td>造不造、投多少</td><td>投资治理层</td><td>六阶段 + DCP 管钱 / TR 管技术</td><td>从不砍项目，评审走过场</td></tr>
<tr><td class="k">NPDS</td><td>按什么路径造</td><td>流程执行层</td><td>四阶段 + 里程碑门 + 三层流程定义</td><td>重技术轻市场，瀑布式拉长周期</td></tr>
<tr><td class="k">TNGA</td><td>用什么底座造</td><td>技术底座层</td><td>架构共享 + CE 一分为二 + TNGA 循环</td><td>架构锁定，燃油红利变纯电枷锁</td></tr>
</tbody></table></div>
<div class="quote"><small>一句话</small>IPD 决定资源往哪流，NPDS 保证流过去之后能造出来，TNGA 决定造出来的东西天花板在哪。</div>
<div class="panel" style="margin-top:14px">
<b>接另两页：</b>
<a href="/management/ipd/">IPD 集成产品开发 · 投资决策</a> ｜
<a href="/management/npds/">NPDS 新产品开发体系 · 流程执行</a>
</div>
</section>

<section class="sec" id="ref">
<div class="sec-h"><span class="no">10</span><h2>来源与边界</h2><span class="hint">按可靠度分级</span></div>
<div class="srclist">
<div class="src"><b>A 级 · 官方 / 一手</b><br>丰田全球官网 TNGA 专题（structural innovation、40+ 车型）｜Toyota Frankfurt Press Kit 2015（五种驾驶舱布局、新普锐斯车身刚性 +60%、地板式装配线）｜Toyota USA Pressroom 2015-04-15（TNGA 名义首次公开）｜丰田中国媒体中心 2017-06-03（中文名"丰巢概念"）｜丰田英国媒体中心与 Toyota UK Magazine 加藤光久访谈（2008 起点、100 平台、800 动力总成）｜丰田 TPDS 三篇原始论文（1995 SMR / 1998 HBR / 1999 SMR，见第 08 节）</div>
<div class="src"><b>B 级 · 主流媒体现场报道</b><br>国际在线 2017《三个场景还原 TNGA 这场全产业链变革》（CE 一分为二、小野雅重原话）｜中国产业经济信息网（通用率 20–30%→70–80%、开发时间 −20%）｜界面新闻（内部公司制与 CE 协作）｜中国青年报 2017-04-25｜每日经济新闻（丰田章男纯电平台表态与路透社转述）</div>
<div class="src"><b>C 级 · 仅作线索</b><br>"成本降低 20% / 投入降低 40%"等二手数字未找到丰田官方对应表述，未采信；e-TNGA 与本地平台替换的报道仅作边界节背景。</div>
</div>
<div class="note warn"><b>待核实：</b>丰田官方是否曾逐项公布开发资源下降的百分比｜CEVT 成立月份（2013-02 / 03 两说）｜"成本降低 20%"的原始出处。</div>
<div class="panel" style="margin-top:16px">
<b>相关页面：</b>
<a href="/management/ipd/">IPD · 管投资流向</a> ｜
<a href="/management/npds/">NPDS · 管开发路径</a> ｜
<a href="/management/apqp/">APQP · 管投产放行</a> ｜
<a href="/management/npi/">NPI · 管消费电子硬件验证</a> ｜
<a href="/management/gtds/">GTDS · 管技术成熟度门禁</a> ｜
<a href="/management/iso9001/">ISO9001 · 管质量体系</a> ｜
<a href="/four-modernization-score/">汽车四化 · 通用率与规模效应</a> ｜
<a href="/auto-architecture-overview/">汽车架构总览 · 平台与硬点</a> ｜
<a href="/scm/orchestrate/map/">横切地图 · 主线与辅线</a>
</div>
</section>

</main>
<footer>© Aegis Delve · 管理方法 · TNGA 架构</footer>
<a id="backhome" href="/" title="返回作品目录">← 目录</a>
</body></html>
'''

NPDS_BODY = '''
<body>
<header><div class="hd"><a class="brand" href="/">Aegis Delve</a><nav>
''' + NAV_NPDS + '''
</nav></div></header>
<main>
<section class="hero">
<div class="kick">管理方法 · 流程驱动专题</div>
<h1>"NPDS 不是中国式 IPD"：<em>它是从沃尔沃搬回来的 VPDS，再由 IPD 补上市场那一课</em></h1>
<p class="sub">这一页讲清 NPDS 从并购沃尔沃、CEVT 到 2018 年正式导入的来源链，四阶段主线与里程碑门的流程骨架，李传海与杨学良的一手口述，以及"重技术、轻市场"的短板如何引出 2025—2026 年的 IPD 补强。数字全部标口径，并加一段 GVDP 对照讲清阶段门到底砍了什么。</p>
<div class="tags"><span>MANAGEMENT · 管理方法</span><span>数据口径截至 2026-12-09</span><span>单文件离线可运行</span></div>
</section>

<section class="sec" id="place">
<div class="sec-h"><span class="no">01</span><h2>定位 · 源头是 VPDS，不是 IPD</h2><span class="hint">顺序不能倒</span></div>
<p class="lead">NPDS（New Product Development System，新产品开发体系）是吉利覆盖产品全生命周期的正向开发流程。它的出身是沃尔沃 VPDS，IPD 是后来补上的一课——不是反过来。</p>
<div class="quote"><small>吉利研究院院长李传海原话</small>"整个体系的来源应该说还是基于<b>沃尔沃 VPDS</b> 的整个开发体系。那我们结合中国国内的整个实际情况，我们做了一定的转化。"</div>
<div class="two">
<div class="pane"><h3>它是什么</h3><ul><li>覆盖产品全生命周期的正向开发流程</li><li>四阶段主线 + 项目级里程碑门</li><li>每阶段交付物与标准都明确定义</li><li>支撑吉利承接沃尔沃、极星、smart 的整车开发任务</li></ul></div>
<div class="pane"><h3>它不是什么</h3><ul><li><span class="bad">不是</span>吉利原创的"中国式 IPD"</li><li><span class="bad">不是</span>华为 IPD 的翻版——源头是 VPDS</li><li><span class="bad">不是</span>能让周期缩短 X 个月的魔法——无一手支撑</li><li><span class="bad">不是</span>已定型——2025—2026 年正被 IPD 补强</li></ul></div>
</div>
<div class="note"><b>拼写口径：</b>标准写法是 New Product <b>Development</b> System。部分文章写成 "Develop System"（少了 t），页面按标准拼写。</div>
</section>

<section class="sec" id="time">
<div class="sec-h"><span class="no">02</span><h2>来源链 · 从并购到导入再到补强</h2><span class="hint">一条学习→消化→再学习的链</span></div>
<div class="tl">
<div class="yr"><b>2010-08</b><span>吉利收购沃尔沃 100% 股权与知识产权，得到的是"造血能力"而非单纯技术。</span></div>
<div class="yr key"><b>2013</b><span>与沃尔沃在哥德堡成立 CEVT（中欧汽车技术中心），构建 CMA 架构；吉利与沃尔沃建立"一对一结成对子"的学习机制。</span></div>
<div class="yr"><b>2013—2018</b><span>CEVT 三项成果：领克 01/02/03、NPDS 体系、2000 余名人才。</span></div>
<div class="yr"><b>2014</b><span>博瑞项目形成强项目组织，把研发、制造、销售、质量、采购编成完整作战单元，为 NPDS 打底。</span></div>
<div class="yr key"><b>2018</b><span>NPDS 正式导入；李书福在《吉利控股集团社会责任报告》中写"采用行业领先的 NPDS 研发体系，自主研发 BMA 模块化架构"。</span></div>
<div class="yr"><b>2023</b><span>李传海公开确认 NPDS 源自 VPDS 并完成本地化，进入"反向输出"阶段。</span></div>
<div class="yr key"><b>2025—2026</b><span>据报道：借鉴华为 IPD 优化 NPDS，引入 NPMS 补市场端；领克 900、极氪 9X、银河 M9 三车试跑，2026 年全面推广。</span></div>
</div>
<div class="note"><b>口径：</b>2025—2026 的 IPD 补强目前只有行业媒体报道，按"据报道"处理，不作吉利官方口径。</div>
</section>

<section class="sec" id="voice">
<div class="sec-h"><span class="no">03</span><h2>一手口述 · 体系到底管什么</h2><span class="hint">比流程图更有价值</span></div>
<p class="lead">三段一手表述，把 NPDS 的机制说得比任何流程图都清楚。</p>
<div class="quote"><small>李传海 · 吉利研究院院长</small>"NPDS 这套理念的基本逻辑就是告诉你<b>什么阶段，把事情做到什么程度</b>，同时它是一个大体系的协同，每个专业领域不同的业务模块，在各个阶段你应该做什么、<b>相互之间怎么握手</b>，同时各个阶段你的交付物到底是什么、<b>交付物的标准是什么</b>，这些非常清晰。按照这一套体系去开发，最后开发出的产品你想让它差都不行。"</div>
<div class="quote"><small>杨学良 · 吉利新闻发言人</small>"与沃尔沃合作最大的收获是 NPDS……打造一款爆款车容易，打造一系列的爆款车很难，我们要有一个体系化的支撑。一个新车开发系统有几百个步骤、上千个检查的节点。"</div>
<div class="quote"><small>魏刚 · 吉利欧洲创新中心 CEO</small>CEVT 成立时的三项任务：<b>开发一个产品、打造一个体系、培养一批人才</b>。对应成果是领克 01/02/03、NPDS 体系与 2000 余名人才。</div>
<div class="note"><b>划界句：</b>NPDS 把车造对，IPD 决定造哪辆车。吉利补的那一课，不在工程，在市场。</div>
</section>

<section class="sec" id="frame">
<div class="sec-h"><span class="no">04</span><h2>流程骨架 · 四阶段与三层定义</h2><span class="hint">11 里程碑是公开口径</span></div>
''' + NPDS_SVG + '''
<div class="scroll-x" style="margin-top:16px"><table class="rt wide">
<thead><tr><th style="width:180px">项</th><th style="width:250px">公开口径</th><th>怎么用这个数</th></tr></thead>
<tbody>
<tr><td class="k">项目级里程碑</td><td>11 个（社会责任报告转述）</td><td><span class="good">✓ 采用</span>，标"吉利公开口径"</td></tr>
<tr><td class="k">业务职能框架</td><td>16 个</td><td><span class="good">✓ 采用</span></td></tr>
<tr><td class="k">里程碑序列</td><td>PSI → PTR → PSF → MR → PS → PC → PA → LR → LS → J1 → OKtB → FSR（12 个节点）</td><td>⚠ 来源为流传图，只作示意</td></tr>
<tr><td class="k">L1 / L2 / L3</td><td>19 / 51 / 2000+（一张流传图）</td><td><span class="bad">✗ 不采信</span>，无法回溯正式文件</td></tr>
</tbody></table></div>
<div class="note"><b>为什么砍掉一组数字：</b>12/19/51/2000 这组数字只有一张行业流传图，找不到吉利正式流程文件。宁可少写，不写无法回溯的精确值。</div>
</section>

<section class="sec" id="gate">
<div class="sec-h"><span class="no">05</span><h2>机制 · 阶段门与交付物标准</h2><span class="hint">流程能约束节奏，不能替代判断</span></div>
<div class="two">
<div class="pane money"><h3>GATE 管什么</h3><div class="big">"该不该进下一阶段"</div><ul><li>每阶段设门，门上评审项目状态与交付物</li><li>立项前先做充分分析：平台化/模块化策略、产品群规划</li><li>车型线管理实现市场、造型、采购、制造协同</li></ul></div>
<div class="pane tech"><h3>GATE 管不了什么</h3><div class="big">"这一阶段做得好不好"</div><ul><li>门的开关仍由人判断，能力不同结论不同</li><li>过了门但风险没被发现的情况会发生</li><li>每阶段信息收集耗时，周期被拉长</li></ul></div>
</div>
<div class="quote"><small>划界句</small>GATE 管的是"该不该进下一阶段"，管不了"这一阶段做得好不好"。流程能约束节奏，不能替代判断。</div>
<div class="note"><b>与敏捷的张力：</b>NPDS 的渊源是 1970 年代系统开发生命周期模型（瀑布式），每进一阶段要过 GATE；敏捷要短迭代、欢迎变更。两者共存的关键是把 GATE 当"资源投放决策点"，而不是"不可回头的水坝"。</div>
</section>

<section class="sec" id="data">
<div class="sec-h"><span class="no">06</span><h2>量化账 · 只写能追溯的</h2><span class="hint">打架的数字比 TNGA 还多</span></div>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:260px">说法</th><th style="width:240px">来源</th><th>怎么用这个数</th></tr></thead>
<tbody>
<tr><td class="k">开发周期 36 → 24 个月 / 40 个月</td><td>知识库整理、头条问答等</td><td><span class="bad">✗ 不采信</span>——无一手支撑，且互相打架</td></tr>
<tr><td class="k">新平台车标配两冬两夏验证</td><td>博主反驳 36氪报道</td><td>⚠ 行业惯例线索，不作硬口径</td></tr>
<tr><td class="k">行政费用率 −17.1%<br>研发投入比 −13.5%<br>销售费用率 −0.7%</td><td>吉利 2025 年报 / 中国青年报、新浪财经</td><td><span class="good">✓ 可引用</span>，须写准科目</td></tr>
<tr><td class="k">研发投入 218.7 亿元（+8.3%）<br>研发费用化率 31% → 36%</td><td>吉利 2025 年报 / 业绩会</td><td><span class="good">✓ 可引用</span></td></tr>
<tr><td class="k">2025 销量 302.5 万辆 / 营收 3452 亿元</td><td>吉利 2025 年报</td><td><span class="good">✓ 背景数据</span></td></tr>
</tbody></table></div>
<div class="note warn"><b>别读错：</b>"费用率 −17.1% / −13.5%"容易被读成整体费用率下降。准确口径是：<b>行政费用率降 17.1%、研发投入比降 13.5%、销售费用率降 0.7%</b>，三项各自下降，且研发投入总额仍增长 8.3%。</div>
<div class="note"><b>归因纪律：</b>2025 年报的费用率改善是"一个吉利"整合的协同结果，<b>不是 NPDS 单项功劳</b>。可写的是"NPDS 支撑多品牌整车开发任务"这一可验证的能力事实。</div>
</section>

<section class="sec" id="edge">
<div class="sec-h"><span class="no">07</span><h2>边界 · 工程品质保得住，市场声音补不上</h2><span class="hint">这才引出 IPD 那一课</span></div>
<div class="two">
<div class="pane tech"><h3>短板一 · 重技术、轻市场</h3><div class="big">技术先进 ≠ 市场买账</div><ul><li>VPDS 底子保障工程品质，但对用户需求捕捉不足</li><li>部分技术先进的产品市场反响不及预期</li><li>补法：引入 NPMS（新产品商业开发流程）</li></ul></div>
<div class="pane money"><h3>短板二 · 瀑布式 GATE</h3><div class="big">阶段门天然拉长周期</div><ul><li>每阶段长时间收集整理信息，引入更多不确定性</li><li>门由人判断，过闸不等于风险被排净</li><li>行业质疑：NPDS 与敏捷能否共存</li></ul></div>
</div>
<div class="quote"><small>划界句</small>流程能守住下限，守不住上限。NPDS 保证车不会太差，但"造哪辆车"是另一个问题。</div>
<div class="note"><b>来源级别：</b>上述短板与 IPD 补强说法目前为 C 级行业报道（腾讯云/禅道转载、电子工程专辑），页面已标"据报道"，不作吉利官方口径。</div>
</section>

<section class="sec" id="gvdp">
<div class="sec-h"><span class="no">08</span><h2>对照 · GVDP：同样是阶段门，中国车企砍了什么</h2><span class="hint">阶段门不是中国车企发明的</span></div>
<p class="lead">通用 GVDP 是阶段门方法的源头样本：5 阶段 / 15 里程碑，全新车典型 39 个月。NPDS 走的是同一套"关口 + 交付物"逻辑，只是把节奏压缩到了中国市场的速度。</p>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:120px">对照项</th><th style="width:320px">GM GVDP</th><th>吉利 NPDS</th></tr></thead>
<tbody>
<tr><td class="k">阶段 / 关口</td><td>5 阶段 / 15 里程碑：A4-A1 → G10-G8 → G8-G7 → G7-G5 → G5-G1，延伸 G0 上市、GC 关闭</td><td>四阶段主线 + 里程碑门 + 交付物标准</td></tr>
<tr><td class="k">架构前置</td><td>A4-A1 架构开发先导约 18 个月，与整车项目并行</td><td>CEVT 先建 CMA 架构，NPDS 才导入（2018）</td></tr>
<tr><td class="k">典型周期</td><td>全新车约 39 个月（公开解读，非官方承诺）</td><td>"24 / 36 / 40 个月"说法互相打架，页面不采信</td></tr>
<tr><td class="k">关口依据</td><td>核对交付物是否齐全、风险是否可控，不靠口头汇报</td><td>同构——门上评审项目状态与交付物</td></tr>
</tbody></table></div>
<div class="two">
<div class="pane tech"><h3>保留了什么</h3><div class="big">关口 + 交付物标准</div><ul><li>阶段门本身没被砍——它仍是资源投放决策点</li><li>架构先行、与整车项目并行的逻辑保留</li><li>门上核对交付物，不靠口头汇报</li></ul></div>
<div class="pane money"><h3>砍掉了什么</h3><div class="big">长周期重验证的时间预算</div><ul><li>39 个月的验证余量，被压到中国市场的迭代节奏</li><li>每阶段信息收集的耗时被压缩——也带来瀑布式门控的老问题</li><li>砍掉的是时间，不是关口；这正是 NPDS 与敏捷张力的来源</li></ul></div>
</div>
<div class="quote"><small>划界句</small>阶段门不是中国车企发明的。NPDS 是把 GVDP 那套"关口 + 交付物"压缩进中国节奏，砍掉的是时间预算，不是关口。</div>
<div class="note"><b>与 TNGA 页的呼应：</b>GVDP 的 A4-A1 架构先导约 18 个月、与整车项目并行，和 TNGA"技术底座先行"是同一个逻辑——先定看不见的部分，再让车型项目往里填。</div>
<div class="note warn"><b>口径提醒：</b>GVDP 五阶段 / 15 里程碑 / 39 个月来自禅道图书馆、百度百科、车研网等公开解读（B 级），非通用官方承诺；GVDP 7.0 在软件定义时代的节点变化待核实。</div>
</section>

<section class="sec" id="rel">
<div class="sec-h"><span class="no">09</span><h2>三页关系 · IPD 补的是 NPDS 缺的那一半</h2><span class="hint">三层分工，不是三套 KPI</span></div>
<div class="scroll-x"><table class="rt wide">
<thead><tr><th style="width:110px">体系</th><th style="width:210px">回答什么问题</th><th style="width:130px">层级</th><th style="width:260px">核心机制</th><th>失败模式</th></tr></thead>
<tbody>
<tr><td class="k">IPD</td><td>造不造、投多少</td><td>投资治理层</td><td>DCP 管钱 / TR 管技术，敢在决策点上喊停</td><td>从不砍项目</td></tr>
<tr><td class="k">NPDS</td><td>按什么路径造</td><td>流程执行层</td><td>四阶段 + 里程碑门 + 交付物标准</td><td>重技术轻市场</td></tr>
<tr><td class="k">TNGA</td><td>用什么底座造</td><td>技术底座层</td><td>架构共享 + CE 一分为二</td><td>架构锁定</td></tr>
</tbody></table></div>
<div class="panel" style="margin-top:14px">
<p><b>2025—2026 的演进：</b>据报道，吉利借鉴 IPD 逻辑优化 NPDS、引入 NPMS 补用户市场声音，领克 900、极氪 9X、银河 M9 三车试跑，2026 年全面推广。</p>
<p><b>这件事的意义：</b>它证明"做什么 / 怎么做 / 能力水位"三层不是静态分类，而是会互相渗透——流程执行层缺了投资治理层的输入，就得回头补。</p>
</div>
<div class="quote"><small>一句话</small>IPD 决定资源往哪流，NPDS 保证流过去之后能造出来，TNGA 决定造出来的东西天花板在哪。</div>
<div class="panel" style="margin-top:14px">
<b>接另两页：</b>
<a href="/management/ipd/">IPD 集成产品开发 · 投资决策</a> ｜
<a href="/management/tnga/">TNGA 架构 · 技术底座</a>
</div>
</section>

<section class="sec" id="ref">
<div class="sec-h"><span class="no">10</span><h2>来源与边界</h2><span class="hint">按可靠度分级</span></div>
<div class="srclist">
<div class="src"><b>A 级 · 官方 / 一手</b><br>程里对话李传海（腾讯新闻 2023-08-28，NPDS 源自 VPDS 与机制描述）｜36氪 AUTO 对魏刚访谈（CEVT 三任务）｜吉利《2018 年吉利控股集团社会责任报告》（李书福点名 NPDS、11 里程碑 / 16 职能框架）｜吉利 2025 年报与中国青年报、新浪财经业绩会实录（销量、营收、三项费用率、研发投入）｜新浪财经吉利全球化专访（杨学良"最大收获是 NPDS"）</div>
<div class="src"><b>B 级 · 主流媒体报道</b><br>电子工程专辑《NPDS 与敏捷开发能共存吗？》（瀑布式 GATE 批评）｜凤凰网汽车 2019 中国老汽车人座谈会（吉利研究院 NPDS 经理李烨宇发言）｜易车《构建爆款体系》（CEVT、CMA 与博瑞项目）｜GVDP 五阶段 / 15 里程碑 / 39 个月（禅道图书馆、百度百科、车研网公开解读，见第 08 节）</div>
<div class="src"><b>C 级 · 仅作线索</b><br>腾讯云/禅道转载的 IPD 补强与 NPMS 说法、微信公众号流传的 12/19/51/2000 数字、开发周期 24/36/40 个月的说法——均未进硬口径。</div>
</div>
<div class="note warn"><b>待核实：</b>NPDS 准确里程碑数（11 还是 12）｜"周期 36→24 个月"是否有吉利官方出处｜NPDS + NPMS 全面推广的官方通稿｜CEVT 成立月份（2013-02 / 03 两说）。</div>
<div class="panel" style="margin-top:16px">
<b>相关页面：</b>
<a href="/management/ipd/">IPD · 管投资流向</a> ｜
<a href="/management/tnga/">TNGA · 管技术底座</a> ｜
<a href="/management/apqp/">APQP · 管投产放行</a> ｜
<a href="/management/npi/">NPI · 管消费电子硬件验证</a> ｜
<a href="/management/gtds/">GTDS · 管技术成熟度门禁</a> ｜
<a href="/management/iso9001/">ISO9001 · 管质量体系</a> ｜
<a href="/four-modernization-score/">汽车四化 · 通用率与费用率口径</a> ｜
<a href="/auto-architecture-overview/">汽车架构总览 · CMA 与平台化</a> ｜
<a href="/scm/orchestrate/map/">横切地图 · 主线与辅线</a>
</div>
</section>

</main>
<footer>© Aegis Delve · 管理方法 · NPDS 新产品开发体系</footer>
<a id="backhome" href="/" title="返回作品目录">← 目录</a>
</body></html>
'''

for slug, title, canon, body in [
    ('tnga', 'TNGA 架构 · 把看不见的部分统一 — Aegis Delve',
     'https://aegisdelve.com/management/tnga/', TNGA_BODY),
    ('npds', 'NPDS 流程 · 从沃尔沃搬来的开发体系 — Aegis Delve',
     'https://aegisdelve.com/management/npds/', NPDS_BODY),
]:
    out = BASE / f'management/{slug}/index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(make_head(title, canon) + body, encoding='utf-8')
    print('written:', out, out.stat().st_size, 'bytes')
