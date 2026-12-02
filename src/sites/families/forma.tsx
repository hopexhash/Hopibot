import type { ReactNode } from "react";
import { Btn, css, DemoForm, em, heroFacts, Hours, i, Icon, Legal, long, offerWords, Pic, splitLines, tel, type Ctx, type Family, type HeadProps, type Photo, Initial } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Forma: an original template (no portfolio demo) for construction and renovation companies.
 * Industrial and site-ready: poured concrete (a texture made in CSS only), black and safety
 * orange, heavy condensed capitals (Oswald), a sober grotesk for reading (IBM Plex Sans) and a
 * technical mono (IBM Plex Mono) for every measurement-like detail: indices, labels, captions.
 * The measuring tape is the motif: a ruler runs along the opening photograph, a tape under the
 * solid black navigation bar fills orange as you read down the page, dimension lines frame the
 * headline and the photographs, and the process is a ruler that fills as you scroll.
 * Signature parts: a huge stacked headline over full-width project photography, a services
 * list that swaps the project photograph as you point at a line, a large before/after
 * comparison with a draggable divider (keyboard accessible), a construction-site board for the
 * opening hours, and a quotation request that walks through four steps (type of work, size,
 * timing, details) and writes the answers into the request form.
 */

const CSS = `
.d-forma{--k:#0e0e0e;--k2:#171717;--k3:#262625;--conc:#d5d2cc;--conc2:#e4e2dd;--conc3:#c3bfb8;--or:#ff5a1f;--or2:#ff7a45;--ord:#9a3108;--white:#ffffff;--dim:#4f4d48;--dimk:#a9a6a0;--line:rgba(14,14,14,.2);--linek:rgba(255,255,255,.16);--pad:clamp(16px,4vw,56px);--disp:"Oswald","Arial Narrow",Impact,sans-serif;--body:"IBM Plex Sans",system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;--out:cubic-bezier(.16,1,.3,1);--heavy:cubic-bezier(.76,0,.24,1);--hh:64px;
--tex:radial-gradient(circle at 30% 40%,rgba(14,14,14,.09) 0 .7px,transparent 1.3px) 0 0/7px 9px,radial-gradient(circle at 60% 70%,rgba(255,255,255,.5) 0 .8px,transparent 1.4px) 0 0/11px 13px,radial-gradient(circle at 50% 50%,rgba(14,14,14,.07) 0 1.1px,transparent 1.8px) 3px 5px/23px 19px,radial-gradient(circle at 50% 50%,rgba(14,14,14,.05) 0 2px,transparent 3px) 9px 2px/61px 53px,linear-gradient(180deg,transparent 0 96%,rgba(14,14,14,.035) 96% 100%) 0 0/100% 260px,radial-gradient(120% 80% at 15% 10%,rgba(255,255,255,.28),transparent 60%),radial-gradient(90% 70% at 90% 100%,rgba(14,14,14,.06),transparent 60%);
--texk:radial-gradient(circle at 30% 40%,rgba(255,255,255,.05) 0 .7px,transparent 1.3px) 0 0/7px 9px,radial-gradient(circle at 60% 70%,rgba(255,255,255,.035) 0 .9px,transparent 1.5px) 0 0/13px 11px,radial-gradient(circle at 50% 50%,rgba(0,0,0,.5) 0 1.2px,transparent 1.9px) 3px 5px/23px 19px,radial-gradient(120% 80% at 85% 0%,rgba(255,255,255,.045),transparent 60%);
--fg:var(--k);--fg2:var(--dim);--ln:var(--line);--acc-t:var(--ord);
--z-bg2:var(--conc2);--z-ink:var(--k);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--ord);--z-on-accent:var(--k);--z-display:var(--disp);--z-display-weight:600;--z-radius:0px;--z-field-radius:0px;--z-ico-radius:0px;--z-sec:clamp(80px,10vw,150px);--z-h3:clamp(24px,2.1vw,32px);--z-statement:clamp(36px,5vw,80px);
position:relative;overflow-x:clip;background:var(--tex),var(--conc);color:var(--fg);font-family:var(--body);font-size:clamp(16px,1.05vw,17.5px);line-height:1.6}
.d-forma ::selection{background:var(--or);color:var(--k)}
.d-forma [hidden]{display:none!important}
.d-forma section[id]{scroll-margin-top:80px}
.d-forma h1,.d-forma h2,.d-forma h3{font-family:var(--disp);font-weight:600;line-height:.92;letter-spacing:-.005em;text-transform:uppercase;overflow-wrap:break-word;text-wrap:balance;color:var(--fg)}
.d-forma h1 em,.d-forma h2 em,.d-forma h3 em{font-style:normal;color:var(--acc-t)}
.d-forma h2{font-size:clamp(46px,7vw,118px)}
.d-forma h2.is-long{font-size:clamp(36px,4.6vw,76px)}
.d-forma h3{font-size:var(--z-h3);line-height:1}
.d-forma a{color:inherit;text-decoration:none}
.d-forma :focus-visible{outline:3px solid var(--or);outline-offset:3px}
.d-forma .is-dark{--fg:#fff;--fg2:var(--dimk);--ln:var(--linek);--acc-t:var(--or);--z-ink:#fff;--z-dim:var(--dimk);--z-line:var(--linek);--z-accent:var(--or);--z-bg2:var(--k2);background:var(--texk),var(--k);color:var(--fg)}
.d-forma .is-orange{--fg:var(--k);--fg2:var(--k);--ln:rgba(14,14,14,.3);--acc-t:#fff;background:var(--or);color:var(--k)}
.d-forma .fm-wrap{position:relative;width:min(100%,1480px);margin-inline:auto;padding-inline:var(--pad)}
.d-forma .fm-mono{font-family:var(--mono);font-size:12.5px;font-weight:500;letter-spacing:.08em;text-transform:uppercase}
.d-forma .fm-kick{display:inline-flex;align-items:center;gap:12px;font-family:var(--mono);font-size:12.5px;font-weight:500;line-height:1.3;letter-spacing:.1em;text-transform:uppercase;color:var(--fg)}
.d-forma .fm-kick b{display:inline-grid;place-items:center;min-width:34px;height:24px;padding:0 6px;background:var(--fg);color:var(--conc);font-weight:500}
.d-forma .is-dark .fm-kick b{background:var(--or);color:var(--k)}
.d-forma .is-orange .fm-kick b{background:var(--k);color:var(--or)}
.d-forma .fm-kick:not(:has(b))::before{content:"";width:12px;height:12px;background:var(--or)}
.d-forma .btn{position:relative;display:inline-flex;align-items:stretch;min-height:56px;font-family:var(--disp);font-size:17px;font-weight:600;line-height:1.1;letter-spacing:.05em;text-transform:uppercase;text-align:left;isolation:isolate;overflow:hidden;cursor:pointer;transition:color .35s var(--out)}
.d-forma .btn>span,.d-forma .btn{gap:0}
.d-forma .fm-fill{background:var(--or);color:var(--k);border:0}
.d-forma .fm-fill,.d-forma .fm-alt{padding:0 24px;align-items:center;gap:14px}
.d-forma .fm-fill::before,.d-forma .fm-alt::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--k);transform:scaleX(0);transform-origin:0 50%;transition:transform .45s var(--heavy)}
.d-forma .fm-fill:hover{color:var(--or)}
.d-forma .fm-fill:hover::before,.d-forma .fm-alt:hover::before{transform:scaleX(1)}
.d-forma .is-dark .fm-fill::before,.d-forma .fm-hero .fm-fill::before,.d-forma .fm-hdr .fm-fill::before{background:#fff}
.d-forma .is-dark .fm-fill:hover,.d-forma .fm-hero .fm-fill:hover,.d-forma .fm-hdr .fm-fill:hover{color:var(--k)}
.d-forma .fm-alt{border:2px solid currentColor;color:var(--fg);background:transparent}
.d-forma .fm-alt:hover{color:var(--conc)}
.d-forma .is-dark .fm-alt::before,.d-forma .fm-hero .fm-alt::before{background:#fff}
.d-forma .is-dark .fm-alt:hover,.d-forma .fm-hero .fm-alt:hover{color:var(--k)}
.d-forma .btn svg{flex:none;width:20px;height:20px;transition:transform .45s var(--out)}
.d-forma .btn:hover svg{transform:translateX(5px)}
.d-forma .fm-text{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-family:var(--mono);font-size:13px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--fg);border-bottom:2px solid var(--or);transition:gap .35s var(--out)}
.d-forma .fm-text:hover{gap:16px}
.d-forma .fm-hdr{position:sticky;top:0;z-index:60;background:var(--k);color:#fff}
.d-forma .fm-bar{display:flex;align-items:stretch;height:var(--hh)}
.d-forma .fm-logo{display:flex;align-items:center;gap:14px;min-width:0;margin-right:auto;padding:0 18px 0 var(--pad)}
.d-forma .fm-logo i{display:grid;flex:none;place-items:center;width:40px;height:40px;background:var(--or);color:var(--k);font-family:var(--disp);font-size:24px;font-style:normal;font-weight:700;line-height:1;text-transform:uppercase}
.d-forma .fm-logo span{overflow:hidden;font-family:var(--disp);font-size:21px;font-weight:600;line-height:1.05;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;text-overflow:ellipsis}
.d-forma .fm-links{display:none;align-items:stretch}
.d-forma .fm-links a{position:relative;display:flex;align-items:center;gap:8px;padding:0 clamp(12px,1.3vw,20px);border-left:1px solid var(--linek);font-family:var(--mono);font-size:12.5px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:#e9e7e2;transition:background-color .25s,color .25s}
.d-forma .fm-links a small{font-size:11px;color:var(--or)}
.d-forma .fm-links a:hover{background:var(--k3);color:#fff}
.d-forma .fm-offer{display:flex;align-items:center;gap:12px;padding:0 clamp(16px,2vw,30px);background:var(--or);color:var(--k);font-family:var(--disp);font-size:18px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;transition:background-color .25s}
.d-forma .fm-offer svg{width:20px;height:20px;transition:transform .4s var(--out)}
.d-forma .fm-offer:hover{background:#fff}
.d-forma .fm-offer:hover svg{transform:translateX(4px)}
.d-forma .fm-burger{display:flex;flex:none;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:var(--hh);padding:0;border:0;border-left:1px solid var(--linek);background:var(--k);color:#fff;cursor:pointer}
.d-forma .fm-burger i{display:grid;gap:6px;width:24px}
.d-forma .fm-burger i::before,.d-forma .fm-burger i::after{content:"";height:2px;background:currentColor;transition:transform .4s var(--out)}
.d-forma .fm-burger span{font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase}
.d-forma.menu-open .fm-burger i::before{transform:translateY(4px) rotate(45deg)}
.d-forma.menu-open .fm-burger i::after{transform:translateY(-4px) rotate(-45deg)}
@media (min-width:1100px){.d-forma .fm-links{display:flex}.d-forma .fm-burger{display:none}.d-forma .fm-offer{padding:0 34px}}
.d-forma .fm-tape{position:relative;height:12px;overflow:hidden;background:repeating-linear-gradient(90deg,rgba(14,14,14,.55) 0 1px,transparent 1px 8px) 0 100%/100% 5px no-repeat,repeating-linear-gradient(90deg,rgba(14,14,14,.75) 0 1px,transparent 1px 40px) 0 100%/100% 9px no-repeat,#e9e7e2;border-bottom:1px solid var(--k)}
.d-forma .fm-tape i{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(14,14,14,.6) 0 1px,transparent 1px 8px) 0 100%/100% 5px no-repeat,repeating-linear-gradient(90deg,var(--k) 0 1px,transparent 1px 40px) 0 100%/100% 9px no-repeat,var(--or);transform:scaleX(var(--sp,0));transform-origin:0 50%}
.d-forma .fm-menu{position:fixed;inset:0;z-index:55;display:grid;grid-template-rows:1fr auto;gap:24px;padding:calc(var(--hh) + 34px) var(--pad) calc(96px + env(safe-area-inset-bottom));overflow-y:auto;background:var(--texk),var(--k);color:#fff;clip-path:inset(0 0 100% 0);visibility:hidden;transition:clip-path .6s var(--heavy),visibility 0s .6s}
.d-forma .fm-menu.is-open{clip-path:inset(0);visibility:visible;transition:clip-path .6s var(--heavy)}
.d-forma .fm-menu nav{display:grid;align-content:start;border-top:1px solid var(--linek)}
.d-forma .fm-menu nav a{display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:center;gap:10px;min-height:64px;padding:8px 0;border-bottom:1px solid var(--linek);font-family:var(--disp);font-size:clamp(34px,9vw,60px);font-weight:600;line-height:1;text-transform:uppercase;opacity:0;transform:translateY(20px);transition:opacity .4s,transform .6s var(--out),color .2s}
.d-forma .fm-menu nav a small{font-family:var(--mono);font-size:12px;font-weight:500;color:var(--or)}
.d-forma .fm-menu nav a svg{width:26px;height:26px;color:var(--or)}
.d-forma .fm-menu nav a:hover{color:var(--or)}
.d-forma .fm-menu.is-open nav a{opacity:1;transform:none;transition-delay:calc(.2s + var(--i,0) * 55ms)}
.d-forma .fm-menu-foot{display:grid;gap:18px}
.d-forma .fm-menu-foot .btn{width:100%;justify-content:space-between}
.d-forma .fm-menu-facts{display:flex;flex-wrap:wrap;gap:6px 22px;font-family:var(--mono);font-size:13px;color:var(--dimk)}
.d-forma .fm-menu-facts a{display:inline-flex;align-items:center;min-height:44px;color:#fff}
.d-forma .fm-now{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase}
.d-forma .fm-now::before{content:"";width:9px;height:9px;background:currentColor}
.d-forma .fm-now.is-open::before{background:#5fd38a}
.d-forma .fm-now.is-closed::before{background:var(--or)}
.d-forma .fm-hero{position:relative;display:grid;grid-template-rows:1fr auto;min-height:max(620px,calc(100svh - var(--hh) - 13px));background:var(--k);color:#fff;overflow:hidden}
.d-forma .fm-hero-pic{position:absolute;inset:0;margin:0}
.d-forma .fm-hero-pic img{width:100%;height:100%;object-fit:cover;animation:fm-settle 1.8s var(--out) both}
.d-forma .fm-hero-pic::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,10,10,.82) 0%,rgba(10,10,10,.5) 45%,rgba(10,10,10,.12) 100%),linear-gradient(0deg,rgba(10,10,10,.7) 0%,transparent 45%)}
.d-forma .fm-hero-in{position:relative;z-index:2;display:grid;align-content:end;gap:clamp(20px,2.6vw,34px);padding-top:clamp(40px,7vw,110px);padding-bottom:clamp(36px,5vw,70px);padding-left:calc(var(--pad) + clamp(0px,3.6vw,56px));padding-right:var(--pad)}
.d-forma .fm-hero-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}
.d-forma .fm-tag{display:inline-flex;align-items:center;min-height:30px;padding:0 12px;background:var(--or);color:var(--k);font-family:var(--mono);font-size:12.5px;font-weight:500;letter-spacing:.08em;text-transform:uppercase}
.d-forma .fm-hero h1{--ch:14;--ln:2;max-width:100%;font-size:clamp(44px,min(calc(184vw / var(--ch)),calc(60svh / var(--ln))),200px);font-weight:700;line-height:.88;letter-spacing:-.012em;color:#fff;text-wrap:initial}
.d-forma .fm-hero h1 em{color:var(--or)}
.d-forma .fm-ln{display:block;padding-block:.03em;overflow:hidden}
.d-forma .fm-ln>span{display:block;animation:fm-rise 1s var(--out) both;animation-delay:calc(.15s + var(--i,0) * 120ms)}
.d-forma .fm-dim{display:flex;align-items:center;gap:12px;max-width:min(100%,900px);font-family:var(--mono);font-size:11.5px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.78)}
.d-forma .fm-dim::before,.d-forma .fm-dim::after{content:"";flex:1;height:9px;border-inline:1px solid currentColor;background:linear-gradient(currentColor,currentColor) 0 50%/100% 1px no-repeat}
.d-forma .fm-dim span{flex:none;max-width:70%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d-forma .fm-hero-low{display:grid;gap:26px;align-items:end}
@media (min-width:980px){.d-forma .fm-hero-low{grid-template-columns:minmax(0,1fr) auto;gap:48px}}
.d-forma .fm-lede{max-width:54ch;font-size:clamp(17px,1.3vw,20px);line-height:1.5;color:rgba(255,255,255,.88);animation:fm-up .9s var(--out) .55s both}
.d-forma .fm-ctas{display:flex;flex-wrap:wrap;gap:12px;animation:fm-up .9s var(--out) .7s both}
.d-forma .fm-hero .fm-alt{color:#fff}
.d-forma .fm-ruler{position:absolute;left:0;top:0;bottom:0;z-index:2;width:clamp(0px,3.6vw,46px);border-right:1px solid rgba(255,255,255,.35);background:repeating-linear-gradient(180deg,rgba(255,255,255,.7) 0 1px,transparent 1px 8px) 100% 0/9px 100% no-repeat,repeating-linear-gradient(180deg,rgba(255,255,255,.95) 0 1px,transparent 1px 40px) 100% 0/18px 100% no-repeat;overflow:hidden}
.d-forma .fm-ruler span{position:absolute;right:22px;font-family:var(--mono);font-size:10px;line-height:1;color:rgba(255,255,255,.7);transform:translateY(-1px)}
.d-forma .fm-facts{position:relative;z-index:2;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));margin:0;border-top:1px solid rgba(255,255,255,.2);background:rgba(10,10,10,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.d-forma .fm-facts>div{display:grid;gap:4px;padding:18px var(--pad);border-right:1px solid rgba(255,255,255,.14)}
.d-forma .fm-facts dt{font-family:var(--mono);font-size:11.5px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--or)}
.d-forma .fm-facts dd{margin:0;font-weight:500;line-height:1.35;color:#fff}
.d-forma .fm-facts a{border-bottom:1px solid var(--or)}
.d-forma .fm-hero.no-pic{background:var(--tex),var(--conc);color:var(--k)}
.d-forma .fm-hero.no-pic h1{color:var(--k)}
.d-forma .fm-hero.no-pic h1 em{color:var(--ord)}
.d-forma .fm-hero.no-pic .fm-lede{color:var(--dim)}
.d-forma .fm-hero.no-pic .fm-dim{color:var(--dim)}
.d-forma .fm-hero.no-pic .fm-alt{color:var(--k)}
.d-forma .fm-hero.no-pic .fm-alt::before{background:var(--k)}
.d-forma .fm-hero.no-pic .fm-alt:hover{color:var(--conc)}
.d-forma .fm-hero.no-pic .fm-ruler{border-color:var(--line);background:repeating-linear-gradient(180deg,rgba(14,14,14,.55) 0 1px,transparent 1px 8px) 100% 0/9px 100% no-repeat,repeating-linear-gradient(180deg,var(--k) 0 1px,transparent 1px 40px) 100% 0/18px 100% no-repeat}
.d-forma .fm-hero.no-pic .fm-ruler span{color:var(--dim)}
.d-forma .fm-hero.no-pic .fm-facts{background:var(--k)}
.d-forma .fm-hero.no-pic .fm-hero-in{padding-top:clamp(56px,9vw,140px)}
.d-forma .fm-sec{position:relative;padding-block:var(--z-sec)}
.d-forma .fm-sec+.fm-sec.is-dark,.d-forma .fm-sec.is-dark+.fm-sec.is-dark{border-top:1px solid var(--linek)}
.d-forma .fm-head{display:grid;gap:22px;margin-bottom:clamp(36px,5vw,76px);padding-top:18px;border-top:2px solid var(--fg)}
.d-forma .fm-head-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px}
.d-forma .fm-head-top>span{font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--fg2)}
.d-forma .fm-head h2{max-width:16ch}
.d-forma .fm-head h2.is-long{max-width:24ch}
.d-forma .fm-head>p{max-width:56ch;font-size:clamp(16.5px,1.2vw,19px);color:var(--fg2)}
@media (min-width:980px){.d-forma .fm-head.has-intro{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:end;column-gap:clamp(40px,5vw,90px)}.d-forma .fm-head.has-intro .fm-head-top{grid-column:1/-1}.d-forma .fm-head.has-intro>p{padding-bottom:.4em}}
.demo-js .d-forma [data-rv]{opacity:0;transform:translateY(28px);transition:opacity .7s var(--out),transform .9s var(--out);transition-delay:calc(var(--i,0) * 70ms)}
.demo-js .d-forma [data-rv].in{opacity:1;transform:none}
.demo-js .d-forma .fm-head h2[data-rv]{opacity:1;transform:none;clip-path:inset(0 0 100% 0);transition:clip-path 1s var(--heavy)}
.demo-js .d-forma .fm-head h2[data-rv].in{clip-path:inset(-10% -2% -10% -2%)}
.d-forma .fm-svc{display:grid;gap:clamp(28px,4vw,64px)}
@media (min-width:980px){.d-forma .fm-svc.has-view{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);align-items:start}}
.d-forma .fm-view{position:sticky;top:calc(var(--hh) + 40px);display:none;margin:0}
@media (min-width:980px){.d-forma .fm-view{display:block}}
.d-forma .fm-frame{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--k)}
.d-forma .fm-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity .6s var(--out),transform 1.2s var(--out)}
.d-forma .fm-frame img.is-on{opacity:1;transform:none}
.d-forma .fm-crop{position:absolute;inset:14px;z-index:2;pointer-events:none;background:linear-gradient(#fff,#fff) 0 0/22px 2px,linear-gradient(#fff,#fff) 0 0/2px 22px,linear-gradient(#fff,#fff) 100% 0/22px 2px,linear-gradient(#fff,#fff) 100% 0/2px 22px,linear-gradient(#fff,#fff) 0 100%/22px 2px,linear-gradient(#fff,#fff) 0 100%/2px 22px,linear-gradient(#fff,#fff) 100% 100%/22px 2px,linear-gradient(#fff,#fff) 100% 100%/2px 22px;background-repeat:no-repeat}
.d-forma .fm-view figcaption{display:flex;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid var(--ln);font-family:var(--mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--fg2)}
.d-forma .fm-view figcaption b{font-weight:500;color:var(--fg)}
.d-forma .fm-rows{border-top:1px solid var(--fg)}
.d-forma .fm-row{position:relative;display:grid;grid-template-columns:56px minmax(0,1fr);gap:4px 18px;padding:clamp(22px,2.4vw,32px) 0 clamp(22px,2.4vw,32px);border-bottom:1px solid var(--ln);outline:0;cursor:default}
.d-forma .fm-row::before{content:"";position:absolute;left:0;top:-1px;width:100%;height:3px;background:var(--or);transform:scaleX(0);transform-origin:0 50%;transition:transform .6s var(--heavy)}
.d-forma .fm-row.is-on::before{transform:scaleX(1)}
.d-forma .fm-row>b{grid-row:span 3;align-self:start;display:grid;place-items:center;width:48px;height:34px;border:1px solid var(--fg);font-family:var(--mono);font-size:13px;font-weight:500;transition:background-color .3s,color .3s,border-color .3s}
.d-forma .fm-row.is-on>b{border-color:var(--or);background:var(--or);color:var(--k)}
.d-forma .fm-row h3{font-size:clamp(28px,2.6vw,42px);transition:transform .5s var(--out)}
.d-forma .fm-row.is-on h3{transform:translateX(8px)}
.d-forma .fm-row p{max-width:58ch;margin-top:8px;color:var(--fg2)}
.d-forma .fm-row .fm-meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.d-forma .fm-meta span{display:inline-flex;align-items:center;min-height:28px;padding:0 10px;border:1px solid var(--ln);font-family:var(--mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase}
.d-forma .fm-meta span.is-price{border-color:var(--fg);background:var(--fg);color:var(--conc)}
.d-forma .fm-thumb{grid-column:1/-1;order:-1;aspect-ratio:16/9;margin:0 0 14px;overflow:hidden;background:var(--k)}
.d-forma .fm-thumb img{width:100%;height:100%;object-fit:cover}
@media (min-width:980px){.d-forma .fm-svc.has-view .fm-thumb{display:none}}
.d-forma .fm-rows.is-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));column-gap:clamp(24px,4vw,64px)}
.d-forma .fm-ico{display:grid;place-items:center;width:48px;height:48px;background:var(--or);color:var(--k)}
.d-forma .fm-ico svg{width:24px;height:24px}
.d-forma .fm-story-pic{position:relative;margin:0 0 clamp(40px,6vw,90px)}
.d-forma .fm-story-pic .fm-big{position:relative;aspect-ratio:21/9;overflow:hidden;background:var(--k2)}
.d-forma .fm-story-pic .fm-big img{width:100%;height:118%;object-fit:cover;transform:translateY(calc(var(--p,0) * -6%))}
.d-forma .fm-story-pic .fm-dim{margin:0 0 14px;max-width:none;color:var(--dimk)}
.d-forma .fm-small{position:absolute;right:var(--pad);bottom:calc(-1 * clamp(40px,6vw,90px));z-index:2;width:clamp(150px,24vw,360px);aspect-ratio:4/5;overflow:hidden;border:10px solid var(--k);background:var(--k2)}
.d-forma .fm-small img{width:100%;height:100%;object-fit:cover}
.d-forma .fm-story{display:grid;gap:clamp(28px,4vw,72px)}
@media (min-width:980px){.d-forma .fm-story{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.d-forma .fm-story.has-small .fm-story-copy{padding-right:clamp(0px,calc(24vw - 30px),330px)}}
.d-forma .fm-story .fm-head{margin-bottom:0}
.d-forma .fm-story-copy{display:grid;gap:20px;align-content:start}
.d-forma .fm-story-copy>p{max-width:60ch;color:var(--fg2)}
.d-forma .fm-story-copy>p.fm-lead{font-size:clamp(19px,1.6vw,24px);line-height:1.45;color:var(--fg)}
.d-forma .fm-spec{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));margin-top:10px;border-top:1px solid var(--ln)}
.d-forma .fm-spec li{display:flex;align-items:center;gap:12px;min-height:56px;padding:12px 12px 12px 0;border-bottom:1px solid var(--ln);font-family:var(--mono);font-size:13px;letter-spacing:.04em;text-transform:uppercase}
.d-forma .fm-spec li::before{content:"";flex:none;width:10px;height:10px;background:var(--or)}
.d-forma .fm-story.is-solo{max-width:1100px}
.d-forma .fm-ba-tabs{display:flex;flex-wrap:wrap;gap:0;margin-bottom:18px;border:1px solid var(--fg);width:max-content;max-width:100%}
.d-forma .fm-ba-tabs button{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 18px;border:0;border-right:1px solid var(--fg);background:transparent;color:var(--fg);font-family:var(--mono);font-size:12.5px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:background-color .25s,color .25s}
.d-forma .fm-ba-tabs button:last-child{border-right:0}
.d-forma .fm-ba-tabs button[aria-selected="true"]{background:var(--k);color:#fff}
.d-forma .fm-ba-tabs button[aria-selected="true"] small{color:var(--or)}
.d-forma .fm-ba{--pos:50%;position:relative;aspect-ratio:16/9;margin:0;overflow:hidden;background:var(--k);touch-action:pan-y;user-select:none}
.d-forma .fm-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.d-forma .fm-ba .fm-ba-before{clip-path:inset(0 calc(100% - var(--pos)) 0 0);filter:saturate(.75) contrast(1.05)}
.d-forma .fm-ba input{position:absolute;inset:0;z-index:4;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}
.d-forma .fm-ba-line{position:absolute;top:0;bottom:0;left:var(--pos);z-index:3;width:3px;margin-left:-1.5px;background:var(--or);pointer-events:none}
.d-forma .fm-ba-knob{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:58px;height:58px;margin:-29px 0 0 -29px;background:var(--or);color:var(--k);box-shadow:0 10px 30px -10px rgba(0,0,0,.6);transition:transform .3s var(--out),outline-color .2s}
.d-forma .fm-ba-knob svg{width:30px;height:30px}
.d-forma .fm-ba:hover .fm-ba-knob{transform:scale(1.08)}
.d-forma .fm-ba input:focus-visible~.fm-ba-line .fm-ba-knob{outline:3px solid #fff;outline-offset:3px}
.d-forma .fm-ba-lab{position:absolute;top:16px;z-index:3;padding:7px 12px;background:var(--k);color:#fff;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;pointer-events:none;transition:opacity .3s}
.d-forma .fm-ba-lab.is-b{left:16px}
.d-forma .fm-ba-lab.is-a{right:16px;background:var(--or);color:var(--k)}
.d-forma .fm-ba-ticks{position:absolute;left:0;right:0;bottom:0;z-index:2;height:16px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.85) 0 1px,transparent 1px 10%) 0 100%/100% 16px no-repeat,repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 1px,transparent 1px 2%) 0 100%/100% 7px no-repeat;pointer-events:none}
.d-forma .fm-ba-cap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 20px;padding:14px 0;border-bottom:1px solid var(--ln);font-family:var(--mono);font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--fg2)}
.d-forma .fm-ba-cap b{font-weight:500;color:var(--fg)}
.d-forma .fm-proj{display:grid;gap:clamp(10px,1.4vw,20px);grid-template-columns:repeat(12,minmax(0,1fr))}
.d-forma .fm-proj figure{position:relative;grid-column:span 12;margin:0;overflow:hidden;background:var(--k2)}
.d-forma .fm-proj figure img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--out)}
.d-forma .fm-proj figure:hover img{transform:scale(1.04)}
.d-forma .fm-proj figcaption{position:absolute;left:0;bottom:0;display:flex;align-items:center;gap:12px;padding:10px 14px;background:var(--k);color:#fff;font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase}
.d-forma .fm-proj figcaption b{font-weight:500;color:var(--or)}
.d-forma .fm-proj .fm-p0{aspect-ratio:4/5}
.d-forma .fm-proj .fm-pn{aspect-ratio:4/3}
@media (min-width:760px){.d-forma .fm-proj .fm-p0{aspect-ratio:21/9}.d-forma .fm-proj .fm-pn{grid-column:span 6}.d-forma .fm-proj .fm-pn:nth-child(4n+2),.d-forma .fm-proj .fm-pn:nth-child(4n+1):not(.fm-p0){grid-column:span 7}.d-forma .fm-proj .fm-pn:nth-child(4n+3),.d-forma .fm-proj .fm-pn:nth-child(4n){grid-column:span 5}.d-forma .fm-proj .fm-pn:last-child:nth-child(even){grid-column:span 12;aspect-ratio:21/9}}
.d-forma .fm-bleed{width:100%;padding-inline:0}
.d-forma .fm-proj.is-bleed .fm-p0{margin-inline:calc(-1 * var(--pad))}
.d-forma .fm-proj.is-bleed .fm-p0{grid-column:1/-1}
.d-forma .fm-steps{position:relative;display:grid;gap:0;counter-reset:st}
.d-forma .fm-gauge{position:absolute;left:0;top:0;width:18px;bottom:0;background:repeating-linear-gradient(180deg,var(--ln) 0 1px,transparent 1px 10px) 0 0/8px 100% no-repeat,repeating-linear-gradient(180deg,var(--fg) 0 1px,transparent 1px 50px) 0 0/18px 100% no-repeat;border-left:2px solid var(--fg)}
.d-forma .fm-gauge i{position:absolute;left:-2px;top:0;width:6px;height:100%;background:var(--or);transform:scaleY(var(--pr,0));transform-origin:50% 0}
.d-forma .fm-steps li{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 20px;padding:0 0 clamp(30px,4vw,48px) 44px}
.d-forma .fm-steps li>b{grid-row:span 2;font-family:var(--disp);font-size:clamp(54px,6vw,92px);font-weight:700;line-height:.8;color:transparent;-webkit-text-stroke:1.5px var(--fg);transition:color .4s,-webkit-text-stroke-color .4s}
.d-forma .fm-steps li.is-on>b{color:var(--or);-webkit-text-stroke-color:var(--or)}
.d-forma .fm-steps h3{padding-top:4px}
.d-forma .fm-steps p{max-width:46ch;color:var(--fg2)}
@media (min-width:980px){.d-forma .fm-steps{grid-template-columns:repeat(var(--n,4),minmax(0,1fr));padding-top:46px}.d-forma .fm-gauge{left:0;right:0;top:0;bottom:auto;width:auto;height:18px;border-left:0;border-top:2px solid var(--fg);background:repeating-linear-gradient(90deg,var(--ln) 0 1px,transparent 1px 10px) 0 0/100% 8px no-repeat,repeating-linear-gradient(90deg,var(--fg) 0 1px,transparent 1px 50px) 0 0/100% 18px no-repeat}.d-forma .fm-gauge i{left:0;top:-2px;width:100%;height:6px;transform:scaleX(var(--pr,0));transform-origin:0 50%}.d-forma .fm-steps li{grid-template-columns:minmax(0,1fr);padding:0 clamp(16px,2vw,32px) 0 0}.d-forma .fm-steps li>b{grid-row:auto;margin-bottom:14px}}
.d-forma .fm-state{text-align:left}
.d-forma .fm-state h2{max-width:20ch;font-size:clamp(40px,6.2vw,108px);line-height:.92}
.d-forma .fm-state h2 em{color:var(--or)}
.d-forma .fm-state .fm-dim{margin-top:clamp(26px,3vw,40px);max-width:none;color:var(--dimk);font-size:12.5px}
.d-forma .fm-state .fm-dim span{max-width:80%;white-space:normal;text-align:center}
.d-forma .fm-table{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));border-top:1px solid var(--ln);border-left:1px solid var(--ln)}
.d-forma .fm-table.is-2{grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))}@media (min-width:980px){.d-forma .fm-table.is-3{grid-template-columns:repeat(3,minmax(0,1fr))}.d-forma .fm-table.is-2{grid-template-columns:repeat(2,minmax(0,1fr))}.d-forma .fm-table.is-1{grid-template-columns:minmax(0,1fr);max-width:720px}}
.d-forma .fm-table li{display:grid;gap:14px;align-content:start;padding:clamp(24px,2.6vw,38px);border-right:1px solid var(--ln);border-bottom:1px solid var(--ln);transition:background-color .35s}
.d-forma .fm-table li:hover{background:rgba(255,90,31,.08)}
.d-forma .fm-table-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.d-forma .fm-table-top small{font-family:var(--mono);font-size:12px;letter-spacing:.1em;color:var(--fg2)}
.d-forma .fm-table p{color:var(--fg2)}
.d-forma .fm-show{position:relative;display:grid;align-items:end;min-height:min(88svh,820px);overflow:hidden;background:var(--k);color:#fff}
.d-forma .fm-show-pic{position:absolute;inset:-6% 0;margin:0}
.d-forma .fm-show-pic img{width:100%;height:100%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%))}
.d-forma .fm-show-pic::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,10,10,.6),transparent 55%)}
.d-forma .fm-show-box{position:relative;z-index:2;display:grid;gap:18px;justify-items:start;width:min(100%,680px);padding:clamp(26px,3.6vw,52px);background:var(--k);color:#fff}
.d-forma .fm-show-box h2{font-size:clamp(40px,5vw,84px);color:#fff}
.d-forma .fm-show-box h2 em{color:var(--or)}
.d-forma .fm-show-box p{color:var(--dimk)}
.d-forma .fm-show .fm-wrap{padding-bottom:var(--pad)}
.d-forma .fm-show.no-pic{min-height:0;padding-block:var(--z-sec)}
.d-forma .fm-show.no-pic .fm-wrap{padding-bottom:0}
.d-forma .fm-show-box .fm-alt{color:#fff}
.d-forma .fm-show-box .fm-alt::before{background:#fff}
.d-forma .fm-show-box .fm-alt:hover{color:var(--k)}
.d-forma .fm-qa{display:grid;gap:clamp(28px,4vw,80px)}
@media (min-width:980px){.d-forma .fm-qa{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-forma .fm-qa .fm-head{position:sticky;top:calc(var(--hh) + 40px)}}
.d-forma .fm-acc{border-top:2px solid var(--fg)}
.d-forma .fm-acc details{border-bottom:1px solid var(--ln)}
.d-forma .fm-acc summary{display:grid;grid-template-columns:52px minmax(0,1fr) 44px;align-items:center;gap:14px;min-height:76px;padding:14px 0;cursor:pointer;list-style:none}
.d-forma .fm-acc summary::-webkit-details-marker{display:none}
.d-forma .fm-acc summary small{font-family:var(--mono);font-size:12px;letter-spacing:.08em;color:var(--fg2)}
.d-forma .fm-acc summary span{font-family:var(--disp);font-size:clamp(20px,1.7vw,26px);font-weight:500;line-height:1.15;text-transform:uppercase}
.d-forma .fm-acc summary i{position:relative;display:grid;place-items:center;width:44px;height:44px;background:var(--fg);transition:background-color .3s}
.d-forma .fm-acc summary i::before,.d-forma .fm-acc summary i::after{content:"";position:absolute;width:16px;height:2px;background:var(--conc);transition:transform .4s var(--out),background-color .3s}
.d-forma .fm-acc summary i::after{transform:rotate(90deg)}
.d-forma .fm-acc details[open] summary i{background:var(--or)}
.d-forma .fm-acc details[open] summary i::before,.d-forma .fm-acc details[open] summary i::after{background:var(--k)}
.d-forma .fm-acc details[open] summary i::after{transform:none}
.d-forma .fm-acc summary:hover span{text-decoration:underline;text-decoration-color:var(--or);text-decoration-thickness:3px;text-underline-offset:6px}
.d-forma .fm-acc details>p{max-width:64ch;padding:0 0 26px 66px;color:var(--fg2)}
.d-forma .fm-site{display:grid;gap:clamp(36px,5vw,90px)}
@media (min-width:980px){.d-forma .fm-site{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.d-forma .fm-site-copy{display:grid;gap:20px;align-content:start}
.d-forma .fm-site-copy .fm-head{margin-bottom:6px}
.d-forma .fm-site-copy>p{max-width:56ch;color:var(--fg2)}
.d-forma .fm-board{position:relative;display:grid;background:#f4f3f0;color:var(--k);box-shadow:0 40px 70px -50px rgba(0,0,0,.55),0 0 0 1px rgba(14,14,14,.18);border-top:4px solid var(--or)}
.d-forma .fm-board-hd{display:grid;gap:4px;padding:22px 26px;background:var(--k);color:#fff}
.d-forma .fm-board-hd small{font-family:var(--mono);font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--or)}
.d-forma .fm-board-hd b{font-family:var(--disp);font-size:clamp(26px,2.4vw,36px);font-weight:600;line-height:1;text-transform:uppercase}
.d-forma .fm-board-bd{display:grid;gap:14px;padding:16px 26px 26px}
.d-forma .fm-board-bd .fm-now{justify-self:start;padding:6px 10px;background:var(--k);color:#fff}
.d-forma .fm-board .z-hours{border-top:0}
.d-forma .fm-board .z-hours div{align-items:baseline;padding:13px 0;border-bottom:1px dashed rgba(14,14,14,.3);font-family:var(--mono);font-size:14px}
.d-forma .fm-board .z-hours dt{text-transform:uppercase;letter-spacing:.04em}
.d-forma .fm-board .z-hours dd{color:var(--k)}
.d-forma .fm-board .z-hours div.is-today{margin-inline:-26px;padding-inline:23px 26px;border-left:3px solid var(--or);background:rgba(14,14,14,.045);font-weight:500}
.d-forma .fm-board-tbc{font-family:var(--mono);font-size:14px}
.d-forma .fm-reach{display:grid;gap:0;margin:0;border-top:1px solid var(--ln);font-style:normal}
.d-forma .fm-reach>div{display:grid;grid-template-columns:170px minmax(0,1fr);gap:12px;align-items:center;min-height:54px;padding:10px 0;border-bottom:1px solid var(--ln)}
.d-forma .fm-reach dt{font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--fg2)}
.d-forma .fm-reach dd{margin:0;font-weight:500;overflow-wrap:anywhere}
.d-forma .fm-reach a{border-bottom:2px solid var(--or)}
.d-forma .fm-quote{display:grid;gap:clamp(36px,5vw,80px)}
@media (min-width:1040px){.d-forma .fm-quote{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}}
.d-forma .fm-quote-copy{display:grid;gap:22px;align-content:start}
.d-forma .fm-quote-copy .fm-head{margin-bottom:0}
.d-forma .fm-quote-copy>p{max-width:52ch;color:var(--fg2)}
.d-forma .fm-sheet{position:relative;background:var(--tex),var(--conc2);color:var(--k);--fg:var(--k);--fg2:var(--dim);--ln:var(--line);--acc-t:var(--ord);--z-ink:var(--k);--z-dim:var(--dim);--z-line:rgba(14,14,14,.35);--z-accent:var(--k)}
.d-forma .fm-sheet-hd{display:flex;justify-content:space-between;gap:12px;padding:14px clamp(20px,3vw,40px);background:var(--or);font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.12em;text-transform:uppercase}
.d-forma .fm-sheet-bd{display:grid;gap:0;padding:clamp(8px,1.4vw,18px) clamp(20px,3vw,40px) clamp(24px,3vw,40px)}
.d-forma .fm-step{position:relative;display:grid;grid-template-columns:40px minmax(0,1fr);gap:0 16px;padding:22px 0;border-bottom:1px solid var(--line);margin:0;min-width:0}
.d-forma .fm-step:last-child{border-bottom:0}
.d-forma .fm-step>b{display:grid;place-items:center;width:40px;height:40px;border:2px solid var(--k);font-family:var(--mono);font-size:13px;font-weight:500;transition:background-color .3s,color .3s,border-color .3s}
.d-forma .fm-step.is-done>b{border-color:var(--or);background:var(--or);color:var(--k);font-size:0}
.d-forma .fm-step.is-done>b::before{content:"";width:14px;height:8px;margin-top:-4px;border-left:3px solid var(--k);border-bottom:3px solid var(--k);transform:rotate(-45deg)}
.d-forma .fm-step:not(:last-child)>b::after{content:"";position:absolute;left:19px;top:66px;bottom:-4px;width:2px;background:repeating-linear-gradient(180deg,var(--k) 0 4px,transparent 4px 8px);opacity:.35}
.d-forma .fm-step-in{display:grid;gap:14px;min-width:0}
.d-forma .fm-step h3,.d-forma .fm-step legend{padding:0;font-family:var(--disp);font-size:clamp(22px,1.9vw,28px);font-weight:600;line-height:1.1;text-transform:uppercase}
.d-forma .fm-step fieldset{margin:0;padding:0;border:0;min-width:0}
.d-forma .fm-step legend{float:left;width:100%;margin-bottom:14px}
.d-forma .fm-chips{clear:both;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,170px),1fr));gap:8px}
.d-forma .fm-chips button{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:52px;padding:10px 14px;border:1.5px solid rgba(14,14,14,.45);background:rgba(255,255,255,.4);color:var(--k);font:inherit;font-size:15px;font-weight:500;line-height:1.25;text-align:left;cursor:pointer;transition:border-color .2s,background-color .2s,color .2s}
.d-forma .fm-chips button::after{content:"";flex:none;width:12px;height:12px;border:1.5px solid currentColor;transition:background-color .2s}
.d-forma .fm-chips button:hover{border-color:var(--k);background:#fff}
.d-forma .fm-chips button[aria-pressed="true"]{border-color:var(--k);background:var(--k);color:#fff}
.d-forma .fm-chips button[aria-pressed="true"]::after{border-color:var(--or);background:var(--or)}
.d-forma .fm-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:0;margin:0 0 6px;border:1px solid var(--k)}
.d-forma .fm-sum>div{display:grid;gap:2px;padding:10px 14px;border-right:1px solid var(--line)}
.d-forma .fm-sum dt{font-family:var(--mono);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--dim)}
.d-forma .fm-sum dd{margin:0;font-weight:600;line-height:1.3}
.d-forma .z-form{gap:18px}
.d-forma .z-field label,.d-forma .z-chipset legend{font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.1em;color:var(--z-dim)}
.d-forma .z-field input,.d-forma .z-field select,.d-forma .z-field textarea{min-height:52px;border:0;border-bottom:2px solid var(--z-line);background:rgba(255,255,255,.45);padding:12px 14px;transition:border-color .2s,background-color .2s}
.d-forma .is-dark .z-field input,.d-forma .is-dark .z-field select,.d-forma .is-dark .z-field textarea,.d-forma .fm-pad.is-dark .z-field input{background:rgba(255,255,255,.06)}
.d-forma .z-field input:focus,.d-forma .z-field select:focus,.d-forma .z-field textarea:focus{border-bottom-color:var(--or);background:#fff;color:var(--k);outline:none}
.d-forma .z-field select{background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 20px) 54%,calc(100% - 14px) 54%;background-size:6px 6px;background-repeat:no-repeat}
.d-forma .z-form .btn{justify-content:space-between;width:100%;min-height:60px;font-size:18px}
.d-forma .form-status{border:0;border-left:6px solid var(--or);background:rgba(255,90,31,.12);font-family:var(--mono);font-size:13px}
.d-forma .form-note{font-family:var(--mono);font-size:11.5px;letter-spacing:.02em}
.d-forma .fm-pad{padding:clamp(22px,3.4vw,46px);background:var(--k);color:#fff;--fg:#fff;--fg2:var(--dimk);--z-ink:#fff;--z-dim:var(--dimk);--z-line:rgba(255,255,255,.3)}
.d-forma .fm-contact{display:grid;gap:clamp(36px,5vw,80px)}
@media (min-width:980px){.d-forma .fm-contact.has-form{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.d-forma .fm-contact-copy{display:grid;gap:22px;align-content:start}
.d-forma .fm-contact-copy .fm-head{margin-bottom:0}
.d-forma .fm-contact-copy>p{max-width:54ch;color:var(--fg2)}
.d-forma .fm-cta{text-align:left}
.d-forma .fm-cta .fm-wrap{display:grid;gap:28px;justify-items:start}
.d-forma .fm-cta h2{max-width:18ch;font-size:clamp(46px,7.6vw,132px)}
.d-forma .fm-cta p{max-width:52ch;color:var(--fg2);font-size:clamp(17px,1.3vw,20px)}
.d-forma .fm-cta-rule{width:100%;height:18px;border-top:2px solid var(--fg);background:repeating-linear-gradient(90deg,var(--ln) 0 1px,transparent 1px 10px) 0 0/100% 8px no-repeat,repeating-linear-gradient(90deg,var(--fg) 0 1px,transparent 1px 50px) 0 0/100% 18px no-repeat}
.d-forma .z-sec .z-head{padding-top:18px;border-top:2px solid var(--fg)}
.d-forma .z-card,.d-forma .z-panel{border:1px solid var(--fg);background:var(--conc2)}
.d-forma .z-pack.is-featured{border:0;background:var(--k);color:#fff;--z-ink:#fff;--z-dim:var(--dimk);--z-accent:var(--or)}
.d-forma .z-pack.is-featured h3{color:#fff}
.d-forma .z-tag,.d-forma .z-rows small,.d-forma .z-steps small{font-family:var(--mono);font-weight:500}
.d-forma .z-grid h3,.d-forma .z-rows h3{font-weight:600}
.d-forma .z-ico{border:0;background:var(--or);color:var(--k)}
.d-forma .z-pic{background:var(--k2)}
.d-forma .z-team .z-pic{filter:grayscale(.2) contrast(1.05)}
.d-forma .z-quotes blockquote{border-top:2px solid var(--fg)}
.d-forma .z-quotes blockquote>p{text-transform:uppercase;font-weight:500;line-height:1.15}
.d-forma .z-channel{border:1px solid var(--fg);background:var(--conc2)}
.d-forma .z-channel:hover{border-color:var(--or);background:#fff}
.d-forma .z-acc summary{font-family:var(--disp);text-transform:uppercase}
.d-forma .z-ticks li::before{width:10px;height:10px;top:.5em;background:var(--or)}
.d-forma .z-note{font-family:var(--mono);font-size:12.5px;letter-spacing:.02em}
.d-forma .fm-note{margin-top:28px;font-family:var(--mono);font-size:12.5px;color:var(--fg2)}
.d-forma .fm-foot{position:relative;padding:0 0 130px;background:var(--texk),var(--k);color:var(--dimk)}
.d-forma .fm-foot .fm-tape{height:14px;border:0}
.d-forma .fm-foot .fm-tape i{transform:none}
.d-forma .fm-foot-top{display:grid;gap:26px;padding-top:clamp(60px,8vw,120px)}
.d-forma .fm-foot-name{--n:10;font-family:var(--disp);font-size:min(24vw,calc(184vw / var(--n)),240px);font-weight:700;line-height:.84;letter-spacing:-.015em;text-transform:uppercase;color:#fff;overflow-wrap:normal;word-break:normal}
.d-forma .fm-foot-name span{color:inherit}
.d-forma .fm-foot-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:24px}
.d-forma .fm-foot-row>p{max-width:52ch}
.d-forma .fm-foot-grid{display:grid;gap:30px;margin-top:clamp(44px,6vw,80px);padding-top:28px;border-top:1px solid var(--linek);grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
.d-forma .fm-foot-grid h3{margin-bottom:12px;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.12em;color:var(--or)}
.d-forma .fm-foot-grid a,.d-forma .fm-foot-grid span{display:block;padding:3px 0}
.d-forma .fm-foot-grid a{display:flex;align-items:center;min-height:40px;color:#fff;transition:color .2s,transform .35s var(--out)}
.d-forma .fm-foot-grid a:hover{color:var(--or);transform:translateX(5px)}
.d-forma .fm-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:48px;padding-top:20px;border-top:1px solid var(--linek);font-family:var(--mono);font-size:12px;letter-spacing:.02em}
.d-forma .fm-legal a{text-decoration:underline;text-underline-offset:3px}
@keyframes fm-rise{from{transform:translateY(104%)}to{transform:none}}
@keyframes fm-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes fm-settle{from{transform:scale(1.08)}to{transform:none}}
@media (max-width:620px){.d-forma{--hh:60px}.d-forma .fm-logo{gap:10px;padding-left:16px;padding-right:10px}.d-forma .fm-logo i{width:36px;height:36px;font-size:21px}.d-forma .fm-logo span{font-size:18px}.d-forma .fm-offer{padding:0 14px;font-size:16px}.d-forma .fm-offer svg{display:none}.d-forma .fm-burger span{display:none}.d-forma .fm-hero{min-height:calc(100svh - var(--hh) - 13px - 64px)}.d-forma .fm-hero-in{padding-left:var(--pad)}.d-forma .fm-ruler{display:none}.d-forma .fm-ctas .btn{flex:1 1 100%;justify-content:space-between}.d-forma .fm-facts>div{padding:12px var(--pad);border-right:0;border-bottom:1px solid rgba(255,255,255,.12)}.d-forma .fm-small{position:relative;right:auto;bottom:auto;width:62%;margin:-22% 0 0 auto;border-width:8px}.d-forma .fm-story-pic{margin-bottom:36px}.d-forma .fm-story-pic .fm-big{aspect-ratio:4/3}.d-forma .fm-ba{aspect-ratio:4/5}.d-forma .fm-ba-knob{width:50px;height:50px;margin:-25px 0 0 -25px}.d-forma .fm-acc summary{grid-template-columns:38px minmax(0,1fr) 44px;gap:10px}.d-forma .fm-acc details>p{padding-left:0}.d-forma .fm-reach>div{grid-template-columns:minmax(0,1fr);gap:2px}.d-forma .fm-ba-tabs{width:100%}.d-forma .fm-ba-tabs button{flex:1 1 50%;border-bottom:1px solid var(--fg)}.d-forma .fm-show-box{padding:24px}.d-forma .fm-step{grid-template-columns:34px minmax(0,1fr);gap:0 12px}.d-forma .fm-step>b{width:34px;height:34px}.d-forma .fm-step:not(:last-child)>b::after{left:16px;top:60px}.d-forma .fm-chips{grid-template-columns:repeat(2,minmax(0,1fr))}.d-forma .fm-chips button{font-size:14px;padding:8px 10px}}
@media (max-width:360px){.d-forma .fm-chips{grid-template-columns:minmax(0,1fr)}}
@media (prefers-reduced-motion:reduce){.d-forma .fm-ln>span,.d-forma .fm-lede,.d-forma .fm-ctas,.d-forma .fm-hero-pic img{animation:none}.demo-js .d-forma .fm-head h2[data-rv]{clip-path:none}.d-forma .fm-menu nav a{opacity:1;transform:none}.d-forma .fm-show-pic img,.d-forma .fm-story-pic .fm-big img{transform:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * The tape under the bar fills with the reading progress; the services list swaps the project
 * photograph for the line you point at (or tab to); the process gauge fills as it passes; the
 * quotation steps tick off when answered and write the answers into the request form.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-forma');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var tape=root.querySelector('.fm-hdr .fm-tape i'),gauges=q('[data-gauge]'),raf=0;
function frame(){raf=0;var vh=W.innerHeight,h=d.documentElement.scrollHeight-vh;if(tape)tape.style.setProperty('--sp',h>0?Math.max(0,Math.min(1,W.scrollY/h)).toFixed(4):'0');
gauges.forEach(function(g){var r=g.getBoundingClientRect(),p=reduce?1:(vh*.7-r.top)/Math.max(1,r.height);p=Math.max(0,Math.min(1,p));g.style.setProperty('--pr',p.toFixed(3));var li=q('li',g),n=li.length;li.forEach(function(x,k){x.classList.toggle('is-on',p>=(k+.35)/n||p>=.999)})})}
function on(){if(!raf)raf=requestAnimationFrame(frame)}
W.addEventListener('scroll',on,{passive:true});W.addEventListener('resize',on);frame();
q('[data-svc]').forEach(function(box){var rows=q('[data-row]',box),imgs=q('[data-view] img',box),cap=box.querySelector('[data-cap]');
function pick(k){rows.forEach(function(r,j){r.classList.toggle('is-on',j===k)});var has=imgs.some(function(m){return m.getAttribute('data-tab')==='svc-'+k});if(has)imgs.forEach(function(m){m.classList.toggle('is-on',m.getAttribute('data-tab')==='svc-'+k)});if(cap&&rows[k]&&has)cap.textContent=rows[k].getAttribute('data-title')||''}
rows.forEach(function(r,k){r.addEventListener('mouseenter',function(){pick(k)});r.addEventListener('focusin',function(){pick(k)})});pick(0)});
q('[data-quote]').forEach(function(box){var steps=q('[data-step]',box),ta=box.querySelector('textarea'),auto='';
function sync(){var lines=[];q('[data-chips]',box).forEach(function(g){var b=g.querySelector('[aria-pressed="true"]');if(b)lines.push(g.getAttribute('data-label')+': '+(b.getAttribute('data-value')||b.textContent.trim()))});
if(!ta)return;var v=ta.value,rest=auto&&v.indexOf(auto)===0?v.slice(auto.length).replace(/^\\n+/,''):v;auto=lines.join('\\n');ta.value=auto+(auto&&rest?'\\n\\n':'')+rest}
q('[data-chips] button',box).forEach(function(b){b.addEventListener('click',function(){var s=b.closest('[data-step]');if(s)s.classList.add('is-done');setTimeout(sync,0)})});
var last=steps[steps.length-1];if(last)q('input,textarea,select',last).forEach(function(f){f.addEventListener('input',function(){var ok=q('input[required]',last).every(function(x){return x.value.trim()});last.classList.toggle('is-done',ok)})})});
})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);

const Knob = () => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M12 9v14l-7-7zM20 9v14l7-7z" />
  </svg>
);

type Words = { quote: string; job: string; size: string; timing: string; details: string; sizes: string[]; timings: string[]; summary: string; step: string; drag: string; project: string; of: string; sheet: string; index: string; site: string };
const WORDS: Record<string, Words> = {
  nl: { quote: "Offerte", job: "Soort werk", size: "Omvang", timing: "Planning", details: "Uw gegevens", sizes: ["Eén ruimte", "Meerdere ruimtes", "Hele woning", "Aan- of nieuwbouw"], timings: ["Zo snel mogelijk", "Binnen 3 maanden", "Binnen een jaar", "Nog niet bekend"], summary: "Uw aanvraag", step: "Stap", drag: "Sleep de lijn of gebruik de pijltjestoetsen", project: "Project", of: "van", sheet: "Offerteaanvraag", index: "Inhoud", site: "Bouwbord" },
  en: { quote: "Quote", job: "Type of work", size: "Size", timing: "Timing", details: "Your details", sizes: ["One room", "Several rooms", "Whole house", "Extension or new build"], timings: ["As soon as possible", "Within 3 months", "Within a year", "Not sure yet"], summary: "Your request", step: "Step", drag: "Drag the line or use the arrow keys", project: "Project", of: "of", sheet: "Quote request", index: "Contents", site: "Site board" },
  de: { quote: "Angebot", job: "Art der Arbeit", size: "Umfang", timing: "Zeitplan", details: "Ihre Angaben", sizes: ["Ein Raum", "Mehrere Räume", "Ganzes Haus", "Anbau oder Neubau"], timings: ["So bald wie möglich", "Innerhalb von 3 Monaten", "Innerhalb eines Jahres", "Noch offen"], summary: "Ihre Anfrage", step: "Schritt", drag: "Linie ziehen oder Pfeiltasten verwenden", project: "Projekt", of: "von", sheet: "Angebotsanfrage", index: "Inhalt", site: "Bauschild" },
  fr: { quote: "Devis", job: "Type de travaux", size: "Ampleur", timing: "Calendrier", details: "Vos coordonnées", sizes: ["Une pièce", "Plusieurs pièces", "Toute la maison", "Extension ou construction"], timings: ["Dès que possible", "Dans les 3 mois", "Dans l'année", "Pas encore défini"], summary: "Votre demande", step: "Étape", drag: "Faites glisser la ligne ou utilisez les flèches", project: "Projet", of: "sur", sheet: "Demande de devis", index: "Sommaire", site: "Panneau de chantier" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;
const pad = (n: number) => String(n).padStart(2, "0");
const plain = (s: string) => s.replace(/\*/g, "");

/** The place of a section on the page, as "01", "02"…: the page reads like a numbered specification. */
const numOf = (c: Ctx, title: string) => {
  const k = c.spec.sections.findIndex((s) => s.title === title);
  return k < 0 ? null : pad(k + 1);
};

function Head({ kicker, title, intro, id, num, side }: HeadProps & { num?: string | null; side?: ReactNode }) {
  return (
    <header className={`fm-head${intro ? " has-intro" : ""}`}>
      <div className="fm-head-top" data-rv>
        {kicker || num ? (
          <p className="fm-kick">
            {num ? <b>{num}</b> : null}
            {kicker}
          </p>
        ) : (
          <span />
        )}
        {side ? <span>{side}</span> : null}
      </div>
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? <p data-rv>{intro}</p> : null}
    </header>
  );
}

/** Where a request for a quote goes: the quote form, else any booking form, else the opening's own button. */
function offer(c: Ctx): { href: string; label: string } {
  const q = c.spec.sections.find((s) => s.type === "booking" && s.kind === "quote");
  if (q) return { href: `#${q.id}`, label: words(c).quote };
  const b = c.spec.sections.find((s) => s.type === "booking");
  if (b && b.type === "booking") return { href: `#${b.id}`, label: c.t.submit[b.kind] };
  return c.spec.hero.primaryCta;
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const o = offer(c);
  return (
    <>
      <header className="fm-hdr hdr">
        <div className="fm-bar">
          <a href="#top" className="fm-logo" aria-label={c.name}>
            <i aria-hidden="true">
              <Initial c={c} />
            </i>
            <span>{c.name}</span>
          </a>
          <nav aria-label={c.t.menu} className="fm-links" data-nav>
            {c.nav.map((n, k) => (
              <a key={n.id} href={`#${n.id}`}>
                <small>{pad(k + 1)}</small>
                {n.label}
              </a>
            ))}
          </nav>
          <a href={o.href} className="fm-offer">
            {o.label} <Arrow />
          </a>
          <button type="button" className="fm-burger menu-btn" aria-expanded="false" aria-controls="fm-menu" aria-label={c.t.menu}>
            <i aria-hidden="true" />
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
          </button>
        </div>
        <div className="fm-tape" aria-hidden="true">
          <i />
        </div>
      </header>
      <div id="fm-menu" className="fm-menu" data-nav inert>
        <nav aria-label={c.t.menu}>
          {c.nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <small>{pad(k + 1)}</small>
              <span>{n.label}</span>
              <Arrow />
            </a>
          ))}
        </nav>
        <div className="fm-menu-foot">
          <a href={o.href} className="btn fm-fill">
            {o.label === words(c).quote ? c.t.submit.quote : o.label} <Arrow />
          </a>
          <div className="fm-menu-facts">
            <NowBadge c={c} className="fm-now" />
            {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
            {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
            {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
          </div>
        </div>
      </div>
    </>
  );
}

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const p = c.photo(hero.image);
  const text = plain(hero.headline);
  const count = text.split(/\s+/).filter(Boolean).length;
  const parts = count >= 7 || text.length > 34 ? 3 : count >= 2 ? 2 : 1;
  const { lines } = splitLines(hero.headline, parts);
  const ch = Math.max(8, Math.ceil(text.length / lines.length) + 2);
  const facts = heroFacts(c);
  const label = [c.name, c.spec.business.city].filter(Boolean).join(" — ");
  return (
    <section className={`fm-hero${p ? "" : " no-pic"}`}>
      {p ? (
        <figure className="fm-hero-pic">
          <Pic p={p} eager sizes="100vw" />
        </figure>
      ) : null}
      <div className="fm-ruler" aria-hidden="true">
        {Array.from({ length: 24 }, (_, k) => (
          <span key={k} style={{ top: `${k * 40}px` }}>
            {k % 2 === 0 ? k / 2 : ""}
          </span>
        ))}
      </div>
      <div className="fm-hero-in">
        <div className="fm-hero-top">
          {hero.eyebrow ? <span className="fm-tag">{hero.eyebrow}</span> : null}
          <NowBadge c={c} className="fm-now" />
        </div>
        <div className="fm-dim" aria-hidden="true">
          <span>{label}</span>
        </div>
        <h1 style={css({ "--ch": ch, "--ln": lines.length })}>
          {lines.map((l, k) => (
            <span key={k} className="fm-ln">
              <span style={i(k)}>{l}</span>
            </span>
          ))}
        </h1>
        <div className="fm-hero-low">
          <p className="fm-lede">{hero.subheadline}</p>
          <div className="fm-ctas">
            <a href={hero.primaryCta.href} className="btn fm-fill">
              {hero.primaryCta.label} <Arrow />
            </a>
            {hero.secondaryCta ? (
              <a href={hero.secondaryCta.href} className="btn fm-alt">
                {hero.secondaryCta.label}
              </a>
            ) : null}
          </div>
        </div>
      </div>
      {facts.length ? (
        <dl className="fm-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const o = offer(c);
  const name = c.name;
  const cut = name.length > 1 ? name.length - 1 : 1;
  return (
    <footer className="fm-foot">
      <div className="fm-tape" aria-hidden="true">
        <i />
      </div>
      <div className="fm-wrap">
        <div className="fm-foot-top">
          <p className="fm-foot-name" aria-hidden="true" style={css({ "--n": Math.max(6, Math.min(...[name.length, 26])) })}>
            {name.slice(0, cut)}
            <span>{name.slice(cut)}</span>
          </p>
          <div className="fm-foot-row">
            {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : <span />}
            <a href={o.href} className="btn fm-fill">
              {o.label === words(c).quote ? c.t.submit.quote : o.label} <Arrow />
            </a>
          </div>
        </div>
        <div className="fm-foot-grid">
          <div>
            <h3>{words(c).index}</h3>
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
        <Legal c={c} className="fm-legal" />
      </div>
    </footer>
  );
}

/** A comparison of two photographs with a divider to drag (a range input underneath, so arrows work too). */
function Compare({ c, before, after, eager }: { c: Ctx; before: Photo; after: Photo; eager?: boolean }) {
  return (
    <figure className="fm-ba" data-ba style={css({ "--pos": "50%" })}>
      <Pic p={after} sizes="(min-width: 1480px) 1380px, 100vw" eager={eager} />
      <Pic p={before} sizes="(min-width: 1480px) 1380px, 100vw" className="fm-ba-before" eager={eager} />
      <span className="fm-ba-lab is-b" aria-hidden="true">
        {c.t.before}
      </span>
      <span className="fm-ba-lab is-a" aria-hidden="true">
        {c.t.after}
      </span>
      <span className="fm-ba-ticks" aria-hidden="true" />
      <input type="range" min={0} max={100} defaultValue={50} aria-label={c.t.slider} />
      <span className="fm-ba-line" aria-hidden="true">
        <span className="fm-ba-knob">
          <Knob />
        </span>
      </span>
    </figure>
  );
}

export const forma: Family = {
  key: "forma",
  root: "d-forma",
  fonts: ["Oswald", "IBM Plex Sans", "IBM Plex Mono"],
  themeColor: "#0e0e0e",
  accent: "#ff5a1f",
  onAccent: "#0e0e0e",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "fm-wrap", eyebrow: "fm-kick", btn: "fm-fill", btnAlt: "fm-alt", btnText: "fm-text" },
  Header,
  Hero,
  Footer,
  Head: (p, c) => <Head {...p} num={numOf(c, p.title)} />,
  sections: {
    services: (s, c, n) => {
      const pics = s.items.map((_, k) => c.photo(`art:svc${k}`));
      const view = pics.some(Boolean);
      const first = pics.findIndex(Boolean);
      return (
        <section className="fm-sec" id={s.id}>
          <div className="fm-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} num={pad(n + 1)} side={`${s.items.length} × ${plain(c.t.kick.services)}`} />
            <div className={`fm-svc${view ? " has-view" : ""}`} data-svc>
              {view ? (
                <figure className="fm-view" data-rv>
                  <div className="fm-frame" data-view>
                    {pics.map((p, k) => (p ? <Pic key={k} p={p} sizes="(min-width: 980px) 38vw, 1px" className={k === first ? "is-on" : undefined} tab={`svc-${k}`} /> : null))}
                    <span className="fm-crop" aria-hidden="true" />
                  </div>
                  <figcaption aria-hidden="true">
                    <b data-cap>{s.items[0]?.title}</b>
                    <span>{pad(s.items.length)}</span>
                  </figcaption>
                </figure>
              ) : null}
              <ol className={`fm-rows${view ? "" : " is-grid"}`}>
                {s.items.map((it, k) => {
                  const p = pics[k];
                  return (
                    <li key={k} className={`fm-row${k === 0 && view ? " is-on" : ""}`} data-row data-title={it.title} tabIndex={view ? 0 : undefined} data-rv style={i(k % 4)}>
                      {p ? (
                        <figure className="fm-thumb">
                          <Pic p={p} sizes="(min-width: 980px) 1px, 100vw" />
                        </figure>
                      ) : null}
                      {view ? (
                        <b aria-hidden="true">{pad(k + 1)}</b>
                      ) : (
                        <span className="fm-ico" aria-hidden="true">
                          <Icon name={it.icon} />
                        </span>
                      )}
                      <h3>{it.title}</h3>
                      <p>{it.description}</p>
                      {it.duration || it.price ? (
                        <div className="fm-meta">
                          {it.duration ? <span>{it.duration}</span> : null}
                          {it.price ? <span className="is-price">{it.price}</span> : null}
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>
      );
    },
    about: (s, c, n) => {
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="fm-sec is-dark" id={s.id}>
          {a ? (
            <div className="fm-wrap">
              <div className="fm-story-pic">
                <div className="fm-dim" aria-hidden="true">
                  <span>{[c.name, c.spec.business.city].filter(Boolean).join(" — ")}</span>
                </div>
                <figure className="fm-big" data-px>
                  <Pic p={a} sizes="(min-width: 1480px) 1380px, 100vw" />
                </figure>
                {b ? (
                  <figure className="fm-small" data-rv>
                    <Pic p={b} sizes="(min-width: 760px) 24vw, 62vw" />
                  </figure>
                ) : null}
              </div>
            </div>
          ) : null}
          <div className={`fm-wrap fm-story${a ? "" : " is-solo"}${b ? " has-small" : ""}`}>
            <Head kicker={c.t.kick.about} title={s.title} num={pad(n + 1)} />
            <div className="fm-story-copy">
              <p className="fm-lead" data-rv>
                {first}
              </p>
              {rest.map((x, k) => (
                <p key={k} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="fm-spec" data-rv>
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
    beforeafter: (s, c, n) => {
      const pairs = s.pairs.map((p) => ({ before: c.photo(p.before), after: c.photo(p.after), caption: p.caption })).filter((p): p is { before: Photo; after: Photo; caption: string } => Boolean(p.before && p.after));
      // Before and after are a claim about real work: only the business's own photographs may show it.
      if (!pairs.length) return null;
      const w = words(c);
      const many = pairs.length > 1;
      return (
        <section className="fm-sec" id={s.id}>
          <div className="fm-wrap">
            <Head kicker={c.t.kick.beforeafter} title={s.title} intro={s.intro} num={pad(n + 1)} side={w.drag} />
            {many ? (
              <div className="fm-ba-tabs" role="tablist" aria-label={plain(s.title)} data-rv>
                {pairs.map((p, k) => (
                  <button key={k} type="button" role="tab" id={`${s.id}-t${k}`} aria-controls={`${s.id}-p${k}`} aria-selected={k === 0} tabIndex={k === 0 ? 0 : -1}>
                    <small>{pad(k + 1)}</small>
                    {p.caption ? (p.caption.length > 28 ? `${w.project} ${k + 1}` : p.caption) : `${w.project} ${k + 1}`}
                  </button>
                ))}
              </div>
            ) : null}
            {pairs.map((p, k) => (
              <div key={k} {...(many ? { role: "tabpanel", id: `${s.id}-p${k}`, "aria-labelledby": `${s.id}-t${k}`, hidden: k > 0 } : {})} data-rv>
                <Compare c={c} before={p.before} after={p.after} />
                <p className="fm-ba-cap">
                  <b>
                    {pad(k + 1)} / {pad(pairs.length)}
                  </b>
                  {p.caption ? <span>{p.caption}</span> : null}
                </p>
              </div>
            ))}
          </div>
        </section>
      );
    },
    gallery: (s, c, n) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      const list = pics.slice(0, 7);
      return (
        <section className="fm-sec is-dark" id={s.id}>
          <div className="fm-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} num={pad(n + 1)} side={`${pad(list.length)} × ${words(c).project}`} />
            <div className="fm-proj is-bleed">
              {list.map((p, k) => (
                <figure key={k} className={`fm-pn${k === 0 ? " fm-p0" : ""}`} data-rv style={i(k % 2)}>
                  <Pic p={p} sizes={k === 0 ? "100vw" : "(min-width: 760px) 58vw, 100vw"} />
                  <figcaption aria-hidden="true">
                    <b>{pad(k + 1)}</b>
                    {words(c).project}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    },
    process: (s, c, n) => (
      <section className="fm-sec" id={s.id}>
        <div className="fm-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} num={pad(n + 1)} side={`${s.steps.length} × ${words(c).step}`} />
          <ol className="fm-steps" data-gauge style={css({ "--n": s.steps.length })}>
            <span className="fm-gauge" aria-hidden="true">
              <i />
            </span>
            {s.steps.map((st, k) => (
              <li key={k} data-rv style={i(k)}>
                <b aria-hidden="true">{pad(k + 1)}</b>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    statement: (s) => (
      <section className="fm-sec is-dark fm-state" id={s.id}>
        <div className="fm-wrap">
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="fm-dim" data-rv>
              <span>{s.note}</span>
            </p>
          ) : null}
        </div>
      </section>
    ),
    features: (s, c, n) => (
      <section className="fm-sec is-dark" id={s.id}>
        <div className="fm-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro || undefined} num={pad(n + 1)} />
          <ul className={`fm-table is-${s.items.length % 3 === 0 ? 3 : s.items.length === 4 ? 2 : s.items.length > 4 ? 3 : s.items.length}`}>
            {s.items.map((it, k) => (
              <li key={k} data-rv style={i(k % 3)}>
                <div className="fm-table-top">
                  <span className="fm-ico" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <small aria-hidden="true">
                    {pad(k + 1)}/{pad(s.items.length)}
                  </small>
                </div>
                <h3>{it.title}</h3>
                <p>{it.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`fm-show${p ? "" : " no-pic"}`} id={s.id}>
          {p ? (
            <figure className="fm-show-pic" data-px>
              <Pic p={p} sizes="100vw" />
            </figure>
          ) : null}
          <div className="fm-wrap">
            <div className="fm-show-box" data-rv>
              <p className="fm-kick">{c.t.kick.showcase}</p>
              <h2>{em(s.title)}</h2>
              {s.body ? <p>{s.body}</p> : null}
              {s.cta ? (
                <Btn c={c} href={s.cta.href} variant="alt">
                  {s.cta.label} <Arrow />
                </Btn>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    cta: (s, c) => (
      <section className="fm-sec is-dark fm-cta" id={s.id}>
        <div className="fm-wrap">
          <span className="fm-cta-rule" aria-hidden="true" />
          <h2 data-rv>{em(s.title)}</h2>
          {s.body ? <p data-rv>{s.body}</p> : null}
          <p data-rv>
            <Btn c={c} href={s.cta.href}>
              {s.cta.label} <Arrow />
            </Btn>
          </p>
        </div>
      </section>
    ),
    faq: (s, c, n) => (
      <section className="fm-sec" id={s.id}>
        <div className="fm-wrap fm-qa">
          <Head kicker={c.t.kick.faq} title={s.title} num={pad(n + 1)} />
          <div className="fm-acc" data-acc>
            {s.items.map((it, k) => (
              <details key={k} data-rv style={i(k % 4)}>
                <summary>
                  <small>{pad(k + 1)}</small>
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
    hours: (s, c, n) => (
      <section className="fm-sec" id={s.id}>
        <div className="fm-wrap fm-site">
          <div className="fm-site-copy">
            <Head kicker={c.t.kick.hours} title={s.title} num={pad(n + 1)} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <ReachList c={c} />
          </div>
          <div className="fm-board" data-rv>
            <div className="fm-board-hd">
              <small>{words(c).site}</small>
              <b>{c.name}</b>
            </div>
            <div className="fm-board-bd">
              <NowBadge c={c} className="fm-now" />
              {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p className="fm-board-tbc">{c.t.hoursTbc}</p>}
            </div>
          </div>
        </div>
      </section>
    ),
    booking: (s, c, n) => {
      const w = words(c);
      const quote = s.kind === "quote";
      const jobs = (s.options.length ? s.options : offerWords(c, 8)).slice(0, 8);
      const groups = quote
        ? [
            ...(jobs.length ? [{ key: "job", label: w.job, opts: jobs }] : []),
            { key: "size", label: w.size, opts: w.sizes },
            { key: "time", label: w.timing, opts: w.timings },
          ]
        : [];
      const hasHours = c.spec.sections.some((x) => x.type === "hours");
      return (
        <section className="fm-sec is-dark" id={s.id}>
          <div className="fm-wrap fm-quote">
            <div className="fm-quote-copy">
              <Head kicker={quote ? w.quote : s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} num={pad(n + 1)} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              <ReachList c={c} />
              {!hasHours ? <Hours c={c} /> : null}
            </div>
            <div className="fm-sheet" data-quote data-rv>
              <p className="fm-sheet-hd" aria-hidden="true">
                <span>{quote ? w.sheet : c.t.submit[s.kind]}</span>
                <span>{c.name}</span>
              </p>
              <div className="fm-sheet-bd">
                {groups.map((g, k) => (
                  <div key={g.key} className="fm-step" data-step>
                    <b aria-hidden="true">{pad(k + 1)}</b>
                    <fieldset className="fm-step-in">
                      <legend>{g.label}</legend>
                      <div className="fm-chips" data-chips={`${s.id}-${g.key}`} data-label={g.label}>
                        {g.opts.map((o) => (
                          <button key={o} type="button" aria-pressed="false" data-value={o}>
                            {o}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                ))}
                <div className="fm-step" data-step>
                  <b aria-hidden="true">{pad(groups.length + 1)}</b>
                  <div className="fm-step-in">
                    {groups.length ? (
                      <>
                        <h3>{w.details}</h3>
                        <dl className="fm-sum" aria-live="polite">
                          {groups.map((g) => (
                            <div key={g.key}>
                              <dt>{g.label}</dt>
                              <dd data-out={`${s.id}-${g.key}`}>—</dd>
                            </div>
                          ))}
                        </dl>
                      </>
                    ) : null}
                    <DemoForm c={c} kind={s.kind} options={quote && jobs.length ? [] : s.options} uid={`f-${s.id}`} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
    contact: (s, c, n) => (
      <section className="fm-sec" id={s.id}>
        <div className={`fm-wrap fm-contact${s.showForm ? " has-form" : ""}`}>
          <div className="fm-contact-copy">
            <Head kicker={c.t.kick.contact} title={s.title} num={pad(n + 1)} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <ReachList c={c} />
            {!c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") ? <Hours c={c} /> : null}
          </div>
          {s.showForm ? (
            <div className="fm-pad" data-rv>
              <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
            </div>
          ) : null}
        </div>
      </section>
    ),
  },
};

/** Address, phone and e-mail as a measured table: only what is on record. */
function ReachList({ c }: { c: Ctx }) {
  const b = c.spec.business;
  const rows: { k: string; v: ReactNode }[] = [];
  if (b.address || b.city) rows.push({ k: c.t.address, v: b.address ?? b.city });
  if (b.phone) rows.push({ k: c.t.phone, v: <a href={tel(b.phone)}>{b.phone}</a> });
  if (b.email) rows.push({ k: c.t.email, v: <a href={`mailto:${b.email}`}>{b.email}</a> });
  if (b.mapsUrl)
    rows.push({
      k: c.t.route,
      v: (
        <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
          {b.city ?? c.name} →
        </a>
      ),
    });
  if (!rows.length) return null;
  return (
    <dl className="fm-reach" data-rv>
      {rows.map((r) => (
        <div key={r.k}>
          <dt>{r.k}</dt>
          <dd>{r.v}</dd>
        </div>
      ))}
    </dl>
  );
}
