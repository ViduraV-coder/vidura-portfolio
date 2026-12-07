import { IMG } from '../../assets';

// the painted scenes behind the service pages, made from art/services/*.svg by scripts/render-scenes.mjs.
// each one comes in several widths: 1280 to 3840 for screens wider than a phone, a middle-half crop
// for phones (all a phone ever shows), and the strip under the closing panel
const FILES = import.meta.glob('../../assets/img/services/*.webp', {
  eager: true,
  import: 'default',
});

function srcset(name) {
  const list = Object.entries(FILES)
    .map(([path, url]) => {
      const m = new RegExp(`/${name}-(\\d+)\\.webp$`).exec(path);
      return m && { width: Number(m[1]), url };
    })
    .filter(Boolean)
    .sort((a, b) => a.width - b.width);
  if (list.length === 0) throw new Error(`no pictures for the ${name} scene`);
  return {
    srcSet: list.map((f) => `${f.url} ${f.width}w`).join(', '),
    // the fallback for the rare browser without srcset: the second size, about right for a laptop
    src: list[Math.min(1, list.length - 1)].url,
  };
}

// what the browser should fetch. the painting covers the hero, which is ~1.2x the screen wide on a
// laptop (the hero is taller than 900 / 1440 of its width), more on a tablet. a phone shows the middle
// half of a painting ~1.6x the hero's height wide, so about 2.3x the screen on a 390px phone
export const SCENE_SIZES = '(max-width: 1100px) 160vw, 120vw';
export const PHONE_SIZES = '(max-width: 480px) 236vw, 110vw';

export function scenePictures(key) {
  return { full: srcset(key), phone: srcset(`${key}-phone`), ground: srcset(`${key}-ground`) };
}

// positions in the painting's 1440 x 900 units, as percentages of the stage
const X = (x) => `${(x / 14.4).toFixed(3)}%`;
const Y = (y) => `${(y / 9).toFixed(3)}%`;

function Lights({ lights }) {
  return (
    <>
      {lights.lanterns?.map(([x, y, w, dur, delay]) => (
        <img
          key={`l${x}-${y}`}
          className="sv-lantern"
          src={IMG.lantern}
          alt=""
          width="420"
          height="520"
          loading="lazy"
          decoding="async"
          style={{
            left: X(x),
            top: Y(y),
            width: X(w),
            animationDuration: `${dur}s`,
            animationDelay: `-${delay}s`,
          }}
        />
      ))}
      {lights.fireflies?.map(([x, y, size, delay]) => (
        <span
          key={`f${x}-${y}`}
          className="sv-firefly"
          style={{
            left: X(x),
            top: Y(y),
            width: `${size * 2}px`,
            height: `${size * 2}px`,
            animationDelay: `-${delay}s`,
          }}
        />
      ))}
      {lights.ripples?.map(([x, y, delay]) => (
        <span
          key={`r${x}-${y}`}
          className="sv-ripple"
          style={{ left: X(x), top: Y(y), animationDelay: `-${delay}s` }}
        />
      ))}
      {lights.steam?.map(([x, delay]) => (
        <span
          key={`s${x}`}
          className="sv-steam"
          style={{ left: X(x), top: Y(520), animationDelay: `-${delay}s` }}
        />
      ))}
    </>
  );
}

// the hero painting. the stage keeps the painting's 16:10 shape and covers the hero, bottom edge down,
// so the moving lights stay on the spots they were painted for at every screen size
export function SceneHero({ page }) {
  const pics = scenePictures(page.key);
  return (
    <div className="sv-scene" aria-hidden="true">
      <div className="sv-stage">
        <picture>
          <source media="(max-width: 700px)" srcSet={pics.phone.srcSet} sizes={PHONE_SIZES} />
          <img
            className="sv-paint"
            src={pics.full.src}
            srcSet={pics.full.srcSet}
            sizes={SCENE_SIZES}
            alt=""
            width="1440"
            height="900"
            fetchpriority="high"
          />
        </picture>
        <Lights lights={page.lights} />
      </div>
      {page.lights.rain && (
        <>
          <div className="sv-rain" />
          <div className="sv-rain sv-rain--far" />
        </>
      )}
      <div className="sv-scrim" />
      <img
        className="sv-leaves sv-leaves--l"
        src={IMG.foliageL1}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <img
        className="sv-leaves sv-leaves--r"
        src={IMG.foliageR1}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

// the strip of painted land under the closing panel
export function SceneGround({ page }) {
  const { ground } = scenePictures(page.key);
  return (
    <img
      className="sv-ground"
      src={ground.src}
      srcSet={ground.srcSet}
      sizes="(max-width: 700px) 270vw, 100vw"
      alt=""
      loading="lazy"
      decoding="async"
      aria-hidden="true"
    />
  );
}
