import type { ReactNode } from "react";
import type { SiteSection } from "@/lib/site-spec";
import { Btn, DemoForm, em, heroFacts, Hours, i, Icon, Legal, long, offerWords, Pic, Reach, splitLines, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Golden Hour: an original template (no portfolio demo) for hair salons and barbershops that
 * want to feel premium and contemporary. Warm near-black umber with the light of a late sun:
 * amber, honey gold and ember gradients, cream type, a high-contrast serif that switches to
 * italic for the words that matter. Signature details: a centred wordmark between split
 * navigation with a "Book" button and a side drawer on phones; an opening whose photograph is
 * cut on a diagonal with a golden rim, swept once by warm light and lit by the pointer, with
 * the business's own services running up a vertical marquee; treatments as an editorial list
 * whose photograph appears in a round "sun window"; a grouped price board with dotted
 * leaders; stylists with a direct "book" link; a booking card where service and stylist are
 * picked and summarised as a ticket; opening hours drawn as the sun's arc over today; a
 * lookbook that opens in a lightbox; and a closing band where the sun sets as you scroll.
 */

const CSS = `
.d-goldenhour{--night:#140d09;--umber:#1c130d;--umber2:#261a12;--umber3:#33231a;--cream:#f5e9d7;--sand:#d9c6ab;--dim:#a99279;--line:rgba(245,233,215,.14);--line2:rgba(245,233,215,.26);--amber:#f0a04b;--gold:#f7cf86;--ember:#dc6a2f;--rust:#a8432b;--ink:#1a0f08;--glow:linear-gradient(100deg,#f7cf86 0%,#f0a04b 42%,#dc6a2f 100%);--glow-btn:linear-gradient(100deg,#f7cf86 0%,#f0a04b 50%,#e8873b 100%);--disp:"Playfair Display",Georgia,serif;--body:"Outfit",system-ui,sans-serif;--pad:clamp(18px,4.6vw,72px);--ease:cubic-bezier(.22,1,.36,1);--z-bg2:var(--umber);--z-ink:var(--cream);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--amber);--z-on-accent:var(--ink);--z-display:var(--disp);--z-display-weight:400;--z-radius:4px;--z-field-radius:0;--z-sec:clamp(84px,10vw,156px);--z-h3:clamp(22px,1.9vw,30px);--z-statement:clamp(30px,3.8vw,60px);color-scheme:dark;background:var(--night);color:var(--sand);font-family:var(--body);font-size:clamp(15.5px,1.02vw,17.5px);font-weight:300;line-height:1.7}
.d-goldenhour ::selection{background:#f0a04b;color:#1a0f08}
.d-goldenhour [hidden]{display:none!important}
.d-goldenhour section[id]{scroll-margin-top:84px}
.d-goldenhour :focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.d-goldenhour h1,.d-goldenhour h2,.d-goldenhour h3{font-family:var(--disp);font-weight:400;color:var(--cream);line-height:1.04;letter-spacing:-.015em;overflow-wrap:break-word;text-wrap:balance}
.d-goldenhour h1 em,.d-goldenhour h2 em{font-style:italic;font-weight:400;background:var(--glow);-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:.06em}
.d-goldenhour h2{font-size:clamp(38px,5vw,80px)}
.d-goldenhour h2.is-long{font-size:clamp(32px,3.7vw,56px)}
.d-goldenhour strong,.d-goldenhour b{font-weight:500}
.d-goldenhour .gh-wrap{position:relative;width:min(100%,1380px);margin-inline:auto;padding-inline:var(--pad)}
.d-goldenhour .gh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.d-goldenhour .gh-kick{display:inline-flex;align-items:center;gap:12px;font-size:12.5px;font-weight:500;letter-spacing:.22em;line-height:1.3;text-transform:uppercase;color:var(--gold)}
.d-goldenhour .gh-kick::before{content:"";flex:none;width:22px;height:11px;border-radius:22px 22px 0 0;background:var(--glow);box-shadow:0 1px 0 0 var(--amber),0 0 18px rgba(240,160,75,.55)}
.d-goldenhour .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 28px;border-radius:999px;font-family:var(--body);font-size:14.5px;font-weight:500;letter-spacing:.06em;line-height:1.2;text-align:center;transition:background-position .7s var(--ease),border-color .3s,color .3s,transform .5s var(--ease),box-shadow .5s}
.d-goldenhour .btn svg{flex:none;width:17px;height:17px;transition:transform .5s var(--ease)}
.d-goldenhour .btn:hover svg{transform:translateX(4px)}
.d-goldenhour .gh-btn-fill{background:var(--glow-btn);background-size:200% 100%;background-position:0 0;color:var(--ink);box-shadow:0 14px 34px -18px rgba(240,160,75,.9)}
.d-goldenhour .gh-btn-fill:hover{background-position:100% 0;transform:translateY(-2px);box-shadow:0 18px 40px -16px rgba(240,160,75,.95)}
.d-goldenhour .gh-btn-line{border:1px solid var(--line2);color:var(--cream)}
.d-goldenhour .gh-btn-line:hover{border-color:var(--amber);color:var(--gold)}
.d-goldenhour .gh-link{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-weight:500;letter-spacing:.04em;color:var(--cream);background:linear-gradient(var(--amber),var(--amber)) no-repeat 0 calc(100% - 8px)/100% 1px;transition:color .3s,background-size .5s var(--ease)}
.d-goldenhour .gh-link:hover{color:var(--gold);background-size:0 1px;background-position:100% calc(100% - 8px)}
.d-goldenhour .gh-link svg{width:16px;height:16px}
.d-goldenhour .gh-hdr{position:fixed;left:0;right:0;top:0;z-index:60;transition:background-color .5s,box-shadow .5s,backdrop-filter .5s}
.d-goldenhour .gh-hdr::before{content:"";position:absolute;left:0;right:0;top:0;height:150%;z-index:-1;background:linear-gradient(180deg,rgba(20,13,9,.78),rgba(20,13,9,0));pointer-events:none;transition:opacity .5s}
.d-goldenhour.is-scrolled .gh-hdr::before{opacity:0}
.d-goldenhour.is-scrolled .gh-hdr{background:rgba(20,13,9,.86);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);box-shadow:0 1px 0 var(--line)}
.d-goldenhour .gh-bar{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:16px;min-height:76px}
.d-goldenhour .gh-side{display:flex;align-items:center;gap:clamp(14px,1.8vw,30px);min-width:0}
.d-goldenhour .gh-side.is-r{justify-content:flex-end}
.d-goldenhour .gh-nav{display:none;gap:clamp(14px,1.8vw,30px)}
.d-goldenhour .gh-nav a{position:relative;display:inline-flex;align-items:center;min-height:44px;font-size:12.5px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--sand);white-space:nowrap;transition:color .3s}
.d-goldenhour .gh-nav a::after{content:"";position:absolute;left:0;right:0;bottom:10px;height:1px;background:var(--glow);transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
.d-goldenhour .gh-nav a:hover{color:var(--cream)}
.d-goldenhour .gh-nav a:hover::after{transform:scaleX(1);transform-origin:left}
.d-goldenhour .gh-mark{display:grid;justify-items:center;gap:2px;max-width:min(42vw,420px);min-width:0;text-align:center}
.d-goldenhour .gh-mark>span{display:block;max-width:100%;overflow:hidden;font-family:var(--disp);font-size:clamp(22px,2vw,30px);font-weight:400;line-height:1.1;letter-spacing:-.01em;color:var(--cream);white-space:nowrap;text-overflow:ellipsis}
.d-goldenhour .gh-mark small{font-size:10.5px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:var(--dim)}
.d-goldenhour .gh-book{min-height:46px;padding:0 22px;font-size:13px;letter-spacing:.14em;text-transform:uppercase}
.d-goldenhour .gh-burger{display:inline-flex;align-items:center;gap:12px;min-width:44px;min-height:44px;padding:0;border:0;background:none;font-size:12.5px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--cream)}
.d-goldenhour .gh-burger i{display:grid;gap:6px;width:24px}
.d-goldenhour .gh-burger i::before,.d-goldenhour .gh-burger i::after{content:"";height:1.5px;background:currentColor;transition:transform .4s var(--ease)}
.d-goldenhour .gh-burger i::after{width:62%}
@media (min-width:1180px){.d-goldenhour .gh-nav{display:flex}.d-goldenhour .gh-burger{display:none}}
@media (max-width:640px){.d-goldenhour .gh-bar{min-height:64px;gap:10px}.d-goldenhour .gh-burger span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.d-goldenhour .gh-mark small{display:none}.d-goldenhour .gh-mark>span{font-size:21px}.d-goldenhour .gh-book{min-height:44px;padding:0 16px;font-size:12px;letter-spacing:.12em}}
.d-goldenhour .gh-scrim{position:fixed;inset:0;z-index:70;background:rgba(10,6,4,.6);opacity:0;visibility:hidden;transition:opacity .5s,visibility 0s .5s}
.d-goldenhour.menu-open .gh-scrim{opacity:1;visibility:visible;transition:opacity .5s}
.d-goldenhour .gh-drawer{position:fixed;left:0;top:0;bottom:0;z-index:80;display:flex;flex-direction:column;gap:28px;width:min(460px,100%);padding:18px clamp(22px,5vw,44px) calc(110px + env(safe-area-inset-bottom));overflow-y:auto;background:radial-gradient(120% 60% at 0% 110%,rgba(220,106,47,.38),transparent 60%),var(--umber);box-shadow:30px 0 80px -40px rgba(0,0,0,.8);transform:translateX(-102%);visibility:hidden;transition:transform .7s var(--ease),visibility 0s .7s}
.d-goldenhour .gh-drawer.is-open{transform:none;visibility:visible;transition:transform .7s var(--ease)}
.d-goldenhour .gh-drawer-top{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:46px;padding-bottom:16px;border-bottom:1px solid var(--line)}
.d-goldenhour .gh-drawer-top b{min-width:0;overflow:hidden;font-family:var(--disp);font-size:20px;font-weight:400;color:var(--cream);white-space:nowrap;text-overflow:ellipsis}
.d-goldenhour .gh-x{display:grid;flex:none;place-items:center;width:46px;height:46px;border:1px solid var(--line2);border-radius:50%;background:none;color:var(--cream);transition:border-color .3s,transform .5s var(--ease)}
.d-goldenhour .gh-x:hover{border-color:var(--amber);transform:rotate(90deg)}
.d-goldenhour .gh-x svg{width:16px;height:16px}
.d-goldenhour .gh-drawer nav{display:grid}
.d-goldenhour .gh-drawer nav a{display:grid;grid-template-columns:38px minmax(0,1fr);align-items:baseline;gap:10px;padding:12px 0;border-bottom:1px solid var(--line);font-family:var(--disp);font-size:clamp(28px,7.4vw,40px);line-height:1.12;color:var(--cream);opacity:0;transform:translateX(-24px);transition:opacity .5s,transform .7s var(--ease),color .3s}
.d-goldenhour .gh-drawer nav a small{font-family:var(--body);font-size:12px;font-weight:500;letter-spacing:.14em;color:var(--amber)}
.d-goldenhour .gh-drawer nav a:hover{color:var(--gold)}
.d-goldenhour .gh-drawer nav a:hover span{font-style:italic}
.d-goldenhour .gh-drawer.is-open nav a{opacity:1;transform:none;transition-delay:calc(.12s + var(--i,0) * 60ms)}
.d-goldenhour .gh-drawer .btn{width:100%}
.d-goldenhour .gh-drawer-foot{display:grid;gap:6px;font-size:14.5px;color:var(--sand)}
.d-goldenhour .gh-drawer-foot a{display:inline-flex;align-items:center;min-height:40px;color:var(--cream)}
.d-goldenhour .gh-now{display:inline-flex;align-items:center;gap:9px;width:max-content;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
.d-goldenhour .gh-now::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px rgba(240,160,75,.18),0 0 14px rgba(240,160,75,.8)}
.d-goldenhour .gh-now.is-closed{color:var(--dim)}
.d-goldenhour .gh-now.is-closed::before{box-shadow:0 0 0 4px rgba(169,146,121,.16)}
.d-goldenhour .gh-hero{position:relative;display:grid;min-height:min(100svh,940px);padding:clamp(120px,13vw,176px) 0 clamp(56px,6vw,96px);overflow:hidden;isolation:isolate}
.d-goldenhour .gh-hero::before{content:"";position:absolute;left:-20vw;bottom:-30vw;z-index:-1;width:90vw;height:70vw;border-radius:50%;background:radial-gradient(closest-side,rgba(220,106,47,.34),rgba(240,160,75,.12) 55%,transparent);pointer-events:none}
.d-goldenhour .gh-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(240,160,75,.6) 30%,rgba(247,207,134,.8) 50%,transparent);pointer-events:none}
.d-goldenhour .gh-hero-in{position:relative;z-index:2;display:grid;align-items:center}
.d-goldenhour .gh-copy{display:grid;justify-items:start;gap:clamp(20px,2.2vw,30px);max-width:min(760px,calc(52vw - var(--pad) - 24px))}
.d-goldenhour .no-pic .gh-copy{max-width:min(820px,calc(58vw - var(--pad)))}
.d-goldenhour .gh-copy>*{animation:gh-rise 1.1s var(--ease) both;animation-delay:calc(.2s + var(--i,0) * 110ms)}
.d-goldenhour .gh-h1{font-size:clamp(52px,6.8vw,116px);line-height:.98;letter-spacing:-.025em}
.d-goldenhour .gh-h1.is-m{font-size:clamp(44px,5.4vw,90px)}
.d-goldenhour .gh-h1.is-s{font-size:clamp(38px,4.3vw,70px);line-height:1.04}
.d-goldenhour .gh-h1>span{display:block}
.d-goldenhour .gh-lede{max-width:46ch;font-size:clamp(16.5px,1.25vw,19.5px);line-height:1.6;color:var(--sand)}
.d-goldenhour .gh-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px}
.d-goldenhour .gh-facts{display:flex;flex-wrap:wrap;gap:16px clamp(24px,3vw,48px);width:100%;margin-top:clamp(4px,1vw,14px);padding-top:22px;border-top:1px solid var(--line)}
.d-goldenhour .gh-facts>div{display:grid;gap:2px;min-width:0}
.d-goldenhour .gh-facts dt{font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
.d-goldenhour .gh-facts dd{margin:0;font-size:15px;color:var(--cream)}
.d-goldenhour .gh-facts a{text-decoration:underline;text-decoration-color:var(--amber);text-underline-offset:4px}
.d-goldenhour .gh-pic{position:absolute;right:0;top:0;bottom:0;z-index:1;width:48vw}
.d-goldenhour .gh-rim,.d-goldenhour .gh-frame{position:absolute;inset:0}
.d-goldenhour .gh-rim{background:var(--glow);clip-path:polygon(calc(18% - 5px) 0,100% 0,100% 100%,-5px 100%);animation:gh-rim 1.4s var(--ease) .15s both}
.d-goldenhour .gh-frame{overflow:hidden;clip-path:polygon(18% 0,100% 0,100% 100%,0 100%);background:var(--umber2);animation:gh-wipe 1.6s var(--ease) both}
.d-goldenhour .gh-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(1.05) contrast(1.04);animation:gh-unzoom 2.4s var(--ease) both}
.d-goldenhour .gh-frame::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(200deg,rgba(247,207,134,.35),rgba(240,160,75,.08) 40%,rgba(20,13,9,0) 60%),linear-gradient(0deg,rgba(20,13,9,.55),rgba(20,13,9,0) 35%);mix-blend-mode:soft-light;pointer-events:none}
.d-goldenhour .gh-frame::after{content:"";position:absolute;inset:-10% -60%;z-index:2;background:linear-gradient(105deg,transparent 38%,rgba(255,206,140,.42) 50%,transparent 62%);mix-blend-mode:screen;transform:translateX(-70%);animation:gh-sweep 2.6s var(--ease) .7s forwards;pointer-events:none}
.d-goldenhour .gh-light{position:absolute;inset:0;z-index:2;background:radial-gradient(circle at var(--mx,70%) var(--my,30%),rgba(255,200,130,.5),rgba(255,200,130,0) 34%);mix-blend-mode:soft-light;opacity:0;transition:opacity .6s;pointer-events:none}
.d-goldenhour .gh-pic.is-lit .gh-light{opacity:1}
.d-goldenhour .gh-pic.is-empty .gh-frame{background:radial-gradient(90% 70% at 62% 108%,#f7cf86 0%,#f0a04b 16%,#dc6a2f 34%,#6e2d1d 56%,#261a12 80%)}
.d-goldenhour .gh-pic.is-empty .gh-frame::before{background:linear-gradient(0deg,rgba(20,13,9,.35),transparent 30%);mix-blend-mode:normal}
.d-goldenhour .gh-mq{position:absolute;right:0;top:96px;bottom:0;z-index:3;display:flex;width:clamp(190px,16vw,260px);overflow:hidden;background:linear-gradient(270deg,rgba(20,13,9,.82),rgba(20,13,9,.4) 60%,rgba(20,13,9,0));-webkit-mask-image:linear-gradient(transparent,black 22%,black 78%,transparent);mask-image:linear-gradient(transparent,black 22%,black 78%,transparent)}
.d-goldenhour .gh-mq-track{display:flex;flex-direction:column;flex:none;width:100%;animation:gh-up 46s linear infinite}
.d-goldenhour .gh-mq:hover .gh-mq-track{animation-play-state:paused}
.d-goldenhour .gh-mq span{display:flex;align-items:center;gap:12px;padding:14px clamp(18px,2vw,30px) 14px 0;justify-content:flex-end;font-family:var(--disp);font-size:clamp(19px,1.5vw,24px);font-style:italic;line-height:1.2;color:var(--cream);text-align:right}
.d-goldenhour .gh-mq span::after{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:var(--amber);box-shadow:0 0 12px rgba(240,160,75,.9)}
.d-goldenhour .is-empty .gh-mq{left:18%;width:auto;background:none;justify-content:center}
.d-goldenhour .is-empty .gh-mq span{justify-content:center;padding-right:0;font-size:clamp(26px,2.4vw,40px);text-align:center}
.d-goldenhour .is-empty .gh-mq span::after{display:none}
@media (max-width:899px){.d-goldenhour .gh-hero{min-height:0;padding:64px 0 52px;grid-template-rows:auto auto}.d-goldenhour .gh-pic{position:relative;grid-row:1;width:100%;height:clamp(300px,58vw,460px)}.d-goldenhour .gh-rim{clip-path:polygon(0 0,100% 0,100% 100%,0 calc(84% + 5px))}.d-goldenhour .gh-frame{clip-path:polygon(0 0,100% 0,100% calc(100% - 5px),0 84%)}.d-goldenhour .gh-hero-in{grid-row:2;margin-top:clamp(6px,2vw,20px)}.d-goldenhour .gh-copy,.d-goldenhour .no-pic .gh-copy{max-width:640px}.d-goldenhour .gh-mq{left:0;right:auto;top:auto;bottom:12%;width:100%;height:auto;background:none;-webkit-mask-image:linear-gradient(90deg,transparent,black 12%,black 88%,transparent);mask-image:linear-gradient(90deg,transparent,black 12%,black 88%,transparent)}.d-goldenhour .gh-mq-track{flex-direction:row;width:max-content;animation-name:gh-left;animation-duration:40s}.d-goldenhour .gh-mq span{flex-direction:row-reverse;padding:8px 14px;font-size:19px;text-shadow:0 1px 14px rgba(20,13,9,.9);white-space:nowrap}.d-goldenhour .gh-mq span::after{width:6px;height:6px}.d-goldenhour .is-empty .gh-mq{left:0;bottom:22%}.d-goldenhour .is-empty .gh-mq span{font-size:24px;padding:8px 18px}.d-goldenhour .gh-pic.is-empty{height:clamp(220px,46vw,340px)}}
@media (max-width:560px){.d-goldenhour .gh-h1{font-size:clamp(42px,12.4vw,58px)}.d-goldenhour .gh-h1.is-m{font-size:clamp(36px,10.2vw,48px)}.d-goldenhour .gh-h1.is-s{font-size:clamp(31px,8.6vw,40px)}.d-goldenhour .gh-ctas .btn{flex:1 1 auto}.d-goldenhour .gh-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.d-goldenhour .gh-facts>div:nth-child(3){grid-column:1/-1}}
.d-goldenhour .gh-sec{position:relative;padding-block:var(--z-sec)}
.d-goldenhour .gh-sec::before{content:"";position:absolute;left:var(--pad);right:var(--pad);top:0;height:1px;background:linear-gradient(90deg,transparent,rgba(240,160,75,.42) 50%,transparent);pointer-events:none}
.d-goldenhour .gh-sec.is-umber{background:var(--umber)}
.d-goldenhour .gh-head{display:grid;gap:22px 64px;margin-bottom:clamp(40px,5.5vw,84px)}
.d-goldenhour .gh-head>div{display:grid;justify-items:start;gap:20px;max-width:860px}
.d-goldenhour .gh-head>p{max-width:48ch;font-size:clamp(16px,1.12vw,18px);color:var(--sand)}
@media (min-width:1060px){.d-goldenhour .gh-head.has-intro{grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr);align-items:end}.d-goldenhour .gh-head.has-intro>p{padding-bottom:10px}}
.d-goldenhour .gh-head.is-center{justify-items:center;text-align:center}
.d-goldenhour .gh-head.is-center>div{justify-items:center}
.demo-js .d-goldenhour [data-rv]{transform:translateY(30px);transition:opacity 1s var(--ease),transform 1.1s var(--ease);transition-delay:calc(var(--i,0) * 90ms)}
.demo-js .d-goldenhour [data-rv].in{transform:none}
.d-goldenhour .gh-svc-grid{display:grid;gap:clamp(36px,5vw,90px)}
@media (min-width:1060px){.d-goldenhour .gh-svc-grid.has-win{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}}
.d-goldenhour .gh-win{position:sticky;top:120px;display:none;align-self:start}
@media (min-width:1060px){.d-goldenhour .gh-win{display:block}}
.d-goldenhour .gh-win-disc{position:relative;aspect-ratio:1;border-radius:50%;padding:3px;background:var(--glow);box-shadow:0 40px 120px -40px rgba(240,160,75,.6)}
.d-goldenhour .gh-win-disc>div{position:relative;width:100%;height:100%;overflow:hidden;border-radius:50%;background:var(--umber2)}
.d-goldenhour .gh-win figure{position:absolute;inset:0;margin:0;opacity:0;transform:scale(1.08);transition:opacity .7s var(--ease),transform 1.2s var(--ease)}
.d-goldenhour .gh-win figure.is-on{opacity:1;transform:none}
.d-goldenhour .gh-win img{width:100%;height:100%;object-fit:cover}
.d-goldenhour .gh-win-cap{display:flex;justify-content:center;gap:12px;margin-top:22px;font-family:var(--disp);font-size:20px;font-style:italic;color:var(--cream)}
.d-goldenhour .gh-win-cap span{display:none}
.d-goldenhour .gh-win-cap span.is-on{display:inline}
.d-goldenhour .gh-rows{border-top:1px solid var(--line)}
.d-goldenhour .gh-row{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr);gap:4px clamp(14px,2vw,28px);padding:clamp(22px,2.6vw,34px) 0;border-bottom:1px solid var(--line);transition:background-color .4s}
.d-goldenhour .gh-row::before{content:"";position:absolute;left:0;bottom:-1px;width:100%;height:1px;background:var(--glow);transform:scaleX(0);transform-origin:left;transition:transform .8s var(--ease)}
.d-goldenhour .gh-row:hover::before,.d-goldenhour .gh-row:focus-within::before{transform:scaleX(1)}
.d-goldenhour .gh-row-n{padding-top:.55em;font-size:12.5px;font-weight:500;letter-spacing:.16em;color:var(--amber);font-variant-numeric:tabular-nums}
.d-goldenhour .gh-row-th{display:none}
.d-goldenhour .gh-row-main{display:grid;gap:10px;min-width:0}
.d-goldenhour .gh-row-top{display:flex;align-items:baseline;gap:14px;min-width:0}
.d-goldenhour .gh-row h3{font-size:clamp(24px,2.3vw,36px);line-height:1.12;transition:color .3s}
.d-goldenhour .gh-row:hover h3{font-style:italic;color:var(--gold)}
.d-goldenhour .gh-lead{flex:1 1 30px;min-width:24px;height:1px;border-bottom:1px dotted rgba(245,233,215,.38);transform:translateY(-.3em)}
.d-goldenhour .gh-row-price{flex:none;font-family:var(--disp);font-size:clamp(20px,1.7vw,26px);color:var(--cream);white-space:nowrap;font-variant-numeric:lining-nums}
.d-goldenhour .gh-row p{max-width:58ch;color:var(--sand)}
.d-goldenhour .gh-row-foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px 22px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--dim)}
.d-goldenhour .gh-row-foot:empty{display:none}
.d-goldenhour .gh-row-foot .gh-link{font-size:12.5px;letter-spacing:.16em;text-transform:uppercase}
@media (min-width:1060px){.d-goldenhour .gh-svc-grid:not(.has-win) .gh-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(48px,6vw,110px);border-top:0;border-bottom:1px solid var(--line)}.d-goldenhour .gh-svc-grid:not(.has-win) .gh-row{border-top:1px solid var(--line);border-bottom:0}}
@media (max-width:1059px){.d-goldenhour .gh-row.has-th{grid-template-columns:64px minmax(0,1fr)}.d-goldenhour .gh-row.has-th .gh-row-n{display:none}.d-goldenhour .gh-row-th{display:block;width:64px;height:64px;overflow:hidden;border-radius:50%;box-shadow:0 0 0 1px rgba(240,160,75,.6),0 0 0 4px var(--night)}.d-goldenhour .gh-row-th img{width:100%;height:100%;object-fit:cover}}
@media (max-width:560px){.d-goldenhour .gh-row,.d-goldenhour .gh-row.has-th{grid-template-columns:minmax(0,1fr)}.d-goldenhour .gh-row-n{padding:0}.d-goldenhour .gh-row-th{width:56px;height:56px;margin-bottom:6px}.d-goldenhour .gh-row-top{flex-wrap:wrap;gap:4px 12px}.d-goldenhour .gh-row-top .gh-lead{display:none}.d-goldenhour .gh-row-top h3{flex:1 1 100%}.d-goldenhour .gh-row-price{font-size:21px;color:var(--gold)}}
.d-goldenhour .gh-board{columns:2 380px;column-gap:clamp(48px,7vw,120px)}
.d-goldenhour .gh-board.is-solo{max-width:780px;margin-inline:auto;columns:auto}
.d-goldenhour .gh-group{break-inside:avoid;margin-bottom:clamp(40px,5vw,72px);padding:clamp(24px,2.6vw,36px);border:1px solid var(--line);background:linear-gradient(180deg,rgba(38,26,18,.8),rgba(28,19,13,0))}
.d-goldenhour .gh-group h3{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid var(--line2);font-size:clamp(26px,2.4vw,36px);font-style:italic}
.d-goldenhour .gh-group h3 small{font-family:var(--body);font-size:12px;font-style:normal;font-weight:500;letter-spacing:.18em;color:var(--amber)}
.d-goldenhour .gh-group ul{display:grid;gap:16px}
.d-goldenhour .gh-line{display:flex;align-items:baseline;gap:12px}
.d-goldenhour .gh-line-n{min-width:0;font-size:16.5px;font-weight:400;color:var(--cream)}
.d-goldenhour .gh-line-p{flex:none;font-family:var(--disp);font-size:18px;font-weight:400;color:var(--gold);white-space:nowrap;font-variant-numeric:lining-nums}
.d-goldenhour .gh-group li>p{max-width:46ch;margin-top:2px;font-size:14px;line-height:1.5;color:var(--dim)}
.d-goldenhour .gh-tag{display:inline-block;margin-left:10px;padding:2px 9px;border:1px solid rgba(240,160,75,.5);border-radius:999px;font-size:10.5px;font-style:normal;font-weight:500;letter-spacing:.14em;line-height:1.5;text-transform:uppercase;color:var(--gold);vertical-align:2px}
.d-goldenhour .gh-note{max-width:70ch;margin-top:8px;font-size:14px;color:var(--dim)}
.d-goldenhour .gh-note::before{content:"";display:inline-block;width:18px;height:1px;margin-right:12px;background:var(--amber);vertical-align:middle}
.d-goldenhour .gh-team{display:grid;gap:clamp(26px,3vw,44px) clamp(16px,2vw,28px);grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.d-goldenhour .gh-team.n1{max-width:420px}
@media (min-width:700px){.d-goldenhour .gh-team.n3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.d-goldenhour .gh-team.n2{max-width:900px}
.d-goldenhour .gh-mate{display:grid;gap:18px;align-content:start}
.d-goldenhour .gh-mate-pic{position:relative;aspect-ratio:4/5;overflow:hidden;clip-path:polygon(0 9%,100% 0,100% 100%,0 100%);background:var(--umber2)}
.d-goldenhour .gh-mate-pic img{width:100%;height:100%;object-fit:cover;filter:saturate(.92) sepia(.12);transition:transform 1.2s var(--ease),filter .8s}
.d-goldenhour .gh-mate-pic::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(220,106,47,.35),transparent 50%);mix-blend-mode:soft-light;opacity:.7;transition:opacity .6s}
.d-goldenhour .gh-mate:hover .gh-mate-pic img{transform:scale(1.05);filter:saturate(1.05) sepia(0)}
.d-goldenhour .gh-mate:hover .gh-mate-pic::after{opacity:1}
.d-goldenhour .gh-mono{position:relative;display:grid;place-items:center;aspect-ratio:16/9;overflow:hidden;clip-path:polygon(0 12%,100% 0,100% 100%,0 100%);background:radial-gradient(80% 90% at 50% 120%,rgba(240,160,75,.42),transparent 70%),var(--umber2)}
.d-goldenhour .has-pics .gh-mono{aspect-ratio:4/5;clip-path:polygon(0 9%,100% 0,100% 100%,0 100%)}
@media (max-width:599px){.d-goldenhour .gh-mate-pic,.d-goldenhour .has-pics .gh-mono{aspect-ratio:1}}
.d-goldenhour .gh-contact{display:grid;gap:clamp(40px,6vw,96px);align-items:start}
@media (min-width:1060px){.d-goldenhour .gh-contact{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.d-goldenhour .gh-contact-copy{display:grid;gap:24px;justify-items:start}
.d-goldenhour .gh-contact-copy .gh-head{margin-bottom:0}
.d-goldenhour .gh-contact-copy>p{max-width:50ch;color:var(--sand)}
.d-goldenhour .gh-contact-side{display:grid;gap:28px;padding:clamp(26px,3.4vw,48px);border:1px solid var(--line);background:linear-gradient(180deg,var(--umber2),var(--umber))}
.d-goldenhour .gh-contact-side .z-reach{font-family:var(--disp);font-size:clamp(20px,1.7vw,26px);line-height:1.35}
.d-goldenhour .gh-contact-side .z-reach .z-route{font-family:var(--body);font-size:14px;letter-spacing:.14em;text-transform:uppercase}
.d-goldenhour .gh-mono b{font-family:var(--disp);font-size:clamp(84px,8vw,128px);font-style:italic;font-weight:400;line-height:1;background:var(--glow);-webkit-background-clip:text;background-clip:text;color:transparent}
.d-goldenhour .gh-mate-body{display:grid;gap:8px;justify-items:start}
.d-goldenhour .gh-mate-body small{font-size:12px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--amber)}
.d-goldenhour .gh-mate-body h3{font-size:clamp(24px,2vw,30px)}
.d-goldenhour .gh-mate-body p{color:var(--sand)}
.d-goldenhour .gh-mate-body .gh-link{margin-top:2px;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase}
.d-goldenhour .gh-book-sec{overflow:hidden}
.d-goldenhour .gh-book-sec::after{content:"";position:absolute;right:-18vw;top:10%;width:60vw;height:60vw;border-radius:50%;background:radial-gradient(closest-side,rgba(220,106,47,.22),transparent);pointer-events:none}
.d-goldenhour .gh-book-grid{position:relative;z-index:1;display:grid;gap:clamp(40px,6vw,96px);align-items:start}
@media (min-width:1060px){.d-goldenhour .gh-book-grid{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)}}
.d-goldenhour .gh-book-copy{display:grid;gap:24px;justify-items:start}
.d-goldenhour .gh-book-copy .gh-head{margin-bottom:0}
.d-goldenhour .gh-book-copy>p{max-width:50ch;color:var(--sand)}
.d-goldenhour .gh-card{position:relative;display:grid;gap:26px;padding:clamp(24px,3.4vw,52px);border:1px solid var(--line);background:linear-gradient(180deg,var(--umber3),var(--umber2) 40%);box-shadow:0 50px 120px -60px rgba(0,0,0,.9)}
.d-goldenhour .gh-card::before{content:"";position:absolute;left:-1px;right:-1px;top:-1px;height:2px;background:var(--glow)}
.d-goldenhour .gh-ticket{display:grid;gap:6px;padding:18px 20px;border:1px dashed rgba(240,160,75,.45);background:rgba(20,13,9,.45)}
.d-goldenhour .gh-ticket>span{font-size:11px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:var(--amber)}
.d-goldenhour .gh-ticket p{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;font-family:var(--disp);font-size:clamp(21px,1.8vw,26px);line-height:1.25;color:var(--dim)}
.d-goldenhour .gh-ticket.is-set p{color:var(--cream)}
.d-goldenhour .gh-ticket p span{font-family:var(--body);font-size:14.5px;color:var(--sand)}
.d-goldenhour .gh-ticket small{font-size:13.5px;letter-spacing:.06em;color:var(--gold)}
.d-goldenhour .gh-ticket small:empty{display:none}
.d-goldenhour .gh-who{display:grid;gap:12px;margin:0;padding:0;border:0;min-width:0}
.d-goldenhour .gh-who legend{margin-bottom:12px;padding:0;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
.d-goldenhour .gh-chips{display:flex;flex-wrap:wrap;gap:8px}
.d-goldenhour .gh-chips button{min-height:44px;padding:0 18px;border:1px solid var(--line2);border-radius:999px;background:none;font-size:14.5px;color:var(--sand);transition:border-color .3s,background-color .3s,color .3s}
.d-goldenhour .gh-chips button:hover{border-color:var(--amber);color:var(--cream)}
.d-goldenhour .gh-chips button[aria-pressed="true"]{border-color:transparent;background:var(--glow-btn);color:var(--ink)}
.d-goldenhour .z-form{gap:26px}
.d-goldenhour .z-fields{gap:22px 26px}
.d-goldenhour .z-field label{font-size:12px;font-weight:500;letter-spacing:.16em;color:var(--dim)}
.d-goldenhour .z-field input,.d-goldenhour .z-field select,.d-goldenhour .z-field textarea{padding:12px 0;border:0;border-bottom:1px solid var(--line2);background:transparent;color:var(--cream);font-weight:300;transition:border-color .3s}
.d-goldenhour .z-field textarea{min-height:96px}
.d-goldenhour .z-field input:hover,.d-goldenhour .z-field select:hover,.d-goldenhour .z-field textarea:hover{border-bottom-color:rgba(240,160,75,.6)}
.d-goldenhour .z-field input:focus,.d-goldenhour .z-field select:focus,.d-goldenhour .z-field textarea:focus{border-bottom-color:var(--amber);outline:none;box-shadow:0 1px 0 0 var(--amber)}
.d-goldenhour .z-field :focus-visible{outline:none}
.d-goldenhour .z-field select{padding-right:28px;background-image:linear-gradient(45deg,transparent 50%,#f0a04b 50%),linear-gradient(135deg,#f0a04b 50%,transparent 50%);background-position:calc(100% - 12px) 55%,calc(100% - 6px) 55%;background-size:6px 6px;background-repeat:no-repeat}
.d-goldenhour .z-form .btn{min-height:58px}
.d-goldenhour .form-note{color:var(--dim)}
.d-goldenhour .form-status{border:0;border-left:2px solid var(--amber);background:rgba(240,160,75,.1);color:var(--cream)}
.d-goldenhour .gh-hours-grid{display:grid;gap:clamp(40px,6vw,96px);align-items:center}
@media (min-width:1060px){.d-goldenhour .gh-hours-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.d-goldenhour .gh-hours-copy{display:grid;gap:24px;justify-items:start}
.d-goldenhour .gh-hours-copy .gh-head{margin-bottom:0}
.d-goldenhour .gh-hours-copy>p{max-width:50ch;color:var(--sand)}
.d-goldenhour .gh-dial{display:grid;gap:30px;padding:clamp(26px,3.6vw,54px);border:1px solid var(--line);background:radial-gradient(90% 60% at 50% 0%,rgba(240,160,75,.1),transparent 70%),var(--umber)}
.d-goldenhour .gh-arc{position:relative;width:min(100%,460px);margin:6px auto 0}
.d-goldenhour .gh-arc-sky{position:relative;aspect-ratio:2/1}
.d-goldenhour .gh-arc svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.d-goldenhour .gh-arc path{fill:none;stroke-width:1.2;vector-effect:non-scaling-stroke}
.d-goldenhour .gh-arc .gh-arc-dash{stroke:rgba(245,233,215,.28);stroke-dasharray:2 6}
.d-goldenhour .gh-arc .gh-arc-glow{stroke-width:2;opacity:0;transition:opacity .8s}
.d-goldenhour .gh-arc.is-up .gh-arc-glow{opacity:1}
.d-goldenhour .gh-arm{position:absolute;left:1%;right:1%;bottom:0;height:0;transform:rotate(var(--a,0deg));transition:transform 1.6s var(--ease)}
.d-goldenhour .gh-arm i{position:absolute;left:-14px;top:-14px;width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#f7cf86,#f0a04b 55%,#dc6a2f);box-shadow:0 0 0 6px rgba(240,160,75,.16),0 0 40px 8px rgba(240,160,75,.55);opacity:0;transition:opacity .6s}
.d-goldenhour .gh-arc.is-up .gh-arm i{opacity:1}
.d-goldenhour .gh-arc.is-after .gh-arm{transform:rotate(180deg)}
.d-goldenhour .gh-arc.is-before .gh-arm i,.d-goldenhour .gh-arc.is-after .gh-arm i{opacity:.45;box-shadow:0 0 24px 2px rgba(240,160,75,.35)}
.d-goldenhour .gh-arc-hz{height:1px;background:linear-gradient(90deg,transparent,rgba(240,160,75,.8) 20%,rgba(247,207,134,.9) 50%,rgba(240,160,75,.8) 80%,transparent)}
.d-goldenhour .gh-arc-legend{display:flex;justify-content:space-between;gap:12px;margin-top:12px;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
.d-goldenhour .gh-arc-legend b{font-family:var(--disp);font-size:20px;font-weight:400;letter-spacing:0;color:var(--cream)}
.d-goldenhour .gh-arc-legend span:last-child{text-align:right}
.d-goldenhour .gh-arc-note{position:absolute;left:0;right:0;bottom:16%;display:grid;justify-items:center;gap:6px;text-align:center}
.d-goldenhour .gh-arc-note .gh-now{font-size:12.5px}
.d-goldenhour .z-hours{border-top:1px solid var(--line)}
.d-goldenhour .z-hours div{align-items:baseline;padding:14px 4px}
.d-goldenhour .z-hours dt{color:var(--cream);font-weight:400}
.d-goldenhour .z-hours dd{color:var(--sand);font-variant-numeric:tabular-nums}
.d-goldenhour .z-hours div.is-today{position:relative;border-bottom-color:transparent;background:linear-gradient(90deg,rgba(240,160,75,.18),rgba(240,160,75,0));box-shadow:inset 2px 0 0 var(--amber);padding-left:16px}
.d-goldenhour .z-hours div.is-today dd{color:var(--gold)}
.d-goldenhour .z-reach{color:var(--sand)}
.d-goldenhour .z-reach a{color:var(--cream);text-decoration:underline;text-decoration-color:rgba(240,160,75,.6);text-underline-offset:5px}
.d-goldenhour .z-reach .z-route{color:var(--gold)}
.d-goldenhour .gh-about{display:grid;gap:clamp(44px,6vw,110px);align-items:center}
@media (min-width:1000px){.d-goldenhour .gh-about.has-pic{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.d-goldenhour .gh-about.no-pic{max-width:900px}
.d-goldenhour .gh-about-pics{position:relative;padding:0 14% 14% 0}
.d-goldenhour .gh-about-main{position:relative;aspect-ratio:4/5;overflow:hidden;clip-path:polygon(0 0,100% 7%,100% 100%,0 100%);background:var(--umber2)}
.d-goldenhour .gh-about-main img{width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-goldenhour .gh-about-main::after{content:"";position:absolute;inset:0;background:linear-gradient(20deg,rgba(220,106,47,.35),transparent 55%);mix-blend-mode:soft-light}
.d-goldenhour .gh-about-dot{position:absolute;right:0;bottom:0;width:44%;aspect-ratio:1;padding:3px;border-radius:50%;background:var(--glow);box-shadow:0 30px 80px -30px rgba(0,0,0,.9);transform:translateY(calc(var(--p,0) * 22px))}
.d-goldenhour .gh-about-dot>div{width:100%;height:100%;overflow:hidden;border:6px solid var(--umber);border-radius:50%}
.d-goldenhour .gh-about-dot img{width:100%;height:100%;object-fit:cover}
.d-goldenhour .gh-about-copy{display:grid;gap:22px;justify-items:start}
.d-goldenhour .gh-about-copy .gh-head{margin-bottom:6px}
.d-goldenhour .gh-lead-p{font-family:var(--disp);font-size:clamp(21px,1.75vw,28px);line-height:1.42;color:var(--cream)}
.d-goldenhour .gh-about-copy>p:not(.gh-lead-p){max-width:56ch;color:var(--sand)}
.d-goldenhour .gh-ticks{display:grid;gap:0;width:100%;margin-top:8px;border-top:1px solid var(--line)}
.d-goldenhour .gh-ticks li{display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid var(--line);color:var(--cream)}
.d-goldenhour .gh-ticks li::before{content:"";flex:none;width:9px;height:9px;border-radius:50%;background:var(--glow);box-shadow:0 0 10px rgba(240,160,75,.7)}
.d-goldenhour .gh-look{display:grid;gap:clamp(10px,1.2vw,18px);grid-template-columns:repeat(2,minmax(0,1fr))}
@media (min-width:900px){.d-goldenhour .gh-look{grid-template-columns:repeat(12,minmax(0,1fr));grid-auto-rows:clamp(92px,8.4vw,132px)}.d-goldenhour .gh-look>li:nth-child(6n+1){grid-column:span 5;grid-row:span 4}.d-goldenhour .gh-look>li:nth-child(6n+2),.d-goldenhour .gh-look>li:nth-child(6n+4){grid-column:span 4;grid-row:span 2}.d-goldenhour .gh-look>li:nth-child(6n+3){grid-column:span 3;grid-row:span 4}.d-goldenhour .gh-look>li:nth-child(6n+5){grid-column:span 7;grid-row:span 3}.d-goldenhour .gh-look>li:nth-child(6n){grid-column:span 5;grid-row:span 3}.d-goldenhour .gh-look>li:last-child:nth-child(6n+5){grid-column:span 12}.d-goldenhour .gh-look.n1>li{grid-column:1/-1!important;grid-row:span 5!important}.d-goldenhour .gh-look.n2>li{grid-column:span 6!important;grid-row:span 4!important}.d-goldenhour .gh-look.n3>li{grid-column:span 4!important;grid-row:span 4!important}.d-goldenhour .gh-look.n4>li{grid-column:span 6!important;grid-row:span 3!important}}
@media (max-width:899px){.d-goldenhour .gh-look>li:nth-child(3n+1){grid-column:1/-1}.d-goldenhour .gh-look>li{aspect-ratio:4/5}.d-goldenhour .gh-look>li:nth-child(3n+1){aspect-ratio:16/10}}
.d-goldenhour .gh-look>li{position:relative;min-width:0}
.d-goldenhour .gh-shot{position:absolute;inset:0;display:block;width:100%;height:100%;padding:0;overflow:hidden;border:0;background:var(--umber2);cursor:zoom-in}
.d-goldenhour .gh-shot img{width:100%;height:100%;object-fit:cover;filter:saturate(.95);transition:transform 1.2s var(--ease),filter .6s}
.d-goldenhour .gh-shot::after{content:"";position:absolute;inset:0;background:linear-gradient(30deg,rgba(220,106,47,.45),transparent 60%);mix-blend-mode:soft-light;opacity:0;transition:opacity .6s}
.d-goldenhour .gh-shot:hover img,.d-goldenhour .gh-shot:focus-visible img{transform:scale(1.05);filter:saturate(1.08)}
.d-goldenhour .gh-shot:hover::after{opacity:1}
.d-goldenhour .gh-shot:focus-visible{outline-offset:-3px}
.d-goldenhour .gh-lb{width:min(1100px,calc(100vw - 24px));max-width:none;max-height:calc(100svh - 24px);padding:0;border:0;background:transparent;color:var(--cream);overflow:visible}
.d-goldenhour .gh-lb::backdrop{background:rgba(10,6,4,.9);backdrop-filter:blur(6px)}
.d-goldenhour .gh-lb[open]{animation:gh-fade .5s var(--ease)}
.d-goldenhour .gh-lb figure{display:grid;gap:14px;margin:0}
.d-goldenhour .gh-lb img{width:100%;max-height:calc(100svh - 170px);object-fit:contain;background:var(--umber)}
.d-goldenhour .gh-lb figcaption{display:flex;justify-content:space-between;gap:16px;font-size:14px;color:var(--sand)}
.d-goldenhour .gh-lb figcaption b{flex:none;font-weight:500;letter-spacing:.14em;color:var(--amber)}
.d-goldenhour .gh-lb-nav{display:flex;justify-content:flex-end;gap:10px;margin-top:12px}
.d-goldenhour .gh-lb-nav button{display:grid;place-items:center;width:48px;height:48px;border:1px solid var(--line2);border-radius:50%;background:rgba(20,13,9,.6);color:var(--cream);transition:border-color .3s}
.d-goldenhour .gh-lb-nav button:hover{border-color:var(--amber)}
.d-goldenhour .gh-lb-nav svg{width:18px;height:18px}
.d-goldenhour .gh-cta{display:grid;min-height:min(78svh,720px);place-items:center;overflow:hidden;background:linear-gradient(180deg,var(--night),#1f120b 70%,#2a150c)}
.d-goldenhour .gh-cta-sun{position:absolute;left:50%;bottom:0;width:min(88vw,820px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#f7cf86 0%,#f0a04b 30%,#dc6a2f 52%,rgba(168,67,43,.5) 64%,rgba(168,67,43,0) 72%);opacity:.9;transform:translate(-50%,calc(62% - var(--p,0) * 20%));pointer-events:none}
.d-goldenhour .gh-cta::after{content:"";position:absolute;left:0;right:0;bottom:0;height:42%;background:linear-gradient(0deg,#0f0a07 6%,rgba(15,10,7,0));pointer-events:none}
.d-goldenhour .gh-cta h2 em{background:none;color:var(--cream)}
.d-goldenhour .gh-cta-in{position:relative;z-index:1;display:grid;justify-items:center;gap:26px;padding-bottom:clamp(60px,10vw,140px);text-align:center}
.d-goldenhour .gh-cta h2{max-width:16ch;font-size:clamp(42px,6vw,96px);text-shadow:0 2px 40px rgba(20,13,9,.5)}
.d-goldenhour .gh-cta-in>p{max-width:48ch;font-size:clamp(16px,1.2vw,19px);color:var(--cream)}
.d-goldenhour .gh-cta .gh-btn-fill{background:var(--cream);color:var(--ink);box-shadow:0 20px 50px -20px rgba(0,0,0,.8)}
.d-goldenhour .gh-cta .gh-btn-fill:hover{background:#fff6e8}
.d-goldenhour .gh-statement{text-align:center}
.d-goldenhour .gh-statement .gh-wrap{display:grid;justify-items:center;gap:30px}
.d-goldenhour .gh-statement h2{max-width:24ch;font-size:clamp(32px,4.2vw,66px);line-height:1.14}
.d-goldenhour .gh-rise{position:relative;width:min(240px,50vw);height:60px;overflow:hidden}
.d-goldenhour .gh-rise::before{content:"";position:absolute;left:50%;bottom:-40px;width:80px;height:80px;margin-left:-40px;border-radius:50%;background:var(--glow);box-shadow:0 0 50px 10px rgba(240,160,75,.4);transform:translateY(30px);transition:transform 1.6s var(--ease)}
.d-goldenhour .gh-rise.in::before,html:not(.demo-js) .d-goldenhour .gh-rise::before{transform:none}
.d-goldenhour .gh-rise::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,var(--amber),transparent)}
.demo-js .d-goldenhour .gh-rise[data-rv]{opacity:1;transform:none}
.d-goldenhour .z-grid>li{padding:clamp(24px,2.6vw,36px);border:1px solid var(--line);background:linear-gradient(180deg,rgba(38,26,18,.7),rgba(38,26,18,0))}
.d-goldenhour .z-grid h3,.d-goldenhour .z-steps h3,.d-goldenhour .z-card h3{font-weight:400}
.d-goldenhour .z-ico{border:0;background:radial-gradient(circle at 40% 35%,rgba(247,207,134,.28),rgba(240,160,75,.08));color:var(--gold);box-shadow:inset 0 0 0 1px rgba(240,160,75,.45)}
.d-goldenhour .z-steps{border-top:0;gap:0}
.d-goldenhour .z-steps li{position:relative;padding:34px clamp(10px,2vw,30px) 10px 0;border-top:1px solid var(--line)}
.d-goldenhour .z-steps li::before{content:"";position:absolute;left:0;top:-5px;width:9px;height:9px;border-radius:50%;background:var(--glow);box-shadow:0 0 12px rgba(240,160,75,.8)}
.d-goldenhour .z-steps small,.d-goldenhour .z-rows small{font-family:var(--disp);font-size:30px;font-style:italic;letter-spacing:0;color:var(--amber)}
.d-goldenhour .z-card,.d-goldenhour .z-panel{border-color:var(--line);background:linear-gradient(180deg,var(--umber2),var(--umber))}
.d-goldenhour .z-pack.is-featured{position:relative;border-color:transparent;background:linear-gradient(var(--umber2),var(--umber2)) padding-box,var(--glow) border-box;border:1px solid transparent}
.d-goldenhour .z-tag{color:var(--gold)}
.d-goldenhour .z-pack-price b{color:var(--cream)}
.d-goldenhour .z-pic{border-radius:0}
.d-goldenhour .z-acc summary{font-family:var(--disp);font-size:clamp(19px,1.5vw,23px);color:var(--cream)}
.d-goldenhour .z-acc summary:hover{color:var(--gold)}
.d-goldenhour .z-acc summary i{color:var(--amber)}
.d-goldenhour .z-acc details[open] summary{font-style:italic}
.d-goldenhour .z-acc details>p{color:var(--sand)}
.d-goldenhour .z-showcase.has-pic::after{background:linear-gradient(180deg,rgba(20,13,9,.1),rgba(20,13,9,.82)),linear-gradient(20deg,rgba(220,106,47,.35),transparent 60%)}
.d-goldenhour .z-show-in h2{max-width:16ch}
.d-goldenhour .z-statement h2{font-weight:400}
.d-goldenhour .z-cta{background:var(--umber)}
.d-goldenhour .z-quotes blockquote{border-top-color:rgba(240,160,75,.5)}
.d-goldenhour .z-quotes blockquote>p{color:var(--cream);font-style:italic}
.d-goldenhour .z-channel{background:var(--umber)}
.d-goldenhour .z-ba{border-radius:0}
.d-goldenhour .gh-foot{position:relative;padding:clamp(80px,10vw,150px) 0 140px;overflow:hidden;background:#0f0a07;color:var(--sand)}
.d-goldenhour .gh-foot::before{content:"";position:absolute;left:50%;top:-30vw;width:80vw;height:50vw;border-radius:50%;background:radial-gradient(closest-side,rgba(220,106,47,.22),transparent);transform:translateX(-50%);pointer-events:none}
.d-goldenhour .gh-foot-top{position:relative;display:grid;justify-items:center;gap:26px;text-align:center}
.d-goldenhour .gh-foot-name{max-width:100%;font-family:var(--disp);font-size:min(13vw,190px,calc(180vw / var(--n,8)));font-weight:400;line-height:.95;letter-spacing:-.03em;color:var(--cream);overflow-wrap:break-word}
.d-goldenhour .gh-foot-name em{font-style:italic;background:var(--glow);-webkit-background-clip:text;background-clip:text;color:transparent}
.d-goldenhour .gh-foot-top>p{max-width:52ch}
.d-goldenhour .gh-foot-hz{width:100%;height:1px;margin:clamp(48px,6vw,90px) 0 clamp(36px,4vw,60px);background:linear-gradient(90deg,transparent,rgba(240,160,75,.7),transparent)}
.d-goldenhour .gh-foot-grid{display:grid;gap:34px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.d-goldenhour .gh-foot-grid h3{margin-bottom:14px;font-family:var(--body);font-size:12px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:var(--amber)}
.d-goldenhour .gh-foot-grid a,.d-goldenhour .gh-foot-grid span{display:block;padding:3px 0}
.d-goldenhour .gh-foot-grid a{display:flex;align-items:center;min-height:38px;padding:0;color:var(--cream);transition:color .3s,transform .5s var(--ease)}
.d-goldenhour .gh-foot-grid a:hover{color:var(--gold);transform:translateX(5px)}
.d-goldenhour .gh-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:56px;padding-top:22px;border-top:1px solid var(--line);font-size:13px;color:var(--dim)}
.d-goldenhour .gh-legal a{text-decoration:underline;text-underline-offset:3px}
@keyframes gh-rise{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
@keyframes gh-wipe{from{clip-path:polygon(100% 0,100% 0,100% 100%,100% 100%)}}
@keyframes gh-rim{from{opacity:0}to{opacity:1}}
@keyframes gh-unzoom{from{transform:scale(1.14)}to{transform:none}}
@keyframes gh-sweep{from{transform:translateX(-70%)}to{transform:translateX(70%)}}
@keyframes gh-up{to{transform:translateY(-50%)}}
@keyframes gh-left{to{transform:translateX(-50%)}}
@keyframes gh-fade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@media (max-width:899px){@keyframes gh-wipe{from{clip-path:polygon(0 0,100% 0,100% 0,0 0)}}}
@media (prefers-reduced-motion:reduce){.d-goldenhour .gh-copy>*,.d-goldenhour .gh-frame,.d-goldenhour .gh-frame img,.d-goldenhour .gh-rim{animation:none}.d-goldenhour .gh-frame::after{display:none}.d-goldenhour .gh-mq-track{animation:none}.d-goldenhour .gh-cta-sun{transform:translate(-50%,40%)}.d-goldenhour .gh-rise::before{transform:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Pointer light on the opening photograph, the sun window of the treatments, picking a
 * treatment or a stylist straight into the booking card, the appointment ticket, the sun's
 * arc over today's opening hours and the lookbook lightbox.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-goldenhour');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,fine=W.matchMedia&&W.matchMedia('(hover: hover) and (pointer: fine)').matches,lang=d.documentElement.lang||'nl';
if(fine&&!reduce){q('.gh-pic').forEach(function(p){p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect();p.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');p.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');p.classList.add('is-lit')});p.addEventListener('pointerleave',function(){p.classList.remove('is-lit')})})}
q('[data-win]').forEach(function(sec){var figs=q('.gh-win figure',sec),caps=q('.gh-win-cap span',sec);function on(k){if(!figs.some(function(f){return f.getAttribute('data-k')===k}))return;figs.concat(caps).forEach(function(f){f.classList.toggle('is-on',f.getAttribute('data-k')===k)})}
q('.gh-row',sec).forEach(function(r){var k=r.getAttribute('data-k');r.addEventListener('mouseenter',function(){on(k)});r.addEventListener('focusin',function(){on(k)})})});
var book=d.querySelector('[data-booking]'),sel=book&&book.querySelector('select[name=service]');
q('[data-pick]').forEach(function(a){a.addEventListener('click',function(){if(!sel)return;var v=a.getAttribute('data-pick');[].some.call(sel.options,function(o){if(!o.disabled&&o.text===v){sel.value=o.value;sel.dispatchEvent(new Event('change',{bubbles:true}));return true}return false})})});
q('[data-stylist]').forEach(function(a){a.addEventListener('click',function(){if(!book)return;var v=a.getAttribute('data-stylist');q('[data-chips] button',book).forEach(function(b){if((b.getAttribute('data-value')||'')===v)b.click()})})});
q('[data-ticket]').forEach(function(t){var sec=t.closest('section'),f=sec&&sec.querySelector('form');if(!f)return;var info={};try{info=JSON.parse(t.getAttribute('data-info')||'{}')}catch(e){}
var o={svc:t.querySelector('[data-t=svc]'),when:t.querySelector('[data-t=when]'),info:t.querySelector('[data-t=info]')};
function upd(){var s=f.querySelector('select[name=service]'),dt=f.querySelector('input[name=date]'),tm=f.querySelector('input[name=time]'),who=sec.querySelector('[data-chips] button[aria-pressed=true]');var sv=s&&s.value?s.options[s.selectedIndex].text:'';
o.svc.textContent=sv||t.getAttribute('data-empty');o.info.textContent=sv&&info[sv]?info[sv]:'';var w=[];
if(who&&who.getAttribute('data-value'))w.push(t.getAttribute('data-with')+' '+who.textContent.trim());
if(dt&&dt.value){try{w.push(new Date(dt.value+'T12:00').toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'short'}))}catch(e){w.push(dt.value)}}if(tm&&tm.value)w.push(tm.value);
o.when.textContent=w.join(' · ');t.classList.toggle('is-set',!!sv)}
f.addEventListener('change',upd);f.addEventListener('input',upd);sec.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-chips] button'))setTimeout(upd,0)});upd()});
var mins=null;try{var pt={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){pt[x.type]=x.value});mins=+pt.hour*60+ +pt.minute}catch(e){var n=new Date();mins=n.getHours()*60+n.getMinutes()}
q('[data-arc]').forEach(function(arc){var sec=arc.closest('section')||d,row=sec.querySelector('.z-hours>div.is-today');if(!row)return;var dd=row.querySelector('dd'),m=(dd&&dd.textContent||'').match(/(\\d{1,2})[:.](\\d{2})\\s*(?:–|—|-|tot|to|bis|à)\\s*(\\d{1,2})[:.](\\d{2})/);
var lg=arc.querySelector('.gh-arc-legend');if(!m){arc.classList.add('is-closed');var c=arc.querySelector('[data-closed]');if(c)c.hidden=false;return}
var s=+m[1]*60+ +m[2],e=+m[3]*60+ +m[4];if(e<=s)e+=1440;var p=(mins-s)/(e-s);
arc.querySelector('[data-from]').textContent=m[1].padStart(2,'0')+':'+m[2];arc.querySelector('[data-to]').textContent=m[3].padStart(2,'0')+':'+m[4];if(lg)lg.hidden=false;
if(p>=0&&p<=1){arc.style.setProperty('--a',(Math.max(.02,Math.min(.98,p))*180).toFixed(1)+'deg');arc.classList.add('is-up')}else arc.classList.add(p<0?'is-before':'is-after')});
q('[data-lb]').forEach(function(g){var dlg=g.querySelector('dialog'),shots=q('[data-shot]',g);if(!dlg||!dlg.showModal||!shots.length)return;var fig=dlg.querySelector('figure'),cap=dlg.querySelector('[data-cap]'),num=dlg.querySelector('[data-num]'),img=null,k=0;
function show(n){if(!img){img=d.createElement('img');fig.insertBefore(img,fig.firstChild)}k=(n+shots.length)%shots.length;var s=shots[k].querySelector('img');img.src=(s.currentSrc||s.src).replace(/([?&])w=\\d+/,'$1w=1920');img.alt=s.alt;cap.textContent=s.alt;num.textContent=(k+1)+' / '+shots.length}
shots.forEach(function(b,n){b.addEventListener('click',function(){show(n);dlg.showModal()})});
dlg.querySelector('[data-prev]').addEventListener('click',function(){show(k-1)});dlg.querySelector('[data-next]').addEventListener('click',function(){show(k+1)});dlg.querySelector('[data-close]').addEventListener('click',function(){dlg.close()});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});dlg.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(k+1);if(e.key==='ArrowLeft')show(k-1)});dlg.addEventListener('close',function(){if(shots[k])shots[k].focus()})});
})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

const Back = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </svg>
);

const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

type Words = { book: string; bookLong: string; who: string; any: string; your: string; with: string; open: string; close: string; closed: string; prev: string; next: string; view: string; plan: string };
const WORDS: Record<string, Words> = {
  nl: { book: "Boek", bookLong: "Boek nu", who: "Voorkeur voor", any: "Geen voorkeur", your: "Jouw afspraak", with: "bij", open: "Open", close: "Sluit", closed: "Vandaag gesloten", prev: "Vorige foto", next: "Volgende foto", view: "Bekijk foto", plan: "Afspraak maken" },
  en: { book: "Book", bookLong: "Book now", who: "Preference for", any: "No preference", your: "Your appointment", with: "with", open: "Opens", close: "Closes", closed: "Closed today", prev: "Previous photo", next: "Next photo", view: "View photo", plan: "Book an appointment" },
  de: { book: "Buchen", bookLong: "Jetzt buchen", who: "Wunsch für", any: "Kein Wunsch", your: "Ihr Termin", with: "bei", open: "Öffnet", close: "Schließt", closed: "Heute geschlossen", prev: "Vorheriges Foto", next: "Nächstes Foto", view: "Foto ansehen", plan: "Termin vereinbaren" },
  fr: { book: "Réserver", bookLong: "Réserver", who: "Préférence pour", any: "Pas de préférence", your: "Votre rendez-vous", with: "avec", open: "Ouvre", close: "Ferme", closed: "Fermé aujourd’hui", prev: "Photo précédente", next: "Photo suivante", view: "Voir la photo", plan: "Prendre rendez-vous" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

function Head({ kicker, title, intro, id, center }: HeadProps & { center?: boolean }) {
  return (
    <header className={`gh-head${intro ? " has-intro" : ""}${center ? " is-center" : ""}`}>
      <div>
        {kicker ? (
          <p className="gh-kick" data-rv>
            {kicker}
          </p>
        ) : null}
        <h2 id={id} className={long(title)} data-rv>
          {em(title)}
        </h2>
      </div>
      {intro ? (
        <p data-rv style={i(1)}>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

const bookingOf = (c: Ctx) => c.spec.sections.find((s): s is Extract<SiteSection, { type: "booking" }> => s.type === "booking");
const teamOf = (c: Ctx) => c.spec.sections.find((s): s is Extract<SiteSection, { type: "team" }> => s.type === "team");

/** Where "Book" goes: the booking section, else wherever the opening's own button goes. */
const bookHref = (c: Ctx) => {
  const b = bookingOf(c);
  return b ? `#${b.id}` : c.spec.hero.primaryCta.href;
};

