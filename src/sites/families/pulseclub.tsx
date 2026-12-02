import type { ReactNode } from "react";
import type { SiteSection } from "@/lib/site-spec";
import { Btn, css, DemoForm, em, heroFacts, Hours, i, Icon, Initial, Legal, long, offerWords, Pic, tel, type Ctx, type Family, type HeadProps, type Photo } from "./kit";
import { NowBadge, TODAY_JS } from "./today";

/**
 * Pulse Club: an original template (no portfolio demo) for gyms, boxing clubs and personal
 * trainers. A club poster series: jet black with one electric lime, a heavy wide display face
 * (Unbounded) against a plain grotesk and a monospaced scoreboard voice for times and numbers.
 * Corners are chamfered like sports gear, sections are cut on the diagonal, photographs are
 * set in hard black and white so the lime is the only colour on the page.
 * Signature details: a poster opening where the oversized headline runs over the photograph
 * and two crossing tape bands run underneath (they speed up with the scroll); a fixed tab bar
 * at the bottom of a phone with the call to action in its middle; disciplines as a list that
 * floods lime under the pointer; memberships as club passes (choosing one writes it into the
 * request form); coaches as player cards; and a week board drawn from the opening hours, with
 * today marked and a live "now" line.
 */

const CSS = `
.d-pulseclub{--bk:#0b0b0b;--bk2:#141414;--bk3:#1e1e1e;--wh:#f3f3ee;--dim:#a9a9a3;--lime:#ccff00;--lime2:#b3e000;--on:#0b0b0b;--line:rgba(243,243,238,.14);--line2:rgba(243,243,238,.28);--pad:clamp(18px,4.2vw,64px);--disp:"Unbounded",ui-sans-serif,system-ui,sans-serif;--body:"Archivo",ui-sans-serif,system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;--ease:cubic-bezier(.16,1,.3,1);--snap:cubic-bezier(.7,0,.2,1);--ch:12px;--cut:clamp(30px,5vw,84px);--hh:68px;--dbh:58px;--tabh:64px;--z-bg2:var(--bk2);--z-ink:var(--wh);--z-dim:var(--dim);--z-line:var(--line);--z-accent:var(--lime);--z-on-accent:var(--on);--z-display:var(--disp);--z-display-weight:700;--z-radius:0;--z-field-radius:0;--z-ico-radius:0;--z-sec:clamp(84px,10vw,156px);--z-h3:clamp(19px,1.6vw,24px);--z-statement:clamp(28px,4vw,60px);background:var(--bk);color:var(--wh);font-family:var(--body);font-size:clamp(16px,1.05vw,17.5px);font-weight:400;line-height:1.6;-webkit-font-smoothing:antialiased;font-feature-settings:"locl" 0}
.d-pulseclub ::selection{background:var(--lime);color:var(--on)}
.d-pulseclub [hidden]{display:none!important}
.d-pulseclub img{display:block;max-width:100%}
.d-pulseclub a{color:inherit;text-decoration:none}
.d-pulseclub :focus-visible{outline:2px solid var(--lime);outline-offset:3px}
.d-pulseclub section[id]{scroll-margin-top:calc(var(--hh) + 12px)}
.d-pulseclub h1,.d-pulseclub h2,.d-pulseclub h3{font-family:var(--disp);font-weight:700;text-transform:uppercase;line-height:.98;letter-spacing:-.025em;overflow-wrap:break-word;text-wrap:balance}
.d-pulseclub h2{font-size:clamp(32px,4.9vw,80px);font-weight:800}
.d-pulseclub h2.is-long{font-size:clamp(26px,3.4vw,54px)}
.d-pulseclub h2 em{font-style:normal;color:var(--lime)}
.d-pulseclub h3{font-size:clamp(19px,1.6vw,24px);line-height:1.08;letter-spacing:-.01em}
.d-pulseclub .pc-wrap{position:relative;width:min(100%,1480px);margin-inline:auto;padding-inline:var(--pad)}
.d-pulseclub .pc-mono,.d-pulseclub .pc-kick{font-family:var(--mono);font-size:12.5px;font-weight:500;letter-spacing:.08em;line-height:1.4;text-transform:uppercase}
.d-pulseclub .pc-kick{display:inline-flex;align-items:center;gap:12px;color:var(--wh)}
.d-pulseclub .pc-kick::before{content:"";flex:none;width:22px;height:10px;background:var(--lime);clip-path:polygon(30% 0,100% 0,70% 100%,0 100%)}
.d-pulseclub .pc-kick b{font-weight:500;color:var(--lime)}
.d-pulseclub .btn{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:56px;padding:0 26px;border:0;background:none;font-family:var(--disp);font-size:13px;font-weight:600;letter-spacing:.03em;line-height:1.2;text-transform:uppercase;text-align:center;cursor:pointer;transition:color .25s}
.d-pulseclub .btn::before,.d-pulseclub .btn::after{content:"";position:absolute;inset:0;z-index:-1;clip-path:polygon(var(--ch) 0,100% 0,100% calc(100% - var(--ch)),calc(100% - var(--ch)) 100%,0 100%,0 var(--ch));transition:clip-path .45s var(--ease),background-color .25s}
.d-pulseclub .btn:hover::before,.d-pulseclub .btn:hover::after{clip-path:polygon(0 0,calc(100% - var(--ch)) 0,100% var(--ch),100% 100%,var(--ch) 100%,0 calc(100% - var(--ch)))}
.d-pulseclub .btn svg{flex:none;width:18px;height:18px;transition:transform .35s var(--ease)}
.d-pulseclub .btn:hover svg{transform:translateX(5px)}
.d-pulseclub .pc-btn{color:var(--on)}
.d-pulseclub .pc-btn::before{background:var(--lime)}
.d-pulseclub .pc-btn::after{display:none}
.d-pulseclub .pc-btn:hover::before{background:var(--wh)}
.d-pulseclub .pc-alt{color:var(--wh)}
.d-pulseclub .pc-alt::before{background:var(--line2)}
.d-pulseclub .pc-alt::after{inset:1.5px;background:var(--bk)}
.d-pulseclub .pc-alt:hover{color:var(--on)}
.d-pulseclub .pc-alt:hover::before{background:var(--wh)}
.d-pulseclub .pc-alt:hover::after{background:var(--wh)}
.d-pulseclub .pc-text{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;color:var(--wh);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:2px;text-underline-offset:6px}
.d-pulseclub .pc-text:hover{color:var(--lime)}
.d-pulseclub [data-rv]{opacity:0;transform:translateY(42px) skewY(2.5deg);transform-origin:0 100%;transition:opacity .7s var(--ease),transform .9s var(--ease);transition-delay:calc(var(--i,0) * 70ms)}
.d-pulseclub [data-rv].in{opacity:1;transform:none}
.d-pulseclub .pc-hdr{position:fixed;top:0;left:0;right:0;z-index:60;height:var(--hh);transition:transform .45s var(--ease),background-color .3s}
.d-pulseclub .pc-hdr-in{display:flex;align-items:center;gap:clamp(14px,2vw,32px);height:100%}
.d-pulseclub .pc-logo{display:flex;align-items:center;gap:12px;min-width:0;max-width:min(62vw,420px);margin-right:auto;font-family:var(--disp);font-size:clamp(15px,1.25vw,18px);font-weight:800;letter-spacing:-.01em;line-height:1;text-transform:uppercase}
.d-pulseclub .pc-logo span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d-pulseclub .pc-mark{display:grid;flex:none;place-items:center;width:38px;height:38px;background:var(--lime);color:var(--on);font-family:var(--disp);font-size:18px;font-style:normal;font-weight:800;clip-path:polygon(9px 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,0 100%,0 9px);transition:transform .4s var(--ease)}
.d-pulseclub .pc-logo:hover .pc-mark{transform:rotate(-8deg) scale(1.06)}
.d-pulseclub .pc-links{display:none;align-items:center;gap:4px}
.d-pulseclub .pc-links a{position:relative;display:inline-flex;white-space:nowrap;align-items:center;gap:7px;min-height:44px;padding:0 12px;font-family:var(--mono);font-size:12.5px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;color:var(--dim);transition:color .2s}
.d-pulseclub .pc-links a small{font-size:10.5px;color:var(--lime);opacity:.85}
.d-pulseclub .pc-links a::after{content:"";position:absolute;left:12px;right:12px;bottom:8px;height:2px;background:var(--lime);transform:scaleX(0);transform-origin:0 50%;transition:transform .35s var(--ease)}
.d-pulseclub .pc-links a:hover,.d-pulseclub .pc-links a.is-on{color:var(--wh)}
.d-pulseclub .pc-links a:hover::after,.d-pulseclub .pc-links a.is-on::after{transform:none}
.d-pulseclub .pc-now{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;color:var(--wh)}
.d-pulseclub .pc-now::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--dim)}
.d-pulseclub .pc-now.is-open::before{background:var(--lime);box-shadow:0 0 0 0 rgba(204,255,0,.6);animation:pc-ping 1.8s infinite}
.d-pulseclub .pc-hcta{display:none;white-space:nowrap;flex:none;min-height:46px;padding:0 20px;font-size:12px}
.d-pulseclub .pc-hdr .pc-now{display:none}
@media (min-width:1000px){.d-pulseclub .pc-logo{max-width:clamp(170px,20vw,340px)}.d-pulseclub .pc-hdr{background:rgba(11,11,11,.84);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);box-shadow:0 1px 0 var(--line)}.d-pulseclub .pc-hdr.is-hidden{transform:translateY(-100%)}.d-pulseclub .pc-links,.d-pulseclub .pc-hcta{display:inline-flex}}
@media (min-width:1240px){.d-pulseclub .pc-hdr .pc-now:not([hidden]){display:inline-flex}}
@media (max-width:1319px){.d-pulseclub .pc-links a small{display:none}.d-pulseclub .pc-links a{padding:0 9px}}
@media (max-width:999px){.d-pulseclub{--hh:64px}.d-pulseclub .pc-hdr{position:absolute;background:linear-gradient(180deg,rgba(11,11,11,.7),rgba(11,11,11,0))}.d-pulseclub .pc-hdr .pc-now:not([hidden]){display:inline-flex}}
.d-pulseclub .pc-tabs{position:fixed;left:10px;right:10px;bottom:calc(12px + var(--dbh) + 10px + env(safe-area-inset-bottom));z-index:70;display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));align-items:stretch;height:var(--tabh);padding:6px;background:rgba(20,20,20,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 0 0 1px var(--line),0 18px 40px -14px rgba(0,0,0,.8);clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)}
.d-pulseclub .pc-tab{display:grid;place-items:center;align-content:center;gap:3px;min-width:0;min-height:44px;padding:0 2px;border:0;background:none;color:var(--dim);font-family:var(--mono);font-size:11.5px;font-weight:500;letter-spacing:.04em;line-height:1.1;text-transform:uppercase;cursor:pointer;transition:color .2s}
.d-pulseclub .pc-tab span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d-pulseclub .pc-tab svg{width:20px;height:20px}
.d-pulseclub .pc-tab.is-on,.d-pulseclub .pc-tab:hover{color:var(--wh)}
.d-pulseclub .pc-tab.is-on svg{color:var(--lime)}
.d-pulseclub .pc-tab-go{margin:-2px 2px;background:var(--lime);color:var(--on);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
.d-pulseclub .pc-tab-go:hover{color:var(--on);background:var(--wh)}
.d-pulseclub .pc-burger{display:grid;gap:5px;width:20px;height:20px;align-content:center}
.d-pulseclub .pc-burger::before,.d-pulseclub .pc-burger::after{content:"";height:2px;background:currentColor;transition:transform .35s var(--ease)}
.d-pulseclub.menu-open .pc-burger::before{transform:translateY(3.5px) rotate(45deg)}
.d-pulseclub.menu-open .pc-burger::after{transform:translateY(-3.5px) rotate(-45deg)}
.d-pulseclub.menu-open .menu-btn{color:var(--lime)}
@media (min-width:1000px){.d-pulseclub .pc-tabs{display:none}}
.d-pulseclub .pc-sheet{position:fixed;inset:0;z-index:65;display:grid;align-content:start;gap:26px;padding:calc(env(safe-area-inset-top) + 22px) var(--pad) calc(12px + var(--dbh) + var(--tabh) + 40px);overflow-y:auto;background:var(--bk);clip-path:polygon(0 100%,100% 100%,100% 100%,0 100%);visibility:hidden;transition:clip-path .6s var(--snap),visibility 0s .6s}
.d-pulseclub .pc-sheet.is-open{clip-path:polygon(0 0,100% 0,100% 100%,0 100%);visibility:visible;transition:clip-path .6s var(--snap)}
.d-pulseclub .pc-sheet-top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:18px;border-bottom:1px solid var(--line)}
.d-pulseclub .pc-sheet-x{display:grid;place-items:center;width:48px;height:48px;border:1px solid var(--line2);background:none;color:var(--wh);cursor:pointer}
.d-pulseclub .pc-sheet-x svg{width:20px;height:20px}
.d-pulseclub .pc-sheet nav{display:grid}
.d-pulseclub .pc-sheet nav a{display:flex;align-items:baseline;gap:16px;min-height:60px;padding:10px 0;border-bottom:1px solid var(--line);font-family:var(--disp);font-size:clamp(26px,7.6vw,46px);font-weight:800;line-height:1.05;text-transform:uppercase;letter-spacing:-.02em;opacity:0;transform:translateY(30px);transition:opacity .4s,transform .6s var(--ease),color .2s}
.d-pulseclub .pc-sheet nav a small{flex:none;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.08em;color:var(--lime)}
.d-pulseclub .pc-sheet nav a:hover{color:var(--lime)}
.d-pulseclub .pc-sheet.is-open nav a{opacity:1;transform:none;transition-delay:calc(.2s + var(--i,0) * 55ms)}
.d-pulseclub .pc-sheet-foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;color:var(--dim)}
.d-pulseclub .pc-sheet-foot a{display:inline-flex;align-items:center;min-height:44px;color:var(--wh)}
.d-pulseclub .pc-hero{position:relative;overflow:hidden;background:var(--bk)}
.d-pulseclub .pc-hero-grid{position:relative;display:grid}
.d-pulseclub .pc-hero-pic{position:relative;margin:0;overflow:hidden;background:var(--bk3)}
.d-pulseclub .pc-hero-pic img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;filter:grayscale(1) contrast(1.15) brightness(.9);transform:scale(1.08);animation:pc-zoom 1.6s var(--ease) .1s forwards}
.d-pulseclub .pc-hero-pic::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(11,11,11,.55) 0,rgba(11,11,11,0) 26%,rgba(11,11,11,0) 55%,rgba(11,11,11,.9) 100%)}
.d-pulseclub .pc-sticker{position:absolute;z-index:3;display:inline-block;max-width:min(78%,300px);padding:10px 14px;background:var(--lime);color:var(--on);font-family:var(--disp);font-size:clamp(12px,1vw,14px);font-weight:700;line-height:1.2;text-transform:uppercase;transform:rotate(-6deg);box-shadow:6px 6px 0 var(--bk)}
.d-pulseclub .pc-sticker.is-inline{position:relative;transform:rotate(-3deg)}
.d-pulseclub .pc-hero-copy{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr);align-content:end;gap:clamp(18px,2.2vw,28px)}
.d-pulseclub .pc-hero-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px}
.d-pulseclub h1{font-size:clamp(44px,9.4vw,150px);font-weight:900;line-height:.94;letter-spacing:-.035em;text-wrap:balance}
.d-pulseclub h1.is-m{font-size:clamp(38px,6.3vw,104px)}
.d-pulseclub h1.is-s{font-size:clamp(32px,4.9vw,80px)}
.d-pulseclub h1 em{font-style:normal;color:var(--on);background:var(--lime);padding:0 .08em;margin:0 -.02em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.d-pulseclub .pc-w{display:inline-block;overflow:hidden;vertical-align:top;padding:.06em 0 .04em;margin:-.06em 0 -.04em}
.d-pulseclub .pc-w>span{display:inline-block;transform:translateY(108%);animation:pc-rise .9s var(--ease) forwards;animation-delay:calc(.15s + var(--i,0) * 70ms)}
.d-pulseclub .pc-lede{max-width:46ch;font-size:clamp(16.5px,1.2vw,19px);line-height:1.55;color:#d6d6d0}
.d-pulseclub .pc-ctas{display:flex;flex-wrap:wrap;gap:12px}
.d-pulseclub .pc-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:0;margin-top:6px;border-top:1px solid var(--line)}
.d-pulseclub .pc-facts>div{display:grid;gap:4px;align-content:start;padding:14px 16px 4px 0}
.d-pulseclub .pc-facts dt{font-family:var(--mono);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--lime)}
.d-pulseclub .pc-facts dd{margin:0;font-size:15px;color:var(--wh)}
.d-pulseclub .pc-facts a{text-decoration:underline;text-decoration-color:var(--line2);text-underline-offset:4px}
.d-pulseclub .pc-bands{position:relative;z-index:3;height:clamp(118px,11vw,170px);margin-top:clamp(8px,2vw,28px);pointer-events:none}
.d-pulseclub .pc-band{position:absolute;left:-8vw;width:116vw;overflow:hidden;white-space:nowrap}
.d-pulseclub .pc-band.is-a{top:18%;z-index:2;background:var(--lime);color:var(--on);transform:rotate(-2.6deg)}
.d-pulseclub .pc-band.is-b{top:46%;background:var(--bk2);color:var(--wh);box-shadow:0 0 0 1px var(--line);transform:rotate(2.2deg)}
.d-pulseclub .pc-track{display:flex;width:max-content;will-change:transform}
.d-pulseclub .pc-run{display:flex;align-items:center;flex:none}
.d-pulseclub .pc-run span{display:inline-flex;align-items:center;gap:clamp(16px,2vw,30px);padding:clamp(10px,1vw,15px) 0 clamp(10px,1vw,15px) clamp(16px,2vw,30px);font-family:var(--disp);font-size:clamp(17px,1.9vw,30px);font-weight:800;line-height:1;letter-spacing:-.01em;text-transform:uppercase}
.d-pulseclub .pc-band.is-b .pc-run span{font-weight:500;font-size:clamp(14px,1.4vw,22px);letter-spacing:.01em}
.d-pulseclub .pc-run svg{flex:none;width:.9em;height:.9em}
.d-pulseclub .pc-band.is-b .pc-run svg{color:var(--lime)}
@media (min-width:1000px){
.d-pulseclub .pc-hero{padding-top:var(--hh)}
.d-pulseclub .pc-hero-grid{grid-template-columns:repeat(12,minmax(0,1fr));min-height:calc(min(100svh,980px) - var(--hh) - 150px)}
.d-pulseclub .pc-hero-pic{position:absolute;top:calc(var(--hh) * -1);right:0;bottom:-60px;width:min(50vw,760px);clip-path:polygon(26% 0,100% 0,100% 100%,0 100%);animation:pc-wipe 1.1s var(--snap) both}
.d-pulseclub .pc-hero-pic::after{background:linear-gradient(90deg,rgba(11,11,11,.75) 0,rgba(11,11,11,0) 40%),linear-gradient(180deg,rgba(11,11,11,0) 60%,rgba(11,11,11,.85) 100%)}
.d-pulseclub .pc-hero-pic .pc-sticker{top:22%;right:7%}
.d-pulseclub .pc-hero-copy{grid-column:1/-1;padding-top:clamp(48px,7vh,96px);padding-bottom:8px}
.d-pulseclub .pc-hero.no-pic .pc-hero-copy{grid-column:1/-1}
.d-pulseclub .pc-hero-copy h1{max-width:13.5ch}
.d-pulseclub .pc-hero-copy h1.is-m{max-width:15ch}
.d-pulseclub .pc-hero-copy h1.is-s{max-width:19ch}
.d-pulseclub .pc-hero.no-pic .pc-hero-copy h1{max-width:none;font-size:clamp(56px,9.6vw,170px)}
.d-pulseclub .pc-hero.no-pic .pc-hero-copy h1.is-m{font-size:clamp(46px,7.4vw,124px)}
.d-pulseclub .pc-hero.no-pic .pc-hero-copy h1.is-s{font-size:clamp(36px,5.6vw,92px)}
.d-pulseclub .pc-lowrow{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:28px 48px;align-items:end}
.d-pulseclub .pc-hero:not(.no-pic) .pc-lowrow{max-width:min(62vw,880px)}
}
@media (max-width:999px){
.d-pulseclub .pc-hero-pic{height:min(46svh,520px);clip-path:polygon(0 0,100% 0,100% 84%,0 100%);animation:pc-wipe-m 1s var(--snap) both}
.d-pulseclub .pc-hero-pic .pc-sticker{top:calc(var(--hh) + 20px);right:var(--pad);transform:rotate(5deg)}
.d-pulseclub .pc-hero-copy{margin-top:calc(min(46svh,520px) * -.28);padding-inline:var(--pad);gap:16px}
.d-pulseclub .pc-hero .pc-lowrow{gap:18px}
.d-pulseclub .pc-hero.no-pic .pc-hero-copy{margin-top:0;padding-top:calc(var(--hh) + 48px)}
.d-pulseclub .pc-hero.no-pic h1{font-size:clamp(46px,13vw,96px)}
.d-pulseclub .pc-hero.no-pic h1.is-m{font-size:clamp(38px,10.4vw,80px)}
.d-pulseclub .pc-hero.no-pic h1.is-s{font-size:clamp(30px,8.2vw,64px)}
.d-pulseclub h1{font-size:clamp(40px,12.6vw,96px)}
.d-pulseclub h1.is-m{font-size:clamp(32px,9vw,78px)}
.d-pulseclub h1.is-s{font-size:clamp(27px,7.2vw,60px)}
.d-pulseclub .pc-lowrow{display:grid;gap:22px}
}
.d-pulseclub .pc-sec{position:relative;padding-block:var(--z-sec)}
.d-pulseclub .pc-head{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;margin-bottom:clamp(36px,5vw,76px)}
.d-pulseclub .pc-head h2{max-width:16ch}
.d-pulseclub .pc-head h2.is-long{max-width:24ch}
.d-pulseclub .pc-head .pc-intro{max-width:48ch;color:var(--dim);font-size:clamp(16px,1.15vw,18px)}
@media (min-width:1000px){.d-pulseclub .pc-head.is-split{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:end;column-gap:64px}.d-pulseclub .pc-head.is-split .pc-kick{grid-column:1/-1}.d-pulseclub .pc-head.is-split .pc-intro{justify-self:end;padding-bottom:.4em}}
.d-pulseclub .pc-disc{border-top:1px solid var(--line)}
.d-pulseclub .pc-row{position:relative;isolation:isolate;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px clamp(14px,2.4vw,40px);align-items:center;padding:clamp(18px,2.2vw,30px) clamp(4px,1.4vw,22px);border-bottom:1px solid var(--line);transition:color .3s}
.d-pulseclub .pc-row::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--lime);transform:scaleY(0);transform-origin:50% 100%;transition:transform .5s var(--ease)}
.d-pulseclub .pc-row>small{align-self:start;padding-top:.5em;font-family:var(--mono);font-size:12.5px;letter-spacing:.08em;color:var(--lime);transition:color .3s}
.d-pulseclub .pc-row h3{font-size:clamp(22px,3.1vw,48px);font-weight:800;letter-spacing:-.025em;line-height:1}
.d-pulseclub .pc-row-body{display:grid;gap:10px;min-width:0}
.d-pulseclub .pc-row-body p{max-width:58ch;color:var(--dim);transition:color .3s}
.d-pulseclub .pc-row-side{display:flex;align-items:center;gap:clamp(14px,2vw,28px)}
.d-pulseclub .pc-tags{display:flex;flex-wrap:wrap;gap:6px}
.d-pulseclub .pc-tags span{padding:5px 9px;border:1px solid var(--line2);font-family:var(--mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;transition:border-color .3s}
.d-pulseclub .pc-tags .is-price{border-color:var(--lime);color:var(--lime);transition:border-color .3s,color .3s}
.d-pulseclub .pc-thumb{position:relative;flex:none;width:clamp(76px,9vw,150px);aspect-ratio:1;overflow:hidden;clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px);background:var(--bk3)}
.d-pulseclub .pc-thumb img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.1);transform:scale(1.04);transition:filter .5s,transform .8s var(--ease)}
.d-pulseclub .pc-row .pc-ico{display:grid;place-items:center;width:52px;height:52px;color:var(--lime);border:1px solid var(--line2);transition:color .3s,border-color .3s}
.d-pulseclub .pc-row .pc-ico svg{width:24px;height:24px}
@media (hover:hover) and (pointer:fine){.d-pulseclub .pc-row:hover{color:var(--on)}.d-pulseclub .pc-row:hover::before{transform:none}.d-pulseclub .pc-row:hover>small,.d-pulseclub .pc-row:hover .pc-row-body p,.d-pulseclub .pc-row:hover .pc-tags .is-price,.d-pulseclub .pc-row:hover .pc-ico{color:var(--on)}.d-pulseclub .pc-row:hover .pc-tags span,.d-pulseclub .pc-row:hover .pc-ico{border-color:rgba(11,11,11,.4)}.d-pulseclub .pc-row:hover .pc-thumb img{filter:grayscale(0) contrast(1.05);transform:scale(1.12)}}
@media (max-width:700px){.d-pulseclub .pc-row{grid-template-columns:minmax(0,1fr) auto;padding-inline:0}.d-pulseclub .pc-row>small{grid-column:1/-1;padding:0}.d-pulseclub .pc-row-side{grid-column:2;grid-row:2;align-self:start}.d-pulseclub .pc-row-side .pc-tags{display:none}.d-pulseclub .pc-row .pc-tags.is-m{display:flex}.d-pulseclub .pc-thumb{width:78px}}
.d-pulseclub .pc-tags.is-m{display:none}
.d-pulseclub .pc-club{display:grid;gap:clamp(40px,6vw,96px)}
@media (min-width:1000px){.d-pulseclub .pc-club{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center}.d-pulseclub .pc-club.is-solo{grid-template-columns:minmax(0,1fr);max-width:1060px}}
.d-pulseclub .pc-club-copy{display:grid;grid-template-columns:minmax(0,1fr);gap:22px;align-content:start}
.d-pulseclub .pc-club-copy .pc-head{margin-bottom:8px}
.d-pulseclub .pc-lead{font-size:clamp(19px,1.6vw,24px);line-height:1.45;color:var(--wh)}
.d-pulseclub .pc-club-copy>p:not(.pc-lead){max-width:58ch;color:var(--dim)}
.d-pulseclub .pc-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.d-pulseclub .pc-chips li{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border:1px solid var(--line2);font-family:var(--mono);font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;transition:background-color .25s,color .25s,border-color .25s}
.d-pulseclub .pc-chips li svg{width:15px;height:15px;color:var(--lime);transition:color .25s}
.d-pulseclub .pc-chips li:hover{background:var(--lime);border-color:var(--lime);color:var(--on)}
.d-pulseclub .pc-chips li:hover svg{color:var(--on)}
.d-pulseclub .pc-stack{position:relative;padding:0 clamp(28px,5vw,70px) clamp(40px,6vw,80px) 0}
.d-pulseclub .pc-stack-a{position:relative;margin:0;aspect-ratio:4/5;overflow:hidden;clip-path:polygon(0 0,100% 0,100% 88%,82% 100%,0 100%);background:var(--bk3)}
.d-pulseclub .pc-stack img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.12)}
.d-pulseclub .pc-stack-a img{transform:translateY(calc(var(--p,0) * -3%)) scale(1.08)}
.d-pulseclub .pc-stack-b{position:absolute;right:0;bottom:0;width:46%;margin:0;aspect-ratio:1;overflow:hidden;border:6px solid var(--bk);outline:2px solid var(--lime);outline-offset:-2px;background:var(--bk3);transform:translateY(calc(var(--p,0) * 18px))}
.d-pulseclub .pc-stack-tag{position:absolute;left:-10px;top:24px;z-index:2;padding:8px 12px;background:var(--lime);color:var(--on);font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;transform:rotate(-4deg)}
.d-pulseclub .pc-statement{padding-block:clamp(96px,12vw,200px);border-block:1px solid var(--line)}
.d-pulseclub .pc-statement h2{max-width:21ch;font-size:clamp(28px,4.6vw,76px);font-weight:800;line-height:1.04;letter-spacing:-.03em;text-transform:none}
.d-pulseclub .pc-statement h2 .pc-sw{color:#4a4a46;transition:color .35s}
.d-pulseclub .pc-statement h2 .pc-sw.is-lit{color:var(--wh)}
.d-pulseclub .pc-statement h2 em .pc-sw.is-lit{color:var(--lime)}
.d-pulseclub .pc-statement .pc-kick{margin-top:32px}
.d-pulseclub .pc-statement-in{display:grid;gap:28px}
.d-pulseclub .pc-statement-q{width:64px;height:64px;color:var(--lime)}
.d-pulseclub .pc-passes{display:grid;gap:clamp(14px,1.6vw,24px);grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));align-items:stretch}
.d-pulseclub .pc-pass{position:relative;display:grid;grid-template-rows:auto auto 1fr auto;gap:22px;height:100%;padding:clamp(24px,2.6vw,38px);background:var(--bk2);box-shadow:inset 0 0 0 1px var(--line);clip-path:polygon(0 0,calc(100% - 26px) 0,100% 26px,100% 100%,26px 100%,0 calc(100% - 26px));transition:transform .5s var(--ease),box-shadow .3s}
.d-pulseclub .pc-pass:hover{transform:translateY(-8px);box-shadow:inset 0 0 0 1px var(--line2)}
.d-pulseclub .pc-pass-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:18px;border-bottom:1px dashed var(--line2);font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--dim)}
.d-pulseclub .pc-pass-top i{flex:none;width:30px;height:12px;border-radius:999px;box-shadow:inset 0 0 0 1.5px currentColor}
.d-pulseclub .pc-pass h3{font-size:clamp(24px,2.3vw,34px);font-weight:800}
.d-pulseclub .pc-pass-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px}
.d-pulseclub .pc-pass-price b{font-family:var(--disp);font-size:clamp(40px,4.4vw,68px);font-weight:900;line-height:.9;letter-spacing:-.04em}
.d-pulseclub .pc-pass-price span{font-family:var(--mono);font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}
.d-pulseclub .pc-pass-price.is-ask b{text-transform:uppercase;font-size:clamp(24px,2.4vw,34px);letter-spacing:-.02em}
.d-pulseclub .pc-pass-body{display:grid;gap:16px;align-content:start}
.d-pulseclub .pc-pass-body>p:not(.pc-pass-price){color:var(--dim)}
.d-pulseclub .pc-pass ul{display:grid;gap:10px}
.d-pulseclub .pc-pass li{display:flex;gap:10px;align-items:flex-start;font-size:15.5px;line-height:1.4}
.d-pulseclub .pc-pass li svg{flex:none;width:16px;height:16px;margin-top:2px;color:var(--lime)}
.d-pulseclub .pc-pass .btn{width:100%}
.d-pulseclub .pc-pass.is-featured{background:var(--lime);color:var(--on);box-shadow:none}
.d-pulseclub .pc-pass.is-featured .pc-pass-top{color:rgba(11,11,11,.7);border-color:rgba(11,11,11,.3)}
.d-pulseclub .pc-pass.is-featured .pc-pass-body>p:not(.pc-pass-price),.d-pulseclub .pc-pass.is-featured .pc-pass-price span{color:rgba(11,11,11,.74)}
.d-pulseclub .pc-pass.is-featured li svg{color:var(--on)}
.d-pulseclub .pc-pass.is-featured .pc-btn{color:var(--lime)}
.d-pulseclub .pc-pass.is-featured .pc-btn::before{background:var(--on)}
.d-pulseclub .pc-pass.is-featured .pc-btn:hover{color:var(--on)}
.d-pulseclub .pc-pass.is-featured .pc-btn:hover::before{background:var(--wh)}
.d-pulseclub .pc-pass-flag{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;background:var(--on);color:var(--lime);font-family:var(--mono);font-size:11.5px;font-weight:500;letter-spacing:.08em}
@media (min-width:1000px){.d-pulseclub .pc-passes.n3 .pc-pass.is-featured{transform:translateY(-18px)}.d-pulseclub .pc-passes.n3 .pc-pass.is-featured:hover{transform:translateY(-26px)}}
@media (max-width:759px){.d-pulseclub .pc-passes.is-rail{display:flex;gap:12px;margin-inline:calc(var(--pad) * -1);padding:0 var(--pad) 8px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);scrollbar-width:none}.d-pulseclub .pc-passes.is-rail::-webkit-scrollbar{display:none}.d-pulseclub .pc-passes.is-rail>li{flex:0 0 84%;scroll-snap-align:start}}
.d-pulseclub .pc-note{margin-top:28px;max-width:70ch;font-size:14.5px;color:var(--dim)}
.d-pulseclub .pc-note::before{content:"* ";color:var(--lime)}
.d-pulseclub .pc-rail-hint{display:none;margin-top:14px;font-family:var(--mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}
@media (max-width:759px){.d-pulseclub .pc-rail-hint{display:flex;gap:10px;align-items:center}.d-pulseclub .pc-rail-hint i{flex:1;height:2px;background:var(--line);position:relative;overflow:hidden}.d-pulseclub .pc-rail-hint i::after{content:"";position:absolute;inset:0;background:var(--lime);transform-origin:0 50%;transform:scaleX(var(--sp,.25))}}
.d-pulseclub .pc-crew{display:grid;gap:clamp(14px,1.6vw,22px);grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.d-pulseclub .pc-crew.n1{max-width:420px}
.d-pulseclub .pc-card{position:relative;display:grid;align-content:end;height:100%;min-height:clamp(380px,34vw,520px);overflow:hidden;background:var(--bk2);clip-path:polygon(0 0,100% 0,100% calc(100% - 22px),calc(100% - 22px) 100%,0 100%)}
.d-pulseclub .pc-card figure{position:absolute;inset:0;margin:0}
.d-pulseclub .pc-card figure img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.15);transition:transform .9s var(--ease),filter .5s}
.d-pulseclub .pc-card figure::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,11,0) 35%,rgba(11,11,11,.92) 100%)}
.d-pulseclub .pc-card-no{position:absolute;top:16px;left:18px;z-index:2;font-family:var(--mono);font-size:12.5px;letter-spacing:.1em;color:var(--lime)}
.d-pulseclub .pc-card-mono{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--disp);font-size:clamp(90px,10vw,150px);font-weight:900;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.5px var(--line2)}
.d-pulseclub .pc-card-body{position:relative;z-index:2;display:grid;gap:8px;padding:clamp(18px,2vw,26px)}
.d-pulseclub .pc-card h3{font-size:clamp(22px,2vw,30px);font-weight:800}
.d-pulseclub .pc-card h3::after{content:"";display:block;width:44px;height:5px;margin-top:12px;background:var(--lime);transition:width .5s var(--ease)}
.d-pulseclub .pc-card .pc-role{font-family:var(--mono);font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--lime)}
.d-pulseclub .pc-card .pc-bio{color:#d6d6d0;font-size:15px;line-height:1.5}
@media (hover:hover) and (pointer:fine){.d-pulseclub .pc-card .pc-bio{max-height:0;opacity:0;overflow:hidden;transition:max-height .6s var(--ease),opacity .4s}.d-pulseclub .pc-card:hover .pc-bio,.d-pulseclub .pc-card:focus-within .pc-bio{max-height:12em;opacity:1}.d-pulseclub .pc-card:hover figure img{transform:scale(1.06);filter:grayscale(.2) contrast(1.1)}.d-pulseclub .pc-card:hover h3::after{width:100%}}
@media (max-width:759px){.d-pulseclub .pc-crew.is-rail{display:flex;gap:12px;margin-inline:calc(var(--pad) * -1);padding:0 var(--pad) 8px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);scrollbar-width:none}.d-pulseclub .pc-crew.is-rail::-webkit-scrollbar{display:none}.d-pulseclub .pc-crew.is-rail>li{flex:0 0 78%;scroll-snap-align:start}.d-pulseclub .pc-card{min-height:440px}}
.d-pulseclub .pc-week-sec{overflow:hidden}
.d-pulseclub .pc-visit{display:grid;gap:clamp(40px,5vw,80px)}
@media (min-width:1000px){.d-pulseclub .pc-visit{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}}
.d-pulseclub .pc-visit-copy{display:grid;grid-template-columns:minmax(0,1fr);gap:22px;align-content:start}
.d-pulseclub .pc-visit-copy .pc-head{margin-bottom:6px}
.d-pulseclub .pc-visit-copy>p{max-width:46ch;color:var(--dim)}
.d-pulseclub .pc-board{position:relative;padding:clamp(18px,2.4vw,34px);background:var(--bk2);box-shadow:inset 0 0 0 1px var(--line);clip-path:polygon(0 0,calc(100% - 24px) 0,100% 24px,100% 100%,0 100%)}
.d-pulseclub .pc-board-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px 20px;margin-bottom:22px}
.d-pulseclub .pc-board-top>b{font-family:var(--disp);font-size:clamp(17px,1.4vw,21px);font-weight:800;text-transform:uppercase;letter-spacing:-.01em}
.d-pulseclub .pc-axis{display:grid;grid-template-columns:var(--dw) minmax(0,1fr);gap:16px;margin-bottom:6px}
.d-pulseclub .pc-axis ol{position:relative;height:18px}
.d-pulseclub .pc-axis li{position:absolute;left:var(--x);transform:translateX(-50%);font-family:var(--mono);font-size:11.5px;color:var(--dim)}
.d-pulseclub .pc-axis li:first-child{transform:none}
.d-pulseclub .pc-axis li:last-child{transform:translateX(-100%)}
.d-pulseclub .pc-week{--dw:clamp(96px,11vw,140px);border-top:1px solid var(--line)}
.d-pulseclub .pc-board{--dw:clamp(96px,11vw,140px)}
.d-pulseclub .pc-week>div{position:relative;display:grid;grid-template-columns:var(--dw) minmax(0,1fr);gap:6px 16px;align-items:center;min-height:58px;padding:10px 0;border-bottom:1px solid var(--line)}
.d-pulseclub .pc-week dt{font-family:var(--disp);font-size:clamp(13px,1vw,15px);font-weight:700;text-transform:uppercase;letter-spacing:.01em}
.d-pulseclub .pc-week dd{position:relative;display:grid;gap:7px;margin:0;text-align:left}
.d-pulseclub .pc-week .pc-t{font-family:var(--mono);font-size:13px;letter-spacing:.04em;color:var(--wh)}
.d-pulseclub .pc-week .is-shut .pc-t{color:var(--dim)}
.d-pulseclub .pc-bar{position:relative;display:block;height:12px;background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px calc(100% / var(--h,18)))}
.d-pulseclub .pc-bar i{position:absolute;top:0;bottom:0;left:var(--a);width:var(--b);background:var(--wh);transform-origin:0 50%;transform:scaleX(0);transition:transform 1s var(--ease) calc(.2s + var(--k,0) * 60ms),background-color .3s}
.d-pulseclub .pc-board.in .pc-bar i,.d-pulseclub .pc-board.in .pc-bar i{transform:none}
.d-pulseclub .pc-week .is-today dt{color:var(--lime)}
.d-pulseclub .pc-week .is-today .pc-bar i{background:var(--lime)}
.d-pulseclub .pc-week .is-today::before{content:"";position:absolute;left:calc(var(--pad) * -1);top:-1px;bottom:-1px;width:4px;background:var(--lime)}
.d-pulseclub .pc-week .is-today dt::after{content:attr(data-today);display:inline-block;margin-left:10px;padding:2px 6px;background:var(--lime);color:var(--on);font-family:var(--mono);font-size:11px;font-weight:500;letter-spacing:.08em;vertical-align:2px}
.d-pulseclub .pc-nowline{position:absolute;top:-6px;bottom:-6px;left:var(--x);width:2px;background:var(--wh);box-shadow:0 0 0 3px var(--bk2)}
.d-pulseclub .pc-week .is-today{padding-bottom:30px}
.d-pulseclub .pc-nowline::after{content:attr(data-label);position:absolute;top:100%;left:50%;transform:translate(-50%,3px);padding:1px 5px;background:var(--wh);color:var(--on);font-family:var(--mono);font-size:10.5px;font-weight:500;white-space:nowrap}
.d-pulseclub .pc-board .z-note{margin:0;font-family:var(--mono);font-size:14px;letter-spacing:.04em;text-transform:uppercase}
.d-pulseclub .pc-board .pc-plain dd{font-family:var(--mono);font-size:13.5px}
@media (max-width:560px){.d-pulseclub .pc-week>div{grid-template-columns:minmax(0,1fr) auto}.d-pulseclub .pc-week dd{display:contents}.d-pulseclub .pc-week .pc-t{grid-column:2;grid-row:1;text-align:right}.d-pulseclub .pc-week .pc-bar{grid-column:1/-1}.d-pulseclub .pc-axis{grid-template-columns:minmax(0,1fr)}.d-pulseclub .pc-axis>span{display:none}.d-pulseclub .pc-week .is-today::before{left:-18px}}
.d-pulseclub .pc-reach{display:grid;gap:2px;font-style:normal}
.d-pulseclub .pc-reach a,.d-pulseclub .pc-reach span{display:flex;align-items:center;gap:12px;min-height:48px;padding:8px 0;border-bottom:1px solid var(--line);font-size:16px}
.d-pulseclub .pc-reach svg{flex:none;width:18px;height:18px;color:var(--lime)}
.d-pulseclub .pc-reach a:hover{color:var(--lime)}
.d-pulseclub .pc-lime{--z-ink:#0b0b0b;--z-dim:rgba(11,11,11,.74);--z-line:rgba(11,11,11,.22);--z-accent:#0b0b0b;--line:rgba(11,11,11,.2);--line2:rgba(11,11,11,.35);background:var(--lime);color:var(--on);clip-path:polygon(0 var(--cut),100% 0,100% calc(100% - var(--cut)),0 100%);padding-block:calc(var(--z-sec) + var(--cut) * .6);margin-block:calc(var(--cut) * -.4)}
.d-pulseclub .pc-lime h2{line-height:1.12}
.d-pulseclub .pc-lime h2 em{color:var(--on);background:var(--bk);color:var(--lime);padding:0 .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.d-pulseclub .pc-lime .pc-kick{color:var(--on)}
.d-pulseclub .pc-lime .pc-kick::before{background:var(--on)}
.d-pulseclub .pc-lime .pc-kick b{color:var(--on)}
.d-pulseclub .pc-lime .pc-reach svg{color:var(--on)}
.d-pulseclub .pc-lime .pc-reach a:hover{color:var(--on);text-decoration:underline}
.d-pulseclub .pc-lime .z-hours div{border-color:rgba(11,11,11,.2)}
.d-pulseclub .pc-lime .z-hours dd{color:rgba(11,11,11,.8)}
.d-pulseclub .pc-lime .z-hours .is-today dt,.d-pulseclub .pc-lime .z-hours .is-today dd{font-weight:700;color:var(--on)}
.d-pulseclub .pc-lime :focus-visible{outline-color:var(--on)}
.d-pulseclub .pc-desk{display:grid;gap:clamp(36px,5vw,80px)}
@media (min-width:1000px){.d-pulseclub .pc-desk{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}.d-pulseclub .pc-desk.is-solo{grid-template-columns:minmax(0,1fr);max-width:980px}}
.d-pulseclub .pc-desk-copy{display:grid;grid-template-columns:minmax(0,1fr);gap:22px;align-content:start}
.d-pulseclub .pc-desk-copy .pc-head{margin-bottom:6px}
.d-pulseclub .pc-desk-copy h2,.d-pulseclub .pc-visit-copy h2,.d-pulseclub .pc-faq h2,.d-pulseclub .pc-club-copy h2{font-size:clamp(30px,3.9vw,64px)}
.d-pulseclub .pc-desk-copy h2.is-long,.d-pulseclub .pc-visit-copy h2.is-long,.d-pulseclub .pc-faq h2.is-long,.d-pulseclub .pc-club-copy h2.is-long{font-size:clamp(26px,2.8vw,46px)}
.d-pulseclub .pc-desk-copy>p{max-width:50ch;font-size:clamp(16.5px,1.2vw,19px);color:var(--z-dim)}
.d-pulseclub .pc-picked{display:inline-flex;align-items:center;gap:10px;width:max-content;max-width:100%;padding:10px 14px;background:var(--bk);color:var(--lime);font-family:var(--mono);font-size:12.5px;letter-spacing:.06em;text-transform:uppercase}
.d-pulseclub .pc-picked b{font-weight:500;color:var(--wh)}
.d-pulseclub .pc-formcard{--z-ink:#f3f3ee;--z-dim:#a9a9a3;--z-line:rgba(243,243,238,.18);--z-accent:#ccff00;--line:rgba(243,243,238,.14);--line2:rgba(243,243,238,.28);position:relative;padding:clamp(22px,3vw,44px);background:var(--bk);color:var(--wh);clip-path:polygon(0 0,calc(100% - 28px) 0,100% 28px,100% 100%,28px 100%,0 calc(100% - 28px))}
.d-pulseclub .pc-formcard :focus-visible{outline-color:var(--lime)}
.d-pulseclub .pc-formcard .z-field input,.d-pulseclub .pc-formcard .z-field select,.d-pulseclub .pc-formcard .z-field textarea{border-color:rgba(243,243,238,.22);background:var(--bk2)}
.d-pulseclub .pc-formcard .z-field input:focus,.d-pulseclub .pc-formcard .z-field select:focus,.d-pulseclub .pc-formcard .z-field textarea:focus{border-color:var(--lime)}
.d-pulseclub .z-field label{font-family:var(--mono);font-size:12px}
.d-pulseclub .z-field select{background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(-45deg,transparent 50%,currentColor 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat;padding-right:40px}
.d-pulseclub .z-field input[type=date],.d-pulseclub .z-field input[type=time]{color-scheme:dark}
.d-pulseclub .form-status{border-color:var(--lime)}
.d-pulseclub .pc-cta{text-align:left}
.d-pulseclub .pc-cta-in{display:grid;gap:28px;justify-items:start}
.d-pulseclub .pc-cta h2{max-width:15ch;font-size:clamp(36px,6.6vw,112px);font-weight:900;line-height:.94}
.d-pulseclub .pc-cta h2.is-long{font-size:clamp(28px,4.4vw,72px);max-width:22ch}
.d-pulseclub .pc-cta p{max-width:50ch;font-size:clamp(16.5px,1.25vw,20px);color:var(--dim)}
.d-pulseclub .pc-cta-ghost{position:absolute;left:var(--pad);bottom:-.12em;white-space:nowrap;font-family:var(--disp);font-size:clamp(120px,22vw,360px);font-weight:900;line-height:.8;letter-spacing:-.06em;color:transparent;-webkit-text-stroke:1.5px rgba(204,255,0,.22);pointer-events:none;user-select:none;transform:translateX(calc(var(--p,0) * 6%))}
.d-pulseclub .pc-cta{overflow:hidden}
.d-pulseclub .pc-show{position:relative;display:grid;align-items:end;min-height:min(86svh,780px);overflow:hidden;clip-path:polygon(0 var(--cut),100% 0,100% 100%,0 calc(100% - var(--cut)));color:var(--wh)}
.d-pulseclub .pc-show-media{position:absolute;inset:-10% 0}
.d-pulseclub .pc-show-media img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.15);transform:translateY(calc(var(--p,0) * -5%))}
.d-pulseclub .pc-show::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,11,.15) 0,rgba(11,11,11,.25) 40%,rgba(11,11,11,.88) 100%)}
.d-pulseclub .pc-show-in{position:relative;z-index:1;display:grid;gap:22px;justify-items:start;padding-block:clamp(110px,12vw,180px) calc(var(--cut) + clamp(40px,6vw,90px))}
.d-pulseclub .pc-show-in h2{max-width:14ch;font-size:clamp(36px,6.4vw,108px);font-weight:900;line-height:.94}
.d-pulseclub .pc-show-in>p{max-width:46ch;font-size:clamp(16.5px,1.25vw,20px);color:#e2e2dc}
.d-pulseclub .pc-show:not(.has-pic){min-height:0;clip-path:none;border-block:1px solid var(--line)}
.d-pulseclub .pc-show:not(.has-pic)::after{display:none}
.d-pulseclub .pc-show:not(.has-pic) .pc-show-in{padding-block:var(--z-sec)}
.d-pulseclub .pc-film-wrap{position:relative}
.d-pulseclub .pc-film{display:flex;gap:clamp(10px,1.2vw,18px);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);padding:0 var(--pad) 6px;scrollbar-width:none}
.d-pulseclub .pc-film::-webkit-scrollbar{display:none}
.d-pulseclub .pc-film figure{position:relative;flex:none;height:clamp(320px,38vw,560px);margin:0;overflow:hidden;scroll-snap-align:start;background:var(--bk3)}
.d-pulseclub .pc-film figure:nth-child(3n+1){aspect-ratio:4/5}
.d-pulseclub .pc-film figure:nth-child(3n+2){aspect-ratio:5/4}
.d-pulseclub .pc-film figure:nth-child(3n){aspect-ratio:3/4}
.d-pulseclub .pc-film img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.12);transition:filter .6s,transform 1s var(--ease)}
.d-pulseclub .pc-film figure:hover img{filter:grayscale(0);transform:scale(1.04)}
.d-pulseclub .pc-film figure figcaption{position:absolute;left:12px;top:12px;padding:3px 7px;background:var(--bk);font-family:var(--mono);font-size:11.5px;letter-spacing:.08em;color:var(--lime)}
.d-pulseclub .pc-film-nav{display:flex;gap:8px}
.d-pulseclub .pc-film-nav button{display:grid;place-items:center;width:52px;height:52px;border:1px solid var(--line2);background:none;color:var(--wh);cursor:pointer;transition:background-color .25s,color .25s,border-color .25s}
.d-pulseclub .pc-film-nav button:hover{background:var(--lime);border-color:var(--lime);color:var(--on)}
.d-pulseclub .pc-film-nav svg{width:20px;height:20px}
.d-pulseclub .pc-film-nav [data-scroll=prev] svg{transform:scaleX(-1)}
.d-pulseclub .pc-head-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px;margin-bottom:clamp(36px,5vw,76px)}
.d-pulseclub .pc-head-row .pc-head{margin-bottom:0}
.d-pulseclub .pc-rounds{display:grid;gap:clamp(12px,1.4vw,20px);grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));counter-reset:r}
.d-pulseclub .pc-round{position:relative;display:grid;gap:14px;align-content:start;padding:26px 0 0}
.d-pulseclub .pc-round::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:var(--line)}
.d-pulseclub .pc-round::after{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:var(--lime);transform:scaleX(0);transform-origin:0 50%;transition:transform 1.1s var(--ease) calc(.25s + var(--i,0) * 160ms)}
.d-pulseclub .pc-round.in::after{transform:none}
.d-pulseclub .pc-round b{font-family:var(--disp);font-size:clamp(44px,4.6vw,72px);font-weight:900;line-height:.85;letter-spacing:-.05em;color:var(--lime)}
.d-pulseclub .pc-round small{font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--dim)}
.d-pulseclub .pc-round p{color:var(--dim);max-width:34ch}
.d-pulseclub .pc-perks{display:grid;gap:1px;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));background:var(--line);box-shadow:0 0 0 1px var(--line)}
.d-pulseclub .pc-perk{display:grid;gap:14px;align-content:start;padding:clamp(24px,2.6vw,38px);background:var(--bk);transition:background-color .3s}
.d-pulseclub .pc-perk:hover{background:var(--bk2)}
.d-pulseclub .pc-perk .pc-ico{display:grid;place-items:center;width:54px;height:54px;background:var(--lime);color:var(--on);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);transition:transform .45s var(--ease)}
.d-pulseclub .pc-perk:hover .pc-ico{transform:rotate(-8deg)}
.d-pulseclub .pc-perk .pc-ico svg{width:24px;height:24px}
.d-pulseclub .pc-perk p{color:var(--dim)}
.d-pulseclub .pc-faq{display:grid;gap:clamp(30px,4vw,64px)}
@media (min-width:1000px){.d-pulseclub .pc-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.d-pulseclub .pc-faq .pc-head{position:sticky;top:calc(var(--hh) + 30px)}}
.d-pulseclub .pc-acc{border-top:1px solid var(--line)}
.d-pulseclub .pc-acc details{position:relative;border-bottom:1px solid var(--line)}
.d-pulseclub .pc-acc details::before{content:"";position:absolute;left:0;top:-1px;width:4px;height:0;background:var(--lime);transition:height .4s var(--ease)}
.d-pulseclub .pc-acc details[open]::before{height:calc(100% + 2px)}
.d-pulseclub .pc-acc summary{display:flex;justify-content:space-between;align-items:center;gap:20px;min-height:48px;padding:22px 0;font-family:var(--disp);font-size:clamp(16px,1.3vw,20px);font-weight:600;line-height:1.25;cursor:pointer;list-style:none;transition:padding-left .4s var(--ease),color .2s}
.d-pulseclub .pc-acc summary::-webkit-details-marker{display:none}
.d-pulseclub .pc-acc summary:hover{color:var(--lime)}
.d-pulseclub .pc-acc details[open] summary{padding-left:22px}
.d-pulseclub .pc-acc summary i{position:relative;flex:none;display:grid;place-items:center;width:40px;height:40px;border:1px solid var(--line2);transition:transform .4s var(--ease),background-color .3s,border-color .3s}
.d-pulseclub .pc-acc summary i::before,.d-pulseclub .pc-acc summary i::after{content:"";position:absolute;width:14px;height:2px;background:currentColor}
.d-pulseclub .pc-acc summary i::after{transform:rotate(90deg)}
.d-pulseclub .pc-acc details[open] summary i{transform:rotate(45deg);background:var(--lime);border-color:var(--lime);color:var(--on)}
.d-pulseclub .pc-acc details>p{max-width:62ch;padding:0 0 26px 22px;color:var(--dim)}
.d-pulseclub .z-sec h2,.d-pulseclub .z-head h2{font-size:clamp(30px,4.4vw,70px)}
.d-pulseclub .z-card,.d-pulseclub .z-panel,.d-pulseclub .z-channel{clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%)}
.d-pulseclub .z-ico{color:var(--lime);border-color:var(--line2)}
.d-pulseclub .z-quotes blockquote>p{font-size:clamp(18px,1.6vw,24px);font-weight:500;line-height:1.35}
.d-pulseclub .z-pack-price b{font-weight:900}
.d-pulseclub .z-ba{clip-path:polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,0 100%)}
.d-pulseclub .z-dots b{font-weight:600}
.d-pulseclub .z-pic img,.d-pulseclub .z-ba img{filter:grayscale(1) contrast(1.1)}
.d-pulseclub .pc-foot{position:relative;padding:clamp(70px,9vw,130px) 0 calc(36px + env(safe-area-inset-bottom));background:var(--bk);border-top:1px solid var(--line);overflow:hidden}
.d-pulseclub .pc-foot-cta{display:grid;gap:26px;justify-items:start;padding-bottom:clamp(40px,5vw,72px)}
.d-pulseclub .pc-foot-cta p{max-width:48ch;color:var(--dim)}
.d-pulseclub .pc-foot-name{display:block;margin:0 0 clamp(30px,4vw,60px);font-family:var(--disp);font-size:clamp(44px,10.5vw,190px);font-weight:900;line-height:.86;letter-spacing:-.05em;text-transform:uppercase;white-space:nowrap;color:var(--lime);overflow:hidden}
.d-pulseclub .pc-foot-grid{display:grid;gap:34px 40px;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));padding:clamp(30px,4vw,48px) 0;border-top:1px solid var(--line)}
.d-pulseclub .pc-foot-grid h3{margin-bottom:14px;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.1em;color:var(--lime)}
.d-pulseclub .pc-foot-grid>div{display:grid;gap:2px;align-content:start}
.d-pulseclub .pc-foot-grid a,.d-pulseclub .pc-foot-grid span{display:flex;align-items:center;min-height:40px;color:var(--wh)}
.d-pulseclub .pc-foot-grid a:hover{color:var(--lime)}
.d-pulseclub .pc-foot-grid .z-hours{border:0}
.d-pulseclub .pc-foot-grid .z-hours div{padding:8px 0;border-color:var(--line);font-size:14.5px}
.d-pulseclub .pc-foot-grid .z-hours .is-today dt,.d-pulseclub .pc-foot-grid .z-hours .is-today dd{color:var(--lime)}
.d-pulseclub .pc-legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding-top:24px;border-top:1px solid var(--line);font-size:13px;color:var(--dim)}
.d-pulseclub .pc-legal a{text-decoration:underline;text-underline-offset:3px}
.d-pulseclub .pc-top{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-family:var(--mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--wh)}
.d-pulseclub .pc-top svg{width:16px;height:16px;transform:rotate(-90deg);color:var(--lime)}
@media (max-width:999px){.d-pulseclub .pc-foot{padding-bottom:calc(12px + var(--dbh) + var(--tabh) + 44px + env(safe-area-inset-bottom))}}
@media (max-width:999px) and (max-height:760px){.d-pulseclub .pc-hero.no-pic .pc-hero-copy{padding-top:calc(var(--hh) + 12px)}.d-pulseclub .pc-hero-pic{height:34svh}.d-pulseclub .pc-hero-copy{margin-top:calc(34svh * -.3);gap:12px}.d-pulseclub .pc-hero .pc-lowrow{gap:12px}.d-pulseclub .pc-hero .pc-lede{font-size:15px;line-height:1.45}.d-pulseclub .pc-hero .pc-ctas{gap:4px}.d-pulseclub .pc-hero .pc-alt{min-height:44px;padding:0 2px;text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:2px;text-underline-offset:6px}.d-pulseclub .pc-hero .pc-alt::before,.d-pulseclub .pc-hero .pc-alt::after{display:none}.d-pulseclub .pc-hero .pc-alt:hover{color:var(--lime)}}
@keyframes pc-rise{to{transform:none}}
@keyframes pc-zoom{to{transform:scale(1)}}
@keyframes pc-wipe{from{clip-path:polygon(100% 0,100% 0,100% 100%,74% 100%)}to{clip-path:polygon(26% 0,100% 0,100% 100%,0 100%)}}
@keyframes pc-wipe-m{from{clip-path:polygon(0 0,100% 0,100% 0,0 0)}to{clip-path:polygon(0 0,100% 0,100% 84%,0 100%)}}
@keyframes pc-ping{0%{box-shadow:0 0 0 0 rgba(204,255,0,.55)}80%,100%{box-shadow:0 0 0 9px rgba(204,255,0,0)}}
@media (prefers-reduced-motion:reduce){.d-pulseclub [data-rv]{opacity:1;transform:none}.d-pulseclub .pc-w>span{animation:none;transform:none}.d-pulseclub .pc-hero-pic,.d-pulseclub .pc-hero-pic img{animation:none;transform:none}.d-pulseclub .pc-now.is-open::before{animation:none}.d-pulseclub .pc-bar i{transform:none}.d-pulseclub .pc-round::after{transform:none}}
`
  .replace(/\n/g, "")
  .trim();

