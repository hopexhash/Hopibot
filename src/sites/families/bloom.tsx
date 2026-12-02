import { DemoForm, em, heroFacts, Hours, i, Icon, Legal, long, MarkOr, Pic, Reach, splitLines, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Bloom: an original template (no portfolio demo). A contemporary florist's boutique: warm
 * white, blush, petal pink and moss green, a soft optical-size serif (Fraunces with the SOFT
 * axis) set large and close, against a clean DM Sans. Photographs live in organic masks drawn
 * as SVG clip paths that breathe slowly (a pebble that morphs, a petal, a scalloped flower that
 * turns). Signature details: a centred opening where a photograph opens up inside the headline
 * and the bouquet gathers below it, a centred wordmark with the navigation split left and right
 * (a soft sheet on a phone), the collection as a horizontal carousel with snap, category chips
 * that follow the scroll and a detail sheet per piece (deep-linkable), a moss-green seasonal
 * showcase with a turning ring of the name, organic wave dividers, and occasion chips that fill
 * in the order form. Made for florists, plant shops, flower studios, wedding and event florists.
 */

/* ── Organic shapes on a 0..1 grid (clipPathUnits="objectBoundingBox") ─────────────────────── */
type Pt = [number, number];
const f4 = (n: number) => +n.toFixed(4);
/** A closed Catmull-Rom curve through the points, as cubic Béziers (same structure for every shape of a morph). */
function smooth(pts: Pt[]) {
  const n = pts.length;
  let d = `M${f4(pts[0][0])} ${f4(pts[0][1])}`;
  for (let k = 0; k < n; k++) {
    const p0 = pts[(k - 1 + n) % n];
    const p1 = pts[k];
    const p2 = pts[(k + 1) % n];
    const p3 = pts[(k + 2) % n];
    d += `C${f4(p1[0] + (p2[0] - p0[0]) / 6)} ${f4(p1[1] + (p2[1] - p0[1]) / 6)} ${f4(p2[0] - (p3[0] - p1[0]) / 6)} ${f4(p2[1] - (p3[1] - p1[1]) / 6)} ${f4(p2[0])} ${f4(p2[1])}`;
  }
  return `${d}Z`;
}
/** A pebble: a superellipse whose edge swells and dips a little. */
function pebble(ph: number[], n = 20) {
  const pts: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const r = 0.475 + 0.016 * Math.cos(2 * a + ph[0]) + 0.012 * Math.cos(3 * a + ph[1]) + 0.007 * Math.cos(5 * a + ph[2]);
    const c = Math.cos(a);
    const s = Math.sin(a);
    const e = 2 / 2.7;
    pts.push([0.5 + r * Math.sign(c) * Math.abs(c) ** e, 0.5 + r * Math.sign(s) * Math.abs(s) ** e]);
  }
  return smooth(pts);
}
/** A scalloped flower: eight soft lobes around a circle. */
function scallop(lobes = 8, depth = 0.035, n = 64) {
  const pts: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const r = 0.5 - depth - 0.004 + depth * Math.cos(lobes * a);
    pts.push([0.5 + r * Math.cos(a), 0.5 + r * Math.sin(a)]);
  }
  return smooth(pts);
}
const PEBBLE = [pebble([0, 1, 2]), pebble([1.6, 2.8, 0.4]), pebble([3.1, 0.2, 4]), pebble([0, 1, 2])].join(";");
const PEBBLE_B = [pebble([2.2, 4, 1]), pebble([4, 1.2, 3]), pebble([0.6, 3, 5]), pebble([2.2, 4, 1])].join(";");
const PETAL = [
  "M.5 0C.8 .08 1 .36 1 .62C1 .86 .8 1 .5 1C.2 1 0 .86 0 .62C0 .36 .2 .08 .5 0Z",
  "M.56 0C.84 .1 1 .38 .99 .63C.98 .87 .78 1 .49 1C.19 1 .01 .85 .01 .6C.01 .35 .26 .06 .56 0Z",
  "M.45 0C.76 .05 .99 .34 1 .6C1 .85 .82 1 .52 1C.22 1 0 .87 0 .64C0 .38 .16 .1 .45 0Z",
  "M.5 0C.8 .08 1 .36 1 .62C1 .86 .8 1 .5 1C.2 1 0 .86 0 .62C0 .36 .2 .08 .5 0Z",
].join(";");
const SCALLOP = scallop();
const SPLINE = ".45 0 .55 1;.45 0 .55 1;.45 0 .55 1";

/** The masks every photograph is cut with, once per page. They breathe slowly; still when motion is reduced (script). */
const Defs = () => (
  <svg className="bl-defs" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <clipPath id="bl-pebble" clipPathUnits="objectBoundingBox">
        <path d={PEBBLE.split(";")[0]}>
          <animate attributeName="d" dur="19s" repeatCount="indefinite" values={PEBBLE} keyTimes="0;.33;.66;1" calcMode="spline" keySplines={SPLINE} />
        </path>
      </clipPath>
      <clipPath id="bl-pebble-b" clipPathUnits="objectBoundingBox">
        <path d={PEBBLE_B.split(";")[0]}>
          <animate attributeName="d" dur="23s" repeatCount="indefinite" values={PEBBLE_B} keyTimes="0;.33;.66;1" calcMode="spline" keySplines={SPLINE} />
        </path>
      </clipPath>
      <clipPath id="bl-petal" clipPathUnits="objectBoundingBox">
        <path d={PETAL.split(";")[0]}>
          <animate attributeName="d" dur="14s" repeatCount="indefinite" values={PETAL} keyTimes="0;.33;.66;1" calcMode="spline" keySplines={SPLINE} />
        </path>
      </clipPath>
      <clipPath id="bl-scallop" clipPathUnits="objectBoundingBox">
        <path d={SCALLOP}>
          <animateTransform attributeName="transform" type="rotate" from="0 .5 .5" to="360 .5 .5" dur="90s" repeatCount="indefinite" />
        </path>
      </clipPath>
    </defs>
  </svg>
);

