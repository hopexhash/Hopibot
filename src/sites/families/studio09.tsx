import type { CSSProperties, ReactNode } from "react";
import { NowBadge, TODAY_JS } from "./today";
import { css, DemoForm, em, heroFacts, Hours, i, Icon, Initial, Legal, long, offerWords, Pic, Reach, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";

/**
 * Studio 09: an original template (no portfolio demo). A loud, poster-like creative studio:
 * off-white paper with two signal colours used as big blocks (electric blue and hot coral),
 * Unbounded set huge and tight, Space Grotesk for reading, and everything else made of
 * stickers: pills, round labels and taped bands that sit slightly crooked on the page.
 * Navigation is a black spine on the left edge with the sections written sideways (desktop),
 * a coral "Menu" button that opens the page into a full blue circle, and a sideways tab with
 * the main call to action on the right edge. The opening headline is built from loose letters
 * that drop in, jump away from the pointer and drift apart while scrolling, on a broken grid
 * with sticker facts and a tilted print with a rotating round button. Services are a playful
 * index on blue where the visitor collects services on a list that fills in the request form;
 * the work hangs as tilted, overlapping prints that slide sideways while you scroll down on
 * large screens and open in a viewer (deep-linkable); the point of view lights up word by word
 * on coral and the approach is a staircase of coloured cards. Every motion is real behaviour
 * and stops with reduced motion. Made for creative and marketing agencies, design and content
 * studios, photographers and other makers who want to be seen.
 */

const CSS = `
.d-studio09{--paper:#f4f2ec;--paper2:#e8e5da;--white:#ffffff;--ink:#14141a;--ink2:#2a2a33;--dim:#55545e;--blue:#2f3cff;--blue-d:#2330d9;--coral:#ff5c49;--line:rgba(20,20,26,.16);--line-w:rgba(255,255,255,.3);--pad:clamp(16px,4.2vw,64px);--rail:0px;--ind:0px;--disp:"Unbounded","Arial Black",system-ui,sans-serif;--body:"Space Grotesk",system-ui,sans-serif;--spring:cubic-bezier(.34,1.7,.5,1);--ease:cubic-bezier(.22,1,.36,1);--r:22px;--z-bg2:var(--white);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--blue);--z-on-accent:#ffffff;--z-display:var(--disp);--z-display-weight:700;--z-radius:22px;--z-field-radius:14px;--z-ico-radius:50%;--z-sec:clamp(84px,11vw,176px);--z-h3:clamp(19px,1.7vw,26px);--z-statement:clamp(28px,4.4vw,72px);background:var(--paper);color:var(--ink);font-family:var(--body);font-size:clamp(16px,1.05vw,18px);font-weight:400;line-height:1.6;padding-left:var(--rail)}
@media (min-width:960px){.d-studio09{--ind:min(8vw,150px)}}
@media (min-width:1100px){.d-studio09{--rail:64px}}
.d-studio09 ::selection{background:var(--coral);color:var(--ink)}
.d-studio09 h1,.d-studio09 h2,.d-studio09 h3{font-family:var(--disp);font-weight:700;letter-spacing:-.045em;line-height:.98;overflow-wrap:break-word}
.d-studio09 h2{--fs:clamp(34px,6.2vw,100px);font-size:min(var(--fs),calc((100vw - var(--rail) - var(--pad) * 2) / (var(--lw,8) * .74)))}
.d-studio09 h2.is-long{--fs:clamp(28px,4.2vw,66px);line-height:1.02}
.d-studio09 h3{font-weight:600;letter-spacing:-.03em;line-height:1.12}
.d-studio09 em{font-style:normal}
.d-studio09 h2 em,.d-studio09 h3 em,.d-studio09 .s9-hl{padding:0 .06em;background:linear-gradient(var(--coral),var(--coral)) 0 92%/100% .36em no-repeat;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.d-studio09 .s9-blue h2 em,.d-studio09 .s9-blue h3 em{background-image:linear-gradient(var(--coral),var(--coral))}
.d-studio09 a,.d-studio09 button{-webkit-tap-highlight-color:transparent}
.d-studio09 :focus-visible{outline:3px solid var(--blue);outline-offset:3px}
.d-studio09 .s9-blue :focus-visible,.d-studio09 .s9-foot :focus-visible,.d-studio09 .s9-menu :focus-visible{outline-color:var(--coral)}
.d-studio09 .s9-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.d-studio09 .s9-wrap{position:relative;width:min(100%,1520px);margin-inline:auto;padding-inline:var(--pad)}
.d-studio09 .s9-sec{position:relative;padding-block:var(--z-sec)}
.d-studio09 .s9-blue{background:var(--blue);color:var(--white);--z-ink:#ffffff;--z-dim:rgba(255,255,255,.8);--z-line:var(--line-w)}
.d-studio09 .s9-coral{background:var(--coral);color:var(--ink)}
.d-studio09 .s9-ink{background:var(--ink);color:var(--white)}
.d-studio09 .s9-star{display:inline-block;flex:none;width:1em;height:1em}
@keyframes s9-spin{to{rotate:360deg}}
@keyframes s9-run{to{transform:translateX(-50%)}}
@keyframes s9-in{from{opacity:0;transform:translateY(.55em) rotate(var(--r0,0deg))}}

/* stickers */
.d-studio09 .s9-kick{display:inline-flex;align-items:center;gap:9px;padding:8px 16px 8px 11px;border:2px solid currentColor;border-radius:999px;font:600 13px/1.1 var(--body);letter-spacing:.08em;text-transform:uppercase;rotate:-2deg;transition:rotate .5s var(--spring)}
.d-studio09 .s9-kick:hover{rotate:2deg}
.d-studio09 .s9-kick .s9-star{color:var(--coral);animation:s9-spin 9s linear infinite}
.d-studio09 .s9-blue .s9-kick{background:var(--coral);border-color:var(--ink);color:var(--ink)}
.d-studio09 .s9-blue .s9-kick .s9-star,.d-studio09 .s9-coral .s9-kick .s9-star{color:var(--blue)}
.d-studio09 .s9-coral .s9-kick{background:var(--white)}
.d-studio09 .s9-stk{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:2px solid var(--ink);border-radius:999px;background:var(--white);color:var(--ink);font-weight:600;line-height:1.25;rotate:var(--tilt,-2deg);box-shadow:3px 3px 0 var(--ink);transition:rotate .5s var(--spring),scale .5s var(--spring)}
.d-studio09 .s9-stk:hover{rotate:0deg;scale:1.05}
.d-studio09 .s9-stk.is-blue{background:var(--blue);color:var(--white)}
.d-studio09 .s9-stk.is-coral{background:var(--coral)}
.d-studio09 .s9-stk.is-ink{background:var(--ink);color:var(--white);box-shadow:3px 3px 0 var(--coral)}

/* buttons */
.d-studio09 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 26px;border:2px solid var(--ink);border-radius:999px;font:600 14px/1.1 var(--disp);letter-spacing:-.01em;text-align:center;transition:translate .25s var(--ease),box-shadow .25s var(--ease),background-color .25s,color .25s}
.d-studio09 .btn svg,.d-studio09 .s9-link svg{flex:none;width:18px;height:18px}
.d-studio09 .s9-btn{background:var(--ink);color:var(--white);box-shadow:4px 4px 0 var(--coral)}
.d-studio09 .s9-btn:hover{translate:-2px -2px;box-shadow:7px 7px 0 var(--coral)}
.d-studio09 .s9-btn:active{translate:3px 3px;box-shadow:0 0 0 var(--coral)}
.d-studio09 .s9-btn-alt{background:transparent;color:inherit;border-color:currentColor}
.d-studio09 .s9-btn-alt:hover{background:var(--ink);border-color:var(--ink);color:var(--white)}
.d-studio09 .s9-blue .s9-btn,.d-studio09 .s9-foot .s9-btn{background:var(--coral);color:var(--ink);box-shadow:4px 4px 0 var(--ink)}
.d-studio09 .s9-blue .s9-btn:hover,.d-studio09 .s9-foot .s9-btn:hover{box-shadow:7px 7px 0 var(--ink)}
.d-studio09 .s9-blue .s9-btn-alt:hover{background:var(--white);border-color:var(--white);color:var(--blue)}
.d-studio09 .s9-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px;transition:gap .3s var(--spring)}
.d-studio09 .s9-link:hover{gap:14px}

/* header: logo sticker, round menu button, spine and side tab */
.d-studio09 .s9-hdr{position:fixed;top:0;left:0;right:0;z-index:60;height:0}
.d-studio09 .s9-logo{position:fixed;top:14px;left:14px;z-index:61;display:inline-flex;align-items:center;gap:10px;max-width:min(calc(100vw - 112px),440px);min-height:50px;padding:7px 20px 7px 7px;border-radius:999px;background:var(--ink);color:var(--white);rotate:-3deg;box-shadow:3px 3px 0 var(--coral);transition:rotate .5s var(--spring),scale .5s var(--spring)}
.d-studio09 .s9-logo:hover{rotate:1.5deg;scale:1.04}
.d-studio09 .s9-logo i{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;background:var(--coral);color:var(--ink);font:800 15px/1 var(--disp);font-style:normal;overflow:hidden}
.d-studio09 .s9-logo b{min-width:0;overflow:hidden;font:700 15px/1.1 var(--disp);letter-spacing:-.02em;white-space:nowrap;text-overflow:ellipsis}
.d-studio09 .s9-menu-btn{position:fixed;top:12px;right:12px;z-index:62;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;width:70px;height:70px;padding:0;border:2px solid var(--ink);border-radius:50%;background:var(--coral);color:var(--ink);box-shadow:3px 3px 0 var(--ink);transition:background-color .3s,scale .45s var(--spring),rotate .5s var(--spring)}
.d-studio09 .s9-menu-btn:hover{scale:1.07;rotate:-10deg}
.d-studio09 .s9-menu-btn span{font:700 12px/1 var(--disp);letter-spacing:.02em;text-transform:uppercase}
.d-studio09 .s9-menu-btn i{position:relative;display:block;width:24px;height:10px}
.d-studio09 .s9-menu-btn i::before,.d-studio09 .s9-menu-btn i::after{content:"";position:absolute;left:0;right:0;height:2px;border-radius:2px;background:currentColor;transition:translate .4s var(--spring),rotate .4s var(--spring)}
.d-studio09 .s9-menu-btn i::before{top:0}
.d-studio09 .s9-menu-btn i::after{bottom:0}
.d-studio09.menu-open .s9-menu-btn{background:var(--white)}
.d-studio09.menu-open .s9-menu-btn i::before{translate:0 4px;rotate:45deg}
.d-studio09.menu-open .s9-menu-btn i::after{translate:0 -4px;rotate:-45deg}
@media (min-width:900px){.d-studio09 .s9-logo{top:22px;left:calc(var(--rail) + 18px)}.d-studio09 .s9-menu-btn{top:18px;right:20px;width:84px;height:84px}}
.d-studio09 .s9-rail,.d-studio09 .s9-tab{display:none}
@media (min-width:1100px){
.d-studio09 .s9-logo{left:22px}
.d-studio09 .s9-rail{position:fixed;top:0;bottom:0;left:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;width:var(--rail);padding:104px 0 28px;background:var(--ink);color:var(--white)}
.d-studio09 .s9-rail-in{display:flex;gap:4px;max-height:100%;overflow:hidden;writing-mode:vertical-rl;transform:rotate(180deg)}
.d-studio09 .s9-rail a{position:relative;display:flex;align-items:center;min-width:44px;padding:10px 0;font:600 12px/1 var(--disp);letter-spacing:0;white-space:nowrap;color:rgba(255,255,255,.7);transition:color .3s}
.d-studio09 .s9-rail a:hover,.d-studio09 .s9-rail a[aria-current="true"]{color:var(--white)}
.d-studio09 .s9-rail a::after{content:"";position:absolute;left:50%;top:-4px;width:7px;height:7px;border-radius:50%;background:var(--coral);translate:-50% 0;scale:0;transition:scale .4s var(--spring)}
.d-studio09 .s9-rail a[aria-current="true"]::after{scale:1}
.d-studio09 .s9-tab{position:fixed;top:50%;right:0;z-index:50;display:flex;align-items:center;gap:10px;padding:22px 13px;border:2px solid var(--ink);border-right:0;border-radius:0 16px 16px 0;background:var(--coral);color:var(--ink);font:700 13px/1 var(--disp);writing-mode:vertical-rl;transform:translateY(-50%) rotate(180deg);transition:padding .35s var(--spring),background-color .3s}
.d-studio09 .s9-tab:hover{padding-left:20px;background:var(--white)}
.d-studio09 .s9-tab svg{width:16px;height:16px;rotate:90deg}
}

/* full-screen menu that opens as a circle from the button */
.d-studio09 .s9-menu{position:fixed;inset:0;z-index:58;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:32px;padding:112px var(--pad) 110px calc(var(--pad) + var(--rail));overflow-y:auto;background:var(--blue);color:var(--white);clip-path:circle(0px at calc(100% - 47px) 47px);visibility:hidden;transition:clip-path .8s var(--ease),visibility 0s .8s}
.d-studio09 .s9-menu.is-open{clip-path:circle(160vmax at calc(100% - 47px) 47px);visibility:visible;transition:clip-path .8s var(--ease)}
.d-studio09 .s9-menu nav{display:grid;align-content:center;justify-items:start;gap:clamp(2px,1vw,10px)}
.d-studio09 .s9-menu nav a{display:flex;align-items:flex-start;gap:clamp(10px,1.6vw,22px);font:700 min(clamp(32px,7.4vw,96px),calc((100vw - var(--rail) - var(--pad) * 2 - 56px) / (var(--lw,8) * .76)))/1.04 var(--disp);letter-spacing:-.05em;opacity:0;translate:0 50px;rotate:-5deg;transition:opacity .5s,translate .7s var(--spring),rotate .7s var(--spring);transition-delay:0s}
.d-studio09 .s9-menu.is-open nav a{opacity:1;translate:0 0;rotate:0deg;transition-delay:calc(.18s + var(--i,0) * 70ms)}
.d-studio09 .s9-menu nav a small{display:grid;place-items:center;flex:none;width:42px;height:42px;margin-top:.12em;border:2px solid var(--ink);border-radius:50%;background:var(--coral);color:var(--ink);font:700 13px/1 var(--disp);letter-spacing:0}
.d-studio09 .s9-menu nav a b{font-weight:inherit;padding:0 .06em;background:linear-gradient(var(--coral),var(--coral)) 0 92%/0% .3em no-repeat;transition:background-size .45s var(--ease)}
.d-studio09 .s9-menu nav a:hover b,.d-studio09 .s9-menu nav a:focus-visible b{background-size:100% .3em}
.d-studio09 .s9-menu-foot{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px;padding-top:24px;border-top:2px solid var(--line-w);font-weight:500}
.d-studio09 .s9-menu-foot a:not(.btn){display:inline-flex;align-items:center;min-height:44px;text-decoration:underline;text-underline-offset:5px}
.d-studio09 .s9-menu-foot .btn{margin-left:auto}
.d-studio09 .s9-now{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border:2px solid currentColor;border-radius:999px;font-size:13px;font-weight:600}
.d-studio09 .s9-now::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--coral)}
.d-studio09 .s9-now.is-open::before{background:#38e08b}
@media (max-width:640px){.d-studio09 .s9-menu-foot .btn{margin-left:0;width:100%}}

/* opening */
.d-studio09 .s9-hero{position:relative;z-index:2;padding:clamp(112px,12vw,170px) 0 0;overflow-x:clip}
.d-studio09 .s9-hero-top{display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px;margin-bottom:clamp(20px,3vw,44px)}
.d-studio09 .s9-hero-top .s9-stk:nth-child(2){--tilt:3deg}
.d-studio09 .s9-h1{--fs:clamp(48px,15vw,188px);font-size:min(var(--fs),calc((100vw - var(--rail) - var(--pad) * 2 - var(--ind)) / (var(--lw,8) * .76)));font-weight:800;line-height:.94;letter-spacing:-.055em}
.d-studio09 .s9-h1.is-m{--fs:clamp(40px,11vw,144px)}
.d-studio09 .s9-h1.is-s{--fs:clamp(34px,8.6vw,108px);line-height:.98}
.d-studio09 .s9-ln{display:block;translate:calc(var(--hp,0) * var(--dir,1) * 7vw) 0;will-change:translate}
.d-studio09 .s9-ln:nth-child(even){padding-left:var(--ind)}
.d-studio09 .s9-w{display:inline-block;white-space:nowrap}
.d-studio09 .s9-l{display:inline-block;transition:translate .9s var(--spring),rotate .9s var(--spring),color .5s}
.d-studio09 .s9-w.is-em .s9-l{color:var(--blue)}
.d-studio09 .s9-l.is-hit{translate:0 var(--y,-.12em);rotate:var(--r,8deg);color:var(--coral);transition-duration:.16s}
.d-studio09 .s9-w.is-em .s9-l.is-hit,.d-studio09 .s9-l.is-hit:nth-child(3n){color:var(--blue)}
.demo-js .d-studio09 .s9-h1 .s9-l{animation:s9-in .95s var(--spring) both;animation-delay:calc(var(--d,0) * 26ms + .12s)}
.d-studio09 .s9-hero-low{display:grid;gap:clamp(30px,5vw,48px);margin-top:clamp(30px,4.4vw,64px)}
.d-studio09 .s9-lede{max-width:42ch;font-size:clamp(17px,1.4vw,22px);line-height:1.5;font-weight:500}
.d-studio09 .s9-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-top:28px}
.d-studio09 .s9-facts{display:flex;flex-wrap:wrap;align-content:start;gap:14px 12px}
.d-studio09 .s9-fact{display:grid;gap:3px;padding:12px 18px;border-radius:18px;box-shadow:3px 3px 0 var(--ink)}
.d-studio09 .s9-fact dt{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;opacity:.82}
.d-studio09 .s9-fact dd{margin:0;font-weight:600;line-height:1.3}
.d-studio09 .s9-fact dd a{text-decoration:underline;text-underline-offset:3px}
.d-studio09 .s9-fact:nth-child(1){--tilt:-3deg}
.d-studio09 .s9-fact:nth-child(2){--tilt:2deg}
.d-studio09 .s9-fact:nth-child(3){--tilt:-1deg}
.d-studio09 .s9-print{position:relative;justify-self:end;width:min(84%,440px);margin-right:clamp(4px,2vw,24px)}
.d-studio09 .s9-print::before{content:"";position:absolute;inset:10% -6% -5% 12%;border-radius:var(--r);background:var(--blue);rotate:-5deg}
.d-studio09 .s9-print figure{position:relative;overflow:hidden;aspect-ratio:4/5;border:2px solid var(--ink);border-radius:var(--r);background:var(--paper2);rotate:3.5deg;transition:rotate .6s var(--spring)}
.d-studio09 .s9-print:hover figure{rotate:1deg}
.d-studio09 .s9-print img{width:100%;height:100%;object-fit:cover}
.d-studio09 .s9-print .s9-stk{position:absolute;top:-16px;right:-6px;z-index:2;--tilt:6deg}
.d-studio09 .s9-print .s9-orb{position:absolute;left:-36px;bottom:-30px;z-index:2}
.d-studio09 .s9-hero-orb{justify-self:start}
@media (min-width:960px){
.d-studio09 .s9-hero-low{grid-template-columns:minmax(0,5fr) minmax(0,3fr) minmax(0,4fr);align-items:start}
.d-studio09 .s9-hero-low.no-pic{grid-template-columns:minmax(0,6fr) minmax(0,3fr) minmax(0,3fr)}
.d-studio09 .s9-facts{flex-direction:column;align-items:flex-start;padding-top:6px}
.d-studio09 .s9-print{margin-top:clamp(-120px,-7vw,-40px)}
.d-studio09 .s9-hero-orb{justify-self:center;margin-top:-20px}
}
@media (max-width:959px){.d-studio09 .s9-print{justify-self:center;width:min(84%,440px);margin-top:12px}.d-studio09 .s9-print .s9-orb{left:-22px;bottom:-26px}}

/* round rotating button */
.d-studio09 .s9-orb{position:relative;display:grid;place-items:center;width:var(--orb,132px);aspect-ratio:1;border:2px solid var(--ink);border-radius:50%;background:var(--coral);color:var(--ink);box-shadow:4px 4px 0 var(--ink);transition:scale .5s var(--spring),box-shadow .3s}
.d-studio09 .s9-orb:hover{scale:1.08;box-shadow:7px 7px 0 var(--ink)}
.d-studio09 .s9-orb svg.s9-orb-ring{position:absolute;inset:6%;width:88%;height:88%;animation:s9-spin 18s linear infinite;overflow:visible}
.d-studio09 .s9-orb:hover svg.s9-orb-ring{animation-duration:5s}
.d-studio09 .s9-orb text{font:700 10px var(--body);letter-spacing:.06em;text-transform:uppercase;fill:currentColor}
.d-studio09 .s9-orb-mid{display:grid;place-items:center;width:38%;aspect-ratio:1;border-radius:50%;background:var(--ink);color:var(--white);transition:rotate .5s var(--spring)}
.d-studio09 .s9-orb:hover .s9-orb-mid{rotate:45deg}
.d-studio09 .s9-orb-mid svg{width:46%;height:46%}
.d-studio09 .s9-orb.is-big{--orb:clamp(170px,20vw,250px)}

/* taped bands */
.d-studio09 .s9-tape{position:relative;height:clamp(130px,15vw,210px);margin:clamp(36px,5vw,72px) 0 calc(clamp(130px,15vw,210px) / -2);overflow:clip;pointer-events:none}
.d-studio09 .s9-hero:not(:has(.s9-tape)){padding-bottom:clamp(64px,7vw,110px)}
.d-studio09 .s9-band{position:absolute;left:-8%;right:-8%;top:50%;display:flex;overflow:hidden;padding:clamp(12px,1.3vw,18px) 0;border-block:2px solid var(--ink);font:700 clamp(18px,2.2vw,32px)/1 var(--disp);letter-spacing:-.03em;white-space:nowrap}
.d-studio09 .s9-band.is-a{z-index:1;background:var(--coral);color:var(--ink);rotate:-3.5deg;translate:0 -50%}
.d-studio09 .s9-band.is-b{background:var(--blue);color:var(--white);rotate:2.6deg;translate:0 -50%}
.d-studio09 .s9-band-track{display:flex;flex:none;animation:s9-run 46s linear infinite}
.d-studio09 .s9-band.is-b .s9-band-track{animation-direction:reverse;animation-duration:58s}
.d-studio09 .s9-band span{display:inline-flex;align-items:center;gap:.7em;padding-right:.7em}
.d-studio09 .s9-band .s9-star{width:.8em;height:.8em}

/* section heads */
.d-studio09 .s9-head{display:grid;gap:22px;justify-items:start;margin-bottom:clamp(40px,6vw,88px)}
.d-studio09 .s9-head>p:not(.s9-kick){max-width:54ch;font-size:clamp(16.5px,1.2vw,19px);color:var(--z-dim)}
@media (min-width:1000px){.d-studio09 .s9-head.is-split{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:end;column-gap:clamp(40px,6vw,96px)}.d-studio09 .s9-head.is-split .s9-kick{grid-column:1/-1}.d-studio09 .s9-head.is-split>p:not(.s9-kick){padding-bottom:.4em}}

/* services: the index on blue, with a list that fills in the request form */
.d-studio09 .s9-index{border-top:2px solid var(--white)}
.d-studio09 .s9-row{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px clamp(14px,2.6vw,40px);align-items:center;padding:clamp(18px,2.4vw,34px) clamp(6px,1.2vw,18px);border-bottom:2px solid var(--white);isolation:isolate;transition:color .3s}
.d-studio09 .s9-row::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--coral);transform:scaleY(0);transform-origin:50% 100%;transition:transform .45s var(--ease)}
.d-studio09 .s9-row:hover,.d-studio09 .s9-row:focus-within{color:var(--ink)}
.d-studio09 .s9-row:hover::before,.d-studio09 .s9-row:focus-within::before{transform:none}
.d-studio09 .s9-row-n{display:grid;place-items:center;grid-row:1/span 2;align-self:start;width:clamp(44px,4vw,60px);aspect-ratio:1;border:2px solid currentColor;border-radius:50%;font:700 13px/1 var(--disp);transition:rotate .5s var(--spring),background-color .3s}
.d-studio09 .s9-row:hover .s9-row-n{rotate:-14deg;background:var(--white)}
.d-studio09 .s9-row h3{font-size:clamp(24px,3.5vw,56px);letter-spacing:-.05em;line-height:1;transition:translate .55s var(--spring)}
.d-studio09 .s9-row:hover h3{translate:12px 0}
.d-studio09 .s9-row-body{display:grid;gap:10px;grid-column:2}
.d-studio09 .s9-row-body p{max-width:60ch;opacity:.86}
.d-studio09 .s9-row-meta{display:flex;flex-wrap:wrap;gap:8px}
.d-studio09 .s9-row-meta span{padding:4px 12px;border:2px solid currentColor;border-radius:999px;font-size:14px;font-weight:600;white-space:nowrap}
.d-studio09 .s9-row-side{display:flex;align-items:center;gap:clamp(12px,2vw,28px);grid-column:3;grid-row:1/span 2}
.d-studio09 .s9-thumb{flex:none;width:clamp(84px,8.4vw,136px);aspect-ratio:1;overflow:hidden;border:2px solid var(--ink);border-radius:18px;background:var(--paper2);rotate:-8deg;scale:.001;transition:scale .55s var(--spring),rotate .55s var(--spring)}
.d-studio09 .s9-thumb img{width:100%;height:100%;object-fit:cover}
.d-studio09 .s9-row:hover .s9-thumb,.d-studio09 .s9-row:focus-within .s9-thumb{scale:1;rotate:5deg}
.d-studio09 .s9-pick{display:inline-flex;align-items:center;gap:9px;min-height:46px;padding:0 18px 0 8px;border:2px solid currentColor;border-radius:999px;background:transparent;font:600 13px/1 var(--disp);white-space:nowrap;transition:background-color .25s,color .25s,border-color .25s}
.d-studio09 .s9-pick i{position:relative;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:currentColor}
.d-studio09 .s9-pick i::before,.d-studio09 .s9-pick i::after{content:"";position:absolute;width:12px;height:2px;background:var(--blue);transition:rotate .4s var(--spring),width .3s,translate .3s}
.d-studio09 .s9-pick i::after{rotate:90deg}
.d-studio09 .s9-row:hover .s9-pick i::before,.d-studio09 .s9-row:hover .s9-pick i::after,.d-studio09 .s9-row:focus-within .s9-pick i::before,.d-studio09 .s9-row:focus-within .s9-pick i::after{background:var(--coral)}
.d-studio09 .s9-pick[aria-pressed="true"]{background:var(--white);border-color:var(--white);color:var(--ink)}
.d-studio09 .s9-row:hover .s9-pick[aria-pressed="true"],.d-studio09 .s9-row:focus-within .s9-pick[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--white)}
.d-studio09 .s9-pick[aria-pressed="true"] i::before{width:7px;rotate:45deg;translate:-4px 2px}
.d-studio09 .s9-pick[aria-pressed="true"] i::after{width:13px;rotate:-45deg;translate:2px 0}
.d-studio09 .s9-pick .s9-on{display:none}
.d-studio09 .s9-pick[aria-pressed="true"] .s9-on{display:inline}
.d-studio09 .s9-pick[aria-pressed="true"] .s9-off{display:none}
.d-studio09 .s9-tray{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 20px;margin-top:clamp(28px,4vw,48px);padding:14px 14px 14px 26px;border:2px solid var(--white);border-radius:999px;transition:background-color .3s,color .3s,border-color .3s}
.d-studio09 .s9-tray p{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;min-width:0;font-weight:500}
.d-studio09 .s9-tray b{display:inline-grid;place-items:center;min-width:34px;height:34px;padding:0 8px;border-radius:999px;background:var(--white);color:var(--blue);font:700 14px/1 var(--disp)}
.d-studio09 .s9-tray.has{background:var(--white);border-color:var(--white);color:var(--ink)}
.d-studio09 .s9-tray.has b{background:var(--coral);color:var(--ink)}
.d-studio09 .s9-tray.has .s9-btn{background:var(--ink);color:var(--white);border-color:var(--ink);box-shadow:4px 4px 0 var(--coral)}
@media (hover:none){.d-studio09 .s9-thumb{scale:1;rotate:4deg}}
@media (max-width:759px){
.d-studio09 .s9-row{grid-template-columns:auto minmax(0,1fr)}
.d-studio09 .s9-row-side{grid-column:2;grid-row:auto;justify-content:space-between}
.d-studio09 .s9-thumb{width:72px;border-radius:14px;order:2}
.d-studio09 .s9-tray{border-radius:24px;padding:18px}
.d-studio09 .s9-tray .btn{width:100%}
}

/* the work wall: tilted prints; on large screens they slide sideways while scrolling */
.d-studio09 .s9-work{position:relative;padding-block:var(--z-sec);overflow-x:clip}
.d-studio09 .s9-wall-pin{position:relative}
.d-studio09 .s9-wall-track{display:grid;gap:0;padding-inline:var(--pad);width:min(100%,1520px);margin-inline:auto}
.d-studio09 .s9-wall-head{display:grid;gap:22px;justify-items:start;margin-bottom:clamp(36px,5vw,64px)}
.d-studio09 .s9-wall-head p.s9-wall-hint{display:none}
.d-studio09 .s9-card{position:relative;display:block;width:86%;margin:0;padding:0;border:0;background:none;text-align:left;cursor:zoom-in;z-index:var(--z,1)}
.d-studio09 .s9-card:nth-of-type(even){margin-left:auto}
.d-studio09 .s9-card+.s9-card{margin-top:-22px}
.d-studio09 .s9-card-in{position:relative;display:block;overflow:hidden;aspect-ratio:var(--ar,4/5);border:2px solid var(--ink);border-radius:18px;background:var(--paper2);rotate:var(--tilt,0deg);box-shadow:0 0 0 var(--blue);transition:rotate .55s var(--spring),scale .55s var(--spring),box-shadow .4s var(--ease)}
.d-studio09 .s9-card img{width:100%;height:100%;object-fit:cover;transition:scale .8s var(--ease)}
.d-studio09 .s9-card:hover .s9-card-in,.d-studio09 .s9-card:focus-visible .s9-card-in{rotate:0deg;scale:1.03;box-shadow:10px 10px 0 var(--blue)}
.d-studio09 .s9-card:hover img{scale:1.06}
.d-studio09 .s9-card:focus-visible{outline:none}
.d-studio09 .s9-card:focus-visible .s9-card-in{outline:3px solid var(--blue);outline-offset:4px}
.d-studio09 .s9-card-n{position:absolute;top:-12px;left:-8px;z-index:2;display:grid;place-items:center;width:46px;height:46px;border:2px solid var(--ink);border-radius:50%;background:var(--coral);color:var(--ink);font:700 13px/1 var(--disp);rotate:-10deg;transition:rotate .5s var(--spring)}
.d-studio09 .s9-card:hover .s9-card-n{rotate:12deg}
.d-studio09 .s9-card:nth-of-type(3n+2) .s9-card-n{background:var(--blue);color:var(--white)}
.d-studio09 .s9-wall-meta{display:none}
@media (min-width:760px){
.d-studio09 .s9-wall-track{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(24px,4vw,56px)}
.d-studio09 .s9-wall-head{grid-column:1/-1}
.d-studio09 .s9-card,.d-studio09 .s9-card:nth-of-type(even){width:100%;margin:0}
.d-studio09 .s9-card+.s9-card{margin-top:0}
.d-studio09 .s9-card:nth-of-type(even){translate:0 clamp(40px,7vw,110px)}
.d-studio09 .s9-card{margin-bottom:clamp(20px,3vw,40px)}
}
@media (min-width:1000px){.d-studio09 .s9-work:not(.is-film) .s9-wall-track{grid-template-columns:repeat(3,minmax(0,1fr))}.d-studio09 .s9-work:not(.is-film) .s9-card:nth-of-type(even){translate:0 0}.d-studio09 .s9-work:not(.is-film) .s9-card:nth-of-type(3n+2){translate:0 clamp(50px,6vw,100px)}}
.d-studio09 .s9-work.is-film{padding:0}
.d-studio09 .s9-work.is-film .s9-wall-pin{position:sticky;top:0;display:flex;align-items:center;height:100vh;height:100svh;overflow:hidden}
.d-studio09 .s9-work.is-film .s9-wall-track{display:flex;align-items:center;width:max-content;margin:0;padding:0 clamp(140px,14vw,240px) 0 var(--pad);translate:calc(var(--x,0) * -1px) 0;will-change:translate}
.d-studio09 .s9-work.is-film .s9-wall-head{flex:none;width:clamp(360px,32vw,520px);margin:0 clamp(40px,5vw,90px) 0 0}
.d-studio09 .s9-work.is-film .s9-wall-head p.s9-wall-hint{display:inline-flex;align-items:center;gap:10px;font-weight:600}
.d-studio09 .s9-work.is-film .s9-wall-hint svg{width:22px;height:22px;animation:s9-nudge 1.6s var(--ease) infinite}
@keyframes s9-nudge{50%{translate:8px 0}}
.d-studio09 .s9-work.is-film .s9-card{flex:none;width:auto;height:var(--h,56vh);aspect-ratio:var(--ar,4/5);margin:0 0 0 -2.4vw;translate:0 var(--oy,0)}
.d-studio09 .s9-work.is-film .s9-wall-head+.s9-card{margin-left:0}
.d-studio09 .s9-work.is-film .s9-card-in{height:100%;aspect-ratio:auto}
.d-studio09 .s9-work.is-film .s9-card:hover{z-index:20}
.d-studio09 .s9-work.is-film .s9-wall-meta{position:absolute;left:var(--pad);bottom:clamp(28px,5vh,56px);display:flex;align-items:center;gap:16px;width:min(420px,40vw)}
.d-studio09 .s9-wall-meta b{font:700 14px/1 var(--disp);white-space:nowrap}
.d-studio09 .s9-wall-meta span{position:relative;flex:1;height:4px;border-radius:4px;background:var(--line);overflow:hidden}
.d-studio09 .s9-wall-meta span i{position:absolute;inset:0;background:var(--blue);transform-origin:0 50%;transform:scaleX(var(--f,0))}

/* viewer */
.d-studio09 .s9-lb{width:min(calc(100% - 24px),1180px);max-width:none;max-height:calc(100dvh - 24px);margin:auto;padding:0;border:2px solid var(--ink);border-radius:24px;background:var(--paper);color:var(--ink);overflow:hidden}
.d-studio09 .s9-lb::backdrop{background:rgba(20,20,26,.84)}
.d-studio09 .s9-lb[open]{animation:s9-pop .45s var(--spring)}
@keyframes s9-pop{from{opacity:0;scale:.92;rotate:-2deg}}
.d-studio09 .s9-lb-in{display:grid;grid-template-rows:minmax(0,1fr) auto;max-height:calc(100dvh - 28px)}
.d-studio09 .s9-lb-fig{display:grid;place-items:center;min-height:0;margin:0;background:var(--ink)}
.d-studio09 .s9-lb-fig img{width:100%;height:100%;max-height:calc(100dvh - 150px);object-fit:contain}
.d-studio09 .s9-lb-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:14px 16px 14px 22px}
.d-studio09 .s9-lb-cap{flex:1 1 260px;min-width:0;font-weight:500}
.d-studio09 .s9-lb-n{font:700 14px/1 var(--disp)}
.d-studio09 .s9-lb-nav{display:flex;gap:10px}
.d-studio09 .s9-lb button{display:grid;place-items:center;width:48px;height:48px;padding:0;border:2px solid var(--ink);border-radius:50%;background:var(--white);color:var(--ink);transition:background-color .25s,scale .4s var(--spring)}
.d-studio09 .s9-lb button:hover{background:var(--coral);scale:1.06}
.d-studio09 .s9-lb button svg{width:20px;height:20px}
.d-studio09 .s9-lb .s9-lb-x{position:absolute;top:12px;right:12px;z-index:2;background:var(--coral)}

/* about */
.d-studio09 .s9-about{display:grid;gap:clamp(48px,6vw,100px)}
.d-studio09 .s9-about-copy{display:grid;gap:22px;align-content:start}
.d-studio09 .s9-about-copy .s9-head{margin-bottom:10px}
.d-studio09 .s9-about-copy>p{max-width:58ch;color:var(--dim)}
.d-studio09 .s9-about-copy>p.s9-lead{font-size:clamp(19px,1.55vw,25px);line-height:1.45;font-weight:500;color:var(--ink)}
.d-studio09 .s9-collage{position:relative;padding:clamp(10px,2vw,30px)}
.d-studio09 .s9-collage figure{overflow:hidden;aspect-ratio:4/5;border:2px solid var(--ink);border-radius:var(--r);rotate:2.5deg;box-shadow:-14px 14px 0 var(--coral)}
.d-studio09 .s9-collage img{width:100%;height:100%;object-fit:cover}
.d-studio09 .s9-tags{display:flex;flex-wrap:wrap;gap:14px 10px;margin-top:34px}
.d-studio09 .s9-tags li:nth-child(4n+1){--tilt:-3deg}
.d-studio09 .s9-tags li:nth-child(4n+2){--tilt:2.5deg}
.d-studio09 .s9-tags li:nth-child(4n+3){--tilt:-1.5deg}
.d-studio09 .s9-tags li:nth-child(4n){--tilt:4deg}
.d-studio09 .s9-collage.is-solo{display:grid;align-content:center;min-height:100%;padding:clamp(28px,4vw,56px);border:2px solid var(--ink);border-radius:var(--r);background:var(--blue);rotate:-1.5deg;box-shadow:10px 10px 0 var(--ink)}
.d-studio09 .s9-collage.is-solo .s9-tags{margin:0;gap:18px 12px}
.d-studio09 .s9-collage.is-solo .s9-stk{font-size:clamp(16px,1.4vw,21px);padding:12px 20px}
@media (min-width:960px){
.d-studio09 .s9-about{grid-template-columns:minmax(0,7fr) minmax(0,5fr);align-items:center}
.d-studio09 .s9-collage:not(.is-solo) .s9-tags{position:absolute;inset:0;display:block;margin:0;pointer-events:none}
.d-studio09 .s9-collage:not(.is-solo) .s9-tags li{position:absolute;max-width:min(270px,70%);pointer-events:auto}
.d-studio09 .s9-collage:not(.is-solo) .s9-tags li:nth-child(1){top:8%;left:-9%}
.d-studio09 .s9-collage:not(.is-solo) .s9-tags li:nth-child(2){top:36%;right:-7%}
.d-studio09 .s9-collage:not(.is-solo) .s9-tags li:nth-child(3){bottom:22%;left:-12%}
.d-studio09 .s9-collage:not(.is-solo) .s9-tags li:nth-child(4){bottom:2%;right:4%}
}

/* statement: lights up word by word */
.d-studio09 .s9-say h2{--fs:clamp(30px,5vw,86px);font-weight:700;line-height:1.04;max-width:20ch}
.d-studio09 .s9-say h2.is-long{--fs:clamp(26px,3.7vw,60px);max-width:26ch}
.d-studio09 .s9-say .s9-kick{margin-bottom:clamp(26px,3vw,40px)}
.d-studio09 .s9-wd{opacity:clamp(.16,calc(var(--sp,1) * (var(--n,10) + 4) - var(--k,0)),1);transition:opacity .25s}
.d-studio09 .s9-say h2 em{background-image:linear-gradient(var(--white),var(--white))}
.d-studio09 .s9-say-mark{position:absolute;right:var(--pad);bottom:clamp(-60px,-4vw,-30px);z-index:2;rotate:-8deg}

/* showcase: the photograph opens up as a circle while scrolling */
.d-studio09 .s9-show{position:relative;padding-block:var(--z-sec);overflow:clip}
.d-studio09 .s9-iris{position:relative;overflow:hidden;aspect-ratio:16/9;border-radius:var(--r);clip-path:circle(calc(32% + var(--o,1) * 50%) at 50% 50%);background:var(--ink)}
.d-studio09 .s9-iris img{width:100%;height:100%;object-fit:cover;scale:calc(1.18 - var(--o,1) * .18)}
.d-studio09 .s9-show-card{position:relative;z-index:2;display:grid;gap:18px;justify-items:start;width:min(100%,640px);margin:clamp(-120px,-8vw,-56px) 0 0 clamp(0px,4vw,60px);padding:clamp(24px,3vw,44px);border:2px solid var(--ink);border-radius:var(--r);background:var(--paper);rotate:-2deg;box-shadow:8px 8px 0 var(--blue)}
.d-studio09 .s9-show-card h2{--fs:clamp(28px,4vw,60px)}
.d-studio09 .s9-show-card p{max-width:48ch;color:var(--dim)}
.d-studio09 .s9-show.no-pic .s9-show-card{margin:0;rotate:-1deg}
@media (max-width:759px){.d-studio09 .s9-iris{aspect-ratio:4/5}.d-studio09 .s9-show-card{margin-top:-40px}}

/* approach: a staircase of coloured cards */
.d-studio09 .s9-steps{display:grid;gap:clamp(14px,2vw,22px)}
.d-studio09 .s9-step{position:relative;display:grid;gap:12px;align-content:start;width:min(100%,600px);padding:clamp(24px,2.8vw,40px);border:2px solid var(--ink);border-radius:var(--r);background:var(--white);rotate:var(--tilt,0deg);transition:rotate .5s var(--spring)}
.d-studio09 .s9-step:hover{rotate:0deg}
.d-studio09 .s9-step b{font:800 clamp(52px,6vw,104px)/.8 var(--disp);letter-spacing:-.06em;color:transparent;-webkit-text-stroke:2px var(--sc,var(--ink))}
.d-studio09 .s9-step.is-1 b{--sc:var(--white)}
.d-studio09 .s9-step p{max-width:48ch;opacity:.86}
.d-studio09 .s9-step.is-1{background:var(--blue);color:var(--white)}
.d-studio09 .s9-step.is-2{background:var(--coral)}
.d-studio09 .s9-step.is-3{background:var(--ink);color:var(--white)}
.d-studio09 .s9-step.is-3 b{--sc:var(--coral)}
.d-studio09 .s9-step:nth-child(even){margin-left:auto}
@media (min-width:960px){.d-studio09 .s9-steps{gap:0}.d-studio09 .s9-step,.d-studio09 .s9-step:nth-child(even){margin-left:calc((100% - min(100%,600px)) * var(--f,0))}.d-studio09 .s9-step+.s9-step{margin-top:-28px}.d-studio09 .s9-step{z-index:var(--z,1)}}

/* features: a sheet of stickers */
.d-studio09 .s9-feats{display:grid;gap:clamp(16px,2vw,28px);grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))}
.d-studio09 .s9-feat{display:grid;gap:14px;align-content:start;padding:clamp(26px,2.8vw,40px);border:2px solid var(--ink);border-radius:var(--r);background:var(--white);rotate:var(--tilt,0deg);transition:rotate .5s var(--spring),translate .5s var(--spring),box-shadow .4s}
.d-studio09 .s9-feat:hover{rotate:0deg;translate:0 -6px;box-shadow:8px 8px 0 var(--ink)}
.d-studio09 .s9-feat p{opacity:.86}
.d-studio09 .s9-feat .s9-ico{display:grid;place-items:center;width:58px;height:58px;border:2px solid currentColor;border-radius:50%}
.d-studio09 .s9-feat .s9-ico svg{width:24px;height:24px}
.d-studio09 .s9-feat.is-1{background:var(--coral);border-radius:120px 120px var(--r) var(--r)}
.d-studio09 .s9-feat.is-1 .s9-ico{background:var(--white)}
.d-studio09 .s9-feat.is-2{background:var(--blue);color:var(--white)}
.d-studio09 .s9-feat.is-3{background:var(--paper2);border-radius:var(--r) 90px var(--r) var(--r)}

/* team: tilted prints */
.d-studio09 .s9-team{display:grid;gap:clamp(24px,3vw,44px);grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
.d-studio09 .s9-person{display:grid;gap:10px;align-content:start;padding:12px 12px 22px;border:2px solid var(--ink);border-radius:18px;background:var(--white);rotate:var(--tilt,0deg);transition:rotate .5s var(--spring)}
.d-studio09 .s9-person:hover{rotate:0deg}
.d-studio09 .s9-person figure{overflow:hidden;aspect-ratio:4/5;margin-bottom:8px;border-radius:10px;background:var(--paper2)}
.d-studio09 .s9-person img{width:100%;height:100%;object-fit:cover}
.d-studio09 .s9-person>*:not(figure){padding-inline:8px}
.d-studio09 .s9-person .s9-role{font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--blue)}
.d-studio09 .s9-person p{color:var(--dim)}
.d-studio09 .s9-person.no-pic{padding:clamp(24px,2.6vw,34px)}
.d-studio09 .s9-person.no-pic:nth-child(3n+1){background:var(--blue);color:var(--white)}
.d-studio09 .s9-person.no-pic:nth-child(3n+1) .s9-role,.d-studio09 .s9-person.no-pic:nth-child(3n+1) p{color:inherit;opacity:.85}
.d-studio09 .s9-person.no-pic:nth-child(3n+2){background:var(--coral)}
.d-studio09 .s9-person.no-pic:nth-child(3n+2) .s9-role,.d-studio09 .s9-person.no-pic:nth-child(3n+2) p{color:var(--ink)}
.d-studio09 .s9-person.no-pic h3{font-size:clamp(24px,2.4vw,36px)}

/* faq */
.d-studio09 .s9-faq{display:grid;gap:clamp(36px,5vw,80px)}
@media (min-width:960px){.d-studio09 .s9-faq{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:start}.d-studio09 .s9-faq .s9-head{position:sticky;top:130px}}
.d-studio09 .s9-acc{display:grid;gap:12px}
.d-studio09 .s9-acc details{border:2px solid var(--ink);border-radius:22px;background:var(--white);transition:background-color .3s,rotate .5s var(--spring)}
.d-studio09 .s9-acc details[open]{background:var(--coral);rotate:-.6deg}
.d-studio09 .s9-acc summary{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:64px;padding:16px 16px 16px 24px;font:600 clamp(16px,1.35vw,20px)/1.3 var(--disp);letter-spacing:-.02em;cursor:pointer;list-style:none}
.d-studio09 .s9-acc summary::-webkit-details-marker{display:none}
.d-studio09 .s9-acc summary i{position:relative;flex:none;width:42px;height:42px;border-radius:50%;background:var(--ink);transition:rotate .45s var(--spring)}
.d-studio09 .s9-acc summary i::before,.d-studio09 .s9-acc summary i::after{content:"";position:absolute;left:50%;top:50%;width:16px;height:2px;margin:-1px 0 0 -8px;background:var(--white)}
.d-studio09 .s9-acc summary i::after{rotate:90deg}
.d-studio09 .s9-acc details[open] summary i{rotate:135deg}
.d-studio09 .s9-acc details>p{max-width:64ch;padding:0 24px 24px}

/* call to action */
.d-studio09 .s9-cta-in{display:grid;gap:clamp(36px,5vw,64px);align-items:center}
.d-studio09 .s9-cta-in>div{display:grid;gap:24px;justify-items:start}
.d-studio09 .s9-cta-in h2{--fs:clamp(36px,7vw,120px)}
.d-studio09 .s9-cta-in p{max-width:50ch;font-size:clamp(17px,1.3vw,20px);color:rgba(255,255,255,.86)}
.d-studio09 .s9-cta .s9-orb{justify-self:center}
@media (min-width:900px){.d-studio09 .s9-cta-in{grid-template-columns:minmax(0,1fr) auto}.d-studio09 .s9-cta .s9-orb{rotate:-8deg}}

/* request / contact */
.d-studio09 .s9-intake{display:grid;gap:clamp(40px,5vw,84px)}
@media (min-width:960px){.d-studio09 .s9-intake{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:start}}
.d-studio09 .s9-intake-copy{display:grid;gap:22px;align-content:start}
.d-studio09 .s9-intake-copy .s9-head{margin-bottom:6px}
.d-studio09 .s9-intake-copy>p{max-width:52ch;color:var(--dim)}
.d-studio09 .s9-opts{display:flex;flex-wrap:wrap;gap:12px 10px}
.d-studio09 .s9-opts button{min-height:46px;padding:0 18px;border:2px solid var(--ink);border-radius:999px;background:var(--white);font-size:15px;font-weight:600;rotate:var(--tilt,0deg);transition:rotate .45s var(--spring),background-color .25s,color .25s}
.d-studio09 .s9-opts button:nth-child(3n+1){--tilt:-2deg}
.d-studio09 .s9-opts button:nth-child(3n+2){--tilt:1.5deg}
.d-studio09 .s9-opts button:hover{rotate:0deg;background:var(--coral)}
.d-studio09 .s9-opts button[aria-pressed="true"]{background:var(--blue);border-color:var(--blue);color:var(--white)}
.d-studio09 .s9-form-card{padding:clamp(22px,3vw,44px);border:2px solid var(--ink);border-radius:var(--r);background:var(--white);box-shadow:12px 12px 0 var(--blue)}
.d-studio09 .s9-blue .s9-form-card{color:var(--ink);box-shadow:12px 12px 0 var(--coral);--z-ink:var(--ink);--z-dim:var(--dim);--z-line:var(--line)}
.d-studio09 .z-field label{font-weight:600;color:var(--ink)}
.d-studio09 .z-field input,.d-studio09 .z-field select,.d-studio09 .z-field textarea{border:2px solid var(--ink);background:var(--paper);transition:border-color .25s,background-color .25s}
.d-studio09 .z-field input:focus,.d-studio09 .z-field select:focus,.d-studio09 .z-field textarea:focus{background:var(--white);border-color:var(--blue)}
.d-studio09 .z-field select{background-image:linear-gradient(45deg,transparent 50%,var(--ink) 50%),linear-gradient(135deg,var(--ink) 50%,transparent 50%);background-position:calc(100% - 22px) 52%,calc(100% - 16px) 52%;background-size:6px 6px;background-repeat:no-repeat;padding-right:40px}
.d-studio09 .form-status{border:2px solid var(--ink);border-radius:14px;background:var(--coral);color:var(--ink);font-weight:600}
.d-studio09 .z-reach{color:var(--dim)}
.d-studio09 .z-reach a{font-weight:600;text-decoration:underline;text-underline-offset:4px}
.d-studio09 .z-hours{border-top:2px solid var(--ink)}
.d-studio09 .z-hours div{border-bottom:2px solid var(--line)}
.d-studio09 .z-hours .is-today{margin-inline:-12px;padding-inline:12px;border-radius:12px;background:var(--coral);font-weight:600}
.d-studio09 .z-hours .is-today dd{color:var(--ink)}

/* defaults in this design */
.d-studio09 .z-head{gap:22px}
.d-studio09 .z-card,.d-studio09 .z-panel,.d-studio09 .z-channel{border:2px solid var(--ink);background:var(--white)}
.d-studio09 .z-card{transition:rotate .5s var(--spring),box-shadow .4s}
.d-studio09 .z-cards>.z-card:nth-child(odd){rotate:-1deg}
.d-studio09 .z-cards>.z-card:nth-child(even){rotate:1deg}
.d-studio09 .z-card:hover{rotate:0deg;box-shadow:8px 8px 0 var(--ink)}
.d-studio09 .z-pack.is-featured{background:var(--blue);color:var(--white);border-color:var(--ink);--z-ink:#fff;--z-dim:rgba(255,255,255,.85);box-shadow:10px 10px 0 var(--coral)}
.d-studio09 .z-pack.is-featured .z-ticks li::before{background:var(--coral)}
.d-studio09 .z-pack .z-tag{justify-self:start;padding:6px 14px;border:2px solid var(--ink);border-radius:999px;background:var(--coral);color:var(--ink);font-size:12px;font-weight:700;rotate:-4deg}
.d-studio09 .z-pack-price b{font-weight:800;letter-spacing:-.04em}
.d-studio09 .z-ticks li::before{top:.55em;width:12px;height:12px;border-radius:50%;background:var(--coral)}
.d-studio09 .z-dots b{font-weight:600}
.d-studio09 .z-price{color:var(--blue);font-weight:600}
.d-studio09 .z-ico{border:2px solid var(--ink);background:var(--coral);color:var(--ink)}
.d-studio09 .z-channel:hover{border-color:var(--ink);box-shadow:8px 8px 0 var(--blue)}
.d-studio09 .z-quotes blockquote{padding:26px;border:2px solid var(--ink);border-radius:var(--r);background:var(--white)}
.d-studio09 .z-quotes blockquote:nth-child(even){background:var(--coral)}
.d-studio09 .z-quotes blockquote>p{font-weight:500;letter-spacing:-.02em}
.d-studio09 .z-ba{border:2px solid var(--ink)}
.d-studio09 .z-acc details{border-bottom-width:2px}
.d-studio09 .z-note{color:var(--dim)}
.d-studio09 .z-hours-sec .z-split>div:last-child{padding:clamp(20px,3vw,40px);border:2px solid var(--ink);border-radius:var(--r);background:var(--white)}

/* footer */
.d-studio09 .s9-foot{position:relative;overflow:hidden;padding:clamp(80px,10vw,150px) 0 calc(100px + env(safe-area-inset-bottom));background:var(--blue);color:var(--white)}
.d-studio09 .s9-foot-cta{display:grid;gap:26px;justify-items:start;padding-bottom:clamp(48px,6vw,90px);border-bottom:2px solid var(--line-w)}
.d-studio09 .s9-foot-cta h2{--fs:clamp(32px,5.4vw,90px);max-width:18ch}
.d-studio09 .s9-foot-cta .s9-kick{background:var(--coral);border-color:var(--ink);color:var(--ink)}
.d-studio09 .s9-foot-cta .s9-kick .s9-star{color:var(--blue)}
.d-studio09 .s9-foot-grid{display:grid;gap:36px 28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));padding-block:clamp(44px,5vw,72px)}
.d-studio09 .s9-foot-grid>div{display:grid;gap:8px;align-content:start;justify-items:start}
.d-studio09 .s9-foot-grid h3{margin-bottom:8px;font:600 13px/1 var(--body);letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.75)}
.d-studio09 .s9-foot-grid a{display:inline-flex;align-items:center;min-height:36px;font-weight:500;transition:translate .3s var(--spring)}
.d-studio09 .s9-foot-grid a:hover{translate:6px 0;text-decoration:underline;text-underline-offset:4px}
.d-studio09 .s9-foot-grid span{color:rgba(255,255,255,.88)}
.d-studio09 .s9-foot-name{display:block;margin:0 0 clamp(26px,3vw,40px);font:800 clamp(56px,15vw,290px)/.86 var(--disp);letter-spacing:-.06em;white-space:nowrap;overflow:hidden}
.d-studio09 .s9-foot-name .s9-l.is-hit{color:var(--coral)}
.d-studio09 .s9-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;font-size:13px;color:rgba(255,255,255,.82)}
.d-studio09 .s9-legal a{text-decoration:underline;text-underline-offset:3px}

@media (prefers-reduced-motion:reduce){
.d-studio09 .s9-band-track,.d-studio09 .s9-orb svg.s9-orb-ring,.d-studio09 .s9-kick .s9-star,.d-studio09 .s9-wall-hint svg{animation:none}
.demo-js .d-studio09 .s9-h1 .s9-l{animation:none}
.d-studio09 .s9-ln{translate:none}
.d-studio09 .s9-menu,.d-studio09 .s9-menu.is-open{transition:none}
.d-studio09 .s9-menu nav a{opacity:1;translate:none;rotate:none}
}
`
  .replace(/\n/g, "")
  .trim();

/**
 * Letters that jump away from the pointer; the headline lines drift apart while scrolling; the
 * spine marks the section in view; services collect on a list that fills in the request form;
 * the work wall slides sideways and opens in a viewer; the statement lights up word by word; the
 * showcase opens up. All scroll work runs in one animation frame; with reduced motion nothing
 * moves by itself.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-studio09');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches,fine=W.matchMedia&&W.matchMedia('(hover: hover) and (pointer: fine)').matches;
if(!reduce&&fine)q('[data-kin] .s9-l').forEach(function(l){l.addEventListener('pointerenter',function(){if(l.classList.contains('is-hit'))return;l.style.setProperty('--r',(Math.random()*40-20).toFixed(1)+'deg');l.style.setProperty('--y',(-(Math.random()*.24+.06)).toFixed(2)+'em');l.classList.add('is-hit');setTimeout(function(){l.classList.remove('is-hit')},650)})});
var rail=q('.s9-rail a');if(rail.length&&'IntersectionObserver' in W){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;rail.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id?'true':'false')})})},{rootMargin:'-45% 0px -50% 0px'});rail.forEach(function(a){var t=d.getElementById(a.getAttribute('href').slice(1));if(t)io.observe(t)})}
q('[data-picks]').forEach(function(sec){var bs=q('[data-pick]',sec),tray=sec.querySelector('.s9-tray'),n=sec.querySelector('[data-pick-n]'),out=sec.querySelector('[data-pick-out]'),go=sec.querySelector('[data-pick-go]');if(!tray||!go)return;
function fill(p){var t=d.querySelector(go.getAttribute('href'));if(!t)return;var ta=t.querySelector('textarea'),sel=t.querySelector('select[name=service]');if(ta&&(!ta.value||ta.value===ta.getAttribute('data-auto'))){var v=p.length?go.getAttribute('data-prefix')+' '+p.join(', '):'';ta.value=v;ta.setAttribute('data-auto',v)}if(sel&&p.length)[].some.call(sel.options,function(o){if(!o.disabled&&o.text===p[0]){sel.value=o.value;return true}return false})}
function sync(){var p=bs.filter(function(b){return b.getAttribute('aria-pressed')==='true'}).map(function(b){return b.getAttribute('data-pick')});n.textContent=p.length;out.textContent=p.length?p.join(' · '):out.getAttribute('data-empty');tray.classList.toggle('has',p.length>0);fill(p)}
bs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');sync()})})});
q('[data-opts]').forEach(function(g){var sel=d.getElementById(g.getAttribute('data-opts')),bs=q('button',g);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});if(sel)[].some.call(sel.options,function(o){if(o.text===b.textContent){sel.value=o.value;return true}return false})})});if(sel)sel.addEventListener('change',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',sel.options[sel.selectedIndex]&&sel.options[sel.selectedIndex].text===x.textContent?'true':'false')})})});
var walls=q('[data-wall]').map(function(w){var o={el:w,track:w.querySelector('.s9-wall-track'),cards:q('[data-card]',w),bar:w.querySelector('.s9-wall-meta i'),cur:w.querySelector('[data-wall-cur]'),on:false,dist:0},dlg=w.querySelector('dialog');
if(dlg&&dlg.showModal){var fig=dlg.querySelector('.s9-lb-fig'),cap=dlg.querySelector('.s9-lb-cap'),num=dlg.querySelector('.s9-lb-n'),k=0,from=null;
function show(i){k=(i+o.cards.length)%o.cards.length;var im=o.cards[k].querySelector('img');if(!im)return;var c=im.cloneNode();c.removeAttribute('loading');c.setAttribute('sizes','90vw');c.className='';fig.innerHTML='';fig.appendChild(c);cap.textContent=im.alt;num.textContent=(k+1)+' / '+o.cards.length;try{history.replaceState(null,'','#'+o.cards[k].id)}catch(e){}}
o.cards.forEach(function(c,i){c.addEventListener('click',function(){from=c;show(i);if(!dlg.open)dlg.showModal()})});
q('[data-lb]',dlg).forEach(function(b){b.addEventListener('click',function(){var a=b.getAttribute('data-lb');if(a==='x')dlg.close();else show(k+(a==='prev'?-1:1))})});
dlg.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();show(k+1)}if(e.key==='ArrowLeft'){e.preventDefault();show(k-1)}});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
dlg.addEventListener('close',function(){fig.innerHTML='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(from)from.focus()});
var h=location.hash.slice(1);o.cards.forEach(function(c,i){if(h&&c.id===h)setTimeout(function(){from=c;show(i);dlg.showModal()},60)})}
return o});
function size(){walls.forEach(function(w){var want=!reduce&&W.innerWidth>=1000&&w.cards.length>2;w.el.classList.toggle('is-film',want);w.on=want;if(want)q('img',w.track).forEach(function(im){im.loading='eager'});if(!want){w.el.style.height='';w.track.style.removeProperty('--x');return}w.dist=Math.max(0,w.track.scrollWidth-w.el.clientWidth);w.el.style.height=(W.innerHeight+w.dist)+'px'})}
var hero=root.querySelector('.s9-hero'),says=reduce?[]:q('[data-say]'),iris=reduce?[]:q('[data-iris]'),raf=0;
function frame(){raf=0;var vh=W.innerHeight;
if(hero&&!reduce){var hp=Math.max(0,Math.min(1,W.scrollY/Math.max(1,hero.offsetHeight)));hero.style.setProperty('--hp',hp.toFixed(3))}
walls.forEach(function(w){if(!w.on)return;var r=w.el.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/Math.max(1,w.dist)));w.track.style.setProperty('--x',(p*w.dist).toFixed(1));if(w.bar)w.bar.style.setProperty('--f',p.toFixed(3));if(w.cur){var n=Math.min(w.cards.length,1+Math.floor(p*w.cards.length*.999));w.cur.textContent=(n<10?'0':'')+n}});
says.forEach(function(s){var r=s.getBoundingClientRect(),p=(vh*.88-r.top)/(r.height*.7+vh*.3);s.style.setProperty('--sp',Math.max(0,Math.min(1,p)).toFixed(3))});
iris.forEach(function(s){var r=s.getBoundingClientRect(),p=(vh-r.top)/(vh*.85);s.style.setProperty('--o',Math.max(0,Math.min(1,p)).toFixed(3))})}
function req(){if(!raf)raf=requestAnimationFrame(frame)}
size();frame();W.addEventListener('scroll',req,{passive:true});W.addEventListener('resize',function(){size();req()});W.addEventListener('load',function(){size();req()})})();`;

/* ── small parts ── */

const WORDS: Record<string, { add: string; added: string; list: string; empty: string; prefix: string; open: string; prev: string; next: string; hint: string; top: string; work: string }> = {
  nl: { add: "Op mijn lijst", added: "Op je lijst", list: "Je lijst", empty: "Kies hierboven wat je zoekt", prefix: "Ik heb interesse in:", open: "Bekijk", prev: "Vorige", next: "Volgende", hint: "Scroll verder", top: "Naar boven", work: "Werk" },
  en: { add: "Add to my list", added: "On your list", list: "Your list", empty: "Pick what you are looking for above", prefix: "I am interested in:", open: "View", prev: "Previous", next: "Next", hint: "Keep scrolling", top: "Back to top", work: "Work" },
  de: { add: "Auf meine Liste", added: "Auf deiner Liste", list: "Deine Liste", empty: "Wähle oben, was du suchst", prefix: "Ich interessiere mich für:", open: "Ansehen", prev: "Zurück", next: "Weiter", hint: "Weiter scrollen", top: "Nach oben", work: "Arbeiten" },
  fr: { add: "Sur ma liste", added: "Sur ta liste", list: "Ta liste", empty: "Choisis ci-dessus ce que tu cherches", prefix: "Je suis intéressé par :", open: "Voir", prev: "Précédent", next: "Suivant", hint: "Continue à défiler", top: "Haut de page", work: "Travaux" },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const two = (n: number) => String(n).padStart(2, "0");
const plain = (t: string) => t.replace(/\*/g, "");
const lwOf = (t: string) => Math.max(4, ...plain(t).split(/\s+/).map((w) => w.length));
const v = (vars: Record<string, string | number>) => css(vars) as CSSProperties;
/** A deterministic small tilt per position, so the page is crooked in the same way on every visit. */
const TILTS = [-2.5, 2, -1.2, 3, -3.4, 1.4, -0.8, 2.6];
const tilt = (n: number, k = 1) => `${(TILTS[n % TILTS.length] * k).toFixed(2)}deg`;

const Star = () => (
  <svg className="s9-star" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 0l2.6 8.2L22.4 4l-4.2 7.8L24 12l-5.8.2 4.2 7.8-7.8-4.2L12 24l-2.6-8.2L1.6 20l4.2-7.8L0 12l5.8-.2L1.6 4l7.8 4.2z" />
  </svg>
);

const Arrow = ({ dir = "ne" }: { dir?: "ne" | "e" | "w" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === "ne" ? <path d="M7 17L17 7M9 7h8v8" /> : dir === "e" ? <path d="M4 12h15M13 6l6 6-6 6" /> : <path d="M20 12H5M11 6l-6 6 6 6" />}
  </svg>
);

/** Words with their *marked* state, as the headline split needs them. */
function wordsOf(text: string) {
  const out: { w: string; em: boolean }[] = [];
  text.split(/\*([^*]+)\*/).forEach((chunk, n) =>
    chunk
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => out.push({ w, em: n % 2 === 1 })),
  );
  return out;
}

/** Splits words into `parts` lines of similar length, never breaking a word. */
function linesOf(ws: { w: string; em: boolean }[], parts: number) {
  const total = ws.reduce((a, x) => a + x.w.length + 1, 0);
  const rows: (typeof ws)[] = [[]];
  let at = 0;
  for (const x of ws) {
    const row = rows[rows.length - 1];
    if (row.length && rows.length < parts && at + x.w.length / 2 > (total / parts) * rows.length) rows.push([x]);
    else row.push(x);
    at += x.w.length + 1;
  }
  return rows.filter((r) => r.length);
}

/** Loose letters (for pointer play), grouped per word so a word never breaks. Hidden from assistive tech: the text is given whole beside it. */
function Letters({ ws, start = 0 }: { ws: { w: string; em: boolean }[]; start?: number }) {
  let n = start;
  return (
    <>
      {ws.map((x, k) => (
        <span key={k}>
          {k > 0 ? " " : null}
          <span className={`s9-w${x.em ? " is-em" : ""}`}>
            {[...x.w].map((ch, m) => {
              const d = n++;
              return (
                <span key={m} className="s9-l" style={v({ "--d": Math.min(d, 44), "--r0": `${((d * 37) % 34) - 17}deg` })}>
                  {ch}
                </span>
              );
            })}
          </span>
        </span>
      ))}
    </>
  );
}

function Kick({ children }: { children: ReactNode }) {
  return (
    <p className="s9-kick" data-rv>
      <Star />
      <span>{children}</span>
    </p>
  );
}

function H2({ title, id, className }: { title: string; id?: string; className?: string }) {
  return (
    <h2 id={id} className={[long(title), className].filter(Boolean).join(" ") || undefined} style={v({ "--lw": lwOf(title) })} data-rv>
      {em(title)}
    </h2>
  );
}

function Head({ kicker, title, intro, id, split }: HeadProps & { split?: boolean }) {
  return (
    <header className={`s9-head${split && intro ? " is-split" : ""}`}>
      {kicker ? <Kick>{kicker}</Kick> : null}
      <H2 title={title} id={id} />
      {intro ? <p data-rv>{intro}</p> : null}
    </header>
  );
}

/** A round button whose label runs around its edge. */
function Orb({ href, label, id, big, className }: { href: string; label: string; id: string; big?: boolean; className?: string }) {
  const ring = label.length <= 18 ? `${label} ✳ ${label} ✳ ` : `${label} ✳ `;
  const ext = /^https?:/.test(href);
  return (
    <a href={href} className={`s9-orb${big ? " is-big" : ""}${className ? ` ${className}` : ""}`} aria-label={label} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <svg className="s9-orb-ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id={id} d="M50,50 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="255" lengthAdjust="spacingAndGlyphs">
            {ring.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <span className="s9-orb-mid" aria-hidden="true">
        <Arrow />
      </span>
    </a>
  );
}

/** Where a request goes: the request or contact section with a form, when the page has one. */
const formTarget = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact" && x.showForm);
  return s ? `#${s.id}` : null;
};

/** Navigation labels: the section's own title when it is short enough, otherwise its kind. */
const navOf = (c: Ctx) =>
  c.nav.map((n) => {
    const t = plain(c.spec.sections.find((x) => x.id === n.id)?.title ?? "");
    return { id: n.id, label: t && t.length <= 18 ? t : n.label };
  });

/* ── frame ── */

function Header(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const nav = navOf(c);
  return (
    <>
      <header className="s9-hdr hdr">
        <a href="#top" className="s9-logo" aria-label={c.name}>
          <i aria-hidden="true">
            <Initial c={c} />
          </i>
          <b>{c.name}</b>
        </a>
        <button type="button" className="s9-menu-btn menu-btn" aria-expanded="false" aria-controls="site-menu">
          <span data-label data-open={c.t.menu} data-close={c.t.close}>
            {c.t.menu}
          </span>
          <i aria-hidden="true" />
        </button>
      </header>
      {nav.length ? (
        <nav className="s9-rail" aria-label={c.t.explore} data-nav>
          <div className="s9-rail-in">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
      <a href={cta.href} className="s9-tab" {...(/^https?:/.test(cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {cta.label}
        <Arrow />
      </a>
      <div id="site-menu" className="s9-menu" data-nav inert>
        <nav aria-label={c.t.menu}>
          {nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={v({ "--i": k, "--lw": lwOf(n.label) })}>
              <small>{two(k + 1)}</small>
              <b>{n.label}</b>
            </a>
          ))}
        </nav>
        <div className="s9-menu-foot">
          <NowBadge c={c} className="s9-now" />
          {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
          {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
          {b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : null}
          <a href={cta.href} className="btn s9-btn">
            {cta.label} <Arrow />
          </a>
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
  const ws = wordsOf(hero.headline);
  const parts = text.length > 54 ? 4 : text.length > 26 ? 3 : 2;
  const rows = linesOf(ws, Math.min(parts, ws.length));
  const size = text.length > 56 ? "is-s" : text.length > 30 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const eyebrow = [hero.eyebrow, b.city && !hero.eyebrow.includes(b.city) ? b.city : ""].filter(Boolean).join(" · ");
  // Where each line starts in the running letter count (for the staggered letters).
  const starts = rows.map((_, k) => rows.slice(0, k).reduce((n, r) => n + r.reduce((a, x) => a + x.w.length, 0), 0));
  return (
    <section className="s9-hero">
      <div className="s9-wrap">
        <div className="s9-hero-top">
          {eyebrow ? (
            <p className="s9-stk is-blue">
              <Star />
              {eyebrow}
            </p>
          ) : null}
          {hero.note && !p ? <p className="s9-stk is-coral">{hero.note}</p> : null}
        </div>
        <h1 className={`s9-h1${size ? ` ${size}` : ""}`} style={v({ "--lw": lwOf(hero.headline) })} data-kin>
          <span className="s9-sr">{text}</span>
          <span aria-hidden="true">
            {rows.map((row, k) => {
              const start = starts[k];
              return (
                <span key={k} className="s9-ln" style={v({ "--dir": k % 2 ? 1 : -1 })}>
                  <Letters ws={row} start={start} />
                </span>
              );
            })}
          </span>
        </h1>
        <div className={`s9-hero-low${p ? "" : " no-pic"}`}>
          <div>
            <p className="s9-lede">{hero.subheadline}</p>
            <div className="s9-ctas">
              <a href={hero.primaryCta.href} className="btn s9-btn" {...(/^https?:/.test(hero.primaryCta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {hero.primaryCta.label} <Arrow />
              </a>
              {hero.secondaryCta ? (
                <a href={hero.secondaryCta.href} className="s9-link" {...(/^https?:/.test(hero.secondaryCta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {hero.secondaryCta.label} <Arrow dir="e" />
                </a>
              ) : null}
            </div>
          </div>
          {facts.length ? (
            <dl className="s9-facts">
              {facts.map((f, n) => (
                <div key={f.label} className={`s9-stk s9-fact${n === 0 ? " is-coral" : n === 1 ? "" : " is-ink"}`}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <span aria-hidden="true" />
          )}
          {p ? (
            <div className="s9-print">
              <figure>
                <Pic p={p} eager sizes="(min-width: 960px) 34vw, 84vw" />
              </figure>
              {hero.note ? <p className="s9-stk is-ink">{hero.note}</p> : null}
              <Orb href={hero.primaryCta.href} label={hero.primaryCta.label} id="s9-orb-hero" />
            </div>
          ) : (
            <Orb href={hero.primaryCta.href} label={hero.primaryCta.label} id="s9-orb-hero" big className="s9-hero-orb" />
          )}
        </div>
      </div>
      <Tape c={c} />
    </section>
  );
}

/** Two crossing bands of tape with the business's own services running over them. */
function Tape({ c }: { c: Ctx }) {
  const list = offerWords(c, 8);
  if (list.length < 2) return null;
  const reps = Math.max(1, Math.ceil(10 / list.length));
  const run = Array.from({ length: reps }, () => list).flat();
  const band = (cls: string, items: string[]) => (
    <div className={`s9-band ${cls}`}>
      {[0, 1].map((h) => (
        <div key={h} className="s9-band-track">
          {items.map((w, k) => (
            <span key={k}>
              {w}
              <Star />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
  return (
    <div className="s9-tape" aria-hidden="true">
      {band("is-b", [...run].reverse())}
      {band("is-a", run)}
    </div>
  );
}

function Footer(c: Ctx) {
  const b = c.spec.business;
  const cta = c.spec.hero.primaryCta;
  const nav = navOf(c);
  const line = b.tagline && b.tagline !== c.spec.hero.eyebrow ? b.tagline : c.spec.hero.headline;
  return (
    <footer className="s9-foot">
      <div className="s9-wrap">
        <div className="s9-foot-cta">
          <Kick>{c.spec.hero.eyebrow || c.name}</Kick>
          <H2 title={line} />
          <p data-rv>
            <a href={cta.href} className="btn s9-btn" {...(/^https?:/.test(cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {cta.label} <Arrow />
            </a>
          </p>
        </div>
        <div className="s9-foot-grid">
          {nav.length ? (
            <div>
              <h3>{c.t.explore}</h3>
              {nav.map((n) => (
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
                {c.t.route} ↗
              </a>
            ) : null}
            <a href="#top">{words(c).top} ↑</a>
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
            </div>
          ) : null}
        </div>
        <p className="s9-foot-name" aria-hidden="true" data-kin>
          <Letters ws={wordsOf(c.name)} />
        </p>
        <Legal c={c} className="s9-legal" />
      </div>
    </footer>
  );
}

/* ── sections ── */

export const studio09: Family = {
  key: "studio09",
  root: "d-studio09",
  fonts: ["Unbounded", "Space Grotesk"],
  themeColor: "#f4f2ec",
  accent: "#2f3cff",
  onAccent: "#ffffff",
  css: "",
  extra: CSS,
  js: JS + TODAY_JS,
  cls: { wrap: "s9-wrap", eyebrow: "s9-kick", btn: "s9-btn", btnAlt: "s9-btn-alt", btnText: "s9-link" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    services: (s, c) => {
      const w = words(c);
      const target = formTarget(c);
      const pics = s.items.map((_, n) => c.photo(`art:svc${n}`));
      return (
        <section className="s9-sec s9-blue" id={s.id} data-picks={target ? "" : undefined}>
          <div className="s9-wrap">
            <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} split />
            <ol className="s9-index">
              {s.items.map((it, n) => (
                <li key={n} className="s9-row" data-rv style={i(n % 4)}>
                  <span className="s9-row-n" aria-hidden="true">
                    {two(n + 1)}
                  </span>
                  <h3>{it.title}</h3>
                  <div className="s9-row-body">
                    <p>{it.description}</p>
                    {it.duration || it.price ? (
                      <p className="s9-row-meta">
                        {it.duration ? <span>{it.duration}</span> : null}
                        {it.price ? <span>{it.price}</span> : null}
                      </p>
                    ) : null}
                  </div>
                  {pics[n] || target ? (
                    <div className="s9-row-side">
                      {pics[n] ? (
                        <figure className="s9-thumb">
                          <Pic p={pics[n]!} sizes="140px" />
                        </figure>
                      ) : null}
                      {target ? (
                        <button type="button" className="s9-pick" aria-pressed="false" data-pick={it.title}>
                          <i aria-hidden="true" />
                          <span className="s9-off">{w.add}</span>
                          <span className="s9-on">{w.added}</span>
                          <span className="s9-sr">: {it.title}</span>
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
            {target ? (
              <div className="s9-tray" data-rv>
                <p aria-live="polite">
                  <b data-pick-n>0</b>
                  <span>{w.list}:</span>
                  <span data-pick-out data-empty={w.empty}>
                    {w.empty}
                  </span>
                </p>
                <a href={target} className="btn s9-btn" data-pick-go data-prefix={w.prefix}>
                  {c.spec.hero.primaryCta.href === target ? c.spec.hero.primaryCta.label : c.t.contact} <Arrow />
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
      const w = words(c);
      const AR = ["4/5", "1/1", "5/4", "3/4", "4/3", "4/5"];
      const H = ["60vh", "46vh", "50vh", "64vh", "44vh", "56vh"];
      const OY = ["-4vh", "9vh", "-8vh", "5vh", "-2vh", "10vh"];
      return (
        <section className="s9-work" id={s.id} data-wall>
          <div className="s9-wall-pin">
            <div className="s9-wall-track">
              <div className="s9-wall-head">
                <Kick>{c.t.kick.gallery}</Kick>
                <H2 title={s.title} />
                <p className="s9-wall-hint" aria-hidden="true">
                  {w.hint} <Arrow dir="e" />
                </p>
              </div>
              {pics.map((p, n) => (
                <button
                  key={n}
                  type="button"
                  className="s9-card"
                  id={`${s.id}-${n + 1}`}
                  data-card
                  aria-haspopup="dialog"
                  aria-label={`${w.open}: ${p.alt}`}
                  style={v({ "--ar": AR[n % AR.length], "--h": H[n % H.length], "--oy": OY[n % OY.length], "--tilt": tilt(n + 1), "--z": n + 1 })}
                >
                  <span className="s9-card-n" aria-hidden="true">
                    {two(n + 1)}
                  </span>
                  <span className="s9-card-in">
                    <Pic p={p} sizes="(min-width: 1000px) 36vw, (min-width: 760px) 46vw, 86vw" />
                  </span>
                </button>
              ))}
            </div>
            <p className="s9-wall-meta" aria-hidden="true">
              <b>
                <span data-wall-cur>01</span> / {two(pics.length)}
              </b>
              <span>
                <i />
              </span>
            </p>
          </div>
          <dialog className="s9-lb" aria-label={plain(s.title)}>
            <div className="s9-lb-in">
              <figure className="s9-lb-fig" />
              <div className="s9-lb-bar">
                <p className="s9-lb-n" aria-hidden="true" />
                <p className="s9-lb-cap" aria-live="polite" />
                <div className="s9-lb-nav">
                  <button type="button" data-lb="prev" aria-label={w.prev}>
                    <Arrow dir="w" />
                  </button>
                  <button type="button" data-lb="next" aria-label={w.next}>
                    <Arrow dir="e" />
                  </button>
                </div>
              </div>
              <button type="button" className="s9-lb-x" data-lb="x" aria-label={c.t.close}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </dialog>
        </section>
      );
    },
    about: (s, c) => {
      const p = c.photo(s.image);
      const [first, ...rest] = s.paragraphs;
      const tones = ["is-blue", "", "is-coral", "is-ink"];
      return (
        <section className="s9-sec" id={s.id}>
          <div className="s9-wrap s9-about">
            <div className="s9-about-copy">
              <Head kicker={c.t.kick.about} title={s.title} />
              <p className="s9-lead" data-rv>
                {first}
              </p>
              {rest.map((x, n) => (
                <p key={n} data-rv>
                  {x}
                </p>
              ))}
            </div>
            {p || s.highlights.length ? (
              <div className={`s9-collage${p ? "" : " is-solo"}`} data-rv>
                {p ? (
                  <figure>
                    <Pic p={p} sizes="(min-width: 960px) 38vw, 92vw" />
                  </figure>
                ) : null}
                {s.highlights.length ? (
                  <ul className="s9-tags">
                    {s.highlights.map((h, n) => (
                      <li key={h} className={`s9-stk ${tones[n % 4]}`}>
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    statement: (s) => {
      const ws = wordsOf(s.title);
      return (
        <section className="s9-sec s9-coral s9-say" id={s.id} data-say>
          <div className="s9-wrap">
            {s.note ? <Kick>{s.note}</Kick> : null}
            <h2 className={long(s.title)} style={v({ "--lw": lwOf(s.title), "--n": ws.length })}>
              {ws.map((x, k) => (
                <span key={k}>
                  {k > 0 ? " " : null}
                  <span className="s9-wd" style={v({ "--k": k })}>
                    {x.em ? <em>{x.w}</em> : x.w}
                  </span>
                </span>
              ))}
            </h2>
          </div>
        </section>
      );
    },
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`s9-show${p ? "" : " no-pic"}`} id={s.id}>
          <div className="s9-wrap">
            {p ? (
              <div className="s9-iris" data-iris>
                <Pic p={p} sizes="(min-width: 1520px) 1400px, 92vw" />
              </div>
            ) : null}
            <div className="s9-show-card" data-rv>
              <Kick>{c.t.kick.showcase}</Kick>
              <H2 title={s.title} />
              {s.body ? <p>{s.body}</p> : null}
              {s.cta ? (
                <a href={s.cta.href} className="btn s9-btn" {...(/^https?:/.test(s.cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {s.cta.label} <Arrow />
                </a>
              ) : null}
            </div>
          </div>
        </section>
      );
    },
    process: (s, c) => {
      const n = s.steps.length;
      return (
        <section className="s9-sec" id={s.id}>
          <div className="s9-wrap">
            <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} split />
            <ol className="s9-steps">
              {s.steps.map((st, k) => (
                <li key={k} className={`s9-step is-${k % 4}`} data-rv style={v({ "--f": n > 1 ? (k / (n - 1)).toFixed(3) : 0, "--tilt": tilt(k, 0.7), "--z": k + 1, "--i": k % 3 })}>
                  <b aria-hidden="true">{two(k + 1)}</b>
                  <h3>{st.title}</h3>
                  <p>{st.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    },
    features: (s, c) => (
      <section className="s9-sec" id={s.id}>
        <div className="s9-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} split />
          <ul className="s9-feats">
            {s.items.map((it, n) => (
              <li key={n} className={`s9-feat is-${n % 4}`} data-rv style={v({ "--i": n % 3, "--tilt": tilt(n + 2, 0.6) })}>
                <span className="s9-ico" aria-hidden="true">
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
    team: (s, c) => (
      <section className="s9-sec" id={s.id}>
        <div className="s9-wrap">
          <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} split />
          <ul className="s9-team">
            {s.members.map((m, n) => {
              const p = c.photo(m.image);
              return (
                <li key={n} className={`s9-person${p ? "" : " no-pic"}`} data-rv style={v({ "--i": n % 3, "--tilt": tilt(n + 3, 0.8) })}>
                  {p ? (
                    <figure>
                      <Pic p={p} sizes="(min-width: 900px) 25vw, 90vw" />
                    </figure>
                  ) : null}
                  <p className="s9-role">{m.role}</p>
                  <h3>{m.name}</h3>
                  {m.bio ? <p>{m.bio}</p> : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    ),
    faq: (s, c) => (
      <section className="s9-sec" id={s.id}>
        <div className="s9-wrap s9-faq">
          <Head kicker={c.t.kick.faq} title={s.title} />
          <div className="s9-acc" data-acc>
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
    cta: (s) => (
      <section className="s9-sec s9-blue s9-cta" id={s.id}>
        <div className="s9-wrap s9-cta-in">
          <div>
            <H2 title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
          </div>
          <Orb href={s.cta.href} label={s.cta.label} id={`${s.id}-orb`} big />
        </div>
      </section>
    ),
    booking: (s, c) => {
      const uid = `f-${s.id}`;
      const opts = s.kind === "reservation" || s.kind === "order" ? [] : s.options;
      return (
        <section className="s9-sec" id={s.id}>
          <div className="s9-wrap s9-intake">
            <div className="s9-intake-copy">
              <Head kicker={c.t.kick.booking} title={s.title} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {opts.length ? (
                <div className="s9-opts" data-opts={`${uid}-service`} data-rv>
                  {opts.map((o) => (
                    <button key={o} type="button" aria-pressed="false">
                      {o}
                    </button>
                  ))}
                </div>
              ) : null}
              {!c.spec.sections.some((x) => x.type === "hours") ? <Hours c={c} /> : null}
              <Reach c={c} />
            </div>
            <div className="s9-form-card" data-rv>
              <DemoForm c={c} kind={s.kind} options={s.options} uid={uid} />
            </div>
          </div>
        </section>
      );
    },
    contact: (s, c) => (
      <section className="s9-sec" id={s.id}>
        <div className="s9-wrap s9-intake">
          <div className="s9-intake-copy">
            <Head kicker={c.t.kick.contact} title={s.title} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <Reach c={c} />
            {!c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") ? <Hours c={c} /> : null}
          </div>
          {s.showForm ? (
            <div className="s9-form-card" data-rv>
              <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
            </div>
          ) : null}
        </div>
      </section>
    ),
  },
};