/**
 * The demo bar's real height (the tab bar sits just above it), the header that steps aside on
 * the way down, the tape bands (they run faster while you scroll), the statement lit word by
 * word, the navigation that follows the section in view, choosing a membership (written into
 * the request form), the swipe progress of the rails and the "now" line on today's row.
 */
const JS = `(function(){var d=document,W=window,root=d.querySelector('.d-pulseclub');if(!root)return;var q=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var bar=d.querySelector('.demo-bar');function dbh(){if(bar)root.style.setProperty('--dbh',bar.offsetHeight+'px')}dbh();W.addEventListener('resize',dbh);W.addEventListener('load',dbh);
var hdr=root.querySelector('.pc-hdr'),lastY=W.scrollY,vel=0;
W.addEventListener('scroll',function(){var y=W.scrollY,dy=y-lastY;lastY=y;vel=Math.max(-60,Math.min(60,vel+dy*.25));if(hdr&&!root.classList.contains('menu-open')){if(dy>6&&y>280)hdr.classList.add('is-hidden');else if(dy<-6||y<120)hdr.classList.remove('is-hidden')}},{passive:true});
q('.pc-links a,.pc-sheet a').forEach(function(a){a.addEventListener('focus',function(){if(hdr)hdr.classList.remove('is-hidden')})});
var tracks=q('[data-marq]'),runs=[];tracks.forEach(function(t){runs.push({el:t,dir:+t.getAttribute('data-marq'),x:0,on:true})});
if(!reduce&&runs.length){if('IntersectionObserver' in W){var mo=new IntersectionObserver(function(es){es.forEach(function(e){runs.forEach(function(r){if(r.el===e.target)r.on=e.isIntersecting})})});runs.forEach(function(r){mo.observe(r.el)})}
var last=0;function step(ts){var dt=last?Math.min(48,ts-last):16;last=ts;vel*=.92;runs.forEach(function(r){if(!r.on)return;var w=r.el.firstElementChild?r.el.firstElementChild.offsetWidth:0;if(!w)return;r.x+=r.dir*(dt*.045+Math.abs(vel)*.35);if(r.x<=-w)r.x+=w;if(r.x>0)r.x-=w;r.el.style.transform='translate3d('+r.x.toFixed(1)+'px,0,0)'});requestAnimationFrame(step)}
runs.forEach(function(r){if(r.dir>0)r.x=-1});requestAnimationFrame(step)}
q('[data-lit]').forEach(function(h){var ws=q('.pc-sw',h);if(reduce){ws.forEach(function(w){w.classList.add('is-lit')});return}
var raf=0;function lit(){raf=0;var r=h.getBoundingClientRect(),vh=W.innerHeight,p=(vh*.88-r.top)/(r.height+vh*.4);p=Math.max(0,Math.min(1,p));var n=Math.round(p*ws.length*1.15);ws.forEach(function(w,k){w.classList.toggle('is-lit',k<n)})}
W.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(lit)},{passive:true});W.addEventListener('resize',lit);lit()});
var links=q('[data-spy]');if(links.length&&'IntersectionObserver' in W){var map={};links.forEach(function(a){var id=a.getAttribute('href').slice(1);(map[id]=map[id]||[]).push(a)});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;links.forEach(function(a){a.classList.remove('is-on');a.removeAttribute('aria-current')});(map[e.target.id]||[]).forEach(function(a){a.classList.add('is-on');a.setAttribute('aria-current','true')})})},{rootMargin:'-45% 0px -50% 0px'});
Object.keys(map).forEach(function(id){var s=d.getElementById(id);if(s)so.observe(s)})}
q('[data-pick]').forEach(function(a){a.addEventListener('click',function(){var v=a.getAttribute('data-pick'),t=d.getElementById((a.getAttribute('href')||'').slice(1));q('[data-out="pc-pick"]').forEach(function(o){o.textContent=v;var w=o.closest('[data-picked]');if(w)w.hidden=false});if(!t)return;var ta=t.querySelector('form textarea');if(ta){var pre=ta.getAttribute('data-pre')||'';var line=a.getAttribute('data-line')+' '+v;if(!ta.value||ta.value===pre){ta.value=line;ta.setAttribute('data-pre',line)}}})});
q('[data-rail]').forEach(function(r){var hint=r.parentNode.querySelector('.pc-rail-hint');if(!hint)return;function upd(){var m=r.scrollWidth-r.clientWidth;var p=m>0?(r.scrollLeft+r.clientWidth)/r.scrollWidth:1;hint.style.setProperty('--sp',p.toFixed(3))}r.addEventListener('scroll',upd,{passive:true});W.addEventListener('resize',upd);upd()});
var boards=q('.pc-board[data-lo]');if(boards.length){var now=new Date(),mins=now.getHours()*60+now.getMinutes();try{var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now),o={};f.forEach(function(x){o[x.type]=x.value});mins=+o.hour*60+ +o.minute}catch(e){}
boards.forEach(function(b){var lo=+b.getAttribute('data-lo'),hi=+b.getAttribute('data-hi'),row=b.querySelector('.pc-week .is-today');if(!row||mins<lo||mins>hi)return;var t=row.querySelector('.pc-bar');if(!t)return;var l=d.createElement('span');l.className='pc-nowline';l.setAttribute('aria-hidden','true');l.setAttribute('data-label',(b.getAttribute('data-nowlabel')||'')+' '+String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0'));l.style.setProperty('--x',((mins-lo)/(hi-lo)*100).toFixed(2)+'%');t.appendChild(l)})}
q('.pc-board').forEach(function(b){if(reduce||!('IntersectionObserver' in W)){b.classList.add('in');return}var bo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){b.classList.add('in');bo.disconnect()}})},{threshold:.2});bo.observe(b)});
})();`;

