# -*- coding: utf-8 -*-
"""复用运输页 CSS 骨架，生成 /scm/fulfill/customs-history/ 海关史独立页。"""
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

NAV = ('<a href="#position">定位</a><a href="#map">全景时间轴</a><a href="#origin">门从哪来</a>'
       '<a href="#sovereign">主权之争</a><a href="#hs">编码之战</a><a href="#union">关税同盟</a>'
       '<a href="#safety">从税到安全</a><a href="#split">关检分立</a><a href="#half">先合一半</a>'
       '<a href="#merge2018">2018 合并</a><a href="#dividend">合并红利</a><a href="#lines">划界句</a>'
       '<a href="#source">来源边界</a>')

MAIN_SVG = '''
<div class="scroll-x" style="margin-top:18px">
<svg viewBox="0 0 1200 560" width="1200" height="560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海关制度演变双线时间轴：国际线从1789年美国海关、1952年CCC、1988年HS、1995年WTO估价、2005年SAFE到2017年贸易便利化协定；中国线从714年市舶使、1685年四海关、1929年关税自主、1992年实施HS、2001年入世到2018年关检融合">
<rect width="1200" height="560" fill="#ffffff"/>
<text x="30" y="36" font-size="19" font-weight="600" fill="#183e3b">海关制度演变 · 两条线，一道门</text>
<text x="30" y="60" font-size="12.5" fill="#647770">国际线：规则与组织怎么长出来 ｜ 中国线：同一件事在中国的落地时间。年份均标出处级别，争议处见末节。</text>

<!-- 三次扩容色带 -->
<rect x="30" y="84" width="360" height="26" rx="7" fill="#dcece2"/>
<text x="210" y="102" font-size="12" fill="#2c6149" text-anchor="middle">① 收税 · 国门是收银台</text>
<rect x="400" y="84" width="360" height="26" rx="7" fill="#dfe8f2"/>
<text x="580" y="102" font-size="12" fill="#36557c" text-anchor="middle">② 管货 · 归类估价统计缉私</text>
<rect x="770" y="84" width="400" height="26" rx="7" fill="#f3e2d8"/>
<text x="970" y="102" font-size="12" fill="#8a4b2d" text-anchor="middle">③ 守门 · 检疫、安全、知识产权</text>

<!-- 国际线 -->
<rect x="30" y="136" width="1140" height="168" rx="12" fill="#f7f9f6" stroke="#c9d5cb"/>
<text x="48" y="160" font-size="12.5" font-weight="600" fill="#36557c">国际线 · 规则与组织</text>
<line x1="70" y1="253" x2="1130" y2="253" stroke="#9aa8a0" stroke-width="1.5"/>
<g font-size="11.5" fill="#4a5d55" text-anchor="middle">
<circle cx="105" cy="253" r="5" fill="#ffffff" stroke="#36557c" stroke-width="2"/><text x="105" y="243" font-size="12.5" font-weight="600" fill="#36557c">1789</text><text x="105" y="277">美国海关</text><text x="105" y="293">新国家印钞机</text>
<circle cx="290" cy="253" r="5" fill="#ffffff" stroke="#36557c" stroke-width="2"/><text x="290" y="243" font-size="12.5" font-weight="600" fill="#36557c">1952</text><text x="290" y="277">CCC 成立</text><text x="290" y="293">目录与估价统一</text>
<circle cx="475" cy="253" r="5" fill="#ffffff" stroke="#36557c" stroke-width="2"/><text x="475" y="243" font-size="12.5" font-weight="600" fill="#36557c">1988</text><text x="475" y="277">HS 生效</text><text x="475" y="293">商品有身份证</text>
<circle cx="660" cy="253" r="5" fill="#ffffff" stroke="#36557c" stroke-width="2"/><text x="660" y="243" font-size="12.5" font-weight="600" fill="#36557c">1995</text><text x="660" y="277">WTO 估价</text><text x="660" y="293">征税变规则适用</text>
<circle cx="845" cy="253" r="5" fill="#ffffff" stroke="#8a4b2d" stroke-width="2"/><text x="845" y="243" font-size="12.5" font-weight="600" fill="#8a4b2d">2005</text><text x="845" y="277">SAFE 框架</text><text x="845" y="293">海关加上反恐</text>
<circle cx="1060" cy="253" r="5" fill="#ffffff" stroke="#8a4b2d" stroke-width="2"/><text x="1060" y="243" font-size="12.5" font-weight="600" fill="#8a4b2d">2017</text><text x="1060" y="277">TFA 生效</text><text x="1060" y="293">单一窗口成义务</text>
</g>

<!-- 中国线 -->
<rect x="30" y="320" width="1140" height="168" rx="12" fill="#f7f9f6" stroke="#c9d5cb"/>
<text x="48" y="344" font-size="12.5" font-weight="600" fill="#2c6149">中国线 · 国门的三次改造</text>
<line x1="70" y1="437" x2="1130" y2="437" stroke="#9aa8a0" stroke-width="1.5"/>
<g font-size="11.5" fill="#4a5d55" text-anchor="middle">
<circle cx="105" cy="437" r="5" fill="#ffffff" stroke="#2c6149" stroke-width="2"/><text x="105" y="427" font-size="12.5" font-weight="600" fill="#2c6149">714</text><text x="105" y="461">市舶使</text><text x="105" y="477">验货早于海关</text>
<circle cx="290" cy="437" r="5" fill="#ffffff" stroke="#2c6149" stroke-width="2"/><text x="290" y="427" font-size="12.5" font-weight="600" fill="#2c6149">1685</text><text x="290" y="461">粤江闽浙四关</text><text x="290" y="477">首次叫海关</text>
<circle cx="475" cy="437" r="5" fill="#ffffff" stroke="#2c6149" stroke-width="2"/><text x="475" y="427" font-size="12.5" font-weight="600" fill="#2c6149">1929</text><text x="475" y="461">关税自主</text><text x="475" y="477">砸掉值百抽五</text>
<circle cx="660" cy="437" r="5" fill="#ffffff" stroke="#2c6149" stroke-width="2"/><text x="660" y="427" font-size="12.5" font-weight="600" fill="#2c6149">1992</text><text x="660" y="461">实施 HS</text><text x="660" y="477">前六位接轨</text>
<circle cx="845" cy="437" r="5" fill="#ffffff" stroke="#2c6149" stroke-width="2"/><text x="845" y="427" font-size="12.5" font-weight="600" fill="#2c6149">2001</text><text x="845" y="461">加入 WTO</text><text x="845" y="477">规则全面落地</text>
<circle cx="1060" cy="437" r="5" fill="#ffffff" stroke="#8a4b2d" stroke-width="2"/><text x="1060" y="427" font-size="12.5" font-weight="600" fill="#8a4b2d">2018</text><text x="1060" y="461">关检融合</text><text x="1060" y="477">两次执法并一次</text>
</g>
<text x="30" y="534" font-size="11.5" fill="#8b9790">注：时间轴按事件序列排布，非等比例；1684/1685、税额等冲突年份见末节待核实清单。</text>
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
    <div class="kick">供应链 · Fulfill 履约 · 海关制度史</div>
    <h1>海关：一道国门，<em>三次扩容</em></h1>
    <p class="sub">它最早是政府的收银台，后来学会归类、估价、统计、缉私，最后把检疫、食品安全、生物安全都揽到门口。今天你报关时遇到的一切，都是这三层叠出来的。</p>
    <p class="sub">这一页按"门从哪来 → 主权之争 → 编码统一 → 关税同盟 → 从税到安全 → 关检融合"六条线走。带年份、带条号的说法都标了出处级别，冲突处单列，不替它选边。</p>
  </div>

  <!-- 01 -->
  <section class="sec" id="position">
    <div class="sec-h"><span class="no">01</span><h2>定位 · 海关先后干过三件不同的事</h2><span class="hint">收钱、管货、守门</span></div>
    <p class="lead">今天我们把海关理解成"口岸上盖放行章的那个部门"。但历史上它先后承担过三件完全不同的职能，而且是<b>一层层往上叠</b>，不是互相替换。</p>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:120px"> layer</th><th style="width:240px">这件事在问什么</th><th>典型制度与年份</th></tr></thead>
      <tbody>
      <tr><td class="k">① 收钱</td><td>货进门交多少税，谁收、归谁</td><td>美国 1789 年关税法；中国 1929 年收回关税自主权；关税曾是美国联邦政府 125 年的主要财源 [A]</td></tr>
      <tr><td class="k">② 管货</td><td>这是什么货、值多少钱、从哪来、有没有走私</td><td>归类、估价、统计、缉私；1952 年 CCC 成立、1988 年 HS 生效、1995 年 WTO 估价协议 [A]</td></tr>
      <tr><td class="k">③ 守门</td><td>这票货安全不安全、有没有检疫风险</td><td>港口检疫、食品安全、生物安全、知识产权；2005 年 SAFE 框架、2017 年 TFA、2018 年中国关检融合 [A/B]</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>海关最早不是监管部门，是政府的收银台。</div>
    <p>中国近代海关更特殊：它一度连<b>邮政、气象、灯塔、港口检疫、同文馆、世博会、代购军舰</b>都办。[A/B：海关总署《风雨兼程三千年》] 所以 2018 年关检融合不是把两个不相干的部门硬凑——<b>检疫本来就在海关里</b>，它是分出去几十年后按国际通行做法合回来。</p>
    <div class="note"><b>全篇暗线：</b>国门这道门，每次都是被"重复"逼着改的。国内关卡重复收税 → 关税同盟把门挪到外沿；各国商品目录重复 → HS 统一编码；报关报检重复两次 → 2018 年并成一次。</div>
  </section>

  <!-- 02 -->
  <section class="sec" id="map">
    <div class="sec-h"><span class="no">02</span><h2>全景时间轴 · 两条线看同一道门</h2><span class="hint">国际规则 vs 中国落地</span></div>
    <p class="lead">上一条线是国际组织与规则怎么长出来，下一条线是同一件事在中国的落点。两条线在 1980 年代之后开始并轨。</p>
''' + MAIN_SVG + '''
    <div class="note"><b>读图提醒：</b>横轴按事件先后排列，不是等比例时间尺。1684/1685、美国首笔关税金额等有冲突的说法，末节列了待核实清单，页面不写死。</div>
  </section>

  <!-- 03 -->
  <section class="sec" id="origin">
    <div class="sec-h"><span class="no">03</span><h2>门从哪儿来 · 关津、市舶使与海关</h2><span class="hint">验货比"海关"这个名字早几百年</span></div>
    <p class="lead">中国海关总署的官方史写得很直接：<b>春秋战国时期，关卡已经承担监管查验、征税和查禁走私三项任务</b>。[A] 三千年后，这三项仍是海关的基本盘——变的只是门的形式。</p>
    <div class="scroll-x"><table class="rt">
      <thead><tr><th style="width:130px">时间</th><th style="width:150px">机构</th><th>职责与触发</th></tr></thead>
      <tbody>
      <tr><td class="k">春秋战国</td><td>关津</td><td>诸侯割据、关卡林立；监管查验、征税、缉私三职能成形 [B]</td></tr>
      <tr><td class="k">唐 · 714</td><td>市舶使</td><td>海上贸易兴起，广州设专职："掌蕃货、海舶、征榷、贸易之事" [B]</td></tr>
      <tr><td class="k">宋</td><td>市舶司</td><td>"著其所至之地，验其所易之物"——登记从哪来，查验带了什么 [B]</td></tr>
      <tr><td class="k">元 / 明</td><td>市舶牙人 / 牙行</td><td>专做进出口商品检验鉴定："权贵贱、别精粗、衡轻重、革伪妄" [B]</td></tr>
      <tr><td class="k">1684/1685</td><td>闽粤江浙四海关</td><td>康熙收复台湾、开海贸易；中国机构首次以"海关"命名 [A/B]</td></tr>
      <tr><td class="k">1757</td><td>一口通商</td><td>限定广州为唯一外国商船口岸；"粤海关"几乎成清朝海关代名词，至 1842 [B]</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>检验鉴定比"海关"这个名字早了几百年。中国口岸上，征税和验货从一开始就是一件事的两面。</div>
    <div class="two">
      <div class="icard"><div class="tag">词源</div><h3>"Customs" 从一场吵架里出来</h3><p>早期英国史上，国王与下议院争税权。王室律师主张按"ancient customs"（古老习惯）这些税本就归国王，议会无权过问。从此对进口货物征的税就叫 customs。[A：1963 年美国国会记录]</p></div>
      <div class="icard"><div class="tag">1789 · 美国</div><h3>新国家第一台印钞机</h3><p>各州互征关税的混乱是一种触发：新泽西鸡贩在纽约海关排队数鸡蛋、称鸡、交税；康涅狄格柴火要量，卷心菜萝卜要估价。新宪法规定关税全国统一。7 月 4 日关税法、7 月 31 日第五号法案设立口岸，美国海关比财政部还早。[A：CBP、美国国会记录]</p></div>
    </div>
    <div class="note"><b>数字口径：</b>1789 年 8 月 5 日，利沃诺来的双桅船 Persis 驶入纽约，缴美国史上第一笔关税，一份官方文件写 <b>774.41 美元</b>，另一份写 774.71 美元；首年征 200 万美元、59 个口岸；头 125 年关税是美国政府主要收入来源，1910 年仍支付联邦近 60% 开支。[A] 冲突金额见末节。</div>
  </section>

  <!-- 04 -->
  <section class="sec" id="sovereign">
    <div class="sec-h"><span class="no">04</span><h2>主权之争 · 中国近代海关那九十年</h2><span class="hint">一套制度的双重面孔</span></div>
    <p class="lead">1842 年五口通商后，中国相继丧失关税自主权、海关行政管理权、税款收支保管权。1859 年英国人李泰国任第一任总税务司，1863 年赫德继任，这套制度推行到全国，先后设了 <b>57 个洋关</b>。[A/B]</p>
    <div class="two">
      <div class="icard"><div class="tag">一面</div><h3>侵略工具</h3><p>片面大幅降税，外货涌入摧毁民族工业；华洋职员不平等，高级职位全由洋人担任，同级别洋员薪金高出华员数倍；前 60 年江海关海务和外勤察验、巡缉人员中没有一位华籍职员。[B]</p></div>
      <div class="icard"><div class="tag">另一面</div><h3>带来了近代行政技术</h3><p>申报制度、验估制度、税则归类、估价制度、贸易统计、缉私案件审理规程、人事考核与档案保存。[B] 洋关业务还远超"海关"：灯塔浮桩、气象观测、港口检疫、大清邮政、同文馆、世博会、商标注册、代购军舰、内外债与赔款管理。[A/B]</p></div>
    </div>
    <div class="note warn"><b>伏笔：</b>洋关的业务筐里，本来就装着港口检疫。这是理解 2018 年关检融合的关键——不是新加职能，是合回当年分出去的那部分。</div>
    <p class="lead" style="margin-top:16px">收回主权的路走了三十年。协定税率长期是<b>值百抽五</b>（5%），实行了八十余年：</p>
    <div class="scroll-x"><table class="rt">
      <thead><tr><th style="width:120px">年份</th><th>事件</th></tr></thead>
      <tbody>
      <tr><td class="k">1906</td><td>清政府设关税处，试图限制、接管海关权力——晚清最后一次制度自救</td></tr>
      <tr><td class="k">1919 / 1925</td><td>巴黎和会、华盛顿会议提关税自主被拒；北京关税特别会议上列强原则上承认，但要求先裁厘金</td></tr>
      <tr><td class="k">1928/1929</td><td>南京国民政府颁布国定进口税则，1929 年初收回关税自主权；平均税率 8.5%（1918 年 3.6%、1923 年 4.29%）[A/B]</td></tr>
      <tr><td class="k">1930/1931</td><td>年底裁厘，全国统一统税，常关退出；次年实行 5%–50% 十二级税则 [A/B]</td></tr>
      <tr><td class="k">1949.10.25</td><td>中央人民政府海关总署成立，辞退洋员、废除外籍税务司制度——关税自主真正落地 [A]</td></tr>
      </tbody></table></div>
    <p>但 1929 年那次是<b>有限、不彻底</b>的自主：海关核心高级职位仍由洋人把持，各关用英语行文，华洋薪金悬殊。[A] 新中国成立后的领导体制又反复摆了四十年——1952 年划归对外贸易部、1960 年建制下放地方导致<b>海关职能严重削弱</b>，直到 1980 年 2 月 9 日总署恢复为国务院直属机构，统一管理全国海关。[A]</p>
    <div class="quote"><small>划界句</small>关税自主不是一条法令，是一整套国家能力的重建。</div>
  </section>

  <!-- 05 -->
  <section class="sec" id="hs">
    <div class="sec-h"><span class="no">05</span><h2>编码之战 · 给每件商品发身份证</h2><span class="hint">HS 不是税率表，是商品的普通话</span></div>
    <p class="lead">1950 年代商品分类有两套主流体系：联合国 <b>SITC</b>（偏统计）和海关合作理事会的 <b>CCCN</b>（偏征税）。两套目录各说各话，关税税号、贸易统计、普惠制待遇都对不上。[A/B]</p>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:120px">年份</th><th style="width:210px">节点</th><th>触发与后果</th></tr></thead>
      <tbody>
      <tr><td class="k">1947.9.12</td><td>13 国巴黎声明</td><td>二战废墟中研究在布鲁塞尔建立协调海关制度的专门机构 [A/B]</td></tr>
      <tr><td class="k">1950.12.15</td><td>布鲁塞尔三公约</td><td>《建立海关合作理事会公约》《目录公约》《估价公约》同日签署 [A]</td></tr>
      <tr><td class="k">1952/1953</td><td>CCC 成立 / 首次理事会</td><td>1952.11.4 公约生效；1953.1.26 首次理事会，17 个成员与会，这天后来定为国际海关日 [A/B]</td></tr>
      <tr><td class="k">1983 / 1988</td><td>HS 批准 / 生效</td><td>1983 年 6 月批准《协调制度公约》，1988.1.1 生效；前六位全球统一，六条归类总规则 + 类注章注 [A/B]</td></tr>
      <tr><td class="k">200 多国</td><td>98% 以上贸易</td><td>现行 2022 版 5609 个六位数子目，比 2017 版多 222 个 [B]</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>HS 不是税率表，是商品的普通话。前六位全球通用，后面几位才是各国口音。</div>
    <p class="lead" style="margin-top:16px">中国的转版走了三十年，几乎是一线口述史：[A：海关总署《为世界经贸发展贡献中国智慧》]</p>
    <div class="two">
      <div class="icard"><div class="tag">1951 → 1980</div><h3>从拼盘税则到观察员</h3><p>1951 年税则以《苏联海关税则》《中华民国海关税则》和前国际联盟《日内瓦目录》为基础编制，一直用到 80 年代中期。1980 年首次以观察员身份列席 CCC 会议，1983 年正式成为成员。</p></div>
      <div class="icard"><div class="tag">1984 → 1992</div><h3>人工誊抄出来的转版</h3><p>1984 年关税司刘广平带团谈技术援助，先把目录翻译成中文、把中国税则套进框架、再译回英文——计算机未普及，全靠纸质资料人工誊抄。推力很现实：驻欧共体大使提醒，<b>不用国际通用的 CCCN，普惠制谈判就谈不下去</b>。1985 年降 1151 个税目（约 55%），1992.1.1 正式实施以 HS 为基础的税则。</p></div>
    </div>
    <div class="note"><b>划界句：</b>编码统一不是技术洁癖，是能不能拿到普惠制待遇、能不能进别人关税体系的前提。</div>
  </section>

  <!-- 06 -->
  <section class="sec" id="union">
    <div class="sec-h"><span class="no">06</span><h2>关税同盟 · 把国门搬到同盟外沿</h2><span class="hint">不是取消海关，是挪门</span></div>
    <p class="lead">关税同盟的定义很简单：<b>内部取消关税和数量限制，对外统一税率和贸易政策，建立统一关境</b>。[B]</p>
    <div class="two">
      <div class="icard"><div class="tag">1834 · 教科书案例</div><h3>德意志关税同盟</h3><p>统一前各邦关卡林立。1818 普鲁士废除内地关税，1826 北德同盟，1828 中德、南德两个同盟；1834 年 18 个邦组成以普鲁士为盟主的关税同盟，废内部关税、统一对外税则、关税按比例分配。这个经济同盟对 1871 年政治统一起了推动作用。[B]</p></div>
      <div class="icard"><div class="tag">1948 → 今天</div><h3>从 Benelux 到欧盟</h3><p>1948 年比荷卢关税同盟，1957 年《罗马条约》，1958 年欧洲经济共同体关税同盟启动。今天覆盖 27 个成员国。最关键的差别：<b>欧盟委员会代表整个同盟在 WTO 谈判、解决争端</b>，而不是各成员国单独上场。[B]</p></div>
    </div>
    <p>现代案例还有 1969 年南部非洲关税同盟、2007 年俄白哈统一关境协议（2010 年启动、2011 年取消关境、2012 年统一经济空间，后发展为欧亚经济联盟）。GATT/WTO《关于解释第 24 条的谅解》规定：关税同盟若非立即成立，一般应在<b>不超过 10 年</b>的合理期限内完成。[B]</p>
    <div class="quote"><small>划界句</small>关税同盟不是取消海关，是把海关从每条国境线搬到同盟的外沿。</div>
    <div class="note"><b>经济学两面：</b>贸易创造（低成本成员替代高成本本国生产）与贸易转移（低成本外部货源被高成本成员货源替代）。[B]</div>
  </section>

  <!-- 07 -->
  <section class="sec" id="safety">
    <div class="sec-h"><span class="no">07</span><h2>从税到安全 · 完税价格、SAFE 与单一窗口</h2><span class="hint">9/11 之后，海关多了反恐这顶帽子</span></div>
    <p class="lead">职能扩容在规则上留下三道清晰的痕迹。第一道是<b>征税从行政裁量变成规则适用</b>：GATT 第 VII 条（1948）确立"实际价值"、1953 年布鲁塞尔定义用"正常价格"、1979 年东京守则改以实付或应付价格为基础，1995 年 WTO 估价协议生效、六种方法按层级适用。[A] 同一票货在不同国家应得出大体一致的完税价格。</p>
    <div class="two">
      <div class="icard"><div class="tag">2005 · WCO</div><h3>SAFE 框架：出口国替进口国查验</h3><p>《全球贸易安全与便利标准框架》不是法律文件，是方向。四大要素里最反直觉的一条：<b>出口国海关替进口国海关查验</b>。[B：海关总署原监管司司长郝崇福演讲] 中国的对外合作口径后来概括为"三互"——信息互换、监管互认、执法互助，2018 年写进 SAFE 框架。[B]</p></div>
      <div class="icard"><div class="tag">2013 → 2017</div><h3>CBM 与单一窗口</h3><p>边境管理理念从"各管一段"转向协调边境管理。WCO 2013 年《迪拜公报》说得毫不客气：各边境机构"必须抛弃烟囱思维，向私营部门和公民呈现一个统一而简化的面孔"。[A] 技术手段是单一窗口、WCO Data Model、一站式服务；WTO《贸易便利化协定》2017.2 生效，含"边境机构合作"条款。中国 2015 年加入 TFA，2016 年印发单一窗口框架意见。[B]</p></div>
    </div>
    <div class="quote"><small>划界句</small>单一窗口不是多做一个网站，是让企业只交一次材料。</div>
  </section>

  <!-- 08 -->
  <section class="sec" id="split">
    <div class="sec-h"><span class="no">08</span><h2>关检分立 · 计划经济把"验货"切成三条线</h2><span class="hint">并立不是自古以来</span></div>
    <p class="lead">检验检疫与海关长期并立，但并立是 20 世纪逐步形成的。近代海关本身就办港口检疫（见第 04 节）；1929—1930 年代初国民政府相继成立商品检验局、农产物检查所（植物检疫）、海港检疫管理总处（卫生检疫）。[B]</p>
    <div class="scroll-x"><table class="rt">
      <thead><tr><th style="width:110px">时间</th><th style="width:290px">机构</th><th>归属</th></tr></thead>
      <tbody>
      <tr><td class="k">1949.11</td><td>贸易部国外贸易司商检处；天津、上海、广州、青岛、汉口、重庆设商品检验局</td><td>贸易部 [C]</td></tr>
      <tr><td class="k">1980</td><td>进出口商品检验总局，各地商检局建制收归中央</td><td>外贸部 [B/C]</td></tr>
      <tr><td class="k">1982</td><td>国家进出口商品检验局</td><td>— [B/C]</td></tr>
      <tr><td class="k">1982</td><td>农业部动植物检疫总所</td><td>农业部 [B/C]</td></tr>
      <tr><td class="k">1988</td><td>卫生部卫生检疫总所</td><td>卫生部 [B/C]</td></tr>
      </tbody></table></div>
    <div class="note warn"><b>三个部门都在口岸、都靠技术执法、都要开箱查验</b>——重复申报、重复查验、重复放行由此而来。这就是后面 1998 与 2018 两次合并要解的题。</div>
  </section>

  <!-- 09 -->
  <section class="sec" id="half">
    <div class="sec-h"><span class="no">09</span><h2>先合一半 · 三检合一与质检总局</h2><span class="hint">检与检先合，关与检仍两家</span></div>
    <div class="two">
      <div class="icard"><div class="tag">1998</div><h3>三检合一</h3><p>国务院机构改革把进出口商品检验、进出境动植物检疫、国境卫生检疫"三检合一"，组建<b>国家出入境检验检疫局</b>（副部级）。官方说法是"执法便利、简洁、高效"。[B]</p></div>
      <div class="icard"><div class="tag">2001.4.30</div><h3>并入质检总局</h3><p>入世谈判背景下，国家质量技术监督局与国家出入境检验检疫局合并，组建<b>国家质量监督检验检疫总局</b>，同时整合认证认可与标准化管理。兑现入世承诺，解决国内产品与进出口商品"标准不一、重复认证、职能交叉"。[B]</p></div>
    </div>
    <div class="note warn"><b>但"关"与"检"仍是两家：</b>企业报关一次、报检一次；货物被海关查一次、检验检疫查一次。1998 与 2001 合的是"三个检"，没合"关与检"。</div>
  </section>

  <!-- 10 -->
  <section class="sec" id="merge2018">
    <div class="sec-h"><span class="no">10</span><h2>2018 · 四个日期，一次合并</h2><span class="hint">整条线的收束点</span></div>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:130px">日期</th><th>事件</th></tr></thead>
      <tbody>
      <tr><td class="k">2018.3.21</td><td>中共中央印发《深化党和国家机构改革方案》，明确质检总局的出入境检验检疫管理职责和队伍划入海关总署 [A]</td></tr>
      <tr><td class="k">2018.4.14</td><td>转隶正式完成 [A]</td></tr>
      <tr><td class="k">2018.4.20</td><td>全国口岸一线检验检疫人员统一以海关名义对外工作：统一上岗、统一制服、统一关衔 [A]</td></tr>
      <tr><td class="k">2018.4.27</td><td>十三届全国人大常委会二次会议通过修改国境卫生检疫法等 6 部法律的决定，其中 3 部与海关机构改革相关 [A]</td></tr>
      <tr><td class="k">2018.4.28</td><td>海关总署令第 238、239 号公布修改/废止规章决定 [A]</td></tr>
      <tr><td class="k">2018.5.1</td><td>上述决定施行，"两次执法并为一次执法" [A]</td></tr>
      </tbody></table></div>
    <p class="lead" style="margin-top:16px">法律工程量极大：海关总署梳理现行 200 余部规章，对其中 <b>73 部</b>作出处理——整体废止 2 部、集中修改 71 部。修改逻辑两条：把"国家质检总局/检验检疫机构"统一改成"海关/直属海关/隶属海关"；原本并列出现"海关"和"检验检疫机构"的条款，<b>只保留"海关"</b>。[A：海关总署规章解读、中国政府网]</p>
    <div class="quote"><small>划界句</small>关检合并不是把两拨人塞进一栋楼，是把两次执法并成一次。</div>
    <div class="quote"><small>划界句</small>当年海关兼办检疫，后来分出去，2018 年又合回来——不是兜圈子，是国门职能从"收税"扩到"安全"的必然。</div>
  </section>

  <!-- 11 -->
  <section class="sec" id="dividend">
    <div class="sec-h"><span class="no">11</span><h2>合并红利 · 环节砍掉一半以上</h2><span class="hint">海关总署 2018 年现场口径</span></div>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:180px">场景</th><th style="width:340px">合并前</th><th>合并后</th></tr></thead>
      <tbody>
      <tr><td class="k">进口货物查验调拨</td><td>报检 + 报关；两次调拨、两次查验、两次放行，共 6 个环节</td><td>按类别分流，一次申报、一次查验、一次放行，3 步</td></tr>
      <tr><td class="k">旅客进出境</td><td>8 个环节</td><td>卫生检疫、申报、现场调研、查验、处置，5 个</td></tr>
      <tr><td class="k">飞机登临检查</td><td>海关、检疫分别检查</td><td>一次检查，时间缩短 50%</td></tr>
      <tr><td class="k">邮件监管</td><td>关检 17 个环节</td><td>6 个环节</td></tr>
      <tr><td class="k">快件监管</td><td>9 项</td><td>4 项</td></tr>
      <tr><td class="k">运输工具监管</td><td>3 个环节</td><td>2 个</td></tr>
      <tr><td class="k">辐射探测</td><td>两套设备两次探测</td><td>一套设备一次探测</td></tr>
      <tr><td class="k">旅客通关时间</td><td>—</td><td>节省三分之一以上（首都机场实测口径）</td></tr>
      <tr><td class="k">企业资质</td><td>报关、报检分别注册</td><td>海关注册后同时取得报关报检资质</td></tr>
      </tbody></table></div>
    <div class="note"><b>官方概括：</b>两支队伍融为一支，两套印章减为一套，两个窗口合为一个，两次执法并为一次执法。[A：海关总署 2018.4.20 / 4.27 现场报道] 风险管理法律依据也重建为《海关法》《生物安全法》《食品安全法》《国境卫生检疫法》《进出境动植物检疫法》《进出口商品检验法》《进出口关税条例》《海关稽查条例》等。[A]</div>
  </section>

  <!-- 12 -->
  <section class="sec" id="lines">
    <div class="sec-h"><span class="no">12</span><h2>把这段历史收成划界句</h2><span class="hint">十句话记住六条线</span></div>
    <div class="panel">
      <p>1. 海关最早不是监管部门，是政府的收银台。</p>
      <p>2. 国门每次改造，都是被"重复"逼出来的。</p>
      <p>3. 检验鉴定比"海关"这个名字早了几百年。</p>
      <p>4. 关税自主不是一条法令，是一整套国家能力的重建。</p>
      <p>5. HS 不是税率表，是商品的普通话。</p>
      <p>6. 前六位全球通用，后面几位才是各国口音。</p>
      <p>7. 编码统一不是技术洁癖，是能不能进别人关税体系的前提。</p>
      <p>8. 关税同盟不是取消海关，是把海关搬到同盟外沿。</p>
      <p>9. 单一窗口不是多做一个网站，是让企业只交一次材料。</p>
      <p>10. 关检合并不是并机构，是把两次执法并成一次。</p>
    </div>
  </section>

  <!-- 13 -->
  <section class="sec" id="source">
    <div class="sec-h"><span class="no">13</span><h2>来源与边界</h2><span class="hint">分级清单与待核实</span></div>
    <div class="srclist">
      <div class="src"><b>A 级 · 官方文件 / 原始规则</b><br>WCO《Conventions and Agreements》（CCC 公约 1950 签署 / 1952 生效、BDV 1953、目录公约 1959、HS 公约 1988、京都公约）｜WCO《Dubai Communiqué on Coordinated Border Management》(2013) 与 2017 海关—植保机构合作文件｜WTO《Customs Valuation Handbook》｜美国国会记录《Customs Night in the Port of New York》(1963) 与 U.S. CBP 官方史料｜中国海关总署《风雨兼程三千年》《海关红色档案故事》《为世界经贸发展贡献中国智慧》《改革开放 40 周年海关重大事件》《关于修改和废止部分规章决定的解读》(2018)、《出入境检验检疫以海关名义工作》(2018.4.20)、《新海关亮相》(2018.4.27)、风险管理司《中国海关风险管理概况》｜中国政府网同名规章解读</div>
      <div class="src"><b>B 级 · 权威机构解读</b><br>海关总署广东分署《近代海关》（李泰国、赫德、57 洋关）｜广州海关官网《历史沿革》｜中国海关博物馆展览解说｜中国社科院近代史所《1895—1936 年间中国关税制度与外贸状况的变化》｜中国贸促会内蒙古分会《RCEP 协定文本解读（四）》｜程虹/李元平《中国质检体制机制的历史沿革及内在规律》</div>
      <div class="src"><b>C 级 · 仅作线索</b><br>行业文章、百科条目与媒体转述（1949.11 商检处、1980/1982/1988 机构细节等）；正文引用处已标级别。</div>
    </div>
    <div class="note warn"><b>待核实（页面不写死）：</b>① 四海关设立 1684 还是 1685；② 美国首笔关税 774.41 还是 774.71 美元；③ HS 类章数各版本不同，本页只写"六位编码、200 多国采用"；④ WCO 名称启用 1994 还是 2000 后，按官方口径写 1994；⑤ CCC 成立 1952.11.4 生效 / 首次理事会 1953.1.26；⑥ 国定税则按"1928 年底颁布、1929 年初施行"叙述；⑦ 商检机构 1929 说未核到原始文件；⑧ 欧盟关税同盟 1958 起 / 1968 建成两种口径，本页只写 1958 起。</div>
    <div class="panel" style="margin-top:16px">
      <b>相关页面：</b>
      <a href="/scm/fulfill/incoterms/">贸易术语 · 风险与物权分层</a> ｜
      <a href="/scm/fulfill/incoterms/history/">贸易条款史 · 信任工程一百年</a> ｜
      <a href="/scm/fulfill/transport/">运输与装载 · 货怎么走</a> ｜
      <a href="/scm/fulfill/logistics/">物流网络 · 仓网与履约执行</a> ｜
      <a href="/scm/fulfill/packaging/">包装与单元化 · 货怎么装</a> ｜
      <a href="/scm/fulfill/dimension-chain/">尺寸链 · 箱型到整车</a> ｜
      <a href="/scm/">SCOR 主线树 · Fulfill 履约</a>
    </div>
  </section>

</main>
<footer>© Aegis Delve · 供应链管理 · 海关制度史</footer>
<a id="backhome" href="/" title="返回作品目录">← 目录</a>
<script src="/assets/scor-nav.js" data-page="fulfill-p6"></script>
</body></html>
'''

out = BASE / 'scm/fulfill/customs-history/index.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(make_head('海关的诞生与演变 — Aegis Delve',
                         'https://aegisdelve.com/scm/fulfill/customs-history/') + BODY,
               encoding='utf-8')
print('written:', out, out.stat().st_size, 'bytes')
