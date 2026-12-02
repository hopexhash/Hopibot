import { Fragment, type ReactNode } from "react";
import { Btn, DemoForm, em, heroFacts, Hours, i, Icon, Initial, Legal, long, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Sweet Theory: an original template (no portfolio demo). A contemporary European patisserie
 * that is allowed to smile: warm cream with pistachio, strawberry milk and butter, cocoa type,
 * a high-contrast display serif (DM Serif Display) with Figtree and, very sparingly, a
 * handwritten Caveat for stickers. Its signature shape is the scallop: fluted tart tins, paper
 * doilies and lace edges. The opening serves the pastry on a doily plate under a badge that
 * turns as you scroll, with sticker labels stamped around it; the navigation is a floating
 * pill with little icons (a bottom sheet of pastel tiles on a phone); the display case switches
 * category on a sliding pill and opens every pastry in its own card, which can drop the pastry
 * into the order form. The opening hours are a ticket with today marked and a live open/closed
 * badge. Made for patisseries, bakeries, cake makers, chocolatiers and coffee bars.
 */

/* ── scallops: drawn once, used as masks (black shapes; the colour comes from the CSS) ── */

const f1 = (n: number) => n.toFixed(2).replace(/\.?0+$/, "");

/** A circle of `n` round bumps in a 100×100 box: a doily, a fluted tart tin, a stamp. */
function scallop(n: number, depth = 1.08) {
  const chord = (R: number) => 2 * R * Math.sin(Math.PI / n);
  // Find the radius whose bumps just touch the edge of the box.
  let R = 46;
  for (let k = 0; k < 40; k++) {
    const c = chord(R);
    const r = (c / 2) * depth;
    const peak = R * Math.cos(Math.PI / n) + (r - Math.sqrt(Math.max(0, r * r - (c / 2) * (c / 2))));
    R += (49.6 - peak) * 0.6;
  }
  const r = (chord(R) / 2) * depth;
  const pts = Array.from({ length: n }, (_, k) => {
    const a = (k / n) * Math.PI * 2 - Math.PI / 2;
    return `${f1(50 + R * Math.cos(a))} ${f1(50 + R * Math.sin(a))}`;
  });
  return `M${pts[0]}${pts.map((_, k) => `A${f1(r)} ${f1(r)} 0 0 1 ${pts[(k + 1) % n]}`).join("")}Z`;
}

const maskUrl = (d: string) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='${d}'/%3E%3C/svg%3E")`;
const mask = (d: string) => `-webkit-mask:${maskUrl(d)} center/100% 100% no-repeat;mask:${maskUrl(d)} center/100% 100% no-repeat`;
const DOILY = mask(scallop(22, 1.18));
const FLUTE = mask(scallop(30, 1.05));
const STAMP = mask(scallop(12, 1.15));

const CSS = `
&{--cream:#fbf3e6;--paper:#fffaf3;--oat:#f4e6d2;--cocoa:#3d2218;--cocoa2:#55322a;--dim:#6e4c3e;--berry:#b8365c;--berry-d:#962a4a;--milk:#f6c6cf;--milk-l:#f9dde2;--pista:#d3e4b7;--pista-l:#e6efd6;--pista-d:#4f6c31;--butter:#f7e09a;--butter-l:#fbeec0;--line:rgba(61,34,24,.14);--pad:clamp(18px,4.6vw,72px);--serif:"DM Serif Display",Georgia,serif;--sans:"Figtree",system-ui,sans-serif;--hand:"Caveat","Comic Sans MS",cursive;--dough:cubic-bezier(.34,1.45,.55,1);--ease:cubic-bezier(.22,.8,.24,1);--r:30px;--z-bg2:var(--paper);--z-ink:var(--cocoa);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--berry);--z-on-accent:#fffaf3;--z-display:var(--serif);--z-display-weight:400;--z-radius:28px;--z-field-radius:16px;--z-ico-radius:50%;--z-sec:clamp(84px,10vw,150px);--z-h3:clamp(22px,1.8vw,28px);--z-statement:clamp(32px,4.4vw,66px);background:var(--cream);color:var(--cocoa);font-family:var(--sans);font-size:clamp(16px,1.05vw,17.5px);font-weight:400;line-height:1.65}
& ::selection{background:var(--milk);color:var(--cocoa)}
& [hidden]{display:none!important}
& section[id],& article[id]{scroll-margin-top:110px}
& :focus-visible{outline:2.5px solid var(--berry);outline-offset:3px}
& h1,& h2,& h3{font-family:var(--serif);font-weight:400;line-height:1.02;letter-spacing:-.012em;overflow-wrap:break-word;text-wrap:balance}
& h2{font-size:clamp(38px,5.2vw,80px)}
& h2.is-long{font-size:clamp(30px,3.6vw,54px);line-height:1.08}
& h1 em,& h2 em{font-style:normal;color:var(--berry)}
& .st-wrap{position:relative;width:min(100%,1320px);margin-inline:auto;padding-inline:var(--pad)}
& .st-kick{display:inline-flex;align-items:center;gap:10px;font-size:12.5px;font-weight:700;letter-spacing:.16em;line-height:1.3;text-transform:uppercase;color:var(--dim)}
& .st-kick::before{content:"";flex:none;width:15px;height:15px;background:var(--berry);${STAMP}}
& .btn{position:relative;display:inline-flex;border:0;align-items:center;justify-content:center;gap:14px;min-height:54px;padding:0 9px 0 26px;border-radius:999px;font-size:15.5px;font-weight:600;line-height:1.2;text-align:center;transition:transform .5s var(--dough),background-color .3s,color .3s,box-shadow .3s}
& .btn:not(:has(.st-arr)){padding:0 28px}
& .st-arr{display:grid;flex:none;place-items:center;width:38px;height:38px;border-radius:50%;transition:transform .55s var(--dough)}
& .st-arr svg{width:17px;height:17px}
& .btn:hover .st-arr{transform:translateX(3px) rotate(-35deg)}
& .st-fill{background:var(--cocoa);color:var(--paper)}
& .st-fill .st-arr{background:var(--milk);color:var(--cocoa)}
& .st-fill:hover{background:var(--berry);transform:translateY(-3px)}
& .st-line{box-shadow:inset 0 0 0 1.5px var(--cocoa);color:var(--cocoa)}
& .st-line .st-arr{background:var(--butter)}
& .st-line:hover{background:var(--butter);transform:translateY(-3px)}
& .st-text{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;text-decoration:underline;text-decoration-color:var(--berry);text-decoration-thickness:2px;text-underline-offset:6px}
& .st-text:hover{text-decoration-color:var(--cocoa)}
& .st-hdr{position:sticky;top:0;z-index:60;padding:12px 0}
& .st-bar{display:flex;align-items:center;gap:14px;min-height:66px;padding:7px 7px 7px 8px;border-radius:999px;transition:background-color .4s,box-shadow .4s}
&.is-scrolled .st-bar,&.menu-open .st-bar{background:rgba(255,250,243,.94);box-shadow:0 14px 34px -24px rgba(61,34,24,.55),0 0 0 1px var(--line);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2)}
& .st-logo{display:flex;flex:1 1 0;align-items:center;gap:12px;min-width:0;font-family:var(--serif);font-size:clamp(20px,1.7vw,25px);line-height:1.05}
& .st-logo>span{display:-webkit-box;min-width:0;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;text-wrap:balance;overflow-wrap:anywhere}
& .st-logo.is-long{font-size:clamp(17px,1.35vw,21px)}
& .st-stamp{display:grid;flex:none;place-items:center;width:52px;height:52px;background:var(--berry);color:var(--paper);font-family:var(--serif);font-size:25px;line-height:1;${STAMP};transition:transform .8s var(--dough)}
& .st-logo:hover .st-stamp{transform:rotate(30deg)}
& .st-nav{display:none;align-items:center;gap:2px;padding:5px;border-radius:999px;background:var(--paper);box-shadow:0 0 0 1px var(--line)}
& .st-nav a{--k:var(--milk-l);display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 12px;border-radius:999px;font-size:14.5px;font-weight:600;white-space:nowrap;transition:background-color .3s,transform .5s var(--dough)}
& .st-nav a:nth-child(4n+2){--k:var(--pista-l)}
& .st-nav a:nth-child(4n+3){--k:var(--butter-l)}
& .st-nav a:nth-child(4n+4){--k:var(--oat)}
& .st-nav a svg{width:18px;height:18px;flex:none;color:var(--berry);transition:transform .55s var(--dough)}
& .st-nav a:hover,& .st-nav a.is-here{background:var(--k)}
& .st-nav a:hover svg{transform:rotate(-14deg) scale(1.18)}
& .st-right{display:flex;flex:1 1 0;align-items:center;justify-content:flex-end;gap:10px}
& .st-hcta{display:none}
& .st-burger{display:inline-flex;flex:none;align-items:center;gap:12px;min-height:52px;padding:0 7px 0 20px;border:0;border-radius:999px;background:var(--cocoa);color:var(--paper);font-size:15px;font-weight:600}
& .st-burger i{display:grid;grid-template-columns:repeat(2,7px);gap:4px;place-content:center;width:38px;height:38px;border-radius:50%;background:var(--milk);transition:transform .6s var(--dough)}
& .st-burger i b{width:7px;height:7px;border-radius:50%;background:var(--cocoa)}
& .st-burger i b:nth-child(2){background:var(--berry)}
& .st-burger i b:nth-child(3){background:var(--pista-d)}
&.menu-open .st-burger i{transform:rotate(45deg)}
@media (min-width:1180px){& .st-logo{flex:1 1 auto}& .st-right{flex:none}& .st-nav{margin-right:6px}& .st-nav,& .st-hcta{display:inline-flex}& .st-burger{display:none}& .st-nav a:nth-child(5){display:none}}
@media (min-width:1360px){& .st-nav a:nth-child(5){display:inline-flex}}
& .st-scrim{position:fixed;inset:0;z-index:57;background:rgba(61,34,24,.4);opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s}
&.menu-open .st-scrim{opacity:1;visibility:visible;transition:opacity .4s}
& .st-sheet{position:fixed;left:8px;right:8px;bottom:8px;z-index:58;display:grid;gap:18px;max-height:calc(100svh - 100px);padding:12px clamp(16px,4vw,28px) calc(96px + env(safe-area-inset-bottom));overflow-y:auto;border-radius:34px;background:var(--paper);box-shadow:0 -20px 60px -30px rgba(61,34,24,.6);transform:translateY(calc(100% + 24px));visibility:hidden;transition:transform .55s var(--ease),visibility 0s .55s}
& .st-sheet.is-open{transform:none;visibility:visible;transition:transform .7s var(--dough)}
& .st-sheet-top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:6px}
& .st-sheet-top::before{content:"";position:absolute;left:50%;top:10px;width:48px;height:5px;margin-left:-24px;border-radius:9px;background:var(--line)}
& .st-sheet-top p{font-family:var(--hand);font-size:30px;font-weight:600;line-height:1.1;color:var(--berry)}
& .st-x{position:relative;display:grid;flex:none;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:var(--cream);transition:transform .5s var(--dough),background-color .3s}
& .st-x::before,& .st-x::after{content:"";position:absolute;width:18px;height:2px;border-radius:2px;background:var(--cocoa);transform:rotate(45deg)}
& .st-x::after{transform:rotate(-45deg)}
& .st-x:hover{transform:rotate(90deg);background:var(--milk)}
& .st-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
& .st-tiles a{--k:var(--milk-l);display:grid;align-content:space-between;gap:18px;min-height:112px;padding:14px 16px 16px;border-radius:24px;background:var(--k);font-family:var(--serif);font-size:clamp(20px,5.4vw,26px);line-height:1.08;opacity:0;transform:translateY(22px) scale(.94);transition:opacity .35s,transform .6s var(--dough)}
& .st-tiles a:nth-child(4n+2){--k:var(--pista-l)}
& .st-tiles a:nth-child(4n+3){--k:var(--butter-l)}
& .st-tiles a:nth-child(4n+4){--k:var(--oat)}
& .st-tiles a:last-child:nth-child(odd){grid-column:1/-1;min-height:84px}
& .st-tiles svg{width:22px;height:22px;color:var(--berry)}
& .st-tiles i{display:grid;place-items:center;width:42px;height:42px;background:var(--paper);${STAMP}}
& .st-sheet.is-open .st-tiles a{opacity:1;transform:none;transition-delay:calc(.12s + var(--i,0) * 55ms)}
& .st-sheet .btn{width:100%}
& .st-sheet-foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;font-size:14.5px;color:var(--dim)}
& .st-sheet-foot a{display:inline-flex;align-items:center;min-height:44px;font-weight:600;color:var(--cocoa)}
& .st-now{display:inline-flex;align-items:center;gap:9px;min-height:36px;padding:0 16px 0 12px;border-radius:999px;background:var(--paper);box-shadow:0 0 0 1px var(--line);font-size:14px;font-weight:700;line-height:1.2;white-space:nowrap}
& .st-now::before{content:"";flex:none;width:9px;height:9px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px var(--pista)}
& .st-now.is-open{color:var(--pista-d)}
& .st-now.is-closed{color:var(--berry)}
& .st-now.is-closed::before{box-shadow:0 0 0 4px var(--milk)}
& .st-hero{position:relative;padding:clamp(10px,2vw,30px) 0 clamp(72px,8vw,128px)}
& .st-hero-grid{display:grid;gap:clamp(44px,5vw,80px);align-items:center}
& .st-hero-copy{position:relative;display:grid;gap:clamp(20px,2vw,28px);justify-items:start;min-width:0}
& .st-hero-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
& .st-eyebrow{display:inline-flex;align-items:center;gap:9px;min-height:36px;padding:0 16px 0 8px;border-radius:999px;background:var(--paper);box-shadow:0 0 0 1px var(--line);font-size:14px;font-weight:600;line-height:1.2}
& .st-eyebrow::before{content:"";flex:none;width:22px;height:22px;background:var(--pista);${STAMP}}
& .st-h1{max-width:11.5ch;font-size:clamp(50px,7.3vw,122px);line-height:.95;letter-spacing:-.018em}
& .st-h1.is-m{max-width:13ch;font-size:clamp(44px,5.9vw,98px)}
& .st-h1.is-s{max-width:17ch;font-size:clamp(36px,4.5vw,74px);line-height:1.02}
& .st-w{display:inline-block;white-space:nowrap;animation:st-rise .95s var(--dough) both;animation-delay:calc(.12s + var(--i,0) * 70ms)}
& .st-h1 em .st-w{text-decoration:underline wavy var(--pista-d);text-decoration-thickness:.042em;text-underline-offset:.17em;text-decoration-skip-ink:none}
& .st-lede{max-width:44ch;font-size:clamp(17px,1.3vw,20px);line-height:1.6;color:var(--dim);animation:st-up .8s var(--ease) .55s both}
& .st-ctas{display:flex;flex-wrap:wrap;gap:12px;animation:st-up .8s var(--ease) .7s both}
& .st-facts{display:flex;flex-wrap:wrap;gap:8px 22px;padding-top:4px;font-size:14.5px;line-height:1.4;color:var(--dim);animation:st-up .8s var(--ease) .85s both}
& .st-facts li{display:inline-flex;align-items:center;gap:8px}
& .st-facts svg{flex:none;width:18px;height:18px;color:var(--berry)}
& .st-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
& .st-facts a{text-decoration:underline;text-decoration-color:var(--milk);text-decoration-thickness:2px;text-underline-offset:4px}
& .st-plate-wrap{position:relative;isolation:isolate;width:min(100%,640px);margin-inline:auto;aspect-ratio:1}
& .st-plate-wrap::before{content:"";position:absolute;inset:7% -3% -5% 9%;z-index:-1;border-radius:50%;background:var(--milk);animation:st-pop 1.1s var(--dough) .2s both}
& .st-plate{position:absolute;inset:0;animation:st-plate 1.3s var(--dough) .1s both}
& .st-plate::before{content:"";position:absolute;inset:0;background:var(--pista);${DOILY}}
& .st-plate::after{content:"";position:absolute;inset:8.5%;background:var(--paper);${FLUTE}}
& .st-plate figure{position:absolute;inset:13.5%;z-index:1;overflow:hidden;border-radius:50%;background:var(--milk-l)}
& .st-plate img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
& .st-plate-wrap:hover .st-plate img{transform:scale(1.05) rotate(4deg)}
& .st-badge{position:absolute;display:grid;place-items:center;width:clamp(108px,11vw,156px);aspect-ratio:1;border-radius:50%;background:var(--cocoa);color:var(--paper);box-shadow:0 18px 30px -18px rgba(61,34,24,.7);animation:st-stamp .8s var(--dough) 1.05s both}
& .st-badge svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
& .st-badge text{fill:currentColor;font-family:var(--sans);font-weight:700;letter-spacing:.04em;text-transform:uppercase}
& .st-badge-core{display:grid;place-items:center;width:38%;aspect-ratio:1;background:var(--berry);color:var(--paper);${STAMP};transition:transform .9s var(--dough)}
& .st-badge-core svg{position:static;width:46%;height:46%}
& .st-badge:hover .st-badge-core{transform:rotate(120deg)}
& .st-plate-wrap .st-badge{left:-3%;top:1%}
& .st-sticker{position:absolute;z-index:3;display:inline-flex;align-items:center;gap:8px;max-width:72%;padding:6px 18px 8px;border-radius:16px;box-shadow:0 14px 24px -16px rgba(61,34,24,.65);transform:rotate(var(--rot,-6deg));animation:st-stamp .75s var(--dough) both;transition:transform .5s var(--dough)}
& .st-sticker:hover{transform:rotate(0deg) scale(1.06)}
& .st-note{--rot:-7deg;left:-5%;bottom:17%;background:var(--butter);font-family:var(--hand);font-size:clamp(26px,2.4vw,36px);font-weight:600;line-height:1.1;animation-delay:1.3s}
& .st-city{--rot:5deg;right:-3%;bottom:6%;padding:9px 18px 9px 12px;background:var(--berry);color:var(--paper);font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;animation-delay:1.45s}
& .st-city svg{width:18px;height:18px}
& .st-sprinkle{position:absolute;z-index:2;width:clamp(8px,.8vw,11px);height:clamp(22px,2.2vw,30px);border-radius:9px;background:var(--k);transform:translateY(calc(var(--p,0) * var(--dy,40px))) rotate(var(--r));pointer-events:none}
& .st-sprinkle:nth-of-type(1){--k:var(--berry);--r:24deg;left:4%;top:36%;--dy:50px}
& .st-sprinkle:nth-of-type(2){--k:var(--pista-d);--r:-38deg;left:20%;top:-2%;--dy:-30px}
& .st-sprinkle:nth-of-type(3){--k:var(--butter);--r:62deg;right:6%;top:16%;--dy:60px}
& .st-sprinkle:nth-of-type(4){--k:var(--milk);--r:-12deg;right:-2%;top:38%;--dy:-50px}
& .st-sprinkle:nth-of-type(5){--k:var(--berry);--r:80deg;right:24%;bottom:-3%;--dy:30px}
& .st-sprinkle:nth-of-type(6){--k:var(--pista);--r:-60deg;left:30%;bottom:2%;--dy:-40px}
& .st-hero.no-pic .st-hero-grid{justify-items:center;text-align:center}
& .st-hero.no-pic .st-hero-copy{justify-items:center;max-width:1000px;padding-top:clamp(20px,4vw,60px)}
& .st-hero.no-pic .st-h1{max-width:13ch}
& .st-hero.no-pic .st-h1.is-s{max-width:20ch}
& .st-hero.no-pic .st-hero-top,& .st-hero.no-pic .st-ctas,& .st-hero.no-pic .st-facts{justify-content:center}
& .st-hero.no-pic .st-deco{position:relative;display:flex;align-items:center;justify-content:center;gap:18px;margin-top:8px}
& .st-hero.no-pic .st-badge,& .st-hero.no-pic .st-sticker{position:relative;left:auto;right:auto;top:auto;bottom:auto}
@media (min-width:980px){& .st-hero-grid{grid-template-columns:minmax(0,1.06fr) minmax(0,.94fr)}& .st-hero.no-pic .st-hero-grid{grid-template-columns:minmax(0,1fr)}& .st-hero.no-pic .st-deco{position:absolute;right:-6%;top:6%;flex-direction:column;margin:0}}
& .st-sec{position:relative;padding-block:var(--z-sec)}
& .st-band{margin-inline:clamp(6px,1.2vw,18px);border-radius:clamp(34px,5vw,72px)}
& .st-band+.st-band{margin-top:clamp(12px,1.6vw,24px)}
& .st-band.is-pista{background:var(--pista-l)}
& .st-band.is-butter{background:var(--butter-l)}
& .st-band.is-milk{background:var(--milk-l)}
& .st-band.is-paper{background:var(--paper)}
& .st-head{display:grid;justify-items:start;gap:18px;max-width:780px}
& .st-head.is-center{justify-items:center;margin-inline:auto;text-align:center}
& .st-head>p:not(.st-kick){max-width:54ch;font-size:clamp(16.5px,1.2vw,18.5px);color:var(--dim)}
& .st-sec>.st-wrap>.st-head{margin-bottom:clamp(36px,4.6vw,64px)}
.demo-js & [data-rv]{transform:translateY(30px) scale(.97);transition:opacity .7s var(--ease),transform .95s var(--dough);transition-delay:calc(var(--i,0) * 80ms)}
.demo-js & [data-rv].in{transform:none}
& .st-menu-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:28px 40px;margin-bottom:clamp(32px,4.2vw,60px)}
& .st-menu-top .st-head{flex:1 1 420px}
& .st-tabs{position:relative;display:flex;gap:2px;max-width:100%;padding:6px;overflow-x:auto;border-radius:999px;background:var(--paper);box-shadow:0 0 0 1px var(--line);scrollbar-width:none}
& .st-tabs::-webkit-scrollbar{display:none}
& .st-tabs button{position:relative;z-index:1;display:inline-flex;flex:none;align-items:center;gap:9px;min-height:48px;padding:0 18px 0 20px;border:0;border-radius:999px;background:none;font-size:15px;font-weight:600;color:var(--dim);transition:color .3s}
& .st-tabs button:hover{color:var(--cocoa)}
& .st-tabs button[aria-selected="true"]{color:var(--cocoa)}
& .st-tabs button small{display:grid;place-items:center;min-width:24px;height:24px;padding:0 7px;border-radius:999px;background:var(--cream);font-size:12px;font-weight:700;line-height:1;transition:background-color .3s}
& .st-tabs button[aria-selected="true"] small{background:var(--paper)}
& .st-ink{position:absolute;left:0;top:6px;bottom:6px;z-index:0;width:0;border-radius:999px;background:var(--milk);transition:transform .6s var(--dough),width .6s var(--dough),background-color .45s}
& .st-ink.k1{background:var(--pista)}& .st-ink.k2{background:var(--butter)}& .st-ink.k3{background:var(--oat)}
html:not(.demo-js) & .st-tabs button[aria-selected="true"]{background:var(--milk)}
& .st-grid{display:grid;gap:clamp(12px,1.6vw,24px);grid-template-columns:repeat(2,minmax(0,1fr))}
@media (min-width:900px){& .st-grid{grid-template-columns:repeat(var(--cols,3),minmax(0,1fr))}& .st-grid.is-few{max-width:920px}}
& [role=tabpanel]:not([hidden]) .st-card{animation:st-in .7s var(--dough) both;animation-delay:calc(var(--i,0) * 70ms)}
& .st-card{--tone:var(--pista-l);position:relative;display:grid;grid-template-rows:auto 1fr;height:100%;padding:clamp(12px,1.4vw,20px);border-radius:var(--r);background:var(--tone);transition:transform .6s var(--dough),box-shadow .4s}
& .st-card.t1{--tone:var(--milk-l)}& .st-card.t2{--tone:var(--butter-l)}& .st-card.t3{--tone:var(--oat)}
& .st-card:hover{transform:translateY(-6px) rotate(-.7deg);box-shadow:0 30px 50px -34px rgba(61,34,24,.55)}
& .st-tart{position:relative;width:84%;margin:6px auto 0;aspect-ratio:1}
& .st-tart::before{content:"";position:absolute;inset:-6%;background:var(--paper);${FLUTE}}
& .st-tart img{position:absolute;inset:3%;width:94%;height:94%;object-fit:cover;border-radius:50%;transition:transform 1.1s var(--dough)}
& .st-card:hover .st-tart img{transform:rotate(9deg) scale(1.05)}
& .st-tag{position:absolute;left:12px;top:14px;z-index:2;max-width:calc(100% - 24px);padding:1px 13px 4px;border-radius:12px;background:var(--berry);color:var(--paper);font-family:var(--hand);font-size:clamp(19px,1.6vw,23px);font-weight:600;line-height:1.15;transform:rotate(-6deg);box-shadow:0 10px 18px -12px rgba(61,34,24,.7)}
& .st-card:hover .st-tag{animation:st-wobble .7s ease-in-out}
& .st-card.is-text .st-tag{position:static;justify-self:start;margin:4px 0 2px 2px}
& .st-card-body{display:grid;grid-template-rows:auto 1fr auto;gap:6px;padding:14px 6px 2px}
& .st-card h3{font-size:clamp(21px,1.75vw,27px);line-height:1.06}
& .st-card p{font-size:14.5px;line-height:1.5;color:var(--dim)}
& .st-card footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}
& .st-price{font-family:var(--serif);font-size:clamp(22px,1.8vw,26px);font-weight:400;line-height:1;white-space:nowrap}
& .st-more{display:grid;flex:none;place-items:center;width:46px;height:46px;margin-left:auto;border-radius:50%;background:var(--cocoa);color:var(--paper);transition:transform .55s var(--dough),background-color .3s}
& .st-more svg{width:18px;height:18px}
& .st-more::after{content:"";position:absolute;inset:0;z-index:1;border-radius:var(--r)}
& .st-card:hover .st-more{transform:rotate(90deg);background:var(--berry)}
& .st-card.is-text{grid-template-rows:auto;align-content:start}
& .st-card.is-text .st-card-body{padding-top:10px}
& .st-card.is-text h3{font-size:clamp(24px,2.1vw,32px)}
& .st-note-line{max-width:70ch;margin-top:clamp(24px,3vw,36px);font-size:14px;color:var(--dim)}
& .st-note-line::before{content:"";display:inline-block;width:10px;height:10px;margin-right:10px;background:var(--berry);${STAMP}}
& .st-dlg{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px 12px 92px;background:rgba(61,34,24,.45);opacity:0;transition:opacity .35s}
& .st-dlg.is-open{opacity:1}
& .st-dlg-box{--tone:var(--pista-l);position:relative;display:grid;width:min(100%,940px);max-height:100%;overflow:auto;border-radius:clamp(26px,3vw,40px);background:var(--paper);box-shadow:0 40px 80px -40px rgba(61,34,24,.7);transform:translateY(46px) scale(.95);transition:transform .6s var(--dough)}
& .st-dlg.is-open .st-dlg-box{transform:none}
& .st-dlg-box.t1{--tone:var(--milk-l)}& .st-dlg-box.t2{--tone:var(--butter-l)}& .st-dlg-box.t3{--tone:var(--oat)}
& .st-dlg-pic{display:grid;place-items:center;padding:clamp(22px,4vw,56px);background:var(--tone)}
& .st-dlg-pic div{position:relative;width:min(100%,380px);aspect-ratio:1}
& .st-dlg-pic div::before{content:"";position:absolute;inset:-6%;background:var(--paper);${FLUTE}}
& .st-dlg-pic img{position:absolute;inset:3%;width:94%;height:94%;object-fit:cover;border-radius:50%}
& .st-dlg.is-open .st-dlg-pic img{animation:st-spin-in 1s var(--dough) both}
& .st-dlg-box.no-pic .st-dlg-pic{display:none}
& .st-dlg-body{display:grid;gap:14px;align-content:center;justify-items:start;padding:clamp(26px,4vw,52px)}
& .st-dlg-body h3{padding-right:40px;font-size:clamp(30px,3.2vw,46px);line-height:1.02}
& .st-dlg-body>p:not(.st-kick){color:var(--dim)}
& .st-dlg-tags{display:flex;flex-wrap:wrap;gap:8px}
& .st-dlg-tags span{padding:1px 13px 4px;border-radius:12px;background:var(--berry);color:var(--paper);font-family:var(--hand);font-size:22px;font-weight:600;line-height:1.15;transform:rotate(-3deg)}
& .st-dlg-tags span:nth-child(even){background:var(--pista-d);transform:rotate(3deg)}
& .st-dlg-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;width:100%;margin-top:6px;padding-top:18px;border-top:2px dashed var(--line)}
& .st-dlg-foot .st-price{font-size:clamp(30px,3vw,40px)}
& .st-dlg-box>.st-x{position:absolute;right:14px;top:14px;z-index:2;background:var(--paper);box-shadow:0 0 0 1px var(--line)}
@media (min-width:760px){& .st-dlg{padding:40px 24px 100px}& .st-dlg-box{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}& .st-dlg-box.no-pic{grid-template-columns:minmax(0,1fr);width:min(100%,600px)}}
@media (max-width:759px){& .st-dlg-pic{padding:22px}& .st-dlg-pic div{width:min(62vw,250px)}}
& .st-about{display:grid;gap:clamp(44px,6vw,100px);align-items:center}
& .st-about.is-solo{max-width:900px;margin-inline:auto}
& .st-about-pics{position:relative;width:min(100%,600px);margin-inline:auto;padding:0 9% 11% 0}
& .st-doily{position:relative;aspect-ratio:1}
& .st-doily::before{content:"";position:absolute;inset:0;background:var(--paper);${DOILY}}
& .st-doily figure{position:absolute;inset:9%;overflow:hidden;border-radius:50%}
& .st-doily img{width:100%;height:100%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%)) scale(1.1)}
& .st-snap{position:absolute;right:0;bottom:0;width:42%;aspect-ratio:4/5;overflow:hidden;border:8px solid var(--paper);border-radius:26px;box-shadow:0 26px 40px -26px rgba(61,34,24,.6);transform:rotate(6deg) translateY(calc(var(--p,0) * 22px));transition:transform .7s var(--dough)}
& .st-snap:hover{transform:rotate(0) scale(1.03)}
& .st-snap img{width:100%;height:100%;object-fit:cover}
& .st-about-copy{display:grid;gap:20px;justify-items:start}
& .st-about.is-solo .st-about-copy{justify-items:center;text-align:center}
& .st-lead{font-family:var(--serif);font-size:clamp(22px,1.9vw,29px);line-height:1.3}
& .st-about-copy>p:not(.st-lead):not(.st-kick){max-width:58ch;color:var(--dim)}
& .st-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}
& .st-about.is-solo .st-chips{justify-content:center}
& .st-chips li{--k:var(--pista);--rot:-2deg;display:inline-flex;align-items:center;gap:8px;padding:8px 16px 8px 10px;border-radius:999px;background:var(--k);font-size:14.5px;font-weight:600;transform:rotate(var(--rot));transition:transform .5s var(--dough)}
& .st-chips li::before{content:"";flex:none;width:16px;height:16px;background:var(--paper);${STAMP}}
& .st-chips li:nth-child(4n+2){--k:var(--milk);--rot:2deg}
& .st-chips li:nth-child(4n+3){--k:var(--butter);--rot:-1deg}
& .st-chips li:nth-child(4n+4){--k:var(--paper);--rot:1.5deg}
& .st-chips li:hover{transform:rotate(0) translateY(-3px)}
@media (min-width:980px){& .st-about:not(.is-solo){grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr)}}
& .st-statement{margin-block:clamp(30px,4vw,56px);background:var(--milk);text-align:center}
& .st-statement::before,& .st-statement::after{content:"";position:absolute;left:0;right:0;height:16px;background:radial-gradient(circle at 50% 100%,var(--milk) 15px,transparent 15.5px) 0 0/30px 16px repeat-x}
& .st-statement::before{top:-15px}
& .st-statement::after{bottom:-15px;transform:scaleY(-1)}
& .st-statement .st-wrap{display:grid;justify-items:center;gap:24px}
& .st-statement h2{max-width:21ch;font-size:clamp(34px,4.8vw,76px);line-height:1.06}
& .st-statement h2 em{color:var(--berry-d)}
& .st-hand{font-family:var(--hand);font-size:clamp(27px,2.4vw,36px);font-weight:600;line-height:1.1;color:var(--berry-d);transform:rotate(-2deg)}
& .st-statement .st-sprinkles{position:absolute;inset:0;pointer-events:none;overflow:hidden}
& .st-statement .st-sprinkle:nth-of-type(1){left:6%;top:22%}& .st-statement .st-sprinkle:nth-of-type(2){left:12%;top:auto;bottom:18%}& .st-statement .st-sprinkle:nth-of-type(3){right:8%;top:20%}& .st-statement .st-sprinkle:nth-of-type(4){right:14%;top:auto;bottom:16%;--k:var(--paper)}
& .st-gal-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:clamp(30px,4vw,56px)}
& .st-arrows{display:flex;gap:10px}
& .st-arrows button{display:grid;place-items:center;width:56px;height:56px;padding:0;border:0;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1.5px var(--cocoa);transition:background-color .3s,transform .5s var(--dough)}
& .st-arrows button:hover{background:var(--butter);transform:scale(1.06)}
& .st-arrows button[data-scroll=prev] svg{transform:scaleX(-1)}
& .st-arrows svg{width:20px;height:20px}
& .st-gal{--edge:max(var(--pad),calc((100% - 1320px) / 2 + var(--pad)));display:flex;align-items:center;gap:clamp(14px,2vw,30px);padding:8px var(--edge) 20px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--edge);scrollbar-width:none;overscroll-behavior-x:contain}
& .st-gal::-webkit-scrollbar{display:none}
& .st-gal li{flex:none;height:clamp(270px,36vw,500px);scroll-snap-align:start}
& .st-gal figure{height:100%;overflow:hidden;background:var(--oat)}
& .st-gal li:nth-child(3n+1) figure{aspect-ratio:1;${FLUTE}}
& .st-gal li:nth-child(3n+2) figure{aspect-ratio:.64;border-radius:999px}
& .st-gal li:nth-child(3n) figure{aspect-ratio:.8;border-radius:clamp(26px,3vw,44px)}
& .st-gal img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s var(--ease)}
& .st-gal li:hover img{transform:scale(1.06)}
& .st-recipe{padding:clamp(28px,4.4vw,72px);border-radius:clamp(30px,4vw,56px);background:var(--paper);box-shadow:0 0 0 1px var(--line)}
& .st-steps{position:relative;display:grid;gap:26px;margin-top:clamp(34px,4.4vw,64px)}
& .st-steps::before{content:"";position:absolute;left:31px;top:24px;bottom:24px;border-left:2px dashed var(--milk)}
& .st-step{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr);gap:6px 20px;align-items:start;align-content:start}
& .st-num{--k:var(--milk);grid-row:span 2;display:grid;place-items:center;width:64px;height:64px;background:var(--k);font-family:var(--serif);font-size:30px;line-height:1;${STAMP};transition:transform .8s var(--dough)}
& .st-step:nth-child(4n+2) .st-num{--k:var(--pista)}& .st-step:nth-child(4n+3) .st-num{--k:var(--butter)}& .st-step:nth-child(4n+4) .st-num{--k:var(--oat)}
& .st-step:hover .st-num{transform:rotate(60deg)}
& .st-step:hover .st-num span{transform:rotate(-60deg)}
& .st-num span{display:block;transition:transform .8s var(--dough)}
& .st-step h3{padding-top:12px;font-size:clamp(22px,1.8vw,27px)}
& .st-step p{color:var(--dim)}
@media (min-width:900px){& .st-steps{grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:clamp(20px,2.4vw,40px)}& .st-steps::before{left:32px;right:32px;top:31px;bottom:auto;border-left:0;border-top:2px dashed var(--milk)}& .st-step{grid-template-columns:minmax(0,1fr);gap:14px}& .st-num{grid-row:auto}& .st-step h3{padding-top:6px}}
& .st-feats{display:grid;gap:clamp(12px,1.6vw,22px);grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))}
& .st-feat{display:grid;gap:12px;align-content:start;height:100%;padding:clamp(24px,2.6vw,36px);border-radius:var(--r);background:var(--paper);box-shadow:0 0 0 1px var(--line);transition:transform .6s var(--dough),box-shadow .4s}
& .st-feat:hover{transform:translateY(-6px) rotate(.6deg);box-shadow:0 26px 44px -30px rgba(61,34,24,.5),0 0 0 1px var(--line)}
& .st-ico{--k:var(--pista);display:grid;place-items:center;width:66px;height:66px;margin-bottom:6px;background:var(--k);color:var(--cocoa);${STAMP};transition:transform .8s var(--dough)}
& li:nth-child(3n+2)>.st-feat .st-ico{--k:var(--milk)}& li:nth-child(3n)>.st-feat .st-ico{--k:var(--butter)}
& .st-ico svg{width:26px;height:26px}
& .st-feat:hover .st-ico{transform:rotate(45deg)}
& .st-feat h3{font-size:clamp(22px,1.8vw,27px)}
& .st-feat p{color:var(--dim)}
& .st-visit{display:grid;gap:clamp(40px,5vw,80px);align-items:center}
& .st-visit-copy{display:grid;gap:22px;justify-items:start}
& .st-visit-copy>p:not(.st-kick){max-width:50ch;color:var(--dim)}
& .st-visit-copy .st-now{min-height:44px;font-size:15px}
& .st-ticket-wrap{position:relative;width:min(100%,560px);margin-inline:auto}
& .st-ticket-wrap.has-pic{padding-top:clamp(70px,9vw,120px)}
& .st-ticket{position:relative;padding:clamp(26px,3.2vw,42px) clamp(22px,3vw,40px);border-radius:28px;background:var(--paper);-webkit-mask:radial-gradient(circle at 0 50%,transparent 15px,black 15.5px) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 15px,black 15.5px) right/51% 100% no-repeat;mask:radial-gradient(circle at 0 50%,transparent 15px,black 15.5px) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 15px,black 15.5px) right/51% 100% no-repeat;filter:drop-shadow(0 26px 30px rgba(61,34,24,.12))}
& .st-ticket-top{display:grid;gap:4px;padding:0 6px 18px;margin-bottom:6px;border-bottom:2px dashed var(--line)}
& .st-ticket-top b{font-family:var(--serif);font-size:clamp(28px,2.6vw,38px);font-weight:400;line-height:1.05}
& .st-ticket-top span{font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
& .st-ticket .z-hours{border:0}
& .st-ticket .z-hours div{align-items:center;gap:16px;padding:13px 14px;border-bottom:1px dashed var(--line);border-radius:16px}
& .st-ticket .z-hours div:last-child{border-bottom:0}
& .st-ticket .z-hours dt{font-weight:600}
& .st-ticket .z-hours dd{color:var(--dim);font-variant-numeric:tabular-nums}
& .z-hours div.is-today{border-bottom-color:transparent;background:var(--milk)}
& .z-hours div.is-today dt::before{content:"";display:inline-block;width:11px;height:11px;margin-right:10px;vertical-align:.02em;background:var(--berry);${STAMP}}
& .z-hours div.is-today dd{color:var(--cocoa);font-weight:600}
& .st-ticket .z-note{margin:0;padding:12px 6px 0}
& .st-gal-top .st-head{margin-bottom:0}
& .st-ticket-wrap.has-pic .st-ticket-top{padding-right:min(36%,190px)}
& .st-ticket .z-hours dd{white-space:nowrap}
& .st-shop{position:absolute;right:-4%;top:0;z-index:2;width:clamp(150px,40%,230px);aspect-ratio:1;${FLUTE};transform:rotate(calc(var(--p,0) * 10deg))}
& .st-shop img{width:100%;height:100%;object-fit:cover}
@media (min-width:980px){& .st-visit{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
& .z-reach{gap:4px}
& .z-reach a{font-weight:600;color:var(--cocoa)}
& .z-reach .z-route{color:var(--berry)}
& .st-faq{display:grid;gap:clamp(32px,5vw,80px);align-items:start}
@media (min-width:980px){& .st-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}& .st-faq .st-head{position:sticky;top:120px}}
& .st-acc{display:grid;gap:10px}
& .st-acc details{border-radius:24px;background:var(--paper);box-shadow:0 0 0 1px var(--line);transition:background-color .35s,box-shadow .35s}
& .st-acc details[open]{background:var(--butter-l);box-shadow:0 0 0 1px transparent}
& .st-acc summary{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:64px;padding:16px 14px 16px 24px;font-family:var(--serif);font-size:clamp(19px,1.5vw,23px);line-height:1.25;cursor:pointer;list-style:none}
& .st-acc summary::-webkit-details-marker{display:none}
& .st-acc summary i{position:relative;display:grid;flex:none;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--cocoa);transition:transform .55s var(--dough),background-color .3s}
& .st-acc summary i::before,& .st-acc summary i::after{content:"";position:absolute;width:15px;height:2px;border-radius:2px;background:var(--paper)}
& .st-acc summary i::after{transform:rotate(90deg)}
& .st-acc details[open] summary i{transform:rotate(135deg);background:var(--berry)}
& .st-acc details>p{max-width:62ch;padding:0 24px 22px;color:var(--dim);animation:st-up .5s var(--ease)}
& .st-order{display:grid;gap:clamp(36px,5vw,80px);align-items:start}
& .st-order-copy{display:grid;gap:22px;justify-items:start}
& .st-order-copy>p:not(.st-kick){max-width:50ch;color:var(--dim)}
& .st-order.is-solo{justify-items:center;text-align:center}
& .st-order.is-solo .st-order-copy,& .st-order.is-solo .z-reach{justify-items:center}
@media (min-width:980px){& .st-order:not(.is-solo){grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)}& .st-order-copy{position:sticky;top:120px}}
& .st-box{position:relative;padding:clamp(40px,4.4vw,60px) clamp(20px,3.4vw,48px) clamp(24px,3.4vw,48px);overflow:hidden;border-radius:30px;background:var(--paper);box-shadow:0 30px 60px -44px rgba(61,34,24,.55),0 0 0 1px var(--line)}
& .st-box::before{content:"";position:absolute;left:0;right:0;top:0;height:20px;background:linear-gradient(var(--milk),var(--milk)) 0 0/100% 8px no-repeat,radial-gradient(circle at 50% 8px,var(--milk) 10px,transparent 10.5px) 0 0/22px 20px repeat-x}
& .z-field label,& .z-chipset legend{font-size:13.5px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--cocoa)}
& .z-field input,& .z-field select,& .z-field textarea{border:1.5px solid var(--line);background:var(--cream);transition:border-color .25s,box-shadow .25s,background-color .25s}
& .z-field input:hover,& .z-field select:hover,& .z-field textarea:hover{border-color:var(--milk)}
& .z-field input:focus,& .z-field select:focus,& .z-field textarea:focus{border-color:var(--berry);background:var(--paper);box-shadow:0 0 0 4px var(--milk-l);outline:none}
& .z-field select{background-image:linear-gradient(45deg,transparent 50%,var(--cocoa) 50%),linear-gradient(135deg,var(--cocoa) 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat}
& .z-form .btn{min-height:58px}
& .form-status{border:0;border-radius:16px;background:var(--pista-l)}
& .z-chips button{border-radius:999px}
& .st-cta-box{position:relative;display:grid;justify-items:center;gap:22px;padding:clamp(56px,7vw,112px) clamp(22px,5vw,80px);border-radius:clamp(34px,5vw,72px);background:var(--butter);text-align:center}
& .st-cta-box h2{max-width:16ch;font-size:clamp(40px,5.4vw,84px)}
& .st-cta-box h2 em{color:var(--berry-d)}
& .st-cta-box>p{max-width:48ch;font-size:clamp(16.5px,1.2vw,19px)}
& .st-cta-box .st-badge{right:clamp(-8px,3vw,48px);top:-46px;animation:none}
& .st-show-box{position:relative;display:grid;align-items:end;min-height:clamp(440px,52vw,700px);padding:clamp(14px,2.6vw,36px);overflow:hidden;border-radius:clamp(30px,4vw,60px);background:var(--milk-l)}
& .st-show-pic{position:absolute;inset:-7% 0}
& .st-show-pic img{width:100%;height:100%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%))}
& .st-show-card{position:relative;display:grid;gap:16px;justify-items:start;max-width:540px;padding:clamp(24px,3vw,42px);border-radius:28px;background:var(--paper)}
& .st-show-card h2{font-size:clamp(34px,3.8vw,58px)}
& .st-show-card p{color:var(--dim)}
& .st-show-box.no-pic{min-height:0;justify-items:center;padding:clamp(40px,6vw,90px) var(--pad)}
& .st-show-box.no-pic .st-show-card{justify-items:center;text-align:center;background:none;padding:0}
& .z-card,& .z-panel{border:0;box-shadow:0 0 0 1px var(--line);background:var(--paper)}
& .z-pack.is-featured{background:var(--milk-l);box-shadow:0 0 0 2px var(--berry)}
& .z-pack-price b{font-weight:400}
& .z-ticks li::before{width:10px;height:10px;top:.5em;background:var(--berry);${STAMP}}
& .z-ico{border:0;background:var(--pista);color:var(--cocoa);${STAMP}}
& .z-grid>li .z-pic{border-radius:var(--r)}
& .z-team .z-pic{aspect-ratio:1;border-radius:0;background:var(--milk-l);${FLUTE}}
& .z-team .z-grid>li{justify-items:center;text-align:center}
& .z-rows small,& .z-steps small{font-family:var(--serif);font-size:24px;letter-spacing:0;color:var(--berry)}
& .z-quotes blockquote{padding:28px;border:0;border-radius:var(--r);background:var(--paper);box-shadow:0 0 0 1px var(--line)}
& .z-quotes blockquote>p{font-size:clamp(20px,1.7vw,26px)}
& .z-ba{border-radius:var(--r)}
& .z-channel{border:0;border-radius:var(--r);background:var(--paper);box-shadow:0 0 0 1px var(--line);transition:box-shadow .3s,transform .5s var(--dough)}
& .z-channel:hover{box-shadow:0 0 0 2px var(--berry);transform:translateY(-4px)}
& .z-acc summary{font-family:var(--serif)}
& .z-showcase{margin-inline:clamp(6px,1.2vw,18px);border-radius:clamp(34px,5vw,72px)}
& .z-cta{margin-inline:clamp(6px,1.2vw,18px);border-radius:clamp(34px,5vw,72px);background:var(--butter)}
& .st-foot{position:relative;margin-top:clamp(70px,9vw,130px);padding:clamp(64px,8vw,120px) 0 130px;background:var(--cocoa);color:rgba(251,243,230,.74)}
& .st-foot::before{content:"";position:absolute;left:0;right:0;top:-17px;height:18px;background:radial-gradient(circle at 50% 100%,var(--cocoa) 17px,transparent 17.5px) 0 0/34px 18px repeat-x}
& .st-foot-top{position:relative;display:grid;gap:24px;justify-items:start}
& .st-foot-name{max-width:100%;font-family:var(--serif);font-size:min(14vw,190px,calc(175vw / var(--n,8)));line-height:.92;letter-spacing:-.02em;color:var(--cream)}
& .st-foot-name span{color:var(--milk)}
& .st-foot-top>p:not(.st-foot-name){max-width:48ch}
& .st-foot .st-fill{background:var(--milk);color:var(--cocoa)}
& .st-foot .st-fill .st-arr{background:var(--cocoa);color:var(--milk)}
& .st-foot .st-fill:hover{background:var(--butter)}
& .st-foot .st-badge{right:0;top:-10px;background:var(--berry);animation:none}
& .st-foot .st-badge-core{background:var(--cocoa)}
& .st-foot-grid{display:grid;gap:34px;margin-top:clamp(48px,6vw,84px);padding-top:clamp(32px,4vw,48px);border-top:1px solid rgba(251,243,230,.16);grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
& .st-foot-grid h3{margin-bottom:12px;font-family:var(--hand);font-size:30px;font-weight:600;line-height:1;color:var(--milk)}
& .st-foot-grid a,& .st-foot-grid span{display:block;padding:3px 0}
& .st-foot-grid a{display:flex;align-items:center;min-height:38px;color:var(--cream);transition:color .25s,transform .5s var(--dough)}
& .st-foot-grid a:hover{color:var(--butter);transform:translateX(5px)}
& .st-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:48px;padding-top:22px;border-top:1px solid rgba(251,243,230,.16);font-size:13px}
& .st-legal a{text-decoration:underline;text-underline-offset:3px}
@keyframes st-rise{from{opacity:0;transform:translateY(60%) rotate(4deg) scale(.9)}to{opacity:1;transform:none}}
@keyframes st-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes st-in{from{opacity:0;transform:translateY(24px) scale(.94)}to{opacity:1;transform:none}}
@keyframes st-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes st-plate{from{opacity:0;transform:scale(.7) rotate(-50deg)}to{opacity:1;transform:none}}
@keyframes st-stamp{from{opacity:0;transform:scale(1.6) rotate(calc(var(--rot,0deg) - 14deg))}to{opacity:1;transform:rotate(var(--rot,0deg))}}
@keyframes st-wobble{0%,100%{transform:rotate(-6deg)}30%{transform:rotate(4deg)}60%{transform:rotate(-9deg)}}
@keyframes st-spin-in{from{transform:rotate(-40deg) scale(.86)}to{transform:none}}
@media (max-width:620px){& .st-right{flex:none}& .st-ticket .z-hours div{padding:12px 10px}& .st-hdr{padding:10px 0}& .st-bar{min-height:62px;padding:5px 5px 5px 6px}& .st-stamp{width:46px;height:46px;font-size:22px}& .st-logo{font-size:19px;gap:10px}& .st-ctas .btn{flex:1 1 auto}& .st-plate-wrap{width:min(100%,420px)}& .st-plate-wrap .st-badge{left:-2%;top:-3%}& .st-note{left:-2%;bottom:12%}& .st-city{right:0;bottom:2%}& .st-band{margin-inline:6px}& .st-grid{gap:10px}& .st-card{border-radius:24px;padding:10px}& .st-card-body{padding:10px 4px 2px;gap:4px}& .st-card h3{font-size:18px}& .st-card.is-text h3{font-size:21px}& .st-card p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:13px;line-height:1.45}& .st-price{font-size:19px}& .st-more{width:40px;height:40px}& .st-more::after{border-radius:24px}& .st-tag{left:8px;top:10px;padding:0 10px 3px;font-size:18px}& .st-tabs{margin-inline:calc(-1 * var(--pad));max-width:none;border-radius:0;box-shadow:none;background:none;padding-inline:var(--pad)}& .st-tabs button{background:var(--paper);box-shadow:0 0 0 1px var(--line)}& .st-tabs button[aria-selected="true"]{background:none;box-shadow:none}& .st-tabs.no-ink button[aria-selected="true"]{background:var(--milk)}& .st-gal li{height:300px}& .st-arrows{display:none}& .st-recipe{margin-inline:calc(-1 * var(--pad) + 6px);padding:30px 20px}& .st-foot .st-badge{display:none}}
@media (max-width:420px){& .st-burger{padding:0 6px 0 16px;gap:10px}& .st-logo{font-size:18px}& .st-logo.is-long{font-size:16px}}
@media (prefers-reduced-motion:reduce){& .st-w,& .st-lede,& .st-ctas,& .st-facts,& .st-plate,& .st-plate-wrap::before,& .st-badge,& .st-sticker{animation:none}& [role=tabpanel]:not([hidden]) .st-card{animation:none}& .st-card,& .st-card:hover{transform:none}& .st-sprinkle{transform:rotate(var(--r))}}
`
  .replace(/\n/g, "")
  .replace(/&/g, ".d-sweettheory")
  .trim();

/**
 * The sliding pill under the category tabs, the badges that turn as you scroll, the navigation
 * that marks where you are, and the pastry card (a dialog that can be opened by link, #hash
 * included, and that drops the pastry into the order form).
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-sweettheory');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
q('.st-tabs').forEach(function(list){var ink=list.querySelector('.st-ink'),tabs=q('[role=tab]',list);if(!ink)return;list.classList.remove('no-ink');
function place(){var t=list.querySelector('[aria-selected="true"]');if(!t)return;var k=tabs.indexOf(t);ink.style.width=t.offsetWidth+'px';ink.style.transform='translateX('+t.offsetLeft+'px)';ink.className='st-ink k'+(k%4);if(list.scrollWidth>list.clientWidth+2)list.scrollTo({left:Math.max(0,t.offsetLeft-(list.clientWidth-t.offsetWidth)/2),behavior:reduce?'auto':'smooth'})}
tabs.forEach(function(t){new MutationObserver(place).observe(t,{attributes:true,attributeFilter:['aria-selected']})});place();W.addEventListener('resize',place);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(place)});
var sc=root.querySelector('.st-scrim'),mb=root.querySelector('.st-burger');if(sc&&mb)sc.addEventListener('click',function(){if(mb.getAttribute('aria-expanded')==='true')mb.click()});
var badges=reduce?[]:q('.st-badge svg'),rf=0;function spin(){rf=0;var y=W.scrollY;badges.forEach(function(b,k){b.style.transform='rotate('+((k%2?-1:1)*y*0.12).toFixed(1)+'deg)'})}
if(badges.length){W.addEventListener('scroll',function(){if(!rf)rf=requestAnimationFrame(spin)},{passive:true})}
var links=q('.st-nav a[href^="#"]');if(links.length&&'IntersectionObserver' in W){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;links.forEach(function(a){a.classList.toggle('is-here',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});links.forEach(function(a){var s=d.getElementById(a.getAttribute('href').slice(1));if(s)io.observe(s)})}
q('.st-dlg').forEach(function(dlg){var box=dlg.querySelector('.st-dlg-box'),sec=dlg.parentNode,last=null,cur=null,add=dlg.querySelector('[data-add]');
function txt(sel,from){var n=from.querySelector(sel);return n?n.textContent.trim():''}
function fill(card){var pic=dlg.querySelector('[data-pic]');pic.innerHTML='';var im=card.querySelector('img');box.className='st-dlg-box '+((card.className.match(/\\bt\\d\\b/)||['t0'])[0])+(im?'':' no-pic');if(im){var n=d.createElement('img');n.src=im.currentSrc||im.src;n.alt=im.alt;pic.appendChild(n)}
dlg.querySelector('[data-name]').textContent=txt('h3',card);dlg.querySelector('[data-cat]').textContent=card.getAttribute('data-cat')||'';var ds=dlg.querySelector('[data-desc]');ds.textContent=txt('.st-card-body p',card);ds.hidden=!ds.textContent;
var pr=dlg.querySelector('[data-price]');pr.textContent=txt('.st-price',card);pr.hidden=!pr.textContent;var tg=dlg.querySelector('[data-tags]');tg.innerHTML='';(card.getAttribute('data-tags')||'').split('|').filter(Boolean).forEach(function(t){var s=d.createElement('span');s.textContent=t;tg.appendChild(s)});tg.hidden=!tg.children.length}
function open(card,mark){if(!card)return;last=d.activeElement;cur=card;fill(card);dlg.hidden=false;void dlg.offsetWidth;dlg.classList.add('is-open');d.documentElement.style.overflow='hidden';dlg.querySelector('.st-x').focus();if(mark&&history.replaceState)history.replaceState(null,'','#'+card.id)}
function close(to){if(dlg.hidden)return;dlg.classList.remove('is-open');d.documentElement.style.overflow='';setTimeout(function(){if(!dlg.classList.contains('is-open'))dlg.hidden=true},reduce?0:360);if(history.replaceState&&cur&&location.hash==='#'+cur.id)history.replaceState(null,'',location.pathname+location.search);var f=to||last;if(f&&f.focus)f.focus({preventScroll:!!to})}
q('[data-open]',sec).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(d.getElementById(a.getAttribute('href').slice(1)),true)})});
q('[data-close]',dlg).forEach(function(x){x.addEventListener('click',function(){close()})});
dlg.addEventListener('click',function(e){if(e.target===dlg)close()});
d.addEventListener('keydown',function(e){if(dlg.hidden)return;if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='Tab'){var f=q('button,a[href]',box).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
if(add)add.addEventListener('click',function(e){var t=d.querySelector(add.getAttribute('href')),ta=t&&t.querySelector('textarea');if(!cur||!ta)return;e.preventDefault();var line='1 × '+txt('h3',cur)+(txt('.st-price',cur)?' ('+txt('.st-price',cur)+')':'');ta.value=(ta.value?ta.value.replace(/\\s+$/,'')+'\\n':'')+line;close(ta);t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})});
function fromHash(){var id=location.hash.slice(1);if(!id)return;var el=d.getElementById(id);if(!el||!el.hasAttribute('data-item')||!sec.contains(el))return;var p=el.closest('[role=tabpanel]');if(p&&p.hidden){var tb=d.getElementById(p.getAttribute('aria-labelledby'));if(tb)tb.click()}open(el,false)}
fromHash();W.addEventListener('hashchange',fromHash)});
})();`;

/* ── small drawings ── */

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Plus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const Cake = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 21h16M5.5 21v-7.5h13V21M5.5 16.5c1.6 1 3.2 1 4.8 0s3.3-1 4.9 0 2.7 1 3.3.4M9 13.5V11M15 13.5V11M9 8.2c.9-.8.9-1.9 0-2.7-.9.8-.9 1.9 0 2.7ZM15 8.2c.9-.8.9-1.9 0-2.7-.9.8-.9 1.9 0 2.7Z" />
  </svg>
);

