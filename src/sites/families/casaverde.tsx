import { Btn, DemoForm, em, heroFacts, Hours, i, Icon, Initial, Legal, long, offerWords, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Casa Verde: an original template (no portfolio demo) for Mediterranean restaurants,
 * trattorias and tavernas. Sun-bleached cream, sand, olive and terracotta; Young Serif set
 * large against Jost in small tracked capitals. The arch is the one motif and it is used as
 * architecture, never as ornament for its own sake: the opening is a split screen of an olive
 * panel and a tall arched doorway with the photograph standing in it, coloured sections start
 * with a shallow vault, the menu photograph, the opening hours and the reservation card are
 * arched windows. Signature interactions: a floating centred pill for navigation (an arched
 * sheet on the phone), a menu with course tabs that glides between courses and swaps the
 * course photograph, dish rows with dotted price leaders, an arcade gallery that slides, and
 * a reservation form with a guest stepper whose choices fill in a live "your table" card.
 */

const CSS = `
.d-casaverde{--cream:#f5eee1;--paper:#fbf7ef;--sand:#eadcc3;--sand2:#dccaa6;--olive:#45532a;--olive-d:#2e3920;--olive-l:#8b9766;--terra:#a84a28;--terra-d:#923f1f;--terra-l:#f0b393;--ink:#2a2619;--text:#3d3829;--dim:#5f5745;--mute:#c9c0a5;--line:rgba(42,38,25,.15);--pad:clamp(18px,4.6vw,72px);--maxw:1360px;--side:max(var(--pad),calc((100% - var(--maxw)) / 2 + var(--pad)));--disp:"Young Serif",Georgia,serif;--body:"Jost",ui-sans-serif,system-ui,sans-serif;--ease:cubic-bezier(.22,.75,.2,1);--arch:999px 999px 0 0;--vault:clamp(46px,8vw,140px);--z-bg2:var(--paper);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--terra);--z-on-accent:var(--paper);--z-display:var(--disp);--z-display-weight:400;--z-radius:18px;--z-field-radius:12px;--z-ico-radius:999px 999px 8px 8px;--z-sec:clamp(88px,10.5vw,164px);--z-h3:clamp(21px,1.8vw,26px);--z-statement:clamp(32px,4.4vw,64px);background:var(--cream);color:var(--text);font-family:var(--body);font-size:clamp(16px,1.05vw,17.5px);font-weight:400;line-height:1.65}
.d-casaverde ::selection{background:var(--terra);color:var(--paper)}
.d-casaverde [hidden]{display:none!important}
.d-casaverde section[id]{scroll-margin-top:96px}
.d-casaverde a{color:inherit;text-decoration:none}
.d-casaverde :focus-visible{outline:2px solid var(--terra);outline-offset:3px}
.d-casaverde h1,.d-casaverde h2,.d-casaverde h3,.d-casaverde h4{font-family:var(--disp);font-weight:400;line-height:1.06;letter-spacing:-.012em;color:var(--ink);overflow-wrap:break-word;text-wrap:balance}
.d-casaverde h1 em,.d-casaverde h2 em,.d-casaverde h3 em{font-style:normal;color:var(--terra)}
.d-casaverde h2{font-size:clamp(36px,4.5vw,68px)}
.d-casaverde h2.is-long{font-size:clamp(30px,3.3vw,50px)}
.d-casaverde .cv-wrap{position:relative;width:min(100%,var(--maxw));margin-inline:auto;padding-inline:var(--pad)}
.d-casaverde .cv-kick{display:inline-flex;align-items:center;gap:10px;font-size:12.5px;font-weight:500;line-height:1.4;letter-spacing:.2em;text-transform:uppercase;color:var(--terra-d)}
.d-casaverde .cv-kick svg,.d-casaverde .cv-eye svg{flex:none;width:11px;height:15px}
.d-casaverde .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 28px;border:0;border-radius:999px;font-family:var(--body);font-size:13.5px;font-weight:500;line-height:1.2;letter-spacing:.14em;text-transform:uppercase;text-align:center;cursor:pointer;transition:background-color .35s,color .35s,box-shadow .35s}
.d-casaverde .btn svg{flex:none;width:18px;height:18px;transition:transform .45s var(--ease)}
.d-casaverde .btn:hover svg{transform:translateX(4px)}
.d-casaverde .cv-fill{background:var(--terra);color:var(--paper)}
.d-casaverde .cv-fill:hover{background:var(--terra-d)}
.d-casaverde .cv-alt{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1.5px currentColor}
.d-casaverde .cv-alt:hover{background:var(--ink);color:var(--paper);box-shadow:none}
.d-casaverde .cv-textlink{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:13.5px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);background:linear-gradient(currentColor,currentColor) 0 calc(100% - 9px)/100% 1px no-repeat;transition:background-size .45s var(--ease)}
.d-casaverde .cv-textlink:hover{background-size:40% 1px}
.d-casaverde .cv-hdr{position:fixed;top:14px;left:0;right:0;z-index:60;display:flex;justify-content:center;padding:0 12px;pointer-events:none}
.d-casaverde .cv-pill{display:flex;align-items:center;gap:6px;max-width:100%;min-height:62px;padding:7px 7px 7px 9px;border-radius:999px;background:color-mix(in srgb,var(--paper) 90%,transparent);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);box-shadow:0 0 0 1px var(--line),0 18px 40px -30px rgba(42,38,25,.6);pointer-events:auto;transition:box-shadow .4s}
.d-casaverde.is-scrolled .cv-pill{box-shadow:0 0 0 1px var(--line),0 22px 44px -24px rgba(42,38,25,.5)}
.d-casaverde .cv-logo{display:flex;align-items:center;gap:11px;min-width:0;padding-right:12px;font-family:var(--disp);font-size:19px;line-height:1.05;color:var(--ink)}
.d-casaverde .cv-mark{display:grid;place-items:center;flex:none;width:38px;height:46px;padding-top:5px;border-radius:999px 999px 6px 6px;background:var(--olive);color:var(--paper);font-family:var(--disp);font-size:19px;line-height:1}
.d-casaverde .cv-name{min-width:0;max-width:24ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d-casaverde .cv-links{display:none;align-items:center;gap:0;padding:0 6px;border-left:1px solid var(--line)}
.d-casaverde .cv-links a{position:relative;display:inline-flex;align-items:center;min-height:46px;padding:0 14px;font-size:15px;font-weight:450;white-space:nowrap;color:var(--text);transition:color .25s}
.d-casaverde .cv-links a::after{content:"";position:absolute;left:50%;bottom:5px;width:8px;height:5px;margin-left:-4px;border-radius:999px 999px 0 0;background:var(--terra);transform:scale(0);transform-origin:50% 100%;transition:transform .35s var(--ease)}
.d-casaverde .cv-links a:hover{color:var(--terra-d)}
.d-casaverde .cv-links a:hover::after{transform:none}
.d-casaverde .cv-hcta{display:none;min-height:48px;max-width:250px;padding:0 22px;overflow:hidden;font-size:12.5px;white-space:nowrap;text-overflow:ellipsis}
.d-casaverde .cv-burger{position:relative;z-index:2;display:inline-flex;flex:none;align-items:center;gap:12px;min-height:48px;padding:0 18px 0 20px;border:0;border-radius:999px;background:var(--olive);color:var(--paper);font:500 12.5px/1 var(--body);letter-spacing:.16em;text-transform:uppercase;cursor:pointer;transition:background-color .3s}
.d-casaverde .cv-burger:hover{background:var(--olive-d)}
.d-casaverde .cv-burger i{display:grid;gap:5px;width:16px}
.d-casaverde .cv-burger i::before,.d-casaverde .cv-burger i::after{content:"";height:1.5px;background:currentColor;transition:transform .45s var(--ease)}
.d-casaverde.menu-open .cv-burger i::before{transform:translateY(3.25px) rotate(45deg)}
.d-casaverde.menu-open .cv-burger i::after{transform:translateY(-3.25px) rotate(-45deg)}
@media (max-width:759px){.d-casaverde .cv-hdr{top:10px;padding:0 10px}.d-casaverde .cv-pill{width:100%;justify-content:space-between;min-height:58px;padding:6px 6px 6px 7px}.d-casaverde .cv-logo{font-size:17.5px}.d-casaverde .cv-mark{width:34px;height:42px;font-size:17px}}
@media (min-width:760px){.d-casaverde .cv-hcta{display:inline-flex}}
@media (min-width:1100px){.d-casaverde .cv-links{display:flex}.d-casaverde .cv-burger{display:none}}
.d-casaverde .cv-sheet{position:fixed;inset:0;z-index:55;background:color-mix(in srgb,var(--cream) 80%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;visibility:hidden;transition:opacity .45s var(--ease),visibility 0s .45s}
.d-casaverde .cv-sheet.is-open{opacity:1;visibility:visible;transition:opacity .45s var(--ease)}
.d-casaverde .cv-sheet-bg{position:absolute;inset:0}
.d-casaverde .cv-sheet-in{position:absolute;left:10px;right:10px;top:80px;bottom:10px;display:flex;flex-direction:column;gap:24px;padding:clamp(72px,18vw,140px) clamp(24px,7vw,64px) calc(92px + env(safe-area-inset-bottom));overflow-y:auto;border-radius:50% 50% 26px 26px/clamp(80px,24vw,200px) clamp(80px,24vw,200px) 26px 26px;background:var(--olive-d);color:var(--mute);transform:translateY(48px);transition:transform .7s var(--ease)}
.d-casaverde .cv-sheet.is-open .cv-sheet-in{transform:none}
.d-casaverde .cv-sheet nav{display:grid}
.d-casaverde .cv-sheet nav a{display:flex;align-items:baseline;gap:16px;min-height:60px;padding:8px 0;border-bottom:1px solid color-mix(in srgb,var(--sand) 16%,transparent);font-family:var(--disp);font-size:clamp(28px,7.4vw,44px);line-height:1.1;color:var(--paper);opacity:0;transform:translateY(18px);transition:opacity .5s var(--ease),transform .6s var(--ease)}
.d-casaverde .cv-sheet nav a small{flex:none;width:28px;font-family:var(--body);font-size:12px;letter-spacing:.18em;color:var(--terra-l)}
.d-casaverde .cv-sheet.is-open nav a{opacity:1;transform:none;transition-delay:calc(.12s + var(--i,0) * 55ms)}
.d-casaverde .cv-sheet .btn{width:100%;flex:none}
.d-casaverde .cv-sheet-foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px 20px;font-size:14.5px}
.d-casaverde .cv-sheet-foot a{display:inline-flex;align-items:center;min-height:44px;color:var(--paper)}
.d-casaverde .cv-now{display:inline-flex;align-items:center;gap:8px;font:500 12px/1.3 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--olive)}
.d-casaverde .cv-now::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px color-mix(in srgb,currentColor 18%,transparent)}
.d-casaverde .cv-now.is-closed{color:var(--terra-d)}
.d-casaverde .cv-sheet .cv-now,.d-casaverde .is-olive .cv-now{color:var(--terra-l)}
.d-casaverde .cv-sheet .cv-now.is-open,.d-casaverde .is-olive .cv-now.is-open{color:#c6d29a}
.d-casaverde .cv-hero{position:relative;display:grid;min-height:min(100svh,980px);background:var(--sand)}
.d-casaverde .cv-hero-panel{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:48px;padding:clamp(120px,11vw,168px) var(--pad) clamp(34px,4vw,56px) max(var(--pad),calc((100vw - var(--maxw)) / 2 + var(--pad)));background:var(--olive);color:var(--sand)}
.d-casaverde .cv-hero-copy{display:grid;gap:26px;justify-items:start;max-width:700px;margin-block:auto}
.d-casaverde .cv-eye{display:inline-flex;align-items:center;gap:10px;font-size:12.5px;font-weight:500;line-height:1.4;letter-spacing:.2em;text-transform:uppercase;color:var(--terra-l)}
.d-casaverde .cv-hero h1{font-size:clamp(46px,6vw,98px);line-height:1;letter-spacing:-.018em;color:var(--paper)}
.d-casaverde .cv-hero h1.is-m{font-size:clamp(40px,4.8vw,78px)}
.d-casaverde .cv-hero h1.is-s{font-size:clamp(34px,3.8vw,60px);line-height:1.04}
.d-casaverde .cv-hero h1 em{color:var(--terra-l)}
.d-casaverde .cv-lede{max-width:46ch;font-size:clamp(17px,1.3vw,20px);line-height:1.6;color:var(--sand)}
.d-casaverde .cv-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px}
.d-casaverde .cv-hero .cv-textlink{color:var(--paper)}
.d-casaverde .cv-hero-copy>*{animation:cv-up 1s var(--ease) both;animation-delay:calc(.15s + var(--i,0) * 110ms)}
.d-casaverde .cv-hero-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:16px 28px;padding-top:24px;border-top:1px solid color-mix(in srgb,var(--sand) 26%,transparent);animation:cv-up 1s var(--ease) .7s both}
.d-casaverde .cv-hero-facts dt{font-size:11.5px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--terra-l)}
.d-casaverde .cv-hero-facts dd{margin:4px 0 0;font-size:15.5px;line-height:1.45;color:var(--paper)}
.d-casaverde .cv-hero-facts a{text-decoration:underline;text-decoration-color:color-mix(in srgb,var(--paper) 40%,transparent);text-underline-offset:4px}
.d-casaverde .cv-hero-stage{position:relative;display:grid;align-items:end;justify-items:center;padding:clamp(104px,10vw,150px) var(--pad) 0;overflow:hidden}
.d-casaverde .cv-door{position:relative;width:min(100%,520px,calc((100svh - 170px) * .72));animation:cv-up 1.1s var(--ease) .1s both}
.d-casaverde .cv-door::before{content:"";position:absolute;inset:-18px -18px 0 18px;border:1.5px solid var(--terra);border-radius:var(--arch);pointer-events:none}
.d-casaverde .cv-sun{position:absolute;right:-12%;top:14%;width:28%;aspect-ratio:1;border-radius:50%;background:var(--terra);opacity:.92}
.d-casaverde .cv-hero-arch{position:relative;z-index:1;margin:0;aspect-ratio:5/7;overflow:hidden;border-radius:var(--arch);background:var(--sand2);animation:cv-open 1.5s var(--ease) .15s both}
.d-casaverde .cv-hero-arch img{width:100%;height:100%;object-fit:cover;animation:cv-unzoom 2.2s var(--ease) .15s both}
.d-casaverde .cv-badge{position:absolute;z-index:2;left:-38px;bottom:16%;display:grid;place-items:center;width:136px;height:136px;padding:20px;border-radius:50%;background:var(--paper);font-family:var(--disp);font-size:16px;line-height:1.15;text-align:center;color:var(--olive-d);box-shadow:0 20px 40px -24px rgba(42,38,25,.6);transform:rotate(-8deg);animation:cv-pop .9s var(--ease) 1s both}
.d-casaverde .cv-window{position:relative;z-index:1;display:grid;align-content:end;gap:18px;width:min(100%,460px);min-height:min(66svh,600px);padding:clamp(120px,14vw,180px) clamp(26px,3vw,44px) clamp(32px,3vw,48px);border-radius:var(--arch);background:var(--terra);color:var(--paper);animation:cv-up 1.1s var(--ease) .1s both}
.d-casaverde .cv-window>p{font-size:12px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--paper)}
.d-casaverde .cv-window ul{display:grid}
.d-casaverde .cv-window li a,.d-casaverde .cv-window li span{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:52px;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--paper) 30%,transparent);font-family:var(--disp);font-size:clamp(19px,1.6vw,23px);line-height:1.2}
.d-casaverde .cv-window li a svg{flex:none;width:18px;height:18px;transition:transform .4s var(--ease)}
.d-casaverde .cv-window li a:hover svg{transform:translateX(4px)}
.d-casaverde .cv-window dl{display:grid;gap:14px}
.d-casaverde .cv-window dt{font-size:11.5px;letter-spacing:.2em;text-transform:uppercase}
.d-casaverde .cv-window dd{margin:2px 0 0;font-family:var(--disp);font-size:20px;line-height:1.3}
.d-casaverde .cv-hero.no-stage{grid-template-columns:minmax(0,1fr)}
.d-casaverde .cv-hero.no-stage .cv-hero-copy{max-width:900px}
@media (min-width:960px){.d-casaverde .cv-hero{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr)}.d-casaverde[data-hero="mirror"] .cv-hero{grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)}.d-casaverde[data-hero="mirror"] .cv-hero-stage{order:-1}.d-casaverde[data-hero="mirror"] .cv-hero-panel{padding-left:var(--pad);padding-right:max(var(--pad),calc((100vw - var(--maxw)) / 2 + var(--pad)))}}
@media (max-width:959px){.d-casaverde .cv-hero{min-height:0}.d-casaverde .cv-hero-stage{order:-1;padding-top:96px}.d-casaverde .cv-door{width:min(64vw,330px)}.d-casaverde .cv-hero-arch{aspect-ratio:4/5}.d-casaverde .cv-door::before{inset:-12px -12px 0 12px}.d-casaverde .cv-badge{left:-22%;bottom:12%;width:104px;height:104px;padding:14px;font-size:13px}.d-casaverde .cv-hero-panel{padding-top:clamp(40px,8vw,72px);gap:40px}.d-casaverde .cv-window{min-height:0;padding-top:120px;width:min(100%,420px)}.d-casaverde .cv-hero:not(.has-pic) .cv-hero-stage{order:0;padding-top:0;padding-bottom:0;background:var(--olive)}.d-casaverde .cv-hero:not(.has-pic) .cv-hero-panel{padding-top:clamp(110px,24vw,150px)}}
.d-casaverde .cv-sec{position:relative;padding-block:var(--z-sec)}
.d-casaverde :is(.is-cream,.z-sec:not(.z-cta)) + :is(.is-cream,.z-sec:not(.z-cta)){padding-top:calc(var(--z-sec) * .42)}
.d-casaverde .is-sand{background:var(--sand)}
.d-casaverde .is-olive{background:var(--olive-d);color:var(--mute);--z-ink:var(--paper);--z-dim:var(--mute);--z-line:color-mix(in srgb,var(--sand) 18%,transparent)}
.d-casaverde .is-olive h2,.d-casaverde .is-olive h3{color:var(--paper)}
.d-casaverde .is-olive h2 em{color:var(--terra-l)}
.d-casaverde .is-olive .cv-kick{color:var(--terra-l)}
.d-casaverde .is-olive .cv-intro,.d-casaverde .is-olive .cv-book-copy>p{color:var(--mute)}
.d-casaverde .is-olive .z-reach a{color:var(--paper)}
.d-casaverde .cv-vault{border-radius:50% 50% 0 0/var(--vault) var(--vault) 0 0;padding-top:calc(var(--z-sec) + var(--vault) * .4)}
.d-casaverde .cv-head{display:grid;justify-items:start;gap:18px;max-width:780px;margin-bottom:clamp(40px,5vw,72px)}
.d-casaverde .cv-head.is-center{justify-items:center;margin-inline:auto;text-align:center}
.d-casaverde .cv-intro{max-width:54ch;font-size:clamp(16.5px,1.15vw,18.5px);color:var(--dim)}
.demo-js .d-casaverde [data-rv]{opacity:0;transform:translateY(26px);transition:opacity .9s var(--ease),transform 1.1s var(--ease);transition-delay:calc(var(--i,0) * 90ms)}
.demo-js .d-casaverde [data-rv].in{opacity:1;transform:none}
.d-casaverde .cv-about-grid{display:grid;gap:clamp(48px,7vw,120px);align-items:center}
@media (min-width:960px){.d-casaverde .cv-about-grid{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}
.d-casaverde .cv-about-pics{position:relative;width:min(100%,540px);padding:0 14% 12% 0}
.d-casaverde .cv-about-pics::before{content:"";position:absolute;left:8%;top:-22px;right:calc(14% - 22px);bottom:calc(12% + 22px);border:1.5px solid var(--terra);border-radius:var(--arch)}
.d-casaverde .cv-arch-big{position:relative;margin:0;aspect-ratio:4/5.3;overflow:hidden;border-radius:var(--arch);background:var(--sand)}
.d-casaverde .cv-arch-big img{width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-casaverde .cv-arch-small{position:absolute;right:0;bottom:0;width:44%;margin:0;aspect-ratio:3/4;overflow:hidden;border:10px solid var(--cream);border-radius:var(--arch);background:var(--sand)}
.d-casaverde .cv-arch-small img{width:100%;height:100%;object-fit:cover}
.d-casaverde .cv-about-copy{display:grid;gap:22px;justify-items:start}
.d-casaverde .cv-about-copy .cv-head{margin-bottom:6px}
.d-casaverde .cv-lead{max-width:30ch;font-family:var(--disp);font-size:clamp(22px,2vw,30px);line-height:1.3;color:var(--ink)}
.d-casaverde .cv-about-copy>p:not(.cv-lead){max-width:58ch;color:var(--dim)}
.d-casaverde .cv-hl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:0 28px;width:100%;margin-top:8px;border-top:1px solid var(--line)}
.d-casaverde .cv-hl li{display:flex;align-items:center;gap:14px;min-height:58px;padding:10px 0;border-bottom:1px solid var(--line);font-weight:500;color:var(--ink)}
.d-casaverde .cv-hl li::before{content:"";flex:none;width:10px;height:13px;border-radius:999px 999px 2px 2px;background:var(--olive-l)}
.d-casaverde .cv-about.is-solo .cv-about-copy{max-width:900px;margin-inline:auto;justify-items:center;text-align:center}
.d-casaverde .cv-about.is-solo .cv-head{justify-items:center}
.d-casaverde .cv-about.is-solo .cv-lead{max-width:34ch}
.d-casaverde .cv-tabs-wrap{display:flex;justify-content:center;margin:0 auto clamp(36px,4vw,64px)}
.d-casaverde .cv-tabs{position:relative;display:flex;gap:2px;max-width:100%;padding:6px;overflow-x:auto;border-radius:999px;background:var(--cream);box-shadow:inset 0 0 0 1px var(--line);scrollbar-width:none}
.d-casaverde .cv-tabs::-webkit-scrollbar{display:none}
.d-casaverde .cv-tab{position:relative;z-index:1;display:inline-flex;flex:none;align-items:center;gap:10px;min-height:50px;padding:0 22px;border:0;border-radius:999px;background:none;font:500 15px/1 var(--body);white-space:nowrap;color:var(--text);cursor:pointer;transition:color .4s}
.d-casaverde .cv-tab small{font-family:var(--disp);font-size:13px;color:var(--terra-d);transition:color .4s}
.d-casaverde .cv-tab:hover{color:var(--terra-d)}
.d-casaverde .cv-tab[aria-selected="true"]{color:var(--paper)}
.d-casaverde .cv-tab[aria-selected="true"] small{color:var(--terra-l)}
.d-casaverde .cv-tabs:not(.is-ready) .cv-tab[aria-selected="true"]{background:var(--olive)}
.d-casaverde .cv-tab:focus-visible{outline-offset:-3px}
.d-casaverde .cv-tab-ind{position:absolute;z-index:0;left:0;top:6px;bottom:6px;width:var(--w,0);border-radius:999px;background:var(--olive);transform:translateX(var(--x,0));transition:transform .6s var(--ease),width .6s var(--ease)}
.d-casaverde .cv-menu-body{display:grid;gap:clamp(36px,5vw,96px);align-items:start}
@media (min-width:960px){.d-casaverde .cv-menu-body.has-pic{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr)}}
.d-casaverde .cv-course{animation:cv-panel .7s var(--ease)}
.d-casaverde .cv-course-head{display:flex;align-items:baseline;justify-content:space-between;gap:20px;padding-bottom:16px;border-bottom:1.5px solid var(--ink)}
.d-casaverde .cv-course-head h3{font-size:clamp(30px,3vw,46px)}
.d-casaverde .cv-course-head span{flex:none;font-size:12px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--dim)}
.d-casaverde .cv-dishes{display:grid;column-gap:56px}
@media (min-width:900px){.d-casaverde .cv-menu-body:not(.has-pic) .cv-dishes{grid-template-columns:repeat(2,minmax(0,1fr))}}
.d-casaverde .cv-dish{display:grid;gap:6px;align-content:start;padding:22px 0;border-bottom:1px solid var(--line)}
.d-casaverde .cv-dish-top{display:flex;align-items:baseline;gap:14px}
.d-casaverde .cv-dish h4{min-width:0;font-size:clamp(19px,1.55vw,23px);line-height:1.22;text-wrap:pretty}
.d-casaverde .cv-leader{flex:1 1 20px;min-width:20px;height:4px;background:radial-gradient(circle,var(--dim) 1px,transparent 1.5px) 0 50%/8px 4px repeat-x;opacity:.7;transform:translateY(-2px)}
.d-casaverde .cv-price{flex:none;font-family:var(--disp);font-size:clamp(18px,1.45vw,21px);white-space:nowrap;color:var(--terra-d);font-variant-numeric:tabular-nums}
.d-casaverde .cv-dish p{max-width:56ch;font-size:15.5px;line-height:1.55;color:var(--dim)}
.d-casaverde .cv-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.d-casaverde .cv-tags li{padding:3px 11px;border-radius:999px;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--olive) 45%,transparent);font-size:11.5px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--olive)}
.d-casaverde .cv-menu-fig{position:relative;width:100%;aspect-ratio:4/5.4;overflow:hidden;border-radius:var(--arch);background:var(--sand2)}
@media (min-width:960px){.d-casaverde .cv-menu-fig{position:sticky;top:110px}}
@media (max-width:959px){.d-casaverde .cv-menu-fig{order:-1;width:min(78%,320px);margin-inline:auto;aspect-ratio:1/1.1}}
.d-casaverde .cv-mfig{position:absolute;inset:0;margin:0;opacity:0;transform:scale(1.08);transition:opacity .9s var(--ease),transform 1.6s var(--ease)}
.d-casaverde .cv-mfig.is-on{opacity:1;transform:none}
.d-casaverde .cv-mfig img{width:100%;height:100%;object-fit:cover}
.d-casaverde .cv-mfig figcaption{position:absolute;left:50%;bottom:22px;max-width:calc(100% - 40px);padding:9px 20px;overflow:hidden;border-radius:999px;background:var(--paper);font-family:var(--disp);font-size:16px;line-height:1.2;white-space:nowrap;text-overflow:ellipsis;color:var(--ink);transform:translateX(-50%)}
.d-casaverde .cv-note{max-width:70ch;margin:40px auto 0;font-size:14px;text-align:center;color:var(--dim)}
.d-casaverde .cv-statement{text-align:center}
.d-casaverde .cv-statement .cv-wrap{display:grid;justify-items:center;gap:30px}
.d-casaverde .cv-statement h2{max-width:24ch;font-size:var(--z-statement);line-height:1.12}
.d-casaverde .cv-arcade{display:block;width:76px;height:34px;color:var(--terra)}
.d-casaverde .cv-gal-top{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:24px;margin-bottom:clamp(36px,4vw,60px)}
.d-casaverde .cv-gal-top .cv-head{margin-bottom:0}
.d-casaverde .cv-gal-nav{display:flex;gap:10px}
.d-casaverde .cv-round{display:grid;place-items:center;width:56px;height:56px;padding:0;border:0;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);cursor:pointer;transition:background-color .3s,color .3s,opacity .3s}
.d-casaverde .cv-round svg{width:20px;height:20px}
.d-casaverde .cv-round:hover:not(:disabled){background:var(--olive);color:var(--paper);box-shadow:none}
.d-casaverde .cv-round:disabled{opacity:.35;cursor:default}
.d-casaverde .cv-gal-track{display:flex;gap:clamp(14px,1.6vw,26px);padding:0 var(--side) 8px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--side);scrollbar-width:none;overscroll-behavior-x:contain}
.d-casaverde .cv-gal-track::-webkit-scrollbar{display:none}
.d-casaverde .cv-gal-item{flex:none;width:clamp(230px,26vw,390px);margin:0;scroll-snap-align:start}
.d-casaverde .cv-gal-item:nth-child(even){padding-top:clamp(36px,5vw,84px)}
.d-casaverde .cv-gal-arch{aspect-ratio:3/4.2;overflow:hidden;border-radius:var(--arch);background:var(--sand)}
.d-casaverde .cv-gal-arch img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
.d-casaverde .cv-gal-item:hover img{transform:scale(1.05)}
.d-casaverde .cv-gal-item figcaption{margin-top:14px;font-size:12px;font-weight:500;letter-spacing:.2em;color:var(--dim)}
.d-casaverde .cv-gal-grid{display:grid;gap:clamp(14px,1.6vw,26px);grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.d-casaverde .cv-gal-grid .cv-gal-item{width:auto}
.d-casaverde .cv-gal-grid .cv-gal-arch{aspect-ratio:4/4.4}
.d-casaverde .cv-show-frame{position:relative;display:grid}
.d-casaverde .cv-show-arch{position:relative;height:clamp(420px,58vw,760px);margin:0;overflow:hidden;border-radius:50% 50% 24px 24px/clamp(120px,22vw,320px) clamp(120px,22vw,320px) 24px 24px;background:var(--sand)}
.d-casaverde .cv-show-arch img{position:absolute;left:0;top:-6%;width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%))}
.d-casaverde .cv-show-card{position:relative;z-index:1;display:grid;gap:18px;justify-items:start;width:min(100% - 24px,580px);margin:-130px 0 0 clamp(12px,4vw,72px);padding:clamp(28px,3.4vw,52px);border-radius:24px;background:var(--paper);box-shadow:0 34px 60px -42px rgba(42,38,25,.55)}
.d-casaverde .cv-show-card h2{font-size:clamp(32px,3.4vw,52px)}
.d-casaverde .cv-show-card>p{color:var(--dim)}
.d-casaverde .cv-show:not(.has-pic) .cv-show-card{margin:0 auto;justify-items:center;text-align:center;background:var(--sand);box-shadow:none}
.d-casaverde .cv-feats{display:grid;gap:clamp(36px,4vw,56px) clamp(24px,3vw,48px);grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))}
.d-casaverde .cv-feat{position:relative;display:grid;gap:14px;align-content:start;padding-top:28px;border-top:1px solid var(--line)}
.d-casaverde .cv-feat-ico{display:grid;place-items:center;width:58px;height:72px;padding-top:8px;border-radius:999px 999px 6px 6px;box-shadow:inset 0 0 0 1.5px var(--terra);color:var(--terra);transition:background-color .4s,color .4s}
.d-casaverde .cv-feat-ico svg{width:24px;height:24px}
.d-casaverde .cv-feat:hover .cv-feat-ico{background:var(--terra);color:var(--paper)}
.d-casaverde .cv-feat small{position:absolute;right:0;top:26px;font-family:var(--disp);font-size:15px;color:var(--dim)}
.d-casaverde .cv-feat p{color:var(--dim)}
.d-casaverde .cv-steps{display:grid;gap:clamp(28px,3vw,44px);grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-casaverde .cv-step{display:grid;gap:14px;align-content:start}
.d-casaverde .cv-step>b{display:grid;place-items:end center;width:64px;height:82px;padding-bottom:14px;border-radius:999px 999px 6px 6px;background:var(--olive);font-family:var(--disp);font-size:26px;font-weight:400;line-height:1;color:var(--paper)}
.d-casaverde .cv-step p{color:var(--dim)}
.d-casaverde .cv-book-grid{display:grid;gap:clamp(44px,6vw,100px);align-items:start}
@media (min-width:960px){.d-casaverde .cv-book-grid{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}
.d-casaverde .cv-book-copy{display:grid;gap:26px;align-content:start;justify-items:start}
.d-casaverde .cv-book-copy .cv-head{margin-bottom:0}
.d-casaverde .cv-book-copy>p{max-width:50ch}
.d-casaverde .cv-book-copy .z-hours,.d-casaverde .cv-book-copy .z-reach{width:100%;max-width:440px}
.d-casaverde .cv-ticket{position:relative;display:grid;gap:16px;justify-items:center;width:min(100%,320px);padding:70px 26px 26px;border-radius:999px 999px 20px 20px;background:var(--olive);text-align:center;color:var(--mute)}
.d-casaverde .cv-ticket::before{content:"";position:absolute;inset:9px;border:1px solid color-mix(in srgb,var(--sand) 26%,transparent);border-radius:999px 999px 13px 13px;pointer-events:none}
.d-casaverde .cv-ticket-k{font-size:11.5px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:var(--terra-l)}
.d-casaverde .cv-ticket-g{display:grid;justify-items:center;line-height:1.2}
.d-casaverde .cv-ticket-g b{display:block;font-family:var(--disp);font-size:84px;font-weight:400;line-height:1;color:var(--paper)}
.d-casaverde .cv-ticket dl{display:grid;grid-template-columns:1fr 1fr;width:100%;border-top:1px solid color-mix(in srgb,var(--sand) 22%,transparent)}
.d-casaverde .cv-ticket dl div{display:grid;gap:4px;padding:14px 6px 4px}
.d-casaverde .cv-ticket dl div+div{border-left:1px solid color-mix(in srgb,var(--sand) 22%,transparent)}
.d-casaverde .cv-ticket dt{font-size:11px;letter-spacing:.18em;text-transform:uppercase}
.d-casaverde .cv-ticket dd{margin:0;font-family:var(--disp);font-size:17px;line-height:1.3;color:var(--paper);overflow-wrap:anywhere}
.d-casaverde .cv-ticket .is-bump{animation:cv-bump .5s var(--ease)}
@media (max-width:620px){.d-casaverde .cv-ticket{display:none}}
.d-casaverde .cv-ticket-name{max-width:100%;overflow:hidden;font-family:var(--disp);font-size:15px;white-space:nowrap;text-overflow:ellipsis;color:var(--terra-l)}
.d-casaverde .cv-formcard{padding:clamp(26px,3.6vw,52px);border-radius:28px;background:var(--paper);color:var(--text);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);box-shadow:0 44px 80px -52px rgba(0,0,0,.6)}
.d-casaverde .is-sand .cv-formcard{box-shadow:0 0 0 1px var(--line),0 40px 70px -50px rgba(42,38,25,.5)}
.d-casaverde .z-form{gap:26px}
.d-casaverde .z-fields{gap:22px 24px}
.d-casaverde .z-field label,.d-casaverde .z-chipset legend{font-size:11.5px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--dim)}
.d-casaverde .z-field input,.d-casaverde .z-field select{min-height:52px;padding:10px 2px;border:0;border-bottom:1.5px solid var(--line);border-radius:0;background:transparent;color:var(--ink);font-size:17px;transition:border-color .3s,box-shadow .3s}
.d-casaverde .z-field textarea{border:1.5px solid var(--line);border-radius:14px;background:transparent;color:var(--ink);transition:border-color .3s}
.d-casaverde .z-field input:hover,.d-casaverde .z-field select:hover,.d-casaverde .z-field textarea:hover{border-color:color-mix(in srgb,var(--ink) 40%,transparent)}
.d-casaverde .z-field input:focus,.d-casaverde .z-field select:focus{border-color:var(--terra);box-shadow:0 1.5px 0 var(--terra);outline:none}
.d-casaverde .z-field textarea:focus{border-color:var(--terra);outline:none}
.d-casaverde .z-field :focus-visible{outline:none}
.d-casaverde .z-field select{padding-right:28px;background-image:linear-gradient(45deg,transparent 50%,var(--ink) 50%),linear-gradient(135deg,var(--ink) 50%,transparent 50%);background-position:calc(100% - 12px) 55%,calc(100% - 6px) 55%;background-size:6px 6px;background-repeat:no-repeat}
.d-casaverde .z-field input::-webkit-calendar-picker-indicator{opacity:.55;cursor:pointer}
.d-casaverde .z-chips button{border-radius:999px;font-family:var(--disp)}
.d-casaverde .z-chips.cv-hide{display:none}
.d-casaverde .cv-stepper{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px;border-radius:999px;background:var(--cream);box-shadow:inset 0 0 0 1px var(--line)}
.d-casaverde .cv-stepper button{display:grid;flex:none;place-items:center;width:52px;height:52px;padding:0;border:0;border-radius:50%;background:var(--paper);box-shadow:0 0 0 1px var(--line);font:400 24px/1 var(--body);color:var(--ink);cursor:pointer;transition:background-color .3s,color .3s,opacity .3s}
.d-casaverde .cv-stepper button:hover:not(:disabled){background:var(--olive);color:var(--paper);box-shadow:none}
.d-casaverde .cv-stepper button:disabled{opacity:.35;cursor:default}
.d-casaverde .cv-stepper-v{display:flex;align-items:baseline;gap:8px;color:var(--dim)}
.d-casaverde .cv-stepper output{font-family:var(--disp);font-size:30px;line-height:1;color:var(--ink)}
.d-casaverde .z-form .btn{min-height:58px}
.d-casaverde .form-note{text-align:center}
.d-casaverde .form-status{border:0;border-radius:14px;background:var(--sand);color:var(--ink)}
.d-casaverde .cv-visit-grid{display:grid;gap:clamp(44px,6vw,110px);align-items:center}
@media (min-width:960px){.d-casaverde .cv-visit-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.d-casaverde .cv-visit-copy{display:grid;gap:24px;justify-items:start}
.d-casaverde .cv-visit-copy .cv-head{margin-bottom:0}
.d-casaverde .cv-visit-copy>p{max-width:50ch;color:var(--dim)}
.d-casaverde .cv-hours-arch{position:relative;display:grid;gap:20px;width:min(100%,560px);justify-self:center;padding:clamp(70px,9vw,110px) clamp(22px,4vw,56px) clamp(26px,3vw,44px);border-radius:999px 999px 24px 24px;background:var(--sand)}
.d-casaverde .cv-hours-t{display:grid;justify-items:center;gap:10px;text-align:center}
.d-casaverde .cv-hours-t b{font-family:var(--disp);font-size:clamp(24px,2.2vw,30px);font-weight:400;line-height:1.1;color:var(--ink)}
.d-casaverde .z-hours{border-top:1px solid var(--line)}
.d-casaverde .z-hours div{align-items:center;padding:13px 10px;border-radius:10px}
.d-casaverde .z-hours dt{font-weight:500;color:var(--ink)}
.d-casaverde .z-hours div.is-today{border-bottom-color:transparent;background:var(--paper);color:var(--terra-d)}
.d-casaverde .z-hours div.is-today dt,.d-casaverde .z-hours div.is-today dd{color:var(--terra-d)}
.d-casaverde .is-olive .z-hours dt{color:var(--paper)}
.d-casaverde .is-olive .z-hours div.is-today{background:var(--olive)}
.d-casaverde .is-olive .z-hours div.is-today dt,.d-casaverde .is-olive .z-hours div.is-today dd{color:var(--terra-l)}
.d-casaverde .z-reach{gap:4px}
.d-casaverde .z-reach a{font-weight:500}
.d-casaverde .z-reach .z-route{color:var(--terra-d)}
.d-casaverde .is-olive .z-reach .z-route{color:var(--terra-l)}
.d-casaverde .cv-faq-grid{display:grid;gap:clamp(32px,5vw,100px);align-items:start}
@media (min-width:960px){.d-casaverde .cv-faq-grid{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}.d-casaverde .cv-faq-grid>.cv-head{position:sticky;top:120px}}
.d-casaverde .cv-acc{border-top:1.5px solid var(--ink)}
.d-casaverde .cv-acc details{border-bottom:1px solid var(--line)}
.d-casaverde .cv-acc summary{display:flex;align-items:center;justify-content:space-between;gap:22px;min-height:76px;padding:16px 0;font-family:var(--disp);font-size:clamp(19px,1.6vw,23px);line-height:1.3;color:var(--ink);cursor:pointer;list-style:none;transition:color .3s}
.d-casaverde .cv-acc summary::-webkit-details-marker{display:none}
.d-casaverde .cv-acc summary:hover{color:var(--terra-d)}
.d-casaverde .cv-acc summary i{position:relative;display:grid;flex:none;place-items:center;width:42px;height:42px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--line);transition:transform .45s var(--ease),background-color .3s}
.d-casaverde .cv-acc summary i::before,.d-casaverde .cv-acc summary i::after{content:"";position:absolute;width:14px;height:1.5px;background:var(--ink);transition:background-color .3s}
.d-casaverde .cv-acc summary i::after{transform:rotate(90deg)}
.d-casaverde .cv-acc details[open] summary i{transform:rotate(45deg);background:var(--terra);box-shadow:none}
.d-casaverde .cv-acc details[open] summary i::before,.d-casaverde .cv-acc details[open] summary i::after{background:var(--paper)}
.d-casaverde .cv-acc details>p{max-width:62ch;padding:0 60px 26px 0;color:var(--dim);animation:cv-panel .5s var(--ease)}
.d-casaverde .cv-cta-arch{display:grid;justify-items:center;gap:24px;max-width:1040px;margin-inline:auto;padding:clamp(110px,13vw,190px) clamp(24px,6vw,96px) clamp(56px,7vw,96px);border-radius:50% 50% 28px 28px/clamp(120px,20vw,300px) clamp(120px,20vw,300px) 28px 28px;background:var(--terra);text-align:center;color:var(--paper)}
.d-casaverde .cv-cta-arch h2{max-width:20ch;color:var(--paper)}
.d-casaverde .cv-cta-arch h2 em{color:var(--paper);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.16em;text-decoration-color:color-mix(in srgb,var(--paper) 55%,transparent)}
.d-casaverde .cv-cta-arch>p{max-width:50ch}
.d-casaverde .cv-cta-arch .cv-fill{background:var(--paper);color:var(--terra-d)}
.d-casaverde .cv-cta-arch .cv-fill:hover{background:var(--olive-d);color:var(--paper)}
.d-casaverde .cv-contact-grid{display:grid;gap:clamp(44px,6vw,100px);align-items:start}
@media (min-width:960px){.d-casaverde .cv-contact-grid{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}
.d-casaverde .cv-contact-grid.is-solo{grid-template-columns:minmax(0,1fr);max-width:820px;margin-inline:auto;justify-items:center;text-align:center}
.d-casaverde .cv-contact-grid.is-solo .cv-book-copy{justify-items:center}
.d-casaverde .cv-contact-grid.is-solo .z-reach{justify-items:center}
.d-casaverde .z-card{border:0;border-radius:20px;background:var(--paper);box-shadow:0 0 0 1px var(--line)}
.d-casaverde .z-pack{padding-top:clamp(84px,8vw,110px);border-radius:999px 999px 20px 20px}
.d-casaverde .z-pack h3,.d-casaverde .z-pack .z-pack-price,.d-casaverde .z-pack .z-tag{justify-self:center;text-align:center}
.d-casaverde .z-pack.is-featured{background:var(--olive-d);box-shadow:none;color:var(--mute);--z-ink:var(--paper);--z-dim:var(--mute);--z-line:color-mix(in srgb,var(--sand) 18%,transparent)}
.d-casaverde .z-pack.is-featured h3{color:var(--paper)}
.d-casaverde .z-pack.is-featured .z-tag{color:var(--terra-l)}
.d-casaverde .z-pic{border-radius:18px}
.d-casaverde .z-pic-tall,.d-casaverde .z-team .z-pic{border-radius:var(--arch)}
.d-casaverde .z-rows{border-top:1.5px solid var(--ink)}
.d-casaverde .z-rows small,.d-casaverde .z-steps small{font-family:var(--disp);font-size:16px;letter-spacing:0;color:var(--terra-d)}
.d-casaverde .z-price{color:var(--terra-d);font-family:var(--disp)}
.d-casaverde .z-ico{border:0;box-shadow:inset 0 0 0 1.5px var(--terra);color:var(--terra);height:58px}
.d-casaverde .z-quotes blockquote{padding:30px;border:0;border-radius:20px;background:var(--paper)}
.d-casaverde .z-quotes blockquote>p{font-size:clamp(19px,1.6vw,24px)}
.d-casaverde .z-ba{border-radius:20px}
.d-casaverde .z-channel{border:0;border-radius:20px;background:var(--paper);box-shadow:0 0 0 1px var(--line);transition:box-shadow .3s}
.d-casaverde .z-channel:hover{box-shadow:0 0 0 1.5px var(--terra)}
.d-casaverde .z-ticks li::before{width:10px;height:12px;top:.5em;border-radius:999px 999px 2px 2px;background:var(--olive-l)}
.d-casaverde .z-acc summary{font-family:var(--disp)}
.d-casaverde .cv-foot{position:relative;margin-top:clamp(40px,6vw,90px);padding:calc(clamp(80px,9vw,140px) + var(--vault) * .4) 0 128px;border-radius:50% 50% 0 0/var(--vault) var(--vault) 0 0;background:var(--olive-d);color:var(--mute)}
.d-casaverde .cv-foot-top{display:grid;gap:24px;justify-items:center;padding-bottom:clamp(48px,5vw,76px);text-align:center;border-bottom:1px solid color-mix(in srgb,var(--sand) 16%,transparent)}
.d-casaverde .cv-foot-mark{display:grid;place-items:center;width:52px;height:64px;padding-top:6px;border-radius:999px 999px 8px 8px;background:var(--terra);font-family:var(--disp);font-size:26px;line-height:1;color:var(--paper)}
.d-casaverde .cv-foot-name{max-width:100%;font-family:var(--disp);font-size:clamp(50px,9vw,140px);line-height:.98;letter-spacing:-.02em;color:var(--paper);overflow-wrap:break-word}
.d-casaverde .cv-foot-top>p:not(.cv-foot-name){max-width:52ch}
.d-casaverde .cv-foot-grid{display:grid;gap:36px;padding-block:clamp(44px,5vw,70px);grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-casaverde .cv-foot-grid h3{margin-bottom:12px;font-family:var(--body);font-size:12px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--terra-l)}
.d-casaverde .cv-foot-grid a,.d-casaverde .cv-foot-grid span{display:flex;align-items:center;min-height:38px;line-height:1.4}
.d-casaverde .cv-foot-grid a{color:var(--paper);transition:color .25s}
.d-casaverde .cv-foot-grid a:hover{color:var(--terra-l)}
.d-casaverde .cv-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding-top:22px;border-top:1px solid color-mix(in srgb,var(--sand) 16%,transparent);font-size:13px}
.d-casaverde .cv-legal a{text-decoration:underline;text-underline-offset:3px}
@keyframes cv-up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes cv-open{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes cv-unzoom{from{transform:scale(1.16)}to{transform:none}}
@keyframes cv-pop{from{opacity:0;transform:rotate(-24deg) scale(.6)}to{opacity:1;transform:rotate(-8deg)}}
@keyframes cv-panel{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes cv-bump{0%{transform:translateY(-10px);opacity:0}100%{transform:none;opacity:1}}
@media (max-width:620px){.d-casaverde .cv-ctas .btn{flex:1 1 auto}.d-casaverde .cv-tabs-wrap{justify-content:flex-start;margin-inline:calc(-1 * var(--pad));padding-inline:var(--pad)}.d-casaverde .cv-tab{min-height:46px;padding:0 18px;font-size:14.5px}.d-casaverde .cv-about-pics{padding:0 12% 14% 0}.d-casaverde .cv-arch-small{border-width:7px}.d-casaverde .cv-show-card{margin:-90px auto 0;width:calc(100% - 24px)}.d-casaverde .cv-acc details>p{padding-right:0}.d-casaverde .cv-gal-top{align-items:start}.d-casaverde .cv-feat small{top:28px}}
@media (prefers-reduced-motion:reduce){.d-casaverde .cv-hero-copy>*,.d-casaverde .cv-hero-facts,.d-casaverde .cv-door,.d-casaverde .cv-window,.d-casaverde .cv-hero-arch,.d-casaverde .cv-hero-arch img,.d-casaverde .cv-badge,.d-casaverde .cv-course,.d-casaverde .cv-acc details>p,.d-casaverde .cv-ticket .is-bump{animation:none}.d-casaverde .cv-arch-big img,.d-casaverde .cv-show-arch img{transform:none}.d-casaverde .cv-mfig{transform:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Course tabs: the olive pill glides to the chosen course (the panels and the course
 * photograph switch through the shared tab behaviour). The guest count of the reservation
 * form becomes a stepper, and the "your table" card repeats what the visitor chose. The
 * arcade gallery's buttons switch off at either end.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-casaverde');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
q('.cv-tabs').forEach(function(list){var ind=list.querySelector('.cv-tab-ind'),tabs=q('[role=tab]',list);if(!ind)return;
function place(move){var t=list.querySelector('[aria-selected="true"]');if(!t)return;ind.style.setProperty('--x',t.offsetLeft+'px');ind.style.setProperty('--w',t.offsetWidth+'px');list.classList.add('is-ready');if(move&&list.scrollWidth>list.clientWidth+2){list.scrollTo({left:t.offsetLeft-(list.clientWidth-t.offsetWidth)/2,behavior:reduce?'auto':'smooth'})}}
tabs.forEach(function(t){t.addEventListener('click',function(){requestAnimationFrame(function(){place(true)})});t.addEventListener('keydown',function(){requestAnimationFrame(function(){place(true)})})});
W.addEventListener('resize',function(){place(false)});W.addEventListener('load',function(){place(false)});if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){place(false)});place(false)});
q('.cv-formcard [data-chips="guests"]').forEach(function(g){var card=g.closest('.cv-formcard'),bs=q('button',g);if(!bs.length||!card)return;
var st=d.createElement('div'),minus=d.createElement('button'),plus=d.createElement('button'),mid=d.createElement('span'),out=d.createElement('output'),lab=d.createElement('span');
st.className='cv-stepper';mid.className='cv-stepper-v';minus.type='button';plus.type='button';minus.textContent='\\u2212';plus.textContent='+';minus.setAttribute('aria-label',card.getAttribute('data-less')||'-');plus.setAttribute('aria-label',card.getAttribute('data-more')||'+');out.setAttribute('aria-live','polite');lab.textContent=card.getAttribute('data-persons')||'';
mid.appendChild(out);mid.appendChild(lab);st.appendChild(minus);st.appendChild(mid);st.appendChild(plus);g.parentNode.insertBefore(st,g);g.classList.add('cv-hide');
function cur(){for(var k=0;k<bs.length;k++)if(bs[k].getAttribute('aria-pressed')==='true')return k;return 0}
function sync(){var k=cur();out.textContent=bs[k].textContent.trim();minus.disabled=k===0;plus.disabled=k===bs.length-1}
minus.addEventListener('click',function(){var k=cur();if(k>0)bs[k-1].click();sync()});plus.addEventListener('click',function(){var k=cur();if(k<bs.length-1)bs[k+1].click();sync()});bs.forEach(function(b){b.addEventListener('click',sync)});sync()});
q('[data-cv-ticket]').forEach(function(t){var sec=t.closest('section'),f=sec&&sec.querySelector('form');if(!f)return;var lang=d.documentElement.lang||'nl',o=function(n){return t.querySelector('[data-cv-out="'+n+'"]')};
var di=f.querySelector('input[type=date]'),ti=f.querySelector('input[type=time]');
if(di){var n=new Date(),p=function(x){return (x<10?'0':'')+x};di.min=n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate())}
function bump(el){if(reduce)return;el.classList.remove('is-bump');void el.offsetWidth;el.classList.add('is-bump')}
function set(el,v){if(el&&el.textContent!==v){el.textContent=v;bump(el)}}
function upd(){var g=f.querySelector('[data-chips="guests"] [aria-pressed="true"]');if(g)set(o('guests'),g.textContent.trim());
var dv=o('date');if(dv){var v=dv.getAttribute('data-empty');if(di&&di.value){var x=new Date(di.value+'T12:00:00');v=di.value;try{v=x.toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'short'})}catch(e){}}set(dv,v)}
var tv=o('time');if(tv)set(tv,(ti&&ti.value)||tv.getAttribute('data-empty'))}
f.addEventListener('input',upd);f.addEventListener('change',upd);f.addEventListener('click',function(){setTimeout(upd,0)});upd()});
q('.cv-gal-track').forEach(function(tr){var sec=tr.closest('section'),nav=sec&&sec.querySelector('.cv-gal-nav');if(!nav)return;var pv=nav.querySelector('[data-scroll=prev]'),nx=nav.querySelector('[data-scroll=next]');
function u(){var m=tr.scrollWidth-tr.clientWidth;nav.hidden=m<6;pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft>m-4}
tr.addEventListener('scroll',function(){requestAnimationFrame(u)},{passive:true});W.addEventListener('resize',u);W.addEventListener('load',u);u()});
})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
  </svg>
);

const Back = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 12H5M10.5 6.5 5 12l5.5 5.5" />
  </svg>
);

/** One small arch: the mark beside every label. */
const ArchGlyph = () => (
  <svg viewBox="0 0 11 15" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M1 15V5.5a4.5 4.5 0 0 1 9 0V15" />
  </svg>
);

/** Three arches in a row: a colonnade above the statement. */
const Arcade = () => (
  <svg className="cv-arcade" viewBox="0 0 76 34" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 34V14a10 10 0 0 1 20 0v20M28 34V12a10 10 0 0 1 20 0v22M54 34V14a10 10 0 0 1 20 0v20" />
  </svg>
);

const WORDS: Record<string, { less: string; more: string; table: string; date: string; time: string; prev: string; next: string; dishes: string; menu: string; book: string }> = {
  nl: { less: "Eén persoon minder", more: "Eén persoon meer", table: "Uw tafel", date: "Kies een dag", time: "Kies een tijd", prev: "Vorige foto's", next: "Volgende foto's", dishes: "gerechten", menu: "Van de kaart", book: "Reserveren" },
  en: { less: "One guest fewer", more: "One guest more", table: "Your table", date: "Pick a day", time: "Pick a time", prev: "Previous photos", next: "Next photos", dishes: "dishes", menu: "From the menu", book: "Book a table" },
  de: { less: "Eine Person weniger", more: "Eine Person mehr", table: "Ihr Tisch", date: "Tag wählen", time: "Uhrzeit wählen", prev: "Vorherige Fotos", next: "Nächste Fotos", dishes: "Gerichte", menu: "Von der Karte", book: "Reservieren" },
  fr: { less: "Une personne de moins", more: "Une personne de plus", table: "Votre table", date: "Choisir un jour", time: "Choisir une heure", prev: "Photos précédentes", next: "Photos suivantes", dishes: "plats", menu: "À la carte", book: "Réserver" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

function Head({ kicker, title, intro, id, center }: HeadProps & { center?: boolean }) {
  return (
    <header className={`cv-head${center ? " is-center" : ""}`}>
      {kicker ? (
        <p className="cv-kick" data-rv>
          <ArchGlyph />
          {kicker}
        </p>
      ) : null}
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? (
        <p className="cv-intro" data-rv>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** Course photographs are named after the course: art:menu<category>. */
const courseRef = (n: number) => `art:menu${n}`;

/**
 * Reserve the photographs that belong to a place (the second picture of the story, the course
 * photographs), so a spare handed out elsewhere never takes one of them.
 */
function reserve(c: Ctx) {
  for (const s of c.spec.sections) {
    if (s.type === "about" && c.photo(s.image)) c.photo("art:about2");
    if (s.type === "menu") s.categories.forEach((_, n) => c.photo(courseRef(n)));
  }
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <>
      <header className="cv-hdr hdr">
        <div className="cv-pill">
          <a href="#top" className="cv-logo" aria-label={c.name}>
            <span className="cv-mark" aria-hidden="true">
              <Initial c={c} />
            </span>
            <span className="cv-name">{c.name}</span>
          </a>
          <nav aria-label={c.t.menu} className="cv-links" data-nav>
            {navOf(c).slice(0, 4).map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href={cta.href} className="btn cv-fill cv-hcta">
            {cta.label}
          </a>
          <button type="button" className="cv-burger menu-btn" aria-expanded="false" aria-controls="cv-menu">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="cv-menu" className="cv-sheet" inert>
        <span className="cv-sheet-bg" data-menu-close aria-hidden="true" />
        <div className="cv-sheet-in">
          <nav aria-label={c.t.menu} data-nav>
            {navOf(c).map((n, k) => (
              <a key={n.id} href={`#${n.id}`} style={i(k)}>
                <small>{String(k + 1).padStart(2, "0")}</small>
                {n.label}
              </a>
            ))}
          </nav>
          <a href={cta.href} className="btn cv-fill">
            {cta.label} <Arrow />
          </a>
          <div className="cv-sheet-foot">
            <NowBadge c={c} className="cv-now" />
            {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
            {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
          </div>
        </div>
      </div>
    </>
  );
}