/** The services a visitor can pick in the booking card: the booking's own list, else the treatments and price list on the page. */
function bookOptions(c: Ctx): string[] {
  const b = bookingOf(c);
  if (b?.options.length) return b.options;
  const out: string[] = [];
  for (const s of c.spec.sections) {
    if (s.type === "services") s.items.forEach((it) => out.push(it.title));
    if (s.type === "menu") s.categories.forEach((cat) => cat.items.forEach((it) => out.push(it.name)));
  }
  return [...new Set(out)].slice(0, 16);
}

/** Price and duration of a treatment as the business lists them, for the ticket in the booking card. */
function priceInfo(c: Ctx): Record<string, string> {
  const out: Record<string, string> = {};
  for (const s of c.spec.sections) {
    if (s.type === "services") s.items.forEach((it) => {
      const v = [it.price, it.duration].filter(Boolean).join(" · ");
      if (v) out[it.title] = v;
    });
    if (s.type === "menu") s.categories.forEach((cat) => cat.items.forEach((it) => {
      if (it.price && !out[it.name]) out[it.name] = it.price;
    }));
  }
  return out;
}

/** Can a "book this" link preselect the treatment? Only when the booking card offers it by name. */
const pickable = (c: Ctx) => {
  const b = bookingOf(c);
  return b && b.kind === "appointment" ? new Set(bookOptions(c)) : new Set<string>();
};

