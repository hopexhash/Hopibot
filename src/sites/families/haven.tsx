import type { SiteSection } from "@/lib/site-spec";
import { Btn, DemoForm, em, heroFacts, Hours, i, Icon, Legal, long, Pic, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Haven: an original template (no portfolio demo). Luxury real estate set like a property
 * magazine: warm stone paper, deep forest ink and a brass hairline, a high-contrast Caslon for
 * the headlines and a precise grotesk for the facts. Signature details: a two-tier header (a
 * thin utility row that slides away, a main row with the name centred between the links) and
 * an ink sheet on the phone; an editorial opening with a tall photograph and a "find" panel
 * that filters the listings below it; listings in a magazine grid (one wide, then three) with
 * a sticky filter bar, sorting and live counts; every listing opens as a slide-over detail
 * view that can be linked to directly (#hash), stepped through and passed on to the viewing
 * request. Services show their photograph beside the list as you move through it. Made for
 * estate agents, architects, interior studios and other businesses with a portfolio to show.
 */

const CSS = `
.d-haven{--stone:#e8e3da;--paper:#f4f1eb;--chalk:#fbfaf6;--sand:#ddd6ca;--ink:#18201d;--text:#2b322f;--forest:#1f2e28;--forest2:#2a3d35;--brass:#b08d57;--brass-d:#74572a;--brass-l:#c9a66b;--cream:#efe9de;--dim:#585e59;--dim-d:#aab1a9;--line:rgba(24,32,29,.15);--line2:rgba(24,32,29,.3);--disp:"Libre Caslon Display",Georgia,serif;--body:"Manrope",system-ui,sans-serif;--pad:clamp(20px,4.2vw,72px);--gap:clamp(16px,2vw,32px);--ease:cubic-bezier(.22,.75,.2,1);--slow:cubic-bezier(.65,0,.2,1);--util:38px;--main:78px;--z-bg2:var(--chalk);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--brass-d);--z-on-accent:var(--chalk);--z-display:var(--disp);--z-display-weight:400;--z-radius:0;--z-field-radius:0;--z-ico-radius:50%;--z-sec:clamp(88px,10vw,168px);--z-h3:clamp(23px,1.9vw,30px);--z-statement:clamp(32px,4.4vw,70px);background:var(--stone);color:var(--text);font-family:var(--body);font-size:clamp(15.5px,1vw,17px);font-weight:400;line-height:1.68}
html{scroll-padding-top:96px}
.d-haven ::selection{background:var(--brass);color:var(--ink)}
.d-haven [hidden]{display:none!important}
.d-haven :focus-visible{outline:2px solid var(--brass-d);outline-offset:3px}
.d-haven h1,.d-haven h2,.d-haven h3{font-family:var(--disp);font-weight:400;color:var(--ink);letter-spacing:-.012em;line-height:1.04;overflow-wrap:break-word;text-wrap:balance}
.d-haven h1 em,.d-haven h2 em,.d-haven h3 em{font-style:normal;color:var(--brass-d)}
.d-haven h2{font-size:clamp(36px,4.6vw,72px)}
.d-haven h2.is-long{font-size:clamp(30px,3.4vw,52px);line-height:1.08}
.d-haven p{text-wrap:pretty}
.d-haven .hv-wrap{position:relative;width:100%;max-width:1520px;margin-inline:auto;padding-inline:var(--pad)}
.d-haven .hv-kick{display:inline-flex;align-items:center;gap:14px;font-size:11.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;line-height:1.4;color:var(--brass-d)}
.d-haven .hv-kick::before{content:"";flex:none;width:30px;height:1px;background:currentColor}
.d-haven .hv-cap{font-size:11.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;line-height:1.4}
.d-haven .hv-dark{--ink:var(--cream);--text:#dcd6cb;--dim:var(--dim-d);--brass-d:var(--brass-l);--line:rgba(239,233,222,.16);--line2:rgba(239,233,222,.32);--z-ink:var(--cream);--z-dim:var(--dim-d);--z-line:rgba(239,233,222,.16);--z-accent:var(--brass-l);--z-bg2:var(--forest2);background:var(--forest);color:var(--text)}
.d-haven .hv-light{--ink:#18201d;--text:#2b322f;--dim:#585e59;--brass-d:#74572a;--line:rgba(24,32,29,.15);--line2:rgba(24,32,29,.3);--z-ink:#18201d;--z-dim:#585e59;--z-line:rgba(24,32,29,.15);--z-accent:#74572a;--z-bg2:var(--chalk);color:var(--text)}
.d-haven .hv-paper{background:var(--paper)}
@media (prefers-reduced-motion:no-preference){
.demo-js .d-haven [data-rv]{transform:translateY(22px);transition:opacity 1s var(--ease),transform 1.1s var(--ease);transition-delay:calc(var(--i,0) * 90ms)}
.demo-js .d-haven .hv-mask[data-rv]{opacity:1;transform:none}
.demo-js .d-haven .hv-mask[data-rv]::after{content:"";position:absolute;inset:0;z-index:2;background:var(--stone);transform-origin:50% 0;transition:transform 1.3s var(--slow);transition-delay:calc(var(--i,0) * 110ms);pointer-events:none}
.demo-js .d-haven .hv-list .hv-mask[data-rv]::after{background:var(--paper)}
.demo-js .d-haven .hv-mask[data-rv] img{transform:scale(1.12);transition:transform 1.8s var(--ease)}
.demo-js .d-haven .hv-mask[data-rv].in::after{transform:scaleY(0)}
.demo-js .d-haven .hv-mask[data-rv].in img{transform:none}
}
.d-haven .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:54px;padding:0 28px;font-family:var(--body);font-size:12.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;line-height:1.2;text-align:center;transition:background-color .4s,color .4s,border-color .4s}
.d-haven .btn svg{width:18px;height:18px;flex:none;transition:transform .5s var(--ease)}
.d-haven .btn:hover svg{transform:translateX(5px)}
.d-haven .hv-btn{background:var(--ink);color:var(--chalk)}
.d-haven .hv-btn:hover{background:var(--forest2)}
.d-haven .hv-dark .hv-btn,.d-haven .hv-btn.is-brass{background:var(--brass);color:#18201d}
.d-haven .hv-dark .hv-btn:hover,.d-haven .hv-btn.is-brass:hover{background:var(--brass-l)}
.d-haven .hv-alt{border:1px solid var(--line2);color:var(--ink)}
.d-haven .hv-alt:hover{border-color:var(--ink)}
.d-haven .hv-text{position:relative;display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:12.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
.d-haven .hv-text::after{content:"";position:absolute;left:0;right:0;bottom:9px;height:1px;background:var(--brass);transform-origin:right;transition:transform .6s var(--ease)}
.d-haven .hv-text:hover::after{transform:scaleX(.3)}
.d-haven .hv-text svg{width:16px;height:16px}

/* header: two tiers */
.d-haven .hv-hdr{position:fixed;top:0;left:0;right:0;z-index:60;color:var(--ink);transition:transform .6s var(--ease)}
.d-haven .hv-util{height:var(--util);background:var(--stone);border-bottom:1px solid var(--line);font-size:12.5px;color:var(--dim)}
.d-haven .hv-util .hv-wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;height:100%}
.d-haven .hv-util-l,.d-haven .hv-util-r{display:flex;align-items:center;gap:22px;min-width:0;white-space:nowrap}
.d-haven .hv-util-l span{overflow:hidden;text-overflow:ellipsis}
.d-haven .hv-util a{display:inline-flex;align-items:center;min-height:32px;color:var(--ink);transition:color .3s}
.d-haven .hv-util a:hover{color:var(--brass-d)}
.d-haven .hv-util .hv-util-cta{gap:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:11.5px}
.d-haven .hv-util .hv-util-cta svg{width:14px;height:14px}
.d-haven .hv-now{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--ink)}
.d-haven .hv-now::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--brass)}
.d-haven .hv-now.is-open::before{background:#5f8a5a;box-shadow:0 0 0 3px rgba(95,138,90,.2)}
.d-haven .hv-main{height:var(--main);background:var(--stone);border-bottom:1px solid transparent;transition:background-color .5s,border-color .5s,box-shadow .5s}
.d-haven .hv-main .hv-wrap{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:24px;height:100%}
.d-haven .hv-nav{display:flex;align-items:center;gap:clamp(18px,2.2vw,36px);min-width:0}
.d-haven .hv-nav-r{justify-content:flex-end}
.d-haven .hv-nav a{position:relative;display:inline-flex;align-items:center;min-height:44px;font-size:12.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;color:var(--ink)}
.d-haven .hv-nav a::after{content:"";position:absolute;left:50%;right:50%;bottom:10px;height:1px;background:var(--brass);transition:left .5s var(--ease),right .5s var(--ease)}
.d-haven .hv-nav a:hover::after{left:0;right:0}
.d-haven .hv-logo{display:grid;justify-items:center;gap:5px;min-width:0;max-width:min(34vw,440px);text-align:center;color:var(--ink)}
.d-haven .hv-logo span{display:block;max-width:100%;overflow:hidden;font-family:var(--disp);font-size:clamp(24px,2.1vw,32px);line-height:1.05;letter-spacing:.005em;white-space:nowrap;text-overflow:ellipsis}
.d-haven .hv-logo i{display:block;width:42px;height:1px;background:var(--brass)}
.d-haven .hv-burger{display:none;align-items:center;gap:14px;min-height:44px;min-width:44px;padding:0 0 0 10px;border:0;background:none;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
.d-haven .hv-burger i{position:relative;display:block;width:28px;height:9px}
.d-haven .hv-burger i::before,.d-haven .hv-burger i::after{content:"";position:absolute;left:0;right:0;height:1.5px;background:currentColor;transition:transform .5s var(--ease),top .5s var(--ease)}
.d-haven .hv-burger i::before{top:0}
.d-haven .hv-burger i::after{top:7.5px}
.d-haven .hv-burger[aria-expanded="true"] i::before{top:3.75px;transform:rotate(18deg)}
.d-haven .hv-burger[aria-expanded="true"] i::after{top:3.75px;transform:rotate(-18deg)}
.d-haven.is-scrolled .hv-hdr{transform:translateY(calc(var(--util) * -1))}
.d-haven.is-scrolled .hv-main{background:rgba(244,241,235,.95);border-bottom-color:var(--line);box-shadow:0 18px 40px -34px rgba(24,32,29,.5)}
@supports (backdrop-filter:blur(1px)){.d-haven.is-scrolled .hv-main{background:rgba(244,241,235,.86);backdrop-filter:blur(14px) saturate(1.1)}}
.d-haven.menu-open .hv-hdr{transform:translateY(calc(var(--util) * -1))}
.d-haven.menu-open .hv-main{background:var(--forest);border-bottom-color:rgba(239,233,222,.14);box-shadow:none;backdrop-filter:none;color:var(--cream)}
.d-haven.menu-open .hv-logo,.d-haven.menu-open .hv-burger{color:var(--cream)}
.d-haven .hv-sheet{position:fixed;inset:0;z-index:55;display:flex;flex-direction:column;justify-content:space-between;gap:40px;padding:calc(var(--main) + 28px) var(--pad) 110px;overflow-y:auto;overscroll-behavior:contain;background:var(--forest);color:var(--cream);clip-path:inset(0 0 100% 0);visibility:hidden;transition:clip-path .4s var(--slow),visibility 0s .4s}
.d-haven .hv-sheet.is-open{clip-path:inset(0);visibility:visible;transition:clip-path .6s var(--slow)}
.d-haven .hv-sheet nav{display:grid;border-top:1px solid rgba(239,233,222,.14)}
.d-haven .hv-sheet nav a{display:flex;align-items:baseline;gap:18px;min-height:64px;padding:12px 0;border-bottom:1px solid rgba(239,233,222,.14);font-family:var(--disp);font-size:clamp(32px,7.4vw,52px);line-height:1.08;color:var(--cream);opacity:0;transform:translateY(24px);transition:opacity .6s var(--ease),transform .8s var(--ease),color .3s}
.d-haven .hv-sheet nav a small{flex:none;width:28px;font-family:var(--body);font-size:11.5px;font-weight:700;letter-spacing:.16em;color:var(--brass-l)}
.d-haven .hv-sheet nav a:hover{color:var(--brass-l)}
.d-haven .hv-sheet.is-open nav a{opacity:1;transform:none;transition-delay:calc(.12s + var(--i,0) * 50ms)}
.d-haven .hv-sheet-foot{display:grid;gap:22px;justify-items:start;opacity:0;transition:opacity .2s}
.d-haven .hv-sheet.is-open .hv-sheet-foot{opacity:1;transition:opacity .4s .25s}
.d-haven .hv-sheet-foot .btn{background:var(--brass);color:#18201d}
.d-haven .hv-sheet-meta{display:grid;gap:4px;font-size:14px;color:var(--dim-d)}
.d-haven .hv-sheet-meta a{display:inline-flex;align-items:center;min-height:40px;color:var(--cream)}
.d-haven .hv-sheet .hv-now{color:var(--cream)}
@media (max-width:1199px){.d-haven .hv-nav{display:none}.d-haven .hv-main .hv-wrap{grid-template-columns:minmax(0,1fr) auto}.d-haven .hv-logo{justify-items:start;text-align:left;max-width:100%}.d-haven .hv-burger{display:inline-flex}}
@media (min-width:1200px){.d-haven .hv-sheet{display:none}}
@media (max-width:759px){.d-haven{--util:0px;--main:64px}.d-haven .hv-util{display:none}.d-haven .hv-logo span{font-size:23px}.d-haven .hv-logo i{width:30px}}
html:has(.d-haven){scroll-padding-top:96px}
@media (max-width:759px){html:has(.d-haven){scroll-padding-top:72px}}

/* opening */
.d-haven .hv-hero{position:relative;padding:calc(var(--util) + var(--main) + clamp(16px,2.6vw,40px)) 0 clamp(72px,9vw,140px)}
.d-haven .hv-hero-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:minmax(0,1fr) auto;column-gap:var(--gap)}
.d-haven .hv-hero-copy{grid-column:1/7;grid-row:1;align-self:center;display:grid;justify-items:start;gap:clamp(20px,2.4vw,32px);padding:clamp(8px,2vw,32px) clamp(0px,2vw,40px) clamp(32px,4vw,64px) 0}
.d-haven .hv-hero h1{font-size:clamp(46px,6.3vw,104px);line-height:.98;letter-spacing:-.02em;max-width:12ch}
.d-haven .hv-hero h1.is-m{font-size:clamp(40px,5.1vw,84px);max-width:14ch}
.d-haven .hv-hero h1.is-s{font-size:clamp(34px,4vw,64px);line-height:1.04;max-width:18ch}
.d-haven .hv-lede{max-width:46ch;font-size:clamp(16.5px,1.2vw,19px);line-height:1.62;color:var(--text)}
.d-haven .hv-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px 30px}
.d-haven .hv-hero-pic{position:relative;grid-column:7/13;grid-row:1/3;height:clamp(500px,calc(100svh - var(--util) - var(--main) - 200px),860px);margin:0}
.d-haven .hv-hero-pic>div{position:absolute;inset:0;overflow:hidden;background:var(--sand)}
.d-haven .hv-hero-pic img{width:100%;height:100%;object-fit:cover}
.d-haven .hv-hero-pic::after{content:"";position:absolute;inset:14px;border:1px solid rgba(251,250,246,.38);pointer-events:none}
.d-haven .hv-hero-pic figcaption{position:absolute;top:30px;right:30px;z-index:1;display:flex;align-items:center;gap:12px;max-width:calc(100% - 60px);padding:9px 16px;background:var(--chalk);font-size:12.5px;font-weight:600;color:var(--ink)}
.d-haven .hv-hero-pic figcaption::before{content:"";width:24px;height:1px;background:var(--brass)}
@media (prefers-reduced-motion:no-preference){
.demo-js .d-haven .hv-hero-copy>*{animation:hv-rise 1.1s var(--ease) both;animation-delay:calc(.15s + var(--i,0) * 110ms)}
.demo-js .d-haven .hv-hero-pic>div{animation:hv-curtain 1.5s var(--slow) .1s both}
.demo-js .d-haven .hv-hero-pic img{animation:hv-settle 2.4s var(--ease) .1s both}
.demo-js .d-haven .hv-finder{animation:hv-rise 1.1s var(--ease) .7s both}
}
@keyframes hv-rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes hv-curtain{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
@keyframes hv-settle{from{transform:scale(1.14)}to{transform:none}}
.d-haven .hv-hero-facts{grid-column:1/7;grid-row:2;align-self:end;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));border-top:1px solid var(--line2)}
.d-haven .hv-hero-facts div{display:grid;gap:4px;padding:18px 20px 0 0}
.d-haven .hv-hero-facts dt{font-size:11.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--brass-d)}
.d-haven .hv-hero-facts dd{margin:0;font-size:15px;color:var(--ink)}
.d-haven .hv-hero.no-pic .hv-hero-copy{grid-column:1/10;padding-right:0}
.d-haven .hv-hero.no-pic h1{font-size:clamp(48px,7.6vw,128px);max-width:14ch}
.d-haven .hv-hero.no-pic h1.is-m{font-size:clamp(42px,6.2vw,104px);max-width:16ch}
.d-haven .hv-hero.no-pic h1.is-s{font-size:clamp(36px,4.8vw,78px);max-width:20ch}
.d-haven .hv-hero.no-pic .hv-hero-facts{grid-column:10/13;grid-row:1;align-self:end;grid-template-columns:1fr;margin-bottom:clamp(32px,4vw,64px)}
.d-haven .hv-hero.no-pic .hv-hero-facts div{padding:16px 0;border-bottom:1px solid var(--line)}
.d-haven .hv-hero.no-pic::before{content:"";position:absolute;left:var(--pad);right:var(--pad);top:calc(var(--util) + var(--main) + 12px);height:1px;background:var(--line)}
.d-haven .hv-hero.no-pic .hv-finder{grid-column:1/13;margin-top:clamp(24px,3vw,48px);transform:none}

/* the finder */
.d-haven .hv-finder{position:relative;z-index:2;grid-column:1/12;grid-row:2;align-self:end;display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:end;gap:20px clamp(20px,2.4vw,40px);padding:clamp(22px,2.4vw,34px) clamp(22px,2.6vw,40px);background:var(--chalk);border-top:2px solid var(--brass);box-shadow:0 40px 80px -46px rgba(24,32,29,.55);transform:translateY(48px)}
.d-haven .hv-finder-cats{display:grid;gap:12px;min-width:0}
.d-haven .hv-finder-cats>p{color:var(--brass-d)}
.d-haven .hv-chips{display:flex;flex-wrap:wrap;gap:4px clamp(16px,1.8vw,26px)}
.d-haven .hv-chips button{position:relative;display:inline-flex;align-items:flex-start;gap:5px;min-height:44px;padding:6px 0;border:0;background:none;font-family:var(--disp);font-size:clamp(18px,1.4vw,22px);line-height:1.2;color:var(--dim);white-space:nowrap;transition:color .3s}
.d-haven .hv-chips button sup{font-family:var(--body);font-size:11.5px;font-weight:700;line-height:1;color:var(--brass-d);transform:translateY(4px)}
.d-haven .hv-chips button::after{content:"";position:absolute;left:0;right:0;bottom:4px;height:1px;background:var(--ink);transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ease)}
.d-haven .hv-chips button:hover{color:var(--ink)}
.d-haven .hv-chips button[aria-pressed="true"]{color:var(--ink)}
.d-haven .hv-chips button[aria-pressed="true"]::after{transform:none}
.d-haven .hv-sel{display:grid;gap:6px;min-width:0}
.d-haven .hv-sel label{font-size:11.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--dim)}
.d-haven .hv-sel select{min-height:48px;min-width:150px;padding:0 36px 0 0;border:0;border-bottom:1px solid var(--line2);border-radius:0;background:transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%2374572a' stroke-width='1.4'/%3E%3C/svg%3E") no-repeat right 4px center/12px 8px;font:inherit;font-size:15.5px;font-weight:600;color:var(--ink);-webkit-appearance:none;appearance:none;cursor:pointer}
.d-haven .hv-sel select:hover{border-bottom-color:var(--ink)}
.d-haven .hv-sel select option{color:#18201d;background:#fff}
.d-haven .hv-finder .btn b{font-weight:800}

/* section heads */
.d-haven .hv-sec{position:relative;padding-block:var(--z-sec)}
.d-haven .hv-sec[id],.d-haven .z-sec[id]{scroll-margin-top:84px}
.d-haven .hv-head{display:grid;gap:22px;margin-bottom:clamp(40px,5vw,80px)}
.d-haven .hv-head>div{display:grid;gap:20px;justify-items:start}
.d-haven .hv-head h2{max-width:16ch}
.d-haven .hv-intro{max-width:50ch;font-size:clamp(16px,1.1vw,18px);color:var(--dim)}
@media (min-width:980px){.d-haven .hv-head.has-intro{grid-template-columns:minmax(0,7fr) minmax(0,5fr);align-items:end;column-gap:var(--gap)}.d-haven .hv-head.has-intro .hv-intro{padding-bottom:10px}}
.d-haven .hv-head.is-center{justify-items:center;text-align:center}
.d-haven .hv-head.is-center>div{justify-items:center}
.d-haven .z-head .hv-kick,.d-haven .z-head .hv-cap{color:var(--brass-d)}

/* listings */
.d-haven .hv-list{background:var(--paper)}
.d-haven .hv-hero+.hv-list{padding-top:calc(var(--z-sec) + 40px)}
.d-haven .hv-bar{position:sticky;top:calc(var(--main) - 1px);z-index:5;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 32px;margin:0 calc(var(--pad) * -1) clamp(32px,4vw,56px);padding:10px var(--pad);background:var(--paper);border-block:1px solid var(--line)}
.d-haven .hv-bar .hv-chips button{font-size:clamp(19px,1.5vw,23px)}
.d-haven .hv-bar-r{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px 28px}
.d-haven .hv-bar .hv-sel select{min-width:170px;min-height:44px;font-size:14.5px}
.d-haven .hv-bar .hv-sel{grid-template-columns:auto auto;align-items:center;gap:12px}
.d-haven .hv-count{font-size:12.5px;font-weight:600;letter-spacing:.06em;color:var(--dim);white-space:nowrap;font-variant-numeric:tabular-nums}
.d-haven .hv-count b{color:var(--ink)}
.d-haven .hv-grid{--c:calc((100cqw - 11 * var(--gap)) / 12);container-type:inline-size;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(44px,5vw,80px) var(--gap)}
.d-haven .hv-item{grid-column:span 4;min-width:0}
.d-haven .hv-item.is-wide{grid-column:span 8}
.d-haven .hv-item.is-half{grid-column:span 6}
.d-haven .hv-item.is-full{grid-column:1/-1}
.d-haven .hv-item.is-gone{display:none}
.d-haven .hv-item.is-enter{animation:hv-in .7s var(--ease) both}
@keyframes hv-in{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.d-haven .hv-card{position:relative;height:100%}
.d-haven .hv-card>a{display:grid;align-content:start;gap:18px;height:100%;color:inherit}
.d-haven .hv-card-pic{position:relative;height:calc(var(--c) * 5 + var(--gap) * 3.75);margin:0;overflow:hidden;background:var(--sand)}
.d-haven .hv-card-pic>div{position:absolute;inset:0}
.d-haven .hv-card-pic img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
.d-haven .hv-card>a:hover .hv-card-pic img{transform:scale(1.045)}
.d-haven .hv-card-no{position:absolute;left:16px;top:14px;z-index:1;font-size:11.5px;font-weight:700;letter-spacing:.18em;color:#fbfaf6;text-shadow:0 1px 12px rgba(0,0,0,.35)}
.d-haven .hv-card-view{position:absolute;right:18px;bottom:18px;z-index:1;display:grid;place-items:center;width:92px;height:92px;border-radius:50%;background:var(--chalk);font-size:11.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ink);opacity:0;transform:scale(.6);transition:opacity .5s var(--ease),transform .6s var(--ease)}
.d-haven .hv-card>a:hover .hv-card-view,.d-haven .hv-card>a:focus-visible .hv-card-view{opacity:1;transform:none}
.d-haven .hv-card-body{display:grid;gap:10px}
.d-haven .hv-card-meta{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding-top:2px}
.d-haven .hv-card-meta span{color:var(--brass-d)}
.d-haven .hv-card-meta b{font-size:15.5px;font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}
.d-haven .hv-card h3{font-size:clamp(24px,2vw,32px);line-height:1.08;transition:color .3s}
.d-haven .hv-card>a:hover h3{color:var(--brass-d)}
.d-haven .hv-card-desc{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;max-width:58ch;font-size:15px;color:var(--dim)}
.d-haven .hv-facts{display:flex;flex-wrap:wrap;gap:6px 0;font-size:13.5px;font-weight:600;color:var(--ink)}
.d-haven .hv-facts li{display:inline-flex;align-items:center}
.d-haven .hv-facts li+li::before{content:"";width:1px;height:12px;margin:0 14px;background:var(--line2)}
.d-haven .hv-item.is-wide h3,.d-haven .hv-item.is-full h3{font-size:clamp(28px,2.8vw,44px)}
.d-haven .hv-item.is-half .hv-card-pic,.d-haven .hv-item.is-full .hv-card-pic{height:calc(var(--c) * 4.2 + var(--gap) * 3.2)}
.d-haven .hv-card.no-pic>a{padding:clamp(24px,2.6vw,36px);background:var(--chalk);border-top:2px solid var(--brass)}
.d-haven .hv-card.no-pic .hv-card-no{position:static;color:var(--brass-d);text-shadow:none}
.d-haven .hv-card.no-pic h3{font-size:clamp(28px,2.6vw,40px)}
.d-haven .hv-card.no-pic .hv-card-desc{-webkit-line-clamp:4}
.d-haven .hv-card.no-pic .hv-card-go{display:inline-flex;align-items:center;gap:10px;margin-top:8px;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
.d-haven .hv-card.no-pic .hv-card-go svg{width:16px;height:16px;transition:transform .5s var(--ease)}
.d-haven .hv-card.no-pic>a:hover .hv-card-go svg{transform:translateX(5px)}
.d-haven .hv-empty{display:grid;justify-items:start;gap:16px;padding:40px 0;font-family:var(--disp);font-size:clamp(22px,2vw,30px);color:var(--ink)}
.d-haven .hv-note{margin-top:clamp(40px,5vw,72px);padding-top:18px;border-top:1px solid var(--line);font-size:13.5px;color:var(--dim)}
@media (max-width:979px){.d-haven .hv-grid{--c:calc((100cqw - var(--gap)) / 2)}.d-haven .hv-item,.d-haven .hv-item.is-half{grid-column:span 6}.d-haven .hv-item.is-wide,.d-haven .hv-item.is-full{grid-column:1/-1}.d-haven .hv-card-pic{height:calc(var(--c) * 1.25)}.d-haven .hv-item.is-wide .hv-card-pic,.d-haven .hv-item.is-full .hv-card-pic,.d-haven .hv-item.is-half .hv-card-pic{height:calc(var(--c) * 1.25)}.d-haven .hv-item.is-half .hv-card-pic{height:calc(var(--c) * 1.25)}}
@media (max-width:599px){.d-haven .hv-grid{row-gap:52px}.d-haven .hv-item,.d-haven .hv-item.is-half,.d-haven .hv-item.is-wide{grid-column:1/-1}.d-haven .hv-card-pic,.d-haven .hv-item.is-wide .hv-card-pic,.d-haven .hv-item.is-full .hv-card-pic,.d-haven .hv-item.is-half .hv-card-pic{height:auto;aspect-ratio:4/3.4}.d-haven .hv-card-pic>div{position:absolute}.d-haven .hv-card-view{display:none}}

/* detail view */
.d-haven .hv-dlg{position:fixed;inset:0;z-index:90;display:flex;justify-content:flex-end}
.d-haven .hv-dlg-scrim{position:absolute;inset:0;border:0;padding:0;background:rgba(24,32,29,.56);opacity:0;cursor:pointer;transition:opacity .55s var(--ease)}
.d-haven .hv-dlg-panel{position:relative;display:flex;flex-direction:column;width:min(800px,100%);height:100%;overflow-y:auto;overscroll-behavior:contain;background:var(--paper);box-shadow:-40px 0 80px -40px rgba(0,0,0,.4);transform:translateX(102%);transition:transform .7s var(--slow);outline:none}
.d-haven .hv-dlg.is-open .hv-dlg-scrim{opacity:1}
.d-haven .hv-dlg.is-open .hv-dlg-panel{transform:none}
.d-haven .hv-dlg-bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:68px;padding:10px clamp(16px,3.4vw,40px);background:rgba(244,241,235,.94);border-bottom:1px solid var(--line)}
@supports (backdrop-filter:blur(1px)){.d-haven .hv-dlg-bar{background:rgba(244,241,235,.82);backdrop-filter:blur(14px)}}
.d-haven .hv-dlg-close{display:inline-flex;align-items:center;gap:12px;min-height:44px;padding:0;border:0;background:none;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
.d-haven .hv-dlg-close svg{width:18px;height:18px;transition:transform .5s var(--ease)}
.d-haven .hv-dlg-close:hover svg{transform:translateX(-4px)}
.d-haven .hv-dlg-step{display:flex;align-items:center;gap:8px}
.d-haven .hv-dlg-step span{min-width:58px;text-align:center;font-size:12.5px;font-weight:700;letter-spacing:.1em;color:var(--dim);font-variant-numeric:tabular-nums}
.d-haven .hv-dlg-step button{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line2);background:none;color:var(--ink);transition:background-color .3s,color .3s,border-color .3s}
.d-haven .hv-dlg-step button:hover{background:var(--ink);border-color:var(--ink);color:var(--chalk)}
.d-haven .hv-dlg-step svg{width:16px;height:16px}
.d-haven .hv-d-pic{position:relative;aspect-ratio:4/3;margin:0;overflow:hidden;background:var(--sand)}
.d-haven .hv-d-pic img{width:100%;height:100%;object-fit:cover}
@media (prefers-reduced-motion:no-preference){.d-haven .hv-dlg.is-open .hv-d-pic img{animation:hv-settle 1.6s var(--ease) both}.d-haven .hv-dlg.is-open .hv-d-in>*{animation:hv-rise .9s var(--ease) both;animation-delay:calc(.2s + var(--i,0) * 70ms)}}
.d-haven .hv-d-in{display:grid;gap:26px;padding:clamp(28px,5vw,56px) clamp(20px,5vw,56px) 140px}
.d-haven .hv-d-top{display:grid;gap:16px}
.d-haven .hv-d-in h2{font-size:clamp(36px,5vw,62px);line-height:1.02}
.d-haven .hv-d-price{font-family:var(--disp);font-size:clamp(26px,2.6vw,36px);line-height:1.1;color:var(--brass-d)}
.d-haven .hv-d-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));border-top:1px solid var(--line2);border-bottom:1px solid var(--line)}
.d-haven .hv-d-facts li{display:grid;gap:4px;padding:18px 18px 18px 0;font-family:var(--disp);font-size:clamp(20px,1.7vw,24px);line-height:1.2;color:var(--ink)}
.d-haven .hv-d-facts li+li{padding-left:18px;border-left:1px solid var(--line)}
.d-haven .hv-d-facts small{font-family:var(--body);font-size:11.5px;font-weight:700;letter-spacing:.18em;color:var(--brass-d)}
.d-haven .hv-d-lead{max-width:56ch;font-size:clamp(17px,1.3vw,19.5px);line-height:1.62;color:var(--text)}
.d-haven .hv-d-cta{display:grid;gap:20px;justify-items:start;padding:clamp(24px,3.4vw,40px);background:var(--forest);color:var(--cream)}
.d-haven .hv-d-cta p{font-family:var(--disp);font-size:clamp(24px,2.2vw,32px);line-height:1.15;color:var(--cream)}
.d-haven .hv-d-cta p em{font-style:normal;color:var(--brass-l)}
.d-haven .hv-d-cta .btn{background:var(--brass);color:#18201d}
.d-haven .hv-d-cta .btn:hover{background:var(--brass-l)}
.d-haven .hv-d-share{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;font-size:13px;color:var(--dim)}
.d-haven .hv-d-share button{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0;border:0;background:none;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
.d-haven .hv-d-share button svg{width:16px;height:16px}
.d-haven .hv-d-share [role=status]{overflow-wrap:anywhere}
.d-haven .hv-d-note{font-size:13px;color:var(--dim)}
@media (max-width:599px){.d-haven .hv-d-pic{aspect-ratio:4/3.6}.d-haven .hv-dlg-close span{display:none}.d-haven .hv-d-facts li+li{padding-left:0;border-left:0}.d-haven .hv-d-facts{grid-template-columns:1fr 1fr}.d-haven .hv-d-facts li{padding:14px 0;border-bottom:1px solid var(--line)}.d-haven .hv-d-facts li:nth-child(even){padding-left:16px;border-left:1px solid var(--line)}.d-haven .hv-d-facts li:last-child:nth-child(odd){grid-column:1/-1}}

/* statement */
.d-haven .hv-statement{text-align:center}
.d-haven .hv-statement .hv-wrap{display:grid;justify-items:center;gap:clamp(28px,3vw,44px)}
.d-haven .hv-orn{display:flex;align-items:center;gap:16px;color:var(--brass)}
.d-haven .hv-orn::before,.d-haven .hv-orn::after{content:"";width:clamp(40px,8vw,120px);height:1px;background:currentColor}
.d-haven .hv-orn i{width:7px;height:7px;background:currentColor;transform:rotate(45deg)}
.d-haven .hv-statement h2{max-width:22ch;font-size:var(--z-statement);line-height:1.1}
.d-haven .hv-statement .hv-cap{color:var(--brass-d)}

/* about */
.d-haven .hv-about{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);row-gap:56px;align-items:start}
.d-haven .hv-about-pics{position:relative;grid-column:1/7;padding-bottom:clamp(60px,8vw,140px)}
.d-haven .hv-about-pics .hv-p1{position:relative;width:84%;aspect-ratio:4/5;margin:0;overflow:hidden;background:var(--sand)}
.d-haven .hv-about-pics .hv-p2{position:absolute;right:0;bottom:0;width:46%;aspect-ratio:3/4;margin:0;overflow:hidden;background:var(--sand);outline:clamp(8px,1vw,14px) solid var(--stone)}
.d-haven .hv-about-pics img{width:100%;height:100%;object-fit:cover}
.d-haven .hv-about-copy{grid-column:8/13;display:grid;gap:22px;align-content:start;padding-top:clamp(0px,4vw,64px)}
.d-haven .hv-about-copy .hv-head{margin-bottom:8px}
.d-haven .hv-lead{font-family:var(--disp);font-size:clamp(22px,1.9vw,29px);line-height:1.3;color:var(--ink)}
.d-haven .hv-about-copy>p:not(.hv-lead){max-width:56ch;color:var(--dim)}
.d-haven .hv-ticks{display:grid;grid-template-columns:1fr 1fr;margin-top:12px;border-top:1px solid var(--line2)}
.d-haven .hv-ticks li{display:flex;gap:14px;align-items:baseline;padding:16px 16px 16px 0;border-bottom:1px solid var(--line);font-size:15px;font-weight:600;color:var(--ink)}
.d-haven .hv-ticks small{flex:none;font-family:var(--disp);font-size:16px;font-weight:400;color:var(--brass-d)}
.d-haven .hv-about.is-solo .hv-about-copy{grid-column:3/11;padding-top:0}
.d-haven .hv-about.is-solo .hv-about-cols{columns:2 300px;column-gap:var(--gap)}
.d-haven .hv-about.is-solo .hv-about-cols p{margin-bottom:1em;color:var(--dim);break-inside:avoid}

/* services */
.d-haven .hv-svc{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap)}
.d-haven .hv-svc-list{grid-column:1/8;border-top:1px solid var(--line2)}
.d-haven .hv-svc.no-pic .hv-svc-list{grid-column:1/-1}
.d-haven .hv-svc-row{position:relative;display:grid;grid-template-columns:clamp(44px,5vw,80px) minmax(0,1fr) auto;gap:8px clamp(16px,2vw,32px);align-items:baseline;padding:clamp(24px,3vw,40px) 0;border-bottom:1px solid var(--line)}
.d-haven .hv-svc-row::before{content:"";position:absolute;left:0;bottom:-1px;width:100%;height:1px;background:var(--brass-d);transform:scaleX(0);transform-origin:left;transition:transform .8s var(--ease)}
.d-haven .hv-svc-row.is-on::before{transform:none}
.d-haven .hv-svc-row>small{font-family:var(--disp);font-size:20px;color:var(--brass-d)}
.d-haven .hv-svc-row h3{font-size:clamp(28px,3vw,46px);line-height:1.05;transition:transform .6s var(--ease)}
.d-haven .hv-svc-row.is-on h3{transform:translateX(8px)}
.d-haven .hv-svc-row p{grid-column:2;max-width:54ch;color:var(--dim)}
.d-haven .hv-svc-meta{display:grid;justify-items:end;gap:2px;font-size:14px;font-weight:600;color:var(--ink);white-space:nowrap;font-variant-numeric:tabular-nums}
.d-haven .hv-svc-meta span{font-weight:500;color:var(--dim)}
.d-haven .hv-svc.no-pic .hv-svc-row{grid-template-columns:clamp(44px,5vw,80px) minmax(0,5fr) minmax(0,6fr) auto}
.d-haven .hv-svc.no-pic .hv-svc-row p{grid-column:3;grid-row:1}
.d-haven .hv-svc-fig{grid-column:9/13;position:sticky;top:120px;align-self:start;aspect-ratio:4/5;margin:0;overflow:hidden;background:var(--sand)}
.d-haven .hv-svc-fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity .9s var(--ease),transform 1.6s var(--ease)}
.d-haven .hv-svc-fig img.is-on{opacity:1;transform:none}
.d-haven .hv-svc-fig figcaption{position:absolute;left:0;right:0;bottom:0;z-index:1;padding:40px 22px 18px;background:linear-gradient(180deg,transparent,rgba(24,32,29,.6));font-family:var(--disp);font-size:22px;color:#fbfaf6}
@media (max-width:979px){.d-haven .hv-svc-list{grid-column:1/-1;grid-row:2}.d-haven .hv-svc-fig{grid-column:1/-1;grid-row:1;position:relative;top:0;aspect-ratio:16/10;margin-bottom:32px}.d-haven .hv-svc.no-pic .hv-svc-row{grid-template-columns:clamp(40px,6vw,64px) minmax(0,1fr) auto}.d-haven .hv-svc.no-pic .hv-svc-row p{grid-column:2;grid-row:auto}}
@media (max-width:599px){.d-haven .hv-svc-row,.d-haven .hv-svc.no-pic .hv-svc-row{grid-template-columns:36px minmax(0,1fr)}.d-haven .hv-svc-meta{grid-column:2;justify-items:start;display:flex;gap:12px}}

/* features */
.d-haven .hv-feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:0 var(--gap)}
.d-haven .hv-feats li{position:relative;display:grid;gap:14px;align-content:start;padding:28px 0 36px;border-top:1px solid var(--line2)}
.d-haven .hv-feats li::before{content:"";position:absolute;left:0;top:-1px;width:48px;height:2px;background:var(--brass)}
.d-haven .hv-feats-top{display:flex;justify-content:space-between;align-items:center}
.d-haven .hv-feats-top span{display:grid;place-items:center;width:46px;height:46px;border:1px solid var(--line2);border-radius:50%;color:var(--brass-d)}
.d-haven .hv-feats-top svg{width:20px;height:20px}
.d-haven .hv-feats-top small{font-family:var(--disp);font-size:18px;color:var(--brass-d)}
.d-haven .hv-feats h3{font-size:clamp(23px,1.9vw,29px)}
.d-haven .hv-feats p{max-width:44ch;color:var(--dim)}

/* process */
.d-haven .hv-proc{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap)}
.d-haven .hv-proc>.hv-head{grid-column:1/6;position:sticky;top:130px;align-self:start;grid-template-columns:1fr!important}
.d-haven .hv-proc ol{grid-column:7/13;counter-reset:s}
.d-haven .hv-proc li{display:grid;grid-template-columns:clamp(64px,7vw,110px) minmax(0,1fr);gap:8px 20px;padding:clamp(26px,3vw,40px) 0;border-top:1px solid var(--line2)}
.d-haven .hv-proc li:last-child{border-bottom:1px solid var(--line2)}
.d-haven .hv-proc li>b{grid-row:span 2;font-family:var(--disp);font-size:clamp(44px,4.6vw,72px);font-weight:400;line-height:.9;color:var(--brass)}
.d-haven .hv-proc li p{max-width:50ch;color:var(--dim)}
.d-haven .hv-proc li h3{font-size:clamp(24px,2.1vw,34px);line-height:1.1}
@media (max-width:979px){.d-haven .hv-proc>.hv-head{grid-column:1/-1;position:static}.d-haven .hv-proc ol{grid-column:1/-1}}

/* gallery */
.d-haven .hv-gal{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(14px,1.8vw,28px) var(--gap);align-items:start}
.d-haven .hv-gal figure{position:relative;margin:0;overflow:hidden;background:var(--sand)}
.d-haven .hv-gal img{width:100%;height:100%;object-fit:cover}
.d-haven .hv-gal figcaption{position:absolute;left:14px;bottom:12px;font-size:11.5px;font-weight:700;letter-spacing:.18em;color:#fbfaf6;text-shadow:0 1px 10px rgba(0,0,0,.4)}
.d-haven .hv-gal figure:nth-child(5n+1){grid-column:1/8;aspect-ratio:4/3}
.d-haven .hv-gal figure:nth-child(5n+2){grid-column:8/13;aspect-ratio:4/5;margin-top:clamp(48px,9vw,160px)}
.d-haven .hv-gal figure:nth-child(5n+3){grid-column:1/5;aspect-ratio:4/5}
.d-haven .hv-gal figure:nth-child(5n+4){grid-column:5/9;aspect-ratio:4/5;margin-top:clamp(32px,6vw,96px)}
.d-haven .hv-gal figure:nth-child(5n+5){grid-column:9/13;aspect-ratio:4/5}
.d-haven .hv-gal[data-n="1"] figure{grid-column:1/-1;aspect-ratio:21/9}
.d-haven .hv-gal[data-n="3"] figure:nth-child(3){grid-column:2/12;aspect-ratio:21/9}
.d-haven .hv-gal[data-n="4"] figure:nth-child(4){grid-column:5/13;aspect-ratio:16/10}
.d-haven .hv-gal[data-n="7"] figure:nth-child(7){grid-column:3/11;aspect-ratio:16/9}
@media (max-width:759px){.d-haven .hv-gal{grid-template-columns:1fr 1fr}.d-haven .hv-gal figure:nth-child(n){grid-column:auto;aspect-ratio:4/5;margin-top:0}.d-haven .hv-gal figure:nth-child(3n+1){grid-column:1/-1;aspect-ratio:4/3}.d-haven .hv-gal figure:nth-child(3n+2){margin-top:28px}}

/* faq */
.d-haven .hv-faq{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap)}
.d-haven .hv-faq>.hv-head{grid-column:1/6;position:sticky;top:130px;align-self:start}
.d-haven .hv-acc{grid-column:7/13;border-top:1px solid var(--line2)}
.d-haven .hv-acc details{border-bottom:1px solid var(--line)}
.d-haven .hv-acc summary{display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:44px;padding:24px 0;font-family:var(--disp);font-size:clamp(20px,1.7vw,26px);line-height:1.25;color:var(--ink);cursor:pointer;list-style:none;transition:color .3s}
.d-haven .hv-acc summary:hover{color:var(--brass-d)}
.d-haven .hv-acc summary::-webkit-details-marker{display:none}
.d-haven .hv-acc summary i{position:relative;flex:none;width:36px;height:36px;border:1px solid var(--line2);border-radius:50%;transition:background-color .4s,border-color .4s}
.d-haven .hv-acc summary i::before,.d-haven .hv-acc summary i::after{content:"";position:absolute;left:11px;right:11px;top:50%;height:1px;background:var(--ink);transition:transform .45s var(--ease)}
.d-haven .hv-acc summary i::after{transform:rotate(90deg)}
.d-haven .hv-acc details[open] summary i{background:var(--ink);border-color:var(--ink)}
.d-haven .hv-acc details[open] summary i::before,.d-haven .hv-acc details[open] summary i::after{background:var(--chalk)}
.d-haven .hv-acc details[open] summary i::after{transform:none}
.d-haven .hv-acc details>p{max-width:62ch;padding:0 56px 28px 0;color:var(--dim)}
@media (max-width:979px){.d-haven .hv-faq>.hv-head{grid-column:1/-1;position:static}.d-haven .hv-acc{grid-column:1/-1}}

/* booking, contact, hours */
.d-haven .hv-ask{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);row-gap:48px;align-items:start}
.d-haven .hv-ask-copy{grid-column:1/6;display:grid;gap:24px;align-content:start}
.d-haven .hv-ask-copy .hv-head{margin-bottom:0}
.d-haven .hv-ask-copy>p{max-width:46ch;color:var(--dim)}
.d-haven .hv-ask-card{grid-column:7/13;padding:clamp(24px,3.4vw,52px);background:var(--chalk);border-top:2px solid var(--brass);box-shadow:0 50px 90px -60px rgba(0,0,0,.5)}
.d-haven .hv-ask.is-solo .hv-ask-copy{grid-column:1/-1}
.d-haven .hv-ask.is-solo .hv-ask-copy .hv-reach{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.d-haven .hv-reach{display:grid;gap:0;font-style:normal;border-top:1px solid var(--line2)}
.d-haven .hv-reach>*{display:grid;gap:2px;padding:14px 0;border-bottom:1px solid var(--line)}
.d-haven .hv-reach small{font-size:11.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--brass-d)}
.d-haven .hv-reach b,.d-haven .hv-reach a b{font-weight:600;color:var(--ink)}
.d-haven .hv-reach a b{transition:color .3s}
.d-haven .hv-reach a:hover b{color:var(--brass-d)}
.d-haven .z-hours{border-top:1px solid var(--line2)}
.d-haven .z-hours div{align-items:baseline;padding:13px 0}
.d-haven .z-hours dt{font-family:var(--disp);font-size:19px;color:var(--ink)}
.d-haven .z-hours dd{font-size:14.5px;font-variant-numeric:tabular-nums}
.d-haven .z-hours .is-today dt,.d-haven .z-hours .is-today dd{color:var(--brass-d)}
.d-haven .z-hours .is-today dt::after{content:"";display:inline-block;width:6px;height:6px;margin:0 0 3px 10px;background:currentColor;transform:rotate(45deg)}
.d-haven .z-form .btn{background:var(--ink);color:var(--chalk)}
.d-haven .z-form .btn:hover{background:var(--forest2)}
.d-haven .z-field input,.d-haven .z-field select,.d-haven .z-field textarea{border-color:var(--line2);background:var(--chalk)}
.d-haven .z-field input:focus,.d-haven .z-field select:focus,.d-haven .z-field textarea:focus{border-color:var(--ink)}
.d-haven .z-field label{font-weight:700;letter-spacing:.14em;font-size:11.5px}
.d-haven .form-status{border-color:var(--brass)}
.d-haven .hv-visit{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);row-gap:44px;align-items:start}
.d-haven .hv-visit-copy{grid-column:1/6;display:grid;gap:24px}
.d-haven .hv-visit-copy .hv-head{margin-bottom:0}
.d-haven .hv-visit-copy>p{max-width:46ch;color:var(--dim)}
.d-haven .hv-visit-card{grid-column:7/13;display:grid;gap:18px;padding:clamp(24px,3.4vw,48px);background:var(--chalk);border-top:2px solid var(--brass)}
.d-haven .hv-visit-card>p:first-child{display:flex;justify-content:space-between;align-items:center;gap:16px;color:var(--brass-d)}
@media (max-width:979px){.d-haven .hv-ask-copy,.d-haven .hv-ask-card,.d-haven .hv-visit-copy,.d-haven .hv-visit-card{grid-column:1/-1}}

/* call to action, showcase */
.d-haven .hv-cta .hv-wrap{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);row-gap:28px;align-items:end}
.d-haven .hv-cta h2{grid-column:1/8;max-width:18ch}
.d-haven .hv-cta-side{grid-column:9/13;display:grid;gap:24px;justify-items:start}
.d-haven .hv-cta-side p{color:var(--text)}
@media (max-width:979px){.d-haven .hv-cta h2,.d-haven .hv-cta-side{grid-column:1/-1}}
.d-haven .hv-show{position:relative;padding:0}
.d-haven .hv-show-pic{position:relative;height:clamp(460px,86vh,880px);margin:0;overflow:hidden;background:var(--sand)}
.d-haven .hv-show-pic img{position:absolute;inset:-6% 0;width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%))}
.d-haven .hv-show-card{position:relative;z-index:1;display:grid;gap:20px;justify-items:start;width:min(620px,calc(100% - var(--pad)));margin:calc(clamp(120px,16vw,220px) * -1) 0 0 var(--pad);padding:clamp(28px,4vw,56px);background:var(--paper);border-top:2px solid var(--brass)}
.d-haven .hv-show-card h2{font-size:clamp(32px,3.6vw,56px)}
.d-haven .hv-show-card p{color:var(--dim)}
.d-haven .hv-show-after{height:var(--z-sec)}
.d-haven .hv-show.no-pic .hv-show-card{margin:0 auto;width:min(860px,calc(100% - var(--pad) * 2))}
.d-haven .hv-show.no-pic{padding-block:var(--z-sec)}

/* team */
.d-haven .hv-team{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:48px var(--gap)}
.d-haven .hv-team li{display:grid;gap:10px;align-content:start}
.d-haven .hv-team figure{aspect-ratio:4/5;margin:0 0 10px;overflow:hidden;background:var(--sand)}
.d-haven .hv-team img{width:100%;height:100%;object-fit:cover;filter:grayscale(.35);transition:filter .8s,transform 1.2s var(--ease)}
.d-haven .hv-team li:hover img{filter:none;transform:scale(1.03)}
.d-haven .hv-team li:not(.has-pic){padding-top:22px;border-top:1px solid var(--line2)}
.d-haven .hv-team h3{font-size:clamp(24px,2vw,30px)}
.d-haven .hv-team .hv-cap{color:var(--brass-d)}
.d-haven .hv-team p:not(.hv-cap){color:var(--dim)}

/* defaults in the house style */
.d-haven .z-card{background:var(--chalk);border-color:var(--line);border-top:2px solid var(--brass)}
.d-haven .z-pack.is-featured{background:var(--forest);border-color:var(--forest);--z-ink:var(--cream);--z-dim:var(--dim-d);--z-accent:var(--brass-l);color:var(--dim-d)}
.d-haven .z-pack.is-featured h3{color:var(--cream)}
.d-haven .z-pack.is-featured .z-ticks li::before{background:var(--brass-l)}
.d-haven .z-quotes blockquote{border-top-color:var(--line2)}
.d-haven .z-channel{background:var(--chalk);border-color:var(--line)}
.d-haven .z-channel:hover{border-color:var(--brass)}
.d-haven .z-ba{background:var(--sand)}

/* footer */
.d-haven .hv-foot{position:relative;padding:clamp(72px,9vw,140px) 0 120px;background:var(--forest);color:var(--dim-d)}
.d-haven .hv-foot-top{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:28px 48px;padding-bottom:clamp(40px,5vw,72px);border-bottom:1px solid rgba(239,233,222,.16)}
.d-haven .hv-foot-name{display:block;min-width:0;overflow:hidden;font-family:var(--disp);font-size:clamp(48px,8.6vw,150px);line-height:.95;letter-spacing:-.02em;color:var(--cream);white-space:nowrap}
.d-haven .hv-foot-top .hv-kick{margin-bottom:18px;color:var(--brass-l)}
.d-haven .hv-foot-top .btn{background:var(--brass);color:#18201d}
.d-haven .hv-foot-top .btn:hover{background:var(--brass-l)}
.d-haven .hv-foot-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:40px var(--gap);padding-block:clamp(40px,5vw,72px)}
.d-haven .hv-foot-grid>div{display:grid;gap:6px;align-content:start;font-size:14.5px}
.d-haven .hv-foot-grid h3{margin-bottom:10px;font-family:var(--body);font-size:11.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--brass-l)}
.d-haven .hv-foot-grid a{display:inline-flex;align-items:center;min-height:32px;color:var(--cream);transition:color .3s}
.d-haven .hv-foot-grid a:hover{color:var(--brass-l)}
.d-haven .hv-foot-grid p{max-width:36ch}
.d-haven .hv-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding-top:24px;border-top:1px solid rgba(239,233,222,.16);font-size:12.5px;color:var(--dim-d)}
.d-haven .hv-legal a{text-decoration:underline;text-underline-offset:3px}
@media (max-width:759px){.d-haven .hv-foot-top{grid-template-columns:1fr}}

/* tablet and phone */
@media (max-width:1099px){
.d-haven .hv-hero-copy{grid-column:1/-1;padding-right:0}
.d-haven .hv-hero-pic{grid-column:1/-1;grid-row:2;height:auto;aspect-ratio:4/3.2}
.d-haven .hv-hero-pic figcaption{top:20px;right:20px;max-width:calc(100% - 40px)}
.d-haven .hv-hero-grid{grid-template-rows:auto auto auto}
.d-haven .hv-finder{grid-column:2/-1;grid-row:3;margin-top:-90px;transform:none}
.d-haven .hv-hero-facts{grid-column:1/-1;grid-row:3;margin-top:28px}
.d-haven .hv-hero.no-pic .hv-hero-copy{grid-column:1/-1}
.d-haven .hv-hero.no-pic .hv-hero-facts{grid-column:1/-1;grid-row:2;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:0}
.d-haven .hv-hero.no-pic .hv-finder{grid-row:3;margin-top:40px}
.d-haven .hv-hero h1,.d-haven .hv-hero h1.is-m{font-size:clamp(40px,7.4vw,76px);max-width:15ch}
.d-haven .hv-hero h1.is-s{font-size:clamp(34px,5.6vw,58px)}
.d-haven .hv-about-pics{grid-column:1/-1;max-width:720px}
.d-haven .hv-about-copy,.d-haven .hv-about.is-solo .hv-about-copy{grid-column:1/-1;padding-top:0}
}
@media (max-width:759px){
.d-haven .hv-finder{grid-column:1/-1;grid-template-columns:1fr;margin:-48px 10px 0}
.d-haven .hv-chips{flex-wrap:nowrap;overflow-x:auto;margin-right:-22px;padding-right:22px;scrollbar-width:none}
.d-haven .hv-chips::-webkit-scrollbar{display:none}
.d-haven .hv-finder .btn{width:100%}
.d-haven .hv-sel select{width:100%}
.d-haven .hv-bar{position:relative;top:auto}
.d-haven .hv-bar-r{width:100%;justify-content:space-between}
.d-haven .hv-bar .hv-sel{grid-template-columns:1fr;flex:1 1 140px}
.d-haven .hv-bar .hv-sel select{min-width:0}
.d-haven .hv-ticks{grid-template-columns:1fr}
.d-haven .hv-show-card{margin:-80px 10px 0;width:auto}
.d-haven .hv-acc details>p{padding-right:0}
.d-haven .hv-hero-pic::after{inset:10px}
}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Listings: filter by category and price (from the hero's finder or the bar above the grid,
 * one shared state), sort by price, recount; the magazine rhythm (one wide, then three) is laid
 * out again over what is visible. The detail view slides over the page, can be linked to (#id),
 * stepped through, closed with Escape, keeps focus inside and gives it back to the card.
 * Services: the photograph beside the list follows the row you point at or scroll past.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-haven');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
function rhythm(list){var n=list.length;list.forEach(function(it,v){it.classList.remove('is-wide','is-half','is-full');var g=v%5,last=n-n%5;if(v>=last&&n%5===1)it.classList.add('is-full');else if(g===0)it.classList.add('is-wide');else if(v>=last&&n%5===4&&g>=2)it.classList.add('is-half');else if(v>=last&&n%5===3&&g===2)it.classList.add('is-full')})}
q('[data-hv-list]').forEach(function(sec){var id=sec.id,grid=sec.querySelector('.hv-grid');if(!grid)return;var items=q('.hv-item',sec),ctl=q('[data-hv-for="'+id+'"]'),st={cat:'all',max:0,sort:'0'},empty=sec.querySelector('[data-hv-empty]');
function apply(anim){var list=items.slice();list.sort(function(a,b){if(st.sort==='0')return a.getAttribute('data-i')-b.getAttribute('data-i');var x=+a.getAttribute('data-price')||0,y=+b.getAttribute('data-price')||0;if(!x&&!y)return a.getAttribute('data-i')-b.getAttribute('data-i');if(!x)return 1;if(!y)return -1;return st.sort==='asc'?x-y:y-x});
var now=q('.hv-item',grid);if(list.some(function(it,k){return now[k]!==it})){list.forEach(function(it){grid.appendChild(it);q('[data-rv]',it).forEach(function(r){r.classList.add('in')})})}var vis=list.filter(function(it){var p=+it.getAttribute('data-price')||0;return (st.cat==='all'||it.getAttribute('data-cat')===st.cat)&&(!st.max||(p>0&&p<=st.max))});
list.forEach(function(it){var on=vis.indexOf(it)>=0;it.classList.toggle('is-gone',!on);it.classList.remove('is-enter');if(on&&anim&&!reduce){void it.offsetWidth;it.classList.add('is-enter')}});rhythm(vis);
ctl.forEach(function(c){q('button[data-cat]',c).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-cat')===st.cat?'true':'false')});q('select[data-hv-max]',c).forEach(function(s){s.value=String(st.max)});q('select[data-hv-sort]',c).forEach(function(s){s.value=st.sort})});
q('[data-hv-n="'+id+'"]').forEach(function(n){n.textContent=vis.length});q('[data-hv-noun="'+id+'"]').forEach(function(n){n.textContent=n.getAttribute(vis.length===1?'data-one':'data-many')});if(empty)empty.hidden=vis.length>0}
ctl.forEach(function(c){q('button[data-cat]',c).forEach(function(b){b.addEventListener('click',function(){st.cat=b.getAttribute('data-cat');apply(true)})});q('select[data-hv-max]',c).forEach(function(s){s.addEventListener('change',function(){st.max=+s.value||0;apply(true)})});q('select[data-hv-sort]',c).forEach(function(s){s.addEventListener('change',function(){st.sort=s.value;apply(true)})})});
q('[data-hv-reset]',sec).forEach(function(b){b.addEventListener('click',function(){st.cat='all';st.max=0;apply(true)})});apply(false)});
var open=null,cur=null,back=null,timer=0;
function shown(sec){return q('.hv-item:not(.is-gone) .hv-card',sec)}
function show(art,focus){var sec=art.closest('[data-hv-list]'),box=sec&&sec.querySelector('[data-dlg]'),tpl=art.querySelector('template');if(!box||!tpl)return;var body=box.querySelector('[data-body]');body.innerHTML='';body.appendChild(tpl.content.cloneNode(true));var h=body.querySelector('h2');if(h)h.id=box.getAttribute('aria-labelledby');
var list=shown(sec);if(list.indexOf(art)<0)list=q('.hv-card',sec);var k=list.indexOf(art),cnt=box.querySelector('[data-dlg-count]');if(cnt)cnt.textContent=(k+1)+' / '+list.length;q('[data-step]',box).forEach(function(b){b.hidden=list.length<2});
var panel=box.querySelector('.hv-dlg-panel');panel.scrollTop=0;clearTimeout(timer);if(!open){back=d.activeElement;box.hidden=false;void box.offsetWidth;box.classList.add('is-open');d.documentElement.style.overflow='hidden'}open=box;cur=art;
try{if(location.hash!=='#'+art.id)history.replaceState(null,'','#'+art.id)}catch(e){}
if(focus!==false){var cl=box.querySelector('.hv-dlg-close');if(cl)cl.focus({preventScroll:true})}}
function hide(restore){if(!open)return;var box=open,art=cur;open=null;cur=null;box.classList.remove('is-open');d.documentElement.style.overflow='';timer=setTimeout(function(){box.hidden=true},reduce?0:700);
try{if(location.hash==='#'+art.id)history.replaceState(null,'',location.pathname+location.search)}catch(e){}
if(restore!==false){var a=art.querySelector('[data-open]')||back;if(a&&a.focus)a.focus({preventScroll:true})}}
function step(n){if(!open||!cur)return;var sec=cur.closest('[data-hv-list]'),list=shown(sec);if(list.indexOf(cur)<0)list=q('.hv-card',sec);var k=list.indexOf(cur);show(list[(k+n+list.length)%list.length],false)}
q('[data-open]').forEach(function(a){a.addEventListener('click',function(e){var art=a.closest('.hv-card');if(!art||!art.querySelector('template'))return;e.preventDefault();show(art)})});
q('[data-dlg]').forEach(function(box){q('[data-close]',box).forEach(function(b){b.addEventListener('click',function(){hide()})});q('[data-step]',box).forEach(function(b){b.addEventListener('click',function(){step(+b.getAttribute('data-step'))})});
box.addEventListener('click',function(e){var t=e.target.closest?e.target:null;if(!t)return;var cp=t.closest('[data-copy]');if(cp){var st=box.querySelector('[data-copy-status]'),url=location.href;var ok=function(){if(st)st.textContent=cp.getAttribute('data-done')},no=function(){if(st)st.textContent=url};try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(ok,no);else no()}catch(x){no()}return}
var ask=t.closest('[data-ask]');if(ask){var tg=d.getElementById((ask.getAttribute('href')||'').slice(1)),ta=tg&&tg.querySelector('textarea');if(ta&&(!ta.value||ta.getAttribute('data-auto')===ta.value)){ta.value=ask.getAttribute('data-ask');ta.setAttribute('data-auto',ta.value)}hide(false);if(tg){var f=tg.querySelector('input,select');setTimeout(function(){if(f)f.focus({preventScroll:true})},reduce?0:800)}}})});
d.addEventListener('keydown',function(e){if(!open)return;if(e.key==='Escape'){e.preventDefault();hide();return}
if(e.key==='Tab'){var fs=q('a[href],button:not([hidden]),select,input,textarea,[tabindex="0"]',open).filter(function(x){return x.offsetParent!==null});if(!fs.length)return;var a=fs[0],z=fs[fs.length-1];if(e.shiftKey&&(d.activeElement===a||!open.contains(d.activeElement))){e.preventDefault();z.focus()}else if(!e.shiftKey&&(d.activeElement===z||!open.contains(d.activeElement))){e.preventDefault();a.focus()}return}
var tag=(e.target&&e.target.tagName)||'';if(/INPUT|SELECT|TEXTAREA/.test(tag))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
function fromHash(){var h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}var el=h&&d.getElementById(h);if(el&&el.classList.contains('hv-card')&&el.querySelector('template')){show(el)}else if(open&&(!cur||h!==cur.id))hide(false)}
W.addEventListener('hashchange',fromHash);if(location.hash)fromHash();
q('[data-hv-svc]').forEach(function(s){var rows=q('.hv-svc-row',s),pics=q('.hv-svc-fig img',s),cap=s.querySelector('.hv-svc-fig figcaption');if(!pics.length)return;
function set(k){rows.forEach(function(r){r.classList.toggle('is-on',r.getAttribute('data-k')===k)});var hit=pics.some(function(p){return p.getAttribute('data-tab')===k});if(!hit)return;pics.forEach(function(p){p.classList.toggle('is-on',p.getAttribute('data-tab')===k)});var row=s.querySelector('.hv-svc-row[data-k="'+k+'"] h3');if(cap&&row)cap.textContent=row.textContent}
rows.forEach(function(r){r.addEventListener('mouseenter',function(){set(r.getAttribute('data-k'))})});
if('IntersectionObserver' in W){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(e.target.getAttribute('data-k'))})},{rootMargin:'-42% 0px -52% 0px'});rows.forEach(function(r){io.observe(r)})}})})();`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);
const Back = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12H4M10 6l-6 6 6 6" />
  </svg>
);
const Chev = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);
const LinkIco = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" />
  </svg>
);

