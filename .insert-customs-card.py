# -*- coding: utf-8 -*-
"""在首页插入 w80 海关史卡片（幂等），分类计数 23→24，AegisOrder.supply 登记。"""
from pathlib import Path

p = Path('/Users/aegisopenclaw/Projects/AegisDelve/web/index.html')
s = p.read_text(encoding='utf-8')

if 'data-w="w80"' in s:
    print('already inserted, skip')
else:
    card = '''          <a class="work" data-cat="supply" href="/scm/fulfill/customs-history/" data-w="w80">
        <div class="work-cover" style="background:#f6f8f5">
          <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="海关制度演变双线时间轴：国际线与中国线，讲清收税、管货、守门三次扩容">
            <rect width="300" height="220" fill="#f6f8f5"/>
            <rect x="14" y="14" width="272" height="26" rx="6" fill="#faeeda" stroke="#854f0b" stroke-width="1"/>
            <text x="150" y="31" font-size="9.5" font-weight="700" fill="#854f0b" text-anchor="middle">一道国门 · 三次扩容</text>
            <rect x="24" y="56" width="252" height="22" rx="5" fill="#e6efe9"/>
            <text x="150" y="71" font-size="9" fill="#2c6149" text-anchor="middle">① 收税　② 管货　③ 守门</text>
            <line x1="34" y1="113" x2="266" y2="113" stroke="#9aa8a0" stroke-width="1.3"/>
            <line x1="34" y1="173" x2="266" y2="173" stroke="#9aa8a0" stroke-width="1.3"/>
            <g fill="#fff" stroke="#36557c" stroke-width="1.2">
              <circle cx="42" cy="113" r="4"/><circle cx="117" cy="113" r="4"/><circle cx="192" cy="113" r="4"/><circle cx="258" cy="113" r="4"/>
            </g>
            <g fill="#fff" stroke="#2c6149" stroke-width="1.2">
              <circle cx="42" cy="173" r="4"/><circle cx="117" cy="173" r="4"/><circle cx="192" cy="173" r="4"/><circle cx="258" cy="173" r="4"/>
            </g>
            <g font-size="7.5" fill="#5f5e5a" text-anchor="middle">
              <text x="42" y="104">1789</text><text x="117" y="104">1952</text><text x="192" y="104">1988</text><text x="258" y="104">2005</text>
              <text x="42" y="164">714</text><text x="117" y="164">1929</text><text x="192" y="164">1992</text><text x="258" y="164">2018</text>
            </g>
            <text x="12" y="117" font-size="7" fill="#36557c">国际</text>
            <text x="12" y="177" font-size="7" fill="#2c6149">中国</text>
            <text x="20" y="207" font-size="8.5" fill="#88938a" letter-spacing="1">CUSTOMS · 714 → 2018</text>
          </svg>
          <span class="cat" data-edit="w80.cat" style="color:#2c6149;border:1px solid #b9d3c2;background:#e6efe9">供应链管理 · 海关制度史</span>
        </div>
        <div class="work-body">
          <div class="work-meta" data-edit="w80.meta">从关津到单一窗口</div>
          <h3 data-edit="w80.title">海关：一道国门，三次扩容</h3>
          <p class="lead" data-edit="w80.lead">它最早是政府的收银台，后来学会管货，最后把检疫和安全也揽到门口。</p>
          <p class="story" data-edit="w80.story">从春秋关津、唐代市舶使讲到 1929 年关税自主、1988 年 HS 统一编码、1834 年德意志关税同盟，再到 2018 年关检融合——四个日期、73 部规章、通关环节砍掉一半以上。所有年份按 A/B/C 分级，冲突处单列不写死。</p>
          <div class="work-foot"><span class="seed" data-edit="w80.seed">源于 · 国门每次都是被重复逼着改的</span><span class="go">进入图鉴 →</span></div>
        </div>
      </a>
'''
    anchor = '          <a class="work" data-cat="supply" href="/scm/fulfill/packaging/" data-w="w27">'
    assert s.count(anchor) == 1, 'anchor not unique'
    s = s.replace(anchor, card + anchor, 1)

old_band = '<span class="num">23 ENTRY</span></div>'
assert old_band in s
s = s.replace(old_band, '<span class="num">24 ENTRY</span></div>', 1)

old_order = "'w31','w79','w27'"
assert old_order in s
s = s.replace(old_order, "'w31','w79','w80','w27'", 1)

p.write_text(s, encoding='utf-8')
print('written:', p, 'w80 count:', s.count('data-w="w80"'))