/* ── words ── */

type Words = {
  go: string;
  pick: string;
  picked: string;
  interest: string;
  closed: string;
  unknown: string;
  now: string;
  today: string;
  prev: string;
  next: string;
  top: string;
  swipe: string;
  days: string[];
  short: Partial<Record<SiteSection["type"], string>>;
};

const WORDS: Record<string, Words> = {
  nl: {
    go: "Start",
    pick: "Kies",
    picked: "Gekozen",
    interest: "Interesse in:",
    closed: "Gesloten",
    unknown: "—",
    now: "Nu",
    today: "Vandaag",
    prev: "Vorige",
    next: "Volgende",
    top: "Naar boven",
    swipe: "Swipe",
    days: ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"],
    short: { about: "Over", services: "Aanbod", menu: "Menu", packages: "Tarieven", team: "Team", gallery: "Beeld", process: "Stappen", booking: "Plannen", hours: "Tijden", faq: "Vragen", contact: "Contact" },
  },
  en: {
    go: "Start",
    pick: "Choose",
    picked: "Selected",
    interest: "Interested in:",
    closed: "Closed",
    unknown: "—",
    now: "Now",
    today: "Today",
    prev: "Previous",
    next: "Next",
    top: "Back to top",
    swipe: "Swipe",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    short: { about: "About", services: "Offer", menu: "Menu", packages: "Prices", team: "Team", gallery: "Gallery", process: "Steps", booking: "Book", hours: "Hours", faq: "FAQ", contact: "Contact" },
  },
  de: {
    go: "Los",
    pick: "Wählen",
    picked: "Gewählt",
    interest: "Interesse an:",
    closed: "Geschlossen",
    unknown: "—",
    now: "Jetzt",
    today: "Heute",
    prev: "Zurück",
    next: "Weiter",
    top: "Nach oben",
    swipe: "Wischen",
    days: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
    short: { about: "Über", services: "Angebot", menu: "Karte", packages: "Preise", team: "Team", gallery: "Bilder", process: "Ablauf", booking: "Buchen", hours: "Zeiten", faq: "Fragen", contact: "Kontakt" },
  },
  fr: {
    go: "Go",
    pick: "Choisir",
    picked: "Choisi",
    interest: "Intéressé par :",
    closed: "Fermé",
    unknown: "—",
    now: "Now",
    today: "Aujourd’hui",
    prev: "Précédent",
    next: "Suivant",
    top: "Haut de page",
    swipe: "Glisser",
    days: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"],
    short: { about: "Club", services: "Offre", menu: "Carte", packages: "Tarifs", team: "Équipe", gallery: "Images", process: "Étapes", booking: "Réserver", hours: "Horaires", faq: "Questions", contact: "Contact" },
  },
};
const words = (c: Ctx) => WORDS[c.spec.meta.lang] ?? WORDS.nl;

