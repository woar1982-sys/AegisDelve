/* AegisDelve · 极氪 7X（SEA）三层爆炸拆解
 * 依赖全局 THREE（r160 UMD）。程序化重建，非厂家工程数模。
 * 尺寸基准：车长 4800 / 轴距 2900 / 宽 1920 / 高 1650 mm（极氪官方）
 * 1 单位 = 1 米。*/
(function () {
  'use strict';
  var T = window.THREE;
  if (!T) return;

  var LAYERS = [
    { key: 'body', name: '车身结构层', desc: '穹甲车身 · A/B/C 柱 · 门槛梁 · 一体压铸后车身', color: 0x0f6e56 },
    { key: 'battery', name: '电池底盘层', desc: '第二代金砖电池 · 电芯阵列 · 底护板 · 田字格框架', color: 0xb8791f },
    { key: 'edrive', name: '电驱悬架层', desc: '前后电机 · 双叉臂前悬 · 五连杆后悬 · 四轮', color: 0x2f5d8a }
  ];

  var scene, camera, renderer, root, groups = [], labels = [], raf = 0;
  var azimuth = 0.72, polar = 1.12, distance = 8.6;
  var targetAz = azimuth, targetPolar = polar, targetDist = distance;
  var explodeTarget = 1, explodeCur = 0, focusIdx = -1, spin = false;
  var dragging = false, lastX = 0, lastY = 0, box = null, resizeObs = null;

  function mat(color, opts) {
    var o = { color: color, roughness: 0.62, metalness: 0.12 };
    if (opts) for (var k in opts) o[k] = opts[k];
    return new T.MeshStandardMaterial(o);
  }
  function boxMesh(w, h, d, m, x, y, z) {
    var mesh = new T.Mesh(new T.BoxGeometry(w, h, d), m);
    mesh.position.set(x || 0, y || 0, z || 0);
    return mesh;
  }
  function rodMesh(r, len, m, x, y, z, rot) {
    var mesh = new T.Mesh(new T.CylinderGeometry(r, r, len, 12), m);
    mesh.position.set(x, y, z);
    if (rot) mesh.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
    return mesh;
  }
  /* 封闭截面梁：截面 w(横向)×h(竖向)，沿 a→b 拉伸；端面法向由 makeBasis 固定，
     不会像 lookAt 那样让竖梁截面翻转。用于白车身骨架的"矩形管"。*/
  function beam(a, b, w, h, m) {
    var va = new T.Vector3(a[0], a[1], a[2]);
    var vb = new T.Vector3(b[0], b[1], b[2]);
    var dir = vb.clone().sub(va);
    var len = dir.length();
    if (len < 1e-6) return null;
    dir.normalize();
    var up = new T.Vector3(0, 1, 0);
    if (Math.abs(dir.dot(up)) > 0.93) up.set(0, 0, 1);
    var right = new T.Vector3().crossVectors(up, dir).normalize();
    var trueUp = new T.Vector3().crossVectors(dir, right).normalize();
    var mesh = new T.Mesh(new T.BoxGeometry(w, h, len), m);
    mesh.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(right, trueUp, dir));
    mesh.position.copy(va.clone().add(vb).multiplyScalar(0.5));
    return mesh;
  }
  /* 焊接/压铸节点：盖住梁与梁的接头，避免出现"细杆搭积木"的缝。*/
  function node(p, s, m) {
    var mesh = new T.Mesh(new T.BoxGeometry(s, s, s), m);
    mesh.position.set(p[0], p[1], p[2]);
    return mesh;
  }
  function label(text, color, x, y, z) {
    var c = document.createElement('canvas'); c.width = 512; c.height = 96;
    var g = c.getContext('2d');
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.strokeStyle = color; g.lineWidth = 3;
    var r = 16, w = 500, h = 84;
    g.beginPath();
    g.moveTo(r + 4, 6); g.lineTo(w - r, 6); g.quadraticCurveTo(w - 4, 6, w - 4, r + 6);
    g.lineTo(w - 4, h - r); g.quadraticCurveTo(w - 4, h - 6, w - r, h - 6);
    g.lineTo(r + 4, h - 6); g.quadraticCurveTo(4, h - 6, 4, h - r);
    g.lineTo(4, r + 6); g.quadraticCurveTo(4, 6, r + 4, 6); g.closePath();
    g.fill(); g.stroke();
    g.fillStyle = color; g.font = 'bold 40px -apple-system,PingFang SC,sans-serif';
    g.textBaseline = 'middle'; g.fillText(text, 20, 46);
    var tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(2.05, 0.38, 1); sp.position.set(x, y, z);
    sp.renderOrder = 10;
    return sp;
  }

  /* 加强板/冲压节点：白车身不是"杆焊接"，A/B/C 柱根部与塔顶都有大面积
     冲压加强板。用 Shape 在车辆侧视平面(X,Y)勾勒，沿 Z 拉出薄板。 */
  function gusset(pts, z, m, thickness) {
    var sh = new T.Shape();
    sh.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
    sh.closePath();
    var geo = new T.ExtrudeGeometry(sh, { depth: thickness || 0.022, bevelEnabled: false });
    geo.translate(0, 0, z - (thickness || 0.022) / 2);
    return new T.Mesh(geo, m);
  }
  /* 轮拱：半环梁，TorusGeometry 默认在 XY 平面，arc=PI 即上半圆。*/
  function arch(x, y, z, radius, tube, m) {
    var mesh = new T.Mesh(new T.TorusGeometry(radius, tube, 8, 24, Math.PI), m);
    mesh.position.set(x, y, z);
    return mesh;
  }

  function buildBody() {
    var g = new T.Group();
    // 配色参考用户提供的五大架构官方白车身实拍：热成型钢安全笼为深青灰，
    // 铝压铸件为银灰，高强钢传力件为中灰。不再用单一绿色细杆。
    var cage = mat(0x748e93, { roughness: 0.44, metalness: 0.58 });
    var cage2 = mat(0x8ba2a6, { roughness: 0.46, metalness: 0.52 });
    var alu = mat(0xc6d1d3, { roughness: 0.36, metalness: 0.72 });
    var steel = mat(0x9aabb0, { roughness: 0.46, metalness: 0.6 });
    var sub = mat(0x667c82, { roughness: 0.5, metalness: 0.58 });
    var plate = mat(0x88a0a6, { roughness: 0.5, metalness: 0.5, side: T.DoubleSide });
    var skin = mat(0xa9c0c4, { transparent: true, opacity: 0.12, side: T.DoubleSide, depthWrite: false });
    var panel = mat(0xc3d0d2, { transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false });

    // ── 1. 门槛梁：贯穿式封闭截面矩形管（安全笼下边）──
    [-1, 1].forEach(function (s) {
      var z = s * 0.85;
      g.add(beam([1.68, 0.29, z], [-1.66, 0.29, z], 0.14, 0.19, cage));
      g.add(node([1.68, 0.29, z], 0.19, cage));
      g.add(node([-1.66, 0.29, z], 0.19, cage));
    });

    // ── 2. A/B/C/D 柱：封闭截面变截面梁 + 根部冲压加强板 ──
    var pillars = [
      { base: [1.62, 0.31, 0.85], top: [0.86, 1.42, 0.80], w: 0.13, h: 0.16 }, // A
      { base: [0.10, 0.29, 0.85], top: [0.05, 1.50, 0.80], w: 0.15, h: 0.14 }, // B
      { base: [-1.30, 0.30, 0.84], top: [-1.55, 1.42, 0.78], w: 0.13, h: 0.14 }, // C
      { base: [-2.06, 0.32, 0.78], top: [-1.92, 1.30, 0.72], w: 0.11, h: 0.12 }  // D
    ];
    [-1, 1].forEach(function (s) {
      pillars.forEach(function (p, idx) {
        var b = [p.base[0], p.base[1], s * p.base[2]];
        var t = [p.top[0], p.top[1], s * p.top[2]];
        g.add(beam(b, t, p.w, p.h, idx === 0 ? cage2 : cage));
        g.add(node(b, 0.19, cage));
        g.add(node(t, 0.15, cage));
      });
      // A 柱下加强板（三角冲压件，连接 A 柱与门槛，消除"杆感"）
      g.add(gusset([[1.68, 0.29], [1.62, 0.76], [1.02, 0.29]], s * 0.855, plate, 0.028));
      // B 柱加强板（竖向长条，带减重孔轮廓）
      g.add(gusset([[0.10, 0.29], [0.05, 1.46], [-0.09, 1.44], [-0.03, 0.29]], s * 0.858, plate, 0.026));
      // C 柱下加强板
      g.add(gusset([[-1.30, 0.30], [-1.35, 0.74], [-1.72, 0.31]], s * 0.845, plate, 0.026));
      // 车门防撞梁（门框内斜置高强钢梁）
      g.add(beam([1.38, 0.58, s * 0.87], [0.26, 0.70, s * 0.87], 0.055, 0.075, steel));
      g.add(beam([-0.02, 0.70, s * 0.87], [-1.18, 0.60, s * 0.87], 0.055, 0.075, steel));
    });

    // ── 3. 车顶边梁 + 顶盖横梁（翻滚保护闭环）──
    [-1, 1].forEach(function (s) {
      var z = s * 0.80;
      g.add(beam([0.86, 1.42, s * 0.80], [0.05, 1.50, z], 0.11, 0.11, cage));
      g.add(beam([0.05, 1.50, z], [-1.55, 1.42, s * 0.78], 0.11, 0.11, cage));
      g.add(beam([-1.55, 1.42, s * 0.78], [-1.92, 1.30, s * 0.72], 0.10, 0.10, cage));
    });
    [0.86, 0.05, -0.82, -1.55].forEach(function (x) {
      var y = x === 0.05 ? 1.50 : (x === -1.55 ? 1.42 : 1.44);
      g.add(beam([x, y, -0.80], [x, y, 0.80], 0.10, 0.10, cage));
    });

    // ── 4. 地板：中央通道 + 多道横梁（六纵多横的简化表达）──
    g.add(beam([1.50, 0.33, 0], [-1.80, 0.33, 0], 0.26, 0.15, steel));
    [1.30, 0.45, -0.45, -1.35].forEach(function (x) {
      g.add(beam([x, 0.27, -0.85], [x, 0.27, 0.85], 0.10, 0.11, steel));
    });
    [-0.45, 0.45].forEach(function (z) {
      g.add(beam([1.45, 0.26, z], [-1.60, 0.26, z], 0.09, 0.10, steel));
    });

    // ── 5. 前舱：前纵梁(带溃缩诱导槽) + 塔顶 + 吸能盒 + 副车架 ──
    [-1, 1].forEach(function (s) {
      var z = s * 0.58;
      g.add(beam([1.62, 0.32, z], [2.24, 0.32, z], 0.14, 0.16, steel));
      [1.78, 1.94, 2.10].forEach(function (x) { // 溃缩诱导槽
        g.add(beam([x, 0.32, z], [x + 0.03, 0.32, z], 0.165, 0.185, sub));
      });
      g.add(beam([2.24, 0.32, z], [2.38, 0.32, z], 0.18, 0.18, alu)); // 吸能盒
      // 减震器塔顶：压铸碗形件（圆柱 + 上沿环 + 加强板）
      var tower = new T.Mesh(new T.CylinderGeometry(0.23, 0.27, 0.22, 18), alu);
      tower.position.set(1.46, 0.70, s * 0.66);
      g.add(tower);
      var ring = new T.Mesh(new T.TorusGeometry(0.235, 0.028, 8, 22), sub);
      ring.position.set(1.46, 0.81, s * 0.66); ring.rotation.x = Math.PI / 2;
      g.add(ring);
      g.add(gusset([[1.68, 0.30], [1.62, 0.80], [1.10, 0.32]], s * 0.70, plate, 0.028));
      // 前轮拱（半环梁）
      g.add(arch(1.45, 0.42, s * 0.88, 0.44, 0.055, cage));
      // 前副车架纵梁
      g.add(beam([1.04, 0.10, s * 0.68], [1.88, 0.10, s * 0.68], 0.12, 0.11, sub));
    });
    g.add(beam([2.40, 0.40, -0.88], [2.40, 0.40, 0.88], 0.13, 0.15, alu)); // 前防撞梁
    [1.08, 1.86].forEach(function (x) {
      g.add(beam([x, 0.10, -0.68], [x, 0.10, 0.68], 0.11, 0.11, sub)); // 副车架横梁
    });
    // 前围板（防火墙）：半透明隔板 + 三道竖向加强筋
    g.add(boxMesh(0.045, 0.72, 1.56, panel, 1.57, 0.70, 0));
    [-0.55, 0, 0.55].forEach(function (z) {
      g.add(beam([1.56, 0.36, z], [1.56, 1.06, z], 0.055, 0.06, steel));
    });

    // ── 6. 后部：一体压铸后车身 + 后纵梁 + 后副车架 ──
    g.add(boxMesh(1.10, 0.14, 1.62, alu, -1.86, 0.26, 0)); // 压铸后地板
    [-1.86, -1.50].forEach(function (x) {
      g.add(beam([x, 0.35, -0.80], [x, 0.35, 0.80], 0.07, 0.08, sub)); // 压铸加强筋
    });
    [-1, 1].forEach(function (s) {
      var z = s * 0.58;
      g.add(beam([-1.30, 0.30, z], [-2.24, 0.33, z], 0.14, 0.15, steel)); // 后纵梁
      g.add(beam([-2.24, 0.33, z], [-2.36, 0.38, z], 0.18, 0.18, alu));  // 后吸能盒
      g.add(arch(-1.45, 0.42, s * 0.88, 0.44, 0.055, cage));              // 后轮拱
      g.add(beam([-1.02, 0.10, s * 0.66], [-1.94, 0.10, s * 0.66], 0.12, 0.11, sub)); // 后副车架
    });
    g.add(beam([-2.38, 0.42, -0.86], [-2.38, 0.42, 0.86], 0.13, 0.15, alu)); // 后防撞梁
    [-1.06, -1.90].forEach(function (x) {
      g.add(beam([x, 0.10, -0.66], [x, 0.10, 0.66], 0.11, 0.11, sub));
    });

    // ── 7. 半透明覆盖板：只勾车身侧影与顶盖，提示这是车而不是架子 ──
    var outline = [
      [2.40, 0.38], [2.38, 0.74], [1.55, 0.84], [0.92, 1.38],
      [0.62, 1.58], [0.15, 1.60], [-0.75, 1.58], [-1.35, 1.52],
      [-1.72, 1.22], [-2.16, 1.06], [-2.40, 0.92], [-2.38, 0.38]
    ];
    [-0.895, 0.895].forEach(function (z) { g.add(gusset(outline, z, skin, 0.012)); });
    // 顶盖：横向薄板，盖住车顶梁但不遮挡侧视骨架
    var roof = boxMesh(2.5, 0.012, 1.56, panel, -0.35, 1.47, 0);
    roof.rotation.z = -0.02;
    g.add(roof);
    g.add(label('01 车身结构层', '#0f6e56', 2.15, 1.78, 0));
    return g;
  }

  function buildBattery() {
    var g = new T.Group();
    var pack = mat(0x2f3b42, { roughness: 0.55, metalness: 0.35 });
    var cell = mat(0xd99a34, { roughness: 0.38, metalness: 0.32 });
    var cellAlt = mat(0xf0be62, { roughness: 0.38, metalness: 0.32 });
    var plate = mat(0x63727a, { roughness: 0.5, metalness: 0.4 });
    // 电池包外壳（扁平）
    g.add(boxMesh(2.62, 0.2, 1.52, pack, 0, 0, 0));
    // 电芯阵列（金砖电芯：长条形，纵向排列）
    var nx = 2, nz = 8;
    for (var i = 0; i < nx; i++) {
      for (var j = 0; j < nz; j++) {
        var m = boxMesh(1.12, 0.145, 0.16, (i + j) % 2 ? cell : cellAlt,
          -0.6 + i * 1.2, 0.045, -0.62 + j * 0.177);
        g.add(m);
      }
    }
    // 田字格加强梁（纵向 + 横向）
    g.add(boxMesh(2.6, 0.06, 0.07, plate, 0, -0.06, 0));
    [-0.65, 0.65].forEach(function (x) { g.add(boxMesh(0.07, 0.06, 1.5, plate, x, -0.06, 0)); });
    // 底护板
    g.add(boxMesh(2.74, 0.035, 1.64, mat(0x3d4a51, { metalness: 0.5 }), 0, -0.12, 0));
    // 冷却板（薄层）
    g.add(boxMesh(2.5, 0.025, 1.42, mat(0x3f7fa8, { transparent: true, opacity: 0.5 }), 0, -0.085, 0));
    g.add(label('02 电池底盘层', '#a86813', 2.15, 0.55, 0));
    return g;
  }

  function buildEdrive() {
    var g = new T.Group();
    var metal = mat(0x3a4b57, { roughness: 0.45, metalness: 0.55 });
    var motor = mat(0x2f5d8a, { roughness: 0.4, metalness: 0.5 });
    var arm = mat(0x546a78, { roughness: 0.5, metalness: 0.45 });
    var tire = mat(0x242c31, { roughness: 0.9 });
    var rim = mat(0x9fb0bb, { roughness: 0.35, metalness: 0.65 });
    // 前后电机 + 减速器
    g.add(rodMesh(0.19, 0.52, motor, 1.38, 0.12, 0, [0, 0, Math.PI / 2]));
    g.add(rodMesh(0.19, 0.52, motor, -1.38, 0.12, 0, [0, 0, Math.PI / 2]));
    g.add(boxMesh(0.34, 0.3, 0.34, metal, 1.38, 0.12, 0.28));
    g.add(boxMesh(0.34, 0.3, 0.34, metal, -1.38, 0.12, -0.28));
    // 半轴
    [-1, 1].forEach(function (s) {
      g.add(rodMesh(0.045, 0.82, metal, 1.38, 0.02, s * 0.53, [Math.PI / 2, 0, 0]));
      g.add(rodMesh(0.045, 0.82, metal, -1.38, 0.02, s * 0.53, [Math.PI / 2, 0, 0]));
    });
    // 前双叉臂（上下叉臂 + 减震筒）
    [-1, 1].forEach(function (s) {
      g.add(boxMesh(0.62, 0.045, 0.06, arm, 1.42, 0.3, s * 0.62));
      g.add(boxMesh(0.55, 0.045, 0.06, arm, 1.42, -0.08, s * 0.62));
      g.add(rodMesh(0.035, 0.46, metal, 1.2, 0.12, s * 0.78));
    });
    // 后五连杆
    [-1, 1].forEach(function (s) {
      [[-0.25, 0.24], [-0.05, 0.06], [0.15, -0.12], [-0.1, -0.28], [0.22, 0.3]].forEach(function (p) {
        g.add(rodMesh(0.026, 0.5, arm, -1.42 + p[0], p[1], s * 0.66,
          [0, 0, Math.PI / 2 + (p[1] - 0.05) * 0.5]));
      });
    });
    // 四轮：轮胎（Torus）+ 轮毂（Cylinder）
    [[1.42, 0.88], [1.42, -0.88], [-1.42, 0.88], [-1.42, -0.88]].forEach(function (p) {
      var wheel = new T.Group();
      var tor = new T.Mesh(new T.TorusGeometry(0.32, 0.095, 10, 28), tire);
      var hub = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 0.12, 24), rim);
      hub.rotation.x = Math.PI / 2;
      wheel.add(tor); wheel.add(hub);
      wheel.position.set(p[0], 0, p[1]);
      g.add(wheel);
    });
    g.add(label('03 电驱悬架层', '#20527d', 2.15, 0.85, 0));
    return g;
  }

  function addAxes() {
    // 地面网格参考（浅色，帮助判断三层高度）
    var grid = new T.GridHelper(11, 22, 0xb9c9be, 0xdfe7e0);
    grid.position.y = -1.55;
    if (grid.material) { grid.material.transparent = true; grid.material.opacity = 0.32; }
    root.add(grid);
    // 轮距/轴距参考线（教学示意）
    var m = new T.LineBasicMaterial({ color: 0x9aa8a0 });
    var pts = [
      new T.Vector3(-1.45, -0.55, 0.95), new T.Vector3(1.45, -0.55, 0.95)
    ];
    root.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), m));
    var l = label('轴距 2900 mm', '#5a6b61', 0, -0.72, 1.15);
    l.scale.set(1.55, 0.29, 1); root.add(l);
  }

  function init(stageEl) {
    if (!stageEl || renderer) return;
    box = stageEl;
    var w = Math.max(stageEl.clientWidth || 520, 320), h = Math.max(stageEl.clientHeight || 360, 280);
    scene = new T.Scene();
    scene.background = new T.Color(0xf4f7f5);
    camera = new T.PerspectiveCamera(42, w / h, 0.1, 100);
    renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.outputColorSpace = T.SRGBColorSpace;
    stageEl.appendChild(renderer.domElement);
    scene.add(new T.HemisphereLight(0xffffff, 0xb8c4bc, 1.25));
    var key = new T.DirectionalLight(0xffffff, 1.5); key.position.set(5, 8, 6); scene.add(key);
    var fill = new T.DirectionalLight(0xdfe9ff, 0.55); fill.position.set(-6, 3, -5); scene.add(fill);
    root = new T.Group(); scene.add(root);
    var builders = [buildBody, buildBattery, buildEdrive];
    builders.forEach(function (fn, i) {
      var g = fn();
      groups.push(g); root.add(g);
      labels.push(g.children.filter(function (c) { return c.isSprite; })[0]);
    });
    // 窄屏把层名标签向内收，避免右侧被裁切
    if (w < 600) {
      labels.forEach(function (sp) {
        if (!sp) return;
        sp.position.x = 1.15;
        sp.scale.set(1.5, 0.28, 1);
      });
    }
    addAxes();
    explodeCur = 0;
    bindInput();
    animate();
    if (window.ResizeObserver) {
      resizeObs = new ResizeObserver(function () { resize(); });
      resizeObs.observe(stageEl);
    }
  }

  function resize() {
    if (!renderer || !box) return;
    var w = Math.max(box.clientWidth || 520, 320), h = Math.max(box.clientHeight || 360, 280);
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  function bindInput() {
    var el = renderer.domElement;
    el.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      targetAz -= (e.clientX - lastX) * 0.008;
      targetPolar = Math.max(0.35, Math.min(2.0, targetPolar - (e.clientY - lastY) * 0.006));
      lastX = e.clientX; lastY = e.clientY;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { dragging = false; });
    });
    el.addEventListener('wheel', function (e) {
      e.preventDefault();
      targetDist = Math.max(4.5, Math.min(14, targetDist + e.deltaY * 0.006));
    }, { passive: false });
  }

  function animate() {
    raf = requestAnimationFrame(animate);
    if (spin && !dragging) targetAz += 0.004;
    azimuth += (targetAz - azimuth) * 0.12;
    polar += (targetPolar - polar) * 0.12;
    distance += (targetDist - distance) * 0.12;
    explodeCur += (explodeTarget - explodeCur) * 0.09;
    var sp = Math.sin(polar);
    camera.position.set(distance * sp * Math.sin(azimuth), distance * Math.cos(polar), distance * sp * Math.cos(azimuth));
    camera.lookAt(0, 0.1, 0);
    groups.forEach(function (g, i) {
      g.position.y = (1 - i) * explodeCur * 1.25;
      var dim = focusIdx >= 0 && focusIdx !== i;
      g.traverse(function (o) {
        if (!o.isMesh || !o.material) return;
        if (o.material.transparent && o.material.opacity <= 0.2) return;
        o.material.opacity = dim ? 0.18 : 1;
        o.material.transparent = dim;
      });
    });
    renderer.render(scene, camera);
  }

  window.GeelyExplode3D = {
    init: init,
    focus: function (i) { focusIdx = i; },
    explode: function (on) { explodeTarget = on ? 1 : 0; },
    spin: function (v) { spin = !!v; },
    reset: function () { targetAz = 0.72; targetPolar = 1.12; targetDist = 8.6; focusIdx = -1; explodeTarget = 1; }
  };
})();
