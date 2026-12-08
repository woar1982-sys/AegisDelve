# -*- coding: utf-8 -*-
"""首页新增「管理方法」分类、w73 IPD 卡片，同步 chip 导览与排序引擎。"""
from pathlib import Path

p = Path('/Users/aegisopenclaw/Projects/AegisDelve/web/index.html')
s = p.read_text(encoding='utf-8')

# 1) chip 导览：全部计数 63 -> 64，末尾追加管理方法 chip
old = '<span class="chip on" data-f="all">全部目录 <i>63</i></span>'
new = '<span class="chip on" data-f="all">全部目录 <i>64</i></span>'
assert s.count(old) == 1, 'all chip'
s = s.replace(old, new)

old = '<span class="chip" data-f="water">中国地理 <i>04</i></span>\n</div>'
new = ('<span class="chip" data-f="water">中国地理 <i>04</i></span>\n'
       '<span class="chip" data-f="methods">管理方法 <i>01</i></span>\n</div>')
assert s.count(old) == 1, 'water chip tail'
s = s.replace(old, new)

# 2) 标题里过时的"十四座实验台"改为不绑定数字的表述
old = '<h2>作品 · INDEX　/　按类别归档的十四座实验台</h2>'
new = '<h2>作品 · INDEX　/　按类别归档的实验台</h2>'
assert s.count(old) == 1, 'h2 works'
s = s.replace(old, new)

# 3) 在 water 分类 </div> 之后（</section> 之前）插入新分类块
CARD = '''        <div class="cat-band" id="cat-methods"><span class="no">12</span><span class="zh">管理方法</span><span class="en">MANAGEMENT METHODS</span><span class="num">01 ENTRY</span></div>
        <div class="grid3">
          <a class="work" data-cat="methods" href="/management/ipd/" data-w="w73">
        <div class="work-cover" style="background:#f6f1e6">
          <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="IPD 六阶段流程与双轨评审示意">
            <rect width="300" height="220" fill="#f6f1e6"/>
            <g font-size="9" fill="#854f0b" text-anchor="middle">
              <rect x="14" y="52" width="40" height="28" rx="5" fill="#e1f5ee" stroke="#007d7b"/><text x="34" y="70">概念</text>
              <rect x="60" y="52" width="40" height="28" rx="5" fill="#e1f5ee" stroke="#007d7b"/><text x="80" y="70">计划</text>
              <rect x="106" y="52" width="40" height="28" rx="5" fill="#e6f1fb" stroke="#185fa5"/><text x="126" y="70">开发</text>
              <rect x="152" y="52" width="40" height="28" rx="5" fill="#e6f1fb" stroke="#185fa5"/><text x="172" y="70">验证</text>
              <rect x="198" y="52" width="40" height="28" rx="5" fill="#faeeda" stroke="#854f0b"/><text x="218" y="70">发布</text>
              <rect x="244" y="52" width="40" height="28" rx="5" fill="#f1efe8" stroke="#5f5e5a"/><text x="264" y="70">生命周期</text>
            </g>
            <g stroke="#88938a" stroke-width="1">
              <line x1="54" y1="66" x2="59" y2="66"/><line x1="100" y1="66" x2="105" y2="66"/><line x1="146" y1="66" x2="151" y2="66"/><line x1="192" y1="66" x2="197" y2="66"/><line x1="238" y1="66" x2="243" y2="66"/>
            </g>
            <line x1="20" y1="108" x2="280" y2="108" stroke="#c98a2e" stroke-width="1.5"/>
            <text x="150" y="100" font-size="9" fill="#854f0b" text-anchor="middle">DCP 决策门 · 投 / 停</text>
            <line x1="20" y1="140" x2="280" y2="140" stroke="#185fa5" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="150" y="132" font-size="9" fill="#185fa5" text-anchor="middle">TR 技术评审 · 过 / 挂</text>
            <text x="150" y="170" font-size="10.5" font-weight="600" fill="#993c1d" text-anchor="middle">判断落地：DCP 上真砍过项目</text>
            <text x="20" y="202" font-size="10" fill="#8b9a8a" letter-spacing="1">PACE → IBM → HUAWEI · 1999</text>
          </svg>
          <span class="cat" data-edit="w73.cat" style="color:#854f0b;border:1px solid #dfc491;background:#faeeda">管理方法 · 产品开发</span>
        </div>
        <div class="work-body">
          <div class="work-meta" data-edit="w73.meta">IPD · Product Development</div>
          <h3 data-edit="w73.title">IPD 集成产品开发 · 从华为实践到世界主流体系对比</h3>
          <p class="lead" data-edit="w73.lead">IPD 不只是一张流程图——判断有没有落地，只看 DCP 上有没有真砍过项目。后半段把九种主流产品开发体系放进一张对比表。</p>
          <p class="story" data-edit="w73.story">先正本清源：1986 年 PRTM 的 PACE、1992 年 IBM 的 IPD、1999 年 3 月华为正式启动，诊断年和启动年常被混为一谈。再拆四层结构、六阶段与 DCP/TR 双轨评审、IPMT/PDT 权责切开、CBB 与异步开发。还纠了一个流传甚广的口径坑——"上市缩短 40~60%"其实是 PRTM 对 PACE 客户的统计，不是华为 IPD 成效。最后把 PACE、Stage-Gate、精益产品开发、敏捷/SAFe、双钻、精益创业、瀑布、CMMI 按七个维度排成一张表：它们其实在回答三个不同层次的问题。</p>
          <div class="work-foot"><span class="seed" data-edit="w73.seed">源于 · 一个被误传了二十年的数字</span><span class="go">进入图鉴 →</span></div>
        </div>
      </a>
        </div>
'''
anchor = '        </div>\n      </div>\n    </div>\n  </section>\n\n  <section id="feedback">'
assert s.count(anchor) == 1, 'tail anchor'
s = s.replace(anchor, '        </div>\n' + CARD + '      </div>\n    </div>\n  </section>\n\n  <section id="feedback">')

# 4) AegisOrder 排序引擎加 methods 数组
old = "      water:['w3','w5','w6']"
new = "      water:['w3','w5','w6'],\n      methods:['w73']"
assert s.count(old) == 1, 'order water'
s = s.replace(old, new)

p.write_text(s, encoding='utf-8')
print('首页已更新：chip 64、cat-methods、w73 卡片、排序数组 methods')