type Words = {
  listings: string; all: string; find: string; price: string; any: string; upTo: string; show: string; one: string; many: string; sort: string; featured: string; low: string; high: string;
  showing: string; of: string; view: string; back: string; prev: string; next: string; copy: string; copied: string; interest: string; none: string; reset: string;
};
const WORDS: Record<string, Words> = {
  nl: { listings: "Aanbod", all: "Alles", find: "Zoek in het aanbod", price: "Prijs tot", any: "Elke prijs", upTo: "tot", show: "Toon", one: "resultaat", many: "resultaten", sort: "Sorteer", featured: "Uitgelicht", low: "Prijs oplopend", high: "Prijs aflopend", showing: "Toont", of: "van", view: "Bekijk", back: "Terug", prev: "Vorige", next: "Volgende", copy: "Kopieer link", copied: "Link gekopieerd", interest: "Interesse in", none: "Niets gevonden binnen deze selectie.", reset: "Toon alles" },
  en: { listings: "Listings", all: "All", find: "Search the listings", price: "Price up to", any: "Any price", upTo: "up to", show: "Show", one: "result", many: "results", sort: "Sort", featured: "Featured", low: "Price, low to high", high: "Price, high to low", showing: "Showing", of: "of", view: "View", back: "Back", prev: "Previous", next: "Next", copy: "Copy link", copied: "Link copied", interest: "Interested in", none: "Nothing found within this selection.", reset: "Show all" },
  de: { listings: "Angebot", all: "Alle", find: "Im Angebot suchen", price: "Preis bis", any: "Jeder Preis", upTo: "bis", show: "Zeige", one: "Ergebnis", many: "Ergebnisse", sort: "Sortieren", featured: "Empfohlen", low: "Preis aufsteigend", high: "Preis absteigend", showing: "Zeigt", of: "von", view: "Ansehen", back: "Zurück", prev: "Vorherige", next: "Nächste", copy: "Link kopieren", copied: "Link kopiert", interest: "Interesse an", none: "Nichts gefunden in dieser Auswahl.", reset: "Alle zeigen" },
  fr: { listings: "Biens", all: "Tout", find: "Rechercher", price: "Prix max.", any: "Tous les prix", upTo: "jusqu’à", show: "Voir", one: "résultat", many: "résultats", sort: "Trier", featured: "Sélection", low: "Prix croissant", high: "Prix décroissant", showing: "Affiche", of: "sur", view: "Voir", back: "Retour", prev: "Précédent", next: "Suivant", copy: "Copier le lien", copied: "Lien copié", interest: "Intéressé par", none: "Aucun résultat dans cette sélection.", reset: "Tout afficher" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const two = (n: number) => String(n + 1).padStart(2, "0");

function Head({ kicker, title, intro, id, center }: HeadProps & { center?: boolean }) {
  return (
    <header className={`hv-head${intro ? " has-intro" : ""}${center ? " is-center" : ""}`}>
      <div>
        {kicker ? (
          <p className="hv-kick" data-rv>
            {kicker}
          </p>
        ) : null}
        <h2 id={id} className={long(title)} data-rv>
          {em(title)}
        </h2>
      </div>
      {intro ? (
        <p className="hv-intro" data-rv>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/* ── listings: data ─────────────────────────────────────────────── */

type MenuSec = Extract<SiteSection, { type: "menu" }>;

/** Listing photographs are named after their place in the listings: art:menu<category>-<item>. */
const listRef = (cat: number, item: number) => `art:menu${cat}-${item}`;

function reserveListings(c: Ctx) {
  c.spec.sections.forEach((s) => {
    if (s.type === "menu") s.categories.forEach((cat, n) => cat.items.forEach((_, m) => c.photo(listRef(n, m))));
  });
}

const firstMenu = (c: Ctx) => c.spec.sections.find((s): s is MenuSec => s.type === "menu" && s.categories.some((cat) => cat.items.length > 0));

const slug = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "item";

/** The amount in a written price ("€ 1.250.000 k.k." → 1250000); null when there is none. */
function amount(p: string | null | undefined): number | null {
  if (!p) return null;
  const m = p.match(/(\d{1,3}(?:[.,\s ]\d{3})+|\d+)(?:[.,]\d{1,2})?/);
  if (!m) return null;
  const n = Number(m[1].replace(/[.,\s ]/g, ""));
  return n > 0 ? n : null;
}
const MONTHLY = /p\/?m\b|per maand|\/\s?mnd|p\.m\.|per month|\/\s?mo\b|monat|par mois|\/\s?mois/i;

function money(n: number, c: Ctx, sym: string) {
  const sep = c.spec.meta.lang === "en" ? "," : c.spec.meta.lang === "fr" ? " " : ".";
  return `${sym} ${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep)}`;
}

type Listing = { cat: number; m: number; k: number; name: string; description: string; price?: string | null; tags?: string[]; value: number | null; id: string; photo: Photo | null; catName: string };

function listingsOf(s: MenuSec, c: Ctx) {
  const seen = new Set<string>();
  const items: Listing[] = [];
  s.categories.forEach((cat, n) =>
    cat.items.forEach((d, m) => {
      let id = `${s.id}-${slug(d.name)}`;
      while (seen.has(id)) id += "-x";
      seen.add(id);
      items.push({ cat: n, m, k: items.length, name: d.name, description: d.description, price: d.price, tags: d.tags, value: amount(d.price), id, photo: c.photo(listRef(n, m)), catName: cat.name });
    }),
  );
  const cats = s.categories.map((cat, n) => ({ name: cat.name, n, count: cat.items.length })).filter((x) => x.count > 0);
  // A price filter only when prices are comparable: enough of them, all of the same kind (sale or rent).
  const priced = items.filter((x) => x.value);
  const monthly = priced.filter((x) => MONTHLY.test(x.price ?? "")).length;
  const comparable = priced.length >= 3 && (monthly === 0 || monthly === priced.length);
  const sym = (priced.map((x) => x.price ?? "").join(" ").match(/€|£|\$|CHF/) ?? ["€"])[0];
  let caps: number[] = [];
  if (comparable) {
    const vals = [...new Set(priced.map((x) => x.value as number))].sort((a, b) => a - b);
    const nice = (v: number) => {
      const step = 10 ** Math.floor(Math.log10(v)) / 4;
      return Math.ceil(v / step) * step;
    };
    caps = [...new Set([0.25, 0.5, 0.75].map((qv) => nice(vals[Math.max(0, Math.ceil(qv * vals.length) - 1)])))].filter((v) => v < vals[vals.length - 1]);
  }
  return { items, cats, caps, sym, sortable: comparable };
}

/** The magazine rhythm of the grid (the same rule the script applies after filtering). */
function rhythm(v: number, n: number) {
  const g = v % 5;
  const last = n - (n % 5);
  if (v >= last && n % 5 === 1) return " is-full";
  if (g === 0) return " is-wide";
  if (v >= last && n % 5 === 4 && g >= 2) return " is-half";
  if (v >= last && n % 5 === 3 && g === 2) return " is-full";
  return "";
}

/** Where a visitor asks about a listing: the booking form, else the contact section. */
const askTarget = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact" && x.showForm) ?? c.spec.sections.find((x) => x.type === "contact");
  return s ? { href: `#${s.id}`, label: c.spec.hero.primaryCta.href === `#${s.id}` ? c.spec.hero.primaryCta.label : s.type === "booking" ? c.t.submit[s.kind] : c.t.contact } : null;
};

function Chips({ c, s, cats, total }: { c: Ctx; s: MenuSec; cats: { name: string; n: number; count: number }[]; total: number }) {
  if (cats.length < 2) return null;
  return (
    <div className="hv-chips" role="group" aria-label={s.title.replace(/\*/g, "")}>
      <button type="button" aria-pressed="true" data-cat="all">
        {words(c).all}
        <sup>{total}</sup>
      </button>
      {cats.map((cat) => (
        <button key={cat.n} type="button" aria-pressed="false" data-cat={String(cat.n)}>
          {cat.name}
          <sup>{cat.count}</sup>
        </button>
      ))}
    </div>
  );
}

function PriceSelect({ c, uid, caps, sym }: { c: Ctx; uid: string; caps: number[]; sym: string }) {
  const w = words(c);
  if (!caps.length) return null;
  return (
    <div className="hv-sel">
      <label htmlFor={uid}>{w.price}</label>
      <select id={uid} data-hv-max defaultValue="0">
        <option value="0">{w.any}</option>
        {caps.map((v) => (
          <option key={v} value={String(v)}>
            {w.upTo} {money(v, c, sym)}
          </option>
        ))}
      </select>
    </div>
  );
}

/** The opening's finder: categories and price, then a link down to the filtered listings. */
function Finder({ c, s }: { c: Ctx; s: MenuSec }) {
  const w = words(c);
  const { items, cats, caps, sym } = listingsOf(s, c);
  if (cats.length < 2 && !caps.length) return null;
  return (
    <div className="hv-finder" role="search" aria-label={w.find} data-hv-for={s.id}>
      <div className="hv-finder-cats">
        <p className="hv-cap">{w.find}</p>
        {cats.length > 1 ? <Chips c={c} s={s} cats={cats} total={items.length} /> : null}
      </div>
      <PriceSelect c={c} uid={`${s.id}-hmax`} caps={caps} sym={sym} />
      <a className="btn hv-btn" href={`#${s.id}`}>
        <span>
          {w.show} <b data-hv-n={s.id}>{items.length}</b>{" "}
          <span data-hv-noun={s.id} data-one={w.one} data-many={w.many}>
            {items.length === 1 ? w.one : w.many}
          </span>
        </span>
        <Arrow />
      </a>
    </div>
  );
}

function Detail({ c, l, s, ask }: { c: Ctx; l: Listing; s: MenuSec; ask: ReturnType<typeof askTarget> }) {
  const w = words(c);
  let k = 0;
  return (
    <>
      {l.photo ? (
        <figure className="hv-d-pic">
          <Pic p={l.photo} sizes="(min-width: 800px) 800px, 100vw" />
        </figure>
      ) : null}
      <div className="hv-d-in">
        <div className="hv-d-top" style={i(k++)}>
          <p className="hv-kick">{l.catName}</p>
          <h2>{l.name}</h2>
          {l.price ? <p className="hv-d-price">{l.price}</p> : null}
        </div>
        {l.tags?.length ? (
          <ul className="hv-d-facts" style={i(k++)}>
            {l.tags.map((t, n) => (
              <li key={t}>
                <small aria-hidden="true">{ROMAN[n]}</small>
                {t}
              </li>
            ))}
          </ul>
        ) : null}
        {l.description ? (
          <p className="hv-d-lead" style={i(k++)}>
            {l.description}
          </p>
        ) : null}
        {ask ? (
          <div className="hv-d-cta" style={i(k++)}>
            <p>
              {w.interest} <em>{l.name}</em>?
            </p>
            <a className="btn" href={ask.href} data-ask={`${w.interest}: ${l.name}`}>
              {ask.label} <Arrow />
            </a>
          </div>
        ) : null}
        <div className="hv-d-share" style={i(k++)}>
          <button type="button" data-copy data-done={w.copied}>
            <LinkIco /> {w.copy}
          </button>
          <span role="status" data-copy-status />
        </div>
        {s.note ? <p className="hv-d-note">{s.note}</p> : null}
      </div>
    </>
  );
}

function Listings(s: MenuSec, c: Ctx) {
  const w = words(c);
  const { items, cats, caps, sym, sortable } = listingsOf(s, c);
  if (!items.length) return null;
  const ask = askTarget(c);
  const kicker = cats.length > 1 ? cats.slice(0, 3).map((x) => x.name).join(" · ") : (cats[0]?.name ?? w.listings);
  const bar = cats.length > 1 || caps.length > 0 || sortable;
  return (
    <section className="hv-sec hv-list" id={s.id} data-hv-list>
      <div className="hv-wrap">
        <Head kicker={kicker} title={s.title} intro={s.intro} />
        {bar ? (
          <div className="hv-bar" data-hv-for={s.id}>
            {cats.length > 1 ? <Chips c={c} s={s} cats={cats} total={items.length} /> : <span />}
            <div className="hv-bar-r">
              <PriceSelect c={c} uid={`${s.id}-max`} caps={caps} sym={sym} />
              {sortable ? (
                <div className="hv-sel">
                  <label htmlFor={`${s.id}-sort`}>{w.sort}</label>
                  <select id={`${s.id}-sort`} data-hv-sort defaultValue="0">
                    <option value="0">{w.featured}</option>
                    <option value="asc">{w.low}</option>
                    <option value="desc">{w.high}</option>
                  </select>
                </div>
              ) : null}
              <p className="hv-count" aria-live="polite">
                {w.showing} <b data-hv-n={s.id}>{items.length}</b> {w.of} {items.length}
              </p>
            </div>
          </div>
        ) : null}
        <ul className="hv-grid">
          {items.map((l, v) => (
            <li key={l.id} className={`hv-item${rhythm(v, items.length)}`} data-cat={l.cat} data-price={l.value ?? ""} data-i={l.k}>
              <article className={`hv-card${l.photo ? "" : " no-pic"}`} id={l.id}>
                <a href={`#${l.id}`} data-open aria-haspopup="dialog">
                  {l.photo ? (
                    <figure className="hv-card-pic hv-mask" data-rv style={i(v % 3)}>
                      <div>
                        <Pic p={l.photo} sizes="(min-width: 980px) 60vw, (min-width: 600px) 50vw, 100vw" />
                      </div>
                      <span className="hv-card-no" aria-hidden="true">
                        {two(l.k)}
                      </span>
                      <span className="hv-card-view" aria-hidden="true">
                        {w.view}
                      </span>
                    </figure>
                  ) : (
                    <span className="hv-card-no hv-cap" aria-hidden="true">
                      {two(l.k)}
                    </span>
                  )}
                  <div className="hv-card-body">
                    <p className="hv-card-meta">
                      <span className="hv-cap">{l.catName}</span>
                      {l.price ? <b>{l.price}</b> : null}
                    </p>
                    <h3>{l.name}</h3>
                    {l.description ? <p className="hv-card-desc">{l.description}</p> : null}
                    {l.tags?.length ? (
                      <ul className="hv-facts">
                        {l.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    ) : null}
                    {l.photo ? null : (
                      <span className="hv-card-go" aria-hidden="true">
                        {w.view} <Arrow />
                      </span>
                    )}
                  </div>
                </a>
                <template data-detail>
                  <Detail c={c} l={l} s={s} ask={ask} />
                </template>
              </article>
            </li>
          ))}
        </ul>
        <div className="hv-empty" data-hv-empty hidden>
          <p>{w.none}</p>
          <button type="button" className="btn hv-alt" data-hv-reset>
            {w.reset}
          </button>
        </div>
        {s.note ? <p className="hv-note">{s.note}</p> : null}
      </div>
      <div className="hv-dlg" data-dlg role="dialog" aria-modal="true" aria-labelledby={`${s.id}-dtitle`} hidden>
        <button type="button" className="hv-dlg-scrim" data-close tabIndex={-1} aria-label={c.t.close} />
        <div className="hv-dlg-panel">
          <div className="hv-dlg-bar">
            <button type="button" className="hv-dlg-close" data-close aria-label={w.back}>
              <Back /> <span>{w.back}</span>
            </button>
            <div className="hv-dlg-step">
              <button type="button" data-step="-1" aria-label={w.prev}>
                <Chev dir="l" />
              </button>
              <span data-dlg-count aria-live="polite" />
              <button type="button" data-step="1" aria-label={w.next}>
                <Chev dir="r" />
              </button>
            </div>
          </div>
          <div data-body />
        </div>
      </div>
    </section>
  );
}

/* ── frame ─────────────────────────────────────────────── */

/** Navigation labels: a listing section whose title is long reads "Aanbod", not the kit's "Menukaart". */
const navOf = (c: Ctx) => c.nav.map((n) => (n.label === c.t.kick.menu && c.spec.sections.some((s) => s.id === n.id && s.type === "menu") ? { ...n, label: words(c).listings } : n));

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const nav = navOf(c);
  const half = Math.ceil(nav.length / 2);
  return (
    <>
      <header className="hv-hdr hdr">
        <div className="hv-util">
          <div className="hv-wrap">
            <div className="hv-util-l">
              {b.city || b.address ? <span>{b.address ?? b.city}</span> : null}
              <NowBadge c={c} className="hv-now" />
            </div>
            <div className="hv-util-r">
              {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
              {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
              <a href={cta.href} className="hv-util-cta">
                {cta.label} <Arrow />
              </a>
            </div>
          </div>
        </div>
        <div className="hv-main">
          <div className="hv-wrap">
            <nav className="hv-nav" aria-label={c.t.menu} data-nav>
              {nav.slice(0, half).map((n) => (
                <a key={n.id} href={`#${n.id}`}>
                  {n.label}
                </a>
              ))}
            </nav>
            <a href="#top" className="hv-logo" aria-label={c.name}>
              <span>{c.name}</span>
              <i aria-hidden="true" />
            </a>
            <nav className="hv-nav hv-nav-r" aria-label={c.t.explore} data-nav>
              {nav.slice(half).map((n) => (
                <a key={n.id} href={`#${n.id}`}>
                  {n.label}
                </a>
              ))}
            </nav>
            <button type="button" className="hv-burger menu-btn" aria-expanded="false" aria-controls="hv-sheet">
              <span data-label data-open={c.t.menu} data-close={c.t.close}>
                {c.t.menu}
              </span>
              <i aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <div id="hv-sheet" className="hv-sheet" data-nav inert>
        <nav aria-label={c.t.menu}>
          {nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <small>{two(k)}</small>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hv-sheet-foot">
          <a href={cta.href} className="btn">
            {cta.label} <Arrow />
          </a>
          <div className="hv-sheet-meta">
            <NowBadge c={c} className="hv-now" />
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
  reserveListings(c);
  const { hero } = c.spec;
  const p = c.photo(hero.image);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 54 ? "is-s" : plain.length > 30 ? "is-m" : undefined;
  const menu = firstMenu(c);
  const finder = menu ? Finder({ c, s: menu }) : null;
  const facts = finder && p ? [] : heroFacts(c);
  let k = 0;
  return (
    <section className={`hv-hero ${p ? "has-pic" : "no-pic"}`}>
      <div className="hv-wrap hv-hero-grid">
        <div className="hv-hero-copy">
          {hero.eyebrow ? (
            <p className="hv-kick" style={i(k++)}>
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 className={size} style={i(k++)}>
            {em(hero.headline)}
          </h1>
          <p className="hv-lede" style={i(k++)}>
            {hero.subheadline}
          </p>
          <div className="hv-ctas" style={i(k++)}>
            <Btn c={c} href={hero.primaryCta.href}>
              {hero.primaryCta.label} <Arrow />
            </Btn>
            {hero.secondaryCta ? (
              <Btn c={c} href={hero.secondaryCta.href} variant="text">
                {hero.secondaryCta.label}
              </Btn>
            ) : null}
          </div>
        </div>
        {p ? (
          <figure className="hv-hero-pic">
            <div>
              <Pic p={p} eager sizes="(min-width: 1100px) 50vw, 100vw" />
            </div>
            {hero.note ? <figcaption>{hero.note}</figcaption> : null}
          </figure>
        ) : null}
        {finder}
        {facts.length ? (
          <dl className="hv-hero-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const nav = navOf(c);
  return (
    <footer className="hv-foot hv-dark">
      <div className="hv-wrap">
        <div className="hv-foot-top">
          <div>
            {c.spec.business.tagline ? <p className="hv-kick">{c.spec.business.tagline}</p> : null}
            <p className="hv-foot-name" aria-hidden="true">
              {c.name}
            </p>
          </div>
          <a href={cta.href} className="btn">
            {cta.label} <Arrow />
          </a>
        </div>
        <div className="hv-foot-grid">
          {c.spec.footer.blurb ? (
            <div>
              <h3>{c.name}</h3>
              <p>{c.spec.footer.blurb}</p>
            </div>
          ) : null}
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
        <Legal c={c} className="hv-legal" />
      </div>
    </footer>
  );
}

/** Address, phone and e-mail as labelled rows; only what is on record. */
function ReachRows({ c }: { c: Ctx }) {
  const b = c.spec.business;
  if (!b.address && !b.phone && !b.email && !b.city) return null;
  return (
    <address className="hv-reach" data-rv>
      {b.address || b.city ? (
        <span>
          <small>{c.t.address}</small>
          <b>{b.address ?? b.city}</b>
        </span>
      ) : null}
      {b.phone ? (
        <a href={tel(b.phone)}>
          <small>{c.t.phone}</small>
          <b>{b.phone}</b>
        </a>
      ) : null}
      {b.email ? (
        <a href={`mailto:${b.email}`}>
          <small>{c.t.email}</small>
          <b>{b.email}</b>
        </a>
      ) : null}
      {b.mapsUrl ? (
        <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
          <small>{c.t.route}</small>
          <b>Google Maps →</b>
        </a>
      ) : null}
    </address>
  );
}

export const haven: Family = {
  key: "haven",
  root: "d-haven",
  fonts: ["Libre Caslon Display", "Manrope"],
  themeColor: "#e8e3da",
  accent: "#b08d57",
  onAccent: "#18201d",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "hv-wrap", eyebrow: "hv-kick", btn: "hv-btn", btnAlt: "hv-alt", btnText: "hv-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    menu: (s, c) => Listings(s, c),
    statement: (s) => (
      <section className="hv-sec hv-statement" id={s.id}>
        <div className="hv-wrap">
          <span className="hv-orn" aria-hidden="true" data-rv>
            <i />
          </span>
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="hv-cap" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    about: (s, c) => {
      reserveListings(c);
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [first, ...rest] = s.paragraphs;
      const ticks =
        s.highlights.length > 0 ? (
          <ul className="hv-ticks" data-rv>
            {s.highlights.map((h, n) => (
              <li key={h}>
                <small aria-hidden="true">{ROMAN[n]}.</small>
                {h}
              </li>
            ))}
          </ul>
        ) : null;
      return (
        <section className="hv-sec" id={s.id}>
          <div className={`hv-wrap hv-about${a ? "" : " is-solo"}`}>
            {a ? (
              <div className="hv-about-pics">
                <figure className="hv-p1 hv-mask" data-rv>
                  <Pic p={a} sizes="(min-width: 1100px) 40vw, 90vw" />
                </figure>
                {b ? (
                  <figure className="hv-p2 hv-mask" data-rv style={i(2)}>
                    <Pic p={b} sizes="(min-width: 1100px) 22vw, 44vw" />
                  </figure>
                ) : null}
              </div>
            ) : null}
            <div className="hv-about-copy">
              <Head kicker={c.t.kick.about} title={s.title} />
              <p className="hv-lead" data-rv>
                {first}
              </p>
              {a ? (
                rest.map((x, n) => (
                  <p key={n} data-rv>
                    {x}
                  </p>
                ))
              ) : rest.length ? (
                <div className="hv-about-cols" data-rv>
                  {rest.map((x, n) => (
                    <p key={n}>{x}</p>
                  ))}
                </div>
              ) : null}
              {ticks}
            </div>
          </div>
        </section>
      );
    },
    services: (s, c) => {
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const any = pics.some(Boolean);
      const firstPic = pics.findIndex(Boolean);
      return (
        <section className="hv-sec hv-paper" id={s.id}>
          <div className="hv-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} />
            <div className={`hv-svc${any ? "" : " no-pic"}`} data-hv-svc>
              <ol className="hv-svc-list">
                {s.items.map((it, n) => (
                  <li key={n} className={`hv-svc-row${n === Math.max(0, firstPic) && any ? " is-on" : ""}`} data-k={n} data-rv style={i(n % 4)}>
                    <small aria-hidden="true">{ROMAN[n] ?? n + 1}.</small>
                    <h3>{it.title}</h3>
                    {it.duration || it.price ? (
                      <span className="hv-svc-meta">
                        {it.price ? <b>{it.price}</b> : null}
                        {it.duration ? <span>{it.duration}</span> : null}
                      </span>
                    ) : (
                      <span />
                    )}
                    <p>{it.description}</p>
                  </li>
                ))}
              </ol>
              {any ? (
                <figure className="hv-svc-fig" data-rv>
                  {pics.map((p, n) => (p ? <Pic key={n} p={p} sizes="(min-width: 980px) 30vw, 100vw" className={n === firstPic ? "is-on" : undefined} tab={String(n)} /> : null))}
                  <figcaption aria-hidden="true">{s.items[firstPic]?.title}</figcaption>
                </figure>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    features: (s, c) => (
      <section className="hv-sec" id={s.id}>
        <div className="hv-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="hv-feats">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <div className="hv-feats-top">
                  <span aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <small aria-hidden="true">{ROMAN[n]}.</small>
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
      <section className="hv-sec" id={s.id}>
        <div className="hv-wrap hv-proc">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} />
          <ol>
            {s.steps.map((st, n) => (
              <li key={n} data-rv style={i(n % 4)}>
                <b aria-hidden="true">{two(n)}</b>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    gallery: (s, c) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p)).slice(0, 7);
      if (!pics.length) return null;
      return (
        <section className="hv-sec" id={s.id}>
          <div className="hv-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            <div className="hv-gal" data-n={pics.length}>
              {pics.map((p, n) => (
                <figure key={n} className="hv-mask" data-rv style={i(n % 2)}>
                  <Pic p={p} sizes={n % 5 === 0 ? "(min-width: 760px) 58vw, 100vw" : "(min-width: 760px) 40vw, 50vw"} />
                  <figcaption aria-hidden="true">
                    {two(n)} / {two(pics.length - 1)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    },
    faq: (s, c) => (
      <section className="hv-sec" id={s.id}>
        <div className="hv-wrap hv-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="hv-acc" data-acc>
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
      <section className="hv-sec hv-dark" id={s.id}>
        <div className="hv-wrap hv-ask">
          <div className="hv-ask-copy">
            <Head kicker={c.t.kick.booking} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <ReachRows c={c} />
            {!c.spec.sections.some((x) => x.type === "hours") ? <Hours c={c} /> : null}
          </div>
          <div className="hv-ask-card hv-light" data-rv>
            <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />
          </div>
        </div>
      </section>
    ),
    contact: (s, c) => (
      <section className="hv-sec hv-paper" id={s.id}>
        <div className={`hv-wrap hv-ask${s.showForm ? "" : " is-solo"}`}>
          <div className="hv-ask-copy">
            <Head kicker={c.t.kick.contact} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <ReachRows c={c} />
            {!c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") ? <Hours c={c} /> : null}
          </div>
          {s.showForm ? (
            <div className="hv-ask-card" data-rv>
              <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
            </div>
          ) : null}
        </div>
      </section>
    ),
    hours: (s, c) => (
      <section className="hv-sec" id={s.id}>
        <div className="hv-wrap hv-visit">
          <div className="hv-visit-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <ReachRows c={c} />
          </div>
          <div className="hv-visit-card" data-rv>
            <p className="hv-cap">
              <span>{c.t.hours}</span>
              <NowBadge c={c} className="hv-now" />
            </p>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p>{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    cta: (s, c) => (
      <section className="hv-sec hv-dark hv-cta" id={s.id}>
        <div className="hv-wrap">
          <h2 data-rv>{em(s.title)}</h2>
          <div className="hv-cta-side" data-rv>
            {s.body ? <p>{s.body}</p> : null}
            <Btn c={c} href={s.cta.href}>
              {s.cta.label} <Arrow />
            </Btn>
          </div>
        </div>
      </section>
    ),
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`hv-show${p ? "" : " no-pic"}`} id={s.id}>
          {p ? (
            <figure className="hv-show-pic" data-px>
              <Pic p={p} sizes="100vw" />
            </figure>
          ) : null}
          <div className="hv-show-card" data-rv>
            <p className="hv-kick">{c.t.kick.showcase}</p>
            <h2>{em(s.title)}</h2>
            {s.body ? <p>{s.body}</p> : null}
            {s.cta ? (
              <Btn c={c} href={s.cta.href}>
                {s.cta.label} <Arrow />
              </Btn>
            ) : null}
          </div>
          {p ? <div className="hv-show-after" aria-hidden="true" /> : null}
        </section>
      );
    },
    team: (s, c) => (
      <section className="hv-sec hv-paper" id={s.id}>
        <div className="hv-wrap">
          <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} />
          <ul className="hv-team">
            {s.members.map((m, n) => {
              const p = c.photo(m.image);
              return (
                <li key={n} className={p ? "has-pic" : undefined} data-rv style={i(n % 3)}>
                  {p ? (
                    <figure>
                      <Pic p={p} sizes="(min-width: 900px) 30vw, 90vw" />
                    </figure>
                  ) : null}
                  <h3>{m.name}</h3>
                  <p className="hv-cap">{m.role}</p>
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

