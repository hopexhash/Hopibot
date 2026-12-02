import type { ReactNode } from "react";
import { Btn, DemoForm, em, heroFacts, Hours, i, Icon, Initial, Legal, long, Pic, tel, type Ctx, type Family, type HeadProps, type Photo, type SectionOf } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Vitalis: an original template (no portfolio demo). Premium medical care that earns trust by
 * being clear: white, cool porcelain, a clinical-but-warm cobalt and one fresh aqua. A geometric
 * display face set light, with the emphasised words in a firm weight of the same face, over a
 * neutral grotesk. Signature details: an opening where an appointment card (a two-step request)
 * overlaps the photograph, which bleeds to the edge of the screen; a fine aqua measuring scale;
 * a treatment index whose rows open a detail panel with duration and price and a "plan this
 * treatment" link that fills in the request; price lists in tabs with a sliding pill; a visit
 * explained along a line that draws itself; a week of opening hours with today marked. Made
 * for dentists, physiotherapists, skin and medical clinics. Trust comes from real information
 * only: hours, reach, process, prices and answers from the business's own record.
 */

const CSS = `
.d-vitalis{--white:#ffffff;--porc:#f3f6fa;--mist:#e7eef7;--line:#dde5ef;--line2:#c8d4e3;--ink:#0c1e3c;--text:#2a3b55;--dim:#56667e;--blue:#2a5bd7;--blue-d:#1f47b0;--blue-l:#e3ebfc;--aqua:#3fd0c9;--aqua-l:#d9f5f3;--aqua-d:#0a7a74;--navy:#0b1f3f;--navy2:#13305c;--card:var(--porc);--disp:"Sora",ui-sans-serif,system-ui,sans-serif;--body:"Inter",ui-sans-serif,system-ui,sans-serif;--pad:clamp(20px,5vw,72px);--max:1360px;--hd:76px;--sec:clamp(84px,10vw,150px);--ease:cubic-bezier(.2,.7,.2,1);--z-bg2:var(--porc);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--blue);--z-on-accent:#ffffff;--z-display:var(--disp);--z-display-weight:300;--z-radius:22px;--z-field-radius:12px;--z-ico-radius:50%;--z-sec:var(--sec);--z-h3:clamp(19px,1.5vw,22px);--z-statement:clamp(30px,3.8vw,56px);background:var(--white);color:var(--text);font-family:var(--body);font-size:clamp(15.5px,1vw,16.5px);line-height:1.65;font-feature-settings:"cv11" 1,"ss01" 1}
.d-vitalis ::selection{background:var(--aqua-l);color:var(--ink)}
.d-vitalis [hidden]{display:none!important}
.d-vitalis :focus-visible{outline:2px solid var(--blue);outline-offset:3px}
.d-vitalis section[id]{scroll-margin-top:calc(var(--hd) + 8px)}
.d-vitalis h1,.d-vitalis h2,.d-vitalis h3{font-family:var(--disp);color:var(--ink);overflow-wrap:break-word;text-wrap:balance}
.d-vitalis h1,.d-vitalis h2{font-weight:300;letter-spacing:-.042em;line-height:1.04}
.d-vitalis h3{font-weight:500;letter-spacing:-.02em;line-height:1.2}
.d-vitalis h1 em,.d-vitalis h2 em{font-style:normal;font-weight:600;color:var(--blue);letter-spacing:-.05em}
.d-vitalis h2{font-size:clamp(34px,4.3vw,62px)}
.d-vitalis h2.is-long{font-size:clamp(28px,3.2vw,46px);line-height:1.1}
.d-vitalis p{text-wrap:pretty}
.d-vitalis .vt-wrap{position:relative;width:min(100%,var(--max));margin-inline:auto;padding-inline:var(--pad)}
.d-vitalis .vt-cap{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--blue-d)}
.demo-js .d-vitalis [data-rv]{transform:translateY(16px);transition:opacity .8s var(--ease),transform .9s var(--ease);transition-delay:calc(var(--i,0) * 80ms)}
.demo-js .d-vitalis [data-rv].in{transform:none}
.d-vitalis main>section{--card:var(--porc);--z-bg2:var(--porc);background:var(--white)}
.d-vitalis main>section:nth-of-type(odd):not(.vt-hero){--card:var(--white);--z-bg2:var(--white);background:var(--porc)}
.d-vitalis .vt-sec{position:relative;padding-block:var(--sec)}
.d-vitalis main>section+section{border-top:1px solid var(--line)}
.d-vitalis main>.vt-hero+section{border-top:0}

/* plus mark, ruler, icons */
.d-vitalis .vt-plus{position:relative;display:inline-grid;place-items:center;flex:none;width:22px;height:22px;border-radius:50%;background:var(--aqua-l);color:var(--aqua-d)}
.d-vitalis .vt-plus svg{width:12px;height:12px}
.d-vitalis .vt-arrow{width:18px;height:18px;flex:none;transition:transform .45s var(--ease)}
.d-vitalis .vt-tick{display:inline-grid;place-items:center;flex:none;width:22px;height:22px;border-radius:50%;background:var(--aqua-l);color:var(--aqua-d)}
.d-vitalis .vt-tick svg{width:12px;height:12px}

/* buttons */
.d-vitalis .btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 24px;border:1px solid transparent;border-radius:14px;font-family:var(--body);font-size:15px;font-weight:600;letter-spacing:-.005em;line-height:1.2;text-align:center;cursor:pointer;transition:background-color .35s var(--ease),border-color .35s,color .35s,box-shadow .35s}
.d-vitalis .vt-fill{background:var(--blue);color:#ffffff;box-shadow:0 14px 28px -18px rgba(42,91,215,.9)}
.d-vitalis .vt-fill:hover{background:var(--blue-d)}
.d-vitalis .vt-line{border-color:var(--line2);background:var(--white);color:var(--ink)}
.d-vitalis .vt-line:hover{border-color:var(--blue);color:var(--blue-d)}
.d-vitalis .btn .vt-bp{display:grid;place-items:center;width:26px;height:26px;margin-right:-8px;border-radius:50%;background:var(--aqua);color:var(--navy);transition:transform .5s var(--ease)}
.d-vitalis .btn .vt-bp svg{width:13px;height:13px}
.d-vitalis .btn:hover .vt-bp{transform:rotate(90deg)}
.d-vitalis .vt-line .vt-bp{background:var(--blue-l);color:var(--blue)}
.d-vitalis .vt-text{display:inline-flex;align-items:center;gap:10px;min-height:44px;color:var(--blue-d);font-weight:600;text-decoration:underline;text-decoration-color:var(--aqua);text-decoration-thickness:2px;text-underline-offset:6px;transition:color .3s,text-underline-offset .3s}
.d-vitalis .vt-text:hover{color:var(--ink);text-underline-offset:9px}
.d-vitalis .vt-text:hover .vt-arrow{transform:translateX(4px)}

/* header */
.d-vitalis .vt-hdr{position:sticky;top:0;z-index:60;background:rgba(255,255,255,.9);-webkit-backdrop-filter:saturate(1.5) blur(14px);backdrop-filter:saturate(1.5) blur(14px);border-bottom:1px solid transparent;transition:border-color .3s,box-shadow .3s,background-color .3s}
.d-vitalis.is-scrolled .vt-hdr{border-bottom-color:var(--line);box-shadow:0 12px 30px -26px rgba(12,30,60,.55)}
.d-vitalis.menu-open .vt-hdr{background:var(--white);border-bottom-color:var(--line);box-shadow:none}
.d-vitalis .vt-bar{display:flex;align-items:center;gap:clamp(10px,1.6vw,22px);height:var(--hd)}
.d-vitalis .vt-logo{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto}
.d-vitalis .vt-mark{position:relative;display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:13px;background:var(--blue);color:#ffffff;font-family:var(--disp);font-size:19px;font-weight:600}
.d-vitalis .vt-mark::after{content:"";position:absolute;top:-4px;right:-4px;width:13px;height:13px;border:3px solid var(--white);border-radius:50%;background:var(--aqua)}
.d-vitalis .vt-logo-t{display:grid;min-width:0;line-height:1.15}
.d-vitalis .vt-logo-t b{display:block;overflow:hidden;font-family:var(--disp);font-size:17px;font-weight:600;letter-spacing:-.02em;color:var(--ink);white-space:nowrap;text-overflow:ellipsis}
.d-vitalis .vt-logo-t small{overflow:hidden;font-size:12.5px;color:var(--dim);white-space:nowrap;text-overflow:ellipsis}
.d-vitalis .vt-links{display:none}
.d-vitalis .vt-links a{display:inline-flex;align-items:center;min-height:44px;padding:0 clamp(9px,.9vw,14px);border-radius:12px;font-size:15px;font-weight:500;color:var(--text);white-space:nowrap;transition:background-color .3s,color .3s}
.d-vitalis .vt-links a:hover{background:var(--porc);color:var(--ink)}
.d-vitalis .vt-hphone{display:none;align-items:center;gap:10px;min-height:44px;font-size:15px;font-weight:600;color:var(--ink);white-space:nowrap}
.d-vitalis .vt-hphone>span:first-child,.d-vitalis .vt-call>span:first-child{display:grid;place-items:center;width:40px;height:40px;border:1px solid var(--line2);border-radius:50%;color:var(--blue)}
.d-vitalis .vt-hphone svg,.d-vitalis .vt-call svg{width:17px;height:17px}
.d-vitalis .vt-hphone:hover>span:first-child{border-color:var(--blue)}
.d-vitalis .vt-hphone>span+span{display:none}
.d-vitalis .vt-hcta{display:none;min-height:48px;padding:0 20px;white-space:nowrap}
.d-vitalis .vt-burger{display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:0 8px 0 18px;border:1px solid var(--line2);border-radius:999px;background:var(--white);font-size:14.5px;font-weight:600;color:var(--ink)}
.d-vitalis .vt-burger i{position:relative;display:block;width:32px;height:32px;border-radius:50%;background:var(--blue)}
.d-vitalis .vt-burger i::before,.d-vitalis .vt-burger i::after{content:"";position:absolute;left:9px;right:9px;height:2px;border-radius:2px;background:#ffffff;transition:transform .4s var(--ease),top .4s var(--ease)}
.d-vitalis .vt-burger i::before{top:12px}
.d-vitalis .vt-burger i::after{top:18px}
.d-vitalis .vt-burger[aria-expanded="true"] i::before{top:15px;transform:rotate(45deg)}
.d-vitalis .vt-burger[aria-expanded="true"] i::after{top:15px;transform:rotate(-45deg)}
@media (min-width:640px){.d-vitalis .vt-hcta{display:inline-flex}}
@media (min-width:1120px){.d-vitalis .vt-links{display:flex;gap:2px}.d-vitalis .vt-burger{display:none}.d-vitalis .vt-hphone{display:inline-flex}.d-vitalis .vt-logo{margin-right:0;flex:0 1 auto;max-width:280px}.d-vitalis .vt-links{margin-inline:auto}}
@media (min-width:1560px){.d-vitalis .vt-hphone>span+span{display:inline}}
@media (max-width:420px){.d-vitalis .vt-burger{padding-left:14px}.d-vitalis .vt-logo-t small{display:none}}

/* mobile sheet */
.d-vitalis .vt-sheet{position:fixed;inset:0;z-index:55;display:flex;flex-direction:column;padding:calc(var(--hd) + 8px) var(--pad) 116px;background:var(--white);overflow-y:auto;overscroll-behavior:contain;opacity:0;visibility:hidden;transform:translateY(-10px);transition:opacity .35s var(--ease),transform .45s var(--ease),visibility 0s linear .45s}
.d-vitalis .vt-sheet.is-open{opacity:1;visibility:visible;transform:none;transition:opacity .35s var(--ease),transform .45s var(--ease),visibility 0s}
.d-vitalis .vt-sheet nav{display:grid}
.d-vitalis .vt-sheet nav a{display:grid;grid-template-columns:36px minmax(0,1fr) 40px;align-items:center;gap:12px;min-height:68px;border-bottom:1px solid var(--line);font-family:var(--disp);font-size:clamp(21px,5.6vw,26px);font-weight:400;letter-spacing:-.025em;color:var(--ink)}
.d-vitalis .vt-sheet nav a i{font-family:var(--body);font-size:12px;font-style:normal;font-weight:600;letter-spacing:.08em;color:var(--aqua-d)}
.d-vitalis .vt-sheet nav a>span:last-child{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--porc);color:var(--blue)}
.d-vitalis .vt-sheet nav a svg{width:16px;height:16px}
.d-vitalis .vt-sheet-foot{display:grid;gap:12px;margin-top:28px}
.d-vitalis .vt-sheet-foot .btn{width:100%;min-height:58px}
.d-vitalis .vt-sheet-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-top:6px;font-size:14px;color:var(--dim)}
.demo-js .d-vitalis .vt-sheet nav a{opacity:0;transform:translateY(10px);transition:opacity .5s var(--ease),transform .6s var(--ease);transition-delay:calc(var(--i,0) * 45ms + 80ms)}
.demo-js .d-vitalis .vt-sheet.is-open nav a{opacity:1;transform:none}
@media (min-width:1120px){.d-vitalis .vt-sheet{display:none}}

/* now badge */
.d-vitalis .vt-now{display:inline-flex;align-items:center;gap:8px;min-height:30px;padding:0 12px;border-radius:999px;background:var(--porc);font-size:12.5px;font-weight:600;color:var(--text);white-space:nowrap}
.d-vitalis .vt-now::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--line2)}
.d-vitalis .vt-now.is-open{background:var(--aqua-l);color:var(--aqua-d)}
.d-vitalis .vt-now.is-open::before{background:var(--aqua);box-shadow:0 0 0 4px rgba(63,208,201,.25)}

/* hero */
.d-vitalis .vt-hero{position:relative;padding-top:clamp(24px,3vw,40px);background:var(--white)}
.d-vitalis .vt-hero-grid{display:grid;gap:clamp(36px,5vw,56px)}
.d-vitalis .vt-hero-copy{display:grid;gap:clamp(20px,2.2vw,28px);align-content:center;justify-items:start;min-width:0}
.d-vitalis .vt-eyebrow{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.d-vitalis .vt-chip{display:inline-flex;align-items:center;gap:10px;min-height:36px;padding:0 16px 0 7px;border:1px solid var(--line);border-radius:999px;background:var(--white);font-size:13.5px;font-weight:500;color:var(--text)}
.d-vitalis .vt-hero h1{max-width:13.5em;font-size:clamp(42px,5.7vw,88px);line-height:1.01;letter-spacing:-.048em}
.d-vitalis .vt-hero h1.is-m{font-size:clamp(38px,4.8vw,74px)}
.d-vitalis .vt-hero h1.is-s{font-size:clamp(32px,3.9vw,58px);line-height:1.06}
.d-vitalis .vt-lede{max-width:46ch;font-size:clamp(16.5px,1.25vw,19px);line-height:1.6;color:var(--dim)}
.d-vitalis .vt-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px}
.d-vitalis .vt-assure{display:flex;flex-wrap:wrap;gap:10px 22px;padding-top:6px;font-size:14.5px;font-weight:500;color:var(--text)}
.d-vitalis .vt-assure li{display:inline-flex;align-items:center;gap:10px}
.d-vitalis .vt-hero-media{position:relative;min-width:0}
.d-vitalis .vt-hero-pic{position:relative;overflow:hidden;margin-inline:calc(-1 * var(--pad));aspect-ratio:4/3;background:var(--mist)}
.d-vitalis .vt-hero-pic img{width:100%;height:100%;object-fit:cover}
.demo-js .d-vitalis .vt-hero-pic img{animation:vtZoom 1.8s var(--ease) both}
@keyframes vtZoom{from{transform:scale(1.06);opacity:.4}to{transform:none;opacity:1}}
.d-vitalis .vt-hero-pic figcaption{position:absolute;top:18px;right:18px;display:inline-flex;align-items:center;min-height:34px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.92);font-size:13px;font-weight:600;color:var(--ink)}
.d-vitalis .vt-ruler{display:none}
.d-vitalis .vt-hero-panel{position:relative;overflow:hidden;margin-inline:calc(-1 * var(--pad));min-height:220px;background:radial-gradient(120% 90% at 85% 10%,#3f72e6 0%,rgba(42,91,215,0) 60%),linear-gradient(160deg,var(--blue) 0%,var(--navy2) 100%)}
.d-vitalis .vt-hero-panel::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at center,rgba(255,255,255,.22) 1.2px,transparent 1.6px) 0 0/28px 28px;-webkit-mask-image:linear-gradient(200deg,#000 0%,transparent 70%);mask-image:linear-gradient(200deg,#000 0%,transparent 70%)}
.d-vitalis .vt-panel-top{position:relative;z-index:1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:22px var(--pad);color:#ffffff;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.d-vitalis .vt-panel-top .vt-now{background:rgba(255,255,255,.14);color:#ffffff;letter-spacing:0;text-transform:none}
.d-vitalis .vt-panel-top .vt-now.is-open::before{box-shadow:none}
.d-vitalis .vt-quick{position:relative;z-index:2;display:grid;gap:18px;margin:-64px 0 0;padding:clamp(20px,2.2vw,28px);border-radius:24px;background:var(--white);box-shadow:0 40px 80px -42px rgba(12,30,60,.5),0 0 0 1px rgba(12,30,60,.07)}
.d-vitalis .vt-hero.is-plain .vt-quick{margin-top:-120px}
.d-vitalis .vt-quick-top{display:flex;align-items:baseline;justify-content:space-between;gap:16px}
.d-vitalis .vt-quick h2{font-size:clamp(20px,1.6vw,23px);font-weight:500;letter-spacing:-.025em;line-height:1.2}
.d-vitalis .vt-quick-n{display:none;font-family:var(--disp);font-size:14px;color:var(--dim);font-variant-numeric:tabular-nums}
.d-vitalis .vt-quick-n b{font-weight:600;color:var(--blue)}
.d-vitalis .vt-qsteps{display:none;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px;font-weight:500;color:var(--dim)}
.d-vitalis .vt-qsteps li{display:grid;gap:8px}
.d-vitalis .vt-qsteps i{display:block;height:3px;border-radius:3px;background:var(--line);overflow:hidden}
.d-vitalis .vt-qsteps i::after{content:"";display:block;height:100%;background:var(--aqua);transform:scaleX(0);transform-origin:left;transition:transform .6s var(--ease)}
.d-vitalis .vt-qsteps li.is-on{color:var(--ink)}
.d-vitalis .vt-qsteps li.is-on i::after,.d-vitalis .vt-qsteps li.is-done i::after{transform:none}
.d-vitalis .vt-quick.is-steps .vt-qsteps{display:grid}
.d-vitalis .vt-quick.is-steps .vt-quick-n{display:inline}
.d-vitalis .vt-quick .z-form{gap:16px}
.d-vitalis .vt-quick .z-fields{gap:12px}
.d-vitalis .vt-quick .z-field textarea{min-height:76px}
.d-vitalis .vt-qnav{display:flex;align-items:center;gap:10px}
.d-vitalis .vt-qnav .btn{flex:1}
.d-vitalis .vt-back{min-height:54px;padding:0 18px;border:1px solid var(--line2);border-radius:14px;background:var(--white);font-size:14.5px;font-weight:600;color:var(--ink)}
.d-vitalis .vt-back:hover{border-color:var(--blue)}
.d-vitalis .vt-quick.is-steps .z-form>.btn[type=submit]{display:none}
.d-vitalis .vt-quick.is-steps[data-step="2"] .z-form>.btn[type=submit]{display:inline-flex}
.d-vitalis .vt-quick.is-picked,.d-vitalis .vt-card.is-picked{box-shadow:0 40px 80px -42px rgba(12,30,60,.5),0 0 0 3px var(--aqua)}
.d-vitalis .vt-hero-foot{margin-top:clamp(36px,5vw,72px);border-top:1px solid var(--line);background:var(--porc)}
.d-vitalis .vt-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-vitalis .vt-facts>div{display:grid;grid-template-columns:44px minmax(0,1fr);gap:2px 14px;align-items:center;padding:22px 0}
.d-vitalis .vt-facts>div+div{border-top:1px solid var(--line)}
.d-vitalis .vt-facts span{grid-row:span 2;display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line2);border-radius:50%;background:var(--white);color:var(--blue)}
.d-vitalis .vt-facts span svg{width:18px;height:18px}
.d-vitalis .vt-facts dt{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--dim)}
.d-vitalis .vt-facts dd{margin:0;font-weight:500;color:var(--ink);overflow-wrap:anywhere}
.d-vitalis .vt-facts a{text-decoration:underline;text-decoration-color:var(--aqua);text-underline-offset:4px}
@media (min-width:700px){.d-vitalis .vt-hero-pic{aspect-ratio:16/10;margin-inline:0;border-radius:26px}.d-vitalis .vt-hero-panel{margin-inline:0;border-radius:26px;min-height:300px}.d-vitalis .vt-quick{width:min(460px,86%);margin:-110px 0 0 28px}.d-vitalis .vt-hero.is-plain .vt-quick{margin-top:-190px}.d-vitalis .vt-facts>div+div{border-top:0}.d-vitalis .vt-facts>div{padding:26px 20px 26px 0}}
@media (min-width:1000px){
.d-vitalis .vt-hero-grid{grid-template-columns:minmax(0,5fr) minmax(0,6fr);align-items:stretch;gap:clamp(56px,6vw,104px)}
.d-vitalis .vt-hero-copy{padding-block:clamp(12px,2vw,32px) clamp(48px,5vw,80px)}
.d-vitalis .vt-hero-media{margin-right:calc(-1 * (var(--pad) + max(0px,(100vw - var(--max)) / 2)));min-height:clamp(560px,calc(100svh - var(--hd) - 130px),780px)}
.d-vitalis .vt-hero-pic,.d-vitalis .vt-hero-panel{position:absolute;inset:0 0 0 0;aspect-ratio:auto;border-radius:30px 0 0 30px;margin:0}
.d-vitalis .vt-quick{position:absolute;left:clamp(-88px,-5vw,-48px);bottom:clamp(24px,3vw,40px);width:min(400px,62%);margin:0}
.d-vitalis .vt-hero.is-plain .vt-quick{margin:0;left:auto;right:clamp(40px,6vw,120px);top:50%;bottom:auto;transform:translateY(-50%);width:min(420px,70%)}
.d-vitalis .vt-panel-top{padding:30px 40px}
.d-vitalis .vt-ruler{display:block;position:absolute;left:-30px;top:0;width:12px;height:min(46%,320px);background:repeating-linear-gradient(180deg,var(--aqua-d) 0 1px,transparent 1px 12px) right/6px 100% no-repeat,repeating-linear-gradient(180deg,var(--aqua-d) 0 1px,transparent 1px 60px) right/12px 100% no-repeat;opacity:.55}
.d-vitalis .vt-hero.is-plain .vt-ruler{display:none}
.d-vitalis .vt-hero-foot{margin-top:0}
}

/* section heads */
.d-vitalis .vt-head{display:grid;gap:18px;max-width:58rem;margin-bottom:clamp(36px,5vw,68px)}
.d-vitalis .vt-head>p:last-child:not(.vt-kick){max-width:52ch;font-size:clamp(16px,1.15vw,18px);color:var(--dim)}
.d-vitalis .vt-kick{display:inline-flex;align-items:center;gap:10px;justify-self:start;font-size:12.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--blue-d)}
@media (min-width:1000px){.d-vitalis .vt-head.is-split{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:clamp(40px,6vw,96px);align-items:end;max-width:none}.d-vitalis .vt-head.is-split .vt-kick{grid-column:1/-1}.d-vitalis .vt-head.is-split>p:last-child:not(.vt-kick){padding-bottom:8px}}
.d-vitalis .z-head{max-width:58rem}

/* treatment index */
.d-vitalis .vt-svc{display:grid;gap:clamp(16px,2vw,24px)}
.d-vitalis .vt-svc-list{display:none}
.d-vitalis .vt-svc-cards{display:grid;gap:clamp(16px,2vw,24px)}
.d-vitalis .vt-svc-card{display:grid;align-content:start;overflow:hidden;border:1px solid var(--line);border-radius:24px;background:var(--card)}
.d-vitalis .vt-svc-card figure{overflow:hidden;aspect-ratio:16/10;background:var(--mist)}
.d-vitalis .vt-svc-card figure img{width:100%;height:100%;object-fit:cover}
.d-vitalis .vt-svc-body{display:grid;gap:16px;align-content:start;padding:clamp(22px,3vw,36px)}
.d-vitalis .vt-svc-top{display:flex;align-items:center;justify-content:space-between;font-family:var(--disp);font-size:14px;color:var(--dim);font-variant-numeric:tabular-nums}
.d-vitalis .vt-ico{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--blue-l);color:var(--blue)}
.d-vitalis .vt-ico svg{width:21px;height:21px}
.d-vitalis .vt-svc-body h3{font-size:clamp(24px,2.3vw,34px);font-weight:300;letter-spacing:-.035em}
.d-vitalis .vt-svc-body>p{max-width:56ch;color:var(--dim)}
.d-vitalis .vt-meta{display:flex;flex-wrap:wrap;gap:10px}
.d-vitalis .vt-meta>div{display:grid;gap:2px;min-width:132px;padding:12px 16px;border:1px solid var(--line);border-radius:14px;background:var(--white)}
.d-vitalis .vt-meta dt{font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--dim)}
.d-vitalis .vt-meta dd{margin:0;font-family:var(--disp);font-size:17px;font-weight:500;color:var(--ink);font-variant-numeric:tabular-nums}
@media (min-width:700px){.d-vitalis .vt-svc-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.d-vitalis .vt-svc-cards.is-1{grid-template-columns:1fr}}
@media (max-width:999px){.d-vitalis .vt-svc.is-tabs .vt-svc-card[hidden]{display:grid!important}}
@media (min-width:1000px){
.d-vitalis .vt-svc.is-tabs{grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(40px,5vw,80px);align-items:start}
.d-vitalis .vt-svc.is-tabs .vt-svc-list{display:grid;border-top:1px solid var(--line)}
.d-vitalis .vt-svc.is-tabs .vt-svc-cards{display:block;position:sticky;top:calc(var(--hd) + 24px)}
.d-vitalis .vt-svc.is-tabs .vt-svc-card:not([hidden]){animation:vtIn .6s var(--ease) both}
.d-vitalis .vt-svc.is-tabs .vt-svc-card figure{aspect-ratio:16/9}.d-vitalis .vt-svc-cards.is-1 .vt-svc-card.has-pic{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.d-vitalis .vt-svc-cards.is-1 .vt-svc-card figure{aspect-ratio:auto;min-height:100%}
}
@keyframes vtIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.d-vitalis .vt-svc-list button{position:relative;display:grid;grid-template-columns:40px minmax(0,1fr) auto 28px;align-items:center;gap:14px;width:100%;min-height:76px;padding:16px 4px 16px 0;border:0;border-bottom:1px solid var(--line);background:none;text-align:left;color:var(--text);transition:color .3s}
.d-vitalis .vt-svc-list button::before{content:"";position:absolute;left:-18px;top:18px;bottom:18px;width:3px;border-radius:3px;background:var(--aqua);transform:scaleY(0);transition:transform .45s var(--ease)}
.d-vitalis .vt-svc-n{font-family:var(--disp);font-size:13px;color:var(--dim);font-variant-numeric:tabular-nums}
.d-vitalis .vt-svc-t{font-family:var(--disp);font-size:clamp(19px,1.55vw,23px);font-weight:400;letter-spacing:-.025em;color:var(--ink);transition:color .3s}
.d-vitalis .vt-svc-p{font-size:14px;color:var(--dim);white-space:nowrap;font-variant-numeric:tabular-nums}
.d-vitalis .vt-svc-list button>svg{width:18px;height:18px;color:var(--line2);transition:transform .45s var(--ease),color .3s}
.d-vitalis .vt-svc-list button:hover .vt-svc-t{color:var(--blue-d)}
.d-vitalis .vt-svc-list button[aria-selected="true"]::before{transform:none}
.d-vitalis .vt-svc-list button[aria-selected="true"] .vt-svc-t{color:var(--blue);font-weight:500}
.d-vitalis .vt-svc-list button[aria-selected="true"]>svg{color:var(--blue);transform:translateX(4px)}

/* price lists */
.d-vitalis .vt-price-top{display:grid;grid-template-columns:minmax(0,1fr);gap:22px;margin-bottom:clamp(28px,3.4vw,44px)}.d-vitalis .vt-price-top>*{min-width:0}
.d-vitalis .vt-price-top .vt-head{margin-bottom:0}
@media (min-width:1000px){.d-vitalis .vt-price-top{grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:40px}}
.d-vitalis .vt-tabs{position:relative;display:flex;gap:4px;width:max-content;max-width:100%;padding:5px;overflow-x:auto;border:1px solid var(--line);border-radius:999px;background:var(--card);scrollbar-width:none}
.d-vitalis .vt-tabs::-webkit-scrollbar{display:none}
.d-vitalis .vt-tabs button{position:relative;z-index:1;flex:none;min-height:46px;padding:0 20px;border:0;border-radius:999px;background:none;font-size:14.5px;font-weight:600;color:var(--text);white-space:nowrap;transition:color .35s,background-color .35s}
.d-vitalis .vt-tabs button:hover{color:var(--blue-d)}
.d-vitalis .vt-tabs button[aria-selected="true"]{background:var(--blue);color:#ffffff}
.d-vitalis .vt-tabs.is-live button[aria-selected="true"]{background:none}
.d-vitalis .vt-tabs-ind{position:absolute;top:5px;bottom:5px;left:0;width:var(--w,0);border-radius:999px;background:var(--blue);box-shadow:0 10px 20px -12px rgba(42,91,215,.9);transform:translateX(var(--x,0));transition:transform .5s var(--ease),width .5s var(--ease);opacity:0}
.d-vitalis .vt-tabs.is-live .vt-tabs-ind{opacity:1}
.d-vitalis .vt-prices{padding:clamp(6px,1vw,12px) clamp(20px,3vw,40px);border:1px solid var(--line);border-radius:26px;background:var(--card)}
.d-vitalis .vt-prices ul{display:grid;column-gap:clamp(32px,5vw,72px)}
@media (min-width:900px){.d-vitalis .vt-prices ul{grid-template-columns:repeat(2,minmax(0,1fr))}}
.d-vitalis .vt-prices li{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;gap:4px 20px;padding:22px 0;border-bottom:1px solid var(--line)}
@media (min-width:900px){.d-vitalis .vt-prices li:nth-last-child(-n+2):nth-child(odd),.d-vitalis .vt-prices li:last-child{border-bottom:0}}
@media (max-width:899px){.d-vitalis .vt-prices li:last-child{border-bottom:0}}
.d-vitalis .vt-prices h3{font-family:var(--body);font-size:16.5px;font-weight:600;letter-spacing:-.01em;color:var(--ink)}
.d-vitalis .vt-prices li p{grid-column:1;font-size:14.5px;color:var(--dim)}
.d-vitalis .vt-prices b{grid-row:1;grid-column:2;font-family:var(--disp);font-size:18px;font-weight:500;color:var(--ink);white-space:nowrap;font-variant-numeric:tabular-nums}
.d-vitalis .vt-tags{grid-column:1;display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.d-vitalis .vt-tags span{padding:3px 10px;border-radius:999px;background:var(--aqua-l);font-size:12px;font-weight:600;color:var(--aqua-d)}
.d-vitalis .vt-fine{display:flex;gap:12px;align-items:flex-start;max-width:80ch;margin-top:24px;font-size:14.5px;color:var(--dim)}
.d-vitalis .vt-fine svg{flex:none;width:18px;height:18px;margin-top:3px;color:var(--blue)}

/* packages */
.d-vitalis .vt-packs{display:grid;gap:clamp(16px,2vw,24px);grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));align-items:stretch}
.d-vitalis .vt-pack{position:relative;display:grid;grid-template-rows:auto auto 1fr auto;gap:18px;padding:clamp(26px,3vw,38px);border:1px solid var(--line);border-radius:26px;background:var(--card)}
.d-vitalis .vt-pack h3{font-size:21px}
.d-vitalis .vt-pack-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;color:var(--dim)}
.d-vitalis .vt-pack-price b{font-family:var(--disp);font-size:clamp(38px,3.4vw,52px);font-weight:300;letter-spacing:-.045em;line-height:1;color:var(--ink)}
.d-vitalis .vt-pack-price em{font-style:normal;font-family:var(--disp);font-size:24px;font-weight:300;color:var(--ink)}
.d-vitalis .vt-pack>p{color:var(--dim)}
.d-vitalis .vt-checks{display:grid;gap:12px;align-content:start;padding-top:18px;border-top:1px solid var(--line)}
.d-vitalis .vt-checks li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:12px;font-size:15px}
.d-vitalis .vt-pack .vt-flag{position:absolute;top:22px;right:22px;display:inline-flex;align-items:center;min-height:28px;padding:0 12px;border-radius:999px;background:var(--aqua);font-size:12px;font-weight:700;color:var(--navy)}
.d-vitalis .vt-pack.is-featured{border-color:var(--blue);background:var(--blue);color:#e8eefc;box-shadow:0 40px 70px -40px rgba(42,91,215,.8)}
.d-vitalis .vt-pack.is-featured h3,.d-vitalis .vt-pack.is-featured .vt-pack-price b,.d-vitalis .vt-pack.is-featured .vt-pack-price em{color:#ffffff}
.d-vitalis .vt-pack.is-featured .vt-pack-price,.d-vitalis .vt-pack.is-featured>p{color:#d9e3fb}
.d-vitalis .vt-pack.is-featured .vt-checks{border-color:rgba(255,255,255,.22)}
.d-vitalis .vt-pack.is-featured .vt-tick{background:rgba(255,255,255,.16);color:#ffffff}
.d-vitalis .vt-pack.is-featured .vt-text{color:#ffffff}
.d-vitalis .vt-pack .vt-text{justify-self:start}

/* features */
.d-vitalis .vt-feats{display:grid;gap:clamp(14px,1.6vw,20px);grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))}
.d-vitalis .vt-feats.is-4{grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
@media (min-width:1100px){.d-vitalis .vt-feats.is-4{grid-template-columns:repeat(4,minmax(0,1fr))}}
.d-vitalis .vt-feat{position:relative;display:grid;gap:14px;align-content:start;padding:clamp(24px,2.6vw,32px);border:1px solid var(--line);border-radius:24px;background:var(--card);transition:transform .5s var(--ease),box-shadow .5s var(--ease),border-color .3s}
.d-vitalis .vt-feat:hover{border-color:var(--line2);box-shadow:0 30px 50px -40px rgba(12,30,60,.5)}
.d-vitalis .vt-feat>small{position:absolute;top:26px;right:26px;font-family:var(--disp);font-size:13px;color:var(--dim);font-variant-numeric:tabular-nums}
.d-vitalis .vt-feat .vt-ico{margin-bottom:12px}
.d-vitalis .vt-feat p{color:var(--dim)}@media (max-width:699px){.d-vitalis .vt-feat{grid-template-columns:48px minmax(0,1fr);column-gap:16px;row-gap:6px;padding:22px}.d-vitalis .vt-feat .vt-ico{grid-row:span 2;margin:0}.d-vitalis .vt-feat>small{display:none}.d-vitalis .vt-feat h3{padding-top:2px}}

/* about */
.d-vitalis .vt-about{display:grid;gap:clamp(40px,6vw,96px)}
@media (min-width:1000px){.d-vitalis .vt-about{grid-template-columns:minmax(0,5fr) minmax(0,6fr);align-items:center}.d-vitalis .vt-about.is-solo{grid-template-columns:minmax(0,5fr) minmax(0,6fr);align-items:start}}
@media (max-width:999px){.d-vitalis .vt-about.is-solo{gap:16px}}
.d-vitalis .vt-about-pic{position:relative}
.d-vitalis .vt-about-pic figure{overflow:hidden;aspect-ratio:4/5;border-radius:28px;background:var(--mist)}
.d-vitalis .vt-about-pic img{width:100%;height:100%;object-fit:cover}
.d-vitalis .vt-about-pic::before{content:"";position:absolute;left:-18px;bottom:28px;width:12px;height:40%;background:repeating-linear-gradient(180deg,var(--aqua-d) 0 1px,transparent 1px 12px) right/6px 100% no-repeat,repeating-linear-gradient(180deg,var(--aqua-d) 0 1px,transparent 1px 60px) right/12px 100% no-repeat;opacity:.5}
.d-vitalis .vt-about-copy{display:grid;gap:20px;align-content:start}
.d-vitalis .vt-about-copy .vt-head{margin-bottom:8px}
.d-vitalis .vt-about-copy>p{max-width:58ch;color:var(--dim)}
.d-vitalis .vt-about-copy>p.vt-lead{font-size:clamp(18px,1.4vw,21px);line-height:1.55;color:var(--ink)}
.d-vitalis .vt-hl{display:grid;gap:0;margin-top:10px;border-top:1px solid var(--line)}
@media (min-width:640px){.d-vitalis .vt-hl{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px}}
.d-vitalis .vt-hl li{display:flex;align-items:center;gap:12px;padding:16px 0;border-bottom:1px solid var(--line);font-weight:500;color:var(--ink)}

/* team */
.d-vitalis .vt-team{display:grid;gap:clamp(20px,2.4vw,32px);grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
@media (min-width:1000px){.d-vitalis .vt-team.is-3{grid-template-columns:repeat(3,minmax(0,1fr))}.d-vitalis .vt-team.is-4{grid-template-columns:repeat(4,minmax(0,1fr))}}
.d-vitalis .vt-person{display:grid;gap:16px;align-content:start}
.d-vitalis .vt-person figure{position:relative;overflow:hidden;aspect-ratio:4/5;border-radius:24px;background:var(--mist)}
.d-vitalis .vt-person img{width:100%;height:100%;object-fit:cover;transition:transform 1s var(--ease)}
.d-vitalis .vt-person:hover img{transform:scale(1.035)}
.d-vitalis .vt-person h3{font-size:clamp(20px,1.6vw,23px)}
.d-vitalis .vt-role{display:inline-flex;align-items:center;gap:9px;margin-top:6px;font-size:14px;font-weight:600;color:var(--blue-d)}
.d-vitalis .vt-role::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--aqua)}
.d-vitalis .vt-person>p{color:var(--dim);font-size:15px}
.d-vitalis .vt-person.is-card{padding:clamp(24px,2.6vw,32px);border:1px solid var(--line);border-radius:24px;background:var(--card)}
.d-vitalis .vt-mono{display:grid;place-items:center;width:68px;height:68px;border-radius:50%;background:var(--blue-l);font-family:var(--disp);font-size:24px;font-weight:400;letter-spacing:-.03em;color:var(--blue)}

/* process */
.d-vitalis .vt-steps-box{position:relative}.d-vitalis .vt-steps{position:relative;display:grid;gap:0}
.d-vitalis .vt-steps>li{position:relative;display:grid;gap:10px;align-content:start;padding:0 0 36px 84px}
.d-vitalis .vt-steps>li:last-child{padding-bottom:0}
.d-vitalis .vt-step-n{position:absolute;left:0;top:0;display:grid;place-items:center;width:58px;height:58px;border:1px solid var(--line2);border-radius:50%;background:var(--white);font-family:var(--disp);font-size:16px;font-weight:500;color:var(--blue);font-variant-numeric:tabular-nums;transition:background-color .5s,color .5s,border-color .5s}
.d-vitalis .vt-steps>li.in .vt-step-n{border-color:var(--blue)}
.d-vitalis .vt-steps>li:last-child.in .vt-step-n{background:var(--blue);color:#ffffff}
.d-vitalis .vt-steps h3{padding-top:14px;font-size:clamp(19px,1.5vw,22px)}
.d-vitalis .vt-steps p{max-width:36ch;color:var(--dim)}
.d-vitalis .vt-rail{position:absolute;left:29px;top:29px;bottom:40px;width:1px;background:var(--line2)}
.d-vitalis .vt-rail i{position:absolute;inset:0;background:var(--aqua-d);transform:scaleY(0);transform-origin:top;transition:transform 1.8s var(--ease) .2s}
.d-vitalis .vt-rail.in i,html:not(.demo-js) .d-vitalis .vt-rail i{transform:none}
.demo-js .d-vitalis .vt-rail[data-rv]{opacity:1;transform:none}
@media (min-width:900px){
.d-vitalis .vt-steps{grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:clamp(20px,3vw,48px)}
.d-vitalis .vt-steps.is-wrap{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:48px}
.d-vitalis .vt-steps>li{padding:84px 0 0}
.d-vitalis .vt-rail{left:29px;right:calc((100% - (var(--n) - 1) * clamp(20px,3vw,48px)) / var(--n) - 29px);top:29px;bottom:auto;width:auto;height:1px}
.d-vitalis .vt-rail i{transform:scaleX(0);transform-origin:left}
.d-vitalis .vt-steps-box.is-wrap .vt-rail{display:none}
.d-vitalis .vt-steps h3{padding-top:0}
}

/* faq */
.d-vitalis .vt-faq{display:grid;gap:clamp(36px,5vw,64px)}
@media (min-width:1000px){.d-vitalis .vt-faq{grid-template-columns:minmax(0,4fr) minmax(0,7fr);align-items:start}.d-vitalis .vt-faq-side{position:sticky;top:calc(var(--hd) + 32px)}}
.d-vitalis .vt-faq-side .vt-head{margin-bottom:28px}
.d-vitalis .vt-help{display:grid;gap:12px;justify-items:start;padding:clamp(22px,2.4vw,30px);border:1px solid var(--line);border-radius:22px;background:var(--card)}
.d-vitalis .vt-help h3{font-size:19px}
.d-vitalis .vt-help p{color:var(--dim);font-size:15px}
.d-vitalis .vt-help-row{display:flex;flex-wrap:wrap;gap:8px 18px}
.d-vitalis .vt-acc{display:grid;gap:12px}
.d-vitalis .vt-acc details{border:1px solid var(--line);border-radius:20px;background:var(--card);transition:border-color .3s,box-shadow .4s}
.d-vitalis .vt-acc details[open]{border-color:var(--line2);box-shadow:0 26px 50px -40px rgba(12,30,60,.45)}
.d-vitalis .vt-acc summary{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:64px;padding:18px 20px 18px clamp(20px,2.4vw,28px);font-family:var(--disp);font-size:clamp(17px,1.35vw,19.5px);font-weight:400;letter-spacing:-.02em;line-height:1.35;color:var(--ink);cursor:pointer;list-style:none}
.d-vitalis .vt-acc summary::-webkit-details-marker{display:none}
.d-vitalis .vt-acc summary i{position:relative;flex:none;width:38px;height:38px;border:1px solid var(--line2);border-radius:50%;transition:background-color .35s,border-color .35s,transform .45s var(--ease)}
.d-vitalis .vt-acc summary i::before,.d-vitalis .vt-acc summary i::after{content:"";position:absolute;left:12px;right:12px;top:18px;height:1.5px;border-radius:2px;background:var(--blue);transition:transform .45s var(--ease),background-color .35s}
.d-vitalis .vt-acc summary i::after{transform:rotate(90deg)}
.d-vitalis .vt-acc summary:hover i{border-color:var(--blue)}
.d-vitalis .vt-acc details[open] summary i{background:var(--blue);border-color:var(--blue);transform:rotate(180deg)}
.d-vitalis .vt-acc details[open] summary i::before,.d-vitalis .vt-acc details[open] summary i::after{background:#ffffff}
.d-vitalis .vt-acc details[open] summary i::after{transform:none}
.d-vitalis .vt-acc details>p{max-width:66ch;padding:0 clamp(20px,2.4vw,28px) 24px;color:var(--dim)}

/* reach, hours */
.d-vitalis .vt-reach{display:grid;gap:4px;font-style:normal}
.d-vitalis .vt-reach>*{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:center;gap:14px;min-height:56px;color:var(--ink);font-weight:500;overflow-wrap:anywhere}
.d-vitalis .vt-reach>*>span:first-child{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line2);border-radius:50%;background:var(--white);color:var(--blue)}
.d-vitalis .vt-reach svg{width:18px;height:18px}
.d-vitalis .vt-reach a:hover>span:last-child{color:var(--blue-d)}
.d-vitalis .vt-split{display:grid;gap:clamp(36px,5vw,80px)}
@media (min-width:1000px){.d-vitalis .vt-split{grid-template-columns:minmax(0,5fr) minmax(0,6fr);align-items:start}}
@media (min-width:1000px){.d-vitalis .vt-split.is-solo{grid-template-columns:1fr}.d-vitalis .vt-split.is-solo .vt-reach{grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}}.d-vitalis .vt-split-copy{display:grid;gap:22px;align-content:start}
.d-vitalis .vt-split-copy .vt-head{margin-bottom:4px}.d-vitalis .vt-split-copy h2{font-size:clamp(32px,3.5vw,54px)}.d-vitalis .vt-opts{display:grid;gap:14px}.d-vitalis .vt-opts>p{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--aqua)}.d-vitalis .vt-opts ul{display:flex;flex-wrap:wrap;gap:8px}.d-vitalis .vt-opts li{display:inline-flex;align-items:center;min-height:38px;padding:0 16px;border:1px solid rgba(255,255,255,.18);border-radius:999px;font-size:14.5px;color:#ffffff}
.d-vitalis .vt-split-copy>p{max-width:52ch;color:var(--dim)}
.d-vitalis .vt-card{padding:clamp(22px,3vw,40px);border:1px solid var(--line);border-radius:26px;background:var(--card);transition:box-shadow .5s}
.d-vitalis .vt-card-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}
.d-vitalis .vt-card-top h3{font-size:20px}
.d-vitalis .vt-week{border:0}
.d-vitalis .vt-week div{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:52px;padding:0 16px;border:0;border-radius:14px;font-variant-numeric:tabular-nums}
.d-vitalis .vt-week div:nth-child(odd){background:var(--porc)}
.d-vitalis main>section:nth-of-type(even) .vt-week div:nth-child(odd){background:var(--white)}
.d-vitalis .vt-week dt{font-weight:500;color:var(--ink)}
.d-vitalis .vt-week dd{color:var(--dim);text-align:right}
.d-vitalis .vt-week div.is-today{background:var(--blue)!important;color:#ffffff}
.d-vitalis .vt-week div.is-today dt,.d-vitalis .vt-week div.is-today dd{color:#ffffff}
.d-vitalis .vt-week div.is-today dt::after{content:var(--today);margin-left:10px;padding:2px 8px;border-radius:999px;background:var(--aqua);font-size:11px;font-weight:700;letter-spacing:.04em;color:var(--navy)}
.d-vitalis .vt-tbc{color:var(--dim)}

/* booking (navy) */
.d-vitalis main>section.vt-navy:nth-of-type(n){--card:var(--white);background:var(--navy);color:#cfd9ea;border-top:0}
.d-vitalis .vt-navy h2{color:#ffffff}
.d-vitalis .vt-navy h2 em{color:var(--aqua)}
.d-vitalis .vt-navy .vt-kick{color:var(--aqua)}
.d-vitalis .vt-navy .vt-kick .vt-plus{background:rgba(63,208,201,.16);color:var(--aqua)}
.d-vitalis .vt-navy .vt-split-copy>p{color:#c3cfe3}
.d-vitalis .vt-navy .vt-reach>*{color:#ffffff}
.d-vitalis .vt-navy .vt-reach>*>span:first-child{border-color:rgba(255,255,255,.22);background:transparent;color:var(--aqua)}
.d-vitalis .vt-navy .vt-week div:nth-child(odd){background:rgba(255,255,255,.06)}
.d-vitalis .vt-navy .vt-week dt{color:#ffffff}
.d-vitalis .vt-navy .vt-week dd{color:#c3cfe3}
.d-vitalis .vt-navy .vt-now{background:rgba(255,255,255,.1);color:#ffffff}
.d-vitalis .vt-navy .vt-card{border-color:transparent;box-shadow:0 50px 90px -50px rgba(0,0,0,.6)}
.d-vitalis .vt-navy::before{content:"";position:absolute;right:0;top:0;width:min(46vw,640px);height:100%;background:radial-gradient(circle at center,rgba(255,255,255,.13) 1.2px,transparent 1.6px) 0 0/28px 28px;-webkit-mask-image:linear-gradient(225deg,#000,transparent 65%);mask-image:linear-gradient(225deg,#000,transparent 65%);pointer-events:none}

/* forms */
.d-vitalis .z-field label{font-size:13px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--ink)}
.d-vitalis .z-field input,.d-vitalis .z-field select,.d-vitalis .z-field textarea{min-height:52px;border-color:var(--line2);border-radius:12px;background:var(--white);transition:border-color .3s,box-shadow .3s}
.d-vitalis .z-field select{padding-right:42px;background-image:linear-gradient(45deg,transparent 50%,var(--blue) 50%),linear-gradient(135deg,var(--blue) 50%,transparent 50%);background-position:calc(100% - 22px) 50%,calc(100% - 16px) 50%;background-size:6px 6px;background-repeat:no-repeat}
.d-vitalis .z-field input:hover,.d-vitalis .z-field select:hover,.d-vitalis .z-field textarea:hover{border-color:var(--blue)}
.d-vitalis .z-field :focus-visible{outline:0;border-color:var(--blue);box-shadow:0 0 0 4px var(--blue-l)}
.d-vitalis .form-status{border:0;border-radius:12px;background:var(--aqua-l);color:var(--ink)}
.d-vitalis .form-note{color:var(--dim)}

/* statement, cta */
.d-vitalis .vt-state{display:grid;justify-items:center;gap:24px;text-align:center}
.d-vitalis .vt-state h2{max-width:24ch;font-size:var(--z-statement);line-height:1.12}
.d-vitalis .vt-cta{position:relative;display:grid;gap:28px;overflow:hidden;padding:clamp(36px,6vw,80px);border-radius:32px;background:linear-gradient(150deg,var(--blue) 0%,var(--navy2) 100%);color:#dfe7fa}
.d-vitalis .vt-cta::after{content:"";position:absolute;right:0;top:0;width:60%;height:100%;background:radial-gradient(circle at center,rgba(255,255,255,.2) 1.2px,transparent 1.6px) 0 0/26px 26px;-webkit-mask-image:linear-gradient(225deg,#000,transparent 70%);mask-image:linear-gradient(225deg,#000,transparent 70%);pointer-events:none}
.d-vitalis .vt-cta>*{position:relative;z-index:1}
.d-vitalis .vt-cta h2{max-width:18ch;color:#ffffff}
.d-vitalis .vt-cta h2 em{color:var(--aqua)}
.d-vitalis .vt-cta p{max-width:46ch;font-size:clamp(16px,1.2vw,18.5px)}
.d-vitalis .vt-cta .vt-fill{background:#ffffff;color:var(--blue-d);box-shadow:none}
.d-vitalis .vt-cta .vt-fill:hover{background:var(--aqua-l)}
@media (min-width:1000px){.d-vitalis .vt-cta{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);align-items:end}.d-vitalis .vt-cta-side{display:grid;gap:26px;justify-items:start}}
.d-vitalis .vt-cta-side{display:grid;gap:22px;justify-items:start}

/* phone carousels */
@media (max-width:699px){
.d-vitalis .vt-svc.is-tabs .vt-svc-cards,.d-vitalis .vt-team{display:flex;gap:12px;margin-inline:calc(-1 * var(--pad));padding:4px var(--pad) 12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);scrollbar-width:none;overscroll-behavior-x:contain}
.d-vitalis .vt-svc.is-tabs .vt-svc-cards::-webkit-scrollbar,.d-vitalis .vt-team::-webkit-scrollbar{display:none}
.d-vitalis .vt-svc.is-tabs .vt-svc-card,.d-vitalis .vt-team>li{flex:0 0 84%;scroll-snap-align:start}
.d-vitalis .vt-team>li{flex-basis:78%}
.d-vitalis .vt-svc.is-tabs .vt-meta>div{flex:1;min-width:0;padding:10px 14px}.d-vitalis .vt-svc.is-tabs .vt-meta dd{font-size:15.5px}
}
@media (max-width:999px){.d-vitalis .vt-about-pic::before{display:none}}
/* gallery */
.d-vitalis .vt-gal{display:grid;gap:clamp(10px,1.2vw,16px);grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:clamp(150px,22vw,260px);grid-auto-flow:dense}
.d-vitalis .vt-gal figure{overflow:hidden;border-radius:20px;background:var(--mist)}
.d-vitalis .vt-gal img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.d-vitalis .vt-gal figure:hover img{transform:scale(1.03)}
.d-vitalis .vt-gal figure:first-child{grid-column:span 2;grid-row:span 2}
.d-vitalis .vt-gal.is-1{grid-auto-rows:auto}.d-vitalis .vt-gal.is-1 figure{aspect-ratio:16/9;grid-row:auto}
.d-vitalis .vt-gal.is-2 figure:first-child{grid-column:auto}
.d-vitalis .vt-gal.is-4 figure:last-child,.d-vitalis .vt-gal.is-6 figure:last-child{grid-column:span 2}
@media (min-width:900px){.d-vitalis .vt-gal{grid-template-columns:repeat(4,minmax(0,1fr))}.d-vitalis .vt-gal.is-2{grid-template-columns:repeat(2,minmax(0,1fr))}.d-vitalis .vt-gal.is-3 figure:not(:first-child),.d-vitalis .vt-gal.is-4 figure:nth-child(2){grid-column:span 2}.d-vitalis .vt-gal.is-4 figure:last-child{grid-column:auto}.d-vitalis .vt-gal.is-6 figure:last-child{grid-column:1/-1}.d-vitalis .vt-gal.is-7 figure:nth-child(n+6){grid-column:span 2}}
/* default sections, made native */
.d-vitalis .z-gal .z-pic{border-radius:20px}
.d-vitalis .z-showcase h2{color:#ffffff}.d-vitalis .z-showcase h2 em{color:var(--aqua)}
.d-vitalis .z-showcase.has-pic::after{background:linear-gradient(180deg,rgba(11,31,63,.1),rgba(11,31,63,.78))}
.d-vitalis .z-show-in .btn.vt-line{background:#ffffff;border-color:#ffffff;color:var(--ink)}
.d-vitalis .z-quotes blockquote{padding:28px;border:1px solid var(--line);border-radius:22px;background:var(--card)}
.d-vitalis .z-quotes blockquote>p{font-weight:300;letter-spacing:-.02em}
.d-vitalis .z-channel{border-radius:22px;background:var(--card)}
.d-vitalis .z-ico{border:0;background:var(--blue-l);color:var(--blue)}
.d-vitalis .z-ba{border-radius:22px}
.d-vitalis .z-ba figcaption{border-radius:10px;background:rgba(11,31,63,.78)}
.d-vitalis .z-pack{border-radius:24px}

/* footer */
.d-vitalis .vt-foot{position:relative;overflow:hidden;padding:clamp(72px,9vw,128px) 0 120px;background:var(--navy);color:#c3cfe3}
.d-vitalis .vt-foot-top{display:grid;gap:36px;padding-bottom:clamp(44px,5vw,72px);border-bottom:1px solid rgba(255,255,255,.14)}
@media (min-width:1000px){.d-vitalis .vt-foot-top{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);align-items:end}}
.d-vitalis .vt-foot-top h2{max-width:16ch;color:#ffffff;font-size:clamp(32px,3.8vw,56px)}
.d-vitalis .vt-foot-top h2 em{color:var(--aqua)}
.d-vitalis .vt-foot-act{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
@media (min-width:1000px){.d-vitalis .vt-foot-act{justify-content:flex-end}}
.d-vitalis .vt-foot .vt-line{border-color:rgba(255,255,255,.28);background:transparent;color:#ffffff}
.d-vitalis .vt-foot .vt-line:hover{border-color:var(--aqua);color:#ffffff}
.d-vitalis .vt-foot .vt-line .vt-bp{background:rgba(255,255,255,.12);color:var(--aqua)}
.d-vitalis .vt-foot-grid{display:grid;gap:36px 28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));padding-block:clamp(44px,5vw,72px)}
.d-vitalis .vt-foot-grid>div{display:grid;gap:10px;align-content:start}
.d-vitalis .vt-foot-grid h3{margin-bottom:6px;font-family:var(--body);font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--aqua)}
.d-vitalis .vt-foot-grid a,.d-vitalis .vt-foot-grid span{font-size:15px;overflow-wrap:anywhere}
.d-vitalis .vt-foot-grid a{display:inline-flex;align-items:center;min-height:32px;color:#ffffff}
.d-vitalis .vt-foot-grid a:hover{color:var(--aqua)}
.d-vitalis .vt-foot-brand{display:flex;align-items:center;gap:14px;color:#ffffff}
.d-vitalis .vt-foot-brand .vt-mark::after{border-color:var(--navy)}
.d-vitalis .vt-foot-brand b{font-family:var(--disp);font-size:18px;font-weight:600;letter-spacing:-.02em}
.d-vitalis .vt-foot-name{display:block;margin:0 0 28px;font-family:var(--disp);font-size:clamp(44px,10.5vw,170px);font-weight:600;letter-spacing:-.06em;line-height:.9;color:#ffffff;opacity:.07;white-space:nowrap;overflow:hidden}
.d-vitalis .vt-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;font-size:13px;color:#9fb0cb}
.d-vitalis .vt-legal a{text-decoration:underline;text-underline-offset:3px}
@media (max-width:699px){.d-vitalis .vt-foot{padding-bottom:132px}}
`
  .replace(/\n/g, "")
  .replace(/\/\*[^*]*\*\//g, "");

/**
 * Behaviour: the opening's appointment card becomes a two-step request (the fields of the
 * form split at the name field: first what and when, then who), the treatment index answers
 * the arrow keys up and down and a #hash, "plan this treatment" fills in the request where it
 * lands, and price tabs get a pill that slides to the chosen tab.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-vitalis');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
q('.vt-quick').forEach(function(card){var f=card.querySelector('form');if(!f)return;var fs=q('.z-field',f),k=-1;fs.forEach(function(x,n){if(k<0&&x.querySelector('[name=name]'))k=n});if(k<1)return;
var a=fs.slice(0,k),b=fs.slice(k),sub=f.querySelector('button[type=submit]'),nav=d.createElement('div');nav.className='vt-qnav';
var bk=d.createElement('button');bk.type='button';bk.className='vt-back';bk.textContent=card.getAttribute('data-back');
var nx=d.createElement('button');nx.type='button';nx.className='btn vt-fill';nx.textContent=card.getAttribute('data-next');
nav.appendChild(bk);nav.appendChild(nx);f.insertBefore(nav,sub);card.classList.add('is-steps');
var li=q('.vt-qsteps li',card),num=card.querySelector('[data-q-step]');
function go(s,focus){card.setAttribute('data-step',s);a.forEach(function(x){x.hidden=s!==1});b.forEach(function(x){x.hidden=s!==2});bk.hidden=s!==2;nx.hidden=s!==1;if(s===2){nav.appendChild(sub)}else{f.insertBefore(nav,sub)}
li.forEach(function(x,n){x.classList.toggle('is-on',n===s-1);x.classList.toggle('is-done',n<s-1)});if(num)num.textContent=s;if(focus){var el=(s===1?a:b)[0].querySelector('input,select,textarea');if(el)el.focus()}}
nx.addEventListener('click',function(){go(2,true)});bk.addEventListener('click',function(){go(1,true)});card._go=go;go(1,false)});
q('[data-book]').forEach(function(l){l.addEventListener('click',function(){var v=l.getAttribute('data-book'),t=d.getElementById((l.getAttribute('href')||'').slice(1));if(!t)return;
var sel=t.querySelector('select[name=service]'),hit=false;if(sel)[].forEach.call(sel.options,function(o){if(!hit&&!o.disabled&&o.text.trim().toLowerCase()===v.toLowerCase()){sel.value=o.value;hit=true}});
if(!hit){var ta=t.querySelector('textarea');if(ta&&!ta.value)ta.value=v}
var card=t.classList.contains('vt-quick')?t:t.querySelector('.vt-card,.vt-quick');if(card){if(card._go)card._go(1,false);card.classList.add('is-picked');setTimeout(function(){card.classList.remove('is-picked')},1800)}})});
q('[role=tablist][aria-orientation=vertical]').forEach(function(list){var tabs=q('[role=tab]',list);tabs.forEach(function(t,k){t.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;if(!n)return;e.preventDefault();var o=tabs[(k+n+tabs.length)%tabs.length];o.click();o.focus()})})});
var pills=q('.vt-tabs').map(function(list){var ind=list.querySelector('.vt-tabs-ind');return{list:list,ind:ind}});
function place(p){var t=p.list.querySelector('[aria-selected=true]');if(!t||!p.ind||!t.offsetWidth)return;p.ind.style.setProperty('--x',t.offsetLeft+'px');p.ind.style.setProperty('--w',t.offsetWidth+'px');p.list.classList.add('is-live')}
pills.forEach(function(p){q('[role=tab]',p.list).forEach(function(t){t.addEventListener('click',function(){place(p);var l=p.list;if(l.scrollWidth>l.clientWidth)l.scrollTo({left:Math.max(0,t.offsetLeft-24),behavior:'smooth'})})});place(p)});
W.addEventListener('resize',function(){pills.forEach(place)});if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){pills.forEach(place)});
function hash(){var h=(location.hash||'').slice(1);if(!h)return;var t=d.querySelector('[role=tab][aria-controls="'+h.replace(/"/g,'')+'"]');if(t)t.click()}
hash();W.addEventListener('hashchange',hash)})();`;

const WORDS: Record<string, { book: string; next: string; back: string; when: string; you: string; duration: string; price: string; more: string; moreBody: string; week: string; prices: string; treatments: string; ask: string }> = {
  nl: { book: "Plan deze behandeling", next: "Volgende stap", back: "Terug", when: "Wat en wanneer", you: "Uw gegevens", duration: "Duur", price: "Tarief", more: "Nog een vraag?", moreBody: "Neem gerust contact met ons op.", week: "Deze week", prices: "Tarieven", treatments: "Behandelingen", ask: "U kunt een afspraak aanvragen voor" },
  en: { book: "Plan this treatment", next: "Next step", back: "Back", when: "What and when", you: "Your details", duration: "Duration", price: "Price", more: "Another question?", moreBody: "Feel free to get in touch.", week: "This week", prices: "Prices", treatments: "Treatments", ask: "You can request an appointment for" },
  de: { book: "Diese Behandlung planen", next: "Weiter", back: "Zurück", when: "Was und wann", you: "Ihre Angaben", duration: "Dauer", price: "Preis", more: "Noch eine Frage?", moreBody: "Nehmen Sie gern Kontakt auf.", week: "Diese Woche", prices: "Preise", treatments: "Behandlungen", ask: "Sie können einen Termin anfragen für" },
  fr: { book: "Planifier ce soin", next: "Étape suivante", back: "Retour", when: "Quoi et quand", you: "Vos coordonnées", duration: "Durée", price: "Tarif", more: "Une autre question ?", moreBody: "N’hésitez pas à nous contacter.", week: "Cette semaine", prices: "Tarifs", treatments: "Soins", ask: "Vous pouvez demander un rendez-vous pour" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

/** Navigation labels: a short section title as it is, else the clinic's own word for the kind of section. */
const navOf = (c: Ctx) =>
  c.nav.map((n) => {
    const s = c.spec.sections.find((x) => x.id === n.id);
    const title = s?.title.replace(/\*/g, "") ?? "";
    if (title.length <= 18) return { id: n.id, label: title };
    if (s?.type === "services") return { id: n.id, label: words(c).treatments };
    if (s?.type === "menu") return { id: n.id, label: words(c).prices };
    return n;
  });
const two = (n: number) => String(n).padStart(2, "0");

const Plus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const Arrow = () => (
  <svg className="vt-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
const Chev = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 5l7 7-7 7" />
  </svg>
);
const Info = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 11v6M12 7.5v.01" />
  </svg>
);
const Tick = () => (
  <span className="vt-tick" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  </span>
);
const BtnPlus = () => (
  <span className="vt-bp" aria-hidden="true">
    <Plus />
  </span>
);