const Whisk = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 14v7M12 14c-3.5-2-4.6-6.2-3.4-9.2C9.3 3 10.6 2.5 12 2.5s2.7.5 3.4 2.3c1.2 3-.1 7.2-3.4 9.2ZM12 14c-1.4-2.2-1.6-6.6 0-11.5M12 14c1.4-2.2 1.6-6.6 0-11.5" />
  </svg>
);

const Question = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21a9 9 0 1 0-8-4.9L3 21l4.9-1A9 9 0 0 0 12 21Z" />
    <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.4M12 16.6h.01" />
  </svg>
);

/** The little star in the middle of a badge. */
const Sparkle = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1.5c.6 5.2 3.3 7.9 8.5 8.5-5.2.6-7.9 3.3-8.5 8.5-.6-5.2-3.3-7.9-8.5-8.5 5.2-.6 7.9-3.3 8.5-8.5Z" transform="translate(0 2)" />
  </svg>
);

/** An icon for a place in the navigation, after the kind of section it leads to. */
function NavIcon({ type }: { type?: string }) {
  if (type === "menu") return <Cake />;
  if (type === "process") return <Whisk />;
  if (type === "faq") return <Question />;
  const map: Record<string, Parameters<typeof Icon>[0]["name"]> = { about: "heart", services: "spark", packages: "gift", team: "user", gallery: "camera", booking: "bag", hours: "clock", contact: "chat" };
  return <Icon name={map[type ?? ""] ?? "spark"} />;
}

