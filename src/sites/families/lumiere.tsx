import type { ReactNode } from "react";
import { Btn, DemoForm, em, heroFacts, Hours, i, Legal, long, Pic, splitLines, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Lumière: an original template (no portfolio demo) for photographers, wedding and event
 * studios. Image-first and quiet like a gallery wall: paper white and ink with a single
 * cyanotype blue, the wide Syne set large against small, spaced Mulish captions. The
 * navigation is almost hidden: a corner "Index" control (blended over photograph and paper
 * alike) opens a full-screen index like an aperture, with a preview of each chapter. The
 * opening is a full-screen slideshow of the business's own photographs that wipes from frame
 * to frame (arrows, swipe, keyboard, pause) with a frame counter and the photograph's caption.
 * Gallery sections become portfolio series: sideways strips on a desktop (drag, arrows, a
 * reading line), an editorial column on a phone, each opening in a lightbox. Viewfinder
 * corners are the recurring detail. Without photographs the page is set in type alone.
 */

const CSS = `
.d-lumiere{--paper:#f2f0eb;--paper2:#e7e4dd;--white:#faf9f6;--ink:#111111;--ink2:#1c1c1a;--dim:#5c5a55;--line:rgba(17,17,17,.14);--accent:#1e3f94;--on-accent:#faf9f6;--fd:"Syne",ui-sans-serif,system-ui,sans-serif;--fb:"Mulish",ui-sans-serif,system-ui,sans-serif;--pad:clamp(18px,4.4vw,72px);--hd:72px;--ease:cubic-bezier(.77,0,.18,1);--soft:cubic-bezier(.16,1,.3,1);--z-bg2:var(--white);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--accent);--z-on-accent:var(--on-accent);--z-display:var(--fd);--z-display-weight:600;--z-radius:0;--z-field-radius:0;--z-ico-radius:0;--z-sec:clamp(88px,11vw,180px);--z-h3:clamp(21px,1.7vw,27px);--z-statement:clamp(30px,4vw,64px);background:var(--paper);color:var(--ink);font-family:var(--fb);font-size:clamp(15.5px,1vw,17px);font-weight:400;line-height:1.66}
.d-lumiere ::selection{background:var(--accent);color:var(--on-accent)}
.d-lumiere [hidden]{display:none!important}
.d-lumiere section[id]{scroll-margin-top:24px}
.d-lumiere h1,.d-lumiere h2,.d-lumiere h3{font-family:var(--fd);font-weight:600;letter-spacing:-.028em;line-height:1;overflow-wrap:break-word;text-wrap:balance}
.d-lumiere h1 em,.d-lumiere h2 em,.d-lumiere h3 em{font-style:normal;font-weight:400;color:var(--accent)}
.d-lumiere h2{font-size:clamp(36px,5.2vw,86px)}
.d-lumiere h2.is-long{font-size:clamp(30px,3.6vw,58px);line-height:1.04}
.d-lumiere h3{letter-spacing:-.02em;line-height:1.08}
.d-lumiere .lm-wrap{position:relative;width:min(100%,1560px);margin-inline:auto;padding-inline:var(--pad)}
.d-lumiere .lm-cap{font-family:var(--fb);font-size:12px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;line-height:1.45}
.d-lumiere .lm-dark{--ink:#f2f0eb;--dim:rgba(242,240,235,.68);--line:rgba(242,240,235,.17);--accent:#a9bdf5;--on-accent:#111111;--z-bg2:#1c1c1a;--z-ink:#f2f0eb;--z-dim:rgba(242,240,235,.68);--z-line:rgba(242,240,235,.17);--z-accent:#a9bdf5;--z-on-accent:#111111;background:#111111;color:#f2f0eb}
.d-lumiere .lm-vf{position:absolute;inset:0;pointer-events:none;background:linear-gradient(currentColor,currentColor) 0 0/22px 1px,linear-gradient(currentColor,currentColor) 0 0/1px 22px,linear-gradient(currentColor,currentColor) 100% 0/22px 1px,linear-gradient(currentColor,currentColor) 100% 0/1px 22px,linear-gradient(currentColor,currentColor) 0 100%/22px 1px,linear-gradient(currentColor,currentColor) 0 100%/1px 22px,linear-gradient(currentColor,currentColor) 100% 100%/22px 1px,linear-gradient(currentColor,currentColor) 100% 100%/1px 22px;background-repeat:no-repeat}
.demo-js .d-lumiere [data-rv]{transform:translateY(22px);transition:opacity 1.1s var(--soft),transform 1.2s var(--soft);transition-delay:calc(var(--i,0) * 90ms)}
.demo-js .d-lumiere [data-rv].in{transform:none}
.d-lumiere .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:54px;padding:0 26px;border:1px solid transparent;font-family:var(--fb);font-size:12.5px;font-weight:800;letter-spacing:.17em;text-transform:uppercase;text-align:center;transition:background-color .5s var(--soft),color .5s var(--soft),border-color .5s var(--soft)}
.d-lumiere .btn svg,.d-lumiere .lm-text svg{width:18px;height:18px;flex:none;transition:transform .7s var(--soft)}
.d-lumiere .btn:hover svg,.d-lumiere .lm-text:hover svg{transform:translateX(5px)}
.d-lumiere .lm-fill{background:var(--ink);color:var(--paper)}
.d-lumiere .lm-dark .lm-fill{background:#f2f0eb;color:#111111}
.d-lumiere .lm-fill:hover{background:var(--accent);color:var(--on-accent)}
.d-lumiere .lm-line{border-color:currentColor;color:inherit}
.d-lumiere .lm-line:hover{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.d-lumiere .lm-text{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:12.5px;font-weight:800;letter-spacing:.17em;text-transform:uppercase;background:linear-gradient(currentColor,currentColor) 0 calc(100% - 9px)/100% 1px no-repeat;transition:background-size .7s var(--ease),color .4s}
.d-lumiere .lm-text:hover{background-size:0 1px;background-position:100% calc(100% - 9px)}
.d-lumiere .lm-hdr{position:fixed;left:0;right:0;top:0;z-index:70;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:20px;height:var(--hd);padding:0 var(--pad);color:var(--ink);background:rgba(242,240,235,.9);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 1px 0 var(--line);transition:color .5s,background-color .5s,box-shadow .5s}
.d-lumiere .lm-hdr.is-over{color:#faf9f6;background:rgba(0,0,0,0);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
.d-lumiere.menu-open .lm-hdr{color:var(--ink);background:rgba(242,240,235,0);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
@media (min-width:900px){.d-lumiere .lm-hdr{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)}}
.d-lumiere .lm-logo{justify-self:start;max-width:min(100%,46vw);overflow:hidden;font-family:var(--fd);font-size:16px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;line-height:1.2;text-overflow:ellipsis}
.d-lumiere .lm-where{display:none;align-items:center;gap:12px;max-width:34vw;font-size:12px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;white-space:nowrap}
.d-lumiere .lm-where i{font-family:var(--fd);font-style:normal;letter-spacing:.04em}
.d-lumiere .lm-where i:empty{display:none}
.d-lumiere .lm-where i::after{content:"";display:inline-block;width:24px;height:1px;margin-left:12px;vertical-align:middle;background:currentColor}
.d-lumiere .lm-where span{overflow:hidden;text-overflow:ellipsis}
@media (min-width:900px){.d-lumiere .lm-where{display:flex}}
.d-lumiere .lm-ibtn{justify-self:end;display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:0 0 0 14px;border:0;background:none;color:inherit;font-size:12.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase}
.d-lumiere .lm-ibtn sup{margin-left:-6px;font-family:var(--fd);font-size:10px;letter-spacing:0}
.d-lumiere .lm-ibtn i{position:relative;display:block;width:24px;height:24px;border:1px solid currentColor;border-radius:50%;transition:transform .8s var(--ease)}
.d-lumiere .lm-ibtn i::before,.d-lumiere .lm-ibtn i::after{content:"";position:absolute;left:50%;top:50%;width:10px;height:1px;background:currentColor;transform:translate(-50%,-50%)}
.d-lumiere .lm-ibtn i::after{transform:translate(-50%,-50%) rotate(90deg)}
.d-lumiere .lm-ibtn:hover i{transform:rotate(90deg)}
.d-lumiere.menu-open .lm-ibtn i{transform:rotate(45deg) scale(1.15)}
.d-lumiere .lm-ov{position:fixed;inset:0;z-index:65;overflow-y:auto;overscroll-behavior:contain;background:var(--paper);color:var(--ink);clip-path:circle(0 at calc(100% - var(--pad) - 12px) calc(var(--hd) / 2));visibility:hidden;transition:clip-path .9s var(--ease),visibility 0s .9s}
.d-lumiere .lm-ov.is-open{clip-path:circle(150% at calc(100% - var(--pad) - 12px) calc(var(--hd) / 2));visibility:visible;transition:clip-path 1.1s var(--ease)}
.d-lumiere .lm-ov-in{display:grid;gap:clamp(32px,4vw,56px);min-height:100%;padding:calc(var(--hd) + clamp(12px,3vw,40px)) var(--pad) 112px;grid-template-rows:auto 1fr auto}
.d-lumiere .lm-ov-top{display:flex;justify-content:space-between;gap:20px;color:var(--dim)}
@media (min-width:1000px){.d-lumiere .lm-ov-in.has-pics{grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr);column-gap:clamp(48px,6vw,120px)}.d-lumiere .lm-ov-in.has-pics .lm-ov-top,.d-lumiere .lm-ov-in.has-pics .lm-ov-foot{grid-column:1/-1}}
.d-lumiere .lm-ov-nav{display:grid;align-content:center;counter-reset:lmov}
.d-lumiere .lm-ov-nav a{display:grid;grid-template-columns:clamp(36px,4vw,64px) minmax(0,1fr);align-items:baseline;padding:4px 0;border-bottom:1px solid var(--line)}
.d-lumiere .lm-ov-nav a i{font-family:var(--fd);font-size:12px;font-style:normal;font-weight:600;color:var(--dim);font-variant-numeric:tabular-nums}
.d-lumiere .lm-ov-nav a span{display:block;overflow:hidden;padding-bottom:.06em}
.d-lumiere .lm-ov-nav a b{display:block;font-family:var(--fd);font-size:var(--ovfs,clamp(36px,5.6vw,92px));font-weight:600;line-height:1.06;letter-spacing:-.03em;transform:translateY(105%);transition:transform 0s .95s,opacity .5s,color .5s}
.d-lumiere .lm-ov.is-open .lm-ov-nav a b{transform:none;transition:transform 1s var(--ease) calc(.28s + var(--i,0) * 60ms),opacity .5s,color .5s}
.d-lumiere .lm-ov-nav.is-many{--ovfs:clamp(30px,4.2vw,70px)}
@media (hover:hover){.d-lumiere .lm-ov-nav:hover a:not(:hover) b{opacity:.26}.d-lumiere .lm-ov-nav a:hover b{color:var(--accent)}}
.d-lumiere .lm-ov-pics{position:relative;display:none;align-self:center;width:100%;max-height:68vh;aspect-ratio:4/5;color:var(--ink)}
@media (min-width:1000px){.d-lumiere .lm-ov-pics{display:block}}
.d-lumiere .lm-ov-pics figure{position:absolute;inset:16px;overflow:hidden;clip-path:inset(100% 0 0 0);transition:clip-path 0s .9s}
.d-lumiere .lm-ov-pics figure.is-on{z-index:1;clip-path:inset(0);transition:clip-path .9s var(--ease)}
.d-lumiere .lm-ov-pics img{width:100%;height:100%;object-fit:cover}
.d-lumiere .lm-ov-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 32px;padding-top:22px;border-top:1px solid var(--line);opacity:0;transition:opacity .6s}
.d-lumiere .lm-ov.is-open .lm-ov-foot{opacity:1;transition-delay:.7s}
.d-lumiere .lm-ov-foot>div{display:flex;flex-wrap:wrap;align-items:center;gap:8px 28px;color:var(--dim)}
.d-lumiere .lm-ov-foot a:not(.btn){display:inline-flex;align-items:center;min-height:44px;color:var(--ink)}
.d-lumiere .lm-now{display:inline-flex;align-items:center;gap:9px}
.d-lumiere .lm-now::before{content:"";width:7px;height:7px;border-radius:50%;border:1px solid currentColor}
.d-lumiere .lm-now.is-open::before{background:currentColor}
.d-lumiere .lm-hero{position:relative;display:grid;align-items:end;min-height:100vh;min-height:100svh;overflow:hidden;background:#111111;color:#faf9f6;isolation:isolate;touch-action:pan-y}
.d-lumiere .lm-slides{position:absolute;inset:0;z-index:-2;margin:0}
.d-lumiere .lm-slide{position:absolute;inset:0;margin:0;overflow:hidden;clip-path:inset(0 0 0 100%)}
.d-lumiere .lm-slide.from-l{clip-path:inset(0 100% 0 0)}
.d-lumiere .lm-slide.is-was{z-index:1;clip-path:inset(0)}
.d-lumiere .lm-slide.is-on{z-index:2;clip-path:inset(0);transition:clip-path 1.3s var(--ease)}
.d-lumiere .lm-slide img{width:100%;height:100%;object-fit:cover;scale:1.14;transition:scale 1.3s var(--ease),translate 1.3s var(--ease)}
.d-lumiere .lm-slide.is-on img{scale:1;transition:scale 9s cubic-bezier(.2,.55,.3,1)}
.d-lumiere .lm-slide.is-was img{scale:1.02;translate:-8% 0}
.d-lumiere .lm-hero[data-dir="prev"] .lm-slide.is-was img{translate:8% 0}
.d-lumiere .lm-slide.is-first{animation:lm-shutter 1.5s var(--ease) .1s both}
.d-lumiere .lm-slide.is-first img{animation:lm-settle 3.2s var(--soft) .1s both}
.d-lumiere .lm-hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(8,8,7,.42) 0,rgba(8,8,7,0) 20%,rgba(8,8,7,0) 34%,rgba(8,8,7,.5) 58%,rgba(8,8,7,.8) 100%),radial-gradient(120% 75% at 0% 100%,rgba(8,8,7,.55) 0,rgba(8,8,7,.3) 45%,rgba(8,8,7,0) 75%);pointer-events:none}
@media (max-width:999px){.d-lumiere .lm-hero::after{background:linear-gradient(180deg,rgba(8,8,7,.42) 0,rgba(8,8,7,0) 16%,rgba(8,8,7,.12) 30%,rgba(8,8,7,.6) 50%,rgba(8,8,7,.84) 100%)}}
.d-lumiere .lm-hero:not(.is-type) .lm-hero-copy{position:relative;text-shadow:0 1px 24px rgba(0,0,0,.28)}
.d-lumiere .lm-hero:not(.is-type) .lm-hero-copy::before{content:"";position:absolute;inset:-50% -34% -24% -40%;z-index:-1;background:radial-gradient(closest-side,rgba(8,8,7,.6),rgba(8,8,7,.5) 50%,rgba(8,8,7,.22) 78%,rgba(8,8,7,0));pointer-events:none}
@media (max-width:999px){.d-lumiere .lm-hero:not(.is-type) .lm-hero-copy::before{inset:-120px calc(var(--pad) * -1) -30px;background:linear-gradient(180deg,rgba(8,8,7,0),rgba(8,8,7,.5) 80px,rgba(8,8,7,.52))}}
.d-lumiere .lm-hero-in{display:grid;gap:30px;width:100%;padding-top:calc(var(--hd) + 48px);padding-bottom:clamp(40px,7vh,76px)}
@media (min-width:1000px){.d-lumiere .lm-hero-in{grid-template-columns:minmax(0,1fr) minmax(260px,330px);align-items:end;column-gap:clamp(40px,6vw,120px)}}
.d-lumiere .lm-hero-copy{display:grid;gap:clamp(20px,2.2vw,30px);justify-items:start}
.d-lumiere .lm-eyebrow{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;color:#faf9f6;animation:lm-fade 1.2s var(--soft) .5s both}
.d-lumiere .lm-eyebrow>span:first-child{display:inline-flex;align-items:center;gap:14px}
.d-lumiere .lm-eyebrow>span:first-child::before{content:"";width:36px;height:1px;background:currentColor}
.d-lumiere .lm-hero h1{max-width:15ch;font-size:clamp(46px,6.6vw,124px);font-weight:600;line-height:.96;letter-spacing:-.035em}
.d-lumiere .lm-hero h1.is-m{max-width:17ch;font-size:clamp(40px,5.2vw,96px)}
.d-lumiere .lm-hero h1.is-s{max-width:20ch;font-size:clamp(34px,4vw,72px);line-height:1}
.d-lumiere .lm-hero h1 em{color:inherit;font-weight:400}
.d-lumiere .lm-ln{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
.d-lumiere .lm-ln>span{display:block;animation:lm-rise 1.4s var(--ease) both;animation-delay:calc(.45s + var(--i,0) * 120ms)}
.d-lumiere .lm-lede{max-width:46ch;font-size:clamp(16px,1.15vw,18.5px);line-height:1.6;color:#faf9f6;animation:lm-fade 1.3s var(--soft) .9s both}
.d-lumiere .lm-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;animation:lm-fade 1.3s var(--soft) 1.05s both}
.d-lumiere .lm-hero:not(.is-type) .lm-fill{background:#faf9f6;color:#111111}
.d-lumiere .lm-hero:not(.is-type) .lm-fill:hover{background:var(--accent);color:var(--on-accent)}
.d-lumiere .lm-ctrl{display:grid;gap:14px;animation:lm-fade 1.3s var(--soft) 1.2s both}
.d-lumiere .lm-ctrl-row{display:flex;align-items:flex-end;justify-content:space-between;gap:18px}
.d-lumiere .lm-count{display:flex;align-items:baseline;gap:8px;font-family:var(--fd);font-size:13px;font-weight:600;letter-spacing:.04em;font-variant-numeric:tabular-nums}
.d-lumiere .lm-count b{font-size:clamp(36px,3.2vw,52px);font-weight:600;line-height:.9;letter-spacing:-.03em}
.d-lumiere .lm-count span{opacity:.7}
.d-lumiere .lm-arrows{display:flex;gap:6px}
.d-lumiere .lm-arrows button{display:grid;place-items:center;width:48px;height:48px;padding:0;border:1px solid rgba(250,249,246,.42);background:none;color:inherit;transition:background-color .4s,color .4s,border-color .4s}
.d-lumiere .lm-arrows button:hover{background:#faf9f6;border-color:#faf9f6;color:#111111}
.d-lumiere .lm-arrows svg{width:18px;height:18px}
.d-lumiere .lm-arrows .lm-pp .is-play,.d-lumiere .lm-hero.is-paused .lm-arrows .lm-pp .is-pause{display:none}
.d-lumiere .lm-hero.is-paused .lm-arrows .lm-pp .is-play{display:block}
.d-lumiere .lm-capline{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;min-height:2.9em;font-size:12.5px;line-height:1.45;color:rgba(250,249,246,.8)}
.d-lumiere .lm-prog{position:relative;display:block;height:1px;background:rgba(250,249,246,.3);overflow:hidden}
.d-lumiere .lm-prog i{position:absolute;inset:0;background:#faf9f6;transform:scaleX(0);transform-origin:left}
.d-lumiere .lm-prog.is-run i{animation:lm-prog 6.5s linear forwards}
.d-lumiere .lm-hero.is-paused .lm-prog i{animation-play-state:paused}
@media (max-width:999px){.d-lumiere .lm-hero-in{gap:26px;padding-bottom:104px}.d-lumiere .lm-ctrl{grid-template-columns:auto minmax(0,1fr) auto;align-items:center;column-gap:16px;padding-top:18px;border-top:1px solid rgba(250,249,246,.26)}.d-lumiere .lm-ctrl-row{display:contents}.d-lumiere .lm-count{order:1}.d-lumiere .lm-capline{order:2;min-height:0}.d-lumiere .lm-arrows{order:3}.d-lumiere .lm-prog{display:none}.d-lumiere .lm-count b{font-size:30px}.d-lumiere .lm-arrows button{width:44px;height:44px}}
@media (max-width:560px){.d-lumiere .lm-capline{display:none}.d-lumiere .lm-ctrl{grid-template-columns:auto auto;justify-content:space-between}.d-lumiere .lm-hero h1{font-size:clamp(46px,14.2vw,72px);line-height:.92}.d-lumiere .lm-hero h1.is-m{font-size:clamp(38px,11vw,56px)}.d-lumiere .lm-hero h1.is-s{font-size:clamp(31px,8.8vw,44px)}}
.d-lumiere .lm-hero.is-type{display:block;min-height:0;padding:calc(var(--hd) + clamp(28px,6vw,96px)) 0 clamp(40px,6vw,88px);background:var(--paper);color:var(--ink)}
.d-lumiere .lm-hero.is-type::after{display:none}
.d-lumiere .lm-type{position:relative;display:grid;gap:clamp(32px,4vw,64px);padding:clamp(26px,4vw,72px)}
.d-lumiere .lm-type .lm-vf{color:var(--ink);animation:lm-fade 1.2s var(--soft) .2s both}
.d-lumiere .lm-type .lm-eyebrow{color:var(--dim)}
.d-lumiere .lm-type h1{max-width:13ch;font-size:clamp(46px,8.6vw,156px);font-weight:700;line-height:.92;letter-spacing:-.045em}
.d-lumiere .lm-type h1.is-m{max-width:16ch;font-size:clamp(40px,6.6vw,118px)}
.d-lumiere .lm-type h1.is-s{max-width:20ch;font-size:clamp(34px,5vw,86px);line-height:.98}
.d-lumiere .lm-type h1 em{color:var(--accent)}
.d-lumiere .lm-type-foot{display:grid;gap:32px 64px;align-items:end}
@media (min-width:1000px){.d-lumiere .lm-type-foot{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)}}
.d-lumiere .lm-type .lm-lede{color:var(--dim)}
.d-lumiere .lm-type .lm-colo-dl{border-top:1px solid var(--line)}
.d-lumiere .lm-colo{border-bottom:1px solid var(--line)}
.d-lumiere .lm-colo-dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-lumiere .lm-colo-dl>div{display:grid;gap:4px;align-content:start;padding:22px 24px 24px 0}
@media (min-width:900px){.d-lumiere .lm-colo .lm-colo-dl>div+div{padding-left:28px;border-left:1px solid var(--line)}}
.d-lumiere .lm-colo-dl dt{color:var(--dim)}
.d-lumiere .lm-colo-dl dd{margin:0;font-family:var(--fd);font-size:clamp(16px,1.2vw,19px);font-weight:500;line-height:1.35}
.d-lumiere .lm-sec{position:relative;padding-block:var(--z-sec)}
.d-lumiere .lm-head{display:grid;gap:20px;max-width:1040px;margin-bottom:clamp(40px,5.6vw,92px)}
.d-lumiere .lm-head.is-wide{max-width:none}
@media (min-width:1000px){.d-lumiere .lm-head.is-wide{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);align-items:end;column-gap:clamp(40px,6vw,120px)}.d-lumiere .lm-head.is-wide .lm-kick{grid-column:1/-1}}
.d-lumiere .lm-kick{display:flex;align-items:center;gap:14px;color:var(--dim)}
.d-lumiere .lm-kick[data-n]::before{content:attr(data-n);font-family:var(--fd);font-weight:700;letter-spacing:.04em;color:var(--ink)}
.d-lumiere .lm-kick[data-n]::after{content:"";order:0;flex:none;width:28px;height:1px;background:currentColor}
.d-lumiere .lm-kick>span{order:1}
.d-lumiere .lm-head>p:not(.lm-kick){max-width:50ch;font-size:clamp(16px,1.1vw,18px);color:var(--dim)}
.d-lumiere .lm-head h2>span{display:block}
.demo-js .d-lumiere .lm-head h2[data-rv]{opacity:1;transform:none}
.demo-js .d-lumiere .lm-head h2[data-rv]>span{transform:translateY(30px);clip-path:inset(0 0 100% 0);transition:clip-path 1.4s var(--ease),transform 1.4s var(--ease)}
.demo-js .d-lumiere .lm-head h2[data-rv].in>span{transform:none;clip-path:inset(-12% -2% -16% -2%)}
.d-lumiere .lm-about{display:grid;gap:clamp(44px,6vw,120px);align-items:start}
@media (min-width:1000px){.d-lumiere .lm-about.has-pic{grid-template-columns:minmax(0,5fr) minmax(0,6fr)}.d-lumiere .lm-about.has-pic .lm-about-pic{position:sticky;top:calc(var(--hd) + 16px)}.d-lumiere .lm-about:not(.has-pic){grid-template-columns:minmax(0,4fr) minmax(0,7fr)}}
.d-lumiere .lm-about-pic{display:grid;gap:14px;margin:0}
.d-lumiere .lm-about-pic>div{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--paper2)}
.d-lumiere .lm-about-pic img{width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.demo-js .d-lumiere .lm-about-pic>div[data-rv]{opacity:1;transform:none}
.demo-js .d-lumiere .lm-about-pic>div[data-rv] img{clip-path:inset(100% 0 0 0);transition:clip-path 1.6s var(--ease)}
.demo-js .d-lumiere .lm-about-pic>div[data-rv].in img{clip-path:inset(0)}
.d-lumiere .lm-figcap{display:flex;gap:12px;font-size:12.5px;line-height:1.5;color:var(--dim)}
.d-lumiere .lm-figcap i{flex:none;font-family:var(--fd);font-style:normal;font-weight:700;color:var(--ink)}
.d-lumiere .lm-about-copy{display:grid;gap:22px;align-content:start}
.d-lumiere .lm-about-copy .lm-head{margin-bottom:14px}
.d-lumiere .lm-lead{max-width:34ch;font-size:clamp(20px,1.75vw,28px);font-weight:300;line-height:1.42;letter-spacing:-.01em;color:var(--ink)}
.d-lumiere .lm-about-copy>p:not(.lm-lead){max-width:58ch;color:var(--dim)}
.d-lumiere .lm-specs{display:grid;margin-top:18px;border-top:1px solid var(--line);counter-reset:lmspec}
@media (min-width:640px){.d-lumiere .lm-specs{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:32px}}
.d-lumiere .lm-specs li{counter-increment:lmspec;display:grid;grid-template-columns:34px minmax(0,1fr);align-items:baseline;padding:16px 0;border-bottom:1px solid var(--line);font-weight:600;line-height:1.45}
.d-lumiere .lm-specs li::before{content:counter(lmspec,lower-alpha) ".";font-family:var(--fd);font-weight:600;color:var(--accent)}
.d-lumiere .lm-series{padding-block:var(--z-sec)}
.d-lumiere .lm-series+.lm-series{padding-top:0}
.d-lumiere .lm-series-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 48px;margin-bottom:clamp(28px,3.4vw,52px)}
.d-lumiere .lm-series+.lm-series .lm-series-top{padding-top:clamp(56px,7vw,110px);border-top:1px solid var(--line)}
.d-lumiere .lm-series-top .lm-head{margin-bottom:0}
.d-lumiere .lm-series-meta{display:flex;align-items:center;gap:22px;color:var(--dim)}
.d-lumiere .lm-series-meta b{font-family:var(--fd);font-weight:600;color:var(--ink)}
.d-lumiere .lm-scroll{display:none;gap:6px}
.d-lumiere .lm-scroll button{display:grid;place-items:center;width:52px;height:52px;padding:0;border:1px solid var(--line);background:none;transition:background-color .4s,color .4s,border-color .4s}
.d-lumiere .lm-scroll button:hover{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.d-lumiere .lm-scroll svg{width:18px;height:18px}
.d-lumiere .lm-strip{display:grid;gap:clamp(36px,8vw,56px);padding:0 var(--pad)}
.d-lumiere .lm-shot{position:relative;display:grid;gap:12px;margin:0;align-content:start}
.d-lumiere .lm-shot button{position:relative;display:block;width:100%;aspect-ratio:var(--ar,4/5);padding:0;border:0;overflow:hidden;background:var(--paper2);color:#faf9f6;cursor:zoom-in}
.d-lumiere .lm-shot img{width:100%;height:100%;object-fit:cover;scale:1.045;transition:scale 1.4s var(--soft),filter .8s;-webkit-user-drag:none;user-select:none}
.d-lumiere .lm-shot .lm-vf{inset:14px;opacity:0;transform:scale(1.06);transition:opacity .5s,transform .8s var(--soft)}
.d-lumiere .lm-shot button:hover img,.d-lumiere .lm-shot button:focus-visible img{scale:1}
.d-lumiere .lm-shot button:hover .lm-vf,.d-lumiere .lm-shot button:focus-visible .lm-vf{opacity:1;transform:none}
.d-lumiere .lm-shot button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.d-lumiere .lm-shot figcaption{display:flex;gap:12px;min-width:0;font-size:12.5px;line-height:1.45;color:var(--dim);contain:inline-size}
.d-lumiere .lm-shot figcaption i{flex:none;font-family:var(--fd);font-style:normal;font-weight:700;color:var(--ink)}
.d-lumiere .lm-shot figcaption span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:899px){.d-lumiere .lm-strip{grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(22px,5vw,40px) clamp(10px,2.4vw,20px)}.d-lumiere .lm-shot:nth-child(5n+1){grid-column:1/-1;--ar:3/2}.d-lumiere .lm-shot:nth-child(5n+3),.d-lumiere .lm-shot:nth-child(5n+5){margin-top:clamp(28px,8vw,64px)}.d-lumiere .lm-series.is-alt .lm-shot:nth-child(5n+1){--ar:16/10}.d-lumiere .lm-series.is-alt .lm-shot:nth-child(5n+2),.d-lumiere .lm-series.is-alt .lm-shot:nth-child(5n+4){margin-top:clamp(28px,8vw,64px)}.d-lumiere .lm-series.is-alt .lm-shot:nth-child(5n+3),.d-lumiere .lm-series.is-alt .lm-shot:nth-child(5n+5){margin-top:0}.d-lumiere .lm-shot figcaption span{display:none}.d-lumiere .lm-shot:nth-child(5n+1) figcaption span{display:block}.d-lumiere .lm-strip.is-one{grid-template-columns:minmax(0,1fr)}.d-lumiere .lm-series .lm-strip .lm-shot:last-child:nth-child(even){grid-column:1/-1;--ar:3/2;margin-top:0}}
@media (min-width:900px){.d-lumiere .lm-scroll{display:flex}.d-lumiere .lm-series.is-flat .lm-scroll,.d-lumiere .lm-series.is-flat .lm-strip-bar{visibility:hidden}.d-lumiere .lm-strip{display:flex;align-items:flex-end;gap:clamp(14px,1.4vw,26px);overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scroll-padding-inline:var(--pad);scrollbar-width:none;cursor:grab}.d-lumiere .lm-strip::-webkit-scrollbar{display:none}.d-lumiere .lm-strip.is-drag{scroll-snap-type:none;cursor:grabbing}.d-lumiere .lm-strip::after{content:"";flex:none;width:1px}.d-lumiere .lm-shot{flex:none;width:auto;scroll-snap-align:start}.d-lumiere .lm-shot button{width:auto;height:min(64vh,640px)}.d-lumiere .lm-shot:nth-child(4n+2) button{--ar:4/3}.d-lumiere .lm-shot:nth-child(4n+3) button{--ar:3/4;height:min(50vh,500px)}.d-lumiere .lm-shot:nth-child(4n) button{--ar:1/1;height:min(56vh,560px)}.d-lumiere .lm-series.is-alt .lm-strip{align-items:flex-start}.d-lumiere .lm-series.is-alt .lm-shot:nth-child(4n+1) button{--ar:4/3}.d-lumiere .lm-series.is-alt .lm-shot:nth-child(4n+2) button{--ar:4/5}.d-lumiere .lm-series.is-alt .lm-shot:nth-child(4n+3) button{--ar:1/1}.d-lumiere .lm-series.is-alt .lm-shot:nth-child(4n) button{--ar:3/4;height:min(50vh,500px)}.d-lumiere .lm-strip.is-one{justify-content:flex-start;cursor:auto}.d-lumiere .lm-strip.is-one .lm-shot button{--ar:16/9;height:min(70vh,700px)}}
.d-lumiere .lm-strip-bar{display:none}
@media (min-width:900px){.d-lumiere .lm-strip-bar{position:relative;display:block;height:1px;margin-top:clamp(24px,2.6vw,40px);background:var(--line)}.d-lumiere .lm-strip-bar i{position:absolute;inset:0;background:var(--ink);transform:scaleX(var(--f,0));transform-origin:left;transition:transform .2s linear}}
.d-lumiere .lm-show{position:relative;display:grid;align-items:end;min-height:100vh;min-height:100svh;overflow:hidden;color:#faf9f6;isolation:isolate}
.d-lumiere .lm-show-media{position:absolute;inset:0;z-index:-2;overflow:hidden;background:#111111;clip-path:inset(calc(clamp(0, var(--p,0), 1) * 8%) calc(clamp(0, var(--p,0), 1) * 10%))}
.d-lumiere .lm-show-media img{width:100%;height:114%;object-fit:cover;transform:translateY(calc(var(--p,0) * -6% - 6%))}
.d-lumiere .lm-show::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.62));pointer-events:none}
.d-lumiere .lm-show-in{display:grid;gap:22px;justify-items:start;padding-top:clamp(80px,12vh,140px);padding-bottom:clamp(104px,14vh,150px)}
.d-lumiere .lm-show-in .lm-cap{display:flex;align-items:center;gap:14px;color:rgba(250,249,246,.85)}
.d-lumiere .lm-show-in .lm-cap::before{content:"";width:36px;height:1px;background:currentColor}
.d-lumiere .lm-show h2{max-width:15ch;font-size:clamp(40px,6vw,108px);line-height:.98}
.d-lumiere .lm-show h2 em{color:inherit}
.d-lumiere .lm-show-in>p:not(.lm-cap){max-width:46ch;color:rgba(250,249,246,.88)}
.d-lumiere .lm-show .lm-line:hover{background:#faf9f6;border-color:#faf9f6;color:#111111}
.d-lumiere .lm-show.is-plain{min-height:0;background:#111111}
.d-lumiere .lm-show.is-plain::after{display:none}
.d-lumiere .lm-show.is-plain .lm-show-in{padding-block:var(--z-sec)}
.d-lumiere .lm-panels{display:grid;gap:clamp(40px,7vw,64px)}
.d-lumiere .lm-panel{position:relative;display:grid;gap:18px;outline-offset:-4px}
.d-lumiere .lm-panel-pic{position:relative;aspect-ratio:16/11;margin:0;overflow:hidden;background:var(--paper2)}
.d-lumiere .lm-panel-pic img{width:100%;height:100%;object-fit:cover;transition:filter 1s,scale 1.6s var(--soft)}
.d-lumiere .lm-panel-in{display:grid;gap:12px;align-content:end}
.d-lumiere .lm-panel-n{font-family:var(--fd);font-size:13px;font-weight:700;letter-spacing:.04em}
.d-lumiere .lm-panel h3{font-size:clamp(26px,2.4vw,40px)}
.d-lumiere .lm-panel-more>div{display:grid;gap:14px;justify-items:start}
.d-lumiere .lm-panel-more p{max-width:44ch;color:var(--dim)}
.d-lumiere .lm-meta{display:flex;flex-wrap:wrap;gap:6px 20px;color:var(--accent)}
@media (min-width:1000px){.d-lumiere .lm-panels{display:flex;gap:10px;height:min(78vh,760px)}.d-lumiere .lm-panel{flex:1 1 0;min-width:0;display:block;overflow:hidden;background:#1c1c1a;color:#f2f0eb;cursor:pointer;transition:flex-grow 1.1s var(--ease)}.d-lumiere .lm-panel.is-on{flex-grow:3.4;cursor:auto}.d-lumiere .lm-panel-pic{position:absolute;inset:0;aspect-ratio:auto}.d-lumiere .lm-panel-pic img{filter:grayscale(1) brightness(.78);scale:1.08}.d-lumiere .lm-panel.is-on .lm-panel-pic img{filter:none;scale:1}.d-lumiere .lm-panel-pic::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 38%,rgba(0,0,0,.72))}.d-lumiere .lm-panel-in{position:absolute;left:0;right:0;bottom:0;z-index:1;padding:clamp(20px,2vw,32px)}.d-lumiere .lm-panel h3{font-size:clamp(20px,1.6vw,26px);transition:font-size .9s var(--ease)}.d-lumiere .lm-panel.is-on h3{font-size:clamp(28px,2.6vw,44px)}.d-lumiere .lm-panel-more{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows 1s var(--ease),opacity .6s}.d-lumiere .lm-panel.is-on .lm-panel-more{grid-template-rows:1fr;opacity:1;transition-delay:.25s}.d-lumiere .lm-panel-more>div{min-height:0;overflow:hidden;min-width:min(36ch,100%)}.d-lumiere .lm-panel-more p{color:rgba(242,240,235,.82)}.d-lumiere .lm-panel .lm-meta{color:#a9bdf5}.d-lumiere .lm-panel:not(.has-pic) .lm-panel-in{top:0;align-content:space-between}.d-lumiere .lm-panel:not(.has-pic) .lm-panel-n{font-size:clamp(48px,5vw,88px);letter-spacing:-.04em;line-height:1}}
.d-lumiere .lm-list{border-top:1px solid var(--line)}
.d-lumiere .lm-list li{display:grid;grid-template-columns:clamp(36px,5vw,80px) minmax(0,1fr);gap:10px 24px;align-items:baseline;padding:clamp(22px,2.4vw,34px) 0;border-bottom:1px solid var(--line);transition:padding .8s var(--ease)}
.d-lumiere .lm-list li>small{font-family:var(--fd);font-size:13px;font-weight:700;color:var(--accent)}
.d-lumiere .lm-list h3{font-size:clamp(24px,2.4vw,40px)}
.d-lumiere .lm-list p{max-width:52ch;color:var(--dim)}
.d-lumiere .lm-list .lm-meta,.d-lumiere .lm-list p{grid-column:2}
@media (min-width:1000px){.d-lumiere .lm-list li{grid-template-columns:clamp(36px,5vw,80px) minmax(0,1fr) minmax(0,1fr) auto;column-gap:40px}.d-lumiere .lm-list li p,.d-lumiere .lm-list .lm-meta{grid-column:auto}.d-lumiere .lm-list .lm-meta{justify-content:flex-end;min-width:120px}.d-lumiere .lm-list li:hover{padding-left:14px}}
.d-lumiere .lm-rates{display:grid;border-top:1px solid var(--line);grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))}
.d-lumiere .lm-rate{position:relative;display:grid;grid-template-rows:auto auto auto 1fr auto;gap:18px;align-content:start;padding:clamp(28px,3vw,44px) clamp(20px,2.4vw,40px) clamp(30px,3vw,44px);border-bottom:1px solid var(--line)}
@media (min-width:900px){.d-lumiere .lm-rate+.lm-rate{border-left:1px solid var(--line)}}
.d-lumiere .lm-rate-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.d-lumiere .lm-rate-top small{font-family:var(--fd);font-size:13px;font-weight:700}
.d-lumiere .lm-rate-tag{color:var(--accent)}
.d-lumiere .lm-rate h3{font-size:clamp(26px,2.2vw,36px)}
.d-lumiere .lm-rate-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 12px;color:var(--dim)}
.d-lumiere .lm-rate-price b{font-family:var(--fd);font-size:clamp(38px,3.6vw,60px);font-weight:600;line-height:1;letter-spacing:-.035em;color:var(--ink);font-variant-numeric:tabular-nums}
.d-lumiere .lm-rate-price b.is-ask{font-size:clamp(24px,2vw,32px)}
.d-lumiere .lm-rate>p{color:var(--dim)}
.d-lumiere .lm-rate ul{display:grid;align-content:start}
.d-lumiere .lm-rate li{display:grid;grid-template-columns:22px minmax(0,1fr);padding:10px 0;border-top:1px solid var(--line);font-size:.95em}
.d-lumiere .lm-rate li::before{content:"—";color:var(--accent)}
.d-lumiere .lm-rate.is-featured{background:#111111;color:#f2f0eb;--ink:#f2f0eb;--dim:rgba(242,240,235,.7);--line:rgba(242,240,235,.17);--accent:#a9bdf5;--on-accent:#111111;border-color:#111111}
.d-lumiere .lm-rate .lm-text{justify-self:start}
.d-lumiere .lm-fine{max-width:72ch;margin-top:28px;font-size:14px;color:var(--dim)}
.d-lumiere .lm-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:0 clamp(20px,2.4vw,40px)}
.d-lumiere .lm-step{position:relative;display:grid;gap:14px;align-content:start;padding:28px 0 clamp(36px,4vw,56px)}
.d-lumiere .lm-step::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--ink);transform-origin:left;transition:transform 1.4s var(--ease);transition-delay:calc(var(--i,0) * 140ms)}
.demo-js .d-lumiere .lm-step[data-rv]:not(.in)::before{transform:scaleX(0)}
.d-lumiere .lm-step b{font-family:var(--fd);font-size:clamp(54px,5.4vw,92px);font-weight:500;line-height:.9;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1px var(--ink)}
.d-lumiere .lm-step h3{font-size:clamp(21px,1.7vw,27px)}
.d-lumiere .lm-step p{max-width:36ch;color:var(--dim)}
@media (max-width:620px){.d-lumiere .lm-step{grid-template-columns:72px minmax(0,1fr);column-gap:16px}.d-lumiere .lm-step b{grid-row:span 2;font-size:52px}}
.d-lumiere .lm-stmt{padding-block:clamp(110px,15vw,240px)}
.d-lumiere .lm-stmt .lm-wrap{display:grid;gap:clamp(28px,3vw,44px)}
.d-lumiere .lm-stmt h2{max-width:21ch;font-size:clamp(32px,4.8vw,82px);line-height:1.06;letter-spacing:-.035em}
.d-lumiere .lm-stmt h2 em{color:var(--accent)}
.d-lumiere .lm-w{transition:opacity .6s}
.demo-js .d-lumiere [data-words].is-live .lm-w{opacity:.14}
.demo-js .d-lumiere [data-words].is-live .lm-w.is-lit{opacity:1}
.d-lumiere .lm-stmt .lm-cap{display:flex;align-items:center;gap:14px;color:var(--dim)}
.d-lumiere .lm-stmt .lm-cap::before{content:"";width:36px;height:1px;background:currentColor}
.d-lumiere .lm-faq{display:grid;gap:clamp(36px,5vw,80px)}
@media (min-width:1000px){.d-lumiere .lm-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-lumiere .lm-faq .lm-head{position:sticky;top:calc(var(--hd) + 24px)}}
.d-lumiere .lm-acc{border-top:1px solid var(--line)}
.d-lumiere .lm-acc details{border-bottom:1px solid var(--line)}
.d-lumiere .lm-acc summary{display:grid;grid-template-columns:minmax(0,1fr) 22px;align-items:center;gap:20px;min-height:44px;padding:clamp(20px,2vw,28px) 0;cursor:pointer;list-style:none}
.d-lumiere .lm-acc summary::-webkit-details-marker{display:none}
.d-lumiere .lm-acc summary span{font-family:var(--fd);font-size:clamp(19px,1.6vw,25px);font-weight:600;line-height:1.25;letter-spacing:-.015em;transition:color .4s}
.d-lumiere .lm-acc summary:hover span{color:var(--accent)}
.d-lumiere .lm-plus{position:relative;width:22px;height:22px;border:1px solid currentColor;border-radius:50%}
.d-lumiere .lm-plus::before,.d-lumiere .lm-plus::after{content:"";position:absolute;left:50%;top:50%;width:9px;height:1px;background:currentColor;transform:translate(-50%,-50%);transition:transform .6s var(--ease)}
.d-lumiere .lm-plus::after{transform:translate(-50%,-50%) rotate(90deg)}
.d-lumiere .lm-acc details[open] .lm-plus::after{transform:translate(-50%,-50%)}
.d-lumiere .lm-acc details>p{max-width:62ch;padding:0 42px 28px 0;color:var(--dim);animation:lm-fade .7s var(--soft)}
.d-lumiere .lm-book{display:grid;gap:clamp(44px,6vw,110px)}
@media (min-width:1000px){.d-lumiere .lm-book{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:start}}
.d-lumiere .lm-book-copy{display:grid;gap:24px;align-content:start}
.d-lumiere .lm-book-copy .lm-head{margin-bottom:0}
.d-lumiere .lm-book-copy>p{max-width:50ch;color:var(--dim)}
.d-lumiere .lm-pick{display:grid;gap:14px;margin:0;padding:0;border:0;min-width:0}
.d-lumiere .lm-pick legend{margin-bottom:12px;padding:0;color:var(--dim)}
.d-lumiere .lm-pick div{display:flex;flex-wrap:wrap;gap:8px}
.d-lumiere .lm-pick button{min-height:46px;padding:0 18px;border:1px solid var(--line);border-radius:999px;background:none;color:var(--ink);font-size:14.5px;font-weight:600;transition:background-color .4s,color .4s,border-color .4s}
.d-lumiere .lm-pick button:hover{border-color:var(--ink)}
.d-lumiere .lm-pick button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:#111111}
.d-lumiere .lm-card{position:relative;padding:clamp(24px,3.4vw,52px);background:#faf9f6;color:#111111;--ink:#111111;--dim:#5c5a55;--line:rgba(17,17,17,.16);--accent:#1e3f94;--on-accent:#faf9f6;--z-ink:#111111;--z-dim:#5c5a55;--z-line:rgba(17,17,17,.2);--z-accent:#1e3f94;--z-on-accent:#faf9f6}
.d-lumiere .lm-card .lm-fill{background:#111111;color:#faf9f6}
.d-lumiere .lm-card .lm-fill:hover{background:#1e3f94}
.d-lumiere .lm-card .lm-vf{inset:-10px;color:var(--ink);opacity:.5}
.d-lumiere .lm-dark .lm-card .lm-vf{color:#f2f0eb}
.d-lumiere .z-field label,.d-lumiere .z-chipset legend{font-size:12px;font-weight:700;letter-spacing:.16em;color:var(--z-dim)}
.d-lumiere .z-field input,.d-lumiere .z-field select,.d-lumiere .z-field textarea{padding:12px 0;border:0;border-bottom:1px solid var(--z-line);background:transparent;transition:border-color .5s}
.d-lumiere .z-field select{background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 10px) 52%,calc(100% - 5px) 52%;background-size:5px 5px;background-repeat:no-repeat}
.d-lumiere .z-field textarea{padding:12px 14px;border:1px solid var(--z-line)}
.d-lumiere .z-field input:focus,.d-lumiere .z-field select:focus,.d-lumiere .z-field textarea:focus{border-color:var(--z-accent);outline:none}
.d-lumiere .z-field :focus-visible{outline:none}
.d-lumiere .form-status{border-color:var(--z-accent)}
.d-lumiere .lm-contact{display:grid;gap:clamp(44px,6vw,110px)}
@media (min-width:1000px){.d-lumiere .lm-contact{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.d-lumiere .lm-contact-copy{display:grid;gap:24px;align-content:start}
.d-lumiere .lm-contact-copy .lm-head{margin-bottom:0}
.d-lumiere .lm-contact-copy>p{max-width:50ch;color:var(--dim)}
.d-lumiere .lm-big{display:grid;justify-items:start;gap:4px}
.d-lumiere .lm-big a{max-width:100%;font-family:var(--fd);font-size:clamp(22px,2.6vw,40px);font-weight:600;line-height:1.2;letter-spacing:-.025em;overflow-wrap:anywhere;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .7s var(--ease),color .4s}
.d-lumiere .lm-big a:hover{background-size:100% 1px;color:var(--accent)}
.d-lumiere .lm-where-line{display:grid;gap:6px;color:var(--dim)}
.d-lumiere .lm-where-line a{justify-self:start}
.d-lumiere .z-hours{border-top:1px solid var(--z-line)}
.d-lumiere .z-hours div{position:relative;padding:15px 0}
.d-lumiere .z-hours dt{font-weight:600}
.d-lumiere .z-hours dd{font-variant-numeric:tabular-nums}
.d-lumiere .z-hours div.is-today::before{content:"";position:absolute;left:-16px;top:50%;width:7px;height:7px;border-radius:50%;background:var(--z-accent);transform:translateY(-50%)}
.d-lumiere .z-hours div.is-today dd{color:var(--z-ink)}
.d-lumiere .lm-cta{background:var(--paper2)}
.d-lumiere .lm-cta-in{position:relative;display:grid;justify-items:center;gap:26px;padding:clamp(48px,7vw,120px) clamp(20px,4vw,80px);text-align:center}
.d-lumiere .lm-cta-in .lm-vf{color:var(--ink)}
.d-lumiere .lm-cta h2{max-width:18ch}
.d-lumiere .lm-cta-in>p{max-width:48ch;color:var(--dim)}
.d-lumiere .z-sec h3{font-family:var(--fd);font-weight:600}
.d-lumiere .z-features,.d-lumiere .z-order{background:var(--paper2)}
.d-lumiere .z-ico{border-color:var(--line);color:var(--accent)}
.d-lumiere .z-ico svg{stroke-width:1.4}
.d-lumiere .z-rows small,.d-lumiere .z-steps small{font-family:var(--fd);font-size:13px;font-weight:700;letter-spacing:.04em}
.d-lumiere .z-team .z-pic img,.d-lumiere .z-gal .z-pic img{filter:grayscale(1);transition:filter .9s,scale 1.4s var(--soft)}
.d-lumiere .z-team li:hover .z-pic img{filter:none;scale:1.03}
.d-lumiere .z-team h3{margin-top:10px}
.d-lumiere .z-card{background:var(--white)}
.d-lumiere .z-pack.is-featured{background:#111111;border-color:#111111;color:#f2f0eb;--z-ink:#f2f0eb;--z-dim:rgba(242,240,235,.7);--z-line:rgba(242,240,235,.17);--z-accent:#a9bdf5}
.d-lumiere .z-quotes blockquote{border-top-color:var(--ink)}
.d-lumiere .z-quotes blockquote>p{font-weight:500;letter-spacing:-.015em}
.d-lumiere .z-acc summary{font-family:var(--fd);font-weight:600}
.d-lumiere .z-channel:hover{border-color:var(--ink)}
.d-lumiere .z-ba figcaption{font-size:12.5px}
.d-lumiere .z-ba-sec .z-cards{max-width:1080px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
.d-lumiere .lm-foot{position:relative;padding:clamp(80px,10vw,150px) 0 128px;background:#111111;color:rgba(242,240,235,.72);overflow:hidden}
.d-lumiere .lm-foot-top{display:grid;gap:22px;padding-bottom:clamp(56px,7vw,100px);border-bottom:1px solid rgba(242,240,235,.16)}
.d-lumiere .lm-foot-top .lm-cap{color:rgba(242,240,235,.66)}
.d-lumiere .lm-foot-cta{display:inline-flex;align-items:center;gap:.3em;justify-self:start;max-width:100%;font-family:var(--fd);font-size:clamp(38px,6.4vw,112px);font-weight:600;line-height:1;letter-spacing:-.04em;color:#f2f0eb;transition:color .5s}
.d-lumiere .lm-foot-cta svg{flex:none;width:.62em;height:.62em;stroke-width:1.1;transition:transform .8s var(--soft)}
.d-lumiere .lm-foot-cta:hover{color:#a9bdf5}
.d-lumiere .lm-foot-cta:hover svg{transform:translateX(.18em) rotate(-45deg)}
.d-lumiere .lm-foot-grid{display:grid;gap:36px 40px;padding-top:clamp(44px,5vw,64px);grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))}
.d-lumiere .lm-foot-grid h3{margin-bottom:14px;font-family:var(--fb);font-size:12px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;color:rgba(242,240,235,.55)}
.d-lumiere .lm-foot-grid a,.d-lumiere .lm-foot-grid span{display:block;padding:4px 0;line-height:1.5}
.d-lumiere .lm-foot-grid a{display:flex;align-items:center;min-height:36px;color:#f2f0eb;transition:color .4s,transform .7s var(--soft)}
.d-lumiere .lm-foot-grid a:hover{color:#a9bdf5;transform:translateX(5px)}
.d-lumiere .lm-foot-name{display:block;margin-top:clamp(56px,7vw,110px);font-family:var(--fd);font-size:min(17vw,260px,calc(172vw / var(--n,8)));font-weight:700;line-height:.86;letter-spacing:-.05em;color:#f2f0eb;white-space:nowrap;overflow:hidden;text-overflow:clip}
.d-lumiere .lm-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:40px;padding-top:22px;border-top:1px solid rgba(242,240,235,.16);font-size:12.5px;color:rgba(242,240,235,.58)}
.d-lumiere .lm-legal a{text-decoration:underline;text-underline-offset:3px}
.d-lumiere .lm-lb{position:fixed;inset:0;z-index:90;display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#0c0c0b;color:#f2f0eb;opacity:0;transition:opacity .45s}
.d-lumiere .lm-lb.is-open{opacity:1}
.d-lumiere .lm-lb-top{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:24px;padding:12px var(--pad)}
.d-lumiere .lm-lb-top p:first-child{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:rgba(242,240,235,.7)}
.d-lumiere .lm-lb-count{font-family:var(--fd);font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}
.d-lumiere .lm-lb-count b{font-size:22px;font-weight:600}
.d-lumiere .lm-lb button{display:grid;place-items:center;width:48px;height:48px;padding:0;border:1px solid rgba(242,240,235,.3);background:none;color:inherit;transition:background-color .4s,color .4s}
.d-lumiere .lm-lb button:hover{background:#f2f0eb;color:#111111}
.d-lumiere .lm-lb button svg{width:18px;height:18px}
.d-lumiere .lm-lb button:focus-visible{outline:2px solid #a9bdf5;outline-offset:2px}
.d-lumiere .lm-lb-stage{position:relative;margin:0 var(--pad);overflow:hidden;touch-action:pan-y}
.d-lumiere .lm-lb-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:1;clip-path:inset(0 0 0 100%);transition:clip-path 1s var(--ease),opacity .6s}
.d-lumiere .lm-lb-stage img.from-l{clip-path:inset(0 100% 0 0)}
.d-lumiere .lm-lb-stage img.is-fade{clip-path:inset(0);opacity:0}
.d-lumiere .lm-lb-stage img.is-in{clip-path:inset(0);opacity:1}
.d-lumiere .lm-lb-stage img.is-out{z-index:-1;clip-path:inset(0);opacity:0;transition:opacity .9s}
.d-lumiere .lm-lb-foot{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:20px;padding:16px var(--pad) 84px}
.d-lumiere .lm-lb-foot p{max-width:70ch;justify-self:center;text-align:center;font-size:13.5px;line-height:1.5;color:rgba(242,240,235,.8)}
.d-lumiere .lm-lb.is-single .lm-lb-foot button{visibility:hidden}
@keyframes lm-rise{from{transform:translateY(108%)}to{transform:none}}
@keyframes lm-fade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes lm-shutter{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
@keyframes lm-settle{from{scale:1.18}to{scale:1}}
@keyframes lm-prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media (max-width:620px){.d-lumiere .lm-acc details>p{padding-right:0}.d-lumiere .lm-logo{font-size:14px}.d-lumiere .lm-lb-top{gap:14px}.d-lumiere .lm-lb-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px}.d-lumiere .lm-lb-foot p{order:-1;flex:1 0 100%}}
@media (prefers-reduced-motion:reduce){.d-lumiere .lm-ln>span,.d-lumiere .lm-eyebrow,.d-lumiere .lm-lede,.d-lumiere .lm-ctas,.d-lumiere .lm-ctrl,.d-lumiere .lm-type .lm-vf,.d-lumiere .lm-slide.is-first,.d-lumiere .lm-slide.is-first img{animation:none}.d-lumiere .lm-slide,.d-lumiere .lm-slide img,.d-lumiere .lm-lb-stage img{transition:none!important}.d-lumiere .lm-slide img{scale:1}.d-lumiere .lm-slide:not(.is-on){opacity:0}.d-lumiere .lm-slide.is-on{opacity:1;transition:opacity .01ms}.d-lumiere .lm-show-media{clip-path:none}.d-lumiere .lm-show-media img,.d-lumiere .lm-about-pic img{transform:none}.d-lumiere .lm-ov,.d-lumiere .lm-ov.is-open{transition:none}.d-lumiere .lm-ov-nav a b{transform:none}.d-lumiere .lm-head h2>span,.d-lumiere .lm-about-pic img{clip-path:none!important;transform:none!important}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Slideshow (wipe, arrows, swipe, keys, pause), portfolio strips (drag, arrows, reading line),
 * lightbox (keys, swipe, focus kept inside, Escape), the index overlay's previews, the "where am
 * I" label in the header, the service panels, the statement that is read word by word and the
 * subject picker of the request form. With reduced motion nothing moves by itself.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-lumiere');if(!root)return;
var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;var two=function(n){return (n<10?'0':'')+n};var lbOpen=false;
q('.lm-head .lm-kick').forEach(function(k,j){k.setAttribute('data-n',two(j+1))});
var wt=root.querySelector('[data-where]'),wn=root.querySelector('[data-where-n]');
if(wt&&'IntersectionObserver' in W){var home=wt.textContent;var wio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var s=e.target,h=s.querySelector('h2'),k=s.querySelector('.lm-kick[data-n]');wt.textContent=s.id&&h?h.textContent.replace(/\\s+/g,' ').trim():home;if(wn)wn.textContent=s.id&&k?k.getAttribute('data-n'):''})},{rootMargin:'-46% 0px -53% 0px'});q('main > section',root).forEach(function(s){wio.observe(s)})}
var hdr=root.querySelector('.lm-hdr'),hs=root.querySelector('[data-show]');if(hdr&&hs){var hz=0,hf=function(){hz=0;hdr.classList.toggle('is-over',hs.getBoundingClientRect().bottom>hdr.offsetHeight)};W.addEventListener('scroll',function(){if(!hz)hz=requestAnimationFrame(hf)},{passive:true});W.addEventListener('resize',hf);hf()}else if(hdr)hdr.classList.remove('is-over');
var ov=d.getElementById('lm-index');if(ov){var ls=q('.lm-ov-nav a',ov),fs=q('.lm-ov-pics figure',ov);var pv=function(k){var f=null;fs.forEach(function(x){if(x.getAttribute('data-k')===String(k))f=x});if(!f)return;fs.forEach(function(x){x.classList.toggle('is-on',x===f)})};ls.forEach(function(a,k){a.addEventListener('mouseenter',function(){pv(k)});a.addEventListener('focus',function(){pv(k)})})}
var hero=root.querySelector('[data-show]');
if(hero){var sl=q('[data-slide]',hero),n=sl.length,cur=0,cnt=hero.querySelector('[data-cur]'),cap=hero.querySelector('[data-cap]'),pb=hero.querySelector('[data-pause]'),prog=hero.querySelector('.lm-prog'),seen=true,paused=reduce;
var run=function(){if(!prog)return;prog.classList.remove('is-run');void prog.offsetWidth;if(!paused&&seen&&n>1&&!d.hidden)prog.classList.add('is-run')};
var go=function(k,dir){if(n<2)return;k=(k+n)%n;if(k===cur)return;var a=sl[cur],b=sl[k];hero.setAttribute('data-dir',dir<0?'prev':'next');sl.forEach(function(s){if(s!==a&&s!==b)s.classList.remove('is-was','is-on','from-l')});b.classList.remove('is-was','is-on');b.classList.toggle('from-l',dir<0);a.classList.remove('is-on','is-first');a.classList.add('is-was');void b.offsetWidth;b.classList.add('is-on');a.setAttribute('aria-hidden','true');b.removeAttribute('aria-hidden');cur=k;if(cnt)cnt.textContent=two(k+1);var im=b.querySelector('img');if(cap&&im)cap.textContent=im.alt;run()};
var setPause=function(p){paused=p;hero.classList.toggle('is-paused',p);if(pb)pb.setAttribute('aria-label',pb.getAttribute(p?'data-play':'data-stop'));run()};
if(prog)prog.addEventListener('animationend',function(){go(cur+1,1)});
q('[data-prev]',hero).forEach(function(b){b.addEventListener('click',function(){go(cur-1,-1)})});q('[data-next]',hero).forEach(function(b){b.addEventListener('click',function(){go(cur+1,1)})});
if(pb)pb.addEventListener('click',function(){setPause(!paused)});
d.addEventListener('keydown',function(e){if(lbOpen||root.classList.contains('menu-open')||!seen||n<2)return;var t=e.target;if(t&&t!==d.body&&!hero.contains(t))return;if(e.key==='ArrowRight')go(cur+1,1);else if(e.key==='ArrowLeft')go(cur-1,-1)});
var sx=null,sy=0;hero.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;sx=e.clientX;sy=e.clientY});hero.addEventListener('pointerup',function(e){if(sx===null)return;var dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.2)go(cur+(dx<0?1:-1),dx<0?1:-1)});hero.addEventListener('pointercancel',function(){sx=null});
if('IntersectionObserver' in W)new IntersectionObserver(function(es){seen=es[0].isIntersecting;run()},{threshold:.25}).observe(hero);
d.addEventListener('visibilitychange',run);setPause(paused)}
q('[data-strip]').forEach(function(st){var sec=st.closest('section'),bar=sec&&sec.querySelector('.lm-strip-bar i');
var upd=function(){var m=st.scrollWidth-st.clientWidth;if(sec)sec.classList.toggle('is-flat',m<4);if(bar)bar.style.setProperty('--f',m>0?(st.scrollLeft/m).toFixed(3):'1')};
st.addEventListener('scroll',upd,{passive:true});W.addEventListener('resize',upd);W.addEventListener('load',upd);upd();
var down=false,x0=0,s0=0,moved=false;
st.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0||st.scrollWidth<=st.clientWidth+2)return;down=true;moved=false;x0=e.clientX;s0=st.scrollLeft});
W.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-x0;if(!moved&&Math.abs(dx)>6){moved=true;st.classList.add('is-drag')}if(moved)st.scrollLeft=s0-dx});
W.addEventListener('pointerup',function(){if(!down)return;down=false;st.classList.remove('is-drag')});
st.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
st.addEventListener('dragstart',function(e){e.preventDefault()})});
var lb=d.querySelector('[data-lightbox]');
if(lb){var stage=lb.querySelector('[data-lb-stage]'),lc=lb.querySelector('[data-lb-cap]'),lk=lb.querySelector('[data-lb-cur]'),lt=lb.querySelector('[data-lb-tot]'),lh=lb.querySelector('[data-lb-title]'),list=[],k=0,back=null,tid=0;
var big=function(im){var s=im.getAttribute('srcset');if(s){var p=s.split(',');return p[p.length-1].trim().split(/\\s+/)[0]}return (im.currentSrc||im.src).replace(/([?&])w=\\d+/,'$1w=1920')};
var show=function(m,dir){var L=list.length;if(!L)return;k=(m+L)%L;var src=list[k],im=d.createElement('img');im.alt=src.alt;im.decoding='async';im.src=big(src);im.className=dir<0?'from-l':dir>0?'from-r':'is-fade';q('img',stage).forEach(function(o){o.classList.remove('is-in');o.classList.add('is-out');setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o)},reduce?0:1000)});stage.appendChild(im);void im.offsetWidth;im.classList.add('is-in');lc.textContent=src.alt;lk.textContent=two(k+1)};
var open=function(sec,m,btn){list=q('[data-lb] img',sec);if(!list.length)return;back=btn;var h=sec.querySelector('h2');lh.textContent=h?h.textContent.replace(/\\s+/g,' ').trim():'';lt.textContent=two(list.length);lb.classList.toggle('is-single',list.length<2);clearTimeout(tid);lb.hidden=false;lbOpen=true;d.documentElement.style.overflow='hidden';void lb.offsetWidth;lb.classList.add('is-open');show(m,0);var x=lb.querySelector('[data-lb-close]');if(x)x.focus()};
var close=function(){if(!lbOpen)return;lbOpen=false;lb.classList.remove('is-open');d.documentElement.style.overflow='';tid=setTimeout(function(){lb.hidden=true;stage.innerHTML=''},reduce?0:450);if(back)back.focus()};
q('[data-lb]').forEach(function(b){b.addEventListener('click',function(){open(b.closest('section'),+b.getAttribute('data-lb'),b)})});
q('[data-lb-close]',lb).forEach(function(b){b.addEventListener('click',close)});q('[data-lb-prev]',lb).forEach(function(b){b.addEventListener('click',function(){show(k-1,-1)})});q('[data-lb-next]',lb).forEach(function(b){b.addEventListener('click',function(){show(k+1,1)})});
lb.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowRight'){show(k+1,1)}else if(e.key==='ArrowLeft'){show(k-1,-1)}else if(e.key==='Tab'){var f=q('button',lb).filter(function(x){return x.offsetParent!==null&&getComputedStyle(x).visibility!=='hidden'});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
var lx=null,ly=0;stage.addEventListener('pointerdown',function(e){lx=e.clientX;ly=e.clientY});stage.addEventListener('pointerup',function(e){if(lx===null)return;var dx=e.clientX-lx,dy=e.clientY-ly;lx=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.2)show(k+(dx<0?1:-1),dx<0?1:-1)});stage.addEventListener('pointercancel',function(){lx=null})}
q('[data-panels]').forEach(function(ul){var ps=q('.lm-panel',ul);var on=function(p){ps.forEach(function(x){x.classList.toggle('is-on',x===p)})};ps.forEach(function(p){p.addEventListener('mouseenter',function(){on(p)});p.addEventListener('focusin',function(){on(p)});p.addEventListener('click',function(){on(p)})})});
q('[data-pick-for]').forEach(function(g){var sec=g.closest('section'),sel=sec&&sec.querySelector('select[name="service"]'),bs=q('button',g);bs.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';bs.forEach(function(x){x.setAttribute('aria-pressed',x===b&&on?'true':'false')});if(sel){sel.value=on?b.getAttribute('data-pick'):'';sel.dispatchEvent(new Event('change',{bubbles:true}))}})});if(sel)sel.addEventListener('change',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-pick')===sel.value?'true':'false')})})});
var stm=reduce?[]:q('[data-words]').map(function(el){el.classList.add('is-live');return{el:el,w:q('.lm-w',el),n:0}});
var raf=0;var frame=function(){raf=0;var vh=W.innerHeight;stm.forEach(function(s){var r=s.el.getBoundingClientRect(),p=(vh*.92-r.top)/(vh*.5+r.height*.6);p=Math.max(0,Math.min(1,p));var m=Math.max(s.n,Math.round(p*s.w.length));if(m!==s.n){s.n=m;s.w.forEach(function(w,j){w.classList.toggle('is-lit',j<m)})}})};
if(stm.length){frame();W.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(frame)},{passive:true});W.addEventListener('resize',frame)}
})();`;

/** Fixed interface words in the site's language (the rest comes from the kit's strings). */
const WORDS: Record<string, { index: string; series: string; images: string; image: string; prev: string; next: string; pause: string; play: string; show: string; open: string; viewer: string; what: string; ask: string }> = {
  nl: { index: "Index", series: "Serie", images: "beelden", image: "beeld", prev: "Vorige", next: "Volgende", pause: "Diavoorstelling pauzeren", play: "Diavoorstelling afspelen", show: "Diavoorstelling", open: "Bekijk foto", viewer: "Fotoweergave", what: "Waar gaat het om?", ask: "Aanvragen" },
  en: { index: "Index", series: "Series", images: "images", image: "image", prev: "Previous", next: "Next", pause: "Pause slideshow", play: "Play slideshow", show: "Slideshow", open: "View photo", viewer: "Photo viewer", what: "What is it for?", ask: "Enquire" },
  de: { index: "Index", series: "Serie", images: "Bilder", image: "Bild", prev: "Zurück", next: "Weiter", pause: "Diashow anhalten", play: "Diashow abspielen", show: "Diashow", open: "Foto ansehen", viewer: "Fotoansicht", what: "Worum geht es?", ask: "Anfragen" },
  fr: { index: "Index", series: "Série", images: "images", image: "image", prev: "Précédent", next: "Suivant", pause: "Mettre le diaporama en pause", play: "Lancer le diaporama", show: "Diaporama", open: "Voir la photo", viewer: "Visionneuse", what: "De quoi s’agit-il ?", ask: "Demander" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;
const two = (n: number) => String(n).padStart(2, "0");
const plain = (s: string) => s.replace(/\*/g, "");

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);
const Back = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M21 12H4M10 6l-6 6 6 6" />
  </svg>
);
const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);
const Vf = () => <span className="lm-vf" aria-hidden="true" />;

