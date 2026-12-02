import type { ReactNode } from "react";
import { Btn, DemoForm, em, heroFacts, Hours, i, Initial, Legal, long, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Noiré: an original template (no portfolio demo). A fashion magazine, not a shop window:
 * black, white and muted greys only, so the colour comes from the photographs alone. A
 * high-contrast Bodoni at masthead scale meets a tight grotesk set in spaced capitals.
 * The page opens like a cover: the business name as the masthead, a dateline, a diptych of
 * two campaign photographs with the cover line over them and an "in this issue" index. The
 * navigation is a vertical rail with rotated labels on a desktop (a full-height sheet on a
 * phone and behind the rail's menu button). Every section is a numbered page with a running
 * head. Signature details: photographs that open like curtains, lookbook pictures that are
 * black and white until you look closer (the colour wipes in on hover), a catalogue whose
 * pieces open as a deep-linkable fiche, and a lookbook viewer with a stage and plates.
 * Made for fashion boutiques, concept stores, jewellers, bridal and menswear.
 */

const CSS = `
.d-noire{--paper:#efeeeb;--paper2:#e4e3df;--white:#fbfbf9;--noir:#0b0b0b;--noir2:#161615;--ink:#0b0b0b;--text:#1d1d1c;--grey:#5f5f5c;--ash:#8d8c88;--line:rgba(11,11,11,.16);--line2:rgba(11,11,11,.3);--serif:"Bodoni Moda","Bodoni 72",Didot,Georgia,serif;--sans:"Inter Tight",system-ui,sans-serif;--rail:0px;--hd:60px;--pad:clamp(18px,4.2vw,68px);--cur:cubic-bezier(.77,0,.175,1);--soft:cubic-bezier(.16,1,.3,1);--z-bg2:var(--white);--z-ink:var(--ink);--z-dim:var(--grey);--z-line:var(--line);--z-accent:var(--ink);--z-on-accent:#efeeeb;--z-display:var(--serif);--z-display-weight:400;--z-radius:0;--z-field-radius:0;--z-ico-radius:0;--z-sec:clamp(88px,11vw,176px);--z-h3:clamp(22px,1.9vw,30px);--z-statement:clamp(34px,4.8vw,76px);background:var(--paper);color:var(--text);font-family:var(--sans);font-size:clamp(15.5px,1.02vw,17px);font-weight:400;line-height:1.62;letter-spacing:-.003em}
.d-noire ::selection{background:#0b0b0b;color:#efeeeb}
.d-noire [hidden]{display:none!important}
.d-noire .nr-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.d-noire section[id]{scroll-margin-top:var(--hd)}
.d-noire h1,.d-noire h2,.d-noire h3{font-family:var(--serif);font-weight:400;font-optical-sizing:auto;letter-spacing:-.018em;line-height:1;overflow-wrap:break-word;text-wrap:balance;color:var(--ink)}
.d-noire h1 em,.d-noire h2 em,.d-noire h3 em{font-style:italic}
.d-noire h2{font-size:clamp(42px,6.2vw,108px);line-height:.96}
.d-noire h2.is-long{font-size:clamp(34px,4.4vw,72px);line-height:1}
.d-noire .nr-wrap{position:relative;width:min(100%,1520px);margin-inline:auto;padding-inline:var(--pad)}
.d-noire .nr-cap{font-family:var(--sans);font-size:11px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;line-height:1.45}
.d-noire .nr-sec{position:relative;padding-block:var(--z-sec)}
.d-noire .nr-alt{--z-bg2:var(--white);background:var(--paper2)}
.d-noire .nr-white{background:var(--white);--z-bg2:var(--paper)}
.d-noire .nr-dark{--ink:#f3f2ee;--text:#dcdbd6;--grey:#a3a29d;--line:rgba(243,242,238,.18);--line2:rgba(243,242,238,.34);--z-bg2:var(--noir2);--z-ink:#f3f2ee;--z-dim:#a3a29d;--z-line:rgba(243,242,238,.18);--z-accent:#f3f2ee;--z-on-accent:#0b0b0b;background:var(--noir);color:var(--text)}
.demo-js .d-noire [data-rv]{transform:translateY(22px);transition:opacity 1.1s var(--soft),transform 1.3s var(--soft);transition-delay:calc(var(--i,0) * 100ms)}
.demo-js .d-noire [data-rv].in{transform:none}
.d-noire .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:16px;min-height:54px;padding:0 30px;overflow:hidden;isolation:isolate;border:1px solid var(--ink);font-family:var(--sans);font-size:11.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;text-align:center;line-height:1.2;transition:color .7s var(--cur),border-color .7s var(--cur)}
.d-noire .btn::before{content:"";position:absolute;inset:-1px;z-index:-1;transform:scaleY(0);transform-origin:bottom;transition:transform .7s var(--cur)}
.d-noire .btn:hover::before{transform:none}
.d-noire .btn svg{width:22px;height:10px;flex:none;transition:transform .7s var(--cur)}
.d-noire .btn:hover svg{transform:translateX(5px)}
.d-noire .nr-btn{background:var(--ink);color:var(--paper)}
.d-noire .nr-btn::before{background:var(--paper)}
.d-noire .nr-btn:hover{color:var(--ink)}
.d-noire .nr-dark .nr-btn{background:#f3f2ee;color:#0b0b0b;border-color:#f3f2ee}
.d-noire .nr-dark .nr-btn::before{background:#0b0b0b}
.d-noire .nr-dark .nr-btn:hover{color:#f3f2ee}
.d-noire .nr-ghost{background:transparent;color:var(--ink)}
.d-noire .nr-ghost::before{background:var(--ink)}
.d-noire .nr-ghost:hover{color:var(--paper)}
.d-noire .nr-dark .nr-ghost:hover{color:#0b0b0b}
.d-noire .nr-link{position:relative;display:inline-flex;align-items:center;gap:12px;min-height:44px;font-size:11.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase}
.d-noire .nr-link::after{content:"";position:absolute;left:0;right:0;bottom:10px;height:1px;background:currentColor;transform-origin:right;transition:transform .7s var(--cur)}
.d-noire .nr-link:hover::after{transform:scaleX(0)}
.d-noire .nr-link svg{width:22px;height:10px;transition:transform .7s var(--cur)}
.d-noire .nr-link:hover svg{transform:translateX(5px)}
.d-noire .nr-rail{position:sticky;top:0;z-index:70;display:flex;align-items:center;gap:16px;height:var(--hd);padding:0 var(--pad);background:rgba(239,238,235,.94);border-bottom:1px solid var(--line);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:background-color .6s,color .6s,border-color .6s}
.d-noire .nr-brand{display:flex;align-items:center;min-width:0;min-height:44px;margin-right:auto;color:var(--ink)}
.d-noire .nr-mono{display:none;place-items:center;width:46px;height:46px;border:1px solid var(--ink);border-radius:50%;font-family:var(--serif);font-size:24px;font-style:italic;line-height:1}
.d-noire .nr-mono .fam-emblem{width:60%;height:60%}
.d-noire .nr-word{display:block;overflow:hidden;font-family:var(--serif);font-size:21px;line-height:1.1;letter-spacing:-.01em;white-space:nowrap;text-overflow:ellipsis}
.d-noire .nr-burger{display:inline-flex;align-items:center;gap:12px;min-width:44px;min-height:44px;padding:0;border:0;background:none;font-size:11px;font-weight:600;letter-spacing:.22em;text-transform:uppercase}
.d-noire .nr-burger i{position:relative;display:block;width:26px;height:8px}
.d-noire .nr-burger i::before,.d-noire .nr-burger i::after{content:"";position:absolute;left:0;right:0;height:1px;background:currentColor;transition:transform .7s var(--cur),top .7s var(--cur)}
.d-noire .nr-burger i::before{top:0}
.d-noire .nr-burger i::after{top:7px}
.d-noire.menu-open .nr-burger i::before{top:4px;transform:rotate(45deg)}
.d-noire.menu-open .nr-burger i::after{top:4px;transform:rotate(-45deg)}
.d-noire.menu-open .nr-rail{background:#0b0b0b;color:#f3f2ee;border-color:rgba(243,242,238,.16)}
.d-noire.menu-open .nr-brand{color:#f3f2ee}
.d-noire.menu-open .nr-mono{border-color:#f3f2ee}
.d-noire .nr-rail-nav{display:none}
.d-noire .nr-prog{position:absolute;left:0;right:0;bottom:-1px;height:1px;overflow:hidden}
.d-noire .nr-prog b{position:absolute;inset:0;background:var(--ink);transform:scaleX(var(--sp,0));transform-origin:left}
.d-noire.menu-open .nr-prog{opacity:0}
@media (min-width:1024px){
.d-noire{--rail:78px;--hd:0px;padding-left:var(--rail)}
.d-noire .nr-rail{position:fixed;left:0;top:0;bottom:0;width:var(--rail);height:auto;flex-direction:column;gap:0;padding:20px 0 24px;border-bottom:0;border-right:1px solid var(--line);background:var(--paper);backdrop-filter:none;-webkit-backdrop-filter:none}
.d-noire .nr-burger{order:1;flex-direction:column;gap:10px;min-height:56px}
.d-noire .nr-burger span{font-size:9.5px;letter-spacing:.24em}
.d-noire .nr-brand{order:2;margin:18px 0 0}
.d-noire .nr-mono{display:grid}
.d-noire .nr-word{display:none}
.d-noire .nr-rail-nav{order:3;display:flex;flex:1;flex-direction:column;justify-content:center;align-items:center;gap:4px;min-height:0;overflow:hidden;padding:22px 0}
.d-noire .nr-rail-nav a{position:relative;display:flex;align-items:center;gap:10px;padding:12px 0;writing-mode:vertical-rl;transform:rotate(180deg);font-size:10.5px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;white-space:nowrap;color:var(--grey);transition:color .5s}
.d-noire .nr-rail-nav a i{font-style:normal;font-family:var(--sans);font-size:10.5px;font-weight:600;letter-spacing:0;text-transform:none;font-variant-numeric:lining-nums}
.d-noire .nr-rail-nav a::before{content:"";position:absolute;right:-12px;top:12px;bottom:12px;width:1px;background:var(--ink);transform:scaleY(0);transform-origin:bottom;transition:transform .7s var(--cur)}
.d-noire .nr-rail-nav a:hover,.d-noire .nr-rail-nav a[aria-current="true"]{color:var(--ink)}
.d-noire .nr-rail-nav a:hover::before,.d-noire .nr-rail-nav a[aria-current="true"]::before{transform:none}
.d-noire .nr-prog{order:4;position:relative;left:auto;right:auto;bottom:auto;flex:none;width:1px;height:64px;background:var(--line)}
.d-noire .nr-prog b{transform:scaleY(var(--sp,0));transform-origin:top}
.d-noire.menu-open .nr-rail{background:var(--paper);color:var(--ink);border-color:var(--line)}
.d-noire.menu-open .nr-brand{color:var(--ink)}
.d-noire.menu-open .nr-mono{border-color:var(--ink)}
.d-noire.menu-open .nr-prog{opacity:1}
}
@media (min-width:1024px) and (max-height:860px){.d-noire .nr-rail-nav a:nth-child(n+5){display:none}}
@media (min-width:1024px) and (max-height:720px){.d-noire .nr-rail-nav a:nth-child(n+4){display:none}.d-noire .nr-prog{display:none}}
.d-noire .nr-sheet{position:fixed;inset:0;z-index:65;overflow-y:auto;overscroll-behavior:contain;background:#0b0b0b;color:#f3f2ee;clip-path:inset(0 0 100% 0);visibility:hidden;transition:clip-path .8s var(--cur),visibility 0s .8s}
.d-noire .nr-sheet.is-open{clip-path:inset(0);visibility:visible;transition:clip-path .8s var(--cur)}
.d-noire .nr-sheet-in{display:grid;gap:40px;min-height:100%;padding:calc(var(--hd) + 28px) var(--pad) 120px}
.d-noire .nr-sheet-top{display:flex;justify-content:space-between;gap:20px;padding-bottom:14px;border-bottom:1px solid rgba(243,242,238,.18);color:#a3a29d}
.d-noire .nr-sheet-nav{display:grid;align-content:start;counter-reset:nrs}
.d-noire .nr-sheet-nav a{display:grid;grid-template-columns:42px minmax(0,1fr);align-items:baseline;min-height:56px;padding:6px 0;border-bottom:1px solid rgba(243,242,238,.12)}
.d-noire .nr-sheet-nav a i{font-style:normal;font-family:var(--serif);font-size:15px;color:#a3a29d;opacity:0;transition:opacity .8s}
.d-noire .nr-sheet-nav a span{display:block;overflow:hidden;padding-bottom:.1em}
.d-noire .nr-sheet-nav a b{display:block;font-family:var(--serif);font-size:clamp(36px,9vw,92px);font-weight:400;line-height:1.04;letter-spacing:-.02em;transform:translateY(110%);transition:transform .9s var(--cur),letter-spacing .8s var(--soft)}
.d-noire .nr-sheet-nav a:hover b{font-style:italic;letter-spacing:-.01em}
.d-noire .nr-sheet.is-open .nr-sheet-nav a b{transform:none;transition-delay:calc(.15s + var(--i,0) * 60ms),0s}
.d-noire .nr-sheet.is-open .nr-sheet-nav a i{opacity:1;transition-delay:calc(.3s + var(--i,0) * 60ms)}
.d-noire .nr-sheet-side{display:grid;gap:22px;align-content:start;opacity:0;transform:translateY(20px);transition:opacity .9s var(--soft),transform .9s var(--soft)}
.d-noire .nr-sheet.is-open .nr-sheet-side{opacity:1;transform:none;transition-delay:.4s}
.d-noire .nr-sheet-pic{display:none;aspect-ratio:4/5;overflow:hidden}
.d-noire .nr-sheet-pic img{width:100%;height:100%;object-fit:cover}
.d-noire .nr-sheet-side dl{display:grid;gap:14px}
.d-noire .nr-sheet-side dt{color:#a3a29d}
.d-noire .nr-sheet-side dd{margin:2px 0 0;font-family:var(--serif);font-size:20px;line-height:1.3}
.d-noire .nr-sheet-side dd a{display:inline-flex;min-height:44px;align-items:center}
.d-noire .nr-sheet .nr-btn{justify-self:start;background:#f3f2ee;color:#0b0b0b;border-color:#f3f2ee}
.d-noire .nr-sheet .nr-btn::before{background:#0b0b0b}
.d-noire .nr-sheet .nr-btn:hover{color:#f3f2ee}
@media (min-width:1024px){.d-noire .nr-sheet{left:var(--rail);clip-path:inset(0 100% 0 0)}.d-noire .nr-sheet-in{grid-template-columns:minmax(0,1.5fr) minmax(0,.7fr);grid-template-rows:auto 1fr;column-gap:clamp(40px,6vw,120px);padding:40px var(--pad) 110px}.d-noire .nr-sheet-top{grid-column:1/-1}.d-noire .nr-sheet-nav{align-content:center}.d-noire .nr-sheet-nav a{grid-template-columns:64px minmax(0,1fr);min-height:0;padding:8px 0}.d-noire .nr-sheet-nav a b{font-size:clamp(44px,5.6vw,96px)}.d-noire .nr-sheet-side{align-content:center}.d-noire .nr-sheet-pic{display:block}}
.d-noire .nr-now{display:inline-flex;align-items:center;gap:9px}
.d-noire .nr-now::before{content:"";width:6px;height:6px;border:1px solid currentColor;border-radius:50%}
.d-noire .nr-now.is-open::before{background:currentColor}
.d-noire .nr-hero{position:relative;display:grid;grid-template-rows:auto auto minmax(0,1fr);min-height:calc(100svh - var(--hd));padding:clamp(4px,.6vw,10px) var(--pad) clamp(14px,1.6vw,26px)}
.d-noire .nr-dateline{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 22px;padding:16px 0 13px;border-bottom:1px solid var(--line);color:var(--grey);animation:nr-fade 1s var(--soft) .1s both}
.d-noire .nr-dateline>span{display:inline-flex;align-items:center;gap:16px}
.d-noire .nr-dateline [data-dateline]{color:var(--ink)}
.d-noire .nr-mast{--fs:min(var(--mx,19vw),calc((100vw - var(--rail) - 2 * var(--pad)) / (var(--n,8) * .5)));position:relative;margin:clamp(6px,1vw,14px) 0 clamp(10px,1.2vw,18px);font-family:var(--serif);font-size:max(40px,var(--fs));font-weight:400;font-optical-sizing:auto;line-height:.86;letter-spacing:-.035em;white-space:nowrap;color:var(--ink)}
.d-noire .nr-mast.is-wrap{white-space:normal;line-height:.92}
.d-noire .nr-mast-ch{display:inline-block;padding:.06em 0 .24em;margin-bottom:-.14em;overflow:hidden;vertical-align:top}
.d-noire .nr-mast.is-wrap .nr-mast-ch{display:inline}
.d-noire .nr-mast-ch>span{display:inline-block;white-space:pre;transform:translateY(105%);animation:nr-rise 1.3s var(--cur) both;animation-delay:calc(.15s + var(--i,0) * 45ms)}
.d-noire .nr-mast.is-wrap .nr-mast-ch>span{transform:none;animation:nr-fade 1.2s var(--soft) .2s both}
.d-noire .nr-dip{position:relative;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(6px,.6vw,10px);min-height:clamp(420px,62vh,880px)}
.d-noire .nr-hero.is-one .nr-dip{grid-template-columns:minmax(0,1fr)}
.d-noire .nr-dip figure{position:relative;grid-row:1;overflow:hidden;background:var(--paper2);clip-path:inset(0 0 100% 0);animation:nr-curtain 1.5s var(--cur) .35s forwards}
.d-noire .nr-dip figure+figure{animation-delay:.55s}
.d-noire .nr-dip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;scale:1.16;animation:nr-zoom 2.6s var(--soft) .35s forwards}
.d-noire .nr-dip .nr-a{grid-column:1}
.d-noire .nr-dip .nr-b{grid-column:2}
.d-noire .nr-dip .nr-a::after,.d-noire .nr-dip .nr-b::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,11,0) 38%,rgba(11,11,11,.66));pointer-events:none}
.d-noire .nr-cover{position:relative;z-index:2;grid-row:1;grid-column:1;align-self:end;display:grid;gap:clamp(16px,1.6vw,24px);justify-items:start;max-width:min(100%,700px);padding:clamp(22px,3vw,48px);color:#f3f2ee}
.d-noire .nr-cover .nr-cap{color:rgba(243,242,238,.78)}
.d-noire .nr-cover h1{--ink:#f3f2ee;font-size:clamp(38px,4.6vw,84px);font-style:italic;line-height:.98;letter-spacing:-.02em;max-width:14ch}
.d-noire .nr-cover h1 em{font-style:normal}
.d-noire .nr-cover h1.is-m{font-size:clamp(34px,3.7vw,64px);max-width:18ch}
.d-noire .nr-cover h1.is-s{font-size:clamp(30px,2.9vw,50px);max-width:22ch;line-height:1.04}
.d-noire .nr-cover>*{animation:nr-fade 1.2s var(--soft) both;animation-delay:calc(1.05s + var(--i,0) * 120ms)}
.d-noire .nr-lede{max-width:46ch;font-size:clamp(15.5px,1.1vw,18px);line-height:1.55;color:rgba(243,242,238,.88)}
.d-noire .nr-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:10px 26px}
.d-noire .nr-cover .nr-btn{background:#f3f2ee;color:#0b0b0b;border-color:#f3f2ee}
.d-noire .nr-cover .nr-btn::before{background:#0b0b0b}
.d-noire .nr-cover .nr-btn:hover{color:#f3f2ee}
.d-noire .nr-issue{position:relative;z-index:2;grid-row:1;grid-column:2;align-self:end;justify-self:end;width:min(100%,330px);padding:clamp(22px,3vw,44px);color:#f3f2ee;animation:nr-fade 1.2s var(--soft) 1.4s both}
.d-noire .nr-hero.is-one .nr-issue{grid-column:1}
.d-noire .nr-issue>p{padding-bottom:12px;border-bottom:1px solid rgba(243,242,238,.4);color:rgba(243,242,238,.82)}
.d-noire .nr-issue ol{display:grid}
.d-noire .nr-issue ol a{display:grid;grid-template-columns:34px minmax(0,1fr);align-items:baseline;min-height:44px;padding:8px 0;border-bottom:1px solid rgba(243,242,238,.18);font-family:var(--serif);font-size:19px;line-height:1.2;transition:padding .6s var(--cur)}
.d-noire .nr-issue ol a i{font-style:normal;font-size:13px;opacity:.7}
.d-noire .nr-issue ol a:hover{padding-left:8px;font-style:italic}
.d-noire .nr-type{display:grid;gap:clamp(36px,5vw,80px);align-content:end;padding-top:clamp(24px,4vw,64px);border-top:1px solid var(--ink)}
.d-noire .nr-type .nr-cover{grid-row:auto;grid-column:auto;max-width:none;padding:0;color:var(--text)}
.d-noire .nr-type .nr-cover .nr-cap{color:var(--grey)}
.d-noire .nr-type .nr-cover h1{--ink:#0b0b0b;color:var(--ink);font-size:clamp(46px,7vw,128px);max-width:13ch}
.d-noire .nr-type .nr-cover h1.is-m{font-size:clamp(40px,5.4vw,96px);max-width:16ch}
.d-noire .nr-type .nr-cover h1.is-s{font-size:clamp(34px,4vw,70px);max-width:20ch}
.d-noire .nr-type .nr-lede{color:var(--grey)}
.d-noire .nr-type .nr-cover .nr-btn{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.d-noire .nr-type .nr-cover .nr-btn::before{background:var(--paper)}
.d-noire .nr-type .nr-cover .nr-btn:hover{color:var(--ink)}
.d-noire .nr-type .nr-issue{grid-row:auto;grid-column:auto;justify-self:stretch;width:auto;padding:0;color:var(--ink)}
.d-noire .nr-type .nr-issue>p{color:var(--grey);border-color:var(--ink)}
.d-noire .nr-type .nr-issue a{border-color:var(--line)}
.d-noire .nr-facts{display:grid;gap:12px;margin-top:26px}
.d-noire .nr-facts dt{color:var(--grey)}
.d-noire .nr-facts dd{margin:2px 0 0;font-family:var(--serif);font-size:20px;line-height:1.3}
@media (min-width:1024px){.d-noire .nr-type{grid-template-columns:minmax(0,1.6fr) minmax(0,.7fr);align-items:end}}
@media (max-width:1023px){
.d-noire .nr-hero{display:block;min-height:0;padding-bottom:clamp(40px,8vw,72px)}
.d-noire .nr-dip{display:grid;grid-template-columns:minmax(0,1fr);gap:0;min-height:0}
.d-noire .nr-dip .nr-a{grid-column:1;grid-row:1;aspect-ratio:4/5;max-height:76svh;width:100%}
.d-noire .nr-dip .nr-b{grid-column:1;grid-row:1;align-self:end;justify-self:end;width:40%;aspect-ratio:3/4;margin:0 14px -34px 0;border:6px solid var(--paper)}
.d-noire .nr-dip .nr-a::after,.d-noire .nr-dip .nr-b::after{display:none}
.d-noire .nr-dip .nr-cover{grid-row:2;grid-column:1;max-width:none;padding:clamp(52px,9vw,72px) 0 0;color:var(--text)}
.d-noire .nr-hero.is-one .nr-dip .nr-cover{padding-top:clamp(28px,6vw,48px)}
.d-noire .nr-dip .nr-cover .nr-cap{color:var(--grey)}
.d-noire .nr-dip .nr-cover h1{--ink:#0b0b0b;color:var(--ink);font-size:clamp(40px,9.4vw,76px);max-width:none}
.d-noire .nr-dip .nr-cover h1.is-m{font-size:clamp(34px,7.6vw,60px)}
.d-noire .nr-dip .nr-cover h1.is-s{font-size:clamp(30px,6.4vw,50px)}
.d-noire .nr-dip .nr-lede{color:var(--grey)}
.d-noire .nr-dip .nr-cover .nr-btn{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.d-noire .nr-dip .nr-cover .nr-btn::before{background:var(--paper)}
.d-noire .nr-dip .nr-cover .nr-btn:hover{color:var(--ink)}
.d-noire .nr-dip .nr-issue{grid-row:3;grid-column:1;justify-self:stretch;width:auto;padding:44px 0 0;color:var(--ink)}
.d-noire .nr-dip .nr-issue>p{color:var(--grey);border-color:var(--ink)}
.d-noire .nr-dip .nr-issue a{border-color:var(--line)}
}
@media (max-width:560px){.d-noire .nr-dateline{display:grid;grid-template-columns:1fr auto}.d-noire .nr-dateline>span:nth-child(2){display:none}.d-noire .nr-ctas .btn{width:100%}}
.d-noire main{counter-reset:nrsec}
.d-noire .nr-head{display:grid;gap:clamp(20px,2.4vw,34px);margin-bottom:clamp(44px,6vw,96px)}
.d-noire .nr-run{counter-increment:nrsec;display:flex;align-items:baseline;gap:18px;padding-bottom:12px;border-bottom:1px solid var(--line2);color:var(--grey)}
.d-noire .nr-run::before{content:"N\\00BA\\00A0" counter(nrsec,decimal-leading-zero);font-family:var(--serif);font-size:15px;letter-spacing:0;text-transform:none;color:var(--ink)}
.d-noire .nr-run i{margin-left:auto;font-family:var(--serif);font-size:15px;font-style:italic;letter-spacing:0;text-transform:none;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40%}
.d-noire .nr-head h2{max-width:16ch}
.d-noire .nr-head h2.is-long{max-width:24ch}
.d-noire .nr-stand{max-width:46ch;font-size:clamp(17px,1.3vw,21px);line-height:1.5;color:var(--grey)}
@media (min-width:1024px){.d-noire .nr-head.is-wide{grid-template-columns:minmax(0,1.5fr) minmax(0,.8fr);align-items:end;column-gap:clamp(40px,6vw,110px)}.d-noire .nr-head.is-wide .nr-run{grid-column:1/-1}.d-noire .nr-head.is-wide .nr-stand{padding-bottom:.6em}}
.d-noire .nr-h{display:block}
.demo-js .d-noire .nr-head h2[data-rv]{opacity:1;transform:none}
.demo-js .d-noire .nr-head h2[data-rv] .nr-h{transform:translateY(30px);clip-path:inset(0 0 100% 0);transition:clip-path 1.4s var(--cur),transform 1.4s var(--cur)}
.demo-js .d-noire .nr-head h2[data-rv].in .nr-h{transform:none;clip-path:inset(-12% -4% -18% -4%)}
.demo-js .d-noire .nr-run[data-rv]{opacity:1;transform:none;background:linear-gradient(var(--line2),var(--line2)) 0 100%/0 1px no-repeat;border-bottom-color:transparent;transition:background-size 1.4s var(--cur)}
.demo-js .d-noire .nr-run[data-rv].in{background-size:100% 1px}
.d-noire .nr-curtain{position:relative;overflow:hidden}
.demo-js .d-noire .nr-curtain[data-rv]{opacity:1;transform:none}
.demo-js .d-noire .nr-curtain[data-rv] img{clip-path:inset(0 0 100% 0);scale:1.14;transition:clip-path 1.5s var(--cur),scale 2.4s var(--soft)}
.demo-js .d-noire .nr-curtain[data-rv].in img{clip-path:inset(0);scale:1}
.d-noire .nr-duo{position:relative;overflow:hidden;background:var(--paper2)}
.d-noire .nr-duo img{width:100%;height:100%;object-fit:cover}
.d-noire .nr-duo>img{filter:grayscale(1) contrast(1.06)}
.d-noire .nr-duo>span{position:absolute;inset:0;clip-path:inset(100% 0 0 0);transition:clip-path 1.1s var(--cur)}
.d-noire .nr-duo>span img{transition:scale 1.6s var(--soft);scale:1.06}
@media (hover:hover){.d-noire .nr-swap:hover .nr-duo>span,.d-noire .nr-swap:focus-within .nr-duo>span{clip-path:inset(0)}.d-noire .nr-swap:hover .nr-duo>span img{scale:1}}
@media (hover:none){.d-noire .nr-swap.in .nr-duo>span,html:not(.demo-js) .d-noire .nr-duo>span{clip-path:inset(0);transition-delay:.5s}.d-noire .nr-swap.in .nr-duo>span img{scale:1}}
.d-noire .nr-feat{display:grid;gap:clamp(44px,6vw,110px);align-items:start}
@media (min-width:1024px){.d-noire .nr-feat.has-pic{grid-template-columns:minmax(0,.85fr) minmax(0,1fr)}.d-noire .nr-feat-pic{position:sticky;top:48px}}
.d-noire .nr-feat-pic figure{aspect-ratio:4/5}
.d-noire .nr-feat-pic figure img{width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,0) * -5%))}
.d-noire .nr-figcap{display:flex;gap:12px;margin-top:14px;font-size:13px;line-height:1.45;color:var(--grey)}
.d-noire .nr-figcap b{flex:none;font-family:var(--serif);font-weight:400;font-style:italic;color:var(--ink)}
.d-noire .nr-feat-copy{display:grid;gap:22px;align-content:start}
.d-noire .nr-feat-copy .nr-head{margin-bottom:clamp(12px,2vw,28px)}
.d-noire .nr-feat:not(.has-pic) .nr-feat-copy{max-width:980px}
.d-noire .nr-lead{font-family:var(--serif);font-size:clamp(21px,1.75vw,28px);line-height:1.38;letter-spacing:-.006em;color:var(--ink)}
.d-noire .nr-lead::first-letter{float:left;margin:.06em .1em -.1em 0;font-size:4.3em;line-height:.8;font-style:italic}
.d-noire .nr-body{display:grid;gap:18px;color:var(--grey)}
@media (min-width:1280px){.d-noire .nr-feat:not(.has-pic) .nr-body{display:block;columns:2;column-gap:56px}.d-noire .nr-feat:not(.has-pic) .nr-body p{break-inside:avoid;margin-bottom:18px}}
.d-noire .nr-brief{display:grid;margin-top:14px;border-top:1px solid var(--ink)}
.d-noire .nr-brief>p{padding:14px 0 6px;color:var(--grey)}
.d-noire .nr-brief li{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:baseline;padding:13px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.d-noire .nr-brief li i{font-family:var(--serif);font-size:14px;color:var(--grey)}
.d-noire .nr-lb{display:grid;gap:clamp(48px,6vw,96px) clamp(16px,2.4vw,40px);grid-template-columns:minmax(0,1fr)}
@media (min-width:700px){.d-noire .nr-lb{grid-template-columns:repeat(2,minmax(0,1fr))}.d-noire .nr-lb>li:nth-child(2n){margin-top:clamp(60px,10vw,160px)}.d-noire .nr-lb.n1{grid-template-columns:minmax(0,.7fr)}}
@media (min-width:1100px){.d-noire .nr-lb.n3,.d-noire .nr-lb.n5,.d-noire .nr-lb.n6,.d-noire .nr-lb.n9{grid-template-columns:repeat(3,minmax(0,1fr))}.d-noire .nr-lb.n3>li:nth-child(2n),.d-noire .nr-lb.n5>li:nth-child(2n),.d-noire .nr-lb.n6>li:nth-child(2n),.d-noire .nr-lb.n9>li:nth-child(2n){margin-top:0}.d-noire .nr-lb.n3>li:nth-child(3n+2),.d-noire .nr-lb.n5>li:nth-child(3n+2),.d-noire .nr-lb.n6>li:nth-child(3n+2),.d-noire .nr-lb.n9>li:nth-child(3n+2){margin-top:clamp(80px,9vw,150px)}.d-noire .nr-lb.n3>li:nth-child(3n),.d-noire .nr-lb.n5>li:nth-child(3n),.d-noire .nr-lb.n6>li:nth-child(3n),.d-noire .nr-lb.n9>li:nth-child(3n){margin-top:clamp(30px,4vw,64px)}}
@media (max-width:699px){.d-noire .nr-lb>li{width:88%}.d-noire .nr-lb>li:nth-child(2n){justify-self:end}}
.d-noire .nr-lb>li{display:grid;gap:14px;align-content:start}
.d-noire .nr-lb .nr-duo{aspect-ratio:3/4}
.d-noire .nr-lb-top{display:flex;justify-content:space-between;gap:16px;padding-top:6px;color:var(--grey)}
.d-noire .nr-lb h3{font-size:clamp(26px,2.3vw,38px);line-height:1.04}
.d-noire .nr-lb p.nr-d{max-width:44ch;color:var(--grey)}
.d-noire .nr-lb-meta{font-family:var(--serif);font-size:20px;color:var(--ink)}
.d-noire .nr-lb a.nr-link{justify-self:start}
.d-noire .nr-idx{border-top:1px solid var(--ink)}
.d-noire .nr-idx>li{position:relative;display:grid;grid-template-columns:clamp(40px,6vw,96px) minmax(0,1fr);gap:6px 20px;padding:clamp(24px,2.8vw,40px) 0;border-bottom:1px solid var(--line);isolation:isolate}
.d-noire .nr-idx>li::before{content:"";position:absolute;inset:0 calc(-1 * var(--pad));z-index:-1;background:var(--ink);transform:scaleY(0);transform-origin:bottom;transition:transform .8s var(--cur)}
.d-noire .nr-idx>li>*{transition:color .6s var(--cur)}
@media (hover:hover){.d-noire .nr-idx>li:hover::before{transform:none}.d-noire .nr-idx>li:hover>*,.d-noire .nr-idx>li:hover h3,.d-noire .nr-idx>li:hover .nr-n{color:var(--paper)}.d-noire .nr-dark .nr-idx>li:hover>*,.d-noire .nr-dark .nr-idx>li:hover h3,.d-noire .nr-dark .nr-idx>li:hover .nr-n{color:#0b0b0b}}
.d-noire .nr-n{font-family:var(--serif);font-size:clamp(16px,1.3vw,20px);font-style:italic;color:var(--grey)}
.d-noire .nr-idx h3{font-size:clamp(30px,3.6vw,58px);line-height:1}
.d-noire .nr-idx-b{grid-column:2;display:grid;gap:10px}
.d-noire .nr-idx-b p{max-width:58ch;color:var(--grey)}
.d-noire .nr-idx-meta{display:flex;flex-wrap:wrap;gap:6px 22px;color:var(--ink)}
@media (min-width:1024px){.d-noire .nr-idx>li{grid-template-columns:clamp(60px,6vw,96px) minmax(0,1.1fr) minmax(0,1fr);align-items:baseline}.d-noire .nr-idx-b{grid-column:3}}
.d-noire .nr-cat{display:grid;gap:clamp(40px,5vw,90px);align-items:start}
@media (min-width:1024px){.d-noire .nr-cat.has-pic{grid-template-columns:minmax(0,1fr) minmax(0,.48fr)}.d-noire .nr-cat-pic{position:sticky;top:48px;order:2}}
.d-noire .nr-cat-pic figure{aspect-ratio:3/4}
.d-noire .nr-cat-pic img{width:100%;height:100%;object-fit:cover}
@media (max-width:1023px){.d-noire .nr-cat-pic figure{aspect-ratio:16/11}}
.d-noire .nr-tabs{display:flex;flex-wrap:wrap;gap:4px clamp(20px,3vw,44px);margin-bottom:clamp(24px,3vw,40px)}
.d-noire .nr-tabs button{position:relative;display:inline-flex;align-items:baseline;gap:6px;min-height:52px;padding:0;border:0;background:none;font-family:var(--serif);font-size:clamp(24px,2.4vw,38px);line-height:1.1;color:var(--ash);transition:color .5s}
.d-noire .nr-tabs button sup{font-family:var(--sans);font-size:11px;letter-spacing:.06em;font-variant-numeric:tabular-nums}
.d-noire .nr-tabs button::after{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:var(--ink);transform:scaleX(0);transform-origin:right;transition:transform .8s var(--cur)}
.d-noire .nr-tabs button[aria-selected="true"]{font-style:italic;color:var(--ink)}
.d-noire .nr-tabs button[aria-selected="true"]::after{transform:none;transform-origin:left}
.d-noire .nr-tabs button:hover{color:var(--ink)}
.d-noire .nr-looks{border-top:1px solid var(--ink)}
.d-noire .nr-look{position:relative;border-bottom:1px solid var(--line);isolation:isolate}
.d-noire .nr-look::before{content:"";position:absolute;inset:0 -14px;z-index:-1;background:var(--ink);clip-path:inset(0 100% 0 0);transition:clip-path .8s var(--cur)}
.d-noire .nr-look h3{font-size:inherit;line-height:inherit}
.d-noire .nr-look-btn{display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:baseline;gap:4px 16px;width:100%;min-height:72px;padding:22px 0 8px;border:0;background:none;text-align:left;color:var(--ink)}
.d-noire .nr-look-n{font-family:var(--serif);font-size:15px;font-style:italic;color:var(--grey)}
.d-noire .nr-look-t{font-family:var(--serif);font-size:clamp(23px,2.1vw,34px);line-height:1.08;letter-spacing:-.012em}
.d-noire .nr-look-p{font-family:var(--serif);font-size:clamp(18px,1.4vw,22px);font-variant-numeric:lining-nums;white-space:nowrap}
.d-noire .nr-look-x{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:4px 16px;padding:0 0 22px}
.d-noire .nr-look-x>p{grid-column:2;max-width:56ch;font-size:15px;color:var(--grey)}
.d-noire .nr-look-x>span{grid-column:3;align-self:end;display:inline-flex;align-items:center;gap:10px;font-size:10.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--ink);opacity:0;transform:translateX(-8px);transition:opacity .5s,transform .7s var(--cur)}
.d-noire .nr-look-x>span svg{width:20px;height:9px}
.d-noire .nr-tags{display:flex;flex-wrap:wrap;gap:6px;grid-column:2}
.d-noire .nr-tags span{padding:3px 9px;border:1px solid var(--line2);font-size:10.5px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--grey)}
@media (hover:hover){.d-noire .nr-look:hover::before,.d-noire .nr-look:focus-within::before{clip-path:inset(0)}.d-noire .nr-look:hover .nr-look-btn,.d-noire .nr-look:hover .nr-look-x>span,.d-noire .nr-look:focus-within .nr-look-btn,.d-noire .nr-look:focus-within .nr-look-x>span{color:var(--paper)}.d-noire .nr-look:hover .nr-look-n,.d-noire .nr-look:hover .nr-look-x>p,.d-noire .nr-look:focus-within .nr-look-n,.d-noire .nr-look:focus-within .nr-look-x>p{color:#b9b8b3}.d-noire .nr-look:hover .nr-tags span,.d-noire .nr-look:focus-within .nr-tags span{border-color:rgba(243,242,238,.3);color:#b9b8b3}.d-noire .nr-look:hover .nr-look-x>span,.d-noire .nr-look:focus-within .nr-look-x>span{opacity:1;transform:none}}
.d-noire .nr-look-btn:focus-visible{outline:none}
.d-noire .nr-look *{transition:color .5s var(--cur),border-color .5s}
.d-noire .nr-fine{margin-top:28px;max-width:70ch;font-size:13.5px;color:var(--grey)}
.d-noire .nr-fiche{position:fixed;inset:0;z-index:90;display:grid;justify-items:end}
.d-noire .nr-fiche-veil{position:absolute;inset:0;background:rgba(11,11,11,.5);opacity:0;transition:opacity .7s var(--soft)}
.d-noire .nr-fiche.is-open .nr-fiche-veil{opacity:1}
.d-noire .nr-fiche-panel{position:relative;display:grid;grid-template-rows:auto 1fr auto;width:min(100%,560px);height:100%;overflow-y:auto;background:var(--paper);color:var(--text);clip-path:inset(0 0 0 100%);transition:clip-path .9s var(--cur)}
.d-noire .nr-fiche.is-open .nr-fiche-panel{clip-path:inset(0)}
.d-noire .nr-fiche-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px clamp(20px,3vw,40px);border-bottom:1px solid var(--line)}
.d-noire .nr-fiche-bar p{color:var(--grey)}
.d-noire .nr-x{display:grid;place-items:center;width:48px;height:48px;padding:0;border:1px solid var(--line2);border-radius:50%;background:none;transition:background-color .5s,color .5s}
.d-noire .nr-x:hover{background:var(--ink);color:var(--paper)}
.d-noire .nr-x svg{width:16px;height:16px}
.d-noire .nr-fiche-body{display:grid;gap:22px;align-content:start;padding:clamp(28px,5vw,56px) clamp(20px,3vw,40px)}
.d-noire .nr-fiche-no{font-family:var(--serif);font-size:clamp(64px,10vw,120px);font-style:italic;line-height:.8;color:var(--line2)}
.d-noire .nr-fiche-t{font-family:var(--serif);font-size:clamp(34px,4vw,54px);line-height:1;letter-spacing:-.018em;color:var(--ink)}
.d-noire .nr-fiche-d{font-size:17px;color:var(--grey)}
.d-noire .nr-fiche .nr-tags{grid-column:auto;font-size:11.5px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--grey)}
.d-noire .nr-fiche-price{padding-top:18px;border-top:1px solid var(--ink);font-family:var(--serif);font-size:30px;color:var(--ink)}
.d-noire .nr-fiche-foot{display:grid;gap:14px;padding:22px clamp(20px,3vw,40px) 96px;border-top:1px solid var(--line)}
.d-noire .nr-fiche-nav{display:flex;justify-content:space-between;gap:12px}
.d-noire .nr-fiche-nav button{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0;border:0;background:none;font-size:11px;font-weight:600;letter-spacing:.22em;text-transform:uppercase}
.d-noire .nr-fiche-nav button:disabled{opacity:.3;cursor:default}
.d-noire .nr-fiche-nav svg{width:20px;height:9px}
.d-noire .nr-fiche-nav button:first-child svg{transform:scaleX(-1)}
.d-noire .nr-fiche-foot .btn{width:100%}
.d-noire .nr-quote{text-align:left}
.d-noire .nr-quote .nr-wrap{display:grid;gap:clamp(30px,4vw,56px)}
.d-noire .nr-quote h2{max-width:17ch;font-size:clamp(40px,6.6vw,124px);line-height:1;letter-spacing:-.025em}
.d-noire .nr-quote h2.is-long{max-width:26ch;font-size:clamp(32px,4.2vw,72px);line-height:1.06}
.d-noire .nr-quote h2 em{font-style:italic}
.d-noire .nr-quote-note{display:flex;align-items:center;gap:18px;color:var(--grey)}
.d-noire .nr-quote-note::before{content:"";width:56px;height:1px;background:currentColor}
.d-noire .nr-ln{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
.d-noire .nr-ln>span{display:block;transform:translateY(106%);transition:transform 1.4s var(--cur);transition-delay:calc(var(--i,0) * 120ms)}
.d-noire .in .nr-ln>span,.d-noire .nr-ln.in>span,html:not(.demo-js) .d-noire .nr-ln>span{transform:none}
.demo-js .d-noire .nr-quote h2[data-rv]{opacity:1;transform:none}
.d-noire .nr-show{position:relative;display:grid;align-items:end;min-height:min(100svh,940px);overflow:hidden;color:#f3f2ee;background:var(--noir)}
.d-noire .nr-show-media{position:absolute;inset:-6% 0}
.d-noire .nr-show-media img{width:100%;height:100%;object-fit:cover;transform:translateY(calc(var(--p,0) * -4%))}
.d-noire .nr-show::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,11,.12) 30%,rgba(11,11,11,.72));pointer-events:none}
.d-noire .nr-show-l,.d-noire .nr-show-r{position:absolute;top:0;bottom:0;z-index:2;width:50.5%;background:var(--noir);transition:transform 1.6s var(--cur)}
.d-noire .nr-show-l{left:0;transform-origin:left}
.d-noire .nr-show-r{right:0;transform-origin:right}
.d-noire .nr-show.in .nr-show-l,.d-noire .nr-show.in .nr-show-r,html:not(.demo-js) .d-noire .nr-show-l,html:not(.demo-js) .d-noire .nr-show-r{transform:scaleX(0)}
.d-noire .nr-show-in{position:relative;z-index:3;display:grid;gap:22px;justify-items:start;padding-block:clamp(56px,8vw,120px)}
.d-noire .nr-show-in .nr-cap{color:rgba(243,242,238,.8)}
.d-noire .nr-show h2{--ink:#f3f2ee;max-width:15ch;font-size:clamp(46px,7.4vw,132px);line-height:.94;color:#f3f2ee}
.d-noire .nr-show h2 em{font-style:italic}
.d-noire .nr-show p.nr-show-b{max-width:44ch;font-size:clamp(16px,1.2vw,19px);color:rgba(243,242,238,.88)}
.d-noire .nr-show .nr-ghost{color:#f3f2ee;border-color:#f3f2ee}
.d-noire .nr-show .nr-ghost::before{background:#f3f2ee}
.d-noire .nr-show .nr-ghost:hover{color:#0b0b0b}
.d-noire .nr-show>*:not(.nr-show-media):not(.nr-show-l):not(.nr-show-r){opacity:0;transform:translateY(24px);transition:opacity 1s var(--soft) .9s,transform 1.2s var(--soft) .9s}
.d-noire .nr-show.in>.nr-show-in,html:not(.demo-js) .d-noire .nr-show>.nr-show-in{opacity:1!important;transform:none!important}
.demo-js .d-noire .nr-show[data-rv]{opacity:1;transform:none}.d-noire .nr-show:not(.has-pic){min-height:0;background:var(--noir)}
.d-noire .nr-show:not(.has-pic)::after{display:none}
.d-noire .nr-viewer{display:grid;gap:clamp(20px,3vw,48px)}
@media (min-width:1024px){.d-noire .nr-viewer{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:start}.d-noire .nr-stage{position:sticky;top:40px}}
.d-noire .nr-stage{position:relative;aspect-ratio:4/5;max-height:86svh;overflow:hidden;background:var(--paper2)}
.d-noire .nr-stage figure{position:absolute;inset:0;clip-path:inset(0 0 0 100%);transition:clip-path 0s .95s}
.d-noire .nr-stage figure.is-was{z-index:1;clip-path:inset(0);transition:none}
.d-noire .nr-stage figure.is-on{z-index:2;clip-path:inset(0);transition:clip-path .95s var(--cur)}
.d-noire .nr-stage img{width:100%;height:100%;object-fit:cover;scale:1.08;transition:scale 1.8s var(--soft)}
.d-noire .nr-stage figure.is-on img{scale:1}
.d-noire .nr-side{display:grid;gap:22px;align-content:start}
.d-noire .nr-count{display:flex;align-items:baseline;gap:10px;font-family:var(--serif);line-height:.9;color:var(--ink)}
.d-noire .nr-count b{font-size:clamp(64px,7vw,120px);font-weight:400;font-style:italic;font-variant-numeric:lining-nums}
.d-noire .nr-count span{font-size:20px;color:var(--grey)}
.d-noire .nr-cur{min-height:3em;padding-bottom:18px;border-bottom:1px solid var(--line);font-family:var(--serif);font-size:clamp(18px,1.4vw,22px);font-style:italic;line-height:1.35;color:var(--ink)}
.d-noire .nr-plates{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,1vw,16px)}
.d-noire .nr-plates button{display:grid;gap:8px;padding:0;border:0;background:none;text-align:left}
.d-noire .nr-plates .nr-duo{aspect-ratio:3/4}
.d-noire .nr-plates button>span:last-child{font-size:10.5px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--grey);transition:color .4s}
.d-noire .nr-plates button[aria-pressed="true"] .nr-duo>span{clip-path:inset(0)}
.d-noire .nr-plates button[aria-pressed="true"]>span:last-child{color:var(--ink)}
.d-noire .nr-plates button[aria-pressed="true"] .nr-duo{outline:1px solid var(--ink);outline-offset:4px}
@media (max-width:1023px){.d-noire .nr-plates{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);scrollbar-width:none;margin-inline:calc(-1 * var(--pad));padding:6px var(--pad)}.d-noire .nr-plates::-webkit-scrollbar{display:none}.d-noire .nr-plates>li{flex:none;width:clamp(84px,22vw,140px);scroll-snap-align:start}.d-noire .nr-side{order:2}.d-noire .nr-count{display:none}.d-noire .nr-cur{min-height:0;font-size:17px}}
.d-noire .nr-gal-one{aspect-ratio:16/9;max-height:84svh}
.d-noire .nr-gal-one img{width:100%;height:100%;object-fit:cover}
.d-noire .nr-cta{text-align:center}
.d-noire .nr-cta .nr-wrap{display:grid;justify-items:center;gap:clamp(24px,3vw,38px)}
.d-noire .nr-cta .nr-cap{display:flex;align-items:center;gap:16px;color:var(--grey)}
.d-noire .nr-cta .nr-cap::before,.d-noire .nr-cta .nr-cap::after{content:"";width:40px;height:1px;background:currentColor}
.d-noire .nr-cta h2{max-width:16ch;font-size:clamp(44px,7vw,128px);line-height:.94}
.d-noire .nr-cta h2 em{font-style:italic}
.d-noire .nr-cta p.nr-cta-b{max-width:48ch;color:var(--grey)}
.d-noire .nr-rdv{display:grid;gap:clamp(40px,5vw,96px)}
@media (min-width:1024px){.d-noire .nr-rdv{grid-template-columns:minmax(0,.9fr) minmax(0,1fr);align-items:start}}
.d-noire .nr-rdv-copy{display:grid;gap:24px;align-content:start}
.d-noire .nr-rdv-copy .nr-head{margin-bottom:6px}
.d-noire .nr-rdv-copy>p{max-width:48ch;color:var(--grey)}
.d-noire .nr-card{position:relative;padding:clamp(24px,3.6vw,56px);background:var(--white);border-top:2px solid var(--ink);color:var(--text);--ink:#0b0b0b;--grey:#5f5f5c;--line:rgba(11,11,11,.16);--z-ink:#0b0b0b;--z-dim:#5f5f5c;--z-line:rgba(11,11,11,.2);--z-accent:#0b0b0b}
.d-noire .nr-card-h{display:flex;justify-content:space-between;gap:12px;margin-bottom:26px;color:var(--grey)}
.d-noire .nr-card .nr-btn{background:#0b0b0b;color:#efeeeb;border-color:#0b0b0b}
.d-noire .nr-card .nr-btn::before{background:#efeeeb}
.d-noire .nr-card .nr-btn:hover{color:#0b0b0b}
.d-noire .z-field label,.d-noire .z-chipset legend{font-size:10.5px;font-weight:600;letter-spacing:.2em;color:var(--z-dim)}
.d-noire .z-field input,.d-noire .z-field select,.d-noire .z-field textarea{padding:12px 0;border:0;border-bottom:1px solid var(--z-line);background:transparent;font-size:16px;transition:border-color .5s}
.d-noire .z-field select{background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 10px) 54%,calc(100% - 5px) 54%;background-size:5px 5px;background-repeat:no-repeat}
.d-noire .z-field textarea{padding:12px 14px;border:1px solid var(--z-line)}
.d-noire .z-field input:focus,.d-noire .z-field select:focus,.d-noire .z-field textarea:focus{border-color:var(--z-ink);outline:none}
.d-noire .z-field input:focus-visible,.d-noire .z-field select:focus-visible{box-shadow:0 1px 0 var(--z-ink)}
.d-noire .z-field textarea:focus-visible{box-shadow:inset 0 0 0 1px var(--z-ink)}
.d-noire .form-status{border-color:var(--z-ink)}
.d-noire .z-hours{border-top:1px solid var(--z-ink)}
.d-noire .z-hours div{position:relative;align-items:baseline;padding:15px 0;transition:padding .7s var(--cur)}
.d-noire .z-hours dt{font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--z-dim)}
.d-noire .z-hours dd{font-family:var(--serif);font-size:clamp(18px,1.4vw,22px);color:var(--z-ink);font-variant-numeric:lining-nums}
.d-noire .z-hours div.is-today{padding-left:20px}
.d-noire .z-hours div.is-today::before{content:"";position:absolute;left:0;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--z-ink)}
.d-noire .z-hours div.is-today dt{color:var(--z-ink)}
.d-noire .z-reach{gap:6px}
.d-noire .z-reach span{color:var(--z-ink)}
.d-noire .z-reach a{font-family:var(--serif);font-size:22px;background:linear-gradient(currentColor,currentColor) 0 88%/0 1px no-repeat;transition:background-size .7s var(--cur)}
.d-noire .z-reach a:hover{background-size:100% 1px}
.d-noire .z-reach .z-route{font-family:var(--sans);font-size:11.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--z-ink)}
.d-noire .nr-colo{display:grid;gap:clamp(40px,5vw,90px)}
@media (min-width:1024px){.d-noire .nr-colo{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.d-noire .nr-colo-copy{display:grid;gap:24px;align-content:start}
.d-noire .nr-colo-copy .nr-head{margin-bottom:6px}
.d-noire .nr-colo-copy>p{max-width:48ch;color:var(--grey)}
.d-noire .nr-big{padding-top:22px;border-top:1px solid var(--ink)}.d-noire .nr-big .z-reach{gap:10px}.d-noire .nr-big .z-reach span,.d-noire .nr-big .z-reach a:not(.z-route){font-family:var(--serif);font-size:clamp(26px,2.6vw,40px);line-height:1.15;color:var(--ink)}
.d-noire .nr-table-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:12px}
.d-noire .nr-table-h h3{font-size:clamp(26px,2.4vw,36px);font-style:italic}
.d-noire .nr-table-h .nr-now{color:var(--grey)}
.d-noire .nr-qa{counter-reset:nrq;border-top:1px solid var(--ink)}
.d-noire .nr-qa details{border-bottom:1px solid var(--line)}
.d-noire .nr-qa summary{display:grid;grid-template-columns:52px minmax(0,1fr) 20px;align-items:baseline;gap:10px;min-height:44px;padding:clamp(20px,2.2vw,30px) 0;cursor:pointer;list-style:none}
.d-noire .nr-qa summary::-webkit-details-marker{display:none}
.d-noire .nr-qa summary b,.d-noire .nr-qa .nr-a b{font-family:var(--serif);font-size:18px;font-weight:400;font-style:italic;color:var(--grey)}
.d-noire .nr-qa summary span{font-family:var(--serif);font-size:clamp(21px,1.9vw,30px);line-height:1.18;color:var(--ink);transition:transform .7s var(--cur)}
.d-noire .nr-qa summary:hover span{transform:translateX(8px)}
.d-noire .nr-pm{position:relative;align-self:center;width:16px;height:16px}
.d-noire .nr-pm::before,.d-noire .nr-pm::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:var(--ink);transition:transform .7s var(--cur)}
.d-noire .nr-pm::after{transform:rotate(90deg)}
.d-noire .nr-qa details[open] .nr-pm::after{transform:rotate(0)}
.d-noire .nr-a{display:grid;grid-template-columns:52px minmax(0,1fr) 20px;gap:10px;padding:0 0 30px;animation:nr-fade .8s var(--soft)}
.d-noire .nr-a p{max-width:64ch;color:var(--grey)}
@media (min-width:1024px){.d-noire .nr-qa-wrap{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(40px,6vw,110px);align-items:start}.d-noire .nr-qa-wrap .nr-head{position:sticky;top:48px}}
.d-noire .nr-cast{display:grid;gap:clamp(40px,5vw,72px) clamp(16px,2.4vw,36px);grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.d-noire .nr-cast li{display:grid;gap:10px;align-content:start}
.d-noire .nr-cast .nr-duo{aspect-ratio:3/4;margin-bottom:8px}
.d-noire .nr-cast h3{font-size:clamp(24px,2vw,32px)}
.d-noire .nr-cast p{color:var(--grey)}
.d-noire .nr-cast .nr-cap{color:var(--ink)}
.d-noire .nr-cast.no-pics li{padding-top:22px;border-top:1px solid var(--ink)}
.d-noire .nr-notes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));border-top:1px solid var(--ink)}
.d-noire .nr-notes li{display:grid;gap:14px;align-content:start;padding:clamp(26px,3vw,40px) clamp(0px,2vw,32px) clamp(30px,3vw,44px) 0}
.d-noire .nr-notes li>i{font-family:var(--serif);font-size:clamp(34px,3vw,48px);font-style:italic;line-height:1;color:var(--ink)}
.d-noire .nr-notes h3{font-size:clamp(22px,1.8vw,28px)}
.d-noire .nr-notes p{color:var(--grey)}
@media (min-width:900px){.d-noire .nr-notes li+li{padding-left:clamp(20px,2vw,32px);border-left:1px solid var(--line)}}
.d-noire .nr-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:0;counter-reset:nrst}
.d-noire .nr-steps li{position:relative;display:grid;gap:14px;align-content:start;padding:34px clamp(0px,2vw,30px) 10px 0;border-top:1px solid var(--line)}
.d-noire .nr-steps li::before{content:"";position:absolute;left:0;top:-1px;height:1px;width:100%;background:var(--ink);transform:scaleX(0);transform-origin:left;transition:transform 1.4s var(--cur);transition-delay:calc(var(--i,0) * 180ms)}
.d-noire .nr-steps li.in::before,html:not(.demo-js) .d-noire .nr-steps li::before{transform:none}
.d-noire .nr-steps b{font-family:var(--serif);font-size:clamp(70px,7vw,120px);font-weight:400;line-height:.8;letter-spacing:-.04em;color:var(--ink)}
.d-noire .nr-steps h3{font-size:clamp(22px,1.9vw,30px);font-style:italic}
.d-noire .nr-steps p{color:var(--grey)}
.d-noire .z-card{background:transparent;border:0;border-top:1px solid var(--z-ink);padding-left:0;padding-right:0}
.d-noire .z-pack.is-featured{padding-left:clamp(22px,2.4vw,32px);padding-right:clamp(22px,2.4vw,32px);background:var(--noir);color:#dcdbd6;--z-ink:#f3f2ee;--z-dim:#a3a29d;--z-line:rgba(243,242,238,.18);--ink:#f3f2ee;--z-accent:#f3f2ee}
.d-noire .z-pack.is-featured .nr-btn{background:#f3f2ee;color:#0b0b0b}
.d-noire .z-pack h3,.d-noire .z-grid h3,.d-noire .z-channel h3{font-family:var(--serif);font-weight:400}
.d-noire .z-tag{font-weight:600;letter-spacing:.22em}
.d-noire .z-ticks li::before{background:var(--z-ink)}
.d-noire .z-quotes blockquote{border-top-color:var(--z-ink)}
.d-noire .z-quotes blockquote>p{font-style:italic}
.d-noire .z-ico{border-color:var(--z-line);color:var(--z-ink)}
.d-noire .z-ico svg{stroke-width:1.3}
.d-noire .z-channel{border:0;border-top:1px solid var(--z-ink);padding-left:0;padding-right:0;transition:padding .7s var(--cur)}
.d-noire .z-channel:hover{padding-left:10px}

.d-noire .z-ba figcaption{background:#0b0b0b;font-size:11px;letter-spacing:.18em;text-transform:uppercase}
.d-noire .z-cta{background:var(--paper2)}
.d-noire .nr-foot{position:relative;padding:clamp(80px,10vw,150px) 0 130px;background:var(--noir);color:#a3a29d;overflow:hidden}
.d-noire .nr-foot-cta{display:grid;gap:28px;justify-items:start;padding-bottom:clamp(56px,7vw,100px);border-bottom:1px solid rgba(243,242,238,.18)}
.d-noire .nr-foot-cta .nr-cap{color:#a3a29d}
.d-noire .nr-foot-cta h2{--ink:#f3f2ee;max-width:18ch;font-size:clamp(38px,5.2vw,88px);font-style:italic;color:#f3f2ee}
.d-noire .nr-foot-cta h2 em{font-style:normal}
.d-noire .nr-foot-grid{display:grid;gap:40px;padding-top:clamp(44px,5vw,72px);grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
.d-noire .nr-foot-grid h3{margin-bottom:16px;font-family:var(--sans);font-size:10.5px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#a3a29d}
.d-noire .nr-foot-grid a,.d-noire .nr-foot-grid span{display:block;padding:4px 0;line-height:1.5;color:#dcdbd6}
.d-noire .nr-foot-grid a{min-height:36px;font-family:var(--serif);font-size:19px;color:#f3f2ee;transition:transform .7s var(--cur)}
.d-noire .nr-foot-grid a:hover{transform:translateX(6px);font-style:italic}
.d-noire .nr-foot-name{display:block;margin-top:clamp(56px,7vw,110px);font-family:var(--serif);font-size:min(19vw,330px,calc(190vw / var(--n,8)));font-weight:400;line-height:.86;letter-spacing:-.04em;color:#f3f2ee;white-space:nowrap;overflow:hidden;text-overflow:clip}
.d-noire .nr-foot-name span{display:inline-block;padding-bottom:.12em;transform:translateY(calc(var(--p,0) * 10%))}
.d-noire .nr-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:40px;padding-top:22px;border-top:1px solid rgba(243,242,238,.16);font-size:12.5px;color:#8d8c88}
.d-noire .nr-legal a{text-decoration:underline;text-underline-offset:3px}
.d-noire .nr-foot-grid a.nr-top{display:inline-flex;font-family:var(--sans);font-style:normal;transform:none;align-items:center;gap:10px;min-height:44px;margin-top:22px;font-size:10.5px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#f3f2ee}
.d-noire .nr-top svg{width:10px;height:20px}
@media (max-width:640px){.d-noire .nr-cap,.d-noire .nr-burger,.d-noire .nr-tags span,.d-noire .nr-tabs button sup,.d-noire .nr-plates button>span:last-child,.d-noire .nr-look-x>span,.d-noire .nr-link,.d-noire .btn,.d-noire .z-field label,.d-noire .z-chipset legend,.d-noire .z-hours dt,.d-noire .nr-top,.d-noire .nr-fiche-nav button,.d-noire .nr-foot-grid h3{font-size:11.5px}.d-noire .nr-cap{letter-spacing:.18em}}
@keyframes nr-rise{to{transform:none}}
@keyframes nr-fade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes nr-curtain{to{clip-path:inset(0)}}
@keyframes nr-zoom{to{scale:1}}
@media (prefers-reduced-motion:reduce){.d-noire .nr-mast-ch>span,.d-noire .nr-dateline,.d-noire .nr-cover>*,.d-noire .nr-issue{animation:none;transform:none}.d-noire .nr-dip figure{animation:none;clip-path:none}.d-noire .nr-dip img{animation:none;scale:1}.d-noire .nr-ln>span{transform:none}.d-noire .nr-show-l,.d-noire .nr-show-r{display:none}.d-noire .nr-show>.nr-show-in{opacity:1!important;transform:none!important}.d-noire .nr-stage figure{transition:none}.d-noire .nr-duo>span{transition:none}.d-noire .nr-steps li::before{transform:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * The dateline (this month, in the page's language), the masthead fitted to the cover, the
 * rail's reading line and current section, the lookbook viewer and the catalogue fiche (a
 * dialog with the piece's details, deep-linkable by #hash). One animation frame per scroll.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-noire');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,fine=W.matchMedia&&W.matchMedia('(hover: hover) and (pointer: fine)').matches,two=function(n){return (n<10?'0':'')+n};
q('[data-dateline]').forEach(function(el){try{var s=new Intl.DateTimeFormat(el.getAttribute('data-lang')||'nl',{month:'long',year:'numeric'}).format(new Date());el.textContent=s.charAt(0).toUpperCase()+s.slice(1);el.hidden=false}catch(e){}});
function fitMast(){q('[data-mast]').forEach(function(m){var ch=m.querySelector('.nr-mast-ch');if(!ch)return;m.classList.remove('is-wrap');m.style.fontSize='';var fs=parseFloat(W.getComputedStyle(m).fontSize)||60,w=m.clientWidth,sw=ch.getBoundingClientRect().width;if(!w||!sw)return;var min=W.innerWidth<700?38:56,mx=Math.min(W.innerWidth*(W.innerWidth<700?.3:.24),360),t=Math.min(mx,fs*w/sw*.985);if(t<min){m.classList.add('is-wrap');t=min}m.style.fontSize=t.toFixed(1)+'px'})}
fitMast();W.addEventListener('load',fitMast);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fitMast);var rt=0;W.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fitMast,120)});
var bar=root.querySelector('.nr-prog b'),spy=q('[data-spy]'),ids=[];spy.forEach(function(a){var id=a.getAttribute('data-spy');if(ids.indexOf(id)<0)ids.push(id)});var secs=ids.map(function(id){return d.getElementById(id)}).filter(Boolean),raf=0,curId=null;
function frame(){raf=0;var vh=W.innerHeight,max=d.documentElement.scrollHeight-vh;if(bar)bar.style.setProperty('--sp',max>0?Math.min(1,W.scrollY/max).toFixed(4):'0');var id=null;secs.forEach(function(s){if(s.getBoundingClientRect().top<vh*.4)id=s.id});if(id!==curId){curId=id;spy.forEach(function(a){if(a.getAttribute('data-spy')===id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}}
function req(){if(!raf)raf=requestAnimationFrame(frame)}frame();W.addEventListener('scroll',req,{passive:true});W.addEventListener('resize',req);
q('[data-viewer]').forEach(function(v){var figs=q('.nr-stage figure',v),bs=q('.nr-plates button',v),num=v.querySelector('[data-cur]'),cap=v.querySelector('.nr-cur'),cur=0,tm=0;
function show(k){if(k===cur||!figs[k])return;clearTimeout(tm);figs.forEach(function(f){f.classList.remove('is-was')});figs[cur].classList.remove('is-on');figs[cur].classList.add('is-was');figs[k].classList.add('is-on');var img=figs[k].querySelector('img');if(img&&img.loading==='lazy')img.loading='eager';bs.forEach(function(b,j){b.setAttribute('aria-pressed',j===k?'true':'false')});if(num)num.textContent=two(k+1);if(cap)cap.textContent=bs[k].getAttribute('data-cap')||'';var was=cur;cur=k;tm=setTimeout(function(){figs[was].classList.remove('is-was')},reduce?0:1000)}
bs.forEach(function(b,k){b.addEventListener('click',function(){show(k)});if(fine)b.addEventListener('mouseenter',function(){show(k)});b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!n)return;e.preventDefault();var o=(k+n+bs.length)%bs.length;bs[o].focus();show(o)})})});
q('[data-fiche]').forEach(function(f){var sec=f.closest('section'),panel=f.querySelector('.nr-fiche-panel'),looks=q('[data-look]',sec),last=null,cur=null,open=false,prev=f.querySelector('[data-prev]'),next=f.querySelector('[data-next]');
function fill(li){var g=function(k){var x=li.querySelector('[data-v="'+k+'"]');return x?x.textContent:''};q('[data-f]',f).forEach(function(o){var k=o.getAttribute('data-f'),v=k==='cat'?(li.getAttribute('data-cat')||''):k==='no'?(li.getAttribute('data-no')||''):g(k);o.textContent=v;o.hidden=!v});cur=li;var sib=q('[data-look]',li.parentNode),k=sib.indexOf(li);if(prev)prev.disabled=k<=0;if(next)next.disabled=k>=sib.length-1}
function show(li,push){fill(li);if(!open){last=d.activeElement;f.hidden=false;void f.offsetWidth;f.classList.add('is-open');d.documentElement.style.overflow='hidden';open=true;var x=f.querySelector('.nr-x');if(x)x.focus()}if(push&&W.history&&history.replaceState)history.replaceState(null,'','#'+li.id)}
function hide(){if(!open)return;open=false;f.classList.remove('is-open');d.documentElement.style.overflow='';setTimeout(function(){if(!open)f.hidden=true},reduce?0:900);if(W.history&&history.replaceState)history.replaceState(null,'',location.pathname+location.search);if(last&&last.focus)last.focus({preventScroll:true})}
looks.forEach(function(li){var b=li.querySelector('.nr-look-btn');if(b)b.addEventListener('click',function(){show(li,true)})});
q('[data-close]',f).forEach(function(x){x.addEventListener('click',hide)});
function step(n){if(!cur)return;var sib=q('[data-look]',cur.parentNode),k=sib.indexOf(cur)+n;if(sib[k])show(sib[k],true)}
if(prev)prev.addEventListener('click',function(){step(-1)});if(next)next.addEventListener('click',function(){step(1)});
d.addEventListener('keydown',function(e){if(!open)return;if(e.key==='Escape'){e.preventDefault();hide();return}if(e.key==='Tab'){var fo=q('button:not([disabled]),a[href]',panel);if(!fo.length)return;var a=fo[0],z=fo[fo.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
function fromHash(){var h=decodeURIComponent((location.hash||'').slice(1));if(!h)return;var li=d.getElementById(h);if(!li||looks.indexOf(li)<0)return;var p=li.closest('[role=tabpanel]');if(p){var t=d.querySelector('[aria-controls="'+p.id+'"]');if(t)t.click()}show(li,false)}
fromHash();W.addEventListener('hashchange',fromHash)});
})();`;

const WORDS: Record<string, { issue: string; look: string; fig: string; plate: string; q: string; a: string; index: string; brief: string; details: string; prev: string; next: string; top: string }> = {
  nl: { issue: "In dit nummer", look: "Look", fig: "Fig.", plate: "Pl.", q: "V.", a: "A.", index: "Inhoud", brief: "In het kort", details: "Details", prev: "Vorige", next: "Volgende", top: "Naar boven" },
  en: { issue: "In this issue", look: "Look", fig: "Fig.", plate: "Pl.", q: "Q.", a: "A.", index: "Contents", brief: "In brief", details: "Details", prev: "Previous", next: "Next", top: "Back to top" },
  de: { issue: "In dieser Ausgabe", look: "Look", fig: "Abb.", plate: "Taf.", q: "F.", a: "A.", index: "Inhalt", brief: "Kurz gesagt", details: "Details", prev: "Zurück", next: "Weiter", top: "Nach oben" },
  fr: { issue: "Dans ce numéro", look: "Look", fig: "Fig.", plate: "Pl.", q: "Q.", a: "R.", index: "Sommaire", brief: "En bref", details: "Détails", prev: "Précédent", next: "Suivant", top: "Haut de page" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;
const two = (n: number) => String(n).padStart(2, "0");
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];

const Arrow = () => (
  <svg viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <path d="M0 5h21M16 .5 21 5l-5 4.5" />
  </svg>
);
const Cross = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    <path d="M1 1l14 14M15 1 1 15" />
  </svg>
);

/** Where "ask about this" may point: the booking or contact section, when the page has one. */
const askHref = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact");
  return s ? `#${s.id}` : null;
};
const askLabel = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking");
  if (c.spec.hero.primaryCta.href === askHref(c)) return c.spec.hero.primaryCta.label;
  return s && s.type === "booking" ? c.t.submit[s.kind] : c.t.contact;
};

