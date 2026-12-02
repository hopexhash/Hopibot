import type { ReactNode } from "react";
import { Btn, DemoForm, em, heroFacts, Hours, i, Icon, Legal, long, offerWords, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo, Initial } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Brewhaus: an original template (no portfolio demo). A specialty coffee roaster and café in
 * a modern Scandinavian key: oat-cream paper, espresso brown and a deep forest green, lots of
 * air and fine hairlines. Bricolage Grotesque is set big and expressive, heavy words next to
 * hairline-light ones in the same headline; Instrument Sans (with its narrow width for labels)
 * carries the text. Signature details: an opening told as a short scroll story, where a sticky
 * photograph changes with every step (bean → roast → cup) and story bars fill like a phone
 * story; a left-aligned bar with a floating "Order / Visit" chip that stays with you; a product
 * showcase of clean cards with tasting tags, per category in tabs; a café story set like a
 * magazine page; and the address and hours as a card that looks like a coffee-bag label, with
 * the name running round a slowly turning stamp. Made for coffee roasters, cafés, bakeries,
 * lunchrooms and tea rooms.
 */

const CSS = `
html:has(.d-brewhaus){scroll-behavior:auto}
.d-brewhaus{--cream:#f3ede3;--paper:#fbf8f2;--oat:#e8dfcf;--sand:#d8c7ad;--ink:#2a1d15;--brown:#6e4630;--dim:#695a4f;--green:#1f3b30;--green2:#2d5243;--mint:#dde4d3;--crema:#d9a86a;--crema-l:#f1dcbc;--line:rgba(42,29,21,.14);--line-g:rgba(243,237,227,.16);--pad:clamp(20px,4.2vw,72px);--disp:"Bricolage Grotesque",system-ui,sans-serif;--body:"Instrument Sans",system-ui,sans-serif;--ease:cubic-bezier(.2,.7,.1,1);--slow:cubic-bezier(.65,0,.15,1);--r:22px;--rs:14px;--z-bg2:var(--paper);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--green);--z-on-accent:var(--cream);--z-display:var(--disp);--z-display-weight:650;--z-radius:var(--r);--z-field-radius:12px;--z-ico-radius:50%;--z-sec:clamp(88px,10vw,168px);--z-h3:clamp(20px,1.6vw,25px);--z-statement:clamp(34px,4.6vw,76px);background:var(--cream);color:var(--ink);font-family:var(--body);font-size:clamp(15.5px,1.02vw,17px);font-weight:400;line-height:1.62}
.d-brewhaus ::selection{background:var(--green);color:var(--crema-l)}
.d-brewhaus [hidden]{display:none!important}
.d-brewhaus section[id]{scroll-margin-top:84px}
.d-brewhaus h1,.d-brewhaus h2,.d-brewhaus h3{font-family:var(--disp);font-weight:650;line-height:.98;letter-spacing:-.035em;overflow-wrap:break-word;text-wrap:balance}
.d-brewhaus h1 em,.d-brewhaus h2 em,.d-brewhaus h3 em{font-style:normal;font-weight:250;letter-spacing:-.045em;color:var(--brown)}
.d-brewhaus h2{font-size:clamp(40px,5.4vw,92px)}
.d-brewhaus h2.is-long{font-size:clamp(32px,3.8vw,62px);line-height:1.02}
.d-brewhaus h3{font-size:var(--z-h3);font-weight:600;letter-spacing:-.02em;line-height:1.12}
.d-brewhaus .bh-wrap{position:relative;width:min(100%,1440px);margin-inline:auto;padding-inline:var(--pad)}
.d-brewhaus .bh-label{display:inline-flex;align-items:center;gap:10px;font-family:var(--body);font-size:12.5px;font-weight:600;font-stretch:78%;letter-spacing:.14em;line-height:1.3;text-transform:uppercase;color:var(--brown)}
.d-brewhaus .bh-bean{position:relative;display:inline-block;flex:none;width:11px;height:15px;border-radius:50%;background:currentColor;transform:rotate(22deg)}
.d-brewhaus .bh-bean::after{content:"";position:absolute;left:50%;top:2px;bottom:2px;width:3px;margin-left:-1.5px;border-radius:50%;border-left:1.5px solid var(--cream);transform:skewY(-12deg)}
.d-brewhaus .bh-g .bh-bean::after,.d-brewhaus .bh-place .bh-bean::after{border-color:var(--green)}
.d-brewhaus .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 26px;border-radius:999px;font-family:var(--body);font-size:15.5px;font-weight:600;line-height:1.2;text-align:center;transition:background-color .35s var(--ease),color .35s,border-color .35s,transform .5s var(--ease)}
.d-brewhaus .btn svg{flex:none;width:18px;height:18px;transition:transform .5s var(--ease)}
.d-brewhaus .btn:hover svg{transform:translateX(4px)}
.d-brewhaus .bh-fill{background:var(--green);color:var(--cream)}
.d-brewhaus .bh-fill:hover{background:var(--ink)}
.d-brewhaus .bh-alt{border:1.5px solid var(--ink);color:var(--ink)}
.d-brewhaus .bh-alt:hover{background:var(--ink);color:var(--cream)}
.d-brewhaus .bh-text{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-weight:600;color:var(--ink);background:linear-gradient(currentColor,currentColor) no-repeat 0 calc(100% - 8px)/100% 1.5px;transition:background-size .5s var(--ease)}
.d-brewhaus .bh-text:hover{background-size:0 1.5px;background-position:100% calc(100% - 8px)}
.d-brewhaus .bh-text svg{width:17px;height:17px;transition:transform .5s var(--ease)}
.d-brewhaus .bh-text:hover svg{transform:translateX(4px)}
.d-brewhaus .bh-now{display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;line-height:1.3;color:var(--green)}
.d-brewhaus .bh-now::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px rgba(45,82,67,.16)}
.d-brewhaus .bh-now.is-closed{color:var(--brown)}
.d-brewhaus .bh-now.is-closed::before{box-shadow:0 0 0 4px rgba(110,70,48,.16)}
.d-brewhaus .bh-hdr{position:relative;z-index:40}
.d-brewhaus .bh-bar{display:flex;align-items:center;gap:clamp(24px,3.6vw,64px);min-height:88px;padding-right:clamp(240px,24vw,380px)}
.d-brewhaus .bh-logo{display:flex;align-items:center;gap:12px;min-width:0;max-width:100%;font-family:var(--disp);font-size:clamp(20px,1.7vw,24px);font-weight:700;letter-spacing:-.035em;line-height:1}
.d-brewhaus .bh-logo>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d-brewhaus .bh-mark{display:grid;flex:none;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--green);color:var(--cream);font-size:20px;font-weight:700;transition:transform .7s var(--ease)}
.d-brewhaus .bh-logo:hover .bh-mark{transform:rotate(-24deg)}
.d-brewhaus .bh-links{display:none;gap:clamp(18px,2vw,34px)}
.d-brewhaus .bh-links a{position:relative;display:inline-flex;align-items:center;min-height:44px;font-size:15px;font-weight:500;color:var(--ink)}
.d-brewhaus .bh-links a::after{content:"";position:absolute;left:0;right:0;bottom:9px;height:1.5px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
.d-brewhaus .bh-links a:hover::after{transform:scaleX(1);transform-origin:left}
@media (min-width:1100px){.d-brewhaus .bh-links{display:flex}}
.d-brewhaus .bh-chip{position:fixed;top:19px;right:var(--pad);z-index:70;display:flex;align-items:center;gap:4px;padding:5px;border:1px solid var(--line);border-radius:999px;background:rgba(251,248,242,.9);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);transition:box-shadow .5s var(--ease),background-color .4s}
.d-brewhaus.is-scrolled .bh-chip{box-shadow:0 18px 40px -22px rgba(42,29,21,.45)}
.d-brewhaus .bh-chip>a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:999px;font-size:14.5px;font-weight:600;line-height:1;white-space:nowrap;transition:background-color .3s,color .3s}
.d-brewhaus .bh-chip .bh-c1{background:var(--green);color:var(--cream)}
.d-brewhaus .bh-chip .bh-c1:hover{background:var(--ink)}
.d-brewhaus .bh-chip .bh-c2:hover{background:var(--oat)}
.d-brewhaus .bh-chip .bh-c2 .bh-now-dot{width:7px;height:7px;border-radius:50%;background:var(--green2)}
.d-brewhaus .bh-burger{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-width:44px;min-height:44px;padding:0 16px 0 14px;border:0;border-radius:999px;background:var(--oat);font-size:14.5px;font-weight:600;transition:background-color .3s}
.d-brewhaus .bh-burger:hover{background:var(--sand)}
.d-brewhaus .bh-burger i{position:relative;display:block;width:16px;height:9px}
.d-brewhaus .bh-burger i::before,.d-brewhaus .bh-burger i::after{content:"";position:absolute;left:0;right:0;height:1.6px;border-radius:2px;background:currentColor;transition:transform .5s var(--ease)}
.d-brewhaus .bh-burger i::before{top:0}
.d-brewhaus .bh-burger i::after{bottom:0}
.d-brewhaus.menu-open .bh-burger i::before{transform:translateY(3.7px) rotate(45deg)}
.d-brewhaus.menu-open .bh-burger i::after{transform:translateY(-3.7px) rotate(-45deg)}
.d-brewhaus .bh-sheet{position:fixed;inset:0;z-index:65;display:grid;grid-template-rows:1fr auto;gap:28px;padding:110px var(--pad) calc(90px + env(safe-area-inset-bottom));overflow-y:auto;background:var(--green);color:var(--cream);clip-path:inset(0 0 100% 0);visibility:hidden;transition:clip-path .8s var(--slow),visibility 0s .8s}
.d-brewhaus .bh-sheet.is-open{clip-path:inset(0);visibility:visible;transition:clip-path .8s var(--slow)}
.d-brewhaus .bh-sheet nav{display:grid;align-content:center;gap:2px;width:min(100%,1100px)}
.d-brewhaus .bh-sheet nav a{display:grid;grid-template-columns:52px minmax(0,1fr);align-items:baseline;min-height:60px;padding:6px 0;border-bottom:1px solid var(--line-g);font-family:var(--disp);font-size:clamp(34px,6.4vw,76px);font-weight:600;letter-spacing:-.04em;line-height:1.05;opacity:0;transform:translateY(30px);transition:opacity .5s,transform .8s var(--ease),color .3s}
.d-brewhaus .bh-sheet nav a small{font-family:var(--body);font-size:12.5px;font-weight:600;font-stretch:78%;letter-spacing:.14em;color:var(--crema)}
.d-brewhaus .bh-sheet nav a:hover{color:var(--crema-l)}
.d-brewhaus .bh-sheet.is-open nav a{opacity:1;transform:none;transition-delay:calc(.25s + var(--i,0) * 70ms)}
.d-brewhaus .bh-sheet-foot{display:flex;flex-wrap:wrap;gap:12px 32px;padding-top:22px;border-top:1px solid var(--line-g);font-size:15px;color:rgba(243,237,227,.8)}
.d-brewhaus .bh-sheet-foot a{display:inline-flex;align-items:center;min-height:44px;color:var(--cream);text-decoration:underline;text-underline-offset:5px;text-decoration-color:var(--crema)}
.d-brewhaus .bh-sheet .bh-now{color:var(--crema-l)}
.d-brewhaus .bh-sheet .bh-now::before{box-shadow:0 0 0 4px rgba(217,168,106,.2)}
.d-brewhaus .bh-hero{position:relative;padding-bottom:clamp(40px,6vw,96px)}
.d-brewhaus .bh-story{display:grid;gap:0 clamp(32px,5vw,96px);grid-template-columns:minmax(0,1fr)}
.d-brewhaus .bh-step{position:relative;display:grid;align-content:center;gap:clamp(18px,2vw,26px);transition:opacity .7s var(--ease)}
.d-brewhaus .bh-step.is-intro{align-content:start;padding-top:clamp(20px,4vh,56px)}
.d-brewhaus .bh-hero-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px}
.d-brewhaus .bh-hero h1{max-width:11ch;font-size:clamp(54px,7.6vw,138px);font-weight:700;line-height:.9;letter-spacing:-.05em}
.d-brewhaus .bh-hero h1.is-m{max-width:13ch;font-size:clamp(46px,6vw,104px)}
.d-brewhaus .bh-hero h1.is-s{max-width:16ch;font-size:clamp(38px,4.6vw,78px);line-height:.96}
.d-brewhaus .bh-hero h1 em{font-weight:200}
.d-brewhaus .bh-w{display:inline-block;opacity:0;transform:translateY(.35em);animation:bh-up 1s var(--ease) forwards;animation-delay:calc(.1s + var(--i,0) * 70ms)}
.d-brewhaus .bh-lede{max-width:44ch;font-size:clamp(17px,1.3vw,20px);line-height:1.55;color:var(--dim);animation:bh-fade 1s var(--ease) .55s both}
.d-brewhaus .bh-ctas{display:flex;flex-wrap:wrap;gap:12px;animation:bh-fade 1s var(--ease) .7s both}
.d-brewhaus .bh-words{display:grid;gap:0}
.d-brewhaus .bh-words a{display:flex;align-items:baseline;gap:16px;width:max-content;max-width:100%;font-family:var(--disp);font-size:clamp(40px,5vw,84px);font-weight:650;letter-spacing:-.045em;line-height:1.02;color:var(--ink);transition:color .4s,transform .6s var(--ease)}
.d-brewhaus .bh-words li:nth-child(even) a{font-weight:220;color:var(--brown)}
.d-brewhaus .bh-words a small{font-family:var(--body);font-size:13px;font-weight:600;font-stretch:78%;letter-spacing:.12em;color:var(--dim);transform:translateY(-1.6em)}
.d-brewhaus .bh-words a:hover{color:var(--green);transform:translateX(10px)}
.d-brewhaus .bh-big{max-width:12ch;font-family:var(--disp);font-size:clamp(44px,5.4vw,92px);font-weight:650;letter-spacing:-.045em;line-height:.98}
.d-brewhaus .bh-facts{display:grid;gap:0;max-width:440px;border-top:1px solid var(--line)}
.d-brewhaus .bh-facts>div{display:grid;grid-template-columns:110px minmax(0,1fr);gap:16px;padding:14px 0;border-bottom:1px solid var(--line)}
.d-brewhaus .bh-facts dt{font-size:12.5px;font-weight:600;font-stretch:78%;letter-spacing:.14em;text-transform:uppercase;color:var(--brown);padding-top:3px}
.d-brewhaus .bh-facts dd{margin:0;font-weight:500}
.d-brewhaus .bh-facts a{text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--sand)}
.d-brewhaus .bh-stage{position:relative;min-width:0}
.d-brewhaus .bh-frame{position:relative;overflow:hidden;border-radius:var(--r);background:var(--green);isolation:isolate}
.d-brewhaus .bh-shot{position:absolute;inset:0;margin:0;opacity:0;clip-path:inset(100% 0 0 0);transition:clip-path 1.1s var(--slow),opacity 0s 1.1s}
.d-brewhaus .bh-shot img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 2.2s var(--ease)}
.d-brewhaus .bh-shot.is-on{z-index:1;opacity:1;clip-path:inset(0);transition:clip-path 1.1s var(--slow),opacity 0s}
.d-brewhaus .bh-shot.is-on img{transform:scale(1)}
.d-brewhaus .bh-shot.is-past{opacity:1;clip-path:inset(0);transition:none}
.d-brewhaus .bh-shot.z1 img{object-position:30% 50%}
.d-brewhaus .bh-shot.z1.is-on img{transform:scale(1.14)}
.d-brewhaus .bh-shot.z2 img{object-position:70% 40%}
.d-brewhaus .bh-shot.z2.is-on img{transform:scale(1.28)}
.d-brewhaus .bh-frame::after{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,rgba(20,14,10,.38),rgba(20,14,10,0) 22%,rgba(20,14,10,0) 70%,rgba(20,14,10,.42));pointer-events:none}
.d-brewhaus .bh-frame:has(.bh-type)::after{display:none}.d-brewhaus .bh-bars{position:absolute;left:18px;right:18px;top:18px;z-index:3;display:flex;gap:6px}
.d-brewhaus .bh-bars span{position:relative;flex:1;height:3px;overflow:hidden;border-radius:3px;background:rgba(251,248,242,.32)}
.d-brewhaus .bh-bars span::after{content:"";position:absolute;inset:0;background:var(--paper);transform:scaleX(0);transform-origin:left;transition:transform .9s var(--ease)}
.d-brewhaus .bh-bars span.is-on::after,.d-brewhaus .bh-bars span.is-past::after{transform:none}
.d-brewhaus .bh-count{position:absolute;left:20px;top:34px;z-index:3;display:flex;align-items:baseline;gap:6px;font-family:var(--disp);font-size:15px;font-weight:600;letter-spacing:-.01em;color:var(--paper)}
.d-brewhaus .bh-count b{display:inline-block;min-width:1.4em;font-size:34px;font-weight:700;letter-spacing:-.04em;line-height:1}
.d-brewhaus .bh-type{position:absolute;inset:0;display:grid;place-items:center;color:var(--cream)}
.d-brewhaus .bh-type b{position:absolute;font-family:var(--disp);font-size:clamp(160px,24vw,380px);font-weight:200;letter-spacing:-.07em;line-height:1;opacity:0;transform:translateY(12%);transition:opacity .8s var(--ease),transform 1s var(--ease)}
.d-brewhaus .bh-type b.is-on{opacity:1;transform:none;font-weight:700}
.d-brewhaus .bh-type b:nth-child(2).is-on{font-weight:300}
.d-brewhaus .bh-type b:nth-child(3).is-on{font-weight:500}
.d-brewhaus .bh-type i{font-style:normal}.d-brewhaus .bh-type span{position:absolute;left:22px;right:22px;bottom:20px;display:flex;justify-content:space-between;gap:12px;font-size:12.5px;font-weight:600;font-stretch:78%;letter-spacing:.14em;text-transform:uppercase;color:var(--crema)}
.d-brewhaus .bh-type .fam-emblem{width:42%;height:42%;margin:0;opacity:.9}
@media (min-width:960px){
.d-brewhaus .bh-story{grid-template-columns:minmax(0,1fr) minmax(0,1.04fr)}
.d-brewhaus .bh-steps{grid-column:1;grid-row:1}
.d-brewhaus .bh-stage{grid-column:2;grid-row:1}
.d-brewhaus .bh-frame{position:sticky;top:96px;height:calc(100svh - 120px);min-height:520px;max-height:960px}
.d-brewhaus .bh-step{min-height:calc(100svh - 120px);padding-block:40px}
.d-brewhaus .bh-step.is-intro{min-height:calc(100svh - 112px);align-content:center;padding:0 0 6vh}
.demo-js .d-brewhaus .bh-multi .bh-step:not(.is-on){opacity:.22}
.d-brewhaus .is-single .bh-frame{position:relative;top:0}
}
@media (max-width:959px){
.d-brewhaus .bh-hero{padding-bottom:24px}
.d-brewhaus .bh-steps{display:contents}
.d-brewhaus .bh-step,.d-brewhaus .bh-stage{grid-column:1}.d-brewhaus .bh-step.is-intro{grid-row:1;padding:8px 0 36px}
.d-brewhaus .bh-stage{grid-row:2/span 9;z-index:2;align-self:stretch;margin-inline:calc(-1 * var(--pad))}
.d-brewhaus .bh-frame{position:sticky;top:0;height:min(58svh,560px);border-radius:0}
.d-brewhaus .is-single .bh-frame{position:relative;margin-inline:var(--pad);border-radius:var(--r);height:auto;aspect-ratio:4/5}
.d-brewhaus .bh-step[data-step="1"]{grid-row:2}
.d-brewhaus .bh-step[data-step="2"]{grid-row:3}
.d-brewhaus .bh-step:not(.is-intro){z-index:1;align-content:start;min-height:calc(min(58svh,560px) + 62svh);padding:calc(min(58svh,560px) + 36px) 0 40px}
.d-brewhaus .bh-step:not(.is-intro):last-child{min-height:0;padding-bottom:12px}.d-brewhaus .bh-words a{font-size:clamp(36px,10.4vw,60px)}
.d-brewhaus .bh-big{font-size:clamp(40px,11vw,64px)}
}
.d-brewhaus .bh-sec{position:relative;padding-block:var(--z-sec)}
.d-brewhaus .bh-sec.is-oat{background:var(--oat);--z-bg2:var(--paper)}
.d-brewhaus .bh-sec.is-paper{background:var(--paper);--z-bg2:var(--cream)}
.d-brewhaus .bh-g{--ink:#f3ede3;--dim:rgba(243,237,227,.74);--line:rgba(243,237,227,.16);--brown:var(--crema);--z-bg2:var(--green2);--z-ink:#f3ede3;--z-dim:rgba(243,237,227,.74);--z-line:rgba(243,237,227,.16);--z-accent:var(--crema);--z-on-accent:var(--green);background:var(--green);color:var(--ink)}
.d-brewhaus .bh-g h2 em,.d-brewhaus .bh-g h3 em{color:var(--crema)}
.d-brewhaus .bh-g .bh-fill{background:var(--crema);color:var(--green)}
.d-brewhaus .bh-g .bh-fill:hover{background:var(--paper)}
.d-brewhaus .bh-g .bh-alt{border-color:var(--cream);color:var(--cream)}
.d-brewhaus .bh-g .bh-alt:hover{background:var(--cream);color:var(--green)}
.d-brewhaus .bh-g .bh-text{color:var(--cream)}
.d-brewhaus .bh-head{display:grid;gap:20px;justify-items:start;max-width:64ch;margin-bottom:clamp(40px,5vw,80px)}
.d-brewhaus .bh-head h2{max-width:16ch}
.d-brewhaus .bh-head h2.is-long{max-width:24ch}
.d-brewhaus .bh-head>p:not(.bh-label){max-width:52ch;font-size:clamp(16.5px,1.15vw,18.5px);color:var(--dim)}
.d-brewhaus .bh-head.is-row{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:28px 48px;max-width:none}
.d-brewhaus .bh-head.is-row>div:first-child{display:grid;gap:20px;justify-items:start;max-width:64ch}
.d-brewhaus .bh-head.is-row>div:first-child>p:not(.bh-label){max-width:52ch;font-size:clamp(16.5px,1.15vw,18.5px);color:var(--dim)}
.d-brewhaus .bh-head.is-center{justify-items:center;margin-inline:auto;text-align:center}
.d-brewhaus .bh-head.is-center h2{max-width:18ch}
.demo-js .d-brewhaus [data-rv]{transform:translateY(22px);transition:opacity 1s var(--ease),transform 1.1s var(--ease);transition-delay:calc(var(--i,0) * 80ms)}
.demo-js .d-brewhaus [data-rv].in{transform:none}
.demo-js .d-brewhaus .bh-pic[data-rv]{opacity:1;transform:none;clip-path:inset(12% 0 0 0 round var(--rs));transition:clip-path 1.4s var(--slow)}
.demo-js .d-brewhaus .bh-pic[data-rv] img{transform:scale(1.12);transition:transform 1.8s var(--ease)}
.demo-js .d-brewhaus .bh-pic[data-rv].in{clip-path:inset(0 0 0 0 round var(--rs))}
.demo-js .d-brewhaus .bh-pic[data-rv].in img{transform:none}
.d-brewhaus .bh-pic{position:relative;overflow:hidden;border-radius:var(--rs);background:var(--oat)}
.d-brewhaus .bh-pic img{width:100%;height:100%;object-fit:cover}
.d-brewhaus .bh-tabs{flex:none;max-width:100%;display:flex;flex-wrap:wrap;gap:6px;padding:5px;border:1px solid var(--line);border-radius:999px;background:var(--paper)}
.d-brewhaus .bh-tabs button{display:inline-flex;align-items:center;gap:10px;min-height:46px;padding:0 20px;border:0;border-radius:999px;background:none;font-size:15px;font-weight:600;color:var(--ink);transition:background-color .35s var(--ease),color .35s}
.d-brewhaus .bh-tabs button sup{font-family:var(--disp);font-size:12px;font-weight:600;line-height:1;color:var(--brown);transition:color .35s}
.d-brewhaus .bh-tabs button:hover{background:var(--oat)}
.d-brewhaus .bh-tabs button[aria-selected="true"]{background:var(--green);color:var(--cream)}
.d-brewhaus .bh-tabs button[aria-selected="true"] sup{color:var(--crema)}
.d-brewhaus .bh-panel{display:grid;gap:clamp(18px,2vw,28px);animation:bh-fade .7s var(--ease)}
.d-brewhaus .bh-panel.has-pic{align-items:start}
@media (min-width:1000px){.d-brewhaus .bh-panel.has-pic{grid-template-columns:minmax(0,.82fr) minmax(0,1.6fr)}.d-brewhaus .bh-panel.has-pic>.bh-pic{position:sticky;top:110px;aspect-ratio:4/5}}
.d-brewhaus .bh-panel>.bh-pic{aspect-ratio:16/10}
.d-brewhaus .bh-panel>.bh-pic figcaption{position:absolute;left:14px;bottom:14px;padding:8px 14px;border-radius:999px;background:rgba(251,248,242,.92);font-size:13px;font-weight:600;color:var(--ink)}
.d-brewhaus .bh-cards{display:grid;gap:clamp(12px,1.4vw,20px);grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))}
.d-brewhaus .has-pic .bh-cards{grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
.d-brewhaus .bh-card{position:relative;display:grid;grid-template-rows:auto auto 1fr auto;gap:12px;height:100%;padding:clamp(22px,2vw,30px);border:1px solid var(--line);border-radius:var(--r);background:var(--paper);transition:border-color .4s,transform .6s var(--ease),box-shadow .6s var(--ease)}
.d-brewhaus .bh-card:hover{border-color:rgba(31,59,48,.45);transform:translateY(-4px);box-shadow:0 26px 46px -34px rgba(42,29,21,.5)}
.d-brewhaus .bh-card-top{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:12px;font-weight:600;font-stretch:78%;letter-spacing:.14em;text-transform:uppercase;color:var(--brown)}
.d-brewhaus .bh-card h3{font-size:clamp(23px,1.9vw,30px);font-weight:650;letter-spacing:-.035em;line-height:1.02}
.d-brewhaus .bh-card p{font-size:15px;line-height:1.55;color:var(--dim)}
.d-brewhaus .bh-notes{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.d-brewhaus .bh-notes li{padding:5px 11px;border-radius:999px;background:var(--mint);font-size:13px;font-weight:500;line-height:1.3;color:var(--green)}
.d-brewhaus .bh-notes li:nth-child(2){background:var(--crema-l);color:var(--brown)}
.d-brewhaus .bh-notes li:nth-child(3){background:var(--oat);color:var(--ink)}
.d-brewhaus .bh-card footer{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px;padding-top:16px;border-top:1px solid var(--line)}
.d-brewhaus .bh-card footer b{font-family:var(--disp);font-size:24px;font-weight:600;letter-spacing:-.03em;white-space:nowrap}
.d-brewhaus .bh-add{display:grid;flex:none;place-items:center;width:44px;height:44px;margin-left:auto;border:1.5px solid var(--ink);border-radius:50%;color:var(--ink);transition:background-color .35s,color .35s,transform .6s var(--ease)}
.d-brewhaus .bh-add svg{width:18px;height:18px}
.d-brewhaus .bh-add:hover{background:var(--green);border-color:var(--green);color:var(--cream);transform:rotate(90deg)}
.d-brewhaus .bh-note{max-width:72ch;margin-top:clamp(28px,3vw,44px);font-size:14px;color:var(--dim)}
.d-brewhaus .bh-about{display:grid;gap:clamp(40px,6vw,110px);align-items:start}
@media (min-width:980px){.d-brewhaus .bh-about{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}.d-brewhaus .bh-about-pics{position:sticky;top:100px}}
.d-brewhaus .bh-about-pics{position:relative;padding:0 18% 14% 0}
.d-brewhaus .bh-about-pics .bh-pic:first-child{aspect-ratio:4/5}
.d-brewhaus .bh-about-pics .bh-pic+.bh-pic{position:absolute;right:0;bottom:0;width:46%;aspect-ratio:1;border:8px solid var(--cream)}
.d-brewhaus .bh-about-copy{display:grid;gap:26px;align-content:start}
.d-brewhaus .bh-about-copy .bh-head{margin-bottom:8px}
.d-brewhaus .bh-lead{max-width:30ch;font-family:var(--disp);font-size:clamp(24px,2.3vw,36px);font-weight:300;letter-spacing:-.025em;line-height:1.22;color:var(--ink)}
.d-brewhaus .bh-cols{display:grid;gap:18px 40px;color:var(--dim)}
@media (min-width:700px){.d-brewhaus .bh-cols.is-two{grid-template-columns:repeat(2,minmax(0,1fr))}}
.d-brewhaus .bh-hl{display:grid;border-top:1px solid var(--line);margin-top:6px}
.d-brewhaus .bh-hl li{display:grid;grid-template-columns:48px minmax(0,1fr);align-items:baseline;gap:12px;padding:16px 0;border-bottom:1px solid var(--line);font-family:var(--disp);font-size:clamp(19px,1.5vw,23px);font-weight:500;letter-spacing:-.02em;line-height:1.25}
.d-brewhaus .bh-hl small{font-family:var(--body);font-size:12px;font-weight:600;font-stretch:78%;letter-spacing:.14em;color:var(--brown)}
.d-brewhaus .bh-about.is-solo{grid-template-columns:minmax(0,1fr)}
.d-brewhaus .bh-about.is-solo .bh-lead{max-width:34ch;font-size:clamp(28px,3vw,46px)}
.d-brewhaus .bh-statement h2{max-width:20ch;font-size:clamp(38px,5.6vw,98px);font-weight:300;line-height:1;letter-spacing:-.05em;transition:font-weight 1.6s var(--ease),opacity 1s var(--ease),transform 1.1s var(--ease)}
.d-brewhaus .bh-statement h2.in{font-weight:600}
.d-brewhaus .bh-statement h2 em{font-weight:200}
.d-brewhaus .bh-statement .bh-wrap{display:grid;gap:30px;justify-items:start}
.d-brewhaus .bh-statement .bh-rule{display:block;width:100%;height:1px;background:var(--line)}
.d-brewhaus .bh-visit{display:grid;gap:clamp(36px,4vw,64px)}
.d-brewhaus .bh-place{position:relative;display:grid;overflow:hidden;border-radius:clamp(24px,2.6vw,36px);background:var(--green);color:var(--cream);--ink:#f3ede3;--dim:rgba(243,237,227,.76);--line:rgba(243,237,227,.18);--brown:var(--crema);--z-line:rgba(243,237,227,.18);--z-dim:rgba(243,237,227,.76);--z-ink:#f3ede3}
.d-brewhaus .bh-place{grid-template-columns:minmax(0,1fr)}.d-brewhaus .bh-place .bh-fill{background:var(--crema);color:var(--green)}.d-brewhaus .bh-place .bh-fill:hover{background:var(--paper)}.d-brewhaus .bh-addr span{overflow-wrap:anywhere}.d-brewhaus .bh-place::before{content:"";position:absolute;inset:12px;z-index:2;border:1px solid rgba(243,237,227,.22);border-radius:clamp(16px,1.8vw,26px);pointer-events:none}
.d-brewhaus .bh-place-main{position:relative;display:grid;gap:24px;align-content:start;padding:clamp(36px,4.4vw,72px)}
.d-brewhaus .bh-place-main h2{max-width:12ch;font-size:clamp(40px,4.4vw,76px);color:var(--cream)}.d-brewhaus .bh-place.has-pic .bh-place-main h2{font-size:clamp(36px,3.5vw,60px)}.d-brewhaus .bh-place-main h2.is-long{font-size:clamp(30px,2.8vw,46px)}
.d-brewhaus .bh-place-main h2 em{color:var(--crema)}
.d-brewhaus .bh-place-main>p{max-width:46ch;color:var(--dim)}
.d-brewhaus .bh-place-hours{position:relative;display:grid;gap:18px;align-content:start;padding:clamp(28px,4vw,72px) clamp(36px,4.4vw,72px)}
.d-brewhaus .bh-place-hours .bh-label{color:var(--crema)}
.d-brewhaus .bh-place .z-hours{border-top:1px solid var(--line)}
.d-brewhaus .bh-place .z-hours div{align-items:center;gap:16px;padding:15px 14px;margin-inline:-14px;border-bottom:1px solid var(--line);border-radius:12px;font-size:16px}
.d-brewhaus .bh-place .z-hours dt{font-weight:500}
.d-brewhaus .bh-place .z-hours dd{color:var(--dim);font-variant-numeric:tabular-nums}
.d-brewhaus .z-hours div.is-today{border-bottom-color:transparent;background:var(--crema);color:var(--green)}
.d-brewhaus .z-hours div.is-today dd{color:var(--green)}
.d-brewhaus .z-hours div.is-today dt::after{content:" ·";color:currentColor}
.d-brewhaus .bh-addr{display:grid;gap:4px;font-style:normal;font-size:17px}
.d-brewhaus .bh-addr a{display:inline-flex;align-items:center;min-height:36px;width:max-content;max-width:100%;text-decoration:underline;text-underline-offset:5px;text-decoration-color:rgba(217,168,106,.7)}
.d-brewhaus .bh-addr a:hover{text-decoration-color:var(--crema)}
.d-brewhaus .bh-place-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px}
.d-brewhaus .bh-place .bh-now{color:var(--crema-l)}
.d-brewhaus .bh-place .bh-now::before{box-shadow:0 0 0 4px rgba(217,168,106,.22)}
.d-brewhaus .bh-place-pic{position:relative;min-height:280px;margin:0}
.d-brewhaus .bh-place-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.d-brewhaus .bh-stamp{position:absolute;right:clamp(26px,3vw,48px);top:clamp(26px,3vw,48px);z-index:3;width:clamp(104px,9vw,132px);aspect-ratio:1;padding:6px;border-radius:50%;background:var(--green);color:var(--crema)}
.d-brewhaus .bh-stamp svg{width:100%;height:100%;overflow:visible;animation:bh-spin 40s linear infinite}
.d-brewhaus .bh-stamp text{font-family:var(--body);font-size:9.6px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;fill:currentColor}
.d-brewhaus .bh-stamp i{position:absolute;inset:34%;display:grid;place-items:center;border-radius:50%;background:var(--crema);color:var(--green);font-family:var(--disp);font-size:clamp(20px,2vw,28px);font-style:normal;font-weight:700}
.d-brewhaus .bh-stamp .fam-emblem.in-box{width:62%;height:62%}
@media (min-width:980px){.d-brewhaus .bh-place{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)}.d-brewhaus .bh-place.has-pic{grid-template-columns:minmax(0,1fr) minmax(0,.9fr) minmax(0,.8fr)}.d-brewhaus .bh-place.has-pic .bh-place-pic{order:3}.d-brewhaus .bh-place-hours{padding-top:clamp(36px,4.4vw,72px);border-left:1px solid var(--line)}}
@media (max-width:979px){.d-brewhaus .bh-place-hours{padding-top:0}.d-brewhaus .bh-place-pic{aspect-ratio:16/10}.d-brewhaus .bh-place-main{padding-right:clamp(130px,30vw,170px)}}
@media (max-width:560px){.d-brewhaus .bh-place-main{padding-right:clamp(28px,6vw,40px);padding-top:150px}.d-brewhaus .bh-stamp{left:28px;right:auto;top:30px;width:96px}}
.d-brewhaus .bh-strip-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:24px}
.d-brewhaus .bh-arrows{display:flex;gap:8px}
.d-brewhaus .bh-arrows button{display:grid;place-items:center;width:52px;height:52px;border:1.5px solid var(--ink);border-radius:50%;background:none;transition:background-color .3s,color .3s}
.d-brewhaus .bh-arrows button:hover{background:var(--ink);color:var(--cream)}
.d-brewhaus .bh-arrows svg{width:20px;height:20px}
.d-brewhaus .bh-arrows button:first-child svg{transform:scaleX(-1)}
.d-brewhaus .bh-strip{display:flex;gap:clamp(10px,1.2vw,18px);margin-top:clamp(36px,4vw,64px);padding:0 var(--pad) 8px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);scrollbar-width:none;overscroll-behavior-x:contain}
.d-brewhaus .bh-strip::-webkit-scrollbar{display:none}
.d-brewhaus .bh-strip li{flex:none;width:auto;height:clamp(320px,38vw,560px);aspect-ratio:4/5;scroll-snap-align:start}
.d-brewhaus .bh-strip li:nth-child(3n+2){aspect-ratio:5/4}
.d-brewhaus .bh-strip li:nth-child(3n){aspect-ratio:1}
.d-brewhaus .bh-strip .bh-pic{height:100%}
.d-brewhaus .bh-strip .bh-pic img{transition:transform 1.4s var(--ease)}
.d-brewhaus .bh-strip li:hover .bh-pic img{transform:scale(1.04)}
@media (min-width:1440px){.d-brewhaus .bh-strip{padding-inline:calc((100vw - 1440px)/2 + var(--pad))}}
.d-brewhaus .bh-feats{display:grid;gap:0 clamp(24px,3vw,56px);grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}
.d-brewhaus .bh-feats li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 20px;align-content:start;padding:28px 0 34px;border-top:1px solid var(--line)}
.d-brewhaus .bh-feats .bh-ico{grid-row:span 2;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--oat);color:var(--green);transition:transform .7s var(--ease),background-color .4s}
.d-brewhaus .bh-feats li:hover .bh-ico{transform:rotate(-14deg);background:var(--crema-l)}
.d-brewhaus .bh-feats .bh-ico svg{width:22px;height:22px}
.d-brewhaus .bh-feats p{color:var(--dim)}
.d-brewhaus .is-oat .bh-feats .bh-ico{background:var(--paper)}
.d-brewhaus .bh-steps-row{display:grid;gap:0;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));counter-reset:st}
.d-brewhaus .bh-steps-row li{position:relative;display:grid;gap:12px;align-content:start;padding:0 clamp(16px,2vw,32px) 28px 0}
.d-brewhaus .bh-steps-row b{display:block;font-family:var(--disp);font-size:clamp(64px,7vw,120px);font-weight:200;letter-spacing:-.06em;line-height:.9;color:var(--brown);transition:font-weight .8s var(--ease)}
.d-brewhaus .bh-steps-row li:hover b{font-weight:700}
.d-brewhaus .bh-steps-row li::before{content:"";display:block;height:1px;margin-bottom:22px;background:var(--line)}
.d-brewhaus .bh-steps-row li::after{content:"";position:absolute;left:0;top:-4px;width:9px;height:9px;border-radius:50%;background:var(--green)}
.d-brewhaus .bh-steps-row p{color:var(--dim)}
.d-brewhaus .bh-faq{display:grid;gap:clamp(32px,5vw,96px);align-items:start}
@media (min-width:980px){.d-brewhaus .bh-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}.d-brewhaus .bh-faq .bh-head{position:sticky;top:110px}}
.d-brewhaus .bh-acc{border-top:1px solid var(--line)}
.d-brewhaus .bh-acc details{border-bottom:1px solid var(--line)}
.d-brewhaus .bh-acc summary{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:64px;padding:22px 0;font-family:var(--disp);font-size:clamp(19px,1.6vw,24px);font-weight:550;letter-spacing:-.02em;line-height:1.25;cursor:pointer;list-style:none;transition:color .3s}
.d-brewhaus .bh-acc summary::-webkit-details-marker{display:none}
.d-brewhaus .bh-acc summary:hover{color:var(--green)}
.d-brewhaus .bh-acc summary i{position:relative;display:grid;flex:none;place-items:center;width:40px;height:40px;border:1.5px solid currentColor;border-radius:50%;transition:transform .5s var(--ease),background-color .3s,color .3s}
.d-brewhaus .bh-acc summary i::before,.d-brewhaus .bh-acc summary i::after{content:"";position:absolute;width:13px;height:1.6px;background:currentColor}
.d-brewhaus .bh-acc summary i::after{transform:rotate(90deg);transition:transform .5s var(--ease)}
.d-brewhaus .bh-acc details[open] summary i{background:var(--green);border-color:var(--green);color:var(--cream)}
.d-brewhaus .bh-acc details[open] summary i::after{transform:none}
.d-brewhaus .bh-acc details>p{max-width:64ch;padding:0 64px 26px 0;color:var(--dim);animation:bh-fade .6s var(--ease)}
.d-brewhaus .bh-book{display:grid;gap:clamp(36px,5vw,96px);align-items:start}
@media (min-width:980px){.d-brewhaus .bh-book{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}
.d-brewhaus .bh-book.is-solo{grid-template-columns:minmax(0,1fr)}
.d-brewhaus .bh-book-copy{display:grid;gap:22px;align-content:start;justify-items:start}
.d-brewhaus .bh-book-copy .bh-head{margin-bottom:0}
.d-brewhaus .bh-book-copy>p{max-width:50ch;color:var(--dim)}
.d-brewhaus .bh-formcard{padding:clamp(24px,3.4vw,52px);border-radius:var(--r);background:var(--paper);box-shadow:0 40px 80px -60px rgba(42,29,21,.5)}
.d-brewhaus .z-field label,.d-brewhaus .z-chipset legend{font-size:12.5px;font-weight:600;font-stretch:78%;letter-spacing:.14em;color:var(--brown)}
.d-brewhaus .z-field input,.d-brewhaus .z-field select,.d-brewhaus .z-field textarea{border:1px solid var(--line);border-radius:12px;background:var(--cream);transition:border-color .3s,background-color .3s,box-shadow .3s}
.d-brewhaus .z-field input:hover,.d-brewhaus .z-field select:hover,.d-brewhaus .z-field textarea:hover{border-color:rgba(42,29,21,.32)}
.d-brewhaus .z-field input:focus,.d-brewhaus .z-field select:focus,.d-brewhaus .z-field textarea:focus{border-color:var(--green);background:var(--paper);box-shadow:0 0 0 4px rgba(31,59,48,.12);outline:none}
.d-brewhaus .z-field select{background-image:linear-gradient(45deg,transparent 50%,var(--ink) 50%),linear-gradient(135deg,var(--ink) 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat}
.d-brewhaus .z-form .btn{min-height:58px}
.d-brewhaus .form-status{border:0;border-radius:12px;background:var(--mint);color:var(--green)}
.d-brewhaus .z-chips button{border-radius:999px}
.d-brewhaus .z-reach{color:var(--dim)}
.d-brewhaus .z-reach a{font-weight:600;text-decoration:underline;text-underline-offset:5px;text-decoration-color:var(--sand)}
.d-brewhaus .z-reach .z-route{color:var(--green)}
.d-brewhaus .bh-g .z-reach .z-route{color:var(--crema)}
.d-brewhaus .bh-cta{padding-block:clamp(24px,3vw,48px)}
.d-brewhaus .bh-cta-in{position:relative;display:grid;gap:26px;justify-items:start;overflow:hidden;padding:clamp(40px,7vw,120px) clamp(28px,6vw,110px);border-radius:clamp(24px,2.6vw,36px)}
.d-brewhaus .bh-cta-in h2{max-width:14ch;font-size:clamp(44px,6.6vw,118px);letter-spacing:-.05em}
.d-brewhaus .bh-cta-in>p{max-width:46ch;font-size:clamp(16.5px,1.2vw,19px);color:var(--dim)}
.d-brewhaus .bh-cta-in .bh-ring{position:absolute;right:-6%;top:50%;width:clamp(240px,34vw,520px);aspect-ratio:1;border:1px solid var(--line);border-radius:50%;transform:translateY(-50%)}
.d-brewhaus .bh-cta-in .bh-ring::before,.d-brewhaus .bh-cta-in .bh-ring::after{content:"";position:absolute;inset:14%;border:1px solid var(--line);border-radius:50%}
.d-brewhaus .bh-cta-in .bh-ring::after{inset:30%}
.d-brewhaus .bh-show{position:relative;display:grid;align-items:end;min-height:min(86svh,820px);overflow:hidden;margin-inline:clamp(0px,1.4vw,20px);border-radius:clamp(0px,2.4vw,36px);color:var(--cream)}
.d-brewhaus .bh-show>.bh-show-media{position:absolute;inset:-8% 0;margin:0}
.d-brewhaus .bh-show>.bh-show-media img{width:100%;height:100%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-brewhaus .bh-show::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,14,10,0) 40%,rgba(20,14,10,.5))}
.d-brewhaus .bh-show-card{position:relative;z-index:1;display:grid;gap:18px;justify-items:start;width:min(100% - 2 * var(--pad),560px);margin:0 0 clamp(20px,3vw,48px) clamp(20px,3vw,48px);padding:clamp(26px,3vw,44px);border-radius:var(--r);background:var(--paper);color:var(--ink)}
.d-brewhaus .bh-show-card h2{font-size:clamp(34px,3.6vw,58px)}
.d-brewhaus .bh-show-card p{color:var(--dim)}
.d-brewhaus .bh-show.no-pic{min-height:0;background:var(--green)}
.d-brewhaus .bh-show.no-pic::after{display:none}
.d-brewhaus .bh-show.no-pic .bh-show-card{margin-top:clamp(20px,3vw,48px)}
.d-brewhaus .bh-chans{display:grid;gap:clamp(12px,1.4vw,20px);grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.d-brewhaus .bh-chan{display:grid;gap:14px;align-content:start;height:100%;padding:clamp(24px,2.4vw,34px);border:1px solid var(--line);border-radius:var(--r);background:var(--paper);transition:border-color .4s,transform .6s var(--ease)}
.d-brewhaus .bh-chan:hover{border-color:var(--green);transform:translateY(-4px)}
.d-brewhaus .bh-chan .bh-ico{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--green);color:var(--cream)}
.d-brewhaus .bh-chan .bh-ico svg{width:22px;height:22px}
.d-brewhaus .bh-chan p{color:var(--dim)}
.d-brewhaus .bh-chan span:last-child{display:inline-flex;align-items:center;gap:8px;margin-top:6px;font-weight:600;color:var(--green)}
.d-brewhaus .bh-chan span:last-child svg{width:16px;height:16px}
.d-brewhaus .z-head{gap:20px}
.d-brewhaus .z-head>.bh-label{margin:0}
.d-brewhaus .z-card,.d-brewhaus .z-panel{border-color:var(--line);background:var(--paper)}
.d-brewhaus .z-pack h3{font-size:clamp(24px,2vw,32px)}
.d-brewhaus .z-pack.is-featured{border-color:var(--green);background:var(--green);color:var(--cream);--z-ink:#f3ede3;--z-dim:rgba(243,237,227,.76);--z-accent:var(--crema)}
.d-brewhaus .z-pack.is-featured .z-pack-price b{color:var(--cream)}
.d-brewhaus .z-pic{border-radius:var(--rs)}
.d-brewhaus .z-grid>li{padding-top:24px;border-top:1px solid var(--line)}
.d-brewhaus .z-team .z-grid>li{padding-top:0;border-top:0}
.d-brewhaus .z-team .z-grid>li .bh-label,.d-brewhaus .z-team .z-grid>li p:not(.bh-label){color:var(--dim)}
.d-brewhaus .z-ico{border:0;background:var(--oat);color:var(--green)}
.d-brewhaus .z-quotes blockquote{padding:30px;border:1px solid var(--line);border-radius:var(--r);background:var(--paper)}
.d-brewhaus .z-quotes blockquote>p{font-weight:400;letter-spacing:-.02em}
.d-brewhaus .z-ba{border-radius:var(--r)}
.d-brewhaus .z-acc summary{font-family:var(--disp);font-weight:550}
.d-brewhaus .z-sec.z-ba-sec,.d-brewhaus .z-sec.z-quotes-sec{background:var(--paper)}
.d-brewhaus .z-rows small,.d-brewhaus .z-steps small{font-family:var(--disp);font-size:20px;font-weight:600;letter-spacing:-.02em;color:var(--brown)}
.d-brewhaus .bh-foot{position:relative;padding:clamp(80px,9vw,140px) 0 140px;background:var(--green);color:rgba(243,237,227,.78);--line:rgba(243,237,227,.16)}
.d-brewhaus .bh-foot-top{display:grid;gap:clamp(30px,4vw,56px)}
.d-brewhaus .bh-foot-top>div{display:flex!important;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:24px 48px}
.d-brewhaus .bh-foot-name{max-width:100%;font-family:var(--disp);font-size:min(14vw,230px,calc(150vw / var(--n,8)));font-weight:700;letter-spacing:-.06em;line-height:.88;color:var(--cream)}
.d-brewhaus .bh-foot-name span{font-weight:200;color:var(--crema)}
.d-brewhaus .bh-foot-top>div>p{max-width:42ch}
.d-brewhaus .bh-foot .bh-fill{background:var(--crema);color:var(--green)}
.d-brewhaus .bh-foot .bh-fill:hover{background:var(--paper)}
.d-brewhaus .bh-foot-grid{display:grid;gap:32px;margin-top:clamp(56px,7vw,110px);padding-top:36px;border-top:1px solid var(--line);grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.d-brewhaus .bh-foot-grid h3{margin-bottom:14px;font-family:var(--body);font-size:12.5px;font-weight:600;font-stretch:78%;letter-spacing:.14em;text-transform:uppercase;color:var(--crema)}
.d-brewhaus .bh-foot-grid a,.d-brewhaus .bh-foot-grid span{display:block;padding:3px 0}
.d-brewhaus .bh-foot-grid a{display:flex;align-items:center;min-height:36px;width:max-content;max-width:100%;color:var(--cream);transition:color .3s,transform .5s var(--ease)}
.d-brewhaus .bh-foot-grid a:hover{color:var(--crema);transform:translateX(5px)}
.d-brewhaus .bh-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:56px;padding-top:22px;border-top:1px solid var(--line);font-size:13px}
.d-brewhaus .bh-legal a{text-decoration:underline;text-underline-offset:3px}
@keyframes bh-up{to{opacity:1;transform:none}}
@keyframes bh-fade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes bh-spin{to{transform:rotate(360deg)}}
@media (max-width:620px){.d-brewhaus .bh-bar{min-height:76px;padding-right:150px}.d-brewhaus .bh-chip{top:14px;gap:2px;padding:4px}.d-brewhaus .bh-chip>a{padding:0 15px}.d-brewhaus .bh-chip .bh-c2{display:none}.d-brewhaus.is-scrolled .bh-chip .bh-c2{display:inline-flex}.d-brewhaus .bh-burger{width:44px;padding:0}.d-brewhaus .bh-burger [data-label]{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.d-brewhaus .bh-mark{width:38px;height:38px;font-size:18px}.d-brewhaus .bh-logo{font-size:19px;gap:10px}.d-brewhaus .bh-ctas .btn{flex:1 1 auto}.d-brewhaus .bh-tabs{flex-wrap:nowrap;width:calc(100% + 2 * var(--pad));margin-inline:calc(-1 * var(--pad));padding:0 var(--pad);border:0;border-radius:0;background:none;overflow-x:auto;scrollbar-width:none}.d-brewhaus .bh-tabs button{flex:none;border:1px solid var(--line);background:var(--paper)}.d-brewhaus .bh-acc details>p{padding-right:0}.d-brewhaus .bh-strip li{height:min(110vw,420px)}}
@media (max-width:380px){.d-brewhaus.is-scrolled .bh-chip .bh-c2{display:none}}
@media (prefers-reduced-motion:reduce){.d-brewhaus .bh-w,.d-brewhaus .bh-lede,.d-brewhaus .bh-ctas{opacity:1;transform:none;animation:none}.d-brewhaus .bh-stamp svg{animation:none}.d-brewhaus .bh-shot,.d-brewhaus .bh-shot img,.d-brewhaus .bh-type b{transition:none!important}.d-brewhaus .bh-statement h2{transition:none}.d-brewhaus .bh-sheet,.d-brewhaus .bh-sheet nav a{transition:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * The scroll story of the opening: the step in the middle of the screen is the active one; its
 * photograph wipes in, the story bars fill up to it and the counter follows. Without the
 * script (or with reduced motion) the steps simply stand one below the other.
 */
const JS = `(function(){var d=document,W=window;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey)return;var id=a.getAttribute('href').slice(1),t=id&&d.getElementById(id);if(!t)return;e.preventDefault();setTimeout(function(){t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});if(history.pushState)history.pushState(null,'','#'+id)},0)});
q('[data-story]').forEach(function(st){var steps=q('[data-step]',st),shots=q('[data-shot]',st),bars=q('.bh-bars span',st),nums=q('.bh-type b',st),cnt=st.querySelector('.bh-count b'),at=-1;if(steps.length<2)return;
function set(k){if(k===at)return;at=k;steps.forEach(function(s,j){s.classList.toggle('is-on',j===k)});
shots.forEach(function(s,j){s.classList.toggle('is-on',j===k);s.classList.toggle('is-past',j<k)});
bars.forEach(function(b,j){b.classList.toggle('is-on',j===k);b.classList.toggle('is-past',j<k)});
nums.forEach(function(b,j){b.classList.toggle('is-on',j===k)});if(cnt)cnt.textContent=('0'+(k+1)).slice(-2)}
set(0);var raf=0;function pickStep(){raf=0;var vh=W.innerHeight,lim=vh*(W.innerWidth<960?.86:.62),k=0;steps.forEach(function(s,j){if(j&&(s.firstElementChild||s).getBoundingClientRect().top<lim)k=j});set(k)}
W.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(pickStep)},{passive:true});W.addEventListener('resize',pickStep);pickStep()});
})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