function Head({ kicker, title, intro, id, wide }: HeadProps & { wide?: boolean }) {
  return (
    <header className={`lm-head${wide ? " is-wide" : ""}`}>
      {kicker ? (
        <p className="lm-kick lm-cap" data-rv>
          <span>{kicker}</span>
        </p>
      ) : null}
      <h2 id={id} className={long(title)} data-rv>
        <span>{em(title)}</span>
      </h2>
      {intro ? <p data-rv>{intro}</p> : null}
    </header>
  );
}

const NAV_TYPES = ["about", "gallery", "services", "packages", "team", "menu", "process", "faq", "hours", "booking", "contact"];

/** The index: every chapter worth a place, with the photograph that previews it (when there is one). */
function indexOf(c: Ctx) {
  const all = c.spec.sections.filter((s) => NAV_TYPES.includes(s.type) && !(s.type === "gallery" && !s.images.some((r) => c.photo(r))));
  const act = [...all].reverse().find((s) => s.type === "booking" || s.type === "contact");
  const list = all.length > 8 ? [...all.filter((s) => s !== act).slice(0, act ? 7 : 8), ...(act ? [act] : [])] : all;
  return list.map((s) => {
    const t = plain(s.title);
    const label = t.length <= 24 ? t : c.t.kick[s.type] || t;
    const ref = s.type === "about" ? s.image : s.type === "gallery" ? s.images.find((r) => c.photo(r)) : s.type === "services" ? "art:svc0" : s.type === "team" ? s.members[0]?.image : undefined;
    return { id: s.id, label, pic: ref ? c.photo(ref) : null };
  });
}