const TAB_ICON: Partial<Record<SiteSection["type"], Parameters<typeof Icon>[0]["name"]>> = {
  about: "heart",
  services: "flame",
  menu: "utensils",
  packages: "key",
  team: "user",
  gallery: "camera",
  process: "spark",
  booking: "calendar",
  hours: "clock",
  faq: "chat",
  contact: "phone",
};

/* ── small marks ── */

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true">
    <path d="M3 12h16M13 5l7 7-7 7" />
  </svg>
);

const Bolt = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 1 4 14h6l-2 9 11-14h-6.5L14 1Z" />
  </svg>
);

const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
);

const no = (n: number) => String(n + 1).padStart(2, "0");

/* ── opening hours as a week board ── */

const DAY_INDEX: Record<string, number> = {
  maandag: 0, monday: 0, montag: 0, lundi: 0, ma: 0, mon: 0, mo: 0,
  dinsdag: 1, tuesday: 1, dienstag: 1, mardi: 1, di: 1, tue: 1, tues: 1,
  woensdag: 2, wednesday: 2, mittwoch: 2, mercredi: 2, wo: 2, wed: 2, mi: 2,
  donderdag: 3, thursday: 3, donnerstag: 3, jeudi: 3, do: 3, thu: 3, thur: 3, thurs: 3,
  vrijdag: 4, friday: 4, freitag: 4, vendredi: 4, vr: 4, fri: 4, fr: 4,
  zaterdag: 5, saturday: 5, samstag: 5, samedi: 5, za: 5, sat: 5, sa: 5,
  zondag: 6, sunday: 6, sonntag: 6, dimanche: 6, zo: 6, sun: 6, so: 6,
};

