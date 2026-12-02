import { DemoForm, Emblem, em, heroFacts, Hours, i, Icon, Legal, long, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo, type SectionOf } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Aura Studio: an original template for beauty, skin and nail studios. Powder pink, milk,
 * lilac and sage, very light; a soft italic display serif over a friendly grotesk. Every
 * photograph sits in an oval with a blurred colour glow behind it: the aura. The opening is
 * typography first, centred, with the photographs drifting slowly around the headline. The
 * navigation is a wordmark, a "book" pill and a dot button that opens a drawer from the right.
 * Signature details: the treatment list whose rows reveal an oval photograph that follows the
 * cursor (on a phone the rows open), and a booking panel in three steps (treatment, moment,
 * details) that a treatment row can pre-fill.
 */

const CSS = `
.d-aura{--milk:#fbf8f5;--paper:#fffdfb;--cream:#f6f0eb;--blush:#f5e6e3;--rose:#eccfcd;--lilac:#ebe6f3;--sage:#e4eadf;--ink:#35292e;--dim:#6c5c63;--mauve:#7d4f5e;--mauve-d:#5f3a47;--g-pink:#f2c6ce;--g-lilac:#d9ccef;--g-sage:#cfdec5;--line:rgba(53,41,46,.13);--serif:"Instrument Serif","Times New Roman",serif;--sans:"Figtree",system-ui,sans-serif;--pad:clamp(20px,5vw,76px);--ease:cubic-bezier(.22,.61,.36,1);--glide:cubic-bezier(.65,0,.25,1);--hd:78px;--z-bg2:var(--paper);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--mauve);--z-on-accent:var(--milk);--z-display:var(--serif);--z-display-weight:400;--z-radius:28px;--z-field-radius:16px;--z-ico-radius:50%;--z-sec:clamp(80px,9.5vw,150px);--z-h3:clamp(24px,2.1vw,32px);--z-statement:clamp(32px,4.4vw,68px);background:var(--milk);color:var(--ink);font-family:var(--sans);font-size:clamp(16px,1.04vw,17.5px);font-weight:400;line-height:1.65}
.d-aura ::selection{background:var(--rose);color:var(--ink)}
.d-aura [hidden]{display:none!important}
.d-aura section[id]{scroll-margin-top:var(--hd)}
.d-aura :focus-visible{outline:2px solid var(--mauve);outline-offset:3px}
.d-aura h1,.d-aura h2,.d-aura h3{font-family:var(--serif);font-weight:400;line-height:1.02;letter-spacing:-.012em;overflow-wrap:break-word;text-wrap:balance}
.d-aura h1 em,.d-aura h2 em,.d-aura h3 em{font-style:italic;color:var(--mauve)}
.d-aura h2{font-size:clamp(40px,5.2vw,84px)}
.d-aura h2.is-long{font-size:clamp(32px,3.8vw,60px);line-height:1.06}
.d-aura .au-wrap{position:relative;width:min(100%,1400px);margin-inline:auto;padding-inline:var(--pad)}
.d-aura .au-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.demo-js .d-aura [data-rv]{opacity:0;transform:translateY(22px);transition:opacity 1.1s var(--ease),transform 1.3s var(--ease);transition-delay:calc(var(--i,0) * 90ms)}
.demo-js .d-aura [data-rv].in{opacity:1;transform:none}
.d-aura .au-kick{display:inline-flex;align-items:center;gap:12px;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;line-height:1.4;color:var(--dim)}
.d-aura .au-kick::before{content:"";flex:none;width:9px;height:13px;border-radius:50%;background:linear-gradient(160deg,#e7a9b6,#b9a5df)}
.d-aura .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 30px;border-radius:999px;font-family:var(--sans);font-size:15px;font-weight:500;letter-spacing:.01em;line-height:1.2;text-align:center;overflow:hidden;isolation:isolate;transition:background-color .5s var(--ease),color .5s var(--ease),border-color .5s,box-shadow .6s var(--ease)}
.d-aura .btn svg,.d-aura .au-link svg{width:18px;height:18px;flex:none;transition:transform .6s var(--ease)}
.d-aura .btn:hover svg,.d-aura .au-link:hover svg{transform:translateX(4px)}
.d-aura .au-btn{background:var(--mauve);color:var(--milk)}
.d-aura .au-btn::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(90% 130% at 50% 130%,#c395a7,rgba(195,149,167,0) 70%);opacity:0;transition:opacity .6s var(--ease)}
.d-aura .au-btn:hover{background:var(--mauve-d);box-shadow:0 16px 34px -16px rgba(95,58,71,.6)}
.d-aura .au-btn:hover::before{opacity:1}
.d-aura .au-ghost{border:1px solid rgba(53,41,46,.24);background:rgba(255,253,251,.55);color:var(--ink)}
.d-aura .au-ghost:hover{border-color:var(--ink);background:var(--paper)}
.d-aura .au-link{position:relative;display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:15px;font-weight:500;color:var(--ink);transition:color .4s}
.d-aura .au-link::after{content:"";position:absolute;left:0;right:28px;bottom:9px;height:1px;background:currentColor;transform-origin:left;transition:transform .7s var(--glide)}
.d-aura .au-link:hover{color:var(--mauve)}
.d-aura .au-link:hover::after{animation:au-redraw .8s var(--glide)}
.d-aura .au-hdr{position:fixed;left:0;right:0;top:0;z-index:80;transition:background-color .6s var(--ease),box-shadow .6s}
.d-aura.is-scrolled .au-hdr{background:rgba(251,248,245,.8);backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3);box-shadow:0 1px 0 var(--line)}
.d-aura.menu-open .au-hdr{background:transparent;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
.d-aura .au-bar{display:flex;align-items:center;gap:14px;height:var(--hd)}
.d-aura .au-mark{display:inline-flex;align-items:center;min-width:0;margin-right:auto;font-family:var(--serif);font-size:clamp(25px,2vw,31px);line-height:1.15;letter-spacing:-.005em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.d-aura .au-mark .fam-emblem{color:var(--mauve)}
.d-aura .au-hdr-r{display:flex;align-items:center;gap:10px;flex:none}
.d-aura .au-hbook{min-height:46px;padding:0 22px;font-size:14px}
.d-aura .au-dots{display:inline-flex;align-items:center;gap:12px;min-height:46px;padding:0 5px 0 18px;border:1px solid rgba(53,41,46,.2);border-radius:999px;background:rgba(255,253,251,.6);font-size:14px;font-weight:500;color:var(--ink);transition:background-color .4s,border-color .4s}
.d-aura .au-dots:hover{border-color:var(--ink);background:var(--paper)}
.d-aura .au-dots i{display:grid;grid-template-columns:repeat(2,5px);gap:5px;place-content:center;width:36px;height:36px;border-radius:50%;background:var(--blush);transition:transform .8s var(--glide),background-color .5s}
.d-aura .au-dots b{width:5px;height:5px;border-radius:50%;background:var(--ink);transition:transform .7s var(--glide)}
.d-aura.menu-open .au-dots i{transform:rotate(45deg);background:var(--rose)}
.d-aura.menu-open .au-dots b:nth-child(1){transform:translate(-2px,-2px)}
.d-aura.menu-open .au-dots b:nth-child(2){transform:translate(2px,-2px)}
.d-aura.menu-open .au-dots b:nth-child(3){transform:translate(-2px,2px)}
.d-aura.menu-open .au-dots b:nth-child(4){transform:translate(2px,2px)}
.d-aura .au-drawer{position:fixed;inset:0;z-index:70;visibility:hidden;transition:visibility 0s .9s}
.d-aura .au-drawer.is-open{visibility:visible;transition:none}
.d-aura .au-scrim{position:absolute;inset:0;background:rgba(53,41,46,.26);opacity:0;transition:opacity .8s var(--ease)}
.d-aura .au-drawer.is-open .au-scrim{opacity:1}
.d-aura .au-sheet{position:absolute;top:0;right:0;bottom:0;display:flex;flex-direction:column;gap:34px;width:min(100%,500px);padding:calc(var(--hd) + 26px) clamp(24px,3.2vw,48px) 120px;overflow-y:auto;overscroll-behavior:contain;background:var(--milk);border-radius:32px 0 0 32px;box-shadow:-40px 0 90px -50px rgba(53,41,46,.45);transform:translateX(104%);transition:transform .9s var(--glide)}
.d-aura .au-drawer.is-open .au-sheet{transform:none}
.d-aura .au-sheet::before{content:"";position:absolute;right:-30%;top:-12%;width:90%;aspect-ratio:1;border-radius:50%;background:radial-gradient(closest-side,var(--g-pink),rgba(242,198,206,0));opacity:.7;pointer-events:none}
.d-aura .au-sheet::after{content:"";position:absolute;left:-30%;bottom:-10%;width:80%;aspect-ratio:1;border-radius:50%;background:radial-gradient(closest-side,var(--g-lilac),rgba(217,204,239,0));opacity:.6;pointer-events:none}
.d-aura .au-sheet>*{position:relative;z-index:1}
.d-aura .au-sheet nav{display:grid;border-top:1px solid var(--line)}
.d-aura .au-sheet nav a{display:grid;grid-template-columns:40px minmax(0,1fr);align-items:baseline;min-height:64px;padding:12px 0;border-bottom:1px solid var(--line);opacity:0;transform:translateX(28px);transition:opacity .7s var(--ease),transform .9s var(--ease)}
.d-aura .au-drawer.is-open nav a{opacity:1;transform:none;transition-delay:calc(.25s + var(--i,0) * 70ms)}
.d-aura .au-sheet nav i{font-family:var(--serif);font-size:17px;color:var(--mauve)}
.d-aura .au-sheet nav b{font-family:var(--serif);font-size:clamp(34px,4.2vw,46px);font-weight:400;line-height:1.08;transition:transform .7s var(--ease),color .4s}
.d-aura .au-sheet nav a:hover b{transform:translateX(10px);font-style:italic;color:var(--mauve)}
.d-aura .au-sheet-foot{display:grid;gap:14px;justify-items:start;color:var(--dim);opacity:0;transition:opacity .8s var(--ease)}
.d-aura .au-drawer.is-open .au-sheet-foot{opacity:1;transition-delay:.55s}
.d-aura .au-sheet-foot a:not(.btn){display:inline-flex;align-items:center;min-height:40px;color:var(--ink)}
.d-aura .au-now{display:inline-flex;align-items:center;gap:9px;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
.d-aura .au-now::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px rgba(53,41,46,.06)}
.d-aura .au-now.is-open{color:#3d6a4d}
.d-aura .au-now.is-open::before{box-shadow:0 0 0 4px rgba(61,106,77,.14);animation:au-pulse 2.4s var(--ease) infinite}
.d-aura .au-now.is-closed{color:#8a4757}
.d-aura .au-hero{position:relative;display:grid;align-content:center;min-height:max(660px,100svh);padding:calc(var(--hd) + 48px) 0 clamp(56px,6vw,84px);overflow:hidden;isolation:isolate}
.d-aura .au-glow{position:absolute;z-index:-2;border-radius:50%;background:radial-gradient(closest-side,var(--c),rgba(255,255,255,0));pointer-events:none;animation:au-float 18s ease-in-out infinite alternate}
.d-aura .au-glow.g1{--c:var(--g-pink);left:-16vw;top:-14vw;width:62vw;aspect-ratio:1}
.d-aura .au-glow.g2{--c:var(--g-lilac);right:-18vw;bottom:-22vw;width:64vw;aspect-ratio:1;animation-duration:22s;animation-delay:-6s}
.d-aura .au-glow.g3{--c:var(--g-sage);right:18vw;top:8vw;width:30vw;aspect-ratio:1;opacity:.7;animation-duration:16s;animation-delay:-3s}
.d-aura .au-hero-in{position:relative;z-index:2;display:grid;justify-items:center;gap:clamp(20px,2.3vw,30px);text-align:center}
.d-aura .au-hero .au-kick{animation:au-up 1.2s var(--ease) both}
.d-aura .au-hero h1{--fs:clamp(56px,8.6vw,150px);max-width:12ch;font-size:var(--fs);line-height:.96;letter-spacing:-.022em;animation:au-up 1.4s var(--ease) .1s both}
.d-aura .au-hero h1.is-m{--fs:clamp(48px,6.8vw,114px);max-width:14ch}
.d-aura .au-hero h1.is-s{--fs:clamp(38px,5vw,82px);max-width:19ch;line-height:1.02}
.d-aura .au-lede{max-width:44ch;font-size:clamp(17px,1.3vw,19.5px);line-height:1.6;color:var(--dim);animation:au-up 1.4s var(--ease) .28s both}
.d-aura .au-ctas{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 26px;animation:au-up 1.4s var(--ease) .42s both}
.d-aura .au-facts{position:relative;z-index:2;display:flex;flex-wrap:wrap;justify-content:center;max-width:min(860px,60vw);margin-inline:auto;gap:10px clamp(22px,3vw,48px);margin-top:clamp(40px,5vw,72px);animation:au-up 1.4s var(--ease) .6s both}
.d-aura .au-facts>div{display:flex;align-items:baseline;gap:10px}
.d-aura .au-facts dt{font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
.d-aura .au-facts dd{margin:0;font-family:var(--serif);font-size:clamp(18px,1.4vw,21px)}
.d-aura .au-orbit{position:absolute;inset:0;z-index:1;pointer-events:none}
.d-aura .au-ov{position:absolute;width:var(--w);translate:calc(var(--mx,0) * var(--d,10) * 1px) calc(var(--my,0) * var(--d,10) * 1px);transition:translate 1.2s var(--ease);animation:au-drift var(--t,12s) ease-in-out infinite alternate;animation-delay:var(--dl,0s)}
.d-aura .au-ov::before{content:"";position:absolute;inset:-26%;z-index:-1;border-radius:50%;background:radial-gradient(closest-side,var(--gc,var(--g-pink)),rgba(255,255,255,0));pointer-events:none}
.d-aura .au-ov-in{display:block;aspect-ratio:var(--ar,3/4);border-radius:50%;overflow:hidden;background:var(--blush);box-shadow:0 30px 60px -34px rgba(53,41,46,.4);animation:au-pop 1.6s var(--ease) both;animation-delay:var(--pd,.2s)}
.d-aura .au-ov-in img{width:100%;height:100%;object-fit:cover}
.d-aura .au-ov.p2::after{content:"";position:absolute;inset:-14px -18px;border:1px solid rgba(125,79,94,.3);border-radius:50%;transform:rotate(-14deg);pointer-events:none}
.d-aura .au-ov.p1{--w:clamp(150px,14.5vw,250px);--ar:3/4;--gc:var(--g-pink);--d:14;--t:13s;--pd:.25s;left:4.5vw;top:calc(var(--hd) + 5%)}
.d-aura .au-ov.p2{--w:clamp(160px,15vw,262px);--ar:3/4.1;--gc:var(--g-lilac);--d:-18;--t:15s;--dl:-4s;--pd:.4s;right:4vw;bottom:9%}
.d-aura .au-ov.p3{--w:clamp(96px,9vw,156px);--ar:1/1.2;--gc:var(--g-sage);--d:24;--t:11s;--dl:-2s;--pd:.55s;right:13vw;top:calc(var(--hd) + 2%)}
.d-aura .au-ov.p4{--w:clamp(88px,8vw,140px);--ar:1/1;--gc:var(--g-pink);--d:-12;--t:14s;--dl:-7s;--pd:.7s;left:9vw;bottom:15%}
.d-aura .au-note{position:absolute;right:-22%;bottom:4%;padding:9px 18px;border-radius:999px;background:var(--paper);font-family:var(--serif);font-size:19px;font-style:italic;line-height:1.2;white-space:nowrap;color:var(--mauve);box-shadow:0 14px 30px -18px rgba(53,41,46,.45);transform:rotate(-7deg);animation:au-pop 1.4s var(--ease) .9s both}
@media (max-width:959px){.d-aura .au-hero{min-height:0;padding-top:calc(var(--hd) + 36px)}.d-aura .au-orbit{position:relative;inset:auto;width:min(100%,620px);height:clamp(250px,62vw,440px);margin:clamp(40px,7vw,64px) auto 0}.d-aura .au-ov.p1{left:5%;top:0;--w:36%}.d-aura .au-ov.p2{right:4%;top:14%;bottom:auto;--w:37%}.d-aura .au-ov.p3{right:auto;left:39%;top:auto;bottom:0;--w:23%;z-index:1}.d-aura .au-ov.p4{display:none}.d-aura .au-orbit.n1 .au-ov.p2{right:auto;left:29%;top:0;--w:42%}.d-aura .au-note{right:-14%;bottom:-2%;font-size:17px}.d-aura .au-facts{margin-top:40px;max-width:none}}
@media (min-width:960px) and (max-width:1199px){.d-aura .au-ov.p3{right:16vw}.d-aura .au-ov.p4{left:7vw}}
.d-aura .au-sec{position:relative;padding-block:var(--z-sec)}
.d-aura .au-soft{background:var(--cream)}
.d-aura .au-head{display:grid;gap:20px;justify-items:start;max-width:880px;margin-bottom:clamp(44px,6vw,84px)}
.d-aura .au-head.is-center{justify-items:center;margin-inline:auto;text-align:center}
.d-aura .au-head.is-center .au-intro{margin-inline:auto}
@media (min-width:1000px){.d-aura .au-head.is-split{grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);align-items:end;gap:20px 72px;max-width:none}.d-aura .au-head.is-split .au-kick{grid-column:1/-1}.d-aura .au-head.is-split .au-intro{padding-bottom:.6em}}
.d-aura .au-intro{max-width:46ch;font-size:clamp(16.5px,1.15vw,18.5px);color:var(--dim)}
.d-aura .au-trs{border-top:1px solid var(--line)}
.d-aura .au-tr{position:relative;border-bottom:1px solid var(--line)}
.d-aura .au-tr::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:linear-gradient(90deg,#e7a9b6,#b9a5df,#a9c09c);transform:scaleX(0);transform-origin:left;transition:transform 1s var(--glide)}
.d-aura .au-tr.is-open::after{transform:none}
@media (hover:hover){.d-aura .au-tr:hover::after{transform:none}}
.d-aura .au-tr h3{font-size:inherit;line-height:inherit}
.d-aura .au-tr-btn{display:grid;grid-template-columns:clamp(40px,5vw,84px) minmax(0,1fr) auto 42px;align-items:center;gap:10px clamp(14px,2vw,32px);width:100%;min-height:clamp(86px,9vw,124px);padding:18px 0;border:0;background:none;text-align:left}
.d-aura .au-tr-n{align-self:center;font-family:var(--serif);font-size:clamp(18px,1.5vw,22px);font-style:italic;color:var(--mauve)}
.d-aura .au-tr-t{font-family:var(--serif);font-size:clamp(30px,3.6vw,58px);line-height:1.04;letter-spacing:-.012em;transition:transform .8s var(--ease),color .5s}
@media (hover:hover){.d-aura .au-tr-btn:hover .au-tr-t{transform:translateX(12px);font-style:italic;color:var(--mauve)}}
.d-aura .au-tr.is-open .au-tr-t{font-style:italic;color:var(--mauve)}
.d-aura .au-tr-meta{display:flex;align-items:center;gap:16px;justify-self:end;white-space:nowrap}
.d-aura .au-dur{display:inline-flex;align-items:center;min-height:30px;padding:0 13px;border:1px solid var(--line);border-radius:999px;font-size:13px;color:var(--dim)}
.d-aura .au-price{font-family:var(--serif);font-size:clamp(22px,1.9vw,29px);line-height:1;font-variant-numeric:tabular-nums}
.d-aura .au-plus{position:relative;flex:none;width:42px;height:42px;border:1px solid var(--line);border-radius:50%;transition:transform .8s var(--glide),background-color .5s,border-color .5s}
.d-aura .au-plus::before,.d-aura .au-plus::after{content:"";position:absolute;left:50%;top:50%;width:13px;height:1px;margin-left:-6.5px;background:currentColor}
.d-aura .au-plus::after{transform:rotate(90deg)}
.d-aura .au-tr.is-open .au-plus,.d-aura details[open]>summary .au-plus{transform:rotate(45deg);background:var(--blush);border-color:transparent}
.d-aura .au-tr-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .8s var(--glide)}
.d-aura .au-tr.is-open .au-tr-body,html:not(.demo-js) .d-aura .au-tr-body{grid-template-rows:1fr}
.d-aura .au-tr-body>div{min-height:0;overflow:hidden}
.d-aura .au-tr-in{display:grid;gap:18px;justify-items:start;padding:0 0 36px calc(clamp(40px,5vw,84px) + clamp(14px,2vw,32px));opacity:0;transition:opacity .6s var(--ease)}
.d-aura .au-tr.is-open .au-tr-in,html:not(.demo-js) .d-aura .au-tr-in{opacity:1;transition-delay:.15s}
.d-aura .au-tr-in p{max-width:58ch;color:var(--dim)}
.d-aura .au-tr-pic{width:min(100%,360px);aspect-ratio:16/10;border-radius:999px;overflow:hidden;background:var(--blush)}
.d-aura .au-tr-pic img{width:100%;height:100%;object-fit:cover}
@media (hover:hover) and (pointer:fine) and (min-width:960px){.d-aura .au-tr-pic{display:none}}
.d-aura .au-peek{display:none}
@media (hover:hover) and (pointer:fine) and (min-width:960px){.d-aura .au-peek{position:fixed;left:0;top:0;z-index:40;display:block;width:clamp(210px,17vw,290px);aspect-ratio:3/4;pointer-events:none;opacity:0;scale:.55;transition:opacity .45s var(--ease),scale .7s var(--ease);will-change:transform}.d-aura .au-peek.is-on{opacity:1;scale:1}}
.d-aura .au-peek::before{content:"";position:absolute;inset:-24%;border-radius:50%;background:radial-gradient(closest-side,var(--g-pink),rgba(255,255,255,0))}
.d-aura .au-peek figure{position:absolute;inset:0;border-radius:50%;overflow:hidden;opacity:0;transition:opacity .5s var(--ease)}
.d-aura .au-peek figure.is-cur{opacity:1}
.d-aura .au-peek img{width:100%;height:100%;object-fit:cover;scale:1.14;transition:scale 1.4s var(--ease)}
.d-aura .au-peek figure.is-cur img{scale:1}
@media (max-width:699px){.d-aura .au-tr-btn{grid-template-columns:30px minmax(0,1fr) 40px;gap:8px 12px;padding:20px 0}.d-aura .au-tr-meta{grid-column:2;grid-row:2;justify-self:start}.d-aura .au-plus{grid-column:3;grid-row:1;width:40px;height:40px}.d-aura .au-tr-t{font-size:clamp(28px,8vw,40px)}.d-aura .au-tr-in{padding-left:42px}.d-aura .au-tr-n{align-self:baseline;padding-top:.5em}}
.d-aura .au-about{display:grid;gap:clamp(56px,7vw,120px);align-items:center}
@media (min-width:1000px){.d-aura .au-about{grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)}}
.d-aura .au-about.is-solo{max-width:920px;margin-inline:auto;text-align:center;justify-items:center}
.d-aura .au-about.is-solo .au-head{justify-items:center;margin-inline:auto}
.d-aura .au-about.is-solo .au-pills{justify-content:center}
.d-aura .au-about-media{position:relative;width:min(100%,560px);margin-inline:auto;padding:0 13% 12% 0}
.d-aura .au-about-media::before{content:"";position:absolute;inset:-12% -6% -4% -16%;z-index:-1;border-radius:50%;background:radial-gradient(closest-side,var(--g-pink),rgba(255,255,255,0)),radial-gradient(closest-side at 80% 85%,var(--g-lilac),rgba(255,255,255,0))}
.d-aura .au-about-big{position:relative;aspect-ratio:4/5.3;border-radius:50%;overflow:hidden;background:var(--blush)}
.d-aura .au-about-big img{width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-aura .au-about-small{position:absolute;right:0;bottom:0;width:44%;aspect-ratio:1;border-radius:50%;overflow:hidden;border:10px solid var(--milk);background:var(--blush)}
.d-aura .au-about-small img{width:100%;height:100%;object-fit:cover}
.d-aura .au-about-media::after{content:"";position:absolute;left:-5%;top:-3%;width:96%;height:94%;border:1px solid rgba(125,79,94,.28);border-radius:50%;transform:rotate(-9deg);pointer-events:none}
.d-aura .au-about-copy{display:grid;gap:22px;align-content:center}
.d-aura .au-about-copy .au-head{margin-bottom:10px}
.d-aura .au-lead{font-family:var(--serif);font-size:clamp(24px,2.1vw,33px);line-height:1.28;letter-spacing:-.005em;color:var(--ink)}
.d-aura .au-about-copy>p:not(.au-lead){max-width:58ch;color:var(--dim)}
.d-aura .au-pills{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.d-aura .au-pills li{display:inline-flex;align-items:center;gap:10px;min-height:42px;padding:8px 18px;border-radius:999px;background:var(--blush);font-size:14.5px;line-height:1.35}
.d-aura .au-pills li:nth-child(3n+2){background:var(--lilac)}
.d-aura .au-pills li:nth-child(3n){background:var(--sage)}
.d-aura .au-state{padding-block:clamp(24px,4vw,56px)}
.d-aura .au-state-card{position:relative;display:grid;justify-items:center;gap:26px;padding:clamp(80px,11vw,170px) clamp(22px,6vw,110px);overflow:hidden;isolation:isolate;border-radius:clamp(28px,4vw,52px);background:linear-gradient(135deg,var(--blush),var(--lilac) 55%,var(--sage));text-align:center}
.d-aura .au-state-card svg{position:absolute;left:50%;top:50%;z-index:-1;width:min(120%,1100px);height:auto;transform:translate(-50%,-50%) rotate(-8deg);overflow:visible}
.d-aura .au-state-card ellipse{fill:none;stroke:rgba(125,79,94,.32);stroke-width:1;stroke-dasharray:1800;stroke-dashoffset:1800;transition:stroke-dashoffset 3s var(--glide)}
.d-aura .au-state-card.in ellipse,html:not(.demo-js) .d-aura .au-state-card ellipse{stroke-dashoffset:0}
.d-aura .au-state-card ellipse+ellipse{transition-delay:.4s;stroke:rgba(255,253,251,.8)}
.demo-js .d-aura .au-state-card[data-rv]{opacity:1;transform:none}
.d-aura .au-state h2{max-width:22ch;font-size:clamp(32px,4.4vw,70px);line-height:1.1}
.d-aura .au-steps{position:relative;display:grid;gap:clamp(30px,3vw,44px);counter-reset:au}
@media (min-width:900px){.d-aura .au-steps{grid-template-columns:repeat(var(--n,4),minmax(0,1fr))}.d-aura .au-steps::before{content:"";position:absolute;left:28px;right:0;top:28px;height:1px;background:repeating-linear-gradient(90deg,rgba(125,79,94,.4) 0 6px,transparent 6px 12px)}}
.d-aura .au-step{position:relative;display:grid;gap:14px;align-content:start}
.d-aura .au-step-n{position:relative;z-index:1;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--blush);box-shadow:0 0 0 10px var(--cream);font-family:var(--serif);font-size:24px;font-style:italic;color:var(--mauve)}
.d-aura .au-step:nth-child(3n+2) .au-step-n{background:var(--lilac)}
.d-aura .au-step:nth-child(3n) .au-step-n{background:var(--sage)}
.d-aura .au-step h3{margin-top:10px;font-size:clamp(26px,2.2vw,34px)}
.d-aura .au-step p{max-width:36ch;color:var(--dim)}
@media (max-width:899px){.d-aura .au-steps::before{content:"";position:absolute;left:28px;top:28px;bottom:28px;width:1px;background:repeating-linear-gradient(180deg,rgba(125,79,94,.4) 0 6px,transparent 6px 12px)}.d-aura .au-step{grid-template-columns:56px minmax(0,1fr);column-gap:22px}.d-aura .au-step-n{grid-row:span 2}.d-aura .au-step h3{margin-top:12px}}
.d-aura .au-moods{columns:3 240px;column-gap:clamp(14px,2vw,28px)}
.d-aura .au-moods figure{position:relative;break-inside:avoid;margin-bottom:clamp(14px,2vw,28px);overflow:hidden;background:var(--blush)}
.d-aura .au-moods img{width:100%;height:100%;object-fit:cover;transition:scale 1.4s var(--ease)}
.d-aura .au-moods figure:hover img{scale:1.06}
.d-aura .au-moods .s0{aspect-ratio:4/5;border-radius:50%}
.d-aura .au-moods .s1{aspect-ratio:4/3;border-radius:999px}
.d-aura .au-moods .s2{aspect-ratio:1;border-radius:36px}
.d-aura .au-moods .s3{aspect-ratio:3/4.3;border-radius:999px}
.d-aura .au-moods.n1{columns:1;max-width:880px;margin-inline:auto}
.d-aura .au-moods.n1 figure{aspect-ratio:16/9;border-radius:999px}
.d-aura .au-moods.n2{columns:2}
@media (max-width:699px){.d-aura .au-moods{columns:2;column-gap:12px}.d-aura .au-moods figure{margin-bottom:12px}.d-aura .au-moods.n1{columns:1}}
.d-aura .au-packs{display:grid;gap:clamp(16px,2vw,26px);grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))}
.d-aura .au-pack{position:relative;display:grid;grid-template-rows:auto auto 1fr auto;gap:18px;padding:clamp(28px,3vw,44px);border-radius:34px;background:var(--blush)}
.d-aura .au-pack:nth-child(3n+2){background:var(--lilac)}
.d-aura .au-pack:nth-child(3n){background:var(--sage)}
.d-aura .au-pack.is-featured{background:var(--paper);box-shadow:inset 0 0 0 1px var(--mauve),0 40px 80px -50px rgba(53,41,46,.4)}
.d-aura .au-tag{justify-self:start;display:inline-flex;align-items:center;min-height:30px;padding:0 14px;border-radius:999px;background:var(--mauve);color:var(--milk);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.d-aura .au-pack h3{font-size:clamp(28px,2.4vw,38px)}
.d-aura .au-pack-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;color:var(--dim)}
.d-aura .au-pack-price b{font-family:var(--serif);font-size:clamp(42px,4vw,62px);font-weight:400;line-height:1;color:var(--ink)}
.d-aura .au-pack>p{color:var(--dim)}
.d-aura .au-pack ul{display:grid;gap:10px;align-content:start;padding-top:18px;border-top:1px solid var(--line)}
.d-aura .au-pack li{position:relative;padding-left:22px}
.d-aura .au-pack li::before{content:"";position:absolute;left:0;top:.62em;width:7px;height:10px;border-radius:50%;background:var(--mauve);opacity:.55}
.d-aura .au-note-line{margin-top:clamp(24px,3vw,36px);font-size:14.5px;color:var(--dim)}
.d-aura .au-faq{display:grid;gap:clamp(40px,5vw,90px)}
@media (min-width:1000px){.d-aura .au-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-aura .au-faq>.au-head{position:sticky;top:calc(var(--hd) + 40px)}}
.d-aura .au-acc{border-top:1px solid var(--line)}
.d-aura .au-acc details{border-bottom:1px solid var(--line)}
.d-aura .au-acc summary{display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:44px;padding:clamp(20px,2vw,28px) 0;cursor:pointer;list-style:none;font-family:var(--serif);font-size:clamp(21px,1.8vw,27px);line-height:1.25;transition:color .4s}
.d-aura .au-acc summary::-webkit-details-marker{display:none}
.d-aura .au-acc summary:hover{color:var(--mauve)}
.d-aura .au-acc summary .au-plus{width:38px;height:38px}
.d-aura .au-acc details>p{max-width:62ch;padding:0 56px 28px 0;color:var(--dim);animation:au-up .8s var(--ease)}
.d-aura .au-book{display:grid;gap:clamp(44px,5vw,96px)}
@media (min-width:1000px){.d-aura .au-book{grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);align-items:start}}
.d-aura .au-book-copy{display:grid;gap:24px;align-content:start}
.d-aura .au-book-copy .au-head{margin-bottom:0}
.d-aura .au-book-copy>p{max-width:48ch;color:var(--dim)}
.d-aura .au-panel-wrap{position:relative;isolation:isolate}
.d-aura .au-panel-wrap::before{content:"";position:absolute;inset:-14% -10%;z-index:-1;border-radius:50%;background:radial-gradient(closest-side at 30% 30%,var(--g-pink),rgba(255,255,255,0)),radial-gradient(closest-side at 75% 75%,var(--g-lilac),rgba(255,255,255,0));pointer-events:none}
.d-aura .au-panel{position:relative;padding:clamp(22px,3.4vw,50px);border:1px solid var(--line);border-radius:clamp(26px,3vw,40px);background:var(--paper);box-shadow:0 50px 100px -60px rgba(53,41,46,.4)}
.d-aura .au-stepper{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:clamp(22px,3vw,34px)}
.d-aura .au-stepper button{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 18px 0 6px;border:1px solid var(--line);border-radius:999px;background:none;font-size:14px;font-weight:500;color:var(--dim);transition:background-color .5s,border-color .5s,color .5s}
.d-aura .au-stepper b{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--cream);font-family:var(--serif);font-size:17px;font-style:italic;font-weight:400;color:var(--mauve);transition:background-color .5s,color .5s}
.d-aura .au-stepper button[aria-current="step"]{border-color:transparent;background:var(--blush);color:var(--ink)}
.d-aura .au-stepper button[aria-current="step"] b{background:var(--paper)}
.d-aura .au-stepper button.is-done{color:var(--ink)}
.d-aura .au-stepper button.is-done b{background:var(--mauve);color:var(--milk)}
.d-aura .au-stepper button:disabled{cursor:default}
.d-aura .au-stepper button.is-done:hover{border-color:var(--ink)}
html:not(.demo-js) .d-aura .au-stepper,html:not(.demo-js) .d-aura .au-picks{display:none}
.d-aura .au-picks{display:none;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));margin-bottom:22px}
.d-aura .au-panel[data-at="what"] .au-picks{display:grid}
.d-aura .au-pick{position:relative;display:grid;gap:4px;align-content:center;min-height:72px;padding:14px 48px 14px 18px;border:1px solid var(--line);border-radius:20px;background:var(--milk);text-align:left;transition:border-color .4s,background-color .4s,transform .5s var(--ease)}
.d-aura .au-pick b{font-family:var(--serif);font-size:21px;font-weight:400;line-height:1.15}
.d-aura .au-pick span{font-size:13.5px;color:var(--dim)}
.d-aura .au-pick::after{content:"";position:absolute;right:16px;top:50%;width:20px;height:20px;margin-top:-10px;border:1px solid rgba(53,41,46,.25);border-radius:50%;transition:background-color .4s,border-color .4s,box-shadow .4s}
.d-aura .au-pick:hover{border-color:rgba(53,41,46,.35)}
.d-aura .au-pick[aria-pressed="true"]{border-color:var(--mauve);background:var(--blush)}
.d-aura .au-pick[aria-pressed="true"]::after{border-color:var(--mauve);background:var(--mauve);box-shadow:inset 0 0 0 4px var(--blush)}
.d-aura .au-panel.is-shake .au-picks{animation:au-shake .5s var(--ease)}
.d-aura .au-sum{display:grid;gap:4px;margin-bottom:20px;padding:16px 20px;border-radius:18px;background:var(--cream)}
.d-aura .au-sum small{font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
.d-aura .au-sum span{font-family:var(--serif);font-size:21px;line-height:1.3}
.d-aura .z-field.is-off,.d-aura .z-chipset.is-off,.d-aura .au-panel.has-picks .z-field.is-svc{display:none}
.d-aura .au-step-nav{display:flex;align-items:center;justify-content:space-between;gap:12px}
.d-aura .au-step-nav .au-next{margin-left:auto;min-width:180px}
.d-aura .au-prev{display:inline-flex;align-items:center;min-height:48px;padding:0 4px;border:0;background:none;font-size:15px;font-weight:500;color:var(--dim);text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.d-aura .au-prev:hover{color:var(--ink)}
.d-aura .z-form{gap:20px}
.d-aura .z-field label,.d-aura .z-chipset legend{font-size:12px;font-weight:600;letter-spacing:.14em;color:var(--dim)}
.d-aura .z-field input,.d-aura .z-field select,.d-aura .z-field textarea{border-color:rgba(53,41,46,.18);background:var(--milk);transition:border-color .4s,box-shadow .4s,background-color .4s}
.d-aura .z-field select{padding-right:40px;background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 15px) 52%;background-size:5px 5px;background-repeat:no-repeat}
.d-aura .z-field input:focus,.d-aura .z-field select:focus,.d-aura .z-field textarea:focus{border-color:var(--mauve);background-color:var(--paper);box-shadow:0 0 0 4px rgba(125,79,94,.13);outline:none}
.d-aura .z-field [aria-invalid="true"]{border-color:#a23d55;box-shadow:0 0 0 4px rgba(162,61,85,.1)}
.d-aura .form-note{color:var(--dim)}
.d-aura .form-status{border-radius:16px;border-color:var(--mauve);background:var(--blush)}
.d-aura .au-visit{display:grid;gap:clamp(40px,5vw,96px)}
@media (min-width:1000px){.d-aura .au-visit{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.d-aura .au-visit.is-solo{grid-template-columns:minmax(0,1fr);max-width:820px}
.d-aura .au-visit-copy{display:grid;gap:24px;align-content:start}
.d-aura .au-visit-copy .au-head{margin-bottom:0}
.d-aura .au-visit-copy>p{max-width:50ch;color:var(--dim)}
.d-aura .au-card{position:relative;padding:clamp(26px,3.4vw,48px);border-radius:clamp(26px,3vw,38px);background:var(--paper);box-shadow:0 40px 90px -60px rgba(53,41,46,.4)}
.d-aura .au-card-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 18px;margin-bottom:14px}
.d-aura .au-card-top h3{font-size:clamp(26px,2.2vw,34px)}
.d-aura .z-hours{border-top:1px solid var(--z-line)}
.d-aura .z-hours div{align-items:baseline;padding:15px 0;transition:background-color .5s}
.d-aura .z-hours dt{font-weight:500}
.d-aura .z-hours dd{font-variant-numeric:tabular-nums}
.d-aura .z-hours div.is-today{margin-inline:-14px;padding-inline:14px;border-radius:14px;border-bottom-color:transparent;background:var(--blush)}
.d-aura .z-hours div.is-today dd{color:var(--ink)}
.d-aura .au-book-copy .z-hours{max-width:440px}
.d-aura .z-reach{gap:4px}
.d-aura .z-reach a{font-family:var(--serif);font-size:22px;line-height:1.3}
.d-aura .z-reach .z-route{font-family:var(--sans);font-size:15px;font-weight:500;color:var(--mauve)}
.d-aura .au-team{display:grid;gap:clamp(36px,4vw,56px) clamp(18px,2.4vw,36px);grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))}
.d-aura .au-member{display:grid;gap:10px;justify-items:center;align-content:start;text-align:center}
.d-aura .au-member figure,.d-aura .au-ini{position:relative;width:min(100%,280px);aspect-ratio:4/5;margin-bottom:12px;border-radius:50%;overflow:hidden;background:var(--blush)}
.d-aura .au-member img{width:100%;height:100%;object-fit:cover;transition:scale 1.4s var(--ease)}
.d-aura .au-member:hover img{scale:1.05}
.d-aura .au-ini{display:grid;place-items:center;background:linear-gradient(150deg,var(--blush),var(--lilac));font-family:var(--serif);font-size:clamp(54px,5vw,76px);font-style:italic;color:var(--mauve)}
.d-aura .au-member:nth-child(3n+2) .au-ini{background:linear-gradient(150deg,var(--lilac),var(--sage))}
.d-aura .au-member:nth-child(3n) .au-ini{background:linear-gradient(150deg,var(--sage),var(--blush))}
.d-aura .au-member h3{font-size:clamp(26px,2.2vw,32px)}
.d-aura .au-member p:not(.au-kick){max-width:34ch;color:var(--dim)}
.d-aura .au-member .au-kick::before{display:none}
.d-aura .au-feats{display:grid;gap:clamp(30px,3vw,48px) clamp(20px,3vw,48px);grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.d-aura .au-feats li{display:grid;gap:14px;align-content:start}
.d-aura .au-feats .au-ico{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:var(--blush);color:var(--mauve)}
.d-aura .au-feats li:nth-child(3n+2) .au-ico{background:var(--lilac)}
.d-aura .au-feats li:nth-child(3n) .au-ico{background:var(--sage)}
.d-aura .au-ico svg{width:24px;height:24px;stroke-width:1.4}
.d-aura .au-feats h3{margin-top:6px;font-size:clamp(25px,2vw,31px)}
.d-aura .au-feats p{max-width:38ch;color:var(--dim)}
.d-aura .z-head h2{font-family:var(--serif)}
.d-aura .z-card{border-radius:30px;border-color:transparent;background:var(--paper)}
.d-aura .z-card h3,.d-aura .z-grid h3,.d-aura .z-rows h3,.d-aura .z-steps h3,.d-aura .z-channel h3{font-family:var(--serif);font-weight:400}
.d-aura .z-dots b{font-weight:500}
.d-aura .z-price{font-family:var(--serif);font-size:1.2em;color:var(--ink)}
.d-aura .z-rows small,.d-aura .z-steps small{font-family:var(--serif);font-size:19px;font-style:italic;letter-spacing:0;color:var(--mauve)}
.d-aura .z-cta>.au-wrap{width:min(calc(100% - 2 * var(--pad)),1248px);padding:clamp(64px,9vw,130px) clamp(22px,5vw,80px);border-radius:clamp(28px,4vw,52px);background:linear-gradient(135deg,var(--lilac),var(--blush) 60%,var(--sage))}
.d-aura .z-cta{background:none;padding-block:clamp(24px,4vw,56px)}
.d-aura .z-cta h2{font-family:var(--serif);font-size:clamp(38px,5vw,80px);font-weight:400}
.d-aura .z-cta h2 em,.d-aura .z-show-in h2 em{font-style:italic}
.d-aura .z-showcase{margin:clamp(24px,4vw,56px) var(--pad);border-radius:clamp(28px,4vw,52px)}
.d-aura .z-showcase.has-pic::after{background:linear-gradient(180deg,rgba(53,41,46,.04) 30%,rgba(53,41,46,.72))}
.d-aura .z-show-in h2{font-family:var(--serif);font-weight:400;font-size:clamp(40px,5vw,80px)}
.d-aura .z-showcase.has-pic .au-ghost{border-color:rgba(255,255,255,.6);background:rgba(255,255,255,.12);color:#fff}
.d-aura .z-showcase.has-pic .au-ghost:hover{background:#fff;color:var(--ink)}
.d-aura .z-quotes blockquote{padding:clamp(26px,3vw,40px);border:0;border-radius:30px;background:var(--paper)}
.d-aura .z-quotes blockquote>p{font-family:var(--serif)}
.d-aura .z-ba,.d-aura .z-pic{border-radius:30px}
.d-aura .z-channel{border-color:transparent;border-radius:28px;background:var(--paper)}
.d-aura .z-channel:hover{border-color:var(--mauve)}
.d-aura .z-ico{border:0;background:var(--blush);color:var(--mauve)}
.d-aura .z-acc summary{font-family:var(--serif)}
.d-aura .au-foot{position:relative;overflow:hidden;padding:clamp(96px,12vw,170px) 0 140px;background:linear-gradient(180deg,var(--milk) 0%,var(--blush) 48%,var(--lilac) 100%)}
.d-aura .au-foot-cta{display:grid;justify-items:center;gap:26px;text-align:center}
.d-aura .au-foot-cta h2{max-width:16ch;font-size:clamp(42px,5.8vw,96px)}
.d-aura .au-foot-grid{display:grid;gap:36px 40px;margin-top:clamp(80px,9vw,130px);padding-top:clamp(40px,4vw,56px);border-top:1px solid var(--line);grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.d-aura .au-foot-grid h3{margin-bottom:14px;font-family:var(--sans);font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
.d-aura .au-foot-grid a,.d-aura .au-foot-grid span{display:block;padding:4px 0;line-height:1.5}
.d-aura .au-foot-grid a{display:flex;align-items:center;min-height:40px;padding:0;transition:color .4s,transform .7s var(--ease)}
.d-aura .au-foot-grid a:hover{color:var(--mauve);transform:translateX(6px)}
.d-aura .au-foot-grid span{color:var(--dim)}
.d-aura .au-foot-name{display:block;margin-top:clamp(56px,7vw,100px);padding-bottom:.06em;font-family:var(--serif);font-size:min(17vw,300px,calc(190vw / var(--n,8)));font-style:italic;line-height:1;letter-spacing:-.03em;text-align:center;white-space:nowrap;overflow:hidden;background:linear-gradient(90deg,#7d4f5e,#b98aa0 50%,#7d4f5e);-webkit-background-clip:text;background-clip:text;color:transparent}
.d-aura .au-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:28px;padding-top:22px;border-top:1px solid var(--line);font-size:13px;color:var(--dim)}
.d-aura .au-legal a{text-decoration:underline;text-underline-offset:3px}
@keyframes au-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@keyframes au-pop{from{opacity:0;scale:.82}to{opacity:1;scale:1}}
@keyframes au-drift{0%{transform:translate3d(0,-9px,0) rotate(-1.4deg)}100%{transform:translate3d(7px,11px,0) rotate(1.4deg)}}
@keyframes au-float{0%{transform:translate3d(0,0,0) scale(1)}100%{transform:translate3d(4%,-5%,0) scale(1.08)}}
@keyframes au-pulse{0%,100%{box-shadow:0 0 0 4px rgba(61,106,77,.14)}50%{box-shadow:0 0 0 7px rgba(61,106,77,.04)}}
@keyframes au-shake{0%,100%{transform:none}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes au-redraw{0%{transform:scaleX(1);transform-origin:right}45%{transform:scaleX(0);transform-origin:right}46%{transform-origin:left}100%{transform:scaleX(1);transform-origin:left}}
@media (max-width:599px){.d-aura{--hd:66px}.d-aura .au-hbook{min-height:44px;padding:0 18px}.d-aura .au-dots{padding:0 4px;min-width:46px;justify-content:center}.d-aura .au-dots>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.d-aura .au-sheet{width:100%;border-radius:0}.d-aura .au-stepper button:not([aria-current="step"]) span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.d-aura .au-stepper button:not([aria-current="step"]){padding-right:6px}.d-aura .au-acc details>p{padding-right:0}.d-aura .au-step-nav .au-next{min-width:0;flex:1}.d-aura .au-facts{flex-direction:column;align-items:center;gap:6px}}
@media (prefers-reduced-motion:reduce){.d-aura .au-ov,.d-aura .au-glow,.d-aura .au-now.is-open::before{animation:none}.d-aura .au-ov{translate:none}.d-aura .au-hero .au-kick,.d-aura .au-hero h1,.d-aura .au-lede,.d-aura .au-ctas,.d-aura .au-facts,.d-aura .au-ov-in,.d-aura .au-note{animation:none}.d-aura .au-state-card ellipse{stroke-dashoffset:0;transition:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Hero parallax, drawer focus, the treatment list (open/close, a photograph that follows the
 * cursor), "choose this treatment" links and the booking panel in steps. Everything degrades
 * to a plain, complete page without script.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-aura');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,fine=W.matchMedia&&W.matchMedia('(hover: hover) and (pointer: fine)').matches;
var hero=root.querySelector('.au-hero');
if(hero&&fine&&!reduce){var hx=0,hy=0,hr=0;hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();hx=(e.clientX-r.left)/r.width*2-1;hy=(e.clientY-r.top)/r.height*2-1;if(!hr)hr=requestAnimationFrame(function(){hr=0;hero.style.setProperty('--mx',hx.toFixed(3));hero.style.setProperty('--my',hy.toFixed(3))})});hero.addEventListener('pointerleave',function(){hero.style.setProperty('--mx','0');hero.style.setProperty('--my','0')})}
q('.au-dots').forEach(function(b){b.addEventListener('click',function(){if(b.getAttribute('aria-expanded')!=='true')return;var p=d.getElementById(b.getAttribute('aria-controls')),a=p&&p.querySelector('nav a');if(a)setTimeout(function(){a.focus({preventScroll:true})},380)})});
q('[data-trs]').forEach(function(list){var rows=q('.au-tr',list),peek=list.parentNode.querySelector('.au-peek'),figs=peek?q('figure',peek):[];
rows.forEach(function(r){var b=r.querySelector('.au-tr-btn');if(!b)return;b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o?'true':'false');r.classList.toggle('is-open',o)})});
if(!peek||!figs.length)return;var x=0,y=0,tx=0,ty=0,raf=0,on=false,cur=null,fresh=true;
function live(){return W.getComputedStyle(peek).display!=='none'}
function loop(){var dx=tx-x,dy=ty-y,k=reduce?1:.15;x+=dx*k;y+=dy*k;var rot=reduce?0:Math.max(-9,Math.min(9,dx*.07));peek.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+rot.toFixed(2)+'deg)';if(on||Math.abs(dx)+Math.abs(dy)>.4)raf=requestAnimationFrame(loop);else raf=0}
function aim(e){var w=peek.offsetWidth,h=peek.offsetHeight;tx=e.clientX+28;if(tx+w>W.innerWidth-16)tx=e.clientX-w-28;ty=Math.max(12,Math.min(W.innerHeight-h-12,e.clientY-h/2));if(fresh){x=tx;y=ty;fresh=false}if(!raf)raf=requestAnimationFrame(loop)}
rows.forEach(function(r){var k=r.getAttribute('data-pic');r.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse'||!live())return;if(k===null){on=false;peek.classList.remove('is-on');return}if(k!==cur){cur=k;figs.forEach(function(f){f.classList.toggle('is-cur',f.getAttribute('data-k')===k)})}on=true;peek.classList.add('is-on');aim(e)})});
list.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&on)aim(e)});
list.addEventListener('pointerleave',function(){on=false;fresh=true;peek.classList.remove('is-on')})});
q('[data-book]').forEach(function(p){var f=p.querySelector('form');if(!f)return;var order=(p.getAttribute('data-steps')||'').split(' ').filter(Boolean);
var sel=f.querySelector('select[name="service"],select[name="method"]'),picks=q('.au-pick',p);
function choose(v){if(!sel)return;sel.value=v;sel.setAttribute('aria-invalid','false');picks.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-value')===v?'true':'false')})}
picks.forEach(function(x){x.addEventListener('click',function(){choose(x.getAttribute('data-value'))})});
if(picks.length&&sel){p.classList.add('has-picks');var sf=sel.closest('.z-field');if(sf)sf.classList.add('is-svc');sel.addEventListener('change',function(){choose(sel.value)})}
if(order.length<2){p._pick=choose;return}
var stepOf=function(n){return /^(service|method)$/.test(n)?'what':/^(date|time|guests)$/.test(n)?'when':'who'};
var fields=q('.z-field',f).map(function(el){var c=el.querySelector('input,select,textarea');return{el:el,c:c,s:stepOf(c?c.name:'')}});
q('.z-chipset',f).forEach(function(el){fields.push({el:el,c:null,s:'when'})});
var sub=f.querySelector('[type="submit"]'),nav=d.createElement('div'),prev=d.createElement('button'),next=d.createElement('button');
nav.className='au-step-nav';prev.type='button';prev.className='au-prev';prev.textContent=p.getAttribute('data-prev')||'';next.type='button';next.className='btn au-btn au-next';next.textContent=p.getAttribute('data-next')||'';nav.appendChild(prev);nav.appendChild(next);if(sub)sub.parentNode.insertBefore(nav,sub);
var tabs=q('.au-stepper button',p),sum=p.querySelector('[data-sum]'),k=0;
function val(n){var c=f.querySelector('[name="'+n+'"]');return c&&c.value?c.value:''}
function summary(){if(!sum)return;var bits=[],v=sel&&sel.value,dt=val('date'),tm=val('time'),g=val('guests');if(v)bits.push(v);if(dt){var t=new Date(dt+'T12:00:00');bits.push(isNaN(t)?dt:t.toLocaleDateString(d.documentElement.lang||'nl',{weekday:'long',day:'numeric',month:'long'}))}if(tm)bits.push(tm);if(g)bits.push(g);sum.querySelector('span').textContent=bits.join(' \\u00b7 ');sum.hidden=!(order[k]==='who'&&bits.length)}
function go(n,focus){k=Math.max(0,Math.min(order.length-1,n));var s=order[k];p.setAttribute('data-at',s);
fields.forEach(function(x){x.el.classList.toggle('is-off',x.s!==s)});
tabs.forEach(function(t,j){if(j===k)t.setAttribute('aria-current','step');else t.removeAttribute('aria-current');t.disabled=j>k;t.classList.toggle('is-done',j<k)});
prev.hidden=k===0;next.hidden=k===order.length-1;if(sub)sub.hidden=k!==order.length-1;summary();
if(focus){var el=s==='what'&&picks.length?(picks.filter(function(x){return x.getAttribute('aria-pressed')==='true'})[0]||picks[0]):(fields.filter(function(x){return x.s===s&&x.c})[0]||{}).c;if(el)el.focus({preventScroll:true})}}
function ok(){var bad=null;fields.forEach(function(x){if(x.s!==order[k]||!x.c)return;var e=x.c.required&&!x.c.value;x.c.setAttribute('aria-invalid',e?'true':'false');if(e&&!bad)bad=x.c});if(!bad)return true;if(order[k]==='what'&&picks.length){picks[0].focus();p.classList.remove('is-shake');void p.offsetWidth;p.classList.add('is-shake')}else bad.focus();return false}
next.addEventListener('click',function(){if(ok())go(k+1,true)});prev.addEventListener('click',function(){go(k-1,true)});
tabs.forEach(function(t,j){t.addEventListener('click',function(){if(j<k)go(j,true)})});
f.addEventListener('input',function(e){if(e.target&&e.target.getAttribute('aria-invalid')==='true'&&e.target.value)e.target.setAttribute('aria-invalid','false')});
p._pick=function(v){choose(v);var w=order.indexOf('when');go(w>0?w:Math.min(1,order.length-1),false)};go(0,false)});
q('a[data-pick]').forEach(function(a){a.addEventListener('click',function(){var t=d.querySelector(a.getAttribute('href')),bk=t&&t.querySelector('[data-book]');if(bk&&bk._pick)bk._pick(a.getAttribute('data-pick'))})})})();`;