function Head({ kicker, title, intro, id, split }: HeadProps & { split?: boolean }) {
  return (
    <header className={`vt-head${split && intro ? " is-split" : ""}`}>
      {kicker ? (
        <p className="vt-kick" data-rv>
          <span className="vt-plus">
            <Plus />
          </span>
          {kicker}
        </p>
      ) : null}
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? (
        <p data-rv style={i(1)}>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

type Booking = SectionOf<"booking">;
const bookingOf = (c: Ctx) => c.spec.sections.find((s): s is Booking => s.type === "booking");
const hasType = (c: Ctx, ...types: string[]) => c.spec.sections.some((s) => types.includes(s.type));

/** Where "plan this treatment" goes: the booking section, else the opening's appointment card. */
const planTarget = (c: Ctx) => bookingOf(c)?.id ?? "vt-quick";

/** What the requests can be about: the booking's own options, else the names of the services. */
function requestOptions(c: Ctx): string[] {
  const b = bookingOf(c);
  if (b?.options.length) return b.options;
  const out: string[] = [];
  for (const s of c.spec.sections) if (s.type === "services") s.items.forEach((it) => out.push(it.title));
  return [...new Set(out)].slice(0, 10);
}

function Logo({ c, foot }: { c: Ctx; foot?: boolean }) {
  const city = c.spec.business.city;
  if (foot)
    return (
      <span className="vt-foot-brand">
        <span className="vt-mark" aria-hidden="true">
          <Initial c={c} />
        </span>
        <b>{c.name}</b>
      </span>
    );
  return (
    <a href="#top" className="vt-logo" aria-label={c.name}>
      <span className="vt-mark" aria-hidden="true">
        <Initial c={c} />
      </span>
      <span className="vt-logo-t">
        <b>{c.name}</b>
        {city && !c.name.toLowerCase().includes(city.toLowerCase()) ? <small>{city}</small> : null}
      </span>
    </a>
  );
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <>
      <header className="vt-hdr hdr">
        <div className="vt-wrap vt-bar">
          <Logo c={c} />
          <nav className="vt-links" aria-label={c.t.menu} data-nav>
            {navOf(c).map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          {b.phone ? (
            <a className="vt-hphone" href={tel(b.phone)} aria-label={`${c.t.call}: ${b.phone}`}>
              <span aria-hidden="true">
                <Icon name="phone" />
              </span>
              <span>{b.phone}</span>
            </a>
          ) : null}
          <a href={cta.href} className="btn vt-fill vt-hcta">
            {cta.label}
          </a>
          <button type="button" className="vt-burger menu-btn" aria-expanded="false" aria-controls="vt-menu">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="vt-menu" className="vt-sheet" data-nav inert>
        <nav aria-label={c.t.menu}>
          {navOf(c).map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <i>{two(k + 1)}</i>
              <span>{n.label}</span>
              <span aria-hidden="true">
                <Chev />
              </span>
            </a>
          ))}
        </nav>
        <div className="vt-sheet-foot">
          <a href={cta.href} className="btn vt-fill">
            {cta.label} <BtnPlus />
          </a>
          {b.phone ? (
            <a href={tel(b.phone)} className="btn vt-line">
              {c.t.call}: {b.phone}
            </a>
          ) : null}
          <p className="vt-sheet-meta">
            <NowBadge c={c} className="vt-now" />
            {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
          </p>
        </div>
      </div>
    </>
  );
}

function Quick({ c }: { c: Ctx }) {
  const w = words(c);
  const kind = bookingOf(c)?.kind ?? "appointment";
  return (
    <aside className="vt-quick" id="vt-quick" aria-labelledby="vt-quick-t" data-next={w.next} data-back={w.back}>
      <div className="vt-quick-top">
        <h2 id="vt-quick-t">{c.t.submit[kind]}</h2>
        <span className="vt-quick-n" aria-hidden="true">
          <b data-q-step>1</b> / 2
        </span>
      </div>
      <ol className="vt-qsteps" aria-hidden="true">
        <li className="is-on">
          <i />
          {w.when}
        </li>
        <li>
          <i />
          {w.you}
        </li>
      </ol>
      <DemoForm c={c} kind={kind} options={requestOptions(c)} uid="vt-q" />
    </aside>
  );
}

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const b = c.spec.business;
  const p = c.photo(hero.image);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 60 ? "is-s" : plain.length > 34 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const about = c.spec.sections.find((s): s is SectionOf<"about"> => s.type === "about");
  const assure = about ? about.highlights.filter((h) => h.length <= 40).slice(0, 3) : [];
  const iconOf = (label: string) => (label === c.t.address ? "map" : label === c.t.hours ? "clock" : "phone");
  return (
    <section className={`vt-hero${p ? "" : " is-plain"}`}>
      <div className="vt-wrap vt-hero-grid">
        <div className="vt-hero-copy">
          {hero.eyebrow || b.openingHours?.length ? (
            <p className="vt-eyebrow">
              {hero.eyebrow ? (
                <span className="vt-chip">
                  <span className="vt-plus">
                    <Plus />
                  </span>
                  {hero.eyebrow}
                </span>
              ) : null}
              <NowBadge c={c} className="vt-now" />
            </p>
          ) : null}
          <h1 className={size}>{em(hero.headline)}</h1>
          <p className="vt-lede">{hero.subheadline}</p>
          <div className="vt-ctas">
            <Btn c={c} href={hero.primaryCta.href}>
              {hero.primaryCta.label} <BtnPlus />
            </Btn>
            {hero.secondaryCta ? (
              <Btn c={c} href={hero.secondaryCta.href} variant="alt">
                {hero.secondaryCta.label}
              </Btn>
            ) : null}
          </div>
          {assure.length ? (
            <ul className="vt-assure">
              {assure.map((h) => (
                <li key={h}>
                  <Tick />
                  {h}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="vt-hero-media">
          {p ? (
            <figure className="vt-hero-pic">
              <Pic p={p} eager sizes="(min-width: 1000px) 56vw, (min-width: 700px) 92vw, 100vw" />
              {hero.note ? <figcaption>{hero.note}</figcaption> : null}
            </figure>
          ) : (
            <div className="vt-hero-panel">
              <p className="vt-panel-top">
                <span>{b.city ?? c.name}</span>
                <NowBadge c={c} className="vt-now" />
              </p>
            </div>
          )}
          <span className="vt-ruler" aria-hidden="true" />
          <Quick c={c} />
        </div>
      </div>
      {facts.length ? (
        <div className="vt-hero-foot">
          <div className="vt-wrap">
            <dl className="vt-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <span aria-hidden="true">
                    <Icon name={iconOf(f.label)} />
                  </span>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/** Address, phone, e-mail and route, each with its sign. Only what is on record. */
function Reach({ c }: { c: Ctx }) {
  const b = c.spec.business;
  if (!b.address && !b.phone && !b.email && !b.mapsUrl) return null;
  const row = (icon: "map" | "phone" | "chat" | "globe", body: ReactNode) => (
    <>
      <span aria-hidden="true">
        <Icon name={icon} />
      </span>
      <span>{body}</span>
    </>
  );
  return (
    <address className="vt-reach" data-rv>
      {b.address ? <div>{row("map", b.address)}</div> : null}
      {b.phone ? <a href={tel(b.phone)}>{row("phone", b.phone)}</a> : null}
      {b.email ? <a href={`mailto:${b.email}`}>{row("chat", b.email)}</a> : null}
      {b.mapsUrl ? (
        <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
          {row("globe", `${c.t.route} →`)}
        </a>
      ) : null}
    </address>
  );
}

/** The week of opening hours with today marked, or a plain note while they are unconfirmed. */
function Week({ c, title }: { c: Ctx; title?: string }) {
  return (
    <div className="vt-card" data-rv style={{ ["--today" as string]: JSON.stringify(c.t.today) }}>
      <div className="vt-card-top">
        <h3>{title ?? c.t.hours}</h3>
        <NowBadge c={c} className="vt-now" />
      </div>
      {c.spec.business.openingHours?.length ? <Hours c={c} className="z-hours vt-week" /> : <p className="vt-tbc">{c.t.hoursTbc}</p>}
    </div>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const line = b.tagline && b.tagline !== c.spec.hero.eyebrow ? b.tagline : c.spec.hero.headline;
  return (
    <footer className="vt-foot">
      <div className="vt-wrap">
        <div className="vt-foot-top">
          <div style={{ display: "grid", gap: 26 }}>
            <Logo c={c} foot />
            <h2 data-rv>{em(line)}</h2>
          </div>
          <div className="vt-foot-act" data-rv>
            <a href={cta.href} className="btn vt-fill">
              {cta.label} <BtnPlus />
            </a>
            {b.phone ? (
              <a href={tel(b.phone)} className="btn vt-line">
                {c.t.call}
              </a>
            ) : null}
          </div>
        </div>
        <div className="vt-foot-grid">
          {c.nav.length ? (
            <div>
              <h3>{c.t.explore}</h3>
              {navOf(c).map((n) => (
                <a key={n.id} href={`#${n.id}`}>
                  {n.label}
                </a>
              ))}
            </div>
          ) : null}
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
          {c.spec.footer.blurb ? (
            <div>
              <h3>{c.name}</h3>
              <span>{c.spec.footer.blurb}</span>
            </div>
          ) : null}
        </div>
        <p className="vt-foot-name" aria-hidden="true">
          {c.name}
        </p>
        <Legal c={c} className="vt-legal" />
      </div>
    </footer>
  );
}

export const vitalis: Family = {
  key: "vitalis",
  root: "d-vitalis",
  fonts: ["Sora", "Inter"],
  themeColor: "#ffffff",
  accent: "#2a5bd7",
  onAccent: "#ffffff",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "vt-wrap", eyebrow: "vt-cap", btn: "vt-fill", btnAlt: "vt-line", btnText: "vt-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    services: (s, c) => {
      const w = words(c);
      const tabs = s.items.length >= 3;
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const target = planTarget(c);
      return (
        <section className="vt-sec" id={s.id}>
          <div className="vt-wrap">
            <Head kicker={w.treatments} title={s.title} intro={s.intro} split />
            <div className={`vt-svc${tabs ? " is-tabs" : ""}`}>
              {tabs ? (
                <div className="vt-svc-list" role="tablist" aria-orientation="vertical" aria-label={s.title.replace(/\*/g, "")}>
                  {s.items.map((it, n) => (
                    <button key={n} type="button" role="tab" id={`${s.id}-t${n}`} aria-selected={n === 0} aria-controls={`${s.id}-d${n}`} tabIndex={n === 0 ? 0 : -1}>
                      <span className="vt-svc-n">{two(n + 1)}</span>
                      <span className="vt-svc-t">{it.title}</span>
                      {it.price ? <span className="vt-svc-p">{it.price}</span> : <span />}
                      <Chev />
                    </button>
                  ))}
                </div>
              ) : null}
              <div className={`vt-svc-cards${s.items.length === 1 ? " is-1" : ""}`}>
                {s.items.map((it, n) => (
                  <article
                    key={n}
                    className={`vt-svc-card${pics[n] ? " has-pic" : ""}`}
                    {...(tabs ? { id: `${s.id}-d${n}`, role: "tabpanel", "aria-labelledby": `${s.id}-t${n}`, hidden: n !== 0 } : { "data-rv": true, style: i(n % 2) })}
                  >
                    {pics[n] ? (
                      <figure>
                        <Pic p={pics[n]!} sizes="(min-width: 1000px) 50vw, (min-width: 700px) 46vw, 100vw" />
                      </figure>
                    ) : null}
                    <div className="vt-svc-body">
                      <p className="vt-svc-top">
                        <span className="vt-ico" aria-hidden="true">
                          <Icon name={it.icon} />
                        </span>
                        <span aria-hidden="true">
                          {two(n + 1)} / {two(s.items.length)}
                        </span>
                      </p>
                      <h3>{it.title}</h3>
                      <p>{it.description}</p>
                      {it.duration || it.price ? (
                        <dl className="vt-meta">
                          {it.duration ? (
                            <div>
                              <dt>{w.duration}</dt>
                              <dd>{it.duration}</dd>
                            </div>
                          ) : null}
                          {it.price ? (
                            <div>
                              <dt>{w.price}</dt>
                              <dd>{it.price}</dd>
                            </div>
                          ) : null}
                        </dl>
                      ) : null}
                      <a href={`#${target}`} className="vt-text" data-book={it.title}>
                        {w.book} <Arrow />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      );
    },
    menu: (s, c) => {
      const cats = s.categories.filter((cat) => cat.items.length > 0);
      if (!cats.length) return null;
      const tabs = cats.length > 1;
      const list = (cat: (typeof cats)[number]) => (
        <div className="vt-prices" data-rv>
          <ul>
            {cat.items.map((d, m) => (
              <li key={m}>
                <h3>{d.name}</h3>
                {d.price ? <b>{d.price}</b> : null}
                {d.description ? <p>{d.description}</p> : null}
                {d.tags?.length ? (
                  <span className="vt-tags">
                    {d.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      );
      return (
        <section className="vt-sec" id={s.id}>
          <div className="vt-wrap">
            <div className="vt-price-top">
              <Head kicker={words(c).prices} title={s.title} intro={s.intro} />
              {tabs ? (
                <div className="vt-tabs" role="tablist" aria-label={s.title.replace(/\*/g, "")} data-rv>
                  {cats.map((cat, n) => (
                    <button key={n} type="button" role="tab" id={`${s.id}-t${n}`} aria-selected={n === 0} aria-controls={`${s.id}-p${n}`} tabIndex={n === 0 ? 0 : -1}>
                      {cat.name}
                    </button>
                  ))}
                  <span className="vt-tabs-ind" aria-hidden="true" />
                </div>
              ) : null}
            </div>
            {tabs
              ? cats.map((cat, n) => (
                  <div key={n} id={`${s.id}-p${n}`} role="tabpanel" aria-labelledby={`${s.id}-t${n}`} hidden={n !== 0}>
                    {list(cat)}
                  </div>
                ))
              : list(cats[0])}
            {s.note ? (
              <p className="vt-fine" data-rv>
                <Info />
                <span>{s.note}</span>
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    packages: (s, c) => {
      const bk = bookingOf(c);
      const target = planTarget(c);
      const label = bk ? c.t.submit[bk.kind] : c.spec.hero.primaryCta.label;
      return (
        <section className="vt-sec" id={s.id}>
          <div className="vt-wrap">
            <Head kicker={c.t.kick.packages} title={s.title} intro={s.intro} split />
            <div className="vt-packs">
              {s.items.map((it, n) => (
                <article key={n} className={`vt-pack${it.featured ? " is-featured" : ""}`} data-rv style={i(n % 3)}>
                  {it.featured ? <span className="vt-flag">{c.t.popular}</span> : null}
                  <h3>{it.name}</h3>
                  <p className="vt-pack-price">
                    {it.price ? (
                      <>
                        <b>{it.price}</b>
                        {it.unit ? <span>{it.unit}</span> : null}
                      </>
                    ) : (
                      <em>{c.t.onRequest}</em>
                    )}
                  </p>
                  <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
                    {it.description ? <p style={{ color: "inherit", opacity: 0.92 }}>{it.description}</p> : null}
                    {it.features.length ? (
                      <ul className="vt-checks">
                        {it.features.map((f) => (
                          <li key={f}>
                            <Tick />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                  <a href={`#${target}`} className="vt-text" data-book={it.name}>
                    {label} <Arrow />
                  </a>
                </article>
              ))}
            </div>
            {s.note ? (
              <p className="vt-fine" data-rv>
                <Info />
                <span>{s.note}</span>
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    about: (s, c) => {
      const p = c.photo(s.image);
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="vt-sec" id={s.id}>
          <div className={`vt-wrap vt-about${p ? "" : " is-solo"}`}>
            {p ? (
              <div className="vt-about-pic" data-rv>
                <figure>
                  <Pic p={p} sizes="(min-width: 1000px) 40vw, 100vw" />
                </figure>
              </div>
            ) : (
              <Head kicker={c.t.kick.about} title={s.title} />
            )}
            <div className="vt-about-copy">
              {p ? <Head kicker={c.t.kick.about} title={s.title} /> : null}
              <p className="vt-lead" data-rv>
                {first}
              </p>
              {rest.map((x, n) => (
                <p key={n} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="vt-hl" data-rv>
                  {s.highlights.map((h) => (
                    <li key={h}>
                      <Tick />
                      {h}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    features: (s, c) => (
      <section className="vt-sec" id={s.id}>
        <div className="vt-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} split />
          <ul className={`vt-feats${s.items.length === 4 ? " is-4" : ""}`}>
            {s.items.map((it, n) => (
              <li key={n} className="vt-feat" data-rv style={i(n % 4)}>
                <small aria-hidden="true">{two(n + 1)}</small>
                <span className="vt-ico" aria-hidden="true">
                  <Icon name={it.icon} />
                </span>
                <h3>{it.title}</h3>
                <p>{it.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    team: (s, c) => {
      const n = s.members.length;
      return (
        <section className="vt-sec" id={s.id}>
          <div className="vt-wrap">
            <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} split />
            <ul className={`vt-team${n === 3 || n === 6 ? " is-3" : n === 4 ? " is-4" : ""}`}>
              {s.members.map((m, k) => {
                const p = c.photo(m.image);
                const ini = m.name
                  .split(/\s+/)
                  .filter((x) => /^[A-ZÀ-Ý]/.test(x))
                  .map((x) => x[0])
                  .slice(0, 2)
                  .join("");
                return (
                  <li key={k} className={`vt-person${p ? "" : " is-card"}`} data-rv style={i(k % 3)}>
                    {p ? (
                      <figure>
                        <Pic p={p} sizes="(min-width: 1000px) 30vw, (min-width: 600px) 45vw, 100vw" />
                      </figure>
                    ) : (
                      <span className="vt-mono" aria-hidden="true">
                        {ini || m.name.charAt(0)}
                      </span>
                    )}
                    <div>
                      <h3>{m.name}</h3>
                      <p className="vt-role">{m.role}</p>
                    </div>
                    {m.bio ? <p>{m.bio}</p> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      );
    },
    process: (s, c) => (
      <section className="vt-sec" id={s.id}>
        <div className="vt-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} split />
          <div className={`vt-steps-box${s.steps.length > 4 ? " is-wrap" : ""}`} style={{ ["--n" as string]: s.steps.length }}>
            <span className="vt-rail" data-rv aria-hidden="true">
              <i />
            </span>
            <ol className={`vt-steps${s.steps.length > 4 ? " is-wrap" : ""}`} style={{ ["--n" as string]: s.steps.length }}>
            {s.steps.map((st, n) => (
              <li key={n} data-rv style={i(n)}>
                <span className="vt-step-n" aria-hidden="true">
                  {two(n + 1)}
                </span>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
            </ol>
          </div>
        </div>
      </section>
    ),
    faq: (s, c) => {
      const w = words(c);
      const b = c.spec.business;
      const help = c.spec.sections.find((x) => x.type === "contact") ?? bookingOf(c);
      return (
        <section className="vt-sec" id={s.id}>
          <div className="vt-wrap vt-faq">
            <div className="vt-faq-side">
              <Head kicker={c.t.kick.faq} title={s.title} />
              {help || b.phone ? (
                <div className="vt-help" data-rv>
                  <h3>{w.more}</h3>
                  <p>{w.moreBody}</p>
                  <p className="vt-help-row">
                    {help ? (
                      <a href={`#${help.id}`} className="vt-text">
                        {c.t.contact} <Arrow />
                      </a>
                    ) : null}
                    {b.phone ? (
                      <a href={tel(b.phone)} className="vt-text">
                        {b.phone}
                      </a>
                    ) : null}
                  </p>
                </div>
              ) : null}
            </div>
            <div className="vt-acc" data-acc>
              {s.items.map((it, n) => (
                <details key={n} data-rv style={i(n % 4)} open={n === 0}>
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
      );
    },
    hours: (s, c) => (
      <section className="vt-sec" id={s.id}>
        <div className="vt-wrap vt-split">
          <div className="vt-split-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <Week c={c} title={words(c).week} />
        </div>
      </section>
    ),
    booking: (s, c) => {
      const showHours = !hasType(c, "hours") && Boolean(c.spec.business.openingHours?.length);
      return (
        <section className="vt-sec vt-navy" id={s.id}>
          <div className="vt-wrap vt-split">
            <div className="vt-split-copy">
              <Head kicker={c.t.kick.booking} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {s.options.length ? (
                <div className="vt-opts" data-rv>
                  <p>{words(c).ask}</p>
                  <ul>
                    {s.options.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <Reach c={c} />
              {showHours ? <Week c={c} /> : null}
            </div>
            <div className="vt-card" data-rv>
              <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />
            </div>
          </div>
        </section>
      );
    },
    contact: (s, c) => {
      const showHours = !hasType(c, "hours", "booking") && Boolean(c.spec.business.openingHours?.length);
      return (
        <section className="vt-sec" id={s.id}>
          <div className={`vt-wrap vt-split${s.showForm || showHours ? "" : " is-solo"}`}>
            <div className="vt-split-copy">
              <Head kicker={c.t.kick.contact} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              <Reach c={c} />
              {s.showForm && showHours ? <Week c={c} /> : null}
            </div>
            {s.showForm ? (
              <div className="vt-card" data-rv>
                <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
              </div>
            ) : showHours ? (
              <Week c={c} />
            ) : null}
          </div>
        </section>
      );
    },
    gallery: (s, c) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p)).slice(0, 7);
      if (!pics.length) return null;
      return (
        <section className="vt-sec" id={s.id}>
          <div className="vt-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            <div className={`vt-gal is-${pics.length}`}>
              {pics.map((p, n) => (
                <figure key={n} data-rv style={i(n % 4)}>
                  <Pic p={p} sizes={n === 0 ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 25vw, 50vw"} />
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    },
    statement: (s) => (
      <section className="vt-sec" id={s.id}>
        <div className="vt-wrap vt-state">
          <span className="vt-plus" aria-hidden="true" data-rv>
            <Plus />
          </span>
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="vt-cap" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    cta: (s, c) => (
      <section className="vt-sec" id={s.id}>
        <div className="vt-wrap">
          <div className="vt-cta" data-rv>
            <h2>{em(s.title)}</h2>
            <div className="vt-cta-side">
              {s.body ? <p>{s.body}</p> : null}
              <Btn c={c} href={s.cta.href}>
                {s.cta.label} <BtnPlus />
              </Btn>
            </div>
          </div>
        </div>
      </section>
    ),
  },
};
