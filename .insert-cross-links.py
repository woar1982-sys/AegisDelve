#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""在四条关键现有页加横切辅线互链小节。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')

# 1) 订单承诺页：在「接站内」卡片后加提前期链互链（复用现有 .g2/.icard 样式）
p = BASE / 'scm/order/management/index.html'
s = p.read_text(encoding='utf-8')
old = '''    <div style="margin-top:12px">
      <a class="cardlink" href="/scm/plan/forecast-inventory/">预测、计划与库存</a>'''
new = '''    <div class="note" style="margin-top:12px"><b>横切辅线 · 提前期链：</b>ATP/CTP 给出的承诺日，本质是「现在 + ∑各段提前期 + 缓冲」。本页管承诺动作，<a href="/scm/order/lead-time/">提前期链页</a>管那些天从哪来、该压哪一段——SCOR 把 RS.1.1 拆成五段加总，答得太满后面全靠救火。</div>
    <div style="margin-top:12px">
      <a class="cardlink" href="/scm/order/lead-time/">提前期链（横切辅线）</a>
      <a class="cardlink" href="/scm/plan/forecast-inventory/">预测、计划与库存</a>'''
assert s.count(old) == 1, 'order anchor'
p.write_text(s.replace(old, new, 1), encoding='utf-8')
print('order page linked')

# 2) 绩效页：在跨域接口段的三条业务侧段落之后加两条辅线
p = BASE / 'scm/orchestrate/performance/index.html'
s = p.read_text(encoding='utf-8')
old = '<p><b>履约与风险侧：</b>订单履行周期 RS.1.1、OTIF 接<a href="/scm/return/reverse/">履约与逆向页</a>；敏捷性与中断恢复接<a href="/scm/orchestrate/risk/">风险与韧性页</a>。环境与社会属性留给下一批绿色供应链页展开。</p>'
new = old + '''
<p><b>两条横切辅线：</b>成本类指标里的 COPQ 精算见<a href="/scm/orchestrate/quality-cost/">质量成本链页</a>（ASQ PAF 四类与 RTY 连乘）；资产管理类的 AM.1.1 现金周转期见<a href="/scm/orchestrate/cash-cycle/">资金链页</a>（DOI + DSO − DPO）。它们不占 SCOR 流程编号，但把指标从「症状」接到了「链条」。</p>'''
assert s.count(old) == 1, 'perf anchor'
p.write_text(s.replace(old, new, 1), encoding='utf-8')
print('perf page linked')

# 3) 采购页：在跨域接口段开头加两条辅线提示
p = BASE / 'scm/source/sourcing/index.html'
s = p.read_text(encoding='utf-8')
old = '<div class="sec-h"><span class="no">05</span><h2>跨域接口与资料口径</h2><span class="hint">计划、履约、风险与下一批绿色页</span></div>'
new = old + '''
<div class="note" style="margin-top:10px"><b>两条横切辅线在这里落地：</b>来料检验费是<a href="/scm/orchestrate/quality-cost/">质量成本链</a>里的鉴定成本，源头把控才是预防成本；付款账期是<a href="/scm/orchestrate/cash-cycle/">资金链</a>公式里唯一做减法的 DPO——压账期看似免费，代价会以交期和质量的形式回到你头上。</div>'''
assert s.count(old) == 1, 'source anchor'
p.write_text(s.replace(old, new, 1), encoding='utf-8')
print('source page linked')

# 4) 计划页：在页尾主导航前加提前期链 + 资金链互链
p = BASE / 'scm/plan/forecast-inventory/index.html'
s = p.read_text(encoding='utf-8')
idx = s.rfind('</main>')
assert idx > 0, 'plan main'
block = '''<section class="sec" id="crosscut">
<div class="sec-h"><span class="no">08</span><h2>横切辅线 · 库存天数接到的两条链</h2><span class="hint">库存不是一个数，是时间也是钱</span></div>
<div class="panel">
<p><b>提前期链：</b>安全库存随提前期及其波动上升——系统里那个陈旧的提前期数字，会同时抬高安全库存、在途与加急费。见<a href="/scm/order/lead-time/">提前期链页</a>。</p>
<p><b>资金链：</b>库存天数 DOI 是 SCOR AM.1.1 现金周转期的第一项；压 WIP 一个动作，同时缩交期和占款。见<a href="/scm/orchestrate/cash-cycle/">资金链页</a>。</p>
</div>
</section>
'''
s = s[:idx] + block + s[idx:]
p.write_text(s, encoding='utf-8')
print('plan page linked')