/** Which weekdays (0 = Monday) a label names: "Dinsdag – Vrijdag", "Za & zo", "Monday". Null when unsure. */
function parseDays(label: string): number[] | null {
  const t = label.toLowerCase().replace(/\./g, " ");
  const tokens = t.match(/[a-zäöüéèû]+/g) ?? [];
  const ds = tokens.map((w) => DAY_INDEX[w]);
  const range = /(–|—|-|\bt\/m\b|\btot en met\b|\btot\b|\bto\b|\bthrough\b|\bbis\b|\bau\b|\sà\s)/.test(t);
  const known = ds.filter((x): x is number => x !== undefined);
  if (!known.length) return null;
  if (range && known.length === 2) {
    const out: number[] = [];
    for (let k = known[0], g = 0; g < 8; g++, k = (k + 1) % 7) {
      out.push(k);
      if (k === known[1]) break;
    }
    return out;
  }
  // Words that are not days ("en", "&", "feestdagen") make a label uncertain unless they are joiners.
  const stray = tokens.filter((w) => DAY_INDEX[w] === undefined && !["en", "and", "und", "et", "t", "m", "tot", "met", "to", "through", "bis", "au"].includes(w));
  return stray.length ? null : [...new Set(known)];
}

/** Opening spans in minutes from the time text: "06:00 – 23:00", "9:00 AM – 5:00 PM", two shifts. */
function parseSpans(value: string): { closed: boolean; spans: [number, number][] } | null {
  if (/gesloten|closed|geschlossen|ferm[ée]/i.test(value)) return { closed: true, spans: [] };
  if (/24\s*(uur|hours|h\b|stunden)|24\/7/i.test(value)) return { closed: false, spans: [[0, 1440]] };
  const re = /(\d{1,2})[:.](\d{2})\s*(am|pm)?\s*(?:–|—|-|tot|to|bis|à)\s*(\d{1,2})[:.](\d{2})\s*(am|pm)?/gi;
  const out: [number, number][] = [];
  const h24 = (h: number, ap?: string) => (ap ? (h % 12) + (ap.toLowerCase() === "pm" ? 12 : 0) : h);
  for (const m of value.matchAll(re)) {
    const s = h24(+m[1], m[3]) * 60 + +m[2];
    let e = h24(+m[4], m[6]) * 60 + +m[5];
    if (e <= s) e = 1440;
    out.push([s, Math.min(e, 1440)]);
  }
  return out.length ? { closed: false, spans: out } : null;
}

