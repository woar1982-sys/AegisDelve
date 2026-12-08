#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""在首页尺寸链卡之后插入三条新辅线卡片（w69-w71），并更新供应链 ENTRY 静态计数。"""
from pathlib import Path

p = Path('/Users/aegisopenclaw/Projects/AegisDelve/web/index.html')
s = p.read_text(encoding='utf-8')

anchor = '          <a class="work" data-cat="supply" href="/scm/orchestrate/risk/" data-w="w29">'
assert s.count(anchor) == 1, 'anchor not unique: %d' % s.count(anchor)

cards = '''          <a class="work" data-cat="supply" href="/scm/order/lead-time/" data-w="w69">
            <div class="work-cover" style="background:#fdf6f2">
              <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="订单25天交付周期拆成订购采购转换履约退货五段加总的提前期链示意，点卡片进入提前期链辅线页">
                <rect width="300" height="220" fill="#fdf6f2"/>
                <g font-family="sans-serif">
                  <rect x="14" y="12" width="272" height="26" rx="6" fill="#faece7" stroke="#993c1d" stroke-width="1"/>
                  <text x="150" y="29" font-size="9.5" fill="#993c1d" text-anchor="middle" font-weight="700">一句「交期 25 天」，抹掉了四种改法</text>
                  <g font-size="7.5" text-anchor="middle">
                    <rect x="18" y="54" width="50" height="34" rx="4" fill="#faece7" stroke="#993c1d" stroke-width="0.8"/><text x="43" y="68" fill="#993c1d" font-weight="700">订购</text><text x="43" y="80" fill="#993c1d">2 天</text>
                    <rect x="74" y="54" width="50" height="34" rx="4" fill="#faeeda" stroke="#854f0b" stroke-width="0.8"/><text x="99" y="68" fill="#854f0b" font-weight="700">采购</text><text x="99" y="80" fill="#854f0b">12 天</text>
                    <rect x="130" y="54" width="50" height="34" rx="4" fill="#eaf3de" stroke="#3b6d11" stroke-width="0.8"/><text x="155" y="68" fill="#3b6d11" font-weight="700">转换</text><text x="155" y="80" fill="#3b6d11">6 天</text>
                    <rect x="186" y="54" width="50" height="34" rx="4" fill="#e6f1fb" stroke="#185fa5" stroke-width="0.8"/><text x="211" y="68" fill="#185fa5" font-weight="700">履约</text><text x="211" y="80" fill="#185fa5">4 天</text>
                    <rect x="242" y="54" width="44" height="34" rx="4" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.8"/><text x="264" y="68" fill="#007d7b" font-weight="700">退货</text><text x="264" y="80" fill="#007d7b">3 天</text>
                  </g>
                  <text x="150" y="106" font-size="8.5" fill="#5f5e5a" text-anchor="middle">五段加总 27 天 &gt; 承诺 25 天 → 负缓冲，从一开始就不成立</text>
                  <rect x="24" y="120" width="252" height="30" rx="5" fill="#eeedfe" stroke="#5b4ec9" stroke-width="1"/>
                  <text x="150" y="139" font-size="8.5" fill="#26215c" text-anchor="middle" font-weight="700">利特尔法则：WIP = 吞吐量 × 周期（压在制，不加产能）</text>
                  <rect x="24" y="160" width="252" height="26" rx="5" fill="#e1f5ee" stroke="#007d7b" stroke-width="1"/>
                  <text x="150" y="177" font-size="8.5" fill="#007d7b" text-anchor="middle" font-weight="700">加工只占一小截，等待才是大头 · RS.1.1 五段加总</text>
                  <text x="20" y="211" font-size="8.5" fill="#88938a" letter-spacing="1">LEAD-TIME CHAIN · WAIT NOT WORK</text>
                </g>
              </svg>
              <span class="cat" data-edit="w69.cat" style="color:#993c1d;border:1px solid #e8c4b5;background:#faece7">供应链管理 · Order 横切辅线</span>
            </div>
            <div class="work-body">
              <div class="work-meta" data-edit="w69.meta">Lead-Time Chain / Cross-cut</div>
              <h3 data-edit="w69.title">提前期链：一句「交期 25 天」为什么没有信息量</h3>
              <p class="lead" data-edit="w69.lead">交付周期不是拍出来的，是算出来的——SCOR 把 RS.1.1 拆成订购、采购、转换、履约、退货五段加总，等待才是大头。这条辅线教你从客户交期倒推每一段时间预算。</p>
              <p class="story" data-edit="w69.story">主挂 Order 的横切辅线：用利特尔法则把在制品和交期连起来，解释为什么压 WIP 是唯一不加产能就能缩交期的杠杆；结合系统里陈旧的提前期主数据，讲清安全库存、在途与加急费怎么会从一个过期数字算错。附交期倒推测算器，输入承诺和五段天数，缓冲是正是负一算就知道。</p>
              <div class="work-foot"><span class="seed" data-edit="w69.seed">源于 · 25 天这个数，把等待、排队和在途全抹平了</span><span class="go">进入提前期链 →</span></div>
            </div>
          </a>
          <a class="work" data-cat="supply" href="/scm/orchestrate/quality-cost/" data-w="w70">
            <div class="work-cover" style="background:#f6f8f2">
              <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="同一个缺陷在源头预防过程发现出厂前失败和客户端发现四个阶段的代价逐级放大的质量成本链示意，点卡片进入质量成本链辅线页">
                <rect width="300" height="220" fill="#f6f8f2"/>
                <g font-family="sans-serif">
                  <rect x="14" y="12" width="272" height="26" rx="6" fill="#eaf3de" stroke="#3b6d11" stroke-width="1"/>
                  <text x="150" y="29" font-size="9.5" fill="#3b6d11" text-anchor="middle" font-weight="700">同一个缺陷，越晚被发现代价越大</text>
                  <g font-size="7.5" text-anchor="middle">
                    <rect x="18" y="54" width="62" height="40" rx="4" fill="#eaf3de" stroke="#3b6d11" stroke-width="0.8"/><text x="49" y="70" fill="#3b6d11" font-weight="700">源头预防</text><text x="49" y="84" fill="#3b6d11">1 元</text>
                    <rect x="86" y="54" width="62" height="40" rx="4" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.8"/><text x="117" y="70" fill="#007d7b" font-weight="700">过程发现</text><text x="117" y="84" fill="#007d7b">10 元</text>
                    <rect x="154" y="54" width="62" height="40" rx="4" fill="#faeeda" stroke="#854f0b" stroke-width="0.8"/><text x="185" y="70" fill="#854f0b" font-weight="700">出厂前</text><text x="185" y="84" fill="#854f0b">100 元级</text>
                    <rect x="222" y="54" width="64" height="40" rx="4" fill="#faece7" stroke="#993c1d" stroke-width="0.8"/><text x="254" y="70" fill="#993c1d" font-weight="700">客户端</text><text x="254" y="84" fill="#993c1d">最贵</text>
                  </g>
                  <g stroke="#9aaba2" stroke-width="1.2" fill="none"><line x1="80" y1="74" x2="85" y2="74"/><line x1="148" y1="74" x2="153" y2="74"/><line x1="216" y1="74" x2="221" y2="74"/></g>
                  <rect x="24" y="108" width="252" height="30" rx="5" fill="#eeedfe" stroke="#5b4ec9" stroke-width="1"/>
                  <text x="150" y="127" font-size="8.5" fill="#26215c" text-anchor="middle" font-weight="700">RTY = 各工序 FPY 连乘 · 每道 99%，50 道只剩 60%</text>
                  <text x="150" y="154" font-size="8.5" fill="#5f5e5a" text-anchor="middle">1:10:100 是量级示意，方向可信 —— 钱要往预防端挪，不是出货前加检验</text>
                  <text x="20" y="211" font-size="8.5" fill="#88938a" letter-spacing="1">QUALITY COST CHAIN · PAF / RTY</text>
                </g>
              </svg>
              <span class="cat" data-edit="w70.cat" style="color:#3b6d11;border:1px solid #bfd69a;background:#eaf3de">供应链管理 · Orchestrate 横切辅线</span>
            </div>
            <div class="work-body">
              <div class="work-meta" data-edit="w70.meta">Quality-Cost Chain / Cross-cut</div>
              <h3 data-edit="w70.title">质量成本链：缺陷在哪被发现，代价差几个量级</h3>
              <p class="lead" data-edit="w70.lead">同一个缺陷，供应商那里发现花 1 块，产线上花 10 块，流到客户手里花 100 块。这条辅线把预防、鉴定、内部失败、外部失败四类成本串成一条链，讲清钱该往哪端挪。</p>
              <p class="story" data-edit="w70.story">主挂 Orchestrate 的横切辅线：用 ASQ 的 PAF 四类管钱、用 FPY/RTY 连乘管率，解释「终检合格率 98%」为什么会掩盖一个靠返工撑起来的隐性工厂；逐段给出 Source 来料、Transform 过程、Fulfill 装运、Return 召回的断链代价，并诚实标注 1:10:100 的出处边界。附直通率测算器，工序数与单道 FPY 一填，整机一次通过率立刻现形。</p>
              <div class="work-foot"><span class="seed" data-edit="w70.seed">源于 · 质量不是花钱买来的，是省钱省出来的</span><span class="go">进入质量成本链 →</span></div>
            </div>
          </a>
          <a class="work" data-cat="supply" href="/scm/orchestrate/cash-cycle/" data-w="w71">
            <div class="work-cover" style="background:#f4f3fb">
              <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="现金周转期等于库存天数加应收天数减应付天数，三段资金占用经过采购生产履约订单的现金链示意，点卡片进入资金链辅线页">
                <rect width="300" height="220" fill="#f4f3fb"/>
                <g font-family="sans-serif">
                  <rect x="14" y="12" width="272" height="26" rx="6" fill="#eeedfe" stroke="#5b4ec9" stroke-width="1"/>
                  <text x="150" y="29" font-size="9.5" fill="#26215c" text-anchor="middle" font-weight="700">SCOR AM.1.1 · 一条没人画在流程图上的链</text>
                  <rect x="24" y="54" width="252" height="38" rx="5" fill="#eeedfe" stroke="#5b4ec9" stroke-width="1"/>
                  <text x="150" y="72" font-size="10" fill="#26215c" text-anchor="middle" font-weight="700">DOI + DSO − DPO</text>
                  <text x="150" y="85" font-size="8" fill="#5b4ec9" text-anchor="middle">45 + 38 − 30 = 53 天 · 只有 DPO 做减法</text>
                  <g font-size="7.5" text-anchor="middle">
                    <rect x="18" y="106" width="62" height="34" rx="4" fill="#faeeda" stroke="#854f0b" stroke-width="0.8"/><text x="49" y="120" fill="#854f0b" font-weight="700">Source</text><text x="49" y="132" fill="#854f0b">DPO 应付</text>
                    <rect x="86" y="106" width="62" height="34" rx="4" fill="#eaf3de" stroke="#3b6d11" stroke-width="0.8"/><text x="117" y="120" fill="#3b6d11" font-weight="700">Transform</text><text x="117" y="132" fill="#3b6d11">WIP 占款</text>
                    <rect x="154" y="106" width="62" height="34" rx="4" fill="#e6f1fb" stroke="#185fa5" stroke-width="0.8"/><text x="185" y="120" fill="#185fa5" font-weight="700">Fulfill</text><text x="185" y="132" fill="#185fa5">在途 + DOI</text>
                    <rect x="222" y="106" width="64" height="34" rx="4" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.8"/><text x="254" y="120" fill="#007d7b" font-weight="700">Order</text><text x="254" y="132" fill="#007d7b">DSO 应收</text>
                  </g>
                  <text x="150" y="158" font-size="8.5" fill="#5f5e5a" text-anchor="middle">压 WIP 一个动作，同时缩交期和占款 · 压账期从来不是免费的</text>
                  <text x="20" y="211" font-size="8.5" fill="#88938a" letter-spacing="1">CASH CHAIN · AM.1.1 CASH-TO-CASH</text>
                </g>
              </svg>
              <span class="cat" data-edit="w71.cat" style="color:#26215c;border:1px solid #cfc9f5;background:#eeedfe">供应链管理 · Orchestrate 横切辅线</span>
            </div>
            <div class="work-body">
              <div class="work-meta" data-edit="w71.meta">Cash Chain / Cross-cut</div>
              <h3 data-edit="w71.title">资金链：从付款到回款，一条没人画的链</h3>
              <p class="lead" data-edit="w71.lead">SCOR 六要素图上没有「钱」这个框，但每个节点都在占用或释放现金。AM.1.1 = 库存天数 + 应收天数 − 应付天数——三段里只有 DPO 做减法，而压账期从来不是免费的。</p>
              <p class="story" data-edit="w71.story">主挂 Orchestrate 的横切辅线：用 SCOR DS 官方指标 AM.1.1 把 Source 账期、Transform 在制、Fulfill 在途、Order 应收、Plan 库存串成一条占款链；讲清它为什么是唯一一个源数据业务系统里都有的 SCOR 指标，以及先统一口径再谈数字的纪律。附现金周转期测算器，三段天数与日均占用一填，多少钱压在链上一算就知道。与提前期链是时间/资金的姊妹页。</p>
              <div class="work-foot"><span class="seed" data-edit="w71.seed">源于 · 库存是现金的物化，呆滞是冻死的现金</span><span class="go">进入资金链 →</span></div>
            </div>
          </a>
'''

s = s.replace(anchor, cards + anchor, 1)
# 静态计数（页面脚本会按可见数重算，这里保持源码一致）
s = s.replace('<span class="num">18 ENTRY</span>', '<span class="num">21 ENTRY</span>', 1)
p.write_text(s, encoding='utf-8')
print('inserted 3 cards; supply count -> 21; size:', len(s))
