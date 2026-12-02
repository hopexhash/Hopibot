import type { ReactNode } from "react";
import { Btn, css, DemoForm, em, heroFacts, hoursRows, i, Icon, Legal, long, MarkOr, offerWords, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo, type SectionOf } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Solaris: an original template (no portfolio demo) for solar installers and sustainable-energy
 * businesses. Daylight engineering: white, mist green and dark navy with one leaf green and a
 * touch of sun yellow, Red Hat Display over Inter Tight with IBM Plex Mono for the small labels.
 * A floating glass bar with a scroll-spy dot and a progress line; an airy opening where a sun
 * travels along an arc around an arched photograph as you scroll; services as an explorer with
 * tabs; the way of working as a day path, the sun rising over the steps one by one; and a quote
 * configurator that collects the visitor's own answers (roof, orientation on a compass, household,
 * battery, timing) into an "uw situatie" summary and the request form. It never calculates
 * yields, savings or prices. Opening hours are drawn as daylight bars on a 24-hour track.
 */

const CSS = `
.d-solaris{--white:#ffffff;--mist:#f1f6f2;--mist2:#e3ede6;--navy:#0b1f33;--navy2:#12304d;--navy3:#1b4166;--ink:#0b1f33;--text:#28394b;--dim:#4f6072;--leaf:#2bb673;--leaf-h:#3fcb86;--leaf-d:#137a47;--leaf-l:#e4f6ec;--sun:#ffc23d;--sun-l:#fff3cf;--line:rgba(11,31,51,.11);--line2:rgba(11,31,51,.2);--pad:clamp(20px,5vw,72px);--disp:"Red Hat Display",system-ui,sans-serif;--body:"Inter Tight",system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,monospace;--ease:cubic-bezier(.2,.75,.2,1);--z-bg2:var(--mist);--z-ink:var(--navy);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--leaf-d);--z-on-accent:#ffffff;--z-display:var(--disp);--z-display-weight:700;--z-radius:22px;--z-field-radius:12px;--z-ico-radius:14px;--z-sec:clamp(84px,9vw,140px);--z-h3:clamp(20px,1.55vw,24px);--z-statement:clamp(30px,3.8vw,56px);background:var(--white);color:var(--text);font-family:var(--body);font-size:16.5px;line-height:1.6;font-feature-settings:"ss01","cv11"}
.d-solaris ::selection{background:var(--sun);color:var(--navy)}
.d-solaris [hidden]{display:none!important}
.d-solaris section[id]{scroll-margin-top:96px}
.d-solaris h1,.d-solaris h2,.d-solaris h3{font-family:var(--disp);font-weight:700;color:var(--ink);letter-spacing:-.03em;line-height:1.04;overflow-wrap:break-word;text-wrap:balance}
.d-solaris h1 em,.d-solaris h2 em{font-style:italic;font-weight:600;color:var(--leaf-d)}
.d-solaris h2{font-size:clamp(34px,4.3vw,64px)}
.d-solaris h2.is-long{font-size:clamp(29px,3.2vw,48px)}
.d-solaris h3{font-size:var(--z-h3);letter-spacing:-.015em;line-height:1.2}
.d-solaris .so-wrap{position:relative;width:min(100%,1280px);margin-inline:auto;padding-inline:var(--pad)}
.d-solaris .so-kick{display:inline-flex;align-items:center;gap:12px;max-width:100%;font-family:var(--mono);font-size:12.5px;font-weight:500;line-height:1.35;letter-spacing:.08em;text-transform:uppercase;color:var(--leaf-d)}
.d-solaris .so-kick>i{position:relative;flex:none;width:28px;height:14px;overflow:hidden}
.d-solaris .so-kick>i::before{content:"";position:absolute;left:0;right:0;top:3px;height:22px;border:1.5px solid currentColor;border-radius:50%}
.d-solaris .so-kick>i::after{content:"";position:absolute;left:50%;top:7px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:var(--sun);box-shadow:0 0 0 3px rgba(255,194,61,.25)}
.d-solaris .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:54px;padding:0 24px;border:0;border-radius:14px;font-family:var(--body);font-size:15.5px;font-weight:600;line-height:1.2;letter-spacing:-.005em;text-align:center;transition:background-color .3s,color .3s,border-color .3s,box-shadow .4s,transform .4s var(--ease)}
.d-solaris .btn svg{flex:none;width:18px;height:18px;transition:transform .45s var(--ease)}
.d-solaris .btn:hover svg{transform:translateX(4px)}
.d-solaris .btn:active{transform:translateY(1px)}
.d-solaris .so-fill{background:var(--leaf);color:var(--navy);box-shadow:0 1px 0 rgba(255,255,255,.4) inset,0 14px 28px -16px rgba(19,122,71,.9)}
.d-solaris .so-fill:hover{background:var(--leaf-h);box-shadow:0 1px 0 rgba(255,255,255,.4) inset,0 18px 34px -16px rgba(19,122,71,.95)}
.d-solaris .so-alt{border:1px solid var(--line2);background:rgba(255,255,255,.72);color:var(--navy);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.d-solaris .so-alt:hover{border-color:var(--navy);background:#fff}
.d-solaris .so-text{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;color:var(--leaf-d);text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:6px;text-decoration-color:rgba(19,122,71,.35);transition:text-decoration-color .3s}
.d-solaris .so-text:hover{text-decoration-color:currentColor}
.d-solaris .so-text svg{flex:none;width:18px;height:18px;transition:transform .4s var(--ease)}
.d-solaris .so-text:hover svg{transform:translateX(4px)}
.d-solaris .so-svc-foot .so-text{white-space:nowrap}
.d-solaris :focus-visible{outline:2px solid var(--leaf-d);outline-offset:3px}

.d-solaris .so-hdr{position:fixed;left:0;right:0;top:12px;z-index:60;padding-inline:clamp(10px,2.4vw,28px);pointer-events:none}
.d-solaris .so-bar{position:relative;display:flex;align-items:center;gap:clamp(10px,1.6vw,22px);width:min(100%,1240px);min-height:66px;margin-inline:auto;padding:8px 8px 8px 10px;border:1px solid rgba(255,255,255,.75);border-radius:20px;background:rgba(255,255,255,.68);-webkit-backdrop-filter:saturate(1.6) blur(18px);backdrop-filter:saturate(1.6) blur(18px);box-shadow:0 0 0 1px var(--line),0 12px 34px -22px rgba(11,31,51,.45);pointer-events:auto;transition:background-color .4s,box-shadow .4s}
.d-solaris.is-scrolled .so-bar{background:rgba(255,255,255,.82);box-shadow:0 0 0 1px var(--line),0 18px 40px -22px rgba(11,31,51,.55)}
.d-solaris .so-progress{position:absolute;left:18px;right:18px;bottom:-1px;height:2px;overflow:hidden;border-radius:2px;pointer-events:none}
.d-solaris .so-progress::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--leaf),var(--sun));transform:scaleX(var(--sp,0));transform-origin:0 50%}
.d-solaris .so-logo{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto;padding:4px 6px 4px 4px;border-radius:14px}
.d-solaris .so-logo>span:last-child{overflow:hidden;font-family:var(--disp);font-size:clamp(17px,1.5vw,19px);font-weight:800;letter-spacing:-.025em;line-height:1.1;text-overflow:ellipsis;white-space:nowrap;color:var(--navy)}
.d-solaris .so-mark{display:grid;flex:none;place-items:center;width:42px;height:42px;border-radius:12px;background:var(--navy);color:var(--leaf)}
.d-solaris .so-mark svg{width:30px;height:30px;overflow:visible}
.d-solaris .so-mark .s{transition:transform .7s var(--ease)}
.d-solaris .so-logo:hover .so-mark .s{transform:translateY(-3px)}
.d-solaris .so-links{position:relative;display:none;align-items:center;gap:2px}
.d-solaris .so-links a{position:relative;display:flex;align-items:center;min-height:46px;padding:0 14px;border-radius:12px;font-size:15px;font-weight:500;color:var(--text);white-space:nowrap;transition:color .25s,background-color .25s}
.d-solaris .so-links a:hover{background:rgba(11,31,51,.05);color:var(--navy)}
.d-solaris .so-links a.is-here{color:var(--navy)}
.d-solaris .so-dot{position:absolute;left:0;bottom:5px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:var(--sun);box-shadow:0 0 0 3px rgba(255,194,61,.25);opacity:0;transform:translateX(var(--dx,0px));transition:transform .5s var(--ease),opacity .3s}
.d-solaris .so-links.has-here .so-dot{opacity:1}
.d-solaris .so-hcta{display:none;min-height:50px;white-space:nowrap}
.d-solaris .so-burger{position:relative;display:inline-flex;flex:none;align-items:center;gap:12px;min-height:50px;padding:0 18px;border:0;border-radius:14px;background:var(--navy);color:#fff;font-weight:600;font-size:15px}
.d-solaris .so-burger i{display:grid;gap:6px;width:18px}
.d-solaris .so-burger i::before,.d-solaris .so-burger i::after{content:"";height:2px;border-radius:2px;background:currentColor;transition:transform .45s var(--ease),width .45s var(--ease)}
.d-solaris .so-burger i::after{width:60%;justify-self:end}
.d-solaris.menu-open .so-burger i::before{transform:translateY(4px) rotate(45deg)}
.d-solaris.menu-open .so-burger i::after{width:100%;transform:translateY(-4px) rotate(-45deg)}
@media (min-width:1080px){.d-solaris .so-links,.d-solaris .so-hcta{display:inline-flex}.d-solaris .so-burger{display:none}}
.d-solaris .so-scrim{position:fixed;inset:0;z-index:55;background:rgba(11,31,51,.28);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s}
.d-solaris.menu-open .so-scrim{opacity:1;visibility:visible;transition:opacity .4s}
.d-solaris .so-drop{position:fixed;left:clamp(10px,2.4vw,28px);right:clamp(10px,2.4vw,28px);top:88px;z-index:58;display:grid;gap:18px;max-height:calc(100svh - 170px);padding:14px clamp(18px,4vw,32px) 22px;overflow-y:auto;border:1px solid rgba(255,255,255,.8);border-radius:22px;background:rgba(255,255,255,.92);-webkit-backdrop-filter:saturate(1.6) blur(20px);backdrop-filter:saturate(1.6) blur(20px);box-shadow:0 0 0 1px var(--line),0 30px 60px -30px rgba(11,31,51,.55);opacity:0;visibility:hidden;transform:translateY(-12px) scale(.98);transform-origin:50% 0;transition:opacity .35s,transform .5s var(--ease),visibility 0s .5s}
.d-solaris .so-drop.is-open{opacity:1;visibility:visible;transform:none;transition:opacity .35s,transform .5s var(--ease)}
.d-solaris .so-drop nav{display:grid}
.d-solaris .so-drop nav a{display:flex;align-items:baseline;gap:16px;min-height:58px;padding:12px 0;border-bottom:1px solid var(--line);font-family:var(--disp);font-size:clamp(26px,7vw,38px);font-weight:700;letter-spacing:-.03em;line-height:1.1;color:var(--navy);opacity:0;transform:translateY(10px);transition:opacity .4s,transform .5s var(--ease),color .25s}
.d-solaris .so-drop nav a small{flex:none;width:28px;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.06em;color:var(--leaf-d)}
.d-solaris .so-drop nav a:hover{color:var(--leaf-d)}
.d-solaris .so-drop.is-open nav a{opacity:1;transform:none;transition-delay:calc(.08s + var(--i,0) * 50ms)}
.d-solaris .so-drop .btn{width:100%}
.d-solaris .so-drop-foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;font-size:14.5px;color:var(--dim)}
.d-solaris .so-drop-foot a{display:inline-flex;align-items:center;min-height:44px;color:var(--navy);font-weight:600}
.d-solaris .so-now{display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 10px;border-radius:999px;background:var(--leaf-l);font-size:13px;font-weight:600;line-height:1.3;color:var(--leaf-d)}
.d-solaris .so-now::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 0 3px rgba(43,182,115,.22)}
.d-solaris .so-now.is-closed{background:#f3f1ec;color:#7a5a12}
.d-solaris .so-now.is-closed::before{box-shadow:0 0 0 3px rgba(255,194,61,.35)}

.d-solaris .so-hero{position:relative;overflow:hidden;padding:clamp(120px,13vw,170px) 0 clamp(56px,7vw,110px);background:linear-gradient(180deg,#f7fbf8 0%,var(--white) 62%)}
.d-solaris .so-sky{position:absolute;inset:0;pointer-events:none}
.d-solaris .so-sky::before{content:"";position:absolute;right:-10%;top:-30%;width:min(70vw,900px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,194,61,.28) 0%,rgba(255,194,61,.1) 38%,rgba(255,194,61,0) 68%)}
.d-solaris .so-sky::after{content:"";position:absolute;inset:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:64px 64px;background-position:center top;-webkit-mask-image:radial-gradient(ellipse 70% 60% at 70% 20%,#000 0%,transparent 72%);mask-image:radial-gradient(ellipse 70% 60% at 70% 20%,#000 0%,transparent 72%);opacity:.55}
.d-solaris .so-hero-in{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(44px,6vw,80px);align-items:center}
@media (min-width:980px){.d-solaris .so-hero-in{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr)}}
.d-solaris .so-hero-copy{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(20px,2.2vw,28px);justify-items:start}
.d-solaris .so-hero-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
.d-solaris .so-hero h1{max-width:13ch;font-size:clamp(46px,6.6vw,100px);font-weight:800;line-height:.96;letter-spacing:-.045em}
.d-solaris .so-hero h1.is-m{max-width:15ch;font-size:clamp(40px,5.2vw,78px)}
.d-solaris .so-hero h1.is-s{max-width:19ch;font-size:clamp(34px,4.1vw,60px);line-height:1.02}
.d-solaris .so-hero h1 em{position:relative;font-weight:700;background:linear-gradient(var(--sun),var(--sun)) no-repeat 0 92%/0% .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone;animation:so-line 1.1s var(--ease) .9s forwards}
.d-solaris .so-lede{max-width:50ch;font-size:clamp(17px,1.3vw,19.5px);line-height:1.55;color:var(--text)}
.d-solaris .so-ctas{display:flex;flex-wrap:wrap;gap:12px}
.d-solaris .so-hero-copy>*{animation:so-up .9s var(--ease) both;animation-delay:calc(.1s + var(--i,0) * 110ms)}
.d-solaris .so-facts{display:flex;flex-wrap:wrap;gap:0;margin-top:clamp(4px,1vw,12px);border-top:1px solid var(--line)}
.d-solaris .so-facts>div{display:grid;gap:4px;min-width:0;padding:16px 28px 0 0;margin-right:28px}
.d-solaris .so-facts>div+div{padding-left:28px;border-left:1px solid var(--line)}
.d-solaris .so-facts dt{font-family:var(--mono);font-size:11.5px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}
.d-solaris .so-facts dd{margin:0;font-weight:600;color:var(--navy)}
.d-solaris .so-facts a{text-decoration:underline;text-decoration-color:var(--leaf);text-underline-offset:4px}
.d-solaris .so-hero-art{position:relative;z-index:1;justify-self:center;width:min(100%,560px);animation:so-up 1.1s var(--ease) .25s both}
.d-solaris .so-orbit{position:absolute;left:0;top:0;width:100%;height:auto;overflow:visible;pointer-events:none}
.d-solaris .so-hero-art{padding:11% 10% 0}
.d-solaris .so-orbit .o1{fill:none;stroke:var(--line2);stroke-width:1.2}
.d-solaris .so-orbit .o2{fill:none;stroke:var(--line2);stroke-width:1;stroke-dasharray:2 7}
.d-solaris .so-orbit .lit{fill:none;stroke:var(--sun);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:var(--al,0) 2000}
.d-solaris .so-orbit .tick{stroke:var(--line2);stroke-width:1.2}
.d-solaris .so-orbit .sun circle:first-child{fill:rgba(255,194,61,.22)}
.d-solaris .so-orbit .sun circle:last-child{fill:var(--sun);stroke:#fff;stroke-width:3}
.d-solaris .so-hero-pic{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:999px 999px 28px 28px;background:var(--mist2);box-shadow:0 40px 80px -50px rgba(11,31,51,.6)}
.d-solaris .so-hero-pic img{width:100%;height:100%;object-fit:cover;transform:scale(1.08);animation:so-unzoom 1.8s var(--ease) .2s forwards}
.d-solaris .so-glass{position:absolute;z-index:2;display:grid;gap:10px;padding:16px 18px;border:1px solid rgba(255,255,255,.7);border-radius:18px;background:rgba(255,255,255,.78);-webkit-backdrop-filter:saturate(1.5) blur(14px);backdrop-filter:saturate(1.5) blur(14px);box-shadow:0 24px 40px -26px rgba(11,31,51,.6)}
.d-solaris .so-glass small{font-family:var(--mono);font-size:11px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}
.d-solaris .so-glass ul{display:grid;gap:6px}
.d-solaris .so-glass li{display:flex;align-items:center;gap:10px;font-size:14.5px;font-weight:600;line-height:1.3;color:var(--navy)}
.d-solaris .so-glass li::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--leaf);box-shadow:0 0 0 3px rgba(43,182,115,.2)}
.d-solaris .so-hero-art .so-glass{left:0;bottom:clamp(22px,4vw,48px);max-width:min(270px,70%);animation:so-up 1s var(--ease) .8s both}
.d-solaris .so-note{position:absolute;right:clamp(0px,1vw,10px);top:clamp(60px,10vw,120px);z-index:2;max-width:190px;padding:10px 14px;border-radius:14px;background:var(--navy);color:#fff;font-size:13.5px;font-weight:600;line-height:1.3;box-shadow:0 18px 30px -20px rgba(11,31,51,.8);animation:so-up 1s var(--ease) 1s both}
.d-solaris .so-note::before{content:"";display:block;width:8px;height:8px;margin-bottom:6px;border-radius:50%;background:var(--sun)}
.d-solaris .so-hero.is-solo{text-align:center}
.d-solaris .so-hero.is-solo .so-hero-in{grid-template-columns:minmax(0,1fr);justify-items:center}
.d-solaris .so-hero.is-solo .so-hero-copy{justify-items:center;max-width:980px}
.d-solaris .so-hero.is-solo h1{max-width:16ch}
.d-solaris .so-hero.is-solo .so-ctas,.d-solaris .so-hero.is-solo .so-hero-top{justify-content:center}
.d-solaris .so-hero.is-solo .so-facts{justify-content:center}
.d-solaris .so-hero.is-solo .so-facts>div{text-align:left}
.d-solaris .so-rise{position:absolute;left:50%;top:clamp(70px,8vw,110px);width:min(1100px,150vw);height:auto;overflow:visible;transform:translateX(-50%);pointer-events:none}
.d-solaris .so-rise .o1{fill:none;stroke:var(--line);stroke-width:1.2}
.d-solaris .so-rise .o2{fill:none;stroke:var(--line2);stroke-width:1;stroke-dasharray:2 8}
.d-solaris .so-rise .lit{fill:none;stroke:var(--sun);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:var(--al,0) 4000}
.d-solaris .so-rise .sun circle:first-child{fill:rgba(255,194,61,.22)}
.d-solaris .so-rise .sun circle:last-child{fill:var(--sun);stroke:#fff;stroke-width:3}
.d-solaris .so-words{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:6px}
.d-solaris .so-words li{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 14px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.8);font-size:14px;font-weight:500;color:var(--navy)}
.d-solaris .so-words li::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--leaf)}

.d-solaris .so-sec{position:relative;padding-block:var(--z-sec)}
.d-solaris .so-tint{background:var(--mist)}
.d-solaris .so-head{display:grid;grid-template-columns:minmax(0,1fr);justify-items:start;gap:18px;max-width:820px;margin-bottom:clamp(36px,5vw,68px)}
.d-solaris .so-head.is-center{justify-items:center;margin-inline:auto;text-align:center}
.d-solaris .so-intro{max-width:56ch;font-size:clamp(16.5px,1.2vw,18.5px);color:var(--dim)}
.d-solaris .z-head .z-intro{font-size:clamp(16.5px,1.2vw,18.5px)}

.d-solaris .so-svc-top{display:grid;gap:28px;align-items:end;margin-bottom:clamp(32px,4.4vw,60px)}
.d-solaris .so-svc-top .so-head{margin-bottom:0}
@media (min-width:980px){.d-solaris .so-svc-top.has-flow{grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr)}}
.d-solaris .so-flow{width:100%;max-width:440px;height:auto;justify-self:end;overflow:visible}
.d-solaris .so-flow .ln{fill:none;stroke:var(--leaf-d);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:3 7;stroke-dashoffset:var(--fo,0)}
.d-solaris .so-flow .bx{fill:#fff;stroke:var(--navy);stroke-width:1.4}
.d-solaris .so-flow .cl{stroke:var(--navy);stroke-width:1;opacity:.5}
.d-solaris .so-flow .sn{fill:var(--sun)}
.d-solaris .so-flow .rays{stroke:var(--sun);stroke-width:1.6;stroke-linecap:round}
.d-solaris .so-flow text{font-family:var(--mono);font-size:10px;letter-spacing:.08em;fill:var(--dim);text-transform:uppercase}
.d-solaris .so-svc{display:grid;gap:clamp(18px,2.4vw,36px)}
@media (min-width:900px){.d-solaris .so-svc{grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr);align-items:start}}
.d-solaris .so-svc-list{display:flex;gap:8px;margin:0 calc(var(--pad) * -1);padding:2px var(--pad) 8px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none}
.d-solaris .so-svc-list::-webkit-scrollbar{display:none}
.d-solaris .so-svc-list button{display:flex;flex:none;align-items:center;gap:12px;min-height:52px;padding:0 18px;border:1px solid var(--line2);border-radius:14px;background:#fff;font-weight:600;font-size:15px;color:var(--navy);text-align:left;scroll-snap-align:start;transition:background-color .3s,color .3s,border-color .3s}
.d-solaris .so-svc-list button small{font-family:var(--mono);font-size:11.5px;font-weight:500;color:var(--leaf-d)}
.d-solaris .so-svc-list button>svg{display:none}
.d-solaris .so-svc-list button[aria-selected="true"]{border-color:var(--navy);background:var(--navy);color:#fff}
.d-solaris .so-svc-list button[aria-selected="true"] small{color:var(--leaf)}
@media (min-width:900px){.d-solaris .so-svc-list{position:sticky;top:110px;flex-direction:column;gap:0;margin:0;padding:0;overflow:visible;border-top:1px solid var(--line2)}.d-solaris .so-svc-list button{gap:18px;min-height:76px;padding:14px 18px 14px 4px;border:0;border-bottom:1px solid var(--line2);border-radius:0;background:none;font-family:var(--disp);font-size:clamp(19px,1.55vw,23px);font-weight:700;letter-spacing:-.02em;line-height:1.2;color:var(--dim)}.d-solaris .so-svc-list button>span{flex:1}.d-solaris .so-svc-list button>svg{display:block;width:22px;height:22px;color:var(--leaf-d);opacity:0;transform:translateX(-10px);transition:opacity .3s,transform .45s var(--ease)}.d-solaris .so-svc-list button:hover{color:var(--navy)}.d-solaris .so-svc-list button[aria-selected="true"]{background:none;color:var(--navy)}.d-solaris .so-svc-list button[aria-selected="true"] small{color:var(--leaf-d)}.d-solaris .so-svc-list button[aria-selected="true"]>svg{opacity:1;transform:none}}
.d-solaris .so-svc-panel{display:grid;overflow:hidden;border-radius:26px;background:#fff;box-shadow:0 0 0 1px var(--line),0 30px 60px -44px rgba(11,31,51,.55);animation:so-panel .6s var(--ease)}
.d-solaris .so-svc-pic{position:relative;aspect-ratio:16/10;overflow:hidden;background:var(--mist2)}
.d-solaris .so-svc-pic img{width:100%;height:100%;object-fit:cover}
.d-solaris .so-svc-art{position:relative;display:grid;place-items:center;aspect-ratio:16/7;overflow:hidden;background:linear-gradient(160deg,var(--navy) 0%,var(--navy3) 100%);color:var(--leaf)}
.d-solaris .so-svc-art::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:36px 36px;transform:perspective(500px) rotateX(48deg) scale(1.6);transform-origin:50% 100%}
.d-solaris .so-svc-art span{position:relative;display:grid;place-items:center;width:84px;height:84px;border:1px solid rgba(255,255,255,.18);border-radius:24px;background:rgba(255,255,255,.06)}
.d-solaris .so-svc-art svg{width:38px;height:38px}
.d-solaris .so-svc-body{display:grid;gap:14px;padding:clamp(22px,3vw,38px)}
.d-solaris .so-svc-body>small{font-family:var(--mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--leaf-d)}
.d-solaris .so-svc-body h3{font-size:clamp(24px,2.2vw,32px)}
.d-solaris .so-svc-body p{max-width:58ch;color:var(--dim)}
.d-solaris .so-svc-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;padding-top:16px;border-top:1px solid var(--line)}
.d-solaris .so-meta{display:flex;flex-wrap:wrap;gap:8px}
.d-solaris .so-meta span{display:inline-flex;align-items:center;min-height:32px;padding:0 12px;border-radius:999px;background:var(--mist);font-family:var(--mono);font-size:12.5px;color:var(--navy)}
.d-solaris .so-meta b{font-weight:500;color:var(--leaf-d)}
.d-solaris .so-svc-one{max-width:900px}

.d-solaris .so-path{position:relative;--ah:clamp(150px,18vw,250px)}
.d-solaris .so-path-arc{display:none}
.d-solaris .so-path ol{position:relative;display:grid;gap:4px;padding-left:46px}
.d-solaris .so-path-rail{position:absolute;left:17px;top:10px;bottom:10px;width:2px;background:var(--line)}
.d-solaris .so-path-rail::before{content:"";position:absolute;inset:0;background:linear-gradient(var(--sun),var(--leaf));transform:scaleY(var(--p,0));transform-origin:50% 0}
.d-solaris .so-path-rail i{position:absolute;left:50%;top:calc(var(--p,0) * 100%);width:16px;height:16px;margin:-8px 0 0 -8px;border:3px solid #fff;border-radius:50%;background:var(--sun);box-shadow:0 0 0 6px rgba(255,194,61,.25)}
.d-solaris .so-step{position:relative;display:grid;gap:8px;padding:6px 0 30px}
.d-solaris .so-node{position:absolute;left:-46px;top:2px;display:grid;place-items:center;width:36px;height:36px;border:1.5px solid var(--line2);border-radius:50%;background:#fff;font-family:var(--mono);font-size:12px;font-weight:500;color:var(--dim);transition:background-color .4s,border-color .4s,color .4s,box-shadow .4s}
.d-solaris .so-step.is-lit .so-node{border-color:var(--leaf);background:var(--leaf);color:var(--navy);box-shadow:0 0 0 6px rgba(43,182,115,.15)}
.d-solaris .so-step p{max-width:46ch;color:var(--dim)}
@media (min-width:900px){
.d-solaris .so-path-arc{position:absolute;left:0;right:0;top:0;display:block;height:var(--ah)}
.d-solaris .so-path-arc svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.d-solaris .so-path-arc .base{fill:none;stroke:var(--line2);stroke-width:1.5;stroke-dasharray:2 7}
.d-solaris .so-path-arc .lit{fill:none;stroke-width:2.5;stroke-linecap:butt;stroke-dasharray:var(--pl,0) 1}
.d-solaris .so-path-arc .hz{stroke:var(--line2);stroke-width:1}
.d-solaris .so-path-sun{position:absolute;left:var(--sx,0%);top:var(--sy,100%);width:22px;height:22px;margin:-11px 0 0 -11px;border:4px solid #fff;border-radius:50%;background:var(--sun);box-shadow:0 0 0 8px rgba(255,194,61,.22),0 0 40px 10px rgba(255,194,61,.35)}
.d-solaris .so-path ol{grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(16px,2vw,32px);padding:calc(var(--ah) + 26px) 0 0}
.d-solaris .so-path-rail{display:none}
.d-solaris .so-step{padding:0}
.d-solaris .so-node{left:calc(50% - 18px);top:calc((var(--y) * var(--ah)) - var(--ah) - 26px - 18px)}
.d-solaris .so-step{justify-items:center;text-align:center}
.d-solaris .so-step::before{content:"";position:absolute;left:50%;top:calc((var(--y) * var(--ah)) - var(--ah) - 26px + 18px);bottom:calc(100% + 10px);width:1px;background:linear-gradient(var(--line2),transparent)}
}

.d-solaris .so-about{display:grid;gap:clamp(40px,6vw,96px);align-items:center}
@media (min-width:980px){.d-solaris .so-about{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}
.d-solaris .so-about.is-solo{grid-template-columns:minmax(0,1fr);max-width:900px;margin-inline:auto}
.d-solaris .so-about-pics{position:relative;padding:0 14% 12% 0}
.d-solaris .so-arch{aspect-ratio:4/5;overflow:hidden;border-radius:999px 999px 26px 26px;background:var(--mist2)}
.d-solaris .so-arch img{width:100%;height:112%;object-fit:cover;transform:translateY(calc(-5% + var(--p,0) * -4%))}
.d-solaris .so-round{position:absolute;right:0;bottom:0;width:44%;aspect-ratio:1;overflow:hidden;border:8px solid #fff;border-radius:50%;background:var(--mist2);box-shadow:0 24px 40px -28px rgba(11,31,51,.6)}
.d-solaris .so-round img{width:100%;height:100%;object-fit:cover}
.d-solaris .so-about-pics .so-ring{position:absolute;left:-6%;top:-5%;width:56%;height:auto;overflow:visible;pointer-events:none}
.d-solaris .so-ring path{fill:none;stroke:var(--sun);stroke-width:2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.6s var(--ease) .3s}
.d-solaris .so-ring circle{fill:var(--sun)}
.d-solaris [data-rv].in .so-ring path{stroke-dashoffset:0}
.d-solaris .so-about-copy{display:grid;gap:20px;align-content:start}
.d-solaris .so-about-copy .so-head{margin-bottom:6px}
.d-solaris .so-lead{font-family:var(--disp);font-size:clamp(20px,1.7vw,25px);font-weight:500;line-height:1.4;letter-spacing:-.012em;color:var(--navy)}
.d-solaris .so-about-copy>p:not(.so-lead){max-width:60ch;color:var(--dim)}
.d-solaris .so-checks{display:grid;gap:10px;margin-top:8px}
@media (min-width:600px){.d-solaris .so-checks{grid-template-columns:repeat(2,minmax(0,1fr))}}
.d-solaris .so-checks li{display:flex;align-items:center;gap:12px;min-height:54px;padding:10px 16px 10px 10px;border:1px solid var(--line);border-radius:14px;background:#fff;font-weight:600;line-height:1.3;color:var(--navy)}
.d-solaris .so-checks li span{display:grid;flex:none;place-items:center;width:32px;height:32px;border-radius:10px;background:var(--leaf-l);color:var(--leaf-d)}
.d-solaris .so-checks svg{width:16px;height:16px}

.d-solaris .so-feats{display:grid;gap:clamp(14px,1.6vw,22px);grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))}
@media (min-width:700px){.d-solaris .so-feats.n4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1100px){.d-solaris .so-feats.n4{grid-template-columns:repeat(4,minmax(0,1fr))}}
.d-solaris .so-feat{position:relative;display:grid;gap:14px;align-content:start;height:100%;padding:clamp(24px,2.6vw,34px);overflow:hidden;border-radius:22px;background:var(--mist);box-shadow:0 0 0 1px var(--line);transition:box-shadow .45s,transform .5s var(--ease)}
.d-solaris .so-feat:hover{transform:translateY(-4px);box-shadow:0 0 0 1px var(--line),0 30px 50px -36px rgba(11,31,51,.55)}
.d-solaris .so-feat-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.d-solaris .so-cell{position:relative;display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:var(--navy);color:var(--leaf);overflow:hidden}
.d-solaris .so-cell::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px);background-size:14px 14px}
.d-solaris .so-cell svg{position:relative;width:24px;height:24px}
.d-solaris .so-feat-top small{font-family:var(--mono);font-size:12px;color:var(--dim)}
.d-solaris .so-feat p{color:var(--dim)}
.d-solaris .so-feat::after{content:"";position:absolute;right:-40px;bottom:-40px;width:120px;height:120px;border:1px solid var(--line);border-radius:50%;box-shadow:0 0 0 18px rgba(241,246,242,.6),0 0 0 19px var(--line);opacity:0;transform:scale(.8);transition:opacity .5s,transform .7s var(--ease)}
.d-solaris .so-feat:hover::after{opacity:1;transform:none}

.d-solaris .so-gal-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:clamp(28px,4vw,52px)}
.d-solaris .so-gal-head .so-head{margin-bottom:0}
.d-solaris .so-arrows{display:flex;gap:8px}
.d-solaris .so-arrows button{display:grid;place-items:center;width:52px;height:52px;padding:0;border:1px solid var(--line2);border-radius:14px;background:#fff;color:var(--navy);transition:background-color .3s,color .3s,border-color .3s}
.d-solaris .so-arrows button:hover{border-color:var(--navy);background:var(--navy);color:#fff}
.d-solaris .so-arrows svg{width:20px;height:20px}
.d-solaris .so-arrows button[data-scroll="prev"] svg{transform:scaleX(-1)}
.d-solaris .so-strip{display:flex;gap:clamp(12px,1.4vw,20px);padding:0 var(--pad) 6px;margin:0 calc(50% - 50vw) 0 calc(var(--pad) * -1);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);scrollbar-width:none;overscroll-behavior-x:contain}
.d-solaris .so-strip::-webkit-scrollbar{display:none}
.d-solaris .so-strip figure{position:relative;flex:none;width:auto;height:clamp(360px,38vw,540px);aspect-ratio:4/5;overflow:hidden;border-radius:24px;background:var(--mist2);scroll-snap-align:start}
.d-solaris .so-strip figure:nth-child(3n+1){aspect-ratio:5/4}
.d-solaris .so-strip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.d-solaris .so-strip figure:hover img{transform:scale(1.05)}
.d-solaris .so-strip figure small{position:absolute;left:14px;top:14px;display:inline-flex;align-items:center;min-height:30px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.85);font-family:var(--mono);font-size:11.5px;color:var(--navy);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.d-solaris .so-strip.is-one figure{width:100%;height:auto;aspect-ratio:16/8}
@media (max-width:700px){.d-solaris .so-strip figure,.d-solaris .so-strip figure:nth-child(3n+1){width:82vw;height:auto;aspect-ratio:4/5}.d-solaris .so-strip.is-one figure{width:100%;aspect-ratio:4/5}}

.d-solaris .so-statement{text-align:center}
.d-solaris .so-statement .so-wrap{display:grid;justify-items:center;gap:26px}
.d-solaris .so-statement svg{width:min(380px,70vw);height:auto;overflow:visible}
.d-solaris .so-statement svg path{fill:none;stroke:var(--line2);stroke-width:1.4}
.d-solaris .so-statement svg .lit{stroke:var(--sun);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.8s var(--ease) .2s}
.d-solaris .so-statement svg circle{fill:var(--sun);opacity:0;transition:opacity .6s 1.6s}
.d-solaris .so-statement [data-rv].in .lit{stroke-dashoffset:0}
.d-solaris .so-statement [data-rv].in circle{opacity:1}
.d-solaris .so-statement h2{max-width:24ch;font-size:var(--z-statement);font-weight:600;line-height:1.12;letter-spacing:-.03em}

.d-solaris .so-cfg-sec{background:linear-gradient(180deg,var(--mist) 0%,var(--white) 100%)}
.d-solaris .so-cfg{display:grid;gap:clamp(16px,2vw,28px);align-items:start}
@media (min-width:980px){.d-solaris .so-cfg{grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr)}}
.d-solaris .so-cfg-main{display:grid;gap:26px;padding:clamp(22px,3.4vw,44px);border-radius:28px;background:#fff;box-shadow:0 0 0 1px var(--line),0 40px 80px -60px rgba(11,31,51,.6)}
.d-solaris .so-cfg-dots{display:flex;gap:6px;counter-reset:st}
.d-solaris .so-cfg-dots li{position:relative;flex:1;display:grid;gap:8px;min-width:0;font-family:var(--mono);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--dim)}
.d-solaris .so-cfg-dots li::before{content:"";height:4px;border-radius:4px;background:var(--mist2);transition:background-color .4s}
.d-solaris .so-cfg-dots li.is-done::before{background:var(--leaf)}
.d-solaris .so-cfg-dots li[aria-current]::before{background:linear-gradient(90deg,var(--leaf),var(--sun))}
.d-solaris .so-cfg-dots li[aria-current]{color:var(--navy)}
.d-solaris .so-cfg-dots li span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:620px){.d-solaris .so-cfg-dots li span{display:none}.d-solaris .so-cfg-dots li[aria-current] span{display:block;position:absolute;left:0;top:12px;overflow:visible}.d-solaris .so-cfg-dots{padding-bottom:22px}}
.d-solaris .so-step-box{display:grid;gap:26px;animation:so-panel .55s var(--ease)}
.d-solaris .so-step-box>h3{font-size:clamp(24px,2.3vw,34px);outline:none}
.d-solaris .demo-js .so-step-box:not(.is-on),.demo-js .d-solaris .so-step-box:not(.is-on){display:none}
.d-solaris .so-q{display:grid;gap:14px;min-width:0;margin:0;padding:0;border:0}
.d-solaris .so-q legend{margin-bottom:14px;padding:0;font-weight:600;color:var(--navy)}
.d-solaris .so-q legend small{margin-left:8px;font-weight:400;color:var(--dim)}
.d-solaris .so-chips{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,190px),1fr))}
.d-solaris .so-chips.is-sm{grid-template-columns:repeat(auto-fill,minmax(64px,1fr))}
.d-solaris .so-chip{position:relative;display:flex;align-items:center;gap:12px;min-height:56px;padding:10px 44px 10px 16px;border:1px solid var(--line2);border-radius:14px;background:#fff;font-size:15.5px;font-weight:500;line-height:1.25;color:var(--navy);text-align:left;transition:border-color .25s,background-color .25s,box-shadow .25s}
.d-solaris .so-chips.is-sm .so-chip{justify-content:center;padding:0;font-family:var(--mono);font-size:16px}
.d-solaris .so-chip::after{content:"";position:absolute;right:14px;top:50%;width:20px;height:20px;margin-top:-10px;border:1.5px solid var(--line2);border-radius:50%;transition:background-color .25s,border-color .25s}
.d-solaris .so-chips.is-sm .so-chip::after{display:none}
.d-solaris .so-chip:hover{border-color:var(--navy)}
.d-solaris .so-chip[aria-pressed="true"]{border-color:var(--leaf-d);background:var(--leaf-l);box-shadow:0 0 0 1px var(--leaf-d) inset}
.d-solaris .so-chip[aria-pressed="true"]::after{border-color:var(--leaf-d);background:var(--leaf-d) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/12px no-repeat}
.d-solaris .so-chip svg{flex:none;width:30px;height:30px;color:var(--leaf-d)}
.d-solaris .so-roof{display:grid;gap:28px}
@media (min-width:720px){.d-solaris .so-roof{grid-template-columns:minmax(0,1fr) auto;align-items:start}}
.d-solaris .so-roof .so-chips{grid-template-columns:minmax(0,1fr)}
.d-solaris .so-compass{position:relative;width:min(100%,264px);aspect-ratio:1;margin-inline:auto;--deg:0deg}
.d-solaris .so-compass>svg{position:absolute;inset:22px;width:calc(100% - 44px);height:calc(100% - 44px);overflow:visible}
.d-solaris .so-compass .ring{fill:var(--mist);stroke:var(--line2);stroke-width:1}
.d-solaris .so-compass .ring2{fill:none;stroke:var(--line);stroke-width:1;stroke-dasharray:2 5}
.d-solaris .so-compass .path{fill:none;stroke:var(--sun);stroke-width:2;stroke-linecap:round;stroke-dasharray:4 6}
.d-solaris .so-compass .needle{transform-origin:50px 50px;transform:rotate(var(--deg));transition:transform .7s var(--ease),opacity .3s;opacity:0}
.d-solaris .so-compass.is-set .needle{opacity:1}
.d-solaris .so-compass .needle path{fill:var(--navy)}
.d-solaris .so-compass .hub{fill:var(--navy)}
.d-solaris .so-compass .hub2{fill:var(--sun)}
.d-solaris .so-compass button{position:absolute;left:var(--cx);top:var(--cy);display:grid;place-items:center;width:46px;height:46px;margin:-23px 0 0 -23px;padding:0;border:1px solid var(--line2);border-radius:50%;background:#fff;font-family:var(--mono);font-size:13px;font-weight:500;color:var(--navy);transition:background-color .25s,color .25s,border-color .25s,transform .35s var(--ease)}
.d-solaris .so-compass button:hover{border-color:var(--navy);transform:scale(1.06)}
.d-solaris .so-compass button[aria-pressed="true"]{border-color:var(--navy);background:var(--navy);color:var(--leaf)}
.d-solaris .so-compass-cap{margin-top:10px;font-size:13.5px;text-align:center;color:var(--dim)}
.d-solaris .so-kwh{display:grid;gap:8px;max-width:340px}
.d-solaris .so-kwh label{font-weight:600;color:var(--navy)}
.d-solaris .so-kwh label small{display:block;font-weight:400;font-size:14px;color:var(--dim)}
.d-solaris .so-kwh div{position:relative}
.d-solaris .so-kwh input{width:100%;min-height:56px;padding:0 64px 0 16px;border:1px solid var(--line2);border-radius:14px;background:#fff;font-family:var(--mono);font-size:17px;color:var(--navy);-moz-appearance:textfield;appearance:textfield}
.d-solaris .so-kwh input::-webkit-outer-spin-button,.d-solaris .so-kwh input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.d-solaris .so-kwh input:focus-visible{outline:2px solid var(--leaf-d);outline-offset:1px}
.d-solaris .so-kwh div span{position:absolute;right:16px;top:50%;font-family:var(--mono);font-size:14px;color:var(--dim);transform:translateY(-50%)}
.d-solaris .so-cfg-nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:22px;border-top:1px solid var(--line)}
.d-solaris .so-cfg-nav button{cursor:pointer}
.d-solaris .so-cfg-nav button[disabled]{opacity:.35;pointer-events:none}
.d-solaris .so-back{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 18px 0 12px;border:1px solid var(--line2);border-radius:14px;background:#fff;font-weight:600;color:var(--navy)}
.d-solaris .so-back svg{width:18px;height:18px;transform:scaleX(-1)}
.d-solaris .so-skip{margin-left:auto;font-size:14px;color:var(--dim)}
.d-solaris .so-cfg-form .z-form{gap:18px}
.d-solaris .so-sum{display:grid;gap:18px;padding:clamp(22px,2.8vw,32px);border-radius:28px;background:var(--navy);color:rgba(255,255,255,.82);box-shadow:0 40px 70px -50px rgba(11,31,51,.9)}
@media (min-width:980px){.d-solaris .so-sum{position:sticky;top:104px}}
.d-solaris .so-sum-top{display:flex;align-items:center;gap:16px}
.d-solaris .so-sum-arc{flex:none;width:92px;height:auto;overflow:visible}
.d-solaris .so-sum-arc .base{fill:none;stroke:rgba(255,255,255,.16);stroke-width:5;stroke-linecap:round}
.d-solaris .so-sum-arc .lit{fill:none;stroke:var(--leaf);stroke-width:5;stroke-linecap:round;stroke-dasharray:var(--cp,0) 1;transition:stroke-dasharray .7s var(--ease)}
.d-solaris .so-sum-arc .sun{fill:var(--sun);stroke:var(--navy);stroke-width:3}
.d-solaris .so-sum h3{color:#fff;font-size:22px}
.d-solaris .so-sum-top p{font-family:var(--mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--leaf)}
.d-solaris .so-sum dl{display:grid;border-top:1px solid rgba(255,255,255,.12)}
.d-solaris .so-sum dl>div{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:12px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.12)}
.d-solaris .so-sum dt{font-family:var(--mono);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.62);padding-top:2px}
.d-solaris .so-sum dd{margin:0;font-size:15px;font-weight:600;line-height:1.35;color:#fff}
.d-solaris .so-sum dd:not(.is-set){font-weight:400;font-style:italic;color:rgba(255,255,255,.5)}
.d-solaris .so-sum dd.is-set{animation:so-pop .5s var(--ease)}
.d-solaris .so-sum>p{font-size:13.5px;line-height:1.5;color:rgba(255,255,255,.66)}

.d-solaris .so-book{display:grid;gap:clamp(32px,5vw,80px);align-items:start}
@media (min-width:980px){.d-solaris .so-book{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}
.d-solaris .so-card{padding:clamp(22px,3.4vw,44px);border-radius:28px;background:#fff;box-shadow:0 0 0 1px var(--line),0 40px 80px -60px rgba(11,31,51,.6)}

.d-solaris .so-faq{display:grid;gap:clamp(28px,5vw,80px)}
@media (min-width:980px){.d-solaris .so-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-solaris .so-faq-side{position:sticky;top:120px}}
.d-solaris .so-faq-side{display:grid;gap:22px;justify-items:start}
.d-solaris .so-faq-side .so-head{margin-bottom:0}
.d-solaris .so-faq-ask{display:grid;gap:2px;padding-top:20px;border-top:1px solid var(--line)}
.d-solaris .so-faq-ask span{font-family:var(--disp);font-size:20px;font-weight:700;letter-spacing:-.015em;color:var(--navy)}
.d-solaris .so-acc{display:grid;gap:10px}
.d-solaris .so-acc details{border-radius:18px;background:#fff;box-shadow:0 0 0 1px var(--line);transition:box-shadow .35s,background-color .35s}
.d-solaris .so-acc details[open]{box-shadow:0 0 0 1px var(--line2),0 24px 40px -32px rgba(11,31,51,.5)}
.d-solaris .so-acc summary{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:64px;padding:16px 16px 16px 22px;font-family:var(--disp);font-size:clamp(17.5px,1.35vw,20px);font-weight:700;letter-spacing:-.015em;line-height:1.3;color:var(--navy);cursor:pointer;list-style:none}
.d-solaris .so-acc summary::-webkit-details-marker{display:none}
.d-solaris .so-acc summary i{position:relative;display:grid;flex:none;place-items:center;width:38px;height:38px;border-radius:12px;background:var(--mist);transition:background-color .3s,transform .5s var(--ease)}
.d-solaris .so-acc summary i::before,.d-solaris .so-acc summary i::after{content:"";position:absolute;width:14px;height:2px;border-radius:2px;background:var(--navy)}
.d-solaris .so-acc summary i::after{transform:rotate(90deg);transition:transform .4s var(--ease)}
.d-solaris .so-acc details[open] summary i{background:var(--leaf);transform:rotate(180deg)}
.d-solaris .so-acc details[open] summary i::after{transform:none}
.d-solaris .so-acc details>p{max-width:64ch;padding:0 22px 22px;color:var(--dim)}

.d-solaris .so-cta{position:relative;display:grid;justify-items:center;gap:24px;padding:clamp(64px,8vw,120px) clamp(22px,5vw,80px) clamp(150px,17vw,250px);overflow:hidden;border-radius:clamp(26px,3vw,40px);background:radial-gradient(ellipse 70% 60% at 50% 110%,#1d4f6e 0%,var(--navy) 70%);text-align:center}
.d-solaris .so-cta h2{position:relative;z-index:1;max-width:20ch;color:#fff}
.d-solaris .so-cta h2 em{color:var(--leaf)}
.d-solaris .so-cta>p{position:relative;z-index:1;max-width:52ch;font-size:clamp(16.5px,1.2vw,18.5px);color:rgba(255,255,255,.75)}
.d-solaris .so-cta .btn{position:relative;z-index:1}
.d-solaris .so-sunrise{position:absolute;left:50%;bottom:0;width:max(110%,900px);height:auto;transform:translateX(-50%);pointer-events:none}
.d-solaris .so-sunrise .ar{fill:none;stroke:rgba(255,255,255,.12);stroke-width:1.2}
.d-solaris .so-sunrise .ar2{fill:none;stroke:rgba(255,255,255,.18);stroke-width:1;stroke-dasharray:2 8}
.d-solaris .so-sunrise .hz{stroke:rgba(255,255,255,.22);stroke-width:1}
.d-solaris .so-sunrise .sun{fill:url(#so-sun);transform:translateY(46px);transition:transform 1.8s var(--ease) .2s}
.d-solaris .so-sunrise .glow{fill:rgba(255,194,61,.12);transform:translateY(46px) scale(.8);transform-origin:50% 100%;transform-box:fill-box;transition:transform 2s var(--ease) .3s}
.d-solaris .so-cta.in .so-sunrise .sun,.d-solaris .so-cta.in .so-sunrise .glow{transform:none}

.d-solaris .so-contact{display:grid;gap:clamp(28px,4vw,64px);padding:clamp(28px,5vw,72px);border-radius:clamp(26px,3vw,40px);background:var(--navy);color:rgba(255,255,255,.78)}
@media (min-width:980px){.d-solaris .so-contact{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.d-solaris .so-contact.is-solo{grid-template-columns:minmax(0,1fr);justify-items:start}
.d-solaris .so-contact .so-head{margin-bottom:0}
.d-solaris .so-contact h2{color:#fff}
.d-solaris .so-contact h2 em{color:var(--leaf)}
.d-solaris .so-contact .so-kick{color:var(--leaf)}
.d-solaris .so-contact .so-intro{color:rgba(255,255,255,.75)}
.d-solaris .so-contact-copy{display:grid;gap:22px;justify-items:start;align-content:start}
.d-solaris .so-contact-copy>p{max-width:52ch;font-size:clamp(16.5px,1.2vw,18px)}
.d-solaris .so-reach{display:grid;gap:4px;width:100%;font-style:normal}
.d-solaris .so-reach a,.d-solaris .so-reach span{display:flex;align-items:center;gap:14px;min-height:56px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:clamp(16px,1.3vw,19px);font-weight:600;color:#fff;overflow-wrap:anywhere}
.d-solaris .so-reach i{display:grid;flex:none;place-items:center;width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.08);color:var(--leaf)}
.d-solaris .so-reach i svg{width:18px;height:18px}
.d-solaris .so-reach a:hover{color:var(--leaf)}
.d-solaris .so-contact .so-alt{border-color:rgba(255,255,255,.3);background:transparent;color:#fff}
.d-solaris .so-contact .so-alt:hover{border-color:#fff;background:rgba(255,255,255,.06)}
.d-solaris .so-daycard{display:grid;gap:16px;width:100%;padding:clamp(20px,2.6vw,32px);border-radius:22px;background:#fff;color:var(--text)}
.d-solaris .so-daycard-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.d-solaris .so-daycard-top h3{font-size:20px}
.d-solaris .so-days{display:grid}
.d-solaris .so-days>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line)}
.d-solaris .so-days dt{font-weight:600;color:var(--navy)}
.d-solaris .so-days dd{display:contents;margin:0}
.d-solaris .so-time{order:1;font-family:var(--mono);font-size:13.5px;color:var(--dim);text-align:right}
.d-solaris .so-track{order:2;position:relative;grid-column:1/-1;height:8px;border-radius:8px;background:linear-gradient(90deg,#e8edf2 0%,#eef4ef 30%,var(--sun-l) 50%,#eef4ef 70%,#e8edf2 100%)}
.d-solaris .so-track b{position:absolute;top:0;bottom:0;left:var(--a);width:var(--w);border-radius:8px;background:var(--leaf);transform:scaleX(0);transform-origin:0 50%;transition:transform 1s var(--ease) calc(var(--i,0) * 70ms)}
.d-solaris [data-rv].in .so-track b,.d-solaris .in .so-track b{transform:none}
.d-solaris .so-days>div.is-today dt::after{content:"";display:inline-block;width:8px;height:8px;margin-left:10px;border-radius:50%;background:var(--sun);box-shadow:0 0 0 3px rgba(255,194,61,.3);vertical-align:1px}
.d-solaris .so-days>div.is-today .so-track b{background:linear-gradient(90deg,var(--leaf),var(--sun))}
.d-solaris .so-scale{display:flex;justify-content:space-between;font-family:var(--mono);font-size:11px;color:var(--dim)}

.d-solaris .so-visit{display:grid;gap:clamp(32px,5vw,80px);align-items:start}
@media (min-width:980px){.d-solaris .so-visit{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)}}
.d-solaris .so-visit .so-daycard{box-shadow:0 0 0 1px var(--line),0 40px 80px -60px rgba(11,31,51,.6)}
.d-solaris .so-visit .z-reach a{min-height:44px}

.d-solaris .so-show{position:relative;display:grid;align-items:end;min-height:min(86svh,780px);overflow:hidden;border-radius:clamp(26px,3vw,40px);background:var(--navy)}
.d-solaris .so-show-media{position:absolute;inset:-8% 0}
.d-solaris .so-show-media img{width:100%;height:100%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%))}
.d-solaris .so-show::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,31,51,0) 40%,rgba(11,31,51,.55) 100%)}
.d-solaris .so-show .so-glass{position:relative;left:auto;bottom:auto;gap:16px;max-width:560px;margin:clamp(16px,3vw,36px);padding:clamp(22px,3vw,36px)}
.d-solaris .so-show .so-glass h2{font-size:clamp(28px,3vw,44px)}
.d-solaris .so-show .so-glass p{color:var(--text)}
.d-solaris .so-show.is-plain{min-height:0;background:var(--mist)}
.d-solaris .so-show.is-plain::after{display:none}

.d-solaris .z-sec .z-head{margin-bottom:clamp(36px,5vw,68px)}
.d-solaris .z-card,.d-solaris .z-panel{background:#fff;box-shadow:0 0 0 1px var(--line);border:0}
.d-solaris .z-pack.is-featured{background:var(--navy);color:rgba(255,255,255,.8)}
.d-solaris .z-pack.is-featured h3,.d-solaris .z-pack.is-featured .z-pack-price b{color:#fff}
.d-solaris .z-pack.is-featured .z-tag{display:inline-flex;justify-self:start;padding:5px 10px;border-radius:999px;background:var(--leaf);color:var(--navy)}
.d-solaris .z-pack.is-featured .z-pack-price,.d-solaris .z-pack.is-featured p{color:rgba(255,255,255,.75)}
.d-solaris .z-pack.is-featured .z-ticks li::before{background:var(--leaf)}
.d-solaris .z-tag{font-family:var(--mono)}
.d-solaris .z-team .z-pic,.d-solaris .z-gallery .z-pic{border-radius:22px}
.d-solaris .z-team .z-pic{border-radius:999px 999px 22px 22px}
.d-solaris .z-quotes blockquote{padding:28px;border:0;border-radius:22px;background:var(--mist)}
.d-solaris .z-quotes blockquote>p{font-weight:600;letter-spacing:-.015em}
.d-solaris .z-channel{background:#fff;box-shadow:0 0 0 1px var(--line);border:0}
.d-solaris .z-channel:hover{box-shadow:0 0 0 1px var(--leaf-d)}
.d-solaris .z-ico{border:0;background:var(--navy);color:var(--leaf)}
.d-solaris .z-ba{border-radius:22px}
.d-solaris .z-rows small,.d-solaris .z-steps small{font-family:var(--mono)}
.d-solaris .z-field label{font-family:var(--mono);font-size:11.5px;color:var(--dim)}
.d-solaris .z-field input,.d-solaris .z-field select,.d-solaris .z-field textarea{border-color:var(--line2);background:#fff;transition:border-color .25s}
.d-solaris .z-field select{background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b1f33' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") right 14px center/18px no-repeat;padding-right:42px}
.d-solaris .z-field input:hover,.d-solaris .z-field select:hover,.d-solaris .z-field textarea:hover{border-color:var(--navy)}
.d-solaris .form-status{border-color:var(--leaf-d);border-radius:12px;background:var(--leaf-l)}
.d-solaris .z-form .btn{min-height:56px}
.d-solaris .form-note{color:var(--dim)}

.d-solaris .so-foot{position:relative;margin-top:clamp(40px,6vw,80px);padding:clamp(130px,13vw,180px) 0 calc(90px + env(safe-area-inset-bottom));overflow:hidden;background:var(--navy);color:rgba(255,255,255,.72)}
.d-solaris .so-horizon{position:absolute;left:50%;top:0;width:max(120%,1000px);height:auto;transform:translateX(-50%);pointer-events:none}
.d-solaris .so-horizon .ar{fill:none;stroke:rgba(255,255,255,.1);stroke-width:1.2}
.d-solaris .so-horizon .ar2{fill:none;stroke:rgba(255,255,255,.16);stroke-width:1;stroke-dasharray:2 8}
.d-solaris .so-horizon .sun{fill:var(--sun)}
.d-solaris .so-foot-top{display:grid;gap:22px;justify-items:start;padding-bottom:clamp(40px,5vw,64px);border-bottom:1px solid rgba(255,255,255,.12)}
.d-solaris .so-foot-name{max-width:100%;font-family:var(--disp);font-size:clamp(44px,8vw,128px);font-weight:800;letter-spacing:-.05em;line-height:.95;color:#fff;overflow-wrap:break-word}
.d-solaris .so-foot-name span{color:var(--leaf)}
.d-solaris .so-foot-top>p:not(.so-foot-name){max-width:56ch;font-size:clamp(16px,1.2vw,18px)}
.d-solaris .so-foot-grid{display:grid;gap:32px;padding:clamp(36px,4vw,56px) 0;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-solaris .so-foot-grid h3{margin-bottom:12px;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--leaf)}
.d-solaris .so-foot-grid div{display:grid;align-content:start;gap:2px}
.d-solaris .so-foot-grid a,.d-solaris .so-foot-grid span{display:flex;align-items:center;min-height:36px;color:rgba(255,255,255,.82);overflow-wrap:anywhere}
.d-solaris .so-foot-grid a:hover{color:#fff}
.d-solaris .so-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding-top:24px;border-top:1px solid rgba(255,255,255,.12);font-size:13px;color:rgba(255,255,255,.55)}
.d-solaris .so-legal a{text-decoration:underline;text-underline-offset:3px}

@keyframes so-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@keyframes so-unzoom{to{transform:none}}
@keyframes so-line{to{background-size:100% .1em}}
@keyframes so-panel{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes so-pop{0%{opacity:.3;transform:translateX(-6px)}100%{opacity:1;transform:none}}
@media (max-width:620px){.d-solaris{font-size:16px}.d-solaris .so-bar{min-height:62px;padding:6px 6px 6px 6px}.d-solaris .so-mark{width:40px;height:40px}.d-solaris .so-burger{padding:0 14px}.d-solaris .so-hero{padding-top:108px}.d-solaris .so-facts{display:grid;width:100%}.d-solaris .so-facts>div,.d-solaris .so-facts>div+div{margin:0;padding:12px 0;border-left:0;border-bottom:1px solid var(--line)}.d-solaris .so-note{right:0;top:28px;max-width:160px}.d-solaris .so-hero-art .so-glass{bottom:18px}.d-solaris .so-ctas{width:100%}.d-solaris .so-ctas .btn{flex:1 1 220px}.d-solaris .so-cfg-main{border-radius:22px}.d-solaris .so-cfg-nav .btn{flex:1}.d-solaris .so-skip{display:none}.d-solaris .so-foot{padding-top:120px}}
@media (max-width:400px){.d-solaris .so-burger span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.d-solaris .so-burger{width:50px;padding:0;justify-content:center}}
@media (prefers-reduced-motion:reduce){.d-solaris .so-hero-copy>*,.d-solaris .so-hero-art,.d-solaris .so-hero-art .so-glass,.d-solaris .so-note,.d-solaris .so-svc-panel,.d-solaris .so-step-box,.d-solaris .so-sum dd.is-set{animation:none}.d-solaris .so-hero-pic img{transform:none;animation:none}.d-solaris .so-hero h1 em{animation:none;background-size:100% .1em}.d-solaris .so-track b{transform:none}.d-solaris .so-sunrise .sun,.d-solaris .so-sunrise .glow{transform:none}.d-solaris .so-ring path,.d-solaris .so-statement svg .lit{stroke-dashoffset:0}.d-solaris .so-statement svg circle{opacity:1}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Scroll progress and the scroll-spy dot in the glass bar; suns that travel along their arcs as
 * the page scrolls (opening, way of working); the flow lines that move with the scroll; and the
 * quote configurator: steps, chips, compass, the "uw situatie" summary and the hand-over of the
 * answers into the request form.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-solaris');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,wide=W.matchMedia?W.matchMedia('(min-width: 900px)'):{matches:true};
var cl=function(v){return Math.max(0,Math.min(1,v))};
var bar=root.querySelector('.so-bar'),links=q('.so-links a[href^="#"]'),nav=root.querySelector('.so-links'),dot=nav&&nav.querySelector('.so-dot');
function here(a){links.forEach(function(x){var on=x===a;x.classList.toggle('is-here',on);if(on)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')});if(!nav)return;nav.classList.toggle('has-here',!!a);if(a&&dot)dot.style.setProperty('--dx',(a.offsetLeft+a.offsetWidth/2)+'px')}
if(links.length&&'IntersectionObserver' in W){var secs=links.map(function(a){return d.getElementById(a.getAttribute('href').slice(1))}),vis=[];var sio=new IntersectionObserver(function(es){es.forEach(function(e){var k=secs.indexOf(e.target);vis[k]=e.isIntersecting});var k=-1;for(var j=vis.length-1;j>=0;j--){if(vis[j]){k=j;break}}here(k>=0?links[k]:null)},{rootMargin:'-42% 0px -52% 0px'});secs.forEach(function(s){if(s)sio.observe(s)})}
var pend=q('[data-rv]');
var arcs=q('[data-arc]'),paths=q('[data-path]'),flows=q('[data-flow]');
function arcAt(svg,p){var pa=svg.querySelector('[data-arc-path]'),sun=svg.querySelector('[data-arc-sun]');if(!pa||!sun)return;var L=pa.getTotalLength(),pt=pa.getPointAtLength(L*p);sun.setAttribute('transform','translate('+pt.x.toFixed(1)+' '+pt.y.toFixed(1)+')');svg.style.setProperty('--al',(L*p).toFixed(1))}
function frame(){var vh=W.innerHeight,sh=d.documentElement.scrollHeight-vh;if(pend.length)pend=pend.filter(function(n){if(n.classList.contains('in'))return false;if(n.getBoundingClientRect().top<vh*.92){n.classList.add('in');return false}return true});if(bar)bar.style.setProperty('--sp',sh>0?cl(W.scrollY/sh).toFixed(4):'0');
arcs.forEach(function(svg){var a=parseFloat(svg.getAttribute('data-from')||'.2'),b=parseFloat(svg.getAttribute('data-to')||'.8');if(reduce){arcAt(svg,a);return}var host=svg.closest('section')||svg.parentNode,r=host.getBoundingClientRect();var p=cl(-r.top/Math.max(1,r.height*.8));arcAt(svg,a+(b-a)*p)});
paths.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var p=reduce?1:cl((vh*.78-r.top)/(r.height*.9));var steps=q('.so-step',el);
if(wide.matches){var pa=el.querySelector('[data-arc-path]'),box=el.querySelector('.so-path-arc');if(!pa||!box)return;var L=pa.getTotalLength(),pt=pa.getPointAtLength(L*p);box.style.setProperty('--sx',(pt.x/10)+'%');box.style.setProperty('--sy',(pt.y/3)+'%');box.style.setProperty('--pl',p.toFixed(3));steps.forEach(function(s){s.classList.toggle('is-lit',parseFloat(s.getAttribute('data-x'))<=pt.x/1000+.004)})}
else{el.style.setProperty('--p',p.toFixed(3));var h=el.querySelector('ol').offsetHeight;steps.forEach(function(s){s.classList.toggle('is-lit',s.offsetTop+12<=p*h)})}});
if(!reduce)flows.forEach(function(f){var r=f.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;f.style.setProperty('--fo',(-W.scrollY*.12).toFixed(1))})}
var raf=0;function on(){if(!raf)raf=requestAnimationFrame(function(){raf=0;frame()})}
W.addEventListener('scroll',on,{passive:true});W.addEventListener('resize',on);frame();if(d.fonts&&d.fonts.ready)d.fonts.ready.then(frame);
q('[data-cfg]').forEach(function(cfg){var boxes=q('.so-step-box',cfg),n=boxes.length,cur=0,prev=cfg.querySelector('[data-prev]'),next=cfg.querySelector('[data-next]'),lab=cfg.querySelector('[data-steplabel]'),dots=q('.so-cfg-dots li',cfg),sarc=cfg.querySelector('.so-sum-arc'),ta=cfg.querySelector('textarea'),sel=cfg.querySelector('select'),touched=false,ans={};
if(ta)ta.addEventListener('input',function(){touched=true});
function setArc(p){if(!sarc)return;var pa=sarc.querySelector('[data-arc-path]'),sun=sarc.querySelector('.sun');sarc.style.setProperty('--cp',p.toFixed(3));if(pa&&sun){var L=pa.getTotalLength(),pt=pa.getPointAtLength(L*p);sun.setAttribute('cx',pt.x.toFixed(1));sun.setAttribute('cy',pt.y.toFixed(1))}}
function go(k,focus){cur=Math.max(0,Math.min(n-1,k));boxes.forEach(function(b,j){b.classList.toggle('is-on',j===cur)});dots.forEach(function(x,j){x.classList.toggle('is-done',j<cur);if(j===cur)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current')});if(prev)prev.disabled=cur===0;if(next)next.hidden=cur===n-1;
if(lab)lab.textContent=(lab.getAttribute('data-tpl')||'').replace('{a}',cur+1).replace('{b}',n);setArc(n>1?cur/(n-1):1);if(cur===n-1)write();
if(focus){var h=boxes[cur].querySelector('h3');if(h)h.focus({preventScroll:true});var r=cfg.getBoundingClientRect();if(r.top<0)cfg.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}}
function show(name){var v=ans[name]||[];q('[data-sum="'+name+'"]',cfg).forEach(function(o){var s=v.join(', ');o.textContent=s||o.getAttribute('data-empty');o.classList.toggle('is-set',!!s)})}
function write(){if(sel&&ans.what&&ans.what.length){var o=[].filter.call(sel.options,function(x){return x.value===ans.what[0]})[0];if(o)sel.value=o.value}
if(!ta||touched)return;var lines=[];q('.so-sum dl>div',cfg).forEach(function(r){var dd=r.querySelector('dd');if(dd&&dd.classList.contains('is-set'))lines.push(r.querySelector('dt').textContent+': '+dd.textContent)});ta.value=lines.join('\\n')}
q('[data-group]',cfg).forEach(function(g){var name=g.getAttribute('data-group'),multi=g.hasAttribute('data-multi'),bs=q('button',g);
bs.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';if(!multi)bs.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed',on||!multi?'true':'false');
ans[name]=bs.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x){return x.getAttribute('data-v')});
var cp=g.querySelector('.so-compass');if(cp){var deg=b.getAttribute('data-deg');cp.classList.toggle('is-set',!!deg);if(deg)cp.style.setProperty('--deg',deg+'deg')}
show(name);write()})})});
var kwh=cfg.querySelector('[data-kwh]');if(kwh)kwh.addEventListener('input',function(){var v=kwh.value.replace(/[^0-9]/g,'');ans.usage=v?[v+' kWh']:[];show('usage');write()});
if(prev)prev.addEventListener('click',function(){go(cur-1,true)});if(next)next.addEventListener('click',function(){go(cur+1,true)});
q('[data-to-cfg]').forEach(function(a){a.addEventListener('click',function(){var v=a.getAttribute('data-to-cfg'),b=q('[data-group="what"] button',cfg).filter(function(x){return x.getAttribute('data-v')===v})[0];if(b&&b.getAttribute('aria-pressed')!=='true')b.click();go(0)})});
cfg.classList.add('is-live');go(0)});
})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.2 4.2L19 7" />
  </svg>
);

/** The mark: a sun on the horizon under its own arc. The business's emblem replaces it when there is one. */
const SunMark = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M4 22a12 12 0 0 1 24 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M2 25h28" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    <circle className="s" cx="16" cy="18" r="4.6" fill="#ffc23d" />
  </svg>
);

type W = {
  toQuote: string;
  whatWeDo: string;
  stepTpl: string;
  next: string;
  back: string;
  summary: string;
  empty: string;
  sumNote: string;
  steps: { what: string; roof: string; use: string; place: string; when: string; you: string };
  q: { what: string; whatHint: string; roof: string; facing: string; facingCap: string; people: string; usage: string; usageHint: string; battery: string; place: string; when: string };
  roofs: [string, string, string];
  dirs: [string, string][];
  unknown: string;
  battery: [string, string, string];
  places: [string, string, string];
  whens: [string, string, string, string];
  sum: { what: string; roof: string; facing: string; people: string; usage: string; battery: string; place: string; when: string };
  prevPic: string;
  nextPic: string;
  closed: string;
  ask: string;
  work: string;
  quote: string;
};

const WORDS: Record<string, W> = {
  nl: {
    toQuote: "Neem mee in mijn aanvraag",
    whatWeDo: "Wat we doen",
    stepTpl: "Stap {a} van {b}",
    next: "Volgende stap",
    back: "Vorige",
    summary: "Uw situatie",
    empty: "Nog niet ingevuld",
    sumNote: "Dit overzicht gaat mee met uw aanvraag. Er wordt hier niets berekend: u krijgt een voorstel op basis van uw eigen situatie.",
    steps: { what: "Uw wens", roof: "Uw dak", use: "Uw huishouden", place: "Uw pand", when: "Planning", you: "Uw gegevens" },
    q: { what: "Waar gaat het om?", whatHint: "Kies één of meer", roof: "Wat voor dak heeft u?", facing: "Op welke kant ligt het dak?", facingCap: "Kies de richting waar het dakvlak naar wijst.", people: "Met hoeveel personen woont u?", usage: "Uw jaarverbruik", usageHint: "Optioneel, zoals op uw jaarafrekening.", battery: "Interesse in een thuisbatterij?", place: "Om wat voor pand gaat het?", when: "Wanneer wilt u starten?" },
    roofs: ["Schuin dak", "Plat dak", "Weet ik niet"],
    dirs: [["N", "Noord"], ["NO", "Noordoost"], ["O", "Oost"], ["ZO", "Zuidoost"], ["Z", "Zuid"], ["ZW", "Zuidwest"], ["W", "West"], ["NW", "Noordwest"]],
    unknown: "Weet ik niet",
    battery: ["Ja", "Nee", "Weet ik nog niet"],
    places: ["Woning", "Bedrijfspand", "Anders"],
    whens: ["Zo snel mogelijk", "Binnen drie maanden", "Later dit jaar", "Ik oriënteer me nog"],
    sum: { what: "Wens", roof: "Dak", facing: "Ligging", people: "Bewoners", usage: "Jaarverbruik", battery: "Thuisbatterij", place: "Pand", when: "Start" },
    prevPic: "Vorige foto's",
    nextPic: "Volgende foto's",
    closed: "Gesloten",
    ask: "Nog een vraag?",
    work: "Onze werkwijze",
    quote: "Offerte",
  },
  en: {
    toQuote: "Add to my request",
    whatWeDo: "What we do",
    stepTpl: "Step {a} of {b}",
    next: "Next step",
    back: "Back",
    summary: "Your situation",
    empty: "Not filled in yet",
    sumNote: "This overview is sent with your request. Nothing is calculated here: you receive a proposal based on your own situation.",
    steps: { what: "Your wish", roof: "Your roof", use: "Your household", place: "Your property", when: "Timing", you: "Your details" },
    q: { what: "What is it about?", whatHint: "Choose one or more", roof: "What kind of roof do you have?", facing: "Which way does the roof face?", facingCap: "Choose the direction the roof surface points to.", people: "How many people live in your home?", usage: "Your annual usage", usageHint: "Optional, as on your annual statement.", battery: "Interested in a home battery?", place: "What kind of property is it?", when: "When would you like to start?" },
    roofs: ["Pitched roof", "Flat roof", "Not sure"],
    dirs: [["N", "North"], ["NE", "North-east"], ["E", "East"], ["SE", "South-east"], ["S", "South"], ["SW", "South-west"], ["W", "West"], ["NW", "North-west"]],
    unknown: "Not sure",
    battery: ["Yes", "No", "Not sure yet"],
    places: ["Home", "Business premises", "Other"],
    whens: ["As soon as possible", "Within three months", "Later this year", "Just exploring"],
    sum: { what: "Wish", roof: "Roof", facing: "Orientation", people: "Residents", usage: "Annual usage", battery: "Home battery", place: "Property", when: "Start" },
    prevPic: "Previous photos",
    nextPic: "Next photos",
    closed: "Closed",
    ask: "Another question?",
    work: "How we work",
    quote: "Quote",
  },
  de: {
    toQuote: "In meine Anfrage aufnehmen",
    whatWeDo: "Was wir tun",
    stepTpl: "Schritt {a} von {b}",
    next: "Nächster Schritt",
    back: "Zurück",
    summary: "Ihre Situation",
    empty: "Noch nicht ausgefüllt",
    sumNote: "Diese Übersicht wird mit Ihrer Anfrage gesendet. Hier wird nichts berechnet: Sie erhalten ein Angebot auf Grundlage Ihrer eigenen Situation.",
    steps: { what: "Ihr Wunsch", roof: "Ihr Dach", use: "Ihr Haushalt", place: "Ihr Gebäude", when: "Planung", you: "Ihre Daten" },
    q: { what: "Worum geht es?", whatHint: "Eine oder mehrere wählen", roof: "Was für ein Dach haben Sie?", facing: "In welche Richtung zeigt das Dach?", facingCap: "Wählen Sie die Richtung der Dachfläche.", people: "Wie viele Personen wohnen bei Ihnen?", usage: "Ihr Jahresverbrauch", usageHint: "Optional, wie auf Ihrer Jahresabrechnung.", battery: "Interesse an einem Heimspeicher?", place: "Um was für ein Gebäude geht es?", when: "Wann möchten Sie starten?" },
    roofs: ["Schrägdach", "Flachdach", "Weiß ich nicht"],
    dirs: [["N", "Nord"], ["NO", "Nordost"], ["O", "Ost"], ["SO", "Südost"], ["S", "Süd"], ["SW", "Südwest"], ["W", "West"], ["NW", "Nordwest"]],
    unknown: "Weiß ich nicht",
    battery: ["Ja", "Nein", "Noch unklar"],
    places: ["Wohnhaus", "Gewerbegebäude", "Sonstiges"],
    whens: ["So bald wie möglich", "Innerhalb von drei Monaten", "Später in diesem Jahr", "Ich informiere mich"],
    sum: { what: "Wunsch", roof: "Dach", facing: "Ausrichtung", people: "Bewohner", usage: "Jahresverbrauch", battery: "Heimspeicher", place: "Gebäude", when: "Start" },
    prevPic: "Vorherige Fotos",
    nextPic: "Nächste Fotos",
    closed: "Geschlossen",
    ask: "Noch eine Frage?",
    work: "Unsere Arbeitsweise",
    quote: "Angebot",
  },
  fr: {
    toQuote: "Ajouter à ma demande",
    whatWeDo: "Ce que nous faisons",
    stepTpl: "Étape {a} sur {b}",
    next: "Étape suivante",
    back: "Retour",
    summary: "Votre situation",
    empty: "Pas encore rempli",
    sumNote: "Ce récapitulatif accompagne votre demande. Rien n'est calculé ici : vous recevez une proposition basée sur votre situation.",
    steps: { what: "Votre souhait", roof: "Votre toit", use: "Votre foyer", place: "Votre bâtiment", when: "Calendrier", you: "Vos coordonnées" },
    q: { what: "De quoi s'agit-il ?", whatHint: "Un ou plusieurs choix", roof: "Quel type de toit avez-vous ?", facing: "Quelle est l'orientation du toit ?", facingCap: "Choisissez la direction du pan de toit.", people: "Combien de personnes vivent chez vous ?", usage: "Votre consommation annuelle", usageHint: "Facultatif, comme sur votre facture annuelle.", battery: "Intéressé par une batterie domestique ?", place: "De quel type de bâtiment s'agit-il ?", when: "Quand souhaitez-vous commencer ?" },
    roofs: ["Toit en pente", "Toit plat", "Je ne sais pas"],
    dirs: [["N", "Nord"], ["NE", "Nord-est"], ["E", "Est"], ["SE", "Sud-est"], ["S", "Sud"], ["SO", "Sud-ouest"], ["O", "Ouest"], ["NO", "Nord-ouest"]],
    unknown: "Je ne sais pas",
    battery: ["Oui", "Non", "Pas encore sûr"],
    places: ["Habitation", "Bâtiment professionnel", "Autre"],
    whens: ["Dès que possible", "Dans les trois mois", "Plus tard cette année", "Je m'informe"],
    sum: { what: "Souhait", roof: "Toit", facing: "Orientation", people: "Occupants", usage: "Consommation", battery: "Batterie", place: "Bâtiment", when: "Début" },
    prevPic: "Photos précédentes",
    nextPic: "Photos suivantes",
    closed: "Fermé",
    ask: "Une autre question ?",
    work: "Notre méthode",
    quote: "Devis",
  },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

/** Whether this business works with solar or energy: then the configurator asks about the roof and the household. */
const ENERGY = /zonne|\bzon\b|solar|\bpv\b|panelen|paneel|panneau|photovolta|batterij|battery|batterie|speicher|laadpa|laadstation|wallbox|charg|warmtepomp|heat ?pump|wärmepumpe|pompe à chaleur|omvormer|inverter|wechselrichter|onduleur|energie|energy|énergie/i;
const isEnergy = (c: Ctx) => {
  const s = c.spec;
  const text = [s.business.tagline, s.hero.eyebrow, s.hero.headline, s.hero.subheadline];
  for (const x of s.sections) {
    if (x.type === "services") x.items.forEach((it) => text.push(it.title));
    if (x.type === "booking") text.push(...x.options);
  }
  return ENERGY.test(text.join(" "));
};

/** Menu labels; a quote request is called a quote, not an appointment. */
const navOf = (c: Ctx) => {
  const b = c.spec.sections.find((s) => s.type === "booking");
  return c.nav.map((n) => (b && b.type === "booking" && b.kind === "quote" && n.id === b.id && n.label === c.t.kick.booking ? { ...n, label: words(c).quote } : n));
};

const bookingOf = (c: Ctx) => c.spec.sections.find((s): s is SectionOf<"booking"> => s.type === "booking");
const quoteHref = (c: Ctx) => {
  const b = bookingOf(c);
  if (b) return { href: `#${b.id}`, label: c.t.submit[b.kind] };
  const ct = c.spec.sections.find((s) => s.type === "contact");
  return ct ? { href: `#${ct.id}`, label: c.t.contact } : null;
};

