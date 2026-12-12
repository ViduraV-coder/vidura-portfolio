import { HERO_SCENES } from '../../data/heroScenes';

// the markup for a painted service-page hero: the painting, then everything that moves on it, from the
// positions in data/heroScenes.js. built once into the page's html (scripts/prerender.mjs), so it is a
// plain string of <i> elements with inline positions, and all the motion is css plus svg filters (no
// script). styles are the .ph- rules in service.css. every value here is fixed data, never user input

const W = 1672;
const H = 941;
const px = (n) => `${+((n / W) * 100).toFixed(3)}%`;
const py = (n) => `${+((n / H) * 100).toFixed(3)}%`;
// a seeded random, so the stars and fireflies land in the same places every build
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

const mask = (x, y, rx, ry, soft = 42) =>
  `radial-gradient(ellipse ${px(rx)} ${py(ry)} at ${px(x)} ${py(y)}, #000 ${soft}%, transparent 100%)`;

// a piece of the painting cut to a box: the box's size and the painting's position inside it
function part(x, y, w, h) {
  const bx = w >= W ? 0 : (x / (W - w)) * 100;
  const by = h >= H ? 0 : (y / (H - h)) * 100;
  return (
    `left:${px(x)};top:${py(y)};width:${px(w)};height:${py(h)};` +
    `background-size:${+((W / w) * 100).toFixed(2)}% ${+((H / h) * 100).toFixed(2)}%;` +
    `background-position:${+bx.toFixed(3)}% ${+by.toFixed(3)}%`
  );
}

// the soft edge of a rippling patch: the moving copy fades out towards each edge (left, top, right,
// bottom as a share of the box), so it blends into the still painting under it with no seam. a side
// with 0 has no fade (the edge of the painting, or a cut-out with its own soft outline)
function fadeMask(fade) {
  const [l, t, r, b] = Array.isArray(fade) ? fade : [fade, fade, fade, fade];
  if (!l && !t && !r && !b) return '';
  const pc = (n) => `${+(n * 100).toFixed(1)}%`;
  const across = `linear-gradient(90deg,transparent,#000 ${pc(l)},#000 ${pc(1 - r)},transparent)`;
  const down = `linear-gradient(180deg,transparent,#000 ${pc(t)},#000 ${pc(1 - b)},transparent)`;
  return (
    `;-webkit-mask-image:${across},${down};-webkit-mask-composite:source-in` +
    `;mask-image:${across},${down};mask-composite:intersect`
  );
}

// a ripple (cloth, leaves, water): slowly changing noise moves the pixels of a copy of the painting.
// axis x or y keeps the movement to one direction (the other channel is held at the middle, no move)
function ripple(id, scale, freq, secs, axis) {
  const [a, b] = freq.split(' ').map(Number);
  const R = axis === 'y' ? '0 0 0 0 .5' : '1 0 0 0 0';
  const G = axis === 'x' ? '0 0 0 0 .5' : '0 1 0 0 0';
  const to = `${+(a * 1.35).toFixed(4)} ${+(b * 1.2).toFixed(4)}`;
  return (
    `<filter id="${id}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">` +
    `<feTurbulence type="fractalNoise" baseFrequency="${a} ${b}" numOctaves="1" seed="${(id.length * 7) % 13}">` +
    `<animate attributeName="baseFrequency" dur="${secs}s" values="${a} ${b};${to};${a} ${b}" repeatCount="indefinite"/></feTurbulence>` +
    `<feColorMatrix type="matrix" values="${R} ${G} 0 0 0 0 0 0 0 0 0 0 1" result="n"/>` +
    `<feDisplacementMap in="SourceGraphic" in2="n" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`
  );
}

