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

  function buildBody() {
    var g = new T.Group();
    var frame = mat(0x0f6e56, { roughness: 0.5, metalness: 0.25 });
    var pillar = mat(0x15715c);
    var shell = mat(0x8fc5b6, { transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false });
    var cast = mat(0x1b8a6d, { roughness: 0.45, metalness: 0.35 });
    // 门槛梁（左右）
    g.add(boxMesh(3.55, 0.14, 0.12, frame, 0, 0.02, 0.86));
    g.add(boxMesh(3.55, 0.14, 0.12, frame, 0, 0.02, -0.86));
    // 地板横梁
    [-1.35, -0.5, 0.45, 1.25].forEach(function (x) {
      g.add(boxMesh(0.09, 0.1, 1.72, frame, x, 0.02, 0));
    });
    // A/B/C 柱（左右）
    [[1.42, 1.02, -0.32], [0.15, 1.02, 0], [-1.18, 1.0, 0.28]].forEach(function (p) {
      [-1, 1].forEach(function (s) {
        g.add(rodMesh(0.055, Math.sqrt(p[1] * p[1] + p[2] * p[2]), pillar,
          p[0], p[1] / 2, s * 0.85,
          [s * Math.atan2(p[2], p[1]), 0, 0]));
      });
    });
    // 车顶纵梁 + 横梁
    [-1, 1].forEach(function (s) { g.add(boxMesh(2.7, 0.08, 0.09, frame, -0.05, 0.99, s * 0.8)); });
    [1.2, 0.2, -0.95].forEach(function (x) { g.add(boxMesh(0.08, 0.07, 1.6, frame, x, 1.0, 0)); });
    // 前舱与后部的防撞梁
    g.add(boxMesh(0.1, 0.16, 1.7, frame, 2.28, 0.12, 0));
    g.add(boxMesh(0.14, 0.22, 1.72, cast, -2.24, 0.14, 0));
    // 一体压铸后车身（后段整片）
    g.add(boxMesh(1.0, 0.3, 1.66, cast, -1.86, 0.16, 0));
    // 半透明覆盖件：按极氪 7X 侧面轮廓挤出（轿跑 SUV 姿态）
    var sh = new T.Shape();
    sh.moveTo(2.40, 0.28); sh.lineTo(2.38, 0.72); sh.lineTo(1.55, 0.82);
    sh.lineTo(0.92, 1.36); sh.quadraticCurveTo(0.62, 1.58, 0.15, 1.60);
    sh.lineTo(-0.75, 1.58); sh.quadraticCurveTo(-1.35, 1.52, -1.72, 1.20);
    sh.lineTo(-2.16, 1.04); sh.lineTo(-2.40, 0.92); sh.lineTo(-2.38, 0.28);
    sh.lineTo(2.40, 0.28);
    var geo = new T.ExtrudeGeometry(sh, { depth: 1.86, bevelEnabled: false, curveSegments: 8 });
    geo.translate(0, 0, -0.93);
    var skin = new T.Mesh(geo, mat(0x8fc5b6, { transparent: true, opacity: 0.19, side: T.DoubleSide, depthWrite: false }));
    g.add(skin);
    // 车窗带（深色半透明）
    var win = new T.Shape();
    win.moveTo(1.35, 0.86); win.lineTo(0.86, 1.32); win.quadraticCurveTo(0.6, 1.5, 0.2, 1.51);
    win.lineTo(-0.7, 1.49); win.quadraticCurveTo(-1.2, 1.44, -1.55, 1.16);
    win.lineTo(-1.55, 0.86); win.lineTo(1.35, 0.86);
    var wg = new T.ExtrudeGeometry(win, { depth: 1.74, bevelEnabled: false, curveSegments: 8 });
    wg.translate(0, 0, -0.87);
    g.add(new T.Mesh(wg, mat(0x2d5f6e, { transparent: true, opacity: 0.13, side: T.DoubleSide, depthWrite: false })));
    g.add(label('01 车身结构层', '#0f6e56', 2.15, 1.5, 0));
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
