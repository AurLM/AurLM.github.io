{
  const S = window.SITE, HOST = window.HOST || { missing: [] };
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = (k, v) => { try { v === undefined ? (v = localStorage.getItem(k)) : localStorage.setItem(k, v); } catch (e) { v = null; } return v; };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lang = store("lang");
  if (lang !== "en" && lang !== "fr") lang = (navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en";
  const T = k => S.ui[lang][k];
  const L = o => (o ? (o[lang] ?? o.en) : "");
  const img = (n, sm) => `media/img/${n}${sm ? "-sm" : ""}.webp`;
  const byId = id => S.projects.find(p => p.id === id);
  const isleOf = id => S.islands.find(i => i.spots.some(s => s[0] === id));
  const cats = p => p.cats.map(T).join(" · ");
  const meta = p => { const r = L(p.role), extra = p.cats.map(T).filter(c => !r.toLowerCase().includes(c.toLowerCase())); return [r, ...extra].join(" · "); };
  let tall = false, picked = null, current = null, boxList = [], boxI = 0;

  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const f = n => Math.round(n * 10) / 10;
  function smooth(pts) {
    const n = pts.length, P = i => pts[(i + n) % n];
    let d = `M${f(P(0)[0])},${f(P(0)[1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
    }
    return d + "Z";
  }
  function shape(isle, box) {
    const r = rng(isle.seed * 97 + 13), ph = [r() * 6, r() * 6, r() * 6], jit = Array.from({ length: 34 }, () => r());
    return k => smooth(jit.map((j, i) => {
      const a = i / jit.length * Math.PI * 2;
      const m = 1 + .07 * Math.sin(2 * a + ph[0]) + .05 * Math.sin(3 * a + ph[1]) + .035 * Math.sin(5 * a + ph[2]) + (j - .5) * .05;
      return [box[0] + Math.cos(a) * box[2] * m * k, box[1] + Math.sin(a) * box[3] * m * k];
    }));
  }
  const spotXY = (isle, s) => {
    const b = tall ? isle.tall : isle.land, o = tall && s[4] ? s[4] : [s[1], s[2]];
    return [b[0] + o[0] * b[2], b[1] + o[1] * b[3]];
  };
  const inEll = (x, y, b, k) => ((x - b[0]) / (b[2] * k)) ** 2 + ((y - b[1]) / (b[3] * k)) ** 2 <= 1;

  const tree = (s, c, r) => `<path class="ink" d="M0,0 q${f(r() * 2 - 1)},${-s * .5} 0,${-s * .7}"/>
    <path d="M${-s * .55},${-s * .8} q${-s * .15},${-s * .6} ${s * .35},${-s * .75} q${s * .5},${-s * .3} ${s * .65},${s * .2} q${s * .25},${s * .6} ${-s * .3},${s * .6} q${-s * .55},${s * .05} ${-s * .7},${-s * .05}z" fill="${c}" fill-opacity=".55" class="ink" style="stroke-width:2.5"/>
    <path class="ink" style="stroke-width:1.6" d="M${-s * .2},${-s * 1.05} q${s * .15},${-s * .12} ${s * .3},0"/>`;
  const pine = (s, c) => `<path d="M0,${-s * 1.7} L${s * .55},${-s * .75} L${s * .25},${-s * .78} L${s * .7},${-s * .1} L${-s * .7},${-s * .1} L${-s * .25},${-s * .78} L${-s * .55},${-s * .75}Z" fill="${c}" fill-opacity=".7" class="ink" style="stroke-width:2.5"/><path class="ink" d="M0,-${s * .1} v${s * .3}"/>`;
  const mount = s => `<path d="M${-s * 1.3},0 L${-s * .3},${-s * 1.5} L${s * .2},${-s * .9} L${s * .65},${-s * 1.25} L${s * 1.5},0" fill="#efe6d1" class="ink"/>
    <path class="ink" style="stroke-width:1.8" d="M${-s * .05},${-s * 1.1} l${s * .3},${s * .5} M${s * .15},${-s * .75} l${s * .3},${s * .55} M${s * .8},${-s * 1} l${s * .25},${s * .45} M${s * .95},${-s * .65} l${s * .22},${s * .4}"/>
    <path d="M${-s * .62},${-s * 1.03} L${-s * .3},${-s * 1.5} L${-s * .02},${-s * 1.08} l${-s * .14},${s * .1} l${-s * .14},${-s * .12} l${-s * .14},${s * .12}z" fill="#fffdf6" class="ink" style="stroke-width:2"/>`;
  const cube = s => `<path d="M0,${-s} L${s * .9},${-s * .5} L0,0 L${-s * .9},${-s * .5}Z" fill="#dcdad4" class="ink" style="stroke-width:2.2"/>
    <path d="M${-s * .9},${-s * .5} L0,0 L0,${s} L${-s * .9},${s * .5}Z" fill="#bfbcb5" class="ink" style="stroke-width:2.2"/>
    <path d="M0,0 L${s * .9},${-s * .5} L${s * .9},${s * .5} L0,${s}Z" fill="#a9a69f" class="ink" style="stroke-width:2.2"/>`;
  const house = (s, c) => `<path d="M${-s * .7},0 v${-s * .8} h${s * 1.4} v${s * .8}z" fill="#fffdf6" class="ink" style="stroke-width:2.2"/>
    <path d="M${-s * .9},${-s * .75} L0,${-s * 1.5} L${s * .9},${-s * .75}Z" fill="${c}" fill-opacity=".8" class="ink" style="stroke-width:2.2"/><path class="ink" style="stroke-width:2" d="M${-s * .1},0 v${-s * .4} h${s * .25} v${s * .4}"/>`;
  const bush = (s, c) => `<path d="M${-s * .7},0 q${-s * .2},${-s * .6} ${s * .3},${-s * .6} q${s * .3},${-s * .45} ${s * .6},0 q${s * .45},${s * .1} ${s * .2},${s * .6}z" fill="${c}" fill-opacity=".45" class="ink" style="stroke-width:2.2"/>`;
  const wave = (x, y, w) => `<path class="wave" d="M${f(x)},${f(y)} q${w / 4},${-w / 4} ${w / 2},0 t${w / 2},0"/>`;

  const R = S.route, M = R.main, nStops = M.length - 2;
  const isMain = id => M.includes(id);
  const stopNo = id => { const i = M.indexOf(id); return i > 0 && i < M.length - 1 ? i : 0; };
  function anchor(id) { for (let k = 0; k < 9 && !isMain(id); k++) { const p = R.side.find(q => q[1] === id); if (!p) break; id = p[0]; } return id; }
  function nextMain(id) { id = anchor(id); const i = M.indexOf(id); return i < 0 || i >= M.length - 1 ? M[1] : M[i + 1]; }
  const placeXY = id => { const isle = isleOf(id); return spotXY(isle, isle.spots.find(s => s[0] === id)); };
  const viaPts = (a, b) => { const v = R.via[`${a}>${b}`]; return v ? (tall ? v.tall : v.land) : []; };
  function openSmooth(pts) {
    const P = i => pts[Math.max(0, Math.min(pts.length - 1, i))];
    let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
    }
    return d;
  }
  let seen = new Set();
  try { seen = new Set(JSON.parse(store("seen") || "[]")); } catch (e) { }
  let here = "start";
  const remember = id => { seen.add(id); store("seen", JSON.stringify([...seen])); };

  const youSvg = `<g filter="url(#rough)"><ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(47,42,53,.2)"/>
    <circle cx="0" cy="-56" r="10" fill="#fffdf6" class="ink" style="stroke-width:2.5"/>
    <path class="ink" style="stroke-width:2.5" d="M0,-46 q2,16 0,26 M0,-20 l-9,20 M0,-20 l9,20 M0,-40 l-14,10 M0,-40 q11,-5 16,-20"/>
    <path class="ink" style="stroke-width:1.6" d="M-4,-58 v1 M4,-58 v1 M-4,-52 q4,3 8,0"/>
    <path d="M-12,-63 q12,-16 24,0z" fill="#d2453a" class="ink" style="stroke-width:2"/></g>`;
  function youXY(id) {
    const [x, y] = placeXY(id);
    if (id === "start") return [x - 56, y + 40];
    if (id === "contact") return [x - 62, y + 44];
    return [x + 104, y + 98];
  }
  function moveYou() { const g = $("you"); if (!g) return; const [x, y] = youXY(here); g.style.transform = `translate(${f(x)}px,${f(y)}px)`; }
  function marks() { document.querySelectorAll(".pol").forEach(g => g.classList.toggle("seen", seen.has(g.dataset.spot))); }

  function draw() {
    tall = innerWidth < 760 || innerHeight > innerWidth * 1.15;
    document.body.classList.toggle("tall", tall);
    const W = tall ? 760 : 1600, H = tall ? 2460 : 1000;
    const map = $("map");
    map.setAttribute("viewBox", `0 0 ${W} ${H}`);
    map.setAttribute("preserveAspectRatio", tall ? "xMidYMin meet" : "xMidYMid meet");
    let defs = `<filter id="rough" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>
      <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3"/></filter>`;
    let sea = "", lands = "", decor = "", labels = "", photos = "", paths = "";
    const holes = [], lab = {};

    const gpts = [], segs = [];
    M.forEach((id, i) => { gpts.push(placeXY(id)); if (i < M.length - 1) gpts.push(...viaPts(id, M[i + 1])); });
    for (let i = 0; i < gpts.length - 1; i++) segs.push([gpts[i], gpts[i + 1]]);
    R.side.forEach(([a, b]) => segs.push([placeXY(a), placeXY(b)]));
    const nearPath = (x, y) => segs.some(([p, q]) => {
      const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(p[0] + t * dx - x, p[1] + t * dy - y) < 26;
    });

    S.islands.forEach(isle => {
      const b = tall ? isle.tall : isle.land, blob = shape(isle, b), c = isle.color;
      defs += `<pattern id="h-${isle.id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(${isle.seed * 17 % 60 + 20})"><line x1="0" y1="0" x2="0" y2="9" stroke="${c}" stroke-width="3.2" stroke-opacity=".55"/></pattern>`;
      sea += `<path d="${blob(1.08)}" class="ring" style="stroke-dasharray:18 12"/><path d="${blob(1.17)}" class="ring" style="stroke-dasharray:8 16;opacity:.5"/>`;
      lands += `<path d="${blob(1)}" fill="#f6eedb"/><path d="${blob(.985)}" fill="url(#h-${isle.id})" filter="url(#pencil)"/><path d="${blob(1)}" class="ink coast"/>`;
      const name = L(isle.name);
      if (name) {
        const ny = isle.id === "home" ? b[1] - b[3] - (tall ? 34 : 26) : b[1] - b[3] * .83, nw = name.length * 27;
        labels += `<text class="isleName" x="${b[0]}" y="${ny}" text-anchor="middle" transform="rotate(${isle.seed % 2 ? -2 : 1.5} ${b[0]} ${ny})">${esc(name)}</text>
          <path class="ink" style="stroke:${c};stroke-width:4" d="M${b[0] - nw / 2},${ny + 12} q${nw / 4},8 ${nw / 2},0 t${nw / 2},-2"/>`;
        holes.push([b[0] - nw / 2 - 10, ny - 60, b[0] + nw / 2 + 10, ny + 24]);
        lab[isle.id] = [b[0] + nw / 2, ny];
      }
      isle.spots.forEach(s => {
        const [x, y] = spotXY(isle, s), id = s[0];
        holes.push(id === "start" ? [x - 100, y - 90, x + 100, y + 70] : id === "contact" ? [x - 70, y - 130, x + 70, y + 90] : [x - 104, y - 100, x + 104, y + 96]);
      });
      const r = rng(isle.seed * 31 + 5), items = [], max = isle.id === "lighthouse" ? 0 : isle.id === "home" ? 12 : 150;
      const tries = Math.round(b[2] * b[3] / 120);
      for (let i = 0; i < tries && items.length < max; i++) {
        const x = b[0] + (r() * 2 - 1) * b[2], y = b[1] + (r() * 2 - 1) * b[3];
        if (!inEll(x, y, b, .86)) continue;
        if (holes.some(h => x > h[0] && x < h[2] && y > h[1] && y < h[3] + 26)) continue;
        if (nearPath(x, y - 12)) continue;
        if (items.some(it => Math.hypot(it.x - x, it.y - y) < 27)) continue;
        const k = r(), s = 18 + r() * 12;
        let g;
        if (isle.id === "level" && k < .14) g = mount(s * 1.3);
        else if (k < .22) g = cube(s * .8);
        else if (k < .29) g = house(s, isle.id === "level" ? "#c96f4a" : c);
        else if (k < .55) g = tree(s, "#6fa35a", r);
        else if (k < .8) g = pine(s, "#4f8a55");
        else g = bush(s, "#8bb86c");
        items.push({ x, y, g });
      }
      items.sort((a, b2) => a.y - b2.y).forEach(it => (decor += `<g transform="translate(${f(it.x)},${f(it.y)})">${it.g}</g>`));

      isle.spots.forEach((s, i) => {
        const [x, y] = spotXY(isle, s), id = s[0], rot = (rng(id.length * 7 + i * 13)() * 10 - 5).toFixed(1), cap = esc(L(s[3]));
        const head = `<g class="pol${picked === id ? " on" : ""}${seen.has(id) ? " seen" : ""}" data-spot="${id}" tabindex="0" role="button"`;
        if (id === "start") {
          photos += `${head} aria-label="${cap}" transform="translate(${f(x)},${f(y)})"><g class="card" style="--r:-3deg" filter="url(#rough)">
            <ellipse cx="0" cy="40" rx="36" ry="10" fill="#d9c9a5" class="ink" style="stroke-width:2.2"/><path class="ink" style="stroke-width:4.5" d="M0,42 V-60"/>
            <path d="M2,-58 q22,-9 46,4 q-13,11 0,25 q-22,-11 -46,-4z" fill="#d2453a" class="ink" style="stroke-width:2.5"/></g>
            <text class="cap" y="82" text-anchor="middle">${cap}</text></g>`;
          return;
        }
        if (id === "contact") {
          photos += `${head} aria-label="${esc(T("contact"))}" transform="translate(${f(x)},${f(y)})"><g class="card" style="--r:0deg" filter="url(#rough)">
            <path class="beam" d="M0,-82 L-150,-118 L-150,-50Z M0,-82 L150,-118 L150,-50Z"/>
            <path d="M-26,40 L-16,-70 L16,-70 L26,40Z" fill="#fffdf6" class="ink"/>
            <path d="M-23,8 L-21,-18 L21,-18 L23,8Z M-19,-40 L-17,-58 L17,-58 L19,-40Z" fill="#d2453a" class="ink" style="stroke-width:2.2"/>
            <path d="M-20,-70 h40 v-24 h-40z" fill="#ffe27a" class="ink"/><path d="M-27,-94 L0,-118 L27,-94Z" fill="#d2453a" class="ink"/>
            <path class="ink" style="stroke-width:2" d="M-8,40 v-16 h16 v16"/></g>
            <text class="cap" y="76" text-anchor="middle">${cap}</text><text class="exit" y="102" text-anchor="middle">${esc(T("exitTag"))}</text>
            <path class="tick" d="M34,-56 l10,13 l22,-30"/></g>`;
          return;
        }
        const pic = id === "about" ? S.about.portrait : byId(id).cover, n = stopNo(id);
        photos += `${head} aria-label="${esc(id === "about" ? T("about") : L(byId(id).title))}" transform="translate(${f(x)},${f(y)})">
          <g class="card" style="--r:${rot}deg"><rect class="shadow" x="-91" y="-89" width="190" height="180" rx="2"/><rect class="frame" x="-95" y="-95" width="190" height="180" rx="2"/>
          <image href="${img(pic, true)}" x="-85" y="-85" width="170" height="114" preserveAspectRatio="xMidYMid slice"/>
          <text class="cap" y="66" text-anchor="middle">${cap}</text>
          <rect class="tape" x="-32" y="-106" width="64" height="22" transform="rotate(${-rot * 1.4})"/>
          ${n ? `<g transform="translate(-90,-90)" filter="url(#rough)"><circle r="20" fill="#d2453a" class="ink" style="stroke-width:2.5"/><text class="num" y="9" text-anchor="middle">${n}</text></g>` : ""}
          <path class="tick" d="M62,-100 l10,13 l22,-30"/></g></g>`;
      });
    });

    R.side.forEach(([a, b]) => {
      const [x0, y0] = placeXY(a), [x1, y1] = placeXY(b);
      paths += `<path class="ink trail" d="M${f(x0)},${f(y0)} Q${f((x0 + x1) / 2 + (y1 - y0) * .15)},${f((y0 + y1) / 2 - (x1 - x0) * .15)} ${f(x1)},${f(y1)}"/>`;
    });
    const at = {};
    M.forEach((id, i) => {
      const v = R.via[`${id}>${M[i + 1]}`]; if (!v) return;
      const p = tall ? v.tall : v.land;
      if (v.kind === "bridge") {
        const [a, q] = p, dx = q[0] - a[0], dy = q[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = -uy * 15, ny = ux * 15;
        const s0 = [a[0] - ux * 26, a[1] - uy * 26], s1 = [q[0] + ux * 26, q[1] + uy * 26];
        paths += `<path d="M${f(s0[0] + nx)},${f(s0[1] + ny)} L${f(s1[0] + nx)},${f(s1[1] + ny)} L${f(s1[0] - nx)},${f(s1[1] - ny)} L${f(s0[0] - nx)},${f(s0[1] - ny)}Z" fill="#c9a77c" class="ink"/>`;
        for (let t = 9; t < l + 52; t += 13) paths += `<path class="ink" style="stroke-width:1.8" d="M${f(s0[0] + ux * t + nx)},${f(s0[1] + uy * t + ny)} L${f(s0[0] + ux * t - nx)},${f(s0[1] + uy * t - ny)}"/>`;
        [s0, s1].forEach(e => [1, -1].forEach(k => (paths += `<circle cx="${f(e[0] + nx * k * 1.1)}" cy="${f(e[1] + ny * k * 1.1)}" r="5" fill="#8a6a4f" class="ink" style="stroke-width:2"/>`)));
        at.bridge = [(a[0] + q[0]) / 2, (a[1] + q[1]) / 2];
      }
      if (v.kind === "stones") {
        const a = p[p.length - 1], q = placeXY(M[i + 1]);
        for (let t = .1; t < .95; t += .14) {
          const x = a[0] + (q[0] - a[0]) * t, y = a[1] + (q[1] - a[1]) * t;
          if (S.islands.some(isle => inEll(x, y, tall ? isle.tall : isle.land, .97))) continue;
          paths += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="15" ry="8" fill="#d8d2c4" class="ink" style="stroke-width:2.2"/>`;
        }
      }
      if (v.kind === "boat") at.boat = p[1];
    });
    const gd = openSmooth(gpts);
    paths += `<path d="${gd}" class="goldHalo"/><path id="gold" d="${gd}" class="gold"/><g id="chevs"></g>`;
    if (at.boat) {
      const [bx, by] = at.boat;
      paths += `<g transform="translate(${bx},${by - 8})"><g transform="scale(${tall ? 1 : -1},1)"><path d="M-34,0 h68 l-12,16 h-44z" fill="#b86b4b" class="ink"/><path class="ink" d="M0,0 v-52"/>
        <path d="M2,-50 q30,22 4,44z" fill="#fffdf6" class="ink"/><path d="M-2,-44 q-22,18 -4,40z" fill="#fffdf6" class="ink"/><path d="M0,-52 l14,-5 l-14,-4" fill="#d2453a" class="ink" style="stroke-width:2"/></g></g>`;
    }

    const r = rng(42), waves = [];
    for (let i = 0; i < 400 && waves.length < (tall ? 44 : 46); i++) {
      const x = 30 + r() * (W - 60), y = (tall ? 120 : 110) + r() * (H - (tall ? 150 : 140));
      if (S.islands.some(isle => inEll(x, y, tall ? isle.tall : isle.land, 1.3))) continue;
      if (nearPath(x, y)) continue;
      if (waves.some(w => Math.hypot(w[0] - x, w[1] - y) < 70)) continue;
      waves.push([x, y]); sea += wave(x, y, 22 + r() * 18);
    }
    for (let i = 0; i < 8; i++) {
      const x = 80 + r() * (W - 160), y = (tall ? 140 : 120) + r() * (H * .8), s = 8 + r() * 6;
      if (!S.islands.some(isle => inEll(x, y, tall ? isle.tall : isle.land, 1.15)) && !nearPath(x, y)) sea += `<path class="ink" style="stroke-width:2.2" d="M${f(x - s)},${f(y - s * .4)} q${f(s * .5)},${f(-s * .6)} ${f(s)},0 q${f(s * .5)},${f(-s * .6)} ${f(s)},0"/>`;
    }
    const comp = tall ? [655, 2330] : [930, 125];
    sea += `<g transform="translate(${comp[0]},${comp[1]})"><circle r="44" fill="#f6eedb" fill-opacity=".6" class="ink"/><circle r="36" class="ink" style="stroke-width:1.5;stroke-dasharray:3 6"/>
      <path d="M0,-40 L8,-8 L40,0 L8,8 L0,40 L-8,8 L-40,0 L-8,-8Z" fill="#fffdf6" class="ink" style="stroke-width:2.2"/><path d="M0,-40 L8,-8 L0,0 Z M40,0 L8,8 L0,0Z M0,40 L-8,8 L0,0Z M-40,0 L-8,-8 L0,0Z" fill="#2f2a35"/>
      <text y="-52" text-anchor="middle" class="isleName" style="font-size:30px">N</text></g>`;

    const [yx, yy] = youXY(here);
    map.innerHTML = `<defs>${defs}</defs><g filter="url(#rough)">${sea}</g><g filter="url(#rough)">${lands}${decor}</g><g filter="url(#rough)">${paths}</g>${labels}
      <g id="photos">${photos}</g><g id="you" style="transform:translate(${f(yx)}px,${f(yy)}px)">${youSvg}</g>`;

    const gp = $("gold");
    if (gp && gp.getTotalLength) {
      const len = gp.getTotalLength(); let ch = "";
      for (let l = 40; l < len - 30; l += 70) {
        const a = gp.getPointAtLength(l), b = gp.getPointAtLength(l + 3);
        ch += `<path class="chev" transform="translate(${f(a.x)},${f(a.y)}) rotate(${f(Math.atan2(b.y - a.y, b.x - a.x) * 57.296)})" d="M-4,-6 L3,0 L-4,6"/>`;
      }
      $("chevs").innerHTML = ch;
    }
  }

  const goBtn = (id, label, fill) => `<button type="button" class="hb${fill ? " fill" : ""}" data-go="${id}">${esc(label)} →</button>`;
  function pick(id) {
    picked = id; here = id; remember(id);
    document.querySelectorAll(".pol").forEach(g => g.classList.toggle("on", g.dataset.spot === id));
    marks(); moveYou();
    const c = $("card"), isle = isleOf(id), n = stopNo(id), nxt = nextMain(id);
    c.style.setProperty("--c", id === "start" || isMain(id) ? "#d2453a" : isle.color);
    const tag = t => `<p class="tag">${esc(t)}</p>`;
    let h;
    if (id === "start") h = `${tag(T("home"))}<h2>${esc(L(isle.spots[0][3]))}</h2><p>${esc(T("startLine"))}</p><div class="btns">${goBtn(nxt, T("begin"), 1)}</div>`;
    else if (id === "contact") h = `${tag(T("exitTag"))}<h2>${esc(T("contact"))}</h2>${M.slice(1, -1).every(m => seen.has(m)) ? `<p class="done">${esc(T("done"))}</p>` : ""}<p>${esc(T("contactLine"))}</p>
      <div class="btns"><a class="hb fill" href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="hb" href="media/docs/${S.cv[lang]}" target="_blank" rel="noopener">${esc(T("resume"))}</a></div>`;
    else if (id === "about") h = `${tag(T("side"))}<img src="${img(S.about.portrait, true)}" alt=""><h2>${esc(S.name)}</h2><p class="meta">${esc(T("role"))}</p><p>${esc(T("aboutLine"))}</p>
      <div class="btns"><a class="hb fill" href="#about">${esc(T("about"))} →</a>${goBtn(nxt, T("backPath"))}</div>`;
    else {
      const p = byId(id); let t = L(p.text)[0].split(/(?<=[.!?])\s/)[0];
      if (t.length > 190) t = t.slice(0, 185).replace(/\s\S*$/, "") + "…";
      h = `${tag(n ? T("stop")(n, nStops) : T("side"))}<img src="${img(p.cover, true)}" alt=""><h2>${esc(L(p.title))}</h2><p class="meta">${esc(meta(p))}</p><p>${esc(t)}</p>
        <div class="btns"><a class="hb fill" href="#${id}">${esc(T("open"))} →</a>${goBtn(n ? nxt : anchor(id), n ? T("nextStop") : T("backPath"))}</div>`;
    }
    show(h);
  }
  function show(h) {
    const c = $("card");
    $("cardIn").innerHTML = h;
    c.hidden = false;
    c.style.animation = "none"; void c.offsetWidth; c.style.animation = "";
  }
  function go(id) {
    pick(id);
    if (!tall) return;
    const [, y] = placeXY(id), r = $("map").getBoundingClientRect(), k = r.width / 760;
    scrollTo({ top: Math.max(0, r.top + scrollY + (y - 110) * k - 12), behavior: still ? "auto" : "smooth" });
  }
  function unpick() {
    picked = null; $("card").hidden = true;
    document.querySelectorAll(".pol.on").forEach(g => g.classList.remove("on"));
  }

  function list(show) {
    if (!show) { $("list").hidden = true; return; }
    $("listIn").innerHTML = S.islands.filter(isle => isle.spots.some(s => s[0] !== "contact" && s[0] !== "start")).map(isle => `<div class="group" style="--c:${isle.color};--cl:${isle.color}77"><h3>${esc(L(isle.name))}</h3><div class="rows">${
      isle.spots.filter(s => s[0] !== "contact" && s[0] !== "start").map(s => {
        const id = s[0], p = byId(id);
        const n = stopNo(id);
        return `<a href="#${p ? id : "about"}"><img src="${img(p ? p.cover : S.about.portrait, true)}" alt="" loading="lazy"><span><b>${n ? `<i class="n" title="${esc(T("stop")(n, nStops))}">${n}</i> ` : ""}${esc(p ? L(p.title) : T("about"))}</b><small>${esc(p ? meta(p) : T("role"))}</small></span></a>`;
      }).join("")}</div></div>`).join("");
    $("list").hidden = false;
    $("listClose").focus();
  }

  function docLink(d) {
    const label = esc(d[lang] || d.en), mb = S.sizes[d.f];
    if (HOST.missing.includes(d.f)) return `<span class="off">${label}: ${esc(T("missing"))}</span>`;
    return `<a href="media/docs/${encodeURI(d.f)}" target="_blank" rel="noopener">${label} ↗<small>PDF${mb ? ` · ${mb} MB` : ""}</small></a>`;
  }
  const bar = id => `<div class="vbar"><a class="hb" href="#map:${id}" id="vBack">← ${esc(T("back"))}</a><div><button type="button" class="hb" id="vList">${esc(T("list"))}</button><button type="button" class="hb" id="vLang" aria-label="${esc(T("lang"))}">${lang === "en" ? "FR" : "EN"}</button></div></div>`;
  function view(p) {
    const mi = M.indexOf(p.id), sp = R.side.find(q => q[0] === p.id && !isMain(q[1]));
    const nx = mi > 0 ? M[mi + 1] : sp ? sp[1] : nextMain(p.id), lbl = mi > 0 ? T("nextStop") : sp ? T("side") : T("backPath"), next = byId(nx);
    const nextHtml = next ? `<a class="nextp" href="#${nx}"><img src="${img(next.cover, true)}" alt="" loading="lazy"><span><small>${esc(lbl)} →</small><b>${esc(L(next.title))}</b></span></a>`
      : `<a class="nextp" href="#map:${nx}"><span><small>${esc(lbl)} →</small><b>${esc(nx === "contact" ? T("contact") + " · " + T("exitTag") : nx)}</b></span></a>`;
    const docs = (p.docs || []).filter(d => !d.lang || d.lang === lang);
    const roles = p.roles ? L(p.roles) : [];
    const figs = p.gallery.filter(g => g !== p.cover), r = rng(p.id.length * 11);
    boxList = [p.cover, ...figs];
    const loop = v => `<video ${still ? "" : "autoplay"} muted loop playsinline controls poster="${img(v)}"><source src="media/video/${v}.mp4" type="video/mp4"></video>`;
    const notes = (roles.length ? `<div class="note"><h3>${esc(T("myRole"))}</h3>${roles.map(x => `<p><b>${esc(x[0])}</b><br>${esc(x[1])}</p>`).join("")}</div>` : "") +
      (docs.length || p.link ? `<div class="note"><h3>${esc(T("docs"))}</h3>${docs.map(docLink).join("")}${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(T("play"))} ↗<small>${esc(p.link.replace("https://", ""))}</small></a>` : ""}</div>` : "");
    $("view").style.setProperty("--c", isleOf(p.id).color); $("view").style.setProperty("--cl", isleOf(p.id).color + "66");
    $("view").innerHTML = bar(p.id) + `<div class="page">
      ${mi > 0 ? `<p class="stopTag">${esc(T("stop")(mi, nStops))}</p>` : `<p class="stopTag side">${esc(T("side"))}</p>`}<h1>${esc(L(p.title))}</h1><p class="meta">${esc(meta(p))}</p>
      <button type="button" class="photo" data-g="0" aria-label="${esc(T("gallery"))} 1"><img src="${img(p.cover)}" alt=""></button>
      <div class="cols"><div class="txt">${L(p.text).map(t => `<p>${esc(t)}</p>`).join("")}</div><div>${notes}</div></div>
      ${p.blocks ? `<section class="sec"><h2>${esc(T("features"))}</h2>${p.blocks.map(b => `<div class="block"><div class="bm">${b.loop ? loop(b.loop) : `<img src="${img(b.img)}" alt="" loading="lazy">`}</div>
        <div><h3>${esc(L(b.h))}</h3><p>${esc(L(b.p))}</p></div></div>`).join("")}</section>` : ""}
      ${p.features ? `<section class="sec lists"><div><h3>${esc(T("features"))}</h3><ul>${L(p.features).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div><h3>${esc(T("controls"))}</h3><ul>${L(p.controls).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></section>` : ""}
      ${p.video ? `<section class="sec"><h2>${esc(T("video"))}</h2><div class="vid${p.video.tall ? " tall" : ""}"><video controls preload="metadata" playsinline poster="${img(p.video.poster)}"><source src="media/video/${p.video.src}.mp4" type="video/mp4"></video></div></section>` : ""}
      ${figs.length ? `<section class="sec"><h2>${esc(T("gallery"))}</h2><div class="figs">${figs.map((g, k) =>
        `<figure><button type="button" data-g="${k + 1}" style="--r:${(r() * 4 - 2).toFixed(1)}deg" aria-label="${esc(T("gallery"))} ${k + 2}"><img src="${img(g, true)}" alt="" loading="lazy"><figcaption>${esc(T("fig"))} ${k + 2}</figcaption></button></figure>`).join("")}</div></section>` : ""}
      ${nextHtml}
    </div>`;
  }
  function aboutView() {
    const A = S.about;
    $("view").style.setProperty("--c", isleOf("about").color); $("view").style.setProperty("--cl", isleOf("about").color + "66");
    $("view").innerHTML = bar("about") + `<div class="page"><h1>${esc(T("about"))}</h1>
      <div class="aboutp"><figure class="photo"><img src="${img(A.portrait)}" alt="${esc(S.name)}"><figcaption>${esc(S.name)}</figcaption></figure>
      <div><p class="bio">${esc(A[lang])}</p>
        <section class="sec"><h2>${esc(T("experience"))}</h2>${[...A.jobs].reverse().map(j => `<div class="job"><small>${esc(L(j.years))}${L(j.where) ? ` · ${esc(L(j.where))}` : ""}</small>
          <b>${esc(j.place)}</b>${esc(L(j.title))}<p>${esc(L(j.text))}${j.project ? ` <a href="#${j.project}">→</a>` : ""}</p></div>`).join("")}</section>
        <section class="sec"><h2>${esc(T("tools"))}</h2><ul class="tools">${A.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
        <section class="sec"><h2>${esc(T("contact"))}</h2><div style="display:flex;flex-wrap:wrap;gap:12px"><a class="hb fill" href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="hb" href="media/docs/${S.cv[lang]}" target="_blank" rel="noopener">${esc(T("resume"))}</a></div></section>
      </div></div></div>`;
  }
  function open(id) {
    current = id; list(false); here = id; remember(id);
    id === "about" ? aboutView() : view(byId(id));
    const v = $("view"); v.hidden = false; v.style.animation = "none"; void v.offsetWidth; v.style.animation = ""; v.scrollTop = 0;
    document.title = `${id === "about" ? T("about") : L(byId(id).title)} · ${S.name}`;
    $("vBack").focus({ preventScroll: true });
  }
  function closeView() {
    if (current === null) return;
    $("view").hidden = true; $("view").innerHTML = ""; current = null; document.title = S.name;
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (byId(h) || h === "about") return open(h);
    closeView();
    const m = h.startsWith("map:") ? h.slice(4) : "";
    if (m && S.islands.some(i => i.spots.some(s => s[0] === m))) { moveYou(); marks(); go(m); }
  }

  function texts() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(e => (e.textContent = T(e.dataset.t)));
    $("cvTop").href = "media/docs/" + S.cv[lang];
    $("lang").textContent = lang === "en" ? "FR" : "EN";
    $("lang").setAttribute("aria-label", T("lang"));
    const line = d => `<svg viewBox="0 0 44 14" aria-hidden="true"><path class="goldHalo" d="M3,8 q10,-7 19,0 t19,0" style="stroke-width:10"/><path class="${d}" d="M3,8 q10,-7 19,0 t19,0"/></svg>`;
    $("legend").innerHTML = `<button type="button" class="hb" id="legOpen">? ${esc(T("legend"))}</button><button type="button" class="x" id="legClose" aria-label="${esc(T("close"))}">×</button><p class="lgH">${esc(T("hint"))}</p><ul>
      <li>${line("gold")}${esc(T("lgGold"))}</li><li>${line("ink trail")}${esc(T("lgSide"))}</li>
      <li><svg viewBox="-22 -80 44 86" aria-hidden="true">${youSvg}</svg>${esc(T("you"))}</li>
      <li><svg viewBox="0 0 30 26" aria-hidden="true"><path class="tick" style="display:inline" d="M4,14 l8,9 l15,-20"/></svg>${esc(T("lgSeen"))}</li></ul>`;
  }
  function setLang(l) {
    lang = l; store("lang", l);
    texts(); draw();
    if (picked) pick(picked);
    if (!$("list").hidden) list(true);
    if (current) { const y = $("view").scrollTop; current === "about" ? aboutView() : view(byId(current)); $("view").scrollTop = y; }
  }

  function box(i) {
    boxI = (i + boxList.length) % boxList.length;
    $("boxImg").src = img(boxList[boxI]);
    $("boxCount").textContent = `${boxI + 1} / ${boxList.length}`;
    $("box").hidden = false;
  }
  const unbox = () => ($("box").hidden = true);

  document.addEventListener("click", e => {
    const g = e.target.closest("[data-g]");
    if (g) return box(+g.dataset.g);
    if (e.target.closest("#lang, #vLang")) return setLang(lang === "en" ? "fr" : "en");
    const pol = e.target.closest(".pol");
    if (pol) return pick(pol.dataset.spot);
    const gb = e.target.closest("[data-go]");
    if (gb) return go(gb.dataset.go);
    if (e.target.closest("#followBtn")) return go(nextMain(here));
    if (e.target.closest("#legClose")) return $("legend").classList.add("closed");
    if (e.target.closest("#legOpen")) return $("legend").classList.remove("closed");
    if (e.target.closest("#cardClose")) return unpick();
    if (e.target.closest("#listBtn, #vList")) return list(true);
    if (e.target.closest("#listClose") || e.target.id === "list") return list(false);
    const ln = e.target.closest('a[href^="#"]');
    if (ln && ln.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
  });
  document.addEventListener("dblclick", e => {
    const pol = e.target.closest(".pol");
    if (!pol) return;
    const id = pol.dataset.spot;
    if (byId(id) || id === "about") location.hash = id;
    else if (id === "start") go(nextMain(id));
  });
  addEventListener("keydown", e => {
    if (!$("box").hidden) {
      if (e.key === "Escape") unbox();
      if (e.key === "ArrowRight") box(boxI + 1);
      if (e.key === "ArrowLeft") box(boxI - 1);
      return;
    }
    if (e.key === "Escape") {
      if (!$("list").hidden) return list(false);
      if (current) { location.hash = "map:" + current; return; }
      unpick();
    }
    const ae = document.activeElement;
    if ((e.key === "Enter" || e.key === " ") && ae && ae.classList) {
      if (ae.classList.contains("pol")) { e.preventDefault(); pick(ae.dataset.spot); }
    }
  });
  $("boxClose").onclick = unbox;
  $("boxPrev").onclick = () => box(boxI - 1);
  $("boxNext").onclick = () => box(boxI + 1);
  $("box").addEventListener("click", e => { if (e.target.id === "box") unbox(); });
  let sx = null;
  $("box").addEventListener("pointerdown", e => (sx = e.clientX));
  $("box").addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) box(boxI + (e.clientX < sx ? 1 : -1)); sx = null; });
  addEventListener("hashchange", route);
  let rt = 0;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if ((innerWidth < 760 || innerHeight > innerWidth * 1.15) !== tall) draw(); }, 150); });

  texts(); draw(); route();
  if (!tall && innerHeight < 900) $("legend").classList.add("closed");
}
