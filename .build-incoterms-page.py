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
table.rt{width:100%;border-collapse:collapse;font-size:12.5px;background:var(--paper);border:1px solid var(--line);border-radius:12px;overflow:hidden;-webkit-text-size-adjust:100%;text-size-adjust:100%}
table.rt th,table.rt td{font-size:12.5px;-webkit-text-size-adjust:100%;text-size-adjust:100%}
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
@media(max-width:760px){.two{grid-template-columns:1fr}.trinav{grid-template-columns:1fr}}
'''

def make_head(title, canon):
    return ('<!doctype html><html lang="zh-CN" data-content-ver="1.0"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            f'<title>{title}</title><link rel="canonical" href="{canon}">'
            '<style>' + style + EXTRA_CSS + '</style></head>\n')

NAV = ('<a href="#position">定位</a><a href="#all">11 术语</a><a href="#risk">风险定位</a>'
       '<a href="#title">物权</a><a href="#fca">FCA</a><a href="#myth">误区</a>'
       '<a href="#dgroup">D 组</a><a href="#insurance">保险</a><a href="#lc">信用证</a>'
       '<a href="#docs">单据货权</a><a href="#clearance">清关两端</a><a href="#cost">费用账</a>'
       '<a href="#customs">报关</a><a href="#usage">写法</a><a href="#source">口径</a>'
       '<a href="/scm/fulfill/incoterms/history/">历史 ↗</a>')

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
    <p class="sub">这一页按"权威口径 → 风险节点 → 物权边界 → 保险/信用证/单据 → 清关与费用 → 常见误区"的顺序写。所有带年份、带地名、带条号的口径都标了级别，不把行业解读当官方文件。</p>
    <div class="trinav">
      <a class="on" href="/scm/fulfill/incoterms/"><span class="t">01 · 规则层</span><span class="n">贸易术语主页面</span><span class="d">风险 / 费用 / 物权三本账 · 当前页</span></a>
      <a href="/scm/fulfill/incoterms/history/"><span class="t">02 · 来路层</span><span class="n">贸易条款史</span><span class="d">一张纸、一船货，一百年的信任工程</span></a>
      <a href="/scm/fulfill/customs-history/"><span class="t">03 · 国门层</span><span class="n">海关制度史</span><span class="d">一道门三次扩容：收税 → 管货 → 守门</span></a>
    </div>
    <div class="tip"><b>想知道这些规则是怎么来的？</b><a href="/scm/fulfill/incoterms/history/">贸易条款史 · 一张纸、一船货，一百年的信任工程 →</a> 从 1390 年提单、1927 年香草荚案讲到 1956 年集装箱和 2020 年 FCA 补丁，每个节点背后都有一件真实的事。</div>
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

  <!-- 08 保险 -->
  <section class="sec" id="insurance">
    <div class="sec-h"><span class="no">08</span><h2>保险 · 谁买、保什么、保多少</h2><span class="hint">十一个术语里，只有两个带投保义务</span></div>
    <p class="lead">先破一个最常见的想当然：不是所有术语都要求买保险。十一个术语里，只有 <b>CIF 和 CIP</b> 强制卖方投保，其余九个版本都不带投保义务——想要保障，自己买。</p>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:120px">术语</th><th style="width:130px">卖方有投保义务？</th><th style="width:180px">最低险别</th><th>谁索赔</th></tr></thead>
      <tbody>
      <tr><td class="k">CIF</td><td>有</td><td>协会货物条款 ICC(C) 或同等（2020 版未提高）</td><td>风险装船时已转买方，买方拿保单索赔</td></tr>
      <tr><td class="k">CIP</td><td>有</td><td><b>ICC(A) 一切险</b>（2020 版从最低险大幅提高）</td><td>风险货交承运人时已转，买方索赔</td></tr>
      <tr><td class="k">其余九个</td><td>无</td><td>无强制险别</td><td>谁投保谁索赔；FOB/CFR/FCA/CPT 下买方需自行安排</td></tr>
      </tbody></table></div>
    <div class="two" style="margin-top:12px">
      <div class="icard"><div class="tag">110% 规则</div><h3>保额不低于合同价的 110%</h3><p>多出的 10% 覆盖买方预期利润、开证与融资成本。Incoterms 2020 与 UCP 600 第 28 条口径一致：信用证没写明投保金额时，至少按 CIF/CIP 价的 110% 投保。</p></div>
      <div class="icard"><div class="tag">保费怎么算</div><h3>保费 = 保额 × 费率</h3><p>例：CIF 货值 5 万美元，ICC(A) 示例费率 0.15% → 保额 55,000，保费 <b>82.5 美元</b>。只有 CFR 价时先反推：CIF = CFR ÷ (1 − 1.1 × 费率)。</p></div>
    </div>
    <div class="quote"><small>划界句</small>CIF 是卖方买保险、买方拿保单索赔——付钱的和索赔的不是同一个人。条款只保证"买了最低险"，不保证"赔得够"。</div>
    <div class="note warn"><b>别把"一切险"当万能：</b>ICC(A) 不保战争与罢工（需另附战争险、罢工险），也不保包装不良、正常损耗、货物固有缺陷、延迟交货和市场跌价。真实案例：按 CIF 只投了 ICC(C) 的玻璃制品出现破碎，破碎属 A 险范围，C 险不赔，买方只能自己吞。</div>
    <div class="note"><b>FOB 卖方也别裸奔：</b>海运段风险在装船后转买方，但装船前从工厂到码头的拖车、仓库阶段风险还在卖方，买方保单通常赔不到。这段要单独投内陆运输险或装船前风险。</div>
  </section>

  <!-- 09 信用证 -->
  <section class="sec" id="lc">
    <div class="sec-h"><span class="no">09</span><h2>信用证 · 贸易术语和 UCP 600 各管一段</h2><span class="hint">一套是买卖双方的义务，一套是银行审单的规则</span></div>
    <p class="lead">很多争议来自把两套规则混着用：<b>Incoterms 定谁投保、谁租船、谁报关</b>；<b>UCP 600 定单据长什么样银行才肯收</b>。银行审的是单，不是货。</p>
    <div class="g2">
      <div class="icard"><div class="tag">UCP 600 · 第 28 条</div><h3>保险单据怎么才合格</h3><p>须由保险公司、承保人或其具名代理出具并签署（保险经纪的暂保单不收）；日期不得晚于发运日；币种与信用证一致；保额未规定时至少 CIF/CIP 的 110%；风险区间要覆盖从接管地/发运地到卸货地/最终目的地。</p></div>
      <div class="icard"><div class="tag">UCP 600 · 第 20 / 27 条</div><h3>提单要"清洁 + 已装船"</h3><p>海运提单须有承运人签署、装船批注与日期、装卸港、全套正本；"清洁"指单据上没有明确宣称货物或包装有缺陷的批注——"清洁"二字不必真写出来。</p></div>
    </div>
    <div class="scroll-x"><table class="rt wide" style="margin-top:12px">
      <thead><tr><th style="width:150px">常见单据</th><th style="width:110px">UCP 600</th><th>和贸易术语的关系</th></tr></thead>
      <tbody>
      <tr><td class="k">商业发票</td><td>第 18 条</td><td>货描须与信用证一致；金额不超信用证</td></tr>
      <tr><td class="k">运输单据</td><td>第 20 条等</td><td>CIF/CFR 要已装船提单；FCA 可用 2020 新增的已装船批注机制</td></tr>
      <tr><td class="k">保险单据</td><td>第 28 条</td><td>只有 CIF/CIP 下卖方有义务提供——术语直接决定单据清单</td></tr>
      <tr><td class="k">原产地证 / 装箱单 / 检验证</td><td>按信用证规定</td><td>影响关税待遇与清关，不属于 Incoterms</td></tr>
      </tbody></table></div>
    <div class="tip"><b>FCA 与信用证的衔接：</b>信用证业务常要"已装船提单"，而 FCA 在堆场就交货，卖方拿不到。Incoterms 2020 允许双方约定由买方指示承运人在装船后给卖方签发带"已装船"批注的提单——解决单据问题，风险点仍在货交承运人时。</div>
    <div class="quote"><small>划界句</small>信用证看的是单据对不对，不是货好不好。Incoterms 定谁去办保险，UCP 600 定保单长什么样银行才收得下。</div>
    <div class="note warn"><b>不符点：</b>银行有 5 个银行工作日审单；发现不符点须一次性列全并声明拒付/持有/退单（第 16 条）。不符点不取消买卖，但买方有权不接受——改单的成本和延误通常落在卖方。</div>
  </section>

  <!-- 10 单据与货权 -->
  <section class="sec" id="docs">
    <div class="sec-h"><span class="no">10</span><h2>单据与货权 · 提单到底控的是什么</h2><span class="hint">接第 04 节：物权那道题的另一半</span></div>
    <p class="lead">第 04 节讲清了"所有权归买卖合同和准据法管"。那为什么外贸里又说"提单是物权凭证"？因为提单控制的是<b>提货权</b>——谁能到码头把货提走，和货法律上归谁，是两件事。</p>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:150px">单据</th><th style="width:150px">是物权凭证？</th><th style="width:130px">能否转让</th><th>凭什么提货</th></tr></thead>
      <tbody>
      <tr><td class="k">海运提单 B/L</td><td><b>是</b>（可转让的指示提单）</td><td>可背书转让</td><td>凭正本提单，一套三份，提一份其余失效</td></tr>
      <tr><td class="k">海运单 Sea Waybill</td><td>不是</td><td>不可转让</td><td>收货人凭身份证明</td></tr>
      <tr><td class="k">空运单 AWB</td><td>不是</td><td>不可转让</td><td>收货人凭身份证明</td></tr>
      <tr><td class="k">铁路 / 公路运单</td><td>不是</td><td>不可转让</td><td>凭到货通知与身份证明</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>提单不是所有权证，是提货控制权。它决定谁能把货提走，不决定货法律上归谁——前者看单据，后者看合同。</div>
    <div class="note"><b>这解释了一个老问题：</b>为什么卖方迟迟不放正本提单能卡住买方？因为买方即使已经付了款、合同上货已归他，拿不到正本提单也提不了货。控制权与所有权可以分离，这正是贸易融资能做货押的原因。</div>
    <div class="note warn"><b>口径提醒：</b>2025 年联合国通过了《可转让货物单证公约》，试图把提单式的可转让功能推广到所有运输方式；该公约的生效与适用状态以联合国官方文本为准，本页仅作线索，不作现行规则写。</div>
  </section>

  <!-- 11 清关两端 -->
  <section class="sec" id="clearance">
    <div class="sec-h"><span class="no">11</span><h2>清关 · 发运地和目的地，谁负责</h2><span class="hint">十一个术语其实只有三种分配</span></div>
    <p class="lead">清关这件事拆成两端看，规律很干净：<b>出口清关</b>只有 EXW 归买方，其余十个归卖方；<b>进口清关</b>只有 DDP 归卖方，其余十个归买方。两句就能记住。</p>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:160px">术语</th><th style="width:180px">出口清关（发运地）</th><th style="width:180px">进口清关（目的地）</th><th>关税税费</th></tr></thead>
      <tbody>
      <tr><td class="k">EXW</td><td>买方</td><td>买方</td><td>买方</td></tr>
      <tr><td class="k">FCA / FAS / FOB / CFR / CIF / CPT / CIP</td><td>卖方</td><td>买方</td><td>买方</td></tr>
      <tr><td class="k">DAP / DPU</td><td>卖方</td><td>买方</td><td>买方</td></tr>
      <tr><td class="k">DDP</td><td>卖方</td><td><b>卖方</b></td><td><b>卖方</b></td></tr>
      </tbody></table></div>
    <div class="two" style="margin-top:12px">
      <div class="icard"><div class="tag">DDP 的硬约束</div><h3>合同不能指定海关认谁</h3><p>ICC 2025 年《Using Incoterms® 2020 to Manage Tariff Risk》讲得很直白：Incoterms 不改变税率、不改海关程序，只在买卖双方之间分配"谁承担关税成本"。谁有资格作为进口人、谁能抵扣进口 VAT，由目的国法律说了算。</p></div>
      <div class="icard"><div class="tag">过境</div><h3>第三国过境也算进去</h3><p>需要时从他国过境的手续与费用，按各术语 A6/B6 分摊；D 组卖方扛到目的地，过境段通常也在卖方账上。做中欧班列或多段联运时尤其要写清。</p></div>
    </div>
    <div class="quote"><small>划界句</small>Incoterms 决定谁付关税，不决定海关认谁当进口人。合同的分配管不到海关的门槛。</div>
    <div class="note warn"><b>DDP 报价前先问三句：</b>谁能作为进口方申报？VAT 文件开给谁？卖方在目的国有没有税务注册？答不上来就别报 DDP——货卡在港口产生的滞期费和处置损失，按规则全在卖方。</div>
  </section>

  <!-- 12 费用账 -->
  <section class="sec" id="cost">
    <div class="sec-h"><span class="no">12</span><h2>费用账 · 一票货的成本怎么拆</h2><span class="hint">风险点和费用点，经常不在同一处</span></div>
    <p class="lead">C 组是费用与风险分离的典型：CIF 卖方付到目的港的运费和保险，风险却在装运港装船时就转了。报价时把每一行费用放到术语里对一遍，才不会漏算或重复算。</p>
    <div class="scroll-x"><table class="rt wide">
      <thead><tr><th style="width:160px">费用项</th><th style="width:150px">FOB</th><th style="width:150px">CIF</th><th>DDP</th></tr></thead>
      <tbody>
      <tr><td class="k">出口报关 / 商检</td><td>卖方</td><td>卖方</td><td>卖方</td></tr>
      <tr><td class="k">起运港 THC</td><td>卖方</td><td>卖方</td><td>卖方</td></tr>
      <tr><td class="k">海运主运费</td><td>买方</td><td>卖方</td><td>卖方</td></tr>
      <tr><td class="k">运输保险</td><td>买方自办</td><td>卖方（最低险）</td><td>无强制义务</td></tr>
      <tr><td class="k">目的港 THC / 文件费</td><td>买方</td><td>买方</td><td>卖方</td></tr>
      <tr><td class="k">进口清关 / 关税税费</td><td>买方</td><td>买方</td><td>卖方</td></tr>
      <tr><td class="k">滞箱 / 滞港费</td><td>买方</td><td>买方</td><td>卖方控提柜时归卖方</td></tr>
      </tbody></table></div>
    <div class="quote"><small>划界句</small>报价单上每一行费用，都要问一句"这个术语下该谁付"。承运人按运输单据上的名字收费，不会替你读买卖合同。</div>
    <div class="two" style="margin-top:12px">
      <div class="icard"><div class="tag">两个算式</div><h3>保费与 CIF 反推</h3><p>保费 = CIF 货值 × 1.1 × 费率。只有 CFR 价时：<b>CIF = CFR ÷ (1 − 1.1 × 费率)</b>。费率按货物、包装、航线、免赔额由保险公司报，不是固定数。</p></div>
      <div class="icard"><div class="tag">完税价格</div><h3>运费保费可能要计入</h3><p>进口完税价格通常以成交价为基础，运抵输入口岸的运费、装卸搬运费、保险费、买方负担的佣金手续费、包装费、权利金等可能需计入。具体加成项以进口地海关现行规定为准。</p></div>
    </div>
    <div class="note warn"><b>最常见的重复计算：</b>报价 B 把运费含进总价（1,100 美元）后，采购又在估算时另加 100 美元运费——同一笔运费算了两遍。拿报价做比较前，先确认它已经包含了哪些费用段。</div>
    <div class="note"><b>口径声明：</b>本节的 THC、滞期费归属是行业通行做法，不是 Incoterms 逐项写明的条文；合同可另行约定且约定优先。具体费率、税则与完税价格规则以承运人和进口地海关为准。</div>
  </section>

  <!-- 13 -->
  <section class="sec" id="customs">
    <div class="sec-h"><span class="no">13</span><h2>报关 · 成交方式不是贸易术语</h2><span class="hint">供应链实操里最容易混的一张表</span></div>
    <p class="lead">海关报关单的"成交方式"按《中华人民共和国海关进出口货物报关单填制规范》填代码，代码表是海关口径；Incoterms 是 ICC 的贸易惯例。两者有关联，但不是一套东西。</p>
    <div class="two">
      <div class="icard"><div class="tag">报关单</div><h3>成交方式代码表</h3><p>按报关单填制规范选填成交方式代码，并按规则填"运费""保费"栏。成交价格含运费/保费的才填对应栏。</p></div>
      <div class="icard"><div class="tag">出口退税</div><h3>以 FOB 价为基础</h3><p>货物出口后申请退税，计税基础按 FOB 价格口径换算——这与合同选的是 CIF 还是 DDP 不是一回事，别直接拿合同总价去算。</p></div>
    </div>
    <div class="note"><b>口径提醒：</b>海关成交方式代码表会随规范更新，具体代码与填制要求以现行海关公告为准；这一节只讲"两套口径不能互相替代"这件事，不列代码明细，避免给你一个会过期的表。</div>
  </section>

  <!-- 09 -->
  <section class="sec" id="usage">
    <div class="sec-h"><span class="no">14</span><h2>写法 · 三个字母后面还得有两样东西</h2><span class="hint">名字、年份、具体地点</span></div>
    <div class="panel">
      <p><b>正确写法：</b>FCA Shanghai Incoterms® 2020 ｜ CIF Los Angeles Incoterms® 2020 ｜ DAP No. 123, ABC Street, Importland Incoterms® 2020。</p>
      <p><b>三件事缺一不可：</b>① 术语三个字母；② 具体地名（越具体越好，写到码头、仓库、街道门牌）；③ 版本年份——不写年份，将来法官或仲裁员不知道适用哪一版。</p>
      <p><b>术语没覆盖的，合同自己写：</b>所有权转移时点、付款条件、违约与争议解决、保险的具体险别与金额。ICC 明说这些不在 Incoterms 里。</p>
    </div>
    <div class="tip"><b>引用不必带 ® 符号：</b>ICC 明确，在合同里写 Incoterms 2020 时不需要打商标符号；但写清版本年份是必要的。</div>
  </section>

  <!-- 10 -->
  <section class="sec" id="source">
    <div class="sec-h"><span class="no">15</span><h2>来源与边界</h2><span class="hint">ICC 原文与国内解读分级</span></div>
    <div class="srclist">
      <div class="src"><b>A 级 · 官方 / 原始规则</b><br>ICC Switzerland, <i>Introduction to Incoterms® 2020</i>（第 8/9/12/17/19 段：不涉及所有权、合同的 incorporation、C 组地名、A2/A3 风险定位）｜ICC <i>Incoterms® 2020</i> 规则正文｜ICC <i>Using the Incoterms® 2020 Rules to Manage Tariff Risk in International Trade</i>（2025-04：规则不改税率与海关程序，只分配关税成本）｜ICC <i>Uniform Rules for a Documentary Credit (UCP 600)</i> 第 18/20/27/28 条｜Institute Cargo Clauses (A)/(C) 2009｜CIETAC《国际贸易术语解释通则2020》十一术语对照表与《ICC 跟单信用证统一惯例 UCP600》中文本｜《中华人民共和国民法典》第 224、604 条｜CISG 第 4 条</div>
      <div class="src"><b>B 级 · 权威机构解读</b><br>中国海关《Incoterms2020 有关卖方保险义务的最新规定与案例解析》（CIF 最低险别、110% 投保案例）｜中国台湾地区关务署进口完税价格应加费用说明（运费、保费、佣金、包装费、权利金计入）｜道可特律师事务所（风险转移争议、DAP/DDP 选用）｜中国贸促会泰安/浙江/宁夏分会贸易术语详解｜17TRACK、Conveyco、Cambridge China Bridge、Traqo 的 Incoterms 2020 实务解读</div>
      <div class="src"><b>C 级 · 仅作线索，未入正文</b><br>"CIF 风险越过船舷转移"属 2000 版及更早的旧表述，本页统一用 2020 口径"装上船（on board）"——不写"船舷"。</div>
    </div>
    <div class="note warn"><b>待核实：</b>海关成交方式代码表现行版本的具体代码对照｜CISG 中文作准文本中所有权条款的翻译措辞｜ICC 官方对"交付"与各国物权法交付概念关系的具体说明｜《联合国可转让货物单证公约》的生效与缔约状态｜各国进口 VAT 抵扣主体与 DDP 税务注册要求的国别差异。</div>
    <div class="panel" style="margin-top:16px">
      <b>相关页面：</b>
      <p><a href="/scm/fulfill/incoterms/history/">贸易条款史 · 条款是怎么长出来的</a> —— 本页讲规则现在怎么分，那页讲这些规则为什么长成这样。</p>
      <p><a href="/scm/fulfill/payment/">付款方式与信用证 · 谁替谁担保</a> —— 本页划的是货的责任，那页划的是钱的信用；两本账分开看。</p>
      <p><a href="/scm/fulfill/customs-history/">海关制度史 · 一道门三次扩容</a> —— 本页说清哪些费用该谁出，那页说清国门凭什么收税放行。</p>
      <p><a href="/scm/fulfill/transport/">运输与装载 · 货怎么走</a> —— 本页定责任边界，那页讲货实际怎么移动、怎么装。</p>
      <p><a href="/scm/fulfill/logistics/">物流网络 · 仓网与履约执行</a> —— 本页管一次交付的规则，那页管整张网如何履约。</p>
      <p><a href="/scm/">SCOR 主线树 · 看本页在履约链上的位置</a></p>
    </div>
  </section>

</main>
<footer>© Aegis Delve · 供应链管理 · 国际贸易条款</footer>
<a id="backhome" href="/" title="返回作品目录">← 目录</a>
<script src="/assets/scor-nav.js" data-page="fulfill-p5"></script>
</body></html>
'''

out = BASE / 'scm/fulfill/incoterms/index.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(make_head('贸易术语 · 风险转移不等于物权转移 — Aegis Delve',
                         'https://aegisdelve.com/scm/fulfill/incoterms/') + BODY,
               encoding='utf-8')
print('written:', out, out.stat().st_size, 'bytes')
