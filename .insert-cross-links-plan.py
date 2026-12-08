#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""在四条关键现有页加横切辅线互链小节。"""
from pathlib import Path

BASE = Path('/Users/aegisopenclaw/Projects/AegisDelve/web')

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