/** Without a photograph the doorway holds what is on the menu (or the facts), never a picture in its place. */
function Window({ c }: { c: Ctx }) {
  const menu = c.spec.sections.find((s) => s.type === "menu" || s.type === "services");
  const offer = offerWords(c, 5);
  if (menu && offer.length >= 3)
    return (
      <div className="cv-window">
        <p>{menu.type === "menu" ? words(c).menu : c.t.kick.services}</p>
        <ul>
          {offer.map((w) => (
            <li key={w}>
              <a href={`#${menu.id}`}>
                {w} <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  const facts = heroFacts(c);
  if (!facts.length) return null;
  return (
    <div className="cv-window">
      <dl>
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Hero(c: Ctx) {
  reserve(c);
  const h = c.spec.hero;
  const p = c.photo(h.image);
  const plain = h.headline.replace(/\*/g, "");
  const size = plain.length > 58 ? "is-s" : plain.length > 32 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const win = p ? null : Window({ c });
  return (
    <section className={`cv-hero${p ? " has-pic" : win ? " is-window" : " no-stage"}`}>
      <div className="cv-hero-panel">
        <div className="cv-hero-copy">
          {h.eyebrow ? (
            <p className="cv-eye" style={i(0)}>
              <ArchGlyph />
              {h.eyebrow}
            </p>
          ) : null}
          <h1 className={size} style={i(1)}>
            {em(h.headline)}
          </h1>
          <p className="cv-lede" style={i(2)}>
            {h.subheadline}
          </p>
          <div className="cv-ctas" style={i(3)}>
            <a href={h.primaryCta.href} className="btn cv-fill">
              {h.primaryCta.label} <Arrow />
            </a>
            {h.secondaryCta ? (
              <a href={h.secondaryCta.href} className="cv-textlink">
                {h.secondaryCta.label}
              </a>
            ) : null}
          </div>
        </div>
        {facts.length && (p || !win) ? (
          <dl className="cv-hero-facts">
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
        <div className="cv-hero-stage">
          <div className="cv-door">
            <span className="cv-sun" aria-hidden="true" />
            <figure className="cv-hero-arch">
              <Pic p={p} eager sizes="(min-width: 960px) 38vw, 64vw" />
            </figure>
            {h.note ? (
              <p className="cv-badge" aria-hidden="true">
                {h.note}
              </p>
            ) : null}
          </div>
        </div>
      ) : win ? (
        <div className="cv-hero-stage">{win}</div>
      ) : null}
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <footer className="cv-foot">
      <div className="cv-wrap">
        <div className="cv-foot-top">
          <span className="cv-foot-mark" aria-hidden="true">
            <Initial c={c} />
          </span>
          <p className="cv-foot-name">{c.name}</p>
          {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
          <a href={cta.href} className="btn cv-fill">
            {cta.label} <Arrow />
          </a>
        </div>
        <div className="cv-foot-grid">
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
        </div>
        <Legal c={c} className="cv-legal" />
      </div>
    </footer>
  );
}

/** The navigation of the kit, with a restaurant's word for the reservation section. */
function navOf(c: Ctx) {
  return c.nav.map((n) => {
    const s = c.spec.sections.find((x) => x.id === n.id);
    return s && s.type === "booking" && s.title.replace(/\*/g, "").length > 16 ? { ...n, label: s.kind === "reservation" ? words(c).book : c.t.submit[s.kind].split(" ")[0] } : n;
  });
}

const has = (c: Ctx, type: string) => c.spec.sections.some((x) => x.type === type);

export const casaverde: Family = {
  key: "casaverde",
  root: "d-casaverde",
  fonts: ["Young Serif", "Jost"],
  themeColor: "#f5eee1",
  accent: "#a84a28",
  onAccent: "#fbf7ef",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "cv-wrap", eyebrow: "cv-kick", btn: "cv-fill", btnAlt: "cv-alt", btnText: "cv-textlink" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  heroVariants: ["mirror"],
  sections: {
    about: (s, c) => {
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className={`cv-sec is-cream cv-about${a ? "" : " is-solo"}`} id={s.id}>
          <div className={`cv-wrap${a ? " cv-about-grid" : ""}`}>
            {a ? (
              <div className="cv-about-pics" data-rv>
                <figure className="cv-arch-big" data-px>
                  <Pic p={a} sizes="(min-width: 960px) 36vw, 88vw" />
                </figure>
                {b ? (
                  <figure className="cv-arch-small">
                    <Pic p={b} sizes="(min-width: 960px) 16vw, 40vw" />
                  </figure>
                ) : null}
              </div>
            ) : null}
            <div className="cv-about-copy">
              <Head kicker={c.t.kick.about} title={s.title} />
              <p className="cv-lead" data-rv>
                {first}
              </p>
              {rest.map((x, n) => (
                <p key={n} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="cv-hl" data-rv>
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
    menu: (s, c) => {
      const w = words(c);
      const cats = s.categories.map((cat, n) => ({ ...cat, n })).filter((cat) => cat.items.length > 0);
      const tabs = cats.length > 1;
      // A photograph per course: its own, else an extra photograph; courses without one share.
      const own = cats.map((cat) => c.photo(courseRef(cat.n)) ?? c.spare());
      const avail = own.filter((p): p is Photo => Boolean(p));
      const pic = (k: number) => own[k] ?? (avail.length ? avail[k % avail.length] : null);
      const tabId = (k: number) => `${s.id}-tab${k}`;
      return (
        <section className="cv-sec cv-menu is-sand cv-vault" id={s.id}>
          <div className="cv-wrap">
            <Head kicker={c.t.kick.menu} title={s.title} intro={s.intro} center />
            {tabs ? (
              <div className="cv-tabs-wrap" data-rv>
                <div className="cv-tabs" role="tablist" aria-label={s.title.replace(/\*/g, "")}>
                  {cats.map((cat, k) => (
                    <button key={k} type="button" role="tab" className="cv-tab" id={tabId(k)} aria-controls={`${s.id}-p${k}`} aria-selected={k === 0} tabIndex={k === 0 ? 0 : -1}>
                      <small aria-hidden="true">{String(k + 1).padStart(2, "0")}</small>
                      {cat.name}
                    </button>
                  ))}
                  <span className="cv-tab-ind" aria-hidden="true" />
                </div>
              </div>
            ) : null}
            <div className={`cv-menu-body${avail.length ? " has-pic" : ""}`}>
              <div className="cv-menu-list" data-rv>
                {cats.map((cat, k) => (
                  <div key={k} className="cv-course" id={`${s.id}-p${k}`} {...(tabs ? { role: "tabpanel", "aria-labelledby": tabId(k), hidden: k > 0 } : {})}>
                    <div className="cv-course-head">
                      <h3>{cat.name}</h3>
                      <span>
                        {cat.items.length} {w.dishes}
                      </span>
                    </div>
                    <ul className="cv-dishes">
                      {cat.items.map((d, m) => (
                        <li key={m} className="cv-dish">
                          <div className="cv-dish-top">
                            <h4>{d.name}</h4>
                            {d.price ? (
                              <>
                                <span className="cv-leader" aria-hidden="true" />
                                <span className="cv-price">{d.price}</span>
                              </>
                            ) : null}
                          </div>
                          {d.description ? <p>{d.description}</p> : null}
                          {d.tags?.length ? (
                            <ul className="cv-tags">
                              {d.tags.map((t) => (
                                <li key={t}>{t}</li>
                              ))}
                            </ul>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {avail.length ? (
                <div className="cv-menu-fig" data-rv>
                  {cats.map((cat, k) => {
                    const p = pic(k);
                    return p ? (
                      <figure key={k} className={`cv-mfig${k === 0 ? " is-on" : ""}`} data-tab={tabs ? tabId(k) : undefined}>
                        <Pic p={p} sizes="(min-width: 960px) 30vw, 90vw" />
                        {tabs ? <figcaption aria-hidden="true">{cat.name}</figcaption> : null}
                      </figure>
                    ) : null;
                  })}
                </div>
              ) : null}
            </div>
            {s.note ? (
              <p className="cv-note" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    statement: (s) => (
      <section className="cv-sec is-cream cv-statement" id={s.id}>
        <div className="cv-wrap">
          <Arcade />
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="cv-kick" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    gallery: (s, c) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      const w = words(c);
      const slide = pics.length > 2;
      const track = `${s.id}-track`;
      const items = pics.map((p, n) => (
        <figure key={n} className="cv-gal-item" data-rv style={i(n % 4)}>
          <div className="cv-gal-arch">
            <Pic p={p} sizes={slide ? "(min-width: 900px) 27vw, 70vw" : "(min-width: 900px) 45vw, 100vw"} />
          </div>
          <figcaption aria-hidden="true">
            {String(n + 1).padStart(2, "0")} — {String(pics.length).padStart(2, "0")}
          </figcaption>
        </figure>
      ));
      return (
        <section className="cv-sec is-cream cv-gal" id={s.id}>
          <div className="cv-wrap cv-gal-top">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            {slide ? (
              <div className="cv-gal-nav">
                <button type="button" className="cv-round" data-scroll="prev" aria-controls={track} aria-label={w.prev}>
                  <Back />
                </button>
                <button type="button" className="cv-round" data-scroll="next" aria-controls={track} aria-label={w.next}>
                  <Arrow />
                </button>
              </div>
            ) : null}
          </div>
          {slide ? (
            <div className="cv-gal-track" id={track} role="region" aria-label={s.title.replace(/\*/g, "")} tabIndex={0}>
              {items}
            </div>
          ) : (
            <div className="cv-wrap">
              <div className="cv-gal-grid">{items}</div>
            </div>
          )}
        </section>
      );
    },
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`cv-sec is-cream cv-show${p ? " has-pic" : ""}`} id={s.id}>
          <div className="cv-wrap">
            <div className="cv-show-frame">
              {p ? (
                <figure className="cv-show-arch" data-px>
                  <Pic p={p} sizes="(min-width: 1360px) 1240px, 100vw" />
                </figure>
              ) : null}
              <div className="cv-show-card" data-rv>
                <p className="cv-kick">
                  <ArchGlyph />
                  {c.t.kick.showcase}
                </p>
                <h2>{em(s.title)}</h2>
                {s.body ? <p>{s.body}</p> : null}
                {s.cta ? (
                  <Btn c={c} href={s.cta.href}>
                    {s.cta.label} <Arrow />
                  </Btn>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      );
    },
    features: (s, c) => (
      <section className="cv-sec is-cream cv-features" id={s.id}>
        <div className="cv-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="cv-feats">
            {s.items.map((it, n) => (
              <li key={n} className="cv-feat" data-rv style={i(n % 4)}>
                <span className="cv-feat-ico" aria-hidden="true">
                  <Icon name={it.icon} />
                </span>
                <small aria-hidden="true">{String(n + 1).padStart(2, "0")}</small>
                <h3>{it.title}</h3>
                <p>{it.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    process: (s, c) => (
      <section className="cv-sec cv-process is-sand cv-vault" id={s.id}>
        <div className="cv-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} />
          <ol className="cv-steps">
            {s.steps.map((st, n) => (
              <li key={n} className="cv-step" data-rv style={i(n % 4)}>
                <b aria-hidden="true">{n + 1}</b>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    booking: (s, c) => {
      const w = words(c);
      const res = s.kind === "reservation";
      return (
        <section className="cv-sec cv-book is-olive cv-vault" id={s.id}>
          <div className="cv-wrap cv-book-grid">
            <div className="cv-book-copy">
              <Head kicker={s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {res ? (
                <div className="cv-ticket" data-cv-ticket aria-hidden="true" data-rv>
                  <span className="cv-ticket-k">{w.table}</span>
                  <p className="cv-ticket-g">
                    <b data-cv-out="guests">2</b>
                    <span>{c.t.persons}</span>
                  </p>
                  <dl>
                    <div>
                      <dt>{c.t.date}</dt>
                      <dd data-cv-out="date" data-empty={w.date}>
                        {w.date}
                      </dd>
                    </div>
                    <div>
                      <dt>{c.t.time}</dt>
                      <dd data-cv-out="time" data-empty={w.time}>
                        {w.time}
                      </dd>
                    </div>
                  </dl>
                  <span className="cv-ticket-name">{c.name}</span>
                </div>
              ) : null}
              {!has(c, "hours") ? <Hours c={c} /> : null}
              <Reach c={c} />
            </div>
            <div className="cv-formcard" data-rv data-less={w.less} data-more={w.more} data-persons={c.t.persons}>
              <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} guests="chips" />
            </div>
          </div>
        </section>
      );
    },
    hours: (s, c) => (
      <section className="cv-sec is-cream cv-visit" id={s.id}>
        <div className="cv-wrap cv-visit-grid">
          <div className="cv-visit-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="cv-hours-arch" data-rv>
            <p className="cv-hours-t">
              <b>{c.t.hours}</b>
              <NowBadge c={c} className="cv-now" />
            </p>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p className="cv-note">{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    faq: (s, c) => (
      <section className="cv-sec is-cream cv-faq" id={s.id}>
        <div className="cv-wrap cv-faq-grid">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="cv-acc" data-acc>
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
    cta: (s, c) => (
      <section className="cv-sec is-cream cv-cta" id={s.id}>
        <div className="cv-wrap">
          <div className="cv-cta-arch" data-rv>
            <h2>{em(s.title)}</h2>
            {s.body ? <p>{s.body}</p> : null}
            <Btn c={c} href={s.cta.href}>
              {s.cta.label} <Arrow />
            </Btn>
          </div>
        </div>
      </section>
    ),
    contact: (s, c) => (
      <section className="cv-sec cv-contact is-sand cv-vault" id={s.id}>
        <div className={`cv-wrap cv-contact-grid${s.showForm ? "" : " is-solo"}`}>
          <div className="cv-book-copy">
            <Head kicker={c.t.kick.contact} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <Reach c={c} />
            {!has(c, "hours") && !has(c, "booking") ? <Hours c={c} /> : null}
          </div>
          {s.showForm ? (
            <div className="cv-formcard" data-rv>
              <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
            </div>
          ) : null}
        </div>
      </section>
    ),
  },
};