const CSS = `
.d-bloom{--cream:#fbf6f1;--paper:#f6ebe5;--white:#fffdfb;--blush:#f3d8d0;--blush-l:#f8e7e1;--petal:#e7a59b;--rose:#9e3f4b;--rose-l:#c9707a;--moss:#3d4f33;--moss-2:#4d6141;--moss-d:#27331f;--sage:#dfe3d1;--ink:#2b2620;--dim:#675e56;--line:rgba(43,38,32,.13);--pad:clamp(18px,4.6vw,72px);--disp:"Fraunces Soft",Georgia,serif;--body:"DM Sans",system-ui,sans-serif;--ease:cubic-bezier(.22,.8,.24,1);--bloom:cubic-bezier(.2,.9,.25,1.12);--z-bg2:var(--white);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--moss);--z-on-accent:var(--cream);--z-display:var(--disp);--z-display-weight:400;--z-radius:28px;--z-field-radius:16px;--z-ico-radius:50%;--z-sec:clamp(84px,10vw,156px);--z-h3:clamp(22px,1.8vw,28px);--z-statement:clamp(34px,4.6vw,70px);background:var(--cream);color:var(--ink);font-family:var(--body);font-size:clamp(15.5px,1.02vw,17px);font-weight:400;line-height:1.66}
.d-bloom ::selection{background:var(--blush);color:var(--rose)}
.d-bloom [hidden]{display:none!important}
.d-bloom section[id]{scroll-margin-top:84px}
.d-bloom :focus-visible{outline:2px solid var(--rose);outline-offset:3px;border-radius:6px}
.d-bloom h1,.d-bloom h2,.d-bloom h3{font-family:var(--disp);font-weight:400;font-variation-settings:"SOFT" 100,"WONK" 0;line-height:1;letter-spacing:-.025em;overflow-wrap:break-word;text-wrap:balance}
.d-bloom h1 em,.d-bloom h2 em,.d-bloom h3 em{font-style:italic;font-variation-settings:"SOFT" 100,"WONK" 1;color:var(--rose)}
.d-bloom h2{font-size:clamp(40px,5.3vw,82px);line-height:.98;letter-spacing:-.035em}
.d-bloom h2.is-long{font-size:clamp(32px,3.7vw,56px);line-height:1.04}
.d-bloom h3{font-size:var(--z-h3);line-height:1.12}
.d-bloom .bl-defs{position:absolute;width:0;height:0;overflow:hidden}
.d-bloom .bl-wrap{position:relative;width:min(100%,1380px);margin-inline:auto;padding-inline:var(--pad)}
.d-bloom .bl-kick{display:inline-flex;align-items:center;gap:10px;font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;line-height:1.3;color:var(--moss)}
.d-bloom .bl-kick svg{flex:none;width:18px;height:18px;color:var(--petal);transition:transform 1.4s var(--ease)}
.d-bloom .bl-kick.in svg{transform:rotate(72deg)}
.d-bloom .bud-c{fill:var(--cream)}
.d-bloom .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 28px;border-radius:999px;font-size:15.5px;font-weight:500;line-height:1.2;text-align:center;transition:background-color .35s,color .35s,box-shadow .35s,transform .5s var(--ease)}
.d-bloom .btn svg{flex:none;width:18px;height:18px;transition:transform .7s var(--bloom)}
.d-bloom .btn:hover svg{transform:rotate(72deg) scale(1.12)}
.d-bloom .bl-fill{background:var(--moss);color:var(--cream)}
.d-bloom .bl-fill:hover{background:var(--moss-d);transform:translateY(-2px)}
.d-bloom .bl-alt{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line)}
.d-bloom .bl-alt:hover{background:var(--blush-l);box-shadow:inset 0 0 0 1.5px var(--petal)}
.d-bloom .bl-text{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:500;color:var(--moss);text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:6px;text-decoration-color:var(--petal);transition:text-decoration-color .3s}
.d-bloom .bl-text:hover{text-decoration-color:var(--moss)}
.d-bloom .bl-now{display:inline-flex;align-items:center;gap:8px;min-height:34px;padding:0 14px 0 12px;border-radius:999px;background:var(--white);font-size:13.5px;font-weight:500;color:var(--moss);box-shadow:inset 0 0 0 1px var(--line)}
.d-bloom .bl-now::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px rgba(61,79,51,.14)}
.d-bloom .bl-now.is-closed{color:var(--rose)}
.d-bloom .bl-now.is-closed::before{box-shadow:0 0 0 4px rgba(158,63,75,.14)}
.d-bloom .bl-hdr{position:sticky;top:0;z-index:60;transition:background-color .4s,box-shadow .4s}
.d-bloom.is-scrolled .bl-hdr{background:rgba(251,246,241,.88);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);box-shadow:0 1px 0 var(--line)}
.d-bloom .bl-bar{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:16px;min-height:76px;transition:min-height .4s var(--ease)}
.d-bloom.is-scrolled .bl-bar{min-height:66px}
.d-bloom .bl-logo{display:inline-flex;align-items:center;gap:10px;min-width:0;max-width:100%;min-height:44px;font-family:var(--disp);font-size:clamp(22px,2vw,29px);font-style:italic;font-variation-settings:"SOFT" 100,"WONK" 1;line-height:1;letter-spacing:-.02em;color:var(--ink)}
.d-bloom .bl-logo>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-block:.1em}
.d-bloom .bl-logo svg{flex:none;width:26px;height:26px;color:var(--rose);transition:transform 1.2s var(--bloom)}
.d-bloom .bl-logo:hover svg{transform:rotate(144deg)}
.d-bloom .bl-logo .fam-emblem{width:30px;height:30px;margin:0;color:var(--rose)}
.d-bloom .bl-nav{display:none;align-items:center;gap:clamp(4px,1vw,14px)}
.d-bloom .bl-nav a{position:relative;display:inline-flex;align-items:center;min-height:44px;padding:0 10px;font-size:15px;font-weight:500;color:var(--ink)}
.d-bloom .bl-nav a::after{content:"";position:absolute;left:50%;bottom:6px;width:6px;height:6px;margin-left:-3px;border-radius:50% 0 50% 0;background:var(--petal);transform:scale(0) rotate(-45deg);transition:transform .45s var(--bloom)}
.d-bloom .bl-nav a:hover::after{transform:scale(1) rotate(45deg)}
.d-bloom .bl-nav .btn{color:var(--cream);min-height:46px;margin-left:8px;padding:0 22px;font-size:14.5px}
.d-bloom .bl-nav .btn::after{display:none}
.d-bloom .bl-burger{display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:0 10px 0 20px;border:0;border-radius:999px;background:var(--white);color:var(--ink);font:500 15px/1 var(--body);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer}
.d-bloom .bl-burger i{position:relative;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--blush)}
.d-bloom .bl-burger i::before,.d-bloom .bl-burger i::after{content:"";position:absolute;width:12px;height:1.6px;border-radius:2px;background:var(--ink);transition:transform .45s var(--ease)}
.d-bloom .bl-burger i::before{transform:translateY(-2.5px)}
.d-bloom .bl-burger i::after{transform:translateY(2.5px)}
.d-bloom.menu-open .bl-burger i::before{transform:rotate(45deg)}
.d-bloom.menu-open .bl-burger i::after{transform:rotate(-45deg)}
@media (min-width:1120px){.d-bloom .bl-bar{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:24px;min-height:92px}.d-bloom.is-scrolled .bl-bar{min-height:70px}.d-bloom .bl-nav{display:flex}.d-bloom .bl-nav-l{grid-column:1;grid-row:1;justify-self:start}.d-bloom .bl-logo{grid-column:2;grid-row:1;justify-self:center;max-width:min(34vw,440px)}.d-bloom .bl-nav-r{grid-column:3;grid-row:1;justify-self:end}.d-bloom .bl-burger{display:none}}
.d-bloom .bl-scrim{position:fixed;inset:0;z-index:68;background:rgba(43,38,32,.34);opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s}
.d-bloom.menu-open .bl-scrim{opacity:1;visibility:visible;transition:opacity .45s}
.d-bloom .bl-sheet{position:fixed;left:0;right:0;bottom:0;z-index:70;display:grid;gap:18px;max-height:min(92svh,760px);padding:12px clamp(20px,6vw,48px) calc(96px + env(safe-area-inset-bottom));overflow-y:auto;border-radius:36px 36px 0 0;background:var(--blush-l);color:var(--ink);transform:translateY(104%);visibility:hidden;transition:transform .65s var(--ease),visibility 0s .65s}
.d-bloom .bl-sheet.is-open{transform:none;visibility:visible;transition:transform .7s var(--ease)}
.d-bloom .bl-sheet-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
.d-bloom .bl-sheet-top::before{content:"";position:absolute;left:50%;top:10px;width:46px;height:4px;margin-left:-23px;border-radius:4px;background:rgba(43,38,32,.18)}
.d-bloom .bl-sheet-top span{padding-top:16px;font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--moss)}
.d-bloom .bl-x{display:grid;flex:none;place-items:center;width:48px;height:48px;margin-top:10px;border:0;border-radius:50%;background:var(--white);color:var(--ink);cursor:pointer;box-shadow:inset 0 0 0 1px var(--line)}
.d-bloom .bl-x svg{width:18px;height:18px}
.d-bloom .bl-sheet nav{display:grid}
.d-bloom .bl-sheet nav a{display:flex;align-items:baseline;gap:16px;min-height:60px;padding:8px 0;border-bottom:1px solid var(--line);font-family:var(--disp);font-size:clamp(30px,8.4vw,44px);font-variation-settings:"SOFT" 100,"WONK" 0;line-height:1.1;letter-spacing:-.03em;opacity:0;transform:translateY(18px);transition:opacity .4s,transform .6s var(--ease)}
.d-bloom .bl-sheet nav a small{flex:none;width:2ch;font-family:var(--body);font-size:12px;font-weight:600;letter-spacing:.1em;color:var(--rose)}
.d-bloom .bl-sheet.is-open nav a{opacity:1;transform:none;transition-delay:calc(.12s + var(--i,0) * 55ms)}
.d-bloom .bl-sheet .btn{width:100%}
.d-bloom .bl-sheet-foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;font-size:14.5px;color:var(--dim)}
.d-bloom .bl-sheet-foot a{display:inline-flex;align-items:center;min-height:44px;color:var(--ink)}
.d-bloom .bl-hero{position:relative;padding:clamp(18px,3vw,44px) 0 clamp(36px,4vw,64px);overflow:hidden;overflow:clip}
.d-bloom .bl-hero-in{position:relative;z-index:2;display:grid;justify-items:center;gap:clamp(20px,2.4vw,30px);text-align:center}
.d-bloom .bl-hero-top{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px}
.d-bloom .bl-hero-top .bl-kick{min-height:34px;padding:0 16px 0 12px;border-radius:999px;background:var(--white);box-shadow:inset 0 0 0 1px var(--line);letter-spacing:.12em;font-size:12px}
.d-bloom .bl-hero h1{max-width:14ch;font-size:clamp(48px,7.4vw,124px);line-height:.94;letter-spacing:-.045em;color:var(--ink)}
.d-bloom .bl-hero h1.is-m{max-width:16ch;font-size:clamp(42px,6vw,98px)}
.d-bloom .bl-hero h1.is-s{max-width:20ch;font-size:clamp(36px,4.6vw,74px);line-height:1}
.d-bloom .bl-line{display:block}
.d-bloom .bl-hero h1 .bl-line{animation:bl-rise 1s var(--ease) both;animation-delay:calc(.08s + var(--i,0) * 120ms)}
.d-bloom .bl-inl{display:inline-block;width:1.55em;height:.74em;margin:0 .06em 0 .14em;vertical-align:-.02em;overflow:hidden;border-radius:999px;background:var(--blush);animation:bl-open 1.3s var(--ease) .45s both}
.d-bloom .bl-inl img{width:100%;height:100%;object-fit:cover;animation:bl-unzoom 1.8s var(--ease) .45s both}
.d-bloom .bl-lede{max-width:48ch;font-size:clamp(16.5px,1.2vw,19px);line-height:1.6;color:var(--dim);animation:bl-rise .9s var(--ease) .5s both}
.d-bloom .bl-ctas{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;animation:bl-rise .9s var(--ease) .62s both}
.d-bloom .bl-facts{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 26px;margin-top:4px;font-size:14px;color:var(--dim);animation:bl-rise .9s var(--ease) .74s both}
.d-bloom .bl-facts div{display:flex;align-items:center;gap:8px}
.d-bloom .bl-facts dt{font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--moss)}
.d-bloom .bl-facts dd{margin:0;color:var(--ink)}
.d-bloom .bl-facts a{text-decoration:underline;text-decoration-color:var(--petal);text-underline-offset:4px}
.d-bloom .bl-bouquet{position:relative;z-index:1;width:min(100%,1180px);margin:clamp(40px,5vw,76px) auto 0;padding-inline:var(--pad)}
.d-bloom .bl-main{position:relative;aspect-ratio:4/5;clip-path:url(#bl-pebble);-webkit-clip-path:url(#bl-pebble);background:var(--blush);animation:bl-bloom 1.5s var(--ease) .35s both}
.d-bloom .bl-main img{position:absolute;inset:-6% 0;width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * 4%))}
.d-bloom .bl-halo{position:absolute;z-index:-1;left:6%;right:-2%;top:7%;bottom:-6%;border-radius:47% 53% 44% 56%/52% 46% 54% 48%;background:var(--blush);animation:bl-halo 18s ease-in-out infinite alternate}
.d-bloom .bl-side{position:absolute;z-index:2;width:38%;aspect-ratio:1;right:calc(var(--pad) - 8px);bottom:-7%;clip-path:url(#bl-scallop);-webkit-clip-path:url(#bl-scallop);background:var(--blush-l);animation:bl-pop 1.2s var(--bloom) .9s both}
.d-bloom .bl-side img{width:100%;height:100%;object-fit:cover}
.d-bloom .bl-ring{position:absolute;z-index:3;width:clamp(116px,13vw,176px);aspect-ratio:1;color:var(--moss);pointer-events:none}
.d-bloom .bl-ring svg{width:100%;height:100%;overflow:visible;animation:bl-turn 40s linear infinite}
.d-bloom .bl-ring text{font-family:var(--body);font-size:12.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;fill:currentColor}
.d-bloom .bl-ring .bl-ring-bud{position:absolute;left:50%;top:50%;width:28%;height:28%;color:var(--rose);transform:translate(-50%,-50%)}
.d-bloom .bl-bouquet>.bl-ring{left:calc(var(--pad) - 6px);top:-5%}
.d-bloom .bl-hero.no-pic .bl-hero-in{padding-block:clamp(30px,6vw,90px) clamp(10px,2vw,30px)}
.d-bloom .bl-hero.no-pic::before{content:"";position:absolute;z-index:0;left:50%;top:clamp(40px,8vw,120px);width:min(92vw,980px);aspect-ratio:1.5;border-radius:47% 53% 44% 56%/52% 46% 54% 48%;background:var(--blush-l);transform:translateX(-50%);animation:bl-halo 18s ease-in-out infinite alternate}
@media (min-width:760px){.d-bloom .bl-main{aspect-ratio:16/11}.d-bloom .bl-side{width:28%}}
@media (min-width:1120px){.d-bloom .bl-hero.has-side .bl-hero-in{padding-inline:clamp(150px,15vw,260px)}.d-bloom .bl-main{aspect-ratio:16/8.6}.d-bloom .bl-side{position:absolute;right:clamp(28px,4vw,76px);top:clamp(70px,9vw,150px);bottom:auto;width:clamp(170px,16vw,260px);transform:translateY(calc(var(--p,0) * -40px)) rotate(-6deg)}.d-bloom .bl-hero{position:relative}.d-bloom .bl-bouquet{position:static}.d-bloom .bl-bouquet-in{position:relative}.d-bloom .bl-bouquet>.bl-ring{left:clamp(30px,4.4vw,90px);top:clamp(200px,20vw,300px);width:clamp(130px,11vw,176px);transform:translateY(calc(var(--p,0) * 30px))}}
.d-bloom .bl-sec{position:relative;padding-block:var(--z-sec)}
.d-bloom .bl-sec.is-paper{background:var(--paper)}
.d-bloom .bl-wave{position:absolute;left:0;z-index:2;width:100%;height:clamp(22px,3.2vw,48px);color:inherit;pointer-events:none}
.d-bloom .bl-wave path{fill:currentColor}
.d-bloom .bl-wave.is-top{bottom:calc(100% - 1px)}
.d-bloom .bl-wave.is-bottom{top:calc(100% - 1px);transform:scale(-1,-1)}
.d-bloom .is-paper>.bl-wave{color:var(--paper)}
.d-bloom .is-paper+.is-paper>.bl-wave.is-top,.d-bloom .bl-season+.is-paper>.bl-wave.is-top,.d-bloom .is-paper:has(+.is-paper)>.bl-wave.is-bottom,.d-bloom .is-paper:has(+.bl-season)>.bl-wave.is-bottom{display:none}
.d-bloom .bl-head{display:grid;justify-items:start;gap:18px;max-width:760px;margin-bottom:clamp(36px,4.6vw,64px)}
.d-bloom .bl-head.is-center{justify-items:center;margin-inline:auto;text-align:center}
.d-bloom .bl-head>p:not(.bl-kick){max-width:54ch;font-size:clamp(16px,1.12vw,18px);color:var(--dim)}
.demo-js .d-bloom [data-rv]{transform:translateY(30px);transition:transform 1.2s var(--ease);transition-delay:calc(var(--i,0) * 90ms)}
.demo-js .d-bloom [data-rv].in{transform:none}
.demo-js .d-bloom .bl-g[data-rv],.demo-js .d-bloom .bl-story-pic[data-rv],.demo-js .d-bloom .bl-season-pic[data-rv]{transform:scale(.9) rotate(-2deg)}
.demo-js .d-bloom .bl-g[data-rv].in,.demo-js .d-bloom .bl-story-pic[data-rv].in,.demo-js .d-bloom .bl-season-pic[data-rv].in{transform:none;transition:transform 1.6s var(--bloom)}
.d-bloom .bl-coll-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 40px;margin-bottom:clamp(24px,3vw,40px)}
.d-bloom .bl-coll-top .bl-head{margin-bottom:0}
.d-bloom .bl-arrows{display:flex;gap:10px}
.d-bloom .bl-arrows button{display:grid;place-items:center;width:56px;height:56px;border:0;border-radius:50%;background:var(--white);color:var(--ink);cursor:pointer;box-shadow:inset 0 0 0 1px var(--line);transition:background-color .3s,color .3s,opacity .3s,transform .5s var(--bloom)}
.d-bloom .bl-arrows button:hover:not(:disabled){background:var(--moss);color:var(--cream);transform:scale(1.06)}
.d-bloom .bl-arrows button:disabled{opacity:.35;cursor:default}
.d-bloom .bl-arrows svg{width:20px;height:20px}
.d-bloom .bl-arrows [data-scroll="prev"] svg{transform:scaleX(-1)}
.d-bloom .bl-coll.no-over .bl-arrows,.d-bloom .bl-coll.no-over .bl-prog{display:none}
.d-bloom .bl-chips{display:flex;gap:8px;margin-bottom:clamp(22px,2.6vw,34px);overflow-x:auto;scrollbar-width:none;margin-inline:calc(-1 * var(--pad));padding:2px var(--pad)}
.d-bloom .bl-chips::-webkit-scrollbar{display:none}
.d-bloom .bl-chips button{display:inline-flex;flex:none;align-items:center;gap:8px;min-height:46px;padding:0 20px;border:0;border-radius:999px;background:transparent;color:var(--ink);font:500 15px/1 var(--body);cursor:pointer;box-shadow:inset 0 0 0 1px var(--line);transition:background-color .35s,color .35s,box-shadow .35s}
.d-bloom .bl-chips button sup{font-size:11px;font-weight:600;color:var(--rose);transition:color .35s}
.d-bloom .bl-chips button:hover{box-shadow:inset 0 0 0 1.5px var(--petal)}
.d-bloom .bl-chips button[aria-pressed="true"]{background:var(--moss);color:var(--cream);box-shadow:none}
.d-bloom .bl-chips button[aria-pressed="true"] sup{color:var(--blush)}
.d-bloom .bl-track{position:relative;display:flex;gap:clamp(14px,1.6vw,26px);margin:0;padding:6px max(var(--pad),calc((100vw - 1380px) / 2 + var(--pad))) 18px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:max(var(--pad),calc((100vw - 1380px) / 2 + var(--pad)));scrollbar-width:none;overscroll-behavior-x:contain}
.d-bloom .bl-track::-webkit-scrollbar{display:none}
.d-bloom .bl-track.is-drag{scroll-snap-type:none;cursor:grabbing;user-select:none}
.d-bloom .bl-track.is-drag *{pointer-events:none}
.d-bloom .bl-slide{flex:none;width:clamp(250px,74vw,330px);scroll-snap-align:start}
@media (min-width:760px){.d-bloom .bl-slide{width:clamp(270px,30vw,340px)}}
@media (min-width:1280px){.d-bloom .bl-slide{width:clamp(280px,22.4vw,340px)}}
.d-bloom .bl-card{display:grid;grid-template-rows:auto 1fr;height:100%;gap:18px}
.d-bloom .bl-card-media{position:relative}
.d-bloom .bl-card-pic{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:44% 56% 46% 54%/34% 36% 30% 32%;background:var(--blush-l);transition:border-radius 1.2s var(--ease)}
.d-bloom .bl-slide:nth-child(3n+2) .bl-card-pic{border-radius:52% 48% 40% 60%/30% 34% 36% 32%}
.d-bloom .bl-slide:nth-child(3n) .bl-card-pic{border-radius:999px 999px 46% 54%/999px 999px 30% 34%}
.d-bloom .bl-card:hover .bl-card-pic{border-radius:50% 50% 50% 50%/40% 40% 32% 32%}
.d-bloom .bl-card-pic img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
.d-bloom .bl-card:hover .bl-card-pic img{transform:scale(1.06)}
.d-bloom .bl-card-pic.t1{background:var(--sage)}.d-bloom .bl-card-pic.t2{background:var(--blush)}.d-bloom .bl-card-pic.t3{background:var(--paper)}
.d-bloom .bl-letter{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--disp);font-size:clamp(110px,12vw,170px);font-style:italic;font-variation-settings:"SOFT" 100,"WONK" 1;line-height:1;color:var(--rose);opacity:.85;transition:transform 1.2s var(--bloom)}
.d-bloom .bl-card-pic.t1 .bl-letter{color:var(--moss)}
.d-bloom .bl-card:hover .bl-letter{transform:rotate(-8deg) scale(1.06)}
.d-bloom .bl-tag{position:absolute;left:50%;top:16px;padding:6px 14px;border-radius:999px;background:var(--white);font-size:12px;font-weight:600;letter-spacing:.06em;color:var(--moss);white-space:nowrap;transform:translateX(-50%)}
.d-bloom .bl-card-open{position:absolute;right:2px;bottom:2px;display:grid;place-items:center;width:52px;height:52px;border:0;border-radius:50%;background:var(--white);color:var(--ink);cursor:pointer;box-shadow:0 10px 24px -14px rgba(43,38,32,.6);transition:background-color .3s,color .3s,transform .6s var(--bloom)}
.d-bloom .bl-card-open svg{width:20px;height:20px}
.d-bloom .bl-card-open:hover,.d-bloom .bl-card:hover .bl-card-open{background:var(--moss);color:var(--cream);transform:rotate(90deg)}
.d-bloom .bl-card-body{display:grid;grid-template-rows:auto auto 1fr auto;gap:6px;padding:0 6px}
.d-bloom .bl-card-body small{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--moss)}
.d-bloom .bl-card-body h3{font-size:clamp(22px,1.75vw,27px)}
.d-bloom .bl-card-body p{font-size:14.5px;line-height:1.55;color:var(--dim)}
.d-bloom .bl-card-body b{margin-top:8px;font-family:var(--disp);font-size:22px;font-weight:400;font-variation-settings:"SOFT" 100;color:var(--rose)}
.d-bloom .bl-prog{position:relative;height:2px;margin-top:clamp(14px,2vw,26px);border-radius:2px;background:var(--line);overflow:hidden}
.d-bloom .bl-prog i{position:absolute;inset:0;background:var(--moss);transform-origin:0 50%;transform:scaleX(calc(.12 + var(--f,0) * .88));transition:transform .25s}
.d-bloom .bl-note{max-width:70ch;margin-top:22px;font-size:13.5px;color:var(--dim)}
.d-bloom .bl-detail{position:fixed;inset:0;z-index:90;display:grid;align-items:end;justify-items:end}
.d-bloom .bl-detail-scrim{position:absolute;inset:0;background:rgba(43,38,32,.4);opacity:0;transition:opacity .45s}
.d-bloom .bl-detail.is-open .bl-detail-scrim{opacity:1}
.d-bloom .bl-detail-card{position:relative;display:grid;align-content:start;width:min(100%,560px);height:100%;max-height:100svh;overflow-y:auto;background:var(--cream);transform:translateX(104%);transition:transform .6s var(--ease)}
.d-bloom .bl-detail.is-open .bl-detail-card{transform:none}
.d-bloom .bl-detail-media{position:relative;aspect-ratio:5/4;margin:14px 14px 0;overflow:hidden;border-radius:46% 54% 44% 56%/22% 24% 20% 22%;background:var(--blush-l)}
.d-bloom .bl-detail-media .bl-card-pic{position:absolute;inset:0;aspect-ratio:auto;border-radius:0}
.d-bloom .bl-detail-media .bl-card-open,.d-bloom .bl-detail-media .bl-tag{display:none}
.d-bloom .bl-detail-x{position:absolute;right:26px;top:26px;z-index:2}
.d-bloom .bl-detail-body{display:grid;gap:14px;padding:clamp(24px,4vw,40px) clamp(22px,4vw,44px) 120px}
.d-bloom .bl-detail-body small{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--moss)}
.d-bloom .bl-detail-body h3{font-size:clamp(34px,4vw,50px);letter-spacing:-.035em}
.d-bloom .bl-detail-body p{color:var(--dim)}
.d-bloom .bl-detail-tags{display:flex;flex-wrap:wrap;gap:8px}
.d-bloom .bl-detail-tags li{padding:6px 14px;border-radius:999px;background:var(--blush-l);font-size:13px;font-weight:500;color:var(--rose)}
.d-bloom .bl-detail-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-top:10px;padding-top:20px;border-top:1px solid var(--line)}
.d-bloom .bl-detail-foot b{font-family:var(--disp);font-size:32px;font-weight:400;font-variation-settings:"SOFT" 100;color:var(--rose)}
.d-bloom .bl-story{display:grid;gap:clamp(44px,6vw,110px);align-items:center}
@media (min-width:980px){.d-bloom .bl-story{grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr)}.d-bloom .bl-story.is-solo{grid-template-columns:minmax(0,1fr);max-width:960px;margin-inline:auto}}
.d-bloom .bl-story-pics{position:relative;padding:0 14% 16% 0}
.d-bloom .bl-story-pic{aspect-ratio:4/5;clip-path:url(#bl-petal);-webkit-clip-path:url(#bl-petal);background:var(--blush-l)}
.d-bloom .bl-story-pic{position:relative}.d-bloom .bl-story-pic img{position:absolute;left:0;top:-6%;width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-bloom .bl-story-dot{position:absolute;right:0;bottom:0;width:46%;aspect-ratio:1;clip-path:url(#bl-scallop);-webkit-clip-path:url(#bl-scallop);background:var(--blush);transform:translateY(calc(var(--p,0) * 26px))}
.d-bloom .bl-story-dot img{width:100%;height:100%;object-fit:cover}
.d-bloom .bl-story-copy{display:grid;gap:22px;align-content:start}
.d-bloom .bl-story-copy .bl-head{margin-bottom:6px}
.d-bloom .is-solo .bl-story-copy{justify-items:center;text-align:center}
.d-bloom .bl-lead{max-width:30ch;font-family:var(--disp);font-size:clamp(23px,2.1vw,33px);font-variation-settings:"SOFT" 100,"WONK" 0;line-height:1.28;letter-spacing:-.015em;color:var(--ink)}
.d-bloom .is-solo .bl-lead{max-width:34ch}
.d-bloom .bl-story-copy>p:not(.bl-lead){max-width:58ch;color:var(--dim)}
.d-bloom .bl-hl{display:grid;gap:0 28px;margin-top:10px;border-top:1px solid var(--line);grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-bloom .is-solo .bl-hl{width:100%;text-align:left}
.d-bloom .bl-hl li{display:flex;align-items:center;gap:12px;min-height:56px;border-bottom:1px solid var(--line);font-weight:500}
.d-bloom .bl-hl svg{flex:none;width:18px;height:18px;color:var(--petal)}
.d-bloom .bl-season{background:var(--moss);color:var(--cream)}
.d-bloom .bl-season>.bl-wave{color:var(--moss)}
.d-bloom .bl-season-grid{display:grid;gap:clamp(40px,6vw,100px);align-items:center}
@media (min-width:980px){.d-bloom .bl-season-grid{grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr)}.d-bloom .bl-season-copy{order:-1}}
.d-bloom .bl-season-copy{display:grid;gap:24px;justify-items:start}
.d-bloom .bl-season.is-solo .bl-season-grid{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center}
.d-bloom .bl-season.is-solo .bl-season-copy{justify-items:center;max-width:900px}
.d-bloom .bl-season .bl-kick{color:var(--blush)}
.d-bloom .bl-season .bl-kick svg{color:var(--petal)}
.d-bloom .bl-season h2{font-size:clamp(44px,6.4vw,100px);line-height:.94;color:var(--cream)}
.d-bloom .bl-season h2.is-long{font-size:clamp(34px,4.2vw,64px)}
.d-bloom .bl-season h2 em{color:var(--blush)}
.d-bloom .bl-season-copy>p{max-width:46ch;font-size:clamp(16.5px,1.2vw,19px);color:rgba(251,246,241,.82)}
.d-bloom .bl-season .bl-alt{background:var(--blush);color:var(--moss-d);box-shadow:none}
.d-bloom .bl-season .bl-alt:hover{background:var(--cream)}
.d-bloom .bl-season-pics{position:relative}
.d-bloom .bl-season-pic{aspect-ratio:1/1.08;clip-path:url(#bl-pebble-b);-webkit-clip-path:url(#bl-pebble-b);background:var(--moss-2)}
.d-bloom .bl-season-pic{position:relative}.d-bloom .bl-season-pic img{position:absolute;left:0;top:-6%;width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-bloom .bl-season .bl-ring{left:-4%;bottom:-2%;color:var(--blush)}
.d-bloom .bl-season .bl-ring-bud{color:var(--petal)}
.d-bloom .bl-svc-grid{display:grid;gap:clamp(36px,5vw,80px)}
@media (min-width:1000px){.d-bloom .bl-svc-grid.has-pics{grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);align-items:start}}
.d-bloom .bl-svc-grid:not(.has-pics){max-width:1100px}
.d-bloom .bl-svc-list{border-top:1px solid var(--line)}
.d-bloom .bl-svc-row{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px clamp(18px,2.6vw,40px);align-items:start;padding:clamp(22px,2.6vw,34px) 0;border-bottom:1px solid var(--line);transition:padding .5s var(--ease)}
.d-bloom .bl-svc-n{min-width:2.2ch;padding-top:.3em;font-family:var(--disp);font-size:clamp(20px,1.6vw,24px);font-style:italic;font-variation-settings:"SOFT" 100,"WONK" 1;line-height:1;color:var(--rose-l);transition:color .4s}
.d-bloom .bl-svc-row h3{font-size:clamp(26px,2.4vw,38px);letter-spacing:-.03em;transition:color .4s}
.d-bloom .bl-svc-row p{max-width:56ch;margin-top:8px;color:var(--dim)}
.d-bloom .bl-svc-meta{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:14px;color:var(--dim)}
.d-bloom .bl-svc-meta b{font-weight:600;color:var(--rose)}
.d-bloom .bl-svc-thumb{grid-column:1/-1;aspect-ratio:16/9;margin-top:14px;overflow:hidden;border-radius:999px 999px 40px 40px/260px 260px 40px 40px;background:var(--blush-l)}
.d-bloom .bl-svc-thumb img{width:100%;height:100%;object-fit:cover}
.d-bloom .bl-svc-stage{display:none}
@media (hover:hover) and (min-width:1000px){.d-bloom .bl-svc-row.is-on .bl-svc-n,.d-bloom .bl-svc-row:hover .bl-svc-n{color:var(--rose)}.d-bloom .bl-svc-row.is-on h3{color:var(--moss)}}
@media (min-width:1000px){.d-bloom .has-pics .bl-svc-thumb{display:none}.d-bloom .bl-svc-stage{position:sticky;top:110px;display:block;aspect-ratio:4/5;clip-path:url(#bl-petal);-webkit-clip-path:url(#bl-petal);background:var(--blush-l)}.d-bloom .bl-svc-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity .7s var(--ease),transform 1.4s var(--ease)}.d-bloom .bl-svc-stage img.is-on{opacity:1;transform:none}.d-bloom .bl-svc-grid:not(.has-pics) .bl-svc-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(30px,4vw,70px);border-top:0}.d-bloom .bl-svc-grid:not(.has-pics) .bl-svc-row:nth-child(-n+2){border-top:1px solid var(--line)}}
.d-bloom .bl-feat{display:grid;gap:clamp(36px,5vw,90px)}
@media (min-width:1000px){.d-bloom .bl-feat{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-bloom .bl-feat .bl-head{position:sticky;top:120px}}
.d-bloom .bl-feat-list{display:grid;gap:clamp(18px,2vw,26px);grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.d-bloom .bl-feat-list li{display:grid;gap:12px;align-content:start;padding:clamp(24px,2.4vw,34px);border-radius:32px 32px 32px 8px;background:var(--white);transition:transform .6s var(--ease),box-shadow .5s}
.d-bloom .bl-feat-list li:hover{transform:translateY(-4px);box-shadow:0 28px 50px -36px rgba(43,38,32,.45)}
.d-bloom .bl-badge{position:relative;display:grid;place-items:center;width:64px;height:64px;margin-bottom:6px;color:var(--moss)}
.d-bloom .bl-badge>svg:first-child{position:absolute;inset:0;width:100%;height:100%;color:var(--blush);transition:transform 1.4s var(--bloom)}
.d-bloom .bl-feat-list li:nth-child(3n+2) .bl-badge>svg:first-child{color:var(--sage)}
.d-bloom .bl-feat-list li:hover .bl-badge>svg:first-child{transform:rotate(45deg)}
.d-bloom .bl-badge>svg:last-child{position:relative;width:24px;height:24px}
.d-bloom .bl-feat-list p{color:var(--dim)}
.d-bloom .bl-pk-list{display:grid;gap:clamp(16px,2vw,26px);grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));align-items:stretch}
.d-bloom .bl-pk{position:relative;display:grid;grid-template-rows:auto auto 1fr auto;gap:16px;height:100%;padding:clamp(28px,3vw,44px);border-radius:999px 999px 36px 36px/180px 180px 36px 36px;background:var(--white);text-align:center;transition:transform .6s var(--ease),box-shadow .5s}
.d-bloom .bl-pk:hover{transform:translateY(-6px);box-shadow:0 34px 60px -40px rgba(43,38,32,.5)}
.d-bloom .bl-pk header{display:grid;justify-items:center;gap:10px;padding-top:clamp(18px,2vw,30px)}
.d-bloom .bl-pk h3{font-size:clamp(28px,2.4vw,38px);font-style:italic;font-variation-settings:"SOFT" 100,"WONK" 1}
.d-bloom .bl-pk-price{display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:2px 8px;color:var(--dim)}
.d-bloom .bl-pk-price b{font-family:var(--disp);font-size:clamp(40px,3.6vw,56px);font-weight:400;font-variation-settings:"SOFT" 100;line-height:1;letter-spacing:-.03em;color:var(--ink)}
.d-bloom .bl-pk>p{color:var(--dim)}
.d-bloom .bl-pk ul{display:grid;gap:10px;padding-top:18px;border-top:1px solid var(--line);text-align:left}
.d-bloom .bl-pk li{display:grid;grid-template-columns:18px minmax(0,1fr);gap:10px;font-size:15px}
.d-bloom .bl-pk li svg{width:16px;height:16px;margin-top:4px;color:var(--petal)}
.d-bloom .bl-pk .btn{width:100%;margin-top:8px}
.d-bloom .bl-pk.is-feat{background:var(--moss);color:var(--cream)}
.d-bloom .bl-pk.is-feat h3,.d-bloom .bl-pk.is-feat .bl-pk-price b{color:var(--cream)}
.d-bloom .bl-pk.is-feat .bl-pk-price,.d-bloom .bl-pk.is-feat>p{color:rgba(251,246,241,.8)}
.d-bloom .bl-pk.is-feat ul{border-top-color:rgba(251,246,241,.18)}
.d-bloom .bl-pk.is-feat li svg{color:var(--blush)}
.d-bloom .bl-pk.is-feat .btn{background:var(--blush);color:var(--moss-d)}
.d-bloom .bl-pk.is-feat .btn:hover{background:var(--cream)}
.d-bloom .bl-pk-tag{position:absolute;left:50%;top:-14px;padding:7px 16px;border-radius:999px;background:var(--petal);font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--moss-d);white-space:nowrap;transform:translateX(-50%) rotate(-3deg)}
.d-bloom .bl-steps{display:grid;gap:clamp(26px,3vw,40px)}
@media (min-width:900px){.d-bloom .bl-steps{grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:clamp(20px,2.6vw,44px)}}
.d-bloom .bl-steps li{position:relative;display:grid;gap:10px;align-content:start;padding-top:26px}
.d-bloom .bl-steps li::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--line)}
.d-bloom .bl-steps li::after{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--moss);transform:scaleX(0);transform-origin:0 50%;transition:transform 1.4s var(--ease) calc(.2s + var(--i,0) * 160ms)}
.d-bloom .bl-steps li.in::after,html:not(.demo-js) .d-bloom .bl-steps li::after{transform:none}
.d-bloom .bl-step-n{display:flex;align-items:center;gap:12px;font-family:var(--disp);font-size:clamp(56px,5.4vw,84px);font-style:italic;font-variation-settings:"SOFT" 100,"WONK" 1;line-height:.9;color:var(--rose-l)}
.d-bloom .bl-steps p{color:var(--dim)}
.d-bloom .bl-gal{display:grid;gap:clamp(12px,1.6vw,24px);grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
@media (min-width:900px){.d-bloom .bl-gal{grid-template-columns:repeat(3,minmax(0,1fr))}.d-bloom .bl-gal>li:nth-child(3n+2){margin-top:clamp(40px,6vw,100px)}.d-bloom .bl-gal.n-1{grid-template-columns:minmax(0,1fr)}.d-bloom .bl-gal.n-2,.d-bloom .bl-gal.n-4{grid-template-columns:repeat(2,minmax(0,1fr))}.d-bloom .bl-gal.n-2>li:nth-child(3n+2),.d-bloom .bl-gal.n-4>li:nth-child(3n+2){margin-top:0}.d-bloom .bl-gal.n-2>li:nth-child(2n),.d-bloom .bl-gal.n-4>li:nth-child(2n){margin-top:clamp(40px,6vw,100px)}.d-bloom .bl-gal.n-4{max-width:1100px;margin-inline:auto}}
.d-bloom .bl-gal.n-1 .bl-g{aspect-ratio:16/9;clip-path:url(#bl-pebble);-webkit-clip-path:url(#bl-pebble);border-radius:0}
.d-bloom .bl-g{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--blush-l)}
.d-bloom .bl-g img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
.d-bloom .bl-g:hover img{transform:scale(1.05)}
.d-bloom .bl-g.s0{border-radius:999px 999px 36px 36px/400px 400px 36px 36px}
.d-bloom .bl-g.s1{aspect-ratio:1;clip-path:url(#bl-scallop);-webkit-clip-path:url(#bl-scallop)}
.d-bloom .bl-g.s2{border-radius:46% 54% 42% 58%/36% 38% 32% 34%}
.d-bloom .bl-g.s3{aspect-ratio:3/4;clip-path:url(#bl-petal);-webkit-clip-path:url(#bl-petal)}
.d-bloom .bl-g figcaption{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.d-bloom .bl-two{display:grid;gap:clamp(40px,6vw,100px);align-items:start}
@media (min-width:980px){.d-bloom .bl-two{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}.d-bloom .bl-two.is-faq{grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr)}.d-bloom .bl-two.is-faq .bl-head{position:sticky;top:120px}}
.d-bloom .bl-two.is-solo{grid-template-columns:minmax(0,1fr);max-width:880px;margin-inline:auto}
.d-bloom .bl-copy{display:grid;gap:22px;align-content:start;justify-items:start}
.d-bloom .bl-copy .bl-head{margin-bottom:4px}
.d-bloom .bl-copy>p{max-width:52ch;color:var(--dim)}
.d-bloom .bl-picks{margin:0;padding:0;border:0;min-width:0}
.d-bloom .bl-picks legend{margin-bottom:12px;padding:0;font-size:12.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--moss)}
.d-bloom .bl-picks div{display:flex;flex-wrap:wrap;gap:8px}
.d-bloom .bl-picks button{min-height:46px;padding:0 18px;border:0;border-radius:999px;background:var(--white);color:var(--ink);font:500 15px/1 var(--body);cursor:pointer;box-shadow:inset 0 0 0 1px var(--line);transition:background-color .3s,color .3s,box-shadow .3s,transform .5s var(--bloom)}
.d-bloom .bl-picks button:hover{box-shadow:inset 0 0 0 1.5px var(--petal);transform:translateY(-2px)}
.d-bloom .bl-picks button[aria-pressed="true"]{background:var(--rose);color:var(--cream);box-shadow:none}
.d-bloom .bl-formcard{position:relative;padding:clamp(24px,3.4vw,52px);border-radius:40px;background:var(--white);box-shadow:0 40px 80px -60px rgba(43,38,32,.5)}
.d-bloom .bl-formcard::before{content:"";position:absolute;right:clamp(-26px,-2vw,-12px);top:clamp(-26px,-2vw,-14px);width:clamp(64px,7vw,96px);aspect-ratio:1;clip-path:url(#bl-scallop);-webkit-clip-path:url(#bl-scallop);background:var(--blush)}
.d-bloom .bl-formcard>*{position:relative}
.d-bloom .z-field label,.d-bloom .z-chipset legend{font-size:13px;font-weight:600;letter-spacing:.02em;text-transform:none;color:var(--ink)}
.d-bloom .z-field input,.d-bloom .z-field select,.d-bloom .z-field textarea{border:1.5px solid var(--line);border-radius:16px;background:var(--cream);transition:border-color .3s,box-shadow .3s,background-color .3s}
.d-bloom .z-field input:hover,.d-bloom .z-field select:hover,.d-bloom .z-field textarea:hover{border-color:var(--petal)}
.d-bloom .z-field input:focus,.d-bloom .z-field select:focus,.d-bloom .z-field textarea:focus{border-color:var(--moss);background:var(--white);box-shadow:0 0 0 4px rgba(61,79,51,.12);outline:none}
.d-bloom .z-field :focus-visible{outline:none}
.d-bloom .z-field select{background-image:linear-gradient(45deg,transparent 50%,var(--ink) 50%),linear-gradient(135deg,var(--ink) 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat;padding-right:40px}
.d-bloom .z-form .btn{min-height:58px}
.d-bloom .form-status{border:0;border-radius:16px;background:var(--sage)}
.d-bloom .z-chips button{border-radius:999px}
.d-bloom .bl-hours-card{position:relative;padding:clamp(26px,3.4vw,48px);border-radius:40px 40px 40px 10px;background:var(--white)}
.d-bloom .bl-hours-card h3{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}
.d-bloom .z-hours{border-top:1px solid var(--line)}
.d-bloom .z-hours div{align-items:center;min-height:54px;padding:12px 14px;border-bottom:1px solid var(--line)}
.d-bloom .z-hours dt{font-weight:500}
.d-bloom .z-hours div.is-today{border-radius:16px;border-bottom-color:transparent;background:var(--blush-l);color:var(--rose);font-weight:600}
.d-bloom .z-hours div.is-today dd{color:var(--rose)}
.d-bloom .z-reach{gap:4px}
.d-bloom .z-reach a{font-weight:500;text-decoration:underline;text-decoration-color:var(--petal);text-underline-offset:5px}
.d-bloom .z-reach .z-route{color:var(--moss)}
.d-bloom .bl-acc{border-top:1px solid var(--line)}
.d-bloom .bl-acc details{border-bottom:1px solid var(--line)}
.d-bloom .bl-acc summary{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:72px;padding:18px 0;font-family:var(--disp);font-size:clamp(20px,1.7vw,25px);font-variation-settings:"SOFT" 100,"WONK" 0;line-height:1.25;letter-spacing:-.015em;cursor:pointer;list-style:none;transition:color .3s}
.d-bloom .bl-acc summary::-webkit-details-marker{display:none}
.d-bloom .bl-acc summary:hover{color:var(--moss)}
.d-bloom .bl-acc summary i{position:relative;display:grid;flex:none;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--white);box-shadow:inset 0 0 0 1px var(--line);transition:background-color .4s,transform .7s var(--bloom)}
.d-bloom .bl-acc summary i::before,.d-bloom .bl-acc summary i::after{content:"";position:absolute;width:14px;height:1.6px;border-radius:2px;background:var(--ink)}
.d-bloom .bl-acc summary i::after{transform:rotate(90deg);transition:transform .5s var(--ease)}
.d-bloom .bl-acc details[open] summary i{background:var(--blush);box-shadow:none;transform:rotate(180deg)}
.d-bloom .bl-acc details[open] summary i::after{transform:rotate(0)}
.d-bloom .bl-acc details>p{max-width:64ch;padding:0 60px 26px 0;color:var(--dim);animation:bl-rise .5s var(--ease)}
.d-bloom .bl-statement{text-align:center}
.d-bloom .bl-statement .bl-wrap{display:grid;justify-items:center;gap:26px}
.d-bloom .bl-statement svg.bl-big-bud{width:44px;height:44px;color:var(--petal);transition:transform 2s var(--bloom)}
.d-bloom .bl-statement svg.bl-big-bud.in{transform:rotate(144deg)}
.d-bloom .bl-statement h2{max-width:20ch;font-size:clamp(36px,5vw,78px);line-height:1.04}
.d-bloom .bl-statement p{font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--moss)}
.d-bloom .bl-cta{position:relative;display:grid;gap:clamp(30px,4vw,60px);align-items:center;padding:clamp(36px,6vw,96px);border-radius:clamp(40px,6vw,96px);background:var(--blush-l);overflow:hidden}
@media (min-width:900px){.d-bloom .bl-cta.has-pic{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr)}}
.d-bloom .bl-cta:not(.has-pic){justify-items:center;text-align:center}
.d-bloom .bl-cta-copy{display:grid;gap:22px;justify-items:start}
.d-bloom .bl-cta:not(.has-pic) .bl-cta-copy{justify-items:center}
.d-bloom .bl-cta h2{max-width:16ch;font-size:clamp(40px,5.6vw,88px)}
.d-bloom .bl-cta-copy>p{max-width:46ch;color:var(--dim)}
.d-bloom .bl-cta-pic{position:relative;width:min(100%,380px);aspect-ratio:1;justify-self:center;clip-path:url(#bl-scallop);-webkit-clip-path:url(#bl-scallop);background:var(--blush)}
.d-bloom .bl-cta-pic img{width:100%;height:100%;object-fit:cover}
.d-bloom .z-card,.d-bloom .z-panel{border:0;border-radius:32px;background:var(--white)}
.d-bloom .z-pic{border-radius:46% 54% 42% 58%/30% 32% 28% 30%}
.d-bloom .z-grid h3,.d-bloom .z-steps h3,.d-bloom .z-rows h3{font-weight:400}
.d-bloom .z-ico{border:0;background:var(--blush-l);color:var(--moss)}
.d-bloom .z-quotes blockquote{padding:30px;border:0;border-radius:32px 32px 32px 8px;background:var(--white)}
.d-bloom .z-quotes blockquote>p{font-style:italic}
.d-bloom .z-team .z-grid>li{text-align:center;justify-items:center}
.d-bloom .z-team .z-pic{width:100%;border-radius:999px 999px 40px 40px/400px 400px 40px 40px}
.d-bloom .z-team h3{font-size:clamp(24px,2vw,30px)}
.d-bloom .z-team .bl-kick{justify-content:center}
.d-bloom .z-channel{border:0;border-radius:32px;background:var(--white);transition:transform .5s var(--ease),box-shadow .4s}
.d-bloom .z-channel:hover{transform:translateY(-4px);box-shadow:0 26px 50px -36px rgba(43,38,32,.5)}
.d-bloom .z-ba{border-radius:40px}
.d-bloom .z-ba-sec,.d-bloom .z-quotes-sec{background:var(--paper)}
.d-bloom .bl-foot{position:relative;margin-top:clamp(50px,6vw,90px);padding:clamp(60px,8vw,120px) 0 130px;background:var(--moss-d);color:rgba(251,246,241,.78)}
.d-bloom .bl-foot>.bl-wave{color:var(--moss-d)}
.d-bloom .bl-foot-top{display:grid;gap:24px;justify-items:start}
@media (min-width:980px){.d-bloom .bl-foot-top{grid-template-columns:minmax(0,1fr) auto;align-items:end}}
.d-bloom .bl-foot-name{max-width:100%;font-family:var(--disp);font-size:min(13vw,170px,calc(190vw / var(--n,8)));font-style:italic;font-variation-settings:"SOFT" 100,"WONK" 1;line-height:.95;letter-spacing:-.045em;color:var(--cream);overflow-wrap:break-word}
.d-bloom .bl-foot-name svg{display:inline-block;width:.42em;height:.42em;margin-left:.08em;vertical-align:.1em;color:var(--petal);transition:transform 1.6s var(--bloom)}
.d-bloom .bl-foot-name:hover svg{transform:rotate(144deg)}
.d-bloom .bl-foot-top p{max-width:44ch}
.d-bloom .bl-foot .btn{background:var(--blush);color:var(--moss-d)}
.d-bloom .bl-foot .btn:hover{background:var(--cream)}
.d-bloom .bl-foot-grid{display:grid;gap:34px;margin-top:clamp(44px,6vw,80px);padding-top:clamp(30px,3vw,44px);border-top:1px solid rgba(251,246,241,.14);grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.d-bloom .bl-foot-grid h3{margin-bottom:12px;font-family:var(--body);font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--blush)}
.d-bloom .bl-foot-grid a,.d-bloom .bl-foot-grid span{display:block;padding:3px 0}
.d-bloom .bl-foot-grid a{display:flex;align-items:center;min-height:40px;padding:0;color:var(--cream);transition:color .3s,transform .5s var(--ease)}
.d-bloom .bl-foot-grid a:hover{color:var(--blush);transform:translateX(4px)}
.d-bloom .bl-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:48px;padding-top:22px;border-top:1px solid rgba(251,246,241,.14);font-size:13px}
.d-bloom .bl-legal a{text-decoration:underline;text-underline-offset:3px}
@keyframes bl-rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes bl-open{from{width:.2em;opacity:0}to{width:1.55em;opacity:1}}
@keyframes bl-unzoom{from{transform:scale(1.4)}to{transform:none}}
@keyframes bl-bloom{from{opacity:0;transform:scale(.86) rotate(-3deg)}to{opacity:1;transform:none}}
@keyframes bl-pop{from{opacity:0;scale:.5}to{opacity:1;scale:1}}
@keyframes bl-turn{to{transform:rotate(360deg)}}
@keyframes bl-halo{0%{border-radius:47% 53% 44% 56%/52% 46% 54% 48%}50%{border-radius:56% 44% 52% 48%/44% 56% 46% 54%}100%{border-radius:44% 56% 48% 52%/56% 48% 52% 44%}}
@media (max-width:759px){.d-bloom .bl-bar{min-height:68px}.d-bloom .bl-logo{font-size:22px}.d-bloom .bl-hero h1{font-size:clamp(42px,12.4vw,64px)}.d-bloom .bl-hero h1.is-m{font-size:clamp(38px,10.6vw,56px)}.d-bloom .bl-hero h1.is-s{font-size:clamp(32px,8.6vw,46px)}.d-bloom .bl-ctas{width:100%}.d-bloom .bl-ctas .btn{flex:1 1 220px}.d-bloom .bl-facts{flex-direction:column;align-items:center;gap:4px}.d-bloom .bl-bouquet>.bl-ring{width:104px;top:-6%}.d-bloom .bl-side{bottom:-9%}.d-bloom .bl-arrows button{width:50px;height:50px}.d-bloom .bl-story-pics{padding:0 10% 14% 0}.d-bloom .bl-acc details>p{padding-right:0}.d-bloom .bl-season .bl-ring{width:110px}.d-bloom .bl-formcard{border-radius:30px;padding:24px 18px}.d-bloom .bl-cta{padding:44px 22px;border-radius:40px}}
@media (prefers-reduced-motion:reduce){.d-bloom .bl-hero h1 .bl-line,.d-bloom .bl-inl,.d-bloom .bl-inl img,.d-bloom .bl-lede,.d-bloom .bl-ctas,.d-bloom .bl-facts,.d-bloom .bl-main,.d-bloom .bl-side,.d-bloom .bl-halo,.d-bloom .bl-hero.no-pic::before,.d-bloom .bl-ring svg{animation:none}.d-bloom .bl-main img,.d-bloom .bl-story-pic img,.d-bloom .bl-season-pic img,.d-bloom .bl-story-dot,.d-bloom .bl-side{transform:none}.demo-js .d-bloom [data-rv]{transform:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Collections (chips that follow the scroll, a progress line, drag on a mouse), the detail
 * sheet of a piece (with its own #hash, Escape, focus kept inside), occasion chips that fill in
 * the order form, the photograph that follows the hovered service, and the masks kept still
 * when motion is reduced.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-bloom');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,fine=W.matchMedia&&W.matchMedia('(hover: hover) and (pointer: fine)').matches;
if(reduce)q('svg.bl-defs').forEach(function(s){try{s.pauseAnimations();s.setCurrentTime(0)}catch(e){}});
q('.bl-scrim').forEach(function(s){s.addEventListener('click',function(){var b=root.querySelector('.menu-btn[aria-expanded="true"]');if(b)b.click()})});
q('[data-coll]').forEach(function(sec){var tr=sec.querySelector('.bl-track');if(!tr)return;var slides=q('.bl-slide',tr),chips=q('[data-go]',sec),prog=sec.querySelector('.bl-prog'),prev=sec.querySelector('[data-scroll="prev"]'),next=sec.querySelector('[data-scroll="next"]'),raf=0,lock=0;
function pad(){return parseFloat(W.getComputedStyle(tr).scrollPaddingLeft)||parseFloat(W.getComputedStyle(tr).paddingLeft)||0}
function upd(){raf=0;var max=tr.scrollWidth-tr.clientWidth,x=tr.scrollLeft;sec.classList.toggle('no-over',max<6);if(prog)prog.style.setProperty('--f',(max>0?Math.max(0,Math.min(1,x/max)):1).toFixed(3));if(prev)prev.disabled=x<4;if(next)next.disabled=x>max-4;
if(chips.length&&Date.now()>lock){var cur=null;slides.forEach(function(s){if(!cur&&s.offsetLeft+s.offsetWidth*.5>x+pad())cur=s});if(x>max-4)cur=slides[slides.length-1];if(cur){var c=cur.getAttribute('data-cat');chips.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-go')===c?'true':'false')})}}}
tr.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(upd)},{passive:true});W.addEventListener('resize',upd);upd();
chips.forEach(function(b){b.addEventListener('click',function(){var c=b.getAttribute('data-go'),s=slides.filter(function(x){return x.getAttribute('data-cat')===c})[0];if(!s)return;chips.forEach(function(y){y.setAttribute('aria-pressed',y===b?'true':'false')});lock=Date.now()+700;tr.scrollTo({left:s.offsetLeft-pad(),behavior:reduce?'auto':'smooth'})})});
if(fine){var down=false,sx=0,sl=0,moved=0;tr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=0;sx=e.clientX;sl=tr.scrollLeft});W.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4&&!tr.classList.contains('is-drag'))tr.classList.add('is-drag');moved=Math.max(moved,Math.abs(dx));if(tr.classList.contains('is-drag'))tr.scrollLeft=sl-dx});W.addEventListener('pointerup',function(){if(!down)return;down=false;if(tr.classList.contains('is-drag')){var keep=tr.scrollLeft;tr.classList.remove('is-drag');tr.scrollLeft=keep}});tr.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation();moved=0}},true)}
var dl=sec.querySelector('.bl-detail');if(!dl)return;var card=dl.querySelector('.bl-detail-card'),media=dl.querySelector('.bl-detail-media'),back=null,shut=0;
function fill(k,v){var n=dl.querySelector('[data-d="'+k+'"]');if(!n)return;n.textContent=v||'';n.hidden=!v}
function open(n,quiet){var s=slides[n];if(!s)return;clearTimeout(shut);var c=s.querySelector('.bl-card');media.innerHTML='';var pic=c.querySelector('.bl-card-pic');if(pic)media.appendChild(pic.cloneNode(true));q('img',media).forEach(function(im){im.removeAttribute('loading')});
fill('cat',c.getAttribute('data-cat-name'));fill('name',c.getAttribute('data-name'));fill('desc',c.getAttribute('data-desc'));fill('price',c.getAttribute('data-price'));
var tg=dl.querySelector('[data-d="tags"]');tg.innerHTML='';(c.getAttribute('data-tags')||'').split('|').filter(Boolean).forEach(function(t){var li=d.createElement('li');li.textContent=t;tg.appendChild(li)});tg.hidden=!tg.children.length;
dl.setAttribute('data-n',n);back=quiet?null:d.activeElement;dl.hidden=false;d.documentElement.style.overflow='hidden';requestAnimationFrame(function(){requestAnimationFrame(function(){dl.classList.add('is-open')})});var x=dl.querySelector('.bl-x');if(x)x.focus({preventScroll:true});
try{history.replaceState(null,'','#'+sec.id+'-'+(n+1))}catch(e){}}
function close(){if(dl.hidden)return;dl.classList.remove('is-open');d.documentElement.style.overflow='';shut=setTimeout(function(){dl.hidden=true},reduce?0:600);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(back&&back.focus)back.focus({preventScroll:true});back=null}
q('[data-item]',sec).forEach(function(b){b.addEventListener('click',function(){open(+b.getAttribute('data-item'))})});
q('[data-close]',dl).forEach(function(b){b.addEventListener('click',close)});
var ask=dl.querySelector('[data-d="ask"]');if(ask)ask.addEventListener('click',function(){var t=d.getElementById((ask.getAttribute('href')||'').slice(1)),s=slides[+dl.getAttribute('data-n')],ta=t&&t.querySelector('textarea');if(ta&&s){var nm=s.querySelector('.bl-card').getAttribute('data-name');if(ta.value.indexOf(nm)<0)ta.value=(ta.value?ta.value+'\\n':'')+nm}close()});
dl.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();close();return}if(e.key!=='Tab')return;var f=q('a[href],button:not([disabled])',card).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}});
function fromHash(){var m=(location.hash||'').match(/^#(.+)-(\\d+)$/);if(m&&m[1]===sec.id)open(+m[2]-1,true)}fromHash();W.addEventListener('hashchange',fromHash)});
q('[data-picks]').forEach(function(g){var bs=q('button',g),sec=g.closest('section'),form=sec&&sec.querySelector('form'),lab=g.getAttribute('data-picks')||'';
bs.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';bs.forEach(function(x){x.setAttribute('aria-pressed',x===b&&on?'true':'false')});if(!form)return;var v=b.textContent.trim(),sel=form.querySelector('select[name="service"]'),ta=form.querySelector('textarea');
if(sel&&[].some.call(sel.options,function(o){return o.text===v})){sel.value=on?v:'';return}if(!ta)return;var lines=ta.value.split('\\n').filter(function(l){return l.indexOf(lab+': ')!==0});if(on)lines.unshift(lab+': '+v);ta.value=lines.join('\\n').replace(/^\\n+|\\n+$/g,'')})})});
q('.bl-svc-grid.has-pics').forEach(function(g){var rows=q('[data-svc]',g),pics=q('[data-svc-pic]',g);function show(n){if(!pics.some(function(p){return p.getAttribute('data-svc-pic')===n}))return;pics.forEach(function(p){p.classList.toggle('is-on',p.getAttribute('data-svc-pic')===n)});rows.forEach(function(r){r.classList.toggle('is-on',r.getAttribute('data-svc')===n)})}
rows.forEach(function(r){r.addEventListener('mouseenter',function(){show(r.getAttribute('data-svc'))});r.addEventListener('focusin',function(){show(r.getAttribute('data-svc'))})})});
})();`;

