import type { ReactNode } from "react";
import type { SiteSection } from "@/lib/site-spec";
import { Btn, DemoForm, em, Emblem, heroFacts, Hours, i, Icon, Legal, long, Pic, Reach, splitLines, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Legalis: an original template (no portfolio demo). A law firm set as a broadsheet: a
 * masthead with a dateline and fine double rules whose navigation row stays pinned while the
 * masthead scrolls away, a front page with a drop-cap lede beside a dark navy plate with a gold
 * frame, and every section numbered in roman numerals like the pages of an edition. Practice
 * areas are newspaper columns separated by column rules; a column opens a "dossier" slide-over
 * (deep-linkable) with its photograph, and "discuss this" prefills the confidential contact
 * form with the subject. Lawyers are black-and-white portraits whose profile slides up over the
 * picture. Cormorant Garamond for the headlines, Schibsted Grotesk (a newspaper grotesk) for
 * the text. Made for law firms, notaries, accountants and consultants.
 */

const CSS = `
.d-legalis{--navy:#0f1c2e;--navy2:#172638;--navy3:#22344b;--cream:#f3eee4;--paper:#faf7f1;--cream2:#e9e2d4;--ink:#121c2b;--dim:#5b6271;--gold:#b8914a;--gold-d:color-mix(in srgb,var(--gold) 58%,#000);--gold-l:color-mix(in srgb,var(--gold) 55%,#fff);--line:rgba(18,28,43,.16);--rule:#121c2b;--serif:"Cormorant Garamond",Georgia,"Times New Roman",serif;--sans:"Schibsted Grotesk",ui-sans-serif,system-ui,sans-serif;--pad:clamp(20px,4.6vw,64px);--ease:cubic-bezier(.22,.61,.36,1);--glide:cubic-bezier(.65,0,.25,1);--z-bg2:var(--paper);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--gold-d);--z-on-accent:#faf7f1;--z-display:var(--serif);--z-display-weight:500;--z-radius:0;--z-field-radius:0;--z-ico-radius:0;--z-sec:clamp(80px,10vw,150px);--z-h3:clamp(24px,2vw,30px);--z-statement:clamp(32px,4.2vw,64px);background:var(--cream);color:var(--ink);font-family:var(--sans);font-size:clamp(16px,1.06vw,17px);line-height:1.65;font-weight:400}
html:has(.d-legalis){scroll-behavior:auto}
.d-legalis ::selection{background:var(--navy);color:var(--gold-l)}
.d-legalis [hidden]{display:none!important}
.d-legalis a{color:inherit;text-decoration:none}
.d-legalis img{display:block;max-width:100%}
.d-legalis :focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.d-legalis section[id],.d-legalis [id$="-dossier"]{scroll-margin-top:72px}
.d-legalis h1,.d-legalis h2,.d-legalis h3{margin:0;font-family:var(--serif);font-weight:500;line-height:1.04;letter-spacing:-.012em;overflow-wrap:break-word;text-wrap:balance;font-variant-numeric:lining-nums}
.d-legalis h1 em,.d-legalis h2 em,.d-legalis h3 em{font-style:italic;font-weight:400;color:var(--gold-d)}
.d-legalis p{margin:0}
.d-legalis ol,.d-legalis ul{margin:0;padding:0;list-style:none}
.d-legalis figure{margin:0}
.d-legalis h2{font-size:clamp(38px,5vw,74px)}
.d-legalis h2.is-long{font-size:clamp(32px,3.7vw,54px);line-height:1.08}
.d-legalis .lg-wrap{position:relative;width:min(100%,1400px);margin-inline:auto;padding-inline:var(--pad)}
.d-legalis .lg-cap{font-family:var(--sans);font-size:11.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;line-height:1.45}
.d-legalis .lg-navy{--ink:#f3eee4;--dim:rgba(243,238,228,.72);--line:rgba(243,238,228,.17);--rule:var(--gold);--z-bg2:var(--navy2);--z-ink:#f3eee4;--z-dim:rgba(243,238,228,.72);--z-line:rgba(243,238,228,.17);--z-accent:var(--gold-l);--z-on-accent:#0f1c2e;background:var(--navy);color:var(--ink)}
.d-legalis .lg-navy h1 em,.d-legalis .lg-navy h2 em,.d-legalis .lg-navy h3 em{color:var(--gold-l)}
.d-legalis .lg-tint{--z-bg2:var(--paper);background:var(--cream2)}
.demo-js .d-legalis [data-rv]{opacity:0;transform:translateY(16px);transition:opacity .9s var(--ease),transform 1.1s var(--ease);transition-delay:calc(var(--i,0) * 90ms)}
.demo-js .d-legalis [data-rv].in{opacity:1;transform:none}
.d-legalis .lg-rule{display:block;height:1px;background:var(--rule);transform-origin:center}
.demo-js .d-legalis .lg-rule[data-rv]{opacity:1;transform:scaleX(0);transition:transform 1.4s var(--glide)}
.demo-js .d-legalis .lg-rule[data-rv].in{transform:none}
.d-legalis .lg-double{display:block;height:4px;border-top:2px solid var(--rule);border-bottom:1px solid var(--rule)}
.d-legalis .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:54px;padding:0 28px;border:1px solid transparent;font-family:var(--sans);font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;text-align:center;line-height:1.2;cursor:pointer;outline:1px solid transparent;outline-offset:-1px;transition:background-color .5s var(--ease),color .5s var(--ease),outline-offset .5s var(--ease),outline-color .5s var(--ease),border-color .5s}
.d-legalis .btn svg{flex:none;width:17px;height:17px;transition:transform .6s var(--ease)}
.d-legalis .btn:hover svg{transform:translateX(5px)}
.d-legalis .lg-fill{background:var(--navy);color:var(--cream)}
.d-legalis .lg-fill:hover{background:var(--navy3);outline-color:var(--navy);outline-offset:4px}
.d-legalis .lg-navy .lg-fill,.d-legalis .lg-plate .lg-fill{background:var(--gold);color:var(--navy)}
.d-legalis .lg-navy .lg-fill:hover,.d-legalis .lg-plate .lg-fill:hover{background:var(--gold-l);outline-color:var(--gold);outline-offset:4px}
.d-legalis .lg-line{border-color:currentColor;background:transparent;color:var(--ink)}
.d-legalis .lg-line:hover{outline-color:currentColor;outline-offset:4px}
.d-legalis .lg-text{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;background:linear-gradient(currentColor,currentColor) 0 calc(100% - 9px)/100% 1px no-repeat;transition:background-size .6s var(--ease),color .4s}
.d-legalis .lg-text:hover{background-size:0 1px;background-position:100% calc(100% - 9px);color:var(--gold-d)}
.d-legalis .lg-navy .lg-text:hover{color:var(--gold-l)}
.d-legalis .lg-text svg{width:16px;height:16px;transition:transform .6s var(--ease)}
.d-legalis .lg-text:hover svg{transform:translateX(4px)}
.d-legalis .lg-hdr{position:sticky;top:0;z-index:60;background:var(--cream)}
.d-legalis .lg-strip{display:none}
.d-legalis .lg-mast{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:64px}
.d-legalis .lg-name{display:block;min-width:0;max-width:100%;overflow:hidden;font-family:var(--serif);font-size:clamp(23px,6.2vw,28px);font-weight:600;line-height:1.05;letter-spacing:-.01em;white-space:nowrap;text-overflow:clip}
.d-legalis .lg-name .fam-emblem{color:var(--gold-d)}
.d-legalis .lg-tag{display:none}
.d-legalis .lg-mast-rule{display:block;height:4px;border-top:2px solid var(--rule);border-bottom:1px solid var(--rule)}
.d-legalis .lg-burger{position:relative;display:inline-flex;align-items:center;gap:12px;flex:none;min-height:48px;padding:0 0 0 12px;border:0;background:none;color:inherit;font:600 11.5px/1 var(--sans);letter-spacing:.18em;text-transform:uppercase;cursor:pointer}
.d-legalis .lg-burger i{position:relative;display:block;width:26px;height:9px}
.d-legalis .lg-burger i::before,.d-legalis .lg-burger i::after{content:"";position:absolute;left:0;right:0;height:1px;background:currentColor;transition:transform .55s var(--glide),top .55s var(--glide)}
.d-legalis .lg-burger i::before{top:0}
.d-legalis .lg-burger i::after{top:8px}
.d-legalis.menu-open .lg-burger i::before{top:4px;transform:rotate(24deg)}
.d-legalis.menu-open .lg-burger i::after{top:4px;transform:rotate(-24deg)}
.d-legalis .lg-nav{display:none}
@media (min-width:1080px){
.d-legalis .lg-strip{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:40px;color:var(--dim)}
.d-legalis .lg-strip::after{content:"";position:absolute;left:var(--pad);right:var(--pad);bottom:0;height:1px;background:var(--line)}
.d-legalis .lg-strip>span{display:inline-flex;align-items:center;gap:14px;white-space:nowrap}
.d-legalis .lg-strip>span+span{justify-content:flex-end;min-width:0;overflow:hidden}
.d-legalis .lg-strip a{display:inline-flex;align-items:center;min-height:40px;transition:color .3s}
.d-legalis .lg-strip a:hover{color:var(--ink)}
.d-legalis .lg-strip i{width:1px;height:12px;background:var(--line)}
.d-legalis .lg-mast{flex-direction:column;justify-content:center;gap:8px;padding:clamp(20px,2.2vw,30px) 0 clamp(16px,1.8vw,24px);text-align:center}
.d-legalis .lg-name{font-size:clamp(46px,5.2vw,84px);font-weight:500;line-height:1;letter-spacing:-.018em;text-align:center}
.d-legalis .lg-name.is-long{font-size:clamp(34px,3.4vw,54px)}
.d-legalis .lg-tag{display:block;max-width:70ch;font-family:var(--serif);font-size:19px;font-style:italic;line-height:1.3;color:var(--dim)}
.d-legalis .lg-burger{display:none}
.d-legalis .lg-nav{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:24px;min-height:56px;border-bottom:1px solid var(--line)}
.d-legalis .lg-nav-name{justify-self:start;max-width:100%;overflow:hidden;font-family:var(--serif);font-size:22px;font-weight:600;white-space:nowrap;text-overflow:ellipsis;opacity:0;transform:translateY(6px);transition:opacity .5s var(--ease),transform .6s var(--ease);pointer-events:none}
.d-legalis .lg-hdr.is-stuck .lg-nav-name{opacity:1;transform:none;pointer-events:auto}
.d-legalis .lg-links{display:flex;align-items:center}
.d-legalis .lg-links a{position:relative;display:inline-flex;align-items:baseline;gap:8px;padding:16px clamp(12px,1.3vw,22px);font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;transition:color .3s}
.d-legalis .lg-links a+a::before{content:"";position:absolute;left:0;top:50%;width:1px;height:14px;background:var(--line);transform:translateY(-50%)}
.d-legalis .lg-links a i{font-family:var(--serif);font-size:15px;font-style:italic;font-weight:500;letter-spacing:0;text-transform:none;color:var(--gold-d)}
.d-legalis .lg-links a span{background:linear-gradient(currentColor,currentColor) 50% 100%/0 1px no-repeat;padding-bottom:3px;transition:background-size .5s var(--ease)}
.d-legalis .lg-links a:hover span{background-size:100% 1px}
.d-legalis .lg-nav .lg-text{justify-self:end}
}
@media (min-width:1080px) and (max-width:1279px){.d-legalis .lg-links a:nth-child(n+5){display:none}}
.d-legalis .lg-now{display:inline-flex;align-items:center;gap:8px;font-size:11.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}
.d-legalis .lg-now::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.d-legalis .lg-now.is-open{color:#2c6a4f}
.d-legalis .lg-now.is-closed{color:#8b4532}
.d-legalis .lg-navy .lg-now.is-open,.d-legalis .lg-plate .lg-now.is-open{color:#9ad2b4}
.d-legalis .lg-navy .lg-now.is-closed,.d-legalis .lg-plate .lg-now.is-closed{color:#eab29e}
.d-legalis .lg-sheet{position:fixed;left:0;right:0;top:var(--lg-hh,68px);bottom:0;z-index:55;display:flex;flex-direction:column;gap:32px;padding:26px var(--pad) 120px;overflow-y:auto;background:var(--paper);clip-path:inset(0 0 100% 0);visibility:hidden;transition:clip-path .7s var(--glide),visibility 0s .7s}
.d-legalis .lg-sheet.is-open{clip-path:inset(0);visibility:visible;transition:clip-path .7s var(--glide)}
.d-legalis .lg-sheet-label{display:flex;align-items:center;gap:14px;color:var(--dim)}
.d-legalis .lg-sheet-label::after{content:"";flex:1;height:1px;background:var(--line)}
.d-legalis .lg-sheet nav{display:grid}
.d-legalis .lg-sheet nav a{display:flex;align-items:baseline;gap:12px;min-height:58px;padding:10px 0;border-bottom:1px solid var(--line);opacity:0;transform:translateY(-10px);transition:opacity .5s var(--ease),transform .6s var(--ease)}
.d-legalis .lg-sheet.is-open nav a{opacity:1;transform:none;transition-delay:calc(.18s + var(--i,0) * 60ms)}
.d-legalis .lg-sheet nav b{font-family:var(--serif);font-size:clamp(28px,7.6vw,40px);font-weight:500;line-height:1.1}
.d-legalis .lg-sheet nav s{flex:1;min-width:16px;border-bottom:1px dotted var(--dim);text-decoration:none;transform:translateY(-6px)}
.d-legalis .lg-sheet nav i{font-family:var(--serif);font-size:20px;font-style:italic;color:var(--gold-d)}
.d-legalis .lg-sheet-foot{display:grid;gap:14px;color:var(--dim)}
.d-legalis .lg-sheet-foot a:not(.btn){display:inline-flex;align-items:center;min-height:44px;color:var(--ink)}
.d-legalis .lg-sheet-foot .btn{width:100%}
@media (min-width:1080px){.d-legalis .lg-sheet{display:none}}
.d-legalis .lg-hero{position:relative;padding:clamp(28px,4vw,56px) 0 0}
.d-legalis .lg-hero-grid{display:grid;gap:clamp(36px,4vw,64px)}
@media (min-width:1000px){.d-legalis .lg-hero-grid{grid-template-columns:minmax(0,1fr) minmax(330px,.44fr);align-items:stretch}.d-legalis[data-hero="mirror"] .lg-hero-panel{order:-1}}
.d-legalis .lg-hero-main{display:grid;gap:clamp(24px,2.6vw,36px);align-content:start;min-width:0}
.d-legalis .lg-kicker{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;color:var(--dim);animation:lg-fade 1s var(--ease) .1s both}
.d-legalis .lg-kicker>span:first-child{display:inline-flex;align-items:center;gap:12px;color:var(--ink)}
.d-legalis .lg-kicker>span:first-child::before{content:"";width:9px;height:9px;background:var(--gold);transform:rotate(45deg)}
.d-legalis .lg-hero h1{font-size:clamp(54px,8.8vw,150px);font-weight:400;line-height:.96;letter-spacing:-.024em}
.d-legalis .lg-hero h1.is-m{font-size:clamp(46px,6.6vw,110px);line-height:.98}
.d-legalis .lg-hero h1.is-s{font-size:clamp(38px,4.6vw,74px);line-height:1.02}
.d-legalis .lg-hero h1.is-xs{font-size:clamp(34px,3.8vw,60px);line-height:1.05}
@media (max-width:640px){.d-legalis .lg-hero h1{font-size:clamp(48px,15vw,68px)}.d-legalis .lg-hero h1.is-m{font-size:clamp(42px,12vw,56px)}.d-legalis .lg-hero h1.is-s{font-size:clamp(34px,9.4vw,46px)}.d-legalis .lg-hero h1.is-xs{font-size:clamp(30px,8.2vw,40px)}}
.d-legalis .lg-ln{display:block}
.d-legalis .lg-ln>span{display:inline-block;animation:lg-rise 1.2s var(--ease) both;animation-delay:calc(.2s + var(--i,0) * 120ms)}
.d-legalis .lg-hero-cols{display:grid;gap:26px;padding-top:clamp(22px,2.4vw,32px);border-top:1px solid var(--rule);animation:lg-fade 1.1s var(--ease) .6s both}
@media (min-width:720px){.d-legalis .lg-hero-cols{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(28px,3.4vw,56px)}.d-legalis .lg-hero-cols>*+*{padding-left:clamp(28px,3.4vw,56px);border-left:1px solid var(--line)}}
.d-legalis .lg-lede{font-size:clamp(17px,1.28vw,19.5px);line-height:1.62}
.d-legalis .lg-lede::first-letter{float:left;margin:.06em .1em 0 0;font-family:var(--serif);font-size:4.1em;font-weight:500;line-height:.8;color:var(--gold-d)}
.d-legalis .lg-act{display:grid;gap:18px;align-content:start}
.d-legalis .lg-act .btn{justify-self:start}
.d-legalis .lg-facts{display:grid;gap:0;border-top:1px solid var(--line)}
.d-legalis .lg-facts>div{display:grid;grid-template-columns:minmax(76px,auto) minmax(0,1fr);gap:4px 16px;align-items:baseline;padding:11px 0;border-bottom:1px solid var(--line)}
.d-legalis .lg-facts dt{font-size:11.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
.d-legalis .lg-facts dd{margin:0;min-width:0;font-size:15px;overflow-wrap:anywhere}
.d-legalis .lg-facts a{background:linear-gradient(currentColor,currentColor) 0 100%/100% 1px no-repeat}
.d-legalis .lg-hero-panel{position:relative;display:grid;min-width:0;padding:clamp(14px,1.4vw,20px);background:var(--navy);color:var(--cream);animation:lg-plate 1.3s var(--glide) .15s both;transform-origin:top}
.d-legalis .lg-hero-panel::after{content:"";position:absolute;inset:clamp(7px,.7vw,10px);border:1px solid color-mix(in srgb,var(--gold) 70%,transparent);pointer-events:none}
.d-legalis .lg-hero-fig{position:relative;display:grid;grid-template-rows:minmax(0,1fr) auto;min-height:0}
.d-legalis .lg-hero-fig>div{position:relative;min-height:clamp(380px,42vw,620px);overflow:hidden}
.d-legalis .lg-hero-fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.7) contrast(1.05);animation:lg-develop 1.8s var(--ease) .5s both}
.d-legalis .lg-hero-fig figcaption{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 18px;padding:14px 6px 4px;color:rgba(243,238,228,.76)}
.d-legalis .lg-hero-fig figcaption b{font-family:var(--serif);font-size:17px;font-style:italic;font-weight:500;letter-spacing:0;text-transform:none;color:var(--gold-l)}
.d-legalis .lg-plate{--ink:#f3eee4;--dim:rgba(243,238,228,.72);--line:rgba(243,238,228,.18)}
.d-legalis .lg-plate-in{display:grid;gap:26px;align-content:space-between;padding:clamp(22px,2.4vw,36px)}
.d-legalis .lg-plate-in>p:first-child{color:var(--gold-l)}
.d-legalis .lg-plate-in blockquote{margin:0;font-family:var(--serif);font-size:clamp(28px,2.6vw,40px);font-style:italic;line-height:1.15}
.d-legalis .lg-plate .btn{width:100%}
.d-legalis .lg-plate-in .lg-facts>div{grid-template-columns:minmax(0,1fr)}
.d-legalis .lg-toc{display:none}
@media (min-width:1000px){
.d-legalis .lg-toc{display:grid;grid-template-columns:auto minmax(0,1fr);gap:28px;align-items:start;margin-top:clamp(40px,4vw,64px);padding-block:18px 0;border-top:1px solid var(--rule)}
.d-legalis .lg-toc>p{padding-top:6px;color:var(--dim)}
.d-legalis .lg-toc ol{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr))}
.d-legalis .lg-toc li+li{border-left:1px solid var(--line)}
.d-legalis .lg-toc a{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:baseline;height:100%;padding:4px 22px 18px;transition:background-color .4s}
.d-legalis .lg-toc a:hover{background:var(--paper)}
.d-legalis .lg-toc i{font-family:var(--serif);font-size:18px;font-style:italic;color:var(--gold-d)}
.d-legalis .lg-toc b{display:-webkit-box;overflow:hidden;font-family:var(--serif);font-size:20px;font-weight:500;line-height:1.2;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.d-legalis .lg-toc b em{font-style:italic}
}
.d-legalis .lg-hero-end{display:block;height:1px;margin-top:clamp(40px,5vw,72px);background:var(--rule)}
@keyframes lg-fade{from{opacity:0}}
@keyframes lg-rise{from{opacity:0;transform:translateY(.32em)}}
@keyframes lg-plate{from{transform:scaleY(0)}}
@keyframes lg-develop{from{opacity:0;transform:scale(1.06)}}
.d-legalis main{counter-reset:lgsec}
.d-legalis .lg-sec{position:relative;padding-block:var(--z-sec)}
.d-legalis .lg-sec:not(.lg-navy):not(.lg-tint)+.lg-sec:not(.lg-navy):not(.lg-tint):not(.lg-cta){padding-top:0}
.d-legalis .lg-head{display:grid;gap:20px;margin-bottom:clamp(40px,5.4vw,80px);counter-increment:lgsec}
.d-legalis .lg-folio{display:flex;align-items:center;gap:14px;color:var(--dim)}
.d-legalis .lg-folio::before{content:counter(lgsec,upper-roman) ".";font-family:var(--serif);font-size:22px;font-style:italic;font-weight:500;letter-spacing:0;text-transform:none;color:var(--gold-d)}
.d-legalis .lg-navy .lg-folio::before{color:var(--gold-l)}
.d-legalis .lg-folio::after{content:"";flex:1;height:1px;background:var(--line)}
.d-legalis .lg-head>p:last-child:not(.lg-folio){max-width:54ch;font-size:clamp(16.5px,1.15vw,18px);color:var(--dim)}
@media (min-width:1000px){.d-legalis .lg-head.is-split{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);column-gap:clamp(40px,5vw,96px);align-items:end}.d-legalis .lg-head.is-split .lg-folio{grid-column:1/-1}.d-legalis .lg-head.is-split>p:last-child:not(.lg-folio){padding-left:clamp(24px,2.6vw,40px);border-left:1px solid var(--line)}}
.d-legalis .lg-cols{--cg:clamp(20px,2.4vw,36px);display:grid;grid-template-columns:minmax(0,1fr);border-top:1px solid var(--rule)}
@media (min-width:700px){.d-legalis .lg-cols{grid-template-columns:repeat(2,minmax(0,1fr));margin-left:calc(-1 * var(--cg));clip-path:inset(0 0 0 calc(var(--cg) + 1px))}}
@media (min-width:1080px){.d-legalis .lg-cols{grid-template-columns:repeat(var(--cols,3),minmax(0,1fr))}}
.d-legalis .lg-col{position:relative;display:grid;grid-template-rows:auto auto 1fr auto;gap:14px;padding:clamp(26px,2.6vw,38px) clamp(20px,2.4vw,36px) clamp(28px,2.8vw,40px);border-left:1px solid var(--line);border-bottom:1px solid var(--line)}
@media (max-width:699px){.d-legalis .lg-col{padding-inline:0;border-left:0}}
.d-legalis .lg-col::before{content:"";position:absolute;left:clamp(20px,2.4vw,36px);right:clamp(20px,2.4vw,36px);top:-1px;height:3px;background:var(--gold);transform:scaleX(0);transform-origin:left;transition:transform .7s var(--glide)}
@media (max-width:699px){.d-legalis .lg-col::before{left:0;right:0}}
.d-legalis .lg-col:hover::before,.d-legalis .lg-col:focus-within::before{transform:none}
.d-legalis .lg-col-n{display:flex;align-items:baseline;justify-content:space-between;gap:16px}
.d-legalis .lg-col-n b{font-family:var(--serif);font-size:clamp(40px,3.4vw,54px);font-style:italic;font-weight:400;line-height:.9;color:var(--gold-d)}
.d-legalis .lg-col-n span{color:var(--dim)}
.d-legalis .lg-col h3{font-size:clamp(26px,2.1vw,32px);font-weight:600;line-height:1.08}
.d-legalis .lg-col p{color:var(--dim)}
.d-legalis .lg-col-meta{font-size:11.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-d)}
.d-legalis .lg-col-acts{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 18px;margin-top:6px}
.d-legalis .lg-dos-btn{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0;border:0;background:none;color:var(--ink);font:600 12px/1 var(--sans);letter-spacing:.16em;text-transform:uppercase;cursor:pointer}
.d-legalis .lg-dos-btn i{position:relative;display:grid;place-items:center;width:30px;height:30px;border:1px solid var(--line);border-radius:50%;transition:background-color .4s,border-color .4s,color .4s}
.d-legalis .lg-dos-btn i::before,.d-legalis .lg-dos-btn i::after{content:"";position:absolute;width:10px;height:1px;background:currentColor}
.d-legalis .lg-dos-btn i::after{transform:rotate(90deg)}
.d-legalis .lg-dos-btn:hover i{background:var(--navy);border-color:var(--navy);color:var(--cream)}
.d-legalis .lg-dlg{position:fixed;z-index:90;inset:0 0 0 auto;width:min(980px,100vw);max-width:100vw;height:100%;max-height:100%;margin:0;padding:0;border:0;background:var(--navy);color:var(--cream);overflow:hidden;transform:translateX(100%);transition:transform .6s var(--glide)}
.d-legalis .lg-dlg.is-in{transform:none}
.d-legalis .lg-dlg-bg{position:fixed;inset:0;z-index:89;background:rgba(9,16,27,.62);opacity:0;visibility:hidden;transition:opacity .5s,visibility 0s .5s}
.d-legalis .lg-dlg-bg.is-in{opacity:1;visibility:visible;transition:opacity .5s}
.d-legalis .lg-dlg-in{display:grid;grid-template-rows:auto minmax(0,1fr);height:100%}
.d-legalis .lg-dlg-top{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:64px;padding:0 clamp(20px,3vw,40px);border-bottom:1px solid rgba(243,238,228,.16);color:rgba(243,238,228,.76)}
.d-legalis .lg-dlg-top b{font-family:var(--serif);font-size:20px;font-style:italic;font-weight:500;letter-spacing:0;text-transform:none;color:var(--gold-l)}
.d-legalis .lg-x{display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:0;border:0;background:none;color:var(--cream);font:600 11.5px/1 var(--sans);letter-spacing:.18em;text-transform:uppercase;cursor:pointer}
.d-legalis .lg-x i{position:relative;width:18px;height:18px}
.d-legalis .lg-x i::before,.d-legalis .lg-x i::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:currentColor;transform:rotate(45deg)}
.d-legalis .lg-x i::after{transform:rotate(-45deg)}
.d-legalis .lg-dos{display:grid;height:100%;overflow-y:auto;overscroll-behavior:contain}
@media (min-width:800px){.d-legalis .lg-dos{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}
.d-legalis .lg-dos figure{position:relative;min-height:38vh;overflow:hidden}
.d-legalis .lg-dos figure img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.72)}
.d-legalis .lg-dos-body{display:grid;gap:22px;align-content:start;padding:clamp(28px,4vw,56px) clamp(20px,3.4vw,48px) 120px}
.d-legalis .lg-dos-body h3{font-size:clamp(36px,4vw,58px);font-weight:500;line-height:1.02}
.d-legalis .lg-dos-body>p:not(.lg-cap):not(.lg-col-meta){font-size:clamp(17px,1.3vw,19px);line-height:1.62;color:rgba(243,238,228,.86)}
.d-legalis .lg-dos-body .lg-col-meta{color:var(--gold-l)}
.d-legalis .lg-dos-body .btn{justify-self:start}
.d-legalis .lg-dos-nav{display:flex;justify-content:space-between;gap:16px;margin-top:18px;padding-top:18px;border-top:1px solid rgba(243,238,228,.16)}
.d-legalis .lg-dos-nav button{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0;border:0;background:none;color:rgba(243,238,228,.8);font:600 11.5px/1 var(--sans);letter-spacing:.16em;text-transform:uppercase;cursor:pointer;transition:color .3s}
.d-legalis .lg-dos-nav button:hover{color:var(--gold-l)}
.d-legalis .lg-dos-nav svg{width:16px;height:16px}
.d-legalis .lg-dos-nav button:first-child svg{transform:scaleX(-1)}
.d-legalis .lg-article{display:grid;gap:clamp(36px,4.4vw,72px)}
@media (min-width:1000px){.d-legalis .lg-article.has-pic{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-legalis .lg-article.has-pic .lg-fig{position:sticky;top:96px}}
.d-legalis .lg-fig>div{aspect-ratio:4/5;overflow:hidden;background:var(--cream2)}
.d-legalis .lg-fig img{width:100%;height:100%;object-fit:cover;transform:scale(calc(1.04 + var(--p,0) * .03));transition:transform .2s linear}
.d-legalis .lg-fig figcaption{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;padding-top:12px;border-top:1px solid var(--rule);margin-top:12px;font-size:13.5px;line-height:1.45;color:var(--dim)}
.d-legalis .lg-fig figcaption b{font-family:var(--serif);font-size:16px;font-style:italic;font-weight:600;color:var(--gold-d)}
.d-legalis .lg-text-cols{display:grid;gap:22px}
.d-legalis .lg-copy{display:grid;gap:18px}
@media (min-width:760px){.d-legalis .lg-copy.is-cols{display:block;columns:2;column-gap:clamp(28px,3vw,48px);column-rule:1px solid var(--line)}.d-legalis .lg-copy.is-cols>p{margin-bottom:18px;break-inside:avoid-column}}
.d-legalis .lg-copy>p{color:var(--dim)}
.d-legalis .lg-copy>p:first-child{color:var(--ink);font-size:1.08em}
.d-legalis .lg-copy>p:first-child::first-letter{float:left;margin:.05em .1em 0 0;font-family:var(--serif);font-size:4.4em;font-weight:500;line-height:.8;color:var(--gold-d)}
.d-legalis .lg-brief{display:grid;gap:0;margin-top:clamp(28px,3vw,40px);padding:22px 24px 8px;border:1px solid var(--rule);background:var(--paper)}
.d-legalis .lg-brief>p{padding-bottom:12px;border-bottom:3px double var(--rule);color:var(--ink)}
.d-legalis .lg-brief li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:8px;padding:14px 0;border-bottom:1px solid var(--line)}
.d-legalis .lg-brief li:last-child{border-bottom:0}
.d-legalis .lg-brief li i{font-family:var(--serif);font-size:18px;font-style:italic;color:var(--gold-d)}
@media (min-width:760px){.d-legalis .lg-brief ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:32px}.d-legalis .lg-brief li:nth-last-child(2):nth-child(odd){border-bottom:0}}
.d-legalis .lg-statement{text-align:center}
.d-legalis .lg-statement .lg-wrap{display:grid;justify-items:center;gap:30px}
.d-legalis .lg-orn{display:flex;align-items:center;gap:14px;width:min(240px,60%)}
.d-legalis .lg-orn::before,.d-legalis .lg-orn::after{content:"";flex:1;height:4px;border-top:2px solid var(--gold);border-bottom:1px solid var(--gold)}
.d-legalis .lg-orn i{width:8px;height:8px;background:var(--gold);transform:rotate(45deg)}
.d-legalis .lg-statement h2{max-width:24ch;font-size:var(--z-statement);font-style:italic;font-weight:400;line-height:1.14;letter-spacing:-.01em}
.d-legalis .lg-statement h2 em{font-style:normal;font-weight:500}
.d-legalis .lg-statement h2::before{content:"\\201C";display:block;height:.5em;font-size:1.6em;line-height:.9;color:var(--gold)}
.d-legalis .lg-statement .lg-cap{color:var(--gold-l)}
.d-legalis .lg-team{display:grid;gap:clamp(36px,4vw,56px) clamp(18px,2.4vw,36px);grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
@media (min-width:1080px){.d-legalis .lg-team{grid-template-columns:repeat(var(--cols,3),minmax(0,1fr))}}
.d-legalis .lg-person{display:grid;gap:14px;align-content:start}
.d-legalis .lg-person figure{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--navy)}
.d-legalis .lg-person figure img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.06);transition:filter .8s var(--ease),transform 1.2s var(--ease)}
.d-legalis .lg-person:hover figure img{filter:grayscale(.15) contrast(1.02);transform:scale(1.03)}
.d-legalis .lg-bio{position:absolute;left:0;right:0;bottom:0;max-height:100%;overflow-y:auto;padding:24px 22px 22px;background:color-mix(in srgb,var(--navy) 94%,transparent);color:var(--cream);font-size:15px;line-height:1.6;border-top:2px solid var(--gold)}
.demo-js .d-legalis .lg-bio{transform:translateY(101%);visibility:hidden;transition:transform .6s var(--glide),visibility 0s .6s}
.demo-js .d-legalis .lg-person.is-open .lg-bio{transform:none;visibility:visible;transition:transform .6s var(--glide)}
.d-legalis .lg-person.is-open figure img{filter:grayscale(.3)}
.d-legalis .lg-person.no-pic{padding:26px 0 0;border-top:1px solid var(--rule)}
.d-legalis .lg-person.no-pic .lg-bio{position:static;padding:0;background:none;color:var(--dim);border:0}
.demo-js .d-legalis .lg-person.no-pic .lg-bio{display:grid;grid-template-rows:0fr;transform:none;visibility:hidden;transition:grid-template-rows .6s var(--glide),visibility 0s .6s}
.demo-js .d-legalis .lg-person.no-pic.is-open .lg-bio{grid-template-rows:1fr;visibility:visible;transition:grid-template-rows .6s var(--glide)}
.d-legalis .lg-person.no-pic .lg-bio>p{min-height:0;overflow:hidden}
.d-legalis .lg-person-cap{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 14px;align-items:end}
.d-legalis .lg-person-cap .lg-dos-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.d-legalis .lg-person-cap .lg-dos-btn i{width:40px;height:40px}
.d-legalis .lg-person-cap .lg-cap{grid-column:1/-1;color:var(--gold-d)}
.d-legalis .lg-person h3{grid-column:1;font-size:clamp(25px,2vw,30px);font-weight:600;line-height:1.08}
.d-legalis .lg-person-cap .lg-dos-btn{grid-column:2;grid-row:2;align-self:end}
.d-legalis .lg-person.is-open .lg-dos-btn i::after{transform:none}
.d-legalis .lg-person.is-open .lg-dos-btn i{background:var(--navy);border-color:var(--navy);color:var(--cream)}
.d-legalis .lg-person.no-pic h3{font-size:clamp(30px,2.6vw,38px)}
.d-legalis .lg-steps{position:relative;display:grid;gap:0;counter-reset:lgstep}
@media (min-width:900px){.d-legalis .lg-steps{grid-template-columns:repeat(var(--n,4),minmax(0,1fr))}}
.d-legalis .lg-step{position:relative;display:grid;gap:12px;align-content:start;padding:0 clamp(16px,2vw,32px) 36px 0}
.d-legalis .lg-step h3{font-size:clamp(24px,1.9vw,29px);font-weight:600}
.d-legalis .lg-step b{display:block;font-variant-numeric:lining-nums;font-family:var(--serif);font-size:clamp(64px,6.4vw,104px);font-weight:300;line-height:.86;color:var(--gold-d)}
.d-legalis .lg-step-line{position:relative;display:block;height:1px;margin:10px 0 12px;background:var(--rule);transform-origin:left}
.d-legalis .lg-step-line::after{content:"";position:absolute;left:0;top:-4px;width:9px;height:9px;background:var(--gold);transform:rotate(45deg)}
.demo-js .d-legalis .lg-step[data-rv] .lg-step-line{transform:scaleX(0);transition:transform 1.2s var(--glide) calc(.2s + var(--i,0) * 150ms)}
.demo-js .d-legalis .lg-step[data-rv].in .lg-step-line{transform:none}
.d-legalis .lg-step p{color:var(--dim)}
@media (max-width:899px){.d-legalis .lg-step{grid-template-columns:auto minmax(0,1fr);column-gap:22px;padding:0 0 30px}.d-legalis .lg-step b{grid-row:1/span 3;font-size:64px}.d-legalis .lg-step-line{display:none}.d-legalis .lg-step+.lg-step{padding-top:28px;border-top:1px solid var(--line)}}
.d-legalis .lg-clauses{display:grid;border-top:1px solid var(--rule)}
@media (min-width:860px){.d-legalis .lg-clauses{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(40px,5vw,88px)}}
.d-legalis .lg-clause{display:grid;grid-template-columns:62px minmax(0,1fr);gap:6px 18px;padding:26px 0 28px;border-bottom:1px solid var(--line)}
.d-legalis .lg-clause .lg-ico{grid-row:1/span 2;display:grid;place-items:center;width:42px;height:42px;margin:9px 0 0 9px;border:1px solid var(--rule);color:var(--gold-d);transform:rotate(45deg)}
.d-legalis .lg-clause .lg-ico svg{width:19px;height:19px;transform:rotate(-45deg)}
.d-legalis .lg-clause h3{font-size:clamp(23px,1.8vw,27px);font-weight:600}
.d-legalis .lg-clause p{color:var(--dim)}
.d-legalis .lg-faq{display:grid;gap:clamp(32px,4vw,64px)}
@media (min-width:1000px){.d-legalis .lg-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-legalis .lg-faq>.lg-head{position:sticky;top:96px}}
.d-legalis .lg-acc{border-top:1px solid var(--rule)}
.d-legalis .lg-acc details{border-bottom:1px solid var(--line)}
.d-legalis .lg-acc summary{display:grid;grid-template-columns:34px minmax(0,1fr) 30px;gap:12px;align-items:baseline;min-height:44px;padding:22px 0;cursor:pointer;list-style:none}
.d-legalis .lg-acc summary::-webkit-details-marker{display:none}
.d-legalis .lg-acc summary>i{font-family:var(--serif);font-size:20px;font-style:italic;color:var(--gold-d)}
.d-legalis .lg-acc summary>span{font-family:var(--serif);font-size:clamp(21px,1.7vw,25px);font-weight:600;line-height:1.25;transition:color .3s}
.d-legalis .lg-acc summary:hover>span{color:var(--gold-d)}
.d-legalis .lg-acc summary>b{position:relative;align-self:center;width:30px;height:30px;border:1px solid var(--line);border-radius:50%}
.d-legalis .lg-acc summary>b::before,.d-legalis .lg-acc summary>b::after{content:"";position:absolute;left:9px;right:9px;top:50%;height:1px;background:currentColor;transition:transform .4s var(--ease)}
.d-legalis .lg-acc summary>b::after{transform:rotate(90deg)}
.d-legalis .lg-acc details[open] summary>b::after{transform:none}
.d-legalis .lg-acc details>div{display:grid;grid-template-columns:34px minmax(0,1fr) 30px;gap:12px;padding:0 0 26px}
.d-legalis .lg-acc details>div i{font-family:var(--serif);font-size:20px;font-style:italic;color:var(--dim)}
.d-legalis .lg-acc details>div p{max-width:64ch;color:var(--dim)}
.d-legalis .lg-desk{display:grid;gap:clamp(40px,5vw,80px)}
@media (min-width:1000px){.d-legalis .lg-desk.has-form{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:start}}
.d-legalis .lg-desk-copy{display:grid;gap:24px;align-content:start}
.d-legalis .lg-desk-copy .lg-head{margin-bottom:4px}
.d-legalis .lg-desk-copy>p{max-width:52ch;color:var(--dim)}
.d-legalis .z-reach{gap:2px;color:var(--dim)}
.d-legalis .z-reach a{min-height:40px;color:var(--ink);background:linear-gradient(currentColor,currentColor) 0 calc(100% - 8px)/0 1px no-repeat;transition:background-size .5s var(--ease)}
.d-legalis .z-reach a:hover{background-size:100% 1px}
.d-legalis .z-reach .z-route{color:var(--gold-d)}
.d-legalis .lg-navy .z-reach .z-route{color:var(--gold-l)}
.d-legalis .lg-desk-copy .z-hours{max-width:460px}
.d-legalis .lg-letter{position:relative;padding:clamp(26px,3.2vw,48px);background:var(--paper);color:#121c2b;--ink:#121c2b;--dim:#5b6271;--line:rgba(18,28,43,.16);--z-ink:#121c2b;--z-dim:#5b6271;--z-line:rgba(18,28,43,.2);--z-accent:var(--gold-d);--z-on-accent:#faf7f1;box-shadow:0 30px 60px -30px rgba(0,0,0,.5)}
.d-legalis .lg-letter::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;border-top:2px solid var(--gold);border-bottom:1px solid var(--gold)}
.d-legalis .lg-letter-top{display:flex;align-items:center;gap:14px;margin-bottom:26px;padding-bottom:18px;border-bottom:1px solid var(--line)}
.d-legalis .lg-letter-top svg{flex:none;width:30px;height:30px;color:var(--gold-d)}
.d-legalis .lg-letter-top div{display:grid;gap:2px;min-width:0}
.d-legalis .lg-letter-top b{font-family:var(--serif);font-size:24px;font-weight:600;line-height:1.15;overflow-wrap:anywhere}
.d-legalis .lg-letter-top span{color:var(--dim)}
.d-legalis .lg-letter .z-field input,.d-legalis .lg-letter .z-field select,.d-legalis .lg-letter .z-field textarea{border:0;border-bottom:1px solid rgba(18,28,43,.32);padding:10px 0;background:transparent}
.d-legalis .lg-letter .z-field select{background-image:linear-gradient(45deg,transparent 50%,#121c2b 50%),linear-gradient(135deg,#121c2b 50%,transparent 50%);background-position:calc(100% - 10px) 50%,calc(100% - 5px) 50%;background-size:5px 5px;background-repeat:no-repeat;padding-right:24px}
.d-legalis .lg-letter .z-field textarea{border:1px solid rgba(18,28,43,.32);padding:12px 14px}
.d-legalis .lg-letter .z-field input:focus,.d-legalis .lg-letter .z-field select:focus,.d-legalis .lg-letter .z-field textarea:focus{border-color:var(--navy)}
.d-legalis .lg-letter .z-field label{font-size:11.5px;letter-spacing:.16em;font-weight:600}
.d-legalis .lg-letter .btn{background:var(--navy);color:var(--cream)}
.d-legalis .lg-letter .btn:hover{background:var(--navy3);outline-color:var(--navy)}
.d-legalis .lg-letter .form-status{border-color:var(--gold)}
.d-legalis .lg-box{padding:clamp(24px,3vw,40px);border:1px solid var(--rule);background:var(--paper);box-shadow:inset 0 0 0 4px var(--paper),inset 0 0 0 5px var(--line)}
.d-legalis .lg-box-top{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 16px;padding-bottom:14px;margin-bottom:6px;border-bottom:3px double var(--rule)}
.d-legalis .lg-box-top h3{font-size:28px}
.d-legalis .z-hours{border-top:0}
.d-legalis .z-hours div{padding:13px 0;border-bottom:1px solid var(--line)}
.d-legalis .z-hours div:last-child{border-bottom:0}
.d-legalis .z-hours dt{font-weight:500}
.d-legalis .z-hours .is-today dt,.d-legalis .z-hours .is-today dd{color:var(--gold-d);font-weight:600}
.d-legalis .lg-navy .z-hours .is-today dt,.d-legalis .lg-navy .z-hours .is-today dd{color:var(--gold-l)}
.d-legalis .lg-spread{display:grid;gap:clamp(10px,1.2vw,18px);grid-template-columns:repeat(2,minmax(0,1fr))}
.d-legalis .lg-spread figure{display:grid;gap:10px;align-content:start}
.d-legalis .lg-spread figure>div{aspect-ratio:4/3;overflow:hidden;background:var(--cream2)}
.d-legalis .lg-spread img{width:100%;height:100%;object-fit:cover;filter:saturate(.8);transition:transform 1.2s var(--ease),filter .8s}
.d-legalis .lg-spread figure:hover img{transform:scale(1.035);filter:none}
.d-legalis .lg-spread figcaption{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;font-size:13px;line-height:1.4;color:var(--dim)}
.d-legalis .lg-spread figcaption b{font-family:var(--serif);font-size:15px;font-style:italic;color:var(--gold-d)}
.d-legalis .lg-spread figure:first-child{grid-column:1/-1}
.d-legalis .lg-spread figure:first-child>div{aspect-ratio:16/9}
@media (min-width:900px){.d-legalis .lg-spread{grid-template-columns:repeat(12,minmax(0,1fr))}.d-legalis .lg-spread figure{grid-column:span 4}.d-legalis .lg-spread.n-1 figure:first-child{grid-column:2/span 10}.d-legalis .lg-spread.n-2 figure{grid-column:span 6}.d-legalis .lg-spread.n-2 figure:first-child>div{aspect-ratio:4/3}.d-legalis .lg-spread.n-many figure:first-child{grid-column:span 8;grid-row:span 2}.d-legalis .lg-spread.n-many figure:first-child>div{aspect-ratio:auto;height:calc(100% - 30px);min-height:420px}.d-legalis .lg-spread.n-3 figure:first-child{grid-column:span 8;grid-row:span 2}.d-legalis .lg-spread.n-3 figure:first-child>div{aspect-ratio:auto;height:calc(100% - 30px)}.d-legalis .lg-spread.n-4 figure:nth-child(4),.d-legalis .lg-spread.n-many figure:nth-child(n+4){grid-column:span 4}.d-legalis .lg-spread.n-4 figure:nth-child(4){grid-column:span 12}.d-legalis .lg-spread.n-4 figure:nth-child(4)>div{aspect-ratio:21/8}}
.d-legalis .lg-show{position:relative;display:grid;align-items:end;min-height:min(86svh,780px);padding:0;overflow:hidden;background:var(--navy)}
.d-legalis .lg-show-media{position:absolute;inset:-6% 0}
.d-legalis .lg-show-media img{width:100%;height:100%;object-fit:cover;filter:saturate(.7);transform:translateY(calc(var(--p,0) * -3%))}
.d-legalis .lg-show .lg-wrap{position:relative;z-index:1;padding-block:clamp(40px,6vw,90px)}
.d-legalis .lg-show-plate{display:grid;gap:18px;justify-items:start;max-width:560px;padding:clamp(26px,3vw,44px);background:var(--navy);color:var(--cream);border-top:4px double var(--gold)}
.d-legalis .lg-show-plate h2{font-size:clamp(34px,3.8vw,56px)}
.d-legalis .lg-show-plate h2 em{color:var(--gold-l)}
.d-legalis .lg-show-plate p{color:rgba(243,238,228,.8)}
.d-legalis .lg-show.no-pic{min-height:0}
.d-legalis .lg-show.no-pic .lg-show-plate{max-width:none;padding:0;border:0}
.d-legalis .lg-cta .lg-wrap{display:grid;justify-items:center;gap:26px;text-align:center}
.d-legalis .lg-cta-frame{display:grid;justify-items:center;gap:24px;width:100%;padding:clamp(44px,6vw,90px) 0;border-block:1px solid var(--rule);box-shadow:0 -5px 0 -4px var(--rule),0 5px 0 -4px var(--rule)}
.d-legalis .lg-cta h2{max-width:20ch}
.d-legalis .lg-cta p{max-width:52ch;color:var(--dim)}
.d-legalis .lg-pubs{display:grid;gap:clamp(36px,4vw,56px)}
@media (min-width:1000px){.d-legalis .lg-pubs{grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:0}.d-legalis .lg-pubs>div{padding:0 clamp(20px,2.2vw,32px)}.d-legalis .lg-pubs>div+div{border-left:1px solid var(--line)}.d-legalis .lg-pubs>div:first-child{padding-left:0}.d-legalis .lg-pubs>div:last-child{padding-right:0}}
.d-legalis .lg-pubs h3{padding-bottom:12px;margin-bottom:4px;border-bottom:3px double var(--rule);font-size:clamp(24px,2vw,30px)}
.d-legalis .lg-pub{display:grid;gap:8px;padding:18px 0;border-bottom:1px solid var(--line)}
.d-legalis .lg-pub b{font-family:var(--serif);font-size:21px;font-weight:600;line-height:1.2}
.d-legalis .lg-pub p{font-size:15px;color:var(--dim)}
.d-legalis .lg-pub small{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 14px;font-size:11.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-d)}
.d-legalis .lg-pub small span:last-child{letter-spacing:.04em;text-transform:none;font-size:14px;color:var(--ink)}
.d-legalis .lg-fine{margin-top:28px;font-size:13.5px;color:var(--dim)}
.d-legalis .lg-tariffs{display:grid;gap:0;border-top:1px solid var(--rule);grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.d-legalis .lg-tariff{display:grid;gap:16px;align-content:start;padding:32px clamp(20px,2.4vw,34px) 36px;border-bottom:1px solid var(--line)}
.d-legalis .lg-tariff+.lg-tariff{border-left:1px solid var(--line)}
@media (max-width:620px){.d-legalis .lg-tariff{padding-inline:0}.d-legalis .lg-tariff+.lg-tariff{border-left:0}}
.d-legalis .lg-tariff.is-featured{background:var(--navy);color:var(--cream);padding-inline:clamp(20px,2.4vw,34px);--dim:rgba(243,238,228,.74);--line:rgba(243,238,228,.18);--ink:#f3eee4}
.d-legalis .lg-tariff h3{font-size:30px}
.d-legalis .lg-tariff .lg-price{font-family:var(--serif);font-size:clamp(34px,3vw,46px);font-weight:500;line-height:1}
.d-legalis .lg-tariff .lg-price span{font-family:var(--sans);font-size:14px;color:var(--dim)}
.d-legalis .lg-tariff>p{color:var(--dim)}
.d-legalis .lg-tariff .lg-cap{color:var(--gold-d)}
.d-legalis .lg-tariff.is-featured .lg-cap{color:var(--gold-l)}
.d-legalis .lg-tariff ul{display:grid;gap:0;border-top:1px solid var(--line)}
.d-legalis .lg-tariff li{padding:10px 0 10px 22px;border-bottom:1px solid var(--line);position:relative;font-size:15px}
.d-legalis .lg-tariff li::before{content:"";position:absolute;left:2px;top:1.15em;width:6px;height:6px;background:var(--gold);transform:rotate(45deg)}
.d-legalis .lg-foot{padding:clamp(64px,8vw,120px) 0 120px;background:var(--navy);color:var(--cream);--ink:#f3eee4;--dim:rgba(243,238,228,.7);--line:rgba(243,238,228,.16);--rule:var(--gold)}
.d-legalis .lg-foot-mast{display:grid;justify-items:center;gap:18px;text-align:center}
.d-legalis .lg-foot-mast .lg-double{width:100%;border-color:var(--gold)}
.d-legalis .lg-foot-name{display:block;max-width:100%;padding:6px 0;font-family:var(--serif);font-size:clamp(44px,7.4vw,120px);font-weight:500;line-height:1.02;letter-spacing:-.02em;white-space:nowrap}
.d-legalis .lg-foot-mast>p:not(.lg-foot-name){max-width:60ch;font-family:var(--serif);font-size:20px;font-style:italic;color:var(--dim)}
.d-legalis .lg-foot-cta{display:flex;flex-wrap:wrap;justify-content:center;gap:14px 24px;margin-top:8px}
.d-legalis .lg-foot-grid{display:grid;gap:36px 32px;margin-top:clamp(48px,6vw,88px);grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.d-legalis .lg-foot-grid>div{display:grid;gap:6px;align-content:start;padding-top:16px;border-top:1px solid var(--line);color:var(--dim);font-size:15px}
.d-legalis .lg-foot-grid h3{margin-bottom:6px;font-family:var(--sans);font-size:11.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--gold-l)}
.d-legalis .lg-foot-grid a{display:inline-flex;align-items:center;min-height:36px;color:var(--ink);transition:color .3s}
.d-legalis .lg-foot-grid a:hover{color:var(--gold-l)}
.d-legalis .lg-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:clamp(40px,5vw,72px);padding-top:20px;border-top:1px solid var(--line);font-size:13px;color:var(--dim)}
.d-legalis .lg-legal a{text-decoration:underline;text-underline-offset:3px}
.d-legalis .z-sec{background:var(--cream)}
.d-legalis .z-card,.d-legalis .z-channel{background:var(--paper)}
.d-legalis .z-quotes blockquote>p{font-style:italic}
.d-legalis .z-ba-sec .z-cards{grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))}
.d-legalis .z-ba{aspect-ratio:16/10}
@media (prefers-reduced-motion:reduce){.d-legalis *,.d-legalis *::before,.d-legalis *::after{animation:none!important}.d-legalis .lg-dlg{transition:none}}
`
  .replace(/\n/g, "")
  .trim();

const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-legalis');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,html=d.documentElement;
var hdr=root.querySelector('.lg-hdr'),nav=root.querySelector('.lg-nav'),off=0;
function stick(){if(hdr)hdr.classList.toggle('is-stuck',off>0&&W.scrollY>=off-1)}
function measure(){if(!hdr)return;off=nav&&nav.offsetParent?Math.round(nav.getBoundingClientRect().top-hdr.getBoundingClientRect().top):0;hdr.style.top=(-off)+'px';root.style.setProperty('--lg-hh',(hdr.offsetHeight-off)+'px');stick()}
measure();W.addEventListener('scroll',stick,{passive:true});W.addEventListener('resize',measure);W.addEventListener('load',measure);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(measure);
q('[data-date]').forEach(function(el){try{el.textContent=new Date().toLocaleDateString(html.lang||'nl',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Amsterdam'});el.hidden=false}catch(e){}});
q('[data-topic]').forEach(function(a){a.addEventListener('click',function(){var t=a.getAttribute('data-topic'),sec=d.getElementById((a.getAttribute('href')||'').slice(1));if(!sec||!t)return;var sel=sec.querySelector('select[name=service]'),hit=false;if(sel)[].some.call(sel.options,function(o){if(!o.disabled&&o.text.trim().toLowerCase()===t.trim().toLowerCase()){sel.value=o.value;hit=true}return hit});if(hit)return;var ta=sec.querySelector('textarea[name=message]');if(ta&&!ta.value.trim())ta.value=(a.getAttribute('data-prefix')||'')+t+'\\n\\n'})});
q('[data-bio]').forEach(function(b){var p=b.closest('.lg-person');b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o?'true':'false');if(p)p.classList.toggle('is-open',o)})});
d.addEventListener('keydown',function(e){if(e.key!=='Escape')return;q('[data-bio][aria-expanded="true"]').forEach(function(b){b.click();b.focus()})});
q('dialog[data-dossier]').forEach(function(dlg){var arts=q('.lg-dos',dlg),cur=0,from=null,count=dlg.querySelector('[data-dos-n]'),bg=d.createElement('div');if(!arts.length||typeof dlg.show!=='function')return;bg.className='lg-dlg-bg';dlg.parentNode.insertBefore(bg,dlg);bg.addEventListener('click',function(){shut()});
function show(k){cur=(k+arts.length)%arts.length;arts.forEach(function(a,n){a.hidden=n!==cur});if(count)count.textContent=arts[cur].getAttribute('data-n');try{history.replaceState(null,'','#'+arts[cur].id)}catch(e){}var sc=arts[cur];sc.scrollTop=0}
function open(k,btn){from=btn||null;show(k);if(!dlg.open){dlg.show();html.style.overflow='hidden';requestAnimationFrame(function(){requestAnimationFrame(function(){dlg.classList.add('is-in');bg.classList.add('is-in')})})}var x=dlg.querySelector('.lg-x');if(x)x.focus()}
function shut(keep){if(!dlg.open)return;dlg.classList.remove('is-in');bg.classList.remove('is-in');html.style.overflow='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}var done=function(){if(dlg.open)dlg.close();if(from&&!keep)from.focus()};if(reduce||keep)done();else setTimeout(done,560)}
q('[data-dos-open="'+dlg.id+'"]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-k'),k=0;arts.forEach(function(a,n){if(a.id===id)k=n});open(k,b)})});
dlg.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();shut();return}if(e.key!=='Tab')return;var f=q('a[href],button',dlg).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}});
q('[data-dos-close]',dlg).forEach(function(b){b.addEventListener('click',function(){shut()})});
q('[data-dos-step]',dlg).forEach(function(b){b.addEventListener('click',function(){show(cur+ +b.getAttribute('data-dos-step'))})});
q('a[href^="#"]',dlg).forEach(function(a){a.addEventListener('click',function(){shut(true)})});
var h=location.hash.slice(1);if(h)arts.forEach(function(a,n){if(a.id===h)open(n,null)})});
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey)return;var id=a.getAttribute('href').slice(1),t=id==='top'?null:d.getElementById(id);if(id&&id!=='top'&&!t)return;e.preventDefault();if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});else W.scrollTo({top:0,behavior:reduce?'auto':'smooth'});try{history.pushState(null,'','#'+id)}catch(x){}});
})();`;

const WORDS: Record<string, { edition: string; dossier: string; discuss: string; prev: string; next: string; profile: string; brief: string; to: string; subject: string; fig: string; of: string }> = {
  nl: { edition: "In deze uitgave", dossier: "Dossier", discuss: "Bespreek dit", prev: "Vorige", next: "Volgende", profile: "Profiel", brief: "In het kort", to: "Bericht aan", subject: "Onderwerp: ", fig: "Afb.", of: "van" },
  en: { edition: "In this edition", dossier: "Dossier", discuss: "Discuss this", prev: "Previous", next: "Next", profile: "Profile", brief: "At a glance", to: "Message to", subject: "Subject: ", fig: "Fig.", of: "of" },
  de: { edition: "In dieser Ausgabe", dossier: "Dossier", discuss: "Besprechen", prev: "Zurück", next: "Weiter", profile: "Profil", brief: "Auf einen Blick", to: "Nachricht an", subject: "Betreff: ", fig: "Abb.", of: "von" },
  fr: { edition: "Dans cette édition", dossier: "Dossier", discuss: "En parler", prev: "Précédent", next: "Suivant", profile: "Profil", brief: "En bref", to: "Message à", subject: "Objet : ", fig: "Fig.", of: "sur" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const ROMAN: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
function roman(n: number) {
  let out = "";
  let x = n;
  for (const [v, s] of ROMAN) while (x >= v) ((out += s), (x -= v));
  return out;
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);

const Seal = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    <rect x="7" y="14" width="18" height="13" />
    <path d="M11 14v-4a5 5 0 0 1 10 0v4M16 19v4" />
  </svg>
);

/** Which sections open with a numbered heading, in page order: the same rule the CSS counter follows. */
function numbering(c: Ctx): Map<string, number> {
  const out = new Map<string, number>();
  let n = 0;
  const real = (r: string) => Boolean(c.spec.images.find((im) => im.key === r && im.license !== "generated" && /^https:\/\//.test(im.src)));
  for (const s of c.spec.sections) {
    if (s.type === "statement" || s.type === "cta" || s.type === "showcase") continue;
    if (s.type === "gallery" && !s.images.some(real)) continue;
    if (s.type === "beforeafter" && !s.pairs.some((p) => real(p.before) && real(p.after))) continue;
    if (s.type === "menu" && !s.categories.some((cat) => cat.items.length)) continue;
    out.set(s.id, ++n);
  }
  return out;
}

/** The *marked* headline in lines that rise one after the other. */
function Lines({ text, parts }: { text: string; parts: number }) {
  const { lines } = splitLines(text, parts);
  return (
    <>
      {lines.map((l, n) => (
        <span key={n} className="lg-ln" style={i(n)}>
          <span>{l}</span>
        </span>
      ))}
    </>
  );
}

function Head({ kicker, title, intro, id, split }: HeadProps & { split?: boolean }) {
  return (
    <header className={`lg-head${split && intro ? " is-split" : ""}`}>
      <p className="lg-folio lg-cap" data-rv>
        {kicker ? <span>{kicker}</span> : null}
      </p>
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

/** Where "discuss this" points: the intake or the contact section with a form. */
const askHref = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact" && x.showForm) ?? c.spec.sections.find((x) => x.type === "contact");
  return s ? `#${s.id}` : null;
};