/** Where a "request" link may point: the booking or contact section, when the page has one. */
const askHref = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact");
  return s ? `#${s.id}` : null;
};

function Header(c: Ctx) {
  const b = c.spec.business;
  const w = words(c);
  const items = indexOf(c);
  const cta = c.spec.hero.primaryCta;
  const pics = items.some((x) => x.pic);
  const first = items.findIndex((x) => x.pic);
  return (
    <>
      <header className={`lm-hdr hdr${c.hasPhotos ? " is-over" : ""}`}>
        <a href="#top" className="lm-logo" aria-label={c.name}>
          {c.name}
        </a>
        <p className="lm-where" aria-hidden="true">
          <i data-where-n />
          <span data-where>{b.city ? `${c.spec.hero.eyebrow || c.name} — ${b.city}` : c.spec.hero.eyebrow || c.name}</span>
        </p>
        <button type="button" className="lm-ibtn menu-btn" aria-expanded="false" aria-controls="lm-index">
          <span data-label data-open={w.index} data-close={c.t.close}>
            {w.index}
          </span>
          <i aria-hidden="true" />
        </button>
      </header>
      <div id="lm-index" className="lm-ov" data-nav inert>
        <div className={`lm-ov-in${pics ? " has-pics" : ""}`}>
          <p className="lm-ov-top lm-cap">
            <span>{w.index}</span>
            <span>{two(items.length)}</span>
          </p>
          <nav aria-label={w.index} className={`lm-ov-nav${items.length > 6 ? " is-many" : ""}`}>
            {items.map((n, k) => (
              <a key={n.id} href={`#${n.id}`} style={i(k)}>
                <i>{two(k + 1)}</i>
                <span>
                  <b>{n.label}</b>
                </span>
              </a>
            ))}
          </nav>
          {pics ? (
            <div className="lm-ov-pics" aria-hidden="true">
              <Vf />
              {items.map((n, k) =>
                n.pic ? (
                  <figure key={n.id} data-k={k} className={k === first ? "is-on" : undefined}>
                    <Pic p={n.pic} sizes="(min-width: 1000px) 30vw, 1px" />
                  </figure>
                ) : null,
              )}
            </div>
          ) : null}
          <div className="lm-ov-foot">
            <div className="lm-cap">
              <NowBadge c={c} className="lm-now" />
              {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
              {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
              {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
            </div>
            <a href={cta.href} className="btn lm-fill">
              {cta.label} <Arrow />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

/** The photographs of the opening: the hero's own, then the unused extras, then the first of each series. */
function slidesOf(c: Ctx): Photo[] {
  const out: Photo[] = [];
  const seen = new Set<string>();
  const add = (p: Photo | null) => {
    if (p && !seen.has(p.src) && out.length < 6) {
      seen.add(p.src);
      out.push(p);
    }
  };
  add(c.photo(c.spec.hero.image));
  while (out.length < 6) {
    const p = c.spare();
    if (!p) break;
    add(p);
  }
  const sets = c.spec.sections.flatMap((s) => (s.type === "gallery" ? [s.images] : s.type === "showcase" ? [[s.image]] : []));
  for (let r = 0; r < 9 && out.length < 6; r++) for (const set of sets) if (set[r]) add(c.photo(set[r]));
  for (const s of c.spec.sections) if (s.type === "about") add(c.photo(s.image));
  return out;
}

function Lines({ text, parts }: { text: string; parts: number }) {
  const { lines } = splitLines(text, parts);
  return (
    <>
      {lines.map((l, n) => (
        <span key={n} className="lm-ln" style={i(n)}>
          <span>{l}</span>
        </span>
      ))}
    </>
  );
}

function Facts({ c }: { c: Ctx }) {
  const facts = heroFacts(c);
  if (!facts.length) return null;
  return (
    <dl className="lm-colo-dl">
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="lm-cap">{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const b = c.spec.business;
  const w = words(c);
  const slides = slidesOf(c);
  const text = plain(hero.headline);
  const size = text.length > 52 ? "is-s" : text.length > 26 ? "is-m" : undefined;
  const parts = text.length > 56 ? 4 : text.length > 26 ? 3 : 2;
  const eyebrow = (
    <p className="lm-eyebrow lm-cap">
      <span>{[hero.eyebrow, b.city && !hero.eyebrow.toLowerCase().includes(b.city.toLowerCase()) ? b.city : ""].filter(Boolean).join(" — ")}</span>
      <NowBadge c={c} className="lm-now" />
    </p>
  );
  const ctas = (
    <div className="lm-ctas">
      <Btn c={c} href={hero.primaryCta.href}>
        {hero.primaryCta.label} <Arrow />
      </Btn>
      {hero.secondaryCta ? (
        <Btn c={c} href={hero.secondaryCta.href} variant="text">
          {hero.secondaryCta.label}
        </Btn>
      ) : null}
    </div>
  );
  if (!slides.length) {
    return (
      <section className="lm-hero is-type">
        <div className="lm-wrap">
          <div className="lm-type">
            <Vf />
            {eyebrow}
            <h1 className={size}>
              <Lines text={hero.headline} parts={parts} />
            </h1>
            <div className="lm-type-foot">
              <div className="lm-hero-copy">
                <p className="lm-lede">{hero.subheadline}</p>
                {ctas}
              </div>
              <Facts c={c} />
            </div>
          </div>
        </div>
      </section>
    );
  }
  const many = slides.length > 1;
  return (
    <>
      <section className="lm-hero" data-show aria-roledescription={many ? "carousel" : undefined} aria-label={many ? w.show : undefined}>
        <div className="lm-slides">
          {slides.map((p, k) => (
            <figure key={p.src} className={`lm-slide${k === 0 ? " is-on is-first" : ""}`} data-slide aria-hidden={k === 0 ? undefined : true}>
              <Pic p={p} eager={k === 0} sizes="100vw" />
            </figure>
          ))}
        </div>
        <div className="lm-wrap lm-hero-in">
          <div className="lm-hero-copy">
            {eyebrow}
            <h1 className={size}>
              <Lines text={hero.headline} parts={parts} />
            </h1>
            <p className="lm-lede">{hero.subheadline}</p>
            {ctas}
          </div>
          {many ? (
            <div className="lm-ctrl">
              <div className="lm-ctrl-row">
                <p className="lm-count" aria-live="polite">
                  <b data-cur>01</b>
                  <span>/ {two(slides.length)}</span>
                </p>
                <div className="lm-arrows">
                  <button type="button" data-prev aria-label={w.prev}>
                    <Back />
                  </button>
                  <button type="button" className="lm-pp" data-pause aria-label={w.pause} data-stop={w.pause} data-play={w.play}>
                    <svg className="is-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 6h2v12H8zM14 6h2v12h-2z" />
                    </svg>
                    <svg className="is-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.5v13l10-6.5z" />
                    </svg>
                  </button>
                  <button type="button" data-next aria-label={w.next}>
                    <Arrow />
                  </button>
                </div>
              </div>
              <p className="lm-capline" data-cap>
                {slides[0].alt}
              </p>
              <span className="lm-prog" aria-hidden="true">
                <i />
              </span>
            </div>
          ) : null}
        </div>
      </section>
      {heroFacts(c).length ? (
        <div className="lm-colo">
          <div className="lm-wrap">
            <Facts c={c} />
          </div>
        </div>
      ) : null}
    </>
  );
}

function Lightbox({ c }: { c: Ctx }) {
  const w = words(c);
  return (
    <div className="lm-lb" data-lightbox role="dialog" aria-modal="true" aria-label={w.viewer} hidden>
      <div className="lm-lb-top">
        <p className="lm-cap" data-lb-title />
        <p className="lm-lb-count">
          <b data-lb-cur>01</b> / <span data-lb-tot>01</span>
        </p>
        <button type="button" data-lb-close aria-label={c.t.close}>
          <Cross />
        </button>
      </div>
      <div className="lm-lb-stage" data-lb-stage />
      <div className="lm-lb-foot">
        <button type="button" data-lb-prev aria-label={w.prev}>
          <Back />
        </button>
        <p data-lb-cap />
        <button type="button" data-lb-next aria-label={w.next}>
          <Arrow />
        </button>
      </div>
    </div>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const items = indexOf(c);
  const hasSeries = c.spec.sections.some((s) => s.type === "gallery" && s.images.some((r) => c.photo(r)));
  return (
    <>
      <footer className="lm-foot">
        <div className="lm-wrap">
          <div className="lm-foot-top">
            <p className="lm-cap" data-rv>
              {b.tagline || c.spec.hero.eyebrow}
            </p>
            <a href={cta.href} className="lm-foot-cta" data-rv>
              <span>{cta.label}</span>
              <Arrow />
            </a>
          </div>
          <div className="lm-foot-grid">
            <div>
              <h3>{words(c).index}</h3>
              <nav aria-label={words(c).index} data-nav>
                {items.map((n) => (
                  <a key={n.id} href={`#${n.id}`}>
                    {n.label}
                  </a>
                ))}
              </nav>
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
            {c.spec.footer.blurb ? (
              <div>
                <h3>{c.name}</h3>
                <span>{c.spec.footer.blurb}</span>
              </div>
            ) : null}
          </div>
          <p className="lm-foot-name" aria-hidden="true" style={{ ["--n" as string]: Math.max(6, c.name.length) }}>
            {c.name}
          </p>
          <Legal c={c} className="lm-legal" />
        </div>
      </footer>
      {hasSeries ? <Lightbox c={c} /> : null}
    </>
  );
}

/** A heading set word by word, so the statement can be read in as the page scrolls. */
function Words({ text }: { text: string }) {
  const out: ReactNode[] = [];
  text.split(/\*([^*]+)\*/).forEach((chunk, n) => {
    const ws = chunk.split(/\s+/).filter(Boolean);
    const set = ws.map((x, k) => (
      <span key={k}>
        <span className="lm-w">{x}</span>{" "}
      </span>
    ));
    out.push(n % 2 ? <em key={n}>{set}</em> : <span key={n}>{set}</span>);
  });
  return <>{out}</>;
}

export const lumiere: Family = {
  key: "lumiere",
  root: "d-lumiere",
  fonts: ["Syne", "Mulish"],
  themeColor: "#f2f0eb",
  accent: "#1e3f94",
  onAccent: "#faf9f6",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "lm-wrap", eyebrow: "lm-cap", btn: "lm-fill", btnAlt: "lm-line", btnText: "lm-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    about: (s, c) => {
      const p = c.photo(s.image);
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="lm-sec" id={s.id}>
          <div className={`lm-wrap lm-about${p ? " has-pic" : ""}`}>
            {p ? (
              <figure className="lm-about-pic">
                <div data-rv data-px>
                  <Pic p={p} sizes="(min-width: 1000px) 40vw, 100vw" />
                </div>
                <figcaption className="lm-figcap">
                  <i>Fig.</i>
                  <span>{p.alt}</span>
                </figcaption>
              </figure>
            ) : (
              <Head kicker={c.t.kick.about} title={s.title} />
            )}
            <div className="lm-about-copy">
              {p ? <Head kicker={c.t.kick.about} title={s.title} /> : null}
              <p className="lm-lead" data-rv>
                {first}
              </p>
              {rest.map((x, n) => (
                <p key={n} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="lm-specs" data-rv>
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
    gallery: (s, c, n) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      const w = words(c);
      const series = c.spec.sections.filter((x) => x.type === "gallery" && x.images.some((r) => c.photo(r)));
      const k = c.spec.sections.slice(0, n).filter((x) => series.includes(x)).length;
      const strip = `${s.id}-strip`;
      return (
        <section className={`lm-series${k % 2 ? " is-alt" : ""}`} id={s.id}>
          <div className="lm-wrap lm-series-top">
            <Head kicker={series.length > 1 ? `${w.series} ${two(k + 1)} / ${two(series.length)}` : c.t.kick.gallery} title={s.title} />
            <div className="lm-series-meta">
              <span className="lm-cap">
                <b>{two(pics.length)}</b> {pics.length === 1 ? w.image : w.images}
              </span>
              {pics.length > 1 ? (
                <span className="lm-scroll">
                  <button type="button" data-scroll="prev" aria-controls={strip} aria-label={w.prev}>
                    <Back />
                  </button>
                  <button type="button" data-scroll="next" aria-controls={strip} aria-label={w.next}>
                    <Arrow />
                  </button>
                </span>
              ) : null}
            </div>
          </div>
          <div className={`lm-strip${pics.length === 1 ? " is-one" : ""}`} id={strip} data-strip>
            {pics.map((p, m) => (
              <figure key={m} className="lm-shot" data-rv style={i(m % 4)}>
                <button type="button" data-lb={m} aria-label={`${w.open} ${m + 1}: ${p.alt}`}>
                  <Pic p={p} sizes="(min-width: 900px) 46vw, 100vw" />
                  <Vf />
                </button>
                <figcaption>
                  <i>{two(m + 1)}</i>
                  <span>{p.alt}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="lm-wrap">
            <span className="lm-strip-bar" aria-hidden="true">
              <i />
            </span>
          </div>
        </section>
      );
    },
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`lm-show${p ? "" : " is-plain"}`} id={s.id}>
          {p ? (
            <div className="lm-show-media" data-px>
              <Pic p={p} sizes="100vw" />
            </div>
          ) : null}
          <div className="lm-wrap lm-show-in">
            <p className="lm-cap" data-rv>
              {c.t.kick.showcase}
            </p>
            <h2 data-rv>{em(s.title)}</h2>
            {s.body ? <p data-rv>{s.body}</p> : null}
            {s.cta ? (
              <p data-rv>
                <Btn c={c} href={s.cta.href} variant="alt">
                  {s.cta.label} <Arrow />
                </Btn>
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    services: (s, c) => {
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const ask = askHref(c);
      const w = words(c);
      const meta = (it: (typeof s.items)[number]) => (it.duration || it.price ? <p className="lm-meta lm-cap">{[it.duration, it.price].filter(Boolean).join(" · ")}</p> : null);
      if (s.items.length <= 5 && s.items.length > 1 && pics.some(Boolean)) {
        return (
          <section className="lm-sec" id={s.id}>
            <div className="lm-wrap">
              <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} wide />
              <ul className="lm-panels" data-panels>
                {s.items.map((it, n) => (
                  <li key={n} className={`lm-panel${pics[n] ? " has-pic" : ""}${n === 0 ? " is-on" : ""}`} tabIndex={ask ? undefined : 0} data-rv style={i(n)}>
                    {pics[n] ? (
                      <figure className="lm-panel-pic">
                        <Pic p={pics[n]!} sizes="(min-width: 1000px) 50vw, 100vw" />
                      </figure>
                    ) : null}
                    <div className="lm-panel-in">
                      <span className="lm-panel-n">{two(n + 1)}</span>
                      <h3>{it.title}</h3>
                      <div className="lm-panel-more">
                        <div>
                          <p>{it.description}</p>
                          {meta(it)}
                          {ask ? (
                            <a href={ask} className="lm-text">
                              {w.ask} <Arrow />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      }
      return (
        <section className="lm-sec" id={s.id}>
          <div className="lm-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} wide />
            <ol className="lm-list">
              {s.items.map((it, n) => (
                <li key={n} data-rv style={i(n % 4)}>
                  <small>{two(n + 1)}</small>
                  <h3>{it.title}</h3>
                  <p>{it.description}</p>
                  {meta(it) ?? <span />}
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    },
    packages: (s, c) => {
      const ask = askHref(c);
      return (
        <section className="lm-sec" id={s.id}>
          <div className="lm-wrap">
            <Head kicker={c.t.kick.packages} title={s.title} intro={s.intro} wide />
            <div className="lm-rates">
              {s.items.map((it, n) => (
                <article key={n} className={`lm-rate${it.featured ? " is-featured" : ""}`} data-rv style={i(n % 3)}>
                  <p className="lm-rate-top lm-cap">
                    <small>{two(n + 1)}</small>
                    {it.featured ? <span className="lm-rate-tag">{c.t.popular}</span> : null}
                  </p>
                  <h3>{it.name}</h3>
                  <p className="lm-rate-price">
                    {it.price ? (
                      <>
                        <b>{it.price}</b>
                        {it.unit ? <span>{it.unit}</span> : null}
                      </>
                    ) : (
                      <b className="is-ask">{c.t.onRequest}</b>
                    )}
                  </p>
                  <div>
                    {it.description ? <p style={{ color: "var(--dim)", marginBottom: 18 }}>{it.description}</p> : null}
                    {it.features.length ? (
                      <ul>
                        {it.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                  {ask ? (
                    <a href={ask} className="lm-text">
                      {words(c).ask} <Arrow />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
            {s.note ? (
              <p className="lm-fine" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    process: (s, c) => (
      <section className="lm-sec" id={s.id}>
        <div className="lm-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} wide />
          <ol className="lm-steps">
            {s.steps.map((st, n) => (
              <li key={n} className="lm-step" data-rv style={i(n % 4)}>
                <b aria-hidden="true">{two(n + 1)}</b>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    statement: (s) => (
      <section className="lm-sec lm-stmt" id={s.id}>
        <div className="lm-wrap">
          <h2 data-words>
            <Words text={s.title} />
          </h2>
          {s.note ? (
            <p className="lm-cap" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    faq: (s, c) => (
      <section className="lm-sec" id={s.id}>
        <div className="lm-wrap lm-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="lm-acc" data-acc>
            {s.items.map((it, n) => (
              <details key={n} data-rv style={i(n % 4)}>
                <summary>
                  <span>{it.q}</span>
                  <i className="lm-plus" aria-hidden="true" />
                </summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    ),
    booking: (s, c) => {
      const pick = (s.kind === "appointment" || s.kind === "quote") && s.options.length > 1;
      const hours = !c.spec.sections.some((x) => x.type === "hours");
      const b = c.spec.business;
      return (
        <section className="lm-sec lm-dark" id={s.id}>
          <div className="lm-wrap lm-book">
            <div className="lm-book-copy">
              <Head kicker={c.t.kick.booking} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {pick ? (
                <fieldset className="lm-pick" data-pick-for data-rv>
                  <legend className="lm-cap">{words(c).what}</legend>
                  <div>
                    {s.options.map((o) => (
                      <button key={o} type="button" aria-pressed="false" data-pick={o}>
                        {o}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              {hours ? <Hours c={c} /> : null}
              {b.phone || b.email ? (
                <div className="lm-big" data-rv>
                  {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
                  {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
                </div>
              ) : null}
            </div>
            <div className="lm-card" data-rv>
              <Vf />
              <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />
            </div>
          </div>
        </section>
      );
    },
    contact: (s, c) => {
      const b = c.spec.business;
      const hours = !c.spec.sections.some((x) => x.type === "hours" || x.type === "booking");
      return (
        <section className="lm-sec" id={s.id}>
          <div className="lm-wrap lm-contact">
            <div className="lm-contact-copy">
              <Head kicker={c.t.kick.contact} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {b.email || b.phone ? (
                <div className="lm-big" data-rv>
                  {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
                  {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
                </div>
              ) : null}
              {b.address || b.city || b.mapsUrl ? (
                <p className="lm-where-line" data-rv>
                  {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
                  {b.mapsUrl ? (
                    <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="lm-text">
                      {c.t.route} <Arrow />
                    </a>
                  ) : null}
                </p>
              ) : null}
              {hours ? <Hours c={c} /> : null}
            </div>
            {s.showForm ? (
              <div className="lm-card" data-rv>
                <Vf />
                <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    cta: (s, c) => (
      <section className="lm-sec lm-cta" id={s.id}>
        <div className="lm-wrap">
          <div className="lm-cta-in" data-rv>
            <Vf />
            <h2>{em(s.title)}</h2>
            {s.body ? <p>{s.body}</p> : null}
            <Btn c={c} href={s.cta.href}>
              {s.cta.label} <Arrow />
            </Btn>
          </div>
        </div>
      </section>
    ),
  },
};