// the rippling patches and the cut-out parts. returns the parts (under the lights and rain) and the
// particles (on top of everything)
function extras(key, s) {
  const parts = [];
  const defs = [];
  (s.wobble || []).forEach(([x, y, w, h, sc, f, d, fade, axis], i) => {
    const id = `ph-${key}-w${i}`;
    defs.push(ripple(id, sc, f, d, axis));
    parts.push(
      `<i class="ph-part" style="${part(x, y, w, h)};filter:url(#${id})${fadeMask(fade)}"></i>`,
    );
  });
  const [sheetW, sheetH] = s.sheet;
  s.cuts.forEach((c, i) => {
    const [x, y, w, h] = c.box;
    const [ax, ay] = c.at;
    const [kind, deg, d, n = 0] = c.anim;
    const bx = sheetW === w ? 0 : (ax / (sheetW - w)) * 100;
    const by = sheetH === h ? 0 : (ay / (sheetH - h)) * 100;
    let style =
      `left:${px(x)};top:${py(y)};width:${px(w)};height:${py(h)};` +
      `background-size:${+((sheetW / w) * 100).toFixed(3)}% ${+((sheetH / h) * 100).toFixed(3)}%;` +
      `background-position:${+bx.toFixed(3)}% ${+by.toFixed(3)}%;` +
      `transform-origin:${+(((c.pivot[0] - x) / w) * 100).toFixed(2)}% ${+(((c.pivot[1] - y) / h) * 100).toFixed(2)}%;` +
      `--deg:${deg}deg;--d:${d}s`;
    // the bunting flags each start a little later than the one before, so a wave runs along the string
    if (kind === 'flag') style += `;animation-delay:-${(n * 0.21).toFixed(2)}s`;
    if (c.rustle) {
      const id = `ph-${key}-r${i}`;
      defs.push(ripple(id, c.rustle[0], c.rustle[1], c.rustle[2], 'xy'));
      style += `;filter:url(#${id})`;
    }
    parts.push(`<i class="ph-cut ph-${kind}" style="${style}"></i>`);
  });
  if (defs.length) {
    parts.unshift(
      `<svg class="ph-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${defs.join('')}</defs></svg>`,
    );
  }

  const out = [];
  if (s.fireflies) {
    const r = rnd(s.fireflies.seed);
    for (let i = 0; i < s.fireflies.n; i++) {
      const x = s.fireflies.x[0] + r() * (s.fireflies.x[1] - s.fireflies.x[0]);
      const y = s.fireflies.y[0] + r() * (s.fireflies.y[1] - s.fireflies.y[0]);
      out.push(
        `<i class="ph-fly ph-fly--${i % 3}" style="left:${px(x)};top:${py(y)};--d:${(6 + r() * 6).toFixed(1)}s;--b:${(1.6 + r() * 2.2).toFixed(1)}s;animation-delay:-${(r() * 8).toFixed(1)}s,-${(r() * 3).toFixed(1)}s"></i>`,
      );
    }
  }
  for (const [y, n, d, delay] of s.birds || []) {
    let birds = '';
    for (let i = 0; i < n; i++) {
      birds += `<b style="left:${i * 1.6 + (i % 2) * 0.6}%;top:${(i % 2) * 14 + i * 6}%;animation-delay:-${(i * 0.13).toFixed(2)}s"><u></u><u></u></b>`;
    }
    out.push(
      `<i class="ph-flock" style="top:${py(y)};--d:${d}s;animation-delay:${delay}s">${birds}</i>`,
    );
  }
  for (const [x, y, d, delay] of s.shoot || []) {
    out.push(
      `<i class="ph-shoot" style="left:${px(x)};top:${py(y)};--d:${d}s;animation-delay:${delay}s"></i>`,
    );
  }
  for (const [x, y, n] of s.moths || []) {
    for (let i = 0; i < n; i++) {
      out.push(
        `<i class="ph-orbit" style="left:${px(x)};top:${py(y)};--d:${(2.2 + i * 0.9).toFixed(1)}s;--r:${22 + i * 14}px;animation-direction:${i % 2 ? 'reverse' : 'normal'}"><b></b></i>`,
      );
    }
  }
  if (s.leaves) {
    const r = rnd(s.leaves.seed);
    for (let i = 0; i < s.leaves.n; i++) {
      const x = s.leaves.from[0] + r() * 260;
      const y = s.leaves.from[1] + r() * 200;
      out.push(
        `<i class="ph-leaf" style="left:${px(x)};top:${py(y)};--d:${(9 + r() * 6).toFixed(1)}s;animation-delay:-${(r() * 14).toFixed(1)}s"><b></b></i>`,
      );
    }
  }
  s.drips?.forEach(([x, y], i) => {
    out.push(
      `<i class="ph-drip" style="left:${px(x)};top:${py(y)};--d:${(1.6 + (i % 4) * 0.35).toFixed(2)}s;animation-delay:-${((i * 0.73) % 2).toFixed(2)}s"></i>`,
    );
  });
  if (s.ripplesMore) {
    const q = s.ripplesMore;
    const r = rnd(q.seed);
    for (let i = 0; i < q.n; i++) {
      const x = q.x[0] + r() * (q.x[1] - q.x[0]);
      const y = q.y[0] + r() * (q.y[1] - q.y[0]);
      out.push(
        `<i class="ph-ripple" style="left:${px(x)};top:${py(y)};animation-delay:-${(r() * 2.6).toFixed(1)}s;animation-duration:${(1.8 + r()).toFixed(1)}s"></i>`,
      );
    }
  }
  return { parts, particles: out };
}

