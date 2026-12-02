import type { ReactNode } from "react";
import type { SiteSection } from "@/lib/site-spec";
import { DemoForm, em, heroFacts, Hours, i, Icon, Legal, long, MarkOr, Pic, Reach, splitLines, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Veloce: an original template (no portfolio demo) for car dealers, detailers and garages.
 * The page is shot like a film: dark graphite, platinum type and one precise signal orange.
 * A tall condensed face (Big Shoulders Display) at two extremes of its weight axis, black and
 * hairline thin, set against a calm geometric body (Red Hat Display). Everything is framed like
 * a camera viewfinder: crop marks, hairline rules, small tracked readouts and numbered sections.
 *
 * Signature details:
 *  - the opening is a letterbox: a wide photograph between black bars that opens like a shutter,
 *    the headline set as a title card across its lower edge, readouts of the facts below;
 *  - a transparent HUD bar with hairlines, and a full-screen menu on the phone;
 *  - the vehicle collection (menu section) as large cards with body-type filters; every vehicle
 *    opens a specification sheet (a dialog, deep-linkable with its #hash) that shows only what the
 *    spec has: category, price, description and tags; up to three vehicles can be compared side
 *    by side, and "test drive" carries the chosen vehicle into the request form;
 *  - services as a list next to a monitor that shows the photograph of the row you point at;
 *  - a filmstrip gallery, a letterbox showcase, a signal-orange call to action band.
 */

const CSS = `
.d-veloce{--void:#08090a;--bg:#0e1012;--panel:#15181b;--panel2:#1c2024;--ink:#eceef0;--text:#c3c8cc;--dim:#8e959b;--acc:#ff5a1f;--on:#08090a;--line:rgba(236,238,240,.11);--line2:rgba(236,238,240,.24);--pad:clamp(16px,4vw,56px);--disp:"Big Shoulders Display","Arial Narrow",Impact,sans-serif;--body:"Red Hat Display",system-ui,sans-serif;--ease:cubic-bezier(.16,1,.3,1);--snap:cubic-bezier(.7,0,.2,1);--z-bg2:var(--panel);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--acc);--z-on-accent:var(--on);--z-display:var(--disp);--z-display-weight:800;--z-radius:0;--z-field-radius:0;--z-ico-radius:0;--z-sec:clamp(88px,11vw,168px);--z-h3:clamp(24px,2.1vw,32px);--z-statement:clamp(40px,6vw,96px);background:var(--bg);color:var(--text);font-family:var(--body);font-size:clamp(15.5px,1.02vw,17px);font-weight:400;line-height:1.62;font-variant-numeric:tabular-nums}
.d-veloce ::selection{background:var(--acc);color:var(--on)}
.d-veloce [hidden]{display:none!important}
.d-veloce main{counter-reset:vl}
.d-veloce section[id]{scroll-margin-top:84px}
.d-veloce :focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.d-veloce h1,.d-veloce h2,.d-veloce h3{font-family:var(--disp);font-weight:800;line-height:.9;letter-spacing:.005em;text-transform:uppercase;color:var(--ink);overflow-wrap:break-word;text-wrap:balance}
.d-veloce h1 em,.d-veloce h2 em,.d-veloce h3 em{font-style:normal;font-weight:200;color:var(--ink)}
.d-veloce h2{font-size:clamp(46px,6.6vw,112px)}
.d-veloce h2.is-long{font-size:clamp(38px,4.6vw,76px);line-height:.94}
.d-veloce h3{font-size:var(--z-h3);font-weight:700;line-height:.96;letter-spacing:.01em}
.d-veloce .vl-wrap{position:relative;width:min(100%,1480px);margin-inline:auto;padding-inline:var(--pad)}
.d-veloce .vl-kick{display:flex;align-items:center;gap:12px;font-size:12px;font-weight:600;letter-spacing:.2em;line-height:1.4;text-transform:uppercase;color:var(--text)}
.d-veloce .vl-kick i{flex:1;height:1px;min-width:40px;background:linear-gradient(90deg,var(--line2),transparent)}
.d-veloce .vl-num{color:var(--acc);font-weight:700}
.d-veloce .vl-num::before{content:counter(vl,decimal-leading-zero)}
.d-veloce .vl-num::after{content:"";display:inline-block;width:18px;height:1px;margin:0 0 .3em 12px;background:var(--line2);vertical-align:middle}
.d-veloce .vl-tag{font-size:12px;font-weight:600;letter-spacing:.2em;line-height:1.3;text-transform:uppercase;color:var(--dim)}
.d-veloce .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:56px;padding:0 26px 0 28px;overflow:hidden;font-family:var(--body);font-size:13px;font-weight:700;letter-spacing:.16em;line-height:1.2;text-transform:uppercase;text-align:center;isolation:isolate;transition:color .35s var(--ease),border-color .35s,background-color .35s}
.d-veloce .btn svg{flex:none;width:18px;height:18px;transition:transform .45s var(--ease)}
.d-veloce .btn:hover svg{transform:translateX(5px)}
.d-veloce .btn::after{content:"";position:absolute;inset:0;z-index:-1;transform:translateX(-101%);transition:transform .5s var(--snap)}
.d-veloce .btn:hover::after{transform:none}
.d-veloce .vl-fill{background:var(--acc);color:var(--on);clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)}
.d-veloce .vl-fill::after{background:var(--ink)}
.d-veloce .vl-alt{border:1px solid var(--line2);color:var(--ink)}
.d-veloce .vl-alt::after{background:var(--ink)}
.d-veloce .vl-alt:hover{color:var(--on);border-color:var(--ink)}
.d-veloce .vl-text{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ink);background:linear-gradient(var(--acc),var(--acc)) no-repeat 0 100%/100% 1px;padding-bottom:2px;transition:background-size .4s var(--ease)}
.d-veloce .vl-text:hover{background-size:0 1px;background-position:100% 100%}
.d-veloce .vl-marks{position:absolute;inset:var(--mi,14px);z-index:2;pointer-events:none}
.d-veloce .vl-marks i{position:absolute;width:20px;height:20px;border:0 solid var(--mc,rgba(236,238,240,.75))}
.d-veloce .vl-marks i:nth-child(1){left:0;top:0;border-width:1px 0 0 1px}
.d-veloce .vl-marks i:nth-child(2){right:0;top:0;border-width:1px 1px 0 0}
.d-veloce .vl-marks i:nth-child(3){left:0;bottom:0;border-width:0 0 1px 1px}
.d-veloce .vl-marks i:nth-child(4){right:0;bottom:0;border-width:0 1px 1px 0}
.d-veloce .vl-hdr{position:fixed;left:0;right:0;top:0;z-index:70;transition:background-color .4s,backdrop-filter .4s}
.d-veloce .vl-hdr::after{content:"";position:absolute;left:var(--pad);right:var(--pad);bottom:0;height:1px;background:var(--line2);transition:left .5s var(--ease),right .5s var(--ease)}
.d-veloce.is-scrolled .vl-hdr{background:rgba(8,9,10,.84);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2)}
.d-veloce.is-scrolled .vl-hdr::after{left:0;right:0;background:var(--line)}
.d-veloce.menu-open .vl-hdr{background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none}
.d-veloce .vl-hdr-in{display:flex;align-items:center;gap:clamp(14px,2.4vw,40px);height:72px}
.d-veloce .vl-logo{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto;font-family:var(--disp);font-size:clamp(21px,1.7vw,26px);font-weight:800;letter-spacing:.06em;line-height:1;text-transform:uppercase;color:var(--ink)}
.d-veloce .vl-logo span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d-veloce .vl-logo .vl-sq{flex:none;width:10px;height:10px;background:var(--acc);transform:rotate(45deg)}
.d-veloce .vl-logo .fam-emblem{margin:0;color:var(--acc)}
.d-veloce .vl-links{display:none;align-items:center;gap:clamp(18px,2vw,34px)}
.d-veloce .vl-links a{position:relative;display:inline-flex;align-items:baseline;gap:8px;padding:12px 0;font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--text);transition:color .3s}
.d-veloce .vl-links a small{font-size:12px;color:var(--acc)}
.d-veloce .vl-links a::after{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:var(--ink);transform:scaleX(0);transform-origin:right;transition:transform .45s var(--ease)}
.d-veloce .vl-links a:hover{color:var(--ink)}
.d-veloce .vl-links a:hover::after{transform:scaleX(1);transform-origin:left}
.d-veloce .vl-hcta{display:none;min-height:44px;padding:0 18px 0 20px;font-size:12px}
.d-veloce .vl-burger{position:relative;z-index:2;display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:0 4px 0 14px;border:1px solid var(--line2);background:none;font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--ink)}
.d-veloce .vl-burger i{position:relative;display:grid;gap:6px;width:28px;padding:0 10px 0 0;box-sizing:content-box}
.d-veloce .vl-burger i::before,.d-veloce .vl-burger i::after{content:"";height:1.5px;background:currentColor;transition:transform .45s var(--ease)}
.d-veloce .vl-burger i::after{width:60%;justify-self:end}
.d-veloce.menu-open .vl-burger i::before{transform:translateY(3.75px) rotate(30deg)}
.d-veloce.menu-open .vl-burger i::after{width:100%;transform:translateY(-3.75px) rotate(-30deg)}
@media (min-width:1080px){.d-veloce .vl-links,.d-veloce .vl-hcta{display:inline-flex}.d-veloce .vl-burger{display:none}}
.d-veloce .vl-menu{position:fixed;inset:0;z-index:65;display:grid;grid-template-rows:1fr auto;gap:28px;padding:100px var(--pad) calc(104px + env(safe-area-inset-bottom));overflow-y:auto;background:var(--void);visibility:hidden;clip-path:inset(0 0 100% 0);transition:clip-path .7s var(--snap),visibility 0s .7s}
.d-veloce .vl-menu.is-open{visibility:visible;clip-path:inset(0);transition:clip-path .75s var(--snap)}
.d-veloce .vl-menu::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(25% - 1px),var(--line) calc(25% - 1px) 25%);opacity:.5;pointer-events:none}
.d-veloce .vl-menu nav{position:relative;display:grid;align-content:start;border-top:1px solid var(--line)}
.d-veloce .vl-menu nav a{display:flex;align-items:baseline;gap:16px;min-height:64px;padding:10px 0;border-bottom:1px solid var(--line);font-family:var(--disp);font-size:clamp(40px,11.5vw,84px);font-weight:800;line-height:.95;text-transform:uppercase;color:var(--ink);opacity:0;transform:translateY(30px);transition:opacity .4s,transform .7s var(--ease),color .3s}
.d-veloce .vl-menu nav a small{flex:none;width:2.4em;font-family:var(--body);font-size:12px;font-weight:700;letter-spacing:.18em;color:var(--acc)}
.d-veloce .vl-menu nav a:hover{color:var(--acc)}
.d-veloce .vl-menu.is-open nav a{opacity:1;transform:none;transition-delay:calc(.2s + var(--i,0) * 60ms)}
.d-veloce .vl-menu-foot{position:relative;display:grid;gap:18px}
.d-veloce .vl-menu-foot .btn{width:100%}
.d-veloce .vl-menu-facts{display:flex;flex-wrap:wrap;gap:6px 22px;font-size:14px;color:var(--dim)}
.d-veloce .vl-menu-facts a{display:inline-flex;align-items:center;min-height:44px;color:var(--ink)}
.d-veloce .vl-now{display:inline-flex;align-items:center;gap:9px;font-size:12px;font-weight:700;letter-spacing:.2em;line-height:1.3;text-transform:uppercase;color:var(--ink)}
.d-veloce .vl-now::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--dim)}
.d-veloce .vl-now.is-open::before{background:var(--acc);box-shadow:0 0 0 4px color-mix(in srgb,var(--acc) 22%,transparent);animation:vl-blink 2.4s ease-in-out infinite}
.d-veloce .vl-hero{position:relative;display:flex;flex-direction:column;min-height:100svh;padding-top:72px;background:var(--void);overflow:hidden}
.d-veloce .vl-frame{position:relative;height:clamp(240px,50svh,600px);margin-top:clamp(10px,2vw,28px);overflow:hidden;background:var(--panel);clip-path:inset(0);animation:vl-shutter 1.5s var(--snap) .1s both}
.d-veloce .vl-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(calc(1.04 + var(--p,0) * .04)) translateY(calc(var(--p,0) * -3%));animation:vl-push 2.6s var(--ease) .1s both}
.d-veloce .vl-frame::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,9,10,.35),transparent 22%,transparent 58%,rgba(8,9,10,.92));pointer-events:none}
.d-veloce .vl-reticle{position:absolute;left:50%;top:50%;z-index:2;width:22px;height:22px;margin:-11px;opacity:.55;pointer-events:none}
.d-veloce .vl-reticle::before,.d-veloce .vl-reticle::after{content:"";position:absolute;background:var(--ink)}
.d-veloce .vl-reticle::before{left:50%;top:0;bottom:0;width:1px}
.d-veloce .vl-reticle::after{top:50%;left:0;right:0;height:1px}
.d-veloce .vl-scale{position:absolute;top:30%;bottom:30%;z-index:2;width:9px;background:repeating-linear-gradient(180deg,rgba(236,238,240,.5) 0 1px,transparent 1px 10px);pointer-events:none}
.d-veloce .vl-scale.l{left:calc(var(--pad) - 2px)}
.d-veloce .vl-scale.r{right:calc(var(--pad) - 2px)}
.d-veloce .vl-flabel{position:absolute;z-index:3;display:flex;align-items:center;gap:10px;max-width:46%;font-size:12px;font-weight:700;letter-spacing:.22em;line-height:1.35;text-transform:uppercase;color:var(--ink);text-shadow:0 1px 12px rgba(0,0,0,.6)}
.d-veloce .vl-flabel.tl{left:calc(var(--pad) + 20px);top:26px}
.d-veloce .vl-flabel.tr{right:calc(var(--pad) + 20px);top:26px;justify-content:flex-end;text-align:right}
.d-veloce .vl-flabel.tl::before{content:"";flex:none;width:8px;height:8px;background:var(--acc)}
.d-veloce .vl-frame .vl-marks{--mi:14px var(--pad)}
.d-veloce .vl-note{position:absolute;right:calc(var(--pad) + 20px);bottom:22%;z-index:3;padding:8px 12px;border:1px solid var(--line2);background:rgba(8,9,10,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--ink)}
.d-veloce .vl-frame.is-type{display:grid;place-items:center;background:linear-gradient(var(--line) 1px,transparent 1px) 0 0/100% 25%,linear-gradient(90deg,var(--line) 1px,transparent 1px) 0 0/12.5% 100%,radial-gradient(ellipse 60% 70% at 50% 60%,var(--panel2),var(--void))}
.d-veloce .vl-frame.is-type::after{background:linear-gradient(180deg,transparent 60%,rgba(8,9,10,.9))}
.d-veloce .vl-ghost{position:relative;z-index:1;max-width:92%;font-family:var(--disp);font-size:min(30vw,calc(165vw / var(--n,8)),420px);font-weight:900;line-height:.8;letter-spacing:.02em;text-transform:uppercase;white-space:nowrap;overflow:hidden;color:transparent;-webkit-text-stroke:1px rgba(236,238,240,.26)}
.d-veloce .vl-hero-copy{position:relative;z-index:4;display:grid;gap:clamp(22px,2.6vw,36px);padding-bottom:clamp(28px,4vw,56px)}
.d-veloce .vl-hero h1{margin-top:-.42em;font-size:clamp(58px,10vw,184px);line-height:.86}
.d-veloce .vl-hero h1.is-m{font-size:clamp(50px,7.8vw,146px)}
.d-veloce .vl-hero h1.is-s{font-size:clamp(40px,5.6vw,104px);line-height:.9}
.d-veloce .vl-ln{display:block;overflow:hidden;padding-bottom:.04em}
.d-veloce .vl-ln>span{display:block;animation:vl-rise 1.1s var(--ease) both;animation-delay:calc(.55s + var(--i,0) * 110ms)}
.d-veloce .vl-hero-low{display:grid;gap:22px 48px;align-items:end}
.d-veloce .vl-lede{max-width:48ch;font-size:clamp(16px,1.2vw,19px);line-height:1.55;color:var(--text);animation:vl-fade 1s var(--ease) .95s both}
.d-veloce .vl-ctas{display:flex;flex-wrap:wrap;gap:12px;animation:vl-fade 1s var(--ease) 1.05s both}
.d-veloce .vl-readout{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));border-top:1px solid var(--line);animation:vl-fade 1s var(--ease) 1.2s both}
.d-veloce .vl-readout>div{display:grid;gap:4px;align-content:start;padding:14px 18px 0 0}
.d-veloce .vl-readout dt{font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--dim)}
.d-veloce .vl-readout dd{margin:0;font-size:14.5px;font-weight:500;line-height:1.4;color:var(--ink)}
.d-veloce .vl-readout dd a{background:linear-gradient(var(--acc),var(--acc)) no-repeat 0 100%/100% 1px}
@media (min-width:960px){.d-veloce .vl-hero-low{grid-template-columns:minmax(0,1fr) auto}.d-veloce .vl-hero-copy{padding-bottom:clamp(36px,4vw,60px)}}
@media (max-width:759px){.d-veloce .vl-frame{height:auto;aspect-ratio:4/3.4;margin-top:6px}.d-veloce .vl-scale,.d-veloce .vl-reticle{display:none}.d-veloce .vl-hero h1{margin-top:-.3em}.d-veloce .vl-flabel{max-width:60%;font-size:12px}.d-veloce .vl-flabel.tr{display:none}.d-veloce .vl-note{display:none}.d-veloce .vl-ctas .btn{flex:1 1 220px}.d-veloce .vl-hero{min-height:0}}
.d-veloce .vl-sec{position:relative;padding-block:var(--z-sec)}
.d-veloce .vl-sec.is-void{background:var(--void)}
.d-veloce .vl-sec.is-panel{background:var(--panel)}
.d-veloce .vl-head{counter-increment:vl;display:grid;gap:22px 64px;margin-bottom:clamp(40px,5.4vw,84px)}
.d-veloce .vl-head .vl-kick{grid-column:1/-1}
.d-veloce .vl-head>p:not(.vl-kick){max-width:46ch;font-size:clamp(16px,1.15vw,18px);color:var(--text)}
@media (min-width:960px){.d-veloce .vl-head.has-intro{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:end}.d-veloce .vl-head.has-intro>p:not(.vl-kick){padding-bottom:.4em}}
.demo-js .d-veloce [data-rv]{transform:translateY(28px);transition:opacity .9s var(--ease),transform 1.1s var(--ease);transition-delay:calc(var(--i,0) * 80ms)}
.demo-js .d-veloce [data-rv].in{transform:none}
.d-veloce .vl-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 24px;margin-bottom:clamp(24px,3vw,40px);padding-bottom:18px;border-bottom:1px solid var(--line)}
.d-veloce .vl-filter{display:flex;flex-wrap:wrap;gap:6px}
.d-veloce .vl-filter button{display:inline-flex;align-items:center;gap:10px;min-height:46px;padding:0 18px;border:1px solid var(--line);background:none;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--text);transition:border-color .3s,color .3s,background-color .3s}
.d-veloce .vl-filter button sup{font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--dim);transition:color .3s}
.d-veloce .vl-filter button:hover{border-color:var(--line2);color:var(--ink)}
.d-veloce .vl-filter button[aria-pressed="true"]{border-color:var(--ink);background:var(--ink);color:var(--on)}
.d-veloce .vl-filter button[aria-pressed="true"] sup{color:var(--acc)}
.d-veloce .vl-bar .vl-tag{max-width:34ch}
@media (max-width:640px){.d-veloce .vl-filter{flex-wrap:nowrap;width:calc(100% + 2 * var(--pad));margin-inline:calc(-1 * var(--pad));padding:2px var(--pad) 4px;overflow-x:auto;scrollbar-width:none}.d-veloce .vl-filter::-webkit-scrollbar{display:none}.d-veloce .vl-filter button{flex:none}}
.d-veloce .vl-fleet{display:grid;gap:clamp(14px,1.6vw,24px)}
@media (min-width:900px){.d-veloce .vl-fleet{grid-template-columns:repeat(2,minmax(0,1fr))}.d-veloce .vl-item.is-lead{grid-column:1/-1}.d-veloce .vl-item.is-lead .vl-car{grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);grid-template-rows:1fr}.d-veloce .vl-item.is-lead .vl-car-pic{aspect-ratio:auto;min-height:420px}.d-veloce .vl-item.is-lead .vl-car-body{border-top:0;border-left:1px solid var(--line);align-content:end}.d-veloce .vl-item.is-lead .vl-car h3{font-size:clamp(40px,3.6vw,60px)}}
.d-veloce .vl-item{transition:opacity .3s,transform .5s var(--ease)}
.d-veloce .vl-item.is-out{opacity:0;transform:translateY(16px)}
.d-veloce .vl-item.is-gone{display:none}
.d-veloce .vl-car{position:relative;display:grid;grid-template-rows:auto 1fr;height:100%;border:1px solid var(--line);background:var(--panel);transition:border-color .4s}
.d-veloce .vl-car:hover{border-color:var(--line2)}
.d-veloce .vl-car-pic{position:relative;aspect-ratio:16/10;overflow:hidden;background:var(--panel2)}
.d-veloce .vl-car-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 68%;transition:transform 1.2s var(--ease),filter .6s}
.d-veloce .vl-car:hover .vl-car-pic img{transform:scale(1.045)}
.d-veloce .vl-car-pic::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,9,10,.45),transparent 30%,transparent 70%,rgba(8,9,10,.4));pointer-events:none}
.d-veloce .vl-car-pic .vl-marks{opacity:0;transform:scale(1.04);transition:opacity .4s,transform .6s var(--ease)}
.d-veloce .vl-car:hover .vl-car-pic .vl-marks{opacity:1;transform:none}
.d-veloce .vl-car-lab{position:absolute;left:18px;top:16px;right:18px;z-index:3;display:flex;justify-content:space-between;gap:12px;font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--ink)}
.d-veloce .vl-car-lab>*{padding:5px 9px;background:rgba(8,9,10,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}.d-veloce .vl-car-lab b{color:var(--acc);font-weight:700}.d-veloce .vl-car-plate .vl-car-lab>*{padding:0;background:none;backdrop-filter:none;-webkit-backdrop-filter:none}
.d-veloce .vl-car-plate{position:relative;display:grid;align-content:space-between;min-height:180px;padding:18px;border-bottom:1px solid var(--line);background:linear-gradient(90deg,var(--line) 1px,transparent 1px) 0 0/25% 100%,var(--panel2);overflow:hidden}
.d-veloce .vl-car-plate .vl-car-lab{position:static}
.d-veloce .vl-car-plate strong{font-family:var(--disp);font-size:clamp(96px,10vw,160px);font-weight:900;line-height:.8;color:transparent;-webkit-text-stroke:1px var(--line2);justify-self:end}
.d-veloce .vl-car-body{display:grid;gap:16px;align-content:start;padding:clamp(20px,2vw,30px);border-top:1px solid var(--line)}
.d-veloce .vl-car-plate+.vl-car-body{border-top:0}
.d-veloce .vl-car-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px 24px}
.d-veloce .vl-car h3{font-size:clamp(30px,2.5vw,40px)}
.d-veloce .vl-price{flex:none;font-family:var(--disp);font-size:clamp(28px,2.4vw,38px);font-weight:600;line-height:.9;letter-spacing:.01em;color:var(--ink);white-space:nowrap}
.d-veloce .vl-car-body>p{max-width:56ch;font-size:15px;color:var(--text)}
.d-veloce .vl-chips{display:flex;flex-wrap:wrap;border-block:1px solid var(--line)}
.d-veloce .vl-chips li{padding:9px 16px 9px 0;margin-right:16px;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ink);border-right:1px solid var(--line)}
.d-veloce .vl-chips li:last-child{border-right:0}
.d-veloce .vl-acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin-top:2px}
.d-veloce .vl-acts .vl-text{margin-right:auto}
@media (max-width:480px){.d-veloce .vl-acts{flex-wrap:nowrap;gap:12px}.d-veloce .vl-acts .vl-text,.d-veloce .vl-cmp{letter-spacing:.08em}}
.d-veloce .vl-cmp{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0;border:0;background:none;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--text);transition:color .3s}
.d-veloce .vl-cmp i{position:relative;display:grid;place-items:center;flex:none;width:20px;height:20px;border:1px solid var(--line2);transition:background-color .3s,border-color .3s}
.d-veloce .vl-cmp i::after{content:"";width:8px;height:4px;border:solid var(--on);border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg) scale(0);transition:transform .3s var(--ease)}
.d-veloce .vl-cmp:hover{color:var(--ink)}
.d-veloce .vl-cmp[aria-pressed="true"]{color:var(--ink)}
.d-veloce .vl-cmp[aria-pressed="true"] i{border-color:var(--acc);background:var(--acc)}
.d-veloce .vl-cmp[aria-pressed="true"] i::after{transform:translateY(-1px) rotate(-45deg) scale(1)}
.d-veloce .vl-cmp[aria-disabled="true"]{opacity:.4;cursor:not-allowed}
.d-veloce .vl-ask{display:grid;place-items:center;flex:none;width:48px;height:48px;background:var(--acc);color:var(--on);clip-path:polygon(0 0,calc(100% - 9px) 0,100% 9px,100% 100%,0 100%);transition:background-color .3s}
.d-veloce .vl-ask:hover{background:var(--ink)}
.d-veloce .vl-ask svg{width:18px;height:18px}
.d-veloce .vl-fleet-note{max-width:80ch;margin-top:28px;font-size:13px;color:var(--dim)}
.d-veloce .vl-tray{position:fixed;left:50%;bottom:calc(86px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:14px;width:min(calc(100% - 24px),720px);padding:10px 10px 10px 18px;border:1px solid var(--line2);background:rgba(21,24,27,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 20px 50px -20px rgba(0,0,0,.8);transform:translateX(-50%);animation:vl-tray .5s var(--ease)}
.d-veloce .vl-tray p{display:grid;gap:2px;min-width:0;margin-right:auto;font-size:13px;line-height:1.3;color:var(--ink)}
.d-veloce .vl-tray p b{font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.d-veloce .vl-tray p span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d-veloce .vl-tray .btn{min-height:46px;padding:0 18px;font-size:12px}
.d-veloce .vl-tray-x{display:grid;place-items:center;flex:none;width:46px;height:46px;border:1px solid var(--line);background:none;color:var(--text)}
.d-veloce .vl-tray-x:hover{color:var(--ink);border-color:var(--line2)}
.d-veloce .vl-tray-x svg,.d-veloce .vl-dlg-btn svg{width:18px;height:18px}
@media (max-width:640px){.d-veloce .vl-tray{bottom:calc(104px + env(safe-area-inset-bottom));padding-left:14px}.d-veloce .vl-tray p span{display:none}}
.d-veloce .vl-dlg{width:min(760px,100%);max-width:100%;height:100%;max-height:100%;margin:0 0 0 auto;padding:0;border:0;border-left:1px solid var(--line2);background:var(--bg);color:var(--text);overflow:hidden}
.d-veloce .vl-dlg::backdrop{background:rgba(4,5,6,.72);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.d-veloce .vl-dlg[open]{animation:vl-slide .6s var(--ease)}
.d-veloce .vl-dlg-in{display:grid;grid-template-rows:auto minmax(0,1fr);height:100%}
.d-veloce .vl-dlg-top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:68px;padding:10px 12px 10px clamp(18px,3vw,32px);border-bottom:1px solid var(--line)}
.d-veloce .vl-dlg-top>div{display:flex;gap:6px}
.d-veloce .vl-dlg-btn{display:grid;place-items:center;width:46px;height:46px;padding:0;border:1px solid var(--line);background:none;color:var(--ink);transition:border-color .3s,background-color .3s,color .3s}
.d-veloce .vl-dlg-btn:hover{border-color:var(--ink);background:var(--ink);color:var(--on)}
.d-veloce .vl-dlg-scroll{overflow-y:auto;overscroll-behavior:contain;padding-bottom:110px}
.d-veloce .vl-dlg-pic{position:relative;aspect-ratio:16/9;overflow:hidden;background:var(--panel2)}
.d-veloce .vl-dlg-pic img{width:100%;height:100%;object-fit:cover}
.d-veloce .vl-dlg-pic:empty{display:none}
.d-veloce .vl-dlg-body{display:grid;gap:20px;padding:clamp(22px,3vw,36px) clamp(18px,3vw,36px)}
.d-veloce .vl-dlg-body h2{font-size:clamp(40px,5vw,68px)}
.d-veloce .vl-dlg-body .vl-price{font-size:clamp(32px,3vw,44px);color:var(--acc)}
.d-veloce .vl-dlg-body>p:not(.vl-tag):not(.vl-price){max-width:60ch;color:var(--text)}
.d-veloce .vl-sheet{display:grid;border-top:1px solid var(--line)}
.d-veloce .vl-sheet>div{display:grid;grid-template-columns:minmax(110px,.42fr) minmax(0,1fr);gap:16px;align-items:baseline;padding:14px 0;border-bottom:1px solid var(--line)}
.d-veloce .vl-sheet dt{font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
.d-veloce .vl-sheet dd{margin:0;font-size:16px;font-weight:500;color:var(--ink)}
.d-veloce .vl-sheet dd ol{display:grid;gap:8px}
.d-veloce .vl-sheet dd ol li{display:flex;align-items:baseline;gap:12px}
.d-veloce .vl-sheet dd ol li small{font-size:12px;font-weight:700;letter-spacing:.14em;color:var(--acc)}
.d-veloce .vl-dlg-act{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px}
.d-veloce .vl-cmpdlg{width:min(1180px,100%)}
.d-veloce .vl-cmp-wrap{overflow-x:auto;padding:0 clamp(18px,3vw,36px) 4px}
.d-veloce .vl-cmp-t{width:100%;min-width:560px;border-collapse:collapse;table-layout:fixed}
.d-veloce .vl-cmp-t th,.d-veloce .vl-cmp-t td{padding:14px 16px 14px 0;border-bottom:1px solid var(--line);text-align:left;vertical-align:top;font-size:15px;color:var(--ink)}
.d-veloce .vl-cmp-t th[scope=row]{width:120px;font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
.d-veloce .vl-cmp-t thead td{padding-top:24px}
.d-veloce .vl-cmp-t figure{aspect-ratio:16/10;overflow:hidden;margin-bottom:14px;background:var(--panel2)}
.d-veloce .vl-cmp-t img{width:100%;height:100%;object-fit:cover}
.d-veloce .vl-cmp-t b{display:block;font-family:var(--disp);font-size:clamp(24px,2.2vw,32px);font-weight:700;line-height:.95;text-transform:uppercase}
.d-veloce .vl-cmp-t .vl-price{font-size:28px;color:var(--acc)}
.d-veloce .vl-cmp-t td p{color:var(--text);font-size:14px}
.d-veloce .vl-cmp-t ul{display:grid;gap:6px}
.d-veloce .vl-cmp-t ul li::before{content:"— ";color:var(--acc)}
.d-veloce .vl-cmp-t .vl-cmp{margin-top:8px}
.d-veloce .vl-bays{display:grid;gap:clamp(36px,5vw,80px)}
@media (min-width:1000px){.d-veloce .vl-bays.has-mon{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:start}}
.d-veloce .vl-mon{position:sticky;top:96px;display:none;aspect-ratio:4/5;max-height:calc(100svh - 140px);width:100%;overflow:hidden;border:1px solid var(--line);background:var(--panel2)}
@media (min-width:1000px){.d-veloce .vl-mon{display:block}}
.d-veloce .vl-mon img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity .6s var(--ease),transform 1.2s var(--ease)}
.d-veloce .vl-mon img.is-on{opacity:1;transform:none}
.d-veloce .vl-mon::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 60%,rgba(8,9,10,.8));pointer-events:none}
.d-veloce .vl-mon figcaption{position:absolute;left:24px;right:24px;bottom:20px;z-index:3;display:flex;justify-content:space-between;gap:12px;font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--ink)}
.d-veloce .vl-mon figcaption b{color:var(--acc)}
.d-veloce .vl-rows{border-top:1px solid var(--line)}
.d-veloce .vl-bay{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px clamp(16px,2.4vw,36px);align-items:start;padding:clamp(22px,2.4vw,34px) 0;border-bottom:1px solid var(--line);outline:0;transition:padding .5s var(--ease)}
.d-veloce .vl-bay::before{content:"";position:absolute;left:0;bottom:-1px;width:100%;height:1px;background:var(--acc);transform:scaleX(0);transform-origin:left;transition:transform .6s var(--ease)}
.d-veloce .vl-bay:hover::before,.d-veloce .vl-bay.is-on::before,.d-veloce .vl-bay:focus-visible::before{transform:scaleX(1)}
.d-veloce .vl-bay:focus-visible{outline:2px solid var(--acc);outline-offset:4px}
.d-veloce .vl-bay>small{padding-top:.5em;font-size:12px;font-weight:700;letter-spacing:.16em;color:var(--acc)}
.d-veloce .vl-bay h3{font-size:clamp(28px,2.6vw,42px);transition:transform .5s var(--ease)}
.d-veloce .vl-bay:hover h3,.d-veloce .vl-bay.is-on h3{transform:translateX(8px)}
.d-veloce .vl-bay p{max-width:54ch;margin-top:10px;color:var(--text)}
.d-veloce .vl-bay-meta{display:grid;justify-items:end;gap:4px;padding-top:.3em;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--dim);white-space:nowrap}
.d-veloce .vl-bay-meta b{font-family:var(--disp);font-size:clamp(22px,1.8vw,28px);font-weight:600;letter-spacing:.01em;color:var(--ink)}
.d-veloce .vl-bay-ico{display:grid;place-items:center;width:52px;height:52px;border:1px solid var(--line);color:var(--acc)}
.d-veloce .vl-bay-ico svg{width:22px;height:22px}
.d-veloce .vl-bay-thumb{display:none}
@media (min-width:1000px){.d-veloce .vl-bays:not(.has-mon) .vl-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(40px,5vw,88px);border-top:0}.d-veloce .vl-bays:not(.has-mon) .vl-bay{border-top:1px solid var(--line);border-bottom:0}.d-veloce .vl-bays:not(.has-mon) .vl-rows{border-bottom:1px solid var(--line)}.d-veloce .vl-bays:not(.has-mon) .vl-bay::before{top:-1px;bottom:auto}}
@media (max-width:999px){.d-veloce .vl-bays.has-mon .vl-bay{grid-template-columns:auto minmax(0,1fr)}.d-veloce .vl-bays.has-mon .vl-bay-thumb{display:block;grid-column:1/-1;aspect-ratio:16/8;overflow:hidden;margin-bottom:6px}.d-veloce .vl-bay-thumb img{width:100%;height:100%;object-fit:cover}.d-veloce .vl-bays.has-mon .vl-bay-meta{grid-column:2;justify-items:start;display:flex;gap:14px;align-items:baseline}}
@media (max-width:620px){.d-veloce .vl-bay{grid-template-columns:auto minmax(0,1fr)}.d-veloce .vl-bay-meta{grid-column:2;justify-items:start;display:flex;gap:14px;align-items:baseline}}
.d-veloce .vl-hud{display:grid;gap:1px;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));border:1px solid var(--line);background:var(--line)}
.d-veloce .vl-hud>li{position:relative;display:grid;gap:14px;align-content:start;padding:clamp(26px,3vw,44px);background:var(--bg);transition:background-color .4s}
.d-veloce .vl-hud>li:hover{background:var(--panel)}
.d-veloce .vl-hud .vl-marks{--mi:10px;--mc:var(--acc);opacity:0;transition:opacity .4s}
.d-veloce .vl-hud>li:hover .vl-marks{opacity:1}
.d-veloce .vl-hud-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.d-veloce .vl-hud-top small{font-size:12px;font-weight:700;letter-spacing:.16em;color:var(--dim)}
.d-veloce .vl-hud-top span{color:var(--acc)}
.d-veloce .vl-hud-top svg{width:28px;height:28px}
.d-veloce .vl-hud p{color:var(--text)}
.d-veloce .vl-track{position:relative;--d:1}
.d-veloce .vl-track ol{display:grid;gap:0;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-veloce .vl-track-line{position:absolute;left:0;right:0;top:0;height:1px;background:var(--line2)}
.d-veloce .vl-track-line::after{content:"";position:absolute;inset:0;background:var(--acc);transform:scaleX(var(--d));transform-origin:left}
.d-veloce .vl-step{position:relative;display:grid;gap:12px;align-content:start;padding:44px clamp(0px,2.4vw,36px) 8px 0}
.d-veloce .vl-step::before{content:"";position:absolute;left:0;top:-5px;width:11px;height:11px;border:1px solid var(--ink);background:var(--bg);transform:rotate(45deg)}
.d-veloce .vl-step b{font-family:var(--disp);font-size:clamp(64px,6vw,96px);font-weight:200;line-height:.8;color:var(--ink)}
.d-veloce .vl-step p{color:var(--text)}
@media (max-width:759px){.d-veloce .vl-track-line{left:5px;right:auto;top:0;bottom:0;width:1px;height:auto}.d-veloce .vl-track-line::after{transform:scaleY(var(--d));transform-origin:top}.d-veloce .vl-step{padding:0 0 40px 40px}.d-veloce .vl-step::before{left:0;top:6px}.d-veloce .vl-step b{font-size:56px}}
.d-veloce .vl-strip{display:flex;gap:clamp(10px,1.2vw,18px);padding:0 var(--pad) 8px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);scrollbar-width:thin;scrollbar-color:var(--line2) transparent}
.d-veloce .vl-strip figure{position:relative;flex:none;height:clamp(260px,40vw,560px);aspect-ratio:3/2;overflow:hidden;background:var(--panel2);scroll-snap-align:start}
.d-veloce .vl-strip figure:nth-child(3n+2){aspect-ratio:4/5}
.d-veloce .vl-strip img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.d-veloce .vl-strip figure:hover img{transform:scale(1.04)}
.d-veloce .vl-strip figcaption{position:absolute;left:14px;bottom:12px;z-index:2;padding:5px 9px;background:rgba(8,9,10,.62);font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--ink);text-shadow:0 1px 10px rgba(0,0,0,.7)}
.d-veloce .vl-strip figcaption b{color:var(--acc)}
.d-veloce .vl-strip-nav{display:flex;gap:6px}
.d-veloce .vl-strip-nav button{display:grid;place-items:center;width:52px;height:52px;border:1px solid var(--line2);background:none;color:var(--ink);transition:background-color .3s,color .3s}
.d-veloce .vl-strip-nav button:hover{background:var(--ink);color:var(--on)}
.d-veloce .vl-strip-nav svg{width:20px;height:20px}
.d-veloce .vl-gal-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:20px}
.d-veloce .vl-gal-head .vl-head{flex:1 1 520px;margin-bottom:0}
.d-veloce .vl-gal-sec .vl-wrap{margin-bottom:clamp(32px,4vw,56px)}
@media (max-width:620px){.d-veloce .vl-strip figure{height:auto;width:82vw;aspect-ratio:4/3}.d-veloce .vl-strip figure:nth-child(3n+2){width:64vw;aspect-ratio:4/5}}
.d-veloce .vl-show{position:relative;padding-block:clamp(36px,5vw,72px);background:var(--void)}
.d-veloce .vl-show-frame{position:relative;min-height:min(72svh,700px);display:grid;align-items:end;overflow:hidden}
.d-veloce .vl-show-frame>img{position:absolute;inset:-6% 0;width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%))}
.d-veloce .vl-show-frame::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,9,10,.78),rgba(8,9,10,.15) 70%),linear-gradient(180deg,transparent 50%,rgba(8,9,10,.6))}
.d-veloce .vl-show-frame .vl-marks{--mi:18px var(--pad)}
.d-veloce .vl-show-in{position:relative;z-index:3;display:grid;gap:22px;justify-items:start;padding:clamp(48px,7vw,110px) calc(var(--pad) + clamp(8px,2vw,40px))}
.d-veloce .vl-show-in h2{max-width:13ch}
.d-veloce .vl-show-in>p{max-width:46ch;color:var(--ink)}
.d-veloce .vl-show.no-pic .vl-show-frame{min-height:0;background:var(--panel)}
.d-veloce .vl-state{padding-block:clamp(96px,12vw,190px);text-align:left}
.d-veloce .vl-state h2{max-width:20ch;font-size:var(--z-statement);font-weight:300;line-height:.95}
.d-veloce .vl-state h2 em{font-weight:900;color:var(--acc)}
.d-veloce .vl-state .vl-kick{margin-top:clamp(28px,3vw,44px);max-width:640px}
.d-veloce .vl-state .vl-kick::before{content:"";width:32px;height:1px;background:var(--acc)}
.d-veloce .vl-cta{position:relative;overflow:hidden;background:var(--acc);color:var(--on)}
.d-veloce .vl-cta::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(12.5% - 1px),rgba(8,9,10,.12) calc(12.5% - 1px) 12.5%);pointer-events:none}
.d-veloce .vl-cta-in{position:relative;display:grid;gap:28px 64px;padding-block:clamp(72px,9vw,140px);align-items:end}
@media (min-width:960px){.d-veloce .vl-cta-in{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)}}
.d-veloce .vl-cta h2{font-size:clamp(52px,8vw,144px);color:var(--on)}
.d-veloce .vl-cta h2 em{color:var(--on)}
.d-veloce .vl-cta-side{display:grid;gap:24px;justify-items:start}
.d-veloce .vl-cta-side p{max-width:40ch;font-size:clamp(16px,1.2vw,19px);font-weight:500;color:var(--on)}
.d-veloce .vl-cta .btn{background:var(--on);color:var(--ink);clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)}
.d-veloce .vl-cta .btn::after{background:var(--ink)}
.d-veloce .vl-cta .btn:hover{color:var(--on)}
.d-veloce .vl-cta :focus-visible{outline-color:var(--on)}
.d-veloce .vl-about-pic{position:relative;aspect-ratio:21/9;margin-bottom:clamp(40px,5vw,80px);overflow:hidden;background:var(--panel2)}
.d-veloce .vl-about-pic img{position:absolute;inset:-8% 0;width:100%;height:116%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-veloce .vl-about-pic .vl-marks{--mi:16px}
.d-veloce .vl-about{display:grid;gap:clamp(32px,5vw,96px)}
@media (min-width:960px){.d-veloce .vl-about{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}.d-veloce .vl-about .vl-head{position:sticky;top:110px;margin-bottom:0}}
.d-veloce .vl-about-copy{display:grid;gap:20px;align-content:start}
.d-veloce .vl-about-copy>p{max-width:58ch;color:var(--text)}
.d-veloce .vl-about-copy>p.vl-lead{font-size:clamp(19px,1.5vw,24px);font-weight:500;line-height:1.45;color:var(--ink)}
.d-veloce .vl-about-copy figure{position:relative;aspect-ratio:3/2;margin-top:14px;overflow:hidden;background:var(--panel2)}
.d-veloce .vl-about-copy figure img{width:100%;height:100%;object-fit:cover}
.d-veloce .vl-spec4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;margin-top:12px;border:1px solid var(--line);background:var(--line)}
.d-veloce .vl-spec4 li{display:grid;gap:8px;align-content:start;padding:18px 18px 20px;background:var(--bg);font-weight:600;line-height:1.35;color:var(--ink)}
.d-veloce .vl-spec4 li small{font-size:12px;font-weight:700;letter-spacing:.2em;color:var(--acc)}
.d-veloce .vl-spec4 li:only-child,.d-veloce .vl-spec4 li:nth-child(3):last-child{grid-column:1/-1}
.d-veloce .vl-split{display:grid;gap:clamp(36px,5vw,96px)}
@media (min-width:960px){.d-veloce .vl-split{grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);align-items:start}}
.d-veloce .vl-split.is-solo{grid-template-columns:minmax(0,1fr);max-width:980px}
.d-veloce .vl-copy{display:grid;gap:22px;align-content:start;justify-items:start}
.d-veloce .vl-copy .vl-head{margin-bottom:0;width:100%}
.d-veloce .vl-copy>p{max-width:52ch;color:var(--text)}
.d-veloce .vl-picked{display:grid;gap:4px;width:100%;padding:16px 18px;border:1px solid var(--acc);background:color-mix(in srgb,var(--acc) 8%,transparent)}
.d-veloce .vl-picked span{font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--acc)}
.d-veloce .vl-picked b{font-family:var(--disp);font-size:28px;font-weight:700;line-height:1;text-transform:uppercase;color:var(--ink)}
.d-veloce .vl-console{position:relative;padding:clamp(26px,3.6vw,52px);border:1px solid var(--line);background:var(--panel)}
.d-veloce .vl-console .vl-marks{--mi:-1px;--mc:var(--acc)}
.d-veloce .vl-console-lab{display:flex;justify-content:space-between;gap:12px;margin-bottom:26px;padding-bottom:16px;border-bottom:1px solid var(--line)}
.d-veloce .z-field label,.d-veloce .z-chipset legend{font-size:12px;font-weight:700;letter-spacing:.2em;color:var(--dim)}
.d-veloce .z-field input,.d-veloce .z-field select,.d-veloce .z-field textarea{border:0;border-bottom:1px solid var(--line2);padding:12px 0;background:transparent;transition:border-color .3s}
.d-veloce .z-field input:hover,.d-veloce .z-field select:hover,.d-veloce .z-field textarea:hover{border-bottom-color:var(--ink)}
.d-veloce .z-field input:focus,.d-veloce .z-field select:focus,.d-veloce .z-field textarea:focus{border-bottom-color:var(--acc);outline:none;box-shadow:0 1px 0 var(--acc)}
.d-veloce .z-field :focus-visible{outline:none}
.d-veloce .z-field input::-webkit-calendar-picker-indicator{filter:invert(.85)}
.d-veloce .z-field select{background-image:linear-gradient(45deg,transparent 50%,var(--ink) 50%),linear-gradient(135deg,var(--ink) 50%,transparent 50%);background-position:calc(100% - 12px) 55%,calc(100% - 6px) 55%;background-size:6px 6px;background-repeat:no-repeat;padding-right:26px}
.d-veloce .z-fields{gap:22px 26px}
.d-veloce .z-form .btn{min-height:60px}
.d-veloce .form-status{border-color:var(--acc);background:color-mix(in srgb,var(--acc) 10%,transparent)}
.d-veloce .vl-dash{position:relative;border:1px solid var(--line);background:var(--panel)}
.d-veloce .vl-dash-top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 24px;border-bottom:1px solid var(--line)}
.d-veloce .vl-dash .z-hours{border:0;padding:6px 0}
.d-veloce .vl-dash .z-hours div{position:relative;align-items:baseline;padding:16px 24px;border-bottom:1px solid var(--line);font-size:15px}
.d-veloce .vl-dash .z-hours div:last-child{border-bottom:0}
.d-veloce .vl-dash .z-hours dt{font-weight:500;color:var(--ink)}
.d-veloce .vl-dash .z-hours dd{font-variant-numeric:tabular-nums}
.d-veloce .z-hours div.is-today{background:color-mix(in srgb,var(--acc) 9%,transparent)}
.d-veloce .z-hours div.is-today::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--acc)}
.d-veloce .z-hours div.is-today dd{color:var(--ink)}
.d-veloce .vl-dash .z-note{margin:0;padding:24px}
.d-veloce .z-reach{gap:2px}
.d-veloce .z-reach a{font-weight:600;color:var(--ink)}
.d-veloce .z-reach .z-route{color:var(--acc);font-size:13px;letter-spacing:.14em;text-transform:uppercase}
.d-veloce .vl-faq{max-width:1100px}
.d-veloce .vl-acc{border-top:1px solid var(--line)}
.d-veloce .vl-acc details{border-bottom:1px solid var(--line)}
.d-veloce .vl-acc summary{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:20px;align-items:center;min-height:76px;padding:18px 0;font-size:clamp(17px,1.35vw,21px);font-weight:600;line-height:1.35;color:var(--ink);cursor:pointer;list-style:none;transition:color .3s}
.d-veloce .vl-acc summary::-webkit-details-marker{display:none}
.d-veloce .vl-acc summary small{font-size:12px;font-weight:700;letter-spacing:.16em;color:var(--acc)}
.d-veloce .vl-acc summary i{position:relative;display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line2);transition:background-color .3s,border-color .3s,transform .5s var(--ease)}
.d-veloce .vl-acc summary i::before,.d-veloce .vl-acc summary i::after{content:"";position:absolute;width:14px;height:1.5px;background:currentColor;transition:transform .4s var(--ease)}
.d-veloce .vl-acc summary i::after{transform:rotate(90deg)}
.d-veloce .vl-acc summary:hover i{border-color:var(--ink)}
.d-veloce .vl-acc details[open] summary i{background:var(--acc);border-color:var(--acc);color:var(--on)}
.d-veloce .vl-acc details[open] summary i::after{transform:rotate(0)}
.d-veloce .vl-acc details>p{max-width:68ch;padding:0 64px 28px clamp(38px,3.4vw,52px);color:var(--text);animation:vl-fade .5s var(--ease)}
.d-veloce .z-card,.d-veloce .z-panel{background:var(--panel)}
.d-veloce .z-pack{position:relative}
.d-veloce .z-pack h3{font-size:clamp(32px,2.6vw,44px)}
.d-veloce .z-pack.is-featured{background:var(--panel2);border-color:var(--acc);box-shadow:inset 0 3px 0 var(--acc)}
.d-veloce .z-pack-price b{font-weight:600}
.d-veloce .z-tag{font-weight:700;letter-spacing:.2em}
.d-veloce .z-pic{background:var(--panel2)}
.d-veloce .z-grid>li h3{font-size:clamp(26px,2.2vw,34px)}
.d-veloce .z-team .z-pic{filter:grayscale(.3) contrast(1.05)}
.d-veloce .z-team .z-grid>li>p.vl-kick{font-size:12px}
.d-veloce .z-ico{border-color:var(--line2)}
.d-veloce .z-quotes blockquote{padding:28px;border:1px solid var(--line);background:var(--panel)}
.d-veloce .z-quotes blockquote>p{font-weight:600;text-transform:none}
.d-veloce .z-ba{border:1px solid var(--line)}
.d-veloce .z-ba figcaption{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;background:rgba(8,9,10,.75)}
.d-veloce .z-channel{background:var(--panel)}
.d-veloce .z-channel h3{font-size:clamp(26px,2.2vw,34px)}
.d-veloce .z-note{color:var(--dim)}
.d-veloce .vl-foot{position:relative;padding:clamp(72px,9vw,130px) 0 140px;background:var(--void);border-top:1px solid var(--line);overflow:hidden}
.d-veloce .vl-foot-top{display:grid;gap:28px;align-items:end;padding-bottom:clamp(40px,5vw,72px);border-bottom:1px solid var(--line)}
@media (min-width:960px){.d-veloce .vl-foot-top{grid-template-columns:minmax(0,1.4fr) auto}}
.d-veloce .vl-foot-top p{max-width:48ch;color:var(--text)}
.d-veloce .vl-foot-big{display:grid;gap:18px;justify-items:start}
.d-veloce .vl-foot-big strong{font-family:var(--disp);font-size:clamp(44px,5.4vw,92px);font-weight:800;line-height:.9;text-transform:uppercase;color:var(--ink)}
.d-veloce .vl-foot-big strong em{font-style:normal;font-weight:200}
.d-veloce .vl-foot-grid{display:grid;gap:36px 32px;padding-block:clamp(40px,5vw,72px);grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.d-veloce .vl-foot-grid h3{margin-bottom:16px;font-family:var(--body);font-size:12px;font-weight:700;letter-spacing:.22em;color:var(--acc)}
.d-veloce .vl-foot-grid a,.d-veloce .vl-foot-grid span{display:block;padding:3px 0;color:var(--text)}
.d-veloce .vl-foot-grid a{min-height:34px;color:var(--ink);transition:color .3s,transform .4s var(--ease)}
.d-veloce .vl-foot-grid a:hover{color:var(--acc);transform:translateX(4px)}
.d-veloce .vl-foot-name{font-family:var(--disp);font-size:min(17vw,250px,calc(175vw / var(--n,8)));font-weight:900;line-height:.8;letter-spacing:.01em;text-transform:uppercase;white-space:nowrap;color:transparent;-webkit-text-stroke:1px var(--line2);overflow:hidden}
.d-veloce .vl-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:28px;padding-top:20px;border-top:1px solid var(--line);font-size:12.5px;color:var(--dim)}
.d-veloce .vl-legal a{text-decoration:underline;text-underline-offset:3px}
@keyframes vl-shutter{from{clip-path:inset(50% 0 50% 0)}to{clip-path:inset(0)}}
@keyframes vl-push{from{scale:1.14}to{scale:1}}
@keyframes vl-rise{from{transform:translateY(105%)}to{transform:none}}
@keyframes vl-fade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes vl-blink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes vl-slide{from{transform:translateX(60px);opacity:0}to{transform:none;opacity:1}}
@keyframes vl-tray{from{transform:translate(-50%,24px);opacity:0}to{transform:translateX(-50%);opacity:1}}
@media (max-width:759px){.d-veloce .vl-dlg{border-left:0}.d-veloce .vl-sheet>div{grid-template-columns:minmax(0,1fr);gap:6px}}
@media (prefers-reduced-motion:reduce){.d-veloce .vl-frame,.d-veloce .vl-frame img,.d-veloce .vl-ln>span,.d-veloce .vl-lede,.d-veloce .vl-ctas,.d-veloce .vl-readout,.d-veloce .vl-now.is-open::before,.d-veloce .vl-dlg[open],.d-veloce .vl-tray{animation:none}.d-veloce .vl-frame img,.d-veloce .vl-show-frame>img,.d-veloce .vl-about-pic img{transform:none}.d-veloce .vl-menu{transition:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Filters of the collection, the specification sheet (with deep links), the comparison of up to
 * three vehicles, test drive requests that carry the vehicle into the form, the services monitor
 * and the process line drawn by scrolling.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-veloce');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
function leads(items,on){var vis=items.filter(on),n=vis.length;items.forEach(function(it){it.classList.remove('is-lead')});if(!n)return;if(n%2)vis[0].classList.add('is-lead');else if(n>=4){vis[0].classList.add('is-lead');vis[n-1].classList.add('is-lead')}}
q('[data-fleet]').forEach(function(f){var items=q('.vl-item',f),bs=q('.vl-filter button',f);
function pick(v){var on=function(it){return v==='all'||it.getAttribute('data-cat')===v};bs.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-f')===v?'true':'false')});
items.forEach(function(it){clearTimeout(it._t);if(on(it)){it.classList.remove('is-gone');requestAnimationFrame(function(){requestAnimationFrame(function(){it.classList.remove('is-out')})})}else{it.classList.add('is-out');it.classList.add('is-gone')}});leads(items,on)}
bs.forEach(function(b){b.addEventListener('click',function(){pick(b.getAttribute('data-f'))})})});
var cars=q('[data-car]'),data={};cars.forEach(function(c){try{data[c.id]=JSON.parse(c.getAttribute('data-car'))}catch(e){}});
function el(t,cls,txt){var e=d.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function img(x){var i=d.createElement('img');i.src=x.src;if(x.set){i.srcset=x.set;i.sizes='(min-width: 760px) 760px, 100vw'}i.alt=x.alt;i.decoding='async';return i}
var sel=[],MAX=3,dlg=d.getElementById('vl-spec'),cur=null,lastFocus=null;
function openD(x){if(!x)return;lastFocus=d.activeElement;if(typeof x.showModal==='function'){if(!x.open)x.showModal()}else x.setAttribute('open','')}
function closeD(x){if(!x)return;if(typeof x.close==='function'&&x.open)x.close();else x.removeAttribute('open')}
function show(id){var v=data[id];if(!v||!dlg)return;cur=id;var k=function(n){return dlg.querySelector('[data-k="'+n+'"]')};
k('idx').textContent=v.idx;k('cat').textContent=v.cat;k('name').textContent=v.name;var pr=k('price');pr.textContent=v.price||'';pr.hidden=!v.price;var ds=k('desc');ds.textContent=v.desc||'';ds.hidden=!v.desc;
var pic=k('pic');pic.innerHTML='';if(v.img)pic.appendChild(img(v.img));
var sh=k('sheet');sh.innerHTML='';function row(a,b){var r=el('div');r.appendChild(el('dt',null,a));var dd=el('dd');if(typeof b==='string')dd.textContent=b;else dd.appendChild(b);r.appendChild(dd);sh.appendChild(r)}
row(v.L.cat,v.cat);if(v.tags&&v.tags.length){var ol=el('ol');v.tags.forEach(function(t,j){var li=el('li');li.appendChild(el('small',null,('0'+(j+1)).slice(-2)));li.appendChild(d.createTextNode(t));ol.appendChild(li)});row(v.L.tags,ol)}
var cb=k('cmp');if(cb){cb.setAttribute('data-id',id);sync()}var ask=k('ask');if(ask)ask.setAttribute('data-pick',v.name);
var sc=dlg.querySelector('.vl-dlg-scroll');if(sc)sc.scrollTop=0;openD(dlg)}
function setHash(h){try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(e){}}
q('[data-spec]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('data-spec');if(!data[id]||!dlg)return;e.preventDefault();show(id);setHash(id)})});
if(dlg){dlg.addEventListener('click',function(e){if(e.target===dlg)closeD(dlg)});q('[data-close]',dlg).forEach(function(b){b.addEventListener('click',function(){closeD(dlg)})});
dlg.addEventListener('close',function(){if(data[location.hash.slice(1)])setHash('');cur=null;if(lastFocus&&lastFocus.focus)lastFocus.focus()});
q('[data-go]',dlg).forEach(function(b){b.addEventListener('click',function(){var ids=cars.filter(function(c){var li=c.closest('.vl-item');return !li||!li.classList.contains('is-gone')}).map(function(c){return c.id});if(!ids.length)return;var n=ids.indexOf(cur),s=+b.getAttribute('data-go');var nx=ids[(n+s+ids.length)%ids.length];show(nx);setHash(nx)})})}
function fromHash(){var h=location.hash.slice(1);if(h&&data[h]&&dlg&&cur!==h)show(h)}
W.addEventListener('hashchange',fromHash);fromHash();
var tray=d.querySelector('.vl-tray'),cdlg=d.getElementById('vl-compare');
function sync(){q('.vl-cmp[data-id]').forEach(function(b){var id=b.getAttribute('data-id'),on=sel.indexOf(id)>=0,full=!on&&sel.length>=MAX;b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-disabled',full?'true':'false')});
if(tray){tray.hidden=!sel.length;var n=tray.querySelector('[data-n]'),nm=tray.querySelector('[data-names]'),go=tray.querySelector('[data-open]');if(n)n.textContent=sel.length+' / '+MAX;if(nm)nm.textContent=sel.map(function(id){return data[id]?data[id].name:''}).join(' · ');if(go)go.disabled=sel.length<2}}
function toggle(id){var k=sel.indexOf(id);if(k>=0)sel.splice(k,1);else if(sel.length<MAX)sel.push(id);sync();if(cdlg&&cdlg.open){if(sel.length)buildCmp();else closeD(cdlg)}}
root.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.vl-cmp[data-id]');if(!b)return;e.preventDefault();if(b.getAttribute('aria-disabled')==='true')return;toggle(b.getAttribute('data-id'))});
function buildCmp(){var t=cdlg.querySelector('table');if(!t)return;t.innerHTML='';var L=data[sel[0]].L;var head=el('thead'),hr=el('tr');hr.appendChild(el('td'));
sel.forEach(function(id){var v=data[id],td=el('td');if(v.img){var f=el('figure');f.appendChild(img(v.img));td.appendChild(f)}td.appendChild(el('b',null,v.name));var rb=el('button','vl-cmp');rb.type='button';rb.setAttribute('data-id',id);rb.setAttribute('aria-pressed','true');rb.appendChild(el('i'));rb.appendChild(d.createTextNode(v.L.remove));td.appendChild(rb);hr.appendChild(td)});head.appendChild(hr);t.appendChild(head);
var body=el('tbody');function row(label,fn){var tr=el('tr'),th=el('th',null,label);th.scope='row';tr.appendChild(th);sel.forEach(function(id){var td=el('td');fn(data[id],td);tr.appendChild(td)});body.appendChild(tr)}
row(L.cat,function(v,td){td.textContent=v.cat});row(L.price,function(v,td){if(v.price)td.appendChild(el('span','vl-price',v.price));else td.textContent='—'});
row(L.tags,function(v,td){if(!v.tags||!v.tags.length){td.textContent='—';return}var ul=el('ul');v.tags.forEach(function(x){ul.appendChild(el('li',null,x))});td.appendChild(ul)});
row(L.desc,function(v,td){if(v.desc)td.appendChild(el('p',null,v.desc));else td.textContent='—'});t.appendChild(body)}
if(tray&&cdlg){var go=tray.querySelector('[data-open]');if(go)go.addEventListener('click',function(){if(sel.length<2)return;buildCmp();openD(cdlg)});var cl=tray.querySelector('[data-clear]');if(cl)cl.addEventListener('click',function(){sel=[];sync()});
cdlg.addEventListener('click',function(e){if(e.target===cdlg)closeD(cdlg)});q('[data-close]',cdlg).forEach(function(b){b.addEventListener('click',function(){closeD(cdlg)})});cdlg.addEventListener('close',function(){if(lastFocus&&lastFocus.focus)lastFocus.focus()})}
root.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-pick]');if(!a)return;var name=a.getAttribute('data-pick'),t=d.getElementById((a.getAttribute('href')||'').slice(1));if(dlg&&dlg.open)closeD(dlg);if(cdlg&&cdlg.open)closeD(cdlg);if(!t||!name)return;
var out=t.querySelector('.vl-picked');if(out){out.hidden=false;var b=out.querySelector('b');if(b)b.textContent=name}var ta=t.querySelector('textarea');if(ta){var pre=(out&&out.getAttribute('data-pre'))||'';ta.value=pre+name}});
q('[data-monitor]').forEach(function(m){var pics=q('.vl-mon img',m),cap=m.querySelector('.vl-mon [data-cap]'),rows=q('.vl-bay',m);
function on(r){var k=r.getAttribute('data-k');rows.forEach(function(x){x.classList.toggle('is-on',x===r)});pics.forEach(function(p){p.classList.toggle('is-on',p.getAttribute('data-k')===k)});if(cap)cap.textContent=r.getAttribute('data-cap')||''}
rows.forEach(function(r){r.addEventListener('mouseenter',function(){on(r)});r.addEventListener('focus',function(){on(r)})})});
var tracks=reduce?[]:q('[data-track]'),raf=0;tracks.forEach(function(t){t.style.setProperty('--d','0')});
function frame(){raf=0;var vh=W.innerHeight;tracks.forEach(function(t){var r=t.getBoundingClientRect(),p=(vh*.8-r.top)/(r.height+vh*.2);t.style.setProperty('--d',Math.max(0,Math.min(1,p)).toFixed(3))})}
if(tracks.length){W.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(frame)},{passive:true});W.addEventListener('resize',frame);frame()}
sync()})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);
const Back = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
    <path d="M21 12H4M10 6l-6 6 6 6" />
  </svg>
);
const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);
const Marks = () => (
  <span className="vl-marks" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
  </span>
);

type Words = {
  all: string; specs: string; compare: string; compareNow: string; clear: string; remove: string; pick: string; picked: string; prefill: string;
  cat: string; price: string; tags: string; desc: string; prev: string; next: string; close: string; sheet: string; chooseUp: string; frame: string; request: string; open: string;
};
const WORDS: Record<string, Words> = {
  nl: { all: "Alles", specs: "Specificaties", compare: "Vergelijk", compareNow: "Vergelijken", clear: "Wis selectie", remove: "Verwijder", pick: "Kies", picked: "Uw keuze", prefill: "Interesse in: ", cat: "Categorie", price: "Prijs", tags: "Kenmerken", desc: "Omschrijving", prev: "Vorige", next: "Volgende", close: "Sluit", sheet: "Specificatieblad", chooseUp: "Selecteer tot drie om naast elkaar te vergelijken", frame: "Beeld", request: "Aanvraag", open: "Bekijk" },
  en: { all: "All", specs: "Specifications", compare: "Compare", compareNow: "Compare now", clear: "Clear selection", remove: "Remove", pick: "Choose", picked: "Your choice", prefill: "Interested in: ", cat: "Category", price: "Price", tags: "Details", desc: "Description", prev: "Previous", next: "Next", close: "Close", sheet: "Specification sheet", chooseUp: "Select up to three to compare side by side", frame: "Frame", request: "Request", open: "View" },
  de: { all: "Alle", specs: "Technische Daten", compare: "Vergleichen", compareNow: "Jetzt vergleichen", clear: "Auswahl löschen", remove: "Entfernen", pick: "Wählen", picked: "Ihre Wahl", prefill: "Interesse an: ", cat: "Kategorie", price: "Preis", tags: "Merkmale", desc: "Beschreibung", prev: "Zurück", next: "Weiter", close: "Schließen", sheet: "Datenblatt", chooseUp: "Bis zu drei auswählen und nebeneinander vergleichen", frame: "Bild", request: "Anfrage", open: "Ansehen" },
  fr: { all: "Tout", specs: "Caractéristiques", compare: "Comparer", compareNow: "Comparer", clear: "Effacer", remove: "Retirer", pick: "Choisir", picked: "Votre choix", prefill: "Intéressé par : ", cat: "Catégorie", price: "Prix", tags: "Détails", desc: "Description", prev: "Précédent", next: "Suivant", close: "Fermer", sheet: "Fiche technique", chooseUp: "Sélectionnez jusqu’à trois pour les comparer", frame: "Image", request: "Demande", open: "Voir" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;
const two = (n: number) => String(n).padStart(2, "0");

function Head({ kicker, title, intro, id }: HeadProps) {
  return (
    <header className={`vl-head${intro ? " has-intro" : ""}`}>
      <p className="vl-kick" data-rv>
        <span className="vl-num" aria-hidden="true" />
        <span>{kicker}</span>
        <i aria-hidden="true" />
      </p>
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? <p data-rv>{intro}</p> : null}
    </header>
  );
}

/** Vehicle photographs are named after their place in the collection: art:menu<category>-<item>. */
const carRef = (cat: number, item: number) => `art:menu${cat}-${item}`;
function reserveFleet(c: Ctx) {
  c.spec.sections.forEach((s) => {
    if (s.type === "menu") s.categories.forEach((cat, n) => cat.items.forEach((_, m) => c.photo(carRef(n, m))));
  });
}

/** Where a request goes: the booking section, else the contact section. */
const askOf = (c: Ctx): { href: string; label: string } | null => {
  const b = c.spec.sections.find((x) => x.type === "booking");
  const s = b ?? c.spec.sections.find((x) => x.type === "contact");
  if (!s) return null;
  const href = `#${s.id}`;
  if (c.spec.hero.primaryCta.href === href) return { href, label: c.spec.hero.primaryCta.label };
  return { href, label: b && b.type === "booking" ? c.t.submit[b.kind] : c.t.contact };
};

/** Which cards of a list of n get the full width: the first when n is odd, first and last when even (4+). */
const leadOf = (n: number, k: number) => (n % 2 ? k === 0 : n >= 4 && (k === 0 || k === n - 1));

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <>
      <header className="vl-hdr hdr">
        <div className="vl-wrap vl-hdr-in">
          <a href="#top" className="vl-logo" aria-label={c.name}>
            <MarkOr c={c}>
              <i className="vl-sq" aria-hidden="true" />
            </MarkOr>
            <span>{c.name}</span>
          </a>
          <nav aria-label={c.t.menu} className="vl-links" data-nav>
            {c.nav.map((n, k) => (
              <a key={n.id} href={`#${n.id}`}>
                <small aria-hidden="true">{two(k + 1)}</small>
                {n.label}
              </a>
            ))}
          </nav>
          <a href={cta.href} className="btn vl-fill vl-hcta">
            {cta.label}
          </a>
          <button type="button" className="vl-burger menu-btn" aria-expanded="false" aria-controls="vl-menu">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="vl-menu" className="vl-menu" data-nav inert>
        <nav aria-label={c.t.menu}>
          {c.nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <small aria-hidden="true">{two(k + 1)}</small>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="vl-menu-foot">
          <a href={cta.href} className="btn vl-fill">
            {cta.label} <Arrow />
          </a>
          <div className="vl-menu-facts">
            <NowBadge c={c} className="vl-now" />
            {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
            {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
          </div>
        </div>
      </div>
    </>
  );
}

function Hero(c: Ctx) {
  reserveFleet(c);
  const { hero } = c.spec;
  const p = c.photo(hero.image);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 40 ? "is-s" : plain.length > 22 ? "is-m" : undefined;
  const { lines } = splitLines(hero.headline, plain.length > 40 ? 3 : 2);
  const facts = heroFacts(c);
  const b = c.spec.business;
  return (
    <section className="vl-hero">
      <div className={`vl-frame${p ? "" : " is-type"}`} data-px>
        {p ? <Pic p={p} eager sizes="100vw" /> : <span className="vl-ghost" aria-hidden="true" style={{ ["--n" as string]: Math.max(4, c.name.length) }}>{c.name}</span>}
        <Marks />
        <span className="vl-reticle" aria-hidden="true" />
        <span className="vl-scale l" aria-hidden="true" />
        <span className="vl-scale r" aria-hidden="true" />
        {hero.eyebrow ? <p className="vl-flabel tl">{hero.eyebrow}</p> : null}
        {b.city ? (
          <p className="vl-flabel tr" aria-hidden="true">
            {b.city}
          </p>
        ) : null}
        {hero.note ? (
          <p className="vl-note" aria-hidden="true">
            {hero.note}
          </p>
        ) : null}
      </div>
      <div className="vl-wrap vl-hero-copy">
        <h1 className={size}>
          {lines.map((l, k) => (
            <span key={k} className="vl-ln">
              <span style={i(k)}>{l}</span>
            </span>
          ))}
        </h1>
        <div className="vl-hero-low">
          <p className="vl-lede">{hero.subheadline}</p>
          <div className="vl-ctas">
            <a href={hero.primaryCta.href} className="btn vl-fill">
              {hero.primaryCta.label} <Arrow />
            </a>
            {hero.secondaryCta ? (
              <a href={hero.secondaryCta.href} className="btn vl-alt">
                {hero.secondaryCta.label}
              </a>
            ) : null}
          </div>
        </div>
        {facts.length ? (
          <dl className="vl-readout">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
            {b.openingHours?.length ? (
              <div>
                <dt>{c.t.today}</dt>
                <dd>
                  <NowBadge c={c} className="vl-now" />
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}
      </div>
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <footer className="vl-foot">
      <div className="vl-wrap">
        <div className="vl-foot-top">
          <div className="vl-foot-big">
            <strong>{em(c.spec.hero.headline)}</strong>
            {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
          </div>
          <a href={cta.href} className="btn vl-fill">
            {cta.label} <Arrow />
          </a>
        </div>
        <div className="vl-foot-grid">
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
        <p className="vl-foot-name" aria-hidden="true" style={{ ["--n" as string]: Math.max(6, c.name.length) }}>
          {c.name}
        </p>
        <Legal c={c} className="vl-legal" />
      </div>
    </footer>
  );
}

type Menu = Extract<SiteSection, { type: "menu" }>;

function Fleet(s: Menu, c: Ctx) {
  const cats = s.categories.map((cat, n) => ({ ...cat, n })).filter((cat) => cat.items.length > 0);
  if (!cats.length) return null;
  const w = words(c);
  const ask = askOf(c);
  const total = cats.reduce((a, cat) => a + cat.items.length, 0);
  const L = { cat: w.cat, price: w.price, tags: w.tags, desc: w.desc, remove: w.remove };
  let k = 0;
  return (
    <section className="vl-sec" id={s.id} data-fleet>
      <div className="vl-wrap">
        <Head kicker={cats.length > 1 ? cats.map((cat) => cat.name).slice(0, 3).join(" / ") : c.t.kick.menu} title={s.title} intro={s.intro} />
        <div className="vl-bar" data-rv>
          {cats.length > 1 ? (
            <div className="vl-filter" role="group" aria-label={s.title.replace(/\*/g, "")}>
              <button type="button" aria-pressed="true" data-f="all">
                {w.all} <sup>{two(total)}</sup>
              </button>
              {cats.map((cat) => (
                <button key={cat.n} type="button" aria-pressed="false" data-f={String(cat.n)}>
                  {cat.name} <sup>{two(cat.items.length)}</sup>
                </button>
              ))}
            </div>
          ) : (
            <span />
          )}
          {total > 1 ? <p className="vl-tag">{w.chooseUp}</p> : null}
        </div>
        <ul className="vl-fleet">
          {cats.flatMap((cat) =>
            cat.items.map((d, m) => {
              const p = c.photo(carRef(cat.n, m));
              const n = k++;
              const id = `${s.id}-${cat.n}-${m}`;
              const idx = `${two(n + 1)} / ${two(total)}`;
              const json = JSON.stringify({ name: d.name, cat: cat.name, price: d.price ?? "", desc: d.description, tags: d.tags ?? [], idx, img: p ? { src: p.src, set: p.srcSet ?? "", alt: p.alt } : null, L });
              return (
                <li key={id} className={`vl-item${leadOf(total, n) ? " is-lead" : ""}`} data-cat={cat.n}>
                  <article className="vl-car" id={id} data-car={json} data-rv style={i(n % 2)}>
                    {p ? (
                      <div className="vl-car-pic">
                        <Pic p={p} sizes={leadOf(total, n) ? "(min-width: 900px) 62vw, 100vw" : "(min-width: 900px) 48vw, 100vw"} />
                        <Marks />
                        <p className="vl-car-lab" aria-hidden="true">
                          <span>{cat.name}</span>
                          <b>{idx}</b>
                        </p>
                      </div>
                    ) : (
                      <div className="vl-car-plate" aria-hidden="true">
                        <p className="vl-car-lab">
                          <span>{cat.name}</span>
                          <b>{idx}</b>
                        </p>
                        <strong>{two(n + 1)}</strong>
                      </div>
                    )}
                    <div className="vl-car-body">
                      <div className="vl-car-top">
                        <h3>{d.name}</h3>
                        {d.price ? <p className="vl-price">{d.price}</p> : null}
                      </div>
                      {d.description ? <p>{d.description}</p> : null}
                      {d.tags?.length ? (
                        <ul className="vl-chips">
                          {d.tags.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      ) : null}
                      <div className="vl-acts">
                        <a href={`#${id}`} className="vl-text" data-spec={id} aria-haspopup="dialog" aria-label={`${w.specs}: ${d.name}`}>
                          {w.specs}
                        </a>
                        {total > 1 ? (
                          <button type="button" className="vl-cmp" data-id={id} aria-pressed="false" aria-label={`${w.compare}: ${d.name}`}>
                            <i aria-hidden="true" />
                            {w.compare}
                          </button>
                        ) : null}
                        {ask ? (
                          <a href={ask.href} className="vl-ask" data-pick={d.name} aria-label={`${ask.label}: ${d.name}`}>
                            <Arrow />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              );
            }),
          )}
        </ul>
        {s.note ? (
          <p className="vl-fleet-note" data-rv>
            {s.note}
          </p>
        ) : null}
      </div>
      <dialog id="vl-spec" className="vl-dlg" aria-labelledby="vl-spec-t">
        <div className="vl-dlg-in">
          <div className="vl-dlg-top">
            <span className="vl-tag">
              {w.sheet} · <span data-k="idx" />
            </span>
            <div>
              {total > 1 ? (
                <>
                  <button type="button" className="vl-dlg-btn" data-go="-1" aria-label={w.prev}>
                    <Back />
                  </button>
                  <button type="button" className="vl-dlg-btn" data-go="1" aria-label={w.next}>
                    <Arrow />
                  </button>
                </>
              ) : null}
              <button type="button" className="vl-dlg-btn" data-close aria-label={w.close}>
                <Cross />
              </button>
            </div>
          </div>
          <div className="vl-dlg-scroll">
            <figure className="vl-dlg-pic" data-k="pic" />
            <div className="vl-dlg-body">
              <p className="vl-tag" data-k="cat" />
              <h2 id="vl-spec-t" data-k="name">
                {w.specs}
              </h2>
              <p className="vl-price" data-k="price" />
              <p data-k="desc" />
              <dl className="vl-sheet" data-k="sheet" />
              <div className="vl-dlg-act">
                {ask ? (
                  <a href={ask.href} className="btn vl-fill" data-k="ask">
                    {ask.label} <Arrow />
                  </a>
                ) : null}
                {total > 1 ? (
                  <button type="button" className="vl-cmp" data-k="cmp" aria-pressed="false">
                    <i aria-hidden="true" />
                    {w.compare}
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </dialog>
      {total > 1 ? (
        <>
          <div className="vl-tray" hidden>
            <p aria-live="polite">
              <b>
                {w.compare} <span data-n>0 / 3</span>
              </b>
              <span data-names />
            </p>
            <button type="button" className="btn vl-fill" data-open aria-haspopup="dialog">
              {w.compareNow}
            </button>
            <button type="button" className="vl-tray-x" data-clear aria-label={w.clear}>
              <Cross />
            </button>
          </div>
          <dialog id="vl-compare" className="vl-dlg vl-cmpdlg" aria-labelledby="vl-compare-t">
            <div className="vl-dlg-in">
              <div className="vl-dlg-top">
                <span className="vl-tag" id="vl-compare-t">
                  {w.compare}
                </span>
                <div>
                  <button type="button" className="vl-dlg-btn" data-close aria-label={w.close}>
                    <Cross />
                  </button>
                </div>
              </div>
              <div className="vl-dlg-scroll">
                <div className="vl-cmp-wrap">
                  <table className="vl-cmp-t" />
                </div>
              </div>
            </div>
          </dialog>
        </>
      ) : null}
    </section>
  );
}

function Picked({ c }: { c: Ctx }) {
  if (!c.spec.sections.some((x) => x.type === "menu")) return null;
  const w = words(c);
  return (
    <p className="vl-picked" data-pre={w.prefill} hidden aria-live="polite">
      <span>{w.picked}</span>
      <b />
    </p>
  );
}

function FormConsole({ c, label, children }: { c: Ctx; label: string; children: ReactNode }) {
  return (
    <div className="vl-console" data-rv>
      <Marks />
      <p className="vl-console-lab">
        <span className="vl-tag">{label}</span>
        <span className="vl-tag">{c.name}</span>
      </p>
      {children}
    </div>
  );
}

export const veloce: Family = {
  key: "veloce",
  root: "d-veloce",
  fonts: ["Big Shoulders Display", "Red Hat Display"],
  themeColor: "#0e1012",
  accent: "#ff5a1f",
  onAccent: "#08090a",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "vl-wrap", eyebrow: "vl-kick", btn: "vl-fill", btnAlt: "vl-alt", btnText: "vl-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    menu: (s, c) => Fleet(s, c),
    about: (s, c) => {
      reserveFleet(c);
      const a = c.photo(s.image);
      const b = a ? c.photo("art:about2") : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="vl-sec" id={s.id}>
          <div className="vl-wrap">
            {a ? (
              <figure className="vl-about-pic" data-px data-rv>
                <Pic p={a} sizes="(min-width: 1480px) 1400px, 100vw" />
                <Marks />
              </figure>
            ) : null}
            <div className="vl-about">
              <Head kicker={c.t.kick.about} title={s.title} />
              <div className="vl-about-copy">
                <p className="vl-lead" data-rv>
                  {first}
                </p>
                {rest.map((x, n) => (
                  <p key={n} data-rv>
                    {x}
                  </p>
                ))}
                {s.highlights.length ? (
                  <ul className="vl-spec4" data-rv>
                    {s.highlights.map((h, n) => (
                      <li key={h}>
                        <small>{two(n + 1)}</small>
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {b ? (
                  <figure data-rv>
                    <Pic p={b} sizes="(min-width: 960px) 45vw, 100vw" />
                  </figure>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      );
    },
    services: (s, c) => {
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const mon = pics.some(Boolean);
      const first = pics.findIndex(Boolean);
      return (
        <section className="vl-sec is-void" id={s.id}>
          <div className="vl-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} />
            <div className={`vl-bays${mon ? " has-mon" : ""}`} data-monitor={mon ? "" : undefined}>
              {mon ? (
                <figure className="vl-mon" aria-hidden="true">
                  {pics.map((p, n) => (p ? <Pic key={n} p={p} sizes="(min-width: 1000px) 40vw, 1px" className={n === first ? "is-on" : undefined} /> : null))}
                  <Marks />
                  <figcaption>
                    <b>{words(c).frame}</b>
                    <span data-cap>{`${two(first + 1)} — ${s.items[first].title}`}</span>
                  </figcaption>
                </figure>
              ) : null}
              <ol className="vl-rows">
                {s.items.map((it, n) => {
                  const p = pics[n];
                  return (
                    <li key={n} className={`vl-bay${mon && n === first ? " is-on" : ""}`} data-k={String(n)} data-cap={`${two(n + 1)} — ${it.title}`} data-rv style={i(n % 4)} tabIndex={mon && p ? 0 : undefined}>
                      {p ? (
                        <figure className="vl-bay-thumb">
                          <Pic p={p} sizes="(max-width: 999px) 92vw, 1px" />
                        </figure>
                      ) : null}
                      {mon ? (
                        <small>{two(n + 1)}</small>
                      ) : (
                        <span className="vl-bay-ico" aria-hidden="true">
                          <Icon name={it.icon} />
                        </span>
                      )}
                      <div>
                        <h3>{it.title}</h3>
                        <p>{it.description}</p>
                      </div>
                      {it.price || it.duration ? (
                        <span className="vl-bay-meta">
                          {it.duration ? <span>{it.duration}</span> : null}
                          {it.price ? <b>{it.price}</b> : null}
                        </span>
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
    features: (s, c) => (
      <section className="vl-sec" id={s.id}>
        <div className="vl-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="vl-hud">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <Marks />
                <div className="vl-hud-top">
                  <span aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <small aria-hidden="true">{two(n + 1)}</small>
                </div>
                <h3>{it.title}</h3>
                <p>{it.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    process: (s, c) => (
      <section className="vl-sec is-panel" id={s.id}>
        <div className="vl-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} />
          <div className="vl-track" data-track>
            <span className="vl-track-line" aria-hidden="true" />
            <ol>
              {s.steps.map((st, n) => (
                <li key={n} className="vl-step" data-rv style={i(n)}>
                  <b aria-hidden="true">{two(n + 1)}</b>
                  <h3>{st.title}</h3>
                  <p>{st.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    ),
    gallery: (s, c) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      const sid = `${s.id}-strip`;
      const w = words(c);
      return (
        <section className="vl-sec vl-gal-sec is-void" id={s.id}>
          <div className="vl-wrap">
            <div className="vl-gal-head">
              <Head kicker={c.t.kick.gallery} title={s.title} />
              {pics.length > 1 ? (
                <div className="vl-strip-nav" data-rv>
                  <button type="button" data-scroll="prev" aria-controls={sid} aria-label={w.prev}>
                    <Back />
                  </button>
                  <button type="button" data-scroll="next" aria-controls={sid} aria-label={w.next}>
                    <Arrow />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          <div className="vl-strip" id={sid} tabIndex={0} aria-label={s.title.replace(/\*/g, "")} role="region">
            {pics.slice(0, 9).map((p, n) => (
              <figure key={n} data-rv style={i(n % 4)}>
                <Pic p={p} sizes="(min-width: 900px) 50vw, 82vw" />
                <figcaption aria-hidden="true">
                  <b>{w.frame}</b> {two(n + 1)} / {two(Math.min(pics.length, 9))}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      );
    },
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`vl-show${p ? "" : " no-pic"}`} id={s.id}>
          <div className="vl-show-frame" data-px>
            {p ? <Pic p={p} sizes="100vw" /> : null}
            <Marks />
            <div className="vl-show-in">
              <h2 data-rv>{em(s.title)}</h2>
              {s.body ? <p data-rv>{s.body}</p> : null}
              {s.cta ? (
                <p data-rv>
                  <a href={s.cta.href} className="btn vl-alt">
                    {s.cta.label} <Arrow />
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    statement: (s) => (
      <section className="vl-sec vl-state" id={s.id}>
        <div className="vl-wrap">
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="vl-kick" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    cta: (s) => (
      <section className="vl-cta" id={s.id}>
        <div className="vl-wrap vl-cta-in">
          <h2 data-rv>{em(s.title)}</h2>
          <div className="vl-cta-side" data-rv>
            {s.body ? <p>{s.body}</p> : null}
            <a href={s.cta.href} className="btn">
              {s.cta.label} <Arrow />
            </a>
          </div>
        </div>
      </section>
    ),
    hours: (s, c) => (
      <section className="vl-sec" id={s.id}>
        <div className="vl-wrap vl-split">
          <div className="vl-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="vl-dash" data-rv>
            <div className="vl-dash-top">
              <span className="vl-tag">{c.t.hours}</span>
              <NowBadge c={c} className="vl-now" />
            </div>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p className="z-note">{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    booking: (s, c) => (
      <section className="vl-sec is-void" id={s.id}>
        <div className="vl-wrap vl-split">
          <div className="vl-copy">
            <Head kicker={s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <Picked c={c} />
            <Reach c={c} />
            {!c.spec.sections.some((x) => x.type === "hours") ? <Hours c={c} /> : null}
          </div>
          <FormConsole c={c} label={words(c).request}>
            <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} guests="chips" />
          </FormConsole>
        </div>
      </section>
    ),
    contact: (s, c) => (
      <section className="vl-sec" id={s.id}>
        <div className={`vl-wrap vl-split${s.showForm ? "" : " is-solo"}`}>
          <div className="vl-copy">
            <Head kicker={c.t.kick.contact} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            {!c.spec.sections.some((x) => x.type === "booking") ? <Picked c={c} /> : null}
            <Reach c={c} />
            {!c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") ? <Hours c={c} /> : null}
          </div>
          {s.showForm ? (
            <FormConsole c={c} label={c.t.contact}>
              <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
            </FormConsole>
          ) : null}
        </div>
      </section>
    ),
    faq: (s, c) => (
      <section className="vl-sec is-panel" id={s.id}>
        <div className="vl-wrap vl-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="vl-acc" data-acc>
            {s.items.map((it, n) => (
              <details key={n} data-rv style={i(n % 4)}>
                <summary>
                  <small aria-hidden="true">{two(n + 1)}</small>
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
  },
};
