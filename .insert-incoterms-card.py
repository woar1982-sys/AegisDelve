# -*- coding: utf-8 -*-
"""首页新增 w79 贸易术语卡：插在 w31 运输卡后；AegisOrder.supply 登记；分类计数 +1。"""
from pathlib import Path

p = Path('/Users/aegisopenclaw/Projects/AegisDelve/web/index.html')
s = p.read_text(encoding='utf-8')

card = '''
          <a class="work" data-cat="supply" href="/scm/fulfill/incoterms/" data-w="w79">
        <div class="work-cover" style="background:#f7f5f0">
          <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="FCA 货交承运人时风险过界，但物权不过界，物权由买卖合同另行约定">
            <rect width="300" height="220" fill="#f7f5f0"/>
            <rect x="14" y="14" width="272" height="26" rx="6" fill="#faeeda" stroke="#854f0b" stroke-width="1"/>
            <text x="150" y="31" font-size="9.5" font-weight="700" fill="#854f0b" text-anchor="middle">FCA · 货交承运人 → 风险过界</text>
            <line x1="34" y1="104" x2="274" y2="104" stroke="#88938a" stroke-width="1.4"/>
            <g fill="#fff" stroke="#5f5e5a" stroke-width="1">
              <circle cx="40" cy="104" r="5"/><circle cx="150" cy="104" r="5"/><circle cx="262" cy="104" r="5"/>
            </g>
            <g font-size="8" fill="#5f5e5a" text-anchor="middle">
              <text x="40" y="124">工厂</text><text x="150" y="124">承运人</text><text x="262" y="124">目的地</text>
            </g>
            <line x1="150" y1="56" x2="150" y2="96" stroke="#993c1d" stroke-width="1.6"/>
            <circle cx="150" cy="62" r="4" fill="#993c1d"/>
            <text x="160" y="70" font-size="8.5" fill="#993c1d">风险过界</text>
            <rect x="24" y="152" width="252" height="42" rx="7" fill="#faece7" stroke="#993c1d" stroke-dasharray="5 3"/>
            <text x="150" y="169" font-size="9.5" font-weight="700" fill="#993c1d" text-anchor="middle">物权不过界</text>
            <text x="150" y="184" font-size="8.5" fill="#7d3a22" text-anchor="middle">看买卖合同，不看这三个字母</text>
            <text x="20" y="211" font-size="8.5" fill="#88938a" letter-spacing="1">INCOTERMS 2020 · RISK / TITLE</text>
          </svg>
          <span class="cat" data-edit="w79.cat" style="color:#993c1d;border:1px solid #e0b8ab;background:#faece7">供应链管理 · 贸易条款</span>
        </div>
        <div class="work-body">
          <div class="work-meta" data-edit="w79.meta">Incoterms® 2020</div>
          <h3 data-edit="w79.title">贸易术语：风险转移不等于物权转移</h3>
          <p class="lead" data-edit="w79.lead">FCA 在货交承运人那一跳转的是风险，不是物权——两本账，不在同一层约定上。</p>
          <p class="story" data-edit="w79.story">按 ICC 官方口径讲清三本账：风险过界、费用责任、物权归属各归各管。十一术语四组全表、A2/A3 风险定位、为什么 CIF 的地名管运费不管风险、FCA 已装船提单不改变风险点，外加九条常见误区逐条破除。</p>
          <div class="work-foot"><span class="seed" data-edit="w79.seed">源于 · 风险与物权的那道分界线</span><span class="go">进入图鉴 →</span></div>
        </div>
      </a>
'''

anchor = '<div class="work-foot"><span class="seed" data-edit="w31.seed">源于 · 运输是把计划兑现成实物的那一段</span><span class="go">进入运输 →</span></div>\n        </div>\n      </a>\n'
assert s.count(anchor) == 1, 'w31 end anchor not unique'
s = s.replace(anchor, anchor + card)

old = "'w26','w31','w27'"
assert s.count(old) == 1, 'supply order anchor not unique'
s = s.replace(old, "'w26','w31','w79','w27'")

old = '<div class="cat-band" id="cat-supply"><span class="no">10</span><span class="zh">供应链管理</span><span class="en">SUPPLY CHAIN</span><span class="num">22 ENTRY</span></div>'
assert s.count(old) == 1, 'cat band anchor not unique'
s = s.replace(old, old.replace('22 ENTRY', '23 ENTRY'))

p.write_text(s, encoding='utf-8')
print('home updated: w79 registered')
