# -*- coding: utf-8 -*-
"""首页管理方法分类加 w74/w75 两卡 + 排序数组 + chip 计数；IPD 页加互链。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve')
home = BASE / 'web/index.html'
s = home.read_text(encoding='utf-8')

# 1) chip 计数：全部 64 → 66，管理方法 01 → 03
old = '<span class="chip on" data-f="all">全部目录 <i>64</i></span>'
assert s.count(old) == 1
s = s.replace(old, '<span class="chip on" data-f="all">全部目录 <i>66</i></span>')

old = '<span class="chip" data-f="methods">管理方法 <i>01</i></span>'
assert s.count(old) == 1
s = s.replace(old, '<span class="chip" data-f="methods">管理方法 <i>03</i></span>')

# 2) 分类 ENTRY 01 → 03
old = '<div class="cat-band" id="cat-methods"><span class="no">12</span><span class="zh">管理方法</span><span class="en">MANAGEMENT METHODS</span><span class="num">01 ENTRY</span></div>'
assert s.count(old) == 1
s = s.replace(old, old.replace('01 ENTRY', '03 ENTRY'))

# 3) 排序数组
old = "      methods:['w73']"
assert s.count(old) == 1
s = s.replace(old, "      methods:['w73','w74','w75']")

# 4) 两卡插在 w73 卡后（grid3 结束前）
cards = '''
          <a class="work" data-cat="methods" href="/management/tnga/" data-w="w74">
        <div class="work-cover" style="background:#f6f1e6">
          <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="TNGA 架构：看得见归 CE，看不见归架构">
            <rect width="300" height="220" fill="#f6f1e6"/>
            <rect x="18" y="34" width="264" height="60" rx="8" fill="#e1f5ee" stroke="#007d7b"/>
            <text x="150" y="56" font-size="10" font-weight="600" fill="#044c45" text-anchor="middle">看得见 · 主 CE 负责</text>
            <text x="150" y="76" font-size="9" fill="#307a72" text-anchor="middle">外形 · 内饰 · 科技配置</text>
            <rect x="18" y="102" width="264" height="60" rx="8" fill="#e6f1fb" stroke="#185fa5"/>
            <text x="150" y="124" font-size="10" font-weight="600" fill="#154a7c" text-anchor="middle">看不见 · TNGA 架构统一</text>
            <text x="150" y="144" font-size="9" fill="#3a6f9e" text-anchor="middle">底盘 · 发动机 · 变速器</text>
            <g font-size="8" fill="#307a72" text-anchor="middle">
              <rect x="18" y="172" width="44" height="22" rx="5" fill="#ffffff" stroke="#185fa5"/><text x="40" y="187">GA-B</text>
              <rect x="68" y="172" width="44" height="22" rx="5" fill="#ffffff" stroke="#185fa5"/><text x="90" y="187">GA-C</text>
              <rect x="118" y="172" width="44" height="22" rx="5" fill="#ffffff" stroke="#185fa5"/><text x="140" y="187">GA-K</text>
              <rect x="168" y="172" width="44" height="22" rx="5" fill="#ffffff" stroke="#185fa5"/><text x="190" y="187">GA-L</text>
              <rect x="218" y="172" width="64" height="22" rx="5" fill="#faeeda" stroke="#854f0b"/><text x="250" y="187">e-TNGA</text>
            </g>
          </svg>
          <span class="cat" data-edit="w74.cat" style="color:#854f0b;border:1px solid #dfc491;background:#faeeda">管理方法 · 架构</span>
        </div>
        <div class="work-body">
          <div class="work-meta" data-edit="w74.meta">TNGA · Toyota New Global Architecture</div>
          <h3 data-edit="w74.title">TNGA 架构 · 把看不见的部分统一</h3>
          <p class="lead" data-edit="w74.lead">TNGA 不是一个平台，是一项结构改革——它把 CE 制度一分为二，让看得见的归主工程师、看不见的归架构。</p>
          <p class="story" data-edit="w74.story">从 2008 年危机反思到 2015 年正式发布，拆开商品、生产、采购三领域改革与六个平台分组。量化账逐条标口径：100→5 平台、800→9 款 17 版发动机、通用率 70–80% 多是媒体口径，丰田官方只给方向不给百分比。最后写它的边界——燃油时代的架构红利，如何变成 e-TNGA 在纯电时代的枷锁。</p>
          <div class="work-foot"><span class="seed" data-edit="w74.seed">源于 · 100 个平台与 800 种发动机</span><span class="go">进入图鉴 →</span></div>
        </div>
      </a>
          <a class="work" data-cat="methods" href="/management/npds/" data-w="w75">
        <div class="work-cover" style="background:#f6f1e6">
          <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="NPDS 流程：四阶段与三层定义">
            <rect width="300" height="220" fill="#f6f1e6"/>
            <g font-size="9" text-anchor="middle">
              <rect x="14" y="36" width="64" height="34" rx="6" fill="#e1f5ee" stroke="#007d7b"/><text x="46" y="57">策略概念</text>
              <rect x="84" y="36" width="64" height="34" rx="6" fill="#e1f5ee" stroke="#007d7b"/><text x="116" y="57">工程</text>
              <rect x="154" y="36" width="64" height="34" rx="6" fill="#e6f1fb" stroke="#185fa5"/><text x="186" y="57">工业化</text>
              <rect x="224" y="36" width="64" height="34" rx="6" fill="#f1efe8" stroke="#5f5e5a"/><text x="256" y="57">收口</text>
            </g>
            <g stroke="#88938a" stroke-width="1"><line x1="78" y1="53" x2="83" y2="53"/><line x1="148" y1="53" x2="153" y2="53"/><line x1="218" y1="53" x2="223" y2="53"/></g>
            <text x="150" y="98" font-size="10" font-weight="600" fill="#044c45" text-anchor="middle">11 个里程碑门 · 16 个职能框架</text>
            <rect x="18" y="112" width="264" height="24" rx="6" fill="#e1f5ee" stroke="#007d7b"/><text x="150" y="128" font-size="9" fill="#044c45" text-anchor="middle">L1 业务层级 · 什么时候到什么状态</text>
            <rect x="18" y="142" width="264" height="24" rx="6" fill="#e6f1fb" stroke="#185fa5"/><text x="150" y="158" font-size="9" fill="#154a7c" text-anchor="middle">L2 职能层级 · 相互之间怎么握手</text>
            <rect x="18" y="172" width="264" height="24" rx="6" fill="#faeeda" stroke="#854f0b"/><text x="150" y="188" font-size="9" fill="#854f0b" text-anchor="middle">L3 方法工具 · 交付物标准是什么</text>
          </svg>
          <span class="cat" data-edit="w75.cat" style="color:#854f0b;border:1px solid #dfc491;background:#faeeda">管理方法 · 流程</span>
        </div>
        <div class="work-body">
          <div class="work-meta" data-edit="w75.meta">NPDS · New Product Development System</div>
          <h3 data-edit="w75.title">NPDS 流程 · 从沃尔沃搬来的开发体系</h3>
          <p class="lead" data-edit="w75.lead">NPDS 不是中国式 IPD——源头是沃尔沃 VPDS，2018 年正式导入，再由 IPD 补上市场那一课。</p>
          <p class="story" data-edit="w75.story">从并购沃尔沃、CEVT 到 2018 年导入的来源链，李传海、杨学良、魏刚三段一手口述，四阶段流程骨架与 GATE 机制的边界。量化账只写可追溯的：开发周期 24/36/40 个月三种说法全部不采信，2025 年报三项费用率按准确科目写。最后讲它如何被 IPD 反向补强——流程执行层缺了投资治理层的输入，就得回头补。</p>
          <div class="work-foot"><span class="seed" data-edit="w75.seed">源于 · CEVT 的三项任务</span><span class="go">进入图鉴 →</span></div>
        </div>
      </a>
'''

# 找 w73 卡结束（work-foot seed 之后 </a>），插在其后
anchor = '<div class="work-foot"><span class="seed" data-edit="w73.seed">源于 · 一个被误传了二十年的数字</span><span class="go">进入图鉴 →</span></div>\n        </div>\n      </a>\n'
assert s.count(anchor) == 1, 'w73 card end not unique'
s = s.replace(anchor, anchor + cards)
home.write_text(s, encoding='utf-8')
print('home updated')

# IPD 构建脚本：接站内加两页入口
b = BASE / '.build-ipd-page.py'
t = b.read_text(encoding='utf-8')
old = '<a href="/design-method/">机械设计方法论 · 从需求到图纸的决策链</a>'
assert t.count(old) == 1
new = ('<a href="/management/tnga/">TNGA 架构 · 把看不见的部分统一</a> ｜\n'
       '<a href="/management/npds/">NPDS 流程 · 从沃尔沃搬来的开发体系</a> ｜\n'
       + old)
t = t.replace(old, new)
b.write_text(t, encoding='utf-8')
print('ipd build script updated')