/** Navigation labels: the section's own title when it is short enough, otherwise its kind. */
const navOf = (c: Ctx) =>
  c.nav.map((n) => {
    const t = c.spec.sections.find((x) => x.id === n.id)?.title.replace(/\*/g, "");
    return { id: n.id, label: t && t.length <= 15 ? t : n.label };
  });

/** A headline as lines that rise out of a mask, split at word boundaries. */
function Lines({ text, parts }: { text: string; parts: number }) {
  const words = text.split(/\s+/).filter(Boolean);
  const per = Math.ceil(words.length / parts);
  const rows: string[] = [];
  for (let k = 0; k < words.length; k += per) rows.push(words.slice(k, k + per).join(" "));
  // Marked phrases may cross a line break: close and reopen them per line.
  let open = false;
  return (
    <>
      {rows.map((r, n) => {
        const src = (open ? "*" : "") + r;
        const count = (src.match(/\*/g) ?? []).length;
        const fixed = count % 2 ? `${src}*` : src;
        open = count % 2 === 1;
        return (
          <span key={n} className="nr-ln" style={i(n)}>
            <span>{em(fixed)}</span>
          </span>
        );
      })}
    </>
  );
}

/**
 * Bodoni Moda leaves a few capital–lowercase pairs unkerned ("W e"): at masthead scale the gap
 * shows. The open pairs get a little negative space after the capital.
 */