/** Fixed UI words of this design, per language. */
const WORDS: Record<string, { book: string; treatments: string; what: string; when: string; who: string; next: string; prev: string; pick: string; summary: string; steps: string }> = {
  nl: { book: "Boek", treatments: "Behandelingen", what: "Behandeling", when: "Moment", who: "Gegevens", next: "Volgende", prev: "Vorige", pick: "Kies deze behandeling", summary: "Uw keuze", steps: "Stappen" },
  en: { book: "Book", treatments: "Treatments", what: "Treatment", when: "Moment", who: "Details", next: "Next", prev: "Back", pick: "Choose this treatment", summary: "Your choice", steps: "Steps" },
  de: { book: "Buchen", treatments: "Behandlungen", what: "Behandlung", when: "Termin", who: "Angaben", next: "Weiter", prev: "Zurück", pick: "Diese Behandlung wählen", summary: "Ihre Auswahl", steps: "Schritte" },
  fr: { book: "Réserver", treatments: "Soins", what: "Soin", when: "Moment", who: "Coordonnées", next: "Suivant", prev: "Retour", pick: "Choisir ce soin", summary: "Votre choix", steps: "Étapes" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const two = (n: number) => String(n).padStart(2, "0");

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
  </svg>
);

function Head({ kicker, title, intro, id, layout }: HeadProps & { layout?: "center" | "split" }) {
  return (
    <header className={`au-head${layout ? ` is-${layout}` : ""}`}>
      {kicker ? (
        <p className="au-kick" data-rv>
          {kicker}
        </p>
      ) : null}
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? (
        <p className="au-intro" data-rv>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** The section the "book" buttons lead to: booking, else contact, else the opening's own button. */
const bookHref = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact");
  return s ? `#${s.id}` : c.spec.hero.primaryCta.href;
};
const bookingOf = (c: Ctx) => c.spec.sections.find((x): x is SectionOf<"booking"> => x.type === "booking");
const bookLabel = (c: Ctx) => {
  const b = bookingOf(c);
  return !b || b.kind === "appointment" || b.kind === "reservation" ? words(c).book : c.t.submit[b.kind];
};

/** Navigation labels: the section's own title when it is short, otherwise its kind. */
const navOf = (c: Ctx) =>
  c.nav.map((n) => {
    const t = c.spec.sections.find((x) => x.id === n.id)?.title.replace(/\*/g, "");
    return { id: n.id, label: t && t.length <= 22 ? t : n.label };
  });

function Header(c: Ctx) {
  const b = c.spec.business;
  const href = bookHref(c);
  const first = b.openingHours?.find((l) => !/gesloten|closed|ferm[ée]|geschlossen/i.test(l));
  return (
    <>
      <header className="au-hdr hdr">
        <div className="au-wrap au-bar">
          <a href="#top" className="au-mark" aria-label={c.name}>
            <Emblem c={c} />
            {c.name}
          </a>
          <div className="au-hdr-r">
            <a href={href} className="btn au-btn au-hbook">
              {bookLabel(c)}
            </a>
            <button type="button" className="au-dots menu-btn" aria-expanded="false" aria-controls="au-drawer">
              <span data-label data-open={c.t.menu} data-close={c.t.close}>
                {c.t.menu}
              </span>
              <i aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
              </i>
            </button>
          </div>
        </div>
      </header>
      <div id="au-drawer" className="au-drawer" inert>
        <div className="au-scrim" data-menu-close aria-hidden="true" />
        <div className="au-sheet" role="dialog" aria-modal="true" aria-label={c.t.menu}>
          <nav aria-label={c.t.menu} data-nav>
            {navOf(c).map((n, k) => (
              <a key={n.id} href={`#${n.id}`} style={i(k)}>
                <i>{two(k + 1)}</i>
                <b>{n.label}</b>
              </a>
            ))}
          </nav>
          <div className="au-sheet-foot">
            <NowBadge c={c} className="au-now" />
            {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
            {first ? <span>{first}</span> : null}
            {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
            {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
            <a href={href} className="btn au-btn">
              {c.spec.hero.primaryCta.label} <Arrow />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const b = c.spec.business;
  const main = c.photo(hero.image);
  const pics: Photo[] = main ? [main] : [];
  while (pics.length && pics.length < 4) {
    const p = c.spare();
    if (!p) break;
    pics.push(p);
  }
  // One photograph takes the second place (low right), so it never sits under the headline.
  const places = pics.length === 1 ? ["p2"] : ["p1", "p2", "p3", "p4"];
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 46 ? "is-s" : plain.length > 24 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const kicker = [hero.eyebrow, b.city && !hero.eyebrow.toLowerCase().includes(b.city.toLowerCase()) ? b.city : ""].filter(Boolean).join(" · ");
  return (
    <section className="au-hero">
      <span className="au-glow g1" aria-hidden="true" />
      <span className="au-glow g2" aria-hidden="true" />
      <span className="au-glow g3" aria-hidden="true" />
      <div className="au-wrap au-hero-in">
        {kicker ? <p className="au-kick">{kicker}</p> : null}
        <h1 className={size}>{em(hero.headline)}</h1>
        <p className="au-lede">{hero.subheadline}</p>
        <div className="au-ctas">
          <a href={hero.primaryCta.href} className="btn au-btn">
            {hero.primaryCta.label} <Arrow />
          </a>
          {hero.secondaryCta ? (
            <a href={hero.secondaryCta.href} className="au-link">
              {hero.secondaryCta.label} <Arrow />
            </a>
          ) : null}
        </div>
      </div>
      {pics.length ? (
        <div className={`au-orbit n${pics.length}`}>
          {pics.map((p, n) => (
            <figure key={n} className={`au-ov ${places[n]}`}>
              <span className="au-ov-in">
                <Pic p={p} eager={n === 0} sizes="(min-width: 960px) 16vw, 40vw" />
              </span>
              {n === 0 && hero.note ? (
                <figcaption className="au-note" aria-hidden="true">
                  {hero.note}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : null}
      {facts.length ? (
        <div className="au-wrap">
          <dl className="au-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const tag = b.tagline && b.tagline !== c.spec.hero.headline.replace(/\*/g, "") ? b.tagline : c.spec.hero.headline;
  return (
    <footer className="au-foot">
      <div className="au-wrap">
        <div className="au-foot-cta">
          <p className="au-kick" data-rv>
            {c.spec.hero.eyebrow || c.name}
          </p>
          <h2 data-rv>{em(tag)}</h2>
          <p data-rv>
            <a href={bookHref(c)} className="btn au-btn">
              {c.spec.hero.primaryCta.label} <Arrow />
            </a>
          </p>
        </div>
        <div className="au-foot-grid">
          <div>
            <h3>{c.t.explore}</h3>
            <nav aria-label={c.t.explore} data-nav>
              {navOf(c).map((n) => (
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
        <p className="au-foot-name" aria-hidden="true" style={{ ["--n" as string]: Math.max(5, c.name.length) }}>
          {c.name}
        </p>
        <Legal c={c} className="au-legal" />
      </div>
    </footer>
  );
}

/** Duration and price of a treatment, matched by name (for the booking choices). */
const offerOf = (c: Ctx, name: string) => {
  for (const s of c.spec.sections) if (s.type === "services") for (const it of s.items) if (it.title.trim().toLowerCase() === name.trim().toLowerCase()) return [it.duration, it.price].filter(Boolean).join(" · ");
  return "";
};

function Booking(s: SectionOf<"booking">, c: Ctx) {
  const w = words(c);
  const hasHours = c.spec.sections.some((x) => x.type === "hours");
  const what = ((s.kind === "appointment" || s.kind === "quote") && s.options.length > 0) || s.kind === "order";
  const when = s.kind === "appointment" || s.kind === "reservation";
  const steps = [what ? { k: "what", label: s.kind === "appointment" ? w.what : s.kind === "order" ? c.t.kick.order : c.t.service } : null, when ? { k: "when", label: w.when } : null, { k: "who", label: w.who }].filter((x): x is { k: string; label: string } => Boolean(x));
  const picks = (s.kind === "appointment" || s.kind === "quote") && s.options.length > 0 && s.options.length <= 10 ? s.options : [];
  return (
    <section className="au-sec" id={s.id}>
      <div className="au-wrap au-book">
        <div className="au-book-copy">
          <Head kicker={c.t.kick.booking} title={s.title} />
          {s.body ? <p data-rv>{s.body}</p> : null}
          <NowBadge c={c} className="au-now" />
          {!hasHours ? <Hours c={c} /> : null}
          <Reach c={c} />
        </div>
        <div className="au-panel-wrap" data-rv>
          <div className="au-panel" data-book={steps.length > 1 ? "" : undefined} data-steps={steps.map((x) => x.k).join(" ")} data-at={steps[0].k} data-next={w.next} data-prev={w.prev}>
            {steps.length > 1 ? (
              <ol className="au-stepper" aria-label={w.steps}>
                {steps.map((x, n) => (
                  <li key={x.k}>
                    <button type="button" aria-current={n === 0 ? "step" : undefined} disabled={n > 0}>
                      <b aria-hidden="true">{n + 1}</b>
                      <span>{x.label}</span>
                    </button>
                  </li>
                ))}
              </ol>
            ) : null}
            {picks.length && steps.length > 1 ? (
              <div className="au-picks" role="group" aria-label={steps[0].label}>
                {picks.map((o) => {
                  const meta = offerOf(c, o);
                  return (
                    <button key={o} type="button" className="au-pick" data-value={o} aria-pressed="false">
                      <b>{o}</b>
                      {meta ? <span>{meta}</span> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
            {steps.length > 1 ? (
              <p className="au-sum" data-sum aria-live="polite" hidden>
                <small>{w.summary}</small>
                <span />
              </p>
            ) : null}
            <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />
          </div>
        </div>
      </div>
    </section>
  );
}

export const aura: Family = {
  key: "aura",
  root: "d-aura",
  fonts: ["Instrument Serif", "Figtree"],
  themeColor: "#fbf8f5",
  accent: "#7d4f5e",
  onAccent: "#fbf8f5",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "au-wrap", eyebrow: "au-kick", btn: "au-btn", btnAlt: "au-ghost", btnText: "au-link" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    services: (s, c) => {
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const book = bookingOf(c);
      const pickable = book && (book.kind === "appointment" || book.kind === "quote") ? new Set(book.options.map((o) => o.trim().toLowerCase())) : null;
      const href = bookHref(c);
      return (
        <section className="au-sec" id={s.id}>
          <div className="au-wrap">
            <Head kicker={words(c).treatments} title={s.title} intro={s.intro} layout="split" />
            <ol className="au-trs" data-trs>
              {s.items.map((it, n) => {
                const p = pics[n];
                const pick = pickable?.has(it.title.trim().toLowerCase());
                return (
                  <li key={n} className="au-tr" data-pic={p ? String(n) : undefined} data-rv style={i(n % 5)}>
                    <h3>
                      <button type="button" className="au-tr-btn" aria-expanded="false" aria-controls={`${s.id}-t${n}`}>
                        <span className="au-tr-n" aria-hidden="true">
                          {two(n + 1)}
                        </span>
                        <span className="au-tr-t">{it.title}</span>
                        {it.duration || it.price ? (
                          <span className="au-tr-meta">
                            {it.duration ? <span className="au-dur">{it.duration}</span> : null}
                            {it.price ? <span className="au-price">{it.price}</span> : null}
                          </span>
                        ) : (
                          <span />
                        )}
                        <i className="au-plus" aria-hidden="true" />
                      </button>
                    </h3>
                    <div className="au-tr-body" id={`${s.id}-t${n}`}>
                      <div>
                        <div className="au-tr-in">
                          {p ? (
                            <figure className="au-tr-pic">
                              <Pic p={p} sizes="(min-width: 700px) 360px, 86vw" />
                            </figure>
                          ) : null}
                          <p>{it.description}</p>
                          {href.startsWith("#") ? (
                            <a href={href} className="au-link" data-pick={pick ? it.title : undefined}>
                              {pick ? words(c).pick : bookLabel(c)} <Arrow />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            {pics.some(Boolean) ? (
              <div className="au-peek" aria-hidden="true">
                {pics.map((p, n) =>
                  p ? (
                    <figure key={n} data-k={n}>
                      <Pic p={p} sizes="290px" />
                    </figure>
                  ) : null,
                )}
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    about: (s, c) => {
      const p = c.photo(s.image);
      const small = p ? c.spare() : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="au-sec" id={s.id}>
          <div className={`au-wrap au-about${p ? "" : " is-solo"}`}>
            {p ? (
              <div className="au-about-media" data-rv>
                <figure className="au-about-big" data-px>
                  <Pic p={p} sizes="(min-width: 1000px) 36vw, 80vw" />
                </figure>
                {small ? (
                  <figure className="au-about-small">
                    <Pic p={small} sizes="(min-width: 1000px) 16vw, 36vw" />
                  </figure>
                ) : null}
              </div>
            ) : null}
            <div className="au-about-copy">
              <Head kicker={c.t.kick.about} title={s.title} />
              <p className="au-lead" data-rv>
                {first}
              </p>
              {rest.map((x, n) => (
                <p key={n} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="au-pills" data-rv>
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
    statement: (s) => (
      <section className="au-state" id={s.id}>
        <div className="au-wrap">
          <div className="au-state-card" data-rv>
            <svg viewBox="0 0 1000 420" aria-hidden="true">
              <ellipse cx="500" cy="210" rx="480" ry="190" />
              <ellipse cx="500" cy="210" rx="400" ry="200" transform="rotate(14 500 210)" />
            </svg>
            {s.note ? <p className="au-kick">{s.note}</p> : null}
            <h2>{em(s.title)}</h2>
          </div>
        </div>
      </section>
    ),
    process: (s, c) => (
      <section className="au-sec au-soft" id={s.id}>
        <div className="au-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} layout="split" />
          <ol className="au-steps" style={{ ["--n" as string]: s.steps.length > 4 ? 3 : s.steps.length }}>
            {s.steps.map((st, n) => (
              <li key={n} className="au-step" data-rv style={i(n % 4)}>
                <span className="au-step-n" aria-hidden="true">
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
        <section className="au-sec" id={s.id}>
          <div className="au-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} layout="center" />
            <div className={`au-moods n${Math.min(pics.length, 3)}`}>
              {pics.map((p, n) => (
                <figure key={n} className={`s${n % 4}`} data-rv style={i(n % 3)}>
                  <Pic p={p} sizes="(min-width: 900px) 30vw, 48vw" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    },
    packages: (s, c) => (
      <section className="au-sec" id={s.id}>
        <div className="au-wrap">
          <Head kicker={c.t.kick.packages} title={s.title} intro={s.intro} layout="split" />
          <div className="au-packs">
            {s.items.map((it, n) => (
              <article key={n} className={`au-pack${it.featured ? " is-featured" : ""}`} data-rv style={i(n % 3)}>
                <div style={{ display: "grid", gap: 14 }}>
                  {it.featured ? <span className="au-tag">{c.t.popular}</span> : null}
                  <h3>{it.name}</h3>
                </div>
                <p className="au-pack-price">
                  {it.price ? (
                    <>
                      <b>{it.price}</b>
                      {it.unit ? <span>{it.unit}</span> : null}
                    </>
                  ) : (
                    <span>{c.t.onRequest}</span>
                  )}
                </p>
                {it.description ? <p>{it.description}</p> : <span />}
                {it.features.length ? (
                  <ul>
                    {it.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
          {s.note ? (
            <p className="au-note-line" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    faq: (s, c) => (
      <section className="au-sec au-soft" id={s.id}>
        <div className="au-wrap au-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="au-acc" data-acc>
            {s.items.map((it, n) => (
              <details key={n} data-rv style={i(n % 4)}>
                <summary>
                  <span>{it.q}</span>
                  <i className="au-plus" aria-hidden="true" />
                </summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    ),
    booking: Booking,
    hours: (s, c) => (
      <section className="au-sec" id={s.id}>
        <div className="au-wrap au-visit">
          <div className="au-visit-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="au-card" data-rv>
            <div className="au-card-top">
              <h3>{c.t.hours}</h3>
              <NowBadge c={c} className="au-now" />
            </div>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p className="z-note">{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    contact: (s, c) => {
      const hours = !c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") && c.spec.business.openingHours?.length;
      const side = s.showForm || hours;
      return (
        <section className="au-sec au-soft" id={s.id}>
          <div className={`au-wrap au-visit${side ? "" : " is-solo"}`}>
            <div className="au-visit-copy">
              <Head kicker={c.t.kick.contact} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              <Reach c={c} />
              {s.showForm && hours ? <Hours c={c} /> : null}
            </div>
            {s.showForm ? (
              <div className="au-card" data-rv>
                <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
              </div>
            ) : hours ? (
              <div className="au-card" data-rv>
                <div className="au-card-top">
                  <h3>{c.t.hours}</h3>
                  <NowBadge c={c} className="au-now" />
                </div>
                <Hours c={c} />
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    team: (s, c) => (
      <section className="au-sec" id={s.id}>
        <div className="au-wrap">
          <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} layout="center" />
          <ul className="au-team">
            {s.members.map((m, n) => {
              const p = c.photo(m.image);
              const ini = m.name
                .split(/\s+/)
                .filter((x) => /^\p{L}/u.test(x))
                .slice(0, 2)
                .map((x) => x.charAt(0).toUpperCase())
                .join("");
              return (
                <li key={n} className="au-member" data-rv style={i(n % 3)}>
                  {p ? (
                    <figure>
                      <Pic p={p} sizes="(min-width: 900px) 22vw, 70vw" />
                    </figure>
                  ) : (
                    <span className="au-ini" aria-hidden="true">
                      {ini || m.name.charAt(0)}
                    </span>
                  )}
                  <p className="au-kick">{m.role}</p>
                  <h3>{m.name}</h3>
                  {m.bio ? <p>{m.bio}</p> : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    ),
    features: (s, c) => (
      <section className="au-sec" id={s.id}>
        <div className="au-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} layout="split" />
          <ul className="au-feats">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <span className="au-ico" aria-hidden="true">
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

