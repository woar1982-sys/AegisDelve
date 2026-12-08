from pathlib import Path

p = Path('/Users/aegisopenclaw/Projects/AegisDelve/web/index.html')
s = p.read_text()

CARD = '''          <a class="work" data-cat="supply" href="/scm/orchestrate/map/" data-w="w72">
            <div class="work-cover" style="background:#eef3ed">
              <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="三层编织总图：顶层六个流程主线，中层四条横切辅线，底层三条挂节次辅线，点卡片进入全局地图页">
                <rect width="300" height="220" fill="#eef3ed"/>
                <g font-family="sans-serif">
                  <rect x="14" y="12" width="272" height="26" rx="6" fill="#e1ece0" stroke="#3b6d11" stroke-width="1"/>
                  <text x="150" y="29" font-size="9.5" fill="#274a0a" text-anchor="middle" font-weight="700">一张地图 · 主线 / 辅线 / 次辅线</text>
                  <line x1="20" y1="52" x2="20" y2="182" stroke="#9db59a" stroke-width="1" stroke-dasharray="3 3"/>
                  <circle cx="20" cy="66" r="2.5" fill="#185fa5"/><circle cx="20" cy="112" r="2.5" fill="#007d7b"/><circle cx="20" cy="158" r="2.5" fill="#88938a"/>
                  <text x="28" y="50" font-size="8" fill="#3b6d11" font-weight="700">主线 · 六流程骨架</text>
                  <rect x="28" y="54" width="258" height="22" rx="4" fill="#e8f1fb" stroke="#185fa5" stroke-width="0.8"/>
                  <g font-size="7.5" fill="#123a63" text-anchor="middle">
                    <text x="49" y="68">Plan</text><text x="92" y="68">Order</text><text x="135" y="68">Source</text><text x="178" y="68">Transform</text><text x="221" y="68">Fulfill</text><text x="264" y="68">Return</text>
                  </g>
                  <text x="28" y="96" font-size="8" fill="#007d7b" font-weight="700">辅线 · 四条横切量纲</text>
                  <g font-size="7" text-anchor="middle">
                    <rect x="28" y="100" width="60" height="24" rx="4" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.8"/><text x="58" y="115" fill="#044c45">尺寸链</text>
                    <rect x="92" y="100" width="60" height="24" rx="4" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.8"/><text x="122" y="115" fill="#044c45">提前期链</text>
                    <rect x="156" y="100" width="60" height="24" rx="4" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.8"/><text x="186" y="115" fill="#044c45">质量成本</text>
                    <rect x="220" y="100" width="66" height="24" rx="4" fill="#e1f5ee" stroke="#007d7b" stroke-width="0.8"/><text x="253" y="115" fill="#044c45">资金链</text>
                  </g>
                  <text x="28" y="142" font-size="8" fill="#5f5e5a" font-weight="700">次辅线 · 三条挂节</text>
                  <g font-size="7" text-anchor="middle">
                    <rect x="28" y="146" width="82" height="24" rx="4" fill="#f0f2f1" stroke="#88938a" stroke-width="0.8"/><text x="69" y="161" fill="#3c4541">变更代价链</text>
                    <rect x="114" y="146" width="82" height="24" rx="4" fill="#f0f2f1" stroke="#88938a" stroke-width="0.8"/><text x="155" y="161" fill="#3c4541">追溯批次链</text>
                    <rect x="200" y="146" width="86" height="24" rx="4" fill="#f0f2f1" stroke="#88938a" stroke-width="0.8"/><text x="243" y="161" fill="#3c4541">单据链</text>
                  </g>
                  <text x="150" y="190" font-size="8.5" fill="#5f5e5a" text-anchor="middle">主线 → 辅线 → 次辅线；冲突先保 OTIF / 占款 / 质量底线</text>
                  <text x="20" y="211" font-size="8.5" fill="#88938a" letter-spacing="1">GLOBAL MAP · SCOR MAINLINE &amp; CROSS-CUTS</text>
                </g>
              </svg>
              <span class="cat" data-edit="w72.cat" style="color:#274a0a;border:1px solid #c4d9c1;background:#e1ece0">供应链管理 · Orchestrate 全局地图</span>
            </div>
            <div class="work-body">
              <div class="work-meta" data-edit="w72.meta">Global Map / Overview</div>
              <h3 data-edit="w72.title">横切地图：主线、辅线与次辅线怎么编织</h3>
              <p class="lead" data-edit="w72.lead">详细机制都在各自页面里，这一页只给一张地图：六条主线流程、四条横切辅线、三条挂节次辅线怎么叠在一棵树上，它们是什么关系，冲突时保谁，各条账在哪个页看。</p>
              <p class="story" data-edit="w72.story">挂在 Orchestrate 的页面零，与 SCOR 索引页分工：索引是找页面的目录树，本页是理解结构的全局地图。三层编织总图把主线画成流程骨架、辅线画成横切量纲、次辅线画成依附现有页的挂节；再用一张表说明同一段作业如何被四把尺子各量一遍，给出主线 &gt; 辅线 &gt; 次辅线的平衡顺序与三类典型冲突的判法，最后把每条线的核心口径与测算器落点列成索引。不重算任何数字，不重写任何机制。</p>
              <div class="work-foot"><span class="seed" data-edit="w72.seed">源于 · 目录树答去哪，地图答为什么这么分</span><span class="go">进入横切地图 →</span></div>
            </div>
          </a>
'''

anchor = '          <a class="work" data-cat="supply" href="/scm/order/lead-time/" data-w="w69">'
assert anchor in s, 'anchor w69 not found'
assert 'data-w="w72"' not in s, 'w72 already exists'
s = s.replace(anchor, CARD + anchor, 1)

old_num = '<span class="num">21 ENTRY</span></div>'
assert s.count(old_num) == 1, 'entry count anchor not unique'
s = s.replace(old_num, '<span class="num">22 ENTRY</span></div>', 1)

p.write_text(s)
print('inserted w72; ENTRY 21 -> 22')