const KERN: Record<string, number> = { W: -0.1, V: -0.09, Y: -0.08, T: -0.07, F: -0.05, P: -0.04 };
function Kern({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let run = "";
  const chars = Array.from(text);
  chars.forEach((ch, k) => {
    const next = chars[k + 1];
    if (KERN[ch] !== undefined && next && /[a-zàâäéèêëïîôöûüç]/.test(next)) {
      if (run) out.push(run);
      run = "";
      out.push(
        <span key={k} style={{ marginRight: `${KERN[ch]}em` }}>
          {ch}
        </span>,
      );
    } else run += ch;
  });
  if (run) out.push(run);
  return <>{out}</>;
}

function Head({ kicker, title, intro, id, wide, c }: HeadProps & { wide?: boolean; c: Ctx }) {
  return (
    <header className={`nr-head${wide ? " is-wide" : ""}`}>
      <p className="nr-run nr-cap" data-rv>
        {kicker ? <span>{kicker}</span> : null}
        <i>{c.name}</i>
      </p>
      <h2 id={id} className={long(title)} data-rv>
        <span className="nr-h">{em(title)}</span>
      </h2>
      {intro ? (
        <p className="nr-stand" data-rv>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** A photograph in black and white whose colour wipes in on hover (or once it is seen, on touch). */
function Duo({ p, sizes }: { p: Photo; sizes: string }) {
  return (
    <div className="nr-duo">
      <Pic p={p} sizes={sizes} />
      <span aria-hidden="true">
        <Pic p={p} sizes={sizes} />
      </span>
    </div>
  );
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const w = words(c);
  const cta = c.spec.hero.primaryCta;
  const nav = navOf(c);
  const p = c.photo(c.spec.hero.image);
  const open = b.openingHours?.find((l) => !/gesloten|closed|ferm[ée]|geschlossen/i.test(l));
  return (
    <>
      <header className="nr-rail hdr">
        <button type="button" className="nr-burger menu-btn" aria-expanded="false" aria-controls="nr-index">
          <i aria-hidden="true" />
          <span data-label data-open={c.t.menu} data-close={c.t.close}>
            {c.t.menu}
          </span>
        </button>
        <a href="#top" className="nr-brand" aria-label={c.name}>
          <span className="nr-mono" aria-hidden="true">
            <Initial c={c} />
          </span>
          <span className="nr-word">
            <Kern text={c.name} />
          </span>
        </a>
        <nav className="nr-rail-nav" aria-label={c.t.menu} data-nav>
          {nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} data-spy={n.id}>
              <i>{two(k + 1)}</i>
              <span>{n.label}</span>
            </a>
          ))}
        </nav>
        <span className="nr-prog" aria-hidden="true">
          <b />
        </span>
      </header>
      <div id="nr-index" className="nr-sheet" inert>
        <div className="nr-sheet-in">
          <p className="nr-sheet-top nr-cap">
            <span>{w.index}</span>
            <span>{b.city ?? c.name}</span>
          </p>
          <nav className="nr-sheet-nav" aria-label={c.t.menu} data-nav>
            {nav.map((n, k) => (
              <a key={n.id} href={`#${n.id}`} style={i(k)} data-spy={n.id}>
                <i>{two(k + 1)}</i>
                <span>
                  <b>{n.label}</b>
                </span>
              </a>
            ))}
          </nav>
          <div className="nr-sheet-side">
            {p ? (
              <figure className="nr-sheet-pic">
                <Pic p={p} sizes="(min-width: 1024px) 26vw, 1px" />
              </figure>
            ) : null}
            <dl>
              {b.address || b.city ? (
                <div>
                  <dt className="nr-cap">{c.t.address}</dt>
                  <dd>{b.address ?? b.city}</dd>
                </div>
              ) : null}
              {open ? (
                <div>
                  <dt className="nr-cap">
                    {c.t.hours} <NowBadge c={c} className="nr-now" />
                  </dt>
                  <dd>{open}</dd>
                </div>
              ) : null}
              {b.phone ? (
                <div>
                  <dt className="nr-cap">{c.t.phone}</dt>
                  <dd>
                    <a href={tel(b.phone)}>{b.phone}</a>
                  </dd>
                </div>
              ) : null}
            </dl>
            <a href={cta.href} className="btn nr-btn">
              {cta.label} <Arrow />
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
  const a = c.photo(hero.image);
  const bPic = a ? c.spare() : null;
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 56 ? "is-s" : plain.length > 30 ? "is-m" : undefined;
  const nav = navOf(c);
  const facts = a ? [] : heroFacts(c);
  const letters = Array.from(c.name);
  const cover = (
    <div className="nr-cover">
      <p className="nr-cap" style={i(0)}>
        {hero.eyebrow}
      </p>
      <h1 className={size} style={i(1)}>
        {em(hero.headline)}
      </h1>
      <p className="nr-lede" style={i(2)}>
        {hero.subheadline}
      </p>
      <div className="nr-ctas" style={i(3)}>
        <Btn c={c} href={hero.primaryCta.href}>
          {hero.primaryCta.label} <Arrow />
        </Btn>
        {hero.secondaryCta ? (
          <a href={hero.secondaryCta.href} className="nr-link" {...(/^https?:/.test(hero.secondaryCta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {hero.secondaryCta.label}
          </a>
        ) : null}
      </div>
    </div>
  );
  const issue = nav.length || facts.length ? (
    <div className="nr-issue">
      {nav.length ? <p className="nr-cap">{w.issue}</p> : null}
      <ol>
        {nav.map((n, k) => (
          <li key={n.id}>
            <a href={`#${n.id}`}>
              <i>{two(k + 1)}</i>
              {n.label}
            </a>
          </li>
        ))}
      </ol>
      {facts.length ? (
        <dl className="nr-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="nr-cap">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  ) : null;
  return (
    <section className={`nr-hero ${a ? (bPic ? "is-two" : "is-one") : "is-type"}`}>
      <p className="nr-dateline nr-cap">
        <span>{b.city ?? c.name}</span>
        <span data-dateline data-lang={c.spec.meta.lang} hidden />
        <span>
          <NowBadge c={c} className="nr-now" />
        </span>
      </p>
      <p className="nr-mast" data-mast style={{ ["--n" as string]: Math.max(4, letters.length) }}>
        <span className="nr-sr">{c.name}</span>
        <span className="nr-mast-ch" aria-hidden="true">
          {c.name.split(/(\s+)/).filter(Boolean).map((part, k) => (
            <span key={k} style={i(k * 3)}>
              <Kern text={part} />
            </span>
          ))}
        </span>
      </p>
      {a ? (
        <div className="nr-dip">
          <figure className="nr-a">
            <Pic p={a} eager sizes={bPic ? "(min-width: 1024px) 54vw, 100vw" : "(min-width: 1024px) 92vw, 100vw"} />
          </figure>
          {bPic ? (
            <figure className="nr-b">
              <Pic p={bPic} eager sizes="(min-width: 1024px) 38vw, 40vw" />
            </figure>
          ) : null}
          {cover}
          {issue}
        </div>
      ) : (
        <div className="nr-type">
          {cover}
          {issue}
        </div>
      )}
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const w = words(c);
  const line = b.tagline && b.tagline !== c.spec.hero.eyebrow ? b.tagline : c.spec.hero.headline;
  return (
    <footer className="nr-foot nr-dark">
      <div className="nr-wrap">
        <div className="nr-foot-cta">
          <p className="nr-cap" data-rv>
            {c.spec.hero.eyebrow}
          </p>
          <h2 className={long(line)} data-rv>
            {em(line)}
          </h2>
          <p data-rv>
            <a href={cta.href} className="btn nr-btn">
              {cta.label} <Arrow />
            </a>
          </p>
        </div>
        <div className="nr-foot-grid">
          {navOf(c).length ? (
            <div>
              <h3>{w.index}</h3>
              {navOf(c).map((n) => (
                <a key={n.id} href={`#${n.id}`}>
                  {n.label}
                </a>
              ))}
            </div>
          ) : null}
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
            {!b.address && !b.city && !b.phone && !b.email ? <a href={cta.href}>{cta.label}</a> : null}
          </div>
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
              <a href="#top" className="nr-top">
                <svg viewBox="0 0 10 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                  <path d="M5 20V1M.5 5.5 5 1l4.5 4.5" />
                </svg>
                {w.top}
              </a>
            </div>
          ) : null}
        </div>
        <p className="nr-foot-name" aria-hidden="true" data-px style={{ ["--n" as string]: Math.max(6, c.name.length) }}>
          <span>
            <Kern text={c.name} />
          </span>
        </p>
        <Legal c={c} className="nr-legal" />
      </div>
    </footer>
  );
}

export const noire: Family = {
  key: "noire",
  root: "d-noire",
  fonts: ["Bodoni Moda", "Inter Tight"],
  themeColor: "#efeeeb",
  accent: "#0b0b0b",
  onAccent: "#efeeeb",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "nr-wrap", eyebrow: "nr-cap", btn: "nr-btn", btnAlt: "nr-ghost", btnText: "nr-link" },
  Header,
  Hero,
  Footer,
  Head: (p, c) => <Head {...p} c={c} />,
  sections: {
    about: (s, c) => {
      const p = c.photo(s.image);
      const w = words(c);
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="nr-sec nr-white" id={s.id}>
          <div className={`nr-wrap nr-feat${p ? " has-pic" : ""}`}>
            {p ? (
              <div className="nr-feat-pic">
                <figure className="nr-curtain" data-rv data-px>
                  <Pic p={p} sizes="(min-width: 1024px) 40vw, 100vw" />
                </figure>
                <p className="nr-figcap">
                  <b>{w.fig} 1</b>
                  <span>{p.alt}</span>
                </p>
              </div>
            ) : null}
            <div className="nr-feat-copy">
              <Head c={c} kicker={c.t.kick.about} title={s.title} />
              <p className="nr-lead" data-rv>
                {first}
              </p>
              {rest.length ? (
                <div className="nr-body" data-rv>
                  {rest.map((x, n) => (
                    <p key={n}>{x}</p>
                  ))}
                </div>
              ) : null}
              {s.highlights.length ? (
                <div className="nr-brief" data-rv>
                  <p className="nr-cap">{w.brief}</p>
                  <ul>
                    {s.highlights.map((h, n) => (
                      <li key={h}>
                        <i>{ROMAN[n]}.</i>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    services: (s, c) => {
      const w = words(c);
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const all = pics.every(Boolean);
      const ask = askHref(c);
      if (all)
        return (
          <section className="nr-sec" id={s.id}>
            <div className="nr-wrap">
              <Head c={c} kicker={c.t.kick.services} title={s.title} intro={s.intro} wide />
              <ol className={`nr-lb n${s.items.length}`}>
                {s.items.map((it, n) => (
                  <li key={n} className="nr-swap" data-rv style={i(n % 3)}>
                    <Duo p={pics[n]!} sizes="(min-width: 1100px) 30vw, (min-width: 700px) 46vw, 88vw" />
                    <p className="nr-lb-top nr-cap">
                      <span>
                        {w.look} {two(n + 1)}
                      </span>
                      {it.duration ? <span>{it.duration}</span> : null}
                    </p>
                    <h3>{it.title}</h3>
                    <p className="nr-d">{it.description}</p>
                    {it.price ? <p className="nr-lb-meta">{it.price}</p> : null}
                    {ask ? (
                      <a href={ask} className="nr-link">
                        {askLabel(c)} <Arrow />
                      </a>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      return (
        <section className="nr-sec" id={s.id}>
          <div className="nr-wrap">
            <Head c={c} kicker={c.t.kick.services} title={s.title} intro={s.intro} wide />
            <ol className="nr-idx">
              {s.items.map((it, n) => (
                <li key={n} data-rv style={i(n % 4)}>
                  <span className="nr-n">{two(n + 1)}</span>
                  <h3>{it.title}</h3>
                  <div className="nr-idx-b">
                    <p>{it.description}</p>
                    {it.price || it.duration ? <p className="nr-idx-meta nr-cap">{[it.duration, it.price].filter(Boolean).join(" · ")}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    },
    menu: (s, c) => {
      const w = words(c);
      const cats = s.categories.filter((cat) => cat.items.length > 0);
      const tabs = cats.length > 1;
      const p = cats.length ? c.spare() : null;
      const ask = askHref(c);
      const total = cats.reduce((n, cat) => n + cat.items.length, 0);
      const list = (cat: (typeof cats)[number], n: number) => (
        <ol className="nr-looks">
          {cat.items.map((d, m) => (
            <li key={m} id={`${s.id}-${n + 1}-${m + 1}`} className="nr-look" data-look data-cat={cat.name} data-no={two(m + 1)}>
              <h3>
                <button type="button" className="nr-look-btn" aria-haspopup="dialog" aria-controls={`${s.id}-fiche`}>
                  <span className="nr-look-n">{two(m + 1)}</span>
                  <span className="nr-look-t" data-v="name">
                    {d.name}
                  </span>
                  {d.price ? (
                    <span className="nr-look-p" data-v="price">
                      {d.price}
                    </span>
                  ) : (
                    <span />
                  )}
                </button>
              </h3>
              <div className="nr-look-x">
                {d.description ? <p data-v="desc">{d.description}</p> : <p />}
                <span aria-hidden="true">
                  {w.details} <Arrow />
                </span>
                {d.tags?.length ? (
                  <p className="nr-tags" data-v="tags">
                    {d.tags.map((t, k) => (
                      <span key={k}>{k ? ` · ${t}` : t}</span>
                    ))}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      );
      return (
        <section className="nr-sec" id={s.id}>
          <div className="nr-wrap">
            <Head c={c} kicker={tabs ? `${c.t.kick.menu} · ${two(total)}` : cats[0]?.name ?? c.t.kick.menu} title={s.title} intro={s.intro} wide />
            {cats.length ? (
              <div className={`nr-cat${p ? " has-pic" : ""}`}>
                {p ? (
                  <div className="nr-cat-pic">
                    <figure className="nr-curtain" data-rv>
                      <Pic p={p} sizes="(min-width: 1024px) 28vw, 100vw" />
                    </figure>
                    <p className="nr-figcap">
                      <b>{w.fig}</b>
                      <span>{p.alt}</span>
                    </p>
                  </div>
                ) : null}
                <div>
                  {tabs ? (
                    <>
                      <div className="nr-tabs" role="tablist" aria-label={s.title.replace(/\*/g, "")}>
                        {cats.map((cat, n) => (
                          <button key={n} type="button" role="tab" id={`${s.id}-t${n}`} aria-selected={n === 0} aria-controls={`${s.id}-p${n}`} tabIndex={n === 0 ? 0 : -1}>
                            {cat.name}
                            <sup>{two(cat.items.length)}</sup>
                          </button>
                        ))}
                      </div>
                      {cats.map((cat, n) => (
                        <div key={n} id={`${s.id}-p${n}`} role="tabpanel" aria-labelledby={`${s.id}-t${n}`} hidden={n !== 0}>
                          {list(cat, n)}
                        </div>
                      ))}
                    </>
                  ) : (
                    list(cats[0], 0)
                  )}
                  {s.note ? (
                    <p className="nr-fine" data-rv>
                      {s.note}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
          {cats.length ? (
            <div className="nr-fiche" id={`${s.id}-fiche`} role="dialog" aria-modal="true" aria-labelledby={`${s.id}-fiche-t`} data-fiche hidden>
              <div className="nr-fiche-veil" data-close />
              <div className="nr-fiche-panel">
                <div className="nr-fiche-bar">
                  <p className="nr-cap" data-f="cat" />
                  <button type="button" className="nr-x" data-close aria-label={c.t.close}>
                    <Cross />
                  </button>
                </div>
                <div className="nr-fiche-body">
                  <p className="nr-fiche-no" data-f="no" aria-hidden="true" />
                  <p className="nr-fiche-t" id={`${s.id}-fiche-t`} data-f="name" />
                  <p className="nr-fiche-d" data-f="desc" />
                  <p className="nr-tags" data-f="tags" />
                  <p className="nr-fiche-price" data-f="price" />
                </div>
                <div className="nr-fiche-foot">
                  <div className="nr-fiche-nav">
                    <button type="button" data-prev>
                      <Arrow /> {w.prev}
                    </button>
                    <button type="button" data-next>
                      {w.next} <Arrow />
                    </button>
                  </div>
                  {ask ? (
                    <a href={ask} className="btn nr-btn" data-close>
                      {askLabel(c)} <Arrow />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </section>
      );
    },
    gallery: (s, c) => {
      const w = words(c);
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      if (pics.length === 1)
        return (
          <section className="nr-sec" id={s.id}>
            <div className="nr-wrap">
              <Head c={c} kicker={c.t.kick.gallery} title={s.title} />
              <figure className="nr-curtain nr-gal-one" data-rv>
                <Pic p={pics[0]} sizes="100vw" />
              </figure>
              <p className="nr-figcap">
                <b>{w.plate} 01</b>
                <span>{pics[0].alt}</span>
              </p>
            </div>
          </section>
        );
      return (
        <section className="nr-sec" id={s.id}>
          <div className="nr-wrap">
            <Head c={c} kicker={`${c.t.kick.gallery} · ${two(pics.length)}`} title={s.title} />
            <div className="nr-viewer" data-viewer>
              <div className="nr-stage nr-curtain" data-rv>
                {pics.map((p, n) => (
                  <figure key={n} className={n === 0 ? "is-on" : undefined}>
                    <Pic p={p} sizes="(min-width: 1024px) 50vw, 100vw" />
                  </figure>
                ))}
              </div>
              <div className="nr-side">
                <p className="nr-count" aria-hidden="true">
                  <b data-cur>01</b>
                  <span>/ {two(pics.length)}</span>
                </p>
                <p className="nr-cur" aria-live="polite">
                  {pics[0].alt}
                </p>
                <ul className="nr-plates">
                  {pics.map((p, n) => (
                    <li key={n}>
                      <button type="button" className="nr-swap" aria-pressed={n === 0} data-cap={p.alt} aria-label={`${w.plate} ${two(n + 1)}: ${p.alt}`}>
                        <Duo p={p} sizes="(min-width: 1024px) 12vw, 22vw" />
                        <span aria-hidden="true">
                          {w.plate} {two(n + 1)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      );
    },
    statement: (s) => {
      const plain = s.title.replace(/\*/g, "");
      return (
        <section className="nr-sec nr-dark nr-quote" id={s.id}>
          <div className="nr-wrap">
            <h2 className={plain.length > 90 ? "is-long" : undefined} data-rv>
              <Lines text={s.title} parts={plain.length > 120 ? 5 : plain.length > 60 ? 4 : 3} />
            </h2>
            {s.note ? (
              <p className="nr-quote-note nr-cap" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`nr-show${p ? " has-pic" : ""}`} id={s.id} data-rv>
          {p ? (
            <>
              <div className="nr-show-media" data-px>
                <Pic p={p} sizes="100vw" />
              </div>
              <span className="nr-show-l" aria-hidden="true" />
              <span className="nr-show-r" aria-hidden="true" />
            </>
          ) : null}
          <div className="nr-wrap nr-show-in">
            <p className="nr-cap">{c.t.kick.showcase}</p>
            <h2>{em(s.title)}</h2>
            {s.body ? <p className="nr-show-b">{s.body}</p> : null}
            {s.cta ? (
              <Btn c={c} href={s.cta.href} variant="alt">
                {s.cta.label} <Arrow />
              </Btn>
            ) : null}
          </div>
        </section>
      );
    },
    cta: (s, c) => (
      <section className="nr-sec nr-alt nr-cta" id={s.id}>
        <div className="nr-wrap">
          <p className="nr-cap" data-rv>
            {c.name}
          </p>
          <h2 className={long(s.title)} data-rv>
            {em(s.title)}
          </h2>
          {s.body ? (
            <p className="nr-cta-b" data-rv>
              {s.body}
            </p>
          ) : null}
          <p data-rv>
            <Btn c={c} href={s.cta.href}>
              {s.cta.label} <Arrow />
            </Btn>
          </p>
        </div>
      </section>
    ),
    booking: (s, c) => (
      <section className="nr-sec nr-alt" id={s.id}>
        <div className="nr-wrap nr-rdv">
          <div className="nr-rdv-copy">
            <Head c={c} kicker={c.t.kick.booking} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            {c.spec.sections.some((x) => x.type === "hours") ? null : <Hours c={c} />}
            <Reach c={c} />
          </div>
          <div className="nr-card" data-rv>
            <p className="nr-card-h nr-cap">
              <span>{c.t.submit[s.kind]}</span>
              <NowBadge c={c} className="nr-now" />
            </p>
            <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />
          </div>
        </div>
      </section>
    ),
    contact: (s, c) => {
      const b = c.spec.business;
      const hoursHere = !c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") && Boolean(b.openingHours?.length);
      const side = s.showForm || hoursHere || !(b.address || b.phone || b.email);
      return (
      <section className="nr-sec nr-white" id={s.id}>
        <div className="nr-wrap nr-colo">
          <div className="nr-colo-copy">
            <Head c={c} kicker={c.t.kick.contact} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            {side ? <Reach c={c} /> : null}
          </div>
          {!side ? (
            <div className="nr-big" data-rv>
              <Reach c={c} />
            </div>
          ) : s.showForm ? (
            <div className="nr-card" data-rv>
              <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
            </div>
          ) : hoursHere ? (
            <div data-rv>
              <div className="nr-table-h">
                <h3>{c.t.hours}</h3>
                <NowBadge c={c} className="nr-now nr-cap" />
              </div>
              <Hours c={c} />
            </div>
          ) : null}
        </div>
      </section>
    );
    },
    hours: (s, c) => (
      <section className="nr-sec nr-white" id={s.id}>
        <div className="nr-wrap nr-colo">
          <div className="nr-colo-copy">
            <Head c={c} kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <Reach c={c} />
          </div>
          <div data-rv>
            <div className="nr-table-h">
              <h3>{c.t.hours}</h3>
              <NowBadge c={c} className="nr-now nr-cap" />
            </div>
            {c.spec.business.openingHours?.length ? <Hours c={c} /> : <p className="z-note">{c.t.hoursTbc}</p>}
          </div>
        </div>
      </section>
    ),
    faq: (s, c) => {
      const w = words(c);
      return (
        <section className="nr-sec" id={s.id}>
          <div className="nr-wrap nr-qa-wrap">
            <Head c={c} kicker={c.t.kick.faq} title={s.title} />
            <div className="nr-qa" data-acc>
              {s.items.map((it, n) => (
                <details key={n} data-rv style={i(n % 4)}>
                  <summary>
                    <b>{w.q}</b>
                    <span>{it.q}</span>
                    <i className="nr-pm" aria-hidden="true" />
                  </summary>
                  <div className="nr-a">
                    <b>{w.a}</b>
                    <p>{it.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      );
    },
    team: (s, c) => {
      const pics = s.members.map((m) => c.photo(m.image));
      const any = pics.some(Boolean);
      return (
        <section className="nr-sec" id={s.id}>
          <div className="nr-wrap">
            <Head c={c} kicker={c.t.kick.team} title={s.title} intro={s.intro} wide />
            <ul className={`nr-cast${any ? "" : " no-pics"}`}>
              {s.members.map((m, n) => (
                <li key={n} className="nr-swap" data-rv style={i(n % 3)}>
                  {pics[n] ? <Duo p={pics[n]!} sizes="(min-width: 900px) 30vw, 90vw" /> : null}
                  <p className="nr-cap">{m.role}</p>
                  <h3>{m.name}</h3>
                  {m.bio ? <p>{m.bio}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    },
    features: (s, c) => (
      <section className="nr-sec nr-white" id={s.id}>
        <div className="nr-wrap">
          <Head c={c} kicker={c.t.kick.features} title={s.title} intro={s.intro} wide />
          <ol className="nr-notes">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <i aria-hidden="true">{ROMAN[n]}.</i>
                <h3>{it.title}</h3>
                <p>{it.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    process: (s, c) => (
      <section className="nr-sec" id={s.id}>
        <div className="nr-wrap">
          <Head c={c} kicker={c.t.kick.process} title={s.title} intro={s.intro} wide />
          <ol className="nr-steps">
            {s.steps.map((st, n) => (
              <li key={n} data-rv style={i(n)}>
                <b aria-hidden="true">{n + 1}</b>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
  },
};