const WORDS: Record<string, { view: string; add: string; prev: string; next: string; sheet: string; gallery: string }> = {
  nl: { view: "Bekijk", add: "Zet op mijn bestelling", prev: "Vorige foto's", next: "Volgende foto's", sheet: "Waar wil je heen?", gallery: "Foto's" },
  en: { view: "View", add: "Add to my order", prev: "Previous photos", next: "Next photos", sheet: "Where to?", gallery: "Photos" },
  de: { view: "Ansehen", add: "Zu meiner Bestellung", prev: "Vorherige Fotos", next: "Nächste Fotos", sheet: "Wohin möchtest du?", gallery: "Fotos" },
  fr: { view: "Voir", add: "Ajouter à ma commande", prev: "Photos précédentes", next: "Photos suivantes", sheet: "Où allons-nous ?", gallery: "Photos" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const typeOf = (c: Ctx, id: string) => c.spec.sections.find((s) => s.id === id)?.type;

function Head({ kicker, title, intro, id, center }: HeadProps & { center?: boolean }) {
  return (
    <header className={`st-head${center ? " is-center" : ""}`}>
      {kicker ? (
        <p className="st-kick" data-rv>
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

/** The headline as words that rise one after another (a phrase in *asterisks* gets a wavy line). */
function Words({ text }: { text: string }) {
  let n = 0;
  const out: ReactNode[] = [];
  text.split(/\*([^*]+)\*/).forEach((chunk, k) => {
    const ws = chunk.split(/\s+/).filter(Boolean);
    if (!ws.length) return;
    const spans = ws.map((w, j) => (
      <Fragment key={j}>
        <span className="st-w" style={i(n++)}>
          {w}
        </span>
        {j < ws.length - 1 ? " " : null}
      </Fragment>
    ));
    if (out.length) out.push(" ");
    out.push(k % 2 ? <em key={k}>{spans}</em> : <Fragment key={k}>{spans}</Fragment>);
  });
  return <>{out}</>;
}

/** A round badge with the business's own words running around it; it turns as the page scrolls. */
function Badge({ c, uid }: { c: Ctx; uid: string }) {
  const b = c.spec.business;
  const name = c.name.length > 40 ? c.name.slice(0, 40).replace(/\s+\S*$/, "") : c.name;
  const phrase = [b.tagline, c.spec.hero.eyebrow, b.city].find((x) => x && x.length <= 34 && x.toLowerCase() !== name.toLowerCase());
  let text = [phrase, name].filter(Boolean).join("  •  ") + "  •  ";
  if (text.length < 26) text = text + text;
  const size = Math.max(7.2, Math.min(11, 300 / (text.length * 0.62)));
  return (
    <div className="st-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id={`${uid}-ring`} d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
        </defs>
        <text style={{ fontSize: `${size.toFixed(1)}px` }}>
          <textPath href={`#${uid}-ring`} textLength="281" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="st-badge-core">
        <Sparkle />
      </span>
    </div>
  );
}

const Sprinkles = ({ n = 6 }: { n?: number }) => (
  <>
    {Array.from({ length: n }, (_, k) => (
      <i key={k} className="st-sprinkle" data-px aria-hidden="true" />
    ))}
  </>
);

/** Pastry photographs are named after their place in the display: art:menu<category>-<item>. */
const shelfRef = (cat: number, item: number) => `art:menu${cat}-${item}`;

/** Reserve the pastry photographs, so extras handed out elsewhere never take one of them. */
function reserveShelf(c: Ctx) {
  c.spec.sections.forEach((s) => {
    if (s.type === "menu") s.categories.forEach((cat, n) => cat.items.forEach((_, m) => c.photo(shelfRef(n, m))));
  });
}

const orderHref = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact" && x.showForm);
  return s ? `#${s.id}` : null;
};

const hasHoursSection = (c: Ctx) => c.spec.sections.some((x) => x.type === "hours");

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <>
      <header className="st-hdr hdr">
        <div className="st-wrap">
          <div className="st-bar">
            <a href="#top" className={`st-logo${c.name.length > 18 ? " is-long" : ""}`} aria-label={c.name}>
              <i className="st-stamp" aria-hidden="true">
                <Initial c={c} />
              </i>
              <span>{c.name}</span>
            </a>
            <nav aria-label={c.t.menu} className="st-nav" data-nav>
              {c.nav.map((n) => (
                <a key={n.id} href={`#${n.id}`}>
                  <NavIcon type={typeOf(c, n.id)} />
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="st-right">
              <a href={cta.href} className="btn st-fill st-hcta">
                {cta.label}
                <span className="st-arr">
                  <Arrow />
                </span>
              </a>
              <button type="button" className="st-burger menu-btn" aria-expanded="false" aria-controls="st-menu">
                <span data-label data-open={c.t.menu} data-close={c.t.close}>
                  {c.t.menu}
                </span>
                <i aria-hidden="true">
                  <b />
                  <b />
                  <b />
                  <b />
                </i>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="st-scrim" aria-hidden="true" />
      <div id="st-menu" className="st-sheet" data-nav inert>
        <div className="st-sheet-top">
          <p>{words(c).sheet}</p>
          <button type="button" className="st-x" data-menu-close aria-label={c.t.close} />
        </div>
        <nav aria-label={c.t.menu} className="st-tiles">
          {c.nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <i aria-hidden="true">
                <NavIcon type={typeOf(c, n.id)} />
              </i>
              {n.label}
            </a>
          ))}
        </nav>
        <a href={cta.href} className="btn st-fill">
          {cta.label}
          <span className="st-arr">
            <Arrow />
          </span>
        </a>
        <div className="st-sheet-foot">
          <NowBadge c={c} className="st-now" />
          {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
          {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
        </div>
      </div>
    </>
  );
}

function Hero(c: Ctx) {
  reserveShelf(c);
  const { hero } = c.spec;
  const b = c.spec.business;
  const p = c.photo(hero.image);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 46 ? "is-s" : plain.length > 26 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const icon = (label: string) => (label === c.t.address ? "map" : label === c.t.hours ? "clock" : "phone");
  const note = hero.note ? (
    <span className="st-sticker st-note" aria-hidden="true">
      {hero.note}
    </span>
  ) : null;
  const city =
    b.city && !facts.some((f) => f.label === c.t.address) ? (
      <span className="st-sticker st-city">
        <Icon name="map" />
        {b.city}
      </span>
    ) : null;
  return (
    <section className={`st-hero${p ? "" : " no-pic"}`}>
      <div className="st-wrap st-hero-grid">
        <div className="st-hero-copy">
          <div className="st-hero-top">
            {hero.eyebrow ? <span className="st-eyebrow">{hero.eyebrow}</span> : null}
            <NowBadge c={c} className="st-now" />
          </div>
          <h1 className={`st-h1${size ? ` ${size}` : ""}`}>
            <Words text={hero.headline} />
          </h1>
          <p className="st-lede">{hero.subheadline}</p>
          <div className="st-ctas">
            <a href={hero.primaryCta.href} className="btn st-fill">
              {hero.primaryCta.label}
              <span className="st-arr">
                <Arrow />
              </span>
            </a>
            {hero.secondaryCta ? (
              <a href={hero.secondaryCta.href} className="btn st-line">
                {hero.secondaryCta.label}
              </a>
            ) : null}
          </div>
          {facts.length ? (
            <ul className="st-facts">
              {facts.map((f) => (
                <li key={f.label}>
                  <Icon name={icon(f.label)} />
                  <span className="st-vh">{f.label}: </span>
                  <span>{f.value}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {!p ? (
            <div className="st-deco">
              <Badge c={c} uid="hero" />
              {note}
            </div>
          ) : null}
        </div>
        {p ? (
          <div className="st-plate-wrap">
            <div className="st-plate">
              <figure>
                <Pic p={p} eager sizes="(min-width: 980px) 40vw, 92vw" />
              </figure>
            </div>
            <Badge c={c} uid="hero" />
            {note}
            {city}
            <Sprinkles />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const name = c.name;
  const cut = name.lastIndexOf(" ");
  return (
    <footer className="st-foot">
      <div className="st-wrap">
        <div className="st-foot-top">
          <Badge c={c} uid="foot" />
          <p className="st-foot-name" aria-hidden="true" style={{ ["--n" as string]: Math.max(6, Math.max(...name.split(/\s+/).map((w) => w.length)) * 1.6) }}>
            {cut > 0 ? (
              <>
                {name.slice(0, cut)} <span>{name.slice(cut + 1)}</span>
              </>
            ) : (
              name
            )}
          </p>
          {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
          <a href={cta.href} className="btn st-fill">
            {cta.label}
            <span className="st-arr">
              <Arrow />
            </span>
          </a>
        </div>
        <div className="st-foot-grid">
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
                  {c.t.route}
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
        <Legal c={c} className="st-legal" />
      </div>
    </footer>
  );
}

/** The order or message form in its cake box, with the address and (when no other section has them) the hours beside it. */
function OrderSection({ c, id, kicker, title, body, form, band }: { c: Ctx; id: string; kicker: string; title: string; body?: string; form: ReactNode; band: string }) {
  return (
    <section className={`st-sec st-band ${band}`} id={id}>
      <div className={`st-wrap st-order${form ? "" : " is-solo"}`}>
        <div className="st-order-copy">
          <Head kicker={kicker} title={title} center={!form} />
          {body ? <p data-rv>{body}</p> : null}
          <Reach c={c} />
          {!hasHoursSection(c) ? <Hours c={c} /> : null}
        </div>
        {form ? (
          <div className="st-box" data-rv>
            {form}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export const sweettheory: Family = {
  key: "sweettheory",
  root: "d-sweettheory",
  fonts: ["DM Serif Display", "Figtree", "Caveat"],
  themeColor: "#fbf3e6",
  accent: "#b8365c",
  onAccent: "#fffaf3",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "st-wrap", eyebrow: "st-kick", btn: "st-fill", btnAlt: "st-line", btnText: "st-text" },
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
      const tabs = cats.length > 1;
      const grid = (cat: (typeof cats)[number], k: number) => {
        const count = cat.items.length;
        const cols = Math.min(4, Math.max(2, count));
        return (
          <ul className={`st-grid${count <= 2 ? " is-few" : ""}`} style={{ ["--cols" as string]: cols }}>
            {cat.items.map((d, m) => {
              const p = c.photo(shelfRef(cat.n, m));
              const tone = (k + m) % 4;
              const id = `${s.id}-${cat.n}-${m}`;
              return (
                <li key={m}>
                  <article id={id} className={`st-card t${tone}${p ? "" : " is-text"}`} style={i(m % 4)} data-item data-cat={cat.name} data-tags={(d.tags ?? []).join("|") || undefined}>
                    {p ? (
                      <figure className="st-tart">
                        <Pic p={p} sizes="(min-width: 1180px) 22vw, (min-width: 900px) 28vw, 44vw" />
                      </figure>
                    ) : null}
                    {d.tags?.[0] ? <span className="st-tag">{d.tags[0]}</span> : null}
                    <div className="st-card-body">
                      <h3>{d.name}</h3>
                      {d.description ? <p>{d.description}</p> : <span />}
                      <footer>
                        {d.price ? <b className="st-price">{d.price}</b> : null}
                        <a href={`#${id}`} className="st-more" data-open aria-haspopup="dialog" aria-label={`${w.view}: ${d.name}`}>
                          <Plus />
                        </a>
                      </footer>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        );
      };
      return (
        <section className="st-sec" id={s.id} data-shop>
          <div className="st-wrap">
            <div className="st-menu-top">
              <Head kicker={c.t.kick.menu} title={s.title} intro={s.intro} />
              {tabs ? (
                <div className="st-tabs no-ink" role="tablist" aria-label={s.title.replace(/\*/g, "")} data-rv>
                  <span className="st-ink" aria-hidden="true" />
                  {cats.map((cat, k) => (
                    <button key={cat.n} type="button" role="tab" id={`${s.id}-tab${k}`} aria-selected={k === 0} aria-controls={`${s.id}-panel${k}`} tabIndex={k === 0 ? 0 : -1}>
                      {cat.name}
                      <small>{cat.items.length}</small>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <div data-rv>
              {tabs
                ? cats.map((cat, k) => (
                    <div key={cat.n} role="tabpanel" id={`${s.id}-panel${k}`} aria-labelledby={`${s.id}-tab${k}`} hidden={k > 0}>
                      {grid(cat, k)}
                    </div>
                  ))
                : grid(cats[0], 0)}
            </div>
            {s.note ? (
              <p className="st-note-line" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
          <div className="st-dlg" id={`${s.id}-dlg`} role="dialog" aria-modal="true" aria-labelledby={`${s.id}-dlg-name`} hidden>
            <div className="st-dlg-box">
              <button type="button" className="st-x" data-close aria-label={c.t.close} />
              <div className="st-dlg-pic">
                <div data-pic />
              </div>
              <div className="st-dlg-body">
                <p className="st-kick" data-cat />
                <h3 id={`${s.id}-dlg-name`} data-name />
                <div className="st-dlg-tags" data-tags />
                <p data-desc />
                <div className="st-dlg-foot">
                  <b className="st-price" data-price />
                  {ask ? (
                    <a href={ask} className="btn st-fill" data-add>
                      {w.add}
                      <span className="st-arr">
                        <Plus />
                      </span>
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
      reserveShelf(c);
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="st-sec st-band is-pista" id={s.id}>
          <div className={`st-wrap st-about${a ? "" : " is-solo"}`}>
            {a ? (
              <div className="st-about-pics" data-rv>
                <div className="st-doily">
                  <figure data-px>
                    <Pic p={a} sizes="(min-width: 980px) 40vw, 86vw" />
                  </figure>
                </div>
                {b ? (
                  <figure className="st-snap" data-px>
                    <Pic p={b} sizes="(min-width: 980px) 18vw, 38vw" />
                  </figure>
                ) : null}
              </div>
            ) : null}
            <div className="st-about-copy">
              <Head kicker={c.t.kick.about} title={s.title} center={!a} />
              <p className="st-lead" data-rv>
                {first}
              </p>
              {rest.map((x, n) => (
                <p key={n} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="st-chips" data-rv>
                  {s.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    statement: (s) => (
      <section className="st-sec st-statement" id={s.id}>
        <div className="st-sprinkles" aria-hidden="true">
          <Sprinkles n={4} />
        </div>
        <div className="st-wrap">
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="st-hand" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    features: (s, c) => (
      <section className="st-sec" id={s.id}>
        <div className="st-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="st-feats">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <div className="st-feat">
                  <span className="st-ico" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <h3>{it.title}</h3>
                  <p>{it.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    gallery: (s, c) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      const w = words(c);
      const track = `${s.id}-track`;
      return (
        <section className="st-sec" id={s.id}>
          <div className="st-wrap st-gal-top">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            {pics.length > 2 ? (
              <div className="st-arrows" data-rv>
                <button type="button" data-scroll="prev" aria-controls={track} aria-label={w.prev}>
                  <Arrow />
                </button>
                <button type="button" data-scroll="next" aria-controls={track} aria-label={w.next}>
                  <Arrow />
                </button>
              </div>
            ) : null}
          </div>
          <ul className="st-gal" id={track} tabIndex={0} aria-label={`${w.gallery}: ${s.title.replace(/\*/g, "")}`}>
            {pics.slice(0, 9).map((p, n) => (
              <li key={n} data-rv style={i(n % 4)}>
                <figure>
                  <Pic p={p} sizes="(min-width: 900px) 34vw, 80vw" />
                </figure>
              </li>
            ))}
          </ul>
        </section>
      );
    },
    process: (s, c) => (
      <section className="st-sec" id={s.id}>
        <div className="st-wrap">
          <div className="st-recipe">
            <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} />
            <ol className="st-steps" style={{ ["--n" as string]: s.steps.length }}>
              {s.steps.map((st, n) => (
                <li key={n} className="st-step" data-rv style={i(n)}>
                  <b className="st-num" aria-hidden="true">
                    <span>{n + 1}</span>
                  </b>
                  <h3>{st.title}</h3>
                  <p>{st.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    ),
    hours: (s, c) => {
      const b = c.spec.business;
      const shop = c.spare();
      return (
        <section className="st-sec st-band is-butter" id={s.id}>
          <div className="st-wrap st-visit">
            <div className="st-visit-copy">
              <Head kicker={c.t.kick.hours} title={s.title} />
              <NowBadge c={c} className="st-now" />
              {s.note ? <p data-rv>{s.note}</p> : null}
              <Reach c={c} />
            </div>
            <div className={`st-ticket-wrap${shop ? " has-pic" : ""}`} data-rv>
              {shop ? (
                <figure className="st-shop" data-px>
                  <Pic p={shop} sizes="230px" />
                </figure>
              ) : null}
              <div className="st-ticket">
                <div className="st-ticket-top">
                  <span>{c.t.hours}</span>
                  <b>{b.city ? `${c.name} · ${b.city}` : c.name}</b>
                </div>
                {b.openingHours?.length ? <Hours c={c} /> : <p className="z-note">{c.t.hoursTbc}</p>}
              </div>
            </div>
          </div>
        </section>
      );
    },
    faq: (s, c) => (
      <section className="st-sec" id={s.id}>
        <div className="st-wrap st-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="st-acc" data-acc>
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
    booking: (s, c) => (
      <OrderSection c={c} id={s.id} kicker={s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} body={s.body} band="is-milk" form={<DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} guests="chips" />} />
    ),
    contact: (s, c) => <OrderSection c={c} id={s.id} kicker={c.t.kick.contact} title={s.title} body={s.body} band="is-paper" form={s.showForm ? <DemoForm c={c} kind="message" uid={`f-${s.id}`} /> : null} />,
    cta: (s, c) => (
      <section className="st-sec" id={s.id}>
        <div className="st-wrap">
          <div className="st-cta-box">
            <Badge c={c} uid={s.id} />
            <h2 data-rv>{em(s.title)}</h2>
            {s.body ? <p data-rv>{s.body}</p> : null}
            <p data-rv>
              <a href={s.cta.href} className="btn st-fill" {...(/^https?:/.test(s.cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {s.cta.label}
                <span className="st-arr">
                  <Arrow />
                </span>
              </a>
            </p>
          </div>
        </div>
      </section>
    ),
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className="st-sec" id={s.id}>
          <div className="st-wrap">
            <div className={`st-show-box${p ? "" : " no-pic"}`}>
              {p ? (
                <figure className="st-show-pic" data-px>
                  <Pic p={p} sizes="(min-width: 1320px) 1240px, 96vw" />
                </figure>
              ) : null}
              <div className="st-show-card" data-rv>
                <h2>{em(s.title)}</h2>
                {s.body ? <p>{s.body}</p> : null}
                {s.cta ? (
                  <Btn c={c} href={s.cta.href}>
                    {s.cta.label}
                  </Btn>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