type WeekRow = { day: string; text: string; closed: boolean; spans: [number, number][] | null; today?: boolean };

/** One row per weekday when every line names its days; otherwise the lines as written. */
function weekRows(lines: string[], w: Words): { rows: WeekRow[]; lo: number; hi: number; drawn: boolean } {
  const parsed = lines.map((l) => {
    const k = l.indexOf(":");
    const label = k > 0 ? l.slice(0, k).trim() : l;
    const value = k > 0 ? l.slice(k + 1).trim() : "";
    return { label, value, days: parseDays(label), times: parseSpans(value) };
  });
  let rows: WeekRow[];
  if (parsed.every((p) => p.days)) {
    rows = w.days.map((name, d) => {
      const p = [...parsed].reverse().find((x) => x.days!.includes(d));
      if (!p) return { day: name, text: w.unknown, closed: false, spans: null };
      return { day: name, text: p.value || w.unknown, closed: Boolean(p.times?.closed), spans: p.times?.spans ?? null };
    });
  } else {
    rows = parsed.map((p) => ({ day: p.label, text: p.value, closed: Boolean(p.times?.closed), spans: p.times?.spans ?? null }));
  }
  const all = rows.flatMap((r) => r.spans ?? []);
  if (!all.length) return { rows, lo: 0, hi: 1440, drawn: false };
  let lo = Math.floor(Math.min(...all.map((s) => s[0])) / 60);
  let hi = Math.ceil(Math.max(...all.map((s) => s[1])) / 60);
  if (hi - lo < 8) {
    lo = Math.max(0, lo - 1);
    hi = Math.min(24, Math.max(hi + 1, lo + 8));
  }
  return { rows, lo: lo * 60, hi: hi * 60, drawn: true };
}

