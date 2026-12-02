import type { ReactNode } from "react";
import { DemoForm, em, Hours, i, Icon, Legal, long, MarkOr, offerWords, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo, type SectionOf } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Nomad: an original template (no portfolio demo). An immersive travel house: the page opens
 * on a full-screen carousel of the business's own destinations, a sharp high-contrast serif
 * (Gloock) set large over the photographs against a clean geometric sans (Plus Jakarta Sans)
 * for every caption, label and price, set like coordinates. Sand, deep night indigo and one
 * sun-baked clay accent. The header lies transparent over the photographs and opens a
 * full-screen menu with a photograph preview per chapter. Signatures: destination cards that
 * filter by travel type (the menu section: categories are travel types, items are trips with a
 * "from" price) and open a deep-linkable slide-over with the trip; "ask about this trip" carries
 * the destination into the request form, which keeps a little ticket of the chosen trip; the
 * services read like a departure list with a photograph that follows the row you point at; the
 * process is a route with stops; the gallery is a filmstrip. Without photographs the page is
 * composed with night, type and a fine meridian grid. Made for travel agencies, tour operators,
 * guides, boutique hotels and event or expedition businesses.
 */

const CSS = `
.d-nomad{--sand:#efe8dc;--sand2:#e6ddcd;--bone:#f8f4ec;--ink:#1b1916;--dim:#655d54;--line:rgba(27,25,22,.14);--line2:rgba(27,25,22,.28);--night:#141729;--night2:#1e2240;--moon:#f1ece3;--haze:#a9a7b8;--nline:rgba(241,236,227,.16);--clay:#c4502a;--clay-d:color-mix(in srgb,var(--clay) 76%,#000);--ember:color-mix(in srgb,var(--clay) 62%,#fff);--on-clay:#ffffff;--pad:clamp(16px,4.2vw,64px);--disp:"Gloock",Georgia,serif;--sans:"Plus Jakarta Sans",system-ui,sans-serif;--ease:cubic-bezier(.2,.8,.2,1);--io:cubic-bezier(.7,0,.2,1);--r:6px;--z-bg2:var(--bone);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--clay-d);--z-on-accent:var(--on-clay);--z-display:var(--disp);--z-display-weight:400;--z-radius:var(--r);--z-field-radius:0;--z-ico-radius:50%;--z-sec:clamp(88px,11vw,176px);--z-h3:clamp(22px,1.9vw,30px);--z-statement:clamp(34px,5vw,84px);background:var(--sand);color:var(--ink);font-family:var(--sans);font-size:clamp(15.5px,1.02vw,17px);font-weight:400;line-height:1.65;-webkit-font-smoothing:antialiased}
.d-nomad ::selection{background:var(--clay);color:var(--on-clay)}
.d-nomad [hidden]{display:none!important}
.d-nomad a{color:inherit;text-decoration:none}
.d-nomad :focus-visible{outline:2px solid var(--clay);outline-offset:3px}
.d-nomad section[id]{scroll-margin-top:84px}
.d-nomad h1,.d-nomad h2,.d-nomad h3{font-family:var(--disp);font-weight:400;line-height:1;letter-spacing:-.015em;overflow-wrap:break-word;text-wrap:balance}
.d-nomad h3{font-size:var(--z-h3)}
.d-nomad h2{font-size:clamp(40px,5.6vw,96px)}
.d-nomad h2.is-long{font-size:clamp(32px,3.9vw,64px);line-height:1.04}
.d-nomad h1 em,.d-nomad h2 em,.d-nomad h3 em{font-style:normal;color:var(--clay-d)}
.d-nomad .nm-show h2 em,.d-nomad .nm-night h2 em,.d-nomad .nm-night h3 em,.d-nomad .nm-hero h1 em{color:var(--ember)}
.d-nomad .nm-wrap{position:relative;width:min(100%,1480px);margin-inline:auto;padding-inline:var(--pad)}
.d-nomad .nm-sec{position:relative;padding-block:var(--z-sec)}
.d-nomad .nm-night{--z-bg2:var(--night2);--z-ink:var(--moon);--z-dim:var(--haze);--z-line:var(--nline);--z-accent:var(--ember);--z-on-accent:var(--night);background:var(--night);color:var(--moon)}
.d-nomad .nm-tint{background:var(--bone)}
.d-nomad .nm-kick{display:flex;align-items:center;gap:12px;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;line-height:1.3;color:var(--dim);font-variant-numeric:tabular-nums}
.d-nomad .nm-kick b{font-weight:600;color:var(--clay-d)}
.d-nomad .nm-kick::after{content:"";flex:0 0 clamp(28px,4vw,64px);height:1px;background:currentColor;opacity:.5}
.d-nomad .nm-night .nm-kick{color:var(--haze)}
.d-nomad .nm-night .nm-kick b{color:var(--ember)}
.d-nomad .nm-head{display:grid;gap:22px;margin-bottom:clamp(40px,6vw,88px)}
.d-nomad .nm-head>p{max-width:54ch;color:var(--dim);font-size:1.06em}
.d-nomad .nm-night .nm-head>p{color:var(--haze)}
.d-nomad .nm-head.is-split{grid-template-columns:minmax(0,1fr)}
@media (min-width:1024px){.d-nomad .nm-head.is-split{grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr);align-items:end;column-gap:clamp(40px,6vw,120px)}.d-nomad .nm-head.is-split .nm-kick{grid-column:1/-1}.d-nomad .nm-head.is-split>p{padding-bottom:.6em}}
.d-nomad .nm-head.is-center{justify-items:center;text-align:center}
.d-nomad .nm-head.is-center>p{margin-inline:auto}
.d-nomad .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:54px;padding:0 10px 0 26px;border-radius:999px;font-family:var(--sans);font-size:14.5px;font-weight:600;letter-spacing:.01em;line-height:1.2;text-align:center;cursor:pointer;transition:background-color .35s,color .35s,border-color .35s,transform .5s var(--ease)}
.d-nomad .btn .nm-arr{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.18);transition:transform .5s var(--ease)}
.d-nomad .btn .nm-arr svg{width:16px;height:16px}
.d-nomad .btn:hover .nm-arr{transform:translateX(4px) rotate(-45deg)}
.d-nomad .btn:not(:has(.nm-arr)){padding:0 28px}
.d-nomad .nm-fill{background:var(--clay);color:var(--on-clay)}
.d-nomad .nm-fill:hover{background:var(--clay-d)}
.d-nomad .nm-ghost{border:1px solid currentColor;color:inherit;background:transparent}
.d-nomad .nm-ghost .nm-arr{background:transparent;border:1px solid currentColor}
.d-nomad .nm-ghost:hover{background:var(--ink);border-color:var(--ink);color:var(--sand)}
.d-nomad .nm-night .nm-ghost:hover,.d-nomad .nm-hero .nm-ghost:hover,.d-nomad .nm-show .nm-ghost:hover,.d-nomad .nm-cta.has-pic .nm-ghost:hover{background:var(--moon);border-color:var(--moon);color:var(--night)}
.d-nomad .nm-link{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-weight:600;font-size:14.5px;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:7px;text-decoration-color:color-mix(in srgb,currentColor 40%,transparent);transition:text-decoration-color .3s,gap .4s var(--ease)}
.d-nomad .nm-link:hover{text-decoration-color:currentColor;gap:14px}
.d-nomad .nm-link svg{width:16px;height:16px}
.d-nomad .nm-hdr{position:fixed;inset:0 0 auto;z-index:70;color:var(--moon);transition:background-color .45s,color .45s,box-shadow .45s,transform .5s var(--ease)}
.d-nomad .nm-hdr-in{display:flex;align-items:center;gap:clamp(12px,2vw,32px);min-height:clamp(68px,7vw,88px)}
.d-nomad.is-scrolled .nm-hdr{background:color-mix(in srgb,var(--sand) 90%,transparent);color:var(--ink);box-shadow:0 1px 0 var(--line);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2)}
.d-nomad.menu-open .nm-hdr{background:transparent;color:var(--moon);box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
.d-nomad .nm-logo{display:flex;align-items:center;gap:10px;min-width:0;min-height:44px;margin-right:auto;font-family:var(--disp);font-size:clamp(21px,1.7vw,26px);line-height:1;letter-spacing:-.01em}
.d-nomad .nm-logo>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d-nomad .nm-logo .nm-rose,.d-nomad .nm-logo .fam-emblem{flex:none;width:26px;height:26px;margin:0;color:var(--clay);transition:transform 1.2s var(--ease)}
.d-nomad .nm-logo:hover .nm-rose{transform:rotate(180deg)}
.d-nomad.is-scrolled .nm-logo .nm-rose{color:var(--clay-d)}
.d-nomad .nm-links{display:none;gap:clamp(18px,2.2vw,36px)}
.d-nomad .nm-links a{position:relative;display:inline-flex;align-items:center;min-height:44px;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.d-nomad .nm-links a::after{content:"";position:absolute;left:0;right:0;bottom:10px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .45s var(--ease)}
.d-nomad .nm-links a:hover::after{transform:scaleX(1);transform-origin:left}
.d-nomad .nm-hcta{display:none;min-height:46px;padding:0 22px;font-size:13.5px}
.d-nomad .nm-burger{display:inline-flex;align-items:center;gap:12px;min-height:46px;padding:0 6px 0 18px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:600 13px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:background-color .3s,color .3s}
.d-nomad .nm-burger i{position:relative;display:block;width:34px;height:34px;border-radius:50%;background:currentColor}
.d-nomad .nm-burger i::before,.d-nomad .nm-burger i::after{content:"";position:absolute;left:10px;width:14px;height:1.5px;background:var(--night);transition:transform .45s var(--ease),top .45s var(--ease)}
.d-nomad.is-scrolled:not(.menu-open) .nm-burger i::before,.d-nomad.is-scrolled:not(.menu-open) .nm-burger i::after{background:var(--sand)}
.d-nomad .nm-burger i::before{top:13px}
.d-nomad .nm-burger i::after{top:19px}
.d-nomad .nm-burger[aria-expanded=true] i::before{top:16px;transform:rotate(45deg)}
.d-nomad .nm-burger[aria-expanded=true] i::after{top:16px;transform:rotate(-45deg)}
@media (min-width:700px){.d-nomad .nm-hcta{display:inline-flex}}
@media (min-width:1180px){.d-nomad .nm-links{display:flex}}
@media (max-width:420px){.d-nomad .nm-burger{padding:0 5px 0 14px;gap:9px}}
.d-nomad .nm-menu{position:fixed;inset:0;z-index:65;display:grid;align-items:stretch;background:var(--night);color:var(--moon);clip-path:inset(0 0 100% 0);visibility:hidden;transition:clip-path .8s var(--io),visibility 0s .8s;overflow-y:auto;overscroll-behavior:contain}
.d-nomad .nm-menu.is-open{clip-path:inset(0 0 0 0);visibility:visible;transition:clip-path .8s var(--io)}
.d-nomad .nm-menu-in{display:grid;gap:40px;align-content:center;min-height:100%;padding:clamp(96px,12vw,140px) var(--pad) clamp(110px,10vw,120px)}
@media (min-width:1024px){.d-nomad .nm-menu-in{grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);align-items:center;column-gap:clamp(48px,7vw,140px);width:min(100%,1480px);margin-inline:auto}}
.d-nomad .nm-menu-links{display:grid;counter-reset:m}
.d-nomad .nm-menu-links a{display:flex;align-items:baseline;gap:clamp(14px,2vw,28px);padding:clamp(6px,1vw,12px) 0;border-bottom:1px solid var(--nline);font-family:var(--disp);font-size:clamp(36px,6.2vw,92px);line-height:1.04;opacity:0;transform:translateY(30px);transition:opacity .5s,transform .7s var(--ease),color .3s}
.d-nomad .nm-menu-links a small{flex:none;width:2.4em;font-family:var(--sans);font-size:12px;font-weight:600;letter-spacing:.18em;color:var(--haze);font-variant-numeric:tabular-nums}
.d-nomad .nm-menu-links a span{transition:transform .5s var(--ease)}
.d-nomad .nm-menu-links a:hover,.d-nomad .nm-menu-links a:focus-visible{color:var(--ember)}
.d-nomad .nm-menu-links a:hover span{transform:translateX(14px)}
.d-nomad .nm-menu.is-open .nm-menu-links a{opacity:1;transform:none;transition-delay:calc(.25s + var(--i,0)*.06s)}
.d-nomad .nm-menu-side{display:grid;gap:28px;align-content:start;opacity:0;transition:opacity .6s .45s}
.d-nomad .nm-menu.is-open .nm-menu-side{opacity:1}
.d-nomad .nm-menu-pic{position:relative;display:none;aspect-ratio:4/5;max-height:52vh;overflow:hidden;border-radius:var(--r);background:var(--night2)}
.d-nomad .nm-pf{position:absolute;inset:0;opacity:0;transition:opacity .6s}
.d-nomad .nm-pf img{width:100%;height:100%;object-fit:cover;transform:scale(1.06);transition:transform 1.4s var(--ease)}
.d-nomad .nm-pf.is-on{opacity:1}
.d-nomad .nm-pf.is-on img{transform:none}
@media (min-width:1024px){.d-nomad .nm-menu-pic{display:block}}
.d-nomad .nm-menu-facts{display:grid;gap:6px;font-size:14px;color:var(--haze)}
.d-nomad .nm-menu-facts a{color:var(--moon);min-height:32px;display:inline-flex;align-items:center}
.d-nomad .nm-now{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}
.d-nomad .nm-now::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
.d-nomad .nm-now.is-open::before{background:#5fc28a;box-shadow:0 0 0 4px rgba(95,194,138,.18)}
.d-nomad .nm-hero{position:relative;display:grid;min-height:max(640px,100svh);overflow:hidden;background:var(--night);color:var(--moon);isolation:isolate}
.d-nomad .nm-slides{position:absolute;inset:0;z-index:-2;touch-action:pan-y}
.d-nomad .nm-slide{position:absolute;inset:0;margin:0;opacity:0;transition:opacity 1.3s var(--ease)}
.d-nomad .nm-slide.is-on{opacity:1}
.d-nomad .nm-slide img{width:100%;height:100%;object-fit:cover;transform:scale(1.09);transition:transform 9s linear}
.d-nomad .nm-slide.is-on img{transform:scale(1)}
.d-nomad .nm-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(14,16,30,.62) 0,rgba(14,16,30,.08) 26%,rgba(14,16,30,.06) 46%,rgba(14,16,30,.72) 82%,rgba(14,16,30,.9)),linear-gradient(90deg,rgba(14,16,30,.5),rgba(14,16,30,0) 60%)}
.d-nomad .nm-hero.no-pic::before{background:radial-gradient(120% 70% at 78% 100%,color-mix(in srgb,var(--clay) 38%,transparent),transparent 62%),radial-gradient(60% 50% at 10% 0,rgba(241,236,227,.06),transparent 70%)}
.d-nomad .nm-grid{position:absolute;inset:0;z-index:-1;opacity:.5;background-image:repeating-linear-gradient(90deg,var(--nline) 0 1px,transparent 1px 100%),repeating-linear-gradient(0deg,var(--nline) 0 1px,transparent 1px 100%);background-size:calc(100% / 8) 100%,100% 120px;-webkit-mask-image:radial-gradient(120% 90% at 50% 100%,#000 30%,transparent 80%);mask-image:radial-gradient(120% 90% at 50% 100%,#000 30%,transparent 80%)}
.d-nomad .nm-hero-in{display:grid;grid-template-rows:1fr auto;gap:clamp(28px,4vw,56px);padding-top:clamp(110px,14vh,150px);padding-bottom:clamp(96px,10vh,112px)}
.d-nomad .nm-hero-main{display:grid;gap:clamp(18px,2.2vw,28px);align-content:end;align-self:end;max-width:min(100%,1080px)}
.d-nomad .nm-hero .nm-kick{color:rgba(241,236,227,.86)}
.d-nomad .nm-hero h1{font-size:clamp(50px,8.6vw,150px);line-height:.94;letter-spacing:-.025em;text-shadow:0 2px 40px rgba(10,11,20,.25)}
.d-nomad .nm-hero h1.is-m{font-size:clamp(44px,6.6vw,112px)}
.d-nomad .nm-hero h1.is-s{font-size:clamp(38px,5vw,84px);line-height:1}
.d-nomad .nm-lede{max-width:50ch;font-size:clamp(16px,1.2vw,19px);line-height:1.6;color:rgba(241,236,227,.9)}
.d-nomad .nm-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px}
.d-nomad .nm-hero-foot{display:grid;gap:22px;align-items:end}
@media (min-width:1024px){.d-nomad .nm-hero-foot{grid-template-columns:minmax(0,1fr) auto;gap:48px}}
.d-nomad .nm-rail{display:flex;align-items:stretch;gap:clamp(8px,1.4vw,20px);min-width:0}
.d-nomad .nm-rail button[data-to]{position:relative;flex:1 1 0;min-width:0;min-height:52px;padding:16px 0 0;border:0;background:none;color:rgba(241,236,227,.62);text-align:left;cursor:pointer;transition:color .3s}
.d-nomad .nm-rail button[data-to]:hover,.d-nomad .nm-rail button.is-on{color:var(--moon)}
.d-nomad .nm-rail button[data-to] i{position:absolute;left:0;right:0;top:0;height:2px;background:rgba(241,236,227,.24);overflow:hidden}
.d-nomad .nm-rail button[data-to] i::after{content:"";position:absolute;inset:0;background:var(--moon);transform:scaleX(0);transform-origin:left}
.d-nomad .nm-rail button.is-on i::after{transform:scaleX(1)}
.d-nomad .nm-rail button.is-run i::after{animation:nm-run var(--dur,7s) linear forwards}
.d-nomad .nm-hero.is-hold .nm-rail button.is-run i::after{animation-play-state:paused}
.d-nomad .nm-rail small{display:block;font-size:12px;font-weight:600;letter-spacing:.18em;font-variant-numeric:tabular-nums}
.d-nomad .nm-rail b{display:none;margin-top:4px;overflow:hidden;font-family:var(--disp);font-size:clamp(17px,1.3vw,21px);font-weight:400;line-height:1.2;white-space:nowrap;text-overflow:ellipsis}
@media (min-width:768px){.d-nomad .nm-rail b{display:block}}
.d-nomad .nm-pp{flex:none;display:grid;place-items:center;align-self:end;width:44px;height:44px;border:1px solid rgba(241,236,227,.4);border-radius:50%;background:none;color:var(--moon);cursor:pointer}
.d-nomad .nm-pp svg{width:14px;height:14px}
.d-nomad .nm-pp .is-play,.d-nomad .nm-pp[aria-pressed=true] .is-pause{display:none}
.d-nomad .nm-pp[aria-pressed=true] .is-play{display:block}
.d-nomad .nm-metas{position:relative;display:grid;min-height:64px}
.d-nomad .nm-meta{grid-area:1/1;display:grid;gap:6px;align-content:end;justify-items:start;opacity:0;transform:translateY(10px);transition:opacity .6s,transform .8s var(--ease);pointer-events:none}
.d-nomad .nm-meta.is-on{opacity:1;transform:none;pointer-events:auto}
.d-nomad .nm-meta small{font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(241,236,227,.8);font-variant-numeric:tabular-nums}
.d-nomad .nm-meta a{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;font-family:var(--disp);font-size:clamp(28px,2.6vw,42px);line-height:1.05}
.d-nomad .nm-meta a span{font-family:var(--sans);font-size:13px;font-weight:600;letter-spacing:.02em;white-space:nowrap;color:rgba(241,236,227,.86)}
@media (min-width:1024px){.d-nomad .nm-metas{justify-items:end;text-align:right;min-width:min(380px,32vw)}.d-nomad .nm-meta{justify-items:end}}
.d-nomad .nm-hero-list{display:flex;flex-wrap:wrap;gap:10px}
.d-nomad .nm-hero-list a,.d-nomad .nm-hero-list span{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border:1px solid var(--nline);border-radius:999px;font-size:14px;color:var(--moon);transition:border-color .3s,background-color .3s}
.d-nomad .nm-hero-list a:hover{border-color:var(--moon)}
.d-nomad .nm-scroll{display:none}
@media (min-width:1024px){.d-nomad .nm-scroll{position:absolute;right:var(--pad);top:50%;display:flex;align-items:center;gap:12px;font-size:11.5px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:rgba(241,236,227,.7);writing-mode:vertical-rl}.d-nomad .nm-scroll::after{content:"";width:1px;height:64px;background:linear-gradient(currentColor,transparent)}}
.d-nomad .nm-hero-main>*{animation:nm-up 1.1s var(--ease) both;animation-delay:calc(.15s + var(--i,0)*.1s)}
@keyframes nm-up{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes nm-run{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.d-nomad .nm-dest{background:var(--sand)}
.d-nomad .nm-filter{position:sticky;top:clamp(76px,7.6vw,96px);z-index:5;display:flex;align-items:center;gap:18px;margin:0 calc(var(--pad)*-1) clamp(28px,3.6vw,48px);padding:10px var(--pad);background:color-mix(in srgb,var(--sand) 92%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.d-nomad .nm-chips{display:flex;gap:8px;min-width:0;overflow-x:auto;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);padding-right:28px}
.d-nomad .nm-chips::-webkit-scrollbar{display:none}
.d-nomad .nm-chips button{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 20px;border:1px solid var(--line2);border-radius:999px;background:transparent;color:var(--ink);font:500 14.5px/1 var(--sans);white-space:nowrap;cursor:pointer;transition:background-color .3s,color .3s,border-color .3s}
.d-nomad .nm-chips button sup{font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--dim);transition:color .3s}
.d-nomad .nm-chips button:hover{border-color:var(--ink)}
.d-nomad .nm-chips button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--sand)}
.d-nomad .nm-chips button[aria-pressed=true] sup{color:var(--ember)}
.d-nomad .nm-count{display:none;margin-left:auto;flex:none;font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--dim);font-variant-numeric:tabular-nums}
@media (min-width:900px){.d-nomad .nm-count{display:block}}
.d-nomad .nm-cards{display:grid;gap:clamp(14px,1.6vw,24px);grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
@media (min-width:1100px){.d-nomad .nm-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}
.d-nomad .nm-cards>li.is-in{animation:nm-pop .7s var(--ease) both;animation-delay:calc(var(--i,0)*70ms)}
@media (min-width:1100px){.d-nomad .nm-cards>li.w3{grid-column:span 2}.d-nomad .nm-cards>li.w3 .nm-card{aspect-ratio:auto;min-height:100%}}
@media (min-width:640px) and (max-width:1099px){.d-nomad .nm-cards>li.w2{grid-column:span 2}.d-nomad .nm-cards>li.w2 .nm-card{aspect-ratio:16/10}}
@keyframes nm-pop{from{opacity:0;transform:translateY(28px) scale(.98)}to{opacity:1;transform:none}}
.d-nomad .nm-card{position:relative;display:block;height:100%;overflow:hidden;border-radius:var(--r);background:var(--night);color:var(--moon);aspect-ratio:3/4;box-shadow:0 1px 0 rgba(0,0,0,.04);transform:translateZ(0);transition:transform .7s var(--ease),box-shadow .7s var(--ease)}
.d-nomad .nm-card:hover,.d-nomad .nm-card:focus-visible{transform:translateY(-8px);box-shadow:0 36px 60px -28px rgba(20,23,41,.6),0 12px 24px -16px rgba(20,23,41,.4)}
.d-nomad .nm-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
.d-nomad .nm-card:hover img{transform:scale(1.07)}
.d-nomad .nm-card::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,16,30,.5),rgba(14,16,30,0) 30%,rgba(14,16,30,0) 44%,rgba(14,16,30,.86));transition:opacity .6s}
.d-nomad .nm-card-top,.d-nomad .nm-card-body{position:absolute;left:0;right:0;z-index:1;padding:clamp(18px,1.8vw,26px)}
.d-nomad .nm-card-top{top:0;display:flex;justify-content:space-between;gap:12px;font-size:11.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-variant-numeric:tabular-nums}
.d-nomad .nm-card-top span:last-child{text-align:right;color:rgba(241,236,227,.86)}
.d-nomad .nm-card-body{bottom:0;display:grid;gap:10px}
.d-nomad .nm-card h3{font-size:clamp(30px,2.6vw,42px);line-height:1}
.d-nomad .nm-card-desc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s var(--ease)}
.d-nomad .nm-card-desc>p{min-height:0;overflow:hidden;font-size:14.5px;line-height:1.55;color:rgba(241,236,227,.86)}
@media (hover:hover){.d-nomad .nm-card:hover .nm-card-desc,.d-nomad .nm-card:focus-visible .nm-card-desc{grid-template-rows:1fr}}
.d-nomad .nm-card-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid rgba(241,236,227,.24);font-size:14px}
.d-nomad .nm-card-foot b{font-weight:600;font-variant-numeric:tabular-nums}
.d-nomad .nm-card-foot b small{margin-right:6px;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:rgba(241,236,227,.74)}
.d-nomad .nm-card-foot i{display:grid;place-items:center;flex:none;width:44px;height:44px;margin-left:auto;border:1px solid rgba(241,236,227,.4);border-radius:50%;transition:background-color .4s,color .4s,border-color .4s,transform .6s var(--ease)}
.d-nomad .nm-card-foot i svg{width:16px;height:16px}
.d-nomad .nm-card:hover .nm-card-foot i{background:var(--clay);border-color:var(--clay);color:var(--on-clay);transform:rotate(-45deg)}
.d-nomad .nm-card.no-pic{background:var(--night)}
.d-nomad .nm-card.no-pic.t1{background:var(--clay-d)}
.d-nomad .nm-card.no-pic.t2{background:var(--night2)}
.d-nomad .nm-card.no-pic::after{display:none}
.d-nomad .nm-card.no-pic .nm-card-num{position:absolute;right:-.06em;top:42%;font-family:var(--disp);font-size:clamp(140px,16vw,240px);line-height:.7;color:rgba(241,236,227,.08);transform:translateY(-50%);pointer-events:none}
.d-nomad .nm-card.no-pic .nm-card-desc{grid-template-rows:1fr}
.d-nomad .nm-dest-note{margin-top:clamp(28px,3vw,44px);font-size:.92em;color:var(--dim)}
.d-nomad .nm-sheet{position:fixed;inset:0;z-index:90;display:flex;justify-content:flex-end;visibility:hidden;transition:visibility 0s .7s}
.d-nomad .nm-sheet.is-open,html:not(.demo-js) .d-nomad .nm-sheet:target{visibility:visible;transition:none}
.d-nomad .nm-sheet-scrim{position:absolute;inset:0;background:rgba(14,16,30,.6);opacity:0;transition:opacity .6s;cursor:pointer}
.d-nomad .nm-sheet.is-open .nm-sheet-scrim,html:not(.demo-js) .d-nomad .nm-sheet:target .nm-sheet-scrim{opacity:1}
.d-nomad .nm-sheet-panel{position:relative;display:grid;grid-template-rows:auto 1fr;width:min(100%,980px);height:100%;overflow-y:auto;overscroll-behavior:contain;background:var(--bone);color:var(--ink);transform:translateX(102%);transition:transform .75s var(--io)}
.d-nomad .nm-sheet.is-open .nm-sheet-panel,html:not(.demo-js) .d-nomad .nm-sheet:target .nm-sheet-panel{transform:none}
@media (min-width:900px){.d-nomad .nm-sheet-panel{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);grid-template-rows:1fr;overflow:hidden}}
.d-nomad .nm-sheet-pic{position:relative;margin:0;min-height:44vh;background:var(--night);overflow:hidden}
.d-nomad .nm-sheet-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.08);transition:transform 1.6s var(--ease)}
.d-nomad .nm-sheet.is-open .nm-sheet-pic img{transform:none}
.d-nomad .nm-sheet-pic.no-pic{display:grid;place-items:end start;min-height:30vh;padding:clamp(22px,3vw,40px);color:var(--moon)}
.d-nomad .nm-sheet-pic.no-pic span{font-family:var(--disp);font-size:clamp(90px,12vw,180px);line-height:.8;color:rgba(241,236,227,.14)}
.d-nomad .nm-sheet-body{display:grid;gap:22px;align-content:start;padding:clamp(28px,4vw,64px) clamp(22px,4vw,64px) 120px;overflow-y:auto}
@media (min-width:900px){.d-nomad .nm-sheet-pic{min-height:0;height:100%}.d-nomad .nm-sheet-body{padding-top:clamp(88px,9vw,120px)}}
.d-nomad .nm-sheet-body h3{font-size:clamp(44px,5vw,80px);line-height:.98}
.d-nomad .nm-sheet-body>p{max-width:52ch;color:var(--dim);font-size:1.06em}
.d-nomad .nm-x{position:absolute;right:clamp(14px,2vw,24px);top:clamp(14px,2vw,24px);z-index:3;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--bone);color:var(--ink);box-shadow:0 8px 24px -12px rgba(0,0,0,.4);transition:transform .5s var(--ease)}
.d-nomad .nm-x:hover{transform:rotate(90deg)}
.d-nomad .nm-x svg{width:18px;height:18px}
.d-nomad .nm-spec{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));border-top:1px solid var(--line)}
.d-nomad .nm-spec div{display:grid;gap:4px;padding:16px 16px 16px 0;border-bottom:1px solid var(--line)}
.d-nomad .nm-spec dt{font-size:11.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--dim)}
.d-nomad .nm-spec dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}
.d-nomad .nm-sheet-ctas{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;padding-top:8px}
.d-nomad .nm-story-grid{display:grid;gap:clamp(36px,5vw,72px)}
@media (min-width:1024px){.d-nomad .nm-story-grid{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:clamp(20px,2vw,32px);row-gap:56px}.d-nomad .nm-story-a{grid-column:1/6;grid-row:1/3}.d-nomad .nm-story-copy{grid-column:7/13;grid-row:1;align-self:start}.d-nomad .nm-story-b{grid-column:8/13;grid-row:2;align-self:end}.d-nomad .nm-story.is-solo .nm-story-copy{grid-column:2/12}}
.d-nomad .nm-story figure{position:relative;margin:0;overflow:hidden;border-radius:var(--r);background:var(--sand2)}
.d-nomad .nm-story-a{aspect-ratio:4/5}
@media (max-width:1023px){.d-nomad .nm-story-a{aspect-ratio:4/3}}
.d-nomad .nm-story-b{aspect-ratio:4/3}
.d-nomad .nm-story figure img{position:absolute;inset:-6% 0;width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0)*-3%))}
.d-nomad .nm-story-copy{display:grid;gap:20px;align-content:start}
.d-nomad .nm-story-copy>p{max-width:58ch;color:var(--dim)}
.d-nomad .nm-story-copy>.nm-lead{max-width:30ch;font-family:var(--disp);font-size:clamp(24px,2.3vw,36px);line-height:1.22;color:var(--ink)}
.d-nomad .nm-story.is-solo .nm-story-copy{grid-template-columns:minmax(0,1fr);column-gap:clamp(32px,5vw,80px)}
@media (min-width:900px){.d-nomad .nm-story.is-solo .nm-story-copy{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.d-nomad .nm-story.is-solo .nm-lead{grid-column:1/-1;max-width:38ch}}
.d-nomad .nm-pins{display:grid;gap:0;margin-top:12px;border-top:1px solid var(--line);grid-template-columns:minmax(0,1fr)}
@media (min-width:600px){.d-nomad .nm-pins{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px}}
.d-nomad .nm-pins li{display:flex;align-items:baseline;gap:14px;padding:16px 0;border-bottom:1px solid var(--line);font-weight:500}
.d-nomad .nm-pins small{flex:none;font-size:11.5px;font-weight:600;letter-spacing:.16em;color:var(--clay-d);font-variant-numeric:tabular-nums}
.d-nomad .nm-svc-grid{display:grid;gap:clamp(40px,5vw,80px)}
@media (min-width:1024px){.d-nomad .nm-svc-grid{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-nomad .nm-svc-side{position:sticky;top:120px}}
.d-nomad .nm-svc-side .nm-head{margin-bottom:clamp(28px,3vw,44px)}
.d-nomad .nm-svc-pics{position:relative;display:none;aspect-ratio:4/3;overflow:hidden;border-radius:var(--r);background:var(--night2)}
@media (min-width:1024px){.d-nomad .nm-svc-pics{display:block}}
.d-nomad .nm-svc-list{border-top:1px solid var(--z-line)}
.d-nomad .nm-svc-list li{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px clamp(16px,2.4vw,40px);padding:clamp(22px,2.6vw,36px) 0;border-bottom:1px solid var(--z-line);transition:padding .5s var(--ease)}
.d-nomad .nm-svc-list li::before{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--z-accent);transform:scaleX(0);transform-origin:left;transition:transform .7s var(--ease)}
.d-nomad .nm-svc-list li:hover::before,.d-nomad .nm-svc-list li:focus-within::before,.d-nomad .nm-svc-list li.is-on::before{transform:scaleX(1)}
.d-nomad .nm-svc-list small{padding-top:.5em;font-size:12px;font-weight:600;letter-spacing:.18em;color:var(--z-accent);font-variant-numeric:tabular-nums}
.d-nomad .nm-svc-list h3{font-size:clamp(26px,2.6vw,42px);transition:transform .5s var(--ease)}
@media (hover:hover){.d-nomad .nm-svc-list li:hover h3{transform:translateX(10px)}}
.d-nomad .nm-svc-list p{max-width:56ch;margin-top:10px;color:var(--z-dim)}
.d-nomad .nm-svc-list .nm-svc-meta{grid-column:2;display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:4px;font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--z-ink);font-variant-numeric:tabular-nums}
.d-nomad .nm-svc-list .nm-svc-meta span+span::before{content:"·";margin-right:18px;color:var(--z-dim)}
.d-nomad .nm-svc-ico{display:none}
.d-nomad .nm-route{position:relative;display:grid;gap:0;counter-reset:r}
.d-nomad .nm-route li{position:relative;display:grid;gap:10px;align-content:start;padding:0 0 40px 44px}
.d-nomad .nm-route li::before{content:"";position:absolute;left:10px;top:12px;bottom:-12px;width:1px;background:repeating-linear-gradient(180deg,var(--line2) 0 6px,transparent 6px 12px)}
.d-nomad .nm-route li:last-child::before{display:none}
.d-nomad .nm-route .nm-stop{position:absolute;left:0;top:2px;display:grid;place-items:center;width:21px;height:21px;border-radius:50%;border:1px solid var(--clay-d);background:var(--sand)}
.d-nomad .nm-route .nm-stop::after{content:"";width:7px;height:7px;border-radius:50%;background:var(--clay-d);transform:scale(0);transition:transform .6s var(--ease) calc(.3s + var(--i,0)*.18s)}
.d-nomad .nm-route li.in .nm-stop::after{transform:scale(1)}
.d-nomad .nm-route small{font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--clay-d);font-variant-numeric:tabular-nums}
.d-nomad .nm-route p{max-width:40ch;color:var(--dim)}
@media (min-width:900px){.d-nomad .nm-route{grid-template-columns:repeat(var(--n,4),minmax(0,1fr));column-gap:clamp(20px,2.6vw,44px);padding-top:48px}.d-nomad .nm-route::before{content:"";position:absolute;left:0;right:0;top:58px;height:1px;background:repeating-linear-gradient(90deg,var(--line2) 0 6px,transparent 6px 12px)}.d-nomad .nm-route::after{content:"";position:absolute;left:0;right:0;top:58px;height:1px;background:var(--clay-d);transform:scaleX(0);transform-origin:left;transition:transform 1.8s var(--io) .2s}.d-nomad .nm-route.in::after{transform:scaleX(1)}.d-nomad .nm-route li{padding:56px 0 0}.d-nomad .nm-route li::before{display:none}.d-nomad .nm-route .nm-stop{top:0;z-index:1}}
.d-nomad .nm-show{position:relative;display:grid;align-items:end;min-height:min(92svh,900px);overflow:hidden;color:var(--moon);background:var(--night)}
.d-nomad .nm-show-media{position:absolute;inset:-8% 0}
.d-nomad .nm-show-media img{width:100%;height:100%;object-fit:cover;transform:translateY(calc(var(--p,0)*-5%)) scale(1.02)}
.d-nomad .nm-show::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,16,30,.35),rgba(14,16,30,0) 30%,rgba(14,16,30,.15) 55%,rgba(14,16,30,.85))}
.d-nomad .nm-show-in{position:relative;z-index:1;display:grid;gap:22px;padding-block:clamp(72px,10vw,140px) clamp(96px,10vw,140px)}
@media (min-width:1024px){.d-nomad .nm-show-in{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);align-items:end;column-gap:80px}.d-nomad .nm-show-in .nm-kick{grid-column:1/-1}}
.d-nomad .nm-show h2{font-size:clamp(46px,7.4vw,128px);line-height:.94}
.d-nomad .nm-show-copy{display:grid;gap:22px;justify-items:start}
.d-nomad .nm-show-copy p{max-width:44ch;color:rgba(241,236,227,.88)}
.d-nomad .nm-show .nm-kick{color:rgba(241,236,227,.86)}
.d-nomad .nm-show.no-pic{min-height:0}
.d-nomad .nm-show.no-pic::after{display:none}
.d-nomad .nm-statement{text-align:center}
.d-nomad .nm-statement .nm-wrap{display:grid;justify-items:center;gap:30px}
.d-nomad .nm-statement .nm-rose{width:40px;height:40px;color:var(--clay-d)}
.d-nomad .nm-statement h2{max-width:24ch;font-size:var(--z-statement);line-height:1.06}
.d-nomad .nm-statement h2.is-long{font-size:clamp(28px,3.4vw,56px);max-width:30ch;line-height:1.12}
.d-nomad .nm-statement .nm-kick::before{content:"";flex:0 0 clamp(28px,4vw,64px);height:1px;background:currentColor;opacity:.5}
.d-nomad .nm-film-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:24px;margin-bottom:clamp(32px,4vw,56px)}
.d-nomad .nm-film-head .nm-head{margin:0}
.d-nomad .nm-arrows{display:flex;gap:10px}
.d-nomad .nm-arrows button{display:grid;place-items:center;width:54px;height:54px;border:1px solid var(--line2);border-radius:50%;background:none;color:var(--ink);cursor:pointer;transition:background-color .3s,color .3s,border-color .3s}
.d-nomad .nm-arrows button:hover{background:var(--ink);border-color:var(--ink);color:var(--sand)}
.d-nomad .nm-arrows svg{width:18px;height:18px}
.d-nomad .nm-arrows [data-scroll=prev] svg{transform:scaleX(-1)}
.d-nomad .nm-film{display:flex;gap:clamp(12px,1.4vw,22px);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);padding-inline:var(--pad);padding-bottom:6px;scrollbar-width:none}
.d-nomad .nm-film::-webkit-scrollbar{display:none}
.d-nomad .nm-film li{flex:none;scroll-snap-align:start}
.d-nomad .nm-film figure{display:grid;gap:12px;margin:0}
.d-nomad .nm-film .nm-frame{height:clamp(320px,40vw,560px);aspect-ratio:3/4;overflow:hidden;border-radius:var(--r);background:var(--sand2)}
.d-nomad .nm-film li:nth-child(3n+2) .nm-frame{aspect-ratio:4/3}
.d-nomad .nm-film li:nth-child(3n) .nm-frame{aspect-ratio:1/1}
.d-nomad .nm-film img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.d-nomad .nm-film figure:hover img{transform:scale(1.04)}
.d-nomad .nm-film figcaption{display:flex;gap:12px;max-width:min(100%,46ch);font-size:13px;color:var(--dim)}
.d-nomad .nm-film figcaption small{flex:none;font-weight:600;letter-spacing:.14em;color:var(--clay-d);font-variant-numeric:tabular-nums}
@media (max-width:699px){.d-nomad .nm-film .nm-frame{height:auto;width:78vw;aspect-ratio:4/5!important}}
.d-nomad .nm-faq-grid{display:grid;gap:clamp(32px,5vw,80px)}
@media (min-width:1024px){.d-nomad .nm-faq-grid{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-nomad .nm-faq-grid>.nm-head{position:sticky;top:130px}}
.d-nomad .nm-acc{border-top:1px solid var(--line)}
.d-nomad .nm-acc details{border-bottom:1px solid var(--line)}
.d-nomad .nm-acc summary{display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:44px;padding:clamp(20px,2.2vw,28px) 0;font-size:clamp(17px,1.3vw,20px);font-weight:600;line-height:1.4;cursor:pointer;list-style:none}
.d-nomad .nm-acc summary::-webkit-details-marker{display:none}
.d-nomad .nm-acc summary i{position:relative;flex:none;width:40px;height:40px;border:1px solid var(--line2);border-radius:50%;transition:background-color .3s,border-color .3s,transform .5s var(--ease)}
.d-nomad .nm-acc summary i::before,.d-nomad .nm-acc summary i::after{content:"";position:absolute;left:13px;top:19px;width:13px;height:1.5px;background:currentColor;transition:transform .4s var(--ease)}
.d-nomad .nm-acc summary i::after{transform:rotate(90deg)}
.d-nomad .nm-acc details[open] summary i{background:var(--ink);border-color:var(--ink);color:var(--sand);transform:rotate(180deg)}
.d-nomad .nm-acc details[open] summary i::after{transform:none}
.d-nomad .nm-acc details>p{max-width:64ch;padding:0 56px 28px 0;color:var(--dim)}
.d-nomad .nm-ask-grid{display:grid;gap:clamp(20px,2vw,28px)}
@media (min-width:1024px){.d-nomad .nm-ask-grid{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);align-items:stretch}}
.d-nomad .nm-ask-side{display:grid;gap:24px;align-content:start;padding:clamp(28px,4vw,64px);border-radius:var(--r)}
.d-nomad .nm-ask-side .nm-head{margin-bottom:6px}
.d-nomad .nm-ask-side .nm-head h2{font-size:clamp(38px,4.4vw,72px)}
.d-nomad .nm-ask-side .nm-head h2.is-long{font-size:clamp(30px,3.2vw,52px)}
.d-nomad .nm-ask-side>p{max-width:46ch;color:var(--z-dim)}
.d-nomad .nm-ask-side .z-hours{margin-top:8px}
.d-nomad .nm-ask-side .z-hours div{padding:12px 0;font-size:14.5px}
.d-nomad .nm-ask-side .z-hours .is-today dt{color:var(--ember)}
.d-nomad .nm-ask-side .z-reach a{color:var(--moon)}
.d-nomad .nm-ticket{position:relative;display:grid;grid-template-columns:84px minmax(0,1fr);align-items:center;gap:18px;margin-top:6px;padding:14px;border:1px dashed var(--nline);border-radius:var(--r);background:rgba(241,236,227,.04)}
.d-nomad .nm-ticket.no-pic{grid-template-columns:minmax(0,1fr);padding:18px 20px}
.d-nomad .nm-ticket figure{position:relative;margin:0;width:84px;height:84px;overflow:hidden;border-radius:4px;background:var(--night2)}
.d-nomad .nm-ticket figure img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .5s}
.d-nomad .nm-ticket figure img.is-on{opacity:1}
.d-nomad .nm-ticket figure::after{content:"";position:absolute;inset:50% auto auto 50%;width:26px;height:26px;border:1px solid var(--nline);border-radius:50%;transform:translate(-50%,-50%)}
.d-nomad .nm-ticket.has-trip figure::after{display:none}
.d-nomad .nm-ticket small{display:block;font-size:11.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--haze)}
.d-nomad .nm-ticket b{display:block;margin-top:6px;font-family:var(--disp);font-size:clamp(22px,2vw,30px);font-weight:400;line-height:1.1;color:var(--moon)}
.d-nomad .nm-ticket:not(.has-trip) b{font-family:var(--sans);font-size:15px;font-weight:500;color:var(--haze)}
.d-nomad .nm-ticket.has-trip{border-style:solid;border-color:color-mix(in srgb,var(--ember) 50%,transparent)}
.d-nomad .nm-ask-form{padding:clamp(28px,4vw,64px);border-radius:var(--r);background:var(--bone);box-shadow:0 1px 0 var(--line)}
.d-nomad .nm-ask-form .z-form{gap:26px}
.d-nomad .nm-ask-form .z-fields{column-gap:28px;row-gap:22px}
.d-nomad .z-field label{font-size:11.5px;font-weight:600;letter-spacing:.18em;color:var(--dim)}
.d-nomad .z-field input,.d-nomad .z-field select,.d-nomad .z-field textarea{min-height:52px;padding:12px 0;border:0;border-bottom:1px solid var(--line2);border-radius:0;font-size:17px;transition:border-color .3s}
.d-nomad .z-field select{padding-right:28px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23655d54' stroke-width='1.4'/%3E%3C/svg%3E") no-repeat right 4px center}
.d-nomad .z-field textarea{min-height:120px;padding-top:14px}
.d-nomad .z-field input:hover,.d-nomad .z-field select:hover,.d-nomad .z-field textarea:hover{border-color:var(--ink)}
.d-nomad .z-field :focus-visible{outline:0;border-color:var(--clay);box-shadow:0 1px 0 var(--clay)}
.d-nomad .nm-night .z-field input,.d-nomad .nm-night .z-field select,.d-nomad .nm-night .z-field textarea{border-color:var(--nline)}
.d-nomad .z-form .btn{width:auto;justify-self:start;padding:0 30px}
@media (max-width:520px){.d-nomad .z-form .btn{width:100%;justify-self:stretch}}
.d-nomad .form-status{border-radius:var(--r)}
.d-nomad .nm-visit{display:grid;gap:clamp(24px,3vw,40px)}
@media (min-width:1024px){.d-nomad .nm-visit{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:clamp(40px,6vw,120px)}}
.d-nomad .nm-visit:has(>:only-child){grid-template-columns:minmax(0,1fr)}
.d-nomad .nm-visit-copy{display:grid;gap:22px;align-content:start}
.d-nomad .nm-visit-copy>p{max-width:48ch;color:var(--dim)}
.d-nomad .nm-board{display:grid;gap:18px;padding:clamp(26px,3.6vw,52px);border-radius:var(--r)}
.d-nomad .nm-board-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.d-nomad .nm-board-top b{font-family:var(--disp);font-size:clamp(26px,2.4vw,36px);font-weight:400}
.d-nomad .nm-board .z-hours div{padding:15px 0}
.d-nomad .nm-board .z-hours .is-today dt,.d-nomad .nm-board .z-hours .is-today dd{color:var(--ember)}
.d-nomad .nm-feats{display:grid;border-top:1px solid var(--line);grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.d-nomad .nm-feats li{display:grid;gap:14px;align-content:start;padding:clamp(26px,3vw,40px) clamp(0px,2vw,32px) clamp(26px,3vw,40px) 0;border-bottom:1px solid var(--line)}
@media (min-width:900px){.d-nomad .nm-feats li{padding-left:clamp(20px,2vw,32px);border-bottom:0;border-left:1px solid var(--line)}.d-nomad .nm-feats li:first-child{padding-left:0;border-left:0}}
.d-nomad .nm-feats-top{display:flex;align-items:center;justify-content:space-between}
.d-nomad .nm-feats-top small{font-size:12px;font-weight:600;letter-spacing:.18em;color:var(--dim);font-variant-numeric:tabular-nums}
.d-nomad .nm-ico{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--bone);color:var(--clay-d);box-shadow:inset 0 0 0 1px var(--line)}
.d-nomad .nm-ico svg{width:22px;height:22px}
.d-nomad .nm-feats p{color:var(--dim)}
.d-nomad .nm-pass-list{display:grid;gap:clamp(14px,1.6vw,24px);grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))}
.d-nomad .nm-pass{position:relative;display:grid;grid-template-rows:auto auto 1fr auto;gap:18px;height:100%;padding:clamp(26px,2.6vw,40px);border-radius:var(--r);background:var(--bone);box-shadow:inset 0 0 0 1px var(--line);transition:transform .6s var(--ease),box-shadow .6s var(--ease)}
.d-nomad .nm-pass:hover{transform:translateY(-6px);box-shadow:inset 0 0 0 1px var(--line),0 30px 50px -30px rgba(20,23,41,.45)}
.d-nomad .nm-pass.is-featured{background:var(--night);color:var(--moon);box-shadow:none;--z-dim:var(--haze);--z-line:var(--nline)}
.d-nomad .nm-pass-top{display:flex;justify-content:space-between;gap:12px;font-size:11.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--z-dim);font-variant-numeric:tabular-nums}
.d-nomad .nm-pass-top b{font-weight:600;color:var(--clay-d)}
.d-nomad .nm-pass.is-featured .nm-pass-top b{color:var(--ember)}
.d-nomad .nm-pass h3{font-size:clamp(30px,2.6vw,42px)}
.d-nomad .nm-pass>p{color:var(--z-dim)}
.d-nomad .nm-pass-price{position:relative;display:flex;align-items:baseline;flex-wrap:wrap;gap:8px;padding-top:22px;border-top:1px dashed var(--z-line);font-variant-numeric:tabular-nums}
.d-nomad .nm-pass-price::before,.d-nomad .nm-pass-price::after{content:"";position:absolute;top:-11px;width:22px;height:22px;border-radius:50%;background:var(--pass-cut,var(--sand))}
.d-nomad .nm-tint .nm-pass-price::before,.d-nomad .nm-tint .nm-pass-price::after{background:var(--bone)}
.d-nomad .nm-pass-price::before{left:calc(clamp(26px,2.6vw,40px)*-1 - 11px)}
.d-nomad .nm-pass-price::after{right:calc(clamp(26px,2.6vw,40px)*-1 - 11px)}
.d-nomad .nm-pass-price b{font-family:var(--disp);font-size:clamp(32px,3vw,46px);font-weight:400;line-height:1}
.d-nomad .nm-pass-price span{font-size:14px;color:var(--z-dim)}
.d-nomad .nm-pass ul{display:grid;gap:10px}
.d-nomad .nm-pass li{position:relative;padding-left:24px;font-size:15px}
.d-nomad .nm-pass li::before{content:"";position:absolute;left:0;top:.7em;width:12px;height:1px;background:currentColor;opacity:.6}
.d-nomad .nm-note{margin-top:clamp(24px,3vw,40px);font-size:.92em;color:var(--dim)}
.d-nomad .nm-cta{position:relative;overflow:hidden;text-align:center;background:var(--clay-d);color:var(--on-clay)}
.d-nomad .nm-cta.has-pic{background:var(--night);color:var(--moon)}
.d-nomad .nm-cta-media{position:absolute;inset:-8% 0}
.d-nomad .nm-cta-media img{width:100%;height:100%;object-fit:cover;transform:translateY(calc(var(--p,0)*-4%))}
.d-nomad .nm-cta.has-pic::after{content:"";position:absolute;inset:0;background:rgba(14,16,30,.56)}
.d-nomad .nm-cta .nm-wrap{z-index:1;display:grid;justify-items:center;gap:26px;padding-block:clamp(40px,6vw,80px)}
.d-nomad .nm-cta h2{max-width:18ch;font-size:clamp(44px,6.4vw,110px);line-height:.96}
.d-nomad .nm-cta h2 em{color:inherit;font-style:normal;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.12em}
.d-nomad .nm-cta p{max-width:46ch;opacity:.92}
.d-nomad .nm-cta .nm-rose{width:34px;height:34px;color:inherit;opacity:.85}
.d-nomad .nm-cta:not(.has-pic) .nm-fill{background:var(--ink);color:var(--sand)}
.d-nomad .nm-cta:not(.has-pic) .nm-fill:hover{background:var(--night)}
.d-nomad .z-team .z-grid>li{gap:10px}
.d-nomad .z-team .z-pic{border-radius:var(--r)}
.d-nomad .z-quotes blockquote>p{font-size:clamp(22px,2vw,30px)}
.d-nomad .z-channel{border-radius:var(--r);background:var(--bone);transition:transform .6s var(--ease),border-color .3s}
.d-nomad .z-channel:hover{transform:translateY(-4px)}
.d-nomad .z-ba{border-radius:var(--r)}
.d-nomad .z-head{gap:20px}
.d-nomad .z-head .nm-kick{color:var(--dim)}
.d-nomad .nm-foot{position:relative;overflow:hidden;padding:clamp(80px,10vw,150px) 0 calc(110px + env(safe-area-inset-bottom));background:var(--night);color:var(--moon)}
.d-nomad .nm-foot-top{display:grid;gap:28px;padding-bottom:clamp(48px,6vw,88px);border-bottom:1px solid var(--nline)}
@media (min-width:1024px){.d-nomad .nm-foot-top{grid-template-columns:minmax(0,1fr) auto;align-items:end}}
.d-nomad .nm-foot-top p{max-width:28ch;font-family:var(--disp);font-size:clamp(28px,3vw,48px);line-height:1.12}
.d-nomad .nm-foot-cols{display:grid;gap:36px;padding-block:clamp(44px,5vw,72px);grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.d-nomad .nm-foot-cols>div{display:grid;gap:6px;align-content:start;font-size:15px;color:var(--haze)}
.d-nomad .nm-foot-cols h3{margin-bottom:10px;font-family:var(--sans);font-size:11.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--moon)}
.d-nomad .nm-foot-cols a{display:inline-flex;align-items:center;min-height:36px;color:var(--moon);transition:color .3s}
.d-nomad .nm-foot-cols a:hover{color:var(--ember)}
.d-nomad .nm-foot-name{margin:0 0 clamp(24px,3vw,40px);font-family:var(--disp);font-size:clamp(56px,14.5vw,260px);line-height:.86;letter-spacing:-.03em;white-space:nowrap;color:var(--moon)}
.d-nomad .nm-foot-name span{color:var(--ember)}
.d-nomad .nm-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding-top:24px;border-top:1px solid var(--nline);font-size:13px;color:var(--haze)}
.d-nomad .nm-legal a{text-decoration:underline;text-underline-offset:3px}
.d-nomad [data-rv]{opacity:0;transform:translateY(28px);transition:opacity .9s var(--ease),transform 1.1s var(--ease);transition-delay:calc(var(--i,0)*.08s)}
.d-nomad [data-rv].in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.d-nomad [data-rv]{opacity:1;transform:none}.d-nomad .nm-slide img,.d-nomad .nm-hero-main>*,.d-nomad .nm-cards>li.is-in{animation:none!important;transform:none!important}.d-nomad .nm-route::after{transform:none}}
@media (max-width:699px){.d-nomad h2{font-size:clamp(36px,10.4vw,52px)}.d-nomad h2.is-long{font-size:clamp(28px,8vw,40px)}.d-nomad .nm-hero-in{padding-bottom:104px}.d-nomad .nm-card{aspect-ratio:4/5}.d-nomad .nm-acc details>p{padding-right:0}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * The carousel (advances when the progress bar of the active slide has run; pauses on hover,
 * focus, a hidden tab and on request; swipes), filter chips over the trips, the slide-over trip
 * views (deep-linkable, Escape, focus kept inside), carrying a trip into the request form, and
 * the photographs that follow the services rows and the menu links.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-nomad');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
q('[data-nm-show]').forEach(function(h){var ss=q('.nm-slide',h),ms=q('.nm-meta',h),bs=q('.nm-rail button[data-to]',h),pp=h.querySelector('.nm-pp'),k=0,paused=reduce;if(ss.length<2)return;
function run(){bs.forEach(function(b){b.classList.remove('is-run')});var b=bs[k];if(b&&!paused){void b.offsetWidth;b.classList.add('is-run')}}
function go(n){k=(n+ss.length)%ss.length;ss.forEach(function(s,j){s.classList.toggle('is-on',j===k)});ms.forEach(function(m,j){m.classList.toggle('is-on',j===k);if(j===k)m.removeAttribute('aria-hidden');else m.setAttribute('aria-hidden','true')});bs.forEach(function(b,j){b.classList.toggle('is-on',j===k);b.setAttribute('aria-current',j===k?'true':'false')});run()}
bs.forEach(function(b,j){b.addEventListener('click',function(){go(j)});var bar=b.querySelector('i');if(bar)bar.addEventListener('animationend',function(){if(b.classList.contains('is-run'))go(k+1)})});
function setP(p){paused=p;if(pp){pp.setAttribute('aria-pressed',p?'true':'false');pp.setAttribute('aria-label',pp.getAttribute(p?'data-play':'data-pause'))}run()}
if(pp)pp.addEventListener('click',function(){setP(!paused)});
function hold(o){h.classList.toggle('is-hold',o)}
h.addEventListener('mouseenter',function(){hold(true)});h.addEventListener('mouseleave',function(){hold(false)});
h.addEventListener('focusin',function(){hold(true)});h.addEventListener('focusout',function(){hold(false)});
d.addEventListener('visibilitychange',function(){hold(d.hidden)});
var sx=null,box=h.querySelector('.nm-slides');if(box){h.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')sx=e.clientX});h.addEventListener('pointerup',function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>50)go(k+(dx<0?1:-1))})}
setP(paused);go(0)});
function wide(j,n){var c=[];if(n>1&&((n%3===2&&j===0)||(n%3===1&&(j===0||j===n-1))))c.push('w3');if(n>1&&n%2===1&&j===0)c.push('w2');return c.join(' ')}
q('[data-nm-filter]').forEach(function(sec){var bs=q('.nm-chips button',sec),its=q('.nm-cards>li',sec),out=sec.querySelector('[data-nm-count]');
function pick(f){bs.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-f')===f?'true':'false')});var n=0,vis=[];its.forEach(function(it){var on=f==='all'||it.getAttribute('data-cat')===f;it.classList.remove('is-in');if(on){it.hidden=false;vis.push(it);it.style.setProperty('--i',String(Math.min(n,6)));n++;if(!reduce){void it.offsetWidth;it.classList.add('is-in')}}else it.hidden=true});vis.forEach(function(it,j){it.className=it.className.replace(/\\bw[23]\\b/g,'').trim();var w=wide(j,n);if(w)it.classList.add.apply(it.classList,w.split(' '));if(it.hidden===false&&!reduce)it.classList.add('is-in')});if(out)out.textContent=n+' '+out.getAttribute(n===1?'data-one':'data-many')}
bs.forEach(function(b){b.addEventListener('click',function(){pick(b.getAttribute('data-f'))})})});
var openS=null,back=null,pushed=false,html=d.documentElement;
function focusables(s){return q('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])',s).filter(function(x){return x.offsetParent!==null})}
function open(s,from,push){if(openS===s)return;if(openS)shut(true);openS=s;back=from||d.activeElement;q('img',s).forEach(function(im){im.loading='eager'});s.classList.add('is-open');s.setAttribute('aria-hidden','false');html.style.overflow='hidden';pushed=!!push;if(push)history.pushState(null,'','#'+s.id);setTimeout(function(){var x=s.querySelector('.nm-x');if(x)x.focus({preventScroll:true})},60)}
function shut(quiet){var s=openS;if(!s)return;openS=null;s.classList.remove('is-open');s.setAttribute('aria-hidden','true');html.style.overflow='';if(!quiet){if(pushed){pushed=false;history.back()}else if(location.hash==='#'+s.id)history.replaceState(null,'',location.pathname+location.search)}if(back&&back.focus&&!quiet)back.focus({preventScroll:true})}
var sheets=q('.nm-sheet');sheets.forEach(function(s){s.setAttribute('aria-hidden','true');q('[data-nm-close]',s).forEach(function(x){x.addEventListener('click',function(e){e.preventDefault();shut()})})});
q('a[data-nm-open]').forEach(function(a){a.addEventListener('click',function(e){var s=d.getElementById(a.getAttribute('href').slice(1));if(!s)return;e.preventDefault();open(s,a,true)})});
function fromHash(){var id=location.hash.slice(1),s=id&&d.getElementById(id);if(s&&s.classList.contains('nm-sheet'))open(s,null,false);else if(openS){pushed=false;shut(true)}}
W.addEventListener('popstate',fromHash);W.addEventListener('hashchange',fromHash);fromHash();
d.addEventListener('keydown',function(e){if(!openS)return;if(e.key==='Escape'){e.preventDefault();shut();return}if(e.key==='Tab'){var f=focusables(openS);if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
function mark(t,v){q('[data-nm-trip]',t).forEach(function(o){o.textContent=v});q('.nm-ticket',t).forEach(function(tk){tk.classList.add('has-trip');q('img[data-for]',tk).forEach(function(im){im.classList.toggle('is-on',im.getAttribute('data-for')===v)})})}
function choose(t,v){var sel=t.querySelector('form select'),ok=false;if(sel){[].forEach.call(sel.options,function(o){if(!o.disabled&&o.text.trim()===v){sel.value=o.value;ok=true}})}if(!ok){var ta=t.querySelector('form textarea');if(ta&&!ta.value)ta.value=(t.getAttribute('data-interest')||'')+': '+v}mark(t,v)}
q('[data-pick]').forEach(function(a){a.addEventListener('click',function(){var t=d.getElementById((a.getAttribute('href')||'').slice(1));if(openS){pushed=false;shut(true)}if(t)choose(t,a.getAttribute('data-pick'))})});
q('[data-nm-ask] form select').forEach(function(sel){sel.addEventListener('change',function(){var t=sel.closest('[data-nm-ask]'),v=sel.options[sel.selectedIndex];if(t&&v)mark(t,v.text.trim())})});
function follow(list,pics){var fs=q('[data-k]',pics),rs=q('[data-k]',list);if(!fs.length)return;rs.forEach(function(r){var k=r.getAttribute('data-k');function on(){if(!fs.some(function(f){return f.getAttribute('data-k')===k}))return;fs.forEach(function(f){f.classList.toggle('is-on',f.getAttribute('data-k')===k)});rs.forEach(function(x){x.classList.toggle('is-on',x===r)})}r.addEventListener('mouseenter',on);r.addEventListener('focusin',on)})}
q('[data-nm-svc]').forEach(function(s){var pics=s.querySelector('.nm-svc-pics');if(pics)follow(s.querySelector('.nm-svc-list'),pics)});
q('.menu-btn').forEach(function(b){b.addEventListener('click',function(){q('.nm-menu img').forEach(function(im){im.loading='eager'})})});
var mp=d.querySelector('.nm-menu-pic');if(mp)follow(d.querySelector('.nm-menu-links'),mp);
})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/** A small eight-point compass rose: the design's own mark. */
const Rose = ({ className = "nm-rose" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 1l2.6 12.4L31 16l-12.4 2.6L16 31l-2.6-12.4L1 16l12.4-2.6z" fill="currentColor" />
    <path d="M16 7l1.3 7.7L25 16l-7.7 1.3L16 25l-1.3-7.7L7 16l7.7-1.3z" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".55" transform="rotate(45 16 16)" />
  </svg>
);

type Words = {
  trips: string;
  all: string;
  from: string;
  view: string;
  ask: string;
  back: string;
  pause: string;
  play: string;
  slide: string;
  yourTrip: string;
  noTrip: string;
  dest: string;
  interest: string;
  one: string;
  many: string;
  stage: string;
  prev: string;
  next: string;
  scroll: string;
  type: string;
  price: string;
  details: string;
};
const WORDS: Record<string, Words> = {
  nl: { trips: "Bestemmingen", all: "Alle", from: "vanaf", view: "Bekijk de reis", ask: "Vraag deze reis aan", back: "Terug naar het overzicht", pause: "Pauzeer de diavoorstelling", play: "Speel de diavoorstelling af", slide: "Toon", yourTrip: "Jouw reis", noTrip: "Kies een bestemming in het overzicht of hieronder", dest: "Bestemming", interest: "Interesse in", one: "reis", many: "reizen", stage: "Etappe", prev: "Vorige", next: "Volgende", scroll: "Scroll", type: "Reisvorm", price: "Prijs", details: "Kenmerken" },
  en: { trips: "Destinations", all: "All", from: "from", view: "View the trip", ask: "Ask about this trip", back: "Back to the overview", pause: "Pause the slideshow", play: "Play the slideshow", slide: "Show", yourTrip: "Your trip", noTrip: "Choose a destination in the overview or below", dest: "Destination", interest: "Interested in", one: "trip", many: "trips", stage: "Stage", prev: "Previous", next: "Next", scroll: "Scroll", type: "Travel type", price: "Price", details: "Details" },
  de: { trips: "Reiseziele", all: "Alle", from: "ab", view: "Reise ansehen", ask: "Diese Reise anfragen", back: "Zurück zur Übersicht", pause: "Diashow anhalten", play: "Diashow abspielen", slide: "Zeige", yourTrip: "Ihre Reise", noTrip: "Wählen Sie ein Reiseziel in der Übersicht oder unten", dest: "Reiseziel", interest: "Interesse an", one: "Reise", many: "Reisen", stage: "Etappe", prev: "Zurück", next: "Weiter", scroll: "Scrollen", type: "Reiseart", price: "Preis", details: "Merkmale" },
  fr: { trips: "Destinations", all: "Tout", from: "dès", view: "Voir le voyage", ask: "Demander ce voyage", back: "Retour à l’aperçu", pause: "Mettre le diaporama en pause", play: "Lancer le diaporama", slide: "Afficher", yourTrip: "Votre voyage", noTrip: "Choisissez une destination dans l’aperçu ou ci-dessous", dest: "Destination", interest: "Intéressé par", one: "voyage", many: "voyages", stage: "Étape", prev: "Précédent", next: "Suivant", scroll: "Défiler", type: "Type de voyage", price: "Prix", details: "Caractéristiques" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;
const pad = (n: number) => String(n).padStart(2, "0");
const plain = (s: string) => s.replace(/\*/g, "");

/** A "from" price: the word is added unless the price already says so. */
const fromPrice = (c: Ctx, p: string) => (/^\s*(vanaf|from|ab|dès|à partir)/i.test(p) ? { word: "", value: p } : { word: words(c).from, value: p });

/* ---------- Data helpers ---------- */

/** Trip photographs are named after their place in the menu: art:menu<category>-<item>. */
const destRef = (cat: number, item: number) => `art:menu${cat}-${item}`;

type Trip = { id: string; cat: string; catN: number; n: number; k: number; name: string; desc: string; price: string | null; tags: string[]; p: Photo | null };

function tripsOf(c: Ctx, s: SectionOf<"menu">): Trip[] {
  const out: Trip[] = [];
  let k = 0;
  s.categories.forEach((cat, cn) =>
    cat.items.forEach((it, n) =>
      out.push({ id: `${s.id}-${cn}-${n}`, cat: cat.name, catN: cn, n, k: k++, name: it.name, desc: it.description, price: it.price ?? null, tags: it.tags ?? [], p: c.photo(destRef(cn, n)) }),
    ),
  );
  return out;
}

/** Which cards span two columns so that no row is left with a lonely card (3 columns, and 2 on a tablet). */
function wide(j: number, n: number) {
  const out: string[] = [];
  if (n > 1 && ((n % 3 === 2 && j === 0) || (n % 3 === 1 && (j === 0 || j === n - 1)))) out.push("w3");
  if (n > 1 && n % 2 === 1 && j === 0) out.push("w2");
  return out.join(" ");
}

const menuOf = (c: Ctx) => c.spec.sections.find((s): s is SectionOf<"menu"> => s.type === "menu" && s.categories.some((cat) => cat.items.length > 0));
const askOf = (c: Ctx) => c.spec.sections.find((s) => s.type === "booking") ?? c.spec.sections.find((s) => s.type === "contact" && s.showForm);

/** Labels in the navigation: a long menu title becomes "Destinations", not the kit's "Menu card". */
function navOf(c: Ctx) {
  const w = words(c);
  return c.nav.map((n) => {
    const s = c.spec.sections.find((x) => x.id === n.id);
    return s?.type === "menu" && n.label === c.t.kick.menu ? { ...n, label: w.trips } : n;
  });
}

/** Photographs reserved for the sections that ask for them by name, so the hero's extras never take them. */
function reserve(c: Ctx) {
  if (c.spec.sections.some((s) => s.type === "about")) c.photo("art:about2");
  if (c.spec.sections.some((s) => s.type === "cta")) c.photo("art:cta");
}

type Slide = { p: Photo; trip?: Trip };

function slidesOf(c: Ctx): Slide[] {
  reserve(c);
  const menu = menuOf(c);
  const out: Slide[] = [];
  if (menu) {
    const trips = tripsOf(c, menu).filter((t) => t.p);
    const byCat = menu.categories.map((_, cn) => trips.filter((t) => t.catN === cn));
    // One trip per travel type when there are several types, so the rail reads as a set of journeys.
    const types = byCat.filter((l) => l.length).length;
    const max = types >= 3 ? Math.min(5, types) : 5;
    for (let r = 0; out.length < max && r < 10; r++) byCat.forEach((list) => list[r] && out.length < max && out.push({ p: list[r].p!, trip: list[r] }));
  }
  const hero = c.photo(c.spec.hero.image);
  if (hero && !out.some((x) => x.p.src === hero.src)) out.unshift({ p: hero });
  while (out.length < 3) {
    const extra = c.spare();
    if (!extra) break;
    out.push({ p: extra });
  }
  return out.slice(0, 5);
}

/** The photograph a menu link previews: the section's own picture, else the opening's. */
function navPic(c: Ctx, id: string): Photo | null {
  const s = c.spec.sections.find((x) => x.id === id);
  if (!s) return null;
  if (s.type === "about") return c.photo(s.image);
  if (s.type === "gallery") return c.photo(s.images[0]);
  if (s.type === "menu") {
    for (let cn = 0; cn < s.categories.length; cn++) for (let n = 0; n < s.categories[cn].items.length; n++) {
      const p = c.photo(destRef(cn, n));
      if (p) return p;
    }
  }
  if (s.type === "services") for (let n = 0; n < s.items.length; n++) {
    const p = c.photo(`art:svc${n}`);
    if (p) return p;
  }
  return null;
}

/* ---------- Pieces ---------- */

function Head({ kicker, title, intro, id, num, center, split }: HeadProps & { num?: number; center?: boolean; split?: boolean }) {
  return (
    <header className={`nm-head${center ? " is-center" : ""}${split && intro ? " is-split" : ""}`}>
      {kicker ? (
        <p className="nm-kick" data-rv>
          {num !== undefined ? <b>{pad(num)}</b> : null}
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

const ArrowBtn = ({ href, children, variant = "fill", ...rest }: { href: string; children: ReactNode; variant?: "fill" | "ghost"; [k: string]: unknown }) => {
  const ext = /^https?:/.test(href);
  return (
    <a className={`btn nm-${variant}`} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
      <span className="nm-arr">
        <Arrow />
      </span>
    </a>
  );
};

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const nav = navOf(c);
  const pics = nav.map((n) => ({ id: n.id, p: navPic(c, n.id) }));
  const any = pics.find((x) => x.p)?.p ?? null;
  const open = b.openingHours?.find((l) => !/gesloten|closed|ferm[ée]|geschlossen/i.test(l));
  return (
    <>
      <header className="nm-hdr hdr">
        <div className="nm-wrap nm-hdr-in">
          <a href="#top" className="nm-logo" aria-label={c.name}>
            <MarkOr c={c}>
              <Rose />
            </MarkOr>
            <span>{c.name}</span>
          </a>
          <nav className="nm-links" aria-label={c.t.menu} data-nav>
            {nav.slice(0, 4).map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href={cta.href} className="btn nm-fill nm-hcta">
            {cta.label}
          </a>
          <button type="button" className="nm-burger menu-btn" aria-expanded="false" aria-controls="nm-menu">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="nm-menu" className="nm-menu" data-nav inert>
        <div className="nm-menu-in">
          <nav className="nm-menu-links" aria-label={c.t.menu}>
            {nav.map((n, k) => (
              <a key={n.id} href={`#${n.id}`} data-k={pics[k].p ? String(k) : undefined} style={i(k)}>
                <small>{pad(k + 1)}</small>
                <span>{n.label}</span>
              </a>
            ))}
          </nav>
          <div className="nm-menu-side">
            {any ? (
              <div className="nm-menu-pic">
                {pics.map((x, k) =>
                  x.p ? (
                    <span key={x.id} className={`nm-pf${k === pics.findIndex((y) => y.p) ? " is-on" : ""}`} data-k={k}>
                      <Pic p={x.p} sizes="34vw" />
                    </span>
                  ) : null,
                )}
              </div>
            ) : null}
            <div className="nm-menu-facts">
              <NowBadge c={c} className="nm-now" />
              {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
              {open ? <span>{open}</span> : null}
              {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
              {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
            </div>
            <div>
              <ArrowBtn href={cta.href}>{cta.label}</ArrowBtn>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const w = words(c);
  const slides = slidesOf(c);
  const len = plain(hero.headline).length;
  const size = len > 58 ? "is-s" : len > 30 ? "is-m" : undefined;
  const menu = menuOf(c);
  const list = !slides.length ? (menu ? tripsOf(c, menu).slice(0, 6).map((t) => ({ label: t.name, href: `#${t.id}` })) : offerWords(c, 6).map((x) => ({ label: x, href: "" }))) : [];
  const many = slides.length > 1;
  return (
    <section className={`nm-hero${slides.length ? "" : " no-pic"}`} data-nm-show={many ? "" : undefined} aria-label={plain(hero.headline)}>
      {slides.length ? (
        <div className="nm-slides">
          {slides.map((s, k) => (
            <figure key={k} className={`nm-slide${k === 0 ? " is-on" : ""}`}>
              <Pic p={s.p} eager={k === 0} sizes="100vw" />
            </figure>
          ))}
        </div>
      ) : (
        <div className="nm-grid" aria-hidden="true" />
      )}
      <div className="nm-wrap nm-hero-in">
        <div className="nm-hero-main">
          {hero.eyebrow ? (
            <p className="nm-kick" style={i(0)}>
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 className={size} style={i(1)}>
            {em(hero.headline)}
          </h1>
          <p className="nm-lede" style={i(2)}>
            {hero.subheadline}
          </p>
          <div className="nm-ctas" style={i(3)}>
            <ArrowBtn href={hero.primaryCta.href}>{hero.primaryCta.label}</ArrowBtn>
            {hero.secondaryCta ? (
              <a href={hero.secondaryCta.href} className="nm-link">
                {hero.secondaryCta.label} <Arrow />
              </a>
            ) : null}
          </div>
        </div>
        {slides.length ? (
          <div className="nm-hero-foot">
            {many ? (
              <div className="nm-rail">
                {slides.map((s, k) => (
                  <button key={k} type="button" data-to={k} className={k === 0 ? "is-on" : undefined} aria-current={k === 0 ? "true" : "false"} aria-label={`${w.slide} ${k + 1}/${slides.length}${s.trip ? `: ${s.trip.name}` : ""}`}>
                    <i aria-hidden="true" />
                    <small aria-hidden="true">
                      {pad(k + 1)} / {pad(slides.length)}
                    </small>
                    {s.trip ? <b aria-hidden="true">{s.trip.cat}</b> : null}
                  </button>
                ))}
                <button type="button" className="nm-pp" aria-pressed="false" aria-label={w.pause} data-pause={w.pause} data-play={w.play}>
                  <svg className="is-pause" viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M3 2h2.5v10H3zM8.5 2H11v10H8.5z" fill="currentColor" />
                  </svg>
                  <svg className="is-play" viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M3.5 2l8 5-8 5z" fill="currentColor" />
                  </svg>
                </button>
              </div>
            ) : (
              <span />
            )}
            {slides.some((s) => s.trip) ? (
              <div className="nm-metas">
                {slides.map((s, k) => (
                  <div key={k} className={`nm-meta${k === 0 ? " is-on" : ""}`} aria-hidden={k === 0 ? undefined : "true"}>
                    {s.trip ? (
                      <>
                        <small>{[s.trip.cat, ...s.trip.tags.slice(0, 2)].join("  ·  ")}</small>
                        <a href={`#${s.trip.id}`} data-nm-open tabIndex={k === 0 ? undefined : -1}>
                          {s.trip.name}
                          {s.trip.price ? (
                            <span>
                              {fromPrice(c, s.trip.price).word} {fromPrice(c, s.trip.price).value}
                            </span>
                          ) : null}
                        </a>
                      </>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : list.length ? (
          <div className="nm-hero-list">
            {list.map((x) =>
              x.href ? (
                <a key={x.label} href={x.href} data-nm-open>
                  {x.label}
                </a>
              ) : (
                <span key={x.label}>{x.label}</span>
              ),
            )}
          </div>
        ) : null}
      </div>
      {slides.length ? (
        <span className="nm-scroll" aria-hidden="true">
          {w.scroll}
        </span>
      ) : null}
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const nav = navOf(c);
  const name = c.name;
  return (
    <footer className="nm-foot">
      <div className="nm-wrap">
        <div className="nm-foot-top">
          <p>{c.spec.footer.blurb || c.spec.business.tagline || plain(c.spec.hero.headline)}</p>
          <div>
            <ArrowBtn href={cta.href}>{cta.label}</ArrowBtn>
          </div>
        </div>
        <div className="nm-foot-cols">
          <div>
            <h3>{c.t.explore}</h3>
            {nav.map((n) => (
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
        <p className="nm-foot-name" aria-hidden="true">
          {name}
          <span>.</span>
        </p>
        <Legal c={c} className="nm-legal" />
      </div>
    </footer>
  );
}

/** The request form with a ticket of the chosen trip: used by both the booking and the contact section. */
function Ask({ c, id, title, body, num, kind, options, kicker }: { c: Ctx; id: string; title: string; body: string; num: number; kind: "reservation" | "appointment" | "quote" | "order" | "message"; options: string[]; kicker: string }) {
  const w = words(c);
  const menu = menuOf(c);
  const trips = menu ? tripsOf(c, menu) : [];
  const names = new Set(trips.map((t) => t.name));
  // When the options are the trips, the field is called "Destination", not "Service".
  const isDest = options.length > 0 && options.some((o) => names.has(o));
  const ctx: Ctx = isDest ? { ...c, t: { ...c.t, service: w.dest } } : c;
  const withPics = trips.filter((t) => t.p);
  return (
    <section className="nm-sec nm-ask" id={id} data-nm-ask data-interest={w.interest}>
      <div className="nm-wrap nm-ask-grid">
        <div className="nm-ask-side nm-night">
          <Head kicker={kicker} title={title} num={num} />
          {body ? <p data-rv>{body}</p> : null}
          {trips.length ? (
            <div className={`nm-ticket${withPics.length ? "" : " no-pic"}`} data-rv>
              {withPics.length ? (
                <figure aria-hidden="true">
                  {withPics.map((t) => (
                    <img key={t.id} src={t.p!.src.replace(/([?&])w=\d+/, "$1w=240")} alt={t.p!.alt} data-for={t.name} loading="lazy" decoding="async" />
                  ))}
                </figure>
              ) : null}
              <div aria-live="polite">
                <small>{w.yourTrip}</small>
                <b data-nm-trip>{w.noTrip}</b>
              </div>
            </div>
          ) : null}
          {!c.spec.sections.some((x) => x.type === "hours") ? <Hours c={c} /> : null}
          <Reach c={c} />
        </div>
        <div className="nm-ask-form" data-rv>
          <DemoForm c={ctx} kind={kind} options={options} uid={`f-${id}`} />
        </div>
      </div>
    </section>
  );
}

export const nomad: Family = {
  key: "nomad",
  root: "d-nomad",
  fonts: ["Gloock", "Plus Jakarta Sans"],
  themeColor: "#141729",
  accent: "#c4502a",
  onAccent: "#ffffff",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "nm-wrap", eyebrow: "nm-kick", btn: "nm-fill", btnAlt: "nm-ghost", btnText: "nm-link" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    menu: (s, c, n) => {
      const trips = tripsOf(c, s);
      if (!trips.length) return null;
      const w = words(c);
      const cats = s.categories.map((cat, cn) => ({ name: cat.name, cn, count: cat.items.length })).filter((x) => x.count > 0);
      const ask = askOf(c);
      return (
        <section className="nm-sec nm-dest" id={s.id} data-nm-filter>
          <div className="nm-wrap">
            <Head kicker={w.trips} title={s.title} intro={s.intro} num={n + 1} split />
            {cats.length > 1 ? (
              <div className="nm-filter">
                <div className="nm-chips" role="group" aria-label={w.type}>
                  <button type="button" aria-pressed="true" data-f="all">
                    {w.all} <sup>{trips.length}</sup>
                  </button>
                  {cats.map((cat) => (
                    <button key={cat.cn} type="button" aria-pressed="false" data-f={String(cat.cn)}>
                      {cat.name} <sup>{cat.count}</sup>
                    </button>
                  ))}
                </div>
                <p className="nm-count" aria-live="polite" data-nm-count data-one={w.one} data-many={w.many}>
                  {trips.length} {trips.length === 1 ? w.one : w.many}
                </p>
              </div>
            ) : null}
            <ul className="nm-cards">
              {trips.map((t) => (
                <li key={t.id} data-cat={t.catN} className={wide(t.k, trips.length) || undefined}>
                  <a href={`#${t.id}`} className={`nm-card${t.p ? "" : ` no-pic t${t.k % 3}`}`} data-nm-open data-rv style={i(t.k % 3)}>
                    {t.p ? <Pic p={t.p} sizes="(min-width: 1100px) 31vw, (min-width: 640px) 48vw, 92vw" /> : <span className="nm-card-num" aria-hidden="true">{pad(t.k + 1)}</span>}
                    <span className="nm-card-top">
                      <span>{t.cat}</span>
                      {t.tags.length ? <span>{t.tags[t.tags.length - 1]}</span> : null}
                    </span>
                    <span className="nm-card-body">
                      <h3>{t.name}</h3>
                      {t.desc ? (
                        <span className="nm-card-desc">
                          <p>{t.desc}</p>
                        </span>
                      ) : null}
                      <span className="nm-card-foot">
                        {t.price ? (
                          <b>
                            {fromPrice(c, t.price).word ? <small>{fromPrice(c, t.price).word}</small> : null}
                            {fromPrice(c, t.price).value}
                          </b>
                        ) : t.tags.length > 1 ? (
                          <b>{t.tags[0]}</b>
                        ) : null}
                        <i aria-hidden="true">
                          <Arrow />
                        </i>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {s.note ? (
              <p className="nm-dest-note" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
          {trips.map((t) => (
            <div key={t.id} id={t.id} className="nm-sheet" role="dialog" aria-modal="true" aria-labelledby={`${t.id}-t`}>
              <a className="nm-sheet-scrim" href={`#${s.id}`} data-nm-close tabIndex={-1} aria-hidden="true" />
              <div className="nm-sheet-panel">
                <a className="nm-x" href={`#${s.id}`} data-nm-close aria-label={w.back}>
                  <Cross />
                </a>
                {t.p ? (
                  <figure className="nm-sheet-pic">
                    <Pic p={t.p} sizes="(min-width: 900px) 440px, 100vw" />
                  </figure>
                ) : (
                  <div className={`nm-sheet-pic no-pic`} aria-hidden="true">
                    <span>{pad(t.k + 1)}</span>
                  </div>
                )}
                <div className="nm-sheet-body">
                  <p className="nm-kick">
                    <b>{pad(t.k + 1)}</b>
                    {t.cat}
                  </p>
                  <h3 id={`${t.id}-t`}>{t.name}</h3>
                  {t.desc ? <p>{t.desc}</p> : null}
                  {t.price || t.tags.length ? (
                    <dl className="nm-spec">
                      <div>
                        <dt>{w.type}</dt>
                        <dd>{t.cat}</dd>
                      </div>
                      {t.price ? (
                        <div>
                          <dt>{w.price}</dt>
                          <dd>
                            {fromPrice(c, t.price).word} {fromPrice(c, t.price).value}
                          </dd>
                        </div>
                      ) : null}
                      {t.tags.length ? (
                        <div>
                          <dt>{w.details}</dt>
                          <dd>{t.tags.join(" · ")}</dd>
                        </div>
                      ) : null}
                    </dl>
                  ) : null}
                  <div className="nm-sheet-ctas">
                    {ask ? (
                      <ArrowBtn href={`#${ask.id}`} data-pick={t.name}>
                        {w.ask}
                      </ArrowBtn>
                    ) : null}
                    <a href={`#${s.id}`} className="nm-link" data-nm-close>
                      {w.back}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      );
    },
    about: (s, c, n) => {
      reserve(c);
      const a = c.photo(s.image);
      const b = a ? c.photo("art:about2") : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className={`nm-sec nm-story nm-tint${a ? "" : " is-solo"}`} id={s.id}>
          <div className="nm-wrap">
            <Head kicker={c.t.kick.about} title={s.title} num={n + 1} />
            <div className="nm-story-grid">
              {a ? (
                <figure className="nm-story-a" data-px data-rv>
                  <Pic p={a} sizes="(min-width: 1024px) 40vw, 100vw" />
                </figure>
              ) : null}
              <div className="nm-story-copy">
                <p className="nm-lead" data-rv>
                  {first}
                </p>
                {rest.map((x, k) => (
                  <p key={k} data-rv>
                    {x}
                  </p>
                ))}
                {s.highlights.length ? (
                  <ul className="nm-pins" data-rv>
                    {s.highlights.map((h, k) => (
                      <li key={h}>
                        <small>{pad(k + 1)}</small>
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {b ? (
                <figure className="nm-story-b" data-px data-rv>
                  <Pic p={b} sizes="(min-width: 1024px) 36vw, 100vw" />
                </figure>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    services: (s, c, n) => {
      const pics = s.items.map((_, k) => c.photo(`art:svc${k}`));
      const has = pics.some(Boolean);
      const first = pics.findIndex(Boolean);
      return (
        <section className="nm-sec nm-night" id={s.id} data-nm-svc>
          <div className="nm-wrap nm-svc-grid">
            <div className="nm-svc-side">
              <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} num={n + 1} />
              {has ? (
                <div className="nm-svc-pics" data-rv>
                  {pics.map((p, k) =>
                    p ? (
                      <span key={k} className={`nm-pf${k === first ? " is-on" : ""}`} data-k={k}>
                        <Pic p={p} sizes="34vw" />
                      </span>
                    ) : null,
                  )}
                </div>
              ) : null}
            </div>
            <ol className="nm-svc-list">
              {s.items.map((it, k) => (
                <li key={k} data-k={pics[k] ? String(k) : undefined} tabIndex={pics[k] ? 0 : undefined} data-rv style={i(k % 4)}>
                  <small>{pad(k + 1)}</small>
                  <div>
                    <h3>{it.title}</h3>
                    {it.description ? <p>{it.description}</p> : null}
                  </div>
                  {it.duration || it.price ? (
                    <p className="nm-svc-meta">
                      {it.duration ? <span>{it.duration}</span> : null}
                      {it.price ? <span>{it.price}</span> : null}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    },
    process: (s, c, n) => {
      const w = words(c);
      return (
        <section className="nm-sec" id={s.id}>
          <div className="nm-wrap">
            <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} num={n + 1} split />
            <ol className="nm-route" data-rv style={{ ["--n" as string]: s.steps.length }}>
              {s.steps.map((st, k) => (
                <li key={k} data-rv style={i(k)}>
                  <span className="nm-stop" aria-hidden="true" />
                  <small>
                    {w.stage} {pad(k + 1)}
                  </small>
                  <h3>{st.title}</h3>
                  {st.description ? <p>{st.description}</p> : null}
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    },
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`nm-show${p ? "" : " no-pic nm-sec"}`} id={s.id}>
          {p ? (
            <div className="nm-show-media" data-px>
              <Pic p={p} sizes="100vw" />
            </div>
          ) : null}
          <div className="nm-wrap nm-show-in">
            <p className="nm-kick" data-rv>
              {c.t.kick.showcase}
            </p>
            <h2 className={long(s.title)} data-rv>
              {em(s.title)}
            </h2>
            <div className="nm-show-copy">
              {s.body ? <p data-rv>{s.body}</p> : null}
              {s.cta ? (
                <div data-rv>
                  <ArrowBtn href={s.cta.href} variant="ghost">
                    {s.cta.label}
                  </ArrowBtn>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    statement: (s) => (
      <section className="nm-sec nm-statement" id={s.id}>
        <div className="nm-wrap">
          <Rose />
          <h2 className={long(s.title)} data-rv>
            {em(s.title)}
          </h2>
          {s.note ? (
            <p className="nm-kick" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    gallery: (s, c, n) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      const w = words(c);
      const track = `${s.id}-film`;
      return (
        <section className="nm-sec nm-tint" id={s.id}>
          <div className="nm-wrap nm-film-head">
            <Head kicker={c.t.kick.gallery} title={s.title} num={n + 1} />
            {pics.length > 2 ? (
              <div className="nm-arrows" data-rv>
                <button type="button" data-scroll="prev" aria-controls={track} aria-label={w.prev}>
                  <Arrow />
                </button>
                <button type="button" data-scroll="next" aria-controls={track} aria-label={w.next}>
                  <Arrow />
                </button>
              </div>
            ) : null}
          </div>
          <ul className="nm-film" id={track}>
            {pics.slice(0, 9).map((p, k) => (
              <li key={k} data-rv style={i(k % 4)}>
                <figure>
                  <div className="nm-frame">
                    <Pic p={p} sizes="(min-width: 700px) 40vw, 78vw" />
                  </div>
                  <figcaption>
                    <small>{pad(k + 1)}</small>
                    <span>{p.alt}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      );
    },
    features: (s, c, n) => (
      <section className="nm-sec" id={s.id}>
        <div className="nm-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} num={n + 1} split />
          <ul className="nm-feats">
            {s.items.map((it, k) => (
              <li key={k} data-rv style={i(k % 3)}>
                <div className="nm-feats-top">
                  <span className="nm-ico" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <small aria-hidden="true">{pad(k + 1)}</small>
                </div>
                <h3>{it.title}</h3>
                <p>{it.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    packages: (s, c, n) => {
      const ask = askOf(c);
      return (
        <section className="nm-sec nm-tint" id={s.id}>
          <div className="nm-wrap">
            <Head kicker={c.t.kick.packages} title={s.title} intro={s.intro} num={n + 1} split />
            <ul className="nm-pass-list">
              {s.items.map((it, k) => (
                <li key={k} data-rv style={i(k % 3)}>
                  <div className={`nm-pass${it.featured ? " is-featured" : ""}`}>
                    <p className="nm-pass-top">
                      <span>{pad(k + 1)}</span>
                      {it.featured ? <b>{c.t.popular}</b> : null}
                    </p>
                    <h3>{it.name}</h3>
                    <div>
                      {it.description ? <p style={{ color: "var(--z-dim)" }}>{it.description}</p> : null}
                      {it.features.length ? (
                        <ul style={{ marginTop: it.description ? 18 : 0 }}>
                          {it.features.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                    <div className="nm-pass-price" style={{ ["--pass-cut" as string]: "var(--bone)" }}>
                      {it.price ? (
                        <>
                          <b>{it.price}</b>
                          {it.unit ? <span>{it.unit}</span> : null}
                        </>
                      ) : (
                        <span>{c.t.onRequest}</span>
                      )}
                      {ask ? (
                        <a href={`#${ask.id}`} className="nm-link" style={{ marginLeft: "auto" }}>
                          {c.t.contact} <Arrow />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            {s.note ? (
              <p className="nm-note" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    faq: (s, c, n) => (
      <section className="nm-sec" id={s.id}>
        <div className="nm-wrap nm-faq-grid">
          <Head kicker={c.t.kick.faq} title={s.title} num={n + 1} />
          <div className="nm-acc" data-acc>
            {s.items.map((it, k) => (
              <details key={k} data-rv style={i(k % 4)}>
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
    hours: (s, c, n) => (
      <section className="nm-sec nm-tint" id={s.id}>
        <div className="nm-wrap nm-visit">
          <div className="nm-visit-copy">
            <Head kicker={c.t.kick.hours} title={s.title} num={n + 1} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="nm-board nm-night" data-rv>
            <div className="nm-board-top">
              <b>{c.t.hours}</b>
              <NowBadge c={c} className="nm-now" />
            </div>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p className="z-note">{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    booking: (s, c, n) => <Ask c={c} id={s.id} title={s.title} body={s.body} num={n + 1} kind={s.kind} options={s.options} kicker={c.t.kick.booking} />,
    contact: (s, c, n) =>
      s.showForm ? (
        <Ask c={c} id={s.id} title={s.title} body={s.body} num={n + 1} kind="message" options={[]} kicker={c.t.kick.contact} />
      ) : (
        <section className="nm-sec nm-tint" id={s.id}>
          <div className="nm-wrap nm-visit">
            <div className="nm-visit-copy">
              <Head kicker={c.t.kick.contact} title={s.title} num={n + 1} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              <Reach c={c} />
            </div>
            {c.spec.business.openingHours?.length && !c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") ? (
              <div className="nm-board nm-night" data-rv>
                <div className="nm-board-top">
                  <b>{c.t.hours}</b>
                  <NowBadge c={c} className="nm-now" />
                </div>
                <Hours c={c} />
              </div>
            ) : null}
          </div>
        </section>
      ),
    cta: (s, c) => {
      reserve(c);
      const p = c.photo("art:cta");
      return (
        <section className={`nm-sec nm-cta${p ? " has-pic" : ""}`} id={s.id}>
          {p ? (
            <div className="nm-cta-media" data-px>
              <Pic p={p} sizes="100vw" />
            </div>
          ) : null}
          <div className="nm-wrap">
            <Rose />
            <h2 className={long(s.title)} data-rv>
              {em(s.title)}
            </h2>
            {s.body ? <p data-rv>{s.body}</p> : null}
            <div data-rv>
              <ArrowBtn href={s.cta.href}>{s.cta.label}</ArrowBtn>
            </div>
          </div>
        </section>
      );
    },
  },
};
