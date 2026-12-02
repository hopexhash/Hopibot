import type { ReactNode } from "react";
import { Btn, DemoForm, em, Emblem, heroFacts, Hours, i, Legal, long, Pic, Reach, splitLines, tel, css, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Maison Élan: an original template for luxury interior design and architecture studios.
 * Quiet, architectural and editorial: ivory, warm sand and charcoal; a towering display serif
 * (Gilda Display) over a light grotesk (Hanken Grotesk); hairlines and numbered sections like a
 * drawing set. The chrome is almost silent: a wordmark and a "Menu" control that opens a
 * full-screen index of large numbered links, each with its own photograph. The hero is one
 * full-screen photograph with the headline set across it. Photographs never just appear: they
 * are unveiled through clip-path reveals and drift slightly as the page scrolls. Signatures: a
 * portfolio as an asymmetric editorial grid with captions (room — material) that opens into a
 * deep-linkable full-screen viewer, disciplines whose photograph follows the cursor, a statement
 * that writes itself word by word as it is scrolled, a showcase photograph that opens to full
 * bleed, and an intake with a room picker that fills the form.
 */

const CSS = `
.d-elan{--iv:#f3eee6;--paper:#faf7f1;--sand:#e7dfd2;--stone:#cbbfae;--char:#1c1b19;--char2:#272522;--ink:#1c1b19;--text:#3b3732;--dim:#635b51;--acc:#7a5c43;--acc-l:#d8c5ad;--line:rgba(28,27,25,.15);--line2:rgba(28,27,25,.3);--serif:"Gilda Display",Georgia,"Times New Roman",serif;--sans:"Hanken Grotesk",ui-sans-serif,system-ui,sans-serif;--pad:clamp(20px,4.4vw,72px);--gap:clamp(14px,2vw,32px);--hd:84px;--ease:cubic-bezier(.77,0,.18,1);--soft:cubic-bezier(.16,.84,.24,1);--z-bg2:var(--paper);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--acc);--z-on-accent:#f3eee6;--z-display:var(--serif);--z-display-weight:400;--z-radius:0;--z-field-radius:0;--z-ico-radius:0;--z-sec:clamp(96px,12vw,200px);--z-h3:clamp(24px,2vw,32px);--z-statement:clamp(34px,4.6vw,76px);background:var(--iv);color:var(--text);font-family:var(--sans);font-size:clamp(16px,1.05vw,17.5px);font-weight:400;line-height:1.7;-webkit-font-smoothing:antialiased}
html:has(.d-elan){scroll-behavior:auto}
.d-elan ::selection{background:var(--char);color:var(--acc-l)}
.d-elan [hidden]{display:none!important}
.d-elan a{color:inherit;text-decoration:none}
.d-elan button{font:inherit;color:inherit}
.d-elan section[id]{scroll-margin-top:var(--hd)}
.d-elan :focus-visible{outline:1px solid currentColor;outline-offset:4px}
.d-elan h1,.d-elan h2,.d-elan h3{margin:0;font-family:var(--serif);font-weight:400;color:var(--ink);letter-spacing:-.015em;line-height:1;overflow-wrap:break-word;text-wrap:balance}
.d-elan h1 em,.d-elan h2 em,.d-elan h3 em{font-style:normal;color:var(--acc)}
.d-elan h2{font-size:clamp(42px,6.2vw,112px);line-height:.96}
.d-elan h2.is-long{font-size:clamp(34px,4.4vw,76px);line-height:1.02}
.d-elan h3{font-size:var(--z-h3);line-height:1.1}
.d-elan p{margin:0}
.d-elan ul,.d-elan ol{margin:0;padding:0;list-style:none}
.d-elan figure{margin:0}
.d-elan img{display:block;max-width:100%}
.d-elan .el-wrap{position:relative;width:min(100%,1680px);margin-inline:auto;padding-inline:var(--pad)}
.d-elan .el-cap{font-family:var(--sans);font-size:12px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;line-height:1.5}
.d-elan .el-dark{--ink:#f3eee6;--text:rgba(243,238,230,.84);--dim:rgba(243,238,230,.62);--acc:#d8c5ad;--line:rgba(243,238,230,.16);--line2:rgba(243,238,230,.34);--z-bg2:var(--char2);--z-ink:#f3eee6;--z-dim:rgba(243,238,230,.62);--z-line:rgba(243,238,230,.16);--z-accent:#d8c5ad;--z-on-accent:#1c1b19;background:var(--char);color:var(--text)}
.d-elan .el-dark ::selection{background:var(--acc-l);color:var(--char)}
.d-elan .el-sand{--z-bg2:var(--paper);background:var(--sand)}
.d-elan .el-sec,.d-elan .z-sec{position:relative;padding-block:var(--z-sec)}
.d-elan main>section:has(.el-kick){counter-increment:elsec}
.d-elan main{counter-reset:elsec}

/* motion */
.demo-js .d-elan [data-rv]{opacity:0;transform:translate3d(0,26px,0);transition:opacity 1.2s var(--soft),transform 1.4s var(--soft);transition-delay:calc(var(--i,0) * 120ms)}
.demo-js .d-elan [data-rv].in{opacity:1;transform:none}
.demo-js .d-elan .el-mask[data-rv]{opacity:1;transform:none}
.d-elan .el-mask{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
.d-elan .el-mask>span{display:block}
.demo-js .d-elan .el-mask[data-rv]>span{transform:translate3d(0,108%,0);transition:transform 1.5s var(--ease);transition-delay:calc(var(--i,0) * 120ms)}
.demo-js .d-elan .el-mask[data-rv].in>span{transform:none}
.d-elan .el-fig{position:relative;overflow:hidden;background:var(--sand)}
.d-elan .el-dark .el-fig{background:var(--char2)}
.d-elan .el-fig img{width:100%;height:100%;object-fit:cover}
.d-elan .el-par{position:absolute;inset:-7% 0;transform:translate3d(0,calc(var(--p,0) * -5%),0);will-change:transform}
.demo-js .d-elan .el-fig[data-rv]{opacity:1;transform:none;background:transparent}
.demo-js .d-elan .el-fig[data-rv] img{clip-path:inset(100% 0 0 0);transform:scale(1.14);transition:clip-path 1.6s var(--ease),transform 2.4s var(--soft);transition-delay:calc(var(--i,0) * 140ms)}
.demo-js .d-elan .el-fig[data-rv].in img{clip-path:inset(0 0 0 0);transform:none}
.d-elan .el-rule{display:block;height:1px;background:var(--line2);transform-origin:left}
.demo-js .d-elan .el-rule[data-rv]{opacity:1;transform:scaleX(0);transition:transform 1.8s var(--ease)}
.demo-js .d-elan .el-rule[data-rv].in{transform:none}
@media (prefers-reduced-motion:reduce){.demo-js .d-elan [data-rv],.demo-js .d-elan .el-mask[data-rv]>span,.demo-js .d-elan .el-fig[data-rv] img,.demo-js .d-elan .el-rule[data-rv]{opacity:1;transform:none;clip-path:none;transition:none}.d-elan .el-par{transform:none}}

/* buttons */
.d-elan .btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:18px;min-height:58px;padding:0 30px;overflow:hidden;border:1px solid transparent;font-family:var(--sans);font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;line-height:1.2;text-align:center;isolation:isolate;cursor:pointer;transition:color .7s var(--ease),border-color .7s var(--ease)}
.d-elan .btn::before{content:"";position:absolute;inset:0;z-index:-1;transform:scaleY(0);transform-origin:bottom;transition:transform .7s var(--ease)}
.d-elan .btn:hover::before{transform:none}
.d-elan .el-btn{background:var(--char);color:#f3eee6}
.d-elan .el-btn::before{background:var(--acc)}
.d-elan .el-dark .el-btn,.d-elan .el-on-pic .el-btn{background:#f3eee6;color:var(--char)}
.d-elan .el-dark .el-btn::before,.d-elan .el-on-pic .el-btn::before{background:var(--acc-l)}
.d-elan .el-btn-alt{border-color:currentColor;background:transparent;color:var(--ink)}
.d-elan .el-btn-alt::before{background:var(--ink)}
.d-elan .el-btn-alt:hover{color:var(--iv)}
.d-elan .el-dark .el-btn-alt:hover,.d-elan .el-on-pic .el-btn-alt:hover{color:var(--char)}
.d-elan .el-on-pic .el-btn-alt{color:#f3eee6}
.d-elan .el-on-pic .el-btn-alt::before{background:#f3eee6}
.d-elan .el-arr{position:relative;display:inline-block;flex:none;width:26px;height:1px;background:currentColor;transition:width .7s var(--ease)}
.d-elan .el-arr::after{content:"";position:absolute;right:0;top:-3.5px;width:8px;height:8px;border-top:1px solid currentColor;border-right:1px solid currentColor;transform:rotate(45deg);transform-origin:center}
.d-elan .btn:hover .el-arr,.d-elan .el-link:hover .el-arr{width:40px}
.d-elan .el-link{position:relative;display:inline-flex;align-items:center;gap:16px;min-height:44px;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--ink)}
.d-elan .el-link>span:first-child{background:linear-gradient(currentColor,currentColor) 0 100%/100% 1px no-repeat;padding-bottom:4px;transition:background-size .7s var(--ease)}
.d-elan .el-link:hover>span:first-child{background-size:0 1px;background-position:100% 100%}

/* header */
.d-elan .el-hdr{position:fixed;top:0;left:0;right:0;z-index:70;color:var(--ink);transition:transform .6s var(--ease),background-color .5s,color .5s}
.d-elan .el-hdr::after{content:"";position:absolute;left:var(--pad);right:var(--pad);bottom:0;height:1px;background:currentColor;opacity:0;transition:opacity .6s}
.d-elan .el-hdr.is-over{color:#f3eee6}
.d-elan .el-hdr .el-link{color:inherit}
.d-elan.is-scrolled .el-hdr{background:rgba(243,238,230,.9);color:var(--ink);backdrop-filter:blur(14px) saturate(1.1);-webkit-backdrop-filter:blur(14px) saturate(1.1)}
.d-elan.is-scrolled .el-hdr::after{opacity:.12}
.d-elan .el-hdr.is-hidden{transform:translate3d(0,-101%,0)}
.d-elan.menu-open .el-hdr{transform:none;background:transparent;color:#f3eee6;backdrop-filter:none;-webkit-backdrop-filter:none}
.d-elan.menu-open .el-hdr::after{opacity:0}
.d-elan .el-bar{display:flex;align-items:center;gap:clamp(16px,3vw,48px);height:var(--hd)}
.d-elan .el-mark{display:flex;align-items:center;min-width:0;margin-right:auto;font-family:var(--serif);font-size:clamp(15px,1.25vw,19px);letter-spacing:.2em;text-transform:uppercase;line-height:1;white-space:nowrap}
.d-elan .el-mark>span{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;padding-block:4px}
.d-elan .el-mark .fam-emblem{width:1.6em;height:1.6em;margin-right:.7em}
.d-elan .el-hcta{display:none}
.d-elan .el-menu-btn{position:relative;z-index:2;display:inline-flex;align-items:center;gap:16px;min-height:48px;min-width:48px;padding:0;border:0;background:none;font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;cursor:pointer}
.d-elan .el-menu-btn i{position:relative;display:block;width:34px;height:9px}
.d-elan .el-menu-btn i::before,.d-elan .el-menu-btn i::after{content:"";position:absolute;right:0;height:1px;background:currentColor;transition:transform .8s var(--ease),width .8s var(--ease),top .8s var(--ease)}
.d-elan .el-menu-btn i::before{top:0;width:34px}
.d-elan .el-menu-btn i::after{top:8px;width:22px}
.d-elan .el-menu-btn:hover i::after{width:34px}
.d-elan.menu-open .el-menu-btn i::before{top:4px;width:28px;transform:rotate(28deg)}
.d-elan.menu-open .el-menu-btn i::after{top:4px;width:28px;transform:rotate(-28deg)}
@media (min-width:900px){.d-elan .el-hcta{display:inline-flex}.d-elan.menu-open .el-hcta{opacity:0;pointer-events:none}}
@media (max-width:899px){.d-elan{--hd:66px}.d-elan .el-mark{font-size:14px;letter-spacing:.16em}}

/* full-screen menu */
.d-elan .el-menu{position:fixed;inset:0;z-index:65;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain;background:var(--char);color:#f3eee6;visibility:hidden;clip-path:inset(0 0 100% 0);transition:clip-path .8s var(--ease),visibility 0s linear .8s}
.d-elan .el-menu.is-open{visibility:visible;clip-path:inset(0 0 0 0);transition:clip-path .8s var(--ease),visibility 0s}
.d-elan .el-menu-in{display:grid;flex:1;gap:40px;align-content:start;padding-top:calc(var(--hd) + clamp(24px,6vh,72px));padding-bottom:120px}
.d-elan .el-menu-nav{display:grid;counter-reset:none}
.d-elan .el-menu-nav a{position:relative;display:flex;align-items:baseline;gap:clamp(14px,2vw,32px);padding:clamp(6px,1.2vh,14px) 0;border-bottom:1px solid rgba(243,238,230,.12);font-family:var(--serif);font-size:clamp(38px,7.4vh,96px);line-height:1.02;letter-spacing:-.015em;color:rgba(243,238,230,.92);opacity:0;transform:translate3d(0,40px,0);transition:opacity .9s var(--soft),transform 1.1s var(--soft),color .5s}
.d-elan .el-menu.is-open .el-menu-nav a{opacity:1;transform:none;transition-delay:calc(.2s + var(--i,0) * 70ms),calc(.2s + var(--i,0) * 70ms),0s}
.d-elan .el-menu-nav a small{flex:none;min-width:2.4em;font-family:var(--sans);font-size:12px;font-weight:500;letter-spacing:.2em;color:#d8c5ad;font-variant-numeric:tabular-nums}
.d-elan .el-menu-nav a span{min-width:0;overflow-wrap:anywhere;transition:transform .8s var(--ease)}
.d-elan .el-menu-nav a:hover span,.d-elan .el-menu-nav a:focus-visible span{transform:translate3d(18px,0,0)}
.d-elan .el-menu-nav:hover a{color:rgba(243,238,230,.4)}
.d-elan .el-menu-nav:hover a:hover{color:#f3eee6}
.d-elan .el-menu-side{display:grid;gap:28px;align-content:end}
.d-elan .el-menu-pics{position:relative;display:none;aspect-ratio:4/5;overflow:hidden;background:var(--char2)}
.d-elan .el-menu-pics img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 0 100% 0);transform:scale(1.1);transition:clip-path 1.1s var(--ease),transform 1.6s var(--soft)}
.d-elan .el-menu-pics img.is-on{clip-path:inset(0 0 0 0);transform:none;z-index:1}
.d-elan .el-menu-facts{display:grid;gap:6px;font-size:15px;color:rgba(243,238,230,.7)}
.d-elan .el-menu-facts .el-cap{color:#d8c5ad;margin-bottom:6px}
.d-elan .el-menu-facts a{display:inline-flex;align-items:center;min-height:36px;color:#f3eee6}
.d-elan .el-now{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:500;letter-spacing:.22em;text-transform:uppercase}
.d-elan .el-now::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.5}
.d-elan .el-now.is-open::before{opacity:1;box-shadow:0 0 0 4px rgba(216,197,173,.18)}
@media (min-width:1000px){.d-elan .el-menu-in{grid-template-columns:minmax(0,1fr) minmax(260px,24vw);gap:clamp(48px,8vw,140px);align-content:stretch}.d-elan .el-menu-pics{display:block}.d-elan .el-menu-nav{align-content:center}}
@media (prefers-reduced-motion:reduce){.d-elan .el-menu,.d-elan .el-menu.is-open{clip-path:none;transition:none}.d-elan .el-menu-nav a{opacity:1;transform:none}}

/* hero */
.d-elan .el-hero{position:relative;display:grid;min-height:100svh;overflow:hidden;color:var(--ink)}
.d-elan .el-hero-media{position:absolute;inset:0;overflow:hidden;background:var(--char)}
.d-elan .el-hero-media .el-par{inset:-6% 0}
.d-elan .el-hero-media img{width:100%;height:100%;object-fit:cover}
.d-elan .el-hero-media::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,18,16,.4) 0,rgba(20,18,16,.06) 24%,rgba(20,18,16,.1) 50%,rgba(20,18,16,.5) 100%)}
.demo-js .d-elan .el-hero-media{animation:el-unveil 2s var(--ease) both}
.demo-js .d-elan .el-hero-media img{animation:el-settle 3.2s var(--soft) both}
@keyframes el-unveil{from{clip-path:inset(14% 10% 14% 10%)}to{clip-path:inset(0 0 0 0)}}
@keyframes el-settle{from{transform:scale(1.18)}to{transform:none}}
@keyframes el-rise{from{transform:translate3d(0,110%,0)}to{transform:none}}
@keyframes el-fade{from{opacity:0;transform:translate3d(0,18px,0)}to{opacity:1;transform:none}}
.d-elan .el-hero.has-pic{color:#f3eee6}
.d-elan .el-hero.has-pic h1{color:#f3eee6}
.d-elan .el-hero.has-pic h1 em{color:#efe2cf}
.d-elan .el-hero.has-pic .el-hero-in::before{content:"";position:absolute;z-index:-1;top:-16vh;bottom:0;left:calc(50% - 50vw);right:calc(50% - 50vw);background:linear-gradient(180deg,rgba(18,16,14,0) 0,rgba(18,16,14,.44) 16vh,rgba(18,16,14,.54) 55%,rgba(18,16,14,.64) 100%);pointer-events:none}
@media (max-width:899px){.d-elan .el-hero.has-pic .el-hero-in::before{background:linear-gradient(180deg,rgba(18,16,14,0) 0,rgba(18,16,14,.52) 16vh,rgba(18,16,14,.64) 50%,rgba(18,16,14,.72) 100%)}}
.d-elan .el-hero.has-pic h1,.d-elan .el-hero.has-pic .el-hero-sub,.d-elan .el-hero.has-pic .el-hero-eyebrow{text-shadow:0 1px 24px rgba(18,16,14,.35)}
.d-elan .el-hero-in{position:relative;z-index:1;display:grid;align-content:end;gap:clamp(22px,3vw,40px);padding-top:calc(var(--hd) + 40px);padding-bottom:clamp(110px,9vh,72px)}
.d-elan .el-hero-eyebrow{display:flex;flex-wrap:wrap;align-items:center;gap:10px 28px}
.d-elan .el-hero-eyebrow>span:first-child{display:inline-flex;align-items:center;gap:16px}
.d-elan .el-hero-eyebrow>span:first-child::before{content:"";width:40px;height:1px;background:currentColor;opacity:.7}
.d-elan .el-hero h1{--fs:clamp(64px,12.4vw,236px);font-size:min(var(--fs),calc((100vw - 2 * var(--pad)) / (var(--lw,8) * .56)));line-height:.9;letter-spacing:-.025em;text-wrap:initial}
.d-elan .el-hero h1.is-m{--fs:clamp(54px,9.4vw,176px)}
.d-elan .el-hero h1.is-s{--fs:clamp(44px,6.8vw,124px);line-height:.96}
.d-elan .el-hero h1 .el-ln{display:block;overflow:hidden;padding-bottom:.06em;margin-bottom:-.06em}
.d-elan .el-hero h1 .el-ln>span{display:block}
.d-elan .el-hero h1 .el-ln:nth-child(2){padding-left:clamp(0px,9vw,180px)}
.d-elan .el-hero h1 .el-ln:nth-child(4){padding-left:clamp(0px,9vw,180px)}
.demo-js .d-elan .el-hero h1 .el-ln>span{animation:el-rise 1.6s var(--ease) both;animation-delay:calc(.55s + var(--i,0) * .14s)}
.demo-js .d-elan .el-hero-eyebrow,.demo-js .d-elan .el-hero-foot>*{animation:el-fade 1.4s var(--soft) both;animation-delay:calc(1.05s + var(--i,0) * .12s)}
.d-elan .el-hero-foot{display:grid;gap:26px;padding-top:clamp(22px,2.6vw,36px);border-top:1px solid currentColor;border-top-color:color-mix(in srgb,currentColor 34%,transparent)}
.d-elan .el-hero-sub{max-width:46ch;font-size:clamp(16px,1.12vw,18.5px);line-height:1.6}
.d-elan .el-hero.has-pic .el-hero-sub{color:#f3eee6}
.d-elan .el-hero:not(.has-pic) .el-hero-sub{color:var(--text)}
.d-elan .el-hero-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px 30px}
.d-elan .el-hero.has-pic .el-link{color:#f3eee6}
.d-elan .el-facts{display:grid;gap:12px;margin:0}
.d-elan .el-facts div{display:grid;gap:2px}
.d-elan .el-facts dt{opacity:.72}
.d-elan .el-facts dd{margin:0;font-size:15px}
.d-elan .el-hero-note{position:absolute;right:var(--pad);top:calc(var(--hd) + 24px);z-index:1;display:none;writing-mode:vertical-rl;opacity:.8}
.d-elan .el-hero:not(.has-pic){background:var(--iv)}
.d-elan .el-hero:not(.has-pic)::before{content:"";position:absolute;top:0;bottom:0;left:var(--pad);right:var(--pad);background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 25%);border-right:1px solid var(--line);pointer-events:none}
.d-elan .el-hero:not(.has-pic) .el-hero-in{padding-bottom:clamp(120px,12vh,110px)}
@media (min-width:900px){.d-elan .el-hero-foot{grid-template-columns:minmax(0,5fr) minmax(0,4fr) minmax(0,3fr);align-items:start;gap:var(--gap)}.d-elan .el-hero-ctas{justify-content:flex-start}.d-elan .el-hero-in{padding-bottom:clamp(40px,5vh,64px)}.d-elan .el-hero-note{display:block}.d-elan .el-hero:not(.has-pic) .el-hero-in{padding-bottom:clamp(64px,8vh,96px)}}
@media (max-width:599px){.d-elan .el-hero h1{--fs:20vw}.d-elan .el-hero h1.is-m{--fs:15vw}.d-elan .el-hero h1.is-s{--fs:11.5vw}}
@media (max-width:899px){.d-elan .el-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.d-elan .el-hero h1 .el-ln:nth-child(2),.d-elan .el-hero h1 .el-ln:nth-child(4){padding-left:0}}
@media (prefers-reduced-motion:reduce){.demo-js .d-elan .el-hero-media,.demo-js .d-elan .el-hero-media img,.demo-js .d-elan .el-hero h1 .el-ln>span,.demo-js .d-elan .el-hero-eyebrow,.demo-js .d-elan .el-hero-foot>*{animation:none}}

/* section heads */
.d-elan .el-head{display:grid;gap:22px;margin-bottom:clamp(48px,7vw,120px)}
.d-elan .el-kick{display:flex;align-items:center;gap:14px;color:var(--dim)}
.d-elan .el-kick::before{content:"(" counter(elsec,decimal-leading-zero) ")";color:var(--acc);letter-spacing:.12em}
.d-elan .el-head-intro{max-width:46ch;color:var(--dim);font-size:clamp(16px,1.1vw,18px)}
@media (min-width:900px){.d-elan .el-head{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);row-gap:28px;align-items:start}.d-elan .el-head .el-kick{grid-column:1/4;padding-top:.9em}.d-elan .el-head h2{grid-column:4/13}.d-elan .el-head .el-head-intro{grid-column:8/12}.d-elan .el-head.is-left h2{grid-column:4/12}}

/* default sections in the house style */
.d-elan .z-head{max-width:none}
.d-elan .z-intro{max-width:46ch}
.d-elan .z-panel{background:transparent;border-color:var(--line)}
.d-elan .z-card{background:var(--paper)}
.d-elan .z-rows small,.d-elan .z-steps small{color:var(--acc)}
.d-elan .z-field label,.d-elan .z-chipset legend{font-size:12px;letter-spacing:.2em;color:var(--dim)}
.d-elan .z-field input,.d-elan .z-field select,.d-elan .z-field textarea{padding:12px 0;border:0;border-bottom:1px solid var(--line2);background:transparent;color:var(--ink);transition:border-color .4s}
.d-elan .z-field select{background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 10px) 50%,calc(100% - 5px) 50%;background-size:5px 5px;background-repeat:no-repeat;padding-right:24px}
.d-elan .z-field textarea{min-height:96px}
.d-elan .z-field input:focus,.d-elan .z-field select:focus,.d-elan .z-field textarea:focus{border-bottom-color:var(--ink);outline:none}
.d-elan .z-field :focus-visible{outline:none;box-shadow:0 1px 0 0 var(--ink)}
.d-elan .el-dark .z-field select option{color:#111}
.d-elan .z-fields{gap:26px 28px}
.d-elan .form-status{border-color:var(--acc)}
.d-elan .z-hours div{padding:16px 0}
.d-elan .z-hours dt{font-weight:400}
.d-elan .z-hours .is-today{position:relative;color:var(--ink)}
.d-elan .z-hours .is-today dt::before{content:"";display:inline-block;width:6px;height:6px;margin:0 12px 2px 0;border-radius:50%;background:var(--acc)}
.d-elan .z-hours .is-today dd{color:var(--ink)}
.d-elan .z-acc summary{font-family:var(--serif);font-size:clamp(21px,1.8vw,28px);line-height:1.2;padding:26px 0}
.d-elan .z-quotes blockquote>p{font-size:clamp(22px,2vw,30px)}
.d-elan .z-showcase .z-show-in h2{color:#f3eee6}
.d-elan .z-ba figcaption{background:rgba(28,27,25,.72);font-size:12px;letter-spacing:.14em;text-transform:uppercase}
.d-elan .z-channel{background:transparent}

/* about */
.d-elan .el-about-grid{display:grid;gap:clamp(40px,6vw,96px)}
.d-elan .el-about-pic{aspect-ratio:4/5}
.d-elan .el-about-pic figcaption{position:absolute;left:0;bottom:-34px}
.d-elan .el-about-copy{display:grid;gap:24px;align-content:start}
.d-elan .el-lead{font-family:var(--serif);font-size:clamp(25px,2.3vw,38px);line-height:1.28;letter-spacing:-.005em;color:var(--ink)}
.d-elan .el-about-copy>p:not(.el-lead){max-width:54ch;color:var(--dim)}
.d-elan .el-hl{display:grid;margin-top:18px;border-top:1px solid var(--line)}
.d-elan .el-hl li{display:grid;grid-template-columns:3em minmax(0,1fr);gap:12px;padding:16px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.d-elan .el-hl li small{padding-top:.25em;font-size:12px;letter-spacing:.18em;color:var(--acc);font-variant-numeric:tabular-nums}
@media (min-width:900px){.d-elan .el-about-grid{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap)}.d-elan .el-about-pic{grid-column:1/6;grid-row:1/3}.d-elan .el-about-copy{grid-column:7/12;padding-top:clamp(40px,10vw,180px)}.d-elan .el-about.no-pic .el-about-copy{grid-column:4/11;padding-top:0}.d-elan .el-about-side{grid-column:8/13;grid-row:2;align-self:end;aspect-ratio:3/2}}
.d-elan .el-about.no-pic .el-lead{font-size:clamp(28px,3vw,48px)}

/* disciplines */
.d-elan .el-svc{border-top:1px solid var(--line2);counter-reset:none}
.d-elan .el-svc li{position:relative;display:grid;grid-template-columns:3.2em minmax(0,1fr);gap:10px 18px;padding:clamp(26px,3vw,46px) 0;border-bottom:1px solid var(--line2)}
.d-elan .el-svc small{padding-top:.9em;font-size:12px;font-weight:500;letter-spacing:.2em;color:var(--acc);font-variant-numeric:tabular-nums}
.d-elan .el-svc h3{font-size:clamp(32px,4vw,68px);line-height:1;letter-spacing:-.02em;transition:transform .9s var(--ease),color .5s}
.d-elan .el-svc-body{display:grid;gap:12px;align-content:start}
.d-elan .el-svc-body p{max-width:46ch;color:var(--dim)}
.d-elan .el-svc-meta{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:12px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--ink)}
.d-elan .el-svc-meta .z-price{color:var(--acc)}
.d-elan .el-svc-thumb{grid-column:1/-1;aspect-ratio:16/10;margin-top:8px}
.d-elan .el-svc-float{position:fixed;left:0;top:0;z-index:30;width:clamp(220px,20vw,340px);aspect-ratio:4/5;overflow:hidden;pointer-events:none;visibility:hidden;clip-path:inset(50% 50% 50% 50%);transition:clip-path .8s var(--ease),visibility 0s linear .8s}
.d-elan .el-svc-float.is-on{visibility:visible;clip-path:inset(0 0 0 0);transition:clip-path .8s var(--ease),visibility 0s}
.d-elan .el-svc-float img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.12);transition:opacity .6s,transform 1.2s var(--soft)}
.d-elan .el-svc-float img.is-on{opacity:1;transform:none}
@media (min-width:900px){.d-elan .el-svc li{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);align-items:baseline}.d-elan .el-svc small{grid-column:1/2}.d-elan .el-svc h3{grid-column:2/8}.d-elan .el-svc-body{grid-column:8/13}.d-elan .el-svc li:hover h3{transform:translate3d(24px,0,0)}.d-elan .el-svc.has-float .el-svc-thumb{display:none}.d-elan .el-svc:not(.has-float) .el-svc-thumb{grid-column:8/13;aspect-ratio:3/2}}
@media (min-width:900px) and (hover:none){.d-elan .el-svc.has-float .el-svc-thumb{display:block;grid-column:8/13;aspect-ratio:3/2}}
@media (max-width:899px){.d-elan .el-svc-body{grid-column:2}.d-elan .el-svc-float{display:none}}
.d-elan .el-svc-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;margin-top:clamp(36px,4vw,56px)}
.d-elan .el-svc-foot p{max-width:52ch;color:var(--dim)}

/* portfolio */
.d-elan .el-pf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(36px,5vw,64px) var(--gap)}
.d-elan .el-pf>li{display:grid;gap:16px;align-content:start;min-width:0}
.d-elan .el-pf-open{display:block;width:100%;padding:0;border:0;background:none;cursor:zoom-in}
.d-elan .el-pf .el-fig{aspect-ratio:4/5}
.d-elan .el-pf-open:hover img{transform:scale(1.04)!important;transition:transform 1.4s var(--soft)!important}
.d-elan .el-pf>li>figure{display:grid;gap:18px}
.d-elan .el-pf figcaption{display:grid;grid-template-columns:2.6em minmax(0,1fr);gap:4px 12px;align-items:baseline}
.d-elan .el-pf figcaption small{grid-row:1/3;font-size:12px;font-weight:500;letter-spacing:.18em;color:var(--acc);font-variant-numeric:tabular-nums}
.d-elan .el-pf figcaption b{font-family:var(--serif);font-size:clamp(20px,1.6vw,26px);font-weight:400;line-height:1.15;color:var(--ink)}
.d-elan .el-pf figcaption span{font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
.d-elan .el-pf .is-wide{grid-column:1/-1}
.d-elan .el-pf .is-wide .el-fig{aspect-ratio:16/10}
@media (max-width:899px){.d-elan .el-pf{grid-template-columns:minmax(0,1fr);row-gap:48px}.d-elan .el-pf>li:nth-child(even){width:82%;justify-self:end}.d-elan .el-pf>li:nth-child(4n+3){width:88%}.d-elan .el-pf>li:nth-child(4n+1) .el-fig{aspect-ratio:4/3}.d-elan .el-pf .is-wide,.d-elan .el-pf .is-solo{width:100%}}
@media (min-width:900px){
.d-elan .el-pf{grid-template-columns:repeat(12,minmax(0,1fr));row-gap:clamp(56px,7vw,120px)}
.d-elan .el-pf .p0{grid-column:1/8}.d-elan .el-pf .p0 .el-fig{aspect-ratio:4/3}
.d-elan .el-pf .p1{grid-column:9/13;margin-top:clamp(80px,14vw,240px)}.d-elan .el-pf .p1 .el-fig{aspect-ratio:3/4}
.d-elan .el-pf .p2{grid-column:2/6}.d-elan .el-pf .p2 .el-fig{aspect-ratio:4/5}
.d-elan .el-pf .p3{grid-column:7/13;margin-top:clamp(60px,9vw,160px)}.d-elan .el-pf .p3 .el-fig{aspect-ratio:3/2}
.d-elan .el-pf .p4{grid-column:1/13}.d-elan .el-pf .p4 .el-fig{aspect-ratio:21/9}
.d-elan .el-pf .p5{grid-column:1/6;margin-top:clamp(40px,6vw,100px)}.d-elan .el-pf .p5 .el-fig{aspect-ratio:1/1}
.d-elan .el-pf .p6{grid-column:7/12}.d-elan .el-pf .p6 .el-fig{aspect-ratio:4/5}
.d-elan .el-pf .is-wide{grid-column:2/12;margin-top:0}.d-elan .el-pf .is-wide .el-fig{aspect-ratio:16/9}
.d-elan .el-pf .is-solo{grid-column:1/13}.d-elan .el-pf .is-solo .el-fig{aspect-ratio:21/9}
.d-elan .el-pf figcaption{max-width:42ch}
}
.d-elan .el-pf-count{display:flex;align-items:center;gap:16px;color:var(--dim)}

/* viewer */
.d-elan .el-lb{position:fixed;inset:0;z-index:90;display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#161513;color:#f3eee6;visibility:hidden;opacity:0;transition:opacity .6s,visibility 0s linear .6s}
.d-elan .el-lb.is-open{visibility:visible;opacity:1;transition:opacity .6s,visibility 0s}
.d-elan .el-lb-top{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:var(--hd)}
.d-elan .el-lb-stage{position:relative;display:grid;place-items:center;min-height:0;padding:0 var(--pad)}
.d-elan .el-lb-stage img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;animation:el-lbin .8s var(--ease) both}
@keyframes el-lbin{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}
.d-elan .el-lb-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 32px;padding-top:20px;padding-bottom:max(96px,calc(env(safe-area-inset-bottom) + 88px))}
.d-elan .el-lb-cap{display:grid;gap:4px;min-width:0}
.d-elan .el-lb-cap b{font-family:var(--serif);font-size:clamp(20px,2vw,30px);font-weight:400;line-height:1.2}
.d-elan .el-lb-cap span{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:rgba(243,238,230,.66)}
.d-elan .el-lb-nav{display:flex;align-items:center;gap:10px}
.d-elan .el-lb button{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-width:48px;min-height:48px;padding:0 14px;border:1px solid rgba(243,238,230,.28);background:none;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;transition:background-color .4s,color .4s}
.d-elan .el-lb button:hover{background:#f3eee6;color:var(--char)}
.d-elan .el-lb .el-lb-n{min-width:5.5em;text-align:center;font-size:12px;letter-spacing:.2em;font-variant-numeric:tabular-nums;color:rgba(243,238,230,.7)}
.d-elan .el-lb-prev .el-arr{transform:scaleX(-1)}
@media (prefers-reduced-motion:reduce){.d-elan .el-lb-stage img{animation:none}}

/* statement */
.d-elan .el-stm h2 em{color:var(--acc)}
.d-elan .el-stm-in{display:grid;gap:clamp(28px,4vw,56px)}
.d-elan .el-stm h2{max-width:24ch;font-size:clamp(34px,5.2vw,92px);line-height:1.06;letter-spacing:-.02em}
.d-elan .el-stm h2.is-long{font-size:clamp(28px,3.8vw,64px);max-width:30ch}
.d-elan .el-stm .el-w{transition:opacity .6s,color .6s}
.demo-js .d-elan .el-stm.is-live .el-w{opacity:.16}
.demo-js .d-elan .el-stm.is-live .el-w.on{opacity:1}
.d-elan .el-stm-note{display:flex;align-items:center;gap:16px;color:var(--dim)}
.d-elan .el-stm-note::before{content:"";width:56px;height:1px;background:var(--acc)}
@media (min-width:900px){.d-elan .el-stm-in{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap)}.d-elan .el-stm h2{grid-column:2/12}.d-elan .el-stm-note{grid-column:2/8}}

/* showcase */
.d-elan .el-show{position:relative;padding-block:0;color:#f3eee6}
.d-elan .el-show-stage{position:relative;display:grid;min-height:min(112svh,1100px);align-items:end;overflow:hidden}
.d-elan .el-show-media{position:absolute;inset:0;overflow:hidden;background:var(--char);clip-path:inset(calc((1 - var(--e,1)) * 9%) calc((1 - var(--e,1)) * 14%) calc((1 - var(--e,1)) * 9%) calc((1 - var(--e,1)) * 14%))}
.d-elan .el-show-media img{width:100%;height:100%;object-fit:cover;transform:scale(calc(1.16 - var(--e,1) * .16))}
.d-elan .el-show-media::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,18,16,.05) 30%,rgba(20,18,16,.72));opacity:var(--e,1)}
.d-elan .el-show-in{position:relative;z-index:1;display:grid;gap:26px;padding-block:clamp(80px,10vw,140px) clamp(110px,10vw,140px)}
.d-elan .el-show h2{color:#f3eee6;font-size:clamp(46px,8.4vw,156px);line-height:.92}
.d-elan .el-show h2 em{color:#e2d2bb}
.d-elan .el-show-copy{display:grid;gap:24px;justify-items:start;max-width:44ch}
.d-elan .el-show-copy p{color:rgba(243,238,230,.88)}
.d-elan .el-show.no-pic{background:var(--char)}
.d-elan .el-show.no-pic .el-show-stage{min-height:0}
@media (min-width:900px){.d-elan .el-show-in{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);align-items:end}.d-elan .el-show h2{grid-column:1/9}.d-elan .el-show-copy{grid-column:9/13}}

/* process */
.d-elan .el-steps{display:grid;gap:0;border-top:1px solid var(--line2)}
.d-elan .el-steps li{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 22px;align-content:start;padding:28px 0 34px;border-bottom:1px solid var(--line2)}
.d-elan .el-steps b{grid-row:1/3;font-family:var(--serif);font-size:clamp(56px,6vw,108px);font-weight:400;line-height:.8;color:var(--stone);font-variant-numeric:lining-nums}
.d-elan .el-steps h3{font-size:clamp(23px,1.8vw,30px)}
.d-elan .el-steps p{max-width:42ch;color:var(--dim)}
@media (min-width:900px){.d-elan .el-steps{grid-template-columns:repeat(var(--n,4),minmax(0,1fr));border-top:0}.d-elan .el-steps li{grid-template-columns:minmax(0,1fr);gap:18px;padding:0 clamp(16px,1.8vw,30px) 0 0;border-bottom:0}.d-elan .el-steps li::before{content:"";display:block;height:1px;margin-bottom:22px;background:var(--line2)}.d-elan .el-steps b{grid-row:auto;margin-bottom:12px}.d-elan .el-steps li:nth-child(even){padding-top:clamp(40px,5vw,90px)}}
@media (min-width:900px) and (max-width:1199px){.d-elan .el-steps{grid-template-columns:repeat(min(var(--n,4),3),minmax(0,1fr));row-gap:56px}}

/* principles */
.d-elan .el-prin{display:grid;gap:0;border-top:1px solid var(--line2)}
.d-elan .el-prin li{display:grid;grid-template-columns:3em minmax(0,1fr);gap:10px 16px;padding:28px 0;border-bottom:1px solid var(--line2)}
.d-elan .el-prin small{padding-top:.5em;font-size:12px;letter-spacing:.2em;color:var(--acc);font-variant-numeric:tabular-nums}
.d-elan .el-prin div{display:grid;gap:10px}
.d-elan .el-prin p{max-width:44ch;color:var(--dim)}
@media (min-width:760px){.d-elan .el-prin{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:var(--gap)}}
@media (min-width:1100px){.d-elan .el-prin{grid-template-columns:repeat(3,minmax(0,1fr))}}

/* packages */
.d-elan .el-packs{display:grid;border-top:1px solid var(--line2)}
.d-elan .el-pack{position:relative;display:grid;gap:18px;align-content:start;padding:clamp(28px,3vw,44px) 0;border-bottom:1px solid var(--line2)}
.d-elan .el-pack h3{font-size:clamp(26px,2.2vw,36px)}
.d-elan .el-pack-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;color:var(--dim)}
.d-elan .el-pack-price b{font-family:var(--serif);font-size:clamp(36px,3.4vw,56px);font-weight:400;line-height:1;color:var(--ink)}
.d-elan .el-pack-price i{font-style:normal;font-size:12px;letter-spacing:.18em;text-transform:uppercase}
.d-elan .el-pack>p{max-width:40ch;color:var(--dim)}
.d-elan .el-pack ul{display:grid;gap:10px;padding-top:8px}
.d-elan .el-pack li{position:relative;padding-left:26px;color:var(--text)}
.d-elan .el-pack li::before{content:"";position:absolute;left:0;top:.8em;width:14px;height:1px;background:var(--acc)}
.d-elan .el-pack .el-cap{color:var(--acc)}
.d-elan .el-pack .el-link{margin-top:auto;justify-self:start}
.d-elan .el-note{margin-top:32px;max-width:70ch;font-size:.92em;color:var(--dim)}
@media (min-width:900px){.d-elan .el-packs{grid-template-columns:repeat(var(--n,3),minmax(0,1fr));border-bottom:1px solid var(--line2)}.d-elan .el-pack{padding:clamp(32px,3vw,48px) clamp(22px,2.4vw,40px);border-bottom:0;border-left:1px solid var(--line2)}.d-elan .el-pack:first-child{border-left:0;padding-left:0}.d-elan .el-pack.is-featured{padding-left:clamp(22px,2.4vw,40px);background:var(--char);color:rgba(243,238,230,.84);border-left-color:var(--char)}.d-elan .el-pack.is-featured+.el-pack{border-left-color:transparent}}
.d-elan .el-pack.is-featured{--ink:#f3eee6;--dim:rgba(243,238,230,.66);--text:rgba(243,238,230,.84);--acc:#d8c5ad}
@media (max-width:899px){.d-elan .el-pack.is-featured{margin-inline:calc(var(--pad) * -1);padding-inline:var(--pad);background:var(--char);color:rgba(243,238,230,.84)}}

/* team */
.d-elan .el-team{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px var(--gap)}
.d-elan .el-team li{display:grid;gap:14px;align-content:start}
.d-elan .el-team .el-fig{aspect-ratio:3/4}
.d-elan .el-team h3{font-size:clamp(22px,1.8vw,30px)}
.d-elan .el-team .el-cap{color:var(--acc)}
.d-elan .el-team p:not(.el-cap){max-width:38ch;color:var(--dim);font-size:.95em}
.d-elan .el-team li:nth-child(even){margin-top:clamp(40px,6vw,96px)}
.d-elan .el-team.no-pic li{padding-top:22px;border-top:1px solid var(--line2)}
@media (min-width:900px){.d-elan .el-team{grid-template-columns:repeat(3,minmax(0,1fr))}.d-elan .el-team li:nth-child(even){margin-top:0}.d-elan .el-team li:nth-child(3n+2){margin-top:clamp(60px,8vw,140px)}}
@media (max-width:520px){.d-elan .el-team{grid-template-columns:minmax(0,1fr)}.d-elan .el-team li:nth-child(even){margin-top:0}}

/* faq */
.d-elan .el-faq{display:grid;gap:40px}
.d-elan .el-faq .el-head{margin-bottom:0}
@media (min-width:900px){.d-elan .el-faq{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap)}.d-elan .el-faq .el-head{grid-column:1/6;display:grid;grid-template-columns:none;align-self:start;position:sticky;top:calc(var(--hd) + 40px)}.d-elan .el-faq .el-head .el-kick,.d-elan .el-faq .el-head h2{grid-column:auto;padding-top:0}.d-elan .el-faq .el-head h2{font-size:clamp(42px,4.6vw,84px)}.d-elan .el-faq .z-acc{grid-column:7/13}}
.d-elan .z-acc{border-top:1px solid var(--line2)}
.d-elan .z-acc details{border-bottom:1px solid var(--line2)}
.d-elan .z-acc summary{color:var(--ink)}
.d-elan .z-acc summary:hover>span{color:var(--acc)}
.d-elan .z-acc summary>span{transition:color .4s}

/* booking, contact & visit */
.d-elan .el-book{display:grid;gap:clamp(48px,6vw,96px)}
.d-elan .el-book .el-head{margin-bottom:0;grid-template-columns:none}
.d-elan .el-book .el-head .el-kick,.d-elan .el-book .el-head h2{grid-column:auto;padding-top:0}
.d-elan .el-book-copy{display:grid;gap:30px;align-content:start}
.d-elan .el-book-copy>p{max-width:46ch;color:var(--dim)}
.d-elan .el-book-form{display:grid;gap:34px;align-content:start}
.d-elan .el-pick{margin:0;padding:0;border:0;min-width:0}
.d-elan .el-pick legend{margin-bottom:16px;padding:0;color:var(--dim)}
.d-elan .el-pick div{display:flex;flex-wrap:wrap;gap:10px}
.d-elan .el-pick button{min-height:46px;padding:0 20px;border:1px solid var(--line2);background:none;font-size:14px;letter-spacing:.02em;cursor:pointer;transition:background-color .5s var(--ease),color .5s,border-color .5s}
.d-elan .el-pick button:hover{border-color:var(--ink)}
.d-elan .el-pick button[aria-pressed="true"]{border-color:var(--ink);background:var(--ink);color:var(--char)}
.d-elan .el-book .z-form .btn{width:auto;justify-self:start;min-width:min(100%,280px)}
.d-elan .el-contact-lines{display:grid;gap:4px}
.d-elan .el-contact-lines a,.d-elan .el-contact-lines span{font-family:var(--serif);font-size:clamp(24px,2.4vw,40px);line-height:1.25;color:var(--ink);overflow-wrap:anywhere}
.d-elan .el-contact-lines a{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .7s var(--ease);justify-self:start}
.d-elan .el-contact-lines a:hover{background-size:100% 1px}
.d-elan .el-contact-lines .z-route{font-family:var(--sans);font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;margin-top:12px}
.d-elan .el-visit-now{display:flex;align-items:center;gap:14px;color:var(--ink)}
@media (min-width:900px){.d-elan .el-book{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap)}.d-elan .el-book-copy{grid-column:1/6}.d-elan .el-book-form{grid-column:7/13}.d-elan .el-book.is-solo .el-book-copy{grid-column:1/9}}

/* cta */
.d-elan .el-cta-in{display:grid;gap:34px;justify-items:start}
.d-elan .el-cta h2{max-width:16ch;font-size:clamp(46px,7.4vw,140px);line-height:.94}
.d-elan .el-cta p{max-width:46ch;color:var(--dim)}
@media (min-width:900px){.d-elan .el-cta-in{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);align-items:end}.d-elan .el-cta h2{grid-column:1/9}.d-elan .el-cta-side{grid-column:9/13;display:grid;gap:30px;justify-items:start}}
.d-elan .el-cta-side{display:grid;gap:26px;justify-items:start}

/* footer */
.d-elan .el-foot{position:relative;overflow:hidden;padding-top:clamp(96px,11vw,180px);padding-bottom:110px}
.d-elan .el-foot-top{display:grid;gap:34px;padding-bottom:clamp(56px,7vw,110px)}
.d-elan .el-foot-top h2{max-width:18ch;font-size:clamp(38px,5vw,88px);line-height:1}
.d-elan .el-foot-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px var(--gap);padding-top:clamp(36px,4vw,56px)}
.d-elan .el-foot-grid>div{display:grid;gap:6px;align-content:start;min-width:0}
.d-elan .el-foot-grid .el-cap{margin-bottom:10px;color:var(--acc)}
.d-elan .el-foot-grid a,.d-elan .el-foot-grid span{font-size:15px;color:var(--text);overflow-wrap:anywhere}
.d-elan .el-foot-grid a{display:inline-flex;align-items:center;min-height:32px;justify-self:start;transition:color .4s}
.d-elan .el-foot-grid a:hover{color:var(--ink)}
.d-elan .el-foot-grid nav a i{min-width:2.6em;font-style:normal;font-size:12px;letter-spacing:.16em;color:var(--dim)}
.d-elan .el-foot-name{margin:clamp(56px,7vw,110px) 0 28px;font-family:var(--serif);font-size:min(24vw,calc((min(100vw,1680px) - 2 * var(--pad)) / (var(--n,10) * .47)));line-height:.86;letter-spacing:-.03em;color:var(--ink);white-space:nowrap;overflow:hidden}
.d-elan .el-foot-name span{display:inline-block}
.d-elan .el-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding-top:22px;border-top:1px solid var(--line);font-size:12.5px;color:var(--dim)}
.d-elan .el-legal a{text-decoration:underline;text-underline-offset:3px}
@media (min-width:900px){.d-elan .el-foot-top{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);align-items:end}.d-elan .el-foot-top h2{grid-column:1/9}.d-elan .el-foot-top p{grid-column:10/13;justify-self:end}.d-elan .el-foot-grid{grid-template-columns:repeat(12,minmax(0,1fr))}.d-elan .el-foot-grid>div{grid-column:span 3}}
@media (max-width:520px){.d-elan .el-foot-grid{grid-template-columns:minmax(0,1fr)}}
`
  .replace(/\n/g, "")
  .trim();

const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-elan');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,fine=W.matchMedia&&W.matchMedia('(hover: hover) and (pointer: fine)').matches;
var hdr=root.querySelector('.el-hdr'),lastY=W.scrollY;
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.classList.contains('skip')||e.defaultPrevented)return;var id=a.getAttribute('href').slice(1),el=id==='top'||!id?null:d.getElementById(id);if(!el&&id!=='top')return;e.preventDefault();if(el)el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});else W.scrollTo({top:0,behavior:reduce?'auto':'smooth'});try{history.replaceState(null,'','#'+id)}catch(x){}});
q('[data-menu-pics]').forEach(function(box){var pics=q('img',box),menu=box.closest('.el-menu');function on(k){pics.forEach(function(p){p.classList.toggle('is-on',p.getAttribute('data-k')===String(k))})}
q('.el-menu-nav a',menu).forEach(function(a){var k=a.getAttribute('data-k');a.addEventListener('mouseenter',function(){on(k)});a.addEventListener('focus',function(){on(k)})});on(0)});
q('[data-float]').forEach(function(list){if(!fine||reduce)return;var sec=list.closest('section'),fl=sec&&sec.querySelector('.el-svc-float');if(!fl)return;list.classList.add('has-float');var imgs=q('img',fl),x=0,y=0,tx=0,ty=0,raf=0,live=false;
function loop(){x+=(tx-x)*.12;y+=(ty-y)*.12;fl.style.transform='translate3d('+(x-fl.offsetWidth/2).toFixed(1)+'px,'+(y-fl.offsetHeight/2).toFixed(1)+'px,0)';if(live||Math.abs(tx-x)>.5||Math.abs(ty-y)>.5)raf=requestAnimationFrame(loop);else raf=0}
q('li',list).forEach(function(li){var k=li.getAttribute('data-k');if(k==null)return;li.addEventListener('mouseenter',function(e){if(!fl.classList.contains('is-on')){x=tx=e.clientX;y=ty=e.clientY}imgs.forEach(function(im){im.classList.toggle('is-on',im.getAttribute('data-k')===k)});fl.classList.add('is-on')})});
list.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;live=true;if(!raf)raf=requestAnimationFrame(loop)});list.addEventListener('mouseleave',function(){fl.classList.remove('is-on');live=false})});
q('[data-pick]').forEach(function(g){var f=g.closest('.el-book-form'),sel=f&&f.querySelector('select[name=service]'),bs=q('button',g);bs.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';bs.forEach(function(x){x.setAttribute('aria-pressed',x===b&&on?'true':'false')});if(sel){sel.value=on?b.getAttribute('data-value'):'';sel.dispatchEvent(new Event('change',{bubbles:true}))}})});if(sel)sel.addEventListener('change',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-value')===sel.value?'true':'false')})})});
var stms=reduce?[]:q('[data-words]').map(function(s){s.classList.add('is-live');return{el:s,w:q('.el-w',s)}});
var shows=reduce?[]:q('[data-expand]');
function frame(){raf2=0;var vh=W.innerHeight,y=W.scrollY;
if(hdr){var menu=root.classList.contains('menu-open');if(!menu&&y>lastY+6&&y>vh*.6)hdr.classList.add('is-hidden');else if(menu||y<lastY-6||y<vh*.6)hdr.classList.remove('is-hidden');lastY=y}
stms.forEach(function(s){var r=s.el.getBoundingClientRect(),p=Math.max(0,Math.min(1,(vh*.88-r.top)/(r.height*.7+vh*.35))),n=Math.round(p*s.w.length);for(var k=0;k<n;k++)s.w[k].classList.add('on')});
shows.forEach(function(s){var r=s.getBoundingClientRect(),e=Math.max(0,Math.min(1,(vh-r.top)/(vh*.85)));s.style.setProperty('--e',e.toFixed(3))})}
var raf2=0;function req(){if(!raf2)raf2=requestAnimationFrame(frame)}frame();W.addEventListener('scroll',req,{passive:true});W.addEventListener('resize',req);
var lb=d.getElementById('el-viewer');if(lb){var items=q('[data-lb]'),stage=lb.querySelector('.el-lb-stage'),cb=lb.querySelector('.el-lb-cap b'),cs=lb.querySelector('.el-lb-cap span'),nn=lb.querySelector('.el-lb-n'),cur=-1,back=null;
function two(n){return (n<10?'0':'')+n}
function show(k){k=(k+items.length)%items.length;cur=k;var it=items[k],src=it.querySelector('img');stage.innerHTML='';var im=d.createElement('img');im.src=src.currentSrc||src.src;im.alt=src.alt;stage.appendChild(im);cb.textContent=it.getAttribute('data-t')||'';cs.textContent=it.getAttribute('data-m')||'';cs.hidden=!cs.textContent;nn.textContent=two(k+1)+' / '+two(items.length);try{history.replaceState(null,'','#'+it.id)}catch(e){}}
function open(k){back=d.activeElement;show(k);lb.hidden=false;lb.removeAttribute('inert');requestAnimationFrame(function(){lb.classList.add('is-open')});d.documentElement.style.overflow='hidden';var c=lb.querySelector('.el-lb-close');if(c)c.focus()}
function close(){lb.classList.remove('is-open');lb.setAttribute('inert','');d.documentElement.style.overflow='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}setTimeout(function(){if(!lb.classList.contains('is-open'))lb.hidden=true},600);if(back&&back.focus)back.focus()}
items.forEach(function(it,k){var b=it.querySelector('.el-pf-open');if(b)b.addEventListener('click',function(){open(k)})});
lb.querySelector('.el-lb-close').addEventListener('click',close);lb.querySelector('.el-lb-prev').addEventListener('click',function(){show(cur-1)});lb.querySelector('.el-lb-next').addEventListener('click',function(){show(cur+1)});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='Tab'){var f=q('button',lb),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
var tx0=null;stage.addEventListener('touchstart',function(e){tx0=e.touches[0].clientX},{passive:true});stage.addEventListener('touchend',function(e){if(tx0==null)return;var dx=e.changedTouches[0].clientX-tx0;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1));tx0=null});
var h=location.hash.slice(1);if(h){items.forEach(function(it,k){if(it.id===h)open(k)})}}
})();`;

/** Fixed words of the design, per language. */
const WORDS = {
  nl: { view: "Bekijk", prev: "Vorige", next: "Volgende", close: "Sluiten", viewer: "Portfolio", scroll: "Scroll", pick: "Waar gaat het om?", works: "beelden", cta: "Bespreek uw project" },
  en: { view: "View", prev: "Previous", next: "Next", close: "Close", viewer: "Portfolio", scroll: "Scroll", pick: "What is it about?", works: "images", cta: "Discuss your project" },
  de: { view: "Ansehen", prev: "Zurück", next: "Weiter", close: "Schließen", viewer: "Portfolio", scroll: "Scrollen", pick: "Worum geht es?", works: "Bilder", cta: "Projekt besprechen" },
  fr: { view: "Voir", prev: "Précédent", next: "Suivant", close: "Fermer", viewer: "Portfolio", scroll: "Défiler", pick: "De quoi s’agit-il ?", works: "images", cta: "Parler de votre projet" },
};
const w = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const two = (n: number) => String(n).padStart(2, "0");
const plain = (s: string) => s.replace(/\*/g, "");

/** Tinted (sand) sections alternate with ivory: never two sand grounds in a row. */
const SAND = new Set(["process", "faq", "hours", "cta"]);
function sandAt(c: Ctx, id: string) {
  let prev = false;
  for (const x of c.spec.sections) {
    const sand: boolean = SAND.has(x.type) && !prev;
    if (x.id === id) return sand;
    prev = sand;
  }
  return false;
}
const tone = (c: Ctx, id: string) => (sandAt(c, id) ? " el-sand" : "");

const Arr = () => <span className="el-arr" aria-hidden="true" />;

function Head({ kicker, title, intro, id, left }: HeadProps & { left?: boolean }) {
  return (
    <header className={`el-head${left ? " is-left" : ""}`}>
      <p className="el-kick el-cap" data-rv>
        <span>{kicker}</span>
      </p>
      <h2 id={id} className={long(title)}>
        <span className="el-mask" data-rv>
          <span>{em(title)}</span>
        </span>
      </h2>
      {intro ? (
        <p className="el-head-intro" data-rv>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** Where a "request" link may point: the booking or contact section, when the page has one. */
const askHref = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact");
  return s ? `#${s.id}` : null;
};

