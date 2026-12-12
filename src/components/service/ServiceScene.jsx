import { paintedStage } from './paintedScene';

// the service-page pictures. the hero is a painting (img/services/painted, one size: 1672 wide) with
// its moving parts cut out into a second sheet; the strip under the closing panel is drawn from
// art/services/*-ground.svg by scripts/render-scenes.mjs in a few widths
const PAINTED = import.meta.glob('../../assets/img/services/painted/*.webp', {
  eager: true,
  import: 'default',
});
// the london page shares the high street's strip under its closing panel: same colours, no new art
const GROUND_OF = { london: 'small-business' };
const GROUNDS = import.meta.glob('../../assets/img/services/*-ground-*.webp', {
  eager: true,
  import: 'default',
});

function painted(name, optional = false) {
  const hit = Object.entries(PAINTED).find(([path]) => path.endsWith(`/${name}.webp`));
  if (!hit && !optional) throw new Error(`no painting called ${name}`);
  return hit?.[1];
}

function srcset(name) {
  const list = Object.entries(GROUNDS)
    .map(([path, url]) => {
      const m = new RegExp(`/${name}-(\\d+)\\.webp$`).exec(path);
      return m && { width: Number(m[1]), url };
    })
    .filter(Boolean)
    .sort((a, b) => a.width - b.width);
  if (list.length === 0) throw new Error(`no pictures for ${name}`);
  return {
    srcSet: list.map((f) => `${f.url} ${f.width}w`).join(', '),
    // the fallback for the rare browser without srcset: the second size, about right for a laptop
    src: list[Math.min(1, list.length - 1)].url,
  };
}

export function scenePictures(key) {
  return {
    art: painted(key),
    parts: painted(`${key}-parts`),
    shine: painted(`${key}-shine`, true),
    ground: srcset(`${GROUND_OF[key] ?? key}-ground`),
  };
}

// the hero painting and everything that moves on it (paintedScene.js). the stage keeps the painting's
// shape and covers the hero from the bottom up, so the moving parts stay on the spots they were cut from
export function SceneHero({ page }) {
  const { art, parts, shine } = scenePictures(page.key);
  return (
    <div className="sv-scene" aria-hidden="true">
      <div
        className="ph-holder"
        // fixed markup made at build time from data/heroScenes.js, no user input in it
        dangerouslySetInnerHTML={{ __html: paintedStage(page.key, art, parts, shine) }}
      />
      <div className="sv-scrim" />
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
