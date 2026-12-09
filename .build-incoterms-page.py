# -*- coding: utf-8 -*-
"""复用运输页 CSS 骨架，生成 /scm/fulfill/incoterms/ 贸易术语页。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')
tpl = (BASE / 'scm/fulfill/transport/index.html').read_text(encoding='utf-8')
style = tpl.split('<style>')[1].split('</style>')[0]

EXTRA_CSS = '''
.scroll-x{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:12px}
.scroll-x table{min-width:960px}
.scroll-x table.wide{min-width:1180px}
table.rt{width:100%;border-collapse:collapse;font-size:12.5px;background:var(--paper);border:1px solid var(--line);border-radius:12px;overflow:hidden}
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

NAV = ('<a href="#position">定位</a><a href="#all">11 术语</a><a href="#risk">风险定位</a>'
       '<a href="#title">物权</a><a href="#fca">FCA</a><a href="#myth">误区</a>'
       '<a href="#dgroup">D 组</a><a href="#customs">报关</a><a href="#usage">写法</a>'
       '<a href="#source">口径</a>')

MAIN_SVG = '''
<div class="scroll-x" style="margin-top:18px">
<svg viewBox="0 0 1200 460" width="1200" height="460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Incoterms 2020 四组术语的风险转移节点：E 组在工厂、FCA 组在货交承运人、FOB 组在装船、D 组在目的地；物权转移不在这张图上">
<rect width="1200" height="460" fill="#ffffff"/>
<text x="30" y="34" font-size="18" font-weight="600" fill="#183e3b">Incoterms 2020 · 风险在哪一跳转移</text>
<text x="30" y="58" font-size="12.5" fill="#647770">同一个货物流向，四组术语的风险转移点完全不同。注意：这张图上没有物权。</text>
<!-- 主轴 -->
<line x1="70" y1="330" x2="1140" y2="330" stroke="#88938a" stroke-width="1.5"/>
<g fill="#5f5e5a" font-size="11.5" text-anchor="middle">
<circle cx="70" cy="330" r="5" fill="#ffffff" stroke="#5f5e5a"/><text x="70" y="354">卖方工厂</text>
<circle cx="330" cy="330" r="5" fill="#ffffff" stroke="#5f5e5a"/><text x="330" y="354">承运人 / 装运港</text>
<circle cx="620" cy="330" r="5" fill="#ffffff" stroke="#5f5e5a"/><text x="620" y="354">主运输途中</text>
<circle cx="920" cy="330" r="5" fill="#ffffff" stroke="#5f5e5a"/><text x="920" y="354">指定目的地</text>
<circle cx="1140" cy="330" r="5" fill="#ffffff" stroke="#5f5e5a"/><text x="1140" y="354">进口清关</text>
</g>
<!-- EXW -->
<rect x="30" y="88" width="96" height="26" rx="6" fill="#f1efe8" stroke="#5f5e5a"/>
<text x="78" y="106" font-size="12" font-weight="600" fill="#5f5e5a" text-anchor="middle">EXW</text>
<line x1="78" y1="114" x2="78" y2="300" stroke="#5f5e5a" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="70" cy="302" r="7" fill="#5f5e5a"/>
<text x="150" y="112" font-size="11.5" fill="#5f5e5a">工厂交货，买方上车那一刻风险就走</text>
<!-- FCA CPT CIP -->
<rect x="30" y="146" width="96" height="26" rx="6" fill="#e1f5ee" stroke="#007d7b"/>
<text x="78" y="164" font-size="11.5" font-weight="600" fill="#044c45" text-anchor="middle">FCA/CPT/CIP</text>
<line x1="78" y1="172" x2="330" y2="300" stroke="#007d7b" stroke-width="1.8"/>
<circle cx="330" cy="302" r="7" fill="#007d7b"/>
<text x="350" y="170" font-size="11.5" fill="#044c45">货交第一承运人——不是装船</text>
<text x="350" y="188" font-size="11" fill="#307a72">CPT/CIP 卖方付运费，但风险仍在这一跳走</text>
<!-- FOB CFR CIF -->
<rect x="30" y="214" width="96" height="26" rx="6" fill="#faeeda" stroke="#854f0b"/>
<text x="78" y="232" font-size="11.5" font-weight="600" fill="#854f0b" text-anchor="middle">FOB/CFR/CIF</text>
<line x1="78" y1="240" x2="420" y2="300" stroke="#854f0b" stroke-width="1.8"/>
<circle cx="420" cy="302" r="7" fill="#854f0b"/>
<text x="440" y="238" font-size="11.5" fill="#854f0b">装上船（on board）——不是到目的港</text>
<text x="440" y="256" font-size="11" fill="#996b28">CIF 卖方付运费+保险到目的港，风险却在装运港就走</text>
<!-- D group -->
<rect x="30" y="272" width="96" height="26" rx="6" fill="#e6f1fb" stroke="#185fa5"/>
<text x="78" y="290" font-size="11.5" font-weight="600" fill="#154a7c" text-anchor="middle">DAP/DPU/DDP</text>
<line x1="126" y1="285" x2="930" y2="302" stroke="#185fa5" stroke-width="1.8"/>
<circle cx="920" cy="302" r="7" fill="#185fa5"/>
<text x="700" y="280" font-size="11.5" fill="#154a7c" text-anchor="middle">卖方一路扛到目的地</text>
<!-- 底部物权隔离带 -->
<rect x="30" y="386" width="1140" height="48" rx="8" fill="#faece7" stroke="#993c1d" stroke-dasharray="6 4"/>
<text x="50" y="406" font-size="12.5" font-weight="600" fill="#993c1d">物权/所有权不在这条轴上</text>
<text x="50" y="425" font-size="11.5" fill="#7d3a22">ICC 明确：Incoterms 不管所有权转移。货最后是谁的，看买卖合同与准据法，不看这三个字母。</text>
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
    <div class="kick">供应链 · Fulfill 履约 · 国际贸易条款</div>
    <h1>贸易术语：风险转移<em>不等于</em>物权转移</h1>
    <p class="sub">Incoterms® 2020 的十一个术语，讲的是同一件事的三本账：风险什么时候过界、费用和责任谁扛、货运到哪儿算交货。它明确<b>不管</b>第四件事——货到底是谁的。</p>
    <p class="sub">这一页按"权威口径 → 风险节点 → 物权边界 → 常见误区"的顺序写。所有带年份、带地名、带条号的口径都标了级别，不把行业解读当官方文件。</p>
  </div>

  <!-- 01 -->
  <section class="sec" id="position">
    <div class="sec-h"><span class="no">01</span><h2>定位 · 先把三本账分开</h2><span class="hint">混在一起，后面全是误区</span></div>
    <p class="lead">FCA 在货交承运人那一跳转移的是<b>风险</b>，不是<b>物权</b>。这不是文字游戏——两件事分别由两套规则约定，撞不到一块儿去。</p>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:130px">哪本账</th><th style="width:200px">问的是什么</th><th style="width:170px">谁管</th><th>怎么定</th></tr></thead>
      <tbody>
      <tr><td class="k">风险</td><td>货在路上坏了、丢了，算谁的</td><td>Incoterms 管</td><td>A2 定交货地点，A3 风险在该点从卖方转到买方</td></tr>
      <tr><td class="k">费用与责任</td><td>运费、保险、出口/进口清关谁办谁付</td><td>Incoterms 管</td><td>各术语 A3b/B3b、A4/B4 逐项分配</td></tr>
      <tr><td class="k">物权</td><td>这批货法律上到底是谁的</td><td><b>Incoterms 明确不管</b></td><td>买卖合同 + 合同适用的法律另行约定（如所有权保留条款）</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>FCA 转移的是风险，不是物权。这是两本账，不在同一层约定上。</div>
    <div class="tip"><b>ICC 官方原文（Intro to Incoterms® 2020，第 8 段）：</b>"Incoterms® rules do NOT deal with the transfer of property/title/ownership of the goods sold. These are matters for which the parties need to make specific provision in their contract of sale." —— 贸易规则不处理货物财产权/所有权/所有权的转移，这些由当事人在买卖合同里专门约定。</div>
    <div class="note"><b>还有一层：</b>ICC 同一份文件还讲明，Incoterms 本身不是买卖合同，只有被写进一份已经存在的合同才生效；它也不规定合同适用什么法律。把它当"万能合同条款"用，是最常见的误用。</div>
  </section>

  <!-- 02 -->
  <section class="sec" id="all">
    <div class="sec-h"><span class="no">02</span><h2>全表 · 十一个术语，四组</h2><span class="hint">E 走一步，F 交出去，C 付到底，D 送到家</span></div>
    <p class="lead">按 ICC 现行版本列全。注意"C 组"是唯一一组——<b>指定的目的地不是交货点</b>，这是后面所有 CIF 误区的源头。</p>
''' + MAIN_SVG + '''
    <div class="scroll-x"><table class="rt wide" style="margin-top:16px">
      <thead><tr><th style="width:52px">组</th><th style="width:72px">术语</th><th style="width:150px">适用运输</th><th style="width:190px">交货 / 风险转移点</th><th style="width:90px">主运费</th><th style="width:80px">保险</th><th>出口 / 进口清关</th></tr></thead>
      <tbody>
      <tr><td class="k" rowspan="1">E</td><td class="k">EXW</td><td>任何方式</td><td>卖方所在地，货交买方处置</td><td>买方</td><td>买方</td><td>买方 / 买方</td></tr>
      <tr><td class="k" rowspan="3">F</td><td class="k">FCA</td><td>任何方式（含多式联运）</td><td>货交第一承运人</td><td>买方</td><td>买方</td><td>卖方 / 买方</td></tr>
      <tr><td class="k">FAS</td><td>海运 / 内河</td><td>装运港货交船边</td><td>买方</td><td>买方</td><td>卖方 / 买方</td></tr>
      <tr><td class="k">FOB</td><td>海运 / 内河</td><td>装运港货物装上船</td><td>买方</td><td>买方</td><td>卖方 / 买方</td></tr>
      <tr><td class="k" rowspan="4">C</td><td class="k">CFR</td><td>海运 / 内河</td><td>装运港货物装上船</td><td>卖方</td><td>买方</td><td>卖方 / 买方</td></tr>
      <tr><td class="k">CIF</td><td>海运 / 内河</td><td>装运港货物装上船</td><td>卖方</td><td>卖方（最低险）</td><td>卖方 / 买方</td></tr>
      <tr><td class="k">CPT</td><td>任何方式（含多式联运）</td><td>货交第一承运人</td><td>卖方</td><td>买方</td><td>卖方 / 买方</td></tr>
      <tr><td class="k">CIP</td><td>任何方式（含多式联运）</td><td>货交第一承运人</td><td>卖方</td><td>卖方（一切险）</td><td>卖方 / 买方</td></tr>
      <tr><td class="k" rowspan="3">D</td><td class="k">DAP</td><td>任何方式</td><td>目的地，备妥卸货未卸</td><td>卖方</td><td>卖方</td><td>卖方 / 买方</td></tr>
      <tr><td class="k">DPU</td><td>任何方式</td><td>目的地卸货后交买方</td><td>卖方</td><td>卖方</td><td>卖方 / 买方</td></tr>
      <tr><td class="k">DDP</td><td>任何方式</td><td>目的地，备妥卸货未卸</td><td>卖方</td><td>卖方</td><td>卖方 / <b>卖方</b></td></tr>
      </tbody></table></div>
    <div class="note"><b>2020 版两个变化值得单记：</b>① DAT 改为 DPU，且指定地点不必是运输终端；② CIP 的默认保险从最低险提高到一切险（ICC(A) 或同等），CIF 仍维持最低险（ICC(C)）——同为"卖方投保"，保障水位不一样。</div>
  </section>

  <!-- 03 -->
  <section class="sec" id="risk">
    <div class="sec-h"><span class="no">03</span><h2>风险 · ICC 用 A2 / A3 两步定位</h2><span class="hint">条款里的地名，到底定的是什么</span></div>
    <p class="lead">ICC 的办法很机械：每个术语的 A2 先写出"交货地点"，A3 就把风险转移点挂在这个地点上。所以术语后面那个地名，才是真正决定风险归谁的东西。</p>
    <div class="g2">
      <div class="icard"><div class="tag">A2 → 交货地点</div><h3>地点写在哪，风险过界就在哪</h3><p>除 C 组外，术语后跟的地名就是交货点：<b>EXW 和 FCA（卖方场所）离卖方最近</b>，DAP/DPU/DDP 离买方最近。</p></div>
      <div class="icard"><div class="tag">A3 → 风险转移</div><h3>过了这个点，丢了坏了算买方</h3><p>ICC 原文第 19 段：A2 的交货地点标志着 A3 下风险从卖方转给买方；此后发生的灭失或损坏，买方不能再向卖方索赔。</p></div>
    </div>
    <div class="tip"><b>C 组的例外（ICC 第 12 段）：</b>在 C 组里，地名标的是<b>卖方必须把货运到的目的地</b>，不是交货点。"CIF Shanghai"里 Shanghai 只是运费和保险买到的地方，风险早在装运港装船时就转走了。</div>
    <div class="quote"><small>划界句</small>CIF 里的那个地名管的是运费，不是风险。付到目的地，不等于担到目的地。</div>
    <div class="note"><b>命名要具体：</b>ICC 反复强调地名越具体越好。只写"DAP 纽约"而不写具体仓库/堆场，货在港口等清关时到底算不算交货，就会扯皮——没约具体交货点，卖方有权选一个最适合他的点。</div>
  </section>

  <!-- 04 -->
  <section class="sec" id="title">
    <div class="sec-h"><span class="no">04</span><h2>物权 · Incoterms 不说，谁在说</h2><span class="hint">这是你上次那个问题的根</span></div>
    <p class="lead">"货交承运人之后风险就转了，那货是不是已经归买方了？"——不是。风险转移和所有权转移是两条独立的线，前者归贸易规则，后者归买卖合同和它适用的法律。</p>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:180px">规则层</th><th style="width:250px">管什么</th><th>依据</th></tr></thead>
      <tbody>
      <tr><td class="k">Incoterms® 2020</td><td>交货、风险、费用、责任</td><td>ICC 规则；第 8 段明确不涉及所有权/财产权</td></tr>
      <tr><td class="k">CISG</td><td>国际货物买卖合同的成立与履行</td><td>《联合国国际货物销售合同公约》第 4 条把所有权问题排除在适用范围之外</td></tr>
      <tr><td class="k">合同准据法（如中国法）</td><td>所有权何时、如何转移</td><td>《民法典》第 224 条：动产物权自交付时发生效力，法律另有规定除外</td></tr>
      <tr><td class="k">买卖合同特别约定</td><td>可以另定转移时点</td><td>如所有权保留（retention of title）：货款付清前所有权仍归卖方，与选 FCA 还是 CIF 无关</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>Incoterms 说"货交到了谁手上"，法律说"货到底是谁的"。中间隔着一整个买卖合同。</div>
    <div class="note warn"><b>一个容易绕进去的点：</b>《民法典》里的"交付"是物权法概念，Incoterms 里的"delivery"是贸易术语的交货点，两者不是同一个词在同一层使用。第 224 条管物权变动，第 604 条另管风险负担（交付前出卖人、交付后买受人，法律另有规定或约定除外）——这两条本身就分开了，别拿 Incoterms 的交货点去直接套物权转移。</div>
  </section>

  <!-- 05 -->
  <section class="sec" id="fca">
    <div class="sec-h"><span class="no">05</span><h2>FCA · 那一跳到底跳了什么</h2><span class="hint">集装箱和多式联运最该用的术语</span></div>
    <p class="lead">FCA（Free Carrier，货交承运人）适用于任何运输方式。它的交货分两种情形，风险转移点都落在"货交第一承运人"，跟船没关系。</p>
    <div class="two">
      <div class="icard"><div class="tag">情形 A · 指定地点 = 卖方场所</div><h3>装上车才算交完</h3><p>货物装上买方指定的承运人（或买方指定的其他人）提供的运输工具时完成交货。此时<b>卖方负责装货</b>。</p></div>
      <div class="icard"><div class="tag">情形 B · 指定地点 = 其他地点</div><h3>不卸货，置于承运人处置</h3><p>货物在卖方运输工具上、尚未卸货、已备妥卸载并交到承运人或指定方处置时完成交货。<b>卖方通常不负责卸货</b>。</p></div>
    </div>
    <div class="tip"><b>2020 版针对性修改：</b>允许买卖双方约定，由买方指示承运人在装货后向卖方签发带"已装船"批注的提单，解决信用证结算下 FCA 卖方拿不到已装船提单的痛点。<b>但风险转移点没变</b>——仍是货交承运人，不是装船。</div>
    <div class="note warn"><b>为什么集装箱别用 FOB：</b>集装箱货在堆场就交给承运人，之后才进港装船。用 FOB 的话，从堆场交接到装船这段时间风险还在卖方，可卖方已经管不着箱子了——风险和控制权脱节。ICC 明确建议集装箱及多式联运用 FCA / CPT / CIP 替代 FOB / CFR / CIF。</div>
    <div class="quote"><small>划界句</small>FCA 那一跳，跳的是风险，不是所有权。跳完货归谁，看合同，不看这三个字母。</div>
  </section>

  <!-- 06 -->
  <section class="sec" id="myth">
    <div class="sec-h"><span class="no">06</span><h2>误区清算 · 九条最常见的错</h2><span class="hint">按"为什么错"而不是"记结论"来写</span></div>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:230px">常见说法</th><th>为什么不对</th></tr></thead>
      <tbody>
      <tr><td class="k">货交承运人/装船了，所有权就转移了</td><td>ICC 第 8 段明确不管所有权；归买卖合同和准据法管。</td></tr>
      <tr><td class="k">CIF、CFR 是"送到目的港"的价</td><td>卖方只是付运费（CIF 另加保险）到目的港；风险在装运港装船时就转了。</td></tr>
      <tr><td class="k">空运、集装箱货用 FOB 就行</td><td>FOB 只适用海运/内河。空运和集装箱用 FCA；ICC 建议多式联运用 FCA/CPT/CIP。</td></tr>
      <tr><td class="k">合同写"FOB"、"DDP"就够了</td><td>不完整。地名决定交货与风险点，必须写全，如 FOB Shanghai Incoterms® 2020。</td></tr>
      <tr><td class="k">FCA 能拿已装船提单，所以风险改到装船时转</td><td>2020 版只是加了提单机制，风险仍在货交承运人时转移。</td></tr>
      <tr><td class="k">CIP 和 CIF 都是卖方投保，保障一样</td><td>2020 版 CIP 默认一切险（ICC(A)），CIF 默认最低险（ICC(C)）。</td></tr>
      <tr><td class="k">DDP 就是卖方把货送到门口</td><td>DDP 还要卖方办进口清关、缴关税税费，承担最大责任；没进口资质会卡在港口。</td></tr>
      <tr><td class="k">报关单"成交方式"就是 Incoterms</td><td>海关成交方式代码表是报关填报口径，与 11 个 Incoterms 术语不是一一对应；别混用。</td></tr>
      <tr><td class="k">Incoterms 是国际法，合同不写也适用</td><td>它不是法律，是惯例。必须在合同里明确引用（最好带版本年份）才成为合同一部分。</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>术语只回答"货交到哪、风险过哪条线"，它不回答"货归谁"。</div>
  </section>

  <!-- 07 -->
  <section class="sec" id="dgroup">
    <div class="sec-h"><span class="no">07</span><h2>D 组 · 责任最大不等于风险最晚</h2><span class="hint">DAP / DPU / DDP 差在哪一步</span></div>
    <div class="g3">
      <div class="icard"><div class="tag">DAP</div><h3>送到，不卸</h3><p>卖方扛到指定目的地，货物置于买方处置、<b>备妥卸货</b>时风险转移。卸货由买方负责。</p></div>
      <div class="icard"><div class="tag">DPU</div><h3>送到，且卸</h3><p>Incoterms 2020 里<b>唯一要求卖方卸货</b>的术语（取代 DAT）。卸下并交买方处置时风险转移。</p></div>
      <div class="icard"><div class="tag">DDP</div><h3>送到，包清关税</h3><p>在 DAP 基础上，卖方还要办进口清关、缴关税税费。卖方义务最大，卖不动时风险也最集中。</p></div>
    </div>
    <div class="note warn"><b>DDP 的实务坑：</b>卖方没有进口国资质、无法合法清关时，货可能滞港产生高额滞期费甚至被海关处置，这部分损失按规则落在卖方。做 DDP 报价前先确认谁能作为进口方、VAT 文件开给谁。</div>
    <div class="quote"><small>划界句</small>D 组不是"送到家门口"四个字，是"谁把最后一公里和海关那道门扛下来"。</div>
  </section>

  <!-- 08 -->
  <section class="sec" id="customs">
    <div class="sec-h"><span class="no">08</span><h2>报关 · 成交方式不是贸易术语</h2><span class="hint">供应链实操里最容易混的一张表</span></div>
    <p class="lead">海关报关单的"成交方式"按《中华人民共和国海关进出口货物报关单填制规范》填代码，代码表是海关口径；Incoterms 是 ICC 的贸易惯例。两者有关联，但不是一套东西。</p>
    <div class="two">
      <div class="icard"><div class="tag">报关单</div><h3>成交方式代码表</h3><p>按报关单填制规范选填成交方式代码，并按规则填"运费""保费"栏。成交价格含运费/保费的才填对应栏。</p></div>
      <div class="icard"><div class="tag">出口退税</div><h3>以 FOB 价为基础</h3><p>货物出口后申请退税，计税基础按 FOB 价格口径换算——这与合同选的是 CIF 还是 DDP 不是一回事，别直接拿合同总价去算。</p></div>
    </div>
    <div class="note"><b>口径提醒：</b>海关成交方式代码表会随规范更新，具体代码与填制要求以现行海关公告为准；这一节只讲"两套口径不能互相替代"这件事，不列代码明细，避免给你一个会过期的表。</div>
  </section>

  <!-- 09 -->
  <section class="sec" id="usage">
    <div class="sec-h"><span class="no">09</span><h2>写法 · 三个字母后面还得有两样东西</h2><span class="hint">名字、年份、具体地点</span></div>
    <div class="panel">
      <p><b>正确写法：</b>FCA Shanghai Incoterms® 2020 ｜ CIF Los Angeles Incoterms® 2020 ｜ DAP No. 123, ABC Street, Importland Incoterms® 2020。</p>
      <p><b>三件事缺一不可：</b>① 术语三个字母；② 具体地名（越具体越好，写到码头、仓库、街道门牌）；③ 版本年份——不写年份，将来法官或仲裁员不知道适用哪一版。</p>
      <p><b>术语没覆盖的，合同自己写：</b>所有权转移时点、付款条件、违约与争议解决、保险的具体险别与金额。ICC 明说这些不在 Incoterms 里。</p>
    </div>
    <div class="tip"><b>引用不必带 ® 符号：</b>ICC 明确，在合同里写 Incoterms 2020 时不需要打商标符号；但写清版本年份是必要的。</div>
  </section>

  <!-- 10 -->
  <section class="sec" id="source">
    <div class="sec-h"><span class="no">10</span><h2>来源与边界</h2><span class="hint">ICC 原文与国内解读分级</span></div>
    <div class="srclist">
      <div class="src"><b>A 级 · 官方 / 原始规则</b><br>ICC Switzerland, <i>Introduction to Incoterms® 2020</i>（第 8/9/12/17/19 段：不涉及所有权、合同的 incorporation、C 组地名、A2/A3 风险定位）｜ICC <i>Incoterms® 2020</i> 规则正文｜中国国际经济贸易仲裁委员会（CIETAC）《国际贸易术语解释通则2020》十一术语对照表｜《中华人民共和国民法典》第 224、604 条｜《联合国国际货物销售合同公约》(CISG) 第 4 条</div>
      <div class="src"><b>B 级 · 权威机构解读</b><br>道可特律师事务所《国际贸易的基石与暗礁——Incoterms 2020 风险转移节点与法律适用争议》（FCA 已装船提单、CIP 保险升级、D 组目的地争议）｜中国贸促会泰安/浙江/宁夏分会贸易术语详解（FCA 交货两情形、报关单成交方式）｜17TRACK、Conveyco、Cambridge China Bridge 的 Incoterms 2020 实务解读</div>
      <div class="src"><b>C 级 · 仅作线索，未入正文</b><br>"CIF 风险越过船舷转移"属 2000 版及更早的旧表述，本页统一用 2020 口径"装上船（on board）"——不写"船舷"。</div>
    </div>
    <div class="note warn"><b>待核实：</b>海关成交方式代码表现行版本的具体代码对照｜CISG 中文作准文本中所有权条款的翻译措辞｜ICC 官方对"交付"与各国物权法交付概念关系的具体说明。</div>
    <div class="panel" style="margin-top:16px">
      <b>接站内：</b>
      <a href="/scm/fulfill/transport/">运输与装载 · 货怎么走</a> ｜
      <a href="/scm/fulfill/logistics/">物流网络 · 仓网与履约执行</a> ｜
      <a href="/scm/fulfill/packaging/">包装与单元化 · 货怎么装</a> ｜
      <a href="/scm/fulfill/dimension-chain/">尺寸链 · 箱型到整车</a> ｜
      <a href="/scm/">SCOR 主线树 · Fulfill 履约</a>
    </div>
  </section>

</main>
<footer>© Aegis Delve · 供应链管理 · 国际贸易条款</footer>
<script src="/assets/scor-nav.js" data-page="fulfill-p5"></script>
</body></html>
'''

out = BASE / 'scm/fulfill/incoterms/index.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(make_head('贸易术语 · 风险转移不等于物权转移 — Aegis Delve',
                         'https://aegisdelve.com/scm/fulfill/incoterms/') + BODY,
               encoding='utf-8')
print('written:', out, out.stat().st_size, 'bytes')