/** A caption from a photograph's description: "Room — material" becomes a title and a line. */
function caption(alt: string): { t: string; m: string } {
  const clean = alt.replace(/^Voorbeeldfoto:\s*/i, "");
  const m = clean.match(/^(.{2,48}?)\s+[—–-]\s+(.+)$/) ?? clean.match(/^(.{2,40}?),\s+(.+)$/);
  if (m) return { t: m[1], m: m[2] };
  return { t: clean.charAt(0).toUpperCase() + clean.slice(1), m: "" };
}

/** The photograph that belongs to a section, for the menu: its own picture when it has one. */
function sectionPhoto(c: Ctx, id: string): Photo | null {
  const s = c.spec.sections.find((x) => x.id === id);
  if (!s) return null;
  if (s.type === "about" || s.type === "showcase") return c.photo(s.image);
  if (s.type === "gallery") return c.photo(s.images[0]);
  if (s.type === "services") return c.photo("art:svc0");
  if (s.type === "team") return c.photo(s.members[0]?.image);
  return null;
}

function Mark({ c }: { c: Ctx }) {
  return (
    <a href="#top" className="el-mark" aria-label={c.name}>
      <Emblem c={c} />
      <span>{c.name}</span>
    </a>
  );
}

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const over = Boolean(c.photo(c.spec.hero.image));
  const heroPic = c.photo(c.spec.hero.image);
  const pics = c.nav.map((n) => sectionPhoto(c, n.id) ?? heroPic);
  const anyPic = pics.some(Boolean);
  return (
    <>
      <header className={`el-hdr hdr${over ? " is-over" : ""}`}>
        <div className="el-wrap el-bar">
          <Mark c={c} />
          <a href={cta.href} className="el-link el-hcta">
            <span>{cta.label}</span>
          </a>
          <button type="button" className="el-menu-btn menu-btn" aria-expanded="false" aria-controls="el-menu">
            <span data-label data-open={c.t.menu} data-close={c.t.close}>
              {c.t.menu}
            </span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="el-menu" className="el-menu" data-nav inert>
        <div className="el-wrap el-menu-in">
          <nav className="el-menu-nav" aria-label={c.t.menu}>
            {c.nav.map((n, k) => (
              <a key={n.id} href={`#${n.id}`} data-k={k} style={i(k)}>
                <small>{two(k + 1)}</small>
                <span>{n.label}</span>
              </a>
            ))}
          </nav>
          <div className="el-menu-side">
            {anyPic ? (
              <div className="el-menu-pics" data-menu-pics aria-hidden="true">
                {pics.map((p, k) => (p ? <img key={k} data-k={k} src={p.src} alt={p.alt} loading="lazy" decoding="async" /> : null))}
              </div>
            ) : null}
            <div className="el-menu-facts">
              <p className="el-cap">{c.name}</p>
              {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
              {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
              {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
              <NowBadge c={c} className="el-now" />
              <p style={{ marginTop: 18 }}>
                <a href={cta.href} className="el-link" style={{ color: "#f3eee6" }}>
                  <span>{cta.label}</span>
                  <Arr />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const b = c.spec.business;
  const p = c.photo(hero.image);
  const text = plain(hero.headline);
  const size = text.length > 46 ? "is-s" : text.length > 22 ? "is-m" : undefined;
  const lw = Math.max(5, ...text.split(/\s+/).map((x) => x.length));
  const parts = text.length > 60 ? 4 : text.length > 30 ? 3 : text.length > 10 ? 2 : 1;
  const { lines } = splitLines(hero.headline, parts);
  const facts = heroFacts(c).slice(0, 2);
  const place = b.city && !hero.eyebrow.includes(b.city) ? b.city : null;
  return (
    <section className={`el-hero${p ? " has-pic el-on-pic" : ""}`} aria-labelledby="el-h1">
      {p ? (
        <figure className="el-hero-media">
          <div className="el-par" data-px>
            <Pic p={p} eager sizes="100vw" />
          </div>
        </figure>
      ) : null}
      {p && hero.note ? <p className="el-hero-note el-cap">{hero.note}</p> : null}
      <div className="el-wrap el-hero-in">
        <p className="el-hero-eyebrow el-cap">
          <span>{hero.eyebrow}</span>
          {place ? <span>{place}</span> : null}
        </p>
        <h1 id="el-h1" className={size} style={css({ "--lw": lw })}>
          {lines.map((l, n) => (
            <span key={n} className="el-ln" style={i(n)}>
              <span>{l}</span>
            </span>
          ))}
        </h1>
        <div className="el-hero-foot">
          <p className="el-hero-sub" style={i(0)}>
            {hero.subheadline}
          </p>
          <div className="el-hero-ctas" style={i(1)}>
            <Btn c={c} href={hero.primaryCta.href}>
              {hero.primaryCta.label} <Arr />
            </Btn>
            {hero.secondaryCta ? (
              <a href={hero.secondaryCta.href} className="el-link">
                <span>{hero.secondaryCta.label}</span>
              </a>
            ) : null}
          </div>
          {facts.length ? (
            <dl className="el-facts" style={i(2)}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="el-cap">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <span />
          )}
        </div>
      </div>
    </section>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const line = b.tagline && plain(b.tagline) !== plain(c.spec.hero.headline) ? b.tagline : c.spec.hero.eyebrow;
  return (
    <footer className="el-foot el-dark">
      <div className="el-wrap">
        <div className="el-foot-top">
          <h2 className="el-mask" data-rv>
            <span>{em(line)}</span>
          </h2>
          <p data-rv>
            <a href={cta.href} className="btn el-btn">
              {cta.label} <Arr />
            </a>
          </p>
        </div>
        <span className="el-rule" data-rv aria-hidden="true" />
        <div className="el-foot-grid">
          <div>
            <p className="el-cap">{c.t.explore}</p>
            <nav aria-label={c.t.explore} data-nav style={{ display: "grid" }}>
              {c.nav.map((n, k) => (
                <a key={n.id} href={`#${n.id}`}>
                  <i>{two(k + 1)}</i>
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <p className="el-cap">{c.t.contact}</p>
            {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
            {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
            {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
            {b.mapsUrl ? (
              <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
                {c.t.route}
              </a>
            ) : null}
            {!b.phone && !b.email && askHref(c) ? <a href={askHref(c)!}>{cta.label}</a> : null}
          </div>
          {b.openingHours?.length ? (
            <div>
              <p className="el-cap">{c.t.hours}</p>
              {b.openingHours.slice(0, 7).map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          ) : null}
          {c.spec.footer.blurb ? (
            <div>
              <p className="el-cap">{c.name}</p>
              <span>{c.spec.footer.blurb}</span>
            </div>
          ) : null}
        </div>
        <p className="el-foot-name" aria-hidden="true" style={css({ "--n": Math.max(4, c.name.length) })}>
          <span>{c.name}</span>
        </p>
        <Legal c={c} className="el-legal" />
      </div>
    </footer>
  );
}

export const elan: Family = {
  key: "elan",
  root: "d-elan",
  fonts: ["Gilda Display", "Hanken Grotesk"],
  themeColor: "#f3eee6",
  accent: "#7a5c43",
  onAccent: "#f3eee6",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "el-wrap", eyebrow: "el-cap", btn: "el-btn", btnAlt: "el-btn-alt", btnText: "el-link" },
  Header,
  Hero,
  Footer,
  Head: (p, c) => <Head {...p} kicker={p.kicker || c.t.kick.about} />,
  sections: {
    about: (s, c) => {
      const p = c.photo(s.image);
      const side = p && s.paragraphs.length > 2 ? c.photo("art:about2") : null;
      return (
        <section className={`el-sec el-about${p ? "" : " no-pic"}`} id={s.id}>
          <div className="el-wrap">
            <Head kicker={c.t.kick.about} title={s.title} />
            <div className="el-about-grid">
              {p ? (
                <figure className="el-fig el-about-pic" data-rv>
                  <div className="el-par" data-px>
                    <Pic p={p} sizes="(min-width: 900px) 38vw, 100vw" />
                  </div>
                </figure>
              ) : null}
              <div className="el-about-copy">
                {s.paragraphs.map((x, n) => (
                  <p key={n} className={n === 0 ? "el-lead" : undefined} data-rv>
                    {x}
                  </p>
                ))}
                {s.highlights.length > 0 && (
                  <ul className="el-hl">
                    {s.highlights.map((h, n) => (
                      <li key={h} data-rv style={i(n)}>
                        <small>{two(n + 1)}</small>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {side ? (
                <figure className="el-fig el-about-side" data-rv>
                  <div className="el-par" data-px>
                    <Pic p={side} sizes="(min-width: 900px) 38vw, 100vw" />
                  </div>
                </figure>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    services: (s, c) => {
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      const any = pics.some(Boolean);
      const ask = askHref(c);
      return (
        <section className="el-sec el-services" id={s.id}>
          <div className="el-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} />
            <ol className="el-svc" data-float={any ? "" : undefined}>
              {s.items.map((it, n) => (
                <li key={n} data-rv data-k={pics[n] ? n : undefined} style={i(n % 3)}>
                  <small>{two(n + 1)}</small>
                  <h3>{it.title}</h3>
                  <div className="el-svc-body">
                    <p>{it.description}</p>
                    {it.duration || it.price ? (
                      <p className="el-svc-meta">
                        {it.duration ? <span>{it.duration}</span> : null}
                        {it.price ? <span className="z-price">{it.price}</span> : null}
                      </p>
                    ) : null}
                  </div>
                  {pics[n] ? (
                    <figure className="el-fig el-svc-thumb">
                      <Pic p={pics[n]!} sizes="(min-width: 900px) 34vw, 100vw" />
                    </figure>
                  ) : null}
                </li>
              ))}
            </ol>
            {any ? (
              <div className="el-svc-float" aria-hidden="true">
                {pics.map((p, n) => (p ? <img key={n} data-k={n} src={p.src} alt={p.alt} loading="lazy" decoding="async" /> : null))}
              </div>
            ) : null}
            {ask ? (
              <div className="el-svc-foot" data-rv>
                <span />
                <a href={ask} className="el-link">
                  <span>{w(c).cta}</span>
                  <Arr />
                </a>
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    gallery: (s, c) => {
      const pics = s.images.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));
      if (!pics.length) return null;
      const n = pics.length;
      // Pairs of photographs side by side, every fifth one across the width; a last photograph
      // without a partner beside it gets the whole width.
      const cls = (k: number) => {
        if (n === 1) return "is-solo";
        const slot = k % 7;
        if (k === n - 1 && (slot === 0 || slot === 2 || slot === 5)) return "is-wide";
        return `p${slot}`;
      };
      return (
        <section className="el-sec el-gallery" id={s.id}>
          <div className="el-wrap">
            <Head kicker={c.t.kick.gallery} title={s.title} />
            <ul className="el-pf">
              {pics.map((p, k) => {
                const cap = caption(p.alt);
                return (
                  <li key={k} id={`${s.id}-${k + 1}`} className={cls(k)} data-lb data-t={cap.t} data-m={cap.m}>
                    <figure>
                      <button type="button" className="el-pf-open" aria-label={`${w(c).view}: ${cap.t}`}>
                        <span className="el-fig" data-rv style={{ display: "block", ...i(k % 2) }}>
                          <span className="el-par" data-px style={{ display: "block" }}>
                            <Pic p={p} sizes={n === 1 || k % 7 === 4 ? "100vw" : "(min-width: 900px) 50vw, 50vw"} />
                          </span>
                        </span>
                      </button>
                      <figcaption data-rv>
                        <small>{two(k + 1)}</small>
                        <b>{cap.t}</b>
                        {cap.m ? <span>{cap.m}</span> : null}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </div>
          <div id="el-viewer" className="el-lb" role="dialog" aria-modal="true" aria-label={`${w(c).viewer}: ${plain(s.title)}`} hidden inert>
            <div className="el-wrap el-lb-top">
              <p className="el-cap">{plain(s.title)}</p>
              <button type="button" className="el-lb-close">
                {w(c).close}
              </button>
            </div>
            <div className="el-lb-stage" />
            <div className="el-wrap el-lb-foot">
              <p className="el-lb-cap" aria-live="polite">
                <b />
                <span />
              </p>
              <div className="el-lb-nav">
                <button type="button" className="el-lb-prev" aria-label={w(c).prev}>
                  <Arr />
                </button>
                <span className="el-lb-n" />
                <button type="button" className="el-lb-next" aria-label={w(c).next}>
                  <Arr />
                </button>
              </div>
            </div>
          </div>
        </section>
      );
    },
    statement: (s) => {
      // The sentence is split into words that light up as it is scrolled; marked words keep their colour.
      const words: ReactNode[] = [];
      s.title.split(/\*([^*]+)\*/).forEach((chunk, n) =>
        chunk
          .split(/\s+/)
          .filter(Boolean)
          .forEach((x) => words.push(n % 2 ? <em key={words.length}>{x}</em> : x)),
      );
      return (
        <section className="el-sec el-stm el-dark" id={s.id} data-words>
          <div className="el-wrap el-stm-in">
            <h2 className={plain(s.title).length > 120 ? "is-long" : undefined}>
              {words.map((x, k) => (
                <span key={k}>
                  <span className="el-w">{x}</span>{" "}
                </span>
              ))}
            </h2>
            {s.note ? (
              <p className="el-stm-note el-cap" data-rv>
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
        <section className={`el-sec el-show${p ? " el-on-pic" : " el-dark no-pic"}`} id={s.id}>
          <div className="el-show-stage" data-expand={p ? "" : undefined}>
            {p ? (
              <figure className="el-show-media">
                <Pic p={p} sizes="100vw" />
              </figure>
            ) : null}
            <div className="el-wrap el-show-in">
              <h2 className="el-mask" data-rv>
                <span>{em(s.title)}</span>
              </h2>
              <div className="el-show-copy">
                {s.body ? <p data-rv>{s.body}</p> : null}
                {s.cta ? (
                  <p data-rv>
                    <a href={s.cta.href} className="btn el-btn-alt">
                      {s.cta.label} <Arr />
                    </a>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      );
    },
    process: (s, c) => (
      <section className={`el-sec el-process${tone(c, s.id)}`} id={s.id}>
        <div className="el-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} />
          <ol className="el-steps" style={css({ "--n": Math.min(s.steps.length, 5) })}>
            {s.steps.map((st, n) => (
              <li key={n} data-rv style={i(n % 5)}>
                <b aria-hidden="true">{n + 1}</b>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    features: (s, c) => (
      <section className="el-sec el-features" id={s.id}>
        <div className="el-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro || undefined} />
          <ul className="el-prin">
            {s.items.map((it, n) => (
              <li key={n} data-rv style={i(n % 3)}>
                <small>{two(n + 1)}</small>
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    packages: (s, c) => {
      const ask = askHref(c);
      return (
        <section className="el-sec el-packages" id={s.id}>
          <div className="el-wrap">
            <Head kicker={c.t.kick.packages} title={s.title} intro={s.intro} />
            <div className="el-packs" style={css({ "--n": s.items.length })}>
              {s.items.map((it, n) => (
                <article key={n} className={`el-pack${it.featured ? " is-featured" : ""}`} data-rv style={i(n)}>
                  <p className="el-cap">{it.featured ? c.t.popular : two(n + 1)}</p>
                  <h3>{it.name}</h3>
                  <p className="el-pack-price">
                    {it.price ? (
                      <>
                        <b>{it.price}</b>
                        {it.unit ? <i>{it.unit}</i> : null}
                      </>
                    ) : (
                      <i>{c.t.onRequest}</i>
                    )}
                  </p>
                  {it.description ? <p>{it.description}</p> : null}
                  {it.features.length > 0 && (
                    <ul>
                      {it.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                  {ask ? (
                    <a href={ask} className="el-link" aria-label={`${w(c).cta}: ${it.name}`}>
                      <span>{w(c).cta}</span>
                      <Arr />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
            {s.note ? (
              <p className="el-note" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    team: (s, c) => {
      const pics = s.members.map((m) => c.photo(m.image));
      const any = pics.some(Boolean);
      return (
        <section className="el-sec el-team-sec" id={s.id}>
          <div className="el-wrap">
            <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} />
            <ul className={`el-team${any ? "" : " no-pic"}`}>
              {s.members.map((m, n) => (
                <li key={n}>
                  {pics[n] ? (
                    <figure className="el-fig" data-rv style={i(n % 3)}>
                      <div className="el-par" data-px>
                        <Pic p={pics[n]!} sizes="(min-width: 900px) 30vw, 50vw" />
                      </div>
                    </figure>
                  ) : null}
                  <p className="el-cap" data-rv>
                    {m.role}
                  </p>
                  <h3 data-rv>{m.name}</h3>
                  {m.bio ? <p data-rv>{m.bio}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    },
    faq: (s, c) => (
      <section className={`el-sec el-faq-sec${tone(c, s.id)}`} id={s.id}>
        <div className="el-wrap el-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="z-acc" data-acc>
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
    booking: (s, c) => {
      const opts = s.options.filter(Boolean);
      return (
        <section className="el-sec el-dark el-booking" id={s.id}>
          <div className="el-wrap el-book">
            <div className="el-book-copy">
              <Head kicker={c.t.kick.booking} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {c.spec.sections.some((x) => x.type === "hours") ? null : <Hours c={c} />}
              <Reach c={c} className="z-reach el-contact-lines" />
            </div>
            <div className="el-book-form" data-rv>
              {opts.length > 1 && opts.length <= 10 ? (
                <fieldset className="el-pick">
                  <legend className="el-cap">{w(c).pick}</legend>
                  <div data-pick>
                    {opts.map((o) => (
                      <button key={o} type="button" aria-pressed="false" data-value={o}>
                        {o}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              <DemoForm c={c} kind={s.kind} options={opts} uid={`f-${s.id}`} />
            </div>
          </div>
        </section>
      );
    },
    contact: (s, c) => {
      const showHours = !c.spec.sections.some((x) => x.type === "hours" || x.type === "booking");
      return (
        <section className="el-sec el-contact" id={s.id}>
          <div className={`el-wrap el-book${s.showForm ? "" : " is-solo"}`}>
            <div className="el-book-copy">
              <Head kicker={c.t.kick.contact} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              <Reach c={c} className="z-reach el-contact-lines" />
              {showHours ? <Hours c={c} /> : null}
            </div>
            {s.showForm ? (
              <div className="el-book-form" data-rv>
                <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    hours: (s, c) => (
      <section className={`el-sec el-hours${tone(c, s.id)}`} id={s.id}>
        <div className="el-wrap el-book">
          <div className="el-book-copy">
            <Head kicker={c.t.kick.hours} title={s.title} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <NowBadge c={c} className="el-now el-visit-now" />
            <Reach c={c} className="z-reach el-contact-lines" />
          </div>
          <div className="el-book-form">
            {c.spec.business.openingHours?.length ? (
              <Hours c={c} />
            ) : (
              <p className="el-note" data-rv>
                {c.t.hoursTbc}
              </p>
            )}
          </div>
        </div>
      </section>
    ),
    cta: (s, c) => (
      <section className={`el-sec el-cta${tone(c, s.id)}`} id={s.id}>
        <div className="el-wrap el-cta-in">
          <h2 className="el-mask" data-rv>
            <span>{em(s.title)}</span>
          </h2>
          <div className="el-cta-side">
            {s.body ? <p data-rv>{s.body}</p> : null}
            <p data-rv>
              <Btn c={c} href={s.cta.href}>
                {s.cta.label} <Arr />
              </Btn>
            </p>
          </div>
        </div>
      </section>
    ),
  },
};