const Plus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const WORDS: Record<string, { order: string; reserve: string; book: string; quote: string; visit: string; menu: string; prev: string; next: string; see: string; now: string; story: string }> = {
  nl: { order: "Bestel", reserve: "Reserveer", book: "Afspraak", quote: "Offerte", visit: "Kom langs", menu: "Kaart", prev: "Vorige", next: "Volgende", see: "Bekijk", now: "Nu", story: "Verhaal" },
  en: { order: "Order", reserve: "Reserve", book: "Book", quote: "Quote", visit: "Visit", menu: "Menu", prev: "Previous", next: "Next", see: "See", now: "Now", story: "Story" },
  de: { order: "Bestellen", reserve: "Reservieren", book: "Termin", quote: "Angebot", visit: "Besuch", menu: "Karte", prev: "Zurück", next: "Weiter", see: "Ansehen", now: "Jetzt", story: "Geschichte" },
  fr: { order: "Commander", reserve: "Réserver", book: "Rendez-vous", quote: "Devis", visit: "Venir", menu: "Carte", prev: "Précédent", next: "Suivant", see: "Voir", now: "Maintenant", story: "Histoire" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const two = (n: number) => String(n).padStart(2, "0");

function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`bh-label ${className}`.trim()} data-rv>
      <i className="bh-bean" aria-hidden="true" />
      {children}
    </p>
  );
}

