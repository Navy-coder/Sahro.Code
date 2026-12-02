/* Нейроны по бокам: псевдо-3D сеть проводов с бегущими импульсами.
   Чистый canvas, без библиотек. Работает только на широких экранах. */
(function () {
  "use strict";

  var NODES = 30;          // узлов на одну сторону
  var PULSES = 9;          // импульсов на одну сторону
  var COLORS = ["34,211,238", "34,211,238", "34,211,238", "245,196,0", "208,138,95"];
  var query = window.matchMedia("(min-width: 1240px) and (min-height: 700px)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var scenes = [];
  var raf = 0;
  var last = 0;

  // Простой повторяемый генератор случайных чисел (чтобы сторона не менялась при перезагрузке).
  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
  }

  function Scene(canvas, seed, mirror) {
    var rand = rng(seed);
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.mirror = mirror;
    this.angle = rand() * 6;
    this.speed = 0.00005 + rand() * 0.00003;
    this.nodes = [];
    this.edges = [];
    this.pulses = [];
    this.rand = rand;

    var i, j;
    for (i = 0; i < NODES; i++) {
      this.nodes.push({
        x: (rand() * 2 - 1) * 0.9,
        y: (i / (NODES - 1)) * 2.2 - 1.1 + (rand() - 0.5) * 0.08,
        z: rand() * 2 - 1,
        c: COLORS[Math.floor(rand() * COLORS.length)],
        glow: 0,
        sx: 0, sy: 0, sc: 1
      });
    }
    // Длинная цепочка по вертикали + длинные перескоки + случайные ветки.
    for (i = 0; i < NODES - 1; i++) this.edges.push([i, i + 1]);
    for (i = 0; i < NODES - 3; i += 2) this.edges.push([i, i + 3]);
    for (j = 0; j < NODES / 2; j++) {
      i = Math.floor(rand() * (NODES - 9));
      this.edges.push([i, i + 4 + Math.floor(rand() * 5)]);
    }
    for (i = 0; i < PULSES; i++) this.addPulse(true);
  }

  Scene.prototype.addPulse = function (anywhere) {
    var e = Math.floor(this.rand() * this.edges.length);
    var p = {
      e: e,
      t: anywhere ? this.rand() : 0,
      v: 0.00022 + this.rand() * 0.0003,
      c: COLORS[Math.floor(this.rand() * COLORS.length)]
    };
    if (this.pulses.length < PULSES) this.pulses.push(p);
    return p;
  };

  Scene.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = this.canvas.clientWidth;
    var h = this.canvas.clientHeight;
    this.w = w;
    this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  Scene.prototype.project = function () {
    var cos = Math.cos(this.angle);
    var sin = Math.sin(this.angle);
    var f = 2.4;
    for (var i = 0; i < this.nodes.length; i++) {
      var n = this.nodes[i];
      var x = n.x * cos + n.z * sin;
      var z = -n.x * sin + n.z * cos;
      var sc = f / (f + z);
      var sx = x * sc * this.w * 0.5 + this.w * 0.5;
      n.sx = this.mirror ? this.w - sx : sx;
      n.sy = (n.y * 0.5 + 0.5) * this.h * 1.0 + (sc - 1) * 40;
      n.sc = sc;
      n.depth = (z + 1) / 2; // 0 — близко, 1 — далеко
      if (n.glow > 0) n.glow = Math.max(0, n.glow - 0.02);
    }
  };

  Scene.prototype.draw = function (dt) {
    var ctx = this.ctx;
    var i, n, a, b, e, p;
    ctx.clearRect(0, 0, this.w, this.h);
    this.project();

    // провода
    ctx.lineCap = "round";
    for (i = 0; i < this.edges.length; i++) {
      e = this.edges[i];
      a = this.nodes[e[0]];
      b = this.nodes[e[1]];
      var near = 1 - (a.depth + b.depth) / 2;
      ctx.strokeStyle = "rgba(" + a.c + "," + (0.16 + near * 0.4).toFixed(3) + ")";
      ctx.lineWidth = 0.6 + near * 1.1;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // узлы
    for (i = 0; i < this.nodes.length; i++) {
      n = this.nodes[i];
      var r = 1.6 + (1 - n.depth) * 2.4 + n.glow * 3;
      ctx.fillStyle = "rgba(" + n.c + "," + (0.35 + (1 - n.depth) * 0.45 + n.glow * 0.4).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, r, 0, 6.2832);
      ctx.fill();
    }

    // импульсы
    ctx.shadowBlur = 12;
    for (i = 0; i < this.pulses.length; i++) {
      p = this.pulses[i];
      e = this.edges[p.e];
      a = this.nodes[e[0]];
      b = this.nodes[e[1]];
      var len = Math.hypot(b.sx - a.sx, b.sy - a.sy) || 1;
      p.t += p.v * dt * (300 / len + 0.4);
      if (p.t >= 1) {
        b.glow = 1;
        // продолжить на соседнем проводе из узла b, иначе — случайный
        var next = [];
        for (var k = 0; k < this.edges.length; k++) {
          if (k !== p.e && (this.edges[k][0] === e[1] || this.edges[k][1] === e[1])) next.push(k);
        }
        var ne = next.length ? next[Math.floor(this.rand() * next.length)] : Math.floor(this.rand() * this.edges.length);
        var ee = this.edges[ne];
        if (ee[1] === e[1]) { this.edges[ne] = [ee[1], ee[0]]; } // развернуть, чтобы шёл от b
        p.e = ne;
        p.t = 0;
        e = this.edges[ne];
        a = this.nodes[e[0]];
        b = this.nodes[e[1]];
      }
      var x = a.sx + (b.sx - a.sx) * p.t;
      var y = a.sy + (b.sy - a.sy) * p.t;
      var s = 1.6 + (1 - (a.depth + b.depth) / 2) * 1.8;
      ctx.shadowColor = "rgba(" + p.c + ",0.95)";
      ctx.fillStyle = "rgba(" + p.c + ",1)";
      ctx.beginPath();
      ctx.arc(x, y, s, 0, 6.2832);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
  };

  function frame(now) {
    var dt = Math.min(now - last, 50);
    last = now;
    for (var i = 0; i < scenes.length; i++) {
      scenes[i].angle += scenes[i].speed * dt * 16;
      scenes[i].draw(dt);
    }
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function start() {
    stop();
    if (!query.matches || document.hidden) return;
    for (var i = 0; i < scenes.length; i++) scenes[i].resize();
    if (reduce.matches) {
      for (var j = 0; j < scenes.length; j++) scenes[j].draw(0); // один статичный кадр
      return;
    }
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function init() {
    var left = document.getElementById("neurons-left");
    var right = document.getElementById("neurons-right");
    if (!left || !right || !left.getContext) return;
    scenes = [new Scene(left, 7, false), new Scene(right, 23, true)];
    start();
    window.addEventListener("resize", start);
    document.addEventListener("visibilitychange", start);
    if (query.addEventListener) {
      query.addEventListener("change", start);
      reduce.addEventListener("change", start);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
