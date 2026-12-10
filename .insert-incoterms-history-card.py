# -*- coding: utf-8 -*-
"""在首页插入 w81 贸易条款史卡片（幂等），分类计数 24→25，AegisOrder.supply 登记。"""
from pathlib import Path

p = Path('/Users/aegisopenclaw/Projects/AegisDelve/web/index.html')
s = p.read_text(encoding='utf-8')

if 'data-w="w81"' in s:
    print('already inserted, skip')
else:
    card = '''          <a class="work" data-cat="supply" href="/scm/fulfill/incoterms/history/" data-w="w81">
        <div class="work-cover" style="background:#f7f4ee">
          <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="贸易条款史：从人跟着货走到纸跟着货走，提单与信用证把信任成本一层层压下去">
            <rect width="300" height="220" fill="#f7f4ee"/>
            <rect x="14" y="14" width="272" height="26" rx="6" fill="#faeeda" stroke="#854f0b" stroke-width="1"/>
            <text x="150" y="31" font-size="9.5" font-weight="700" fill="#854f0b" text-anchor="middle">一张纸 · 一船货 · 一百年</text>
            <g font-size="8" fill="#6b6250" text-anchor="middle">
              <text x="52" y="66">人跟着货</text><text x="128" y="66">纸跟着货</text><text x="204" y="66">电文跟着货</text><text x="270" y="66">不见面</text>
            </g>
            <g>
              <rect x="24" y="76" width="60" height="52" rx="6" fill="#f1eddf" stroke="#c9b98f"/>
              <rect x="100" y="76" width="60" height="52" rx="6" fill="#eaf1e7" stroke="#a9c2a1"/>
              <rect x="176" y="76" width="60" height="52" rx="6" fill="#e8eef5" stroke="#a9bdd2"/>
              <rect x="244" y="76" width="48" height="52" rx="6" fill="#f4eae3" stroke="#d4b49a"/>
            </g>
            <g fill="none" stroke="#5c4813" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M46 106 L62 106 L59 112 L49 112 Z"/><path d="M54 106 L54 99 L61 103 L54 103"/>
              <rect x="123" y="99" width="14" height="12" rx="1.5"/><path d="M126 103 H134 M126 106 H132"/>
              <path d="M208 98 L203 106 H209 L205 114 L214 105 H208 L212 98 Z" fill="#5c4813" stroke="none"/>
              <path d="M262 105 L266 109 L273 101"/>
            </g>
            <line x1="34" y1="154" x2="266" y2="154" stroke="#9aa8a0" stroke-width="1.3"/>
            <g fill="#fff" stroke="#5f5e5a" stroke-width="1">
              <circle cx="40" cy="154" r="4"/><circle cx="105" cy="154" r="4"/><circle cx="170" cy="154" r="4"/><circle cx="235" cy="154" r="4"/><circle cx="264" cy="154" r="4"/>
            </g>
            <g font-size="7.5" fill="#5f5e5a" text-anchor="middle">
              <text x="40" y="169">1390</text><text x="105" y="169">1893</text><text x="170" y="169">1927</text><text x="235" y="169">1956</text><text x="264" y="169">2020</text>
            </g>
            <text x="20" y="199" font-size="8.5" fill="#88938a" letter-spacing="1">TRUST · 1390 → 2020</text>
          </svg>
          <span class="cat" data-edit="w81.cat" style="color:#8a6b1f;border:1px solid #e0cd9e;background:#f7f1df">供应链管理 · 贸易条款史</span>
        </div>
        <div class="work-body">
          <div class="work-meta" data-edit="w81.meta">Incoterms 主页面 · 历史层</div>
          <h3 data-edit="w81.title">一张纸、一船货，一百年的信任工程</h3>
          <p class="lead" data-edit="w81.lead">条款不是设计出来的，是被提单、海难、诈骗罪、集装箱和电传一次次撞出来的。</p>
          <p class="story" data-edit="w81.story">从 1390 年"凭指示"提单、1893 年船东免责大全、1927 年香草荚案钉死"银行只审纸不看货"，到 1956 年 58 只集装箱把交货点挪出船舷、2020 年 FCA 提单补丁——每个节点背后都有一件真实的事，主线是信任成本不断被压缩。</p>
          <div class="work-foot"><span class="seed" data-edit="w81.seed">源于 · 人跟着货走，到谁都不用见面</span><span class="go">进入图鉴 →</span></div>
        </div>
      </a>
'''
    anchor = '          <a class="work" data-cat="supply" href="/scm/fulfill/packaging/" data-w="w27">'
    assert s.count(anchor) == 1, 'anchor not unique'
    s = s.replace(anchor, card + anchor, 1)

old_band = '<span class="num">24 ENTRY</span></div>'
assert old_band in s
s = s.replace(old_band, '<span class="num">25 ENTRY</span></div>', 1)

old_order = "'w79','w80','w27'"
assert old_order in s
s = s.replace(old_order, "'w79','w80','w81','w27'", 1)

p.write_text(s, encoding='utf-8')
print('written:', p, 'w81 count:', s.count('data-w="w81"'))