/* ── Small marks ─────────────────────────────────────────────────────────────────────────── */
/** A five-petalled bloom: the design's only ornament (eyebrows, bullets, the logo). */
const Bud = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <g fill="currentColor">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="12" cy="6.4" rx="3.4" ry="5.2" transform={`rotate(${a} 12 12)`} />
      ))}
    </g>
    <circle className="bud-c" cx="12" cy="12" r="2.3" />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

const Plus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/** A scalloped badge (the flower mask, drawn): behind an icon. */
const ScallopBg = () => (
  <svg viewBox="0 0 1 1" aria-hidden="true" focusable="false">
    <path d={SCALLOP} fill="currentColor" />
  </svg>
);

/** A soft wave that lets a coloured section flow into its neighbours. */
const Wave = ({ side }: { side: "top" | "bottom" }) => (
  <svg className={`bl-wave is-${side}`} viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M0 60V34C110 14 250 2 420 12S730 54 920 48 1250 6 1440 24V60Z" />
  </svg>
);

/** The business's name on a slowly turning ring (decoration: hidden from assistive technology). */
function Ring({ c, uid, className = "bl-ring" }: { c: Ctx; uid: string; className?: string }) {
  let text = "";
  while (text.length < 34) text += `${c.name} • `;
  const id = `${uid}-ring`;
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id={id} d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
        </defs>
        <text textLength="480" lengthAdjust="spacingAndGlyphs">
          <textPath href={`#${id}`}>{text.length > 64 ? `${text.slice(0, 62)} •` : text}</textPath>
        </text>
      </svg>
      <Bud className="bl-ring-bud" />
    </div>
  );
}

