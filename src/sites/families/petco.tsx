import type { SiteSpec } from "@/lib/site-spec";
import { Btn, DemoForm, em, heroFacts, Hours, i, Icon, Initial, Legal, long, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Pet & Co: an original template (no portfolio demo) for pet shops with a grooming salon,
 * daycare or other animal services. Friendly, but premium: warm cream and sand, terracotta,
 * honey and a deep teal, a rounded display face (Fredoka) set tight and sleek, with phrases in
 * an italic serif (Instrument Serif) and a quiet grotesk for reading (Hanken Grotesk).
 * Everything is built from circles and soft waves: the opening holds the photographs in round
 * frames orbited by a ring of type that turns as you scroll, sections in teal arrive and leave
 * on a wave, the services sit as cards with a round portrait, the shop is an index whose rows
 * bring their product photograph into an arched frame, and the appointment form has an animal
 * choice and a live summary ticket. A service card's book button fills in the form for you.
 */

const CSS = `
.d-petco{--cream:#fbf4ea;--sand:#f4e6d0;--sand2:#ecdabd;--paper:#fffaf3;--teal:#123f3c;--teal2:#1c5651;--teal3:#2a6b64;--ink:#1b2b29;--dim:#5a625f;--terra:#ad452c;--terra2:#c0573a;--honey:#e8a838;--honey-l:#f6d9a0;--line:rgba(27,43,41,.13);--line-d:rgba(251,244,234,.16);--dim-d:rgba(251,244,234,.76);--pad:clamp(18px,4.4vw,64px);--disp:"Fredoka",ui-rounded,system-ui,sans-serif;--body:"Hanken Grotesk",system-ui,sans-serif;--ser:"Instrument Serif",Georgia,serif;--ease:cubic-bezier(.2,.8,.2,1);--soft:cubic-bezier(.34,1.4,.64,1);--r:30px;--z-bg2:var(--paper);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--terra);--z-on-accent:var(--cream);--z-display:var(--disp);--z-display-weight:600;--z-radius:28px;--z-field-radius:16px;--z-ico-radius:50%;--z-sec:clamp(84px,9vw,140px);--z-h3:clamp(20px,1.6vw,24px);--z-statement:clamp(30px,4vw,60px);background:var(--cream);color:var(--ink);font-family:var(--body);font-size:clamp(15.5px,1vw,17px);line-height:1.65}
.d-petco ::selection{background:var(--honey);color:var(--teal)}
.d-petco [hidden]{display:none!important}
.d-petco section[id]{scroll-margin-top:96px}
.d-petco h1,.d-petco h2,.d-petco h3{font-family:var(--disp);font-weight:600;line-height:1.02;letter-spacing:-.025em;overflow-wrap:break-word;text-wrap:balance}
.d-petco h1 em,.d-petco h2 em,.d-petco h3 em{font-family:var(--ser);font-style:italic;font-weight:400;letter-spacing:-.01em;font-size:1.08em;line-height:.9;color:var(--terra)}
.d-petco h2{font-size:clamp(36px,4.6vw,68px)}
.d-petco h2.is-long{font-size:clamp(30px,3.4vw,50px)}
.d-petco .pc-wrap{position:relative;width:min(100%,1320px);margin-inline:auto;padding-inline:var(--pad)}
.d-petco .pc-kick{display:inline-flex;align-items:center;gap:10px;font-size:12.5px;font-weight:700;letter-spacing:.16em;line-height:1.3;text-transform:uppercase;color:var(--terra)}
.d-petco .pc-kick::before{content:"";flex:none;width:9px;height:9px;border-radius:50%;background:var(--honey);box-shadow:14px 0 0 -2px var(--terra);margin-right:12px}
.d-petco .btn{position:relative;border:0;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 10px 0 26px;border-radius:999px;font-family:var(--body);font-size:15.5px;font-weight:600;line-height:1.2;text-align:center;transition:background-color .3s,color .3s,box-shadow .3s,transform .5s var(--soft)}
.d-petco .btn:not(:has(.pc-arr)){padding:0 28px}
.d-petco .pc-arr{display:grid;flex:none;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--cream);color:var(--terra);overflow:hidden;transition:transform .5s var(--soft)}
.d-petco .pc-arr svg{width:16px;height:16px;transition:transform .45s var(--ease)}
.d-petco .btn:hover .pc-arr svg{animation:pc-zip .55s var(--ease)}
.d-petco .pc-fill{background:var(--terra);color:var(--cream);box-shadow:0 14px 28px -18px rgba(173,69,44,.9)}
.d-petco .pc-fill:hover{background:var(--terra2);transform:translateY(-2px)}
.d-petco .pc-alt{background:transparent;color:var(--teal);box-shadow:inset 0 0 0 1.5px var(--teal)}
.d-petco .pc-alt:hover{background:var(--teal);color:var(--cream);transform:translateY(-2px)}
.d-petco .pc-alt .pc-arr{background:var(--teal);color:var(--cream)}
.d-petco .pc-alt:hover .pc-arr{background:var(--cream);color:var(--teal)}
.d-petco .pc-text{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;color:var(--terra);text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:6px}
.d-petco .pc-text:hover{color:var(--teal)}
.d-petco .pc-hdr{position:sticky;top:0;z-index:70;padding:10px 0 0}
.d-petco .pc-bar{display:flex;align-items:center;gap:clamp(10px,1.4vw,20px);min-height:66px;padding:8px 8px 8px 10px;border-radius:22px;background:var(--teal);color:var(--cream);box-shadow:0 18px 40px -30px rgba(18,63,60,.9);transition:box-shadow .4s,border-radius .4s}
.d-petco.is-scrolled .pc-bar{box-shadow:0 22px 44px -22px rgba(18,63,60,.75)}
.d-petco .pc-logo{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto;padding-right:6px}
.d-petco .pc-logo>span:last-child{overflow:hidden;font-family:var(--disp);font-size:clamp(19px,1.6vw,23px);font-weight:600;line-height:1.05;letter-spacing:-.02em;text-overflow:ellipsis;white-space:nowrap}
.d-petco .pc-mark{position:relative;display:grid;flex:none;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--honey);color:var(--teal);font-family:var(--disp);font-size:24px;font-weight:600;line-height:1;transition:transform .6s var(--soft)}
.d-petco .pc-mark::after{content:"";position:absolute;right:-3px;bottom:-3px;width:14px;height:14px;border:3px solid var(--teal);border-radius:50%;background:var(--terra)}
.d-petco .pc-logo:hover .pc-mark{transform:rotate(-14deg) scale(1.05)}
.d-petco .pc-links{position:relative;display:none;align-items:center;gap:2px}
.d-petco .pc-links a{position:relative;display:inline-flex;align-items:center;min-height:44px;padding:0 15px;border-radius:999px;font-size:15px;font-weight:500;color:var(--dim-d);transition:color .25s,background-color .25s}
.d-petco .pc-links a::after{content:"";position:absolute;left:50%;bottom:5px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:var(--honey);transform:scale(0);transition:transform .45s var(--soft)}
.d-petco .pc-links a:hover{color:var(--cream);background:rgba(251,244,234,.07)}
.d-petco .pc-links a[aria-current="true"]{color:var(--cream)}
.d-petco .pc-links a[aria-current="true"]::after{transform:scale(1)}
.d-petco .pc-hcta{display:none;min-height:50px}
.d-petco .pc-hcta .pc-arr{width:32px;height:32px}
.d-petco .pc-burger{position:relative;display:inline-flex;flex:none;align-items:center;gap:10px;min-height:50px;padding:0 18px 0 20px;border:0;border-radius:16px;background:var(--honey);color:var(--teal);font-size:15px;font-weight:600}
.d-petco .pc-burger i{position:relative;display:block;width:18px;height:12px}
.d-petco .pc-burger i::before,.d-petco .pc-burger i::after{content:"";position:absolute;left:0;right:0;height:2px;border-radius:2px;background:currentColor;transition:transform .45s var(--soft),top .3s}
.d-petco .pc-burger i::before{top:1px}
.d-petco .pc-burger i::after{top:9px;right:5px}
.d-petco.menu-open .pc-burger i::before{top:5px;transform:rotate(45deg)}
.d-petco.menu-open .pc-burger i::after{top:5px;right:0;transform:rotate(-45deg)}
@media (min-width:1080px){.d-petco .pc-links,.d-petco .pc-hcta{display:inline-flex}.d-petco .pc-burger{display:none}}
.d-petco .pc-sheet{position:fixed;inset:0;z-index:65;display:grid;align-content:start;padding:104px var(--pad) calc(96px + env(safe-area-inset-bottom));overflow-y:auto;background:var(--teal);color:var(--cream);clip-path:circle(0 at var(--mx,92%) var(--my,44px));visibility:hidden;transition:clip-path .7s var(--ease),visibility 0s .7s}
.d-petco .pc-sheet.is-open{clip-path:circle(150% at var(--mx,92%) var(--my,44px));visibility:visible;transition:clip-path .8s var(--ease)}
.d-petco .pc-sheet nav{display:grid;margin-bottom:28px;border-top:1px solid var(--line-d)}
.d-petco .pc-sheet nav a{display:flex;align-items:baseline;gap:16px;min-height:64px;padding:12px 0;border-bottom:1px solid var(--line-d);font-family:var(--disp);font-size:clamp(30px,8.4vw,48px);font-weight:600;line-height:1.05;letter-spacing:-.02em;opacity:0;transform:translateY(18px);transition:opacity .4s,transform .6s var(--ease)}
.d-petco .pc-sheet nav a span{flex:none;width:2.2em;font-family:var(--ser);font-size:.5em;font-style:italic;font-weight:400;letter-spacing:0;color:var(--honey)}
.d-petco .pc-sheet.is-open nav a{opacity:1;transform:none;transition-delay:calc(.2s + var(--i,0) * 55ms)}
.d-petco .pc-sheet .btn{justify-self:start}
.d-petco .pc-sheet-foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;margin-top:28px;font-size:15px;color:var(--dim-d)}
.d-petco .pc-sheet-foot a{display:inline-flex;align-items:center;min-height:44px;color:var(--cream)}
.d-petco .pc-now{display:inline-flex;align-items:center;gap:8px;padding:5px 12px 5px 9px;border-radius:999px;background:var(--paper);font-size:13px;font-weight:600;letter-spacing:0;text-transform:none;line-height:1.3;color:var(--teal)}
.d-petco .pc-now::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px rgba(42,107,100,.18)}
.d-petco .pc-now.is-closed{color:var(--terra)}
.d-petco .pc-now.is-closed::before{box-shadow:0 0 0 4px rgba(173,69,44,.16)}
.d-petco .pc-hero{position:relative;padding:clamp(28px,4vw,64px) 0 clamp(80px,8vw,120px);background:var(--sand);margin-top:-76px;padding-top:calc(76px + clamp(28px,4vw,64px))}
.d-petco .pc-hero-in{display:grid;gap:clamp(34px,5vw,72px);align-items:center}
@media (min-width:1000px){.d-petco .pc-hero-in{grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr)}}
.d-petco .pc-hero-copy{display:grid;gap:24px;justify-items:start}
.d-petco .pc-hero-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}
.d-petco .pc-hero h1{max-width:13ch;font-size:clamp(46px,6.4vw,100px);line-height:.98;letter-spacing:-.035em;color:var(--teal)}
.d-petco .pc-hero h1.is-m{max-width:15ch;font-size:clamp(42px,5.2vw,82px)}
.d-petco .pc-hero h1.is-s{max-width:18ch;font-size:clamp(36px,4.1vw,64px);line-height:1.02}
.d-petco .pc-hero h1 em{display:inline;color:var(--terra)}
.d-petco .pc-lede{max-width:44ch;font-size:clamp(16.5px,1.25vw,19px);line-height:1.6;color:var(--ink)}
.d-petco .pc-ctas{display:flex;flex-wrap:wrap;gap:12px}
.d-petco .pc-facts{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:6px;padding-top:20px;border-top:1px solid var(--line);font-size:14.5px;color:var(--dim)}
.d-petco .pc-facts>div{display:flex;align-items:center;gap:10px}
.d-petco .pc-facts svg{flex:none;width:18px;height:18px;color:var(--terra)}
.d-petco .pc-facts dt{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.d-petco .pc-facts dd{margin:0}
.d-petco .pc-facts a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--honey);text-underline-offset:4px}
.d-petco .pc-orbit{position:relative;width:min(100%,620px);aspect-ratio:1;justify-self:center}
.d-petco .pc-sun{position:absolute;left:3%;top:8%;width:50%;aspect-ratio:1;border-radius:50%;background:var(--honey);animation:pc-pop 1.1s var(--soft) .1s both}
.d-petco .pc-c1{position:absolute;right:6%;top:6%;width:74%;aspect-ratio:1;overflow:hidden;border-radius:50%;background:var(--sand2);animation:pc-pop 1.2s var(--soft) .2s both}
.d-petco .pc-c1 img,.d-petco .pc-c2 img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.d-petco .pc-c1:hover img{transform:scale(1.05)}
.d-petco .pc-ring{position:absolute;right:0;top:0;width:86%;aspect-ratio:1;overflow:visible;color:var(--teal);transform:rotate(calc(var(--p,0) * -50deg));animation:pc-fade 1s var(--ease) .6s both}
.d-petco .pc-ring text{font-family:var(--body);font-size:9.6px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;fill:currentColor}
.d-petco .pc-c2{position:absolute;left:0;bottom:2%;width:38%;aspect-ratio:1;overflow:hidden;border:clamp(6px,.8vw,10px) solid var(--sand);border-radius:50%;background:var(--sand2);animation:pc-pop 1.1s var(--soft) .45s both}
.d-petco .pc-c2:hover img{transform:scale(1.08)}
.d-petco .pc-seal{position:absolute;right:3%;bottom:2%;display:grid;place-items:center;width:30%;aspect-ratio:1;padding:5%;border-radius:50%;background:var(--terra);color:var(--cream);font-family:var(--disp);font-size:clamp(13px,1.15vw,17px);font-weight:500;line-height:1.15;text-wrap:balance;text-align:center;transform:rotate(-10deg);animation:pc-seal 1s var(--soft) .8s both}
.d-petco .pc-orbit.is-type .pc-c1{display:grid;place-items:center;background:var(--teal);color:var(--honey);font-family:var(--disp);font-size:clamp(120px,16vw,240px);font-weight:600;line-height:1}
.d-petco .pc-orbit.is-type .pc-c1 .fam-emblem{width:46%;height:46%}
.d-petco .pc-wv{position:absolute;left:0;width:100%;height:clamp(28px,4vw,56px);color:var(--cream);pointer-events:none}
.d-petco .pc-wv path{fill:currentColor}
.d-petco .pc-wv-b{bottom:-1px}
.d-petco .pc-wv-t{top:calc(-1 * clamp(28px,4vw,56px) + 1px);transform:scaleY(1)}
.d-petco .pc-wv-u{bottom:calc(-1 * clamp(28px,4vw,56px) + 1px);transform:scale(-1,-1)}
.d-petco .pc-hero.to-teal .pc-wv-b{color:var(--teal)}
.d-petco .pc-hero.to-teal+.pc-teal>.pc-wv-t{display:none}
.d-petco .pc-sec{position:relative;padding-block:var(--z-sec)}
.d-petco .pc-sand{background:var(--sand)}
.d-petco .pc-teal{z-index:1;background:var(--teal);color:var(--cream);margin-block:clamp(28px,4vw,56px)}
.d-petco .pc-teal .pc-wv{color:var(--teal)}
.d-petco .pc-hero.to-teal+.pc-teal{margin-top:0}
.d-petco .pc-teal h2{color:var(--cream)}
.d-petco .pc-teal h2 em{color:var(--honey)}
.d-petco .pc-teal .pc-kick{color:var(--honey)}
.d-petco .pc-teal .pc-kick::before{background:var(--terra);box-shadow:14px 0 0 -2px var(--honey)}
.d-petco .pc-head{display:grid;justify-items:start;gap:18px;max-width:800px;margin-bottom:clamp(40px,5vw,72px)}
.d-petco .pc-head.is-center{justify-items:center;margin-inline:auto;text-align:center}
.d-petco .pc-head>p:not(.pc-kick){max-width:54ch;font-size:clamp(16px,1.15vw,18px);color:var(--dim)}
.d-petco .pc-teal .pc-head>p:not(.pc-kick){color:var(--dim-d)}
.d-petco .pc-svcs{display:grid;gap:clamp(70px,6vw,84px) clamp(16px,1.8vw,26px);padding-top:66px;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))}
.d-petco .pc-svcs.n1{max-width:560px}
.d-petco .pc-svc{position:relative;display:grid;grid-template-rows:auto 1fr;height:100%;padding:0 clamp(22px,2.2vw,32px) clamp(22px,2.2vw,30px);border-radius:var(--r);background:var(--paper);color:var(--ink);transition:transform .6s var(--soft),box-shadow .4s}
.d-petco .pc-svc:hover{transform:translateY(-6px);box-shadow:0 30px 50px -30px rgba(0,0,0,.55)}
.d-petco .pc-svc-pic{position:relative;display:grid;place-items:center;width:132px;aspect-ratio:1;margin-top:-66px;margin-bottom:18px;overflow:hidden;border:6px solid var(--paper);border-radius:50%;background:var(--honey-l);color:var(--teal)}
.d-petco .pc-svc-pic img{width:100%;height:100%;object-fit:cover;transition:transform .9s var(--ease)}
.d-petco .pc-svc:hover .pc-svc-pic img{transform:scale(1.08)}
.d-petco .pc-svc-pic svg{width:40px;height:40px;stroke-width:1.6;transition:transform .6s var(--soft)}
.d-petco .pc-svc:hover .pc-svc-pic svg{transform:rotate(-12deg) scale(1.08)}
.d-petco li:nth-child(3n+2)>.pc-svc .pc-svc-pic{background:var(--sand)}
.d-petco li:nth-child(3n)>.pc-svc .pc-svc-pic{background:#f2cdbd}
.d-petco .pc-svc-b{display:grid;grid-template-rows:auto 1fr auto;gap:10px}
.d-petco .pc-svc h3{font-size:clamp(22px,1.8vw,27px);line-height:1.08}
.d-petco .pc-svc p{font-size:15px;line-height:1.6;color:var(--dim)}
.d-petco .pc-svc-f{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px;padding-top:16px;border-top:1px dashed var(--line)}
.d-petco .pc-svc-meta{display:grid;gap:0;min-width:0}
.d-petco .pc-svc-meta span{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;color:var(--dim)}
.d-petco .pc-svc-meta span svg{width:15px;height:15px}
.d-petco .pc-svc-meta b{font-family:var(--disp);font-size:clamp(21px,1.7vw,25px);font-weight:600;line-height:1.2;letter-spacing:-.01em;color:var(--terra)}
.d-petco .pc-pick{display:inline-flex;flex:none;align-items:center;gap:8px;min-height:46px;margin-left:auto;padding:0 6px 0 16px;border-radius:999px;background:var(--teal);color:var(--cream);font-size:14px;font-weight:600;transition:background-color .3s,transform .5s var(--soft)}
.d-petco .pc-pick i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--honey);color:var(--teal)}
.d-petco .pc-pick svg{width:15px;height:15px}
.d-petco .pc-pick:hover{background:var(--terra);transform:translateY(-2px)}
.d-petco .pc-pick:hover svg{animation:pc-zip .55s var(--ease)}
@media (max-width:639px){.d-petco .pc-svcs{gap:12px;padding-top:0}.d-petco .pc-svc{grid-template-columns:84px minmax(0,1fr);grid-template-rows:auto;gap:16px;padding:16px;border-radius:24px}.d-petco .pc-svc-pic{width:84px;margin:0;border-width:0}.d-petco .pc-svc-pic svg{width:30px;height:30px}.d-petco .pc-svc h3{font-size:20px}.d-petco .pc-svc p{font-size:14px}.d-petco .pc-svc-f{padding-top:12px}.d-petco .pc-pick{padding:0;width:46px;justify-content:center}.d-petco .pc-pick>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.d-petco .pc-pick i{background:none;color:inherit}}
.d-petco .pc-about-in{display:grid;gap:clamp(44px,6vw,100px);align-items:center}
@media (min-width:980px){.d-petco .pc-about-in{grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)}}
.d-petco .pc-about-in.is-solo{grid-template-columns:minmax(0,1fr);max-width:860px}
.d-petco .pc-about-pics{position:relative;padding:0 12% 12% 0}
.d-petco .pc-arch{position:relative;z-index:1;aspect-ratio:4/5;overflow:hidden;border-radius:999px 999px var(--r) var(--r);background:var(--sand)}
.d-petco .pc-arch img{position:absolute;left:0;top:-6%;width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%))}
.d-petco .pc-about-sun{position:absolute;right:2%;top:14%;width:44%;aspect-ratio:1;border-radius:50%;background:var(--honey-l)}
.d-petco .pc-dot{position:absolute;right:0;bottom:0;z-index:2;width:42%;aspect-ratio:1;overflow:hidden;border:10px solid var(--cream);border-radius:50%}
.d-petco .pc-dot img{width:100%;height:100%;object-fit:cover}
.d-petco .pc-about-copy{display:grid;gap:20px;justify-items:start}
.d-petco .is-solo .pc-about-copy{justify-items:center;text-align:center}
.d-petco .pc-about-copy .pc-head{margin-bottom:4px}
.d-petco .pc-lead{font-family:var(--disp);font-size:clamp(20px,1.7vw,26px);font-weight:400;line-height:1.38;letter-spacing:-.01em;color:var(--teal)}
.d-petco .pc-about-copy>p:not(.pc-lead){max-width:58ch;color:var(--dim)}
.d-petco .pc-checks{display:grid;gap:10px 22px;margin-top:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));width:100%;text-align:left}
.d-petco .pc-checks li{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--line);font-weight:500}
.d-petco .pc-checks i{display:grid;flex:none;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--honey);color:var(--teal)}
.d-petco .pc-checks svg{width:15px;height:15px}
.d-petco .pc-shop-top{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:end;margin-bottom:clamp(32px,4vw,56px)}
.d-petco .pc-shop-top .pc-head{margin-bottom:0}
@media (min-width:1000px){.d-petco .pc-shop-top{grid-template-columns:minmax(0,1fr) auto}}
.d-petco .pc-tabs{display:flex;gap:4px;width:max-content;max-width:100%;padding:5px;border-radius:999px;background:var(--sand);overflow-x:auto;scrollbar-width:none}
.d-petco .pc-tabs::-webkit-scrollbar{display:none}
.d-petco .pc-tabs button{flex:none;min-height:46px;padding:0 20px;border:0;border-radius:999px;background:none;font-size:15px;font-weight:600;color:var(--teal);white-space:nowrap;transition:background-color .3s,color .3s}
.d-petco .pc-tabs button:hover{background:rgba(18,63,60,.07)}
.d-petco .pc-tabs button[aria-selected="true"]{background:var(--teal);color:var(--cream)}
.d-petco .pc-tabs button sup{margin-left:6px;font-size:11px;font-weight:600;vertical-align:4px;opacity:.7}
.d-petco .pc-shop-grid{display:grid;gap:clamp(28px,4vw,64px);align-items:start}
@media (min-width:900px){.d-petco .pc-shop-grid.has-stage{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}}
.d-petco .pc-stage{position:sticky;top:104px;display:none;aspect-ratio:4/5;overflow:hidden;border-radius:999px 999px var(--r) var(--r);background:var(--sand)}
@media (min-width:900px){.d-petco .pc-stage{display:block}}
.d-petco .pc-shot{position:absolute;inset:0;margin:0;opacity:0;transform:scale(1.06);transition:opacity .6s var(--ease),transform 1.1s var(--ease)}
.d-petco .pc-shot.is-on{opacity:1;transform:none}
.d-petco .pc-shot img{width:100%;height:100%;object-fit:cover}
.d-petco .pc-shot figcaption{position:absolute;left:50%;bottom:22px;display:flex;align-items:center;gap:12px;max-width:calc(100% - 44px);padding:10px 18px;border-radius:999px;background:var(--paper);font-size:14px;font-weight:600;line-height:1.3;color:var(--teal);white-space:nowrap;transform:translateX(-50%)}
.d-petco .pc-shot figcaption span{overflow:hidden;text-overflow:ellipsis}
.d-petco .pc-shot figcaption b{flex:none;color:var(--terra)}
.d-petco .pc-list{border-top:1px solid var(--line)}
.d-petco .pc-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px clamp(16px,2vw,28px);align-items:center;padding:clamp(18px,2vw,26px) clamp(8px,1.2vw,18px);border-bottom:1px solid var(--line);border-radius:18px;transition:background-color .35s}
.d-petco .pc-row:hover,.d-petco .pc-row.is-on{background:var(--paper)}
.d-petco .pc-row-n{align-self:start;padding-top:4px;font-family:var(--ser);font-size:20px;font-style:italic;line-height:1;color:var(--terra)}
.d-petco .pc-row-th{display:none}
.d-petco .pc-row h3{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;font-size:clamp(19px,1.5vw,23px);line-height:1.15;transition:color .3s}
.d-petco .pc-row:hover h3,.d-petco .pc-row.is-on h3{color:var(--terra)}
.d-petco .pc-tag{display:inline-block;padding:3px 10px;border-radius:999px;background:var(--honey-l);font-family:var(--body);font-size:11.5px;font-weight:700;letter-spacing:.06em;line-height:1.4;text-transform:uppercase;color:var(--teal)}
.d-petco .pc-row p{max-width:56ch;margin-top:6px;font-size:15px;line-height:1.55;color:var(--dim)}
.d-petco .pc-row-pr{font-family:var(--disp);font-size:clamp(19px,1.5vw,22px);font-weight:600;color:var(--teal);white-space:nowrap}
@media (max-width:899px){.d-petco .has-stage .pc-row-th{display:block;width:64px;aspect-ratio:1;overflow:hidden;border-radius:50%;background:var(--sand)}.d-petco .pc-row-th img{width:100%;height:100%;object-fit:cover}.d-petco .has-stage .pc-row-th+.pc-row-n{display:none}.d-petco .has-stage .pc-row-n{display:block;width:64px;text-align:center}}
@media (max-width:560px){.d-petco .pc-row{grid-template-columns:auto minmax(0,1fr);padding-inline:4px}.d-petco .pc-row-pr{grid-column:2}.d-petco .has-stage .pc-row-th,.d-petco .has-stage .pc-row-n{width:56px}}
.d-petco .pc-note{max-width:70ch;margin-top:28px;font-size:14px;color:var(--dim)}
.d-petco .pc-state{text-align:center}
.d-petco .pc-state .pc-wrap{display:grid;justify-items:center;gap:28px}
.d-petco .pc-state h2{max-width:22ch;font-size:clamp(32px,4.2vw,64px);line-height:1.08}
.d-petco .pc-dots{display:flex;gap:10px}
.d-petco .pc-dots i{width:12px;height:12px;border-radius:50%;background:var(--honey)}
.d-petco .pc-dots i:nth-child(2){background:var(--terra)}
.d-petco .pc-dots i:nth-child(3){background:var(--cream)}
.d-petco .pc-steps{position:relative;display:grid;gap:clamp(18px,2vw,28px);grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))}
.d-petco .pc-step{position:relative;display:grid;gap:12px;align-content:start;padding:clamp(24px,2.4vw,32px);border-radius:var(--r);background:var(--paper);box-shadow:0 0 0 1px var(--line)}
.d-petco .pc-step-n{display:grid;place-items:center;width:58px;height:58px;margin-bottom:6px;border-radius:50%;background:var(--teal);color:var(--honey);font-family:var(--ser);font-size:26px;font-style:italic;line-height:1;transition:transform .6s var(--soft),background-color .3s}
.d-petco .pc-step:hover .pc-step-n{transform:rotate(-10deg) scale(1.08);background:var(--terra);color:var(--cream)}
.d-petco .pc-step p{color:var(--dim)}
@media (min-width:1000px){.d-petco .pc-steps::before{content:"";position:absolute;left:4%;right:4%;top:calc(clamp(24px,2.4vw,32px) + 29px);height:0;border-top:2px dashed var(--honey)}.d-petco .pc-step{background:transparent;box-shadow:none;padding-inline:8px}.d-petco .pc-step-n{box-shadow:0 0 0 10px var(--cream)}}
.d-petco .pc-wall{display:grid;gap:clamp(12px,1.6vw,24px);grid-template-columns:repeat(2,minmax(0,1fr))}
@media (min-width:900px){.d-petco .pc-wall{grid-template-columns:repeat(3,minmax(0,1fr))}.d-petco .pc-wall.n1,.d-petco .pc-wall.n2{grid-template-columns:repeat(2,minmax(0,1fr));max-width:900px;margin-inline:auto}}
.d-petco .pc-wall.n1{grid-template-columns:minmax(0,1fr)}
.d-petco .pc-wall figure{position:relative;overflow:hidden;background:var(--sand)}
.d-petco .pc-wall img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s var(--ease)}
.d-petco .pc-wall figure:hover img{transform:scale(1.06)}
.d-petco .pc-wall .s0{aspect-ratio:1;border-radius:50%}
.d-petco .pc-wall .s1{aspect-ratio:4/5;border-radius:999px 999px var(--r) var(--r)}
.d-petco .pc-wall .s2{aspect-ratio:4/5;border-radius:var(--r)}
.d-petco .pc-wall.n1 figure{aspect-ratio:16/9;border-radius:var(--r)}
.d-petco .pc-feats{display:grid;gap:clamp(14px,1.6vw,22px);grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}
.d-petco .pc-feat{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 18px;align-content:start;height:100%;padding:clamp(22px,2.4vw,30px);border-radius:var(--r);background:var(--paper)}
.d-petco .pc-feat>i{grid-row:span 2;display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--honey);color:var(--teal);transition:transform .6s var(--soft)}
.d-petco .pc-feat:hover>i{transform:rotate(-12deg)}
.d-petco .pc-feat svg{width:24px;height:24px}
.d-petco .pc-feat p{color:var(--dim)}
.d-petco .pc-faq-in{display:grid;gap:clamp(32px,5vw,80px);align-items:start}
@media (min-width:980px){.d-petco .pc-faq-in{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}.d-petco .pc-faq-in .pc-head{position:sticky;top:110px}}
.d-petco .pc-acc{display:grid;gap:10px}
.d-petco .pc-acc details{border-radius:22px;background:var(--paper);box-shadow:0 0 0 1px var(--line);transition:box-shadow .3s}
.d-petco .pc-acc details[open]{box-shadow:0 0 0 1.5px var(--teal)}
.d-petco .pc-acc summary{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:64px;padding:14px 14px 14px 24px;font-family:var(--disp);font-size:clamp(18px,1.4vw,21px);font-weight:500;line-height:1.3;color:var(--teal);cursor:pointer;list-style:none}
.d-petco .pc-acc summary::-webkit-details-marker{display:none}
.d-petco .pc-acc summary i{position:relative;display:grid;flex:none;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--sand);transition:transform .5s var(--soft),background-color .3s}
.d-petco .pc-acc summary i::before,.d-petco .pc-acc summary i::after{content:"";position:absolute;width:14px;height:2px;border-radius:2px;background:var(--teal)}
.d-petco .pc-acc summary i::after{transform:rotate(90deg);transition:transform .4s var(--ease)}
.d-petco .pc-acc details[open] summary i{background:var(--honey);transform:rotate(180deg)}
.d-petco .pc-acc details[open] summary i::after{transform:rotate(0)}
.d-petco .pc-acc details>p{max-width:64ch;padding:0 24px 22px;color:var(--dim);animation:pc-fade .5s var(--ease)}
.d-petco .pc-visit{display:grid;gap:clamp(36px,5vw,80px);align-items:center}
@media (min-width:980px){.d-petco .pc-visit{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.d-petco .pc-visit-copy{display:grid;gap:20px;justify-items:start}
.d-petco .pc-visit-copy .pc-head{margin-bottom:4px}
.d-petco .pc-visit-copy>p{max-width:52ch;color:var(--dim)}
.d-petco .pc-board{position:relative;padding:clamp(26px,3.4vw,46px);border-radius:var(--r);background:var(--teal);color:var(--cream);--z-line:var(--line-d)}
.d-petco .pc-board-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:22px}
.d-petco .pc-board-top h3{font-size:clamp(24px,2vw,30px)}
.d-petco .pc-board .z-hours div{align-items:center;padding:13px 14px;border-radius:14px}
.d-petco .pc-board .z-hours dd{color:var(--dim-d)}
.d-petco .pc-board .z-note{color:var(--dim-d)}
.d-petco .z-hours div.is-today{border-bottom-color:transparent;background:var(--honey);color:var(--teal);font-weight:600}
.d-petco .z-hours div.is-today dd{color:var(--teal)}
.d-petco .pc-board .pc-circle{position:absolute;right:-18px;top:-18px;width:62px;height:62px;border-radius:50%;background:var(--terra);box-shadow:0 0 0 8px var(--cream)}
.d-petco .z-reach{gap:4px}
.d-petco .z-reach a{font-weight:600}
.d-petco .z-reach .z-route{color:var(--terra)}
.d-petco .pc-book-in{display:grid;gap:clamp(32px,4vw,64px);align-items:start;padding:clamp(26px,4.4vw,72px);border-radius:clamp(30px,3.6vw,48px);background:var(--sand)}
@media (min-width:980px){.d-petco .pc-book-in{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}
.d-petco .pc-book-in.is-solo{grid-template-columns:minmax(0,1fr);max-width:860px;margin-inline:auto}
.d-petco .pc-book-copy{display:grid;gap:22px;justify-items:start;align-content:start}
.d-petco .pc-book-copy .pc-head{margin-bottom:0}
.d-petco .pc-book-copy>p{max-width:50ch;color:var(--dim)}
.d-petco .pc-pets{display:grid;gap:12px;margin:0;padding:0;border:0;min-width:0}
.d-petco .pc-pets legend{margin-bottom:10px;padding:0;font-size:12.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--teal)}
.d-petco .pc-pets>div{display:flex;flex-wrap:wrap;gap:8px}
.d-petco .pc-pets button{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 20px 0 8px;border:0;border-radius:999px;background:var(--paper);font-weight:600;color:var(--teal);box-shadow:0 0 0 1px var(--line);transition:background-color .3s,color .3s,box-shadow .3s,transform .5s var(--soft)}
.d-petco .pc-pets button i{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--sand);font-family:var(--disp);font-style:normal;font-size:16px;font-weight:600;transition:background-color .3s}
.d-petco .pc-pets button:hover{transform:translateY(-2px);box-shadow:0 0 0 1.5px var(--teal)}
.d-petco .pc-pets button[aria-pressed="true"]{background:var(--teal);color:var(--cream);box-shadow:none}
.d-petco .pc-pets button[aria-pressed="true"] i{background:var(--honey);color:var(--teal)}
.d-petco .pc-ticket{position:relative;width:100%;max-width:440px;padding:20px 24px;border-radius:22px;background:var(--paper);box-shadow:0 0 0 1px var(--line)}
.d-petco .pc-ticket::before,.d-petco .pc-ticket::after{content:"";position:absolute;top:50%;width:22px;height:22px;margin-top:-11px;border-radius:50%;background:var(--sand)}
.d-petco .pc-ticket::before{left:-11px}
.d-petco .pc-ticket::after{right:-11px}
.d-petco .pc-ticket>p{margin-bottom:8px;font-family:var(--disp);font-size:19px;font-weight:600;color:var(--teal)}
.d-petco .pc-ticket div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-top:1px dashed var(--line);font-size:14.5px}
.d-petco .pc-ticket dt{color:var(--dim)}
.d-petco .pc-ticket dd{margin:0;font-weight:600;text-align:right;color:var(--teal)}
.d-petco .pc-ticket dd.is-empty{font-weight:400;font-style:italic;color:var(--dim)}
.d-petco .pc-formcard{padding:clamp(22px,3vw,40px);border-radius:var(--r);background:var(--paper);box-shadow:0 30px 60px -44px rgba(18,63,60,.55)}
.d-petco .z-field label,.d-petco .z-chipset legend{font-size:13px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--teal)}
.d-petco .z-field input,.d-petco .z-field select,.d-petco .z-field textarea{border:1.5px solid var(--line);background:var(--cream);transition:border-color .25s,box-shadow .25s,background-color .25s}
.d-petco .z-field input:hover,.d-petco .z-field select:hover,.d-petco .z-field textarea:hover{border-color:rgba(18,63,60,.35)}
.d-petco .z-field input:focus,.d-petco .z-field select:focus,.d-petco .z-field textarea:focus{border-color:var(--teal);background:var(--paper);box-shadow:0 0 0 4px rgba(232,168,56,.35);outline:none}
.d-petco .z-field :focus-visible{outline:none}
.d-petco .z-field select{background-image:linear-gradient(45deg,transparent 50%,var(--teal) 50%),linear-gradient(135deg,var(--teal) 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat;padding-right:36px}
.d-petco .z-form .btn{min-height:58px;padding:0 28px}
.d-petco .form-status{border:0;border-radius:16px;background:var(--honey-l)}
.d-petco .z-chips button{border-radius:999px}
.d-petco .pc-cta{position:relative;display:grid;justify-items:center;gap:24px;overflow:hidden;padding:clamp(56px,8vw,120px) clamp(22px,5vw,80px);border-radius:clamp(30px,4vw,56px);background:var(--terra);color:var(--cream);text-align:center}
.d-petco .pc-cta h2{max-width:20ch;color:var(--cream);font-size:clamp(36px,5vw,76px)}
.d-petco .pc-cta h2 em{color:var(--honey-l)}
.d-petco .pc-cta>p{max-width:52ch;color:rgba(251,244,234,.86)}
.d-petco .pc-cta .btn{background:var(--cream);color:var(--teal);box-shadow:none}
.d-petco .pc-cta .btn .pc-arr{background:var(--teal);color:var(--cream)}
.d-petco .pc-cta .btn:hover{background:var(--paper)}
.d-petco .pc-cta-o{position:absolute;border-radius:50%;pointer-events:none}
.d-petco .pc-cta-o.a{left:-6%;bottom:-30%;width:clamp(160px,22vw,320px);aspect-ratio:1;background:var(--honey);opacity:.9}
.d-petco .pc-cta-o.b{right:-4%;top:-26%;width:clamp(120px,16vw,240px);aspect-ratio:1;border:clamp(16px,2vw,28px) solid rgba(251,244,234,.16)}
.d-petco .pc-cta>*:not(.pc-cta-o){position:relative}
.d-petco .pc-quotes{display:grid;gap:clamp(16px,2vw,26px);grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
.d-petco .pc-quote{position:relative;display:grid;gap:22px;align-content:space-between;height:100%;margin:0;padding:clamp(28px,3vw,42px);border-radius:var(--r);background:var(--paper);box-shadow:0 0 0 1px var(--line)}
.d-petco .pc-quotes li:nth-child(3n+2) .pc-quote{background:var(--sand);box-shadow:none}
.d-petco .pc-q-mark{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--honey);font-family:var(--ser);font-size:54px;line-height:1;color:var(--teal);padding-top:18px}
.d-petco .pc-quote>p{font-family:var(--disp);font-size:clamp(19px,1.6vw,23px);font-weight:400;line-height:1.42;letter-spacing:-.01em;color:var(--teal)}
.d-petco .pc-quote footer{display:grid;gap:2px;padding-top:18px;border-top:1px dashed var(--line);font-size:14.5px;color:var(--dim)}
.d-petco .pc-quote footer b{font-size:16px;color:var(--ink)}
.d-petco .pc-quote footer a{display:inline-flex;align-items:center;min-height:32px;color:var(--terra);text-decoration:underline;text-underline-offset:4px}
.d-petco .pc-team{display:grid;gap:clamp(30px,3vw,48px) clamp(18px,2vw,30px);grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-petco .pc-team li{display:grid;gap:8px;justify-items:center;text-align:center}
.d-petco .pc-team figure{width:min(100%,240px);aspect-ratio:1;margin-bottom:12px;overflow:hidden;border-radius:50%;background:var(--sand);box-shadow:0 0 0 8px var(--cream),0 0 0 9px var(--honey);transition:box-shadow .5s var(--ease)}
.d-petco .pc-team li:hover figure{box-shadow:0 0 0 8px var(--cream),0 0 0 12px var(--honey)}
.d-petco .pc-team img{width:100%;height:100%;object-fit:cover}
.d-petco .pc-team .pc-kick::before{display:none}
.d-petco .pc-team p:last-child{max-width:34ch;color:var(--dim)}
.d-petco .z-card,.d-petco .z-panel{border:0;border-radius:var(--r);background:var(--paper);box-shadow:0 0 0 1px var(--line)}
.d-petco .z-pack.is-featured{background:var(--teal);color:var(--cream);box-shadow:none;--z-ink:var(--cream);--z-dim:var(--dim-d)}
.d-petco .z-pack.is-featured .z-tag{color:var(--honey)}
.d-petco .z-pack h3{font-size:clamp(24px,2vw,30px)}
.d-petco .z-ticks li::before{top:.55em;width:9px;height:9px;border-radius:50%;background:var(--honey)}
.d-petco .z-pic{border-radius:var(--r)}
.d-petco .z-grid h3,.d-petco .z-rows h3{font-weight:600}
.d-petco .z-ico{border:0;background:var(--honey);color:var(--teal)}
.d-petco .z-channel{border:0;border-radius:var(--r);background:var(--paper);box-shadow:0 0 0 1px var(--line);transition:transform .5s var(--soft),box-shadow .3s}
.d-petco .z-channel:hover{transform:translateY(-4px);box-shadow:0 0 0 1.5px var(--teal)}
.d-petco .z-showcase{margin:0 var(--pad);border-radius:clamp(30px,4vw,56px)}
.d-petco .z-showcase.has-pic::after{background:linear-gradient(180deg,rgba(18,63,60,0) 30%,rgba(18,63,60,.82))}
.d-petco .z-show-in h2{color:inherit;max-width:18ch}
.d-petco .z-showcase.has-pic .z-show-in h2 em{color:var(--honey-l)}
.d-petco .z-show-in .pc-alt{background:var(--cream);color:var(--teal);box-shadow:none}
.d-petco .z-ba{border-radius:var(--r)}
.d-petco .z-ba figcaption{border-radius:999px;background:rgba(18,63,60,.85);padding:6px 14px}
.d-petco .z-statement h2,.d-petco .z-cta h2{font-weight:600}
.d-petco .pc-foot{position:relative;margin-top:clamp(56px,6vw,90px);padding:clamp(56px,7vw,100px) 0 130px;background:var(--teal);color:var(--dim-d)}
.d-petco .pc-foot .pc-wv{color:var(--teal)}
.d-petco .pc-foot-top{display:grid;gap:26px;align-items:end;padding-bottom:clamp(40px,5vw,72px);border-bottom:1px solid var(--line-d)}
@media (min-width:980px){.d-petco .pc-foot-top{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)}}
.d-petco .pc-foot-name{font-family:var(--disp);font-size:min(13vw,150px,calc(170vw / var(--n,8)));font-weight:600;line-height:.95;letter-spacing:-.035em;color:var(--cream);overflow-wrap:normal}
.d-petco .pc-foot-name i{display:inline-block;width:.32em;height:.32em;margin-left:.06em;border-radius:50%;background:var(--honey);vertical-align:.02em}
.d-petco .pc-foot-side{display:grid;gap:22px;justify-items:start}
.d-petco .pc-foot-side>p{max-width:44ch}
.d-petco .pc-foot-grid{display:grid;gap:32px;padding-top:clamp(36px,4vw,56px);grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.d-petco .pc-foot-grid h3{margin-bottom:12px;font-size:13px;font-family:var(--body);font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--honey)}
.d-petco .pc-foot-grid a,.d-petco .pc-foot-grid span{display:block;padding:3px 0}
.d-petco .pc-foot-grid a{min-height:34px;color:var(--cream);transition:color .25s}
.d-petco .pc-foot-grid a:hover{color:var(--honey)}
.d-petco .pc-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:52px;padding-top:22px;border-top:1px solid var(--line-d);font-size:13px}
.d-petco .pc-legal a{text-decoration:underline;text-underline-offset:3px}
.demo-js .d-petco .pc-rv-c{opacity:1;transform:none}
.demo-js .d-petco .pc-rv-c::after{content:"";position:absolute;left:50%;top:50%;z-index:1;width:150%;aspect-ratio:1;border-radius:50%;background:var(--sand);transform:translate(-50%,-50%) scale(1);transition:transform 1.2s var(--ease) calc(var(--i,0) * 120ms)}
.demo-js .d-petco .pc-rv-c.in::after{transform:translate(-50%,-50%) scale(0)}
@keyframes pc-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
@keyframes pc-seal{from{opacity:0;transform:rotate(-40deg) scale(.5)}to{opacity:1;transform:rotate(-10deg)}}
@keyframes pc-fade{from{opacity:0}to{opacity:1}}
@keyframes pc-zip{0%{transform:none}45%{transform:translateX(140%)}46%{transform:translateX(-140%)}100%{transform:none}}
@media (max-width:999px){.d-petco .pc-hero{padding-bottom:clamp(80px,12vw,120px)}.d-petco .pc-orbit{width:min(100%,520px)}}
@media (max-width:640px){.d-petco .pc-hdr{padding-top:8px}.d-petco .pc-bar{min-height:60px;padding:6px 6px 6px 8px;border-radius:18px}.d-petco .pc-mark{width:42px;height:42px;font-size:21px}.d-petco .pc-burger{min-height:48px;padding:0 16px}.d-petco .pc-hero{margin-top:-68px;padding-top:calc(68px + 20px)}.d-petco .pc-hero-in{gap:26px}.d-petco .pc-orbit{order:-1;width:min(100%,340px)}.d-petco .pc-seal{font-size:12.5px;width:31%}.d-petco .pc-ctas{width:100%}.d-petco .pc-ctas .btn{flex:1 1 auto}.d-petco .pc-facts{gap:8px 16px}.d-petco .pc-book-in{margin-inline:calc(-1 * var(--pad) + 10px)}.d-petco .pc-cta{margin-inline:calc(-1 * var(--pad) + 10px)}}
@media (max-width:899px){.d-petco .pc-wall figure{aspect-ratio:4/5}.d-petco .pc-wall .s0{border-radius:999px}.d-petco .pc-wall .s1{border-radius:999px 999px var(--r) var(--r)}}
@media (max-width:640px){.d-petco .pc-board .pc-circle{display:none}}
@media (max-width:380px){.d-petco .pc-burger{width:48px;padding:0;justify-content:center}.d-petco .pc-burger>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}
@media (prefers-reduced-motion:reduce){.d-petco .pc-sun,.d-petco .pc-c1,.d-petco .pc-c2,.d-petco .pc-ring,.d-petco .pc-seal{animation:none}.d-petco .pc-ring{transform:none}.d-petco .pc-sheet{transition:none}.demo-js .d-petco .pc-rv-c::after{display:none}.d-petco .pc-arch img{transform:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Scroll spy for the header links, the menu that opens as a circle from its button, the shop
 * index (a row brings its photograph into the arched frame; a tab shows the first one of its
 * shelf), a service card's book button that fills in the appointment form, and the summary
 * ticket that follows the form.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-petco');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var links=q('.pc-links a');if(links.length&&'IntersectionObserver' in W){var map={};links.forEach(function(a){var id=a.getAttribute('href').slice(1),s=d.getElementById(id);if(s)map[id]=a});var vis={};
var io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting?e.intersectionRatio:0});var best=null,bv=0;Object.keys(vis).forEach(function(k){if(vis[k]>bv){bv=vis[k];best=k}});links.forEach(function(a){a.setAttribute('aria-current',map[best]===a?'true':'false')})},{rootMargin:'-30% 0px -50% 0px',threshold:[0,0.01,0.25,0.5,1]});Object.keys(map).forEach(function(id){io.observe(d.getElementById(id))})}
q('.menu-btn').forEach(function(b){var p=d.getElementById(b.getAttribute('aria-controls'));if(!p)return;b.addEventListener('click',function(){var r=b.getBoundingClientRect();p.style.setProperty('--mx',Math.round(r.left+r.width/2)+'px');p.style.setProperty('--my',Math.round(r.top+r.height/2)+'px')})});
q('[data-shop]').forEach(function(shop){var shots=q('.pc-shot',shop),rows=q('.pc-row',shop);if(!shots.length)return;
function show(id,row){var hit=false;shots.forEach(function(f){var on=f.id===id;if(on)hit=true;f.classList.toggle('is-on',on)});if(!hit)return;rows.forEach(function(r){r.classList.toggle('is-on',r===row)})}
rows.forEach(function(r){var id=r.getAttribute('data-shot');if(!id)return;r.addEventListener('mouseenter',function(){show(id,r)});r.addEventListener('focusin',function(){show(id,r)})});
q('[role=tab]',shop).forEach(function(t){t.addEventListener('click',function(){var p=d.getElementById(t.getAttribute('aria-controls'));var r=p&&p.querySelector('.pc-row[data-shot]');if(r)show(r.getAttribute('data-shot'),r)})})});
var form=root.querySelector('[data-book] form'),sel=form&&form.querySelector('select[name=service]');
function out(name,v){q('[data-out="'+name+'"]').forEach(function(o){o.textContent=v||o.getAttribute('data-empty');o.classList.toggle('is-empty',!v)})}
if(sel){sel.addEventListener('change',function(){out('svc',sel.value)})}
if(form){var dt=form.querySelector('input[type=date]'),tm=form.querySelector('input[type=time]');var when=function(){var v=dt&&dt.value?dt.value.split('-').reverse().join('-'):'';if(tm&&tm.value)v=(v?v+' · ':'')+tm.value;out('when',v)};if(dt)dt.addEventListener('change',when);if(tm)tm.addEventListener('change',when)}
q('[data-chips="pet"] button').forEach(function(b){b.addEventListener('click',function(){var o=d.querySelector('[data-out="pet"]');if(o)o.classList.remove('is-empty')})});
q('[data-pick]').forEach(function(a){a.addEventListener('click',function(){if(!sel)return;var v=a.getAttribute('data-pick');if([].some.call(sel.options,function(o){return o.value===v})){sel.value=v;out('svc',v)}})});
})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const Clock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

/** A soft wave: the edge a teal band arrives and leaves on. */
const Wave = ({ at }: { at: "t" | "b" | "u" }) => (
  <svg className={`pc-wv pc-wv-${at}`} viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M0 56V28C120 6 240 6 360 28S600 50 720 28 960 6 1080 28 1320 50 1440 28V56Z" />
  </svg>
);

const Arr = () => (
  <span className="pc-arr" aria-hidden="true">
    <Arrow />
  </span>
);

type Words = { shop: string; book: string; pets: string; dog: string; cat: string; rabbit: string; rodent: string; bird: string; other: string; summary: string; pet: string; treatment: string; when: string; open: string };
const WORDS: Record<string, Words> = {
  nl: { shop: "Assortiment", book: "Boek", pets: "Voor welk dier?", dog: "Hond", cat: "Kat", rabbit: "Konijn", rodent: "Knaagdier", bird: "Vogel", other: "Anders", summary: "Overzicht", pet: "Dier", treatment: "Behandeling", when: "Moment", open: "nog te kiezen" },
  en: { shop: "Our range", book: "Book", pets: "For which pet?", dog: "Dog", cat: "Cat", rabbit: "Rabbit", rodent: "Small pet", bird: "Bird", other: "Other", summary: "Summary", pet: "Pet", treatment: "Treatment", when: "When", open: "to be chosen" },
  de: { shop: "Sortiment", book: "Buchen", pets: "Für welches Tier?", dog: "Hund", cat: "Katze", rabbit: "Kaninchen", rodent: "Nager", bird: "Vogel", other: "Andere", summary: "Übersicht", pet: "Tier", treatment: "Behandlung", when: "Termin", open: "noch offen" },
  fr: { shop: "Assortiment", book: "Réserver", pets: "Pour quel animal ?", dog: "Chien", cat: "Chat", rabbit: "Lapin", rodent: "Rongeur", bird: "Oiseau", other: "Autre", summary: "Récapitulatif", pet: "Animal", treatment: "Soin", when: "Moment", open: "à choisir" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

/** The animals the business itself talks about (in its own texts), for the choice in the appointment form. */
function animals(spec: SiteSpec): (keyof Words)[] {
  const parts: string[] = [spec.meta.description, spec.hero.headline, spec.hero.subheadline, spec.hero.eyebrow, spec.business.tagline];
  for (const s of spec.sections) {
    if (s.type === "services") s.items.forEach((x) => parts.push(x.title, x.description));
    if (s.type === "menu") s.categories.forEach((cat) => (parts.push(cat.name), cat.items.forEach((x) => parts.push(x.name, x.description))));
    if (s.type === "about") parts.push(...s.paragraphs, ...s.highlights);
    if (s.type === "booking") parts.push(s.body, ...s.options);
    if (s.type === "faq") s.items.forEach((x) => parts.push(x.q, x.a));
  }
  const all = parts.join(" ").toLowerCase();
  const found: (keyof Words)[] = [];
  if (/\b(hond\w*|pup\w*|dogs?|hund\w*|chiens?|chiots?)\b/.test(all)) found.push("dog");
  if (/\b(kat|katten|kater|kitten\w*|cats?|katzen?|chats?|chatons?)\b/.test(all)) found.push("cat");
  if (/\b(konijn\w*|rabbits?|kaninchen|lapins?)\b/.test(all)) found.push("rabbit");
  if (/\b(knaagdier\w*|cavia\w*|hamsters?|rodents?|guinea pigs?|nager|meerschweinchen|rongeurs?)\b/.test(all)) found.push("rodent");
  if (/\b(vogels?|birds?|vögel|vogel|oiseaux?)\b/.test(all)) found.push("bird");
  return found;
}

function Head({ kicker, title, intro, id, center }: HeadProps & { center?: boolean }) {
  return (
    <header className={`pc-head${center ? " is-center" : ""}`}>
      {kicker ? (
        <p className="pc-kick" data-rv>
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

/** Product photographs are named after their place on the shelf: art:menu<category>-<item>. */
const shelfRef = (cat: number, item: number) => `art:menu${cat}-${item}`;

/** Reserve the product photographs, so extras handed out elsewhere never take one of them. */
function reserveShelf(c: Ctx) {
  c.spec.sections.forEach((s) => {
    if (s.type === "menu") s.categories.forEach((cat, n) => cat.items.forEach((_, m) => c.photo(shelfRef(n, m))));
  });
}

/** Where to book: the booking section, else the contact section. */
const bookTarget = (c: Ctx) => c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact") ?? null;

/** The colour a section is set on, so the opening's wave can run straight into it. */
const toneOf = (s: SiteSpec["sections"][number] | undefined) => (!s ? "cream" : s.type === "services" || s.type === "statement" ? "teal" : "cream");

/** The ring of type around the opening's photograph: the name and the eyebrow, repeated to fill the circle. */
function Ring({ c }: { c: Ctx }) {
  const unit = [c.name, c.spec.hero.eyebrow || c.spec.business.tagline].filter(Boolean).join("  •  ").slice(0, 90);
  let text = `${unit}  •  `;
  while (text.length < 64) text += `${unit}  •  `;
  const id = "pc-ring-path";
  return (
    <svg className="pc-ring" viewBox="0 0 200 200" data-px aria-hidden="true" focusable="false">
      <defs>
        <path id={id} d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
      </defs>
      <text>
        <textPath href={`#${id}`} textLength={578} lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <>
      <header className="pc-hdr hdr">
        <div className="pc-wrap">
          <div className="pc-bar">
            <a href="#top" className="pc-logo" aria-label={c.name}>
              <span className="pc-mark" aria-hidden="true">
                <Initial c={c} />
              </span>
              <span>{c.name}</span>
            </a>
            <nav aria-label={c.t.menu} className="pc-links" data-nav>
              {c.nav.slice(0, 4).map((n) => (
                <a key={n.id} href={`#${n.id}`} aria-current="false">
                  {n.label}
                </a>
              ))}
            </nav>
            <a href={cta.href} className="btn pc-fill pc-hcta">
              {cta.label} <Arr />
            </a>
            <button type="button" className="pc-burger menu-btn" aria-expanded="false" aria-controls="pc-menu">
              <span data-label data-open={c.t.menu} data-close={c.t.close}>
                {c.t.menu}
              </span>
              <i aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <div id="pc-menu" className="pc-sheet" data-nav inert>
        <nav aria-label={c.t.menu}>
          {c.nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <span aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <a href={cta.href} className="btn pc-fill">
          {cta.label} <Arr />
        </a>
        <div className="pc-sheet-foot">
          <NowBadge c={c} className="pc-now" />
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
  const p = c.photo(hero.image);
  const p2 = p ? (c.photo("art:hero2") ?? c.spare()) : null;
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 48 ? "is-s" : plain.length > 28 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const icon = (label: string) => (label === c.t.address ? "map" : label === c.t.hours ? "clock" : "phone");
  const tone = toneOf(c.spec.sections[0]);
  return (
    <section className={`pc-hero to-${tone}`}>
      <div className={`pc-wrap pc-hero-in${p ? "" : " no-pic"}`}>
        <div className="pc-hero-copy">
          <div className="pc-hero-top">
            {hero.eyebrow ? <p className="pc-kick">{hero.eyebrow}</p> : null}
            <NowBadge c={c} className="pc-now" />
          </div>
          <h1 className={size}>{em(hero.headline)}</h1>
          <p className="pc-lede">{hero.subheadline}</p>
          <div className="pc-ctas">
            <a href={hero.primaryCta.href} className="btn pc-fill">
              {hero.primaryCta.label} <Arr />
            </a>
            {hero.secondaryCta ? (
              <a href={hero.secondaryCta.href} className="btn pc-alt">
                {hero.secondaryCta.label}
              </a>
            ) : null}
          </div>
          {facts.length ? (
            <dl className="pc-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <Icon name={icon(f.label)} />
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
        {p ? (
          <div className="pc-orbit">
            <span className="pc-sun" aria-hidden="true" />
            <figure className="pc-c1">
              <Pic p={p} eager sizes="(min-width: 1000px) 36vw, (min-width: 640px) 60vw, 80vw" />
            </figure>
            <Ring c={c} />
            {p2 ? (
              <figure className="pc-c2">
                <Pic p={p2} sizes="(min-width: 1000px) 18vw, 34vw" />
              </figure>
            ) : null}
            {hero.note ? (
              <p className="pc-seal" aria-hidden="true">
                {hero.note}
              </p>
            ) : null}
          </div>
        ) : (
          <div className="pc-orbit is-type" aria-hidden="true">
            <span className="pc-sun" />
            <span className="pc-c1">
              <Initial c={c} />
            </span>
            <Ring c={c} />
            {hero.note ? <span className="pc-seal">{hero.note}</span> : null}
          </div>
        )}
      </div>
      <Wave at="b" />
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <footer className="pc-foot">
      <Wave at="t" />
      <div className="pc-wrap">
        <div className="pc-foot-top">
          <p className="pc-foot-name" aria-hidden="true" style={{ ["--n" as string]: Math.max(6, c.name.length) }}>
            {c.name}
            <i />
          </p>
          <div className="pc-foot-side">
            {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
            <a href={cta.href} className="btn pc-fill">
              {cta.label} <Arr />
            </a>
          </div>
        </div>
        <div className="pc-foot-grid">
          <div>
            <h3>{c.t.explore}</h3>
            {c.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </div>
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
          {b.openingHours?.length ? (
            <div>
              <h3>{c.t.hours}</h3>
              {b.openingHours.slice(0, 7).map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          ) : null}
        </div>
        <Legal c={c} className="pc-legal" />
      </div>
    </footer>
  );
}

/** The copy column of the booking and contact sections. */
function Reachable({ c, hours }: { c: Ctx; hours: boolean }) {
  return (
    <>
      <Reach c={c} />
      {hours ? <Hours c={c} /> : null}
    </>
  );
}

export const petco: Family = {
  key: "petco",
  root: "d-petco",
  fonts: ["Fredoka", "Hanken Grotesk", "Instrument Serif"],
  themeColor: "#fbf4ea",
  accent: "#ad452c",
  onAccent: "#fbf4ea",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "pc-wrap", eyebrow: "pc-kick", btn: "pc-fill", btnAlt: "pc-alt", btnText: "pc-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    services: (s, c) => {
      const target = bookTarget(c);
      const w = words(c);
      return (
        <section className="pc-sec pc-teal" id={s.id}>
          <Wave at="t" />
          <div className="pc-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} />
            <ul className={`pc-svcs n${Math.min(s.items.length, 3)}`}>
              {s.items.map((it, n) => {
                const p = c.photo(`art:svc${n}`);
                return (
                  <li key={n} data-rv style={i(n % 3)}>
                    <article className="pc-svc">
                      <div className="pc-svc-pic">
                        {p ? (
                          <Pic p={p} sizes="(min-width: 640px) 140px, 90px" />
                        ) : (
                          <span aria-hidden="true">
                            <Icon name={it.icon} />
                          </span>
                        )}
                      </div>
                      <div className="pc-svc-b">
                        <h3>{it.title}</h3>
                        <p>{it.description}</p>
                        {it.duration || it.price || target ? (
                          <div className="pc-svc-f">
                            <span className="pc-svc-meta">
                              {it.duration ? (
                                <span>
                                  <Clock />
                                  {it.duration}
                                </span>
                              ) : null}
                              {it.price ? <b>{it.price}</b> : null}
                            </span>
                            {target ? (
                              <a href={`#${target.id}`} className="pc-pick" data-pick={it.title} aria-label={`${w.book}: ${it.title}`}>
                                <span>{w.book}</span>
                                <i aria-hidden="true">
                                  <Arrow />
                                </i>
                              </a>
                            ) : null}
                          </div>
                        ) : (
                          <span />
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
          <Wave at="u" />
        </section>
      );
    },
    menu: (s, c) => {
      reserveShelf(c);
      const cats = s.categories.map((cat, n) => ({ ...cat, n })).filter((cat) => cat.items.length > 0);
      if (!cats.length) return null;
      const shots: { id: string; p: Photo; name: string; price?: string | null }[] = [];
      const rows = cats.map((cat) =>
        cat.items.map((d, m) => {
          const p = c.photo(shelfRef(cat.n, m));
          const id = p ? `${s.id}-f${cat.n}-${m}` : undefined;
          if (p && id) shots.push({ id, p, name: d.name, price: d.price });
          return { d, m, p, id };
        }),
      );
      const stage = shots.length > 0;
      const tabs = cats.length > 1;
      const firstShot = (k: number) => rows[k].find((r) => r.id)?.id;
      const onShot = firstShot(0) ?? shots[0]?.id;
      return (
        <section className="pc-sec" id={s.id} data-shop>
          <div className="pc-wrap">
            <div className="pc-shop-top">
              <Head kicker={words(c).shop} title={s.title} intro={s.intro} />
              {tabs ? (
                <div className="pc-tabs" role="tablist" aria-label={s.title.replace(/\*/g, "")} data-rv>
                  {cats.map((cat, k) => (
                    <button key={cat.n} type="button" role="tab" id={`${s.id}-t${k}`} aria-controls={`${s.id}-p${k}`} aria-selected={k === 0} tabIndex={k === 0 ? 0 : -1}>
                      {cat.name}
                      <sup>{cat.items.length}</sup>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <div className={`pc-shop-grid${stage ? " has-stage" : ""}`}>
              {stage ? (
                <div className="pc-stage" data-rv>
                  {shots.map((x) => (
                    <figure key={x.id} id={x.id} className={`pc-shot${x.id === onShot ? " is-on" : ""}`}>
                      <Pic p={x.p} sizes="(min-width: 900px) 34vw, 1px" />
                      <figcaption>
                        <span>{x.name}</span>
                        {x.price ? <b>{x.price}</b> : null}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
              <div>
                {cats.map((cat, k) => (
                  <div key={cat.n} {...(tabs ? { role: "tabpanel", id: `${s.id}-p${k}`, "aria-labelledby": `${s.id}-t${k}`, hidden: k !== 0 } : {})}>
                    <ol className="pc-list">
                      {rows[k].map(({ d, m, p, id }) => (
                        <li key={m} className={`pc-row${id && id === onShot ? " is-on" : ""}`} data-shot={id} data-rv style={i(m % 4)}>
                          {stage && p ? (
                            <span className="pc-row-th">
                              <Pic p={p} sizes="64px" />
                            </span>
                          ) : null}
                          <span className="pc-row-n" aria-hidden="true">
                            {String(m + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3>
                              {d.name}
                              {d.tags?.slice(0, 2).map((t) => (
                                <span key={t} className="pc-tag">
                                  {t}
                                </span>
                              ))}
                            </h3>
                            {d.description ? <p>{d.description}</p> : null}
                          </div>
                          {d.price ? <b className="pc-row-pr">{d.price}</b> : <span />}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
                {s.note ? (
                  <p className="pc-note" data-rv>
                    {s.note}
                  </p>
                ) : null}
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
        <section className="pc-sec" id={s.id}>
          <div className={`pc-wrap pc-about-in${a ? "" : " is-solo"}`}>
            {a ? (
              <div className="pc-about-pics">
                <span className="pc-about-sun" aria-hidden="true" />
                <figure className="pc-arch pc-rv-c" data-rv data-px>
                  <Pic p={a} sizes="(min-width: 980px) 38vw, 88vw" />
                </figure>
                {b ? (
                  <figure className="pc-dot pc-rv-c" data-rv style={i(3)}>
                    <Pic p={b} sizes="(min-width: 980px) 16vw, 36vw" />
                  </figure>
                ) : null}
              </div>
            ) : null}
            <div className="pc-about-copy">
              <Head kicker={c.t.kick.about} title={s.title} center={!a} />
              <p className="pc-lead" data-rv>
                {first}
              </p>
              {rest.map((x, n) => (
                <p key={n} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="pc-checks" data-rv>
                  {s.highlights.map((h) => (
                    <li key={h}>
                      <i aria-hidden="true">
                        <Check />
                      </i>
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
    statement: (s) => (
      <section className="pc-sec pc-teal pc-state" id={s.id}>
        <Wave at="t" />
        <div className="pc-wrap">
          <span className="pc-dots" aria-hidden="true" data-rv>
            <i />
            <i />
            <i />
          </span>
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="pc-kick" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
        <Wave at="u" />
      </section>
    ),
    process: (s, c) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} center />
          <ol className="pc-steps">
            {s.steps.map((st, n) => (
              <li key={n} className="pc-step" data-rv style={i(n)}>
                <span className="pc-step-n" aria-hidden="true">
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
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      return (
        <section className="pc-sec pc-gal" id={s.id}>
          <div className="pc-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} center />
            <ul className={`pc-wall n${Math.min(pics.length, 3)}`}>
              {pics.slice(0, 9).map((p, n) => (
                <li key={n} data-rv style={i(n % 3)}>
                  <figure className={`s${n % 3}`}>
                    <Pic p={p} sizes="(min-width: 900px) 30vw, 46vw" />
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    },
    features: (s, c) => (
      <section className="pc-sec pc-sand" id={s.id}>
        <div className="pc-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="pc-feats">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <div className="pc-feat">
                  <i aria-hidden="true">
                    <Icon name={it.icon} />
                  </i>
                  <h3>{it.title}</h3>
                  <p>{it.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    faq: (s, c) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap pc-faq-in">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="pc-acc" data-acc>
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
    hours: (s, c) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap pc-visit">
          <div className="pc-visit-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="pc-board" data-rv>
            <span className="pc-circle" aria-hidden="true" />
            <div className="pc-board-top">
              <h3>{c.t.hours}</h3>
              <NowBadge c={c} className="pc-now" />
            </div>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p className="z-note">{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    booking: (s, c) => {
      const w = words(c);
      const appt = s.kind === "appointment";
      const pets = appt ? animals(c.spec) : [];
      const chips = pets.length >= 2;
      return (
        <section className="pc-sec" id={s.id} data-book>
          <div className="pc-wrap">
            <div className="pc-book-in">
              <div className="pc-book-copy">
                <Head kicker={s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} />
                {s.body ? <p data-rv>{s.body}</p> : null}
                {chips ? (
                  <fieldset className="pc-pets" data-rv>
                    <legend>{w.pets}</legend>
                    <div data-chips="pet">
                      {[...pets, "other" as const].map((k) => (
                        <button key={k} type="button" aria-pressed="false" data-value={w[k]}>
                          <i aria-hidden="true">{w[k].charAt(0)}</i>
                          {w[k]}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                ) : null}
                {appt ? (
                  <div className="pc-ticket" data-rv aria-live="polite">
                    <p>{w.summary}</p>
                    <dl>
                      {chips ? (
                        <div>
                          <dt>{w.pet}</dt>
                          <dd className="is-empty" data-out="pet" data-empty={w.open}>
                            {w.open}
                          </dd>
                        </div>
                      ) : null}
                      {s.options.length ? (
                        <div>
                          <dt>{w.treatment}</dt>
                          <dd className="is-empty" data-out="svc" data-empty={w.open}>
                            {w.open}
                          </dd>
                        </div>
                      ) : null}
                      <div>
                        <dt>{w.when}</dt>
                        <dd className="is-empty" data-out="when" data-empty={w.open}>
                          {w.open}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ) : null}
                <Reachable c={c} hours={!c.spec.sections.some((x) => x.type === "hours")} />
              </div>
              <div className="pc-formcard" data-rv>
                <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} guests="chips" />
              </div>
            </div>
          </div>
        </section>
      );
    },
    contact: (s, c) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap">
          <div className={`pc-book-in${s.showForm ? "" : " is-solo"}`}>
            <div className="pc-book-copy">
              <Head kicker={c.t.kick.contact} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              <Reachable c={c} hours={!c.spec.sections.some((x) => x.type === "hours" || x.type === "booking")} />
            </div>
            {s.showForm ? (
              <div className="pc-formcard" data-rv>
                <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
              </div>
            ) : null}
          </div>
        </div>
      </section>
    ),
    cta: (s, c) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap">
          <div className="pc-cta" data-rv>
            <span className="pc-cta-o a" aria-hidden="true" />
            <span className="pc-cta-o b" aria-hidden="true" />
            <h2>{em(s.title)}</h2>
            {s.body ? <p>{s.body}</p> : null}
            <Btn c={c} href={s.cta.href}>
              {s.cta.label} <Arr />
            </Btn>
          </div>
        </div>
      </section>
    ),
    testimonials: (s, c) => (
      <section className="pc-sec pc-sand" id={s.id}>
        <div className="pc-wrap">
          <Head kicker={c.t.kick.testimonials} title={s.title} center />
          <ul className="pc-quotes">
            {s.items.map((q, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <blockquote className="pc-quote">
                  <span className="pc-q-mark" aria-hidden="true">
                    “
                  </span>
                  <p>{q.quote}</p>
                  <footer>
                    <b>{q.author}</b>
                    <a href={q.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {c.t.source}: {q.source}
                    </a>
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    team: (s, c) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap">
          <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} center />
          <ul className="pc-team">
            {s.members.map((m, n) => {
              const p = c.photo(m.image);
              return (
                <li key={n} data-rv style={i(n % 3)}>
                  {p ? (
                    <figure>
                      <Pic p={p} sizes="240px" />
                    </figure>
                  ) : null}
                  <h3>{m.name}</h3>
                  <p className="pc-kick">{m.role}</p>
                  {m.bio ? <p>{m.bio}</p> : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    ),
  },
};