function Kick({ children, rv = true }: { children: ReactNode; rv?: boolean }) {
  return (
    <p className="so-kick" data-rv={rv ? "" : undefined}>
      <i aria-hidden="true" />
      {children}
    </p>
  );
}

function Head({ kicker, title, intro, id, center }: HeadProps & { center?: boolean }) {
  return (
    <header className={`so-head${center ? " is-center" : ""}`}>
      {kicker ? <Kick>{kicker}</Kick> : null}
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? (
        <p className="so-intro" data-rv>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** Opening hours as daylight bars on a 24-hour track; the times stay readable as text beside them. */
function spans(t: string): [number, number][] | null {
  if (/gesloten|closed|geschlossen|ferm/i.test(t)) return [];
  const out: [number, number][] = [];
  const re = /(\d{1,2})[:.](\d{2})\s*(?:–|—|-|tot|to|bis|à)\s*(\d{1,2})[:.](\d{2})/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    const s = +m[1] * 60 + +m[2];
    let e = +m[3] * 60 + +m[4];
    if (e <= s) e = 1440;
    out.push([s, Math.min(e, 1440)]);
  }
  return out.length ? out : null;
}

function DayBars({ c }: { c: Ctx }) {
  const lines = c.spec.business.openingHours;
  if (!lines?.length) return null;
  const rows = hoursRows(lines);
  return (
    <>
      <dl className="z-hours so-days" data-rv>
        {rows.map(([day, time], n) => {
          const sp = spans(time);
          return (
            <div key={n}>
              <dt>{day}</dt>
              <dd>
                <span className="so-time">{time || words(c).closed}</span>
                {sp ? (
                  <span className="so-track" aria-hidden="true">
                    {sp.map(([a, b], k) => (
                      <b key={k} style={css({ "--a": `${((a / 1440) * 100).toFixed(2)}%`, "--w": `${(((b - a) / 1440) * 100).toFixed(2)}%`, "--i": n })} />
                    ))}
                  </span>
                ) : (
                  <span className="so-track is-none" aria-hidden="true" />
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      {rows.some(([, t]) => spans(t)?.length) ? (
        <p className="so-scale" aria-hidden="true">
          <span>00</span>
          <span>06</span>
          <span>12</span>
          <span>18</span>
          <span>24</span>
        </p>
      ) : null}
    </>
  );
}

function DayCard({ c }: { c: Ctx }) {
  if (!c.spec.business.openingHours?.length) return null;
  return (
    <div className="so-daycard" data-rv>
      <div className="so-daycard-top">
        <h3>{c.t.hours}</h3>
        <NowBadge c={c} className="so-now" />
      </div>
      <DayBars c={c} />
    </div>
  );
}

/** Contact lines with a small icon each: only what is on record. */
function ReachList({ c }: { c: Ctx }) {
  const b = c.spec.business;
  if (!b.address && !b.phone && !b.email && !b.mapsUrl) return null;
  return (
    <address className="so-reach" data-rv>
      {b.phone ? (
        <a href={tel(b.phone)}>
          <i aria-hidden="true">
            <Icon name="phone" />
          </i>
          {b.phone}
        </a>
      ) : null}
      {b.email ? (
        <a href={`mailto:${b.email}`}>
          <i aria-hidden="true">
            <Icon name="chat" />
          </i>
          {b.email}
        </a>
      ) : null}
      {b.address ? (
        <span>
          <i aria-hidden="true">
            <Icon name="map" />
          </i>
          {b.address}
        </span>
      ) : null}
      {b.mapsUrl ? (
        <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
          <i aria-hidden="true">
            <Arrow />
          </i>
          {c.t.route}
        </a>
      ) : null}
    </address>
  );
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <>
      <header className="so-hdr hdr">
        <div className="so-bar">
          <a href="#top" className="so-logo" aria-label={c.name}>
            <span className="so-mark">
              <MarkOr c={c}>
                <SunMark />
              </MarkOr>
            </span>
            <span>{c.name}</span>
          </a>
          <nav aria-label={c.t.menu} className="so-links" data-nav>
            {navOf(c).slice(0, 5).map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
            <i className="so-dot" aria-hidden="true" />
          </nav>
          <a href={cta.href} className="btn so-fill so-hcta">
            {cta.label}
          </a>
          <button type="button" className="so-burger menu-btn" aria-expanded="false" aria-controls="so-menu">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
          <span className="so-progress" aria-hidden="true" />
        </div>
      </header>
      <div className="so-scrim" aria-hidden="true" data-menu-close />
      <div id="so-menu" className="so-drop" data-nav inert>
        <nav aria-label={c.t.menu}>
          {navOf(c).map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <small>{String(k + 1).padStart(2, "0")}</small>
              {n.label}
            </a>
          ))}
        </nav>
        <a href={cta.href} className="btn so-fill">
          {cta.label} <Arrow />
        </a>
        <div className="so-drop-foot">
          <NowBadge c={c} className="so-now" />
          {b.city || b.address ? <span>{b.address ?? b.city}</span> : null}
          {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
        </div>
      </div>
    </>
  );
}

/** The orbit around the arched photograph: a sun that travels along it as you scroll. */
function Orbit() {
  return (
    <svg className="so-orbit" viewBox="0 0 600 640" data-arc data-from=".22" data-to=".62" aria-hidden="true">
      <path className="o1" d="M10 306 A290 290 0 0 1 590 306" />
      <path className="o2" d="M38 306 A262 262 0 0 1 562 306" />
      <path className="lit" d="M10 306 A290 290 0 0 1 590 306" data-arc-path />
      <path className="tick" d="M-6 306h30M576 306h30" />
      <g className="sun" data-arc-sun transform="translate(77 121)">
        <circle r="26" />
        <circle r="12" />
      </g>
    </svg>
  );
}

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const p = c.photo(hero.image);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 48 ? "is-s" : plain.length > 26 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const w = words(c);
  const offer = offerWords(c, 4).slice(0, 3);
  return (
    <section className={`so-hero${p ? "" : " is-solo"}`}>
      <div className="so-sky" aria-hidden="true" />
      {!p ? (
        <svg className="so-rise" viewBox="0 0 1100 560" data-arc data-from=".3" data-to=".7" aria-hidden="true">
          <path className="o1" d="M20 560 A530 530 0 0 1 1080 560" />
          <path className="o2" d="M120 560 A430 430 0 0 1 980 560" />
          <path className="lit" d="M20 560 A530 530 0 0 1 1080 560" data-arc-path />
          <g className="sun" data-arc-sun transform="translate(239 131)">
            <circle r="30" />
            <circle r="13" />
          </g>
        </svg>
      ) : null}
      <div className="so-wrap so-hero-in">
        <div className="so-hero-copy">
          {hero.eyebrow || c.spec.business.openingHours?.length ? (
            <div className="so-hero-top" style={i(0)}>
              {hero.eyebrow ? <Kick rv={false}>{hero.eyebrow}</Kick> : null}
              <NowBadge c={c} className="so-now" />
            </div>
          ) : null}
          <h1 className={size} style={i(1)}>
            {em(hero.headline)}
          </h1>
          <p className="so-lede" style={i(2)}>
            {hero.subheadline}
          </p>
          <div className="so-ctas" style={i(3)}>
            <a href={hero.primaryCta.href} className="btn so-fill">
              {hero.primaryCta.label} <Arrow />
            </a>
            {hero.secondaryCta ? (
              <a href={hero.secondaryCta.href} className="btn so-alt">
                {hero.secondaryCta.label}
              </a>
            ) : null}
          </div>
          {!p && offer.length ? (
            <ul className="so-words" style={i(4)}>
              {offer.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : null}
          {facts.length ? (
            <dl className="so-facts" style={i(5)}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
        {p ? (
          <div className="so-hero-art">
            <Orbit />
            <figure className="so-hero-pic">
              <Pic p={p} eager sizes="(min-width: 980px) 40vw, 92vw" />
            </figure>
            {offer.length ? (
              <div className="so-glass">
                <small>{w.whatWeDo}</small>
                <ul>
                  {offer.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {hero.note ? (
              <p className="so-note" aria-hidden="true">
                {hero.note}
              </p>
            ) : null}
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
  return (
    <footer className="so-foot">
      <svg className="so-horizon" viewBox="0 0 1400 260" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
        <path className="ar" d="M100 260 A600 600 0 0 1 1300 260" />
        <path className="ar2" d="M260 260 A440 440 0 0 1 1140 260" />
        <path className="ar" d="M420 260 A280 280 0 0 1 980 260" />
        <circle className="sun" cx="1150" cy="118" r="9" />
      </svg>
      <div className="so-wrap">
        <div className="so-foot-top">
          <p className="so-foot-name" aria-hidden="true">
            {name.slice(0, -1)}
            <span>{name.slice(-1)}</span>
          </p>
          {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
          <a href={cta.href} className="btn so-fill">
            {cta.label} <Arrow />
          </a>
        </div>
        <div className="so-foot-grid">
          <div>
            <h3>{c.t.explore}</h3>
            {navOf(c).map((n) => (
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
        <Legal c={c} className="so-legal" />
      </div>
    </footer>
  );
}

/** Sun → panel → home → socket: a small diagram of where the energy goes, for energy businesses only. */
function Flow() {
  return (
    <svg className="so-flow" viewBox="0 0 440 150" data-flow aria-hidden="true">
      <g transform="translate(36 52)">
        <path className="rays" d="M0-30v-8M0 30v8M-30 0h-8M30 0h8M-21-21l-6-6M21 21l6 6M-21 21l-6 6M21-21l6-6" />
        <circle className="sn" r="20" />
      </g>
      <path className="ln" d="M64 66 C100 90 116 96 142 96" />
      <g transform="translate(146 70)">
        <path className="bx" d="M10 0h74l-12 46H-2Z" />
        <path className="cl" d="M34 0l-6 46M58 0l-6 46M5 15h76M1 31h76" />
      </g>
      <path className="ln" d="M232 96 C258 96 266 92 286 86" />
      <g transform="translate(292 44)">
        <path className="bx" d="M0 30 L32 4 L64 30 V76 H0Z" />
        <path className="cl" d="M24 76V52h16v24" />
      </g>
      <path className="ln" d="M360 98 C380 106 388 110 398 110" />
      <g transform="translate(402 96)">
        <rect className="bx" width="26" height="30" rx="6" />
        <path className="cl" d="M9 10v6M17 10v6" />
      </g>
    </svg>
  );
}

function services(s: SectionOf<"services">, c: Ctx) {
  const w = words(c);
  const book = bookingOf(c);
  const canPick = book && book.kind === "quote" ? new Set(book.options) : new Set<string>();
  const flow = isEnergy(c);
  const panel = (it: (typeof s.items)[number], n: number, solo = false) => {
    const p = c.photo(`art:svc${n}`);
    const meta = [it.duration, it.price].filter(Boolean) as string[];
    return (
      <article
        key={n}
        className={`so-svc-panel${solo ? " so-svc-one" : ""}`}
        {...(solo ? { "data-rv": "" } : { role: "tabpanel", id: `${s.id}-p${n}`, "aria-labelledby": `${s.id}-t${n}`, hidden: n > 0, tabIndex: 0 })}
      >
        {p ? (
          <figure className="so-svc-pic">
            <Pic p={p} sizes="(min-width: 900px) 52vw, 100vw" />
          </figure>
        ) : (
          <div className="so-svc-art" aria-hidden="true">
            <span>
              <Icon name={it.icon} />
            </span>
          </div>
        )}
        <div className="so-svc-body">
          <small>{String(n + 1).padStart(2, "0")}</small>
          <h3>{it.title}</h3>
          <p>{it.description}</p>
          {meta.length || book ? (
            <div className="so-svc-foot">
              <div className="so-meta">
                {it.duration ? <span>{it.duration}</span> : null}
                {it.price ? (
                  <span>
                    <b>{it.price}</b>
                  </span>
                ) : null}
              </div>
              {book ? (
                <a href={`#${book.id}`} className="so-text" data-to-cfg={canPick.has(it.title) ? it.title : undefined}>
                  {canPick.has(it.title) ? w.toQuote : c.t.submit[book.kind]} <Arrow />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
    );
  };
  return (
    <section className="so-sec so-tint" id={s.id}>
      <div className="so-wrap">
        <div className={`so-svc-top${flow ? " has-flow" : ""}`}>
          <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} />
          {flow ? (
            <div data-rv style={i(2)}>
              <Flow />
            </div>
          ) : null}
        </div>
        {s.items.length > 1 ? (
          <div className="so-svc" data-rv>
            <div className="so-svc-list" role="tablist" aria-label={s.title.replace(/\*/g, "")}>
              {s.items.map((it, n) => (
                <button key={n} type="button" role="tab" id={`${s.id}-t${n}`} aria-controls={`${s.id}-p${n}`} aria-selected={n === 0} tabIndex={n === 0 ? 0 : -1}>
                  <small>{String(n + 1).padStart(2, "0")}</small>
                  <span>{it.title}</span>
                  <Arrow />
                </button>
              ))}
            </div>
            <div>{s.items.map((it, n) => panel(it, n))}</div>
          </div>
        ) : (
          panel(s.items[0], 0, true)
        )}
      </div>
    </section>
  );
}

/** The way of working as a day path: the steps sit on the sun's arc, lit one by one as it rises. */
function process(s: SectionOf<"process">, c: Ctx) {
  const n = s.steps.length;
  return (
    <section className="so-sec" id={s.id}>
      <div className="so-wrap">
        <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} center />
        <div className="so-path" data-path style={css({ "--n": n })}>
          <div className="so-path-arc" aria-hidden="true">
            <svg viewBox="0 0 1000 300" preserveAspectRatio="none">
              <defs>
                <linearGradient id={`${s.id}-g`} x1="0" x2="1">
                  <stop offset="0" stopColor="#ffc23d" />
                  <stop offset="1" stopColor="#2bb673" />
                </linearGradient>
              </defs>
              <path className="hz" d="M0 300H1000" vectorEffect="non-scaling-stroke" />
              <path className="base" d="M0 300 A500 300 0 0 1 1000 300" vectorEffect="non-scaling-stroke" data-arc-path />
              <path className="lit" d="M0 300 A500 300 0 0 1 1000 300" vectorEffect="non-scaling-stroke" pathLength={1} style={{ stroke: `url(#${s.id}-g)` }} />
            </svg>
            <span className="so-path-sun" />
          </div>
          <span className="so-path-rail" aria-hidden="true">
            <i />
          </span>
          <ol>
            {s.steps.map((st, k) => {
              const x = (k + 0.5) / n;
              const y = 1 - Math.sqrt(Math.max(0, 1 - (2 * x - 1) ** 2));
              return (
                <li key={k} className="so-step" data-x={x.toFixed(4)} style={css({ "--y": y.toFixed(4) })} data-rv>
                  <span className="so-node" aria-hidden="true">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <h3>{st.title}</h3>
                  <p>{st.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

const RoofIcon = ({ k }: { k: number }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {k === 0 ? <path d="M3 17L16 6l13 11M7 14v12h18V14M10 13.5l6-5 6 5" /> : k === 1 ? <path d="M4 11h24M6 11v15h20V11M9 8h14l2 3H7z" /> : <path d="M12 12a4 4 0 1 1 5.5 3.7c-1 .5-1.5 1.2-1.5 2.3M16 23v.5M16 3a13 13 0 1 1 0 26 13 13 0 0 1 0-26z" />}
  </svg>
);

/** The quote configurator: the visitor's own answers, step by step, gathered into a summary and the request form. */
function Configurator({ s, c }: { s: SectionOf<"booking">; c: Ctx }) {
  const w = words(c);
  const energy = isEnergy(c);
  const uid = `cfg-${s.id}`;
  const chips = (group: string, values: string[], opts: { multi?: boolean; small?: boolean; icons?: boolean; labels?: string[] } = {}) => (
    <div className={`so-chips${opts.small ? " is-sm" : ""}`} data-group={group} data-multi={opts.multi ? "" : undefined}>
      {values.map((v, k) => (
        <button key={v} type="button" className="so-chip" aria-pressed="false" data-v={v} aria-label={opts.labels?.[k]}>
          {opts.icons ? <RoofIcon k={k} /> : null}
          {v}
        </button>
      ))}
    </div>
  );
  type Step = { key: string; title: string; body: ReactNode };
  const steps: Step[] = [];
  if (s.options.length)
    steps.push({
      key: "what",
      title: w.steps.what,
      body: (
        <fieldset className="so-q">
          <legend>
            {w.q.what}
            <small>{w.q.whatHint}</small>
          </legend>
          {chips("what", s.options, { multi: true })}
        </fieldset>
      ),
    });
  if (energy) {
    steps.push({
      key: "roof",
      title: w.steps.roof,
      body: (
        <div className="so-roof">
          <fieldset className="so-q">
            <legend>{w.q.roof}</legend>
            {chips("roof", w.roofs, { icons: true })}
          </fieldset>
          <fieldset className="so-q" data-group="facing">
            <legend>{w.q.facing}</legend>
            <div className="so-compass">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle className="ring" cx="50" cy="50" r="50" />
                <circle className="ring2" cx="50" cy="50" r="34" />
                <path className="path" d="M84 50 A34 34 0 0 1 16 50" />
                <g className="needle">
                  <path d="M50 18 L54.5 50 H45.5Z" />
                </g>
                <circle className="hub" cx="50" cy="50" r="6" />
                <circle className="hub2" cx="50" cy="50" r="2.6" />
              </svg>
              {w.dirs.map(([abbr, full], k) => {
                const a = (k * 45 * Math.PI) / 180;
                return (
                  <button key={abbr} type="button" aria-pressed="false" data-v={full} data-deg={k * 45} aria-label={full} style={css({ "--cx": `${(50 + Math.sin(a) * 41.5).toFixed(2)}%`, "--cy": `${(50 - Math.cos(a) * 41.5).toFixed(2)}%` })}>
                    {abbr}
                  </button>
                );
              })}
            </div>
            <div className="so-chips">
              <button type="button" className="so-chip" aria-pressed="false" data-v={w.unknown}>
                {w.unknown}
              </button>
            </div>
            <p className="so-compass-cap">{w.q.facingCap}</p>
          </fieldset>
        </div>
      ),
    });
    steps.push({
      key: "use",
      title: w.steps.use,
      body: (
        <>
          <fieldset className="so-q">
            <legend>{w.q.people}</legend>
            {chips("people", ["1", "2", "3", "4", "5", "6+"], { small: true, labels: ["1", "2", "3", "4", "5", "6+"].map((x) => `${x} ${c.t.persons}`) })}
          </fieldset>
          <div className="so-kwh">
            <label htmlFor={`${uid}-kwh`}>
              {w.q.usage}
              <small>{w.q.usageHint}</small>
            </label>
            <div>
              <input id={`${uid}-kwh`} type="text" inputMode="numeric" autoComplete="off" data-kwh />
              <span aria-hidden="true">kWh</span>
            </div>
          </div>
          <fieldset className="so-q">
            <legend>{w.q.battery}</legend>
            {chips("battery", w.battery)}
          </fieldset>
        </>
      ),
    });
  } else {
    steps.push({
      key: "place",
      title: w.steps.place,
      body: (
        <fieldset className="so-q">
          <legend>{w.q.place}</legend>
          {chips("place", w.places)}
        </fieldset>
      ),
    });
  }
  steps.push({
    key: "when",
    title: w.steps.when,
    body: (
      <fieldset className="so-q">
        <legend>{w.q.when}</legend>
        {chips("when", w.whens)}
      </fieldset>
    ),
  });
  steps.push({
    key: "you",
    title: w.steps.you,
    body: (
      <div className="so-cfg-form">
        <DemoForm c={c} kind="quote" options={s.options} uid={`f-${s.id}`} />
      </div>
    ),
  });
  const rows: [string, string][] = [
    ...(s.options.length ? ([["what", w.sum.what]] as [string, string][]) : []),
    ...((energy
      ? [
          ["roof", w.sum.roof],
          ["facing", w.sum.facing],
          ["people", w.sum.people],
          ["usage", w.sum.usage],
          ["battery", w.sum.battery],
        ]
      : [["place", w.sum.place]]) as [string, string][]),
    ["when", w.sum.when],
  ];
  return (
    <div className="so-cfg" data-cfg data-rv>
      <div className="so-cfg-main">
        <ol className="so-cfg-dots">
          {steps.map((st, k) => (
            <li key={st.key} aria-current={k === 0 ? "step" : undefined}>
              <span>
                {String(k + 1).padStart(2, "0")} {st.title}
              </span>
            </li>
          ))}
        </ol>
        {steps.map((st, k) => (
          <div key={st.key} className={`so-step-box${k === 0 ? " is-on" : ""}`} role="group" aria-labelledby={`${uid}-h${k}`}>
            <h3 id={`${uid}-h${k}`} tabIndex={-1}>
              {st.title}
            </h3>
            {st.body}
          </div>
        ))}
        <div className="so-cfg-nav">
          <button type="button" className="so-back" data-prev disabled>
            <Arrow />
            {w.back}
          </button>
          <button type="button" className="btn so-fill" data-next>
            {w.next} <Arrow />
          </button>
        </div>
      </div>
      <aside className="so-sum" aria-label={w.summary}>
        <div className="so-sum-top">
          <svg className="so-sum-arc" viewBox="0 0 100 56" aria-hidden="true">
            <path className="base" d="M6 50 A44 44 0 0 1 94 50" />
            <path className="lit" d="M6 50 A44 44 0 0 1 94 50" pathLength={1} data-arc-path />
            <circle className="sun" cx="6" cy="50" r="7" />
          </svg>
          <div>
            <p data-steplabel data-tpl={w.stepTpl} aria-live="polite">
              {w.stepTpl.replace("{a}", "1").replace("{b}", String(steps.length))}
            </p>
            <h3>{w.summary}</h3>
          </div>
        </div>
        <dl>
          {rows.map(([k, label]) => (
            <div key={k}>
              <dt>{label}</dt>
              <dd data-sum={k} data-empty={w.empty}>
                {w.empty}
              </dd>
            </div>
          ))}
        </dl>
        <p>{w.sumNote}</p>
      </aside>
    </div>
  );
}

export const solaris: Family = {
  key: "solaris",
  root: "d-solaris",
  fonts: ["Red Hat Display", "Inter Tight", "IBM Plex Mono"],
  themeColor: "#ffffff",
  accent: "#2bb673",
  onAccent: "#0b1f33",
  css: "",
  extra: CSS,
  js: TODAY_JS + JS,
  cls: { wrap: "so-wrap", eyebrow: "so-kick", btn: "so-fill", btnAlt: "so-alt", btnText: "so-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    services,
    process,
    about: (s, c) => {
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="so-sec" id={s.id}>
          <div className="so-wrap">
            <div className={`so-about${a ? "" : " is-solo"}`}>
              {a ? (
                <div className="so-about-pics" data-rv>
                  <svg className="so-ring" viewBox="0 0 200 110" aria-hidden="true">
                    <path d="M6 104 A94 94 0 0 1 194 104" pathLength={1} />
                    <circle cx="160" cy="36" r="6" />
                  </svg>
                  <figure className="so-arch" data-px>
                    <Pic p={a} sizes="(min-width: 980px) 36vw, 86vw" />
                  </figure>
                  {b ? (
                    <figure className="so-round">
                      <Pic p={b} sizes="(min-width: 980px) 16vw, 38vw" />
                    </figure>
                  ) : null}
                </div>
              ) : null}
              <div className="so-about-copy">
                <Head kicker={c.t.kick.about} title={s.title} />
                <p className="so-lead" data-rv>
                  {first}
                </p>
                {rest.map((x, n) => (
                  <p key={n} data-rv>
                    {x}
                  </p>
                ))}
                {s.highlights.length ? (
                  <ul className="so-checks">
                    {s.highlights.map((h, n) => (
                      <li key={h} data-rv style={i(n)}>
                        <span aria-hidden="true">
                          <Check />
                        </span>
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
    features: (s, c) => (
      <section className="so-sec" id={s.id}>
        <div className="so-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className={`so-feats n${s.items.length}`}>
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <div className="so-feat">
                  <div className="so-feat-top">
                    <span className="so-cell" aria-hidden="true">
                      <Icon name={it.icon} />
                    </span>
                    <small aria-hidden="true">{String(n + 1).padStart(2, "0")}</small>
                  </div>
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
      const strip = `${s.id}-strip`;
      return (
        <section className="so-sec" id={s.id}>
          <div className="so-wrap">
            <div className="so-gal-head">
              <Head kicker={c.t.kick.gallery} title={s.title} />
              {pics.length > 1 ? (
                <div className="so-arrows" data-rv>
                  <button type="button" data-scroll="prev" aria-controls={strip} aria-label={w.prevPic}>
                    <Arrow />
                  </button>
                  <button type="button" data-scroll="next" aria-controls={strip} aria-label={w.nextPic}>
                    <Arrow />
                  </button>
                </div>
              ) : null}
            </div>
            <div className={`so-strip${pics.length === 1 ? " is-one" : ""}`} id={strip} data-rv>
              {pics.slice(0, 9).map((p, n) => (
                <figure key={n}>
                  <Pic p={p} sizes="(min-width: 700px) 44vw, 82vw" />
                  <small aria-hidden="true">
                    {String(n + 1).padStart(2, "0")} / {String(Math.min(pics.length, 9)).padStart(2, "0")}
                  </small>
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    },
    statement: (s, c) => (
      <section className="so-sec so-statement" id={s.id}>
        <div className="so-wrap">
          <div data-rv>
            <svg viewBox="0 0 380 110" aria-hidden="true">
              <path d="M10 106 A180 180 0 0 1 370 106" />
              <path className="lit" d="M10 106 A180 180 0 0 1 370 106" pathLength={1} />
              <circle cx="190" cy="16" r="9" />
            </svg>
          </div>
          {s.note ? <Kick>{s.note}</Kick> : null}
          <h2 data-rv>{em(s.title)}</h2>
        </div>
      </section>
    ),
    booking: (s, c) =>
      s.kind === "quote" ? (
        <section className="so-sec so-cfg-sec" id={s.id}>
          <div className="so-wrap">
            <Head kicker={words(c).quote} title={s.title} intro={s.body} />
            <Configurator s={s} c={c} />
          </div>
        </section>
      ) : (
        <section className="so-sec so-cfg-sec" id={s.id}>
          <div className="so-wrap so-book">
            <div className="so-contact-copy" style={{ color: "inherit" }}>
              <Head kicker={s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} intro={s.body} />
              <Reach c={c} />
            </div>
            <div className="so-card" data-rv>
              <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />
            </div>
          </div>
        </section>
      ),
    faq: (s, c) => {
      const href = quoteHref(c);
      return (
        <section className="so-sec" id={s.id}>
          <div className="so-wrap so-faq">
            <div className="so-faq-side">
              <Head kicker={c.t.kick.faq} title={s.title} />
              {href ? (
                <p className="so-faq-ask" data-rv>
                  <span>{words(c).ask}</span>
                  <a href={href.href} className="so-text">
                    {href.label} <Arrow />
                  </a>
                </p>
              ) : null}
            </div>
            <div className="so-acc" data-acc>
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
      );
    },
    cta: (s, c) => (
      <section className="so-sec" id={s.id}>
        <div className="so-wrap">
          <div className="so-cta" data-rv>
            <svg className="so-sunrise" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
              <defs>
                <radialGradient id={`${s.id}-sun`} cx="50%" cy="100%" r="100%">
                  <stop offset="0" stopColor="#ffe08a" />
                  <stop offset=".55" stopColor="#ffc23d" />
                  <stop offset="1" stopColor="#f5a524" />
                </radialGradient>
              </defs>
              <path className="ar" d="M100 260 A500 500 0 0 1 1100 260" />
              <path className="ar2" d="M250 260 A350 350 0 0 1 950 260" />
              <path className="ar" d="M400 260 A200 200 0 0 1 800 260" />
              <circle className="glow" cx="600" cy="260" r="160" />
              <path className="sun" d="M510 260 A90 90 0 0 1 690 260Z" style={{ fill: `url(#${s.id}-sun)` }} />
              <path className="hz" d="M0 259.5H1200" />
            </svg>
            <h2>{em(s.title)}</h2>
            {s.body ? <p>{s.body}</p> : null}
            <a href={s.cta.href} className="btn so-fill" {...(/^https?:/.test(s.cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {s.cta.label} <Arrow />
            </a>
          </div>
        </div>
      </section>
    ),
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className="so-sec" id={s.id}>
          <div className="so-wrap">
            <div className={`so-show${p ? "" : " is-plain"}`}>
              {p ? (
                <div className="so-show-media" data-px>
                  <Pic p={p} sizes="100vw" />
                </div>
              ) : null}
              <div className="so-glass" data-rv>
                <h2>{em(s.title)}</h2>
                {s.body ? <p>{s.body}</p> : null}
                {s.cta ? (
                  <p>
                    <Btn c={c} href={s.cta.href}>
                      {s.cta.label}
                    </Btn>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      );
    },
    hours: (s, c) => (
      <section className="so-sec so-tint" id={s.id}>
        <div className="so-wrap so-visit">
          <div className="so-contact-copy">
            <Head kicker={c.t.kick.hours} title={s.title} intro={s.note || undefined} />
            <Reach c={c} />
          </div>
          {c.spec.business.openingHours?.length ? (
            <DayCard c={c} />
          ) : (
            <p className="z-note" data-rv>
              {c.t.hoursTbc}
            </p>
          )}
        </div>
      </section>
    ),
    contact: (s, c) => {
      const hours = !c.spec.sections.some((x) => x.type === "hours") && Boolean(c.spec.business.openingHours?.length);
      const book = bookingOf(c);
      const side = s.showForm ? (
        <div className="so-daycard" data-rv>
          <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
        </div>
      ) : hours ? (
        <DayCard c={c} />
      ) : null;
      return (
        <section className="so-sec" id={s.id}>
          <div className="so-wrap">
            <div className={`so-contact${side ? "" : " is-solo"}`}>
              <div className="so-contact-copy">
                <Head kicker={c.t.kick.contact} title={s.title} intro={s.body || undefined} />
                <ReachList c={c} />
                {s.showForm && hours ? <DayCard c={c} /> : null}
                {!s.showForm && book ? (
                  <p data-rv>
                    <a href={`#${book.id}`} className="btn so-alt">
                      {c.t.submit[book.kind]} <Arrow />
                    </a>
                  </p>
                ) : null}
              </div>
              {side}
            </div>
          </div>
        </section>
      );
    },
  },
};
