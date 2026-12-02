import type { ReactNode } from "react";
import type { SiteSection } from "@/lib/site-spec";
import { Btn, DemoForm, em, Hours, i, Legal, long, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Atelier: an original template (no portfolio demo). Swiss editorial minimalism for studios that
 * sell space and form: warm white paper, black ink and one small vermilion signal, a visible
 * twelve-column grid of hairlines that can be switched off, one grotesk (Schibsted Grotesk, set
 * light and tight, with real italics for emphasis) and a monospace for every caption, number and
 * piece of metadata. The opening is not a photograph but a typographic index: the headline and a
 * numbered list of the offer; hovering a row lets its photograph follow the cursor (on phones the
 * rows carry thumbnails). Navigation is an inline, numbered text index with the city and its local
 * time. Further down the work is laid out as editorial plates with figure captions counted through
 * the whole page, opened in a deep-linkable viewer; disciplines become spreads, the approach a
 * row of columns whose rules draw in, and the intake a set of choices that fills in the form.
 * Made for architects, interior designers, estate agents and consultants who want restraint.
 */

const CSS = `
.d-atelier{--paper:#f1efea;--paper2:#e7e4dd;--card:#f8f7f3;--ink:#111111;--ink2:#2b2a28;--dim:#66645f;--line:rgba(17,17,17,.16);--line2:rgba(17,17,17,.08);--gridc:rgba(17,17,17,.045);--red:#d93a1c;--pad:clamp(16px,3.4vw,56px);--gut:clamp(12px,1.6vw,24px);--cols:4;--hd:60px;--ease:cubic-bezier(.2,.7,0,1);--wipe:cubic-bezier(.77,0,.18,1);--sans:"Schibsted Grotesk",system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;--z-bg2:var(--card);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--ink);--z-on-accent:var(--paper);--z-display:var(--sans);--z-display-weight:450;--z-radius:0px;--z-field-radius:0px;--z-ico-radius:0px;--z-sec:clamp(80px,9vw,150px);--z-h3:clamp(21px,1.7vw,28px);--z-statement:clamp(30px,4.2vw,70px);counter-reset:arfig arsec;background:var(--paper);color:var(--ink2);font-family:var(--sans);font-size:clamp(16px,1.02vw,17px);font-weight:400;line-height:1.55}
@media (min-width:640px){.d-atelier{--cols:8}}
@media (min-width:1024px){.d-atelier{--cols:12;--hd:72px}}
.d-atelier ::selection{background:var(--ink);color:var(--paper)}
.d-atelier [hidden]{display:none!important}
.d-atelier :focus-visible{outline:2px solid var(--red);outline-offset:3px}
.d-atelier section[id],.d-atelier article[id],.d-atelier figure[id]{scroll-margin-top:calc(var(--hd) + 12px)}
.d-atelier main,.d-atelier .ar-foot{position:relative;z-index:1}
.d-atelier h1,.d-atelier h2,.d-atelier h3{font-family:var(--sans);font-weight:450;color:var(--ink);letter-spacing:-.035em;line-height:1;overflow-wrap:break-word;text-wrap:balance}
.d-atelier h1 em,.d-atelier h2 em,.d-atelier h3 em{font-style:italic;font-weight:400;letter-spacing:-.04em}
.d-atelier h2{font-size:clamp(34px,4.6vw,78px)}
.d-atelier h2.is-long{font-size:clamp(28px,3.2vw,52px);line-height:1.04}
.d-atelier h3{font-weight:500;letter-spacing:-.02em;line-height:1.12}
.d-atelier .ar-m{font-family:var(--mono);font-size:12px;font-weight:400;line-height:1.45;letter-spacing:0;text-transform:none}
.d-atelier .ar-wrap{position:relative;width:min(100%,1600px);margin-inline:auto;padding-inline:var(--pad)}
.d-atelier .ar-g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));column-gap:var(--gut)}
.d-atelier .ar-g>*{grid-column:1/-1;min-width:0}
.d-atelier .ar-cols{position:fixed;inset:0;z-index:0;pointer-events:none;transition:opacity .6s}
.d-atelier .ar-cols .ar-wrap,.d-atelier .ar-cols .ar-g{height:100%}
.d-atelier .ar-cols .ar-g>span{grid-column:auto;border-inline:1px solid var(--gridc)}
@media (max-width:639px){.d-atelier .ar-cols .ar-g>span:nth-child(n+5){display:none}}
@media (min-width:640px) and (max-width:1023px){.d-atelier .ar-cols .ar-g>span:nth-child(n+9){display:none}}
.d-atelier.grid-off .ar-cols{opacity:0}
.demo-js .d-atelier [data-rv]{opacity:0;transform:translateY(22px);transition:opacity .9s var(--ease),transform 1.1s var(--ease);transition-delay:calc(var(--i,0) * 90ms)}
.demo-js .d-atelier [data-rv].in{opacity:1;transform:none}
.demo-js .d-atelier .ar-plate[data-rv],.demo-js .d-atelier .ar-fig[data-rv],.demo-js .d-atelier .ar-spread-pic[data-rv]{opacity:1;transform:none}
.demo-js .d-atelier [data-rv] .ar-img::after{content:"";position:absolute;inset:0;z-index:1;background:var(--paper);transform-origin:bottom;transition:transform 1.3s var(--wipe);transition-delay:calc(var(--i,0) * 110ms)}
.demo-js .d-atelier [data-rv].in .ar-img::after{transform:scaleY(0)}
.demo-js .d-atelier [data-rv]>.ar-cap{opacity:0;transition:opacity .8s var(--ease) .5s}
.demo-js .d-atelier [data-rv].in>.ar-cap{opacity:1}
.demo-js .d-atelier [data-rv] .ar-img img{scale:1.08;transition:scale 1.8s var(--ease)}
.demo-js .d-atelier [data-rv].in .ar-img img{scale:1}
.d-atelier .ar-img{position:relative;display:block;overflow:hidden;background:var(--paper2)}
.d-atelier .ar-img img{display:block;width:100%;height:100%;object-fit:cover}
.d-atelier .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:52px;padding:0 24px;font-family:var(--sans);font-size:15px;font-weight:500;letter-spacing:-.01em;text-align:center;transition:background-color .4s,color .4s,border-color .4s}
.d-atelier .btn svg,.d-atelier .ar-text svg,.d-atelier .ar-link svg{width:16px;height:16px;flex:none;transition:transform .5s var(--ease)}
.d-atelier .btn:hover svg,.d-atelier .ar-text:hover svg,.d-atelier .ar-link:hover svg{transform:translateX(4px)}
.d-atelier .ar-fill{background:var(--ink);color:var(--paper)}
.d-atelier .ar-fill:hover{background:#34332f}
.d-atelier .ar-line{border:1px solid var(--ink);color:var(--ink)}
.d-atelier .ar-line:hover{background:var(--ink);color:var(--paper)}
.d-atelier .ar-text,.d-atelier .ar-link{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-weight:500;color:var(--ink);background:linear-gradient(currentColor,currentColor) 0 calc(100% - 9px)/100% 1px no-repeat;transition:background-size .5s var(--ease)}
.d-atelier .ar-text:hover,.d-atelier .ar-link:hover{background-size:0 1px;background-position-x:100%}
.d-atelier .ar-hdr{position:sticky;top:0;z-index:40;background:var(--paper);border-bottom:1px solid transparent;transition:border-color .4s}
.d-atelier.is-scrolled .ar-hdr,.d-atelier.menu-open .ar-hdr{border-color:var(--line)}
.d-atelier .ar-bar{align-items:center;min-height:var(--hd);padding-block:8px}
.d-atelier .ar-logo{grid-column:1/span 3;display:flex;align-items:center;min-width:0;min-height:44px;color:var(--ink)}
.d-atelier .ar-logo span{display:block;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:16px;font-weight:600;letter-spacing:-.025em;line-height:1.1}
.d-atelier .ar-nav,.d-atelier .ar-where,.d-atelier .ar-hcta{display:none}
.d-atelier .ar-nav ol{display:flex;flex-wrap:wrap;gap:2px 22px}
.d-atelier .ar-nav a{position:relative;display:inline-flex;align-items:baseline;gap:6px;min-height:36px;padding:8px 0;font-size:14.5px;font-weight:450;color:var(--ink);white-space:nowrap}
.d-atelier .ar-nav a i{font-family:var(--mono);font-size:11.5px;font-style:normal;color:var(--dim);transition:color .3s}
.d-atelier .ar-nav a::after{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
.d-atelier .ar-nav a:hover::after{transform:scaleX(1);transform-origin:left}
.d-atelier .ar-nav a.is-on i{color:var(--red)}
.d-atelier .ar-nav a.is-on::after{transform:scaleX(1)}
.d-atelier .ar-where{color:var(--dim);white-space:nowrap}
.d-atelier .ar-where span+span::before{content:"·";margin:0 8px}
.d-atelier .ar-hcta{justify-self:end;align-items:center;gap:10px;min-height:44px;font-size:14.5px;font-weight:500;color:var(--ink);white-space:nowrap;background:linear-gradient(currentColor,currentColor) 0 calc(100% - 10px)/100% 1px no-repeat;transition:background-size .5s var(--ease)}
.d-atelier .ar-hcta:hover{background-size:0 1px;background-position-x:100%}
.d-atelier .ar-hcta svg{width:15px;height:15px}
.d-atelier .ar-burger{grid-column:-2/-1;justify-self:end;display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 0 0 12px;border:0;background:none;font-size:15px;font-weight:500;color:var(--ink);cursor:pointer}
.d-atelier .ar-burger i{position:relative;width:18px;height:7px}
.d-atelier .ar-burger i::before,.d-atelier .ar-burger i::after{content:"";position:absolute;left:0;right:0;height:1.5px;background:currentColor;transition:transform .5s var(--ease),top .5s var(--ease)}
.d-atelier .ar-burger i::before{top:0}
.d-atelier .ar-burger i::after{top:5.5px}
.d-atelier.menu-open .ar-burger i::before{top:2.75px;transform:rotate(45deg)}
.d-atelier.menu-open .ar-burger i::after{top:2.75px;transform:rotate(-45deg)}
@media (min-width:640px){.d-atelier .ar-logo{grid-column:1/span 4}.d-atelier .ar-where{display:block;grid-column:5/span 3;justify-self:end}}
@media (min-width:1024px){.d-atelier .ar-logo{grid-column:1/span 3}.d-atelier .ar-nav{display:block;grid-column:4/span 6}.d-atelier .ar-where{grid-column:10/span 2;justify-self:start}.d-atelier .ar-hcta{display:inline-flex;grid-column:12/span 1}.d-atelier .ar-burger{display:none}}
@media (min-width:1024px) and (max-width:1279px){.d-atelier .ar-where{display:none}.d-atelier .ar-nav{grid-column:4/span 7}.d-atelier .ar-hcta{grid-column:11/span 2}}
@media (min-width:1280px){.d-atelier .ar-hcta{grid-column:11/span 2}.d-atelier .ar-where{grid-column:9/span 2;justify-self:end}.d-atelier .ar-nav{grid-column:4/span 5}}
@media (min-width:1440px){.d-atelier .ar-nav{grid-column:4/span 6}.d-atelier .ar-where{grid-column:10/span 1;justify-self:start}}
.d-atelier .ar-menu{position:fixed;inset:0;z-index:39;padding:calc(var(--hd) + 20px) 0 120px;overflow-y:auto;background:var(--paper);visibility:hidden;clip-path:inset(0 0 100% 0);transition:clip-path .7s var(--wipe),visibility 0s .7s}
.d-atelier .ar-menu.is-open{visibility:visible;clip-path:inset(0);transition:clip-path .7s var(--wipe)}
.d-atelier .ar-menu-k{display:flex;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid var(--ink);color:var(--ink)}
.d-atelier .ar-menu nav a{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:baseline;min-height:64px;padding:12px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.d-atelier .ar-menu nav i{font-family:var(--mono);font-size:12px;font-style:normal;color:var(--dim)}
.d-atelier .ar-menu nav b{display:block;font-size:clamp(32px,8.4vw,54px);font-weight:450;letter-spacing:-.04em;line-height:1.02;opacity:0;transform:translateY(16px);transition:opacity .6s var(--ease),transform .8s var(--ease)}
.d-atelier .ar-menu.is-open nav b{opacity:1;transform:none;transition-delay:calc(.2s + var(--i,0) * 60ms)}
.d-atelier .ar-menu-foot{display:grid;gap:4px;margin-top:28px;color:var(--dim)}
.d-atelier .ar-menu-foot a:not(.btn){display:inline-flex;align-items:center;min-height:44px;color:var(--ink)}
.d-atelier .ar-menu-foot .btn{justify-self:start;margin-top:16px;font-family:var(--sans)}
@media (min-width:1024px){.d-atelier .ar-menu{display:none}}
.d-atelier .ar-now{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:12px;color:var(--ink)}
.d-atelier .ar-now::before{content:"";width:7px;height:7px;border:1px solid currentColor}
.d-atelier .ar-now.is-open::before{border-color:var(--red);background:var(--red)}
.d-atelier .ar-hero{position:relative;padding:clamp(28px,5vw,84px) 0 0}
.d-atelier .ar-hero-top{row-gap:clamp(18px,2.2vw,32px);align-items:start}
.d-atelier .ar-hero-meta{display:flex;flex-wrap:wrap;gap:4px 16px;color:var(--dim);animation:ar-in 1s var(--ease) .05s both}
.d-atelier .ar-hero-meta>span:first-child{color:var(--ink)}
.d-atelier .ar-hero h1{max-width:14ch;font-size:clamp(40px,10.4vw,64px);line-height:.98;letter-spacing:-.045em;animation:ar-in 1.2s var(--ease) .12s both}
.d-atelier .ar-hero h1.is-m{max-width:17ch;font-size:clamp(34px,8.6vw,56px)}
.d-atelier .ar-hero h1.is-s{max-width:22ch;font-size:clamp(30px,7.2vw,46px);line-height:1.04}
.d-atelier .ar-lede{max-width:46ch;font-size:clamp(17px,1.25vw,20px);line-height:1.5;color:var(--ink2);animation:ar-in 1.2s var(--ease) .24s both}
.d-atelier .ar-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:10px 26px;animation:ar-in 1.2s var(--ease) .34s both}
@media (min-width:640px){.d-atelier .ar-hero h1{font-size:clamp(48px,7.6vw,80px)}.d-atelier .ar-hero h1.is-m{font-size:clamp(40px,6.2vw,66px)}.d-atelier .ar-hero h1.is-s{font-size:clamp(34px,4.8vw,52px)}.d-atelier .ar-lede{grid-column:1/span 6}}
@media (min-width:1024px){.d-atelier .ar-hero-meta{grid-column:1/span 3;flex-direction:column;padding-top:.7em}.d-atelier .ar-hero h1{grid-column:4/-1;font-size:clamp(56px,6.4vw,108px)}.d-atelier .ar-hero h1.is-m{font-size:clamp(48px,5vw,86px)}.d-atelier .ar-hero h1.is-s{font-size:clamp(40px,3.8vw,64px)}.d-atelier .ar-lede{grid-column:4/span 5}.d-atelier .ar-ctas{grid-column:9/-1;align-self:end;justify-content:flex-end}}
.d-atelier .ar-index{margin-top:clamp(44px,6vw,104px)}
.d-atelier .ar-ix-head{align-items:end;padding-bottom:10px;border-bottom:1px solid var(--ink);color:var(--ink);animation:ar-in 1s var(--ease) .4s both}
.d-atelier .ar-ix-head span:nth-child(2){display:none}
.d-atelier .ar-ix-head span:last-child{grid-column:-2/-1;justify-self:end;white-space:nowrap}
.d-atelier .ar-ix-head span:first-child{grid-column:1/span 3}
.d-atelier .ar-ix{position:relative;animation:ar-in 1s var(--ease) both;animation-delay:calc(.46s + var(--i,0) * 70ms)}
.d-atelier .ar-ix-a{display:grid;grid-template-columns:auto minmax(0,1fr) auto;column-gap:16px;align-items:center;min-height:64px;padding:12px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.d-atelier .ar-ix-th{grid-row:1/span 2;width:60px;aspect-ratio:4/5;overflow:hidden;background:var(--paper2)}
.d-atelier .ar-ix-th img{width:100%;height:100%;object-fit:cover}
.d-atelier .ar-ix-n{grid-column:2;color:var(--dim);transition:color .3s}
.d-atelier .ar-ix-t{grid-column:2;font-size:clamp(22px,5.6vw,30px);font-weight:450;letter-spacing:-.03em;line-height:1.08;transition:transform .6s var(--ease),color .35s}
.d-atelier .ar-ix-d{display:none}
.d-atelier .ar-ix-m{grid-column:3;grid-row:1/span 2;display:inline-flex;align-items:center;gap:12px;color:var(--dim)}
.d-atelier .ar-ix-m em{display:none;font-style:normal}
.d-atelier .ar-ix-m svg{width:16px;height:16px;color:var(--ink);transition:transform .5s var(--ease)}
.d-atelier .ar-index.no-th .ar-ix-a{grid-template-columns:minmax(0,1fr) auto}
.d-atelier .ar-index.no-th .ar-ix-n,.d-atelier .ar-index.no-th .ar-ix-t{grid-column:1}
.d-atelier .ar-index.no-th .ar-ix-m{grid-column:2}
@media (min-width:640px){.d-atelier .ar-ix-head span:nth-child(2){display:block;grid-column:2/span 4}.d-atelier .ar-ix-head span:first-child{grid-column:1/span 1}.d-atelier .ar-ix-a,.d-atelier .ar-index.no-th .ar-ix-a{grid-template-columns:repeat(var(--cols),minmax(0,1fr));column-gap:var(--gut);align-items:baseline;min-height:0;padding:clamp(14px,1.5vw,22px) 0}.d-atelier .ar-ix-th{display:none}.d-atelier .ar-ix-n,.d-atelier .ar-index.no-th .ar-ix-n{grid-column:1/span 1;grid-row:1}.d-atelier .ar-ix-t,.d-atelier .ar-index.no-th .ar-ix-t{grid-column:2/span 6;grid-row:1;font-size:clamp(28px,3.6vw,54px);letter-spacing:-.04em}.d-atelier .ar-ix-m,.d-atelier .ar-index.no-th .ar-ix-m{grid-column:8/span 1;grid-row:1;justify-self:end}}
@media (min-width:1024px){.d-atelier .ar-ix-head span:nth-child(2){grid-column:2/span 6}.d-atelier .ar-ix-head span:nth-child(3){display:block;grid-column:8/span 3}.d-atelier .ar-ix-t,.d-atelier .ar-index.no-th .ar-ix-t{grid-column:2/span 6}.d-atelier .ar-ix-d{display:block;grid-column:8/span 3;grid-row:1;overflow:hidden;font-size:14.5px;line-height:1.45;color:var(--dim);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.d-atelier .ar-ix-m,.d-atelier .ar-index.no-th .ar-ix-m{grid-column:11/span 2}.d-atelier .ar-ix-m em{display:inline}}
.d-atelier .ar-ix-head span:nth-child(3){display:none}
@media (min-width:1024px){.d-atelier .ar-ix-head span:nth-child(3){display:block}}
@media (hover:hover){.d-atelier .ar-index.is-hover .ar-ix:not(.is-on) .ar-ix-t{color:rgba(17,17,17,.32)}.d-atelier .ar-ix.is-on .ar-ix-t{transform:translateX(.3em)}.d-atelier .ar-ix.is-on .ar-ix-n{color:var(--red)}.d-atelier .ar-ix.is-on .ar-ix-m svg{transform:translateX(4px)}}
.d-atelier .ar-float{position:fixed;left:0;top:0;z-index:35;display:none;width:clamp(240px,21vw,360px);aspect-ratio:4/5;pointer-events:none;will-change:transform}
@media (hover:hover) and (pointer:fine) and (min-width:1024px){.d-atelier .ar-float{display:block}}
.d-atelier .ar-float figure{position:absolute;inset:0;margin:0;overflow:hidden;clip-path:inset(100% 0 0 0);transition:clip-path .6s var(--wipe)}
.d-atelier .ar-float.is-live figure.is-on{clip-path:inset(0)}
.d-atelier .ar-float img{width:100%;height:100%;object-fit:cover;scale:1.12;transition:scale 1.2s var(--ease)}
.d-atelier .ar-float.is-live figure.is-on img{scale:1}
.d-atelier .ar-hero-plate{margin-top:clamp(44px,6vw,100px)}
.d-atelier .ar-hero-plate .ar-img{aspect-ratio:4/3}
@media (min-width:640px){.d-atelier .ar-hero-plate .ar-img{aspect-ratio:16/9}}
@media (min-width:1024px){.d-atelier .ar-hero-plate .ar-img{aspect-ratio:16/7.4}}
.d-atelier .ar-cap{display:flex;flex-wrap:wrap;gap:2px 16px;padding-top:10px;color:var(--dim)}
.d-atelier .ar-cap::before{counter-increment:arfig;content:attr(data-fig) " " counter(arfig,decimal-leading-zero);color:var(--ink)}
.d-atelier .ar-cap span{max-width:64ch}
.d-atelier .ar-sec{position:relative;padding-block:var(--z-sec)}
.d-atelier .ar-head{row-gap:18px;align-items:start;margin-bottom:clamp(40px,5vw,88px);padding-top:14px;border-top:1px solid var(--ink)}
.d-atelier .ar-kick{display:flex;flex-wrap:wrap;gap:4px 14px;color:var(--ink)}
.d-atelier .ar-kick .ar-kn::before{counter-increment:arsec;content:counter(arsec,decimal-leading-zero)}
.d-atelier .ar-kick .ar-kn{color:var(--dim)}
.d-atelier .ar-head h2{max-width:17ch}
.d-atelier .ar-head h2.is-long{max-width:26ch}
.d-atelier .ar-intro{max-width:50ch;font-size:clamp(16.5px,1.15vw,18.5px);color:var(--dim)}
@media (min-width:640px){.d-atelier .ar-intro{grid-column:1/span 6}}
@media (min-width:1024px){.d-atelier .ar-head:not(.is-stack) .ar-kick{grid-column:1/span 3;padding-top:.5em}.d-atelier .ar-head:not(.is-stack) h2{grid-column:4/-1}.d-atelier .ar-head:not(.is-stack) .ar-intro{grid-column:4/span 5}}
.d-atelier .ar-head.is-stack{grid-template-columns:minmax(0,1fr)}
.d-atelier .ar-head.is-stack>*{grid-column:1/-1}
.d-atelier .ar-spreads{display:grid}
.d-atelier .ar-spread.has-pic{row-gap:18px;align-items:end;padding-block:clamp(24px,4vw,72px)}
.d-atelier .ar-spread.has-pic:first-child{padding-top:0}.d-atelier .ar-spread.has-pic:last-child{padding-bottom:0}
.d-atelier .ar-spread-pic .ar-img{aspect-ratio:4/3}
.d-atelier .ar-spread.is-alt .ar-spread-pic .ar-img{aspect-ratio:3/2}
.d-atelier .ar-spread-tx{display:grid;gap:14px;align-content:end;justify-items:start}
.d-atelier .ar-spread-n{color:var(--dim)}
.d-atelier .ar-spread h3{font-size:clamp(26px,2.7vw,44px);font-weight:450;letter-spacing:-.035em;line-height:1.04}
.d-atelier .ar-spread-tx>p:not(.ar-m){max-width:44ch;color:var(--dim)}
.d-atelier .ar-spread-meta{display:flex;flex-wrap:wrap;gap:4px 16px;padding-top:12px;border-top:1px solid var(--line);color:var(--ink);align-self:stretch}
@media (min-width:640px){.d-atelier .ar-spread.has-pic .ar-spread-tx{grid-column:1/span 6}}
@media (min-width:1024px){.d-atelier .ar-spread.has-pic>*{grid-row:1}.d-atelier .ar-spread.has-pic .ar-spread-pic{grid-column:1/span 7}.d-atelier .ar-spread.has-pic .ar-spread-tx{grid-column:9/-1}.d-atelier .ar-spread.has-pic.is-alt .ar-spread-pic{grid-column:6/-1}.d-atelier .ar-spread.has-pic.is-alt .ar-spread-tx{grid-column:1/span 4}}
.d-atelier .ar-spread:not(.has-pic){row-gap:8px;align-items:baseline;padding:clamp(18px,2vw,28px) 0;border-top:1px solid var(--line)}
.d-atelier .ar-spread:not(.has-pic):last-child{border-bottom:1px solid var(--line)}
.d-atelier .ar-spread:not(.has-pic) .ar-spread-tx{display:contents}
.d-atelier .ar-spread:not(.has-pic) h3{font-size:clamp(24px,2.2vw,36px)}
.d-atelier .ar-spread:not(.has-pic) .ar-spread-meta{padding-top:0;border-top:0;color:var(--dim)}
@media (min-width:640px){.d-atelier .ar-spread:not(.has-pic) .ar-spread-n{grid-column:1/span 1}.d-atelier .ar-spread:not(.has-pic) h3{grid-column:2/span 3}.d-atelier .ar-spread:not(.has-pic) .ar-spread-tx>p:not(.ar-m){grid-column:5/span 4}.d-atelier .ar-spread:not(.has-pic) .ar-spread-meta{grid-column:5/span 4}}
@media (min-width:1024px){.d-atelier .ar-spread:not(.has-pic) h3{grid-column:2/span 5}.d-atelier .ar-spread:not(.has-pic) .ar-spread-tx>p:not(.ar-m){grid-column:7/span 4;grid-row:1}.d-atelier .ar-spread:not(.has-pic) .ar-spread-meta{grid-column:11/span 2;grid-row:1;justify-self:end;text-align:right}.d-atelier .ar-spread:not(.has-pic) .ar-spread-n,.d-atelier .ar-spread:not(.has-pic) h3{grid-row:1}}
.d-atelier .ar-lead{max-width:34ch;font-size:clamp(22px,2.3vw,38px);font-weight:400;line-height:1.22;letter-spacing:-.025em;color:var(--ink)}
.d-atelier .ar-about-g{row-gap:clamp(36px,5vw,80px);align-items:end}
.d-atelier .ar-about-pic .ar-img{aspect-ratio:4/5}
.d-atelier .ar-about-tx{display:grid;gap:18px;align-content:end}
.d-atelier .ar-about-tx>p{max-width:46ch;color:var(--dim)}
.d-atelier .ar-list{display:grid;margin-top:12px;border-top:1px solid var(--ink);counter-reset:arl}
.d-atelier .ar-list li{counter-increment:arl;display:grid;grid-template-columns:36px minmax(0,1fr);align-items:baseline;padding:11px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.d-atelier .ar-list li::before{content:counter(arl,upper-alpha);font-family:var(--mono);font-size:12px;color:var(--dim)}
@media (min-width:640px){.d-atelier .ar-about-pic{grid-column:1/span 5}.d-atelier .ar-about-tx{grid-column:6/-1}.d-atelier .ar-about:not(.has-pic) .ar-about-tx{grid-column:1/span 6}}
@media (min-width:1024px){.d-atelier .ar-lead{grid-column:4/span 8}.d-atelier .ar-about-pic{grid-column:1/span 6}.d-atelier .ar-about-tx{grid-column:8/span 5}.d-atelier .ar-about:not(.has-pic) .ar-about-tx{grid-column:4/span 6}}
.d-atelier .ar-gal{row-gap:clamp(36px,5vw,96px);align-items:start}
.d-atelier .ar-fig{margin:0}
.d-atelier .ar-fig-a{display:block;cursor:zoom-in}
.d-atelier .ar-fig .ar-img{aspect-ratio:4/3}
.d-atelier .ar-fig img{transition:scale 1.1s var(--ease),filter .6s}
@media (hover:hover){.d-atelier .ar-fig-a:hover img{scale:1.035}}
.d-atelier .ar-fig-a:focus-visible{outline-offset:4px}
@media (max-width:639px){.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(3n+2){grid-column:2/-1}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(3n+2) .ar-img{aspect-ratio:4/5}}
@media (min-width:640px) and (max-width:1023px){.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(3n+1) .ar-img{aspect-ratio:3/2}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(3n+2){grid-column:1/span 4}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(3n){grid-column:5/span 4;margin-top:clamp(40px,8vw,90px)}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(3n+2) .ar-img,.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(3n) .ar-img{aspect-ratio:4/5}}
@media (min-width:1024px){.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n+1){grid-column:1/span 8}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n+2){grid-column:10/span 3;align-self:end}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n+2) .ar-img{aspect-ratio:3/4}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n+3){grid-column:2/span 5}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n+3) .ar-img{aspect-ratio:4/5}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n+4){grid-column:8/span 5;margin-top:clamp(60px,9vw,160px)}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n+5){grid-column:1/-1}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n+5) .ar-img{aspect-ratio:21/9}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n){grid-column:6/span 7}.d-atelier .ar-gal:not(.is-1) .ar-fig:nth-child(6n) .ar-img{aspect-ratio:3/2}.d-atelier .ar-gal.is-2 .ar-fig:nth-child(2) .ar-img{aspect-ratio:4/5}}
.d-atelier .ar-gal.is-1 .ar-fig .ar-img{aspect-ratio:16/9}
.d-atelier .ar-lb{position:fixed;inset:0;z-index:60;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:14px;padding:14px var(--pad) 92px;background:var(--paper);opacity:0;transition:opacity .45s var(--ease)}
.d-atelier .ar-lb.is-open{opacity:1}
.d-atelier .ar-lb-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:10px;border-bottom:1px solid var(--ink);color:var(--ink)}
.d-atelier .ar-lb button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:44px;min-height:44px;padding:0 4px;border:0;background:none;font-family:var(--mono);font-size:12.5px;color:var(--ink);cursor:pointer}
.d-atelier .ar-lb button svg{width:16px;height:16px}
.d-atelier .ar-lb-stage{display:grid;place-items:center;min-height:0;overflow:hidden}
.d-atelier .ar-lb-stage img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;animation:ar-fade .6s var(--ease) both}
.d-atelier .ar-lb-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 20px;color:var(--dim)}
.d-atelier .ar-lb-foot>span{max-width:70ch}
.d-atelier .ar-lb-nav{display:flex;gap:8px}
.d-atelier .ar-stmt .ar-wrap{row-gap:22px;padding-top:14px}
.d-atelier .ar-stmt h2{max-width:24ch;font-size:var(--z-statement);font-weight:400;line-height:1.08;letter-spacing:-.04em}
.d-atelier .ar-stmt-note{color:var(--dim)}
.d-atelier .ar-stmt-note::before{content:"";display:inline-block;width:7px;height:7px;margin-right:10px;background:var(--red)}
@media (min-width:1024px){.d-atelier .ar-stmt-note{grid-column:1/span 3;grid-row:1;padding-top:1em}.d-atelier .ar-stmt h2{grid-column:4/-1;grid-row:1}}
.d-atelier .ar-steps{display:grid;column-gap:var(--gut)}
.d-atelier .ar-steps li{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr);gap:10px 0;align-content:start;padding:18px 0 26px;border-top:1px solid var(--line)}
.d-atelier .ar-steps li::before{content:"";position:absolute;left:0;right:0;top:-1px;height:1px;background:var(--ink);transform:scaleX(0);transform-origin:left;transition:transform 1.2s var(--wipe);transition-delay:calc(var(--i,0) * 120ms + .2s)}
.d-atelier .ar-steps li.in::before,html:not(.demo-js) .d-atelier .ar-steps li::before{transform:none}
.d-atelier .ar-step-n{grid-row:1/span 2;font-size:28px;font-weight:400;letter-spacing:-.04em;line-height:1;color:var(--ink)}
.d-atelier .ar-steps h3{font-size:clamp(20px,1.6vw,25px)}
.d-atelier .ar-steps p{max-width:40ch;font-size:15.5px;color:var(--dim)}
@media (min-width:640px){.d-atelier .ar-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.d-atelier .ar-steps li{grid-template-columns:minmax(0,1fr)}.d-atelier .ar-step-n{grid-row:auto;font-size:clamp(44px,4.4vw,72px);margin-bottom:clamp(12px,2vw,40px)}}
@media (min-width:1024px){.d-atelier .ar-steps{grid-template-columns:repeat(var(--n,4),minmax(0,1fr))}.d-atelier .ar-steps.is-many{grid-template-columns:repeat(3,minmax(0,1fr))}}
.d-atelier .ar-specs{border-bottom:1px solid var(--line)}
.d-atelier .ar-specs li{row-gap:8px;align-items:baseline;padding:clamp(18px,2vw,28px) 0;border-top:1px solid var(--line)}
.d-atelier .ar-specs .ar-m{color:var(--dim)}
.d-atelier .ar-specs h3{font-size:clamp(21px,1.8vw,28px)}
.d-atelier .ar-specs p{max-width:52ch;color:var(--dim)}
@media (min-width:640px){.d-atelier .ar-specs .ar-m{grid-column:1/span 1}.d-atelier .ar-specs h3{grid-column:2/span 3}.d-atelier .ar-specs p{grid-column:5/-1}.d-atelier .ar-specs li>*{grid-row:1}}
@media (min-width:1024px){.d-atelier .ar-specs .ar-m{grid-column:1/span 3}.d-atelier .ar-specs h3{grid-column:4/span 4}.d-atelier .ar-specs p{grid-column:8/-1}}
.d-atelier .ar-show{padding-top:0}
.d-atelier .ar-show:not(.has-pic){padding-top:var(--z-sec)}
.d-atelier .ar-show-pic{position:relative;height:clamp(380px,82vh,940px);overflow:hidden;margin:0 0 clamp(18px,2vw,28px);background:var(--paper2)}
.d-atelier .ar-show-pic img{position:absolute;left:0;top:-7%;width:100%;height:114%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-atelier .ar-show-tx{row-gap:22px;align-items:start}
.d-atelier .ar-show:not(.has-pic) .ar-show-tx{padding-top:14px;border-top:1px solid var(--ink)}
.d-atelier .ar-show h2{max-width:16ch}
.d-atelier .ar-show-body{display:grid;gap:16px;justify-items:start}
.d-atelier .ar-show-body p{max-width:44ch;color:var(--dim)}
.d-atelier .ar-show .ar-cap{padding-top:0}
@media (min-width:640px){.d-atelier .ar-show h2{grid-column:1/span 5}.d-atelier .ar-show-body{grid-column:6/-1;padding-top:.4em}}
@media (min-width:1024px){.d-atelier .ar-show .ar-cap{grid-column:1/span 3}.d-atelier .ar-show h2{grid-column:4/span 5}.d-atelier .ar-show-body{grid-column:9/-1}.d-atelier .ar-show-tx>*{grid-row:1}}
.d-atelier .ar-faq-g{row-gap:0;align-items:start}
.d-atelier .ar-acc{border-top:1px solid var(--ink)}
.d-atelier .ar-acc details{border-bottom:1px solid var(--line)}
.d-atelier .ar-acc summary{display:grid;grid-template-columns:44px minmax(0,1fr) 18px;align-items:baseline;gap:10px;min-height:44px;padding:20px 0;cursor:pointer;list-style:none;color:var(--ink)}
.d-atelier .ar-acc summary::-webkit-details-marker{display:none}
.d-atelier .ar-acc summary .ar-m{color:var(--dim)}
.d-atelier .ar-acc summary b{font-size:clamp(18px,1.5vw,22px);font-weight:500;letter-spacing:-.02em;line-height:1.3}
.d-atelier .ar-plus{position:relative;align-self:center;width:14px;height:14px}
.d-atelier .ar-plus::before,.d-atelier .ar-plus::after{content:"";position:absolute;left:0;right:0;top:50%;height:1.5px;background:currentColor;transition:transform .5s var(--ease)}
.d-atelier .ar-plus::after{transform:rotate(90deg)}
.d-atelier details[open] .ar-plus::after{transform:none}
.d-atelier .ar-acc details>p{max-width:62ch;padding:0 28px 26px 54px;color:var(--dim)}
.d-atelier .ar-acc details[open]>p{animation:ar-fade .6s var(--ease)}
@media (min-width:1024px){.d-atelier .ar-faq-side{grid-column:1/span 4;position:sticky;top:calc(var(--hd) + 32px)}.d-atelier .ar-faq-g .ar-acc{grid-column:6/-1}.d-atelier .ar-faq-side .ar-head{margin-bottom:0}}
.d-atelier .ar-split{row-gap:clamp(36px,5vw,72px);align-items:start}
.d-atelier .ar-split-side{display:grid;gap:22px;align-content:start}
.d-atelier .ar-split-side .ar-head{margin-bottom:0}
.d-atelier .ar-split-side>p{max-width:46ch;color:var(--dim)}
@media (min-width:1024px){.d-atelier .ar-split-side{grid-column:1/span 5}.d-atelier .ar-split-main{grid-column:7/-1}}
.d-atelier .ar-panel{padding:clamp(22px,3vw,44px);border:1px solid var(--line2);background:var(--card)}
.d-atelier .ar-pick{display:grid;gap:12px}
.d-atelier .ar-pick>p{color:var(--ink)}
.d-atelier .ar-pick div{display:flex;flex-wrap:wrap;gap:8px}
.d-atelier .ar-pick button{min-height:44px;padding:0 16px;border:1px solid var(--line);background:transparent;font-family:var(--sans);font-size:14.5px;font-weight:450;color:var(--ink);cursor:pointer;transition:background-color .3s,color .3s,border-color .3s}
.d-atelier .ar-pick button:hover{border-color:var(--ink)}
.d-atelier .ar-pick button[aria-pressed="true"]{border-color:var(--ink);background:var(--ink);color:var(--paper)}
.d-atelier .z-field label,.d-atelier .z-chipset legend{font-family:var(--mono);font-size:12px;letter-spacing:0;text-transform:none;color:var(--ink)}
.d-atelier .z-field input,.d-atelier .z-field select,.d-atelier .z-field textarea{border:1px solid var(--line);background:var(--paper);transition:border-color .3s}
.d-atelier .z-field input:hover,.d-atelier .z-field select:hover,.d-atelier .z-field textarea:hover{border-color:rgba(17,17,17,.4)}
.d-atelier .z-field input:focus,.d-atelier .z-field select:focus,.d-atelier .z-field textarea:focus{border-color:var(--ink);outline:none}
.d-atelier .z-field :focus-visible{outline:2px solid var(--red);outline-offset:1px}
.d-atelier .z-field select{padding-right:36px;background-image:linear-gradient(45deg,transparent 50%,#111 50%),linear-gradient(135deg,#111 50%,transparent 50%);background-position:calc(100% - 18px) 52%,calc(100% - 13px) 52%;background-size:5px 5px;background-repeat:no-repeat}
.d-atelier .form-note{font-family:var(--mono);font-size:12px;color:var(--dim)}
.d-atelier .form-status{border-color:var(--red);font-family:var(--mono);font-size:13px}
.d-atelier .z-reach{gap:2px}
.d-atelier .z-reach a{font-size:clamp(20px,1.7vw,26px);font-weight:450;letter-spacing:-.025em}
.d-atelier .z-reach .z-route{font-size:15px;font-weight:500;letter-spacing:0;color:var(--ink)}
.d-atelier .ar-hours{border-top:1px solid var(--ink)}
.d-atelier .z-hours div{position:relative;align-items:baseline;padding:14px 0}
.d-atelier .z-hours dt{color:var(--ink)}
.d-atelier .z-hours dd{font-family:var(--mono);font-size:13px;color:var(--dim)}
.d-atelier .z-hours div.is-today dt::before{content:"";display:inline-block;width:7px;height:7px;margin-right:10px;background:var(--red);vertical-align:.12em}
.d-atelier .z-hours div.is-today dd{color:var(--ink)}
.d-atelier .ar-tbl-top{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 16px;margin-bottom:12px;color:var(--ink)}
.d-atelier .ar-facts{display:grid;border-top:1px solid var(--ink)}
.d-atelier .ar-facts>div{display:grid;gap:4px 24px;padding:16px 0;border-bottom:1px solid var(--line)}
.d-atelier .ar-facts dt{color:var(--dim)}
.d-atelier .ar-facts dd{margin:0;font-size:clamp(20px,1.8vw,28px);font-weight:450;letter-spacing:-.025em;line-height:1.25;color:var(--ink);overflow-wrap:anywhere}
.d-atelier .ar-facts dd a{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .5s var(--ease)}
.d-atelier .ar-facts dd a:hover{background-size:100% 1px}.d-atelier .ar-facts .ar-route{display:flex;align-items:center;min-height:40px;width:max-content;font-size:12.5px;letter-spacing:0;color:var(--dim)}
@media (min-width:640px){.d-atelier .ar-facts>div{grid-template-columns:minmax(0,1fr) minmax(0,3fr);align-items:baseline}}
.d-atelier .ar-cta{background:var(--paper2)}
.d-atelier .ar-cta .ar-wrap{row-gap:24px;padding-top:14px}
.d-atelier .ar-cta h2{max-width:18ch;font-size:clamp(36px,5.4vw,92px);letter-spacing:-.045em}
.d-atelier .ar-cta-body{max-width:46ch;color:var(--dim)}
.d-atelier .ar-cta-go .ar-text{font-size:clamp(18px,1.5vw,22px)}
@media (min-width:1024px){.d-atelier .ar-cta .ar-m{grid-column:1/span 3;padding-top:1.2em}.d-atelier .ar-cta h2{grid-column:4/-1}.d-atelier .ar-cta-body{grid-column:4/span 5}.d-atelier .ar-cta-go{grid-column:9/-1;align-self:end;justify-self:end}}
.d-atelier .ar-team{display:grid;gap:clamp(32px,4vw,56px) var(--gut);grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr))}
.d-atelier .ar-team li{display:grid;gap:6px;align-content:start}
.d-atelier .ar-team .ar-img{aspect-ratio:4/5;margin-bottom:10px}
.d-atelier .ar-team img{filter:grayscale(1);transition:filter .8s}
.d-atelier .ar-team li:hover img{filter:none}
.d-atelier .ar-team h3{font-size:clamp(20px,1.6vw,24px)}
.d-atelier .ar-team .ar-m{color:var(--dim)}
.d-atelier .ar-team p:not(.ar-m){max-width:40ch;font-size:15px;color:var(--dim)}
.d-atelier .ar-team.no-pic li{padding-top:14px;border-top:1px solid var(--ink)}
.d-atelier .z-card,.d-atelier .z-panel{border-color:var(--line2);background:var(--card)}
.d-atelier .z-pack.is-featured{border-color:var(--ink)}
.d-atelier .z-tag,.d-atelier .z-rows small,.d-atelier .z-steps small{font-family:var(--mono);font-size:12px;letter-spacing:0;text-transform:none;color:var(--dim)}
.d-atelier .z-pack-price b{font-weight:450;letter-spacing:-.04em}
.d-atelier .z-price{font-family:var(--mono);font-size:13px;color:var(--ink)}
.d-atelier .z-card h3,.d-atelier .z-grid h3,.d-atelier .z-rows h3{font-weight:500;letter-spacing:-.02em}
.d-atelier .z-ticks li::before{background:var(--ink)}
.d-atelier .z-ico{border-color:var(--line);color:var(--ink)}
.d-atelier .z-ico svg{stroke-width:1.4}
.d-atelier .z-channel{background:transparent}
.d-atelier .z-channel:hover{border-color:var(--ink)}
.d-atelier .z-quotes blockquote{border-top-color:var(--ink)}
.d-atelier .z-quotes blockquote>p{font-weight:400;letter-spacing:-.02em}
.d-atelier .z-ba figcaption{font-family:var(--mono);font-size:12px;background:rgba(17,17,17,.78)}
.d-atelier .ar-foot{padding:clamp(72px,9vw,140px) 0 120px;background:var(--ink);color:rgba(241,239,234,.62)}
.d-atelier .ar-foot ::selection{background:var(--paper);color:var(--ink)}
.d-atelier .ar-foot-g{row-gap:36px;padding-top:14px;border-top:1px solid rgba(241,239,234,.5)}
.d-atelier .ar-foot-g .ar-m{margin-bottom:12px;color:var(--paper)}
.d-atelier .ar-foot-about p:not(.ar-m){max-width:38ch;font-size:clamp(17px,1.3vw,20px);line-height:1.4;color:rgba(241,239,234,.86)}
.d-atelier .ar-foot-col a,.d-atelier .ar-foot-col span{display:block;padding:3px 0;font-size:15px;line-height:1.45}
.d-atelier .ar-foot-col a{display:flex;align-items:center;min-height:34px;color:var(--paper);transition:color .3s}
.d-atelier .ar-foot-col a:hover{color:rgba(241,239,234,.6)}
.d-atelier .ar-foot-col a i{margin-right:10px;font-family:var(--mono);font-size:12px;font-style:normal;color:rgba(241,239,234,.55)}
@media (min-width:640px){.d-atelier .ar-foot-about{grid-column:1/-1}.d-atelier .ar-foot-col{grid-column:span 4}}
@media (min-width:1024px){.d-atelier .ar-foot-about{grid-column:1/span 4}.d-atelier .ar-f-nav{grid-column:6/span 2}.d-atelier .ar-f-contact{grid-column:8/span 2}.d-atelier .ar-f-hours{grid-column:10/span 3}}
.d-atelier .ar-foot-name{display:block;margin-top:clamp(56px,8vw,120px);padding-bottom:.06em;overflow:hidden;font-size:clamp(52px,12.6vw,232px);font-weight:450;letter-spacing:-.055em;line-height:.92;color:var(--paper);white-space:nowrap}
.d-atelier .ar-foot-base{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 32px;margin-top:clamp(28px,3vw,44px);padding-top:16px;border-top:1px solid rgba(241,239,234,.16)}
.d-atelier .ar-legal{display:flex;flex-wrap:wrap;gap:4px 24px;font-size:12.5px;line-height:1.5}
.d-atelier .ar-legal a{text-decoration:underline;text-underline-offset:3px}
.d-atelier .ar-tools{display:flex;flex-wrap:wrap;gap:4px 18px}
.d-atelier .ar-tools button,.d-atelier .ar-tools a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0;border:0;background:none;color:var(--paper);cursor:pointer}
.d-atelier .ar-tools button::before{content:"";width:11px;height:11px;border:1px solid currentColor;background:linear-gradient(90deg,transparent 3px,currentColor 3px,currentColor 4px,transparent 4px,transparent 6px,currentColor 6px,currentColor 7px,transparent 7px)}
.d-atelier .ar-tools button[aria-pressed="false"]{color:rgba(241,239,234,.55)}
@keyframes ar-in{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes ar-fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.d-atelier .ar-hero-meta,.d-atelier .ar-hero h1,.d-atelier .ar-lede,.d-atelier .ar-ctas,.d-atelier .ar-ix-head,.d-atelier .ar-ix,.d-atelier .ar-lb-stage img{animation:none}.demo-js .d-atelier [data-rv] .ar-img::after{display:none}.d-atelier .ar-show-pic img{transform:none}.d-atelier .ar-steps li::before{transform:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Local clock beside the city, the index whose photographs follow the cursor, the plate viewer
 * (deep-linkable by #hash, Escape and arrow keys), the intake choices that fill in the form's
 * select, the grid switch and the numbered navigation that follows the section in view.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-atelier');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,fine=W.matchMedia&&W.matchMedia('(hover: hover) and (pointer: fine)').matches;
var pad=function(n){return (n<10?'0':'')+n};
var ck=q('[data-clock]');function tick(){var t;try{t=new Intl.DateTimeFormat('nl-NL',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())}catch(e){return}ck.forEach(function(x){x.textContent=t;x.hidden=false})}
if(ck.length){tick();setInterval(tick,15000)}
var fl=root.querySelector('.ar-float'),figs=fl?q('figure',fl):[],tx=0,ty=0,x=0,y=0,raf=0,live=false;
function place(){raf=0;var k=reduce?1:.17;x+=(tx-x)*k;y+=(ty-y)*k;fl.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';if(Math.abs(tx-x)>.4||Math.abs(ty-y)>.4)raf=requestAnimationFrame(place)}
function show(k){if(!fl||!fine)return;var hit=false;figs.forEach(function(g){var on=g.getAttribute('data-k')===String(k);g.classList.toggle('is-on',on);if(on)hit=true});if(hit&&!live){x=tx;y=ty;fl.style.transform='translate3d('+x+'px,'+y+'px,0)'}live=hit;fl.classList.toggle('is-live',hit)}
if(fl&&fine)d.addEventListener('pointermove',function(e){var w=fl.offsetWidth,h=fl.offsetHeight,vw=d.documentElement.clientWidth;tx=e.clientX+32+w>vw-16?e.clientX-32-w:e.clientX+32;ty=Math.max(12,Math.min(W.innerHeight-h-12,e.clientY-h*.5));if(live&&!raf)raf=requestAnimationFrame(place)},{passive:true});
q('[data-index]').forEach(function(ix){var rows=q('.ar-ix',ix);
rows.forEach(function(r){r.addEventListener('mouseenter',function(){ix.classList.add('is-hover');rows.forEach(function(o){o.classList.toggle('is-on',o===r)});show(r.getAttribute('data-k'))})});
ix.addEventListener('mouseleave',function(){ix.classList.remove('is-hover');rows.forEach(function(o){o.classList.remove('is-on')});show(-1)})});
var lb=d.getElementById('ar-lb');
if(lb){var stage=lb.querySelector('[data-lb-stage]'),cap=lb.querySelector('[data-lb-cap]'),num=lb.querySelector('[data-lb-n]'),shut=lb.querySelector('[data-lb-close]'),list=[],k=0,back=null;
function big(s){return s.replace(/([?&])w=\\d+/,'$1w=1920')}
function hash(h){try{history.replaceState(null,'',h)}catch(e){}}
function render(){var im=list[k].querySelector('img');if(!im)return;stage.innerHTML='';var n=d.createElement('img');n.src=big(im.getAttribute('src'));n.alt=im.getAttribute('alt')||'';n.decoding='async';stage.appendChild(n);cap.textContent=im.getAttribute('alt')||'';num.textContent=pad(k+1)+' / '+pad(list.length)}
function open(a){list=q('[data-plate="'+a.getAttribute('data-plate')+'"]');k=Math.max(0,list.indexOf(a));back=d.activeElement;render();lb.hidden=false;lb.removeAttribute('inert');requestAnimationFrame(function(){lb.classList.add('is-open')});d.documentElement.style.overflow='hidden';shut.focus();hash(a.getAttribute('href'))}
function close(){lb.classList.remove('is-open');lb.hidden=true;lb.setAttribute('inert','');d.documentElement.style.overflow='';hash(location.pathname+location.search);if(back&&back.focus)back.focus({preventScroll:true})}
function go(n){if(!list.length)return;k=(k+n+list.length)%list.length;render();hash(list[k].getAttribute('href'))}
q('[data-plate]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a)})});
shut.addEventListener('click',close);q('[data-lb-go]',lb).forEach(function(b){b.addEventListener('click',function(){go(+b.getAttribute('data-lb-go'))})});
lb.addEventListener('click',function(e){if(e.target===lb||e.target===stage)close()});
d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);else if(e.key==='Tab'){var f=q('button',lb),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
function fromHash(){if(!location.hash||!lb.hidden)return;var hit=null;q('[data-plate]').forEach(function(a){if(a.getAttribute('href')===decodeURIComponent(location.hash))hit=a});if(hit)open(hit)}fromHash();W.addEventListener('hashchange',fromHash)}
q('[data-pick]').forEach(function(g){var sel=d.getElementById(g.getAttribute('data-pick'));if(!sel)return;var bs=q('button',g);
function sync(){bs.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===sel.value?'true':'false')})}
bs.forEach(function(b){b.addEventListener('click',function(){sel.value=b.getAttribute('data-v');sel.dispatchEvent(new Event('change',{bubbles:true}));sync()})});sel.addEventListener('change',sync)});
q('[data-grid]').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';q('[data-grid]').forEach(function(x){x.setAttribute('aria-pressed',on?'true':'false')});root.classList.toggle('grid-off',!on)})});
var links=q('.ar-nav a[data-spy]');if(links.length&&'IntersectionObserver' in W){var map={};links.forEach(function(a){var s=d.getElementById(a.getAttribute('data-spy'));if(s)map[s.id]=a});
var seen={};var spy=new IntersectionObserver(function(es){es.forEach(function(e){seen[e.target.id]=e.isIntersecting});var cur=null;links.forEach(function(l){if(seen[l.getAttribute('data-spy')])cur=l});links.forEach(function(l){l.classList.toggle('is-on',l===cur)})},{rootMargin:'-40% 0px -55% 0px'});Object.keys(map).forEach(function(id){spy.observe(d.getElementById(id))})}
})();`;

const WORDS: Record<string, { index: string; no: string; fig: string; grid: string; prev: string; next: string; enlarge: string; top: string; subject: string; viewer: string; local: string; about: string }> = {
  nl: { index: "Index", no: "Nr.", fig: "Fig.", grid: "Raster", prev: "Vorige", next: "Volgende", enlarge: "Vergroot", top: "Naar boven", subject: "Waar gaat het over?", viewer: "Afbeeldingen", local: "Lokale tijd", about: "Omschrijving" },
  en: { index: "Index", no: "No.", fig: "Fig.", grid: "Grid", prev: "Previous", next: "Next", enlarge: "Enlarge", top: "Back to top", subject: "What is it about?", viewer: "Images", local: "Local time", about: "Description" },
  de: { index: "Index", no: "Nr.", fig: "Abb.", grid: "Raster", prev: "Zurück", next: "Weiter", enlarge: "Vergrößern", top: "Nach oben", subject: "Worum geht es?", viewer: "Bilder", local: "Ortszeit", about: "Beschreibung" },
  fr: { index: "Index", no: "N°", fig: "Fig.", grid: "Grille", prev: "Précédent", next: "Suivant", enlarge: "Agrandir", top: "Haut de page", subject: "De quoi s’agit-il ?", viewer: "Images", local: "Heure locale", about: "Description" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const two = (n: number) => String(n).padStart(2, "0");
const plain = (t: string) => t.replace(/\*/g, "");

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
const ArrowL = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </svg>
);

/** Navigation labels: the section's own title when it is short, otherwise its kind. */
const navOf = (c: Ctx) =>
  c.nav.map((n) => {
    const t = c.spec.sections.find((x) => x.id === n.id)?.title;
    return { id: n.id, label: t && plain(t).length <= 18 ? plain(t) : n.label };
  });

/** Where "ask about this" goes: the intake or contact section, when the page has one. */
const askHref = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact");
  return s ? `#${s.id}` : null;
};
const askLabel = (c: Ctx) => {
  if (c.spec.hero.primaryCta.href === askHref(c)) return c.spec.hero.primaryCta.label;
  const s = c.spec.sections.find((x) => x.type === "booking");
  return s && s.type === "booking" ? c.t.submit[s.kind] : c.t.contact;
};

/** A photograph that stands for a section (for the index when the business lists no services). */
function sectionPhoto(c: Ctx, s: SiteSection | undefined): Photo | null {
  if (!s) return null;
  if (s.type === "about" || s.type === "showcase") return c.photo(s.image);
  if (s.type === "gallery") return c.photo(s.images[0]);
  if (s.type === "team") return c.photo(s.members[0]?.image);
  if (s.type === "services") return c.photo("art:svc0");
  return null;
}

type Entry = { href: string; title: string; note?: string; meta?: string; p: Photo | null };

/** The opening's index: the business's own offer, or else the page's own contents. */
function indexOf(c: Ctx): { label: string; items: Entry[] } {
  const s = c.spec.sections.find((x) => x.type === "services");
  if (s && s.type === "services" && s.items.length >= 2) {
    return {
      label: plain(s.title).length <= 28 ? plain(s.title) : c.t.kick.services,
      items: s.items.slice(0, 8).map((it, n) => ({ href: `#${s.id}-${n}`, title: it.title, note: it.description, meta: [it.duration, it.price].filter(Boolean).join(" · "), p: c.photo(`art:svc${n}`) })),
    };
  }
  return { label: words(c).index, items: navOf(c).map((n) => ({ href: `#${n.id}`, title: n.label, p: sectionPhoto(c, c.spec.sections.find((x) => x.id === n.id)) })) };
}

function Head({ kicker, title, intro, id, stack }: HeadProps & { stack?: boolean }) {
  return (
    <header className={`ar-head ar-g${stack ? " is-stack" : ""}`}>
      <p className="ar-kick ar-m" data-rv>
        <span className="ar-kn" aria-hidden="true" />
        {kicker ? <span>{kicker}</span> : null}
      </p>
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? (
        <p className="ar-intro" data-rv>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** A photograph as a plate with its numbered caption. */
function Plate({ c, p, sizes, className = "", caption, eager }: { c: Ctx; p: Photo; sizes: string; className?: string; caption?: string; eager?: boolean }) {
  return (
    <figure className={`ar-plate ${className}`} data-rv>
      <span className="ar-img">
        <Pic p={p} sizes={sizes} eager={eager} />
      </span>
      <figcaption className="ar-cap ar-m" data-fig={words(c).fig}>
        <span>{p.alt}</span>
        {caption ? <span>{caption}</span> : null}
      </figcaption>
    </figure>
  );
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const nav = navOf(c);
  const w = words(c);
  return (
    <>
      <header className="ar-hdr hdr">
        <div className="ar-wrap ar-g ar-bar">
          <a href="#top" className="ar-logo" aria-label={c.name}>
            <span>{c.name}</span>
          </a>
          <nav className="ar-nav" aria-label={c.t.menu} data-nav>
            <ol>
              {nav.map((n, k) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} data-spy={n.id}>
                    <i>{two(k + 1)}</i>
                    {n.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {b.city ? (
            <p className="ar-where ar-m">
              <span>{b.city}</span>
              <span data-clock title={w.local} hidden />
            </p>
          ) : null}
          <a href={cta.href} className="ar-hcta">
            {cta.label}
            <Arrow />
          </a>
          <button type="button" className="ar-burger menu-btn" aria-expanded="false" aria-controls="ar-menu">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="ar-menu" className="ar-menu" data-nav inert>
        <div className="ar-wrap">
          <p className="ar-menu-k ar-m">
            <span>{w.index}</span>
            <span>({two(nav.length)})</span>
          </p>
          <nav aria-label={c.t.menu}>
            <ol>
              {nav.map((n, k) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} style={i(k)}>
                    <i>{two(k + 1)}</i>
                    <b>{n.label}</b>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="ar-menu-foot ar-m">
            <NowBadge c={c} className="ar-now" />
            {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
            {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
            {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
            <a href={cta.href} className="btn ar-fill">
              {cta.label}
              <Arrow />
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
  const w = words(c);
  const p = c.photo(hero.image);
  const ix = indexOf(c);
  const len = plain(hero.headline).length;
  const size = len > 64 ? "is-s" : len > 34 ? "is-m" : undefined;
  const thumbs = ix.items.some((e) => e.p);
  return (
    <section className="ar-hero">
      <div className="ar-wrap ar-g ar-hero-top">
        <p className="ar-hero-meta ar-m">
          <span>{hero.eyebrow}</span>
          {b.city && !hero.eyebrow.includes(b.city) ? <span>{b.city}</span> : null}
          <NowBadge c={c} className="ar-now" />
        </p>
        <h1 className={size}>{em(hero.headline)}</h1>
        <p className="ar-lede">{hero.subheadline}</p>
        <div className="ar-ctas">
          <Btn c={c} href={hero.primaryCta.href}>
            {hero.primaryCta.label}
            <Arrow />
          </Btn>
          {hero.secondaryCta ? (
            <Btn c={c} href={hero.secondaryCta.href} variant="text">
              {hero.secondaryCta.label}
              <Arrow />
            </Btn>
          ) : null}
        </div>
      </div>
      {ix.items.length >= 2 ? (
        <div className="ar-wrap">
          <div className={`ar-index${thumbs ? "" : " no-th"}`} data-index>
            <p className="ar-ix-head ar-g ar-m" aria-hidden="true">
              <span>{w.no}</span>
              <span>{ix.label}</span>
              <span>{ix.items.some((e) => e.note) ? w.about : ""}</span>
              <span>({two(ix.items.length)})</span>
            </p>
            <ol>
              {ix.items.map((e, n) => (
                <li key={n} className="ar-ix" data-k={n} style={i(n)}>
                  <a href={e.href} className="ar-ix-a">
                    {e.p ? (
                      <span className="ar-ix-th">
                        <Pic p={e.p} sizes="60px" />
                      </span>
                    ) : null}
                    <span className="ar-ix-n ar-m">{two(n + 1)}</span>
                    <span className="ar-ix-t">{e.title}</span>
                    {e.note ? <span className="ar-ix-d">{e.note}</span> : null}
                    <span className="ar-ix-m ar-m">
                      {e.meta ? <em>{e.meta}</em> : null}
                      <Arrow />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : null}
      {p ? (
        <div className="ar-wrap">
          <Plate c={c} p={p} className="ar-hero-plate" sizes="100vw" caption={hero.note} />
        </div>
      ) : null}
      {thumbs ? (
        <div className="ar-float" aria-hidden="true">
          {ix.items.map((e, n) =>
            e.p ? (
              <figure key={n} data-k={n}>
                <Pic p={e.p} sizes="(min-width: 1024px) 22vw, 1px" />
              </figure>
            ) : null,
          )}
        </div>
      ) : null}
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const w = words(c);
  const nav = navOf(c);
  const plates = c.hasPhotos && c.spec.sections.some((s) => s.type === "gallery" && s.images.some((r) => c.photo(r)));
  return (
    <>
      <footer className="ar-foot">
        <div className="ar-wrap">
          <div className="ar-g ar-foot-g">
            <div className="ar-foot-about">
              <p className="ar-m">{c.name}</p>
              <p>{c.spec.footer.blurb || b.tagline}</p>
            </div>
            {nav.length ? (
              <nav className="ar-foot-col ar-f-nav" aria-label={w.index}>
                <p className="ar-m">{w.index}</p>
                {nav.map((n, k) => (
                  <a key={n.id} href={`#${n.id}`}>
                    <i>{two(k + 1)}</i>
                    {n.label}
                  </a>
                ))}
              </nav>
            ) : null}
            <div className="ar-foot-col ar-f-contact">
              <p className="ar-m">{c.t.contact}</p>
              {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
              {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
              {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
              {b.mapsUrl ? (
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {c.t.route} ↗
                </a>
              ) : null}
              <a href={c.spec.hero.primaryCta.href}>{c.spec.hero.primaryCta.label} →</a>
            </div>
            {b.openingHours?.length ? (
              <div className="ar-foot-col ar-f-hours">
                <p className="ar-m">{c.t.hours}</p>
                {b.openingHours.slice(0, 7).map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
            ) : null}
          </div>
          <p className="ar-foot-name" aria-hidden="true">
            {c.name}
          </p>
          <div className="ar-foot-base">
            <Legal c={c} className="ar-legal" />
            <div className="ar-tools ar-m">
              <button type="button" aria-pressed="true" data-grid>
                {w.grid}
              </button>
              <a href="#top">{w.top} ↑</a>
            </div>
          </div>
        </div>
      </footer>
      {plates ? (
        <div id="ar-lb" className="ar-lb" role="dialog" aria-modal="true" aria-label={w.viewer} hidden inert>
          <div className="ar-lb-bar ar-m">
            <span data-lb-n />
            <button type="button" data-lb-close>
              {c.t.close} ×
            </button>
          </div>
          <div className="ar-lb-stage" data-lb-stage />
          <div className="ar-lb-foot ar-m">
            <span data-lb-cap />
            <div className="ar-lb-nav">
              <button type="button" data-lb-go="-1" aria-label={w.prev}>
                <ArrowL />
              </button>
              <button type="button" data-lb-go="1" aria-label={w.next}>
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      ) : null}
      <div className="ar-cols" aria-hidden="true">
        <div className="ar-wrap ar-g">
          {Array.from({ length: 12 }, (_, k) => (
            <span key={k} />
          ))}
        </div>
      </div>
    </>
  );
}

export const atelier: Family = {
  key: "atelier",
  root: "d-atelier",
  fonts: ["Schibsted Grotesk", "IBM Plex Mono"],
  themeColor: "#f1efea",
  accent: "#d93a1c",
  onAccent: "#ffffff",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "ar-wrap", eyebrow: "ar-m", btn: "ar-fill", btnAlt: "ar-line", btnText: "ar-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    services: (s, c) => {
      const ask = askHref(c);
      return (
        <section className="ar-sec ar-svc" id={s.id}>
          <div className="ar-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} />
            <div className="ar-spreads">
              {s.items.map((it, n) => {
                const p = c.photo(`art:svc${n}`);
                const meta = [it.duration, it.price].filter(Boolean);
                return (
                  <article key={n} id={`${s.id}-${n}`} className={`ar-spread ar-g${p ? " has-pic" : ""}${n % 2 ? " is-alt" : ""}`} {...(p ? {} : { "data-rv": true })}>
                    {p ? (
                      <figure className="ar-spread-pic" data-rv>
                        <span className="ar-img">
                          <Pic p={p} sizes="(min-width: 1024px) 56vw, 100vw" />
                        </span>
                      </figure>
                    ) : null}
                    <div className="ar-spread-tx" {...(p ? { "data-rv": true } : {})}>
                      <p className="ar-spread-n ar-m">
                        {two(n + 1)} / {two(s.items.length)}
                      </p>
                      <h3>{it.title}</h3>
                      <p>{it.description}</p>
                      {meta.length ? (
                        <p className="ar-spread-meta ar-m">
                          {meta.map((m) => (
                            <span key={m}>{m}</span>
                          ))}
                        </p>
                      ) : null}
                      {p && ask ? (
                        <a href={ask} className="ar-link">
                          {askLabel(c)}
                          <Arrow />
                        </a>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      );
    },
    about: (s, c) => {
      const p = c.photo(s.image);
      const [first, ...rest] = s.paragraphs;
      return (
        <section className={`ar-sec ar-about${p ? " has-pic" : ""}`} id={s.id}>
          <div className="ar-wrap">
            <Head kicker={c.t.kick.about} title={s.title} />
            <div className="ar-g ar-about-g">
              <p className="ar-lead" data-rv>
                {first}
              </p>
              {p ? <Plate c={c} p={p} className="ar-about-pic" sizes="(min-width: 1024px) 46vw, (min-width: 640px) 60vw, 100vw" /> : null}
              {rest.length || s.highlights.length ? (
                <div className="ar-about-tx">
                  {rest.map((x, n) => (
                    <p key={n} data-rv>
                      {x}
                    </p>
                  ))}
                  {s.highlights.length ? (
                    <ul className="ar-list" data-rv>
                      {s.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    gallery: (s, c) => {
      const w = words(c);
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      return (
        <section className="ar-sec ar-works" id={s.id}>
          <div className="ar-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            <div className={`ar-gal ar-g is-${Math.min(pics.length, 9)}`}>
              {pics.map((p, n) => (
                <figure key={n} id={`${s.id}-f${n + 1}`} className="ar-fig" data-rv style={i(n % 2)}>
                  <a href={`#${s.id}-f${n + 1}`} className="ar-fig-a" data-plate={s.id} aria-label={`${w.enlarge}: ${p.alt}`}>
                    <span className="ar-img">
                      <Pic p={p} sizes="(min-width: 1024px) 60vw, 100vw" />
                    </span>
                  </a>
                  <figcaption className="ar-cap ar-m" data-fig={w.fig}>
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
        <section className={`ar-sec ar-show${p ? " has-pic" : ""}`} id={s.id}>
          {p ? (
            <figure className="ar-show-pic" data-px>
              <Pic p={p} sizes="100vw" />
            </figure>
          ) : null}
          <div className="ar-wrap ar-g ar-show-tx">
            {p ? (
              <p className="ar-cap ar-m" data-fig={words(c).fig}>
                <span>{p.alt}</span>
              </p>
            ) : null}
            <h2 className={long(s.title)} data-rv>
              {em(s.title)}
            </h2>
            <div className="ar-show-body" data-rv>
              {s.body ? <p>{s.body}</p> : null}
              {s.cta ? (
                <Btn c={c} href={s.cta.href} variant="text">
                  {s.cta.label}
                  <Arrow />
                </Btn>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    statement: (s) => (
      <section className="ar-sec ar-stmt" id={s.id}>
        <div className="ar-wrap ar-g">
          {s.note ? (
            <p className="ar-stmt-note ar-m" data-rv>
              {s.note}
            </p>
          ) : null}
          <h2 data-rv>{em(s.title)}</h2>
        </div>
      </section>
    ),
    process: (s, c) => (
      <section className="ar-sec ar-proc" id={s.id}>
        <div className="ar-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} />
          <ol className={`ar-steps${s.steps.length > 5 ? " is-many" : ""}`} style={{ ["--n" as string]: s.steps.length }}>
            {s.steps.map((st, n) => (
              <li key={n} data-rv style={i(n)}>
                <span className="ar-step-n" aria-hidden="true">
                  {two(n + 1)}
                </span>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    features: (s, c) => (
      <section className="ar-sec ar-feat" id={s.id}>
        <div className="ar-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} />
          <ul className="ar-specs">
            {s.items.map((it, n) => (
              <li key={n} className="ar-g" data-rv style={i(n % 4)}>
                <span className="ar-m" aria-hidden="true">
                  {String.fromCharCode(65 + n)}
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
      const pics = s.members.map((m) => c.photo(m.image));
      const any = pics.some(Boolean);
      return (
        <section className="ar-sec ar-crew" id={s.id}>
          <div className="ar-wrap">
            <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} />
            <ul className={`ar-team${any ? "" : " no-pic"}`}>
              {s.members.map((m, n) => (
                <li key={n} data-rv style={i(n % 4)}>
                  {pics[n] ? (
                    <span className="ar-img">
                      <Pic p={pics[n]!} sizes="(min-width: 1024px) 22vw, 50vw" />
                    </span>
                  ) : null}
                  <p className="ar-m">{two(n + 1)}</p>
                  <h3>{m.name}</h3>
                  <p className="ar-m">{m.role}</p>
                  {m.bio ? <p>{m.bio}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    },
    faq: (s, c) => (
      <section className="ar-sec ar-faq" id={s.id}>
        <div className="ar-wrap ar-g ar-faq-g">
          <div className="ar-faq-side">
            <Head kicker={c.t.kick.faq} title={s.title} stack />
          </div>
          <div className="ar-acc" data-acc>
            {s.items.map((it, n) => (
              <details key={n} data-rv style={i(n % 4)}>
                <summary>
                  <span className="ar-m">{two(n + 1)}</span>
                  <b>{it.q}</b>
                  <i className="ar-plus" aria-hidden="true" />
                </summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    ),
    booking: (s, c) => {
      const uid = `f-${s.id}`;
      const pick = (s.kind === "quote" || s.kind === "appointment") && s.options.length >= 2 && s.options.length <= 10;
      return (
        <section className="ar-sec ar-book" id={s.id}>
          <div className="ar-wrap ar-g ar-split">
            <div className="ar-split-side">
              <Head kicker={c.t.kick.booking} title={s.title} stack />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {pick ? (
                <div className="ar-pick" data-pick={`${uid}-service`} role="group" aria-label={words(c).subject} data-rv>
                  <p className="ar-m">{words(c).subject}</p>
                  <div>
                    {s.options.map((o) => (
                      <button key={o} type="button" aria-pressed="false" data-v={o}>
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {c.spec.sections.some((x) => x.type === "hours" || x.type === "contact") ? null : <Reach c={c} />}
            </div>
            <div className="ar-split-main ar-panel" data-rv>
              <DemoForm c={c} kind={s.kind} options={s.options} uid={uid} />
            </div>
          </div>
        </section>
      );
    },
    hours: (s, c) => (
      <section className="ar-sec ar-hrs" id={s.id}>
        <div className="ar-wrap ar-g ar-split">
          <div className="ar-split-side">
            <Head kicker={c.t.kick.hours} title={s.title} stack />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div className="ar-split-main" data-rv>
            <p className="ar-tbl-top ar-m">
              <span>{c.t.hours}</span>
              <NowBadge c={c} className="ar-now" />
            </p>
            {c.spec.business.openingHours?.length ? <Hours c={c} className="z-hours ar-hours" /> : <p className="z-note">{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    contact: (s, c) => {
      const b = c.spec.business;
      const facts: { k: string; v: ReactNode }[] = [];
      const route = b.mapsUrl ? (
        <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="ar-route ar-m">
          {c.t.route} ↗
        </a>
      ) : null;
      if (b.address || b.city || route)
        facts.push({
          k: c.t.address,
          v: (
            <>
              {b.address ?? b.city}
              {route}
            </>
          ),
        });
      if (b.phone) facts.push({ k: c.t.phone, v: <a href={tel(b.phone)}>{b.phone}</a> });
      if (b.email) facts.push({ k: c.t.email, v: <a href={`mailto:${b.email}`}>{b.email}</a> });
      const hours = !c.spec.sections.some((x) => x.type === "hours" || x.type === "booking");
      return (
        <section className="ar-sec ar-contact" id={s.id}>
          <div className="ar-wrap ar-g ar-split">
            <div className="ar-split-side">
              <Head kicker={c.t.kick.contact} title={s.title} stack />
              {s.body ? <p data-rv>{s.body}</p> : null}
            </div>
            <div className="ar-split-main">
              {facts.length ? (
                <dl className="ar-facts" data-rv>
                  {facts.map((f) => (
                    <div key={f.k}>
                      <dt className="ar-m">{f.k}</dt>
                      <dd>{f.v}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {hours && b.openingHours?.length ? (
                <div style={{ marginTop: 40 }}>
                  <p className="ar-tbl-top ar-m">
                    <span>{c.t.hours}</span>
                    <NowBadge c={c} className="ar-now" />
                  </p>
                  <Hours c={c} className="z-hours ar-hours" />
                </div>
              ) : null}
              {s.showForm ? (
                <div className="ar-panel" data-rv style={{ marginTop: facts.length || hours ? 40 : 0 }}>
                  <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    cta: (s, c) => (
      <section className="ar-sec ar-cta" id={s.id}>
        <div className="ar-wrap ar-g">
          <p className="ar-m" data-rv>
            →
          </p>
          <h2 className={long(s.title)} data-rv>
            {em(s.title)}
          </h2>
          {s.body ? (
            <p className="ar-cta-body" data-rv>
              {s.body}
            </p>
          ) : null}
          <p className="ar-cta-go" data-rv>
            <Btn c={c} href={s.cta.href}>
              {s.cta.label}
              <Arrow />
            </Btn>
          </p>
        </div>
      </section>
    ),
  },
};