function layers(key) {
  const s = HERO_SCENES[key];
  const out = [];
  // a blurred copy under each moving cloud hides the painted edge it moves off
  for (const [x, y, rx, ry] of s.clouds) {
    const m = mask(x, y, rx * 1.12, ry * 1.12);
    out.push(`<i class="ph-copy ph-bed" style="-webkit-mask-image:${m};mask-image:${m}"></i>`);
  }
  for (const [x, y, rx, ry, dx, d] of s.clouds) {
    const m = mask(x, y, rx, ry);
    out.push(
      `<i class="ph-copy ph-cloud" style="-webkit-mask-image:${m};mask-image:${m};--dx:${dx}%;--d:${d}s"></i>`,
    );
  }
  for (const [x, y, w, h, c, o, d] of s.wisps || []) {
    out.push(
      `<i class="ph-wisp" style="left:${px(x - w / 2)};top:${py(y - h / 2)};width:${px(w)};height:${py(h)};--c:${c};--o:${o};--d:${d}s"></i>`,
    );
  }
  for (const t of s.sway || []) {
    const m = mask(t.x, t.y, t.rx, t.ry, 55);
    const b = mask(t.x, t.y, t.rx * 1.08, t.ry * 1.08, 55);
    out.push(`<i class="ph-copy ph-bed" style="-webkit-mask-image:${b};mask-image:${b}"></i>`);
    out.push(
      `<i class="ph-copy ph-sway" style="-webkit-mask-image:${m};mask-image:${m};transform-origin:${px(t.ox)} ${py(t.oy)};--deg:${t.deg}deg;--d:${t.d}s"></i>`,
    );
  }
  const ex = extras(key, s);
  out.push(...ex.parts);
  if (s.stars) {
    const r = rnd(s.stars.seed);
    for (let i = 0; i < s.stars.n; i++) {
      const x = s.stars.x[0] + r() * (s.stars.x[1] - s.stars.x[0]);
      const y = s.stars.y[0] + r() * (s.stars.y[1] - s.stars.y[0]);
      const z = (1.4 + r() * 1.8).toFixed(1);
      out.push(
        `<i class="ph-star" style="left:${px(x)};top:${py(y)};width:${z}px;height:${z}px;--d:${(2.4 + r() * 3).toFixed(1)}s;animation-delay:-${(r() * 5).toFixed(1)}s"></i>`,
      );
    }
  }
  for (const [x, y, w, h, o, d] of s.glows) {
    out.push(
      `<i class="ph-glow" style="left:${px(x - w / 2)};top:${py(y - h / 2)};width:${px(w)};height:${py(h)};--o:${o};--d:${d}s;animation-delay:-${((x * 7 + y) % 50) / 10}s"></i>`,
    );
  }
  for (const [x, y] of s.smoke || []) {
    for (let i = 0; i < 4; i++) {
      out.push(
        `<i class="ph-smoke${s.steam ? ' ph-steam' : ''}" style="left:${px(x)};top:${py(y)};--c:${s.smokeColour};animation-delay:-${(i * (s.steam ? 1.4 : 1.9) + (x % 7) / 7).toFixed(1)}s"></i>`,
      );
    }
  }
  for (const [x, y, w, h, o, d, rev] of s.fog || []) {
    out.push(
      `<i class="ph-fog" style="left:${px(x - w / 2)};top:${py(y - h / 2)};width:${px(w)};height:${py(h)};--c:${s.fogColour};--o:${o};--d:${d}s${rev ? ';animation-direction:alternate-reverse' : ''}"></i>`,
    );
  }
  if (s.shine) {
    // the wet street catching the light: a strip of the painting below y0, brightened ahead of time
    // (img/services/painted/*-shine.webp), fading in over its top 80px
    const y0 = s.shine.top - 20;
    const fadeIn = `${+((80 / (H - y0)) * 100).toFixed(2)}%`;
    const m = `linear-gradient(180deg, transparent, #000 ${fadeIn})`;
    // the strip moves by the same 0.35% of the painting's height as before, given as a share of the strip
    const shy = `${+((0.35 * H) / (H - y0)).toFixed(3)}%`;
    out.push(
      `<i class="ph-shine" style="left:0;top:${py(y0)};width:100%;height:${py(H - y0)};--shy:${shy};-webkit-mask-image:${m};mask-image:${m}"></i>`,
    );
  }
  for (const [x, y, d] of s.ripples || []) {
    out.push(`<i class="ph-ripple" style="left:${px(x)};top:${py(y)};animation-delay:${d}s"></i>`);
  }
  if (s.rain) {
    const { colour, opacity } = s.rain;
    out.push(
      `<i class="ph-rain" style="--c:${colour};opacity:${opacity}"><b></b></i>`,
      `<i class="ph-rain ph-rain--far" style="--c:${colour};opacity:${opacity * 0.6}"><b></b></i>`,
    );
  }
  out.push(...ex.particles);
  out.push('<i class="ph-fade"></i>');
  return out.join('');
}

// the whole stage: art is the painting's url, parts the url of its sheet of cut-out pieces, shine the
// brightened street strip (only for scenes with a shine)
export function paintedStage(key, art, parts, shine) {
  const s = HERO_SCENES[key];
  if (!s) throw new Error(`no painted scene for ${key}`);
  if (s.shine && !shine) throw new Error(`${key} has a shine but no shine picture`);
  const style =
    `--fx:${s.fx};--fxPhone:${s.fxPhone};--art:url(${art});--parts:url(${parts})` +
    (shine ? `;--shine:url(${shine})` : '');
  return (
    `<div class="ph-stage" style="${style}">` +
    `<img class="ph-img" src="${art}" alt="" width="${W}" height="${H}" fetchpriority="high">` +
    layers(key) +
    `</div>`
  );
}