function Head({ kicker, title, intro, id, center, aside }: HeadProps & { center?: boolean; aside?: ReactNode }) {
  const body = (
    <>
      {kicker ? <Label>{kicker}</Label> : null}
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? <p data-rv>{intro}</p> : null}
    </>
  );
  if (aside)
    return (
      <header className="bh-head is-row">
        <div>{body}</div>
        {aside}
      </header>
    );
  return <header className={`bh-head${center ? " is-center" : ""}`}>{body}</header>;
}

/** The headline word by word, so it can rise in; words never break apart, *marked* words stay light. */
function Words({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let n = 0;
  text.split(/\*([^*]+)\*/).forEach((chunk, k) => {
    const ws = chunk.split(/\s+/).filter(Boolean);
    if (!ws.length) return;
    const group = ws.map((w, j) => (
      <span key={`${k}-${j}`}>
        <span className="bh-w" style={i(n++)}>
          {w}
        </span>
        {j < ws.length - 1 ? " " : null}
      </span>
    ));
    if (out.length) out.push(" ");
    out.push(k % 2 ? <em key={`e${k}`}>{group}</em> : <span key={`s${k}`}>{group}</span>);
  });
  return <>{out}</>;
}

const find = <T extends string>(c: Ctx, type: T) => c.spec.sections.find((s) => s.type === type);

/** Where the chip's first link goes and what it says: ordering or booking first, else the menu. */
function primaryLink(c: Ctx): { href: string; label: string } {
  const w = words(c);
  const b = c.spec.sections.find((s) => s.type === "booking");
  if (b && b.type === "booking") return { href: `#${b.id}`, label: b.kind === "order" ? w.order : b.kind === "reservation" ? w.reserve : b.kind === "appointment" ? w.book : w.quote };
  const o = find(c, "order");
  if (o) return { href: `#${o.id}`, label: w.order };
  const m = find(c, "menu");
  if (m) return { href: `#${m.id}`, label: w.menu };
  const ct = find(c, "contact");
  if (ct) return { href: `#${ct.id}`, label: c.t.contact };
  return { href: c.spec.hero.primaryCta.href, label: c.spec.hero.primaryCta.label };
}

/** Where "Visit" goes: the hours and address, else the contact section. */
function visitLink(c: Ctx): string | null {
  const s = find(c, "hours") ?? find(c, "contact");
  return s ? `#${s.id}` : null;
}

/** Where a product's "+" goes: the order or booking form. */
const orderHref = (c: Ctx) => {
  const s = find(c, "booking") ?? find(c, "contact");
  return s ? `#${s.id}` : null;
};

/** Category photographs of the menu are named art:menu<category>; they are reserved before extras are handed out. */
const catRef = (n: number) => `art:menu${n}`;
function reserve(c: Ctx) {
  const m = find(c, "menu");
  if (m && m.type === "menu") m.categories.forEach((_, n) => c.photo(catRef(n)));
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const w = words(c);
  const first = primaryLink(c);
  const visit = visitLink(c);
  return (
    <>
      <header className="bh-hdr hdr">
        <div className="bh-wrap bh-bar">
          <a href="#top" className="bh-logo" aria-label={c.name}>
            <span className="bh-mark" aria-hidden="true">
              <Initial c={c} />
            </span>
            <span>{c.name}</span>
          </a>
          <nav aria-label={c.t.menu} className="bh-links" data-nav>
            {c.nav.slice(0, 5).map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className="bh-chip">
        <a href={first.href} className="bh-c1">
          {first.label}
        </a>
        {visit && visit !== first.href ? (
          <a href={visit} className="bh-c2">
            {w.visit}
          </a>
        ) : null}
        <button type="button" className="bh-burger menu-btn" aria-expanded="false" aria-controls="bh-menu">
          <span data-label data-open={c.t.menu} data-close={c.t.close}>
            {c.t.menu}
          </span>
          <i aria-hidden="true" />
        </button>
      </div>
      <div id="bh-menu" className="bh-sheet" data-nav inert>
        <nav aria-label={c.t.menu}>
          {c.nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <small>{two(k + 1)}</small>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="bh-sheet-foot">
          <NowBadge c={c} className="bh-now" />
          {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
          {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
          {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
        </div>
      </div>
    </>
  );
}

function Hero(c: Ctx) {
  reserve(c);
  const { hero } = c.spec;
  const w = words(c);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 48 ? "is-s" : plain.length > 28 ? "is-m" : undefined;
  const menu = find(c, "menu") ?? find(c, "services");
  const offer = offerWords(c, 5);
  const facts = heroFacts(c);
  const visit = find(c, "hours") ?? find(c, "contact");
  const b = c.spec.business;
  // The story: the opening, then what is on offer, then where to find it. Only steps with content.
  const steps: ("intro" | "offer" | "visit")[] = ["intro"];
  if (menu && offer.length >= 2) steps.push("offer");
  if (facts.length) steps.push("visit");
  // One photograph per step: the opening's own, then the ones named for the story, then extras.
  const first = c.photo(hero.image);
  const list: Photo[] = [];
  if (first) {
    list.push(first);
    for (let k = 1; k < steps.length; k++) {
      const p = c.photo(`art:story${k}`) ?? c.spare();
      if (p) list.push(p);
    }
  }
  const multi = steps.length > 1;
  const kick = (k: number, label: string) => (
    <p className="bh-label">
      <i className="bh-bean" aria-hidden="true" />
      {two(k + 1)} — {label}
    </p>
  );
  const place = b.address ?? b.city;
  return (
    <section className="bh-hero" data-story>
      <div className={`bh-wrap bh-story ${multi ? "bh-multi" : "is-single"}`}>
        <div className="bh-steps">
          <div className="bh-step is-intro is-on" data-step="0">
            <div className="bh-hero-top">
              {hero.eyebrow ? (
                <p className="bh-label">
                  <i className="bh-bean" aria-hidden="true" />
                  {hero.eyebrow}
                </p>
              ) : null}
              <NowBadge c={c} className="bh-now" />
            </div>
            <h1 className={size}>
              <Words text={hero.headline} />
            </h1>
            <p className="bh-lede">{hero.subheadline}</p>
            <div className="bh-ctas">
              <a href={hero.primaryCta.href} className="btn bh-fill">
                {hero.primaryCta.label} <Arrow />
              </a>
              {hero.secondaryCta ? (
                <a href={hero.secondaryCta.href} className="btn bh-alt">
                  {hero.secondaryCta.label}
                </a>
              ) : null}
            </div>
          </div>
          {steps.includes("offer") && menu ? (
            <div className="bh-step" data-step={steps.indexOf("offer")}>
              {kick(steps.indexOf("offer"), menu.type === "menu" ? c.t.kick.menu : c.t.kick.services)}
              <ul className="bh-words">
                {offer.map((o, k) => (
                  <li key={o}>
                    <a href={`#${menu.id}`}>
                      {o}
                      <small aria-hidden="true">{two(k + 1)}</small>
                    </a>
                  </li>
                ))}
              </ul>
              <p>
                <a href={`#${menu.id}`} className="bh-text">
                  {w.see}: {menu.title.replace(/\*/g, "")} <Arrow />
                </a>
              </p>
            </div>
          ) : null}
          {steps.includes("visit") ? (
            <div className="bh-step" data-step={steps.indexOf("visit")}>
              {kick(steps.indexOf("visit"), w.visit)}
              {place ? <p className="bh-big">{place}</p> : null}
              <dl className="bh-facts">
                {facts
                  .filter((f) => f.label !== c.t.address)
                  .map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
              </dl>
              {visit ? (
                <p>
                  <a href={`#${visit.id}`} className="bh-text">
                    {visit.title.replace(/\*/g, "")} <Arrow />
                  </a>
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="bh-stage">
          <div className="bh-frame">
            {list.length ? (
              steps.map((_, k) => {
                const p = list[Math.min(k, list.length - 1)];
                // When there are fewer photographs than steps, the last one is shown closer.
                const zoom = k >= list.length ? ` z${Math.min(2, k - list.length + 1)}` : "";
                return (
                  <figure key={k} className={`bh-shot${k === 0 ? " is-on" : ""}${zoom}`} data-shot={k}>
                    <Pic p={p} eager={k === 0} sizes="(min-width: 960px) 50vw, 100vw" />
                  </figure>
                );
              })
            ) : (
              <div className="bh-type" aria-hidden="true">
                {steps.map((_, k) => (
                  <b key={k} className={k === 0 ? "is-on" : undefined}>
                    {c.spec.business.logo?.shapes?.length && k === 0 ? <Initial c={c} /> : two(k + 1)}
                  </b>
                ))}
                <span>
                  <i>{c.name}</i>
                  {b.city ? <i>{b.city}</i> : null}
                </span>
              </div>
            )}
            {multi ? (
              <>
                <div className="bh-bars" aria-hidden="true">
                  {steps.map((_, k) => (
                    <span key={k} className={k === 0 ? "is-on" : undefined} />
                  ))}
                </div>
                {list.length ? (
                  <p className="bh-count" aria-hidden="true">
                    <b>01</b>/ {two(steps.length)}
                  </p>
                ) : null}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const first = primaryLink(c);
  const name = c.name;
  const cut = name.lastIndexOf(" ");
  return (
    <footer className="bh-foot">
      <div className="bh-wrap">
        <div className="bh-foot-top">
          <p className="bh-foot-name" aria-hidden="true" style={{ ["--n" as string]: Math.max(7, ...name.split(/\s+/).map((x) => x.length)) }}>
            {cut > 0 ? (
              <>
                {name.slice(0, cut)} <span>{name.slice(cut + 1)}</span>
              </>
            ) : (
              name
            )}
          </p>
          <div>
            {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
            <a href={first.href} className="btn bh-fill">
              {first.label} <Arrow />
            </a>
          </div>
        </div>
        <div className="bh-foot-grid">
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
        <Legal c={c} className="bh-legal" />
      </div>
    </footer>
  );
}

/** The name and city round a stamp, as on a coffee bag; the business's emblem or initial in the middle. */
function Stamp({ c, uid }: { c: Ctx; uid: string }) {
  const b = c.spec.business;
  const ring = [c.name, b.city].filter(Boolean).join(" · ");
  const text = `${ring} · ${ring} · `.toUpperCase();
  return (
    <div className="bh-stamp" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id={uid} d="M60 60m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0" />
        </defs>
        <text textLength={300} lengthAdjust="spacingAndGlyphs">
          <textPath href={`#${uid}`}>{text.length > 64 ? `${ring.toUpperCase()} · ` : text}</textPath>
        </text>
      </svg>
      <i>
        <Initial c={c} />
      </i>
    </div>
  );
}

export const brewhaus: Family = {
  key: "brewhaus",
  root: "d-brewhaus",
  fonts: ["Bricolage Grotesque", "Instrument Sans"],
  themeColor: "#f3ede3",
  accent: "#1f3b30",
  onAccent: "#f3ede3",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "bh-wrap", eyebrow: "bh-label", btn: "bh-fill", btnAlt: "bh-alt", btnText: "bh-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    menu: (s, c) => {
      const cats = s.categories.map((cat, n) => ({ ...cat, n })).filter((cat) => cat.items.length > 0);
      if (!cats.length) return null;
      const ask = orderHref(c);
      const first = primaryLink(c);
      const tabs = cats.length > 1;
      const tab = (n: number) => `${s.id}-t${n}`;
      const panel = (n: number) => `${s.id}-p${n}`;
      return (
        <section className="bh-sec" id={s.id}>
          <div className="bh-wrap">
            <Head
              kicker={c.t.kick.menu}
              title={s.title}
              intro={s.intro}
              aside={
                tabs ? (
                  <div className="bh-tabs" role="tablist" aria-label={s.title.replace(/\*/g, "")} data-rv>
                    {cats.map((cat, k) => (
                      <button key={cat.n} type="button" role="tab" id={tab(cat.n)} aria-controls={panel(cat.n)} aria-selected={k === 0} tabIndex={k === 0 ? 0 : -1}>
                        {cat.name}
                        <sup>{cat.items.length}</sup>
                      </button>
                    ))}
                  </div>
                ) : undefined
              }
            />
            {cats.map((cat, k) => {
              const p = c.photo(catRef(cat.n));
              return (
                <div key={cat.n} className={`bh-panel${p ? " has-pic" : ""}`} {...(tabs ? { role: "tabpanel", id: panel(cat.n), "aria-labelledby": tab(cat.n), hidden: k > 0 } : {})}>
                  {p ? (
                    <figure className="bh-pic" data-rv>
                      <Pic p={p} sizes="(min-width: 1000px) 32vw, 100vw" />
                      <figcaption>{cat.name}</figcaption>
                    </figure>
                  ) : null}
                  <ul className="bh-cards">
                    {cat.items.map((d, m) => (
                      <li key={m}>
                        <article className="bh-card" data-rv style={i(m % 3)}>
                          <div className="bh-card-top">
                            <span>{cat.name}</span>
                            <span aria-hidden="true">{two(m + 1)}</span>
                          </div>
                          <h3>{d.name}</h3>
                          <div>
                            {d.description ? <p>{d.description}</p> : null}
                            {d.tags?.length ? (
                              <ul className="bh-notes">
                                {d.tags.map((t) => (
                                  <li key={t}>{t}</li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                          {d.price || ask ? (
                            <footer>
                              {d.price ? <b>{d.price}</b> : null}
                              {ask ? (
                                <a href={ask} className="bh-add" aria-label={`${first.label}: ${d.name}`}>
                                  <Plus />
                                </a>
                              ) : null}
                            </footer>
                          ) : null}
                        </article>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
            {s.note ? (
              <p className="bh-note" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    about: (s, c) => {
      reserve(c);
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [lead, ...rest] = s.paragraphs;
      return (
        <section className="bh-sec is-paper" id={s.id}>
          <div className={`bh-wrap bh-about${a ? "" : " is-solo"}`}>
            {a ? (
              <div className="bh-about-pics">
                <figure className="bh-pic" data-rv>
                  <Pic p={a} sizes="(min-width: 980px) 36vw, 82vw" />
                </figure>
                {b ? (
                  <figure className="bh-pic" data-rv style={i(2)}>
                    <Pic p={b} sizes="(min-width: 980px) 18vw, 40vw" />
                  </figure>
                ) : null}
              </div>
            ) : null}
            <div className="bh-about-copy">
              <Head kicker={c.t.kick.about} title={s.title} />
              <p className="bh-lead" data-rv>
                {lead}
              </p>
              {rest.length ? (
                <div className={`bh-cols${rest.length > 1 ? " is-two" : ""}`} data-rv>
                  {rest.map((x, n) => (
                    <p key={n}>{x}</p>
                  ))}
                </div>
              ) : null}
              {s.highlights.length ? (
                <ul className="bh-hl" data-rv>
                  {s.highlights.map((h, n) => (
                    <li key={h}>
                      <small aria-hidden="true">{two(n + 1)}</small>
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
      <section className="bh-sec bh-statement" id={s.id}>
        <div className="bh-wrap">
          <span className="bh-rule" aria-hidden="true" />
          {s.note ? <Label>{s.note}</Label> : null}
          <h2 data-rv>{em(s.title)}</h2>
        </div>
      </section>
    ),
    hours: (s, c) => {
      reserve(c);
      const b = c.spec.business;
      const w = words(c);
      const p = c.photo("art:visit") ?? c.spare();
      const hasHours = Boolean(b.openingHours?.length);
      return (
        <section className="bh-sec" id={s.id}>
          <div className="bh-wrap bh-visit">
            <div className={`bh-place${p ? " has-pic" : ""}`} data-rv>
              <Stamp c={c} uid={`${s.id}-ring`} />
              <div className="bh-place-main">
                <div className="bh-place-top">
                  <p className="bh-label">
                    <i className="bh-bean" aria-hidden="true" />
                    {w.visit}
                  </p>
                  <NowBadge c={c} className="bh-now" />
                </div>
                <h2 className={long(s.title)}>{em(s.title)}</h2>
                {s.note ? <p>{s.note}</p> : null}
                {b.address || b.city || b.phone || b.email ? (
                  <address className="bh-addr">
                    {b.address ? <span>{b.address}</span> : b.city ? <span>{b.city}</span> : null}
                    {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
                    {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
                  </address>
                ) : null}
                {b.mapsUrl ? (
                  <p>
                    <Btn c={c} href={b.mapsUrl}>
                      {c.t.route} <Arrow />
                    </Btn>
                  </p>
                ) : null}
              </div>
              <div className="bh-place-hours">
                <p className="bh-label">{c.t.hours}</p>
                {hasHours ? <Hours c={c} /> : <p>{c.t.hoursTbc}</p>}
              </div>
              {p ? (
                <figure className="bh-place-pic">
                  <Pic p={p} sizes="(min-width: 980px) 28vw, 100vw" />
                </figure>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    gallery: (s, c) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      const w = words(c);
      const strip = `${s.id}-strip`;
      return (
        <section className="bh-sec is-oat" id={s.id}>
          <div className="bh-wrap bh-strip-head">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            {pics.length > 2 ? (
              <div className="bh-arrows" data-rv>
                <button type="button" data-scroll="prev" aria-controls={strip} aria-label={w.prev}>
                  <Arrow />
                </button>
                <button type="button" data-scroll="next" aria-controls={strip} aria-label={w.next}>
                  <Arrow />
                </button>
              </div>
            ) : null}
          </div>
          <ul className="bh-strip" id={strip}>
            {pics.map((p, n) => (
              <li key={n}>
                <figure className="bh-pic" data-rv style={i(n % 4)}>
                  <Pic p={p} sizes="(min-width: 900px) 34vw, 80vw" />
                </figure>
              </li>
            ))}
          </ul>
        </section>
      );
    },
    features: (s, c) => (
      <section className="bh-sec" id={s.id}>
        <div className="bh-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="bh-feats">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <span className="bh-ico" aria-hidden="true">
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
    process: (s, c) => (
      <section className="bh-sec is-oat" id={s.id}>
        <div className="bh-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} />
          <ol className="bh-steps-row">
            {s.steps.map((st, n) => (
              <li key={n} data-rv style={i(n % 4)}>
                <b aria-hidden="true">{two(n + 1)}</b>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    faq: (s, c) => (
      <section className="bh-sec" id={s.id}>
        <div className="bh-wrap bh-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="bh-acc" data-acc>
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
      <section className="bh-sec is-oat" id={s.id}>
        <div className="bh-wrap bh-book">
          <div className="bh-book-copy">
            <Head kicker={s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <Reach c={c} />
            {!c.spec.sections.some((x) => x.type === "hours") ? <Hours c={c} /> : null}
          </div>
          <div className="bh-formcard" data-rv>
            <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} guests="chips" />
          </div>
        </div>
      </section>
    ),
    contact: (s, c) => (
      <section className={`bh-sec${s.showForm ? " is-oat" : ""}`} id={s.id}>
        <div className={`bh-wrap bh-book${s.showForm ? "" : " is-solo"}`}>
          <div className="bh-book-copy">
            <Head kicker={c.t.kick.contact} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <Reach c={c} />
            {!c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") ? <Hours c={c} /> : null}
          </div>
          {s.showForm ? (
            <div className="bh-formcard" data-rv>
              <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
            </div>
          ) : null}
        </div>
      </section>
    ),
    cta: (s, c) => (
      <section className="bh-cta" id={s.id}>
        <div className="bh-wrap">
          <div className="bh-cta-in bh-g">
            <span className="bh-ring" aria-hidden="true" />
            <h2 className={long(s.title)} data-rv>
              {em(s.title)}
            </h2>
            {s.body ? <p data-rv>{s.body}</p> : null}
            <p data-rv>
              <Btn c={c} href={s.cta.href}>
                {s.cta.label} <Arrow />
              </Btn>
            </p>
          </div>
        </div>
      </section>
    ),
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className="bh-cta" id={s.id}>
          <div className={`bh-show${p ? "" : " no-pic"}`}>
            {p ? (
              <figure className="bh-show-media" data-px>
                <Pic p={p} sizes="100vw" />
              </figure>
            ) : null}
            <div className="bh-show-card" data-rv>
              <h2>{em(s.title)}</h2>
              {s.body ? <p>{s.body}</p> : null}
              {s.cta ? (
                <Btn c={c} href={s.cta.href}>
                  {s.cta.label} <Arrow />
                </Btn>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    order: (s, c) => (
      <section className="bh-sec" id={s.id}>
        <div className="bh-wrap">
          <Head kicker={c.t.kick.order} title={s.title} intro={s.body} />
          <ul className="bh-chans">
            {s.channels.map((ch, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <a href={ch.href} className="bh-chan" {...(/^https?:/.test(ch.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="bh-ico" aria-hidden="true">
                    <Icon name={ch.icon} />
                  </span>
                  <h3>{ch.label}</h3>
                  <p>{ch.description}</p>
                  <span aria-hidden="true">
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
  },
};
