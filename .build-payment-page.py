# -*- coding: utf-8 -*-
"""复用贸易页 CSS 骨架，生成 /scm/fulfill/payment/ 付款方式与信用证页。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
tpl = (BASE / 'scm/fulfill/transport/index.html').read_text(encoding='utf-8')
style = tpl.split('<style>')[1].split('</style>')[0]

EXTRA_CSS = '''
.scroll-x{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:12px}
.scroll-x table{min-width:900px}
table.rt{width:100%;border-collapse:collapse;font-size:12.5px;background:var(--paper);border:1px solid var(--line);border-radius:12px;overflow:hidden;-webkit-text-size-adjust:100%;text-size-adjust:100%}
table.rt th,table.rt td{font-size:12.5px;-webkit-text-size-adjust:100%;text-size-adjust:100%;padding:9px 10px;border-top:1px solid var(--line);vertical-align:top}
table.rt th{background:#eef4f0;color:var(--ink);font-weight:600}
table.rt td.k{font-weight:500;color:var(--ink);white-space:nowrap}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}
.quote{font-size:15px;line-height:1.8;color:var(--ink);background:#faeeda;border-left:4px solid var(--amber);padding:14px 18px;border-radius:0 10px 10px 0;margin:14px 0}
.quote small{display:block;font-size:11.5px;color:var(--amber);letter-spacing:.12em;margin-bottom:6px}
.note.warn{background:#faece7;border-left-color:var(--coral);color:#7d3a22}
.note.warn b{color:var(--coral)}
.srclist{font-size:12px;color:var(--muted);line-height:1.9}
.trinav{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:18px 0 6px}
.trinav a{display:block;text-decoration:none;border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--paper);transition:.18s}
.trinav a:hover{border-color:var(--teal);background:var(--tealbg)}
.trinav a.on{border-color:var(--amber);background:#faeeda;cursor:default}
.trinav .t{display:block;font-size:11px;letter-spacing:.14em;color:var(--muted);margin-bottom:4px}
.trinav a.on .t{color:var(--amber)}
.trinav .n{display:block;font-size:14px;color:var(--ink);font-weight:500}
.trinav .d{display:block;font-size:12px;color:var(--muted);margin-top:3px}
.panel p{margin:6px 0;line-height:1.8}
@media(max-width:760px){.two{grid-template-columns:1fr}.trinav{grid-template-columns:1fr}}
'''

def make_head(title, canon):
    return ('<!doctype html><html lang="zh-CN" data-content-ver="1.0"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            f'<title>{title}</title><link rel="canonical" href="{canon}">'
            '<style>' + style + EXTRA_CSS + '</style></head>\n')

NAV = ('<a href="#position">定位</a><a href="#spectrum">五刻度</a><a href="#doc">跟单</a>'
       '<a href="#issuer">开证行</a><a href="#exam">审单</a><a href="#traps">三个暗门</a>'
       '<a href="#tools">补救工具</a><a href="#source">口径</a>'
       '<a href="/scm/fulfill/incoterms/">术语主页 ↗</a>')

SPECTRUM_SVG = '''
<div class="scroll-x" style="margin-top:18px">
<svg viewBox="0 0 1200 400" width="1200" height="400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="常见付款方式的信任光谱：从预付货款到赊销，卖方风险递增、买方风险递减；银行介入越深越安全也越贵">
<rect width="1200" height="400" fill="#ffffff"/>
<text x="28" y="32" font-size="18" font-weight="600" fill="#183e3b">付款方式 · 五个刻度的信任光谱</text>
<text x="28" y="56" font-size="12.5" fill="#647770">横轴按卖方风险从小到大排；两个方向互为镜像，成本跟着银行介入深度走。</text>
<!-- 刻度底轴 -->
<line x1="70" y1="228" x2="1130" y2="228" stroke="#9aa8a0" stroke-width="1.5"/>
<g font-size="12" fill="#183e3b" text-anchor="middle" font-weight="600">
<text x="110" y="258">预付货款</text><text x="365" y="258">信用证</text><text x="620" y="258">D/P</text><text x="875" y="258">D/A</text><text x="1090" y="258">赊销 O/A</text>
</g>
<g font-size="10.5" fill="#647770" text-anchor="middle">
<text x="110" y="276">前 T/T · 买方先打款</text><text x="365" y="276">银行见单即付</text><text x="620" y="276">付款才交单</text><text x="875" y="276">承兑即交单</text><text x="1090" y="276">货到后到期汇款</text>
</g>
<!-- 卖方风险线（珊瑚色，递增） -->
<polyline points="110,168 365,183 620,199 875,214 1090,222" fill="none" stroke="#c0603c" stroke-width="3" stroke-linecap="round"/>
<g fill="#c0603c"><circle cx="110" cy="168" r="5"/><circle cx="365" cy="183" r="5"/><circle cx="620" cy="199" r="5"/><circle cx="875" cy="214" r="5"/><circle cx="1090" cy="222" r="5"/></g>
<text x="110" y="152" font-size="11.5" fill="#c0603c" text-anchor="middle">卖方风险：低</text>
<text x="1090" y="206" font-size="11.5" fill="#c0603c" text-anchor="middle">高</text>
<!-- 买方风险线（青色，递减） -->
<polyline points="110,208 365,196 620,182 875,170 1090,160" fill="none" stroke="#007d7b" stroke-width="3" stroke-linecap="round"/>
<g fill="#007d7b"><circle cx="110" cy="208" r="5"/><circle cx="365" cy="196" r="5"/><circle cx="620" cy="182" r="5"/><circle cx="875" cy="170" r="5"/><circle cx="1090" cy="160" r="5"/></g>
<text x="110" y="226" font-size="11.5" fill="#007d7b" text-anchor="middle">买方风险：高</text>
<text x="1090" y="150" font-size="11.5" fill="#007d7b" text-anchor="middle">低</text>
<!-- 成本柱 -->
<text x="28" y="320" font-size="12" fill="#647770">银行介入深度 / 成本：</text>
<g>
<rect x="104" y="306" width="16" height="12" rx="2" fill="#e8ece9"/><text x="112" y="338" font-size="10" fill="#647770" text-anchor="middle">只搬运</text>
<rect x="357" y="300" width="16" height="18" rx="2" fill="#854f0b"/><text x="365" y="338" font-size="10" fill="#854f0b" text-anchor="middle">出信用 · 最贵</text>
<rect x="612" y="308" width="16" height="10" rx="2" fill="#7fa99f"/><text x="620" y="338" font-size="10" fill="#647770" text-anchor="middle">跑腿</text>
<rect x="867" y="308" width="16" height="10" rx="2" fill="#7fa99f"/><text x="875" y="338" font-size="10" fill="#647770" text-anchor="middle">跑腿</text>
<rect x="1082" y="312" width="16" height="6" rx="2" fill="#e8ece9"/><text x="1090" y="338" font-size="10" fill="#647770" text-anchor="middle">无银行</text>
</g>
<line x1="70" y1="362" x2="1130" y2="362" stroke="#d5dfd5" stroke-width="1"/>
<text x="70" y="385" font-size="11" fill="#647770">两端是同一个信任问题的两极：买方越舒服，卖方越裸奔。中间每一档，都是有人出面把信任变便宜。</text>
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
    <div class="kick">供应链 · Fulfill 履约 · 国际贸易的钱账</div>
    <h1>付款方式与信用证：<em>谁替谁担保</em></h1>
    <p class="sub">贸易术语解决"货交到哪儿、风险什么时候过界"；付款方式解决另一个问题——两个隔着半个地球的陌生人，谁肯先动手。这一页把常见付款方式摆成一条信任光谱，再拆开信用证：谁去找银行开证、银行凭什么付钱、卖方在哪几处最容易钱货两空。</p>
    <p class="sub">口径来自 UCP 600（Uniform Customs and Practice for Documentary Credits，《跟单信用证统一惯例》2007 年修订版）条文、司法判例与 ICC 惯例；行业解读与实务经验单独标注，不当官方规则写。</p>
    <div class="trinav">
      <a href="/scm/fulfill/incoterms/"><span class="t">01 · 规则层</span><span class="n">贸易术语主页</span><span class="d">货的责任：风险 / 费用 / 物权分账</span></a>
      <a href="/scm/fulfill/incoterms/history/"><span class="t">02 · 来路层</span><span class="n">贸易条款史</span><span class="d">一张纸、一船货，一百年的信任工程</span></a>
      <a class="on" href="/scm/fulfill/payment/"><span class="t">03 · 钱账层</span><span class="n">付款方式与信用证</span><span class="d">谁先动手、谁出信用、银行认什么 · 当前页</span></a>
    </div>
    <div class="tip"><b>和术语主页的分工：</b><a href="/scm/fulfill/incoterms/">贸易术语主页</a>管货的责任边界，本页管钱的信用安排。两页交叉在单据上——术语页说提单代表什么，本页说银行凭单据付钱。</div>
  </div>

  <!-- 01 -->
  <section class="sec" id="position">
    <div class="sec-h"><span class="no">01</span><h2>定位 · 一票货有四本账，本页只算钱那本</h2><span class="hint">账混着看，后面全是误区</span></div>
    <div class="panel">
      <p>一票国际贸易同时跑四本账：<b>风险账</b>（货损了谁扛）、<b>提货权账</b>（谁能把货提走）、<b>钱账</b>（谁先付、凭什么付）、<b>费用账</b>（运费保费关税谁出）。Incoterms 只认真管其中两本半，剩下的靠合同和银行惯例补。</p>
      <p>本页专管钱账，但它绕不开提货权账——信用证里的银行审的是提单、押的是提单，买方拿去提货的还是提单。不先知道提单凭什么代表货，"银行凭纸付钱"就只是一句空话。这是为什么<a href="/scm/fulfill/incoterms/#docs">术语主页的单据与货权一节</a>是本页的前置知识。</p>
      <p>钱账的核心难题不是"怎么把钱转过去"，是<b>谁肯先承担对方不履约的风险</b>。下面这条光谱，本质就是这个问题的五种报价。</p>
    </div>
  </section>

  <!-- 02 -->
  <section class="sec" id="spectrum">
    <div class="sec-h"><span class="no">02</span><h2>光谱 · 五个刻度，从预付到赊销</h2><span class="hint">越安全越贵，越便宜越要赌信任</span></div>
    <div class="panel">
      <p>先摆两个极端，它们都归入<b>汇付</b>（Remittance）：银行按客户指示把款汇给对方，最通行的是<b>电汇</b>（T/T，Telegraphic Transfer）。汇付里银行只搬运、不担保，所以最便宜。按钱和货谁先动分两向：<b>预付货款</b>——买方先打款、卖方后发货，卖方最安全；<b>赊销</b>（O/A，Open Account）——卖方先发货、买方到期汇款，买方最舒服。</p>
      <p>中间三档是银行介入程度不同的安排：信用证、<b>付款交单</b>（D/P，Documents against Payment）、<b>承兑交单</b>（D/A，Documents against Acceptance）。后两者合称<b>托收</b>，银行只把单据送到、把钱收回，收不回它不管。</p>
    </div>
    ''' + SPECTRUM_SVG + '''
    <div class="scroll-x"><table class="rt">
      <tr><th style="width:20%">方式</th><th>谁先动手</th><th>银行角色</th><th>卖方风险</th><th>成本</th></tr>
      <tr><td class="k">预付货款（前 T/T）</td><td>买方先付款</td><td>只搬运</td><td>几乎为零</td><td>最便宜</td></tr>
      <tr><td class="k">信用证</td><td>银行见单即付</td><td>出信用、审单</td><td>低——单据相符就有钱</td><td>最贵</td></tr>
      <tr><td class="k">D/P 付款交单</td><td>卖方先发货</td><td>跑腿送单</td><td>中——买方拒付则货卡在目的港</td><td>便宜</td></tr>
      <tr><td class="k">D/A 承兑交单</td><td>卖方发货、买方承兑即提货</td><td>跑腿送单</td><td>高——货已被提走，只剩商业信用</td><td>便宜</td></tr>
      <tr><td class="k">赊销（O/A）</td><td>卖方先发货</td><td>无</td><td>最高——纯商业信用</td><td>最便宜</td></tr>
    </table></div>
    <div class="panel" style="margin-top:12px">
      <p>看这张表有两个镜像轴：买方风险方向与卖方正好相反——赊销对买方最舒服，预付最咬牙；成本大致跟着银行介入深度走——越安全越贵。新客户第一单常见预付或信用证，合作熟了往光谱右端降成本。</p>
      <p>为什么生出了后面那些融资工具？因为它们全在光谱右端——货已发、款未到，既想降成本又不想裸奔。保理、福费廷、出口信用保险都是这道缝里长出来的，见第 07 节。</p>
    </div>
    <div class="quote"><small>划界句</small>付款方式是给信任定价——买方的舒适和卖方的安全在光谱两端，银行站在中间收费。</div>
  </section>

  <!-- 03 -->
  <section class="sec" id="doc">
    <div class="sec-h"><span class="no">03</span><h2>跟单 · 银行凭什么替陌生人付钱</h2><span class="hint">"跟单"是意译，不是英文直译</span></div>
    <div class="panel">
      <p>信用证的祖先不是贸易工具，是一张异地取钱的票：12 世纪教皇、君主派使者出使，签发公告承诺向给使者垫款的人偿还；14 世纪威尼斯、热那亚流行"旅行信用证"，申请人、受益人、旅行者是同一个人。它只凭签字取钱，跟货物无关。</p>
      <p>真正变成贸易工具，需要三样东西同时成熟：<b>定期航线</b>（货有确定的航期）、<b>保险</b>（货损有赔付来源）、<b>提单和保险单变成可流通单据</b>（单据可以代替货物被"交付"）。19 世纪中叶三样齐了，跟单信用证（documentary credit）出现；1880 年代英国首次把它用于国际贸易结算，一战后成为主流支付方式。</p>
      <p><b>"跟单"两个字是意译</b>：英文 documentary credit 里的 documentary 只是个形容词——"与单据有关的"。中文翻的是机制：付款跟着单据走。银行承诺的不是"付钱"这个动作本身，而是"见到相符单据就付钱"——单据成了付款的开关。反面参照是<b>光票</b>（clean credit）：只凭一张汇票付款，不带货运单据，上面那张旅行信用证就是光票性质。这对词划开的是：银行付款要不要货运单据做门槛。</p>
      <p>底层逻辑一句话：<b>买方说"银行替我付"，卖方说"单据给你，钱给我"，银行说"我只认单据"。</b></p>
      <p>这个结构今天的读者并不陌生——<b>淘宝的担保交易就是它的现代亲戚</b>。两个陌生人谁也不肯先动手：卖家怕发货收不到钱，买家怕付钱收到假货；平台把钱托管起来，卖家发货、买家确认收货、平台放款。19 世纪的跟单信用证干的是同一件事，只是中间人从平台换成银行、确认凭据从物流签收换成单据相符。差别也要看清：<b>淘宝等你的确认，银行不等任何人——单据一相符就付款</b>，这正是第 05 节香草荚案"付错钱自己扛"的根源。</p>
    </div>
    <div class="quote"><small>划界句</small>跟单不是"跟着货"，是"跟着纸"——银行认的是单据这道开关，不是货好不好。</div>
  </section>

  <!-- 04 -->
  <section class="sec" id="issuer">
    <div class="sec-h"><span class="no">04</span><h2>开证行 · 买方去找，卖方要验</h2><span class="hint">承诺的成色，等于开证行的成色</span></div>
    <div class="panel">
      <p>上节的银行说"我只认单据"，但还有个更基本的问题：这张信用证是买方找银行开，还是卖方找银行开？<b>答案是买方去找。</b>UCP 600 第 2 条给"申请人"（applicant）下的定义就是请求开立信用证的一方——买方拿买卖合同去自己的往来银行，提交开证申请书，银行审核后向卖方开出。卖方在信用证里的名字是<b>受益人</b>（beneficiary），出货、交单、收钱，唯独不出申请。</p>
      <p>为什么必然是买方找？看钱从哪儿走就清楚：开证对银行是一笔授信业务，买方要交押金或占用授信额度，银行日后凭单付款的钱最终要买方还——信用证本质上是<b>买方花自己的信用额度，给卖方买一张银行的付款承诺</b>。</p>
      <p>开证行和卖方往往隔着国境互不相识，承诺怎么送到卖方手里？开证行会委托一家<b>卖方所在地的银行</b>当<b>通知行</b>（advising bank），核对表面真实性后转交。通知行的责任边界要认清：<b>只核真伪，不担付款</b>——UCP 600 对它的要求只是合理谨慎地核验表面真实性，付款义务从头到尾只在开证行一家。</p>
      <p>这里埋着一个隐患：<b>开证行是买方选的，卖方没得选，而卖方拿到的全部承诺，成色就等于开证行的信用</b>。买方找一家偏远地区的小银行，或金融体系不稳国家的银行开证，纸面上的银行信用可能名不副实。对策按顺序三步：</p>
      <p>① <b>签约时把开证行写进合同</b>——约定级别（如国际性银行或双方认可名单）和最迟开证日期。合同签了不等于证开了，证不到货就得压着，船期和资金两头占。<br>
      ② <b>收到证后看开证行信息</b>，资信可疑时要求<b>保兑</b>（confirmation）——请另一家银行加保，保兑行承担与开证行相同的付款义务（UCP 600 第 8 条），等于给承诺上第二道锁。保兑费谁出要谈，实务上常落在卖方头上，所以只在确实可疑时才值得。<br>
      ③ <b>逐条审证</b>——开证指示由买方写，信用证文本就是买方申请书的样子；通知行核真伪，不核条款与合同是否一致，对不对得上合同只有卖方自己核。</p>
    </div>
    <div class="quote"><small>划界句</small>开证行是买方找的，付款承诺是卖方收的——谁指着它收钱，谁就得验开证行的成色。</div>
  </section>

  <!-- 05 -->
  <section class="sec" id="exam">
    <div class="sec-h"><span class="no">05</span><h2>审单 · 银行不认货，只认纸</h2><span class="hint">香草荚案与八十年的尺度变化</span></div>
    <div class="panel">
      <p>1927 年英国上议院判了 Equitable Trust v. Dawson Partners 案：买方委托银行开信用证进口香草荚，开证指示要求质量证书由<b>多名专家</b>出具、商会签署。银行用电码拍发开证电报，电码表里"专家"单复数共用同一个码，发出去的文本变成<b>一名专家</b>。卖方（事后证明是骗子）交了一张只有一名专家签字的证书，银行付了钱，香草荚一文不值；银行回头找买方要钱，买方拒绝。上议院判决：<b>银行无权获得偿付</b>。</p>
      <p><b>判决说的就是银行有问题</b>：银行的授权来自买方的开证指示——指示要多名专家的证书，它付给一名专家签字的证书，就是超出授权乱花委托人的钱，付错了只能自己扛。Sumner 勋爵那句话是这个意思："There is no room for documents which are almost the same, or which will do just as well."（"差不多一样"或"也能凑合"的单据，没有立足之地。）</p>
      <p>反过来读才是它的全部价值：<b>只要单据严格相符，哪怕货是垃圾、卖方是骗子，银行付了钱也不担责任</b>——买方只能拿买卖合同去跟骗子算账，不能怪银行。银行为什么坚持这么苛刻？这是自保：宽松审单等于让银行卷进每笔买卖纠纷，判断"货值不值钱""算不算欺诈"不是银行的能力所在；把责任切在"单据对不对"这条线上，这项业务才能做成规模生意。苛刻的不是规则，是分工。</p>
    </div>
    <div class="quote"><small>划界句</small>银行审的是单据，不是货。货烂了是合同的账，单错了是银行的账。</div>
    <div class="panel" style="margin-top:14px">
      <p><b>早期标准叫镜像标准</b>：单据要像镜子一样逐字反映信用证条款。1943 年 J.H. Rayner v Hambro's Bank 案，信用证要求"Coromandel 花生"，单据写成"机器去壳花生仁"——可能压根是同一种货，但措辞不是原话，银行拒付，法院支持。</p>
      <p>为什么后来软化了？因为一套严到病态的标准让工具自己废掉了：信用证结算中卖方首次交单因不符被退单的比例，行业统计高达 60% 以上。UCP500 第 13 条继承"表面相符"，UCP600 第 14 条 d 款改为<b>无须等同一致、但不得矛盾</b>；ICC《国际标准银行实务》（ISBP，第 745 号出版物）进一步明确：明显的拼写或打字笔误，只要不影响含义、不产生歧义，不构成不符点。1943 年那种错今天分两种命运——笔误放行，实质冲突依然拒付。注意软化不等于回到马虎：松的是"病态严格"，不是"严格"本身。</p>
    </div>
    <div class="quote"><small>划界句</small>惯例不是法律，但因为所有人都按它写合同，它比很多法律更有力。</div>
  </section>

  <!-- 06 -->
  <section class="sec" id="traps">
    <div class="sec-h"><span class="no">06</span><h2>三个暗门 · 卖方钱货两空的高发区</h2><span class="hint">标准流程讲透了，出事的都是被人做手脚的地方</span></div>
    <div class="two">
      <div class="panel"><b>① 软条款</b><br>买方在信用证里塞进一条由自己控制的生效条件——例如"检验证书须由买方指定人员签署""本证暂不生效，待买方另行通知"。表面是单据要求，实质是把付款开关攥在买方手里：货已发出，却随时可能因"条件未满足"被拒付。<br><br><b>惯例为什么不禁？</b>因为信用证的整个地基是独立性——银行只按条款办事，不判断哪条对卖方公不公平；软条款在惯例框架内完全"合法"，它滥用的是卖方的审证疏忽。识别方法很土但有效：凡是一条单据能不能拿到取决于买方高不高兴，就是软条款。</div>
      <div class="panel"><b>② 无单放货</b><br>承运人在目的港没凭正本提单就把货交给买方。提单还在卖方手里，货已经没了——这张纸从提货权凭证变成废纸，信用证控货的最后一道锁失效。高发点：买方指定的资质差的货代。<br><br><b>为什么是这个洞？</b>不是规则写漏了，是"承运人由买方指定"的固有代价：FOB/FCA 下运费买方付、船买方订，运输合同关系天然偏向买方；卖方的控货完全建立在"承运人守约凭正本放货"这个承诺上，资质差的货代离买方更近、违规放货代价更小。</div>
    </div>
    <div class="panel" style="margin-top:12px"><b>③ 单据错配</b><br>信用证要求已装船提单，但运输安排实际签发的是海运单或场站收据。卖方交不出相符单据，收款被卡；即使收了款，手里那张纸也控不住货。Incoterms 2020 给 FCA 加的"已装船提单"可选机制就是为缝合这道缝——但它是<b>可选</b>的，双方不约定就不会自动生效，详见<a href="/scm/fulfill/incoterms/#fca">术语主页 FCA 一节</a>。</div>
    <div class="quote"><small>划界句</small>信用证控货的前提是单据能代表货——提单被绕过、或者换成了不代表物权的纸，银行信用再硬也没用。</div>
  </section>

  <!-- 07 -->
  <section class="sec" id="tools">
    <div class="sec-h"><span class="no">07</span><h2>补救件 · 光谱右端，既要省钱又不想裸奔</h2><span class="hint">和上一节切开：暗门是被人做手脚，这里是被账期逼出来</span></div>
    <div class="panel">
      <p><b>托收</b>（D/P、D/A）在第 02 节已定位：银行只跑腿不担保，规则依据是 ICC《托收统一规则》（URC 522）。套用淘宝类比，<b>托收相当于货到付款</b>——快递员只负责代收转交，平台不担保；担保交易才对应信用证。两者差的那一层，就是银行出不出自己的信用。</p>
      <p><b>备用信用证</b>：1983 年首次纳入 UCP400，后来因为功能和跟单信用证差别太大单独成规则。跟单信用证是<b>正常的付款方式</b>，备用证是<b>违约时才启动的担保</b>——一个说"我要付钱"，一个说"我不付钱你就赔"。</p>
      <p><b>保理</b>：货已发、对方赊账，钱要过段时间才到。保理商买断应收账款，预付发票金额的 80–90%，进口保理商在买方因清偿能力不足不付时担保付款。它起源自 18 世纪美国东海岸的国内业务，1960 年代起升级为集融资、资信调查、账款管理、风险担保于一体的综合服务。</p>
      <p><b>福费廷</b>：卖的是中长期（通常 180 天以上）、有大额银行担保的票据，常用于成套设备。经典场景是美国出口商卖粮给外汇不够的东欧进口商，对方只能 180 天后付款；进口商签票据并请自己的银行担保，出口商拿这张票找苏黎世的包买商折价卖断、当场拿现金。关键词是<b>无追索权</b>——名字里"放弃权利"的主体是<b>包买商</b>：它折价买进票据时放弃了"到期收不到钱、回头找出口商要钱"的追索权，坏账自己扛；出口商让渡的不是追索权，是<b>收款债权本身</b>。包买商敢接是因为买方银行担保兜底、批量做能算清大数、票据还能转手再卖。</p>
      <p><b>出口信用保险</b>：一战后各国陆续设立官方出口信用机构，用国家信用替本国出口商兜买方违约和政治风险。和福费廷的区别：福费廷是卖掉风险，出口信用保险是<b>把风险交给国家兜</b>，出口商自己还持有应收。供应链金融则是更晚近的一层——核心企业把信用穿透到上游多级供应商，用应收账款融资把账期变成现金流。</p>
    </div>
    <div class="quote"><small>划界句</small>保理卖的是别人欠我的钱，福费廷卖的是可能收不到的钱——一个零钱变现，一个大单甩风险。</div>
  </section>

  <!-- 08 -->
  <section class="sec" id="source">
    <div class="sec-h"><span class="no">08</span><h2>来源与边界</h2><span class="hint">分级清单与待核实项</span></div>
    <div class="srclist">
      <div class="src"><b>A 级 · 官方规则 / 法律 / 判例</b><br>ICC《Uniform Rules for a Documentary Credit (UCP 600)》第 2、8、9、14、20、28 条｜ICC《International Standard Banking Practice》(ISBP 745)｜ICC《Uniform Rules for Collections》(URC 522)｜Equitable Trust Co v Dawson Partners (1927) 27 Ll L Rep 49（英国上议院）｜J.H. Rayner v Hambro's Bank (1943)｜UCP400（1983 年首次纳入备用信用证）｜中国《民法典》相关条款。</div>
      <div class="src"><b>B 级 · 权威机构解读</b><br>中国国际经济贸易仲裁委员会、中国贸促会、中国出口信用保险公司的贸易结算与信用证解读｜中华民国关务学会《跟单信用状的统一惯例发展》｜HFW 律所 Bills of Lading 相关释义｜清华大学等出版社国际货物买卖教材。</div>
      <div class="src"><b>C 级 · 实务通说，未引单一文献</b><br>保兑费实务上常落卖方头上；开证行级别与最迟开证日期写入合同；行业统计的首次交单不符率 60% 以上；淘宝担保交易与信用证的类比为本页解释性类比，不是历史源流关系。</div>
    </div>
    <div class="note warn"><b>待核实（页面不写死）：</b>① UCP 第 1 版按"1929 通过 → 1930 实施 → 1933 更名定型"叙述；② 旅行信用证的具体起源年代以 12—14 世纪概括表述，不写精确年份；③ 保理起源与 1960 年代服务升级为行业通说，未核到单一权威文献；④ 首次交单不符率为行业统计口径，不同来源区间有差异。</div>
    <div class="panel" style="margin-top:16px">
      <b>接着读：</b>
      <p><a href="/scm/fulfill/incoterms/">贸易术语主页 · 货的责任怎么分</a> —— 本页讲钱的信用，那页讲风险、费用、物权；两本账分开看才不混。</p>
      <p><a href="/scm/fulfill/incoterms/history/">贸易条款史 · 一百年的信任工程</a> —— 本页讲今天怎么用，那页讲银行怎么被塞进陌生人之间、规则怎么被案子撞出来。</p>
      <p><a href="/scm/fulfill/customs-history/">海关制度史 · 一道门三次扩容</a> —— 本页的付款安排决定钱账，那页决定货过关时谁交税、谁放行。</p>
      <p><a href="/scm/orchestrate/cash-cycle/">资金链 · 现金周转期</a> —— 本页看单票跨境交易怎么付钱，那页看整条供应链的钱怎么转。</p>
      <p><a href="/scm/">SCOR 主线树 · 看本页在履约链上的位置</a></p>
    </div>
  </section>

</main>
<footer>© Aegis Delve · 供应链管理 · 国际贸易付款方式</footer>
<a id="backhome" href="/" title="返回作品目录">← 目录</a>
<script src="/assets/scor-nav.js" data-page="fulfill-p5p"></script>
</body></html>
'''

out = BASE / 'scm/fulfill/payment/index.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(make_head('付款方式与信用证：谁替谁担保 — Aegis Delve',
                         'https://aegisdelve.com/scm/fulfill/payment/') + BODY,
               encoding='utf-8')
print('written:', out, out.stat().st_size, 'bytes')