/* ── Words of the interface (never business facts) ──────────────────────────────────────── */
const WORDS: Record<string, { view: string; prev: string; next: string; pick: string; choose: string; occasion: string; scroll: string }> = {
  nl: { view: "Bekijk", prev: "Vorige", next: "Volgende", pick: "Snel kiezen", choose: "Kies deze", occasion: "Gelegenheid", scroll: "Collectie, scroll opzij" },
  en: { view: "View", prev: "Previous", next: "Next", pick: "Quick pick", choose: "Choose this", occasion: "Occasion", scroll: "Collection, scroll sideways" },
  de: { view: "Ansehen", prev: "Zurück", next: "Weiter", pick: "Schnell wählen", choose: "Auswählen", occasion: "Anlass", scroll: "Kollektion, seitlich scrollen" },
  fr: { view: "Voir", prev: "Précédent", next: "Suivant", pick: "Choix rapide", choose: "Choisir", occasion: "Occasion", scroll: "Collection, défiler latéralement" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

function Head({ kicker, title, intro, id, center }: HeadProps & { center?: boolean }) {
  return (
    <header className={`bl-head${center ? " is-center" : ""}`}>
      {kicker ? (
        <p className="bl-kick" data-rv>
          <Bud />
          {kicker}
        </p>
      ) : null}
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? <p data-rv>{intro}</p> : null}
    </header>
  );
}

/** Photographs of the collection are named after their place in it: art:menu<category>-<item>. */
const pieceRef = (cat: number, item: number) => `art:menu${cat}-${item}`;

/** Reserve the collection's photographs, so extras handed out elsewhere never take one of them. */
function reserve(c: Ctx) {
  c.spec.sections.forEach((s) => {
    if (s.type === "menu") s.categories.forEach((cat, n) => cat.items.forEach((_, m) => c.photo(pieceRef(n, m))));
  });
}

/** Where a visitor orders or asks: the booking section, else the contact section. */
const orderSec = (c: Ctx) => c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact" && x.showForm) ?? c.spec.sections.find((x) => x.type === "contact");
const orderHref = (c: Ctx) => {
  const s = orderSec(c);
  return s ? `#${s.id}` : null;
};
const orderLabel = (c: Ctx) => {
  const s = orderSec(c);
  if (c.spec.hero.primaryCta.href === orderHref(c)) return c.spec.hero.primaryCta.label;
  return s && s.type === "booking" ? c.t.submit[s.kind] : c.t.contact;
};

/* ── Header ──────────────────────────────────────────────────────────────────────────────── */
function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const half = Math.ceil(c.nav.length / 2);
  const left = c.nav.slice(0, half);
  const right = c.nav.slice(half);
  return (
    <>
      <Defs />
      <header className="bl-hdr hdr">
        <div className="bl-wrap bl-bar">
          <nav aria-label={c.t.menu} className="bl-nav bl-nav-l" data-nav>
            {left.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#top" className="bl-logo" aria-label={c.name}>
            <MarkOr c={c}>
              <Bud />
            </MarkOr>
            <span>{c.name}</span>
          </a>
          <div className="bl-nav bl-nav-r">
            {right.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
            <a href={cta.href} className="btn bl-fill">
              {cta.label}
            </a>
          </div>
          <button type="button" className="bl-burger menu-btn" aria-expanded="false" aria-controls="bl-menu">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className="bl-scrim" aria-hidden="true" />
      <div id="bl-menu" className="bl-sheet" role="dialog" aria-modal="true" aria-label={c.t.menu} inert>
        <div className="bl-sheet-top">
          <span>{c.name}</span>
          <button type="button" className="bl-x" data-menu-close aria-label={c.t.close}>
            <Cross />
          </button>
        </div>
        <nav aria-label={c.t.menu} data-nav>
          {c.nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <small>{String(k + 1).padStart(2, "0")}</small>
              {n.label}
            </a>
          ))}
        </nav>
        <a href={cta.href} className="btn bl-fill">
          {cta.label} <Bud />
        </a>
        <div className="bl-sheet-foot">
          <NowBadge c={c} className="bl-now" />
          {b.city || b.address ? <span>{b.address ?? b.city}</span> : null}
          {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
        </div>
      </div>
    </>
  );
}

/* ── Opening ─────────────────────────────────────────────────────────────────────────────── */
function Hero(c: Ctx) {
  reserve(c);
  const { hero } = c.spec;
  const main = c.photo(hero.image);
  const inline = main ? c.photo("art:side1") : null;
  const side = main ? (c.photo("art:side2") ?? null) : null;
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 46 ? "is-s" : plain.length > 24 ? "is-m" : undefined;
  const { lines } = splitLines(hero.headline, plain.length > 14 ? 2 : 1);
  const facts = heroFacts(c);
  return (
    <section className={`bl-hero${main ? "" : " no-pic"}${side ? " has-side" : ""}`}>
      <div className="bl-wrap bl-hero-in">
        <div className="bl-hero-top">
          {hero.eyebrow ? (
            <span className="bl-kick">
              <Bud />
              {hero.eyebrow}
            </span>
          ) : null}
          <NowBadge c={c} className="bl-now" />
        </div>
        <h1 className={size}>
          {lines.map((l, k) => (
            <span key={k} className="bl-line" style={i(k)}>
              {l}
              {k === 0 && inline && lines.length > 1 ? (
                <span className="bl-inl" aria-hidden="true">
                  <Pic p={inline} eager sizes="200px" />
                </span>
              ) : null}
            </span>
          ))}
        </h1>
        <p className="bl-lede">{hero.subheadline}</p>
        <div className="bl-ctas">
          <a href={hero.primaryCta.href} className="btn bl-fill">
            {hero.primaryCta.label} <Bud />
          </a>
          {hero.secondaryCta ? (
            <a href={hero.secondaryCta.href} className="btn bl-alt">
              {hero.secondaryCta.label}
            </a>
          ) : null}
        </div>
        {facts.length ? (
          <dl className="bl-facts">
            {facts.map((x) => (
              <div key={x.label}>
                <dt>{x.label}</dt>
                <dd>{x.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
      {main ? (
        <div className="bl-bouquet">
          <div className="bl-bouquet-in">
            <span className="bl-halo" aria-hidden="true" />
            <figure className="bl-main" data-px>
              <Pic p={main} eager sizes="(min-width: 1180px) 1100px, 94vw" />
            </figure>
          </div>
          <Ring c={c} uid="hero" />
          {side ? (
            <figure className="bl-side" data-px>
              <Pic p={side} sizes="(min-width: 1120px) 260px, 38vw" />
            </figure>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

/* ── Footer ──────────────────────────────────────────────────────────────────────────────── */
function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <footer className="bl-foot">
      <Wave side="top" />
      <div className="bl-wrap">
        <div className="bl-foot-top">
          <div>
            <p className="bl-foot-name" aria-hidden="true" style={{ ["--n" as string]: Math.max(6, c.name.length) }}>
              {c.name}
              <Bud />
            </p>
            {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
          </div>
          <a href={cta.href} className="btn">
            {cta.label} <Arrow />
          </a>
        </div>
        <div className="bl-foot-grid">
          <div>
            <h3>{c.t.explore}</h3>
            {c.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </div>
          {b.address || b.city || b.phone || b.email ? (
            <div>
              <h3>{c.t.contact}</h3>
              {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
              {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
              {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
              {b.mapsUrl ? (
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {c.t.route} →
                </a>
              ) : null}
            </div>
          ) : null}
          {b.openingHours?.length ? (
            <div>
              <h3>{c.t.hours}</h3>
              {b.openingHours.slice(0, 7).map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          ) : null}
        </div>
        <Legal c={c} className="bl-legal" />
      </div>
    </footer>
  );
}

/* ── Sections ────────────────────────────────────────────────────────────────────────────── */
const hasHoursSec = (c: Ctx) => c.spec.sections.some((x) => x.type === "hours");

export const bloom: Family = {
  key: "bloom",
  root: "d-bloom",
  fonts: ["Fraunces Soft", "DM Sans"],
  themeColor: "#fbf6f1",
  accent: "#3d4f33",
  onAccent: "#fbf6f1",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "bl-wrap", eyebrow: "bl-kick", btn: "bl-fill", btnAlt: "bl-alt", btnText: "bl-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    menu: (s, c) => {
      const cats = s.categories.map((cat, n) => ({ ...cat, n })).filter((cat) => cat.items.length > 0);
      if (!cats.length) return null;
      const w = words(c);
      const ask = orderHref(c);
      const track = `${s.id}-track`;
      let k = 0;
      return (
        <section className="bl-sec bl-coll" id={s.id} data-coll>
          <div className="bl-wrap">
            <div className="bl-coll-top">
              <Head kicker={cats.length > 1 ? cats.slice(0, 3).map((cat) => cat.name).join(" · ") : c.t.kick.menu} title={s.title} intro={s.intro} />
              <div className="bl-arrows">
                <button type="button" data-scroll="prev" aria-controls={track} aria-label={w.prev}>
                  <Arrow />
                </button>
                <button type="button" data-scroll="next" aria-controls={track} aria-label={w.next}>
                  <Arrow />
                </button>
              </div>
            </div>
            {cats.length > 1 ? (
              <div className="bl-chips" role="group" aria-label={s.title.replace(/\*/g, "")}>
                {cats.map((cat, n) => (
                  <button key={cat.n} type="button" aria-pressed={n === 0} data-go={String(cat.n)}>
                    {cat.name} <sup>{cat.items.length}</sup>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <ul className="bl-track" id={track} tabIndex={0} aria-label={w.scroll}>
            {cats.flatMap((cat) =>
              cat.items.map((d, m) => {
                const p = c.photo(pieceRef(cat.n, m));
                const n = k++;
                return (
                  <li key={`${cat.n}-${m}`} className="bl-slide" data-cat={cat.n}>
                    <article className="bl-card" data-cat-name={cat.name} data-name={d.name} data-desc={d.description || undefined} data-price={d.price || undefined} data-tags={d.tags?.length ? d.tags.join("|") : undefined}>
                      <div className="bl-card-media">
                        <div className={`bl-card-pic t${cat.n % 4}`}>
                          {p ? (
                            <Pic p={p} sizes="(min-width: 1280px) 340px, (min-width: 760px) 30vw, 74vw" />
                          ) : (
                            <b className="bl-letter" aria-hidden="true">
                              {d.name.charAt(0)}
                            </b>
                          )}
                        </div>
                        {d.tags?.[0] ? <span className="bl-tag">{d.tags[0]}</span> : null}
                        <button type="button" className="bl-card-open" data-item={n} aria-label={`${w.view}: ${d.name}`} aria-haspopup="dialog">
                          <Plus />
                        </button>
                      </div>
                      <div className="bl-card-body">
                        <small>{cat.name}</small>
                        <h3>{d.name}</h3>
                        {d.description ? <p>{d.description}</p> : <span />}
                        {d.price ? <b>{d.price}</b> : null}
                      </div>
                    </article>
                  </li>
                );
              }),
            )}
          </ul>
          <div className="bl-wrap">
            <div className="bl-prog" aria-hidden="true">
              <i />
            </div>
            {s.note ? (
              <p className="bl-note" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
          <div className="bl-detail" id={`${s.id}-detail`} role="dialog" aria-modal="true" aria-labelledby={`${s.id}-dt`} hidden>
            <div className="bl-detail-scrim" data-close />
            <div className="bl-detail-card">
              <button type="button" className="bl-x bl-detail-x" data-close aria-label={c.t.close}>
                <Cross />
              </button>
              <div className="bl-detail-media" />
              <div className="bl-detail-body">
                <small data-d="cat" />
                <h3 id={`${s.id}-dt`} data-d="name" />
                <p data-d="desc" />
                <ul className="bl-detail-tags" data-d="tags" />
                <div className="bl-detail-foot">
                  <b data-d="price" />
                  {ask ? (
                    <a href={ask} className="btn bl-fill" data-d="ask">
                      {orderLabel(c)} <Arrow />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
    about: (s, c) => {
      reserve(c);
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="bl-sec" id={s.id}>
          <div className="bl-wrap">
            <div className={`bl-story${a ? "" : " is-solo"}`}>
              {a ? (
                <div className="bl-story-pics">
                  <figure className="bl-story-pic" data-rv data-px>
                    <Pic p={a} sizes="(min-width: 980px) 38vw, 88vw" />
                  </figure>
                  {b ? (
                    <figure className="bl-story-dot" data-px>
                      <Pic p={b} sizes="(min-width: 980px) 18vw, 42vw" />
                    </figure>
                  ) : null}
                </div>
              ) : null}
              <div className="bl-story-copy">
                <Head kicker={c.t.kick.about} title={s.title} center={!a} />
                <p className="bl-lead" data-rv>
                  {first}
                </p>
                {rest.map((x, n) => (
                  <p key={n} data-rv>
                    {x}
                  </p>
                ))}
                {s.highlights.length ? (
                  <ul className="bl-hl" data-rv>
                    {s.highlights.map((h) => (
                      <li key={h}>
                        <Bud />
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      );
    },
    showcase: (s, c) => {
      reserve(c);
      const p = c.photo(s.image);
      return (
        <section className={`bl-sec bl-season${p ? "" : " is-solo"}`} id={s.id}>
          <Wave side="top" />
          <div className="bl-wrap">
            <div className="bl-season-grid">
              {p ? (
                <div className="bl-season-pics">
                  <figure className="bl-season-pic" data-rv data-px>
                    <Pic p={p} sizes="(min-width: 980px) 50vw, 92vw" />
                  </figure>
                  <Ring c={c} uid={s.id} />
                </div>
              ) : null}
              <div className="bl-season-copy">
                <h2 className={long(s.title)} data-rv>
                  {em(s.title)}
                </h2>
                {s.body ? <p data-rv>{s.body}</p> : null}
                {s.cta ? (
                  <p data-rv>
                    <a href={s.cta.href} className="btn bl-alt" {...(/^https?:/.test(s.cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {s.cta.label} <Arrow />
                    </a>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
          <Wave side="bottom" />
        </section>
      );
    },
    services: (s, c) => {
      reserve(c);
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const first = pics.findIndex(Boolean);
      const has = first >= 0;
      return (
        <section className="bl-sec" id={s.id}>
          <div className="bl-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} />
            <div className={`bl-svc-grid${has ? " has-pics" : ""}`}>
              <ol className="bl-svc-list">
                {s.items.map((it, n) => {
                  const p = pics[n];
                  return (
                    <li key={n} className={`bl-svc-row${n === first ? " is-on" : ""}`} data-svc={String(n)} data-rv style={i(n % 3)}>
                      <span className="bl-svc-n" aria-hidden="true">
                        {String(n + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{it.title}</h3>
                        <p>{it.description}</p>
                        {it.duration || it.price ? (
                          <p className="bl-svc-meta">
                            {it.duration ? <span>{it.duration}</span> : null}
                            {it.price ? <b>{it.price}</b> : null}
                          </p>
                        ) : null}
                      </div>
                      {p ? (
                        <figure className="bl-svc-thumb">
                          <Pic p={p} sizes="92vw" />
                        </figure>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
              {has ? (
                <figure className="bl-svc-stage" aria-hidden="true">
                  {pics.map((p, n) => (p ? <Pic key={n} p={p} className={n === first ? "is-on" : undefined} sizes="(min-width: 1000px) 34vw, 1px" /> : null))}
                </figure>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    features: (s, c) => (
      <section className="bl-sec is-paper" id={s.id}>
        <Wave side="top" />
        <div className="bl-wrap bl-feat">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="bl-feat-list">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 2)}>
                <span className="bl-badge" aria-hidden="true">
                  <ScallopBg />
                  <Icon name={it.icon} />
                </span>
                <h3>{it.title}</h3>
                <p>{it.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <Wave side="bottom" />
      </section>
    ),
    packages: (s, c) => {
      const ask = orderHref(c);
      const w = words(c);
      return (
        <section className="bl-sec is-paper" id={s.id}>
          <Wave side="top" />
          <div className="bl-wrap">
            <Head kicker={c.t.kick.packages} title={s.title} intro={s.intro} center />
            <ul className="bl-pk-list">
              {s.items.map((it, n) => (
                <li key={n} data-rv style={i(n % 3)}>
                  <article className={`bl-pk${it.featured ? " is-feat" : ""}`}>
                    {it.featured ? <span className="bl-pk-tag">{c.t.popular}</span> : null}
                    <header>
                      <h3>{it.name}</h3>
                      <p className="bl-pk-price">
                        {it.price ? (
                          <>
                            <b>{it.price}</b>
                            {it.unit ? <span>{it.unit}</span> : null}
                          </>
                        ) : (
                          <span>{c.t.onRequest}</span>
                        )}
                      </p>
                    </header>
                    {it.description ? <p>{it.description}</p> : <span />}
                    {it.features.length ? (
                      <ul>
                        {it.features.map((x) => (
                          <li key={x}>
                            <Bud />
                            {x}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span />
                    )}
                    {ask ? (
                      <a href={ask} className={`btn ${it.featured ? "bl-fill" : "bl-alt"}`} aria-label={`${w.choose}: ${it.name}`}>
                        {w.choose}
                      </a>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>
            {s.note ? (
              <p className="bl-note" style={{ textAlign: "center", marginInline: "auto" }} data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
          <Wave side="bottom" />
        </section>
      );
    },
    process: (s, c) => (
      <section className="bl-sec" id={s.id}>
        <div className="bl-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} />
          <ol className="bl-steps" style={{ ["--n" as string]: Math.min(s.steps.length, 4) }}>
            {s.steps.map((st, n) => (
              <li key={n} data-rv style={i(n % 4)}>
                <span className="bl-step-n" aria-hidden="true">
                  {n + 1}
                </span>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    gallery: (s, c) => {
      reserve(c);
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p)).slice(0, 9);
      if (!pics.length) return null;
      return (
        <section className="bl-sec" id={s.id}>
          <div className="bl-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} center />
            <ul className={`bl-gal n-${Math.min(pics.length, 6)}`}>
              {pics.map((p, n) => (
                <li key={n}>
                  <figure className={`bl-g s${n % 4}`} data-rv style={i(n % 3)}>
                    <Pic p={p} sizes={pics.length === 1 ? "92vw" : "(min-width: 900px) 30vw, 46vw"} />
                    <figcaption>{p.alt}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    },
    booking: (s, c) => {
      const w = words(c);
      const label = s.kind === "appointment" || s.kind === "quote" ? c.t.service : w.occasion;
      return (
        <section className="bl-sec is-paper" id={s.id}>
          <Wave side="top" />
          <div className="bl-wrap bl-two">
            <div className="bl-copy">
              <Head kicker={c.t.kick.booking} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {s.options.length ? (
                <fieldset className="bl-picks" data-rv>
                  <legend>{w.pick}</legend>
                  <div data-picks={label}>
                    {s.options.map((o) => (
                      <button key={o} type="button" aria-pressed="false">
                        {o}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              {!hasHoursSec(c) ? <Hours c={c} /> : null}
              <Reach c={c} />
            </div>
            <div className="bl-formcard" data-rv>
              <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />
            </div>
          </div>
          <Wave side="bottom" />
        </section>
      );
    },
    contact: (s, c) => {
      const showHours = !c.spec.sections.some((x) => x.type === "hours" || x.type === "booking");
      return (
        <section className="bl-sec" id={s.id}>
          <div className={`bl-wrap bl-two${s.showForm ? "" : " is-solo"}`}>
            <div className="bl-copy">
              <Head kicker={c.t.kick.contact} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              <Reach c={c} />
              {showHours ? <Hours c={c} /> : null}
            </div>
            {s.showForm ? (
              <div className="bl-formcard" data-rv>
                <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    hours: (s, c) => (
      <section className="bl-sec is-paper" id={s.id}>
        <Wave side="top" />
        <div className="bl-wrap bl-two">
          <div className="bl-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="bl-hours-card" data-rv>
            <h3>
              {c.t.hours}
              <NowBadge c={c} className="bl-now" />
            </h3>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p>{c.t.hoursTbc}</p>}
          </div>
        </div>
        <Wave side="bottom" />
      </section>
    ),
    faq: (s, c) => (
      <section className="bl-sec" id={s.id}>
        <div className="bl-wrap bl-two is-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="bl-acc" data-acc>
            {s.items.map((it, n) => (
              <details key={n} data-rv style={i(n % 4)}>
                <summary>
                  <span>{it.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    ),
    statement: (s) => (
      <section className="bl-sec bl-statement" id={s.id}>
        <div className="bl-wrap">
          <span data-rv>
            <Bud className="bl-big-bud" />
          </span>
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? <p data-rv>{s.note}</p> : null}
        </div>
      </section>
    ),
    cta: (s, c) => {
      reserve(c);
      const p = c.photo("art:cta") ?? c.spare();
      return (
        <section className="bl-sec" id={s.id}>
          <div className="bl-wrap">
            <div className={`bl-cta${p ? " has-pic" : ""}`}>
              <div className="bl-cta-copy">
                <h2 className={long(s.title)} data-rv>
                  {em(s.title)}
                </h2>
                {s.body ? <p data-rv>{s.body}</p> : null}
                <p data-rv>
                  <a href={s.cta.href} className="btn bl-fill" {...(/^https?:/.test(s.cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {s.cta.label} <Bud />
                  </a>
                </p>
              </div>
              {p ? (
                <figure className="bl-cta-pic" data-rv>
                  <Pic p={p} sizes="(min-width: 900px) 380px, 80vw" />
                </figure>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
  },
};