const navOf = (c: Ctx) =>
  c.nav.map((n) => {
    const t = c.spec.sections.find((x) => x.id === n.id)?.title.replace(/\*/g, "");
    return { id: n.id, label: t && t.length <= 18 ? t : n.label };
  });

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const nums = numbering(c);
  const links = navOf(c);
  return (
    <>
      <header className="lg-hdr hdr">
        <div className="lg-wrap lg-strip lg-cap">
          <span>
            <span data-date hidden />
            {b.city ? (
              <>
                <i aria-hidden="true" />
                <span>{b.city}</span>
              </>
            ) : null}
            <NowBadge c={c} className="lg-now" />
          </span>
          <span>
            {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
            {b.phone && b.email ? <i aria-hidden="true" /> : null}
            {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
          </span>
        </div>
        <div className="lg-wrap lg-mast">
          <a href="#top" className={`lg-name${c.name.length > 30 ? " is-long" : ""}`}>
            <Emblem c={c} />
            {c.name}
          </a>
          {b.tagline && b.tagline !== c.name ? <p className="lg-tag">{b.tagline}</p> : null}
          <button type="button" className="lg-burger menu-btn" aria-expanded="false" aria-controls="lg-sheet">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
        </div>
        <div className="lg-wrap">
          <span className="lg-mast-rule" aria-hidden="true" />
          <div className="lg-nav">
            <a href="#top" className="lg-nav-name" tabIndex={-1} aria-hidden="true">
              {c.name}
            </a>
            <nav aria-label={c.t.menu} className="lg-links" data-nav>
              {links.map((n) => (
                <a key={n.id} href={`#${n.id}`}>
                  <span>{n.label}</span>
                </a>
              ))}
            </nav>
            <a href={cta.href} className="lg-text">
              {cta.label} <Arrow />
            </a>
          </div>
        </div>
      </header>
      <div id="lg-sheet" className="lg-sheet" data-nav inert>
        <p className="lg-sheet-label lg-cap">{words(c).edition}</p>
        <nav aria-label={c.t.menu}>
          {links.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <b>{n.label}</b>
              <s aria-hidden="true" />
              <i>{nums.get(n.id) ? roman(nums.get(n.id)!) : ""}</i>
            </a>
          ))}
        </nav>
        <div className="lg-sheet-foot">
          <a href={cta.href} className="btn lg-fill">
            {cta.label} <Arrow />
          </a>
          <NowBadge c={c} className="lg-now" />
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
  const b = c.spec.business;
  const w = words(c);
  const p = c.photo(hero.image);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 66 ? "is-xs" : plain.length > 46 ? "is-s" : plain.length > 26 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const nums = numbering(c);
  const toc = c.nav
    .map((n) => {
      const s = c.spec.sections.find((x) => x.id === n.id);
      return s && nums.get(n.id) ? { id: n.id, n: nums.get(n.id)!, title: s.title } : null;
    })
    .filter((x): x is { id: string; n: number; title: string } => Boolean(x));
  const kick = [hero.eyebrow, b.city && !hero.eyebrow.toLowerCase().includes(b.city.toLowerCase()) ? b.city : ""].filter(Boolean);
  const factList = facts.length ? (
    <dl className="lg-facts">
      {facts.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  ) : null;
  return (
    <section className="lg-hero" aria-labelledby="lg-h1">
      <div className="lg-wrap">
        <div className="lg-hero-grid">
          <div className="lg-hero-main">
            {kick.length ? (
              <p className="lg-kicker lg-cap">
                {kick.map((k) => (
                  <span key={k}>{k}</span>
                ))}
              </p>
            ) : null}
            <h1 id="lg-h1" className={size}>
              <Lines text={hero.headline} parts={plain.length > 60 ? 4 : plain.length > 30 ? 3 : 2} />
            </h1>
            <div className="lg-hero-cols">
              <p className="lg-lede">{hero.subheadline}</p>
              <div className="lg-act">
                <Btn c={c} href={hero.primaryCta.href}>
                  {hero.primaryCta.label} <Arrow />
                </Btn>
                {hero.secondaryCta ? (
                  <Btn c={c} href={hero.secondaryCta.href} variant="text">
                    {hero.secondaryCta.label} <Arrow />
                  </Btn>
                ) : null}
                {p ? factList : null}
              </div>
            </div>
          </div>
          <aside className="lg-hero-panel lg-plate" aria-label={p ? undefined : c.t.contact}>
            {p ? (
              <figure className="lg-hero-fig">
                <div>
                  <Pic p={p} eager sizes="(min-width: 1000px) 34vw, 100vw" />
                </div>
                <figcaption className="lg-cap">
                  <span>
                    <b>{w.fig} 1</b> {hero.note || b.city || ""}
                  </span>
                  <NowBadge c={c} className="lg-now" />
                </figcaption>
              </figure>
            ) : (
              <div className="lg-plate-in">
                <p className="lg-cap">{c.t.contact}</p>
                <blockquote>{em(b.tagline && b.tagline !== hero.headline.replace(/\*/g, "") ? b.tagline : hero.eyebrow || c.name)}</blockquote>
                {factList}
                <NowBadge c={c} className="lg-now" />
                <a href={hero.primaryCta.href} className="btn lg-fill">
                  {hero.primaryCta.label} <Arrow />
                </a>
              </div>
            )}
          </aside>
        </div>
        {toc.length >= 3 ? (
          <nav className="lg-toc" aria-label={w.edition}>
            <p className="lg-cap">{w.edition}</p>
            <ol style={{ ["--n" as string]: Math.min(toc.length, 5) }}>
              {toc.slice(0, 5).map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>
                    <i>{roman(t.n)}.</i>
                    <b>{em(t.title)}</b>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : (
          <span className="lg-hero-end" aria-hidden="true" />
        )}
      </div>
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  return (
    <footer className="lg-foot">
      <div className="lg-wrap">
        <div className="lg-foot-mast">
          <span className="lg-double" aria-hidden="true" />
          <p className="lg-foot-name" aria-hidden="true">
            {c.name}
          </p>
          <span className="lg-double" aria-hidden="true" />
          {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
          <div className="lg-foot-cta">
            <a href={cta.href} className="btn lg-fill" style={{ background: "var(--gold)", color: "var(--navy)" }}>
              {cta.label} <Arrow />
            </a>
          </div>
        </div>
        <div className="lg-foot-grid">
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
        <Legal c={c} className="lg-legal" />
      </div>
    </footer>
  );
}

/** The confidential desk: the copy on the left, the letter (form) on the right. */
function Desk({ c, s, kicker, body, form, children }: { c: Ctx; s: SiteSection; kicker: string; body: string; form: ReactNode | null; children?: ReactNode }) {
  return (
    <section className="lg-sec lg-navy" id={s.id}>
      <div className={`lg-wrap lg-desk${form ? " has-form" : ""}`}>
        <div className="lg-desk-copy">
          <Head kicker={kicker} title={s.title} />
          {body ? <p data-rv>{body}</p> : null}
          <Reach c={c} />
          {children}
        </div>
        {form ? (
          <div className="lg-letter" data-rv>
            <div className="lg-letter-top">
              <Seal />
              <div>
                <span className="lg-cap">{words(c).to}</span>
                <b>{c.name}</b>
              </div>
            </div>
            {form}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export const legalis: Family = {
  key: "legalis",
  root: "d-legalis",
  fonts: ["Cormorant Garamond", "Schibsted Grotesk"],
  themeColor: "#f3eee4",
  accent: "#b8914a",
  onAccent: "#0f1c2e",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "lg-wrap", eyebrow: "lg-cap", btn: "lg-fill", btnAlt: "lg-line", btnText: "lg-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  heroVariants: ["mirror"],
  sections: {
    services: (s, c) => {
      const w = words(c);
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const ask = askHref(c);
      const dlg = `${s.id}-dossier`;
      const withPic = s.items.map((it, n) => ({ it, n, p: pics[n] })).filter((x): x is { it: (typeof s.items)[number]; n: number; p: Photo } => Boolean(x.p));
      const count = s.items.length;
      const cols = count % 3 === 0 || count > 4 ? 3 : count === 1 ? 1 : 2;
      return (
        <section className="lg-sec" id={s.id}>
          <div className="lg-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} split />
            <ol className="lg-cols" style={{ ["--cols" as string]: cols }}>
              {s.items.map((it, n) => (
                <li key={n} className="lg-col" data-rv style={i(n % 3)}>
                  <p className="lg-col-n">
                    <b aria-hidden="true">{roman(n + 1).toLowerCase()}.</b>
                    {it.duration ? <span className="lg-cap">{it.duration}</span> : null}
                  </p>
                  <h3>{it.title}</h3>
                  <p>{it.description}</p>
                  {it.price ? <p className="lg-col-meta">{it.price}</p> : <span />}
                  {ask || pics[n] ? (
                    <div className="lg-col-acts">
                      {ask ? (
                        <a href={ask} className="lg-text" data-topic={it.title} data-prefix={w.subject}>
                          {w.discuss} <Arrow />
                        </a>
                      ) : (
                        <span />
                      )}
                      {pics[n] ? (
                        <button type="button" className="lg-dos-btn" aria-haspopup="dialog" aria-controls={dlg} data-dos-open={dlg} data-k={`${s.id}-${n + 1}`}>
                          <span>{w.dossier}</span>
                          <i aria-hidden="true" />
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
          {withPic.length ? (
            <dialog className="lg-dlg" id={dlg} data-dossier aria-label={`${w.dossier}: ${s.title.replace(/\*/g, "")}`}>
              <div className="lg-dlg-in">
                <div className="lg-dlg-top lg-cap">
                  <span>
                    {w.dossier} <b data-dos-n>i</b> {w.of} {roman(count).toLowerCase()}
                  </span>
                  <button type="button" className="lg-x" data-dos-close>
                    {c.t.close}
                    <i aria-hidden="true" />
                  </button>
                </div>
                {withPic.map(({ it, n, p }, k) => (
                  <article key={n} className="lg-dos" id={`${s.id}-${n + 1}`} data-n={roman(n + 1).toLowerCase()} hidden={k !== 0}>
                    <figure>
                      <Pic p={p} sizes="(min-width: 800px) 420px, 100vw" />
                    </figure>
                    <div className="lg-dos-body">
                      <p className="lg-cap" style={{ color: "var(--gold-l)" }}>
                        {c.t.kick.services} · {roman(n + 1)}
                      </p>
                      <h3>{it.title}</h3>
                      <p>{it.description}</p>
                      {it.duration || it.price ? <p className="lg-col-meta">{[it.duration, it.price].filter(Boolean).join(" · ")}</p> : null}
                      {ask ? (
                        <a href={ask} className="btn lg-fill" data-topic={it.title} data-prefix={w.subject} style={{ background: "var(--gold)", color: "var(--navy)" }}>
                          {w.discuss} <Arrow />
                        </a>
                      ) : null}
                      {withPic.length > 1 ? (
                        <div className="lg-dos-nav">
                          <button type="button" data-dos-step="-1">
                            <Arrow /> {w.prev}
                          </button>
                          <button type="button" data-dos-step="1">
                            {w.next} <Arrow />
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </dialog>
          ) : null}
        </section>
      );
    },
    about: (s, c) => {
      const w = words(c);
      const p = c.photo(s.image);
      const chars = s.paragraphs.join(" ").length;
      return (
        <section className="lg-sec" id={s.id}>
          <div className="lg-wrap">
            <Head kicker={c.t.kick.about} title={s.title} />
            <div className={`lg-article${p ? " has-pic" : ""}`}>
              {p ? (
                <figure className="lg-fig" data-rv>
                  <div data-px>
                    <Pic p={p} sizes="(min-width: 1000px) 38vw, 92vw" />
                  </div>
                  <figcaption>
                    <b>{w.fig} 2</b>
                    <span>{p.alt}</span>
                  </figcaption>
                </figure>
              ) : null}
              <div>
                <div className={`lg-copy${chars > (p ? 700 : 420) ? " is-cols" : ""}`} data-rv>
                  {s.paragraphs.map((x, n) => (
                    <p key={n}>{x}</p>
                  ))}
                </div>
                {s.highlights.length ? (
                  <div className="lg-brief" data-rv>
                    <p className="lg-cap">{w.brief}</p>
                    <ul>
                      {s.highlights.map((h, n) => (
                        <li key={h}>
                          <i aria-hidden="true">{roman(n + 1).toLowerCase()}.</i>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      );
    },
    statement: (s) => (
      <section className="lg-sec lg-navy lg-statement" id={s.id}>
        <div className="lg-wrap">
          <span className="lg-orn" data-rv aria-hidden="true">
            <i />
          </span>
          <h2 data-rv>{em(s.title)}</h2>
          {s.note ? (
            <p className="lg-cap" data-rv>
              — {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    team: (s, c) => {
      const w = words(c);
      const n = s.members.length;
      return (
        <section className="lg-sec" id={s.id}>
          <div className="lg-wrap">
            <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} split />
            <ul className="lg-team" style={{ ["--cols" as string]: n === 4 || n >= 7 ? 4 : n === 2 ? 2 : 3 }}>
              {s.members.map((m, k) => {
                const p = c.photo(m.image);
                const bioId = `${s.id}-bio-${k + 1}`;
                return (
                  <li key={k} className={`lg-person${p ? "" : " no-pic"}`} data-rv style={i(k % 4)}>
                    {p ? (
                      <figure>
                        <Pic p={p} sizes="(min-width: 1080px) 24vw, (min-width: 600px) 45vw, 92vw" />
                        {m.bio ? (
                          <div className="lg-bio" id={bioId}>
                            <p>{m.bio}</p>
                          </div>
                        ) : null}
                      </figure>
                    ) : null}
                    <div className="lg-person-cap">
                      <p className="lg-cap">{m.role}</p>
                      <h3>{m.name}</h3>
                      {m.bio ? (
                        <button type="button" className="lg-dos-btn" data-bio aria-expanded="false" aria-controls={bioId}>
                          <span>{w.profile}</span>
                          <i aria-hidden="true" />
                        </button>
                      ) : null}
                    </div>
                    {!p && m.bio ? (
                      <div className="lg-bio" id={bioId}>
                        <p>{m.bio}</p>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      );
    },
    process: (s, c) => (
      <section className="lg-sec" id={s.id}>
        <div className="lg-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} split />
          <ol className="lg-steps" style={{ ["--n" as string]: s.steps.length }}>
            {s.steps.map((st, n) => (
              <li key={n} className="lg-step" data-rv style={i(n)}>
                <b aria-hidden="true">{n + 1}</b>
                <span className="lg-step-line" aria-hidden="true" />
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    features: (s, c) => (
      <section className="lg-sec lg-tint" id={s.id}>
        <div className="lg-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} split />
          <ul className="lg-clauses">
            {s.items.map((it, n) => (
              <li key={n} className="lg-clause" data-rv style={i(n % 2)}>
                <span className="lg-ico" aria-hidden="true">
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
    faq: (s, c) => {
      return (
        <section className="lg-sec" id={s.id}>
          <div className="lg-wrap lg-faq">
            <Head kicker={c.t.kick.faq} title={s.title} />
            <div className="lg-acc" data-acc>
              {s.items.map((it, n) => (
                <details key={n} data-rv style={i(n % 4)}>
                  <summary>
                    <i aria-hidden="true">{roman(n + 1).toLowerCase()}.</i>
                    <span>{it.q}</span>
                    <b aria-hidden="true" />
                  </summary>
                  <div>
                    <i aria-hidden="true" />
                    <p>{it.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      );
    },
    contact: (s, c) => (
      <Desk c={c} s={s} kicker={c.t.kick.contact} body={s.body} form={s.showForm ? <DemoForm c={c} kind="message" uid={`f-${s.id}`} /> : null}>
        {!c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") ? <Hours c={c} /> : null}
      </Desk>
    ),
    booking: (s, c) => <Desk c={c} s={s} kicker={c.t.kick.booking} body={s.body} form={<DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />} />,
    hours: (s, c) => (
      <section className="lg-sec lg-tint" id={s.id}>
        <div className="lg-wrap lg-desk has-form">
          <div className="lg-desk-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="lg-box" data-rv>
            <div className="lg-box-top">
              <h3>{c.t.hours}</h3>
              <NowBadge c={c} className="lg-now" />
            </div>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p className="z-note">{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    gallery: (s, c) => {
      const w = words(c);
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p)).slice(0, 7);
      if (!pics.length) return null;
      const n = pics.length;
      return (
        <section className="lg-sec" id={s.id}>
          <div className="lg-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            <div className={`lg-spread n-${n > 4 ? "many" : n}`}>
              {pics.map((p, k) => (
                <figure key={k} data-rv style={i(k % 3)}>
                  <div>
                    <Pic p={p} sizes={k === 0 ? "(min-width: 900px) 64vw, 100vw" : "(min-width: 900px) 32vw, 50vw"} />
                  </div>
                  <figcaption>
                    <b>
                      {w.fig} {k + 3}
                    </b>
                    <span>{p.alt}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    },
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`lg-show${p ? "" : " no-pic lg-sec lg-navy"}`} id={s.id}>
          {p ? (
            <div className="lg-show-media" data-px>
              <Pic p={p} sizes="100vw" />
            </div>
          ) : null}
          <div className="lg-wrap">
            <div className="lg-show-plate" data-rv>
              <h2>{em(s.title)}</h2>
              {s.body ? <p>{s.body}</p> : null}
              {s.cta ? (
                <a href={s.cta.href} className="lg-text" style={{ color: "var(--gold-l)" }} {...(/^https?:/.test(s.cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {s.cta.label} <Arrow />
                </a>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    cta: (s, c) => (
      <section className="lg-sec lg-cta" id={s.id}>
        <div className="lg-wrap">
          <div className="lg-cta-frame">
            <span className="lg-orn" aria-hidden="true">
              <i />
            </span>
            <h2 data-rv className={long(s.title)}>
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
    menu: (s, c) => {
      const cats = s.categories.filter((cat) => cat.items.length > 0);
      if (!cats.length) return null;
      return (
        <section className="lg-sec lg-tint" id={s.id}>
          <div className="lg-wrap">
            <Head kicker={c.t.kick.menu} title={s.title} intro={s.intro} split />
            <div className="lg-pubs" style={{ ["--n" as string]: Math.min(cats.length, 3) }}>
              {cats.map((cat, n) => (
                <div key={n} data-rv style={i(n % 3)}>
                  <h3>{cat.name}</h3>
                  {cat.items.map((d, m) => (
                    <article key={m} className="lg-pub">
                      <b>{d.name}</b>
                      {d.description ? <p>{d.description}</p> : null}
                      {d.tags?.length || d.price ? (
                        <small>
                          <span>{d.tags?.join(" · ")}</span>
                          {d.price ? <span>{d.price}</span> : null}
                        </small>
                      ) : null}
                    </article>
                  ))}
                </div>
              ))}
            </div>
            {s.note ? (
              <p className="lg-fine" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    packages: (s, c) => (
      <section className="lg-sec" id={s.id}>
        <div className="lg-wrap">
          <Head kicker={c.t.kick.packages} title={s.title} intro={s.intro} split />
          <div className="lg-tariffs">
            {s.items.map((it, n) => (
              <div key={n} className={`lg-tariff${it.featured ? " is-featured" : ""}`} data-rv style={i(n % 4)}>
                <p className="lg-cap">{it.featured ? c.t.popular : roman(n + 1)}</p>
                <h3>{it.name}</h3>
                <p className="lg-price">
                  {it.price ? (
                    <>
                      {it.price}
                      {it.unit ? <span> {it.unit}</span> : null}
                    </>
                  ) : (
                    <span>{c.t.onRequest}</span>
                  )}
                </p>
                {it.description ? <p>{it.description}</p> : null}
                {it.features.length ? (
                  <ul>
                    {it.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
          {s.note ? (
            <p className="lg-fine" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
  },
};
