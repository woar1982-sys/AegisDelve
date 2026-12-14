# -*- coding: utf-8 -*-
"""复用运输页 CSS 骨架，生成 /scm/fulfill/incoterms/history/ 贸易条款史子页。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
tpl = (BASE / 'scm/fulfill/transport/index.html').read_text(encoding='utf-8')
style = tpl.split('<style>')[1].split('</style>')[0]

EXTRA_CSS = '''
.scroll-x{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:12px}
.scroll-x table{min-width:960px}
.scroll-x table.wide{min-width:1180px}
table.rt{width:100%;border-collapse:collapse;font-size:12.5px;background:var(--paper);border:1px solid var(--line);border-radius:12px;overflow:hidden;-webkit-text-size-adjust:100%;text-size-adjust:100%}
table.rt th,table.rt td{font-size:12.5px;-webkit-text-size-adjust:100%;text-size-adjust:100%}
table.rt td.k{font-weight:500;color:var(--ink);white-space:nowrap}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}
.quote{font-size:15px;line-height:1.8;color:var(--ink);background:#faeeda;border-left:4px solid var(--amber);padding:14px 18px;border-radius:0 10px 10px 0;margin:14px 0}
.quote small{display:block;font-size:11.5px;color:var(--amber);letter-spacing:.12em;margin-bottom:6px}
.note.warn{background:#faece7;border-left-color:var(--coral);color:#7d3a22}
.note.warn b{color:var(--coral)}
.srclist{font-size:12px;color:var(--muted);line-height:1.9}
@media(max-width:760px){.two{grid-template-columns:1fr}}
'''

def make_head(title, canon):
    return ('<!doctype html><html lang="zh-CN" data-content-ver="1.0"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            f'<title>{title}</title><link rel="canonical" href="{canon}">'
            '<style>' + style + EXTRA_CSS + '</style></head>\n')

NAV = ('<a href="#position">定位</a><a href="#map">全景时间轴</a><a href="#bol">提单</a>'
       '<a href="#liability">免责大全</a><a href="#fobcif">FOB / CIF</a><a href="#icc">ICC 1936</a>'
       '<a href="#lc">信用证</a><a href="#case1927">香草荚案</a><a href="#ucp">UCP 与 SWIFT</a>'
       '<a href="#finance">金融工具</a><a href="#insurance">保险</a><a href="#container">集装箱</a>'
       '<a href="#patch2020">FCA 补丁</a><a href="#customs">完税价格</a><a href="#versions">版本政治学</a>'
       '<a href="#lines">划界句</a><a href="#source">来源边界</a>')

MAIN_SVG = '''
<div class="scroll-x" style="margin-top:18px">
<svg viewBox="0 0 1200 560" width="1200" height="560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="信任成本的四个阶段：人跟着货走、纸跟着货走、电文跟着货走、谁都不用见面；下面是一条由事故逼出规则的触发链，从1390年提单到2020年FCA已装船提单补丁">
<rect width="1200" height="560" fill="#ffffff"/>
<text x="30" y="36" font-size="19" font-weight="600" fill="#183e3b">信任成本是怎么被压下去的</text>
<text x="30" y="60" font-size="12.5" fill="#647770">主线不是"条款越来越多"，是买卖双方越来越不需要见面。每一跳，都是一次真实事故逼出来的。</text>

<!-- 四阶段 -->
<rect x="30" y="84" width="272" height="170" rx="12" fill="#f5f3ec" stroke="#c9b98f"/>
<text x="48" y="110" font-size="11" fill="#8a6b1f">阶段 ① · 中世纪前</text>
<text x="48" y="138" font-size="17" font-weight="600" fill="#5c4813">人跟着货走</text>
<text x="48" y="164" font-size="12" fill="#6b6250">商人亲自押货同行</text>
<text x="48" y="186" font-size="12" fill="#6b6250">当场交货、当场验货</text>
<text x="48" y="214" font-size="11.5" fill="#8a6b1f">信任成本：旅程本身</text>

<rect x="318" y="84" width="272" height="170" rx="12" fill="#eaf1e7" stroke="#a9c2a1"/>
<text x="336" y="110" font-size="11" fill="#3d6b32">阶段 ② · 1390–1936</text>
<text x="336" y="138" font-size="17" font-weight="600" fill="#2f5727">纸跟着货走</text>
<text x="336" y="164" font-size="12" fill="#556b51">提单可转让 → 单据买卖</text>
<text x="336" y="186" font-size="12" fill="#556b51">Incoterms / UCP 统一纸面</text>
<text x="336" y="214" font-size="11.5" fill="#3d6b32">信任成本：一套单据规则</text>
<text x="336" y="236" font-size="11" fill="#7b8f76">提单 · 保险单 · 发票</text>

<rect x="606" y="84" width="272" height="170" rx="12" fill="#e8eef5" stroke="#a9bdd2"/>
<text x="624" y="110" font-size="11" fill="#36557c">阶段 ③ · 1973–2007</text>
<text x="624" y="138" font-size="17" font-weight="600" fill="#2b4769">电文跟着货走</text>
<text x="624" y="164" font-size="12" fill="#526780">SWIFT MT700、EDI</text>
<text x="624" y="186" font-size="12" fill="#526780">半个月邮包 → 几秒到账</text>
<text x="624" y="214" font-size="11.5" fill="#36557c">信任成本：一套报文格式</text>
<text x="624" y="236" font-size="11" fill="#7c8ea3">审单规则不变，节奏全变</text>

<rect x="894" y="84" width="276" height="170" rx="12" fill="#f4eae3" stroke="#d4b49a"/>
<text x="912" y="110" font-size="11" fill="#8a4b2d">阶段 ④ · 2010–2020</text>
<text x="912" y="138" font-size="17" font-weight="600" fill="#733a20">谁都不用见面</text>
<text x="912" y="164" font-size="12" fill="#7f6659">串联销售、电子舱单</text>
<text x="912" y="186" font-size="12" fill="#7f6659">FCA 提单补丁把单据缝回去</text>
<text x="912" y="214" font-size="11.5" fill="#8a4b2d">信任成本：一次规则对齐</text>
<text x="912" y="236" font-size="11" fill="#9f8a7d">规则追着物流现实跑</text>

<!-- 触发链 -->
<text x="30" y="292" font-size="14" font-weight="600" fill="#183e3b">触发链：每一次都是事故先发生，规则后补位</text>
<line x1="70" y1="380" x2="1130" y2="380" stroke="#88938a" stroke-width="1.5"/>
<g font-size="11" fill="#4a5d55" text-anchor="middle">
<circle cx="95" cy="380" r="5" fill="#ffffff" stroke="#5f5e5a" stroke-width="2"/><text x="95" y="370" font-weight="600" fill="#183e3b">1390</text><text x="95" y="404">凭指示提单</text><text x="95" y="422">纸可以转手</text>
<circle cx="272" cy="380" r="5" fill="#ffffff" stroke="#5f5e5a" stroke-width="2"/><text x="272" y="370" font-weight="600" fill="#183e3b">1893</text><text x="272" y="404">哈特法</text><text x="272" y="422">免责被刹住</text>
<circle cx="450" cy="380" r="5" fill="#ffffff" stroke="#5f5e5a" stroke-width="2"/><text x="450" y="370" font-weight="600" fill="#183e3b">1924</text><text x="450" y="404">海牙规则</text><text x="450" y="422">责任有最低线</text>
<circle cx="628" cy="380" r="5" fill="#ffffff" stroke="#8a4b2d" stroke-width="2"/><text x="628" y="370" font-weight="600" fill="#8a4b2d">1927</text><text x="628" y="404">香草荚案</text><text x="628" y="422">只审纸不看货</text>
<circle cx="806" cy="380" r="5" fill="#ffffff" stroke="#8a4b2d" stroke-width="2"/><text x="806" y="370" font-weight="600" fill="#8a4b2d">1956</text><text x="806" y="404">Ideal-X</text><text x="806" y="422">船舷失去意义</text>
<circle cx="984" cy="380" r="5" fill="#ffffff" stroke="#8a4b2d" stroke-width="2"/><text x="984" y="370" font-weight="600" fill="#8a4b2d">1973</text><text x="984" y="404">SWIFT</text><text x="984" y="422">信用证进电文</text>
<circle cx="1122" cy="380" r="5" fill="#ffffff" stroke="#8a4b2d" stroke-width="2"/><text x="1122" y="370" font-weight="600" fill="#8a4b2d">2020</text><text x="1122" y="404">FCA 补丁</text><text x="1122" y="422">物流逼单据让路</text>
</g>

<rect x="30" y="458" width="1140" height="72" rx="10" fill="#f7f9f6" stroke="#c9d5cb"/>
<text x="48" y="483" font-size="12.5" font-weight="600" fill="#183e3b">一句话总括</text>
<text x="48" y="509" font-size="13" fill="#4a5d55">人跟着货走 → 纸跟着货走 → 电文跟着货走 → 谁都不用见面。规则永远追在物流现实后面跑。</text>
</svg>
</div>
'''

BODY = '''
<header>
  <div class="hd"><a class="brand" href="/">Aegis Delve</a><nav>
''' + NAV + '''
  </nav></div>
</header>
<main>
  <div class="hero">
    <div class="kick">供应链 · Fulfill 履约 · 贸易条款史</div>
    <h1>一张纸、一船货，<em>一百年的信任工程</em></h1>
    <p class="sub">今天写一行 <b>CIF Shanghai Incoterms® 2020</b> 就完事。但这几个字母不是谁在会议室里设计出来的——是被提单、海难、诈骗罪、集装箱和电传一次次撞出来的。</p>
    <p class="sub">这一页是贸易术语主页面的历史层。按"前史 → FOB/CIF → ICC → 信用证 → 金融工具 → 保险 → 集装箱 → 清关 → 版本政治学"的顺序讲每个节点背后那件真实的事。</p>
  </div>

  <!-- 01 -->
  <section class="sec" id="position">
    <div class="sec-h"><span class="no">01</span><h2>定位 · 三件事，人类花了几百年才拆开</h2><span class="hint">风险、费用、单据</span></div>
    <p class="lead">一笔跨境买卖，买卖双方隔着大洋，至少要回答三个问题：<b>货坏了算谁的</b>、<b>谁掏各种费用</b>、<b>谁拿什么纸提货拿钱</b>。今天三个字母加地名就写完，历史上却是几百年才拆清楚。</p>
    <div class="scroll-x"><table class="rt">
      <thead><tr><th style="width:190px">那次事故</th><th>逼出什么</th></tr></thead>
      <tbody>
      <tr><td class="k">商人不再随船同行</td><td>需要一张能证明"货是我的"的纸 → 提单</td></tr>
      <tr><td class="k">船东在提单背面写满免责</td><td>保险不敢保、银行不肯汇兑 → 国家立法与国际公约</td></tr>
      <tr><td class="k">隔着几个月航程互不信任</td><td>银行站出来说"我凭单据付钱" → 跟单信用证</td></tr>
      <tr><td class="k">集装箱把交货点挪到堆场</td><td>老规则露出风险/单据错位 → 2020 年 FCA 补丁</td></tr>
      <tr><td class="k">海关要按成交价格征税</td><td>术语后面那个地名，突然牵动真金白银的关税</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>这条线的主线不是条款越来越多，是信任的成本不断被压缩。</div>
  </section>

  <!-- 02 -->
  <section class="sec" id="map">
    <div class="sec-h"><span class="no">02</span><h2>全景 · 四阶段与七个触发点</h2><span class="hint">人 → 纸 → 电文 → 不见面</span></div>
    <p class="lead">先看信任怎么一步步变便宜，再看每次规则补位是被什么撞出来的。带年份的说法全部按 A/B/C 分级，冲突处见末节。</p>
''' + MAIN_SVG + '''
    <div class="note"><b>图例：</b>深色节点是判例或规则，浅色节点是物流/金融基础设施。时间轴按事件先后排列，非等比例。</div>
  </section>

  <!-- 03 -->
  <section class="sec" id="bol">
    <div class="sec-h"><span class="no">03</span><h2>1390 · 一张不用人到场也能提货的纸</h2><span class="hint">提单不是收据，是提货权载体</span></div>
    <p class="lead">中世纪地中海贸易，商人通常<b>亲自押货同行</b>。船长把货记在船上登记簿里，给商人一份副本，这就是提单雏形——<b>不可转让</b>，因为货主就在船上。</p>
    <p>转折发生在 14 世纪：商人开始不随船走，把货交给承运人。新问题来了——<b>码头那头谁有资格提货？</b></p>
    <div class="panel">
      <p>现存一份 <b>1390 年 6 月 25 日</b>的提单写着：Anthony Glileta 代 Symond Marabottus 装运蜡和皮革，货到比萨交给 Percival de Guisulfis，并"按该先生的指示"交给其代理人 Marcellino de Nigro。</p>
      <p><b>"凭某人指示"六个字，是整套制度的种子。</b>一旦可以写指示，这张纸就可以转手；一旦可以转手，货还没到港，所有权已经在纸面上跑了几个来回。</p>
    </div>
    <div class="two">
      <div class="icard"><div class="tag">16–18 世纪</div><h3>从收据到物权凭证</h3><p>一条船装多个货主的货、商人不再随船，提单正式分离成独立单据；18 世纪获得第三项功能——物权凭证。</p></div>
      <div class="icard"><div class="tag">1697 / 1855</div><h3>进入普通法</h3><p>1697 年 Evans v. Marlett 是英国普通法院第一宗提单案；1855 年英国《提单法》把它写进成文法。[B]</p></div>
    </div>
    <div class="quote"><small>划界句</small>提单不是"货的收据"，是"提货权的载体"。纸在谁手里，船东就认谁。</div>
    <div class="note"><b>出处级别：</b>1390 年提单原件引文来自 Hastings Law Journal 收录的 1931 年著作转引，属 B 级；1697/1855 同属 B 级。</div>
  </section>

  <!-- 04 -->
  <section class="sec" id="liability">
    <div class="sec-h"><span class="no">04</span><h2>1893 · 船东把提单写成"免责大全"</h2><span class="hint">信用链差点整条断掉</span></div>
    <p class="lead">19 世纪英国是海运霸主。英国法一方面把船东当公共承运人课以严格责任，一方面又坚持合同自由，允许船东在提单背面用条款把责任洗掉。到 1880 年登峰造极——<b>船员故意行为、船舶不适航、照料货物过失，统统免责</b>。</p>
    <div class="note warn"><b>后果不是货主倒霉那么简单：</b>保险公司不敢承保、银行不肯汇兑、提单在市场上难以转让——整条信用链断掉。当时有人挖苦：承运人除了收运费，似乎没有别的责任。[B]</div>
    <div class="two">
      <div class="icard"><div class="tag">1893 · 美国出手</div><h3>《哈特法》</h3><p>美国作为最大货主国出手。1892 年俄亥俄州议员哈特提案，1893 年 2 月 13 日哈里森总统签署：承运人必须谨慎处理使船舶适航、妥善管理货物，但航海过失免责被保留。澳 1904、新西兰 1908、加拿大 1910 跟进。</p></div>
      <div class="icard"><div class="tag">1924 · 国际化</div><h3>海牙规则</h3><p>各国立法不一、船公司条款各异，跨国买卖还是做不了。1921 年国际法协会在海牙起草，1924 年 8 月 25 日在布鲁塞尔通过，1931 年 6 月 2 日生效。[A/B]</p></div>
    </div>
    <div class="quote"><small>划界句</small>承运人责任有了最低线。没有这条线，后面所有贸易术语和信用证都建在沙上。</div>
  </section>

  <!-- 05 -->
  <section class="sec" id="fobcif">
    <div class="sec-h"><span class="no">05</span><h2>FOB / CIF · 英国人"长"出来的，不是设计出来的</h2><span class="hint">先进法院，再有规则</span></div>
    <p class="lead">贸易术语的顺序是反的：<b>先用起来 → 进了法院 → 才有统一解释</b>。18 世纪末英国出现"装运港船上交货"雏形；<b>1812 年</b>英国法院海事纠纷中首次正式记录 FOB 一词。[B/C]</p>
    <div class="two">
      <div class="icard"><div class="tag">1812 · FOB</div><h3>装上船，风险转走</h3><p>FOB 解决一个朴素问题：货从卖方到买方，中间"装上船"那段算谁的？答案写成一句——装上船，风险就转走。为什么是英国？当时它是海运强国，法院和商业习惯天然成了标准制定者。</p></div>
      <div class="icard"><div class="tag">1862 前后 · CIF</div><h3>贸易变成"卖单据"</h3><p>定期班轮、保险、银行结算成熟后，买方要求卖方"把货运到目的地，顺便把保险也买了"。货还在海上，提单、保险单、发票已经通过银行到了买方手里。HFW 律所那句话最直接：国际货物买卖，实质上就是单据买卖。[B]</p></div>
    </div>
    <div class="note"><b>最反直觉的一点：</b>CIF 里那个"保险"是给买方用的——卖方掏钱买，买方拿保单索赔。<b>付钱的和索赔的不是一个人</b>，这是后面所有保险误区的源头。</div>
    <p class="lead" style="margin-top:16px">Incoterms 出现之前，世界上还有两套有影响力的解释：<b>1932 年华沙—牛津规则</b>（专统一 CIF）和 <b>1941 年美国对外贸易定义修订本</b>（美洲流行，把 FOB 拆成六种情形）。</p>
    <div class="panel"><p>清华大学出版社教材里的真实案例：中国公司按 <code>FOB Vessel New York</code> 从美国进口钢材，按 Incoterms 2000 开了信用证，美方却要求加钱，理由是 1941 年美国定义。中方急需钢材，最后照付。[B]</p></div>
    <div class="quote"><small>划界句</small>贸易术语后面不写版本，就等于没写。同一串字母，不同版本、不同规则体系下不是同一份责任。</div>
  </section>

  <!-- 06 -->
  <section class="sec" id="icc">
    <div class="sec-h"><span class="no">06</span><h2>1919–1936 · 商人自己建了一套标准</h2><span class="hint">不是政府立法，是行业自救</span></div>
    <p class="lead">ICC 官网的官方历史写得很清楚：一群实业家、金融家和商人想让<b>一战后</b>的经济重新繁荣，成立了国际商会。当时没有全球性贸易规则体系，他们做了一件没人做过的事——把商人嘴里那些含糊缩写统一定义。[A]</p>
    <div class="two">
      <div class="icard"><div class="tag">1921 / 1923</div><h3>先调查，再定规则</h3><p>1921 年伦敦第一次大会授权搜集各国理解。1923 年第一版摘要覆盖 6 个常用术语、13 个国家；1928 年第二次调查扩大到 30 多国。[A/B] 结论两次都一样：词大家都在用，解释差得很远。</p></div>
      <div class="icard"><div class="tag">1936.6 · 巴黎</div><h3>Incoterms 1936 通过</h3><p>1 月开会时英国委员反对（部分解释与英国习惯不同），意大利委员声明保留；6 月 ICC 理事会多数票通过，以第 92 号出版物公布。</p></div>
    </div>
    <div class="note warn"><b>口径分歧，页面不写死：</b>ICC 官方现行历史页说首版 6 个海运术语 [A]；中文学者按第 92 号出版物原文列 <b>11 项</b> [B]。两者看的是不同层面——本页按"6 个核心海运术语 + 共 11 项"表述。</div>
    <div class="note"><b>译名细节：</b>Incoterms 与副标题 <i>International Rules for the Interpretations of Trade Terms</i> 同义，应译成"贸易术语解释国际规则"。这个区别决定了它<b>本来就能用于国内贸易</b>，2010 版只是写明白了。[B]</div>
    <div class="quote"><small>划界句</small>Incoterms 是解释规则，不是贸易法律；它给的是一把尺子，不是一道命令。</div>
  </section>

  <!-- 07 -->
  <section class="sec" id="lc">
    <div class="sec-h"><span class="no">07</span><h2>信用证 · 银行把自己塞进陌生人之间</h2><span class="hint">从异地取钱工具到贸易支付</span></div>
    <p class="lead">信用证的祖先不是贸易工具，是<b>异地取钱工具</b>：12 世纪欧洲君主派使者出使，签发公告承诺向任何给使者垫款的人无条件偿还；14 世纪威尼斯、热那亚流行"旅行信用证"——申请人、受益人、旅行者是同一个人。[B]</p>
    <p>更早的影子是汇票。大英百科的描述很精彩：卖方拿到买方签字的汇票，可马上找银行折价拿钱；银行等汇票到期再借记买方账户。<b>汇票到期后还继续独立于原交易流通</b>——这一步就是信用证独立性的远祖。[A]</p>
    <div class="note"><b>真正变成贸易工具，需要三样东西同时成熟：</b>① 定期航线（货有确定航期）；② 保险（货损有赔付来源）；③ 提单和保险单变成可流通单据（单据可代替货物被"交付"）。19 世纪中叶三样齐了，1880 年代英国首次用于国际贸易结算。[B]</div>
    <div class="quote"><small>划界句</small>买方说"银行替我付"，卖方说"单据给你钱给我"，银行说"我只认单据"。</div>
  </section>

  <!-- 08 -->
  <section class="sec" id="case1927">
    <div class="sec-h"><span class="no">08</span><h2>1927 · 香草荚案：银行凭什么说"不关我事"</h2><span class="hint">整条故事线最有戏剧性的节点</span></div>
    <div class="panel">
      <p><b>案情：</b>某银行开信用证，为买方进口香草荚，要求提交由专家出具的质量证书。卖方交了一张<b>只有一个专家签字</b>的证书，银行付了钱。结果香草荚一文不值，卖方是骗子。买方拒绝偿付银行。</p>
      <p><b>判决：</b>银行无权获得偿付——它付的是不符合信用证条款的单据。Sumner 勋爵的话成了信用证法基石：</p>
      <p style="font-style:italic;color:#7d3a22">"There is no room for documents which are almost the same, or which will do just as well."</p>
      <p style="font-size:12px;color:#647770">（没有"差不多一样"或"也能凑合"的单据的余地。）—— Equitable Trust Co of New York v Dawson Partners Ltd (1927) 27 Ll L Rep 49，上议院 [A]</p>
    </div>
    <p class="lead" style="margin-top:16px">这件事把银行身份钉死了：<b>银行不懂贸易、不看货，只在授权范围内审纸</b>。你给它一张"差不多"的纸，它付了，损失自己扛。</p>
    <div class="two">
      <div class="icard"><div class="tag">UCP500 第 13 条</div><h3>表面相符</h3><p>"严格相符"被继承为表面相符标准。</p></div>
      <div class="icard"><div class="tag">UCP600 第 14 条 d 款</div><h3>不矛盾即可</h3><p>软化为"无须等同一致、但不得矛盾"。从镜像到柔性隔了八十年，因为拒付率太高——不符被退单比例行业统计高达 60% 以上。[B]</p></div>
    </div>
    <div class="quote"><small>划界句</small>银行审的是单据，不是货。货烂了是合同的账，单错了是银行的账。</div>
    <div class="note"><b>划界句：</b>严格相符不是镜像一致，是"不矛盾"。</div>
  </section>

  <!-- 09 -->
  <section class="sec" id="ucp">
    <div class="sec-h"><span class="no">09</span><h2>UCP 七次进化，与信用证进电文</h2><span class="hint">惯例比很多法律更有力</span></div>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:150px">版本</th><th style="width:200px">时间 / 地点</th><th>触发与变化</th></tr></thead>
      <tbody>
      <tr><td class="k">第 1 版</td><td>1929.7 阿姆斯特丹</td><td>银行各做各的 → 《商业跟单信用证统一规则》，建议 1930.5.15 实施</td></tr>
      <tr><td class="k">第 2 版</td><td>1933.5 维也纳</td><td>更名 UCP，ICC 第 82 号出版物</td></tr>
      <tr><td class="k">第 3 / 4 版</td><td>1951 里斯本 / 1962 墨西哥</td><td>协调美欧分歧 → 英国及英联邦接受，真正国际化</td></tr>
      <tr><td class="k">第 5 版</td><td>1974.12</td><td>集装箱运输与单据变化 → 按运输方式区分单据</td></tr>
      <tr><td class="k">UCP400</td><td>1983.6</td><td>备用证、电子传输兴起 → 首次纳入备用信用证</td></tr>
      <tr><td class="k">UCP500</td><td>1993 通过 / 1994 实施</td><td>运输多元化 → 审单期不超过 7 个银行工作日</td></tr>
      <tr><td class="k">UCP600</td><td>2006.10.24 / 2007.7.1</td><td>不符点率 60–70% → 49 条、5 个银行工作日、一次性列全不符点</td></tr>
      </tbody></table></div>
    <p class="lead" style="margin-top:16px"><b>UCP600 那一刀的理由：</b>UCP500 用了十几年，ICC 不得不发 4 则立场声明、2 个决议，又出 ISBP 和 eUCP 打补丁。2003 年 5 月成立起草小组，核心目标只有一个——<b>降低拒付率、恢复业者对信用证的信心</b>。[B]</p>
    <div class="two">
      <div class="icard"><div class="tag">1973.5.3</div><h3>SWIFT 成立</h3><p>此前银行靠电传：50 波特、约每秒 8 字节，Testkey 几乎没安全性。两件事把它推倒重来：1971 年布雷顿森林体系崩塌、汇率浮动交易暴涨；银行担心全球资金流被一家美国私营机构的标准控制。15 国 239 家银行在布鲁塞尔成立 SWIFT。[A/B]</p></div>
      <div class="icard"><div class="tag">1977.5.9</div><h3>第一份报文</h3><p>比利时阿尔伯特王子发出第一份报文，信用证开立格式成了 MT700/MT701。中国这条线：1980 年 SWIFT 联到香港，中国银行 1983 年加入（第 1034 家成员行），1985 年 5 月正式开通。[B]</p></div>
    </div>
    <div class="quote"><small>划界句</small>惯例不是法律，但因为所有人都按它写合同，它比很多法律更有力。</div>
  </section>

  <!-- 10 -->
  <section class="sec" id="finance">
    <div class="sec-h"><span class="no">10</span><h2>信用证之外 · 每件工具都是被"钱不够"逼出来的</h2><span class="hint">按它补了信用证的哪个洞讲</span></div>
    <div class="scroll-x"><table class="rt">
      <thead><tr><th style="width:150px">工具</th><th style="width:230px">它补什么洞</th><th>关键口径</th></tr></thead>
      <tbody>
      <tr><td class="k">托收 D/P · D/A</td><td>嫌信用证贵，银行只跑腿</td><td>ICC《托收统一规则》URC 522；D/P 付款交单，D/A 承兑交单——银行不担付款责任 [B]</td></tr>
      <tr><td class="k">备用证 / 保函</td><td>不是正常付款，是违约才启动</td><td>1983 年 UCP400 首次纳入，后因功能差别太大单独成规则（URDG 758）[B]</td></tr>
      <tr><td class="k">保理</td><td>赊销的应收账款变现金</td><td>预付发票金额 80–90%，买断应收；进口保理商在买方到期 90 天因清偿能力不足不付时担保付款 [B]</td></tr>
      <tr><td class="k">福费廷</td><td>东欧缺外汇，要 180 天以上延期</td><td>苏黎世银行协会以美国向东欧出口谷物为背景做票据包买，无追索权；词源 à forfait＝放弃权利 [B]</td></tr>
      <tr><td class="k">出口信用保险 / 供应链金融</td><td>国家信用兜政治风险 / 信用穿透多级供应商</td><td>机构成立年份未逐一核到，不给硬年份 [C]</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>信用证是银行信用，托收是商业信用。D/A 等于把信任又退回到买方手里。</div>
    <div class="quote"><small>划界句</small>保理卖的不是货，是"别人欠我的钱"；福费廷是"用放弃追索权换今天到账"。</div>
    <div class="note"><b>福费廷为什么在 1980 年代大发展：</b>发展中国家债务危机，传统融资受挫、出口信贷保险缩保，反而把这个市场推起来了。1965 年后从西欧推广，主要经营者是法兰克福财务公司和苏黎世瑞士联合银行。[B]</div>
  </section>

  <!-- 11 -->
  <section class="sec" id="insurance">
    <div class="sec-h"><span class="no">11</span><h2>保险 · 付钱的人和索赔的人不是同一个</h2><span class="hint">从咖啡馆到 110% 与两个档次的 I</span></div>
    <p class="lead">1688 年爱德华·劳埃德在泰晤士河边开咖啡馆，靠近海关、海军部和港务局，船东、船长、商人聚过来交换船讯。1696 年办《劳埃德新闻》，1774 年劳合社成立，1871 年经英国议会法案取得法人资格。[B]</p>
    <div class="two">
      <div class="icard"><div class="tag">1779 / 1982</div><h3>老保单被联合国点名</h3><p>1779 年劳合社 S.G. 保单（船货合保）定型。但语言越来越难懂——1978 年联合国贸发会报告要求改革古老的英国保险单文字，直接推动 1982 年 A/B/C 条款落地，取代"一切险/水渍险/平安险"旧体例。[B]</p></div>
      <div class="icard"><div class="tag">UCP600 第 28 条 f(ii)</div><h3>为什么是 110%</h3><p>信用证未规定投保金额时，至少为 CIF/CIP 价格的 <b>110%</b>。多出的 10% 覆盖买方全损时同样损失掉的预期利润、卸货费、码头处理费、仓储费、报关费、拖车费。[A/B] 110% 是下限不是目标——四舍五入差一点点不到就是不符点。</p></div>
    </div>
    <div class="note warn"><b>2020 年那一刀最容易被讲错：</b>Incoterms 2010 里 CIF、CIP 都只要求 ICC(C)。2020 年 ICC 改了 CIP 没改 CIF——CIF 只用于海运/内河，常见于大宗散货，ICC(C) 的重大事故覆盖够用；CIP 适用一切运输方式、常用于多式联运，风险场景复杂。[A]</div>
    <div class="quote"><small>划界句</small>CIF 的"I"是最低保险，CIP 的"I"是较高保险——同一个字母，两个档次。</div>
  </section>

  <!-- 12 -->
  <section class="sec" id="container">
    <div class="sec-h"><span class="no">12</span><h2>1956 · 58 只箱子把老规则撞出一道缝</h2><span class="hint">马尔科姆·麦克莱恩的那口气</span></div>
    <p class="lead">麦克莱恩做过卡车司机，1937 年就因为棉花在码头装卸耗时太久憋过气。他的想法很直白：<b>与其反复搬箱子里的货，不如整个箱子一起搬</b>。为了进航运市场，他不得不卖掉卡车公司——当时监管不支持卡车公司拥有轮船。</p>
    <div class="panel">
      <p><b>1956 年 4 月 26 日</b>，改装油轮 <b>Ideal-X</b> 从新泽西纽瓦克驶向休斯敦，甲板上 58 只集装箱；六天后抵达，码头上 58 辆卡车等着接货。</p>
      <p>数字最有说服力：传统装卸约 <b>5.83 美元/吨</b>，集装箱约 <b>15.8 美分/吨</b>，相差三十多倍。1957 年 10 月 4 日第一艘全集装箱船 Gateway City 投入运营，靠港时间从 7 天压到 15 小时。[B]</p>
    </div>
    <div class="note warn"><b>但重复搬运一旦被消灭，"船舷"这个交货点就失去意义了：</b>货在堆场就交给了承运人，可风险按 FOB 还在卖方头上——人已经管不着货了。规则跟着箱子走：1974/76 加 FOB Airport → 1980 加 FRC（岸上收货点）→ 1990 统一 FCA、删三个专用术语。[A]</div>
    <div class="quote"><small>划界句</small>集装箱把交货点从船舷挪到堆场，规则跟着挪。</div>
    <div class="note"><b>口径：</b>麦克莱恩与集装箱的故事属 B/C 级（中国水运网、澎湃新闻等）；ISO 年份有 1961 成立技术委员会、1964 采纳美国方案、1968 ISO 668 等说法，本页只写"1960 年代 ISO 统一尺寸"。</div>
  </section>

  <!-- 13 -->
  <section class="sec" id="patch2020">
    <div class="sec-h"><span class="no">13</span><h2>2020 · FCA 提单补丁：最漂亮的一次闭环</h2><span class="hint">物流现实倒逼金融单据让路</span></div>
    <div class="two">
      <div class="icard"><div class="tag">困境</div><h3>拿不到已装船提单</h3><p>集装箱买卖常按 FOB 成交。卖方把箱子交到堆场后失去控制，可风险按 FOB 要担到装船；改用 FCA 更合理，但 FCA 下卖方在陆上就交货，<b>拿不到已装船提单</b>——信用证通常要求它证明货已装船，拿不到就收不到钱。[A/B]</p></div>
      <div class="icard"><div class="tag">解法 · FCA A6/B6</div><h3>买方的指示义务</h3><p>Incoterms 2020 加了一个可选机制：双方约定后，<b>买方有义务指示承运人，在货物装船后向卖方签发已装船提单</b>，卖方再（通常通过银行）提交给买方。[A]</p></div>
    </div>
    <div class="quote"><small>划界句</small>FCA 提单补丁不是贸易条款的小修小补，是物流现实倒逼金融单据让路。</div>
    <p class="lead" style="margin-top:16px">2020 年另外四处改动，也各有触发：</p>
    <div class="scroll-x"><table class="rt">
      <thead><tr><th style="width:170px">改动</th><th style="width:250px">触发</th><th>ICC 官方理由 [A]</th></tr></thead>
      <tbody>
      <tr><td class="k">A9/B9 费用集中</td><td>用户频繁就费用划分争议</td><td>所有费用一栏看全；原则未变</td></tr>
      <tr><td class="k">DAT → DPU</td><td>DAT 与 DAP 被搞混；不是所有目的地都有 terminal</td><td>目的地可以是任何地方；DPU 是唯一卖方负责卸货的术语</td></tr>
      <tr><td class="k">CIP 升到 ICC(A)</td><td>多式联运下最低险别与风险不匹配</td><td>CIF 保留 ICC(C)，散货海运够用</td></tr>
      <tr><td class="k">安保要求进 A4/A7、A9/B9</td><td>9/11 后安全申报成常态</td><td>出口安全申报归卖方，进口归买方 [B]</td></tr>
      </tbody></table></div>
  </section>

  <!-- 14 -->
  <section class="sec" id="customs">
    <div class="sec-h"><span class="no">14</span><h2>完税价格 · 术语后面那个地名牵着关税</h2><span class="hint">减下来的关税被估价偷偷加回去</span></div>
    <p class="lead">GATT 第 VII 条（1948 生效）确立原则：完税价格应基于进口货物的<b>实际价值</b>，不得按国产品价值或武断、虚构价格。[A/B] 问题是"实际价值"太笼统，各国自己解释。</p>
    <div class="panel">
      <p>1950 年 34 国签《海关商品估价公约》（BVD），1953 年 7 月 28 日生效，用"正常价格"——独立买卖双方在公开市场上能卖到的价格。美国从不加入。[A/B]</p>
      <p><b>WTO 手册里的例子：</b>某进口货发票价 100 美元、约束税率 10%，商人预期关税 10 美元；海关用武断加成把估价翻倍到 200 美元，实际关税变 20 美元——<b>谈判减下来的关税，被估价方法偷偷加回去了</b>。[A]</p>
    </div>
    <p>1979 年东京回合《估价守则》改以<b>实付或应付价格</b>为基础；1995 年 1 月 1 日 WTO《海关估价协议》生效，形成六种方法层级：成交价格 → 相同货物 → 类似货物 → 倒扣价格 → 计算价格 → 合理方法。[A]</p>
    <div class="quote"><small>划界句</small>关税看的是海关估价，不是你合同上的贸易术语；但贸易术语决定了哪些费用要加进估价里。</div>
    <div class="note"><b>2000 年那次小改动很"海关"：</b>ICC 官方时间线写，2000 版修改 FAS 和 DEQ 的"许可证、授权和手续"部分，为的是符合大多数海关当局处理 exporter/importer of record 的方式。[A] 实务规律：<b>出口清关只有 EXW 归买方；进口清关只有 DDP 归卖方，其余对调。</b></div>
  </section>

  <!-- 15 -->
  <section class="sec" id="versions">
    <div class="sec-h"><span class="no">15</span><h2>版本政治学 · 为什么每十年改一次</h2><span class="hint">不改概念，只改被现实撞出来的洞</span></div>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:110px">版本</th><th style="width:340px">现实撞出来的洞</th><th>补法</th></tr></thead>
      <tbody>
      <tr><td class="k">1953</td><td>铁路兴起，术语全是海运的</td><td>加 DCP / FOR / FOT</td></tr>
      <tr><td class="k">1967</td><td>上一版被误解</td><td>加 DAF / DDP</td></tr>
      <tr><td class="k">1974/76</td><td>空运多了，FOB 的"船"指什么</td><td>加 FOB Airport</td></tr>
      <tr><td class="k">1980</td><td>集装箱在堆场交货，不在船边</td><td>加 FRC</td></tr>
      <tr><td class="k">1990</td><td>运输方式专用术语太多 + EDI</td><td>统一 FCA，删三个专用术语</td></tr>
      <tr><td class="k">2000</td><td>海关只认记录上的进出口商</td><td>改 FAS/DEQ 许可条款</td></tr>
      <tr><td class="k">2010</td><td>术语太多、串联销售普遍</td><td>D 组合并，DAT/DAP 上位</td></tr>
      <tr><td class="k">2020</td><td>费用争议、安保、FCA 提单、CIP 保险</td><td>A9/B9、A4/A7、FCA 可选提单、CIP 升档</td></tr>
      </tbody></table></div>
    <div class="note"><b>三条使用纪律（ICC 与贸仲口径）：</b>① Incoterms 不是法律，必须写进合同才生效；② 必须写版本，推荐 <code>FOB 上海港 Incoterms® 2020</code>；③ 新版本发布<b>不废除</b>旧版本——2020 年前订的合同约定 2010，仍按 2010 履行。[A/B]</div>
    <div class="quote"><small>划界句</small>Incoterms 的版本不是"升级"，是"切换规则"。合同写哪版，就按哪版算。</div>
  </section>

  <!-- 16 -->
  <section class="sec" id="lines">
    <div class="sec-h"><span class="no">16</span><h2>把故事收成划界句</h2><span class="hint">十四条，历史线的硬结论</span></div>
    <div class="panel">
      <p>1. 提单控的是提货权，不是所有权。</p>
      <p>2. 风险转移不是物权转移，这是两本账。</p>
      <p>3. 运费付到哪儿，不等于风险担到哪儿。</p>
      <p>4. CIF 是卖方买保险、买方拿保单索赔。</p>
      <p>5. 银行审的是单据，不是货。</p>
      <p>6. 严格相符不是镜像一致，是"不矛盾"。</p>
      <p>7. 信用证是银行信用，托收是商业信用。</p>
      <p>8. D/A 等于把信任退回给买方。</p>
      <p>9. 保理卖的不是货，是别人欠我的钱。</p>
      <p>10. 福费廷是用放弃追索权换今天到账。</p>
      <p>11. 术语后面不写版本，就等于没写。</p>
      <p>12. 关税看海关估价，术语决定哪些费用要加进去。</p>
      <p>13. 集装箱把交货点从船舷挪到堆场，规则跟着挪。</p>
      <p>14. FCA 提单补丁，是物流现实倒逼金融单据让路。</p>
    </div>
  </section>

  <!-- 17 -->
  <section class="sec" id="source">
    <div class="sec-h"><span class="no">17</span><h2>来源与边界</h2><span class="hint">分级清单与七项待核实</span></div>
    <div class="srclist">
      <div class="src"><b>A 级 · 官方规则 / 法律 / 原始文件</b><br>ICC《Incoterms® Rules History》（1923/1928 调查、1936—2020 各版触发、2020 五项变化）｜ICC《Incoterms® 2020》官网 FAQ｜ICC Switzerland《Introduction to Incoterms® 2020》｜UCP 600 第 14/16/28 条｜WTO《Customs Valuation Handbook》｜Equitable Trust Co v Dawson Partners (1927) 27 Ll L Rep 49（上议院）｜海牙规则（1924.8.25 签订，1931.6.2 生效）｜中国《民法典》第 224、604 条｜CISG 第 4 条</div>
      <div class="src"><b>B 级 · 权威机构解读</b><br>中国国际经济贸易仲裁委员会《Incoterms 2020：最新发展与实践探究》｜中国贸促会各地分会贸易术语详解｜中华民国关务学会《跟单信用状的统一惯例发展》｜台北市进出口商业同业公会《贸易杂志》187 期｜高祥《Incoterms 2020 的适用范围与译法选择》｜清华大学出版社《国际货物买卖和惯例》｜HFW 律所《Bills of Lading》《Incoterms 2020 At a Glance》｜中国出口信用保险公司｜中国法学网、北京法院网｜大英百科 bill of exchange 词条｜中国水运网、澎湃新闻</div>
      <div class="src"><b>C 级 · 仅作线索</b><br>行业文章与媒体转述（麦克莱恩与集装箱、110% 加成、出口信用机构年份等）；正文引用处已标级别。</div>
    </div>
    <div class="note warn"><b>待核实（页面不写死）：</b>① 1936 版术语数：ICC 官网 6 个 vs 第 92 号出版物 11 项；② 空运修订 1974/1976；③ FOB 首次司法记录 1812 来自 B/C 教材，未核到原始卷宗；④ CIF 出现 1862/1895 两说；⑤ ISO 集装箱标准 1961/1964/1968 三说，本页只写"1960 年代"；⑥ 出口信用机构成立年份不给硬数字；⑦ UCP 第 1 版按"1929 通过 → 1930 实施 → 1933 更名定型"叙述。</div>
    <div class="panel" style="margin-top:16px">
      <b>相关页面：</b>
      <p><a href="/scm/fulfill/incoterms/">贸易术语主页面 · 风险与物权分层</a> —— 本页讲规则怎么长出来的，那页讲现行十一个术语怎么分层。</p>
      <p><a href="/scm/fulfill/payment/">付款方式与信用证 · 谁替谁担保</a> —— 本页讲银行怎么被塞进陌生人之间，那页讲今天这套担保怎么用、坑在哪。</p>
      <p><a href="/scm/fulfill/customs-history/">海关制度史 · 一道门三次扩容</a> —— 同是贸易史，那页讲国门这条线，本页讲单据与信用这条线。</p>
      <p><a href="/scm/fulfill/transport/">运输与装载 · 货怎么走</a> —— 本页讲"船舷挪到堆场"的物流倒逼，那页讲集装箱怎么改变装载。</p>
      <p><a href="/scm/">SCOR 主线树 · 看本页在履约链上的位置</a></p>
    </div>
  </section>

</main>
<footer>© Aegis Delve · 供应链管理 · 贸易条款史</footer>
<a id="backhome" href="/" title="返回作品目录">← 目录</a>
<script src="/assets/scor-nav.js" data-page="fulfill-p5h"></script>
</body></html>
'''

out = BASE / 'scm/fulfill/incoterms/history/index.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(make_head('贸易条款与信用证的诞生与生长 — Aegis Delve',
                         'https://aegisdelve.com/scm/fulfill/incoterms/history/') + BODY,
               encoding='utf-8')
print('written:', out, out.stat().st_size, 'bytes')