function WeekBoard({ c, title }: { c: Ctx; title?: string }) {
  const w = words(c);
  const lines = c.spec.business.openingHours;
  if (!lines?.length)
    return (
      <div className="pc-board" data-rv>
        <p className="z-note">{c.t.hoursTbc}</p>
      </div>
    );
  const { rows, lo, hi, drawn } = weekRows(lines, w);
  const span = hi - lo;
  const hours = span / 60;
  const step = hours > 12 ? 3 : 2;
  const ticks: number[] = [];
  for (let h = lo / 60; h <= hi / 60; h += step) ticks.push(h);
  if (hi / 60 - ticks[ticks.length - 1] >= step) ticks.push(hi / 60);
  const pos = (m: number) => `${(((m - lo) / span) * 100).toFixed(2)}%`;
  return (
    <div className="pc-board" data-lo={drawn ? lo : undefined} data-hi={drawn ? hi : undefined} data-nowlabel={w.now}>
      <div className="pc-board-top">
        <b>{title ?? c.t.hours}</b>
        <NowBadge c={c} className="pc-now" />
      </div>
      {drawn ? (
        <div className="pc-axis" aria-hidden="true">
          <span />
          <ol>
            {ticks.map((h) => (
              <li key={h} style={css({ "--x": pos(h * 60) })}>
                {String(h % 24).padStart(2, "0")}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
      <dl className="z-hours pc-week">
        {rows.map((r, k) => (
          <div key={k} className={r.closed ? "is-shut" : undefined} style={css({ "--k": k })}>
            <dt data-today={w.today}>{r.day}</dt>
            <dd>
              <span className="pc-t">{r.text}</span>
              {drawn ? (
                <span className="pc-bar" aria-hidden="true" style={css({ "--h": hours })}>
                  {(r.spans ?? []).map((s, n) => (
                    <i key={n} style={css({ "--a": pos(s[0]), "--b": `${(((s[1] - s[0]) / span) * 100).toFixed(2)}%` })} />
                  ))}
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ── shared pieces ── */

/** The target of the requests: the booking form, else contact. */
const formHref = (c: Ctx) => {
  const s = c.spec.sections.find((x) => x.type === "booking") ?? c.spec.sections.find((x) => x.type === "contact" && x.showForm) ?? c.spec.sections.find((x) => x.type === "contact");
  return s ? `#${s.id}` : null;
};

function Head({ kicker, title, intro, id, n, split }: HeadProps & { n?: number; split?: boolean }) {
  return (
    <header className={`pc-head${split && intro ? " is-split" : ""}`}>
      {kicker ? (
        <p className="pc-kick" data-rv>
          {n !== undefined ? <b>{no(n)}</b> : null}
          {kicker}
        </p>
      ) : null}
      <h2 id={id} className={long(title)} data-rv>
        {em(title)}
      </h2>
      {intro ? (
        <p className="pc-intro" data-rv>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** The headline word by word, every word rising out of its own mask. */
function Rise({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let n = 0;
  let prev = "";
  text.split(/\*([^*]+)\*/).forEach((chunk, k) => {
    const ws = chunk.split(/\s+/).filter(Boolean);
    if (!ws.length) return;
    const group: ReactNode[] = [];
    ws.forEach((w, j) => {
      if (j) group.push(" ");
      group.push(
        <span key={`${k}-${j}`} className="pc-w">
          <span style={i(n++)}>{w}</span>
        </span>,
      );
    });
    if (out.length && (/^\s/.test(chunk) || /\s$/.test(prev))) out.push(" ");
    prev = chunk;
    out.push(k % 2 ? <em key={`e${k}`}>{group}</em> : <span key={`s${k}`}>{group}</span>);
  });
  return <>{out}</>;
}

/** A sentence as words that light up while it scrolls past. */
function Lit({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let prev = "";
  text.split(/\*([^*]+)\*/).forEach((chunk, k) => {
    const ws = chunk.split(/\s+/).filter(Boolean);
    if (!ws.length) return;
    const group: ReactNode[] = [];
    ws.forEach((w, j) => {
      if (j) group.push(" ");
      group.push(
        <span key={`${k}-${j}`} className="pc-sw">
          {w}
        </span>,
      );
    });
    if (out.length && (/^\s/.test(chunk) || /\s$/.test(prev))) out.push(" ");
    prev = chunk;
    out.push(k % 2 ? <em key={`e${k}`}>{group}</em> : <span key={`s${k}`}>{group}</span>);
  });
  return <>{out}</>;
}

function ReachList({ c }: { c: Ctx }) {
  const b = c.spec.business;
  if (!b.address && !b.phone && !b.email) return null;
  return (
    <address className="pc-reach" data-rv>
      {b.address ? (
        <span>
          <Icon name="map" />
          {b.address}
        </span>
      ) : null}
      {b.phone ? (
        <a href={tel(b.phone)}>
          <Icon name="phone" />
          {b.phone}
        </a>
      ) : null}
      {b.email ? (
        <a href={`mailto:${b.email}`}>
          <Icon name="chat" />
          {b.email}
        </a>
      ) : null}
      {b.mapsUrl ? (
        <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
          <Arrow />
          {c.t.route}
        </a>
      ) : null}
    </address>
  );
}

/** The running words of the bands: the business's own offer, else its name and tagline. */
function bandWords(c: Ctx): string[] {
  const own = offerWords(c, 8);
  const base = own.length >= 2 ? own : [c.name, c.spec.business.tagline || c.spec.hero.eyebrow].filter(Boolean);
  const out: string[] = [];
  while (out.length < 10) out.push(...base);
  return out;
}

function Band({ items, dir, kind }: { items: string[]; dir: number; kind: "a" | "b" }) {
  const run = (key: number) => (
    <div className="pc-run" key={key}>
      {items.map((w, k) => (
        <span key={k}>
          {w}
          <Bolt />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`pc-band is-${kind}`}>
      <div className="pc-track" data-marq={dir}>
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}

/* ── header, menu and tab bar ── */

function Header(c: Ctx) {
  const b = c.spec.business;
  const w = words(c);
  const cta = c.spec.hero.primaryCta;
  const typeOf = (id: string) => c.spec.sections.find((s) => s.id === id)?.type;
  const order: SiteSection["type"][] = ["services", "packages", "hours", "team", "about", "menu", "booking", "process", "gallery", "faq", "contact"];
  const tabs = c.nav
    .filter((n) => `#${n.id}` !== cta.href)
    .sort((x, y) => order.indexOf(typeOf(x.id) ?? "about") - order.indexOf(typeOf(y.id) ?? "about"))
    .slice(0, 3);
  const short = (n: { id: string; label: string }) => {
    const t = typeOf(n.id);
    return n.label.length <= 9 ? n.label : ((t && w.short[t]) ?? n.label);
  };
  const tabEl = (n: { id: string; label: string }) => (
    <a key={n.id} href={`#${n.id}`} className="pc-tab" data-spy>
      <Icon name={TAB_ICON[typeOf(n.id) ?? "about"] ?? "spark"} />
      <span>{short(n)}</span>
    </a>
  );
  return (
    <>
      <header className="pc-hdr hdr">
        <div className="pc-wrap pc-hdr-in">
          <a href="#top" className="pc-logo" aria-label={c.name}>
            <i className="pc-mark" aria-hidden="true">
              <Initial c={c} />
            </i>
            <span>{c.name}</span>
          </a>
          <nav aria-label={c.t.menu} className="pc-links" data-nav>
            {c.nav.map((n, k) => (
              <a key={n.id} href={`#${n.id}`} data-spy>
                <small>{no(k)}</small>
                {n.label}
              </a>
            ))}
          </nav>
          <NowBadge c={c} className="pc-now" />
          <a href={cta.href} className="btn pc-btn pc-hcta">
            {cta.label}
            <Arrow />
          </a>
        </div>
      </header>
      <nav className="pc-tabs" aria-label={c.t.menu} style={css({ "--n": tabs.length + 2 })}>
        {tabs.slice(0, 2).map(tabEl)}
        <a href={cta.href} className="pc-tab pc-tab-go" aria-label={cta.label}>
          <Bolt />
          <span>{w.go}</span>
        </a>
        {tabs.slice(2).map(tabEl)}
        <button type="button" className="pc-tab menu-btn" aria-expanded="false" aria-controls="pc-menu">
          <i className="pc-burger" aria-hidden="true" />
          <span data-label data-open={c.t.menu} data-close={c.t.close}>
            {c.t.menu}
          </span>
        </button>
      </nav>
      <div id="pc-menu" className="pc-sheet" data-nav inert>
        <div className="pc-sheet-top">
          <span className="pc-kick">{c.name}</span>
          <button type="button" className="pc-sheet-x" data-menu-close aria-label={c.t.close}>
            <Cross />
          </button>
        </div>
        <nav aria-label={c.t.menu}>
          {c.nav.map((n, k) => (
            <a key={n.id} href={`#${n.id}`} style={i(k)}>
              <small>{no(k)}</small>
              {n.label}
            </a>
          ))}
        </nav>
        <a href={cta.href} className="btn pc-btn">
          {cta.label}
          <Arrow />
        </a>
        <div className="pc-sheet-foot">
          <NowBadge c={c} className="pc-now" />
          {b.address || b.city ? <span>{b.address ?? b.city}</span> : null}
          {b.phone ? <a href={tel(b.phone)}>{b.phone}</a> : null}
        </div>
      </div>
    </>
  );
}

/* ── opening ── */

function Hero(c: Ctx) {
  const { hero } = c.spec;
  const p = c.photo(hero.image);
  const plain = hero.headline.replace(/\*/g, "");
  const size = plain.length > 48 ? "is-s" : plain.length > 24 ? "is-m" : undefined;
  const facts = heroFacts(c);
  const items = bandWords(c);
  return (
    <section className={`pc-hero${p ? "" : " no-pic"}`}>
      <div className="pc-hero-grid">
        {p ? (
          <figure className="pc-hero-pic">
            <Pic p={p} eager sizes="(min-width: 1000px) 50vw, 100vw" />
            {hero.note ? (
              <figcaption className="pc-sticker" aria-hidden="true">
                {hero.note}
              </figcaption>
            ) : null}
          </figure>
        ) : null}
        <div className="pc-wrap pc-hero-copy">
          <div className="pc-hero-top">
            {hero.eyebrow ? <span className="pc-kick">{hero.eyebrow}</span> : null}
            {!p && hero.note ? <span className="pc-sticker is-inline">{hero.note}</span> : null}
          </div>
          <h1 className={size}>
            <Rise text={hero.headline} />
          </h1>
          <div className="pc-lowrow">
            <p className="pc-lede">{hero.subheadline}</p>
            <div className="pc-ctas">
              <a href={hero.primaryCta.href} className="btn pc-btn">
                {hero.primaryCta.label}
                <Arrow />
              </a>
              {hero.secondaryCta ? (
                <a href={hero.secondaryCta.href} className="btn pc-alt">
                  {hero.secondaryCta.label}
                </a>
              ) : null}
            </div>
          </div>
          {facts.length ? (
            <dl className="pc-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
      <div className="pc-bands" aria-hidden="true">
        <Band items={items} dir={-1} kind="a" />
        <Band items={[...items].reverse()} dir={1} kind="b" />
      </div>
    </section>
  );
}

/* ── footer ── */

function Footer(c: Ctx) {
  const b = c.spec.business;
  const w = words(c);
  const cta = c.spec.hero.primaryCta;
  return (
    <footer className="pc-foot">
      <div className="pc-wrap">
        <div className="pc-foot-cta">
          {c.spec.footer.blurb ? <p>{c.spec.footer.blurb}</p> : null}
          <a href={cta.href} className="btn pc-btn">
            {cta.label}
            <Arrow />
          </a>
        </div>
        <p className="pc-foot-name" aria-hidden="true">
          {c.name}
        </p>
        <div className="pc-foot-grid">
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
              <Hours c={c} />
            </div>
          ) : null}
          <div>
            <a href="#top" className="pc-top">
              <Arrow />
              {w.top}
            </a>
          </div>
        </div>
        <Legal c={c} className="pc-legal" />
      </div>
    </footer>
  );
}

/* ── the family ── */

const pics = (c: Ctx, refs: string[]) => refs.map((r) => c.photo(r)).filter((p): p is Photo => Boolean(p));

export const pulseclub: Family = {
  key: "pulseclub",
  root: "d-pulseclub",
  fonts: ["Unbounded", "Archivo", "IBM Plex Mono"],
  themeColor: "#0b0b0b",
  accent: "#ccff00",
  onAccent: "#0b0b0b",
  css: "",
  extra: CSS,
  js: TODAY_JS + JS,
  cls: { wrap: "pc-wrap", eyebrow: "pc-kick", btn: "pc-btn", btnAlt: "pc-alt", btnText: "pc-text" },
  Header,
  Hero,
  Footer,
  Head: (p) => <Head {...p} />,
  sections: {
    services: (s, c, n) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap">
          <Head kicker={c.t.kick.services} title={s.title} intro={s.intro} n={n} split />
          <ol className="pc-disc">
            {s.items.map((it, k) => {
              const p = c.photo(`art:svc${k}`);
              const tags = [it.duration, it.price].filter(Boolean) as string[];
              const tagEls = (m?: boolean) =>
                tags.length ? (
                  <span className={`pc-tags${m ? " is-m" : ""}`}>
                    {it.duration ? <span>{it.duration}</span> : null}
                    {it.price ? <span className="is-price">{it.price}</span> : null}
                  </span>
                ) : null;
              return (
                <li key={k} className="pc-row" data-rv style={i(k % 4)}>
                  <small>{no(k)}</small>
                  <div className="pc-row-body">
                    <h3>{it.title}</h3>
                    {it.description ? <p>{it.description}</p> : null}
                    {tagEls(true)}
                  </div>
                  <div className="pc-row-side">
                    {tagEls()}
                    {p ? (
                      <span className="pc-thumb">
                        <Pic p={p} sizes="(min-width: 1000px) 150px, 80px" />
                      </span>
                    ) : (
                      <span className="pc-ico" aria-hidden="true">
                        <Icon name={it.icon} />
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    ),
    about: (s, c, n) => {
      const a = c.photo(s.image);
      const b = a ? (c.photo("art:about2") ?? c.spare()) : null;
      const [first, ...rest] = s.paragraphs;
      return (
        <section className="pc-sec" id={s.id}>
          <div className={`pc-wrap pc-club${a ? "" : " is-solo"}`}>
            <div className="pc-club-copy">
              <Head kicker={c.t.kick.about} title={s.title} n={n} />
              <p className="pc-lead" data-rv>
                {first}
              </p>
              {rest.map((x, k) => (
                <p key={k} data-rv>
                  {x}
                </p>
              ))}
              {s.highlights.length ? (
                <ul className="pc-chips" data-rv>
                  {s.highlights.map((h) => (
                    <li key={h}>
                      <Bolt />
                      {h}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            {a ? (
              <div className="pc-stack" data-rv>
                <figure className="pc-stack-a" data-px>
                  <Pic p={a} sizes="(min-width: 1000px) 44vw, 92vw" />
                </figure>
                {b ? (
                  <figure className="pc-stack-b" data-px>
                    <Pic p={b} sizes="(min-width: 1000px) 20vw, 42vw" />
                  </figure>
                ) : null}
                {c.spec.business.city ? <span className="pc-stack-tag">{c.spec.business.city}</span> : null}
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    statement: (s) => (
      <section className="pc-sec pc-statement" id={s.id}>
        <div className="pc-wrap pc-statement-in">
          <svg className="pc-statement-q" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14 1 4 14h6l-2 9 11-14h-6.5L14 1Z" />
          </svg>
          <h2 data-lit>
            <Lit text={s.title} />
          </h2>
          {s.note ? (
            <p className="pc-kick" data-rv>
              {s.note}
            </p>
          ) : null}
        </div>
      </section>
    ),
    packages: (s, c, n) => {
      const w = words(c);
      const ask = formHref(c);
      const rail = s.items.length > 1;
      return (
        <section className="pc-sec" id={s.id}>
          <div className="pc-wrap">
            <Head kicker={c.t.kick.packages} title={s.title} intro={s.intro} n={n} split />
            <ul className={`pc-passes n${s.items.length}${rail ? " is-rail" : ""}`} data-rail={rail ? "" : undefined}>
              {s.items.map((it, k) => (
                <li key={k} data-rv style={i(k % 4)}>
                  <article className={`pc-pass${it.featured ? " is-featured" : ""}`}>
                    <div className="pc-pass-top">
                      <span>{no(k)}</span>
                      {it.featured ? (
                        <span className="pc-pass-flag">
                          <Bolt />
                          {c.t.popular}
                        </span>
                      ) : (
                        <i aria-hidden="true" />
                      )}
                    </div>
                    <div className="pc-pass-body">
                      <h3>{it.name}</h3>
                      <p className={`pc-pass-price${it.price ? "" : " is-ask"}`}>
                        {it.price ? (
                          <>
                            <b>{it.price}</b>
                            {it.unit ? <span>{it.unit}</span> : null}
                          </>
                        ) : (
                          <b>{c.t.onRequest}</b>
                        )}
                      </p>
                    </div>
                    <div className="pc-pass-body">
                      {it.description ? <p>{it.description}</p> : null}
                      {it.features.length ? (
                        <ul>
                          {it.features.map((f) => (
                            <li key={f}>
                              <Bolt />
                              {f}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                    {ask ? (
                      <a href={ask} className={`btn ${it.featured ? "pc-btn" : "pc-alt"}`} data-pick={it.name} data-line={w.interest}>
                        {w.pick}: {it.name}
                        <Arrow />
                      </a>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>
            {rail ? (
              <p className="pc-rail-hint" aria-hidden="true">
                {w.swipe}
                <i />
              </p>
            ) : null}
            {s.note ? (
              <p className="pc-note" data-rv>
                {s.note}
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    team: (s, c, n) => {
      const rail = s.members.length > 1;
      return (
        <section className="pc-sec" id={s.id}>
          <div className="pc-wrap">
            <Head kicker={c.t.kick.team} title={s.title} intro={s.intro} n={n} split />
            <ul className={`pc-crew n${s.members.length}${rail ? " is-rail" : ""}`} data-rail={rail ? "" : undefined}>
              {s.members.map((m, k) => {
                const p = c.photo(m.image);
                const initials = m.name
                  .split(/\s+/)
                  .filter((x) => /^[A-Za-zÀ-ÿ]/.test(x))
                  .slice(0, 2)
                  .map((x) => x[0])
                  .join("");
                return (
                  <li key={k} data-rv style={i(k % 4)}>
                    <article className="pc-card" tabIndex={m.bio ? 0 : undefined}>
                      {p ? (
                        <figure>
                          <Pic p={p} sizes="(min-width: 1000px) 25vw, 78vw" />
                        </figure>
                      ) : (
                        <span className="pc-card-mono" aria-hidden="true">
                          {initials}
                        </span>
                      )}
                      <span className="pc-card-no" aria-hidden="true">
                        {no(k)}
                      </span>
                      <div className="pc-card-body">
                        <p className="pc-role">{m.role}</p>
                        <h3>{m.name}</h3>
                        {m.bio ? <p className="pc-bio">{m.bio}</p> : null}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
            {rail ? (
              <p className="pc-rail-hint" aria-hidden="true">
                {words(c).swipe}
                <i />
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    hours: (s, c, n) => (
      <section className="pc-sec pc-week-sec" id={s.id}>
        <div className="pc-wrap pc-visit">
          <div className="pc-visit-copy">
            <Head kicker={c.t.kick.hours} title={s.title} n={n} />
            {s.note ? <p data-rv>{s.note}</p> : null}
            <ReachList c={c} />
          </div>
          <WeekBoard c={c} />
        </div>
      </section>
    ),
    booking: (s, c, n) => (
      <section className="pc-sec pc-lime" id={s.id}>
        <div className="pc-wrap pc-desk">
          <div className="pc-desk-copy">
            <Head kicker={s.kind === "order" ? c.t.kick.order : c.t.kick.booking} title={s.title} n={n} />
            {s.body ? <p data-rv>{s.body}</p> : null}
            <p className="pc-picked" data-picked hidden>
              {words(c).picked}: <b data-out="pc-pick" />
            </p>
            <ReachList c={c} />
            {!c.spec.sections.some((x) => x.type === "hours") ? <Hours c={c} /> : null}
          </div>
          <div className="pc-formcard" data-rv>
            <DemoForm c={c} kind={s.kind} options={s.options} uid={`f-${s.id}`} />
          </div>
        </div>
      </section>
    ),
    contact: (s, c, n) => {
      const lime = !c.spec.sections.some((x) => x.type === "booking") && s.showForm;
      return (
        <section className={`pc-sec${lime ? " pc-lime" : ""}`} id={s.id}>
          <div className={`pc-wrap pc-desk${s.showForm ? "" : " is-solo"}`}>
            <div className="pc-desk-copy">
              <Head kicker={c.t.kick.contact} title={s.title} n={n} />
              {s.body ? <p data-rv>{s.body}</p> : null}
              {lime ? (
                <p className="pc-picked" data-picked hidden>
                  {words(c).picked}: <b data-out="pc-pick" />
                </p>
              ) : null}
              <ReachList c={c} />
              {!c.spec.sections.some((x) => x.type === "hours" || x.type === "booking") ? <Hours c={c} /> : null}
            </div>
            {s.showForm ? (
              <div className="pc-formcard" data-rv>
                <DemoForm c={c} kind="message" uid={`f-${s.id}`} />
              </div>
            ) : null}
          </div>
        </section>
      );
    },
    cta: (s, c) => (
      <section className="pc-sec pc-cta" id={s.id}>
        <span className="pc-cta-ghost" aria-hidden="true" data-px>
          {c.name.split(/\s+/)[0]}
        </span>
        <div className="pc-wrap pc-cta-in">
          <h2 className={long(s.title)} data-rv>
            {em(s.title)}
          </h2>
          {s.body ? <p data-rv>{s.body}</p> : null}
          <p data-rv>
            <Btn c={c} href={s.cta.href}>
              {s.cta.label}
              <Arrow />
            </Btn>
          </p>
        </div>
      </section>
    ),
    showcase: (s, c) => {
      const p = c.photo(s.image);
      return (
        <section className={`pc-show${p ? " has-pic" : ""}`} id={s.id}>
          {p ? (
            <div className="pc-show-media" data-px>
              <Pic p={p} sizes="100vw" />
            </div>
          ) : null}
          <div className="pc-wrap pc-show-in">
            <h2 className={long(s.title)} data-rv>
              {em(s.title)}
            </h2>
            {s.body ? <p data-rv>{s.body}</p> : null}
            {s.cta ? (
              <p data-rv>
                <Btn c={c} href={s.cta.href}>
                  {s.cta.label}
                  <Arrow />
                </Btn>
              </p>
            ) : null}
          </div>
        </section>
      );
    },
    gallery: (s, c, n) => {
      const ps = pics(c, s.images);
      if (!ps.length) return null;
      const w = words(c);
      const rid = `${s.id}-film`;
      return (
        <section className="pc-sec" id={s.id}>
          <div className="pc-wrap pc-head-row">
            <Head kicker={c.t.kick.gallery} title={s.title} n={n} />
            {ps.length > 2 ? (
              <div className="pc-film-nav" data-rv>
                <button type="button" data-scroll="prev" aria-controls={rid} aria-label={w.prev}>
                  <Arrow />
                </button>
                <button type="button" data-scroll="next" aria-controls={rid} aria-label={w.next}>
                  <Arrow />
                </button>
              </div>
            ) : null}
          </div>
          <div className="pc-film" id={rid}>
            {ps.map((p, k) => (
              <figure key={k} data-rv style={i(k % 4)}>
                <Pic p={p} sizes="(min-width: 1000px) 34vw, 80vw" />
                <figcaption aria-hidden="true">
                  {no(k)} / {no(ps.length - 1)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      );
    },
    process: (s, c, n) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap">
          <Head kicker={c.t.kick.process} title={s.title} intro={s.intro} n={n} split />
          <ol className="pc-rounds">
            {s.steps.map((st, k) => (
              <li key={k} className="pc-round" data-rv style={i(k)}>
                <b aria-hidden="true">{no(k)}</b>
                <h3>{st.title}</h3>
                <p>{st.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),
    features: (s, c, n) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap">
          <Head kicker={c.t.kick.features} title={s.title} intro={s.intro} n={n} split />
          <ul className="pc-perks">
            {s.items.map((it, k) => (
              <li key={k} className="pc-perk" data-rv style={i(k % 3)}>
                <span className="pc-ico" aria-hidden="true">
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
    faq: (s, c, n) => (
      <section className="pc-sec" id={s.id}>
        <div className="pc-wrap pc-faq">
          <Head kicker={c.t.kick.faq} title={s.title} n={n} />
          <div className="pc-acc" data-acc>
            {s.items.map((it, k) => (
              <details key={k} data-rv style={i(k % 4)}>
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
  },
};

