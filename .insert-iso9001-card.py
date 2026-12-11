# -*- coding: utf-8 -*-
"""幂等插入首页 w82 卡片（ISO9001 质量体系）。"""
from pathlib import Path

p = Path('/Users/aegisopenclaw/Projects/AegisDelve/web/index.html')
s = p.read_text(encoding='utf-8')
if 'data-w="w82"' in s:
    print('SKIP: w82 already present'); raise SystemExit

card = '''
          <a class="work" data-cat="methods" href="/management/iso9001/" data-w="w82">
        <div class="work-cover" style="background:#eef4f0">
          <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="质量体系演化：军标到ISO9001六节点与IATF三层叠加">
            <rect width="300" height="220" fill="#eef4f0"/>
            <text x="14" y="24" font-size="9" fill="#647770">ISO 9001 · 六次换版</text>
            <line x1="24" y1="52" x2="278" y2="52" stroke="#88938a" stroke-width="1.5"/>
            <g fill="#007d7b">
              <circle cx="34" cy="52" r="4"/><circle cx="84" cy="52" r="4"/><circle cx="134" cy="52" r="4"/>
              <circle cx="184" cy="52" r="4"/><circle cx="234" cy="52" r="4"/>
            </g>
            <circle cx="278" cy="52" r="5" fill="#993c1d"/>
            <g font-size="7" text-anchor="middle" fill="#5c6f68">
              <text x="34" y="43">59</text><text x="84" y="43">79</text><text x="134" y="43">87</text>
              <text x="184" y="43">00</text><text x="234" y="43">15</text>
              <text x="278" y="40" font-weight="700" fill="#993c1d">26</text>
            </g>
            <text x="14" y="86" font-size="9" fill="#044c45">IATF 16949 · 三层叠加</text>
            <rect x="20" y="94" width="260" height="22" rx="5" fill="#e1f5ee" stroke="#007d7b"/><text x="150" y="109" font-size="8" fill="#044c45" text-anchor="middle">ISO 9001 · 通用要求</text>
            <rect x="34" y="120" width="232" height="22" rx="5" fill="#e6f1fb" stroke="#185fa5"/><text x="150" y="135" font-size="8" fill="#154a7c" text-anchor="middle">汽车行业附加要求</text>
            <rect x="48" y="146" width="204" height="22" rx="5" fill="#faeeda" stroke="#854f0b"/><text x="150" y="161" font-size="8" fill="#854f0b" text-anchor="middle">顾客特定要求 CSR</text>
            <rect x="14" y="178" width="272" height="24" rx="6" fill="#fdf8f5" stroke="#e6c9be"/>
            <text x="150" y="194" font-size="8.5" fill="#993c1d" text-anchor="middle">体系在跑 ≠ 产品在好</text>
            <text x="150" y="214" font-size="9.5" font-weight="600" fill="#993c1d" text-anchor="middle">2026 版：换版不换体系，换证据</text>
          </svg>
          <span class="cat" data-edit="w82.cat" style="color:#854f0b;border:1px solid #dfc491;background:#faeeda">管理方法 · 质量体系</span>
        </div>
        <div class="work-body">
          <div class="work-meta" data-edit="w82.meta">ISO 9001 / IATF 16949 · Quality Management System</div>
          <h3 data-edit="w82.title">ISO 9001 与 IATF 16949 · 体系在跑，不等于产品在好</h3>
          <p class="lead" data-edit="w82.lead">从 1959 年军标到 2026 年第六版，七十年只回答一个问题：采购方凭什么信一个陌生供应商。</p>
          <div class="work-foot"><span class="seed" data-edit="w82.seed">源于 · 采购方要一个能信的凭证</span><span class="go">进入图鉴 →</span></div>
        </div>
      </a>
'''

# 1) 插卡片到 w78 之后（找到 w78 卡结束的 </a>，在其后插入）
import re
m = re.search(r'(<a class="work" data-cat="methods" href="/management/gtds/" data-w="w78">.*?</a>)', s, re.S)
if not m:
    raise SystemExit('w78 card not found')
s = s[:m.end(1)] + '\n' + card + s[m.end(1):]

# 2) 计数 06 -> 07
s = s.replace('<div class="cat-band" id="cat-methods"><span class="no">12</span><span class="zh">管理方法</span><span class="en">MANAGEMENT METHODS</span><span class="num">06 ENTRY</span></div>',
              '<div class="cat-band" id="cat-methods"><span class="no">12</span><span class="zh">管理方法</span><span class="en">MANAGEMENT METHODS</span><span class="num">07 ENTRY</span></div>', 1)

# 3) AegisOrder methods 数组
s = s.replace("methods:['w73','w74','w75','w76','w77','w78']",
              "methods:['w73','w74','w75','w76','w77','w78','w82']", 1)

p.write_text(s, encoding='utf-8')
print('w82 inserted; count 06->07; methods array updated')