function Header(c: Ctx) {
  const b = c.spec.business;
  const w = words(c);
  const half = Math.ceil(c.nav.length / 2);
  const left = c.nav.slice(0, half);
  const right = c.nav.slice(half);
  return (
    <>
      <header className="gh-hdr hdr">
        <div className="gh-wrap gh-bar">
          <div className="gh-side">
            <button type="button" className="gh-burger menu-btn" aria-expanded="false" aria-controls="gh-menu">
              <i aria-hidden="true" />
              <span>{c.t.menu}</span>
            </button>
            <nav className="gh-nav" aria-label={c.t.menu} data-nav>
              {left.map((n) => (
                <a key={n.id} href={`#${n.id}`}>
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
          <a href="#top" className="gh-mark" aria-label={c.name}>
            <span>{c.name}</span>
            {b.city ? <small aria-hidden="true">{b.city}</small> : null}
          </a>
          <div className="gh-side is-r">
            {right.length ? (
              <nav className="gh-nav" aria-label={c.t.explore} data-nav>
                {right.map((n) => (
                  <a key={n.id} href={`#${n.id}`}>
                    {n.label}
                  </a>
                ))}
              </nav>
            ) : null}
            <a href={bookHref(c)} className="btn gh-btn-fill gh-book">
              {w.book}
            </a>
          </div>
        </div>
      </header>
      <div className="gh-scrim" aria-hidden="true" />
      <div id="gh-menu" className="gh-drawer" data-nav inert>
        <div className="gh-drawer-top">
          <b>{c.name}</b>
          <button type="button" className="gh-x" data-menu-close aria-label={c.t.close}>
            <Cross />
          </button>
        </div>
        <nav aria-label={c.t.menu}>
          {c.nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <small>{String(k + 1).padStart(2, "0")}</small>
              <span>{n.label}</span>
            </a>
          ))}
        </nav>
        <a href={bookHref(c)} className="btn gh-btn-fill">
          {w.plan} <Arrow />
        </a>
        <div className="gh-drawer-foot">
          <NowBadge c={c} className="gh-now" />
          {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
          {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
          {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
        </div>
      </div>
    </>
  );
}

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const p = c.photo(hero.image);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 48 ? "is-s" : plain.length > 28 ? "is-m" : undefined;
  const { lines } = splitLines(hero.headline, plain.length > 22 ? 2 : 1);
  const facts = heroFacts(c);
  const list = offerWords(c, 10);
  const run = list.length >= 2 ? [...list, ...list] : [];
  return (
    <section className={`gh-hero${p ? "" : " no-pic"}`} aria-labelledby="gh-h1">
      <div className={`gh-pic${p ? "" : " is-empty"}`} aria-hidden={p ? undefined : true}>
        <span className="gh-rim" aria-hidden="true" />
        <div className="gh-frame">
          {p ? <Pic p={p} eager sizes="(min-width: 900px) 48vw, 100vw" /> : null}
          <span className="gh-light" aria-hidden="true" />
        </div>
        {run.length ? (
          <div className="gh-mq" aria-hidden="true">
            <div className="gh-mq-track">
              {run.map((wd, n) => (
                <span key={n}>{wd}</span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      <div className="gh-wrap gh-hero-in">
        <div className="gh-copy">
          {hero.eyebrow ? (
            <p className="gh-kick" style={i(0)}>
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 id="gh-h1" className={`gh-h1${size ? ` ${size}` : ""}`} style={i(1)}>
            {lines.map((l, n) => (
              <span key={n}>{l}</span>
            ))}
          </h1>
          <p className="gh-lede" style={i(2)}>
            {hero.subheadline}
          </p>
          <div className="gh-ctas" style={i(3)}>
            <a href={hero.primaryCta.href} className="btn gh-btn-fill">
              {hero.primaryCta.label} <Arrow />
            </a>
            {hero.secondaryCta ? (
              <a href={hero.secondaryCta.href} className="btn gh-btn-line">
                {hero.secondaryCta.label}
              </a>
            ) : null}
          </div>
          {facts.length ? (
            <dl className="gh-facts" style={i(4)}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <NowBadge c={c} className="gh-now" />
        </div>
      </div>
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const w = words(c);
  const [first, ...rest] = c.name.split(" ");
  return (
    <footer className="gh-foot">
      <div className="gh-wrap">
        <div className="gh-foot-top">
          <p className="gh-foot-name" aria-hidden="true" style={{ ["--n" as string]: Math.max(6, c.name.length) }}>
            {rest.length ? (
              <>
                {first} <em>{rest.join(" ")}</em>
              </>
            ) : (
              <em>{first}</em>
            )}
          </p>
          {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
          <a href={bookHref(c)} className="btn gh-btn-fill">
            {w.plan} <Arrow />
          </a>
        </div>
        <div className="gh-foot-hz" aria-hidden="true" />
        <div className="gh-foot-grid">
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
        <Legal c={c} className="gh-legal" />
      </div>
    </footer>
  );
}

/** The arc of the sun over today's opening hours: the script places the sun at the current time. */
function SunArc({ c, uid }: { c: Ctx; uid: string }) {
  const w = words(c);
  return (
    <div className="gh-arc" data-arc>
      <div className="gh-arc-sky">
        <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-g`} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#dc6a2f" />
              <stop offset=".5" stopColor="#f7cf86" />
              <stop offset="1" stopColor="#dc6a2f" />
            </linearGradient>
          </defs>
          <path className="gh-arc-dash" d="M2 100 A98 98 0 0 1 198 100" />
          <path className="gh-arc-glow" d="M2 100 A98 98 0 0 1 198 100" stroke={`url(#${uid}-g)`} />
        </svg>
        <div className="gh-arm" aria-hidden="true">
          <i />
        </div>
        <div className="gh-arc-note">
          <NowBadge c={c} className="gh-now" />
          <span className="gh-now is-closed" data-closed hidden>
            {w.closed}
          </span>
        </div>
      </div>
      <div className="gh-arc-hz" aria-hidden="true" />
      <p className="gh-arc-legend" hidden>
        <span>
          {w.open}
          <br />
          <b data-from />
        </span>
        <span>
          {w.close}
          <br />
          <b data-to />
        </span>
      </p>
    </div>
  );
}

export const goldenhour: Family = {
  key: "goldenhour",
  root: "d-goldenhour",
  fonts: ["Playfair Display", "Outfit"],
  themeColor: "#140d09",
  accent: "#f0a04b",
  onAccent: "#1a0f08",
  css: "",
  extra: CSS,
  js: TODAY_JS + JS,
  cls: { wrap: "gh-wrap", eyebrow: "gh-kick", btn: "gh-btn-fill", btnAlt: "gh-btn-line", btnText: "gh-link" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    services: (s, c) => {
      const pick = pickable(c);
      const href = bookHref(c);
      const w = words(c);
      const items = s.items.map((it, n) => ({ ...it, n, p: c.photo(`art:svc${n}`) }));
      const shots = items.filter((it): it is typeof it & { p: Photo } => Boolean(it.p));
      return (
        <section className="gh-sec gh-svc" id={s.id} data-win={shots.length ? "" : undefined}>
          <div className="gh-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} />
            <div className={`gh-svc-grid${shots.length ? " has-win" : ""}`}>
              {shots.length ? (
                <div className="gh-win" aria-hidden="true">
                  <div className="gh-win-disc">
                    <div>
                      {shots.map((it, k) => (
                        <figure key={it.n} data-k={it.n} className={k === 0 ? "is-on" : undefined}>
                          <Pic p={it.p} sizes="(min-width: 1060px) 32vw, 1px" />
                        </figure>
                      ))}
                    </div>
                  </div>
                  <p className="gh-win-cap">
                    {shots.map((it, k) => (
                      <span key={it.n} data-k={it.n} className={k === 0 ? "is-on" : undefined}>
                        {it.title}
                      </span>
                    ))}
                  </p>
                </div>
              ) : null}
              <ol className="gh-rows">
                {items.map((it) => {
                  const slot = it.price ?? it.duration ?? null;
                  const extra = it.price && it.duration ? it.duration : null;
                  const can = pick.has(it.title);
                  return (
                    <li key={it.n} className={`gh-row${it.p ? " has-th" : ""}`} data-k={it.n} data-rv style={i(it.n % 4)}>
                      <span className="gh-row-n" aria-hidden="true">
                        {String(it.n + 1).padStart(2, "0")}
                      </span>
                      {it.p ? (
                        <span className="gh-row-th" aria-hidden="true">
                          <Pic p={it.p} sizes="64px" />
                        </span>
                      ) : null}
                      <div className="gh-row-main">
                        <div className="gh-row-top">
                          <h3>{it.title}</h3>
                          {slot ? (
                            <>
                              <i className="gh-lead" aria-hidden="true" />
                              <span className="gh-row-price">{slot}</span>
                            </>
                          ) : null}
                        </div>
                        {it.description ? <p>{it.description}</p> : null}
                        {extra || can ? (
                          <div className="gh-row-foot">
                            {extra ? <span>{extra}</span> : null}
                            {can ? (
                              <a href={href} className="gh-link" data-pick={it.title} aria-label={`${w.book}: ${it.title}`}>
                                {w.book} <Arrow />
                              </a>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>
      );
    },
    menu: (s, c) => {
      const cats = s.categories.filter((cat) => cat.items.length > 0);
      if (!cats.length) return null;
      return (
        <section className="gh-sec gh-menu is-umber" id={s.id}>
          <div className="gh-wrap">
            <Head kicker={cats.length > 1 ? cats.slice(0, 4).map((cat) => cat.name).join(" · ") : c.t.kick.menu} title={s.title} intro={s.intro} />
            <div className={`gh-board${cats.length === 1 ? " is-solo" : ""}`}>
              {cats.map((cat, n) => (
                <div key={n} className="gh-group" data-rv style={i(n % 2)}>
                  <h3>
                    <span>{cat.name}</span>
                    <small aria-hidden="true">{String(cat.items.length).padStart(2, "0")}</small>
                  </h3>
                  <ul>
                    {cat.items.map((d, m) => (
                      <li key={m}>
                        <div className="gh-line">
                          <span className="gh-line-n">
                            {d.name}
                            {d.tags?.[0] ? <em className="gh-tag">{d.tags[0]}</em> : null}
                          </span>
                          {d.price ? (
                            <>
                              <i className="gh-lead" aria-hidden="true" />
                              <b className="gh-line-p">{d.price}</b>
                            </>
                          ) : null}
                        </div>
                        {d.description ? <p>{d.description}</p> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {s.note ? (
              <p className="gh-note" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    team: (s, c) => {
      const b = bookingOf(c);
      const chips = b && b.kind === "appointment";
      const w = words(c);
      return (
        <section className="gh-sec gh-team-sec" id={s.id}>
          <div className="gh-wrap">
            <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} />
            <ul className={`gh-team n${Math.min(s.members.length, 4)}${s.members.some((m) => c.photo(m.image)) ? " has-pics" : ""}`}>
              {s.members.map((m, n) => {
                const p = c.photo(m.image);
                return (
                  <li key={n} className="gh-mate" data-rv style={i(n % 4)}>
                    {p ? (
                      <figure className="gh-mate-pic">
                        <Pic p={p} sizes="(min-width: 1060px) 24vw, (min-width: 600px) 46vw, 92vw" />
                      </figure>
                    ) : (
                      <div className="gh-mono" aria-hidden="true">
                        <b>{m.name.charAt(0)}</b>
                      </div>
                    )}
                    <div className="gh-mate-body">
                      {m.role ? <small>{m.role}</small> : null}
                      <h3>{m.name}</h3>
                      {m.bio ? <p>{m.bio}</p> : null}
                      {chips ? (
                        <a href={`#${b.id}`} className="gh-link" data-stylist={m.name} aria-label={`${w.plan}: ${m.name}`}>
                          {w.plan} <Arrow />
                        </a>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      );
    },
    booking: (s, c) => {
      const w = words(c);
      const team = teamOf(c);
      const appt = s.kind === "appointment";
      const options = appt || s.kind === "quote" ? bookOptions(c) : s.options;
      const hasHours = c.spec.sections.some((x) => x.type === "hours");
      return (
        <section className="gh-sec gh-book-sec is-umber" id={s.id} data-booking>
          <div className="gh-wrap gh-book-grid">
            <div className="gh-book-copy">
              <Head kicker={s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              <NowBadge c={c} className="gh-now" />
              {!hasHours ? <Hours c={c} /> : null}
              <Reach c={c} />
            </div>
            <div className="gh-card" data-rv>
              {appt ? (
                <div className="gh-ticket" data-ticket data-info={JSON.stringify(priceInfo(c))} data-empty={c.t.choose} data-with={w.with} aria-live="polite">
                  <span>{w.your}</span>
                  <p>
                    <b data-t="svc">{c.t.choose}</b>
                    <span data-t="when" />
                  </p>
                  <small data-t="info" />
                </div>
              ) : null}
              {appt && team && team.members.length > 1 ? (
                <fieldset className="gh-who">
                  <legend>{w.who}</legend>
                  <div className="gh-chips" data-chips="stylist">
                    <button type="button" aria-pressed="true" data-value="">
                      {w.any}
                    </button>
                    {team.members.map((m, n) => (
                      <button key={n} type="button" aria-pressed="false" data-value={m.name}>
                        {m.name}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              <DemoForm c={c} kind={s.kind} options={options} uid={`f-${s.id}`} />
            </div>
          </div>
        </section>
      );
    },
    hours: (s, c) => (
      <section className="gh-sec gh-hours-sec" id={s.id}>
        <div className="gh-wrap gh-hours-grid">
          <div className="gh-hours-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="gh-dial" data-rv>
            {c.spec.business.openingHours?.length ? (
              <>
                <SunArc c={c} uid={`${s.id}-arc`} />
                <Hours c={c} />
              </>
            ) : (
              <p className="gh-note">{c.t.hoursTbc}</p>
            )}
          </div>
        </div>
      </section>
    ),
    about: (s, c) => {
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="gh-sec gh-about-sec is-umber" id={s.id}>
          <div className={`gh-wrap gh-about${a ? " has-pic" : " no-pic"}`}>
            {a ? (
              <div className="gh-about-pics" data-rv>
                <figure className="gh-about-main" data-px>
                  <Pic p={a} sizes="(min-width: 1000px) 40vw, 90vw" />
                </figure>
                {b ? (
                  <figure className="gh-about-dot" data-px>
                    <div>
                      <Pic p={b} sizes="(min-width: 1000px) 18vw, 40vw" />
                    </div>
                  </figure>
                ) : null}
              </div>
            ) : null}
            <div className="gh-about-copy">
              <Head kicker={c.t.kick.about} title={s.title} />
              <p className="gh-lead-p" data-rv>
                {first}
              </p>
              {rest.map((x, n) => (
                <p key={n} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="gh-ticks" data-rv>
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
    gallery: (s, c) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p)).slice(0, 6);
      if (!pics.length) return null;
      const w = words(c);
      return (
        <section className="gh-sec gh-gallery" id={s.id} data-lb>
          <div className="gh-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            <ul className={`gh-look n${Math.min(pics.length, 6)}`}>
              {pics.map((p, n) => (
                <li key={n} data-rv style={i(n % 3)}>
                  <button type="button" className="gh-shot" data-shot aria-label={`${w.view}: ${p.alt}`}>
                    <Pic p={p} sizes="(min-width: 900px) 40vw, (min-width: 600px) 50vw, 100vw" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <dialog className="gh-lb" aria-label={s.title.replace(/\*/g, "")}>
            <figure>
              <figcaption>
                <span data-cap />
                <b data-num />
              </figcaption>
            </figure>
            <div className="gh-lb-nav">
              <button type="button" data-prev aria-label={w.prev}>
                <Back />
              </button>
              <button type="button" data-next aria-label={w.next}>
                <Arrow />
              </button>
              <button type="button" data-close aria-label={c.t.close}>
                <Cross />
              </button>
            </div>
          </dialog>
        </section>
      );
    },
    cta: (s, c) => (
      <section className="gh-sec gh-cta" id={s.id}>
        <div className="gh-cta-sun" data-px aria-hidden="true" />
        <div className="gh-wrap gh-cta-in">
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
    statement: (s) => (
      <section className="gh-sec gh-statement" id={s.id}>
        <div className="gh-wrap">
          <span className="gh-rise" data-rv aria-hidden="true" />
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="gh-kick" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    contact: (s, c) => {
      const b = c.spec.business;
      const hoursHere = !c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") && Boolean(b.openingHours?.length);
      const side = b.address || b.phone || b.email || hoursHere;
      return (
        <section className="gh-sec gh-contact-sec" id={s.id}>
          <div className="gh-wrap gh-contact">
            <div className="gh-contact-copy">
              <Head kicker={c.t.kick.contact} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {s.showForm ? <Reach c={c} /> : null}
              {s.showForm && hoursHere ? <Hours c={c} /> : null}
            </div>
            {s.showForm ? (
              <div className="gh-card" data-rv>
                <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
              </div>
            ) : side ? (
              <div className="gh-contact-side" data-rv>
                <Reach c={c} />
                {hoursHere ? <Hours c={c} /> : null}
                <p>
                  <a href={bookHref(c)} className="btn gh-btn-fill">
                    {words(c).plan} <Arrow />
                  </a>
                </p>
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    features: (s, c) => (
      <section className="gh-sec" id={s.id}>
        <div className="gh-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="z-grid">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <span className="z-ico" aria-hidden="true">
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
  },
};
