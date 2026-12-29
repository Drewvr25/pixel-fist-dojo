(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();class a1{ctx=null;masterGain=null;muted=!1;noiseBuf=null;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.threshold.setValueAtTime(-12,this.ctx.currentTime),e.knee.setValueAtTime(16,this.ctx.currentTime),e.ratio.setValueAtTime(6,this.ctx.currentTime),e.attack.setValueAtTime(.004,this.ctx.currentTime),e.release.setValueAtTime(.16,this.ctx.currentTime);const i=this.ctx.createGain();i.gain.setValueAtTime(.92,this.ctx.currentTime),i.connect(e).connect(this.ctx.destination),this.masterGain=i,this.createNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.muted}createNoiseBuffer(){if(!this.ctx)return;const t=Math.floor(this.ctx.sampleRate*1.2),e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1;this.noiseBuf=e}ready(){return this.muted||!this.ctx||this.ctx.state!=="running"?null:{ctx:this.ctx,out:this.masterGain??this.ctx.destination}}playWhoosh(){const t=this.ready();if(!t||!this.noiseBuf)return;const{ctx:e,out:i}=t,s=e.currentTime,a=e.createBufferSource();a.buffer=this.noiseBuf;const r=e.createBiquadFilter();r.type="bandpass",r.Q.setValueAtTime(1.8,s),r.frequency.setValueAtTime(760,s),r.frequency.exponentialRampToValueAtTime(210,s+.11);const o=e.createGain();o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.13,s+.02),o.gain.exponentialRampToValueAtTime(.001,s+.12),a.connect(r).connect(o).connect(i),a.start(s),a.stop(s+.13)}playHit(t,e){const i=this.ready();if(!i)return;const{ctx:s,out:a}=i,r=s.currentTime,o=s.createOscillator();o.type="triangle",o.frequency.setValueAtTime(t?195:245,r),o.frequency.exponentialRampToValueAtTime(t?36:48,r+(t?.18:.11));const c=s.createGain();if(c.gain.setValueAtTime(t?.38:.26,r),c.gain.exponentialRampToValueAtTime(.001,r+(t?.19:.12)),o.connect(c).connect(a),o.start(r),o.stop(r+.2),t){const d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(98,r),d.frequency.exponentialRampToValueAtTime(32,r+.2);const p=s.createGain();p.gain.setValueAtTime(.28,r),p.gain.exponentialRampToValueAtTime(.001,r+.21),d.connect(p).connect(a),d.start(r),d.stop(r+.22)}if(this.noiseBuf){const d=s.createBufferSource();d.buffer=this.noiseBuf;const p=s.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(t?1350:1650,r),p.Q.setValueAtTime(1.1,r);const _=s.createGain();_.gain.setValueAtTime(t?.24:.14,r),_.gain.exponentialRampToValueAtTime(.001,r+(t?.095:.07)),d.connect(p).connect(_).connect(a),d.start(r),d.stop(r+.11)}const l=[261.6,293.7,329.6,392,440,523.3,587.3,659.3,784],u=s.createOscillator();u.type="square";const f=l[Math.max(0,e)%l.length];u.frequency.setValueAtTime(f,r),u.frequency.exponentialRampToValueAtTime(f*1.06,r+.08);const h=s.createGain();h.gain.setValueAtTime(.055,r),h.gain.exponentialRampToValueAtTime(.001,r+.095),u.connect(h).connect(a),u.start(r),u.stop(r+.1)}playUppercut(){const t=this.ready();if(!t)return;const{ctx:e,out:i}=t,s=e.currentTime,a=e.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(130,s),a.frequency.exponentialRampToValueAtTime(760,s+.17);const r=e.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1800,s),r.frequency.exponentialRampToValueAtTime(3400,s+.17);const o=e.createGain();if(o.gain.setValueAtTime(.2,s),o.gain.exponentialRampToValueAtTime(.001,s+.21),a.connect(r).connect(o).connect(i),a.start(s),a.stop(s+.22),this.noiseBuf){const c=e.createBufferSource();c.buffer=this.noiseBuf;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(420,s),l.frequency.exponentialRampToValueAtTime(2200,s+.16);const u=e.createGain();u.gain.setValueAtTime(.14,s),u.gain.exponentialRampToValueAtTime(.001,s+.17),c.connect(l).connect(u).connect(i),c.start(s),c.stop(s+.18)}}playParry(t){const e=this.ready();if(!e)return;const{ctx:i,out:s}=e,a=i.currentTime,r=t?[880,1320,1760,2217]:[480,720];for(let o=0;o<r.length;o++){const c=r[o],l=i.createOscillator();l.type=o%2===0?"square":"triangle";const u=t?o*.015:0;l.frequency.setValueAtTime(c,a+u),l.frequency.exponentialRampToValueAtTime(c*.94,a+u+(t?.28:.14));const f=i.createGain();f.gain.setValueAtTime(t?.095:.075,a+u),f.gain.exponentialRampToValueAtTime(.001,a+u+(t?.3:.15)),l.connect(f).connect(s),l.start(a+u),l.stop(a+u+.32)}}playCoopSmash(){const t=this.ready();if(!t)return;const{ctx:e,out:i}=t,s=e.currentTime,a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(125,s),a.frequency.exponentialRampToValueAtTime(26,s+.45);const r=e.createGain();if(r.gain.setValueAtTime(.42,s),r.gain.exponentialRampToValueAtTime(.001,s+.48),a.connect(r).connect(i),a.start(s),a.stop(s+.5),[110,220,329.6,440,659.3,880].forEach((c,l)=>{const u=e.createOscillator();u.type=l<2?"sawtooth":"square",u.frequency.setValueAtTime(c,s),u.frequency.exponentialRampToValueAtTime(c*(l<2?.52:1.25),s+.38);const f=e.createGain();f.gain.setValueAtTime(l<2?.16:.075,s),f.gain.exponentialRampToValueAtTime(.001,s+.42),u.connect(f).connect(i),u.start(s),u.stop(s+.44)}),this.noiseBuf){const c=e.createBufferSource();c.buffer=this.noiseBuf;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(2200,s),l.frequency.exponentialRampToValueAtTime(260,s+.38);const u=e.createGain();u.gain.setValueAtTime(.24,s),u.gain.exponentialRampToValueAtTime(.001,s+.4),c.connect(l).connect(u).connect(i),c.start(s),c.stop(s+.42)}}playHurt(){const t=this.ready();if(!t)return;const{ctx:e,out:i}=t,s=e.currentTime,a=e.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(165,s),a.frequency.linearRampToValueAtTime(54,s+.19);const r=e.createGain();if(r.gain.setValueAtTime(.24,s),r.gain.exponentialRampToValueAtTime(.001,s+.21),a.connect(r).connect(i),a.start(s),a.stop(s+.22),this.noiseBuf){const o=e.createBufferSource();o.buffer=this.noiseBuf;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1100,s),c.frequency.exponentialRampToValueAtTime(340,s+.12);const l=e.createGain();l.gain.setValueAtTime(.18,s),l.gain.exponentialRampToValueAtTime(.001,s+.13),o.connect(c).connect(l).connect(i),o.start(s),o.stop(s+.14)}}playKO(){const t=this.ready();if(!t)return;const{ctx:e,out:i}=t,s=e.currentTime,a=[196,293.7,392];for(const c of a){const l=e.createOscillator();l.type="triangle",l.frequency.setValueAtTime(c,s),l.frequency.exponentialRampToValueAtTime(c*.66,s+.56);const u=e.createGain();u.gain.setValueAtTime(.16,s),u.gain.exponentialRampToValueAtTime(.001,s+.6),l.connect(u).connect(i),l.start(s),l.stop(s+.62)}const r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(110,s+.08),r.frequency.exponentialRampToValueAtTime(34,s+.34);const o=e.createGain();o.gain.setValueAtTime(.24,s+.08),o.gain.exponentialRampToValueAtTime(.001,s+.36),r.connect(o).connect(i),r.start(s+.08),r.stop(s+.38)}playWaveStart(){const t=this.ready();if(!t)return;const{ctx:e,out:i}=t,s=e.currentTime;[0,.12,.24].forEach((l,u)=>{const f=e.createOscillator();f.type="triangle",f.frequency.setValueAtTime(u===2?155:108,s+l),f.frequency.exponentialRampToValueAtTime(44,s+l+.16);const h=e.createGain();h.gain.setValueAtTime(u===2?.34:.22,s+l),h.gain.exponentialRampToValueAtTime(.001,s+l+.19),f.connect(h).connect(i),f.start(s+l),f.stop(s+l+.2)});const r=e.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(196,s+.24),r.frequency.exponentialRampToValueAtTime(220,s+.56);const o=e.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(720,s+.24);const c=e.createGain();c.gain.setValueAtTime(.001,s+.24),c.gain.linearRampToValueAtTime(.12,s+.31),c.gain.exponentialRampToValueAtTime(.001,s+.62),r.connect(o).connect(c).connect(i),r.start(s+.24),r.stop(s+.64)}playCrateBreak(){const t=this.ready();if(!t)return;const{ctx:e,out:i}=t,s=e.currentTime;if(this.noiseBuf){const r=e.createBufferSource();r.buffer=this.noiseBuf;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(680,s),o.frequency.exponentialRampToValueAtTime(280,s+.18);const c=e.createGain();c.gain.setValueAtTime(.24,s),c.gain.exponentialRampToValueAtTime(.001,s+.2),r.connect(o).connect(c).connect(i),r.start(s),r.stop(s+.21)}[1046,1396,1760].forEach((r,o)=>{const c=e.createOscillator();c.type="triangle";const l=s+o*.025;c.frequency.setValueAtTime(r,l),c.frequency.exponentialRampToValueAtTime(r*1.12,l+.14);const u=e.createGain();u.gain.setValueAtTime(.08,l),u.gain.exponentialRampToValueAtTime(.001,l+.16),c.connect(u).connect(i),c.start(l),c.stop(l+.18)})}playDinoRoar(t){const e=this.ready();if(!e)return;const{ctx:i,out:s}=e,a=i.currentTime;if(t==="raptor"){const d=i.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(680,a),d.frequency.exponentialRampToValueAtTime(1480,a+.065),d.frequency.exponentialRampToValueAtTime(520,a+.26);const p=i.createOscillator();p.type="square",p.frequency.setValueAtTime(48,a);const _=i.createGain();_.gain.setValueAtTime(160,a),p.connect(_).connect(d.frequency);const g=i.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(1450,a),g.Q.setValueAtTime(3.2,a);const m=i.createGain();if(m.gain.setValueAtTime(.001,a),m.gain.linearRampToValueAtTime(.18,a+.025),m.gain.exponentialRampToValueAtTime(.001,a+.28),d.connect(g).connect(m).connect(s),d.start(a),p.start(a),d.stop(a+.3),p.stop(a+.3),this.noiseBuf){const M=i.createBufferSource();M.buffer=this.noiseBuf;const T=i.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(2600,a),T.frequency.exponentialRampToValueAtTime(1200,a+.22),T.Q.setValueAtTime(2.5,a);const E=i.createGain();E.gain.setValueAtTime(.12,a),E.gain.exponentialRampToValueAtTime(.001,a+.24),M.connect(T).connect(E).connect(s),M.start(a),M.stop(a+.25)}return}if(t==="triceratops"){const d=[118,123],p=i.createBiquadFilter();p.type="lowpass",p.Q.setValueAtTime(5.2,a),p.frequency.setValueAtTime(340,a),p.frequency.exponentialRampToValueAtTime(860,a+.14),p.frequency.exponentialRampToValueAtTime(210,a+.48);const _=i.createGain();_.gain.setValueAtTime(.001,a),_.gain.linearRampToValueAtTime(.22,a+.06),_.gain.exponentialRampToValueAtTime(.001,a+.5),p.connect(_).connect(s);for(const g of d){const m=i.createOscillator();m.type="sawtooth",m.frequency.setValueAtTime(g,a),m.frequency.exponentialRampToValueAtTime(g*.58,a+.48),m.connect(p),m.start(a),m.stop(a+.52)}if(this.noiseBuf){const g=i.createBufferSource();g.buffer=this.noiseBuf;const m=i.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(420,a);const M=i.createGain();M.gain.setValueAtTime(.13,a),M.gain.exponentialRampToValueAtTime(.001,a+.24),g.connect(m).connect(M).connect(s),g.start(a),g.stop(a+.26)}return}if(t==="pteranodon"){const d=i.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(2150,a),d.frequency.exponentialRampToValueAtTime(1680,a+.12),d.frequency.exponentialRampToValueAtTime(640,a+.36);const p=i.createOscillator();p.type="sine",p.frequency.setValueAtTime(34,a);const _=i.createGain();_.gain.setValueAtTime(135,a),p.connect(_).connect(d.frequency);const g=i.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(1800,a),g.frequency.exponentialRampToValueAtTime(920,a+.36),g.Q.setValueAtTime(2.6,a);const m=i.createGain();m.gain.setValueAtTime(.001,a),m.gain.linearRampToValueAtTime(.16,a+.03),m.gain.exponentialRampToValueAtTime(.001,a+.38),d.connect(g).connect(m).connect(s),d.start(a),p.start(a),d.stop(a+.4),p.stop(a+.4);return}const r=i.createOscillator();r.type="sine",r.frequency.setValueAtTime(96,a),r.frequency.exponentialRampToValueAtTime(34,a+.84);const o=i.createGain();o.gain.setValueAtTime(.001,a),o.gain.linearRampToValueAtTime(.38,a+.07),o.gain.exponentialRampToValueAtTime(.001,a+.88),r.connect(o).connect(s),r.start(a),r.stop(a+.9);const c=i.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(195,a),c.frequency.exponentialRampToValueAtTime(145,a+.25),c.frequency.exponentialRampToValueAtTime(66,a+.82);const l=i.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(42,a),l.frequency.exponentialRampToValueAtTime(21,a+.82);const u=i.createGain();u.gain.setValueAtTime(115,a),u.gain.exponentialRampToValueAtTime(40,a+.82),l.connect(u).connect(c.frequency);const f=i.createBiquadFilter();f.type="bandpass",f.Q.setValueAtTime(2.2,a),f.frequency.setValueAtTime(760,a),f.frequency.exponentialRampToValueAtTime(260,a+.82);const h=i.createGain();if(h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(.32,a+.08),h.gain.exponentialRampToValueAtTime(.001,a+.86),c.connect(f).connect(h).connect(s),c.start(a),l.start(a),c.stop(a+.9),l.stop(a+.9),this.noiseBuf){const d=i.createBufferSource();d.buffer=this.noiseBuf;const p=i.createBiquadFilter();p.type="bandpass",p.Q.setValueAtTime(1.4,a),p.frequency.setValueAtTime(620,a),p.frequency.exponentialRampToValueAtTime(180,a+.78);const _=i.createGain();_.gain.setValueAtTime(.001,a),_.gain.linearRampToValueAtTime(.25,a+.09),_.gain.exponentialRampToValueAtTime(.001,a+.82),d.connect(p).connect(_).connect(s),d.start(a),d.stop(a+.85)}}playStomp(){const t=this.ready();if(!t)return;const{ctx:e,out:i}=t,s=e.currentTime,a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(118,s),a.frequency.exponentialRampToValueAtTime(28,s+.24);const r=e.createGain();if(r.gain.setValueAtTime(.42,s),r.gain.exponentialRampToValueAtTime(.001,s+.27),a.connect(r).connect(i),a.start(s),a.stop(s+.29),this.noiseBuf){const o=e.createBufferSource();o.buffer=this.noiseBuf;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(340,s),c.frequency.exponentialRampToValueAtTime(95,s+.22);const l=e.createGain();l.gain.setValueAtTime(.24,s),l.gain.exponentialRampToValueAtTime(.001,s+.24),o.connect(c).connect(l).connect(i),o.start(s),o.stop(s+.25)}}playArmorClank(t=!1){const e=this.ready();if(!e)return;const{ctx:i,out:s}=e,a=i.currentTime;if(!t){const l=[510,815,1340];for(const u of l){const f=i.createOscillator();f.type="triangle",f.frequency.setValueAtTime(u,a),f.frequency.exponentialRampToValueAtTime(u*.86,a+.11);const h=i.createGain();h.gain.setValueAtTime(.11,a),h.gain.exponentialRampToValueAtTime(.001,a+.12),f.connect(h).connect(s),f.start(a),f.stop(a+.13)}if(this.noiseBuf){const u=i.createBufferSource();u.buffer=this.noiseBuf;const f=i.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(1600,a),f.Q.setValueAtTime(3,a);const h=i.createGain();h.gain.setValueAtTime(.14,a),h.gain.exponentialRampToValueAtTime(.001,a+.055),u.connect(f).connect(h).connect(s),u.start(a),u.stop(a+.06)}return}const r=i.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(240,a),r.frequency.exponentialRampToValueAtTime(52,a+.22);const o=i.createGain();if(o.gain.setValueAtTime(.28,a),o.gain.exponentialRampToValueAtTime(.001,a+.24),r.connect(o).connect(s),r.start(a),r.stop(a+.25),[920,1280,1660,2080].forEach((l,u)=>{const f=a+u*.022,h=i.createOscillator();h.type="square",h.frequency.setValueAtTime(l,f),h.frequency.exponentialRampToValueAtTime(l*.72,f+.15);const d=i.createGain();d.gain.setValueAtTime(.085,f),d.gain.exponentialRampToValueAtTime(.001,f+.17),h.connect(d).connect(s),h.start(f),h.stop(f+.18)}),this.noiseBuf){const l=i.createBufferSource();l.buffer=this.noiseBuf;const u=i.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(1250,a),u.frequency.exponentialRampToValueAtTime(380,a+.24);const f=i.createGain();f.gain.setValueAtTime(.26,a),f.gain.exponentialRampToValueAtTime(.001,a+.26),l.connect(u).connect(f).connect(s),l.start(a),l.stop(a+.27)}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ah="188",r1=0,$u=1,o1=2,Mr=1,c1=2,mr=3,Os=0,Nn=1,Sn=2,va=0,Ei=1,zo=2,Zu=3,Ju=4,l1=5,_a=100,h1=101,u1=102,d1=103,f1=104,p1=200,m1=201,g1=202,_1=203,np=204,ip=205,x1=206,v1=207,M1=208,S1=209,y1=210,b1=211,E1=212,T1=213,w1=214,vl=0,Ml=1,Sl=2,Er=3,yl=4,bl=5,El=6,Tl=7,sp=0,A1=1,R1=2,Yi=0,ap=1,rp=2,op=3,Rh=4,cp=5,lp=6,hp=7,up=300,ps=301,Bs=302,Po=303,Lo=304,ks=1e3,Xi=1001,wl=1002,Re=1003,Lc=1004,Qu=1005,Fn=1006,C1=1007,ba=1008,Hn=1009,dp=1010,fp=1011,Tr=1012,Ch=1013,Ci=1014,ei=1015,Pi=1016,Ph=1017,Lh=1018,Ea=1020,pp=35902,mp=35899,gp=1021,_p=1022,Ti=1023,Zi=1026,Hi=1027,Dh=1028,Ih=1029,zs=1030,Fh=1031,Nh=1033,Do=33776,Io=33777,Fo=33778,No=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Ll=36196,Dl=37492,Il=37496,Fl=37488,Nl=37489,Vo=37490,Ul=37491,Ol=37808,Bl=37809,kl=37810,zl=37811,Vl=37812,Hl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Kl=37819,$l=37820,Zl=37821,Jl=36492,Ql=36494,jl=36495,th=36283,eh=36284,Ho=36285,nh=36286,P1=3200,ih=0,L1=1,us="",Cn="srgb",Go="srgb-linear",Wo="linear",Se="srgb",Dc=7680,D1=519,I1=512,F1=513,N1=514,xp=515,U1=516,O1=517,vp=518,Mp=519,Sp=35044,ju="300 es",di=2e3,wr=2001;function B1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function k1(){const n=Xo("canvas");return n.style.display="block",n}const td={};function qo(...n){const t="THREE."+n.shift();console.log(t,...n)}function yp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=yp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function _e(...n){n=yp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function qi(...n){const t=n.join(" ");t in td||(td[t]=!0,$t(...n))}function z1(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const V1={[vl]:vl,[Sl]:El,[yl]:yl,[Er]:bl,[Ml]:Ml,[El]:Sl,[Tl]:Tl,[bl]:Er};class Xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ic=Math.PI/180,sh=180/Math.PI;function qs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function H1(n,t){return(n%t+t)%t}function Fc(n,t,e){return(1-e)*n+e*t}function ah(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ic(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ep(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}class te{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ka{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,r,o){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],h=a[r+0],d=a[r+1],p=a[r+2],_=a[r+3];if(f!==_||c!==h||l!==d||u!==p){let g=c*h+l*d+u*p+f*_;g<0&&(h=-h,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){const M=Math.acos(g),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,c=c*m+h*o,l=l*m+d*o,u=u*m+p*o,f=f*m+_*o}else{c=c*m+h*o,l=l*m+d*o,u=u*m+p*o,f=f*m+_*o;const M=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=M,l*=M,u*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,a,r){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=a[r],h=a[r+1],d=a[r+2],p=a[r+3];return t[e]=o*p+u*f+c*d-l*h,t[e+1]=c*p+u*h+l*f-o*d,t[e+2]=l*p+u*d+o*h-c*f,t[e+3]=u*p-o*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),f=o(a/2),h=c(i/2),d=c(s/2),p=c(a/2);switch(r){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(a-l)*d,this._z=(r-s)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(a-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(r-s)/d,this._x=(a+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+r*o+s*l-a*c,this._y=s*u+r*c+a*o-i*l,this._z=a*u+r*l+i*c-s*o,this._w=r*u-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*i),u=2*(o*e-a*s),f=2*(a*i-r*e);return this.x=e+c*l+r*f-o*u,this.y=i+c*u+o*l-a*f,this.z=s+c*f+a*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nc=new W,ed=new ka;class Qt{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,c,l)}set(t,e,i,s,a,r,o,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=a,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],_=s[0],g=s[3],m=s[6],M=s[1],T=s[4],E=s[7],w=s[2],b=s[5],x=s[8];return a[0]=r*_+o*M+c*w,a[3]=r*g+o*T+c*b,a[6]=r*m+o*E+c*x,a[1]=l*_+u*M+f*w,a[4]=l*g+u*T+f*b,a[7]=l*m+u*E+f*x,a[2]=h*_+d*M+p*w,a[5]=h*g+d*T+p*b,a[8]=h*m+d*E+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*o*l-i*a*u+i*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=u*r-o*l,h=o*c-u*a,d=l*a-r*c,p=e*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=f*_,t[1]=(s*l-u*i)*_,t[2]=(o*i-s*r)*_,t[3]=h*_,t[4]=(u*e-s*c)*_,t[5]=(s*a-o*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(r*e-i*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Uc=new Qt,nd=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G1(){const n={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Se&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Se&&(s.r=Ma(s.r),s.g=Ma(s.g),s.b=Ma(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Go]:{primaries:t,whitePoint:i,transfer:Wo,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}const de=G1();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Js;class W1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Js===void 0&&(Js=Xo("canvas")),Js.width=t.width,Js.height=t.height;const s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ki(a[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let X1=0;class Uh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Oc(s[r].image)):a.push(Oc(s[r]))}else a=Oc(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function Oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?W1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}let q1=0;const Bc=new W;class bn extends Xs{constructor(t=bn.DEFAULT_IMAGE,e=bn.DEFAULT_MAPPING,i=Xi,s=Xi,a=Fn,r=ba,o=Ti,c=Hn,l=bn.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=qs(),this.name="",this.source=new Uh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==up)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=up;bn.DEFAULT_ANISOTROPY=1;class Oe{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ue(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,E=(d+1)/2,w=(m+1)/2,b=(u+h)/4,x=(f+_)/4,y=(p+g)/4;return T>E&&T>w?T<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(T),s=b/i,a=x/i):E>w?E<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(E),i=b/s,a=y/s):w<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),i=x/a,s=y/a),this.set(i,s,a,e),this}let M=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Y1 extends Xs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new bn({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uh(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Y1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Tp extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class K1 extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class we{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,a,r,o,c,l,u,f,h,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,c,l,u,f,h,d,p,_,g)}set(t,e,i,s,a,r,o,c,l,u,f,h,d,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),a=1/Qs.setFromMatrixColumn(t,1).length(),r=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const h=r*u,d=r*f,p=o*u,_=o*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=h-_*l,e[9]=-o*c,e[2]=_-h*l,e[6]=p+d*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*u,d=c*f,p=l*u,_=l*f;e[0]=h+_*o,e[4]=p*o-d,e[8]=r*l,e[1]=r*f,e[5]=r*u,e[9]=-o,e[2]=d*o-p,e[6]=_+h*o,e[10]=r*c}else if(t.order==="ZXY"){const h=c*u,d=c*f,p=l*u,_=l*f;e[0]=h-_*o,e[4]=-r*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*u,e[9]=_-h*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const h=r*u,d=r*f,p=o*u,_=o*f;e[0]=c*u,e[4]=p*l-d,e[8]=h*l+_,e[1]=c*f,e[5]=_*l+h,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,d=r*l,p=o*c,_=o*l;e[0]=c*u,e[4]=_-h*f,e[8]=p*f+d,e[1]=f,e[5]=r*u,e[9]=-o*u,e[2]=-l*u,e[6]=d*f+p,e[10]=h-_*f}else if(t.order==="XZY"){const h=r*c,d=r*l,p=o*c,_=o*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+_,e[5]=r*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($1,t,Z1)}lookAt(t,e,i){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),is.crossVectors(i,On),is.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),is.crossVectors(i,On)),is.normalize(),Wr.crossVectors(On,is),s[0]=is.x,s[4]=Wr.x,s[8]=On.x,s[1]=is.y,s[5]=Wr.y,s[9]=On.y,s[2]=is.z,s[6]=Wr.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],_=i[6],g=i[10],m=i[14],M=i[3],T=i[7],E=i[11],w=i[15],b=s[0],x=s[4],y=s[8],I=s[12],C=s[1],F=s[5],R=s[9],L=s[13],k=s[2],O=s[6],Y=s[10],B=s[14],J=s[3],H=s[7],K=s[11],at=s[15];return a[0]=r*b+o*C+c*k+l*J,a[4]=r*x+o*F+c*O+l*H,a[8]=r*y+o*R+c*Y+l*K,a[12]=r*I+o*L+c*B+l*at,a[1]=u*b+f*C+h*k+d*J,a[5]=u*x+f*F+h*O+d*H,a[9]=u*y+f*R+h*Y+d*K,a[13]=u*I+f*L+h*B+d*at,a[2]=p*b+_*C+g*k+m*J,a[6]=p*x+_*F+g*O+m*H,a[10]=p*y+_*R+g*Y+m*K,a[14]=p*I+_*L+g*B+m*at,a[3]=M*b+T*C+E*k+w*J,a[7]=M*x+T*F+E*O+w*H,a[11]=M*y+T*R+E*Y+w*K,a[15]=M*I+T*L+E*B+w*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],M=c*d-l*h,T=o*d-l*f,E=o*h-c*f,w=r*d-l*u,b=r*h-c*u,x=r*f-o*u;return e*(_*M-g*T+m*E)-i*(p*M-g*w+m*b)+s*(p*T-_*w+m*x)-a*(p*E-_*b+g*x)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(r*u-o*l)-i*(a*u-o*c)+s*(a*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],M=e*o-i*r,T=e*c-s*r,E=e*l-a*r,w=i*c-s*o,b=i*l-a*o,x=s*l-a*c,y=u*_-f*p,I=u*g-h*p,C=u*m-d*p,F=f*g-h*_,R=f*m-d*_,L=h*m-d*g,k=M*L-T*R+E*F+w*C-b*I+x*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/k;return t[0]=(o*L-c*R+l*F)*O,t[1]=(s*R-i*L-a*F)*O,t[2]=(_*x-g*b+m*w)*O,t[3]=(h*b-f*x-d*w)*O,t[4]=(c*C-r*L-l*I)*O,t[5]=(e*L-s*C+a*I)*O,t[6]=(g*E-p*x-m*T)*O,t[7]=(u*x-h*E+d*T)*O,t[8]=(r*R-o*C+l*y)*O,t[9]=(i*C-e*R-a*y)*O,t[10]=(p*b-_*E+m*M)*O,t[11]=(f*E-u*b-d*M)*O,t[12]=(o*I-r*F-c*y)*O,t[13]=(e*F-i*I+s*y)*O,t[14]=(_*T-p*w-g*M)*O,t[15]=(u*w-f*T+h*M)*O,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,l=a*r,u=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*r,0,l*c-s*o,u*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,u=r+r,f=o+o,h=a*l,d=a*u,p=a*f,_=r*u,g=r*f,m=o*f,M=c*l,T=c*u,E=c*f,w=i.x,b=i.y,x=i.z;return s[0]=(1-(_+m))*w,s[1]=(d+E)*w,s[2]=(p-T)*w,s[3]=0,s[4]=(d-E)*b,s[5]=(1-(h+m))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(p+T)*x,s[9]=(g-M)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=Qs.set(s[0],s[1],s[2]).length();const o=Qs.set(s[4],s[5],s[6]).length(),c=Qs.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ci.copy(this);const l=1/r,u=1/o,f=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,e.setFromRotationMatrix(ci),i.x=r,i.y=o,i.z=c,this}makePerspective(t,e,i,s,a,r,o=di,c=!1){const l=this.elements,u=2*a/(e-t),f=2*a/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s);let p,_;if(c)p=a/(r-a),_=r*a/(r-a);else if(o===di)p=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===wr)p=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,a,r,o=di,c=!1){const l=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s);let p,_;if(c)p=1/(r-a),_=r/(r-a);else if(o===di)p=-2/(r-a),_=-(r+a)/(r-a);else if(o===wr)p=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Qs=new W,ci=new we,$1=new W(0,0,0),Z1=new W(1,1,1),is=new W,Wr=new W,On=new W,sd=new we,ad=new ka;class ms{constructor(t=0,e=0,i=0,s=ms.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ad.setFromEuler(this),this.setFromQuaternion(ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ms.DEFAULT_ORDER="XYZ";class wp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let J1=0;const rd=new W,js=new ka,Oi=new we,Xr=new W,nr=new W,Q1=new W,j1=new ka,od=new W(1,0,0),cd=new W(0,1,0),ld=new W(0,0,1),hd={type:"added"},tg={type:"removed"},ta={type:"childadded",child:null},kc={type:"childremoved",child:null};let zc=!0,Vc=!0;class Ln extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const t=new W,e=new ms,i=new ka,s=new W(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Qt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=zc,this.matrixWorldAutoUpdate=Vc,this.matrixWorldNeedsUpdate=!1,this.layers=new wp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(cd,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(cd,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xr.copy(t):Xr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(nr,Xr,this.up):Oi.lookAt(Xr,nr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Oi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hd),ta.child=t,this.dispatchEvent(ta),ta.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hd),ta.child=t,this.dispatchEvent(ta),ta.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Q1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,j1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*s,a[13]+=i-a[1]*e-a[5]*i-a[9]*s,a[14]+=s-a[2]*e-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];a(t.shapes,f)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc=t}}Ln.DEFAULT_UP=new W(0,1,0);class qt extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eg={type:"move"};class Hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Gc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=H1(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Gc(r,a,t+1/3),this.g=Gc(r,a,t),this.b=Gc(r,a,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function i(a){a!==void 0&&parseFloat(a)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){const i=Ap[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Ma(t.r),this.g=Ma(t.g),this.b=Ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return de.workingToColorSpace(vn.copy(this),t),Math.round(ue(vn.r*255,0,255))*65536+Math.round(ue(vn.g*255,0,255))*256+Math.round(ue(vn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(vn.copy(this),e);const i=vn.r,s=vn.g,a=vn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let c,l;const u=(o+r)/2;if(o===r)c=0,l=0;else{const f=r-o;switch(l=u<=.5?f/(r+o):f/(2-r-o),r){case i:c=(s-a)/f+(s<a?6:0);break;case s:c=(a-i)/f+2;break;case a:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Cn){de.workingToColorSpace(vn.copy(this),t);const e=vn.r,i=vn.g,s=vn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(ys),li.s===0&&(li.h=ys.h),ys.s===0&&(ys.h=li.h);const i=Fc(li.h,ys.h,e),s=Fc(li.s,ys.s,e),a=Fc(li.l,ys.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new jt;jt.NAMES=Ap;class Oh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=i}clone(){return new Oh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ng extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const hi=new W,Bi=new W,Wc=new W,ki=new W,ea=new W,na=new W,ud=new W,Xc=new W,qc=new W,Yc=new W,Kc=new Oe,$c=new Oe,Zc=new Oe;class Gi{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hi.subVectors(t,e),s.cross(hi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){hi.subVectors(s,e),Bi.subVectors(i,e),Wc.subVectors(t,e);const r=hi.dot(hi),o=hi.dot(Bi),c=hi.dot(Wc),l=Bi.dot(Bi),u=Bi.dot(Wc),f=r*l-o*o;if(f===0)return a.set(0,0,0),null;const h=1/f,d=(l*c-o*u)*h,p=(r*u-o*c)*h;return a.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,a,r,o,c){return this.getBarycoord(t,e,i,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ki.x),c.addScaledVector(r,ki.y),c.addScaledVector(o,ki.z),c)}static getInterpolatedAttribute(t,e,i,s,a,r){return Kc.setScalar(0),$c.setScalar(0),Zc.setScalar(0),Kc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Zc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Kc,a.x),r.addScaledVector($c,a.y),r.addScaledVector(Zc,a.z),r}static isFrontFacing(t,e,i,s){return hi.subVectors(i,e),Bi.subVectors(t,e),hi.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),hi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return Gi.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return Gi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let r,o;ea.subVectors(s,i),na.subVectors(a,i),Xc.subVectors(t,i);const c=ea.dot(Xc),l=na.dot(Xc);if(c<=0&&l<=0)return e.copy(i);qc.subVectors(t,s);const u=ea.dot(qc),f=na.dot(qc);if(u>=0&&f<=u)return e.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return r=c/(c-u),e.copy(i).addScaledVector(ea,r);Yc.subVectors(t,a);const d=ea.dot(Yc),p=na.dot(Yc);if(p>=0&&d<=p)return e.copy(a);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(na,o);const g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return ud.subVectors(a,s),o=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(ud,o);const m=1/(g+_+h);return r=_*m,o=h*m,e.copy(i).addScaledVector(ea,r).addScaledVector(na,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ys{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ui):ui.fromBufferAttribute(a,r),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qr.copy(i.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ir),Yr.subVectors(this.max,ir),ia.subVectors(t.a,ir),sa.subVectors(t.b,ir),aa.subVectors(t.c,ir),!Jc(ig,ia,sa,aa,Yr)))return!1;ss.subVectors(sa,ia),as.subVectors(aa,sa),bs.subVectors(ia,aa);let e=[0,-ss.z,ss.y,0,-as.z,as.y,0,-bs.z,bs.y,ss.z,0,-ss.x,as.z,0,-as.x,bs.z,0,-bs.x,-ss.y,ss.x,0,-as.y,as.x,0,-bs.y,bs.x,0];return Jc(e,ia,sa,aa,Yr)?(Kr.crossVectors(ss,as),e=[Kr.x,Kr.y,Kr.z],Jc(e,ia,sa,aa,Yr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zi=[new W,new W,new W,new W,new W,new W,new W,new W],ui=new W,qr=new Ys,ia=new W,sa=new W,aa=new W,ss=new W,as=new W,bs=new W,ir=new W,Yr=new W,Kr=new W,Es=new W,ig=[1,0,0,0,1,0,0,0,1];function Jc(n,t,e,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Es.fromArray(n,a);const o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),u=i.dot(Es);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const qe=new W,$r=new te;let sg=0;class $i extends Xs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sp,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bp(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ep(t,this.array)}}class Rp extends $i{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Cp extends $i{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ii extends $i{constructor(t,e,i){super(new Float32Array(t),e,i)}}const ag=new Ys,sr=new W,Qc=new W;class Ir{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ag.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Qc)),this.expandByPoint(sr.copy(t.center).sub(Qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let rg=0;const Zn=new we,jc=new Ln,ra=new W,Bn=new Ys,ar=new Ys,xi=new W,Zr=new W,Jr=new W;class es extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B1(t)?Cp:Rp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Qt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ii(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];Bn.setFromBufferAttribute(a),this.morphTargetsRelative?(Zr.addVectors(this.boundingBox.min,Bn.min),Jr.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Zr),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Zr.addVectors(Bn.min,ar.min),Jr.addVectors(Bn.max,ar.max),Bn.expandByPoint(Zr),Bn.expandByPoint(Jr)):(Bn.expandByPoint(ar.min),Bn.expandByPoint(ar.max))}Bn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)xi.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(xi));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)xi.fromBufferAttribute(o,l),c&&(ra.fromBufferAttribute(t,l),xi.add(ra)),s=Math.max(s,i.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new $i(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new W,c[I]=new W;const u=new W,f=new W,h=new W,d=new te,p=new te,_=new te,g=new W,m=new W;function M(I,C,F){l[I]=l[C]=l[F]=1,u.fromBufferAttribute(i,I),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,F),d.fromBufferAttribute(a,I),p.fromBufferAttribute(a,C),_.fromBufferAttribute(a,F),f.sub(u),h.sub(u),p.sub(d),_.sub(d);const R=1/(p.x*_.y-_.x*p.y);isFinite(R)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(R),o[I].add(g),o[C].add(g),o[F].add(g),c[I].add(m),c[C].add(m),c[F].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,C=T.length;I<C;++I){const F=T[I],R=F.start,L=F.count;for(let k=R,O=Math.min(t.count,R+L);k<O;k+=3)M(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const E=new W,w=new W,b=new W,x=new W;function y(I){b.fromBufferAttribute(s,I),x.copy(b);const C=o[I];E.copy(C),E.sub(b.multiplyScalar(b.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),w.crossVectors(x,C);const R=w.dot(c[I])<0?-1:1;r.setXYZW(I,E.x,E.y,E.z,R)}for(let I=0,C=i.count;I<C;++I)l[I]&&y(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $i(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new W,a=new W,r=new W,o=new W,c=new W,l=new W,u=new W,f=new W;if(t)for(let h=0,d=t.count;h<d;h+=3){const p=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u);let d=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*u;for(let m=0;m<u;m++)h[p++]=l[d++]}return new $i(h,u,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new es,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=t(h,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const a=t.morphAttributes;for(const l in a){const u=[],f=a[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class og{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sp,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=dd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=dd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function dd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=qs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const An=new W;class Yo{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new $i(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bp(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ep(t,this.data.array)}}const tl=new W,cg=new W,lg=new Qt;class ls{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=tl.subVectors(i,e).cross(cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(tl),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||lg.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hg=0;class za extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Ei,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=np,this.blendDst=ip,this.blendEquation=_a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dc,this.stencilZFail=Dc,this.stencilZPass=Dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ls().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ta extends za{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let oa;const rr=new W,ca=new W,la=new W,ha=new te,or=new te,Pp=new we,Qr=new W,cr=new W,jr=new W,fd=new te,el=new te,pd=new te;class Ar extends Ln{constructor(t=new Ta){if(super(),this.isSprite=!0,this.type="Sprite",oa===void 0){oa=new es;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new og(e,5);oa.setIndex([0,1,2,0,2,3]),oa.setAttribute("position",new Yo(i,3,0,!1)),oa.setAttribute("uv",new Yo(i,2,3,!1))}this.geometry=oa,this.material=t,this.center=new te(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&_e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),Pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),la.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-la.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;to(Qr.set(-.5,-.5,0),la,r,ca,s,a),to(cr.set(.5,-.5,0),la,r,ca,s,a),to(jr.set(.5,.5,0),la,r,ca,s,a),fd.set(0,0),el.set(1,0),pd.set(1,1);let o=t.ray.intersectTriangle(Qr,cr,jr,!1,rr);if(o===null&&(to(cr.set(-.5,.5,0),la,r,ca,s,a),el.set(0,1),o=t.ray.intersectTriangle(Qr,jr,cr,!1,rr),o===null))return;const c=t.ray.origin.distanceTo(rr);c<t.near||c>t.far||e.push({distance:c,point:rr.clone(),uv:Gi.getInterpolation(rr,Qr,cr,jr,fd,el,pd,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function to(n,t,e,i,s,a){ha.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(or.x=a*ha.x-s*ha.y,or.y=s*ha.x+a*ha.y):or.copy(ha),n.copy(t),n.x+=or.x,n.y+=or.y,n.applyMatrix4(Pp)}const Vi=new W,nl=new W,eo=new W,no=new W;class ug{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nl.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(nl);const a=t.distanceTo(e)*.5,r=-this.direction.dot(eo),o=no.dot(this.direction),c=-no.dot(eo),l=no.lengthSq(),u=Math.abs(1-r*r);let f,h,d,p;if(u>0)if(f=r*c-o,h=r*o-c,p=a*u,f>=0)if(h>=-p)if(h<=p){const _=1/u;f*=_,h*=_,d=f*(f+r*h+2*o)+h*(r*f+h+2*c)+l}else h=a,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*c)+l;else h=-a,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-r*a+o)),h=f>0?-a:Math.min(Math.max(-a,-c),a),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-a,-c),a),d=h*(h+2*c)+l):(f=Math.max(0,-(r*a+o)),h=f>0?a:Math.min(Math.max(-a,-c),a),d=-f*f+h*(h+2*c)+l);else h=r>0?-a:a,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nl).addScaledVector(eo,h),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);const i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,r,o,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(a=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=t.x-r.x,h=t.y-r.y,d=t.z-r.z,p=e.x-r.x,_=e.y-r.y,g=e.z-r.z,m=i.x-r.x,M=i.y-r.y,T=i.z-r.z,E=Math.abs(c),w=Math.abs(l),b=Math.abs(u);let x,y,I,C,F,R,L,k,O,Y,B,J;if(E>=w&&E>=b?(I=c,R=f,O=p,J=m,c>=0?(x=l,y=u,C=h,F=d,L=_,k=g,Y=M,B=T):(x=u,y=l,C=d,F=h,L=g,k=_,Y=T,B=M)):w>=b?(I=l,R=h,O=_,J=M,l>=0?(x=u,y=c,C=d,F=f,L=g,k=p,Y=T,B=m):(x=c,y=u,C=f,F=d,L=p,k=g,Y=m,B=T)):(I=u,R=d,O=g,J=T,u>=0?(x=c,y=l,C=f,F=h,L=p,k=_,Y=m,B=M):(x=l,y=c,C=h,F=f,L=_,k=p,Y=M,B=m)),I===0)return null;const H=x/I,K=y/I,at=1/I,mt=C-H*R,Yt=F-K*R,$=L-H*O,ct=k-K*O,St=Y-H*J,Ct=B-K*J,et=St*ct-Ct*$,yt=mt*Ct-Yt*St,Dt=$*Yt-ct*mt;if(s){if(et<0||yt<0||Dt<0)return null}else if((et<0||yt<0||Dt<0)&&(et>0||yt>0||Dt>0))return null;const ot=et+yt+Dt;if(ot===0)return null;const Et=at*(et*R+yt*O+Dt*J);return(ot>0?Et<0:Et>0)?null:this.at(Et/ot,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ln extends za{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const md=new we,Ts=new ug,io=new Ir,gd=new W,so=new W,ao=new W,ro=new W,_d=new W,xd=new W,vd=new W,oo=new te,co=new te,lo=new te,il=new Oe,ho=new Oe,Md=new W,uo=new W;class Lt extends Ln{constructor(t=new es,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(a,e);const c=this.morphTargetInfluences;if(r&&c){ho.setScalar(0);for(let l=0,u=r.length;l<u;l++){const f=c[l];f!==0&&(il.fromBufferAttribute(r[l],e),o?ho.addScaledVector(il,f):ho.addScaledVector(il.sub(i),f))}i.add(ho)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(a),Ts.copy(t.ray).recast(t.near),!(io.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(io,gd)===null||Ts.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(a).invert(),Ts.copy(t.ray).applyMatrix4(md),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,h=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=r[g.materialIndex],M=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let E=M,w=T;E<w;E+=3){const b=o.getX(E),x=o.getX(E+1),y=o.getX(E+2);s=fo(this,m,t,i,l,u,f,b,x,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const M=o.getX(g),T=o.getX(g+1),E=o.getX(g+2);s=fo(this,r,t,i,l,u,f,M,T,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=r[g.materialIndex],M=Math.max(g.start,d.start),T=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let E=M,w=T;E<w;E+=3){const b=E,x=E+1,y=E+2;s=fo(this,m,t,i,l,u,f,b,x,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const M=g,T=g+1,E=g+2;s=fo(this,r,t,i,l,u,f,M,T,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function dg(n,t,e,i,s,a,r,o){let c;if(t.side===Nn?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,t.side===Os,o),c===null)return null;uo.copy(o),uo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(uo);return l<e.near||l>e.far?null:{distance:l,point:uo.clone(),object:n}}function fo(n,t,e,i,s,a,r,o,c,l){n.getVertexAttribute("position",o,so),n.getVertexAttribute("position",c,ao),n.getVertexAttribute("position",l,ro);const u=dg(n,t,e,i,so,ao,ro,Md);if(u){const f=new W;Gi.getBarycoord(Md,so,ao,ro,f),s&&(n.getVertexAttribute("uv",o,oo),n.getVertexAttribute("uv",c,co),n.getVertexAttribute("uv",l,lo),u.uv=new te().addScaledVector(oo,f.x).addScaledVector(co,f.y).addScaledVector(lo,f.z)),a&&(n.getVertexAttribute("uv1",o,oo),n.getVertexAttribute("uv1",c,co),n.getVertexAttribute("uv1",l,lo),u.uv1=new te().addScaledVector(oo,f.x).addScaledVector(co,f.y).addScaledVector(lo,f.z)),r&&(n.getVertexAttribute("normal",o,_d),n.getVertexAttribute("normal",c,xd),n.getVertexAttribute("normal",l,vd),u.normal=new W().addScaledVector(_d,f.x).addScaledVector(xd,f.y).addScaledVector(vd,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new W,materialIndex:0};Gi.getNormal(so,ao,ro,h.normal),u.face=h,u.barycoord=f}return u}class Lp extends bn{constructor(t=null,e=1,i=1,s,a,r,o,c,l=Re,u=Re,f,h){super(null,r,o,c,l,u,s,a,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sd extends $i{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ua=new we,yd=new we,po=[],bd=new Ys,fg=new we,lr=new Lt,hr=new Ir;class sl extends Lt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ua),bd.copy(t.boundingBox).applyMatrix4(ua),this.boundingBox.union(bd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ua),hr.copy(t.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),t.ray.intersectsSphere(hr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ua),yd.multiplyMatrices(i,ua),lr.matrixWorld=yd,lr.raycast(t,po);for(let r=0,o=po.length;r<o;r++){const c=po[r];c.instanceId=a,c.object=this,e.push(c)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Sd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lp(new Float32Array(s*this.count),s,this.count,Dh,ei));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*t;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const ws=new Ir,pg=new te(.5,.5),mo=new W;class Rr{constructor(t=new ls,e=new ls,i=new ls,s=new ls,a=new ls,r=new ls){this.planes=[t,e,i,s,a,r]}set(t,e,i,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],u=a[4],f=a[5],h=a[6],d=a[7],p=a[8],_=a[9],g=a[10],m=a[11],M=a[12],T=a[13],E=a[14],w=a[15];if(s[0].setComponents(l-r,d-u,m-p,w-M).normalize(),s[1].setComponents(l+r,d+u,m+p,w+M).normalize(),s[2].setComponents(l+o,d+f,m+_,w+T).normalize(),s[3].setComponents(l-o,d-f,m-_,w-T).normalize(),i)s[4].setComponents(c,h,g,E).normalize(),s[5].setComponents(l-c,d-h,m-g,w-E).normalize();else if(s[4].setComponents(l-c,d-h,m-g,w-E).normalize(),e===di)s[5].setComponents(l+c,d+h,m+g,w+E).normalize();else if(e===wr)s[5].setComponents(c,h,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);const e=pg.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ed=new we;class Bh{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];Ed.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rr),i[s].setFromProjectionMatrix(Ed,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Bh().copy(this)}}class Dp extends bn{constructor(t=[],e=ps,i,s,a,r,o,c,l,u){super(t,e,i,s,a,r,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ip extends bn{constructor(t,e,i,s,a,r,o,c,l){super(t,e,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wa extends bn{constructor(t,e,i=Ci,s,a,r,o=Re,c=Re,l,u=Zi,f=1){if(u!==Zi&&u!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,a,r,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Fp extends wa{constructor(t,e=Ci,i=ps,s,a,r=Re,o=Re,c,l=Zi){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,a,r,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Np extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ee extends es{constructor(t=1,e=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],u=[],f=[];let h=0,d=0;p("z","y","x",-1,-1,i,e,t,r,a,0),p("z","y","x",1,-1,i,e,-t,r,a,1),p("x","z","y",1,1,t,i,e,s,r,2),p("x","z","y",1,-1,t,i,-e,s,r,3),p("x","y","z",1,-1,t,e,i,s,a,4),p("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new ii(l,3)),this.setAttribute("normal",new ii(u,3)),this.setAttribute("uv",new ii(f,2));function p(_,g,m,M,T,E,w,b,x,y,I){const C=E/x,F=w/y,R=E/2,L=w/2,k=b/2,O=x+1,Y=y+1;let B=0,J=0;const H=new W;for(let K=0;K<Y;K++){const at=K*F-L;for(let mt=0;mt<O;mt++){const Yt=mt*C-R;H[_]=Yt*M,H[g]=at*T,H[m]=k,l.push(H.x,H.y,H.z),H[_]=0,H[g]=0,H[m]=b>0?1:-1,u.push(H.x,H.y,H.z),f.push(mt/x),f.push(1-K/y),B+=1}}for(let K=0;K<y;K++)for(let at=0;at<x;at++){const mt=h+at+O*K,Yt=h+at+O*(K+1),$=h+(at+1)+O*(K+1),ct=h+(at+1)+O*K;c.push(mt,Yt,ct),c.push(Yt,$,ct),J+=6}o.addGroup(d,J,I),d+=J,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class hn extends es{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,f=t/o,h=e/c,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){const M=m*h-r;for(let T=0;T<l;T++){const E=T*f-a;p.push(E,-M,0),_.push(0,0,1),g.push(T/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const T=M+l*m,E=M+l*(m+1),w=M+1+l*(m+1),b=M+1+l*m;d.push(T,E,b),d.push(E,w,b)}this.setIndex(d),this.setAttribute("position",new ii(p,3)),this.setAttribute("normal",new ii(_,3)),this.setAttribute("uv",new ii(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class kh extends es{constructor(t=.5,e=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let f=t;const h=(e-t)/s,d=new W,p=new te;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){const m=a+g/i*r;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}f+=h}for(let _=0;_<s;_++){const g=_*(i+1);for(let m=0;m<i;m++){const M=m+g,T=M,E=M+i+1,w=M+i+2,b=M+1;o.push(T,E,b),o.push(E,w,b)}}this.setIndex(o),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(l,3)),this.setAttribute("uv",new ii(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}function Aa(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Td(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Td(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][i]=a}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){const t={};for(let e=0;e<n.length;e++){const i=Aa(n[e]);for(const s in i)t[s]=i[s]}return t}function Td(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Up(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const gg={clone:Aa,merge:Rn};var _g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vs extends za{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Aa(t.uniforms),this.uniformsGroups=mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class vg extends Vs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ie extends za{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mg extends za{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sg extends za{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class zh extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class yg extends zh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const al=new we,wd=new W,Ad=new W;class Op{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(wd),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(al,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const go=new W,_o=new ka,vi=new W;class Bp extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,_o,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(go,_o,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const rs=new W,Rd=new te,Cd=new te;class ti extends Bp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sh*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,i,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ic*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class bg extends Op{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}}class Eg extends zh{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class kp extends Bp{constructor(t=-1,e=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tg extends Op{constructor(){super(new kp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rl extends zh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Tg}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const da=-90,fa=1;class Vh extends Ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ti(da,fa,t,e);s.layers=this.layers,this.add(s);const a=new ti(da,fa,t,e);a.layers=this.layers,this.add(a);const r=new ti(da,fa,t,e);r.layers=this.layers,this.add(r);const o=new ti(da,fa,t,e);o.layers=this.layers,this.add(o);const c=new ti(da,fa,t,e);c.layers=this.layers,this.add(c);const l=new ti(da,fa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class wg extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Pd(n,t,e,i){const s=Ag(i);switch(e){case gp:return n*t;case Dh:return n*t/s.components*s.byteLength;case Ih:return n*t/s.components*s.byteLength;case zs:return n*t*2/s.components*s.byteLength;case Fh:return n*t*2/s.components*s.byteLength;case _p:return n*t*3/s.components*s.byteLength;case Ti:return n*t*4/s.components*s.byteLength;case Nh:return n*t*4/s.components*s.byteLength;case Do:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fo:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Pl:return Math.max(n,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(n,8)*Math.max(t,8)/2;case Ll:case Dl:case Fl:case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Il:case Vo:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Ql:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case th:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ho:case nh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ag(n){switch(n){case Hn:case dp:return{byteLength:1,components:1};case Tr:case fp:case Pi:return{byteLength:2,components:1};case Ph:case Lh:return{byteLength:2,components:4};case Ci:case Ch:case ei:return{byteLength:4,components:1};case pp:case mp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ah}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ah);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zp(){let n=null,t=!1,e=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function Rg(n){const t=new WeakMap;function e(c,l){const u=c.array,f=c.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){const f=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){const _=h[d],g=h[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){const g=h[p];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:a,remove:r,update:o}}var Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,t2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s2="gl_FragColor = linearToOutputTexel( gl_FragColor );",a2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,o2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,l2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,u2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,M2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,S2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,A2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,L2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,X2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Y2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Q2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,f_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,N_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,U_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,O_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,H_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,G_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Z_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,j_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ex=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:Cg,alphahash_pars_fragment:Pg,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Ig,alphatest_pars_fragment:Fg,aomap_fragment:Ng,aomap_pars_fragment:Ug,batching_pars_vertex:Og,batching_vertex:Bg,begin_vertex:kg,beginnormal_vertex:zg,bsdfs:Vg,iridescence_fragment:Hg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Yg,color_fragment:Kg,color_pars_fragment:$g,color_pars_vertex:Zg,color_vertex:Jg,common:Qg,defaultnormal_vertex:jg,displacementmap_pars_vertex:t2,displacementmap_vertex:e2,emissivemap_fragment:n2,emissivemap_pars_fragment:i2,colorspace_fragment:s2,colorspace_pars_fragment:a2,envmap_fragment:r2,envmap_common_pars_fragment:o2,envmap_pars_fragment:c2,envmap_pars_vertex:l2,envmap_physical_pars_fragment:M2,envmap_vertex:h2,fog_vertex:u2,fog_pars_vertex:d2,fog_fragment:f2,fog_pars_fragment:p2,gradientmap_pars_fragment:m2,lightmap_pars_fragment:g2,lights_lambert_fragment:_2,lights_lambert_pars_fragment:x2,lights_pars_begin:v2,lights_toon_fragment:S2,lights_toon_pars_fragment:y2,lights_phong_fragment:b2,lights_phong_pars_fragment:E2,lights_physical_fragment:T2,lights_physical_pars_fragment:w2,lights_fragment_begin:A2,lights_fragment_maps:R2,lights_fragment_end:C2,lightprobes_pars_fragment:P2,logdepthbuf_fragment:L2,logdepthbuf_pars_fragment:D2,logdepthbuf_pars_vertex:I2,logdepthbuf_vertex:F2,map_fragment:N2,map_pars_fragment:U2,map_particle_fragment:O2,map_particle_pars_fragment:B2,metalnessmap_fragment:k2,metalnessmap_pars_fragment:z2,morphinstance_vertex:V2,morphcolor_vertex:H2,morphnormal_vertex:G2,morphtarget_pars_vertex:W2,morphtarget_vertex:X2,normal_fragment_begin:q2,normal_fragment_maps:Y2,normal_pars_fragment:K2,normal_pars_vertex:$2,normal_vertex:Z2,normalmap_pars_fragment:J2,clearcoat_normal_fragment_begin:Q2,clearcoat_normal_fragment_maps:j2,clearcoat_pars_fragment:t_,iridescence_pars_fragment:e_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:a_,dithering_fragment:r_,dithering_pars_fragment:o_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:u_,shadowmap_vertex:d_,shadowmask_pars_fragment:f_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:__,specularmap_fragment:x_,specularmap_pars_fragment:v_,tonemapping_fragment:M_,tonemapping_pars_fragment:S_,transmission_fragment:y_,transmission_pars_fragment:b_,uv_pars_fragment:E_,uv_pars_vertex:T_,uv_vertex:w_,worldpos_vertex:A_,background_vert:R_,background_frag:C_,backgroundCube_vert:P_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:I_,depth_vert:F_,depth_frag:N_,distance_vert:U_,distance_frag:O_,equirect_vert:B_,equirect_frag:k_,linedashed_vert:z_,linedashed_frag:V_,meshbasic_vert:H_,meshbasic_frag:G_,meshlambert_vert:W_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:K_,meshnormal_frag:$_,meshphong_vert:Z_,meshphong_frag:J_,meshphysical_vert:Q_,meshphysical_frag:j_,meshtoon_vert:tx,meshtoon_frag:ex,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:ax,sprite_vert:rx,sprite_frag:ox};class Hh extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Dp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ee(5,5,5),a=new Vs({name:"CubemapFromEquirect",uniforms:Aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:va});a.uniforms.tEquirect.value=e;const r=new Lt(s,a),o=e.minFilter;return e.minFilter===ba&&(e.minFilter=Fn),new Vh(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(a)}}class Vp{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vh(1,10,null),this._boxMesh=new Lt(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ps||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ko(n,t,e){return new Hh(n,{minFilter:ba,generateMipmaps:t,type:Pi,colorSpace:Go,depthBuffer:e})}function Va(n,t,e){return new Vs({name:n,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Nn,blending:va,depthTest:!1,depthWrite:!1})}function Ld(n){return Va(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Dd(n){return Va(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const cx=256,Id=256,lx=512;class hx{constructor(t){this._cubeMapGenerator=new Vp(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(ah(6/a),16),cx),o=Math.min(2*r,Id),c=2/o,l=2/r,u=Math.max(Math.sqrt(Math.max(a*a-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Ko(r,!1,!1),i.texture.minFilter=Fn);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ux());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ps||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(ah(s),Id),lx);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function ux(){return Va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const vt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},bi={basic:{uniforms:Rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Rn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Rn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Rn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Rn([vt.points,vt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Rn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Rn([vt.common,vt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Rn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Rn([vt.sprite,vt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Rn([vt.common,vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Rn([vt.lights,vt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};bi.physical={uniforms:Rn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const xo={r:0,b:0,g:0},dx=new we,Hp=new Qt;Hp.set(-1,0,0,0,1,0,0,0,1);function fx(n,t,e,i,s,a){const r=new jt(0);let o=s===!0?0:1,c,l,u=null,f=0,h=null,d=new WeakMap,p=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){const x=b.mapping;(x===ps||x===Bs||x===Po||x===Lo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){const b=w.background;let x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));const y=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){const I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new hx(n)),x.renderTarget=p.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(w){let b=!1;const x=_(w);x===null?T(r,o):x&&x.isColor&&(T(x,1),b=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(w,b){const x=_(b);x&&x.isCubeTexture?(l===void 0&&(l=new Lt(new ee(1,1,1),new Vs({name:"BackgroundCubeMaterial",uniforms:Aa(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hp),l.material.toneMapped=de.getTransfer(x.colorSpace)!==Se,(u!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Lt(new hn(2,2),new Vs({name:"BackgroundMaterial",uniforms:Aa(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=de.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function T(w,b){w.getRGB(xo,Up(n)),e.buffers.color.setClear(xo.r,xo.g,xo.b,b,a)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(w,b=1){r.set(w),o=b,T(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(r,o)},render:m,addToRenderList:M,dispose:E}}function px(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let a=s,r=!1;function o(F,R,L,k,O){let Y=!1;const B=f(F,k,L,R);a!==B&&(a=B,l(a.object)),Y=d(F,k,L,O),Y&&p(F,k,L,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,E(F,R,L,k),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function f(F,R,L,k){const O=k.wireframe===!0;let Y=i[R.id];Y===void 0&&(Y={},i[R.id]=Y);const B=F.isInstancedMesh===!0?F.id:0;let J=Y[B];J===void 0&&(J={},Y[B]=J);let H=J[L.id];H===void 0&&(H={},J[L.id]=H);let K=H[O];return K===void 0&&(K=h(c()),H[O]=K),K}function h(F){const R=[],L=[],k=[];for(let O=0;O<e;O++)R[O]=0,L[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:F,attributes:{},index:null}}function d(F,R,L,k){const O=a.attributes,Y=R.attributes;let B=0;const J=L.getAttributes();for(const H in J)if(J[H].location>=0){const at=O[H];let mt=Y[H];if(mt===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(mt=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(mt=F.instanceColor)),at===void 0||at.attribute!==mt||mt&&at.data!==mt.data)return!0;B++}return a.attributesNum!==B||a.index!==k}function p(F,R,L,k){const O={},Y=R.attributes;let B=0;const J=L.getAttributes();for(const H in J)if(J[H].location>=0){let at=Y[H];at===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(at=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(at=F.instanceColor));const mt={};mt.attribute=at,at&&at.data&&(mt.data=at.data),O[H]=mt,B++}a.attributes=O,a.attributesNum=B,a.index=k}function _(){const F=a.newAttributes;for(let R=0,L=F.length;R<L;R++)F[R]=0}function g(F){m(F,0)}function m(F,R){const L=a.newAttributes,k=a.enabledAttributes,O=a.attributeDivisors;L[F]=1,k[F]===0&&(n.enableVertexAttribArray(F),k[F]=1),O[F]!==R&&(n.vertexAttribDivisor(F,R),O[F]=R)}function M(){const F=a.newAttributes,R=a.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==F[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function T(F,R,L,k,O,Y,B){B===!0?n.vertexAttribIPointer(F,R,L,O,Y):n.vertexAttribPointer(F,R,L,k,O,Y)}function E(F,R,L,k){_();const O=k.attributes,Y=L.getAttributes(),B=R.defaultAttributeValues;for(const J in Y){const H=Y[J];if(H.location>=0){let K=O[J];if(K===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){const at=K.normalized,mt=K.itemSize,Yt=t.get(K);if(Yt===void 0)continue;const $=Yt.buffer,ct=Yt.type,St=Yt.bytesPerElement,Ct=ct===n.INT||ct===n.UNSIGNED_INT||K.gpuType===Ch;if(K.isInterleavedBufferAttribute){const et=K.data,yt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,Dt=K.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot,et.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ot=0;ot<H.locationSize;ot++)g(H.location+ot);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ot=0;ot<H.locationSize;ot++)T(H.location+ot,mt/H.locationSize,ct,at,yt*St,(Dt+mt/H.locationSize*ot)*St,Ct)}else{if(K.isInstancedBufferAttribute){for(let et=0;et<H.locationSize;et++)m(H.location+et,K.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let et=0;et<H.locationSize;et++)g(H.location+et);n.bindBuffer(n.ARRAY_BUFFER,$);for(let et=0;et<H.locationSize;et++)T(H.location+et,mt/H.locationSize,ct,at,mt*St,mt/H.locationSize*et*St,Ct)}}else if(B!==void 0){const at=B[J];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(H.location,at);break;case 3:n.vertexAttrib3fv(H.location,at);break;case 4:n.vertexAttrib4fv(H.location,at);break;default:n.vertexAttrib1fv(H.location,at)}}}}M()}function w(){I();for(const F in i){const R=i[F];for(const L in R){const k=R[L];for(const O in k){const Y=k[O];for(const B in Y)u(Y[B].object),delete Y[B];delete k[O]}}delete i[F]}}function b(F){if(i[F.id]===void 0)return;const R=i[F.id];for(const L in R){const k=R[L];for(const O in k){const Y=k[O];for(const B in Y)u(Y[B].object),delete Y[B];delete k[O]}}delete i[F.id]}function x(F){for(const R in i){const L=i[R];for(const k in L){const O=L[k];if(O[F.id]===void 0)continue;const Y=O[F.id];for(const B in Y)u(Y[B].object),delete Y[B];delete O[F.id]}}}function y(F){for(const R in i){const L=i[R],k=F.isInstancedMesh===!0?F.id:0,O=L[k];if(O!==void 0){for(const Y in O){const B=O[Y];for(const J in B)u(B[J].object),delete B[J];delete O[Y]}delete L[k],Object.keys(L).length===0&&delete i[R]}}}function I(){C(),r=!0,a!==s&&(a=s,l(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function mx(n,t,e){let i;function s(c){i=c}function a(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function r(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),e.update(l,i,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];e.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function gx(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(x){return!(x!==Ti&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const y=x===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Hn&&x!==ei&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&($t("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:E,maxSamples:w,samples:b}}function _x(n){const t=this;let e=null,i=0,s=!1,a=!1;const r=new ls,o=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||a&&!g)a?u(null):l();else{const M=a?0:i,T=M*4;let E=m.clippingState||null;c.value=E,E=u(p,h,T,d);for(let w=0;w!==T;++w)E[w]=e[w];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,p){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=d+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,E=d;T!==_;++T,E+=4)r.copy(f[T]).applyMatrix4(M,o),r.normal.toArray(g,E),g[E+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}const Fd=256,xx=3,vx=20,Gp=256,Wp=16,Mx=3,Sx=new W,yx=new jt;class $o{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vp(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,a={}){const{size:r=256,position:o=Sx}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(yx));const g=new Vh(i,s,u);return g.position.copy(o),g.update(c,t),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fd,ah(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Bs?this._setSize(t.image.length===0?Fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Ko(t,!1,!1),i=Math.log2(t)-xx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bx(),this._integrationMaterial=Ex());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Wp);for(let r=0;r<=i;r++){const o=$o.lodToRoughness(r,i);if(r>i-Mx)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,i)}}function bx(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ex(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tx(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?r(h):a(h)}function a(h){if(h&&h.isTexture){const d=h.mapping;if(d===Po||d===Lo)if(t.has(h)){const p=t.get(h).texture;return o(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new Hh(p.height);return _.fromEquirectangularTexture(n,h),t.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,p=d===Po||d===Lo,_=d===ps||d===Bs;if(p||_){let g=e.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new $o(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const M=h.image;return p&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new $o(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===Po?h.mapping=ps:d===Lo&&(h.mapping=Bs),h}function c(h){let d=0;const p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Ax(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&qi("WebGLRenderer: "+i+" extension not supported."),s}}}function Rx(n,t,e,i){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);const _=a.get(p);_&&(t.remove(_),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),r.register(_,_.id,_),e.memory.geometries++),_}function u(p){const _=p.attributes;for(const g in _)t.update(_[g],n.ARRAY_BUFFER)}function f(p){const _=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const M=_!==null?_.count:g.count-1,T=g.count>=65535?Cp:Rp,E=new T(Math.ceil(M/3)*6,1),w=E.array;if(_!==null){const x=_.array;m=_.version;for(let y=0,I=0;y<M;y+=3){const C=x[y+0],F=x[y+1],R=x[y+2];w[I++]=C,w[I++]=F,w[I++]=F,w[I++]=R,w[I++]=R,w[I++]=C}}else{m=g.version;for(let x=0,y=0;x<M;x+=3){const I=x+0,C=x+1,F=x+2;w[y++]=I,w[y++]=C,w[y++]=C,w[y++]=F,w[y++]=F,w[y++]=I}}E.version=m;const b=a.get(p);b&&t.remove(b),a.set(p,E)}function h(p){const _=a.get(p);if(_){const g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return a.get(p)}function d(){for(const p in s){const _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function Cx(n,t,e){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,h){n.drawElements(i,h,a,f*r),e.update(h,i,1)}function l(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,a,f*r,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,f,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Px(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:_e("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,t,e){const i=new WeakMap,s=new Oe;function a(r,o,c){const l=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let C=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var d=C;h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let E=0;p===!0&&(E=1),_===!0&&(E=2),g===!0&&(E=3);let w=o.attributes.position.count*E,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const x=new Float32Array(w*b*4*f),y=new Tp(x,w,b,f);y.type=ei,y.needsUpdate=!0;const I=E*4;for(let F=0;F<f;F++){const R=m[F],L=M[F],k=T[F],O=w*b*4*F;for(let Y=0;Y<R.count;Y++){const B=Y*I;p===!0&&(s.fromBufferAttribute(R,Y),x[O+B+0]=s.x,x[O+B+1]=s.y,x[O+B+2]=s.z,x[O+B+3]=0),_===!0&&(s.fromBufferAttribute(L,Y),x[O+B+4]=s.x,x[O+B+5]=s.y,x[O+B+6]=s.z,x[O+B+7]=0),g===!0&&(s.fromBufferAttribute(k,Y),x[O+B+8]=s.x,x[O+B+9]=s.y,x[O+B+10]=s.z,x[O+B+11]=k.itemSize===4?s.w:1)}}h={count:f,texture:y,size:new te(w,b)},i.set(o,h),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function Dx(n,t,e,i,s){let a=new WeakMap;function r(l){const u=s.render.frame,f=l.geometry,h=t.get(l,f);if(a.get(h)!==u&&(t.update(h),a.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==u&&(d.update(),a.set(d,u))}return h}function o(){a=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}const Ix={[ap]:"LINEAR_TONE_MAPPING",[rp]:"REINHARD_TONE_MAPPING",[op]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[lp]:"AGX_TONE_MAPPING",[hp]:"NEUTRAL_TONE_MAPPING",[cp]:"CUSTOM_TONE_MAPPING"};function Fx(n,t,e,i,s,a){const r=new Ai(t,e,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new es;u.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ii([0,2,0,0,2,0],2));const f=new vg({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Lt(u,f),d=new kp(-1,1,1,-1,0,1);let p=null,_=null,g=!1,m,M=null,T=[],E=!1,w=performance.now();this.setSize=function(b,x){r.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let y=0;y<T.length;y++){const I=T[y];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;const x=r.width,y=r.height;T.length>0&&o===null&&(o=new Ai(x,y,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),c=new Ai(x,y,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));const I=s===!0&&T.some(C=>C.needsDepthTexture===!0);I!==(r.depthTexture!==null)&&(I===!0&&l===null&&(l=new wa(x,y),a===!0&&(l.format=Hi,l.type=Ea)),r.dispose(),r.depthTexture=I?l:null,r.resolveDepthBuffer=I,r.storeMultisampledDepthBuffer=I);for(let C=0;C<T.length;C++){const F=T[C];F.setSize&&F.setSize(x,y),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(b,x){if(g||b.toneMapping===Yi&&T.length===0)return!1;if(M=x,x!==null){const y=x.width,I=x.height;(r.width!==y||r.height!==I)&&this.setSize(y,I)}return E===!1&&b.setRenderTarget(r),m=b.toneMapping,b.toneMapping=Yi,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=m,g=!0;const x=performance.now(),y=(x-w)/1e3;w=x;let I=r,C=o;for(let F=0;F<T.length;F++){const R=T[F];R.enabled!==!1&&(R.render(b,C,I,y),R.needsSwap!==!1&&(I=C,C=C===o?c:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,f.defines={},de.getTransfer(p)===Se&&(f.defines.SRGB_TRANSFER="");const F=Ix[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(M),b.render(h,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const Xp=new bn,qp=new wa(1,1),Yp=new Fp(1),Kp=new Tp,$p=new K1,Zp=new Dp,Nd=[],Ud=[],Od=new Float32Array(16),Bd=new Float32Array(9),kd=new Float32Array(4);function Ha(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=Nd[s];if(a===void 0&&(a=new Float32Array(s),Nd[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(a,o)}return a}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sc(n,t){let e=Ud[t];e===void 0&&(e=new Int32Array(t),Ud[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Nx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ux(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function Ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function Bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function kx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(sn(e,i))return;kd.set(i),n.uniformMatrix2fv(this.addr,!1,kd),an(e,i)}}function zx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(sn(e,i))return;Bd.set(i),n.uniformMatrix3fv(this.addr,!1,Bd),an(e,i)}}function Vx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(sn(e,i))return;Od.set(i),n.uniformMatrix4fv(this.addr,!1,Od),an(e,i)}}function Hx(n,t){const e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function Wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function Xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function $x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function ac(n){return n.version===0&&(n.compareFunction=Mp,n.needsUpdate=!0),n}function Zx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=ac(qp):a=Xp,e.setTexture2D(t||a,s)}function Jx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||$p,s)}function Qx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ac(Yp):a=Zp,e.setTextureCube(t||a,s)}function jx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kp,s)}function tv(n){switch(n){case 5126:return Nx;case 35664:return Ux;case 35665:return Ox;case 35666:return Bx;case 35674:return kx;case 35675:return zx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Kx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}function ev(n,t){n.uniform1fv(this.addr,t)}function nv(n,t){const e=Ha(t,this.size,2);n.uniform2fv(this.addr,e)}function iv(n,t){const e=Ha(t,this.size,3);n.uniform3fv(this.addr,e)}function sv(n,t){const e=Ha(t,this.size,4);n.uniform4fv(this.addr,e)}function av(n,t){const e=Ha(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function rv(n,t){const e=Ha(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ov(n,t){const e=Ha(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cv(n,t){n.uniform1iv(this.addr,t)}function lv(n,t){n.uniform2iv(this.addr,t)}function hv(n,t){n.uniform3iv(this.addr,t)}function uv(n,t){n.uniform4iv(this.addr,t)}function dv(n,t){n.uniform1uiv(this.addr,t)}function fv(n,t){n.uniform2uiv(this.addr,t)}function pv(n,t){n.uniform3uiv(this.addr,t)}function mv(n,t){n.uniform4uiv(this.addr,t)}function gv(n,t,e){const i=this.cache,s=t.length,a=sc(e,s);sn(i,a)||(n.uniform1iv(this.addr,a),an(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=ac(qp):r=Xp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function _v(n,t,e){const i=this.cache,s=t.length,a=sc(e,s);sn(i,a)||(n.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||$p,a[r])}function xv(n,t,e){const i=this.cache,s=t.length,a=sc(e,s);sn(i,a)||(n.uniform1iv(this.addr,a),an(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ac(Yp):r=Zp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function vv(n,t,e){const i=this.cache,s=t.length,a=sc(e,s);sn(i,a)||(n.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Kp,a[r])}function Mv(n){switch(n){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return av;case 35675:return rv;case 35676:return ov;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return vv}}class Sv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}}class yv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mv(e.type)}}class bv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],i)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function zd(n,t){n.seq.push(t),n.map[t.id]=t}function Ev(n,t,e){const i=n.name,s=i.length;for(ol.lastIndex=0;;){const a=ol.exec(i),r=ol.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){zd(e,l===void 0?new Sv(o,n,t):new yv(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new bv(o),zd(e,f)),e=f}}}class Uo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);Ev(o,c,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Vd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Tv=37297;let wv=0;function Av(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Hd=new Qt;function Rv(n){de._getMatrix(Hd,de.workingColorSpace,n);const t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Wo:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Gd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Av(n.getShaderSource(t),o)}else return a}function Cv(n,t){const e=Rv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Pv={[ap]:"Linear",[rp]:"Reinhard",[op]:"Cineon",[Rh]:"ACESFilmic",[lp]:"AgX",[hp]:"Neutral",[cp]:"Custom"};function Lv(n,t){const e=Pv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vo=new W;function Dv(){de.getLuminanceCoefficients(vo);const n=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Fv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function gr(n){return n!==""}function Wd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(n){return n.replace(Uv,Ov)}function Ov(n,t){const e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rh(e)}const Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(n){return n.replace(Bv,kv)}function kv(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Yd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const zv={[Mr]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Vv(n){return zv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hv={[Bs]:"ENVMAP_MODE_REFRACTION"};function Gv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Wv={[sp]:"ENVMAP_BLENDING_MULTIPLY",[A1]:"ENVMAP_BLENDING_MIX",[R1]:"ENVMAP_BLENDING_ADD"};function Xv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Wv[n.combine]||"ENVMAP_BLENDING_NONE"}function qv(n,t,e,i){const s=n.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Vv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Gv(e),f=Xv(e),h=Iv(e),d=Fv(a),p=s.createProgram();let _,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gr).join(`
`),g.length>0&&(g+=`
`)):(_=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),g=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Yi?Lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Cv("linearToOutputTexel",e.outputColorSpace),Dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),r=rh(r),r=Wd(r,e),r=Xd(r,e),o=rh(o),o=Wd(o,e),o=Xd(o,e),r=qd(r),o=qd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=m+_+r,T=m+g+o,E=Vd(s,s.VERTEX_SHADER,M),w=Vd(s,s.FRAGMENT_SHADER,T);s.attachShader(p,E),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(w)||"",k=F.trim(),O=R.trim(),Y=L.trim();let B=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,E,w);else{const H=Gd(s,E,"vertex"),K=Gd(s,w,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+H+`
`+K)}else k!==""?$t("WebGLProgram: Program Info Log:",k):(O===""||Y==="")&&(J=!1);J&&(C.diagnostics={runnable:B,programLog:k,vertexShader:{log:O,prefix:_},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(E),s.deleteShader(w),x=new Uo(s,p),y=Nv(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Tv)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=w,this}let Yv=0;class Kv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new $v(t),e.set(t,i)),i}}class $v{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}}function Zv(n){return n===zs||n===Vo||n===Ho}function Jv(n,t,e,i,s,a){const r=new wp,o=new Kv,c=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,y,I,C,F,R){const L=C.fog,k=F.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||O,Y),J=h[x.type];let H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));const K=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,at=K!==void 0?K.length:0;let mt=0;k.morphAttributes.position!==void 0&&(mt=1),k.morphAttributes.normal!==void 0&&(mt=2),k.morphAttributes.color!==void 0&&(mt=3);let Yt,$,ct,St;if(J){const xt=bi[J];Yt=xt.vertexShader,$=xt.fragmentShader}else{Yt=x.vertexShader,$=x.fragmentShader;const xt=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,xt,se),ct=xt.id,St=se.id}const Ct=n.getRenderTarget(),et=n.state.buffers.depth.getReversed(),yt=F.isInstancedMesh===!0,Dt=F.isBatchedMesh===!0,ot=!!x.map,Et=!!x.matcap,Vt=!!B,bt=Vt&&B.isPMREMTexture===!0,Zt=!!x.aoMap,Ut=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,re=!!x.normalMap,Jt=!!x.displacementMap,oe=!!x.emissiveMap,ge=!!x.metalnessMap,ye=!!x.roughnessMap,Ne=x.anisotropy>0,U=x.clearcoat>0,mn=x.diffuseRoughness>0,Pe=x.dispersion>0,Le=x.retroreflectivity>0,ut=x.iridescence>0,Qe=x.sheen>0,Gt=x.transmission>0,Kt=Ne&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,z=U&&!!x.clearcoatRoughnessMap,nt=mn&&!!x.diffuseRoughnessMap,tt=ut&&!!x.iridescenceMap,lt=ut&&!!x.iridescenceThicknessMap,dt=Qe&&!!x.sheenColorMap,Q=Qe&&!!x.sheenRoughnessMap,j=!!x.specularMap,ht=!!x.specularColorMap,Tt=!!x.specularIntensityMap,D=Gt&&!!x.transmissionMap,Z=Gt&&!!x.thicknessMap,it=!!x.gradientMap,rt=!!x.alphaMap,gt=x.alphaTest>0,_t=!!x.alphaHash,Wt=!!x.extensions;let st=Yi;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=n.toneMapping);const ne=bt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,It={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Yt,fragmentShader:$,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:Dt,batchingColor:Dt&&F._colorsTexture!==null,instancing:yt,instancingColor:yt&&F.instanceColor!==null,instancingMorph:yt&&F.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ot,matcap:Et,envMap:Vt,envMapMode:Vt&&B.mapping,envMapPMREM:bt,envMapMaxLod:bt?ne.length-1:null,envMapSize:bt?ne[0].width:null,aoMap:Zt,lightMap:Ut,bumpMap:le,normalMap:re,displacementMap:Jt,emissiveMap:oe,normalMapObjectSpace:re&&x.normalMapType===L1,normalMapTangentSpace:re&&x.normalMapType===ih,packedNormalMap:re&&x.normalMapType===ih&&Zv(x.normalMap.format),metalnessMap:ge,roughnessMap:ye,anisotropy:Ne,anisotropyMap:Kt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:mn,diffuseRoughnessMap:nt,dispersion:Pe,retroreflection:Le,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Qe,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:ht,specularIntensityMap:Tt,transmission:Gt,transmissionMap:D,thicknessMap:Z,gradientMap:it,opaque:x.transparent===!1&&x.blending===Ei&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:gt,alphaHash:_t,combine:x.combine,mapUv:ot&&d(x.map.channel),aoMapUv:Zt&&d(x.aoMap.channel),lightMapUv:Ut&&d(x.lightMap.channel),bumpMapUv:le&&d(x.bumpMap.channel),normalMapUv:re&&d(x.normalMap.channel),displacementMapUv:Jt&&d(x.displacementMap.channel),emissiveMapUv:oe&&d(x.emissiveMap.channel),metalnessMapUv:ge&&d(x.metalnessMap.channel),roughnessMapUv:ye&&d(x.roughnessMap.channel),anisotropyMapUv:Kt&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:ht&&d(x.specularColorMap.channel),specularIntensityMapUv:Tt&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||Ne),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(ot||rt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:et,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(xt=>xt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:ot&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:oe&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Sn,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function _(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)y.push(I),y.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function M(x){const y=h[x.type];let I;if(y){const C=bi[y];I=gg.clone(C.uniforms)}else I=x.uniforms;return I}function T(x,y){let I=u.get(y);return I!==void 0?++I.usedTimes:(I=new qv(n,y,x,s),l.push(I),u.set(y,I)),I}function E(x){if(--x.usedTimes===0){const y=l.indexOf(x);l[y]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:w,programs:l,dispose:b}}function Qv(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function jv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Kd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $d(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function r(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,_,g,m){let M=n[t];return M===void 0?(M={id:h.id,object:h,geometry:d,material:p,materialVariant:r(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},n[t]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=p,M.materialVariant=r(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=g,M.group=m),t++,M}function c(h,d,p,_,g,m,M){M.reversedDepth===!0&&(g=-g);const T=o(h,d,p,_,g,m);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):e.push(T)}function l(h,d,p,_,g,m){const M=o(h,d,p,_,g,m);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function u(h,d){e.length>1&&e.sort(h||jv),i.length>1&&i.sort(d||Kd),s.length>1&&s.sort(d||Kd)}function f(){for(let h=t,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:c,unshift:l,finish:f,sort:u}}function t3(){let n=new WeakMap;function t(i,s){const a=n.get(i);let r;return a===void 0?(r=new $d,n.set(i,[r])):s>=a.length?(r=new $d,a.push(r)):r=a[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function e3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new jt};break;case"SpotLight":e={position:new W,direction:new W,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function n3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let i3=0;function s3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function a3(n){const t=new e3,e=n3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,a=new we,r=new we;function o(l){let u=0,f=0,h=0,d=0,p=0,_=0,g=0,m=0,M=0,T=0,E=0,w=0,b=0,x=0,y=0,I=0;l.sort(s3);for(let F=0,R=l.length;F<R;F++){const L=l[F],k=L.color,O=L.intensity,Y=L.distance;let B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zs?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=k.r*O,f+=k.g*O,h+=k.b*O;else if(L.isSunLight){const J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,K=e.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=K,i.sunShadowMap[p]=B;const at=H.getViewportCount();for(let mt=0;mt<at;mt++)i.sunShadowMatrix[_+mt]=H.getMatrix(mt),i.sunShadowCascade[_+mt]=H._cascadeData[mt];_+=at,p++}i.sun[d]=J,d++}else if(L.isDirectionalLight){const J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,K=e.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=L.shadow.matrix,w++}i.directional[g]=J,g++}else if(L.isSpotLight){const J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(k).multiplyScalar(O),J.distance=Y,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[M]=J;const H=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,H.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[M]=H.matrix,L.castShadow){const K=e.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,i.spotShadow[M]=K,i.spotShadowMap[M]=B,x++}M++}else if(L.isRectAreaLight){const J=t.get(L);J.color.copy(k).multiplyScalar(O),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=J,T++}else if(L.isPointLight){const J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){const H=L.shadow,K=e.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=J,m++}else if(L.isHemisphereLight){const J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(O),J.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[E]=J,E++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==T||C.hemiLength!==E||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=g,i.spot.length=M,i.rectArea.length=T,i.point.length=m,i.hemi.length=E,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=M,C.rectAreaLength=T,C.hemiLength=E,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=y,i.version=i3++)}function c(l,u){let f=0,h=0,d=0,p=0,_=0,g=0;const m=u.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){const E=l[M];if(E.isSunLight){const w=i.sun[f];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),f++}else if(E.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(E.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),r.identity(),a.copy(E.matrixWorld),a.premultiply(m),r.extractRotation(a),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(E.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Zd(n){const t=new a3(n),e=[],i=[],s=[];function a(f){u.camera=f,e.length=0,i.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function c(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function r3(n){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Zd(n),t.set(s,[o])):a>=r.length?(o=new Zd(n),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const o3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l3=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],h3=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Jd=new we,ur=new W,cl=new W;function u3(n,t,e){let i=new Rr;const s=new te,a=new te,r=new Oe,o=new Mg,c=new Sg,l={},u=e.maxTextureSize,f={[Os]:Nn,[Nn]:Os,[Sn]:Sn},h=new Vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:o3,fragmentShader:c3}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new es;p.setAttribute("position",new $i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let m=this.type;this.render=function(b,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===c1&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);const I=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),R=n.state;R.setBlending(va),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=m!==this.type;L&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=b.length;k<O;k++){const Y=b[k],B=Y.shadow;if(B===void 0){$t("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const J=B.getFrameExtents();s.multiply(J),a.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/J.x),s.x=a.x*J.x,B.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/J.y),s.y=a.y*J.y,B.mapSize.y=a.y));const H=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===mr){if(Y.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ai(s.x,s.y,{format:zs,type:Pi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new wa(s.x,s.y,ei),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Zi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Re,B.map.depthTexture.magFilter=Re}else Y.isPointLight?(B.map=new Hh(s.x),B.map.depthTexture=new Fp(s.x,Ci)):(B.map=new Ai(s.x,s.y),B.map.depthTexture=new wa(s.x,s.y,Ci)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Zi,this.type===Mr?(B.map.depthTexture.compareFunction=H?vp:xp,B.map.depthTexture.minFilter=Fn,B.map.depthTexture.magFilter=Fn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Re,B.map.depthTexture.magFilter=Re);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,y);const at=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let mt=0;mt<K;mt++){const Yt=B.getCamera(mt);if(Y.isPointLight){const $=B.camera,ct=B.matrix,St=Y.distance||$.far;St!==$.far&&($.far=St,$.updateProjectionMatrix()),ur.setFromMatrixPosition(Y.matrixWorld),$.position.copy(ur),cl.copy($.position),cl.add(l3[mt]),$.up.copy(h3[mt]),$.lookAt(cl),$.updateMatrixWorld(),ct.makeTranslation(-ur.x,-ur.y,-ur.z),Jd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Jd,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,mt),n.clear();else{mt===0&&(n.setRenderTarget(B.map),n.clear());const $=B.getViewport(mt);r.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),R.viewport(r)}i=B.getFrustum(mt),E(x,y,Yt,Y,at,this.type)}B.isPointLightShadow!==!0&&this.type===mr&&M(B,y),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(I,C,F)};function M(b,x){const y=t.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ai(s.x,s.y,{format:zs,type:Pi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,y,h,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,y,d,_,null)}function T(b,x,y,I){let C=null;const F=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)C=F;else if(C=y.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const R=C.uuid,L=x.uuid;let k=l[R];k===void 0&&(k={},l[R]=k);let O=k[L];O===void 0&&(O=C.clone(),k[L]=O,x.addEventListener("dispose",w)),C=O}if(C.visible=x.visible,C.wireframe=x.wireframe,I===mr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const R=n.properties.get(C);R.light=y}return C}function E(b,x,y,I,C,F){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===mr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);const k=t.update(b),O=b.material;if(Array.isArray(O)){const Y=k.groups;for(let B=0,J=Y.length;B<J;B++){const H=Y[B],K=O[H.materialIndex];if(K&&K.visible){const at=T(b,K,I,F);b.onBeforeShadow(n,b,x,y,k,at,H),n.renderBufferDirect(y,null,k,at,b,H),b.onAfterShadow(n,b,x,y,k,at,H)}}}else if(O.visible){const Y=T(b,O,I,F);b.onBeforeShadow(n,b,x,y,k,Y,null),n.renderBufferDirect(y,null,k,Y,b,null),b.onAfterShadow(n,b,x,y,k,Y,null)}}const L=b.children;for(let k=0,O=L.length;k<O;k++)E(L[k],x,y,I,C,F)}function w(b){b.target.removeEventListener("dispose",w);for(const y in l){const I=l[y],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function d3(n,t){function e(){let D=!1;const Z=new Oe;let it=null;const rt=new Oe(0,0,0,0);return{setMask:function(gt){it!==gt&&!D&&(n.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){D=gt},setClear:function(gt,_t,Wt,st,ne){ne===!0&&(gt*=st,_t*=st,Wt*=st),Z.set(gt,_t,Wt,st),rt.equals(Z)===!1&&(n.clearColor(gt,_t,Wt,st),rt.copy(Z))},reset:function(){D=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let D=!1,Z=!1,it=null,rt=null,gt=null;return{setReversed:function(_t){if(Z!==_t){const Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Z=_t;const st=gt;gt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(_t){_t?et(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(_t){it!==_t&&!D&&(n.depthMask(_t),it=_t)},setFunc:function(_t){if(Z&&(_t=V1[_t]),rt!==_t){switch(_t){case vl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case Sl:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case bl:n.depthFunc(n.GEQUAL);break;case El:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=_t}},setLocked:function(_t){D=_t},setClear:function(_t){gt!==_t&&(gt=_t,Z&&(_t=1-_t),n.clearDepth(_t))},reset:function(){D=!1,it=null,rt=null,gt=null,Z=!1}}}function s(){let D=!1,Z=null,it=null,rt=null,gt=null,_t=null,Wt=null,st=null,ne=null;return{setTest:function(It){D||(It?et(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(It){Z!==It&&!D&&(n.stencilMask(It),Z=It)},setFunc:function(It,xt,se){(it!==It||rt!==xt||gt!==se)&&(n.stencilFunc(It,xt,se),it=It,rt=xt,gt=se)},setOp:function(It,xt,se){(_t!==It||Wt!==xt||st!==se)&&(n.stencilOp(It,xt,se),_t=It,Wt=xt,st=se)},setLocked:function(It){D=It},setClear:function(It){ne!==It&&(n.clearStencil(It),ne=It)},reset:function(){D=!1,Z=null,it=null,rt=null,gt=null,_t=null,Wt=null,st=null,ne=null}}}const a=new e,r=new i,o=new s;let c={};const l=new WeakMap;let u={},f={},h={},d=new WeakMap,p=[],_=null,g=!1,m=null,M=null,T=null,E=null,w=null,b=null,x=null,y=new jt(0,0,0),I=0,C=!1,F=null,R=null,L=null,k=null,O=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,J=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=J>=2);let K=null,at={};const mt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),$=new Oe().fromArray(mt),ct=new Oe().fromArray(Yt);function St(D,Z,it,rt){const gt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(D,_t),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<it;Wt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(Z+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return _t}const Ct={};Ct[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),et(n.DEPTH_TEST),r.setFunc(Er),re(!1),Jt($u),et(n.CULL_FACE),Ut(va);function et(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function yt(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Dt(D,Z){return D===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Z&&h[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),h[n.DRAW_FRAMEBUFFER]=Z,h[n.READ_FRAMEBUFFER]=Z,!0):h[D]===Z?!1:(n.bindFramebuffer(D,Z),h[D]=Z,!0)}function ot(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),h[D]||null}function Et(D,Z){let it=p,rt=!1;if(D){it=d.get(Z),it===void 0&&(it=[],d.set(Z,it));const gt=D.textures;if(it.length!==gt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Wt=gt.length;_t<Wt;_t++)it[_t]=n.COLOR_ATTACHMENT0+_t;it.length=gt.length,rt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,rt=!0);rt&&n.drawBuffers(it)}function Vt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}const bt={[_a]:n.FUNC_ADD,[h1]:n.FUNC_SUBTRACT,[u1]:n.FUNC_REVERSE_SUBTRACT};bt[d1]=n.MIN,bt[f1]=n.MAX;const Zt={[p1]:n.ZERO,[m1]:n.ONE,[g1]:n.SRC_COLOR,[np]:n.SRC_ALPHA,[y1]:n.SRC_ALPHA_SATURATE,[M1]:n.DST_COLOR,[x1]:n.DST_ALPHA,[_1]:n.ONE_MINUS_SRC_COLOR,[ip]:n.ONE_MINUS_SRC_ALPHA,[S1]:n.ONE_MINUS_DST_COLOR,[v1]:n.ONE_MINUS_DST_ALPHA,[b1]:n.CONSTANT_COLOR,[E1]:n.ONE_MINUS_CONSTANT_COLOR,[T1]:n.CONSTANT_ALPHA,[w1]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(D,Z,it,rt,gt,_t,Wt,st,ne,It){if(D===va){g===!0&&(yt(n.BLEND),g=!1);return}if(g===!1&&(et(n.BLEND),g=!0),D!==l1){if(D!==m||It!==C){if((M!==_a||w!==_a)&&(n.blendEquation(n.FUNC_ADD),M=_a,w=_a),It)switch(D){case Ei:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zo:n.blendFunc(n.ONE,n.ONE);break;case Zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ju:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_e("WebGLState: Invalid blending: ",D);break}else switch(D){case Ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zu:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",D);break}T=null,E=null,b=null,x=null,y.set(0,0,0),I=0,m=D,C=It}return}gt=gt||Z,_t=_t||it,Wt=Wt||rt,(Z!==M||gt!==w)&&(n.blendEquationSeparate(bt[Z],bt[gt]),M=Z,w=gt),(it!==T||rt!==E||_t!==b||Wt!==x)&&(n.blendFuncSeparate(Zt[it],Zt[rt],Zt[_t],Zt[Wt]),T=it,E=rt,b=_t,x=Wt),(st.equals(y)===!1||ne!==I)&&(n.blendColor(st.r,st.g,st.b,ne),y.copy(st),I=ne),m=D,C=!1}function le(D,Z){D.side===Sn?yt(n.CULL_FACE):et(n.CULL_FACE);let it=D.side===Nn;Z&&(it=!it),re(it),D.blending===Ei&&D.transparent===!1?Ut(va):Ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const rt=D.stencilWrite;o.setTest(rt),rt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ge(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(D){F!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),F=D)}function Jt(D){D!==r1?(et(n.CULL_FACE),D!==R&&(D===$u?n.cullFace(n.BACK):D===o1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),R=D}function oe(D){D!==L&&(B&&n.lineWidth(D),L=D)}function ge(D,Z,it){D?(et(n.POLYGON_OFFSET_FILL),(k!==Z||O!==it)&&(k=Z,O=it,r.getReversed()&&(Z=-Z,it=-it),n.polygonOffset(Z,it))):yt(n.POLYGON_OFFSET_FILL)}function ye(D){D?et(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function Ne(D){D===void 0&&(D=n.TEXTURE0+Y-1),K!==D&&(n.activeTexture(D),K=D)}function U(D,Z,it){it===void 0&&(K===null?it=n.TEXTURE0+Y-1:it=K);let rt=at[it];rt===void 0&&(rt={type:void 0,texture:void 0},at[it]=rt),(rt.type!==D||rt.texture!==Z)&&(K!==it&&(n.activeTexture(it),K=it),n.bindTexture(D,Z||Ct[D]),rt.type=D,rt.texture=Z)}function mn(){const D=at[K];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function ut(){try{n.texSubImage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function Qe(){try{n.texSubImage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function A(){try{n.texStorage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function v(){try{n.texStorage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function z(){try{n.texImage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function nt(){try{n.texImage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function tt(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function lt(D,Z){f[D]!==Z&&(n.pixelStorei(D,Z),f[D]=Z)}function dt(D){$.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function Q(D){ct.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ct.copy(D))}function j(D,Z){let it=l.get(Z);it===void 0&&(it=new WeakMap,l.set(Z,it));let rt=it.get(D);rt===void 0&&(rt=n.getUniformBlockIndex(Z,D.name),n.uniformBlockBinding(Z,rt,rt),it.set(D,rt))}function ht(D,Z,it){const gt=l.get(Z).get(D);c[gt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,it),c[gt]=it)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,at={},h={},c={},d=new WeakMap,p=[],_=null,g=!1,m=null,M=null,T=null,E=null,w=null,b=null,x=null,y=new jt(0,0,0),I=0,C=!1,F=null,R=null,L=null,k=null,O=null,$.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:et,disable:yt,bindFramebuffer:Dt,getBoundFramebuffer:ot,drawBuffers:Et,useProgram:Vt,setBlending:Ut,setMaterial:le,setFlipSided:re,setCullFace:Jt,setLineWidth:oe,setPolygonOffset:ge,setScissorTest:ye,activeTexture:Ne,bindTexture:U,unbindTexture:mn,compressedTexImage2D:Pe,compressedTexImage3D:Le,texImage2D:z,texImage3D:nt,pixelStorei:lt,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:ht,texStorage2D:A,texStorage3D:v,texSubImage2D:ut,texSubImage3D:Qe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Kt,scissor:dt,viewport:Q,reset:Tt}}function f3(n,t,e,i,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,u=new WeakMap,f=new Set;let h;const d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return g?new OffscreenCanvas(A,v):Xo("canvas")}function M(A,v,z){let nt=1;const tt=Kt(A);if((tt.width>z||tt.height>z)&&(nt=z/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const lt=Math.floor(nt*tt.width),dt=Math.floor(nt*tt.height);h===void 0&&(h=m(lt,dt));const Q=v?m(lt,dt):h;return Q.width=lt,Q.height=dt,Q.getContext("2d").drawImage(A,0,0,lt,dt),$t("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+dt+")."),Q}else return"data"in A&&$t("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function T(A){return A.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,v,z,nt,tt,lt=!1){if(A!==null){if(n[A]!==void 0)return n[A];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;nt&&(dt=t.get("EXT_texture_norm16"),dt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===n.RED&&(z===n.FLOAT&&(Q=n.R32F),z===n.HALF_FLOAT&&(Q=n.R16F),z===n.UNSIGNED_BYTE&&(Q=n.R8),z===n.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),z===n.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.R8UI),z===n.UNSIGNED_SHORT&&(Q=n.R16UI),z===n.UNSIGNED_INT&&(Q=n.R32UI),z===n.BYTE&&(Q=n.R8I),z===n.SHORT&&(Q=n.R16I),z===n.INT&&(Q=n.R32I)),v===n.RG&&(z===n.FLOAT&&(Q=n.RG32F),z===n.HALF_FLOAT&&(Q=n.RG16F),z===n.UNSIGNED_BYTE&&(Q=n.RG8),z===n.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),z===n.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),z===n.UNSIGNED_INT&&(Q=n.RG32UI),z===n.BYTE&&(Q=n.RG8I),z===n.SHORT&&(Q=n.RG16I),z===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),z===n.UNSIGNED_INT&&(Q=n.RGB32UI),z===n.BYTE&&(Q=n.RGB8I),z===n.SHORT&&(Q=n.RGB16I),z===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),z===n.BYTE&&(Q=n.RGBA8I),z===n.SHORT&&(Q=n.RGBA16I),z===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),z===n.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){const j=lt?Wo:de.getTransfer(tt);z===n.FLOAT&&(Q=n.RGBA32F),z===n.HALF_FLOAT&&(Q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Q=j===Se?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),z===n.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(A,v){let z;return A?v===null||v===Ci||v===Ea?z=n.DEPTH24_STENCIL8:v===ei?z=n.DEPTH32F_STENCIL8:v===Tr&&(z=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===Ea?z=n.DEPTH_COMPONENT24:v===ei?z=n.DEPTH_COMPONENT32F:v===Tr&&(z=n.DEPTH_COMPONENT16),z}function y(A,v){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Re&&A.minFilter!==Fn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function I(A){const v=new WeakRef(A);i.get(A).__ref=v,p.add(v),_.register(A,v,v)}function C(A){const v=i.get(A).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function F(A){L(A.target)}function R(A){k(A.target)}function L(A){A.removeEventListener("dispose",F),C(A),Y(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function k(A){A.removeEventListener("dispose",R),C(A),J(A)}function O(){for(const A of p){const v=A.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):L(v))}p.clear(),f.clear()}function Y(A){const v=i.get(A);if(v.__webglInit===void 0)return;const z=A.source,nt=d.get(z);if(nt){const tt=nt[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(A),Object.keys(nt).length===0&&d.delete(z)}i.remove(A)}function B(A){const v=i.get(A);n.deleteTexture(v.__webglTexture);const z=A.source,nt=d.get(z);delete nt[v.__cacheKey],r.memory.textures--}function J(A){const v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&L(z),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let lt=0;lt<v.__webglFramebuffer[tt].length;lt++)n.deleteFramebuffer(v.__webglFramebuffer[tt][lt]);else n.deleteFramebuffer(v.__webglFramebuffer[tt]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)n.deleteFramebuffer(v.__webglFramebuffer[tt]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)v.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[tt]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const nt=A.textures;for(let tt=0,lt=nt.length;tt<lt;tt++){const dt=i.get(nt[tt]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),r.memory.textures--),i.remove(nt[tt])}i.remove(A)}let H=0;function K(){H=0}function at(){return H}function mt(A){H=A}function Yt(){const A=H;return A>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function $(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ct(A,v){const z=i.get(A);if(A.isVideoTexture&&Qe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const nt=A.image;if(nt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(z,A,v);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function St(A,v){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ut(z,A,v);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function Ct(A,v){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ut(z,A,v);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function et(A,v){const z=i.get(A);if(A.version>0&&z.__version!==A.version){le(z,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}const yt={[ks]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[wl]:n.MIRRORED_REPEAT},Dt={[Re]:n.NEAREST,[Lc]:n.NEAREST_MIPMAP_NEAREST,[Qu]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[C1]:n.LINEAR_MIPMAP_NEAREST,[ba]:n.LINEAR_MIPMAP_LINEAR},ot={[I1]:n.NEVER,[Mp]:n.ALWAYS,[F1]:n.LESS,[xp]:n.LEQUAL,[N1]:n.EQUAL,[vp]:n.GEQUAL,[U1]:n.GREATER,[O1]:n.NOTEQUAL};function Et(A,v){let z=v.magFilter,nt=v.minFilter;if(v.type===ei&&v.format!==Zi&&v.format!==Hi&&t.has("OES_texture_float_linear")===!1&&((z!==Re||nt!==Re&&nt!==Lc)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Re,nt=nt!==Re&&nt!==Fn&&v.mipmaps.length>0?Lc:Re),n.texParameteri(A,n.TEXTURE_WRAP_S,yt[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,yt[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,yt[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Dt[z]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Dt[nt]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Re||v.minFilter!==Qu&&v.minFilter!==ba||v.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Vt(A,v){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",F),I(v));const nt=v.source;let tt=d.get(nt);tt===void 0&&(tt={},d.set(nt,tt));const lt=$(v);if(lt!==A.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,z=!0),tt[lt].usedTimes++;const dt=tt[A.__cacheKey];dt!==void 0&&(tt[A.__cacheKey].usedTimes--,dt.usedTimes===0&&B(v)),A.__cacheKey=lt,A.__webglTexture=tt[lt].texture}return z}function bt(A,v,z){return Math.floor(Math.floor(A/z)/v)}function Zt(A,v,z,nt){const lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,nt,v.data);else{lt.sort((Tt,D)=>Tt.start-D.start);let dt=0;for(let Tt=1;Tt<lt.length;Tt++){const D=lt[dt],Z=lt[Tt],it=D.start+D.count,rt=bt(Z.start,v.width,4),gt=bt(D.start,v.width,4);Z.start<=it+1&&rt===gt&&bt(Z.start+Z.count-1,v.width,4)===rt?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++dt,lt[dt]=Z)}lt.length=dt+1;const Q=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Tt=0,D=lt.length;Tt<D;Tt++){const Z=lt[Tt],it=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),gt=it%v.width,_t=Math.floor(it/v.width),Wt=rt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,gt,_t,Wt,st,z,nt,v.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Ut(A,v,z){let nt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=n.TEXTURE_3D);const tt=Vt(A,v),lt=v.source;e.bindTexture(nt,A.__webglTexture,n.TEXTURE0+z);const dt=i.get(lt);if(lt.version!==dt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const st=de.getPrimaries(de.workingColorSpace),ne=v.colorSpace===us?null:de.getPrimaries(v.colorSpace),It=v.colorSpace===us||st===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let j=M(v.image,!1,s.maxTextureSize);j=Gt(v,j);const ht=a.convert(v.format,v.colorSpace),Tt=a.convert(v.type);let D=b(v.internalFormat,ht,Tt,v.normalized,v.colorSpace,v.isVideoTexture);Et(nt,v);let Z;const it=v.mipmaps,rt=v.isVideoTexture!==!0,gt=dt.__version===void 0||tt===!0,_t=lt.dataReady,Wt=y(v,j);if(v.isDepthTexture)D=x(v.format===Hi,v.type),gt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,ht,Tt,null));else if(v.isDataTexture)if(it.length>0){rt&&gt&&e.texStorage2D(n.TEXTURE_2D,Wt,D,it[0].width,it[0].height);for(let st=0,ne=it.length;st<ne;st++)Z=it[st],rt?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Tt,Z.data):e.texImage2D(n.TEXTURE_2D,st,D,Z.width,Z.height,0,ht,Tt,Z.data);v.generateMipmaps=!1}else rt?(gt&&e.texStorage2D(n.TEXTURE_2D,Wt,D,j.width,j.height),_t&&Zt(v,j,ht,Tt)):e.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,ht,Tt,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){rt&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,D,it[0].width,it[0].height,j.depth);for(let st=0,ne=it.length;st<ne;st++)if(Z=it[st],v.format!==Ti)if(ht!==null)if(rt){if(_t)if(v.layerUpdates.size>0){const It=Pd(Z.width,Z.height,v.format,v.type);for(const xt of v.layerUpdates){const se=Z.data.subarray(xt*It/Z.data.BYTES_PER_ELEMENT,(xt+1)*It/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,xt,Z.width,Z.height,1,ht,se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,j.depth,ht,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,D,Z.width,Z.height,j.depth,0,Z.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,j.depth,ht,Tt,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,D,Z.width,Z.height,j.depth,0,ht,Tt,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{rt&&gt&&e.texStorage2D(n.TEXTURE_2D,Wt,D,it[0].width,it[0].height);for(let st=0,ne=it.length;st<ne;st++)Z=it[st],v.format!==Ti?ht!==null?rt?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,st,D,Z.width,Z.height,0,Z.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Tt,Z.data):e.texImage2D(n.TEXTURE_2D,st,D,Z.width,Z.height,0,ht,Tt,Z.data)}else if(v.isDataArrayTexture)if(rt){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,D,j.width,j.height,j.depth),_t)if(v.layerUpdates.size>0){const st=Pd(j.width,j.height,v.format,v.type);for(const ne of v.layerUpdates){const It=j.data.subarray(ne*st/j.data.BYTES_PER_ELEMENT,(ne+1)*st/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,j.width,j.height,1,ht,Tt,It)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,Tt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,ht,Tt,j.data);else if(v.isData3DTexture)rt?(gt&&e.texStorage3D(n.TEXTURE_3D,Wt,D,j.width,j.height,j.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,Tt,j.data)):e.texImage3D(n.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,ht,Tt,j.data);else if(v.isFramebufferTexture){if(gt)if(rt)e.texStorage2D(n.TEXTURE_2D,Wt,D,j.width,j.height);else{let st=j.width,ne=j.height;for(let It=0;It<Wt;It++)e.texImage2D(n.TEXTURE_2D,It,D,st,ne,0,ht,Tt,null),st>>=1,ne>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==st){st.appendChild(j),f.add(v),st.onpaint=se=>{const Xe=se.changedElements;for(const ri of f)Xe.includes(ri.image)&&(ri.needsUpdate=!0)},st.requestPaint();return}let ne;try{ne=st.getElementImageDefaultSize(j)}catch(se){if(se.name!=="InvalidStateError")throw se;st.requestPaint();return}const It=Math.ceil(ne.width),xt=Math.ceil(ne.height);if(It===0||xt===0)return;(gt||A.__width!==It||A.__height!==xt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,It,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=It,A.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:It,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&gt){const st=Kt(it[0]);e.texStorage2D(n.TEXTURE_2D,Wt,D,st.width,st.height)}for(let st=0,ne=it.length;st<ne;st++)Z=it[st],rt?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ht,Tt,Z):e.texImage2D(n.TEXTURE_2D,st,D,ht,Tt,Z);v.generateMipmaps=!1}else if(rt){if(gt){const st=Kt(j);e.texStorage2D(n.TEXTURE_2D,Wt,D,st.width,st.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Tt,j)}else e.texImage2D(n.TEXTURE_2D,0,D,ht,Tt,j);T(v)&&v.mipmapsAutoUpdate===!0&&E(nt),dt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function le(A,v,z){if(v.image.length!==6)return;const nt=Vt(A,v),tt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const lt=i.get(tt);if(tt.version!==lt.__version||nt===!0){e.activeTexture(n.TEXTURE0+z);const dt=de.getPrimaries(de.workingColorSpace),Q=v.colorSpace===us?null:de.getPrimaries(v.colorSpace),j=v.colorSpace===us||dt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ht=v.isCompressedTexture||v.image[0].isCompressedTexture,Tt=v.image[0]&&v.image[0].isDataTexture,D=[];for(let xt=0;xt<6;xt++)!ht&&!Tt?D[xt]=M(v.image[xt],!0,s.maxCubemapSize):D[xt]=Tt?v.image[xt].image:v.image[xt],D[xt]=Gt(v,D[xt]);const Z=D[0],it=a.convert(v.format,v.colorSpace),rt=a.convert(v.type);let gt=b(v.internalFormat,it,rt,v.normalized,v.colorSpace);const _t=v.isVideoTexture!==!0,Wt=lt.__version===void 0||nt===!0,st=tt.dataReady;let ne=y(v,Z);Et(n.TEXTURE_CUBE_MAP,v);let It;if(v.isDepthTexture){if(gt=x(v.format===Hi,v.type),Wt)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,Z.width,Z.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,Z.width,Z.height,0,it,rt,null)}else if(ht){_t&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,gt,Z.width,Z.height);for(let xt=0;xt<6;xt++){It=D[xt].mipmaps;for(let se=0;se<It.length;se++){const Xe=It[se];v.format!==Ti?it!==null?_t?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se,0,0,Xe.width,Xe.height,it,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se,gt,Xe.width,Xe.height,0,Xe.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se,0,0,Xe.width,Xe.height,it,rt,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se,gt,Xe.width,Xe.height,0,it,rt,Xe.data)}}}else{if(It=v.mipmaps,_t&&Wt){It.length>0&&ne++;const xt=Kt(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,gt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,D[xt].width,D[xt].height,it,rt,D[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,D[xt].width,D[xt].height,0,it,rt,D[xt].data);for(let se=0;se<It.length;se++){const ri=It[se].image[xt].image;_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se+1,0,0,ri.width,ri.height,it,rt,ri.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se+1,gt,ri.width,ri.height,0,it,rt,ri.data)}}else{_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,it,rt,D[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,it,rt,D[xt]);for(let se=0;se<It.length;se++){const Xe=It[se];_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se+1,0,0,it,rt,Xe.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se+1,gt,it,rt,Xe.image[xt])}}}T(v)&&v.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),lt.__version=tt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function re(A,v,z,nt,tt,lt){const dt=a.convert(z.format,z.colorSpace),Q=a.convert(z.type),j=b(z.internalFormat,dt,Q,z.normalized,z.colorSpace),ht=i.get(v),Tt=i.get(z);if(Tt.__renderTarget=v,!ht.__hasExternalTextures){const D=Math.max(1,v.width>>lt),Z=Math.max(1,v.height>>lt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,j,D,Z,v.depth,0,dt,Q,null):e.texImage2D(tt,lt,j,D,Z,0,dt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ut(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,tt,Tt.__webglTexture,0,Le(v)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,tt,Tt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(A,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){const nt=v.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,lt=x(v.stencilBuffer,tt),dt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(v),lt,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(v),lt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,lt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,A)}else{const nt=v.textures;for(let tt=0;tt<nt.length;tt++){const lt=nt[tt],dt=a.convert(lt.format,lt.colorSpace),Q=a.convert(lt.type),j=b(lt.internalFormat,dt,Q,lt.normalized,lt.colorSpace);ut(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(v),j,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(v),j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(A,v,z){const nt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=i.get(v.depthTexture);tt.__renderTarget=v;const lt=nt?v.depthTexture.image[0]:v.depthTexture.image;(!tt.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),nt?et(v.depthTexture,0):ct(v.depthTexture,0);const dt=tt.__webglTexture,Q=Le(v),j=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ht=v.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Zi)ut(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,j,dt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ht,j,dt,0);else if(v.depthTexture.format===Hi)ut(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,j,dt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ht,j,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(A){const v=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const nt=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){const tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=nt}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)oe(v.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?oe(v.__webglFramebuffer[0],A,0):oe(v.__webglFramebuffer,A,0);else if(z){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=n.createRenderbuffer(),Jt(v.__webglDepthbuffer[nt],A,!1);else{const tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Jt(v.__webglDepthbuffer,A,!1);else{const tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(A,v,z){const nt=i.get(A);v!==void 0&&re(nt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ge(A)}function Ne(A){const v=A.texture,z=i.get(A),nt=i.get(v);A.addEventListener("dispose",R),I(A);const tt=A.textures,lt=A.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=v.version,r.memory.textures++),lt){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let j=0;j<v.mipmaps.length;j++)z.__webglFramebuffer[Q][j]=n.createFramebuffer()}else z.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)z.__webglFramebuffer[Q]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(dt)for(let Q=0,j=tt.length;Q<j;Q++){const ht=i.get(tt[Q]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),r.memory.textures++)}if(A.samples>0&&ut(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){const j=tt[Q];z.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);const ht=a.convert(j.format,j.colorSpace),Tt=a.convert(j.type),D=b(j.internalFormat,ht,Tt,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),Z=Le(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,D,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Et(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)re(z.__webglFramebuffer[Q][j],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else re(z.__webglFramebuffer[Q],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(v)?E(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,j=tt.length;Q<j;Q++){const ht=tt[Q],Tt=i.get(ht);let D=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,Tt.__webglTexture),Et(D,ht),re(z.__webglFramebuffer,A,ht,n.COLOR_ATTACHMENT0+Q,D,0),T(ht)&&E(D)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,nt.__webglTexture),Et(Q,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)re(z.__webglFramebuffer[j],A,v,n.COLOR_ATTACHMENT0,Q,j);else re(z.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,Q,0);T(v)?E(Q):v.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ge(A)}function U(A){const v=A.textures;for(let z=0,nt=v.length;z<nt;z++){const tt=v[z];if(T(tt)&&tt.mipmapsAutoUpdate===!0){const lt=w(A),dt=i.get(tt).__webglTexture;e.bindTexture(lt,dt),E(lt),e.unbindTexture()}}}const mn=[];function Pe(A){if(A.samples>0){if(ut(A)===!1){const v=A.textures,z=A.width,nt=A.height;let tt=n.COLOR_BUFFER_BIT;const lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(A),Q=v.length>1;if(Q)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);const Tt=i.get(v[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,z,nt,0,0,z,nt,tt,n.NEAREST),c===!0&&(mn.length=0,mn.push(n.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&mn.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);const Tt=i.get(v[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Le(A){return Math.min(s.maxSamples,A.samples)}function ut(A){const v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Qe(A){const v=r.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Gt(A,v){const z=A.colorSpace,nt=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Go&&z!==us&&(de.getTransfer(z)===Se?(nt!==Ti||tt!==Hn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",z)),v}function Kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Yt,this.resetTextureUnits=K,this.getTextureUnits=at,this.setTextureUnits=mt,this.setTexture2D=ct,this.setTexture2DArray=St,this.setTexture3D=Ct,this.setTextureCube=et,this.rebindTextures=ye,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ut,this.dispose=O}function p3(n,t){function e(i,s=us){let a;const r=de.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dp)return n.BYTE;if(i===fp)return n.SHORT;if(i===Tr)return n.UNSIGNED_SHORT;if(i===Ch)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===gp)return n.ALPHA;if(i===_p)return n.RGB;if(i===Ti)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===Dh)return n.RED;if(i===Ih)return n.RED_INTEGER;if(i===zs)return n.RG;if(i===Fh)return n.RG_INTEGER;if(i===Nh)return n.RGBA_INTEGER;if(i===Do||i===Io||i===Fo||i===No)if(r===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Do)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Do)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Rl||i===Cl||i===Pl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Al)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Il||i===Fl||i===Nl||i===Vo||i===Ul)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ll||i===Dl)return r===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Il)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fl)return a.COMPRESSED_R11_EAC;if(i===Nl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return a.COMPRESSED_RG11_EAC;if(i===Ul)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ol||i===Bl||i===kl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Kl||i===$l||i===Zl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ol)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===Ql||i===jl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Jl)return r===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===th||i===eh||i===Ho||i===nh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===th)return a.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const m3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class _3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Np(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Vs({vertexShader:m3,fragmentShader:g3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x3 extends Xs{constructor(t,e){super();const i=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new _3,m={},M=e.getContextAttributes();let T=null,E=null;const w=[],b=[],x=new te;let y=null,I=null;const C=new ti;C.viewport=new Oe;const F=new ti;F.viewport=new Oe;const R=[C,F],L=new wg;let k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ct=w[$];return ct===void 0&&(ct=new Hc,w[$]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function($){let ct=w[$];return ct===void 0&&(ct=new Hc,w[$]=ct),ct.getGripSpace()},this.getHand=function($){let ct=w[$];return ct===void 0&&(ct=new Hc,w[$]=ct),ct.getHandSpace()};function Y($){const ct=b.indexOf($.inputSource);if(ct===-1)return;const St=w[ct];St!==void 0&&(St.update($.inputSource,$.frame,l||r),St.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let $=0;$<w.length;$++){const ct=b[$];ct!==null&&(b[$]=null,w[$].disconnect(ct))}k=null,O=null,g.reset();for(const $ in m)delete m[$];if(t.setRenderTarget(T),d=null,h=null,f=null,s=null,E=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),I!==null){const $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ct=null,et=null;M.depth&&(et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?Hi:Zi,Ct=M.stencil?Ea:Ci);const yt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(yt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new Ai(h.textureWidth,h.textureHeight,{format:Ti,type:Hn,depthTexture:new wa(h.textureWidth,h.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Ai(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let ct=0;ct<$.removed.length;ct++){const St=$.removed[ct],Ct=b.indexOf(St);Ct>=0&&(b[Ct]=null,w[Ct].disconnect(St))}for(let ct=0;ct<$.added.length;ct++){const St=$.added[ct];let Ct=b.indexOf(St);if(Ct===-1){for(let yt=0;yt<w.length;yt++)if(yt>=b.length){b.push(St),Ct=yt;break}else if(b[yt]===null){b[yt]=St,Ct=yt;break}if(Ct===-1)break}const et=w[Ct];et&&et.connect(St)}}function H($,ct){ct===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ct.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ct=$.near,St=$.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(St=g.depthFar)),L.near=F.near=C.near=ct,L.far=F.far=C.far=St,(k!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,O=L.far),L.layers.mask=$.layers.mask|6,C.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;const Ct=$.parent,et=L.cameras;H(L,Ct);for(let yt=0;yt<et.length;yt++)H(et[yt],Ct);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),K($,L,Ct)};function K($,ct,St){St===null?$.matrix.copy(ct.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(ct.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=sh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return m[$]};let at=null;function mt($,ct){if(u=ct.getViewerPose(l||r),p=ct,u!==null){const St=u.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let Ct=!1;St.length!==L.cameras.length&&(L.cameras.length=0,Ct=!0);for(let ot=0;ot<St.length;ot++){const Et=St[ot];let Vt=null;if(d!==null)Vt=d.getViewport(Et);else{const Zt=f.getViewSubImage(h,Et);Vt=Zt.viewport,ot===0&&(t.setRenderTargetTextures(E,Zt.colorTexture,Zt.depthStencilTexture),t.setRenderTarget(E))}let bt=R[ot];bt===void 0&&(bt=new ti,bt.layers.enable(ot),bt.viewport=new Oe,R[ot]=bt),bt.matrix.fromArray(Et.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Et.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),ot===0&&(L.matrix.copy(bt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ct===!0&&L.cameras.push(bt)}const et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const ot=f.getDepthInformation(St[0]);ot&&ot.isValid&&ot.texture&&g.init(ot,s.renderState)}if(et&&et.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let ot=0;ot<St.length;ot++){const Et=St[ot].camera;if(Et){let Vt=m[Et];Vt||(Vt=new Np,m[Et]=Vt);const bt=f.getCameraImage(Et);Vt.sourceTexture=bt}}}}for(let St=0;St<w.length;St++){const Ct=b[St],et=w[St];Ct!==null&&et!==void 0&&et.update(Ct,ct,l||r)}at&&at($,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}const Yt=new zp;Yt.setAnimationLoop(mt),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}}const v3=new we,Jp=new Qt;Jp.set(-1,0,0,0,1,0,0,0,1);function M3(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Up(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,T,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),f(g,m)):m.isMeshPhongMaterial?(a(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,E)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),_(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,T):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),T=M.envMap,E=M.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(v3.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S3(n,t,e,i){let s={},a={};function r(M,T){const E=T.program;i.uniformBlockBinding(M,E,s[M.id])}function o(M,T){let E=s[M.id];E===void 0&&(p(M),E=c(M),s[M.id]=E,M.addEventListener("dispose",g));const w=T.program;i.updateUBOMapping(M,w);const b=t.render.frame;a[M.id]!==b&&(l(M),a[M.id]=b)}function c(M){const T=n.createBuffer(),E=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(M){const T=s[M.id],E=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let b=0,x=E.length;b<x;b++){const y=E[b];if(Array.isArray(y))for(let I=0,C=y.length;I<C;I++)u(y[I],b,I,w);else u(y,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,T,E,w){if(h(M,T,E,w)===!0){const b=M.__offset,x=M.value;if(Array.isArray(x)){let y=0;for(let I=0;I<x.length;I++){const C=x[I],F=_(C,!0);f(C,M.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function f(M,T,E){typeof M=="number"||typeof M=="boolean"?T[E]=M:M.isMatrix3?(T[E]=M.elements[0],T[E+1]=M.elements[1],T[E+2]=M.elements[2],T[E+3]=0,T[E+4]=M.elements[3],T[E+5]=M.elements[4],T[E+6]=M.elements[5],T[E+7]=0,T[E+8]=M.elements[6],T[E+9]=M.elements[7],T[E+10]=M.elements[8],T[E+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-E),E):M.toArray(T,E)}function h(M,T,E,w){const b=M.value,x=T+"_"+E;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);const y=w[x];let I=!1;for(let C=0;C<b.length;C++)d(b[C],y,C)===!0&&(I=!0);return I}return d(b,w,x)}function d(M,T,E){if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:ArrayBuffer.isView(M)?T[E]=M.slice():T[E]=M.clone(),!0;{const w=T[E];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return T[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){const T=M.uniforms;let E=0;const w=16;for(let x=0,y=T.length;x<y;x++){const I=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,F=I.length;C<F;C++){const R=I[C],L=Array.isArray(R.value)?R.value:[R.value],k=Array.isArray(T[x])||Array.isArray(R.value);let O=E;for(let B=0,J=L.length;B<J;B++){const H=L[B],K=_(H,k),at=E%w,mt=at%K.boundary,Yt=at+mt;E+=mt,Yt!==0&&w-Yt<K.storage&&(E+=w-Yt),B===0&&(O=E),E+=K.storage}const Y=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new Y((E-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}const b=E%w;return b>0&&(E+=w-b),M.__size=E,M.__cache={},this}function _(M,T){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){const T=M.target;T.removeEventListener("dispose",g),n.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);s={},a={}}return{bind:r,update:o,dispose:m}}const y3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function b3(){return Mi===null&&(Mi=new Lp(y3,16,16,zs,Pi),Mi.name="DFG_LUT",Mi.minFilter=Fn,Mi.magFilter=Fn,Mi.wrapS=Xi,Mi.wrapT=Xi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class E3{constructor(t={}){const{canvas:e=k1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Hn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const _=d,g=new Set([Nh,Fh,Ih]),m=new Set([Hn,Ci,Tr,Ea,Ph,Lh]),M=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,b=null;const x=[],y=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,R=null,L=null,k=null,O=null;this._outputColorSpace=Cn;let Y=0,B=0,J=null,H=-1,K=null;const at=new Oe,mt=new Oe;let Yt=null;const $=new jt(0);let ct=0,St=e.width,Ct=e.height,et=1,yt=null,Dt=null;const ot=new Oe(0,0,St,Ct),Et=new Oe(0,0,St,Ct);let Vt=!1;const bt=new Rr,Zt=new Bh;let Ut=!1,le=!1;const re=new we,Jt=new W,oe=new Oe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function Ne(){return J===null?et:1}let U=i;function mn(S,N){return e.getContext(S,N)}let Pe,Le,ut,Qe,Gt,Kt,A,v,z,nt,tt,lt,dt,Q,j,ht,Tt,D,Z,it,rt,gt,_t;try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ah}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){const N="webgl2";if(U=mn(N,S),U===null)throw mn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(S){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),_e("WebGLRenderer: "+S.message),S}function Wt(){Pe=new Ax(U),Pe.init(),rt=new p3(U,Pe),Le=new gx(U,Pe,t,rt),ut=new d3(U,Pe),Le.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),L=U.createFramebuffer(),k=U.createFramebuffer(),O=U.createFramebuffer(),Qe=new Px(U),Gt=new Qv,Kt=new f3(U,Pe,ut,Gt,Le,rt,Qe),A=new wx(C),v=new Rg(U),gt=new px(U,v),z=new Rx(U,v,Qe,gt),nt=new Dx(U,z,v,gt,Qe),D=new Lx(U,Le,Kt),j=new _x(Gt),tt=new Jv(C,A,Pe,Le,gt,j),lt=new M3(C,Gt),dt=new t3,Q=new r3(Pe),Tt=new fx(C,A,ut,nt,p,c),ht=new u3(C,nt,Le),_t=new S3(U,Qe,Le,ut),Z=new mx(U,Pe,Qe),it=new Cx(U,Pe,Qe),Qe.programs=tt.programs,C.capabilities=Le,C.extensions=Pe,C.properties=Gt,C.renderLists=dt,C.shadowMap=ht,C.state=ut,C.info=Qe}_!==Hn&&(I=new Fx(_,e.width,e.height,o,s,a));const st=new x3(C,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=Pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(S){S===void 0||S===et||(et=S,this.setSize(St,Ct,!1))},this.getSize=function(S){return S.set(St,Ct)},this.setSize=function(S,N,q=!0){if(st.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,Ct=N,e.width=Math.floor(S*et),e.height=Math.floor(N*et),q===!0&&(e.style.width=S+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(St*et,Ct*et).floor()},this.setDrawingBufferSize=function(S,N,q){St=S,Ct=N,et=q,e.width=Math.floor(S*q),e.height=Math.floor(N*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(_===Hn){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(at)},this.getViewport=function(S){return S.copy(ot)},this.setViewport=function(S,N,q,V){S.isVector4?ot.set(S.x,S.y,S.z,S.w):ot.set(S,N,q,V),ut.viewport(at.copy(ot).multiplyScalar(Ne()).round())},this.getScissor=function(S){return S.copy(Et)},this.setScissor=function(S,N,q,V){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,N,q,V),ut.scissor(mt.copy(Et).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(S){ut.setScissorTest(Vt=S)},this.setOpaqueSort=function(S){yt=S},this.setTransparentSort=function(S){Dt=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,q=!0){let V=0;if(S){let G=!1;if(J!==null){const ft=J.texture.format;G=g.has(ft)}if(G){const ft=J.texture.type,At=m.has(ft),pt=Tt.getClearColor(),Mt=Tt.getClearAlpha(),zt=pt.r,Xt=pt.g,he=pt.b;At?(M[0]=zt,M[1]=Xt,M[2]=he,M[3]=Mt,U.clearBufferuiv(U.COLOR,0,M)):(T[0]=zt,T[1]=Xt,T[2]=he,T[3]=Mt,U.clearBufferiv(U.COLOR,0,T))}else V|=U.COLOR_BUFFER_BIT}N&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),R=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I!==null&&I.dispose(),Tt.dispose(),dt.dispose(),Q.dispose(),Kt.dispose(),Gt.dispose(),A.dispose(),nt.dispose(),z.dispose(),gt.dispose(),_t.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",ku),st.removeEventListener("sessionend",zu),vs.stop()};function ne(S){S.preventDefault(),qo("WebGLRenderer: Context Lost."),F=!0}function It(){qo("WebGLRenderer: Context Restored."),F=!1;const S=Qe.autoReset,N=ht.enabled,q=ht.autoUpdate,V=ht.needsUpdate,G=ht.type;Wt(),Qe.autoReset=S,ht.enabled=N,ht.autoUpdate=q,ht.needsUpdate=V,ht.type=G}function xt(S){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function se(S){const N=S.target;N.removeEventListener("dispose",se),Xe(N)}function Xe(S){ri(S),Gt.remove(S)}function ri(S){const N=Gt.get(S).programs;N!==void 0&&(N.forEach(function(q){tt.releaseProgram(q)}),(S.isShaderMaterial||S.isNodeMaterial)&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,q,V,G,ft){N===null&&(N=ge);const At=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=n1(S,N,q,V,G);ut.setMaterial(V,At);let Mt=q.index,zt=1;if(V.wireframe===!0){if(Mt=z.getWireframeAttribute(q),Mt===void 0)return;zt=2}const Xt=q.drawRange,he=q.attributes.position;let Pt=Xt.start*zt,ce=(Xt.start+Xt.count)*zt;ft!==null&&(Pt=Math.max(Pt,ft.start*zt),ce=Math.min(ce,(ft.start+ft.count)*zt)),Mt!==null?(Pt=Math.max(Pt,0),ce=Math.min(ce,Mt.count)):he!=null&&(Pt=Math.max(Pt,0),ce=Math.min(ce,he.count));const Ve=ce-Pt;if(Ve<0||Ve===1/0)return;gt.setup(G,V,pt,q,Mt);let Ae,Ee=Z;if(Mt!==null&&(Ae=v.get(Mt),Ee=it,Ee.setIndex(Ae)),G.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*Ne()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(G.isLine){let gn=V.linewidth;gn===void 0&&(gn=1),ut.setLineWidth(gn*Ne()),G.isLineSegments?Ee.setMode(U.LINES):G.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else G.isPoints?Ee.setMode(U.POINTS):G.isSprite&&Ee.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const gn=G._multiDrawStarts,Rt=G._multiDrawCounts,wn=G._multiDrawCount,ve=Mt?v.get(Mt).bytesPerElement:1,Ms=Gt.get(V).currentProgram.getUniforms();for(let _n=0;_n<wn;_n++)Ms.setValue(U,"_gl_DrawID",_n),Ee.render(gn[_n]/ve,Rt[_n])}else if(G.isInstancedMesh)Ee.renderInstances(Pt,Ve,G.count);else if(q.isInstancedBufferGeometry){const gn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,gn);Ee.renderInstances(Pt,Ve,Rt)}else Ee.render(Pt,Ve)};function Bu(S,N,q,V){R!==null&&S.isNodeMaterial&&R.setObject(V,S),Ut===!0&&j.setState(S,q,!1),S.transparent===!0&&S.side===Sn&&S.forceSinglePass===!1?(S.side=Nn,S.needsUpdate=!0,er(S,N,V),S.side=Os,S.needsUpdate=!0,er(S,N,V),S.side=Sn):er(S,N,V)}this.compile=function(S,N,q=null){q===null&&(q=S),R!==null&&R.renderStart(S,N,q),b=Q.get(q),b.init(N),y.push(b),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),S!==q&&S.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),le=this.localClippingEnabled,Ut=j.init(this.clippingPlanes,le),Ut===!0&&j.setGlobalState(this.clippingPlanes,N),R!==null&&ht.render(b.state.shadowsArray,q,N);const V=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ft=G.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){const pt=ft[At];Bu(pt,q,N,G),V.add(pt)}else Bu(ft,q,N,G),V.add(ft)}),b=y.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(S,N,q=null){const V=this.compile(S,N,q);return new Promise(G=>{function ft(){if(V.forEach(function(At){const Mt=Gt.get(At).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(At)}),V.size===0){G(S);return}setTimeout(ft,10)}Pe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Cc=null;function t1(S){Cc&&Cc(S)}function ku(){vs.stop()}function zu(){vs.start()}const vs=new zp;vs.setAnimationLoop(t1),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(S){Cc=S,st.setAnimationLoop(S),S===null?vs.stop():vs.start()},st.addEventListener("sessionstart",ku),st.addEventListener("sessionend",zu),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;R!==null&&R.renderStart(S,N);const q=st.enabled===!0&&st.isPresenting===!0,V=I!==null&&(J===null||q)&&I.begin(C,J);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,J),b=Q.get(S,y.length),b.init(N),b.state.textureUnits=Kt.getTextureUnits(),y.push(b),re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Zt.setFromArrayCamera(N):bt.setFromProjectionMatrix(re,di,N.reversedDepth),le=this.localClippingEnabled,Ut=j.init(this.clippingPlanes,le),w=dt.get(S,x.length),w.init(),x.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){const At=C.xr.getDepthSensingMesh();At!==null&&Pc(At,N,-1/0,C.sortObjects)}Pc(S,N,0,C.sortObjects),w.finish(),R!==null&&R.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(yt,Dt),ye=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ye&&Tt.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&j.beginShadows();const G=b.state.shadowsArray;if(ht.render(G,S,N),Ut===!0&&j.endShadows(),(V&&I.hasRenderPass())===!1){const At=w.opaque,pt=w.transmissive;if(b.setupLights(),N.isArrayCamera){const Mt=N.cameras;if(pt.length>0)for(let zt=0,Xt=Mt.length;zt<Xt;zt++){const he=Mt[zt];Hu(At,pt,S,he)}ye&&Tt.render(S);for(let zt=0,Xt=Mt.length;zt<Xt;zt++){const he=Mt[zt];Vu(w,S,he,he.viewport)}}else pt.length>0&&Hu(At,pt,S,N),ye&&Tt.render(S),Vu(w,S,N)}J!==null&&B===0&&(Kt.updateMultisampleRenderTarget(J),Kt.updateRenderTargetMipmap(J)),V&&I.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),gt.resetDefaultState(),H=-1,K=null,y.pop(),y.length>0?(b=y[y.length-1],Kt.setTextureUnits(b.state.textureUnits),Ut===!0&&j.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,R!==null&&R.renderEnd()};function Pc(S,N,q,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){const At=N.isArrayCamera?Zt:bt;if(!S.frustumCulled||S.intersectsFrustum(At)){V&&oe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(re);const pt=nt.update(S),Mt=S.material;Mt.visible&&w.push(S,pt,Mt,q,oe.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){const At=N.isArrayCamera?Zt:bt;if(!S.frustumCulled||S.intersectsFrustum(At)){const pt=nt.update(S),Mt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),oe.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),oe.copy(pt.boundingSphere.center)),oe.applyMatrix4(S.matrixWorld).applyMatrix4(re)),Array.isArray(Mt)){const zt=pt.groups;for(let Xt=0,he=zt.length;Xt<he;Xt++){const Pt=zt[Xt],ce=Mt[Pt.materialIndex];ce&&ce.visible&&w.push(S,pt,ce,q,oe.z,Pt,N)}}else Mt.visible&&w.push(S,pt,Mt,q,oe.z,null,N)}}}const ft=S.children;for(let At=0,pt=ft.length;At<pt;At++)Pc(ft[At],N,q,V)}function Vu(S,N,q,V){const{opaque:G,transmissive:ft,transparent:At}=S;b.setupLightsView(q),Ut===!0&&j.setGlobalState(C.clippingPlanes,q),V&&ut.viewport(at.copy(V)),G.length>0&&Hr(G,N,q),ft.length>0&&Hr(ft,N,q),At.length>0&&Hr(At,N,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Hu(S,N,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){const Pt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Ai(1,1,{generateMipmaps:!0,type:Pt?Pi:Hn,minFilter:ba,samples:Math.max(4,Le.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}const ft=b.state.transmissionRenderTarget[V.id],At=V.viewport||at;ft.setSize(At.z*C.transmissionResolutionScale,At.w*C.transmissionResolutionScale);const pt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor($),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),ye&&Tt.render(q);const Xt=C.toneMapping;C.toneMapping=Yi;const he=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),Ut===!0&&j.setGlobalState(C.clippingPlanes,V),Hr(S,q,V),Kt.updateMultisampleRenderTarget(ft),Kt.updateRenderTargetMipmap(ft),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ce=0,Ve=N.length;ce<Ve;ce++){const Ae=N[ce],{object:Ee,geometry:gn,material:Rt,group:wn}=Ae;if(Rt.side===Sn&&Ee.layers.test(V.layers)){const ve=Rt.side;Rt.side=Nn,Rt.needsUpdate=!0,Gu(Ee,q,V,gn,Rt,wn),Rt.side=ve,Rt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Kt.updateMultisampleRenderTarget(ft),Kt.updateRenderTargetMipmap(ft))}C.setRenderTarget(pt,Mt,zt),C.setClearColor($,ct),he!==void 0&&(V.viewport=he),C.toneMapping=Xt}function Hr(S,N,q){const V=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ft=S.length;G<ft;G++){const At=S[G],{object:pt,geometry:Mt,group:zt}=At;let Xt=At.material;Xt.allowOverride===!0&&V!==null&&(Xt=V),pt.layers.test(q.layers)&&Gu(pt,N,q,Mt,Xt,zt)}}function Gu(S,N,q,V,G,ft){R!==null&&G.isNodeMaterial&&R.setObject(S,G),S.onBeforeRender(C,N,q,V,G,ft),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(C,N,q,V,S,ft),G.transparent===!0&&G.side===Sn&&G.forceSinglePass===!1?(G.side=Nn,G.needsUpdate=!0,C.renderBufferDirect(q,N,V,G,S,ft),G.side=Os,G.needsUpdate=!0,C.renderBufferDirect(q,N,V,G,S,ft),G.side=Sn):C.renderBufferDirect(q,N,V,G,S,ft),S.onAfterRender(C,N,q,V,G,ft)}function Wu(S){let N=0;for(const q of S)q.texture!==null&&N++;return N}function er(S,N,q){N.isScene!==!0&&(N=ge);const V=Gt.get(S),G=b.state.lights,ft=b.state.shadowsArray,At=G.state.version,pt=tt.getParameters(S,G.state,ft,N,q,b.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(pt);let zt=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;const Xt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=A.get(S.envMap||V.environment,Xt),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",se),zt=new Map,V.programs=zt,V.programVariants=new Map);let he=zt.get(Mt);if(he!==void 0){if(V.currentProgram===he&&V.lightsStateVersion===At)return qu(S,pt),he}else pt.uniforms=tt.getUniforms(S),R!==null&&S.isNodeMaterial&&R.build(S,q,pt),S.onBeforeCompile(pt,C),he=tt.acquireProgram(pt,Mt),zt.set(Mt,he),V.uniforms=pt.uniforms;const Pt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=j.uniform),qu(S,pt),V.needsLights=s1(S),V.lightsStateVersion=At,V.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Wu(b.state.lightProbeGridArray),V.currentProgram=he,V.uniformsList=null,he}function e1(S,N,q,V,G){const ft=Gt.get(S),At=ft.currentProgram.id+","+V+","+G;let pt=ft.programVariants.get(At);return pt===void 0?(pt=er(S,N,q),ft.programVariants.set(At,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=V,ft.toneMapping=G),pt}function Xu(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=Uo.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function qu(S,N){const q=Gt.get(S);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function n1(S,N,q,V,G){N.isScene!==!0&&(N=ge),Kt.resetTextureUnits();const ft=N.fog,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,pt=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:de.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,zt=A.get(V.envMap||At,Mt),Xt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,he=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!q.morphAttributes.position,ce=!!q.morphAttributes.normal,Ve=!!q.morphAttributes.color;let Ae=Yi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ae=C.toneMapping);const Ee=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gn=Ee!==void 0?Ee.length:0,Rt=Gt.get(V),wn=b.state.lights;if(Ut===!0&&(le===!0||S!==K)){const Ce=S===K&&V.id===H;j.setState(V,S,Ce)}let ve=!1,Ms=!1;V.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==wn.state.version||G.isBatchedMesh&&Rt.batching===!1||!G.isBatchedMesh&&Rt.batching===!0||G.isBatchedMesh&&Rt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Rt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Rt.instancing===!1||!G.isInstancedMesh&&Rt.instancing===!0||G.isSkinnedMesh&&Rt.skinning===!1||!G.isSkinnedMesh&&Rt.skinning===!0||G.isInstancedMesh&&Rt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Rt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Rt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Rt.instancingMorph===!1&&G.morphTexture!==null||Rt.envMap!==zt||V.fog===!0&&Rt.fog!==ft||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==j.numPlanes||Rt.numIntersection!==j.numIntersection)||Rt.vertexAlphas!==Xt||Rt.vertexTangents!==he||Rt.morphTargets!==Pt||Rt.morphNormals!==ce||Rt.morphColors!==Ve||Rt.morphTargetsCount!==gn||Rt.numLightProbeGrids!==Wu(b.state.lightProbeGridArray)?ve=!0:(Rt.outputColorSpace!==pt||Rt.toneMapping!==Ae)&&(Ms=!0):(ve=!0,Rt.__version=V.version);let _n=Rt.currentProgram;(ve===!0||Ms===!0)&&(_n=Ms===!0?e1(V,N,G,pt,Ae):er(V,N,G),R&&V.isNodeMaterial&&R.onUpdateProgram(V,_n,Rt));let Gr=!1,ns=!1,Ss=!1;const pe=_n.getUniforms(),on=Rt.uniforms;if(ut.useProgram(_n.program)&&(Gr=!0,ns=!0,Ss=!0),V.id!==H&&(H=V.id,ns=!0),Gr||K!==S){ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(U,"projectionMatrix",S.projectionMatrix),pe.setValue(U,"viewMatrix",S.matrixWorldInverse);const je=pe.map.cameraPosition;je!==void 0&&je.setValue(U,Jt.setFromMatrixPosition(S.matrixWorld)),Le.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pe.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,ns=!0,Ss=!0)}if(Rt.needsLights&&(wn.state.sunShadowMap.length>0&&pe.setValue(U,"sunShadowMap",wn.state.sunShadowMap,Kt),wn.state.directionalShadowMap.length>0&&pe.setValue(U,"directionalShadowMap",wn.state.directionalShadowMap,Kt),wn.state.spotShadowMap.length>0&&pe.setValue(U,"spotShadowMap",wn.state.spotShadowMap,Kt),wn.state.pointShadowMap.length>0&&pe.setValue(U,"pointShadowMap",wn.state.pointShadowMap,Kt)),G.isSkinnedMesh){pe.setOptional(U,G,"bindMatrix"),pe.setOptional(U,G,"bindMatrixInverse");const Ce=G.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),pe.setValue(U,"boneTexture",Ce.boneTexture,Kt))}G.isBatchedMesh&&(pe.setOptional(U,G,"batchingTexture"),pe.setValue(U,"batchingTexture",G._matricesTexture,Kt),pe.setOptional(U,G,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",G._indirectTexture,Kt),pe.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",G._colorsTexture,Kt));const oi=q.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&D.update(G,q,_n),(ns||Rt.receiveShadow!==G.receiveShadow)&&(Rt.receiveShadow=G.receiveShadow,pe.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(on.envMapIntensity.value=N.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=b3()),ns){if(pe.setValue(U,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&i1(on,Ss),ft&&V.fog===!0&&lt.refreshFogUniforms(on,ft),lt.refreshMaterialUniforms(on,V,et,Ct,b.state.transmissionRenderTarget[S.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){const Ce=E;let je=0;for(const _i of b.state.lightProbeGridArray)_i.texture!==null&&(Ce.textures[je]=_i.texture,Ce.min[je]=_i.boundingBox.min,Ce.max[je]=_i.boundingBox.max,Ce.resolution[je]=_i.resolution,Ce.intensity[je]=_i.intensity,je++);for(const _i in Ce)Ce[_i].length=je;on.probesSH.value=Ce.textures,on.probesMin.value=Ce.min,on.probesMax.value=Ce.max,on.probesResolution.value=Ce.resolution,on.probesIntensity.value=Ce.intensity}Uo.upload(U,Xu(Rt),on,Kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Uo.upload(U,Xu(Rt),on,Kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pe.setValue(U,"center",G.center),pe.setValue(U,"modelViewMatrix",G.modelViewMatrix),pe.setValue(U,"normalMatrix",G.normalMatrix),pe.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){const Ce=V.uniformsGroups;for(let je=0,_i=Ce.length;je<_i;je++){const Ku=Ce[je];_t.update(Ku,_n),_t.bind(Ku,_n)}}return _n}function i1(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function s1(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(S,N,q){const V=Gt.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Gt.get(S.texture).__webglTexture=N,Gt.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){const q=Gt.get(S);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,q=0){J=S,Y=N,B=q;let V=null,G=!1,ft=!1;if(S){const pt=Gt.get(S);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),at.copy(S.viewport),mt.copy(S.scissor),Yt=S.scissorTest,ut.viewport(at),ut.scissor(mt),ut.setScissorTest(Yt),H=-1;return}else if(pt.__webglFramebuffer===void 0)Kt.setupRenderTarget(S);else if(pt.__hasExternalTextures)Kt.rebindTextures(S,Gt.get(S.texture).__webglTexture,Gt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Xt=S.depthTexture;if(pt.__boundDepthTexture!==Xt){if(Xt!==null&&Gt.has(Xt)&&(S.width!==Xt.image.width||S.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(S)}}const Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);const zt=Gt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?V=zt[N][q]:V=zt[N],G=!0):S.samples>0&&Kt.useMultisampledRTT(S)===!1?V=Gt.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?V=zt[q]:V=zt,at.copy(S.viewport),mt.copy(S.scissor),Yt=S.scissorTest}else at.copy(ot).multiplyScalar(et).round(),mt.copy(Et).multiplyScalar(et).round(),Yt=Vt;if(q!==0&&(V=L),ut.bindFramebuffer(U.FRAMEBUFFER,V)&&ut.drawBuffers(S,V),ut.viewport(at),ut.scissor(mt),ut.setScissorTest(Yt),G){const pt=Gt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,q)}else if(ft){const pt=N;for(let Mt=0;Mt<S.textures.length;Mt++){const zt=Gt.get(S.textures[Mt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Mt,zt.__webglTexture,q,pt)}}else if(S!==null&&q!==0){const pt=Gt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,q)}H=-1};function Yu(S){const N=Gt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Le.textureFormatReadable(S.format),N.__typeReadable=Le.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,q,V,G,ft,At,pt=0){if(!(S&&S.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){const zt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Mt);try{const Xt=S.textures[pt],he=Xt.format,Pt=Xt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);const ce=Yu(Xt);if(ce.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&q>=0&&q<=S.height-G&&U.readPixels(N,q,V,G,rt.convert(he),rt.convert(Pt),ft)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(S,N,q,V,G,ft,At,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=S.width-V&&q>=0&&q<=S.height-G){const zt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Mt);const Xt=S.textures[pt],he=Xt.format,Pt=Xt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);const ce=Yu(Xt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(N,q,V,G,rt.convert(he),rt.convert(Pt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,zt);const Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await z1(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ve),U.deleteSync(Ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,q=0){const V=Math.pow(2,-q),G=Math.floor(S.image.width*V),ft=Math.floor(S.image.height*V),At=N!==null?N.x:0,pt=N!==null?N.y:0;Kt.setTexture2D(S,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,At,pt,G,ft),ut.unbindTexture()},this.copyTextureToTexture=function(S,N,q=null,V=null,G=0,ft=0){let At,pt,Mt,zt,Xt,he,Pt,ce,Ve;const Ae=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(q!==null)At=q.max.x-q.min.x,pt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Xt=q.min.y,he=q.isBox3?q.min.z:0;else{const pe=Math.pow(2,-G);At=Math.floor(S.width*pe),pt=Math.floor(S.height*pe),S.isDataArrayTexture?Mt=Ae.depth:S.isData3DTexture?Mt=Math.floor(Ae.depth*pe):Mt=1,zt=0,Xt=0,he=0}V!==null?(Pt=V.x,ce=V.y,Ve=V.z):(Pt=0,ce=0,Ve=0);const Ee=rt.convert(N.format),gn=rt.convert(N.type);let Rt;N.isData3DTexture?(Kt.setTexture3D(N,0),Rt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Kt.setTexture2DArray(N,0),Rt=U.TEXTURE_2D_ARRAY):(Kt.setTexture2D(N,0),Rt=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const wn=ut.getParameter(U.UNPACK_ROW_LENGTH),ve=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),Ms=ut.getParameter(U.UNPACK_SKIP_PIXELS),_n=ut.getParameter(U.UNPACK_SKIP_ROWS),Gr=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,he);const ns=S.isDataArrayTexture||S.isData3DTexture,Ss=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const pe=Gt.get(S),on=Gt.get(N),oi=Gt.get(pe.__renderTarget),Ce=Gt.get(on.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,oi.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let je=0;je<Mt;je++)ns&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(S).__webglTexture,G,he+je),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(N).__webglTexture,ft,Ve+je)),U.blitFramebuffer(zt,Xt,zt+At,Xt+pt,Pt,ce,Pt+At,ce+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Gt.has(S)){const pe=Gt.get(S),on=Gt.get(N);ut.bindFramebuffer(U.READ_FRAMEBUFFER,k),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let oi=0;oi<Mt;oi++)ns?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.__webglTexture,G,he+oi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,G),Ss?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,ft,Ve+oi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,ft),G!==0?U.blitFramebuffer(zt,Xt,zt+At,Xt+pt,Pt,ce,Pt+At,ce+pt,U.COLOR_BUFFER_BIT,U.NEAREST):Ss?U.copyTexSubImage3D(Rt,ft,Pt,ce,Ve+oi,zt,Xt,At,pt):U.copyTexSubImage2D(Rt,ft,Pt,ce,zt,Xt,At,pt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ss?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Rt,ft,Pt,ce,Ve,At,pt,Mt,Ee,gn,Ae.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,ft,Pt,ce,Ve,Ae.width,Ae.height,Mt,Ee,Ae.data):U.texSubImage3D(Rt,ft,Pt,ce,Ve,At,pt,Mt,Ee,gn,Ae):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,Pt,ce,At,pt,Ee,gn,Ae.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,Pt,ce,Ae.width,Ae.height,Ee,Ae.data):U.texSubImage2D(U.TEXTURE_2D,ft,Pt,ce,At,pt,Ee,gn,Ae);ut.pixelStorei(U.UNPACK_ROW_LENGTH,wn),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Ms),ut.pixelStorei(U.UNPACK_SKIP_ROWS,_n),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,Gr),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Rt),ut.unbindTexture()},this.initRenderTarget=function(S){Gt.get(S).__webglFramebuffer===void 0&&Kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Kt.setTextureCube(S,0):S.isData3DTexture?Kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Kt.setTexture2DArray(S,0):Kt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){Y=0,B=0,J=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const Pn=["p1-left","p1-right","p2-left","p2-right"],T3=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];function Ye(n,t){const e=document.createElement("canvas");e.width=n,e.height=t;const i=e.getContext("2d");return i.imageSmoothingEnabled=!1,[e,i]}function Ke(n,t=1,e=1,i=!1){const s=new Ip(n);return s.magFilter=Re,s.minFilter=Re,s.generateMipmaps=!1,s.colorSpace=Cn,(i||t!==1||e!==1)&&(s.wrapS=ks,s.wrapT=ks,s.repeat.set(t,e)),s.needsUpdate=!0,s}function P(n,t,e,i,s,a){n.fillStyle=a,n.fillRect(Math.round(t),Math.round(e),Math.round(i),Math.round(s))}function dn(n,t,e,i,s){n.fillStyle=s;const a=i*i;for(let r=-Math.ceil(i);r<=Math.ceil(i);r++)for(let o=-Math.ceil(i);o<=Math.ceil(i);o++)o*o+r*r<=a&&n.fillRect(Math.round(t+o),Math.round(e+r),1,1)}function w3(n,t,e,i,s,a){const r=Math.round(t),o=Math.round(e),c=Math.max(2,Math.round(i));P(n,r-c-1,o-1,(c+1)*2+1,3,a),P(n,r-1,o-c-1,3,(c+1)*2+1,a),P(n,r-Math.floor(c*.6)-1,o-Math.floor(c*.6)-1,Math.floor(c*1.2)+3,Math.floor(c*1.2)+3,a),P(n,r-c,o,c*2+1,1,s),P(n,r,o-c,1,c*2+1,s),P(n,r-Math.floor(c*.5),o-Math.floor(c*.5),Math.floor(c)+1,Math.floor(c)+1,s),P(n,r,o,1,1,"#ffffff")}class A3{floorTex;volcanoSkyTex;lavaTexFrames;barkTex;frondTex;fossilBoneTex;amberBoulderTex;skyBackdropTex;crateTex;lacquerTex;shojiTex;lanternTex;roofTileTex;dinoScaleTex;dinoUnderbellyTex;dinoWingTex;dinoFaceFrames;faceTex;hurtFaceTex;roarFaceTex;blinkFaceTex;wrapTex;shieldFrames;shieldTex;knuckleFlameFrames;hitBurstFrames;smearArcFrames;dustPuffFrames;dizzyStarFrames;biteSlashFrames;dinoWarningFrames;dinoWarningTex;warningTex;ownedTextures=[];constructor(){this.floorTex=this.track(this.createSandstoneCanyonFloor()),this.volcanoSkyTex=this.track(this.createVolcanoSunsetSky()),this.skyBackdropTex=this.volcanoSkyTex,this.lavaTexFrames=[0,1,2,3].map(t=>this.track(this.createLavaFrame(t))),this.barkTex=this.track(this.createPalmBarkTexture()),this.frondTex=this.track(this.createPalmFrondTexture()),this.fossilBoneTex=this.track(this.createFossilBoneTexture()),this.amberBoulderTex=this.track(this.createAmberBoulderTexture()),this.crateTex=this.amberBoulderTex,this.lacquerTex=this.barkTex,this.shojiTex=this.fossilBoneTex,this.lanternTex=this.lavaTexFrames[0],this.roofTileTex=this.frondTex,this.dinoScaleTex={raptor:this.track(this.createDinoScaleTexture("raptor")),triceratops:this.track(this.createDinoScaleTexture("triceratops")),pteranodon:this.track(this.createDinoScaleTexture("pteranodon")),trex_boss:this.track(this.createDinoScaleTexture("trex_boss"))},this.dinoUnderbellyTex={raptor:this.track(this.createDinoUnderbellyTexture("raptor")),triceratops:this.track(this.createDinoUnderbellyTexture("triceratops")),pteranodon:this.track(this.createDinoUnderbellyTexture("pteranodon")),trex_boss:this.track(this.createDinoUnderbellyTexture("trex_boss"))},this.dinoWingTex=this.track(this.createPteranodonWingTexture()),this.dinoFaceFrames={raptor:this.createDinoFaceFrameSet("raptor"),triceratops:this.createDinoFaceFrameSet("triceratops"),pteranodon:this.createDinoFaceFrameSet("pteranodon"),trex_boss:this.createDinoFaceFrameSet("trex_boss")},this.faceTex={raptor:this.dinoFaceFrames.raptor.idle0,triceratops:this.dinoFaceFrames.triceratops.idle0,pteranodon:this.dinoFaceFrames.pteranodon.idle0,trex_boss:this.dinoFaceFrames.trex_boss.idle0},this.blinkFaceTex={raptor:this.dinoFaceFrames.raptor.idle1,triceratops:this.dinoFaceFrames.triceratops.idle1,pteranodon:this.dinoFaceFrames.pteranodon.idle1,trex_boss:this.dinoFaceFrames.trex_boss.idle1},this.roarFaceTex={raptor:this.dinoFaceFrames.raptor.roar,triceratops:this.dinoFaceFrames.triceratops.roar,pteranodon:this.dinoFaceFrames.pteranodon.roar,trex_boss:this.dinoFaceFrames.trex_boss.roar},this.hurtFaceTex={raptor:this.dinoFaceFrames.raptor.hurt,triceratops:this.dinoFaceFrames.triceratops.hurt,pteranodon:this.dinoFaceFrames.pteranodon.hurt,trex_boss:this.dinoFaceFrames.trex_boss.hurt},this.wrapTex={1:this.track(this.createGauntletScaleTexture(1)),2:this.track(this.createGauntletScaleTexture(2))},this.shieldFrames={1:[0,1,2,3].map(t=>this.track(this.createShieldFrame(1,t))),2:[0,1,2,3].map(t=>this.track(this.createShieldFrame(2,t)))},this.shieldTex={1:this.shieldFrames[1][0],2:this.shieldFrames[2][0]},this.knuckleFlameFrames={1:[0,1,2,3].map(t=>this.track(this.createKnuckleFlameFrame(1,t))),2:[0,1,2,3].map(t=>this.track(this.createKnuckleFlameFrame(2,t)))},this.hitBurstFrames=[0,1,2,3,4].map(t=>this.track(this.createHitBurstFrame(t))),this.smearArcFrames=[0,1,2,3].map(t=>this.track(this.createSmearArcFrame(t))),this.dustPuffFrames=[0,1,2,3].map(t=>this.track(this.createDustPuffFrame(t))),this.dizzyStarFrames=[0,1,2,3].map(t=>this.track(this.createDizzyStarFrame(t))),this.biteSlashFrames=[0,1,2,3].map(t=>this.track(this.createBiteSlashFrame(t))),this.dinoWarningFrames=[0,1].map(t=>this.track(this.createDinoWarningFrame(t))),this.dinoWarningTex=this.dinoWarningFrames[0],this.warningTex=this.dinoWarningTex}track(t){return this.ownedTextures.push(t),t}createSandstoneCanyonFloor(){const[t,e]=Ye(64,64);P(e,0,0,64,64,"#8c5830");const i=["#9c6336","#8f5930","#a96f3f","#84512b"];for(let l=0;l<4;l++)for(let u=0;u<4;u++){const f=u*16,h=l*16,d=i[(u*3+l*5)%i.length];P(e,f,h,16,16,d),P(e,f+1,h+1,14,1,"#be844f"),P(e,f+1,h+1,1,13,"#b57b47"),P(e,f,h+15,16,1,"#4b2814"),P(e,f+15,h,1,16,"#4b2814"),P(e,f+(u*7+3)%11+2,h+(l*5+4)%10+2,2,1,"#c9935b"),P(e,f+(u*5+9)%11+2,h+(l*9+2)%10+3,1,2,"#693d1f")}P(e,0,0,64,1,"#d97706"),P(e,0,1,64,1,"#6c3c1c");const s=24,a=24,r=[[0,0,"#e5d4b0"],[1,0,"#e5d4b0"],[1,1,"#cbb68e"],[0,1,"#cbb68e"],[-1,1,"#e5d4b0"],[-1,0,"#e5d4b0"],[-1,-1,"#e5d4b0"],[0,-1,"#cbb68e"],[1,-1,"#e5d4b0"],[2,-1,"#e5d4b0"],[2,0,"#e5d4b0"],[2,1,"#cbb68e"],[2,2,"#e5d4b0"],[1,2,"#e5d4b0"],[0,2,"#cbb68e"],[-1,2,"#e5d4b0"],[-2,2,"#e5d4b0"],[-2,1,"#cbb68e"],[-2,0,"#e5d4b0"],[-2,-1,"#e5d4b0"],[-2,-2,"#cbb68e"],[-1,-2,"#e5d4b0"],[0,-2,"#e5d4b0"],[1,-2,"#e5d4b0"],[2,-2,"#cbb68e"],[3,-1,"#e5d4b0"],[3,0,"#e5d4b0"],[3,1,"#e5d4b0"],[3,2,"#cbb68e"],[2,3,"#e5d4b0"],[1,3,"#e5d4b0"],[0,3,"#cbb68e"],[-1,3,"#e5d4b0"],[-2,3,"#cbb68e"],[-3,1,"#e5d4b0"],[-3,0,"#e5d4b0"],[-3,-1,"#cbb68e"],[-3,-2,"#e5d4b0"],[-1,-3,"#e5d4b0"],[0,-3,"#e5d4b0"],[1,-3,"#e5d4b0"],[2,-3,"#e5d4b0"]];for(const[l,u]of r)P(e,s+l+1,a+u+1,1,1,"#4b2814");for(const[l,u,f]of r)P(e,s+l,a+u,1,1,f);const o=55,c=40;return P(e,o-2,c+1,4,3,"#542e16"),P(e,o-1,c+2,2,2,"#3d200e"),P(e,o-1,c-4,2,5,"#542e16"),P(e,o,c-5,1,2,"#3d200e"),P(e,o-4,c-3,2,4,"#542e16"),P(e,o-5,c-4,1,2,"#3d200e"),P(e,o+2,c-3,2,4,"#542e16"),P(e,o+4,c-4,1,2,"#3d200e"),P(e,o-3,c+4,6,1,"#bd834e"),P(e,4,51,2,1,"#3d200e"),P(e,6,52,2,1,"#3d200e"),P(e,8,53,1,2,"#3d200e"),P(e,9,55,3,1,"#3d200e"),P(e,7,54,1,2,"#542e16"),Ke(t,5,5,!0)}createVolcanoSunsetSky(){const[t,e]=Ye(240,135),i=["#140f24","#241432","#401836","#681d31","#942826","#c13c21","#e25e22","#f48c28","#fbbc3c","#fde67c"],s=14;for(let p=0;p<i.length;p++){const _=p*s;if(P(e,0,_,240,s,i[p]),p>0)for(let g=0;g<240;g+=2)P(e,g+p%2,_,1,1,i[p-1])}const a=[[18,9],[46,15],[82,7],[134,11],[176,8],[214,14],[228,6],[64,22],[198,19]];for(const[p,_]of a)P(e,p,_,1,1,"#fef08a");dn(e,74,62,22,"#f97316"),dn(e,74,62,18,"#fbbf24"),dn(e,74,62,14,"#fef08a"),dn(e,74,62,10,"#fffbeb"),P(e,44,68,58,2,"#d95322"),P(e,50,74,48,2,"#b93420");const r=158,o=42,c=[[r,o-10,9,"#451a1d"],[r-8,o-18,12,"#3b1822"],[r+6,o-17,10,"#4f1e22"],[r-19,o-24,13,"#2d1424"],[r-3,o-28,11,"#3b1822"],[r-34,o-28,11,"#261224"],[r-48,o-31,8,"#201024"],[r,o-7,7,"#dc2626"],[r-6,o-13,6,"#ea580c"],[r+5,o-13,5,"#f97316"],[r-16,o-19,5,"#b91c1c"]];for(const[p,_,g,m]of c)dn(e,p,_,g,m);P(e,r-6,o-6,12,8,"#f97316"),P(e,r-4,o-9,8,9,"#fde047"),P(e,r-2,o-12,4,8,"#ffffff");const l=[[r-14,o-16,"#fde047"],[r-20,o-11,"#f97316"],[r+13,o-15,"#fde047"],[r+19,o-9,"#f97316"],[r-10,o-22,"#fef08a"],[r+8,o-21,"#fb923c"],[r+24,o-4,"#ef4444"],[r-26,o-5,"#ef4444"]];for(const[p,_,g]of l)P(e,p,_,2,2,g);for(let p=0;p<240;p+=2){const _=p>10&&p<46?34:p>196&&p<234?36:Math.floor(20+Math.sin(p*.045)*9+Math.cos(p*.11)*5);P(e,p,135-_-20,2,_+20,"#5a1f29")}for(let p=0;p<74;p++){const _=o+p,g=Math.floor(8+p*.85+Math.sin(p*.35)*2);P(e,r-g,_,g*2,1,"#26111c"),P(e,r-g,_,3,1,"#5c1f24"),p>10&&P(e,r+Math.floor(g*.2),_,Math.floor(g*.45),1,"#1a0c15")}P(e,r-8,o,16,3,"#ef4444"),P(e,r-5,o,10,2,"#fde047");for(let p=2;p<66;p++){const _=o+p,g=Math.round(Math.sin(p*.16)*4-p*.24),m=Math.round(Math.cos(p*.14)*3+p*.32);P(e,r+g-1,_,4,1,"#dc2626"),P(e,r+g,_,2,1,p<24?"#fde047":"#f97316"),p<54&&(P(e,r+m-1,_,3,1,"#dc2626"),P(e,r+m,_,1,1,p<18?"#fef08a":"#fb923c"))}const u=36,f=66;for(let p=0;p<52;p++){const _=Math.floor(5+p*.72);P(e,u-_,f+p,_*2,1,"#311521")}P(e,u-4,f,8,2,"#f97316"),P(e,u-2,f,4,1,"#fde047");for(let p=0;p<240;p+=2){const _=Math.floor(18+Math.sin(p*.08)*5+p*13%5);P(e,p,135-_,2,_,"#190d16")}P(e,0,129,240,6,"#7c1d18"),P(e,110,131,95,3,"#ea580c"),P(e,132,132,48,2,"#fde047");const h=[[14,116,18],[28,118,14],[108,120,12],[208,116,17],[224,114,20]];for(const[p,_,g]of h){for(let E=0;E<g;E++){const w=Math.round(Math.sin(E*.14)*2);P(e,p+w,_-E,2,1,"#120811")}const m=p+Math.round(Math.sin(g*.14)*2),M=_-g,T=[[-8,-2],[-7,2],[-5,-5],[5,-5],[8,-2],[7,2]];for(const[E,w]of T)for(let b=0;b<=6;b++){const x=m+Math.round(E*b/6),y=M+Math.round(w*b/6+b*b*.08);P(e,x,y,2,1,"#120811")}}const d=[[52,34],[64,29],[104,42],[198,36]];for(const[p,_]of d)P(e,p-4,_-1,3,1,"#26111c"),P(e,p-1,_,3,1,"#26111c"),P(e,p+2,_-1,3,1,"#26111c"),P(e,p,_+1,1,1,"#26111c");return Ke(t)}createLavaFrame(t){const[e,i]=Ye(32,32);P(i,0,0,32,32,"#991b1b");const s=t*4,a=t*3;for(let o=0;o<32;o++)for(let c=0;c<32;c++){const l=Math.sin((c+s)/32*Math.PI*2)+Math.cos((o-a)/32*Math.PI*2);l>.7?P(i,c,o,1,1,"#fde047"):l>.15?P(i,c,o,1,1,"#f97316"):l>-.45?P(i,c,o,1,1,"#dc2626"):l<-1.05?P(i,c,o,1,1,"#291214"):l<-.78&&P(i,c,o,1,1,"#4f1717")}const r=[[8,9,0],[23,22,1],[22,8,2],[9,24,3]];for(const[o,c,l]of r){const u=(t+l)%4;u===0?P(i,o,c,2,2,"#f97316"):u===1?(dn(i,o,c,2.5,"#fde047"),P(i,o,c,1,1,"#ffffff")):u===2?(dn(i,o,c,3.2,"#fef08a"),dn(i,o,c,1.5,"#f97316")):(P(i,o-3,c,1,1,"#fef9c3"),P(i,o+3,c,1,1,"#fef9c3"),P(i,o,c-3,1,1,"#fde047"),P(i,o,c+3,1,1,"#fde047"))}return Ke(e,2,1,!0)}createPalmBarkTexture(){const[t,e]=Ye(16,32);P(e,0,0,16,32,"#6b3e1f");for(let i=0;i<32;i+=4){P(e,0,i,16,1,"#3b1f0d"),P(e,0,i+1,16,1,"#8c552d"),P(e,2,i+1,5,1,"#a96c3e"),P(e,0,i+2,16,1,"#6b3e1f"),P(e,10,i+2,6,1,"#522e16"),P(e,0,i+3,16,1,"#4c2913");const s=i%8===0?4:11;P(e,s,i+2,2,1,"#361a0a")}return Ke(t,1,3,!0)}createPalmFrondTexture(){const[t,e]=Ye(32,32);e.clearRect(0,0,32,32);for(let i=1;i<31;i++){const s=Math.round(Math.sin(i/31*Math.PI)*14),a=i%3===0?2:0,r=Math.max(1,s-a);for(let o=-r;o<=r;o++){const c=Math.abs(o);let l="#16a34a";c<=1?l="#86efac":c<r*.45?l=i%2===0?"#22c55e":"#16a34a":c>r-2?l="#14532d":l="#15803d",P(e,16+o,i,1,1,l)}i%4===0&&s>5&&(e.clearRect(16-s,i,2,1),e.clearRect(16+s-1,i,2,1))}return P(e,15,29,2,3,"#14532d"),Ke(t)}createFossilBoneTexture(){const[t,e]=Ye(32,32);P(e,0,0,32,32,"#dfd4b8"),P(e,0,0,4,32,"#9e8d6e"),P(e,4,0,4,32,"#c5b798"),P(e,8,0,8,32,"#efe7d2"),P(e,16,0,6,32,"#dfd4b8"),P(e,22,0,5,32,"#bfaE8c"),P(e,27,0,5,32,"#8b7a5d");for(let i=0;i<32;i+=4)P(e,10+i%5,i,1,3,"#fffaf0"),P(e,19-i%4,i+1,1,2,"#a79675");return P(e,6,7,7,1,"#5c4e38"),P(e,12,8,3,1,"#5c4e38"),P(e,18,20,8,1,"#5c4e38"),P(e,16,21,3,1,"#5c4e38"),P(e,3,14,2,2,"#9a6539"),P(e,24,5,2,2,"#9a6539"),Ke(t,1,2,!0)}createAmberBoulderTexture(){const[t,e]=Ye(32,32);P(e,0,0,32,32,"#78350f"),P(e,2,2,28,28,"#b45309"),P(e,4,4,24,24,"#d97706"),P(e,6,6,20,20,"#f59e0b"),P(e,8,8,16,16,"#fbbf24"),P(e,10,10,12,12,"#fde68a");for(let i=2;i<10;i++)P(e,i,3,1,1,"#fcd34d"),P(e,3,i,1,1,"#fcd34d"),P(e,31-i,28,1,1,"#5c260a"),P(e,28,31-i,1,1,"#5c260a");return P(e,13,15,4,3,"#291002"),P(e,17,16,5,2,"#3d1904"),P(e,19,17,4,1,"#542306"),P(e,11,14,2,2,"#1f0b01"),P(e,8,13,3,1,"#291002"),P(e,14,11,5,2,"#92400e"),P(e,16,12,5,2,"#b45309"),P(e,15,11,3,1,"#fef3c7"),P(e,12,18,1,3,"#291002"),P(e,11,20,1,2,"#291002"),P(e,15,18,1,4,"#291002"),P(e,16,21,2,1,"#291002"),P(e,18,18,1,3,"#291002"),P(e,19,20,2,2,"#291002"),P(e,6,22,4,1,"#365314"),P(e,7,21,3,1,"#4d7c0f"),P(e,8,20,2,1,"#4d7c0f"),P(e,5,5,5,2,"#fffbeb"),P(e,5,7,2,4,"#fef3c7"),P(e,23,22,3,2,"#fef08a"),P(e,1,1,2,2,"#451a03"),P(e,29,1,2,2,"#451a03"),P(e,1,29,2,2,"#451a03"),P(e,29,29,2,2,"#451a03"),Ke(t)}createDinoScaleTexture(t){const[e,i]=Ye(32,32);if(t==="raptor"){P(i,0,0,32,32,"#15803d");for(let s=0;s<32;s+=4)for(let a=0;a<32;a+=4){const r=s%8===0?0:2;P(i,(a+r)%32,s,3,3,"#16a34a"),P(i,(a+r)%32,s,2,1,"#4ade80"),P(i,(a+r+3)%32,s+3,1,1,"#0d4a26")}for(let s=0;s<32;s++){const a=(s+4)%32;P(i,s,a%16,2,2,"#f59e0b"),s%8<3&&P(i,s,(s+16)%32,2,3,"#0b3b1e")}P(i,0,0,32,3,"#d97706"),P(i,0,1,32,1,"#fde047")}else if(t==="triceratops"){P(i,0,0,32,32,"#9a3412");for(let s=0;s<32;s+=8)for(let a=0;a<32;a+=8){const r=s%16===0?0:4,o=(a+r)%32;P(i,o,s,7,7,"#b45309"),P(i,o+1,s+1,5,5,"#c2410c"),P(i,o+1,s+1,4,1,"#ea580c"),P(i,o+6,s,1,7,"#5c190a"),P(i,o,s+6,7,1,"#5c190a"),P(i,o+3,s+3,2,2,"#fbbf24")}P(i,0,12,32,4,"#7f1d1d"),P(i,0,13,32,2,"#b91c1c")}else if(t==="pteranodon"){P(i,0,0,32,32,"#0f766e");for(let s=0;s<32;s+=4)for(let a=0;a<32;a+=4){const r=s%8===0?0:2;P(i,(a+r)%32,s,3,3,"#0d9488"),P(i,(a+r)%32,s,2,1,"#2dd4bf"),P(i,(a+r+2)%32,s+2,1,1,"#115e59")}for(let s=4;s<12;s++)P(i,0,s,32,1,s<7?"#dc2626":"#ef4444");P(i,0,12,32,1,"#fbbf24")}else{P(i,0,0,32,32,"#4c0f15");for(let s=0;s<32;s+=2)for(let a=0;a<32;a+=2){const r=(a*7+s*13)%11;r<3?P(i,a,s,2,2,"#7f1d1d"):r<6?P(i,a,s,2,2,"#991b1b"):r===8?P(i,a,s,2,1,"#dc2626"):r===10&&P(i,a,s,2,2,"#2a080c")}for(let s=0;s<32;s++)(s+6)%32%10<3&&P(i,s,s*2%32,3,4,"#1c0a0d"),(s+3)%16===0&&(P(i,s,(s+9)%28,2,2,"#f97316"),P(i,s,(s+9)%28,1,1,"#fde047"));P(i,0,0,32,2,"#1c1917"),P(i,0,2,32,2,"#f59e0b")}return Ke(e)}createDinoUnderbellyTexture(t){const[e,i]=Ye(16,16),s={raptor:["#d9f99d","#bef264","#65a30d"],triceratops:["#fde68a","#f59e0b","#92400e"],pteranodon:["#fef3c7","#fcd34d","#b45309"],trex_boss:["#fde68a","#f59e0b","#9a3412"]},[a,r,o]=s[t];P(i,0,0,16,16,r);for(let c=0;c<16;c+=4)P(i,0,c,16,1,a),P(i,0,c+3,16,1,o);return Ke(e)}createPteranodonWingTexture(){const[t,e]=Ye(32,32);P(e,0,0,32,32,"#0d9488"),P(e,0,0,32,4,"#dc2626"),P(e,0,4,32,2,"#f97316"),P(e,0,6,32,2,"#fbbf24");for(let i=0;i<32;i++)P(e,i,Math.floor(i*.45)+6,1,2,"#115e59"),P(e,i,Math.floor(i*.78)+8,1,1,"#134e4a"),i%4===0&&P(e,i,10+i%16,2,1,"#2dd4bf");return P(e,0,29,32,3,"#134e4a"),Ke(t)}createDinoFaceFrameSet(t){return{idle0:this.track(this.createDinoFaceFrame(t,"idle0")),idle1:this.track(this.createDinoFaceFrame(t,"idle1")),roar:this.track(this.createDinoFaceFrame(t,"roar")),hurt:this.track(this.createDinoFaceFrame(t,"hurt"))}}createDinoFaceFrame(t,e){const[i,s]=Ye(16,16),r={raptor:{skin:"#16a34a",dark:"#063318",brow:"#fbbf24",iris:"#fde047",glow:"#ffffff"},triceratops:{skin:"#b45309",dark:"#4a1806",brow:"#ef4444",iris:"#fde047",glow:"#ffffff"},pteranodon:{skin:"#0d9488",dark:"#0f3f3c",brow:"#ef4444",iris:"#fef08a",glow:"#ffffff"},trex_boss:{skin:"#7f1d1d",dark:"#1a0407",brow:"#fbbf24",iris:"#fde047",glow:"#ffffff"}}[t];if(P(s,0,0,16,16,r.dark),P(s,1,1,14,14,r.skin),P(s,0,0,16,3,r.dark),P(s,1,1,14,2,r.brow),e==="hurt"){P(s,1,3,14,11,"#2a0505");for(let o=0;o<8;o++)P(s,4+o,4+o,2,2,"#fde047"),P(s,11-o,4+o,2,2,"#fde047");P(s,7,7,2,2,"#ffffff")}else e==="idle1"?(P(s,1,3,14,9,r.dark),P(s,2,4,12,5,r.skin),P(s,3,9,10,2,r.iris),P(s,7,9,2,2,"#09090b")):e==="roar"?(P(s,1,3,14,11,"#09090b"),P(s,2,4,12,9,"#f97316"),P(s,3,5,10,7,r.iris),P(s,4,6,8,5,r.glow),P(s,7,4,2,9,"#09090b"),P(s,4,5,2,2,"#ffffff"),P(s,1,3,6,2,r.brow),P(s,9,3,6,2,r.brow)):(P(s,1,3,14,10,"#09090b"),P(s,2,4,12,8,r.iris),P(s,3,5,10,6,r.glow),P(s,7,4,2,8,"#09090b"),P(s,4,5,2,2,"#ffffff"),P(s,1,3,14,1,r.dark));return Ke(i)}createGauntletScaleTexture(t){const[e,i]=Ye(32,32),s=t===1,a=s?"#0284c7":"#b91c1c",r=s?"#0ea5e9":"#dc2626",o=s?"#38bdf8":"#f97316",c=s?"#0c4a6e":"#7f1d1d",l=s?"#fbbf24":"#f59e0b",u="#fef08a";P(i,0,0,32,32,a);for(let f=0;f<24;f++)for(let h=0;h<32;h++){const d=(h+f)%8;d===0?P(i,h,f,1,1,c):d<=2?P(i,h,f,1,1,o):d<=5&&P(i,h,f,1,1,r)}P(i,6,3,20,3,o),P(i,0,24,32,2,c),P(i,0,26,32,4,l),P(i,0,26,32,1,u),P(i,0,30,32,2,c);for(let f=4;f<28;f+=8)P(i,f,27,2,2,"#fffbeb");return Ke(e)}createShieldFrame(t,e){const[i,s]=Ye(32,32);s.clearRect(0,0,32,32);const a=t===1,r=a?"#38bdf8":"#fb7185",o=a?"#0284c7":"#e11d48",c=a?"#fef08a":"#fde047";s.globalAlpha=.24+e%2*.08,dn(s,16,16,13,r),s.globalAlpha=1;for(let f=0;f<32;f++){const h=f/32*Math.PI*2+e*.2,d=Math.round(16+Math.cos(h)*13),p=Math.round(16+Math.sin(h)*13);P(s,d,p,2,2,f%4===e%4?"#ffffff":r);const _=Math.round(16+Math.cos(h)*9),g=Math.round(16+Math.sin(h)*9);f%2===0&&P(s,_,g,1,1,c)}const l=e%2===0?c:"#ffffff";P(s,14,10,4,12,o),P(s,15,11,2,10,l),P(s,10,14,12,4,o),P(s,11,15,10,2,l),P(s,11,11,2,2,c),P(s,19,11,2,2,c),P(s,11,19,2,2,c),P(s,19,19,2,2,c);const u=[e*1.57,e*1.57+2.1,e*1.57+4.2];for(const f of u)for(let h=8;h<=14;h+=2){const d=(h+e)%3-1,p=Math.round(16+Math.cos(f)*h+d),_=Math.round(16+Math.sin(f)*h-d);P(s,p,_,1,1,"#ffffff")}return Ke(i)}createKnuckleFlameFrame(t,e){const[i,s]=Ye(32,32);s.clearRect(0,0,32,32);const a=t===1,r=a?"#0284c7":"#dc2626",o=a?"#38bdf8":"#f97316",c=a?"#bae6fd":"#fde047";for(let l=0;l<8;l++){const u=l/8*Math.PI*2+e*.42,f=10+(l+e)%3*2;for(let h=4;h<=f;h++){const d=Math.round(16+Math.cos(u)*h),p=Math.round(16+Math.sin(u)*h),_=h<8?3:h<11?2:1,g=h<7?"#ffffff":h<10?c:h<12?o:r;P(s,d-Math.floor(_/2),p-Math.floor(_/2),_,_,g)}}return dn(s,16,16,5+e%2,c),dn(s,16,16,3,"#ffffff"),Ke(i)}createHitBurstFrame(t){const[e,i]=Ye(32,32);i.clearRect(0,0,32,32);const s=16,a=16;if(t===0)dn(i,s,a,5,"#fef08a"),dn(i,s,a,3.5,"#ffffff"),P(i,s-10,a,21,1,"#ffffff"),P(i,s,a-10,1,21,"#ffffff"),P(i,s-6,a-1,13,3,"#fef9c3"),P(i,s-1,a-6,3,13,"#fef9c3");else if(t===1){for(let r=0;r<8;r++){const o=r/8*Math.PI*2+.15,c=r%2===0?14:10;for(let l=3;l<=c;l++){const u=Math.round(s+Math.cos(o)*l),f=Math.round(a+Math.sin(o)*l),h=l<7?3:l<11?2:1;if(l===c)P(i,u,f,1,1,"#78350f");else{const d=l<6?"#ffffff":l<10?"#fef08a":"#fdba74";P(i,u-Math.floor(h/2),f-Math.floor(h/2),h,h,d)}}}dn(i,s,a,4.5,"#ffffff")}else if(t===2){for(let r=0;r<10;r++){const o=r/10*Math.PI*2+.3,c=r%2===0?15:11;for(let l=5;l<=c;l++){const u=Math.round(s+Math.cos(o)*l),f=Math.round(a+Math.sin(o)*l),h=l<9?2:1,d=l<8?"#ffffff":l<12?"#fde047":"#fb923c";P(i,u-Math.floor(h/2),f-Math.floor(h/2),h,h,d)}}for(let r=0;r<16;r++){const o=r/16*Math.PI*2;P(i,Math.round(s+Math.cos(o)*5),Math.round(a+Math.sin(o)*5),1,1,"#ffffff")}P(i,3,4,2,2,"#ffffff"),P(i,27,5,2,2,"#fde047"),P(i,4,26,2,2,"#fde047"),P(i,26,26,2,2,"#ffffff")}else if(t===3){for(let r=0;r<20;r++){if(r%3===1)continue;const o=r/20*Math.PI*2,c=r%2===0?12:9,l=Math.round(s+Math.cos(o)*c),u=Math.round(a+Math.sin(o)*c);P(i,l,u,2,2,r%2===0?"#fef08a":"#fb923c")}for(let r=0;r<6;r++){const o=r/6*Math.PI*2+.4;P(i,Math.round(s+Math.cos(o)*14),Math.round(a+Math.sin(o)*14),2,2,"#ffffff")}}else{const r=[[5,6,2,"#ffffff"],[25,7,2,"#fef08a"],[15,3,2,"#fdba74"],[28,17,2,"#ffffff"],[4,18,2,"#fef08a"],[10,27,2,"#ffffff"],[23,25,2,"#fdba74"],[16,28,1,"#fef08a"]];for(const[o,c,l,u]of r)P(i,o,c,l,l,u)}return Ke(e)}createSmearArcFrame(t){const[e,i]=Ye(48,48);i.clearRect(0,0,48,48);const s=24,a=24,o=[{startA:-1.15,endA:.35,innerR:13,outerR:20,step:.04,broken:!1},{startA:-1.55,endA:1.05,innerR:11,outerR:22,step:.03,broken:!1},{startA:-1.35,endA:1.55,innerR:14,outerR:22,step:.04,broken:!1},{startA:-.75,endA:1.75,innerR:16,outerR:21,step:.09,broken:!0}][t];for(let c=o.startA;c<=o.endA;c+=o.step){const l=(c-o.startA)/Math.max(.01,o.endA-o.startA);if(o.broken&&Math.floor(l*14)%2===1)continue;const u=Math.sin(Math.pow(l,.75)*Math.PI),f=Math.max(1,(o.outerR-o.innerR)*u),h=o.outerR-f*.45;for(let d=-f*.5;d<=f*.5;d+=1){const p=h+d,_=Math.round(s+Math.cos(c)*p),g=Math.round(a+Math.sin(c)*p),M=d>f*.15||l>.78?"#ffffff":d>-f*.15?"#f1f5f9":"#cbd5e1";P(i,_,g,2,2,M)}if(l<.65&&Math.round(c*12)%3===0){const d=o.innerR-2-t%2,p=Math.round(s+Math.cos(c)*d),_=Math.round(a+Math.sin(c)*d);P(i,p,_,2,1,"#e2e8f0")}}if(t===1||t===2){const c=Math.round(s+Math.cos(o.endA)*(o.outerR-1)),l=Math.round(a+Math.sin(o.endA)*(o.outerR-1));P(i,c-2,l,5,1,"#ffffff"),P(i,c,l-2,1,5,"#ffffff")}return Ke(e)}createDustPuffFrame(t){const[e,i]=Ye(32,32);i.clearRect(0,0,32,32);const s=(a,r,o)=>{dn(i,a,r+1,o,"#8f6339"),dn(i,a,r,o,"#d6b485"),dn(i,a-1,r-1,Math.max(1,o-1.5),"#f5e6c8")};return t===0?(s(16,19,5),s(12,21,3.5),s(20,21,3.5)):t===1?(s(11,17,5.5),s(21,17,5.5),s(16,13,5),s(16,21,4.5),P(i,6,23,2,2,"#a9794c"),P(i,25,22,2,2,"#a9794c")):t===2?(s(8,16,4.5),s(24,15,4.5),s(15,10,4),s(20,22,3.5),s(10,22,3.5),i.clearRect(14,15,5,4)):(s(6,14,2.5),s(25,13,2.5),s(15,8,2),s(22,23,2),s(9,23,2),P(i,17,19,2,1,"#e7cfa5")),Ke(e)}createDizzyStarFrame(t){const[e,i]=Ye(32,32);i.clearRect(0,0,32,32);for(let s=0;s<16;s++){const a=s/16*Math.PI*2+t*.4,r=Math.round(16+Math.cos(a)*11),o=Math.round(16+Math.sin(a)*5);s%2===0&&P(i,r,o,1,1,"#fde047")}for(let s=0;s<3;s++){const a=s/3*Math.PI*2+t*(Math.PI/2),r=16+Math.cos(a)*11,o=16+Math.sin(a)*5.5,c=Math.sin(a)>0?4:3,l=(s+t)%2===0?"#fef08a":"#facc15";w3(i,r,o,c,l,"#451a03")}return Ke(e)}createBiteSlashFrame(t){const[e,i]=Ye(48,48);i.clearRect(0,0,48,48);const s=[-10,0,10],a=[.45,1,1,.85][t];for(let r=0;r<s.length;r++){const o=s[r],c=Math.floor(32*a);for(let l=0;l<c;l++){if(t===3&&(l+r)%3===0)continue;const u=l/32,f=Math.round(8+l+Math.sin(u*Math.PI)*4+o*.45),h=Math.round(10+l*.9-Math.sin(u*Math.PI)*5-o*.55),d=Math.sin(u*Math.PI),p=t===1?Math.max(1,Math.round(d*4)):Math.max(1,Math.round(d*3));(t===2||t===3)&&P(i,f-1,h-1,p+1,p+1,"#fecdd3"),P(i,f,h,p,p,t<=1?"#ffffff":"#fff1f2")}}return t===1&&(P(i,18,6,3,5,"#ffffff"),P(i,27,6,3,5,"#ffffff"),P(i,18,37,3,5,"#ffffff"),P(i,27,37,3,5,"#ffffff")),Ke(e)}createDinoWarningFrame(t){const[e,i]=Ye(24,24);i.clearRect(0,0,24,24);const s=t===1,a=s?"#fef08a":"#dc2626",r=s?"#ef4444":"#fef08a",o=s?"#ffffff":"#b91c1c";for(let c=1;c<=22;c++){const l=Math.abs(c-11.5),u=Math.max(1,Math.round(11-l));P(i,12-u,c,u*2,1,"#111827"),u>1&&P(i,12-u+1,c,(u-1)*2,1,a),u>3&&P(i,12-u+3,c,(u-3)*2,1,r)}return P(i,8,5,2,2,"#ffffff"),P(i,14,5,2,2,"#ffffff"),P(i,10,6,4,8,o),P(i,11,6,2,6,s?"#fef9c3":"#7f1d1d"),P(i,10,16,4,3,o),Ke(e)}dispose(){for(const t of this.ownedTextures)t.dispose();this.ownedTextures.length=0}}const Oo=.62;function R3(n,t,e){const i=document.createElement("canvas");i.width=96,i.height=28;const s=i.getContext("2d");s.imageSmoothingEnabled=!1,s.fillStyle="#0f172a",s.fillRect(0,0,96,28),s.fillStyle=t,s.fillRect(2,2,92,24),s.fillStyle="#fef08a",s.fillRect(2,2,92,2),s.fillStyle=e,s.font="bold 14px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(n,48,15);const a=new Ip(i);a.magFilter=Re,a.minFilter=Re,a.generateMipmaps=!1,a.colorSpace=Cn;const r=new Ta({map:a,transparent:!0,depthTest:!1}),o=new Ar(r);return o.scale.set(.39,.118,1),o}function X(n,t,e,i,s=0,a=0,r=0,o=!0){const c=new Lt(new ee(n,t,e),i);return c.position.set(s,a,r),c.castShadow=o,c.receiveShadow=!0,c}function fn(n,t){return n.push({mat:t,baseHex:t.emissive.getHex(),baseIntensity:t.emissiveIntensity}),t}function Mo(n,t){const e=n.startsWith("p1")?1:2,i=n.endsWith("left"),s=i?1:-1,a=new qt,r=new qt;r.scale.setScalar(Oo),a.add(r);const o=new ie({map:t.wrapTex[e],roughness:.52,metalness:.16}),c=new ie({color:e===1?805486:4524554,roughness:.78}),l=new ie({color:e===1?16498468:16096779,roughness:.28,metalness:.6,emissive:e===1?165063:12131356,emissiveIntensity:.34}),u=new ie({color:16710119,roughness:.38,metalness:.08}),f=new ie({color:e===1?3718648:15680580,roughness:.42,metalness:.25,emissive:e===1?223649:8330525,emissiveIntensity:.2}),h=X(.34,.34,.44,o,0,-.06,.28);r.add(h);const d=X(.42,.4,.12,l,0,-.04,.08);r.add(d);for(let H=-1;H<=1;H++){const K=X(.065,.11,.065,u,H*.13,.19,.08,!1);K.rotation.x=.25,r.add(K)}const p=X(.48,.42,.32,o,0,.02,-.12);r.add(p);const _=X(.4,.32,.08,c,0,0,-.29,!1);r.add(_);const g=X(.5,.14,.16,l,0,.19,-.22);r.add(g);for(let H=0;H<4;H++){const K=-.15+H*.1,at=X(.06,.1,.1,u,K,.22,-.31,!1);at.rotation.x=-.35,r.add(at)}const m=[],M=[],T=[];for(let H=0;H<4;H++){const K=-.15+H*.1,at=H===1||H===2?1.05:.94,mt=new qt;mt.position.set(K,.21,-.19);const Yt=X(.095,.19*at,.12,f,0,.095*at,0),$=X(.105,.045,.135,l,0,.165*at,0,!1);mt.add(Yt,$);const ct=new qt;ct.position.set(0,.185*at,0);const St=X(.09,.16*at,.11,o,0,.08*at,0),Ct=X(.07,.06,.095,u,0,.165*at,-.02,!1);ct.add(St,Ct),mt.add(ct),r.add(mt),m.push(Yt),M.push(mt),T.push(ct)}const E=new qt;E.position.set(.24*s,.02,-.15);const w=X(.12,.15,.14,f,.03*s,.05,-.02);E.add(w);const b=new qt;b.position.set(.05*s,.12,-.03);const x=X(.1,.13,.12,o,0,.06,-.02),y=X(.07,.06,.085,u,0,.14,-.02,!1);b.add(x,y),E.add(b),r.add(E);const I=t.shieldFrames[e],C=new ln({map:I[0],transparent:!0,opacity:0,side:Sn,depthWrite:!1}),F=new Lt(new hn(1.45,1.45),C);F.position.set(0,.1,-.46),F.visible=!1,r.add(F);const R=new ln({color:e===1?3718648:16347926,transparent:!0,opacity:0,depthWrite:!1}),L=new Lt(new ee(.66,.62,.66),R);L.position.set(0,.05,-.22),L.visible=!1,r.add(L);const k=t.knuckleFlameFrames[e],O=new Ta({map:k[0],transparent:!0,opacity:0,depthWrite:!1}),Y=new Ar(O);Y.position.set(0,.1,-.36),Y.scale.set(1.05,1.05,1),Y.visible=!1,r.add(Y);const J=R3(`${e===1?"P1":"P2"} ${i?"L":"R"}`,e===1?"#0284c7":"#dc2626","#fef9c3");return J.position.set(0,-.29,.02),a.add(J),{slotId:n,playerId:e,root:a,fistPivot:r,fingers:m,thumb:w,fingerBases:M,fingerTips:T,thumbBase:E,thumbTip:b,shieldMesh:F,shieldFrames:I,auraMesh:L,auraMat:R,flameSprite:Y,flameFrames:k,badgeSprite:J,animClock:0}}function C3(n,t,e){if(n.root.visible=t.detected,!t.detected)return;n.animClock+=e;const i=Math.min(1,e*25);n.root.position.x+=(t.worldX-n.root.position.x)*i,n.root.position.y+=(t.worldY-n.root.position.y)*i,n.root.position.z+=(t.worldZ-n.root.position.z)*i;const a=t.side==="left"?1:-1,r=t.punchTimer>0,o=Math.max(0,Math.min(1,(t.curlRatio-1.22)/.52)),c=r?0:t.isBlocking?Math.max(.85,o):o,l=1-c;for(let w=0;w<n.fingerBases.length;w++){const b=n.fingerBases[w],x=n.fingerTips[w],y=(1.5-w)*.13*c,I=-l*1.48,C=-l*1.38;b.rotation.x+=(I-b.rotation.x)*Math.min(1,e*22),b.rotation.z+=(y-b.rotation.z)*Math.min(1,e*22),x.rotation.x+=(C-x.rotation.x)*Math.min(1,e*24)}const u=a*(-.52+l*.85),f=-l*.95;n.thumbBase.rotation.z+=(u-n.thumbBase.rotation.z)*Math.min(1,e*22),n.thumbBase.rotation.x+=(f-n.thumbBase.rotation.x)*Math.min(1,e*22),n.thumbTip.rotation.x+=(-l*.78-n.thumbTip.rotation.x)*Math.min(1,e*22);let h=t.isBlocking?-.22:.14,d=a*.26+(.5-t.x)*.25,p=a*.12-t.vx*.1,_=t.isBlocking?1.1:1,g=t.isBlocking?1.1:1,m=t.isBlocking?.94:1;if(r){const w=Math.min(1,t.punchTimer/.24);t.punchType==="uppercut"?(h=-.82,_=.96+w*.1,g=1.14+w*.22,m=1.08+w*.12):t.punchType==="hook"?(d=a*.82,p=a*.65,_=1.14+w*.2,g=1.05,m=1.12+w*.15):t.punchType==="coop_smash"?(h=-.1,_=1.2+w*.2,g=1.2+w*.2,m=1.26+w*.24):(h=.02,_=1.04+w*.08,g=1.04+w*.08,m=1.16+w*.24)}const M=Math.min(1,e*20);n.fistPivot.rotation.x+=(h-n.fistPivot.rotation.x)*M,n.fistPivot.rotation.y+=(d-n.fistPivot.rotation.y)*M,n.fistPivot.rotation.z+=(p-n.fistPivot.rotation.z)*M;const T=Math.min(1,e*22);n.fistPivot.scale.x+=(Oo*_-n.fistPivot.scale.x)*T,n.fistPivot.scale.y+=(Oo*g-n.fistPivot.scale.y)*T,n.fistPivot.scale.z+=(Oo*m-n.fistPivot.scale.z)*T;const E=n.shieldMesh.material;if(n.shieldMesh.visible=t.isBlocking,t.isBlocking){const w=Math.floor(n.animClock*10)%n.shieldFrames.length,b=n.shieldFrames[w];E.map!==b&&(E.map=b,E.needsUpdate=!0),E.opacity=.78+Math.sin(n.animClock*18)*.12;const x=1+Math.sin(n.animClock*14)*.05;n.shieldMesh.scale.set(x,x,1),n.shieldMesh.rotation.z+=e*1.15*a}if(n.auraMesh.visible=r,n.flameSprite.visible=r,r){const w=t.punchType==="coop_smash",b=t.punchType==="uppercut",x=w?16707722:b?16096779:n.playerId===1?3718648:16478597;n.auraMat.color.setHex(x),n.auraMat.opacity=Math.min(.36,t.punchTimer*1.7),n.auraMesh.scale.setScalar(1+(.28-Math.min(.28,t.punchTimer))*.9);const y=Math.floor(n.animClock*12)%n.flameFrames.length,I=n.flameSprite.material,C=n.flameFrames[y];I.map!==C&&(I.map=C,I.needsUpdate=!0),I.color.setHex(w?16707722:16777215),I.opacity=Math.min(.85,t.punchTimer*3.4);const F=(w?1.45:b?1.2:1.02)+Math.sin(n.animClock*32)*.1;n.flameSprite.scale.set(F,F,1)}}function So(n,t,e,i,s,a,r,o,c,l){for(let f=0;f<e;f++){const h=a+f*r;n.add(X(o,c,l,t,-i,s,h,!1)),n.add(X(o,c,l,t,i,s,h,!1))}const u=a+e*r;n.add(X(o,c*1.05,l,t,-i*.45,s,u,!1)),n.add(X(o,c*1.05,l,t,i*.45,s,u,!1))}function yo(n,t,e,i,s,a,r,o=i+.02){const c=new ee(.08,a,a),l=new Lt(c,t);l.position.set(-e,i,s),l.rotation.y=.24,n.add(l);const u=new Lt(c,t);u.position.set(e,i,s),u.rotation.y=-.24,n.add(u);const f=new ee(a*.96,a*.92,.06),h=new Lt(f,t);h.position.set(-e*.66,o,r),h.rotation.y=-.18,n.add(h);const d=new Lt(f,t);return d.position.set(e*.66,o,r),d.rotation.y=.18,n.add(d),l}function P3(n,t){const e=n.archetype,i=new qt,s=new qt;i.add(s);const a=[],r=[];let o=null,c=null;const l=t.dinoFaceFrames[e],u=fn(a,new ie({map:l.idle0,roughness:.35,emissive:e==="trex_boss"?16096779:6045696,emissiveIntensity:e==="trex_boss"?.85:.42})),f=fn(a,new ie({map:t.dinoScaleTex[e],roughness:.72})),h=fn(a,new ie({map:t.dinoUnderbellyTex[e],roughness:.78})),d=fn(a,new ie({color:16777215,roughness:.32,metalness:.06,emissive:3879193,emissiveIntensity:.32})),p=fn(a,new ie({color:8330525,roughness:.6,emissive:3868423,emissiveIntensity:.25})),_=fn(a,new ie({color:16007006,roughness:.5})),g=fn(a,new ie({color:e==="trex_boss"?16096779:e==="triceratops"?16707722:e==="pteranodon"?14427686:16710083,roughness:.42,emissive:0,emissiveIntensity:0})),m=new qt,M=new qt,T=new qt,E=new qt,w=new qt,b=new qt,x=new qt,y=new qt;let I=null,C=null,F=null,R=null;const L=[];let k,O=1.05,Y=.2,B=-.35,J=2.68,H=2.34,K=3.2;if(e==="raptor"){const Dt=fn(a,new ie({color:16096779,roughness:.55})),ot=fn(a,new ie({color:15357964,roughness:.58}));O=1.04,Y=.26,B=-.44,J=2.52,H=2.18,K=3.05,m.position.set(0,O,-.04),m.rotation.x=Y,s.add(m),m.add(X(.58,.48,.96,f,0,.08,.04)),m.add(X(.48,.16,.84,h,0,-.14,.06,!1)),m.add(X(.18,.1,.86,Dt,0,.34,.02,!1));for(let Ut=0;Ut<3;Ut++){const le=X(.1,.14,.16,ot,0,.39,-.26+Ut*.26,!1);le.rotation.x=-.35,m.add(le)}M.position.set(0,.22,.44),M.rotation.x=B,m.add(M),M.add(X(.32,.52,.34,f,0,.2,.08)),M.add(X(.24,.42,.14,h,0,.18,.22,!1)),T.position.set(0,.44,.16),M.add(T),k=X(.46,.36,.46,f,0,.08,.08),T.add(k),T.add(X(.34,.24,.46,f,0,.02,.44)),T.add(X(.16,.07,.44,Dt,0,.15,.4,!1));for(let Ut=0;Ut<3;Ut++){const le=X(.1,.12,.38-Ut*.06,Ut===1?Dt:ot,0,.24-Ut*.06,-.22-Ut*.05,!1);le.rotation.x=.28+Ut*.14,T.add(le)}T.add(X(.52,.08,.28,Dt,0,.24,.22,!1)),yo(T,u,.24,.14,.2,.19,.34,.17),T.add(X(.28,.06,.38,p,0,-.09,.4,!1)),So(T,d,3,.13,-.11,.28,.13,.05,.09,.05),E.position.set(0,-.06,.12),T.add(E),E.add(X(.3,.14,.54,f,0,-.06,.28)),E.add(X(.24,.06,.48,h,0,-.12,.28,!1)),E.add(X(.16,.05,.34,_,0,.01,.26,!1)),So(E,d,3,.11,.03,.18,.12,.045,.075,.045),w.position.set(-.33,.04,.34),w.add(X(.14,.32,.16,f,0,-.14,.06)),w.add(X(.13,.12,.24,f,0,-.28,.2)),w.add(X(.05,.16,.06,d,-.04,-.34,.32,!1)),w.add(X(.05,.18,.06,d,.04,-.35,.34,!1)),m.add(w),b.position.set(.33,.04,.34),b.add(X(.14,.32,.16,f,0,-.14,.06)),b.add(X(.13,.12,.24,f,0,-.28,.2)),b.add(X(.055,.18,.065,g,-.04,-.35,.34,!1)),b.add(X(.055,.2,.065,g,.04,-.36,.36,!1)),m.add(b);const Et=new qt;Et.position.set(0,.12,-.44),Et.add(X(.36,.32,.56,f,0,0,-.26)),Et.add(X(.14,.08,.5,Dt,0,.17,-.26,!1)),m.add(Et);const Vt=new qt;Vt.position.set(0,.02,-.52),Vt.add(X(.24,.22,.58,f,0,0,-.28)),Vt.add(X(.1,.07,.52,Dt,0,.12,-.28,!1)),Et.add(Vt);const bt=new qt;bt.position.set(0,.01,-.54),bt.add(X(.14,.14,.54,f,0,0,-.24)),bt.add(X(.36,.08,.42,ot,0,.02,-.46,!1)),bt.add(X(.24,.09,.3,Dt,0,.03,-.54,!1)),Vt.add(bt),L.push(Et,Vt,bt);const Zt=(Ut,le)=>{Ut.position.set(le*.32,1,-.04);const re=X(.24,.52,.36,f,0,-.22,.04);re.rotation.x=-.28,Ut.add(re);const Jt=new qt;Jt.position.set(0,-.46,-.04);const oe=X(.16,.52,.18,f,0,-.24,.04);oe.rotation.x=.2,Jt.add(oe),Jt.add(X(.24,.1,.36,f,0,-.5,.16)),Jt.add(X(.06,.07,.12,d,-.08,-.51,.36,!1)),Jt.add(X(.06,.07,.12,d,.08,-.51,.36,!1));const ge=X(.06,.18,.08,d,-le*.11,-.41,.32,!1);ge.rotation.x=-.45;const ye=X(.055,.14,.07,d,-le*.11,-.35,.4,!1);return ye.rotation.x=.65,Jt.add(ge,ye),Ut.add(Jt),Jt};F=Zt(x,-1),R=Zt(y,1),s.add(x,y)}else if(e==="triceratops"){const Dt=fn(a,new ie({color:10033947,roughness:.58})),ot=fn(a,new ie({color:11817737,roughness:.6}));o=fn(a,new ie({color:16498468,roughness:.28,metalness:.65,emissive:14251782,emissiveIntensity:.45})),O=.96,Y=.05,B=.04,J=2.62,H=2.26,K=3.16,m.position.set(0,O,-.05),m.rotation.x=Y,s.add(m),m.add(X(1.16,.88,1.48,f,0,.16,0)),m.add(X(.96,.22,1.32,h,0,-.26,.02,!1));for(let ye=0;ye<4;ye++)m.add(X(.2,.14,.22,ot,0,.64,-.48+ye*.32,!1));const Et=X(.24,.46,.62,o,-.64,.26,.34),Vt=X(.24,.46,.62,o,.64,.26,.34),bt=X(.84,.36,.18,o,0,.08,.78);m.add(Et,Vt,bt),r.push(Et,Vt,bt),M.position.set(0,.24,.68),M.rotation.x=B,m.add(M),M.add(X(.76,.62,.44,f,0,.04,.12)),T.position.set(0,.08,.34),M.add(T);const Zt=new qt;Zt.position.set(0,.36,-.06),Zt.rotation.x=-.32,Zt.add(X(1.54,.92,.16,Dt,0,.12,0)),Zt.add(X(1.32,.72,.2,ot,0,.08,.04)),Zt.add(X(1.02,.24,.16,Dt,0,.6,0));const Ut=[[-.78,-.06],[-.72,.36],[-.46,.68],[0,.76],[.46,.68],[.72,.36],[.78,-.06]];for(const[ye,Ne]of Ut){const U=X(.15,.16,.16,o,ye,Ne,.02,!1);Zt.add(U)}T.add(Zt),k=X(.76,.56,.64,f,0,.02,.26),T.add(k),T.add(X(.56,.38,.54,f,0,-.08,.72)),T.add(X(.36,.24,.24,d,0,-.14,1.04)),T.add(X(.84,.12,.34,ot,0,.28,.4,!1)),yo(T,u,.4,.14,.42,.21,.61,.18);for(const ye of[-1,1]){const Ne=X(.15,.15,.58,d,ye*.28,.28,.72);Ne.rotation.x=-.16,Ne.rotation.y=ye*.12;const U=X(.1,.1,.42,g,ye*.34,.39,1.12);U.rotation.x=-.34,U.rotation.y=ye*.08,T.add(Ne,U)}const le=X(.12,.34,.14,d,0,.2,.92);le.rotation.x=.25,T.add(le),E.position.set(0,-.22,.42),T.add(E),E.add(X(.42,.16,.56,f,0,-.06,.26)),E.add(X(.3,.12,.2,d,0,-.04,.54,!1)),E.add(X(.22,.05,.32,_,0,.02,.24,!1));const re=new qt;re.position.set(0,.06,-.72),re.add(X(.56,.46,.52,f,0,0,-.24)),m.add(re);const Jt=new qt;Jt.position.set(0,-.04,-.48),Jt.add(X(.36,.32,.48,f,0,0,-.22)),re.add(Jt);const oe=new qt;oe.position.set(0,-.04,-.44),oe.add(X(.2,.18,.4,f,0,0,-.18)),Jt.add(oe),L.push(re,Jt,oe);const ge=ye=>{const Ne=new qt,U=ye?.84:.92;Ne.add(X(.34,U,.36,f,0,-U*.5,0)),Ne.add(X(.38,.16,.42,f,0,-U+.06,.04));for(let mn=-1;mn<=1;mn++)Ne.add(X(.09,.1,.1,d,mn*.12,-U+.04,.26,!1));return Ne};w.position.set(-.56,.84,.46),w.add(ge(!0)),b.position.set(.56,.84,.46),b.add(ge(!0)),x.position.set(-.54,.92,-.46),x.add(ge(!1)),y.position.set(.54,.92,-.46),y.add(ge(!1)),s.add(w,b,x,y)}else if(e==="pteranodon"){const Dt=fn(a,new ie({color:14427686,roughness:.48})),ot=fn(a,new ie({color:16498468,roughness:.4})),Et=fn(a,new ie({map:t.dinoWingTex,roughness:.65,side:Sn}));O=.62,Y=.34,B=-.42,J=1.78,H=1.44,K=2.28,m.position.set(0,O,0),m.rotation.x=Y,s.add(m),m.add(X(.5,.42,.88,f,0,0,0)),m.add(X(.4,.16,.74,h,0,-.18,.04,!1)),m.add(X(.14,.1,.72,Dt,0,.24,-.02,!1)),M.position.set(0,.14,.38),M.rotation.x=B,m.add(M),M.add(X(.24,.42,.26,f,0,.16,.06)),T.position.set(0,.34,.12),M.add(T),k=X(.36,.32,.4,f,0,.06,.06),T.add(k);const Vt=X(.12,.22,.72,Dt,0,.22,-.34);Vt.rotation.x=.26;const bt=X(.08,.14,.48,Dt,0,.34,-.78,!1);bt.rotation.x=.34,T.add(Vt,bt),yo(T,u,.2,.11,.14,.17,.29,.14),T.add(X(.24,.16,.56,ot,0,.02,.48)),T.add(X(.14,.1,.46,g,0,0,.92)),E.position.set(0,-.05,.14),T.add(E),E.add(X(.2,.11,.52,ot,0,-.05,.34)),E.add(X(.11,.07,.4,ot,0,-.04,.74,!1)),E.add(X(.1,.04,.34,_,0,.01,.32,!1));const Zt=(Jt,oe)=>{Jt.position.set(oe*.24,.12,.12),Jt.add(X(.84,.12,.16,f,oe*.42,0,.08)),Jt.add(X(.86,.05,.72,Et,oe*.43,-.02,-.26)),Jt.add(X(.08,.08,.16,d,oe*.82,.02,.2,!1));const ge=new qt;return ge.position.set(oe*.84,0,.06),ge.add(X(.92,.09,.12,Dt,oe*.46,0,.02)),ge.add(X(.88,.04,.58,Et,oe*.42,-.02,-.22)),ge.add(X(.36,.04,.3,Dt,oe*.94,-.01,-.14,!1)),Jt.add(ge),ge};I=Zt(w,-1),C=Zt(b,1),m.add(w,b);const Ut=new qt;Ut.position.set(0,.02,-.44),Ut.add(X(.18,.14,.36,f,0,0,-.16)),m.add(Ut);const le=new qt;le.position.set(0,0,-.34),le.add(X(.34,.06,.32,Dt,0,0,-.16,!1)),Ut.add(le),L.push(Ut,le);const re=(Jt,oe)=>{Jt.position.set(oe*.18,-.12,-.3),Jt.add(X(.11,.38,.12,f,0,-.18,-.04)),Jt.add(X(.16,.08,.22,d,0,-.38,.06,!1))};re(x,-1),re(y,1),m.add(x,y)}else{const Dt=fn(a,new ie({color:16096779,roughness:.34,metalness:.45,emissive:11817737,emissiveIntensity:.35})),ot=fn(a,new ie({color:1841431,roughness:.62}));c=new ie({color:16347926,roughness:.25,emissive:16733440,emissiveIntensity:1.15}),o=Dt,O=1.12,Y=.22,B=-.18,J=2.62,H=2.4,K=2.94,m.position.set(0,O,-.08),m.rotation.x=Y,s.add(m),m.add(X(1.06,.94,1.42,f,0,.18,.04)),m.add(X(.84,.26,1.24,h,0,-.26,.08,!1)),m.add(X(.32,.42,.08,c,0,.08,.74,!1));for(let Ut=0;Ut<5;Ut++){const le=X(.18,.28+(Ut===2?.08:0),.2,Ut%2===0?Dt:ot,0,.72,-.54+Ut*.28,!1);le.rotation.x=-.24,m.add(le),Ut%2===0&&r.push(le)}M.position.set(0,.36,.56),M.rotation.x=B,m.add(M),M.add(X(.68,.58,.6,f,0,.2,.12)),M.add(X(.5,.44,.2,h,0,.16,.36,!1)),M.add(X(.22,.24,.24,Dt,0,.42,-.14,!1)),T.position.set(0,.4,.28),M.add(T),k=X(.94,.72,.74,f,0,.16,.18),T.add(k),T.add(X(.72,.4,.74,f,0,-.02,.8)),T.add(X(.34,.11,.7,Dt,0,.2,.74,!1)),T.add(X(1.1,.15,.42,Dt,0,.46,.36,!1)),T.add(X(.18,.26,.18,ot,-.46,.56,.08,!1)),T.add(X(.18,.26,.18,ot,.46,.56,.08,!1)),yo(T,u,.49,.28,.4,.27,.58,.31),T.add(X(.54,.32,.58,c,0,-.16,.46,!1)),So(T,d,4,.31,-.26,.46,.19,.085,.2,.085),E.position.set(0,-.22,.24),T.add(E),E.add(X(.68,.26,.92,f,0,-.12,.46)),E.add(X(.54,.1,.82,h,0,-.24,.46,!1)),E.add(X(.38,.1,.6,c,0,.03,.42,!1)),So(E,d,3,.27,.07,.34,.2,.08,.16,.08),w.position.set(-.56,-.06,.56),w.add(X(.18,.28,.2,f,0,-.1,.08)),w.add(X(.06,.14,.06,d,-.05,-.22,.22,!1)),w.add(X(.06,.14,.06,d,.05,-.22,.22,!1)),m.add(w),b.position.set(.56,-.06,.56),b.add(X(.18,.28,.2,f,0,-.1,.08)),b.add(X(.07,.16,.07,g,-.05,-.22,.22,!1)),b.add(X(.07,.16,.07,g,.05,-.22,.22,!1)),m.add(b);const Et=new qt;Et.position.set(0,.16,-.66),Et.add(X(.72,.64,.78,f,0,0,-.36)),Et.add(X(.18,.24,.22,Dt,0,.38,-.36,!1)),m.add(Et);const Vt=new qt;Vt.position.set(0,-.02,-.74),Vt.add(X(.48,.44,.74,f,0,0,-.34)),Vt.add(X(.14,.2,.2,ot,0,.28,-.34,!1)),Et.add(Vt);const bt=new qt;bt.position.set(0,-.02,-.7),bt.add(X(.28,.26,.66,f,0,0,-.3)),bt.add(X(.14,.18,.22,Dt,0,.18,-.44,!1)),Vt.add(bt),L.push(Et,Vt,bt);const Zt=(Ut,le)=>{Ut.position.set(le*.56,1.12,-.08);const re=X(.44,.66,.58,f,0,-.28,.04);re.rotation.x=-.22,Ut.add(re);const Jt=new qt;Jt.position.set(0,-.56,-.04);const oe=X(.32,.58,.36,f,0,-.26,.04);oe.rotation.x=.14,Jt.add(oe),Jt.add(X(.46,.18,.58,f,0,-.49,.16));for(let ge=-1;ge<=1;ge++)Jt.add(X(.11,.14,.2,d,ge*.16,-.51,.48,!1));return Ut.add(Jt),Jt};F=Zt(x,-1),R=Zt(y,1),s.add(x,y)}const at=new qt,mt=e==="trex_boss"?1.56:1.18,Yt=new Lt(new hn(mt+.08,.15),new ln({color:988970,side:Sn}));Yt.position.set(0,J,0),at.add(Yt);const $=new Lt(new hn(mt,.095),new ln({color:e==="trex_boss"?16347926:15680580,side:Sn}));$.position.set(0,J,.01),at.add($);const ct=new Lt(new hn(mt,.055),new ln({color:16498468,side:Sn}));ct.position.set(0,J+.115,.01),ct.visible=n.maxArmor>0,at.add(ct),i.add(at);const St=t.dinoWarningFrames,Ct=new Ar(new Ta({map:St[0],transparent:!0}));Ct.scale.set(.68,.68,1),Ct.position.set(0,K,0),Ct.visible=!1,i.add(Ct);const et=t.dizzyStarFrames,yt=new Ar(new Ta({map:et[0],transparent:!0,depthTest:!1}));return yt.scale.set(1.18,.72,1),yt.position.set(0,H,.2),yt.visible=!1,i.add(yt),i.scale.setScalar(n.scale),i.position.set(n.x,n.y,n.z),{id:n.id,archetype:e,root:i,bodyGroup:s,spinePivot:m,neckPivot:M,headPivot:T,jawPivot:E,headMesh:k,leftArm:w,rightArm:b,leftOuterWing:I,rightOuterWing:C,leftLeg:x,rightLeg:y,leftShin:F,rightShin:R,tailSegments:L,rightFistMat:g,warningSprite:Ct,warningFrames:St,dizzySprite:yt,dizzyFrames:et,hpGroup:at,hpBarFill:$,armorBarFill:ct,faceMat:u,faceFrames:l,normalFaceTex:l.idle0,hurtFaceTex:l.hurt,flashMaterials:a,armorMeshes:r,armorMat:o,throatMat:c,baseSpineY:O,baseSpinePitch:Y,baseNeckPitch:B}}function L3(n,t,e){n.root.position.set(t.x,t.y,t.z),n.root.scale.setScalar(t.scale),n.bodyGroup.rotation.y=t.facingYaw;const i=n.archetype==="trex_boss"?.78:.59,s=Math.max(0,Math.min(1,t.hp/Math.max(1,t.maxHp)));if(n.hpBarFill.scale.x=Math.max(.001,s),n.hpBarFill.position.x=-(1-s)*i,t.maxArmor>0){const R=Math.max(0,Math.min(1,t.armor/t.maxArmor));n.armorBarFill.visible=R>0,n.armorBarFill.scale.x=Math.max(.001,R),n.armorBarFill.position.x=-(1-R)*i}else n.armorBarFill.visible=!1;const a=t.armor>0;for(const R of n.armorMeshes)R.visible=a||n.archetype==="trex_boss";const r=t.whiteFlash>0;for(const R of n.flashMaterials)r?(R.mat.emissive.setHex(16774338),R.mat.emissiveIntensity=1.6):(R.mat.emissive.setHex(R.baseHex),R.mat.emissiveIntensity=R.baseIntensity);!r&&n.armorMat&&a&&(n.armorMat.emissive.setHex(16096779),n.armorMat.emissiveIntensity=.42+Math.sin(e*6+t.id)*.2);const o=r||t.hitFlash>0||t.state==="hurt"||t.state==="launched"||t.state==="stunned"||t.state==="ko",c=!o&&(t.state==="windup"||t.state==="attack"||t.jawOpen>.42),l=(e+t.id*1.37)%3.2,u=!o&&!c&&l>3.06,f=o?n.faceFrames.hurt:c?n.faceFrames.roar:u?n.faceFrames.idle1:n.faceFrames.idle0;n.faceMat.map!==f&&(n.faceMat.map=f,n.faceMat.needsUpdate=!0);const h=Number.isFinite(t.squashX)&&t.squashX>0?t.squashX:1,d=Number.isFinite(t.squashY)&&t.squashY>0?t.squashY:1,p=Math.max(.62,Math.min(1.48,h)),_=Math.max(.62,Math.min(1.48,d));n.bodyGroup.scale.set(p,_,p);const g=t.state==="stunned";if(n.dizzySprite.visible=g,g){const R=Math.floor(e*10)%n.dizzyFrames.length,L=n.dizzySprite.material;L.map!==n.dizzyFrames[R]&&(L.map=n.dizzyFrames[R],L.needsUpdate=!0),n.dizzySprite.position.x=Math.sin(e*8)*.1}const m=t.state==="windup";if(n.warningSprite.visible=m,m){const R=Math.floor(e*12)%n.warningFrames.length,L=n.warningSprite.material;L.map!==n.warningFrames[R]&&(L.map=n.warningFrames[R],L.needsUpdate=!0);const k=.66+Math.sin(e*28)*.16;n.warningSprite.scale.set(k,k,1)}const M=.08+Math.sin(e*5.2+t.id)*.05,T=t.state==="hurt"||t.state==="launched"?.72:t.state==="ko"?.55:t.state==="windup"?.85*t.attackTelegraph:t.state==="attack"?.45:0,E=Math.max(0,Math.min(1,Math.max(t.jawOpen,T,M))),w=n.archetype==="trex_boss"?.92:n.archetype==="pteranodon"?.65:.78;n.jawPivot.rotation.x=E*w,n.throatMat&&(n.throatMat.emissiveIntensity=r?2.6:.75+E*1.95);const b=t.tailPhase!==0?t.tailPhase:e*6.5+t.id*1.7,x=t.state==="attack"||t.state==="windup"?.42:t.state==="hurt"||t.state==="launched"?.56:.28;for(let R=0;R<n.tailSegments.length;R++){const L=n.tailSegments[R];L.rotation.y=Math.sin(b-R*.85)*(x+R*.14),L.rotation.x=Math.cos(b*.75-R*.7)*(.08+R*.05)}if(t.state==="ko"){const R=t.id%2===0?1:-1;n.bodyGroup.rotation.x=-Math.min(1.56,t.koTimer*4.8),n.bodyGroup.rotation.z=Math.min(1.18,t.koTimer*3.1)*R,n.bodyGroup.position.y=-.32*Math.min(1,t.koTimer*2.8),n.spinePivot.position.y=n.baseSpineY,n.spinePivot.rotation.x=n.baseSpinePitch,n.neckPivot.rotation.x=n.baseNeckPitch+.35,n.headPivot.rotation.set(.2,0,0),n.bodyGroup.visible=t.koTimer<.72||Math.floor(e*20)%2===0;return}n.bodyGroup.visible=!0;const y=t.animTime>0?t.animTime:e,I=n.archetype==="raptor"?11.5:n.archetype==="trex_boss"?6.5:8.5,C=Math.sin(y*I+t.id*1.3),F=Math.cos(y*I+t.id*1.3);if(n.bodyGroup.position.y=t.state==="approach"||t.state==="strafe"?Math.abs(C)*(n.archetype==="trex_boss"?.1:.07):0,n.bodyGroup.rotation.x=0,n.bodyGroup.rotation.z=0,n.spinePivot.position.y=n.baseSpineY,n.spinePivot.rotation.x=n.baseSpinePitch,n.spinePivot.rotation.z=0,n.neckPivot.rotation.set(n.baseNeckPitch,0,0),n.headPivot.rotation.set(0,0,0),r||(n.rightFistMat.emissive.setHex(0),n.rightFistMat.emissiveIntensity=0),t.state==="hurt"){const R=Math.max(-1,Math.min(1,t.hitDirX||(t.id%2===0?1:-1))),L=Math.max(-1,Math.min(1,t.hitDirY||.2));n.bodyGroup.rotation.x=-.3-Math.abs(L)*.22,n.bodyGroup.rotation.z=-R*.34,n.neckPivot.rotation.x=n.baseNeckPitch-.38,n.headPivot.rotation.y=R*.58,n.headPivot.rotation.x=-.36,n.archetype==="pteranodon"?(n.leftArm.rotation.set(0,-.35,-.65),n.rightArm.rotation.set(0,.35,.65),n.leftOuterWing&&n.rightOuterWing&&(n.leftOuterWing.rotation.z=.5,n.rightOuterWing.rotation.z=-.5)):(n.leftArm.rotation.x=-1.2,n.rightArm.rotation.x=-1.2,n.leftLeg.rotation.x=.28,n.rightLeg.rotation.x=-.28);return}if(t.state==="launched"){const R=Math.sin(e*18+t.id);n.bodyGroup.rotation.x=-.68-Math.sin(e*10)*.38,n.bodyGroup.rotation.z=Math.cos(e*11+t.id)*.42,n.neckPivot.rotation.x=n.baseNeckPitch-.45,n.leftLeg.rotation.x=R*.95,n.rightLeg.rotation.x=-R*.95,n.leftShin&&n.rightShin&&(n.leftShin.rotation.x=Math.abs(R)*.6,n.rightShin.rotation.x=Math.abs(R)*.6),n.archetype==="pteranodon"?(n.leftArm.rotation.set(0,-.2,R*.85),n.rightArm.rotation.set(0,.2,-R*.85)):(n.leftArm.rotation.x=-1.4+R*.55,n.rightArm.rotation.x=-1.4-R*.55);return}if(g){if(n.bodyGroup.rotation.z=Math.sin(e*11+t.id)*.16,n.spinePivot.rotation.x=n.baseSpinePitch+.18,n.neckPivot.rotation.x=n.baseNeckPitch+.42,n.headPivot.rotation.z=Math.sin(e*9)*.28,n.headPivot.rotation.y=Math.cos(e*7)*.24,n.archetype==="pteranodon"){const R=Math.sin(e*5)*.32;n.leftArm.rotation.set(0,0,-R),n.rightArm.rotation.set(0,0,R)}return}if(n.archetype==="pteranodon"){const R=t.wingPhase!==0?t.wingPhase:e*8.2+t.id*1.4;if(t.state==="windup"){const L=t.attackTelegraph;n.spinePivot.position.y=n.baseSpineY+L*.28,n.spinePivot.rotation.x=.22-L*.35,n.neckPivot.rotation.x=-.35-L*.25,n.leftArm.rotation.set(.15,-.58*L-.18,-.52-L*.35),n.rightArm.rotation.set(.15,.58*L+.18,.52+L*.35),n.leftOuterWing&&n.rightOuterWing&&(n.leftOuterWing.rotation.set(0,-.45*L,.72),n.rightOuterWing.rotation.set(0,.45*L,-.72)),r||(n.rightFistMat.emissive.setHex(15680580),n.rightFistMat.emissiveIntensity=.65+L*1.1)}else if(t.state==="attack")n.spinePivot.rotation.x=.72,n.neckPivot.rotation.x=-.22,n.leftArm.rotation.set(.2,-.68,-.25),n.rightArm.rotation.set(.2,.68,.25),n.leftOuterWing&&n.rightOuterWing&&(n.leftOuterWing.rotation.set(0,-.35,.35),n.rightOuterWing.rotation.set(0,.35,-.35)),n.leftLeg.rotation.x=-.75,n.rightLeg.rotation.x=-.75,r||(n.rightFistMat.emissive.setHex(16347926),n.rightFistMat.emissiveIntensity=1.3);else{const L=Math.sin(R)*.66,k=Math.sin(R-.95)*.74,O=Math.cos(R)*.16;n.spinePivot.position.y=n.baseSpineY-Math.sin(R)*.14,n.spinePivot.rotation.x=n.baseSpinePitch+Math.cos(R)*.08,n.neckPivot.rotation.x=n.baseNeckPitch+Math.sin(R)*.1,n.leftArm.rotation.set(0,-.1+O,-L),n.rightArm.rotation.set(0,.1-O,L),n.leftOuterWing&&n.rightOuterWing&&(n.leftOuterWing.rotation.set(0,-.06,-k),n.rightOuterWing.rotation.set(0,.06,k)),n.leftLeg.rotation.x=.42+Math.sin(R)*.12,n.rightLeg.rotation.x=.42+Math.sin(R)*.12}return}if(n.archetype==="triceratops"){if(t.state==="windup"){const R=t.attackTelegraph,L=Math.sin(e*22);n.spinePivot.position.y=n.baseSpineY-.08*R,n.spinePivot.rotation.x=.14+.18*R,n.neckPivot.rotation.x=.24+.26*R,n.headPivot.rotation.x=.22+.2*R,n.headPivot.rotation.y=Math.sin(e*14)*.16,n.rightArm.rotation.x=-.35+L*.62,n.leftArm.rotation.x=.18,n.leftLeg.rotation.x=-.15,n.rightLeg.rotation.x=.15,r||(n.rightFistMat.emissive.setHex(16096779),n.rightFistMat.emissiveIntensity=.75+R*1.1)}else if(t.state==="attack"){const R=Math.sin(e*20)*.58;n.spinePivot.rotation.x=.26,n.neckPivot.rotation.x=.36,n.headPivot.rotation.x=.28,n.leftArm.rotation.x=R,n.rightLeg.rotation.x=R,n.rightArm.rotation.x=-R,n.leftLeg.rotation.x=-R,r||(n.rightFistMat.emissive.setHex(16638023),n.rightFistMat.emissiveIntensity=1.35)}else{const R=C*.38;n.leftArm.rotation.x=R,n.rightLeg.rotation.x=R,n.rightArm.rotation.x=-R,n.leftLeg.rotation.x=-R,n.neckPivot.rotation.x=n.baseNeckPitch+Math.abs(F)*.08,n.headPivot.rotation.y=C*.12}return}if(n.archetype==="trex_boss"){if(t.state==="windup"){const R=t.attackTelegraph;t.attackKind==="stomp"?(n.spinePivot.rotation.x=-.16*R,n.neckPivot.rotation.x=-.25*R,n.rightLeg.rotation.x=-.92*R,n.rightShin&&(n.rightShin.rotation.x=.58*R),n.leftLeg.rotation.x=.14):(n.spinePivot.position.y=n.baseSpineY+.14*R,n.spinePivot.rotation.x=-.34*R,n.neckPivot.rotation.x=n.baseNeckPitch-.34*R,n.headPivot.rotation.x=-.25*R,n.headPivot.rotation.z=Math.sin(e*24)*.12,n.leftLeg.rotation.x=-.18,n.rightLeg.rotation.x=.22),n.leftArm.rotation.x=-.75+Math.sin(e*24)*.45,n.rightArm.rotation.x=-.75-Math.sin(e*24)*.45,r||(n.rightFistMat.emissive.setHex(15680580),n.rightFistMat.emissiveIntensity=.8+R*1.2)}else if(t.state==="attack")t.attackKind==="stomp"?(n.spinePivot.position.y=n.baseSpineY-.16,n.spinePivot.rotation.x=.38,n.rightLeg.rotation.x=.15,n.rightShin&&(n.rightShin.rotation.x=0)):(n.spinePivot.rotation.x=.56,n.neckPivot.rotation.x=.18,n.headPivot.rotation.x=.22),n.leftArm.rotation.x=-1.1,n.rightArm.rotation.x=-1.1,r||(n.rightFistMat.emissive.setHex(16347926),n.rightFistMat.emissiveIntensity=1.4);else{const R=C*.42;n.leftLeg.rotation.x=R,n.rightLeg.rotation.x=-R,n.leftShin&&n.rightShin&&(n.leftShin.rotation.x=Math.max(0,-R)*.55,n.rightShin.rotation.x=Math.max(0,R)*.55),n.spinePivot.rotation.z=C*.06,n.neckPivot.rotation.x=n.baseNeckPitch+Math.abs(F)*.12,n.headPivot.rotation.y=C*.14,n.leftArm.rotation.x=-.5+F*.2,n.rightArm.rotation.x=-.5-F*.2}return}if(t.state==="windup"){const R=t.attackTelegraph;n.spinePivot.position.y=n.baseSpineY-.2*R,n.spinePivot.rotation.x=.36+.22*R,n.neckPivot.rotation.x=n.baseNeckPitch-.32*R,n.headPivot.rotation.x=.12,n.leftArm.rotation.set(-.9-R*.65,0,.35+R*.35),n.rightArm.rotation.set(-.9-R*.85,0,-.35-R*.35),n.leftLeg.rotation.x=-.34*R,n.rightLeg.rotation.x=.34*R,n.leftShin&&n.rightShin&&(n.leftShin.rotation.x=.45*R,n.rightShin.rotation.x=.32*R),r||(n.rightFistMat.emissive.setHex(15680580),n.rightFistMat.emissiveIntensity=.75+R*1.15)}else if(t.state==="attack")n.spinePivot.position.y=n.baseSpineY+.08,n.spinePivot.rotation.x=.58,n.neckPivot.rotation.x=.08,n.leftArm.rotation.set(-1.65,0,-.15),n.rightArm.rotation.set(-1.75,0,.15),n.leftLeg.rotation.x=.45,n.rightLeg.rotation.x=-.32,r||(n.rightFistMat.emissive.setHex(16347926),n.rightFistMat.emissiveIntensity=1.35);else{const R=C*.54;n.leftLeg.rotation.x=R,n.rightLeg.rotation.x=-R,n.leftShin&&n.rightShin&&(n.leftShin.rotation.x=Math.max(0,-R)*.65,n.rightShin.rotation.x=Math.max(0,R)*.65),n.spinePivot.rotation.x=n.baseSpinePitch+Math.abs(F)*.08,n.neckPivot.rotation.x=n.baseNeckPitch+F*.14,n.headPivot.rotation.y=C*.12,n.leftArm.rotation.set(-.55+F*.22,0,.12),n.rightArm.rotation.set(-.55-F*.22,0,-.12)}}function D3(n){const t=new qt;if(n==="bone"){const s=new ie({color:16708551,roughness:.45,emissive:16096779,emissiveIntensity:.35}),a=new ie({color:16347926,roughness:.3,emissive:15680580,emissiveIntensity:.75});return t.add(X(.62,.1,.14,s,0,0,0,!1)),t.add(X(.14,.1,.56,s,0,0,0,!1)),t.add(X(.18,.14,.18,a,.28,0,0,!1)),t.add(X(.18,.14,.18,a,-.28,0,0,!1)),t}const e=new ie({color:8702998,roughness:.25,emissive:6660877,emissiveIntensity:.95}),i=new ie({color:16638023,roughness:.25,emissive:15381256,emissiveIntensity:.8});return t.add(X(.32,.32,.32,e,0,0,0,!1)),t.add(X(.56,.11,.14,i,0,0,0,!1)),t.add(X(.14,.11,.56,i,0,0,0,!1)),t.add(X(.14,.46,.14,e,0,0,0,!1)),t}function I3(n){const t=new ie({map:n.amberBoulderTex,roughness:.28,metalness:.12,emissive:14251782,emissiveIntensity:.32}),e=new Lt(new ee(1.06,1.06,1.06),t);e.castShadow=!0,e.receiveShadow=!0;const i=new ie({color:16498468,roughness:.22,metalness:.15,emissive:16096779,emissiveIntensity:.4}),s=X(.76,.14,.76,i,0,.56,0,!1),a=X(.24,.54,.42,i,.48,-.1,.12,!1);return a.rotation.z=-.25,e.add(s,a),e}class F3{container;renderer;scene;camera;atlas;handRigs;enemyRigs=new Map;projectileMeshes=new Map;crateMeshes=new Map;particles=[];shockRings=[];spriteVfx=[];embers;emberData=[];ashMotes;ashData=[];volcanoPlume;plumeData=[];distantPteros=[];swayItems=[];lavaVentLights=[];lavaMaterials=[];lastLavaFrame=-1;sunLight;magmaRimLight;hemiLight;fog;bgColorNormal=new jt(2363677);bgColorBoss=new jt(3542292);fogColorNormal=new jt(3938594);fogColorBoss=new jt(5378328);sunColorNormal=new jt(16757844);sunColorBoss=new jt(16732728);bossBlend=0;shakeTime=0;shakeDuration=.16;shakeAmp=0;baseCamPos=new W(0,3.15,6.45);projVec=new W;dummy=new Ln;aliveEnemyIds=new Set;aliveProjIds=new Set;resizeObserver;constructor(t){this.container=t,this.scene=new ng,this.scene.background=this.bgColorNormal.clone(),this.fog=new Oh(3938594,16,44),this.scene.fog=this.fog;const e=Math.max(320,t.clientWidth),i=Math.max(240,t.clientHeight);this.camera=new ti(50,e/i,.1,75),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(0,1.55,-1.5),this.renderer=new E3({antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,i),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mr,this.renderer.outputColorSpace=Cn,this.renderer.toneMapping=Rh,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="arena-canvas",t.appendChild(this.renderer.domElement),this.atlas=new A3,this.hemiLight=new yg(16639626,4528664,.96),this.scene.add(this.hemiLight),this.sunLight=new rl(16757844,1.95),this.sunLight.position.set(5.5,11.5,7.2),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=1,this.sunLight.shadow.camera.far=30,this.sunLight.shadow.camera.left=-9.5,this.sunLight.shadow.camera.right=9.5,this.sunLight.shadow.camera.top=9.5,this.sunLight.shadow.camera.bottom=-9.5,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight);const s=new rl(3718648,.55);s.position.set(-7.5,6,-5),this.scene.add(s),this.magmaRimLight=new rl(16732699,.85),this.magmaRimLight.position.set(.5,3.8,-11),this.scene.add(this.magmaRimLight),this.buildVolcanicCanyonArena(),this.buildAmbientAtmosphere(),this.buildDistantPterodactyls(),this.initParticlePool(),this.initShockRingPool(),this.initSpriteVfxPool(),this.handRigs={"p1-left":Mo("p1-left",this.atlas),"p1-right":Mo("p1-right",this.atlas),"p2-left":Mo("p2-left",this.atlas),"p2-right":Mo("p2-right",this.atlas)};for(const a of Pn)this.scene.add(this.handRigs[a].root);this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(t)}buildVolcanicCanyonArena(){const t=new ie({map:this.atlas.floorTex,roughness:.86,metalness:.04}),e=new Lt(new ee(13.8,.72,14.4),t);e.position.set(0,-.36,-1.5),e.receiveShadow=!0,this.scene.add(e);const i=new ie({color:7288350,roughness:.92}),s=new ie({color:3807766,roughness:.94}),a=new ie({color:9390375,roughness:.88}),r=new Lt(new ee(14.6,.85,15.2),i);r.position.set(0,-1.1,-1.5);const o=new Lt(new ee(15.6,1.1,16.4),s);o.position.set(0,-1.95,-1.5),this.scene.add(r,o);const c=[[-6.85,-.18,-7.2,1.5,.95,1.8],[6.85,-.18,-7.2,1.5,.95,1.8],[-7,-.25,-3.5,1.1,.78,2.2],[7,-.25,-3.5,1.1,.78,2.2],[-7,-.22,.8,1.2,.72,2],[7,-.22,.8,1.2,.72,2],[-3.8,-.14,-8.55,2.6,.9,1.2],[3.8,-.14,-8.55,2.6,.9,1.2],[0,-.28,-8.75,4.4,.65,1.1]];for(let et=0;et<c.length;et++){const[yt,Dt,ot,Et,Vt,bt]=c[et],Zt=new Lt(new ee(Et,Vt,bt),et%2===0?i:a);Zt.position.set(yt,Dt,ot),Zt.castShadow=!0,Zt.receiveShadow=!0,this.scene.add(Zt)}const l=new ln({color:16096779}),u=new ln({color:16707722,transparent:!0,opacity:.75}),f=new Lt(new ee(10.7,.045,.16),l);f.position.set(0,.025,3.88);const h=f.clone();h.position.z=-5.65;const d=new Lt(new ee(.16,.045,9.65),l);d.position.set(-5.32,.025,-.88);const p=d.clone();p.position.x=5.32,this.scene.add(f,h,d,p);const _=new Lt(new ee(10.35,.02,.05),u);_.position.set(0,.045,3.88);const g=_.clone();g.position.z=-5.65,this.scene.add(_,g);const m=new Lt(new ee(.08,.03,9.3),new ln({color:16347926,transparent:!0,opacity:.58}));m.position.set(0,.022,-.88),this.scene.add(m);const M=this.atlas.lavaTexFrames;for(const et of M)et.wrapS=ks,et.wrapT=ks;const T=M[0],E=et=>{const yt=new ie({map:T,emissiveMap:T,emissive:16734751,emissiveIntensity:et,roughness:.35,metalness:.05});return this.lavaMaterials.push(yt),yt},w=E(1.05),b=E(1.35),x=(et,yt,Dt)=>{const ot=et.attributes.uv;for(let Et=0;Et<ot.count;Et++)ot.setXY(Et,ot.getX(Et)*yt,ot.getY(Et)*Dt);return ot.needsUpdate=!0,et},y=new Lt(x(new hn(46,36),5,8),w);y.rotation.x=-Math.PI/2,y.position.set(0,-1.18,-5.5),this.scene.add(y);const I=new Lt(x(new hn(2.6,15.5),.5,5),b);I.rotation.x=-Math.PI/2,I.position.set(-7.95,-.26,-1.8),this.scene.add(I);const C=new Lt(x(new hn(2.6,15.5),.5,5),b);C.rotation.x=-Math.PI/2,C.position.set(7.95,-.26,-1.8),this.scene.add(C);const F=new Lt(x(new hn(22,3.2),3,1),b);F.rotation.x=-Math.PI/2,F.position.set(0,-.24,-10.1),this.scene.add(F);const R=new Lt(x(new hn(.68,12.6),.45,8),b);R.rotation.x=-Math.PI/2,R.position.set(-6.55,.02,-1.5);const L=R.clone();L.position.x=6.55;const k=new Lt(x(new hn(12.2,.62),4,.6),b);k.rotation.x=-Math.PI/2,k.position.set(0,.02,-8.38),this.scene.add(R,L,k);const O=new ie({map:this.atlas.fossilBoneTex,roughness:.78,metalness:.05}),Y=new ie({color:14075816,roughness:.85});this.buildFossilRibcageSide(-1,O,Y,s),this.buildFossilRibcageSide(1,O,Y,s);const B=[-4.6,-3.5,-2.5,2.5,3.5,4.6];for(let et=0;et<B.length;et++){const yt=B[et],Dt=.72+et%2*.38,ot=new Lt(new ee(.42,Dt,.42),O);ot.position.set(yt,Dt*.5-.05,-8.45),ot.rotation.z=yt<0?.14:-.14,ot.castShadow=!0,this.scene.add(ot)}const J=new ie({color:16758531,emissive:16733184,emissiveIntensity:1.55,roughness:.25});[[-5.95,-6.35],[5.95,-6.35],[-6,1.55],[6,1.55]].forEach(([et,yt],Dt)=>{const ot=new qt;ot.position.set(et,0,yt);const Et=new Lt(new ee(.86,.78,.86),s);Et.position.y=.39,Et.castShadow=!0,Et.receiveShadow=!0;const Vt=new Lt(new ee(.68,.22,.68),O);Vt.position.y=.86;const bt=new Lt(new ee(.44,.56,.44),J);bt.position.y=1.22,bt.rotation.y=Math.PI*.25;const Zt=new Eg(16743196,4.4,11,1.7);Zt.position.set(et<0?.45:-.45,1.6,.2),ot.add(Et,Vt,bt,Zt),this.scene.add(ot),this.lavaVentLights.push({light:Zt,crystal:bt,baseIntensity:4.4,phase:Dt*1.65})});const K=new ie({map:this.atlas.barkTex,roughness:.9}),at=new ie({map:this.atlas.frondTex,transparent:!0,alphaTest:.42,side:Sn,roughness:.72}),mt=new ie({color:6042646,roughness:.85});[{x:-7.9,z:-7.8,height:5.4,leanX:.14,leanZ:.08,scale:1.05},{x:7.9,z:-7.8,height:5.5,leanX:-.14,leanZ:.08,scale:1.08},{x:-6.9,z:-9.5,height:4.7,leanX:.1,leanZ:.1,scale:.92},{x:6.9,z:-9.5,height:4.6,leanX:-.1,leanZ:.1,scale:.9},{x:-9.2,z:-4.2,height:5.1,leanX:.18,leanZ:.03,scale:1},{x:9.2,z:-4.2,height:5.1,leanX:-.18,leanZ:.03,scale:1}].forEach((et,yt)=>{this.buildPixelPalmTree(et.x,et.z,et.height,et.leanX,et.leanZ,et.scale,yt,K,at,mt)}),[[-6.15,-6.95,1.15],[6.15,-6.95,1.15],[-3.5,-8.15,1.05],[3.5,-8.15,1.05],[-6.55,-2.95,.95],[6.55,-2.95,.95],[-6.45,-4.95,1],[6.45,-4.95,1],[-6.65,.65,.9],[6.65,.65,.9]].forEach(([et,yt,Dt],ot)=>{this.buildPrehistoricFern(et,yt,Dt,ot,K,at)});const ct=new ie({color:2888733,roughness:.95}),St=[[-16.2,1.6,-16.5,6.2,5.4,4.5],[16.2,1.8,-16.5,6.4,5.8,4.5],[-12.6,-.3,-14.8,4.2,2.8,3.2],[12.8,-.2,-14.8,4.4,3,3.2]];for(const[et,yt,Dt,ot,Et,Vt]of St){const bt=new Lt(new ee(ot,Et,Vt),ct);bt.position.set(et,yt,Dt),this.scene.add(bt)}const Ct=new Lt(new hn(49,17.6),new ln({map:this.atlas.volcanoSkyTex,fog:!1}));Ct.position.set(0,2.75,-21.5),this.scene.add(Ct)}buildFossilRibcageSide(t,e,i,s){const a=[-5.7,-3.75,-1.8,.15,2.05],r=new Lt(new ee(.95,.68,9.2),s);r.position.set(t*6.85,.18,-1.85),r.receiveShadow=!0,this.scene.add(r);const o=new Lt(new ee(.56,.44,8.6),i);o.position.set(t*6.72,.56,-1.85),o.castShadow=!0,this.scene.add(o);for(let c=0;c<a.length;c++){const l=a[c],u=c===2?1.08:c===1||c===3?1:.88,f=new qt;f.position.set(t*6.65,.55,l);const h=new Lt(new ee(.54,1.55*u,.46),e);h.position.set(t*.12,.72*u,0),h.rotation.z=t*-.14,h.castShadow=!0;const d=new Lt(new ee(.46,1.55*u,.4),e);d.position.set(t*-.08,2.1*u,0),d.rotation.z=t*.24,d.castShadow=!0;const p=new Lt(new ee(.38,1.45*u,.34),e);p.position.set(t*-.68,3.35*u,0),p.rotation.z=t*.62,p.castShadow=!0;const _=new Lt(new ee(.28,1.15*u,.26),i);_.position.set(t*-1.48,4.22*u,0),_.rotation.z=t*1.04;const g=new Lt(new ee(.64,.34,.54),i);g.position.set(t*.08,.08,0),f.add(g,h,d,p,_),this.scene.add(f)}}buildPixelPalmTree(t,e,i,s,a,r,o,c,l,u){const f=new qt;f.position.set(t,-.1,e),f.scale.setScalar(r);const h=6,d=i/h;let p=0,_=0,g=0;for(let T=0;T<h;T++){const E=T/h,w=.52-E*.18,b=new Lt(new ee(w,d+.08,w),c),x=s*(1+E*1.25),y=a*(1+E*.8);b.position.set(p+x*.5,_+d*.5,g+y*.5),b.rotation.z=-x*.55,b.rotation.x=y*.45,b.castShadow=!0,f.add(b),p+=x,_+=d*.96,g+=y}const m=new qt;m.position.set(p,_,g);for(let T=0;T<3;T++){const E=T*(Math.PI*2/3)+o,w=new Lt(new ee(.24,.26,.24),u);w.position.set(Math.cos(E)*.24,-.18,Math.sin(E)*.24),m.add(w)}const M=7;for(let T=0;T<M;T++){const E=T/M*Math.PI*2+o*.4,w=new qt;w.rotation.y=E;const b=new Lt(new hn(.95,1.55),l);b.rotation.x=-Math.PI*.36,b.position.set(0,.28,.72);const x=new Lt(new hn(.82,1.45),l);x.rotation.x=-Math.PI*.15,x.position.set(0,.22,1.88),w.add(b,x),m.add(w)}f.add(m),this.scene.add(f),this.swayItems.push({group:m,baseRotX:0,baseRotZ:0,amp:.085,speed:1.65+o%3*.22,phase:o*1.15})}buildPrehistoricFern(t,e,i,s,a,r){const o=new qt;o.position.set(t,.04,e),o.scale.setScalar(i);const c=new Lt(new ee(.46,.36,.46),a);c.position.y=.16,o.add(c);const l=6;for(let u=0;u<l;u++){const f=u/l*Math.PI*2+s*.5,h=new qt;h.rotation.y=f;const d=new Lt(new hn(.68,1.28),r);d.position.set(0,.52,.42),d.rotation.x=-.78-u%2*.2,h.add(d),o.add(h)}this.scene.add(o),this.swayItems.push({group:o,baseRotX:0,baseRotZ:0,amp:.06,speed:2.1+s%4*.2,phase:s*.9})}buildAmbientAtmosphere(){const e=new ee(.11,.11,.11),i=new ln({color:16777215});this.embers=new sl(e,i,80);const s=[16707722,16498468,16347926,16731418],a=new jt;for(let d=0;d<80;d++){const p=d<42?(d%2===0?-1:1)*(5.2+Math.random()*4.5):(Math.random()-.5)*18;this.emberData.push({x:p,y:Math.random()*7.8-.5,z:(Math.random()-.5)*14-2.5,vy:.75+Math.random()*1.15,vx:(Math.random()-.5)*.8,phase:Math.random()*Math.PI*2,scale:.65+Math.random()*.9}),a.setHex(s[d%s.length]),this.embers.setColorAt(d,a)}this.embers.instanceColor&&(this.embers.instanceColor.needsUpdate=!0),this.scene.add(this.embers);const r=36,o=new ee(.09,.04,.09),c=new ln({color:5718075,transparent:!0,opacity:.72});this.ashMotes=new sl(o,c,r);for(let d=0;d<r;d++)this.ashData.push({x:(Math.random()-.5)*18,y:Math.random()*7.5+.3,z:(Math.random()-.5)*14-2,vy:-.22-Math.random()*.32,vx:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,scale:.7+Math.random()*.8});this.scene.add(this.ashMotes);const l=18,u=new ee(.58,.5,.58),f=new ln({color:16777215,transparent:!0,opacity:.52,fog:!1});this.volcanoPlume=new sl(u,f,l);const h=[16638023,16739115,10105874,4857124];for(let d=0;d<l;d++){const p=d/l;this.plumeData.push({x:7.45+(Math.random()-.5)*1.3-p*2.2,y:5.75+p*4.8,z:-19.8+(Math.random()-.5)*1,vy:.72+Math.random()*.35,vx:-.45-Math.random()*.25,phase:Math.random()*Math.PI*2,scale:.65+p*1.45}),a.setHex(h[d%h.length]),this.volcanoPlume.setColorAt(d,a)}this.volcanoPlume.instanceColor&&(this.volcanoPlume.instanceColor.needsUpdate=!0),this.scene.add(this.volcanoPlume)}buildDistantPterodactyls(){const t=new ln({color:2756633,fog:!1}),e=new ln({color:12131356,fog:!1}),i=new ln({color:4003620,fog:!1}),s=[{cx:-3.2,cy:5.4,cz:-14.2,rx:5.8,rz:1.8,spd:.44,phase:.4,flap:6.4,sc:.92},{cx:3.8,cy:6.2,cz:-15.6,rx:6.4,rz:2,spd:-.38,phase:2.1,flap:5.8,sc:.85},{cx:-.5,cy:7,cz:-17.2,rx:7.8,rz:1.6,spd:.3,phase:4,flap:5.2,sc:.76},{cx:-6.2,cy:4.8,cz:-13,rx:4.2,rz:1.5,spd:-.5,phase:5.1,flap:7,sc:.82}];for(const a of s){const r=new qt;r.scale.setScalar(a.sc);const o=new Lt(new ee(.28,.16,.58),t),c=new Lt(new ee(.12,.12,.52),e);c.position.set(0,.06,.44);const l=new Lt(new ee(.1,.16,.42),e);l.position.set(0,.14,-.08),r.add(o,c,l);const u=new qt;u.position.set(-.14,.03,.04);const f=new Lt(new ee(1.15,.06,.36),i);f.position.x=-.58,u.add(f);const h=new qt;h.position.set(.14,.03,.04);const d=new Lt(new ee(1.15,.06,.36),i);d.position.x=.58,h.add(d),r.add(u,h),this.scene.add(r),this.distantPteros.push({group:r,leftWing:u,rightWing:h,centerX:a.cx,centerY:a.cy,centerZ:a.cz,radiusX:a.rx,radiusZ:a.rz,speed:a.spd,phase:a.phase,flapSpeed:a.flap})}}initParticlePool(){const t=new ee(.16,.16,.16);for(let e=0;e<128;e++){const i=new ln({color:16638023}),s=new Lt(t,i);s.visible=!1,this.scene.add(s),this.particles.push({active:!1,mesh:s,mat:i,vx:0,vy:0,vz:0,rotSpeed:4,age:0,life:.5,baseScale:1,gravity:14})}}initShockRingPool(){const t=new kh(.38,.54,8);for(let e=0;e<18;e++){const i=new ln({color:16707722,transparent:!0,opacity:0,side:Sn,depthWrite:!1,blending:Ei}),s=new Lt(t,i);s.visible=!1,this.scene.add(s),this.shockRings.push({active:!1,mesh:s,mat:i,delay:0,age:0,life:.34,startScale:.42,maxScale:2.8,baseOpacity:.78,flat:!1})}}initSpriteVfxPool(){const t=this.atlas.hitBurstFrames[0];for(let e=0;e<48;e++){const i=new Ta({map:t,color:16777215,transparent:!0,opacity:0,depthWrite:!1}),s=new Ar(i);s.visible=!1,s.renderOrder=12,this.scene.add(s),this.spriteVfx.push({active:!1,sprite:s,mat:i,frames:this.atlas.hitBurstFrames,delay:0,age:0,life:.26,startScaleX:1,startScaleY:1,endScaleX:1.5,endScaleY:1.5,vx:0,vy:0,vz:0,rotStart:0,rotEnd:0,baseOpacity:.92})}}acquireSpriteVfx(){let t=null;for(const e of this.spriteVfx){if(!e.active)return e;(!t||e.age>t.age)&&(t=e)}return t}acquireShockRing(){let t=null;for(const e of this.shockRings){if(!e.active)return e;(!t||e.age>t.age)&&(t=e)}return t}spawnImpactBurst(t,e,i,s,a=12,r=5.5){let o=0;for(const c of this.particles){if(c.active)continue;c.active=!0,c.age=0,c.life=.26+Math.random()*.28,c.baseScale=.65+Math.random()*.72,c.gravity=14.5,c.mesh.position.set(t,e,i),c.mesh.scale.setScalar(c.baseScale),c.mat.color.setHex(o%5===0?16710083:s),c.mesh.visible=!0;const l=Math.random()*Math.PI*2,u=r*(.45+Math.random()*.78);if(c.vx=Math.cos(l)*u,c.vy=1.65+Math.random()*u*.82,c.vz=Math.sin(l)*u*.82,c.rotSpeed=(Math.random()-.5)*15,o++,o>=a)break}}spawnShockRing(t,e,i,s,a=3.2){const r=this.acquireShockRing();r&&(r.active=!0,r.delay=0,r.age=0,r.life=.32,r.startScale=.42,r.maxScale=Math.min(a,3.6),r.baseOpacity=.78,r.flat=e<.45,r.mesh.position.set(t,e,i),r.mesh.rotation.set(r.flat?-Math.PI/2:0,0,Math.random()*.8),r.mesh.scale.setScalar(r.startScale),r.mat.color.setHex(s),r.mat.opacity=r.baseOpacity,r.mesh.visible=!0)}spawnPixelBurst(t,e,i,s,a){const r=this.atlas.hitBurstFrames;if(!r.length)return;const o=s==="coop"?{s0:1.15,s1:1.95,life:.32,hasCore:!0,tint:a}:s==="heavy"?{s0:.9,s1:1.55,life:.28,hasCore:!0,tint:a}:s==="armor_break"?{s0:.92,s1:1.58,life:.3,hasCore:!0,tint:16498468}:s==="parry"?{s0:.9,s1:1.55,life:.28,hasCore:!0,tint:a}:s==="amber"?{s0:.85,s1:1.45,life:.28,hasCore:!1,tint:16096779}:{s0:.7,s1:1.25,life:.24,hasCore:!1,tint:a},c=o.hasCore?2:1;for(let l=0;l<c;l++){const u=this.acquireSpriteVfx();if(!u)break;const f=l===1,h=(Math.random()-.5)*1.4+l*.7;u.active=!0,u.frames=r,u.delay=l*.02,u.age=0,u.life=f?o.life*.65:o.life,u.startScaleX=f?o.s0*.48:o.s0,u.startScaleY=u.startScaleX,u.endScaleX=f?o.s1*.5:o.s1,u.endScaleY=u.endScaleX,u.vx=(Math.random()-.5)*.45,u.vy=s==="amber"?.8:.3,u.vz=.2,u.rotStart=h,u.rotEnd=h+(l%2===0?.38:-.38),u.baseOpacity=f?.72:.94,u.mat.map=r[0],u.mat.color.setHex(f?16776171:o.tint),u.mat.blending=f?zo:Ei,u.mat.rotation=h,u.mat.opacity=u.baseOpacity,u.mat.needsUpdate=!0,u.sprite.position.set(t,e,i+.32+l*.08),u.sprite.scale.set(u.startScaleX,u.startScaleY,1),u.sprite.visible=u.delay===0}(s==="armor_break"||s==="amber")&&this.spawnImpactBurst(t,e,i+.2,o.tint,s==="armor_break"?11:9,6.2)}spawnPunchSmear(t,e,i,s,a,r,o){const c=this.atlas.smearArcFrames;if(!c.length)return;const l=Math.hypot(s,a),u=l>.01?s/l:o==="uppercut"?.18:1,f=l>.01?a/l:o==="uppercut"?.98:.08,h=Math.atan2(f,u),d=o==="coop"?{sx0:1.35,sy0:1.05,sx1:2.05,sy1:1.6,life:.28,layers:2,speed:1.3}:o==="uppercut"?{sx0:1.1,sy0:.95,sx1:1.75,sy1:1.48,life:.24,layers:1,speed:2.2}:o==="hook"?{sx0:1.1,sy0:.85,sx1:1.75,sy1:1.32,life:.24,layers:1,speed:1.9}:{sx0:.9,sy0:.72,sx1:1.4,sy1:1.12,life:.2,layers:1,speed:1.4};for(let p=0;p<d.layers;p++){const _=this.acquireSpriteVfx();if(!_)break;const g=p===1,m=g?Math.PI*.5:0,M=h+m;_.active=!0,_.frames=c,_.delay=p*.03,_.age=0,_.life=g?d.life*.75:d.life,_.startScaleX=g?d.sx0*.58:d.sx0,_.startScaleY=g?d.sy0*.58:d.sy0,_.endScaleX=g?d.sx1*.58:d.sx1,_.endScaleY=g?d.sy1*.58:d.sy1,_.vx=u*d.speed,_.vy=f*d.speed,_.vz=-.6,_.rotStart=M-.2,_.rotEnd=M+.3,_.baseOpacity=g?.55:.85,_.mat.map=c[0],_.mat.color.setHex(g?16707722:r),_.mat.blending=g?zo:Ei,_.mat.rotation=_.rotStart,_.mat.opacity=_.baseOpacity,_.mat.needsUpdate=!0,_.sprite.position.set(t,e,i+.3+p*.06),_.sprite.scale.set(_.startScaleX,_.startScaleY,1),_.sprite.visible=_.delay===0}}spawnDustPuff(t,e,i,s=1){const a=this.atlas.dustPuffFrames;if(!a.length)return;const r=s>=1.3?3:2;for(let o=0;o<r;o++){const c=this.acquireSpriteVfx();if(!c)break;const l=o===0?-1:o===1?1:0;c.active=!0,c.frames=a,c.delay=o*.04,c.age=0,c.life=.36+Math.random()*.08,c.startScaleX=.72*s,c.startScaleY=.62*s,c.endScaleX=1.72*s,c.endScaleY=1.42*s,c.vx=l*(.85+Math.random()*.5)*s,c.vy=(.75+Math.random()*.4)*Math.min(1.4,s),c.vz=(Math.random()-.5)*.5,c.rotStart=(Math.random()-.5)*.6,c.rotEnd=c.rotStart+l*.38,c.baseOpacity=.84,c.mat.map=a[0],c.mat.color.setHex(16777215),c.mat.blending=Ei,c.mat.rotation=c.rotStart,c.mat.opacity=c.baseOpacity,c.mat.needsUpdate=!0,c.sprite.position.set(t+l*.2*s,Math.max(.26,e+.24),i+.2),c.sprite.scale.set(c.startScaleX,c.startScaleY,1),c.sprite.visible=c.delay===0}}spawnRoarRing(t,e,i,s,a=3.8){const r=Math.min(a,3.8),o=[{delay:0,scaleMult:1,life:.42,opacity:.76,tint:s},{delay:.085,scaleMult:.86,life:.4,opacity:.64,tint:16707722},{delay:.17,scaleMult:.72,life:.38,opacity:.52,tint:s}];for(const c of o){const l=this.acquireShockRing();if(!l)break;l.active=!0,l.delay=c.delay,l.age=0,l.life=c.life,l.startScale=.38,l.maxScale=r*c.scaleMult,l.baseOpacity=c.opacity,l.flat=!1,l.mesh.position.set(t,e,i+.42),l.mesh.rotation.set(0,0,Math.random()*.5),l.mesh.scale.setScalar(l.startScale),l.mat.color.setHex(c.tint),l.mat.opacity=c.opacity,l.mesh.visible=c.delay===0}}spawnBiteSlash(t,e,i,s){const a=this.atlas.biteSlashFrames;if(!a.length)return;const r=this.acquireSpriteVfx();if(r){const o=(Math.random()>.5?1:-1)*(.35+Math.random()*.35);r.active=!0,r.frames=a,r.delay=0,r.age=0,r.life=.26,r.startScaleX=1.05,r.startScaleY=1.05,r.endScaleX=1.72,r.endScaleY=1.72,r.vx=0,r.vy=-.25,r.vz=.7,r.rotStart=o,r.rotEnd=o*1.15,r.baseOpacity=.92,r.mat.map=a[0],r.mat.color.setHex(s),r.mat.blending=Ei,r.mat.rotation=o,r.mat.opacity=r.baseOpacity,r.mat.needsUpdate=!0,r.sprite.position.set(t,e,i+.42),r.sprite.scale.set(r.startScaleX,r.startScaleY,1),r.sprite.visible=!0}this.spawnImpactBurst(t,e,i+.32,s,6,4.2)}triggerShake(t,e=.16){(t>=this.shakeAmp||this.shakeTime<=0)&&(this.shakeAmp=Math.max(this.shakeAmp,t),this.shakeDuration=Math.max(.05,e),this.shakeTime=Math.max(this.shakeTime,e))}projectToScreen(t,e,i){this.projVec.set(t,e,i),this.projVec.project(this.camera);const s=this.container.clientWidth,a=this.container.clientHeight;return{x:(this.projVec.x*.5+.5)*s,y:(-this.projVec.y*.5+.5)*a,visible:this.projVec.z<1}}render(t,e,i,s){const a=Math.min(.05,Math.max(.001,i)),r=t.phase==="title";for(const h of Pn)r?this.handRigs[h].root.visible=!1:C3(this.handRigs[h],e.hands[h],a);this.aliveEnemyIds.clear();for(const h of t.enemies){this.aliveEnemyIds.add(h.id);let d=this.enemyRigs.get(h.id);d||(d=P3(h,this.atlas),this.enemyRigs.set(h.id,d),this.scene.add(d.root)),L3(d,h,s);const p=d.hpGroup;p?p.visible=!r:(d.hpBarFill.visible=!r,r&&(d.armorBarFill.visible=!1)),r&&(d.warningSprite.visible=!1,d.dizzySprite.visible=!1)}for(const[h,d]of this.enemyRigs.entries())this.aliveEnemyIds.has(h)||(this.scene.remove(d.root),this.enemyRigs.delete(h));this.aliveProjIds.clear();for(const h of t.projectiles){if(!h.alive)continue;this.aliveProjIds.add(h.id);let d=this.projectileMeshes.get(h.id);d||(d=D3(h.kind),this.projectileMeshes.set(h.id,d),this.scene.add(d)),d.position.set(h.x,h.y,h.z),d.rotation.y=h.spin,d.rotation.x=.25+Math.sin(h.spin*.5)*.2}for(const[h,d]of this.projectileMeshes.entries())this.aliveProjIds.has(h)||(this.scene.remove(d),this.projectileMeshes.delete(h));for(const h of t.crates){let d=this.crateMeshes.get(h.id);!d&&!h.broken&&(d=I3(this.atlas),this.crateMeshes.set(h.id,d),this.scene.add(d)),d&&(h.broken?(this.scene.remove(d),this.crateMeshes.delete(h.id)):(d.position.set(h.x,h.y,h.z),d.rotation.z=Math.sin(s*38)*h.wobble*.22,d.rotation.x=Math.cos(s*31)*h.wobble*.14))}const o=this.atlas.lavaTexFrames;if(o.length>0){const h=Math.floor(s*8)%o.length;if(h!==this.lastLavaFrame){this.lastLavaFrame=h;const d=o[h];for(const p of this.lavaMaterials)p.map=d,p.emissiveMap=d}}const c=t.activeBoss?1:0;this.bossBlend+=(c-this.bossBlend)*Math.min(1,a*2.8);const l=this.bossBlend>.05?Math.sin(s*5.2)*.14*this.bossBlend:0;this.sunLight.color.copy(this.sunColorNormal).lerp(this.sunColorBoss,this.bossBlend),this.sunLight.intensity=1.95+this.bossBlend*.35+l,this.magmaRimLight.intensity=.85+this.bossBlend*.95+Math.sin(s*7.5)*.18,this.scene.background.copy(this.bgColorNormal).lerp(this.bgColorBoss,this.bossBlend),this.fog.color.copy(this.fogColorNormal).lerp(this.fogColorBoss,this.bossBlend);for(const h of this.lavaVentLights){const d=Math.sin(s*6.8+h.phase)*.55+Math.sin(s*14.3+h.phase*1.9)*.28;h.light.intensity=h.baseIntensity+d+this.bossBlend*1.6,h.crystal.rotation.y=s*.9+h.phase,h.crystal.position.y=1.22+Math.sin(s*3.1+h.phase)*.05}const u=1+this.bossBlend*.75;for(const h of this.swayItems)h.group.rotation.z=h.baseRotZ+Math.sin(s*h.speed*u+h.phase)*h.amp*u,h.group.rotation.x=h.baseRotX+Math.cos(s*h.speed*.75+h.phase)*h.amp*.55;const f=1+this.bossBlend*.85;for(let h=0;h<this.emberData.length;h++){const d=this.emberData[h];d.y+=d.vy*f*a,d.x+=(d.vx+Math.sin(s*2.1+d.phase)*.55)*a,d.y>7.9&&(d.y=-.5,d.x=h<42?(h%2===0?-1:1)*(5.2+Math.random()*4.5):(Math.random()-.5)*18),this.dummy.position.set(d.x,d.y,d.z),this.dummy.rotation.set(s*2.4+d.phase,s*1.8,d.phase);const p=d.scale*(.75+.35*Math.sin(s*8+d.phase));this.dummy.scale.setScalar(p),this.dummy.updateMatrix(),this.embers.setMatrixAt(h,this.dummy.matrix)}this.embers.instanceMatrix.needsUpdate=!0;for(let h=0;h<this.ashData.length;h++){const d=this.ashData[h];d.y+=d.vy*a,d.x+=(d.vx+Math.sin(s*1.3+d.phase)*.3)*a,(d.y<.1||d.x>10.5)&&(d.y=7.4,d.x=-9.5+Math.random()*14),this.dummy.position.set(d.x,d.y,d.z),this.dummy.rotation.set(s+d.phase,s*1.2,d.phase),this.dummy.scale.setScalar(d.scale),this.dummy.updateMatrix(),this.ashMotes.setMatrixAt(h,this.dummy.matrix)}this.ashMotes.instanceMatrix.needsUpdate=!0;for(let h=0;h<this.plumeData.length;h++){const d=this.plumeData[h];d.y+=d.vy*f*a,d.x+=(d.vx+Math.sin(s*.9+d.phase)*.35)*a,d.y>10.9&&(d.y=5.75,d.x=7.45+(Math.random()-.5)*1.1);const p=Math.max(0,Math.min(1,(d.y-5.75)/5.15));this.dummy.position.set(d.x,d.y,d.z),this.dummy.rotation.set(s*.4+d.phase,s*.5,d.phase),this.dummy.scale.setScalar(.65+p*1.55),this.dummy.updateMatrix(),this.volcanoPlume.setMatrixAt(h,this.dummy.matrix)}this.volcanoPlume.instanceMatrix.needsUpdate=!0;for(const h of this.distantPteros){const d=s*h.speed+h.phase,p=h.centerX+Math.cos(d)*h.radiusX,_=h.centerZ+Math.sin(d)*h.radiusZ,g=h.centerY+Math.sin(d*2+h.phase)*.45;h.group.position.set(p,g,_);const m=-Math.sin(d)*h.radiusX*h.speed,M=Math.cos(d)*h.radiusZ*h.speed;h.group.rotation.y=Math.atan2(m,M),h.group.rotation.z=-Math.sin(d)*.24*Math.sign(h.speed);const T=Math.sin(s*h.flapSpeed+h.phase)*.55;h.leftWing.rotation.z=T,h.rightWing.rotation.z=-T}for(const h of this.particles){if(!h.active)continue;if(h.age+=a,h.age>=h.life){h.active=!1,h.mesh.visible=!1;continue}h.vy-=h.gravity*a,h.mesh.position.x+=h.vx*a,h.mesh.position.y+=h.vy*a,h.mesh.position.y<.09&&(h.mesh.position.y=.09,h.vy=Math.abs(h.vy)*.35,h.vx*=.72,h.vz*=.72),h.mesh.position.z+=h.vz*a,h.mesh.rotation.x+=h.rotSpeed*a,h.mesh.rotation.y+=h.rotSpeed*a;const d=1-h.age/h.life;h.mesh.scale.setScalar(Math.max(.01,d*h.baseScale))}for(const h of this.shockRings){if(!h.active)continue;if(h.delay>0){h.delay-=a,h.delay<=0&&(h.mesh.visible=!0);continue}if(h.age+=a,h.age>=h.life){h.active=!1,h.mesh.visible=!1;continue}const d=h.age/h.life,p=1-(1-d)*(1-d);h.mesh.scale.setScalar(h.startScale+p*h.maxScale),h.mat.opacity=(1-d)*h.baseOpacity}for(const h of this.spriteVfx){if(!h.active)continue;if(h.delay>0){h.delay-=a,h.delay<=0&&(h.sprite.visible=!0);continue}if(h.age+=a,h.age>=h.life){h.active=!1,h.sprite.visible=!1;continue}const d=h.age/h.life,p=Math.min(h.frames.length-1,Math.floor(d*h.frames.length)),_=h.frames[p];h.mat.map!==_&&(h.mat.map=_),h.sprite.position.x+=h.vx*a,h.sprite.position.y+=h.vy*a,h.sprite.position.z+=h.vz*a;const g=1-(1-d)*(1-d),m=h.startScaleX+(h.endScaleX-h.startScaleX)*g,M=h.startScaleY+(h.endScaleY-h.startScaleY)*g;h.sprite.scale.set(m,M,1),h.mat.rotation=h.rotStart+(h.rotEnd-h.rotStart)*d,h.mat.opacity=d>.65?h.baseOpacity*(1-(d-.65)/.35):h.baseOpacity}if(this.shakeTime>0){this.shakeTime=Math.max(0,this.shakeTime-a);const h=this.shakeAmp*(this.shakeTime/Math.max(.05,this.shakeDuration));this.camera.position.set(this.baseCamPos.x+(Math.random()-.5)*h,this.baseCamPos.y+(Math.random()-.5)*h,this.baseCamPos.z+(Math.random()-.5)*h*.45),this.shakeTime<=0&&(this.shakeAmp=0)}else this.camera.position.copy(this.baseCamPos);this.camera.lookAt(0,1.55,-1.5),this.renderer.render(this.scene,this.camera)}handleResize(){const t=Math.max(320,this.container.clientWidth),e=Math.max(240,this.container.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)}dispose(){this.resizeObserver.disconnect(),this.atlas.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const dr={raptor:{name:"Velociraptor",hp:135,armor:0,speed:2.85,damage:10,scale:1.04,score:160,baseY:0,hitCenterOffsetY:1.35,stopZ:1.48,windupDur:.72},triceratops:{name:"Armored Triceratops",hp:175,armor:60,speed:1.75,damage:16,scale:1.2,score:340,baseY:0,hitCenterOffsetY:1.35,stopZ:1.25,windupDur:.96},pteranodon:{name:"Sky Pteranodon",hp:120,armor:0,speed:3.1,damage:11,scale:1.04,score:240,baseY:1.72,hitCenterOffsetY:.6,stopZ:.85,windupDur:.78},trex_boss:{name:"T-REX APEX BOSS",hp:360,armor:95,speed:1.9,damage:20,scale:1.46,score:1200,baseY:0,hitCenterOffsetY:1.75,stopZ:1.15,windupDur:1.05}};function As(n,t,e){return n<t?t:n>e?e:n}class N3{scene;audio;phase="title";inputMode="virtual";wave=1;spawnQueue=[];spawnTimer=0;waveClearTimer=0;totalKOs=0;totalScore=0;highScore=0;coopSynergy=0;coopClashFlash=0;hitstopTimer=0;bannerText="";bannerTimer=0;nextEntityId=1;enemies=[];projectiles=[];crates=[];callouts=[];players;handSwingId={"p1-left":0,"p1-right":0,"p2-left":0,"p2-right":0};wasPunching={"p1-left":!1,"p1-right":!1,"p2-left":!1,"p2-right":!1};hitGuardSet=new Set;coopShockwaveCooldown=0;attackCycleByEnemy=new Map;dustTickByEnemy=new Map;titleRoarCooldown=1.6;matchElapsedSec=0;constructor(t,e){this.scene=t,this.audio=e;try{this.highScore=Number(localStorage.getItem("pdb_highscore")||localStorage.getItem("pfd_highscore")||"0")||0}catch{this.highScore=0}this.players={1:this.makePlayer(1,"P1 Azure Raptor"),2:this.makePlayer(2,"P2 Volcano Rex")},this.resetCrates(),this.spawnTitleShowcaseEnemies()}makePlayer(t,e){return{id:t,name:e,hp:100,maxHp:100,combo:0,maxCombo:0,comboTimer:0,score:0,koCount:0,parries:0,isBlocking:!1,hurtFlash:0,guardEnergy:100}}spawnTitleShowcaseEnemies(){this.enemies=[],this.attackCycleByEnemy.clear(),this.dustTickByEnemy.clear();const t=this.createEnemy("raptor",-3.35,-3.05);t.scale=1.18,t.baseY=.68,t.y=.68,t.facingYaw=.46,t.attackKind="bite";const e=this.createEnemy("trex_boss",0,-4.55);e.scale=1.26,e.facingYaw=0,e.attackKind="roar",e.jawOpen=.72;const i=this.createEnemy("pteranodon",3.15,-2.4);i.facingYaw=-.38,i.baseY=2.25,i.y=2.25,i.attackKind="swoop",this.enemies.push(t,e,i)}spawnBossPreview(){const t=this.enemies.find(i=>i.archetype==="trex_boss"&&i.state!=="ko");if(t){t.jawOpen=1,t.squashX=.88,t.squashY=1.18,this.audio.playDinoRoar("trex_boss"),this.scene.spawnRoarRing(t.x,2.2,t.z+.5,16347926,5.4),this.scene.triggerShake(.32,.25);return}const e=this.createEnemy("trex_boss",0,-2.6);e.attackKind="roar",e.jawOpen=.95,this.enemies.push(e),this.audio.playDinoRoar("trex_boss"),this.audio.playStomp(),this.scene.spawnRoarRing(e.x,2.2,e.z+.5,16347926,5.8),this.scene.spawnDustPuff(e.x,.14,e.z,2),this.scene.triggerShake(.36,.28),this.showBanner("T-REX APEX BOSS ENTERS THE CANYON!",1.7)}startNewGame(t){this.inputMode=t,this.phase="playing",this.wave=1,this.matchElapsedSec=0,this.totalKOs=0,this.totalScore=0,this.coopSynergy=15,this.coopClashFlash=0,this.hitstopTimer=0,this.enemies=[],this.projectiles=[],this.callouts=[],this.hitGuardSet.clear(),this.attackCycleByEnemy.clear(),this.dustTickByEnemy.clear(),this.players[1]=this.makePlayer(1,"P1 Azure Raptor"),this.players[2]=this.makePlayer(2,"P2 Volcano Rex"),this.resetCrates(),this.beginWave(1)}setInputMode(t){this.inputMode=t}togglePause(){this.phase==="playing"?this.phase="paused":this.phase==="paused"&&(this.phase="playing")}getPhase(){return this.phase}getEnemies(){return this.enemies}resetCrates(){this.crates=[{id:this.nextEntityId++,x:-4.4,y:.52,z:.4,hp:25,broken:!1,wobble:0},{id:this.nextEntityId++,x:4.4,y:.52,z:.4,hp:25,broken:!1,wobble:0},{id:this.nextEntityId++,x:-4.2,y:.52,z:-3.2,hp:25,broken:!1,wobble:0},{id:this.nextEntityId++,x:4.2,y:.52,z:-3.2,hp:25,broken:!1,wobble:0}]}beginWave(t){if(this.wave=t,this.spawnQueue=[],t%3===0)this.spawnQueue.push("trex_boss","raptor","pteranodon","triceratops"),this.showBanner(`WAVE ${t} — T-REX APEX BOSS!`,1.7);else if(t===1)this.spawnQueue.push("raptor","triceratops","pteranodon","raptor","triceratops"),this.showBanner("WAVE 1 — DINO PACK! BRAWL WITH ALL 4 HANDS!",1.5);else if(t===2)this.spawnQueue.push("triceratops","pteranodon","raptor","pteranodon","triceratops"),this.showBanner("WAVE 2 — TRICERATOPS CHARGE & SKY PTERANODONS!",1.5);else{const i=4+Math.min(6,t),s=["raptor","pteranodon","triceratops"];for(let a=0;a<i;a++)this.spawnQueue.push(s[(a+t)%s.length]);this.showBanner(`WAVE ${t} — PREHISTORIC STAMPEDE!`,1.5)}if(this.spawnQueue.length>=2){const i=this.spawnQueue.shift(),s=this.spawnQueue.shift(),a=i==="trex_boss"?-.65:-2.1,r=i==="trex_boss"?-2.6:-2,o=this.createEnemy(i,a,r);o.targetPlayer=1;const c=this.createEnemy(s,2.1,-2.05);c.targetPlayer=2,this.enemies.push(o,c),this.scene.spawnDustPuff(o.x,.14,o.z,i==="trex_boss"?1.9:1),this.scene.spawnDustPuff(c.x,.14,c.z,1),i==="trex_boss"?(this.audio.playDinoRoar("trex_boss"),this.audio.playStomp(),this.scene.spawnRoarRing(o.x,2.2,o.z+.5,16347926,5.4),this.scene.triggerShake(.32,.25)):this.audio.playDinoRoar(i)}this.spawnTimer=t===1?.7:1.15,this.audio.playWaveStart()}defaultAttackKindFor(t){return t==="triceratops"?"charge":t==="pteranodon"?"swoop":"bite"}pickNextAttackKind(t){const e=(this.attackCycleByEnemy.get(t.id)??0)+1;if(this.attackCycleByEnemy.set(t.id,e),t.archetype==="raptor")return e%2===0?"claw":"bite";if(t.archetype==="triceratops")return e%3===0?"stomp":"charge";if(t.archetype==="pteranodon")return"swoop";const i=["bite","roar","stomp"];return i[(e-1)%i.length]}createEnemy(t,e,i){const s=dr[t],a=1+(this.wave-1)*.14,r=Math.round(s.hp*a),o=Math.round(s.armor*(1+(this.wave-1)*.1));return{id:this.nextEntityId++,archetype:t,name:s.name,x:e,y:s.baseY,z:i,vx:0,vy:0,vz:0,facingYaw:0,hp:r,maxHp:r,armor:o,maxArmor:o,state:"approach",stateTimer:.45+Math.random()*.55,targetPlayer:e<0?1:2,hitFlash:0,attackTelegraph:0,attackHitDone:!1,scale:s.scale,koTimer:0,animTime:Math.random()*3,jawOpen:.12,tailPhase:Math.random()*Math.PI*2,wingPhase:Math.random()*Math.PI*2,squashX:1,squashY:1,whiteFlash:0,hitDirX:0,hitDirY:0,attackKind:this.defaultAttackKindFor(t),baseY:s.baseY}}getEnemyHitCenterY(t){const e=dr[t.archetype];return t.archetype==="pteranodon"?t.y+e.hitCenterOffsetY:t.y+e.hitCenterOffsetY*t.scale}showBanner(t,e){this.bannerText=t,this.bannerTimer=e}addCallout(t,e,i,s,a,r=1,o){this.callouts.push({id:this.nextEntityId++,text:t,subtext:o,color:e,worldX:i,worldY:s,worldZ:a,age:0,duration:.92,scale:r}),this.callouts.length>18&&this.callouts.shift()}triggerCoopShockwave(){if(this.phase==="playing"&&!(this.coopSynergy<100||this.coopShockwaveCooldown>0)){this.coopSynergy=0,this.coopShockwaveCooldown=1.6,this.coopClashFlash=.65,this.audio.playCoopSmash(),this.audio.playStomp(),this.scene.spawnRoarRing(0,1.7,1.5,16707722,7.6),this.scene.spawnShockRing(0,1.4,1.8,16347926,7.2),this.scene.spawnPixelBurst(0,1.9,1.2,"coop",16707722),this.scene.spawnImpactBurst(0,1.8,1.2,16638023,28,9.5),this.scene.spawnDustPuff(-2.1,.14,.5,1.8),this.scene.spawnDustPuff(2.1,.14,.5,1.8),this.scene.triggerShake(.48,.3),this.showBanner("4-HAND EXTINCTION SHOCKWAVE!",1.9);for(const t of this.enemies)t.state!=="ko"&&(t.armor>0&&(t.armor=0,this.scene.spawnPixelBurst(t.x,this.getEnemyHitCenterY(t),t.z+.3,"armor_break",16498468)),this.damageEnemy(t,78,1,"coop_smash",(t.x>=0?1:-1)*4.8,6.4,-6));for(const t of this.projectiles)t.alive=!1}}update(t,e,i,s){const a=Math.min(.05,Math.max(.001,t));this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-a)),this.coopClashFlash>0&&(this.coopClashFlash=Math.max(0,this.coopClashFlash-a)),this.coopShockwaveCooldown>0&&(this.coopShockwaveCooldown=Math.max(0,this.coopShockwaveCooldown-a));for(let o=this.callouts.length-1;o>=0;o--)this.callouts[o].age+=a,this.callouts[o].worldY+=a*1.1,this.callouts[o].age>=this.callouts[o].duration&&this.callouts.splice(o,1);if(this.phase==="title")return this.updateTitleShowcase(a,i),this.buildSnapshot(s);if(this.phase==="paused"||this.phase==="gameover")return this.buildSnapshot(s);if(this.phase==="playing"&&(this.matchElapsedSec+=a),this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-a);for(const o of this.enemies)o.whiteFlash>0&&(o.whiteFlash=Math.max(0,o.whiteFlash-a*.5));return this.buildSnapshot(s)}this.updatePlayerGuardStates(a,e),this.updateHandSwingsAndCollisions(e,i),this.updateSpawning(a),this.updateEnemies(a,e,i),this.updateProjectiles(a,e,i);for(const o of this.crates)o.wobble>0&&(o.wobble=Math.max(0,o.wobble-a*4));const r=this.enemies.filter(o=>o.state!=="ko").length;if(this.phase==="playing"&&this.spawnQueue.length===0&&r===0?(this.phase="wave_clear",this.waveClearTimer=1.8,this.players[1].hp=Math.min(this.players[1].maxHp,this.players[1].hp+25),this.players[2].hp=Math.min(this.players[2].maxHp,this.players[2].hp+25),this.resetCrates(),this.showBanner(`WAVE ${this.wave} EXTINCT! +25 HP HEALED`,1.5)):this.phase==="wave_clear"&&(this.waveClearTimer-=a,this.waveClearTimer<=0&&(this.phase="playing",this.beginWave(this.wave+1))),this.totalScore>this.highScore){this.highScore=this.totalScore;try{localStorage.setItem("pdb_highscore",String(this.highScore))}catch{}}return this.buildSnapshot(s)}updateTitleShowcase(t,e){const i=e*.001;this.titleRoarCooldown-=t;for(const s of this.enemies)if(s.animTime+=t,s.tailPhase+=t*(s.archetype==="raptor"?6.5:4.2),s.wingPhase+=t*8.6,s.archetype==="trex_boss"){const a=Math.sin(i*1.45),r=a>.35;s.state=r?"windup":"strafe",s.attackKind="roar",s.attackTelegraph=r?As((a-.35)/.65,0,1):0,s.jawOpen=r?.38+s.attackTelegraph*.62:.22+Math.max(0,Math.sin(i*3.1))*.22,s.facingYaw=Math.sin(i*.9)*.24,s.squashX=r?.96:1+Math.sin(i*2.8)*.025,s.squashY=r?1.05:1-Math.sin(i*2.8)*.025,r&&this.titleRoarCooldown<=0&&(this.titleRoarCooldown=4.2,this.scene.spawnRoarRing(s.x,2.35,s.z+.65,16347926,4.2))}else s.archetype==="pteranodon"?(s.state="strafe",s.attackKind="swoop",s.x=3.15+Math.sin(i*1.35)*.35,s.baseY=2.25+Math.sin(i*2.6)*.26,s.y=s.baseY,s.z=-2.4+Math.cos(i*1.35)*.32,s.facingYaw=-.38+Math.cos(i*1.35)*.2,s.jawOpen=.22+Math.max(0,Math.sin(i*4.2))*.45,s.squashX=1+Math.sin(s.wingPhase)*.05,s.squashY=1-Math.sin(s.wingPhase)*.05):(s.state="strafe",s.attackKind="bite",s.x=-3.35+Math.sin(i*1.8)*.22,s.baseY=.68,s.y=.68+Math.abs(Math.sin(i*2.6))*.14,s.facingYaw=.46+Math.sin(i*1.9)*.18,s.jawOpen=.2+Math.pow(Math.max(0,Math.sin(i*3.4)),2)*.65,s.squashX=1+Math.sin(i*5.2)*.04,s.squashY=1-Math.sin(i*5.2)*.04)}updatePlayerGuardStates(t,e){for(const i of[1,2]){const s=this.players[i];s.hurtFlash>0&&(s.hurtFlash=Math.max(0,s.hurtFlash-t*3)),s.comboTimer>0&&(s.comboTimer-=t,s.comboTimer<=0&&(s.combo=0));const a=e.hands[i===1?"p1-left":"p2-left"],r=e.hands[i===1?"p1-right":"p2-right"];s.isBlocking=a.detected&&a.isBlocking||r.detected&&r.isBlocking,s.isBlocking?s.guardEnergy=Math.max(0,s.guardEnergy-t*16):s.guardEnergy=Math.min(100,s.guardEnergy+t*24)}}updateHandSwingsAndCollisions(t,e){let i=!1;for(const s of Pn){const a=t.hands[s],r=a.detected&&a.punchTimer>0&&a.punchType!=="none";if(r&&!this.wasPunching[s]&&(this.handSwingId[s]++,this.audio.playWhoosh(),this.spawnSwingSmearVfx(a),this.hitGuardSet.size>180&&this.hitGuardSet.clear()),this.wasPunching[s]=r,!r)continue;a.punchType==="coop_smash"&&(i=!0);const o=`${s}:${this.handSwingId[s]}`;for(const c of this.enemies){if(c.state==="ko")continue;const l=`${o}:e:${c.id}`;if(this.hitGuardSet.has(l))continue;const u=this.getEnemyHitCenterY(c),f=a.worldX-c.x,h=a.worldY-u,d=a.worldZ-c.z,p=a.source==="webcam",_=p?.55:0,g=p?.45:0,m=(c.archetype==="pteranodon"?1.85:1.7)*c.scale+(a.punchType==="coop_smash"?.75:0)+_,M=(c.archetype==="pteranodon"?1.95:1.65*c.scale)+g,T=p?-2.25:-1.45;Math.hypot(f,d)<m&&Math.abs(h)<M&&c.z>T&&(this.hitGuardSet.add(l),this.resolveHandHitOnEnemy(a,c))}for(const c of this.projectiles){if(!c.alive||c.reflected)continue;Math.hypot(a.worldX-c.x,a.worldY-c.y,a.worldZ-c.z)<1.65&&(c.reflected=!0,c.ownerPlayer=a.playerId,c.vz=-12,c.vy=.8,c.vx=(a.worldX-c.x)*-2,this.audio.playParry(!0),this.scene.spawnPixelBurst(c.x,c.y,c.z,"parry",3718648),this.scene.spawnImpactBurst(c.x,c.y,c.z,3718648,10,6),this.addCallout("VENOM SWAT!","#38bdf8",c.x,c.y+.5,c.z,1.18),this.addScore(a.playerId,130),this.coopSynergy=Math.min(100,this.coopSynergy+14))}for(const c of this.crates){if(c.broken)continue;const l=`${o}:c:${c.id}`;if(this.hitGuardSet.has(l))continue;Math.hypot(a.worldX-c.x,a.worldZ-c.z)<1.38&&(this.hitGuardSet.add(l),this.hitCrate(c,a.playerId,15))}}i&&this.coopSynergy>=100&&this.coopShockwaveCooldown<=0&&!(this.inputMode==="auto_demo"&&this.matchElapsedSec<3.5)&&this.triggerCoopShockwave()}spawnSwingSmearVfx(t){const e=t.punchType;if(e==="none")return;const i=this.inputMode==="auto_demo"&&this.matchElapsedSec<3.5&&e==="coop_smash"?"hook":e,s=i==="coop_smash"?"coop":i,a=i==="coop_smash"?16707722:i==="uppercut"?16498468:t.playerId===1?3718648:16478597,r=t.side==="left"?1:-1;let o=r*.45,c=.25;i==="hook"?(o=Math.abs(t.vx)>.2?Math.sign(t.vx):r,c=.12):i==="uppercut"?(o=r*.25,c=1):i==="coop_smash"&&(o=r*.55,c=.72),this.scene.spawnPunchSmear(t.worldX,t.worldY,t.worldZ-.45,o,c,a,s)}resolveHandHitOnEnemy(t,e){const i=this.players[t.playerId],s=t.punchType==="none"?"jab":t.punchType,a=this.inputMode==="auto_demo"&&this.matchElapsedSec<3.5&&s==="coop_smash"?e.armor>0?"uppercut":"hook":s,o=Math.round((a==="coop_smash"?46:a==="uppercut"?34:a==="hook"?26:21)*(.85+t.punchPower*.28)),c=a==="hook"?t.vx>=0?5:-5:(e.x-t.worldX)*1.15,l=a==="uppercut"?7.8:a==="coop_smash"?4.8:1.9,u=a==="coop_smash"?-4.9:a==="jab"?-2.9:-2.3,f=this.getEnemyHitCenterY(e);if(a==="uppercut"||a==="coop_smash"){if(e.armor>0){const p=e.armor>0;e.armor=Math.max(0,e.armor-(a==="coop_smash"?60:38)),p&&e.armor===0?(this.audio.playArmorClank(!0),this.scene.spawnPixelBurst(e.x,f,e.z+.4,"armor_break",16498468),this.scene.spawnShockRing(e.x,f,e.z,16498468,3.6),this.addCallout("ARMOR SHATTER!","#fbbf24",e.x,f+1,e.z,1.32)):this.audio.playArmorClank(!1)}this.audio.playUppercut()}else e.armor>0&&this.audio.playArmorClank(!1);this.damageEnemy(e,o,t.playerId,a,c,l,u),a==="coop_smash"?(this.coopClashFlash=.28,this.scene.spawnShockRing(e.x,f,e.z,16707722,4),this.audio.playCoopSmash(),this.coopSynergy=Math.min(100,this.coopSynergy+18)):this.coopSynergy=Math.min(100,this.coopSynergy+(e.state==="stunned"?13:8));const h=t.playerId===1?2:1,d=this.players[h];d.hp<=0&&i.combo>0&&i.combo%4===0&&(d.hp=45,this.showBanner(`${d.name} REVIVED BY CO-OP COMBO!`,1.8))}damageEnemy(t,e,i,s,a,r,o){const c=this.players[i],l=t.armor>0&&s!=="uppercut"&&s!=="coop_smash"?.52:1,u=Math.max(6,Math.round(e*l));t.hp=Math.max(0,t.hp-u),t.hitFlash=.22,t.whiteFlash=s==="coop_smash"?.085:s==="uppercut"?.07:.055,t.hitDirX=As(a/4.2,-1,1),t.hitDirY=As(r/6.5,-1,1),t.jawOpen=.96,t.attackTelegraph=0,s==="uppercut"?(t.squashX=.74,t.squashY=1.38):s==="coop_smash"?(t.squashX=1.4,t.squashY=.68):s==="hook"?(t.squashX=1.3,t.squashY=.78):(t.squashX=1.22,t.squashY=.84),c.combo++,c.comboTimer=2.8,c.combo>c.maxCombo&&(c.maxCombo=c.combo),this.addScore(i,u*(1+Math.min(4,Math.floor(c.combo/4))));const f=this.getEnemyHitCenterY(t),h=s==="coop_smash"?16707722:s==="uppercut"?16096779:s==="parry"||i===1?3718648:16478597,d=s==="coop_smash"?"coop":s==="parry"?"parry":s==="uppercut"||s==="hook"?"heavy":"hit";this.scene.spawnPixelBurst(t.x,f,t.z+.45,d,h),this.scene.spawnImpactBurst(t.x,f,t.z+.35,h,s==="coop_smash"?18:11,6.4),this.scene.triggerShake(s==="coop_smash"?.34:s==="uppercut"?.22:.12,.14),this.hitstopTimer=s==="coop_smash"?.05:s==="uppercut"?.036:.022,this.audio.playHit(s!=="jab",c.combo);const p=t.archetype==="pteranodon",_=s==="coop_smash"?`EXTINCTION SMASH! ${u}`:s==="uppercut"?p?`SKY SWAT! ${u}`:`UPPERCUT! ${u}`:s==="hook"?`DINO HOOK! ${u}`:s==="parry"?`DEFLECT! ${u}`:`CHOMP CRUSH! ${u}`,g=s==="coop_smash"?"#fef08a":s==="uppercut"?"#fbbf24":i===1?"#7dd3fc":"#fda4af";if(this.addCallout(_,g,t.x,f+.85,t.z,s==="coop_smash"?1.32:1.02),t.hp<=0){t.state="ko",t.koTimer=0,t.vx=a*1.15,t.vy=Math.max(4.6,r),t.vz=Math.min(-3.8,o),t.squashX=1.32,t.squashY=.72,t.jawOpen=1,this.totalKOs++,c.koCount++,this.addScore(i,dr[t.archetype].score),this.audio.playKO(),this.scene.spawnPixelBurst(t.x,f,t.z+.3,"coop",16638023),this.scene.spawnShockRing(t.x,f,t.z,16707722,3.6),this.scene.spawnDustPuff(t.x,.14,t.z,1.5*t.scale),this.addCallout("EXTINCT K.O.!","#fde047",t.x,f+1.35,t.z,1.48);return}const m=r>4.2&&t.archetype!=="trex_boss";t.vx=a,t.vy=t.archetype==="trex_boss"?r*.28:t.archetype==="pteranodon"?r*.55:r,t.vz=t.archetype==="trex_boss"?o*.45:o,t.state=m?"launched":"hurt",t.stateTimer=m?.72:.34}hitCrate(t,e,i){t.hp-=i,t.wobble=1,this.scene.spawnPixelBurst(t.x,t.y+.45,t.z+.2,"amber",16096779),this.scene.spawnImpactBurst(t.x,t.y+.4,t.z,14251782,8,5),t.hp<=0&&(t.broken=!0,this.audio.playCrateBreak(),this.scene.spawnPixelBurst(t.x,t.y+.55,t.z+.2,"amber",16638023),this.scene.spawnImpactBurst(t.x,t.y+.5,t.z,16096779,16,7.2),this.scene.spawnDustPuff(t.x,.15,t.z,1.35),this.players[e].hp=Math.min(this.players[e].maxHp,this.players[e].hp+12),this.addScore(e,120),this.addCallout("+12 HP AMBER!","#4ade80",t.x,t.y+1.25,t.z,1.15))}updateSpawning(t){const e=this.enemies.filter(s=>s.state!=="ko").length,i=Math.min(4,3+Math.floor((this.wave-1)/2));if(!(this.spawnQueue.length===0||e>=i)&&(this.spawnTimer-=t,this.spawnTimer<=0)){const s=this.spawnQueue.shift(),a=s==="trex_boss"?0:s==="pteranodon"?(Math.random()-.5)*2.2:(Math.random()-.5)*6.4,r=s==="pteranodon"?-3.8:-5.2,o=this.createEnemy(s,a,r);this.enemies.push(o),s==="trex_boss"?(this.audio.playDinoRoar("trex_boss"),this.audio.playStomp(),this.scene.spawnRoarRing(o.x,2.2,o.z+.5,16347926,5.4),this.scene.spawnDustPuff(o.x,.14,o.z,2),this.scene.triggerShake(.32,.26)):(this.audio.playDinoRoar(s),s!=="pteranodon"&&this.scene.spawnDustPuff(o.x,.12,o.z,1.1*o.scale)),this.spawnTimer=1.5}}updateEnemies(t,e,i){for(let s=this.enemies.length-1;s>=0;s--){const a=this.enemies[s],r=dr[a.archetype],o=a.archetype==="pteranodon",c=a.archetype==="trex_boss"&&a.hp<=a.maxHp*.5,l=c?1.24:1;a.animTime+=t,a.hitFlash>0&&(a.hitFlash=Math.max(0,a.hitFlash-t)),a.whiteFlash>0&&(a.whiteFlash=Math.max(0,a.whiteFlash-t)),a.hitDirX*=Math.pow(.04,t),a.hitDirY*=Math.pow(.04,t);const u=a.state==="attack"?14.5:a.state==="windup"?9.8:a.state==="hurt"||a.state==="launched"?16:5.4*l;a.tailPhase+=t*u;const f=a.state==="attack"?18:a.state==="windup"?14:a.state==="hurt"||a.state==="launched"?16.5:8.8;if(a.wingPhase+=t*f,a.state==="ko"){a.koTimer+=t;const m=a.y;a.vy-=17*t,a.x+=a.vx*t,a.y=Math.max(0,a.y+a.vy*t),a.z+=a.vz*t,a.vx*=.94,a.vz*=.94,a.jawOpen=.92,m>.15&&a.y<=.01?(a.squashX=1.38,a.squashY=.65,this.scene.spawnDustPuff(a.x,.12,a.z,1.45*a.scale)):(a.squashX+=(1-a.squashX)*Math.min(1,t*8),a.squashY+=(1-a.squashY)*Math.min(1,t*8)),a.koTimer>1.18&&(this.attackCycleByEnemy.delete(a.id),this.dustTickByEnemy.delete(a.id),this.enemies.splice(s,1));continue}if(o){let m=r.baseY+Math.sin(a.animTime*3.3+a.id)*.22;a.state==="windup"?m=2.22+a.attackTelegraph*.22:a.state==="attack"?m=1.12:a.state==="stunned"&&(m=1.32+Math.sin(a.animTime*6.5)*.12),a.baseY=m,a.y+=a.vy*t,a.vy*=Math.pow(.08,t);const M=a.state==="launched"?4.2:9.5;a.y+=(a.baseY-a.y)*Math.min(1,t*M),a.y=As(a.y,.85,3.25),a.state==="launched"&&a.stateTimer<=.2&&(a.state="stunned",a.stateTimer=.55)}else(a.y>0||a.vy>0)&&(a.vy-=18*t,a.y+=a.vy*t,a.y<=0&&(a.y=0,a.vy=0,a.squashX=1.3,a.squashY=.72,this.scene.spawnDustPuff(a.x,.12,a.z,1.2*a.scale),(a.archetype==="triceratops"||a.archetype==="trex_boss")&&this.audio.playStomp(),a.state==="launched"&&(a.state="stunned",a.stateTimer=.58)));a.x+=a.vx*t,a.z+=a.vz*t,a.vx*=Math.pow(.06,t),a.vz*=Math.pow(.06,t);for(const m of this.crates)!m.broken&&Math.hypot(a.x-m.x,a.z-m.z)<1.2&&Math.abs(a.vx)>2.2&&(this.hitCrate(m,1,30),a.hp=Math.max(1,a.hp-22),a.whiteFlash=.06,this.addCallout("AMBER CRASH! 22","#fbbf24",m.x,1.9,m.z,1.18));a.x=As(a.x,-4.8,4.8),a.z=As(a.z,-6.2,2.2);const h=a.targetPlayer===1?-1.85:1.85;a.facingYaw=Math.atan2(h-a.x,5.2-a.z)*.45;let d=1+Math.sin(a.animTime*4.2+a.id)*.03,p=1-Math.sin(a.animTime*4.2+a.id)*.03,_=.12+Math.max(0,Math.sin(a.animTime*3.8+a.id))*.16;a.state==="windup"?a.attackKind==="roar"?(d=.9,p=1.16,_=.35+a.attackTelegraph*.65):a.attackKind==="swoop"?(d=.92,p=1.12,_=.25+a.attackTelegraph*.7):a.attackKind==="charge"||a.attackKind==="stomp"?(d=1.16,p=.82,_=.2+a.attackTelegraph*.55):(d=1.13,p=.85,_=.25+a.attackTelegraph*.72):a.state==="attack"?a.attackKind==="roar"?(d=.88,p=1.18,_=1):a.attackKind==="bite"?(d=1.15,p=.88,_=a.stateTimer>.16?.95:.08):(d=1.18,p=.84,_=.65):a.state==="launched"?(d=.84,p=1.24,_=.9):a.state==="hurt"?_=.86:a.state==="stunned"&&(d=1.06,p=.93,_=.38+Math.sin(a.animTime*7.2)*.14);const g=Math.min(1,t*11.5);if(a.squashX+=(d-a.squashX)*g,a.squashY+=(p-a.squashY)*g,a.jawOpen+=(_-a.jawOpen)*Math.min(1,t*15),a.stateTimer-=t,a.state==="hurt"||a.state==="stunned"||a.state==="launched"){a.stateTimer<=0&&(o||a.y<=.01)&&(a.state="approach",a.stateTimer=.4);continue}if(a.state==="approach"){const m=h-a.x,M=r.stopZ-a.z,T=Math.hypot(m,M);T>.35?(a.x+=m/T*r.speed*l*t,a.z+=M/T*r.speed*l*t,o||this.maybeEmitStepDust(a,t,.48)):(a.state="strafe",a.stateTimer=(c?.48:.65)+Math.random()*.55),a.archetype==="pteranodon"&&a.z>-2.8&&a.stateTimer<=0&&(this.throwDinoProjectile(a),a.stateTimer=2.45)}else if(a.state==="strafe"){if(a.x+=Math.sin(i*.004+a.id)*r.speed*.62*l*t,a.archetype==="pteranodon"&&Math.random()<t*.35&&this.projectiles.length<3&&this.throwDinoProjectile(a),a.stateTimer<=0){a.state="windup",a.attackKind=this.pickNextAttackKind(a),a.attackTelegraph=0,a.attackHitDone=!1;const m=r.windupDur*(c?.85:1);a.stateTimer=m,this.onWindupStart(a)}}else if(a.state==="windup"){const m=r.windupDur*(c?.85:1);a.attackTelegraph=As(1-a.stateTimer/Math.max(.1,m),0,1),(a.attackKind==="charge"||a.attackKind==="stomp")&&this.maybeEmitStepDust(a,t,.28),a.stateTimer<=0&&(a.state="attack",a.stateTimer=a.attackKind==="roar"?.42:.3)}else a.state==="attack"&&(a.attackHitDone||(a.attackHitDone=!0,this.executeDinoAttack(a,e,i)),a.stateTimer<=0&&(a.state="strafe",a.stateTimer=(c?.72:.95)+Math.random()*.65,a.targetPlayer=a.x<0?1:2))}}maybeEmitStepDust(t,e,i){const s=(this.dustTickByEnemy.get(t.id)??0)-e;s<=0?(this.dustTickByEnemy.set(t.id,i),this.scene.spawnDustPuff(t.x,.1,t.z,.75*t.scale),(t.archetype==="trex_boss"||t.archetype==="triceratops")&&this.audio.playStomp()):this.dustTickByEnemy.set(t.id,s)}onWindupStart(t){t.archetype==="trex_boss"?(this.audio.playDinoRoar("trex_boss"),t.attackKind==="roar"&&this.scene.spawnRoarRing(t.x,2.2,t.z+.55,16347926,3.4)):t.archetype==="triceratops"?(this.audio.playDinoRoar("triceratops"),this.scene.spawnDustPuff(t.x,.12,t.z,1.15)):t.archetype==="pteranodon"?this.audio.playDinoRoar("pteranodon"):(this.audio.playDinoRoar("raptor"),this.scene.spawnDustPuff(t.x,.1,t.z,.85))}executeDinoAttack(t,e,i){const s=this.getEnemyHitCenterY(t);if(t.attackKind==="roar"){t.squashX=.86,t.squashY=1.2,t.jawOpen=1,this.audio.playDinoRoar(t.archetype),this.scene.spawnRoarRing(t.x,s+.45,t.z+.6,16347926,6),this.scene.spawnDustPuff(t.x,.15,t.z+.4,1.9),this.scene.triggerShake(.32,.25),this.resolveEnemyStrikeOnPlayer(t,1,e,i),this.resolveEnemyStrikeOnPlayer(t,2,e,i);return}if(t.attackKind==="stomp"){t.squashX=1.34,t.squashY=.7,this.audio.playStomp(),this.scene.spawnDustPuff(t.x,.14,t.z+.35,1.75*t.scale),this.scene.spawnShockRing(t.x,.18,t.z+.2,16347926,4.2),this.scene.triggerShake(.34,.24),this.resolveEnemyStrikeOnPlayer(t,t.targetPlayer,e,i);return}if(t.attackKind==="charge"){t.vz+=2.6,t.squashX=1.24,t.squashY=.8,this.audio.playStomp(),this.scene.spawnDustPuff(t.x,.14,t.z,1.45),this.scene.spawnBiteSlash(t.x,s,t.z+.75,16096779),this.resolveEnemyStrikeOnPlayer(t,t.targetPlayer,e,i);return}if(t.attackKind==="swoop"){t.vz+=2.2,t.squashX=1.18,t.squashY=.84,this.scene.spawnBiteSlash(t.x,t.y+.25,t.z+.7,15680580),this.resolveEnemyStrikeOnPlayer(t,t.targetPlayer,e,i);return}t.vz+=1.6,t.squashX=1.18,t.squashY=.85;const a=t.archetype==="trex_boss"?16347926:2278750;this.scene.spawnBiteSlash(t.x,s+.15,t.z+.75,a),this.resolveEnemyStrikeOnPlayer(t,t.targetPlayer,e,i)}throwDinoProjectile(t){const e=t.targetPlayer===1?-1.8:1.8,i=t.archetype==="pteranodon"?t.y+.25:1.85,s=1.75,a=e-t.x,r=s-i,o=4-t.z,c=Math.max(.5,Math.hypot(a,r,o)),l=5.6;t.jawOpen=.92,this.audio.playDinoRoar("pteranodon"),this.projectiles.push({id:this.nextEntityId++,x:t.x,y:i,z:t.z+.55,vx:a/c*l,vy:r/c*l,vz:o/c*l,spin:0,reflected:!1,ownerPlayer:null,damage:10,alive:!0,kind:Math.random()<.65?"venom":"bone"})}resolveEnemyStrikeOnPlayer(t,e,i,s){const a=this.players[e];if(a.hp<=0)return;const r=i.hands[e===1?"p1-left":"p2-left"],o=i.hands[e===1?"p1-right":"p2-right"],c=r.detected&&r.isBlocking?r:o.detected&&o.isBlocking?o:null,l=dr[t.archetype],u=this.getEnemyHitCenterY(t);if(c&&a.guardEnergy>8){const p=s-c.blockStartedAt<=440;if(a.parries++,p)this.audio.playParry(!0),this.scene.spawnPixelBurst(c.worldX,c.worldY,c.worldZ-.35,"parry",3718648),this.scene.spawnShockRing(c.worldX,c.worldY,c.worldZ-.5,3718648,3.6),this.scene.spawnImpactBurst(t.x,u,t.z,16707722,14,7),this.addCallout("CHOMP PARRY!","#fde047",t.x,u+1,t.z,1.38),this.addScore(e,180),this.coopSynergy=Math.min(100,this.coopSynergy+22),t.state="stunned",t.stateTimer=2.05,t.vz=-3.2,t.whiteFlash=.065,t.squashX=1.28,t.squashY=.76;else{this.audio.playParry(!1);const _=Math.max(1,Math.round(l.damage*.18));a.hp=Math.max(1,a.hp-_),this.scene.spawnPixelBurst(c.worldX,c.worldY,c.worldZ-.3,"parry",3718648),this.scene.spawnImpactBurst(c.worldX,c.worldY,c.worldZ-.3,3718648,8,4.5),this.addCallout("GUARD BLOCK!","#38bdf8",t.x,u+.75,t.z,1.06)}return}const f=t.attackKind==="roar"?Math.round(l.damage*.7):l.damage;a.hp=Math.max(0,a.hp-f),a.hurtFlash=1,a.combo=0,this.audio.playHurt(),this.scene.triggerShake(.28,.22),this.addCallout(`-${f} HP`,"#ef4444",t.x,u+.6,t.z+.8,1.15);const h=this.players[1].hp<=0&&this.players[2].hp<=0,d=this.inputMode==="webcam"&&i.p2HandsDetected===0&&this.players[1].hp<=0;(h||d)&&(this.phase="gameover",this.showBanner("EXTINCTION — RISE AGAIN!",5))}updateProjectiles(t,e,i){for(let s=this.projectiles.length-1;s>=0;s--){const a=this.projectiles[s];if(!a.alive){this.projectiles.splice(s,1);continue}if(a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.spin+=t*22,a.reflected){for(const r of this.enemies){if(r.state==="ko")continue;const o=this.getEnemyHitCenterY(r);if(Math.hypot(a.x-r.x,a.z-r.z)<1.25&&Math.abs(a.y-o)<1.9){a.alive=!1,this.damageEnemy(r,48,a.ownerPlayer??1,"parry",0,3.4,-3.5);break}}a.z<-8&&(a.alive=!1)}else{for(const r of Pn){const o=e.hands[r];if(o.detected&&o.isBlocking&&Math.hypot(a.x-o.worldX,a.z-o.worldZ)<1.5){a.reflected=!0,a.ownerPlayer=o.playerId,a.vz=-12,a.vy=.7,this.audio.playParry(!0),this.scene.spawnPixelBurst(a.x,a.y,a.z,"parry",3718648),this.addCallout("SHIELD DEFLECT!","#38bdf8",a.x,a.y+.5,a.z,1.18),this.addScore(o.playerId,150);break}}if(!a.reflected&&a.z>3.9){a.alive=!1;const r=a.x<0?1:2,o=this.players[r];o.isBlocking?this.audio.playParry(!1):(o.hp=Math.max(0,o.hp-a.damage),o.hurtFlash=.85,this.audio.playHurt(),this.scene.triggerShake(.2,.16))}}}}addScore(t,e){this.players[t].score+=e,this.totalScore+=e}buildSnapshot(t){const e=this.phase==="title"?null:this.enemies.find(s=>s.archetype==="trex_boss"&&s.state!=="ko")??null,i=this.enemies.filter(s=>s.state!=="ko").length;return{phase:this.phase,inputMode:this.inputMode,wave:this.wave,enemiesRemainingInWave:i+this.spawnQueue.length,totalKOs:this.totalKOs,totalScore:this.totalScore,highScore:this.highScore,coopSynergy:Math.round(this.coopSynergy),coopShockwaveReady:this.coopSynergy>=100,coopClashFlash:this.coopClashFlash,players:this.players,enemies:this.enemies,projectiles:this.projectiles,crates:this.crates,callouts:this.callouts,activeBoss:e,bannerText:this.bannerText,bannerTimer:this.bannerTimer,fps:t,soundMuted:this.audio.isMuted(),sensitivity:1}}}function U3(n,t){if(!t)return"OFF";switch(n){case"open_palm":return"GRD";case"coop_smash":return"COOP";case"uppercut":return"UP!";case"jab":return"JAB";case"hook":return"HOOK";case"fist":default:return"FIST"}}function O3(n){return n.gesture==="coop_smash"?"COOP":n.gesture==="open_palm"||n.isBlocking?"GRD":n.gesture==="uppercut"?"UP!":n.gesture==="jab"?"JAB":n.gesture==="hook"?"HOOK":""}class B3{canvas;ctx;slotChips;headerCountEl;lastChipSig="";pulseTick=0;constructor(t,e,i){this.canvas=t,this.canvas.width=320,this.canvas.height=180,this.ctx=t.getContext("2d"),this.slotChips=e,this.headerCountEl=i}render(t,e){const i=this.ctx,s=this.canvas.width,a=this.canvas.height;if(this.pulseTick+=.06,i.fillStyle="#0d090c",i.fillRect(0,0,s,a),t.cameraReady&&e&&e.readyState>=2)i.save(),t.mirrored!==!1&&(i.translate(s,0),i.scale(-1,1)),i.drawImage(e,0,0,s,a),i.restore(),i.fillStyle="rgba(12, 8, 11, 0.24)",i.fillRect(0,0,s,a);else{i.strokeStyle="rgba(245, 158, 11, 0.14)",i.lineWidth=1;for(let u=20;u<s;u+=20)i.beginPath(),i.moveTo(u,0),i.lineTo(u,a),i.stroke();for(let u=20;u<a;u+=20)i.beginPath(),i.moveTo(0,u),i.lineTo(s,u),i.stroke();const l=this.pulseTick*18%(a-24)+12;i.fillStyle="rgba(52, 211, 153, 0.08)",i.fillRect(0,l-4,s,8),i.fillStyle="rgba(12, 9, 11, 0.78)",i.fillRect(s*.5-92,4,184,15),i.strokeStyle="rgba(245, 158, 11, 0.45)",i.strokeRect(s*.5-92,4,184,15),i.fillStyle="#fde047",i.font="bold 9.5px monospace",i.textAlign="center",i.fillText("PREHISTORIC 4-HAND RADAR",s*.5,14.5)}i.fillStyle="rgba(56, 189, 248, 0.07)",i.fillRect(0,a-22,s*.5,22),i.fillStyle="rgba(239, 68, 68, 0.07)",i.fillRect(s*.5,a-22,s*.5,22),i.strokeStyle="rgba(253, 224, 71, 0.65)",i.setLineDash([5,4]),i.lineWidth=1.5,i.beginPath(),i.moveTo(s*.5,0),i.lineTo(s*.5,a),i.stroke(),i.setLineDash([]),i.fillStyle="#f59e0b",i.fillRect(s*.5-2.5,2,5,5),i.fillRect(s*.5-2.5,a-7,5,5),this.drawZoneBadge("P1 HUNTER (2 HANDS)",6,a-18,"#38bdf8","left"),this.drawZoneBadge("P2 HUNTER (2 HANDS)",s-6,a-18,"#fb7185","right");const r=[];for(const l of Pn){const u=t.hands[l];if(!u.detected)continue;const f=this.drawHandSkeleton(u,s,a);f&&r.push(f)}this.drawSeparatedPills(r,s,a);const o=t.cameraFps??0,c=`${t.cameraReady?1:0}:${o}:${t.activeHandCount}:${t.webcamHandCount}:${Pn.map(l=>`${t.hands[l].detected?1:0}${t.hands[l].trackingQuality??""}${t.hands[l].gesture}`).join("|")}`;if(c!==this.lastChipSig){this.lastChipSig=c;const l=t.cameraReady?` (${t.webcamHandCount} CAM${o>0?` · ${o}Hz`:""})`:"";this.headerCountEl.textContent=`4-HAND CAM · ${t.activeHandCount}/4${l}`;for(const u of Pn){const f=t.hands[u],h=this.slotChips[u],d=u==="p1-left"?"P1L":u==="p1-right"?"P1R":u==="p2-left"?"P2L":"P2R",p=f.detected&&f.trackingQuality==="coasting"&&f.punchTimer<=0?"PRED":U3(f.gesture,f.detected);h.textContent=`${d}:${p}`;let _="slot-chip";f.detected&&(_+=f.playerId===1?" on-p1":" on-p2",f.gesture==="coop_smash"?_+=" action-coop":f.gesture==="open_palm"||f.isBlocking?_+=" action-guard":(f.gesture==="jab"||f.gesture==="hook"||f.gesture==="uppercut")&&(_+=" action-punch")),h.className=_}}}drawZoneBadge(t,e,i,s,a){const r=this.ctx;r.font="bold 9.5px monospace";const c=r.measureText(t).width+10,l=a==="left"?e:e-c;r.fillStyle="rgba(12, 9, 11, 0.84)",r.fillRect(l,i,c,14),r.fillStyle=s,r.fillRect(a==="left"?l:l+c-2,i,2,14),r.textAlign=a,r.fillStyle=s,r.fillText(t,a==="left"?l+6:l+c-6,i+10.5)}drawHandSkeleton(t,e,i){const s=this.ctx,a=t.landmarks;if(!a||a.length<21)return null;const r=t.gesture==="coop_smash",o=t.punchTimer>0,c=t.trackingQuality==="coasting",l=t.punchCharge??0,u=r?"#fde047":c&&!o?"#f59e0b":t.isBlocking?"#34d399":t.playerId===1?"#38bdf8":"#fb7185",f=r?"#ffffff":t.playerId===1?"#fde047":"#fdba74",h=t.x*e,d=t.y*i;if(l>.28&&!o&&!t.isBlocking){const y=Math.min(1,l);s.save(),s.strokeStyle="rgba(253, 224, 71, 0.65)",s.lineWidth=2,s.beginPath(),s.arc(h,d,15,-Math.PI*.5,-Math.PI*.5+Math.PI*2*y),s.stroke(),s.restore()}if(t.isBlocking){const y=19+Math.sin(this.pulseTick*2.2)*2;s.save(),s.strokeStyle="rgba(52, 211, 153, 0.9)",s.lineWidth=2.5,s.beginPath(),s.arc(h,d,y,Math.PI*1.1,Math.PI*1.9),s.stroke(),s.strokeStyle="rgba(110, 231, 183, 0.4)",s.lineWidth=1.5,s.beginPath(),s.arc(h,d,y+4,Math.PI*1.15,Math.PI*1.85),s.stroke(),s.restore()}if(o){const y=Math.max(0,Math.min(1,1-t.punchTimer/.28)),I=13+y*20,C=7+y*11,F=Math.max(.18,1-y*.78);s.save(),s.strokeStyle=r?`rgba(253, 224, 71, ${F.toFixed(2)})`:t.playerId===1?`rgba(56, 189, 248, ${F.toFixed(2)})`:`rgba(251, 146, 60, ${F.toFixed(2)})`,s.lineWidth=2.4,s.beginPath(),s.arc(h,d,I,0,Math.PI*2),s.stroke(),s.strokeStyle=`rgba(254, 240, 138, ${Math.min(1,F+.15).toFixed(2)})`,s.lineWidth=1.5,s.beginPath(),s.arc(h,d,C,0,Math.PI*2),s.stroke(),s.strokeStyle=`rgba(254, 249, 195, ${F.toFixed(2)})`,s.lineWidth=1.4;for(let R=0;R<4;R++){const L=R*Math.PI/2+Math.PI/4;s.beginPath(),s.moveTo(h+Math.cos(L)*(C+2),d+Math.sin(L)*(C+2)),s.lineTo(h+Math.cos(L)*(I+4),d+Math.sin(L)*(I+4)),s.stroke()}s.restore()}s.save(),s.strokeStyle=u,s.lineWidth=o?3:2,c&&!o&&s.setLineDash([3,3]),s.beginPath();for(const[y,I]of T3){const C=a[y],F=a[I];s.moveTo(C.x*e,C.y*i),s.lineTo(F.x*e,F.y*i)}s.stroke(),s.restore(),s.fillStyle=f;for(let y=0;y<a.length;y++){const I=a[y].x*e,C=a[y].y*i,F=y===0||y===4||y===8||y===12?3.4:2.2;s.fillRect(I-F*.5,C-F*.5,F,F)}const p=`${t.playerId===1?"P1":"P2"}${t.side==="left"?"L":"R"}`,_=c&&!o?"PRED":O3(t),g=_?`${p} ${_}`:p;s.font="bold 8.5px monospace";const m=Math.ceil(s.measureText(g).width)+8,M=12,T=23,E=i-22-M,w=t.side==="left"?d-26:d+16,b=Math.max(T,Math.min(E,w));return{x:Math.max(3,Math.min(e-m-3,h-m*.5)),y:b,w:m,h:M,label:g,strokeColor:u,textColor:o||r?"#fef08a":u}}drawSeparatedPills(t,e,i){const a=i-22;for(let o=0;o<3;o++)for(let c=0;c<t.length;c++)for(let l=c+1;l<t.length;l++){const u=t[c],f=t[l],h=2,d=u.x<f.x+f.w+h&&u.x+u.w+h>f.x,p=u.y<f.y+f.h+h&&u.y+u.h+h>f.y;if(!d||!p)continue;const _=u.y<=f.y,g=_?u:f,m=_?f:u,M=g.y+g.h+h-m.y;if(m.y+M+m.h<=a)m.y+=M;else if(g.y-M>=23)g.y-=M;else{const T=u.x<=f.x?u:f,E=u.x<=f.x?f:u,w=(T.x+T.w+h-E.x)*.52;T.x=Math.max(3,T.x-w),E.x=Math.min(e-E.w-3,E.x+w)}}const r=this.ctx;r.font="bold 8.5px monospace",r.textAlign="center";for(const o of t){const c=Math.round(o.x),l=Math.round(o.y);r.fillStyle="rgba(12, 9, 11, 0.92)",r.fillRect(c,l,o.w,o.h),r.strokeStyle=o.strokeColor,r.lineWidth=1,r.strokeRect(c+.5,l+.5,o.w-1,o.h-1),r.fillStyle=o.textColor,r.fillText(o.label,c+o.w*.5,l+9)}}}function k3(n){const t=n.toUpperCase();return t.includes("EXTINCTION")||t.includes("CO-OP")||t.includes("SHOCKWAVE")?"callout-extinction":t.includes("K.O.")||t.includes("EXTINCT")?"callout-ko":t.includes("PARRY")||t.includes("DEFLECT")||t.includes("BLOCK")?"callout-parry":t.includes("SHATTER")||t.includes("ARMOR")||t.includes("AMBER")?"callout-shatter":t.includes("SWAT")||t.includes("SKY")||t.includes("UPPERCUT")?"callout-swat":""}class z3{root;callbacks;arenaContainer;pipOverlay;calloutLayer;calloutEls=new Map;hurtVignette;titleOverlay;titleStatusEl;waveBannerEl;bossBarWrap;bossNameEl;bossArmorPipsEl;bossHpTextEl;bossHpFill;settingsDialog;gameoverDialog;gameoverBody;p1HpFill;p1GuardFill;p1ComboEl;p1SubEl;p2HpFill;p2GuardFill;p2ComboEl;p2SubEl;waveEl;scoreEl;handsPillEl;handsCountEl;handDots;synergyPctEl;synergyTrackEl;synergyFill;shockwaveBtn;webcamBtn;muteBtn;pauseBtn;sensSlider;sensValueEl;modeSelect;cameraSelect;mirrorToggle;srPolite;srAssertive;lastHudSig="";lastBannerText="";gameoverOpened=!1;constructor(t,e){this.root=t,this.callbacks=e,this.srPolite=document.getElementById("sr-live-polite"),this.srAssertive=document.getElementById("sr-live-assertive"),this.root.innerHTML=`
      <div class="arena-stage" id="arena-stage"></div>
      <div class="hurt-vignette" id="hurt-vignette"></div>
      <div class="callout-layer" id="callout-layer" aria-hidden="true"></div>

      <header class="hud-top" aria-label="Combat HUD">
        <div class="hud-panel player-card-p1">
          <div class="player-row">
            <span class="player-name p1-text"><span class="hunter-pip hunter-pip-p1" aria-hidden="true"></span>P1 AZURE RAPTOR</span>
            <span class="player-combo" id="p1-combo"></span>
          </div>
          <div class="bar-track"><div class="bar-fill bar-hp-p1" id="p1-hp" style="width:100%"></div></div>
          <div class="bar-track bar-guard"><div class="bar-fill bar-guard-fill" id="p1-guard" style="width:100%"></div></div>
          <div class="player-sub" id="p1-sub"><span>HP 100/100</span><span>KO 0 · 0 PTS</span></div>
        </div>

        <div class="hud-panel hud-center">
          <div class="center-top-row">
            <span class="wave-badge" id="hud-wave">WAVE 1</span>
            <span class="score-badge" id="hud-score">0 PTS</span>
          </div>
          <div class="hands-status-pill" id="hud-hands-pill">
            <span id="hud-hands-count">HANDS: 0/4</span>
            <span class="hand-dots" aria-hidden="true">
              <span class="hand-dot" id="dot-p1-left"></span>
              <span class="hand-dot" id="dot-p1-right"></span>
              <span class="hand-dot" id="dot-p2-left"></span>
              <span class="hand-dot" id="dot-p2-right"></span>
            </span>
          </div>
          <div class="synergy-wrap">
            <div class="synergy-label">
              <span>4-Hand Extinction Synergy</span>
              <span id="hud-synergy-pct">0%</span>
            </div>
            <div class="synergy-track" id="hud-synergy-track"><div class="synergy-fill" id="hud-synergy-fill" style="width:0%"></div></div>
          </div>
        </div>

        <div class="hud-panel player-card-p2">
          <div class="player-row">
            <span class="player-name p2-text"><span class="hunter-pip hunter-pip-p2" aria-hidden="true"></span>P2 VOLCANO REX</span>
            <span class="player-combo" id="p2-combo"></span>
          </div>
          <div class="bar-track"><div class="bar-fill bar-hp-p2" id="p2-hp" style="width:100%"></div></div>
          <div class="bar-track bar-guard"><div class="bar-fill bar-guard-fill" id="p2-guard" style="width:100%"></div></div>
          <div class="player-sub" id="p2-sub"><span>HP 100/100</span><span>KO 0 · 0 PTS</span></div>
        </div>
      </header>

      <div class="boss-bar-wrap" id="boss-bar-wrap" aria-label="Apex Boss Status">
        <div class="boss-header-row">
          <span class="boss-title" id="boss-name">T-REX APEX BOSS</span>
          <div class="boss-meta">
            <span class="boss-armor-pips" id="boss-armor-pips" aria-label="Boss armor pips"></span>
            <span class="boss-hp-text" id="boss-hp-text">360 / 360</span>
          </div>
        </div>
        <div class="bar-track boss-bar-track"><div class="bar-fill boss-hp-fill" id="boss-hp-fill" style="width:100%"></div></div>
      </div>

      <div class="wave-banner" id="wave-banner" aria-hidden="true"></div>

      <nav class="hud-bottom-bar" aria-label="Arena Controls">
        <button type="button" class="arcade-btn arcade-btn-cyan" id="btn-toggle-webcam">Enable 4-Hand Cam</button>
        <button type="button" class="arcade-btn arcade-btn-gold" id="btn-shockwave" disabled>Extinction Smash [F]</button>
        <button type="button" class="arcade-btn" id="btn-settings">Calibration</button>
        <button type="button" class="arcade-btn" id="btn-pause">Pause</button>
        <button type="button" class="arcade-btn" id="btn-mute">Sound: ON</button>
        <button type="button" class="arcade-btn" id="btn-title-menu">Menu</button>
      </nav>

      <aside class="pip-dock" id="pip-dock" aria-label="4-Hand Webcam Tracker">
        <div class="pip-header">
          <span id="pip-header-count">4-HAND CAM · 0/4</span>
          <button type="button" class="pip-toggle-btn" id="btn-pip-collapse" aria-label="Hide webcam view" aria-expanded="true">Hide</button>
        </div>
        <div class="pip-canvas-wrap">
          <canvas class="pip-canvas" id="pip-canvas"></canvas>
        </div>
        <div class="pip-footer">
          <span class="slot-chip" id="chip-p1-left">P1L:OFF</span>
          <span class="slot-chip" id="chip-p1-right">P1R:OFF</span>
          <span class="slot-chip" id="chip-p2-left">P2L:OFF</span>
          <span class="slot-chip" id="chip-p2-right">P2R:OFF</span>
        </div>
      </aside>

      <div class="title-overlay" id="title-overlay">
        <div class="title-card">
          <div class="title-header">
            <span class="title-kicker">3D PIXEL WEBCAM CO-OP DINOSAUR BRAWLER · TRACKS 4+ HANDS</span>
            <h1>PIXEL DINO BRAWL</h1>
            <p class="title-sub">
              Stand side-by-side in front of your webcam! Tracks <strong>4 simultaneous hands</strong> (P1 Azure Raptor left, P2 Volcano Rex right) to jab Raptors, shatter Triceratops armor, swat Pteranodons &amp; unleash Extinction Shockwaves.
            </p>
          </div>

          <div class="gesture-grid">
            <div class="gesture-tile gesture-tile-jab">
              <h2>1. JAB &amp; CROSS DINOS</h2>
              <p>Punch forward toward the webcam to stagger leaping Raptors &amp; build combos.</p>
            </div>
            <div class="gesture-tile gesture-tile-uppercut">
              <h2>2. UPPERCUT &amp; SKY SWAT</h2>
              <p>Swipe straight up to break Triceratops armor &amp; swat diving Pteranodons!</p>
            </div>
            <div class="gesture-tile gesture-tile-parry">
              <h2>3. OPEN PALM PARRY</h2>
              <p>Raise open palms on red <strong>!</strong> flashes to block bites &amp; deflect venom!</p>
            </div>
            <div class="gesture-tile gesture-tile-coop">
              <h2>4. 4-HAND EXTINCTION</h2>
              <p>Punch together (P1 + P2) to charge Synergy &amp; trigger the Co-op Shockwave!</p>
            </div>
          </div>

          <div class="cta-grid">
            <button type="button" class="arcade-btn arcade-btn-primary cta-big" id="btn-start-webcam">
              Start 4-Hand Webcam Co-op
              <span>Real MediaPipe camera tracking · 2 dino hunters side-by-side</span>
            </button>
            <button type="button" class="arcade-btn arcade-btn-cyan cta-big" id="btn-start-hybrid">
              Hybrid Mode (Cam P1 + AI P2)
              <span>Use your 2 webcam hands with an AI Volcano Rex partner</span>
            </button>
            <button type="button" class="arcade-btn arcade-btn-gold cta-big" id="btn-start-virtual">
              Virtual 4-Hand Co-op (No Cam)
              <span>Mouse/Click/Space (P1) + IJKL/UOP (P2) · Shift to Guard</span>
            </button>
            <button type="button" class="arcade-btn arcade-btn-emerald cta-big" id="btn-start-demo">
              4-Hand Auto-Spar Showcase
              <span>Watch all 4 tracked voxel gauntlets brawl prehistoric waves live</span>
            </button>
          </div>

          <div class="title-status" id="title-status">
            Ready — Local MediaPipe 4-hand dinosaur tracker preloaded (no external downloads required).
          </div>
        </div>
      </div>

      <dialog class="dojo-dialog" id="settings-dialog" closedby="any" aria-labelledby="settings-title">
        <div class="dialog-head">
          <h2 id="settings-title">4-HAND DINO TRACKER &amp; CONTROLS</h2>
          <button type="button" class="arcade-btn" id="btn-close-settings">Close</button>
        </div>
        <div class="dialog-body">
          <div class="dialog-row">
            <label for="input-mode-select">Control Mode</label>
            <select id="input-mode-select" class="arcade-btn">
              <option value="webcam">4-Hand Webcam Co-op (P1 + P2)</option>
              <option value="hybrid">Hybrid (Webcam P1 + AI Rex P2)</option>
              <option value="virtual">Virtual 4-Hand (Mouse + Keyboard)</option>
              <option value="auto_demo">4-Hand Auto-Spar Showcase</option>
            </select>
          </div>
          <div class="dialog-row">
            <label for="sens-slider">Punch Sensitivity (<span id="sens-value">1.0x</span>)</label>
            <input id="sens-slider" type="range" min="0.5" max="1.8" step="0.1" value="1.0" />
          </div>
          <div class="dialog-row">
            <label for="camera-device-select">Camera Source</label>
            <select id="camera-device-select" class="arcade-btn">
              <option value="">Default Camera</option>
            </select>
          </div>
          <div class="dialog-row">
            <label for="mirror-toggle">Mirror Webcam Feed</label>
            <input id="mirror-toggle" type="checkbox" checked />
          </div>
          <div class="dialog-row">
            <span><strong>Webcam Hunter Tips:</strong> Sit 3–5 ft back so both players fit cleanly inside the Left (P1 Hunter) &amp; Right (P2 Hunter) zones on the PiP radar. Bright front lighting locks all 4 hands fast!</span>
          </div>
          <div class="dialog-row">
            <span><strong>Virtual Controls:</strong> Move Mouse / WASD + Left Click (Jab) / Right Click (Hook) / Space (Uppercut &amp; Sky Swat) / Left Shift (Palm Parry) for P1. IJKL + U/O/P + Right Shift for P2. Press <strong>F</strong> for Extinction Smash!</span>
          </div>
        </div>
        <div class="dialog-foot">
          <button type="button" class="arcade-btn arcade-btn-primary" id="btn-restart-match">Restart Wave 1</button>
          <button type="button" class="arcade-btn arcade-btn-gold" id="btn-done-settings" autofocus>Resume Brawl</button>
        </div>
      </dialog>

      <dialog class="dojo-dialog" id="gameover-dialog" closedby="none" aria-labelledby="gameover-title">
        <div class="dialog-head">
          <h2 id="gameover-title">EXTINCTION BRAWL COMPLETE</h2>
        </div>
        <div class="dialog-body" id="gameover-body"></div>
        <div class="dialog-foot">
          <button type="button" class="arcade-btn" id="btn-go-menu">Main Menu</button>
          <button type="button" class="arcade-btn arcade-btn-primary" id="btn-go-retry" autofocus>Brawl Again!</button>
        </div>
      </dialog>
    `,this.arenaContainer=t.querySelector("#arena-stage"),this.calloutLayer=t.querySelector("#callout-layer"),this.hurtVignette=t.querySelector("#hurt-vignette"),this.titleOverlay=t.querySelector("#title-overlay"),this.titleStatusEl=t.querySelector("#title-status"),this.waveBannerEl=t.querySelector("#wave-banner"),this.bossBarWrap=t.querySelector("#boss-bar-wrap"),this.bossNameEl=t.querySelector("#boss-name"),this.bossArmorPipsEl=t.querySelector("#boss-armor-pips"),this.bossHpTextEl=t.querySelector("#boss-hp-text"),this.bossHpFill=t.querySelector("#boss-hp-fill"),this.settingsDialog=t.querySelector("#settings-dialog"),this.gameoverDialog=t.querySelector("#gameover-dialog"),this.gameoverBody=t.querySelector("#gameover-body"),this.p1HpFill=t.querySelector("#p1-hp"),this.p1GuardFill=t.querySelector("#p1-guard"),this.p1ComboEl=t.querySelector("#p1-combo"),this.p1SubEl=t.querySelector("#p1-sub"),this.p2HpFill=t.querySelector("#p2-hp"),this.p2GuardFill=t.querySelector("#p2-guard"),this.p2ComboEl=t.querySelector("#p2-combo"),this.p2SubEl=t.querySelector("#p2-sub"),this.waveEl=t.querySelector("#hud-wave"),this.scoreEl=t.querySelector("#hud-score"),this.handsPillEl=t.querySelector("#hud-hands-pill"),this.handsCountEl=t.querySelector("#hud-hands-count"),this.handDots={"p1-left":t.querySelector("#dot-p1-left"),"p1-right":t.querySelector("#dot-p1-right"),"p2-left":t.querySelector("#dot-p2-left"),"p2-right":t.querySelector("#dot-p2-right")},this.synergyPctEl=t.querySelector("#hud-synergy-pct"),this.synergyTrackEl=t.querySelector("#hud-synergy-track"),this.synergyFill=t.querySelector("#hud-synergy-fill"),this.shockwaveBtn=t.querySelector("#btn-shockwave"),this.webcamBtn=t.querySelector("#btn-toggle-webcam"),this.muteBtn=t.querySelector("#btn-mute"),this.pauseBtn=t.querySelector("#btn-pause"),this.sensSlider=t.querySelector("#sens-slider"),this.sensValueEl=t.querySelector("#sens-value"),this.modeSelect=t.querySelector("#input-mode-select"),this.cameraSelect=t.querySelector("#camera-device-select"),this.mirrorToggle=t.querySelector("#mirror-toggle");const i=t.querySelector("#pip-canvas"),s=t.querySelector("#pip-header-count"),a={"p1-left":t.querySelector("#chip-p1-left"),"p1-right":t.querySelector("#chip-p1-right"),"p2-left":t.querySelector("#chip-p2-left"),"p2-right":t.querySelector("#chip-p2-right")};this.pipOverlay=new B3(i,a,s),this.wireEvents(),this.installClosedByFallback()}setCameraDevices(t,e){if(this.cameraSelect.innerHTML="",t.length===0){const i=document.createElement("option");i.value="",i.textContent="Default Camera",this.cameraSelect.appendChild(i);return}t.forEach((i,s)=>{const a=document.createElement("option");a.value=i.deviceId,a.textContent=i.label||`Camera ${s+1}`,e&&i.deviceId===e&&(a.selected=!0),this.cameraSelect.appendChild(a)})}isAnyDialogOpen(){return this.settingsDialog.open||this.gameoverDialog.open}wireEvents(){this.root.querySelector("#btn-start-webcam").addEventListener("click",()=>this.callbacks.onStartWebcamCoop()),this.root.querySelector("#btn-start-hybrid").addEventListener("click",()=>this.callbacks.onStartHybridCoop()),this.root.querySelector("#btn-start-virtual").addEventListener("click",()=>this.callbacks.onStartVirtualCoop()),this.root.querySelector("#btn-start-demo").addEventListener("click",()=>this.callbacks.onStartAutoDemo()),this.webcamBtn.addEventListener("click",()=>this.callbacks.onToggleWebcam()),this.shockwaveBtn.addEventListener("click",()=>this.callbacks.onTriggerShockwave()),this.muteBtn.addEventListener("click",()=>this.callbacks.onToggleMute()),this.pauseBtn.addEventListener("click",()=>this.callbacks.onTogglePause()),this.root.querySelector("#btn-title-menu").addEventListener("click",()=>{this.closeDialogs(),this.callbacks.onReturnTitle()});const t=this.root.querySelector("#pip-dock"),e=this.root.querySelector("#btn-pip-collapse");e.addEventListener("click",()=>{const i=t.classList.toggle("collapsed");e.textContent=i?"Show":"Hide",e.setAttribute("aria-label",i?"Show webcam view":"Hide webcam view"),e.setAttribute("aria-expanded",i?"false":"true")}),this.root.querySelector("#btn-settings").addEventListener("click",()=>{this.settingsDialog.open||this.settingsDialog.showModal()}),this.root.querySelector("#btn-close-settings").addEventListener("click",()=>this.settingsDialog.close()),this.root.querySelector("#btn-done-settings").addEventListener("click",()=>this.settingsDialog.close()),this.root.querySelector("#btn-restart-match").addEventListener("click",()=>{this.settingsDialog.close(),this.callbacks.onRestart()}),this.settingsDialog.addEventListener("close",()=>{this.settingsDialog.returnValue=""}),this.sensSlider.addEventListener("input",()=>{const i=Number(this.sensSlider.value);this.sensValueEl.textContent=`${i.toFixed(1)}x`,this.callbacks.onSetSensitivity(i)}),this.modeSelect.addEventListener("change",()=>{this.callbacks.onSetMode(this.modeSelect.value)}),this.cameraSelect.addEventListener("change",()=>{this.callbacks.onSelectCamera(this.cameraSelect.value)}),this.mirrorToggle.addEventListener("change",()=>{this.callbacks.onSetMirrored(this.mirrorToggle.checked)}),this.root.querySelector("#btn-go-retry").addEventListener("click",()=>{this.gameoverDialog.close(),this.gameoverOpened=!1,this.callbacks.onRestart()}),this.root.querySelector("#btn-go-menu").addEventListener("click",()=>{this.gameoverDialog.close(),this.gameoverOpened=!1,this.callbacks.onReturnTitle()}),this.gameoverDialog.addEventListener("close",()=>{this.gameoverDialog.returnValue=""})}installClosedByFallback(){if("closedBy"in HTMLDialogElement.prototype)return;const t=(i,s)=>{const a=s.getBoundingClientRect();return i.clientX<a.left||i.clientX>a.right||i.clientY<a.top||i.clientY>a.bottom};let e=!1;this.settingsDialog.addEventListener("pointerdown",i=>{e=t(i,this.settingsDialog)}),this.settingsDialog.addEventListener("pointerup",i=>{e&&t(i,this.settingsDialog)&&this.settingsDialog.close(),e=!1}),this.gameoverDialog.addEventListener("cancel",i=>{i.preventDefault()})}closeDialogs(){this.settingsDialog.open&&this.settingsDialog.close(),this.gameoverDialog.open&&this.gameoverDialog.close(),this.gameoverOpened=!1}update(t,e,i){const s=t.phase==="title";if(this.root.classList.toggle("phase-title",s),this.titleOverlay.classList.toggle("hidden",!s),s){const h=e.errorText?`Notice: ${e.errorText}`:e.statusText;this.titleStatusEl.textContent!==h&&(this.titleStatusEl.textContent=h)}const a=t.players[1],r=t.players[2],o=Math.max(a.hurtFlash,r.hurtFlash),c=t.coopClashFlash;o>.02?(this.hurtVignette.style.boxShadow=`inset 0 0 96px rgba(239, 68, 68, ${(o*.78).toFixed(2)})`,this.hurtVignette.style.opacity="1"):c>.02?(this.hurtVignette.style.boxShadow=`inset 0 0 105px rgba(253, 224, 71, ${(c*.85).toFixed(2)})`,this.hurtVignette.style.opacity="1"):this.hurtVignette.style.opacity="0";const l=t.activeBoss,u=[t.phase,t.wave,t.enemiesRemainingInWave,t.totalScore,t.coopSynergy,t.coopShockwaveReady?1:0,t.soundMuted?1:0,t.inputMode,e.cameraReady?1:0,e.activeHandCount,a.hp,a.combo,a.koCount,a.score,Math.round(a.guardEnergy),a.isBlocking?1:0,r.hp,r.combo,r.koCount,r.score,Math.round(r.guardEnergy),r.isBlocking?1:0,l?`${l.name}:${l.hp}/${l.maxHp}:${l.armor}/${l.maxArmor}`:"0",Pn.map(h=>e.hands[h].detected?"1":"0").join("")].join("|");if(u!==this.lastHudSig){this.lastHudSig=u,this.p1HpFill.style.width=`${Math.max(0,a.hp/a.maxHp*100)}%`,this.p1GuardFill.style.width=`${Math.max(0,a.guardEnergy)}%`,this.p1ComboEl.textContent=a.combo>=2?`${a.combo} HIT!`:a.isBlocking?"PARRY GUARD":"",this.p1ComboEl.classList.toggle("guarding",a.combo<2&&a.isBlocking),this.p1SubEl.innerHTML=`<span>HP ${a.hp}/${a.maxHp}</span><span>KO ${a.koCount} · ${a.score} PTS</span>`,this.p2HpFill.style.width=`${Math.max(0,r.hp/r.maxHp*100)}%`,this.p2GuardFill.style.width=`${Math.max(0,r.guardEnergy)}%`,this.p2ComboEl.textContent=r.combo>=2?`${r.combo} HIT!`:r.isBlocking?"PARRY GUARD":"",this.p2ComboEl.classList.toggle("guarding",r.combo<2&&r.isBlocking),this.p2SubEl.innerHTML=`<span>HP ${r.hp}/${r.maxHp}</span><span>KO ${r.koCount} · ${r.score} PTS</span>`,this.waveEl.textContent=`WAVE ${t.wave} (${t.enemiesRemainingInWave})`,this.scoreEl.textContent=`${t.totalScore} PTS`,this.handsCountEl.textContent=`HANDS: ${e.activeHandCount}/4`,this.handsPillEl.classList.toggle("full-lock",e.activeHandCount>=4);for(const h of Pn){const d=e.hands[h],p=this.handDots[h];p.className=`hand-dot ${d.detected?d.playerId===1?"active-p1":"active-p2":""}`}this.synergyPctEl.textContent=t.coopShockwaveReady?"READY!":`${t.coopSynergy}%`,this.synergyFill.style.width=`${t.coopSynergy}%`,this.synergyFill.classList.toggle("synergy-ready",t.coopShockwaveReady),this.synergyTrackEl.classList.toggle("synergy-track-ready",t.coopShockwaveReady),this.shockwaveBtn.disabled=!t.coopShockwaveReady,this.shockwaveBtn.classList.toggle("shockwave-ready",t.coopShockwaveReady),this.webcamBtn.textContent=e.cameraReady?"Stop 4-Hand Cam":"Enable 4-Hand Cam",this.muteBtn.textContent=t.soundMuted?"Sound: OFF":"Sound: ON",this.pauseBtn.textContent=t.phase==="paused"?"Resume":"Pause",document.activeElement!==this.modeSelect&&(this.modeSelect.value=t.inputMode),l?(this.bossBarWrap.classList.add("visible"),this.bossNameEl.textContent=l.name||"T-REX APEX BOSS",this.bossHpTextEl.textContent=`${l.hp} / ${l.maxHp}`,this.bossHpFill.style.width=`${Math.max(0,l.hp/Math.max(1,l.maxHp)*100)}%`,this.renderBossArmorPips(l.armor,l.maxArmor)):this.bossBarWrap.classList.remove("visible")}const f=!s&&t.bannerTimer>0&&t.bannerText.length>0;this.waveBannerEl.classList.toggle("visible",f),f&&t.bannerText!==this.lastBannerText?(this.lastBannerText=t.bannerText,this.waveBannerEl.textContent=t.bannerText,this.srPolite&&!this.isAnyDialogOpen()&&(this.srPolite.textContent=t.bannerText)):f||(this.lastBannerText=""),t.phase==="gameover"&&!this.gameoverOpened&&(this.gameoverOpened=!0,this.gameoverBody.innerHTML=`
        <div class="summary-stats">
          <div class="stat-box"><span>Final Score</span><strong>${t.totalScore}</strong></div>
          <div class="stat-box"><span>High Score</span><strong>${t.highScore}</strong></div>
          <div class="stat-box"><span>Waves Survived</span><strong>WAVE ${t.wave}</strong></div>
          <div class="stat-box"><span>Dinosaurs KO'd</span><strong>${t.totalKOs}</strong></div>
          <div class="stat-box"><span>P1 Raptor Combo / Parries</span><strong>${a.maxCombo}x / ${a.parries}</strong></div>
          <div class="stat-box"><span>P2 Rex Combo / Parries</span><strong>${r.maxCombo}x / ${r.parries}</strong></div>
        </div>
      `,this.srAssertive&&(this.srAssertive.textContent=`Extinction Brawl Complete. Final score ${t.totalScore}, wave ${t.wave}, ${t.totalKOs} dinosaurs knocked out.`),this.gameoverDialog.open||this.gameoverDialog.showModal()),this.renderCallouts(t,i)}renderBossArmorPips(t,e){if(e<=0){this.bossArmorPipsEl.innerHTML="";return}if(t<=0){this.bossArmorPipsEl.innerHTML='<span class="boss-armor-broken-tag">ARMOR SHATTERED!</span>';return}const i=e<=8?e:6,s=Math.max(1,Math.ceil(t/e*i));let a="";for(let r=0;r<i;r++)a+=`<span class="armor-pip${r<s?"":" broken"}" aria-hidden="true"></span>`;this.bossArmorPipsEl.innerHTML=a}createCalloutNode(t){const e=document.createElement("div"),i=k3(t.text);e.className=i?`callout-pop ${i}`:"callout-pop";const s=document.createElement("div");s.className="callout-pop-inner",s.style.color=t.color;const a=document.createElement("span");if(a.textContent=t.text,s.appendChild(a),t.subtext){const r=document.createElement("span");r.className="callout-sub",r.textContent=t.subtext,s.appendChild(r)}return e.appendChild(s),e}renderCallouts(t,e){if(t.phase==="title"){this.calloutEls.size>0&&(this.calloutLayer.replaceChildren(),this.calloutEls.clear());return}const i=new Set;for(const s of t.callouts){const a=e.projectToScreen(s.worldX,s.worldY,s.worldZ);if(!a.visible)continue;i.add(s.id);let r=this.calloutEls.get(s.id);r||(r=this.createCalloutNode(s),this.calloutEls.set(s.id,r),this.calloutLayer.appendChild(r));const o=Math.max(0,1-Math.pow(s.age/Math.max(.05,s.duration),1.8));r.style.opacity=o.toFixed(2),r.style.transform=`translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${s.scale.toFixed(2)})`}for(const[s,a]of this.calloutEls)i.has(s)||(a.remove(),this.calloutEls.delete(s))}}var Ra=typeof self<"u"?self:{};function Qp(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=Ra,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Rs(){throw Error("Invalid UTF8")}function Qd(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let bo,ll;const V3=typeof TextDecoder<"u";let H3;const G3=typeof TextEncoder<"u";function jp(n){if(G3)n=(H3||=new TextEncoder).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const a=n.charCodeAt(++s);if(a>=56320&&a<=57343){t=1024*(t-55296)+a-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function t0(n){Ra.setTimeout((()=>{throw n}),0)}var oh,W3=Qp(610401301,!1),jd=Qp(748402147,!0);function tf(){var n=Ra.navigator;return n&&(n=n.userAgent)?n:""}const ef=Ra.navigator;function rc(n){return rc[" "](n),n}oh=ef&&ef.userAgentData||null,rc[" "]=function(){};const e0={};let _r=null;function X3(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(a,r){function o(l){for(;c<a.length;){const u=a.charAt(c++),f=_r[u];if(f!=null)return f;if(!/^[\s\xa0]*$/.test(u))throw Error("Unknown base64 encoding at char: "+u)}return l}n0();let c=0;for(;;){const l=o(-1),u=o(0),f=o(64),h=o(64);if(h===64&&l===-1)break;r(l<<2|u>>4),f!=64&&(r(u<<4&240|f>>2),h!=64&&r(f<<6&192|h))}})(n,(function(a){i[s++]=a})),s!==e?i.subarray(0,s):i}function n0(){if(!_r){_r={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));e0[e]=i;for(let s=0;s<i.length;s++){const a=i[s];_r[a]===void 0&&(_r[a]=s)}}}}var q3=typeof Uint8Array<"u",i0=!(!(W3&&oh&&oh.brands.length>0)&&(tf().indexOf("Trident")!=-1||tf().indexOf("MSIE")!=-1))&&typeof btoa=="function";const nf=/[-_.]/g,Y3={"-":"+",_:"/",".":"="};function K3(n){return Y3[n]||""}function s0(n){if(!i0)return X3(n);n=nf.test(n)?n.replace(nf,K3):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Gh(n){return q3&&n!=null&&n instanceof Uint8Array}var Ca={};function Hs(){return $3||=new Ri(null,Ca)}function Wh(n){a0(Ca);var t=n.g;return(t=t==null||Gh(t)?t:typeof t=="string"?s0(t):null)==null?t:n.g=t}var Ri=class{h(){return new Uint8Array(Wh(this)||0)}constructor(n,t){if(a0(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let $3,Z3;function a0(n){if(n!==Ca)throw Error("illegal external caller")}function r0(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function ch(n){return r0(n=Error(n),"warning"),n}function Pa(n,t){if(n!=null){var e=Z3??={},i=e[n]||0;i>=t||(e[n]=i+1,r0(n=Error(),"incident"),t0(n))}}function Ga(){return typeof BigInt=="function"}var Wa=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Di(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var J3=Di("jas",void 0,!0),sf=Di(void 0,"0di"),fr=Di(void 0,"1oa"),Gn=Di(void 0,Symbol()),Q3=Di(void 0,"0ub"),j3=Di(void 0,"0ubs"),lh=Di(void 0,"0ubsb"),tM=Di(void 0,"0actk"),La=Di("m_m","Pa",!0),af=Di();const o0={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},c0=Object.defineProperties,Ft=Wa?J3:"Ga";var Ks;const rf=[];function Fr(n,t){Wa||Ft in n||c0(n,o0),n[Ft]|=t}function rn(n,t){Wa||Ft in n||c0(n,o0),n[Ft]=t}function Nr(n){return Fr(n,34),n}function Cr(n){return Fr(n,8192),n}rn(rf,7),Ks=Object.freeze(rf);var Da={};function Xn(n,t){return t===void 0?n.h!==Gs&&!!(2&(0|n.v[Ft])):!!(2&t)&&n.h!==Gs}const Gs={};function Xh(n,t){if(n!=null){if(typeof n=="string")n=n?new Ri(n,Ca):Hs();else if(n.constructor!==Ri)if(Gh(n))n=n.length?new Ri(new Uint8Array(n),Ca):Hs();else{if(!t)throw Error();n=void 0}}return n}class of{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var eM=Object.freeze({});function l0(n,t,e){const i=128&t?0:-1,s=n.length;var a;(a=!!s)&&(a=(a=n[s-1])!=null&&typeof a=="object"&&a.constructor===Object);const r=s+(a?-1:0);for(t=128&t?1:0;t<r;t++)e(t-i,n[t]);if(a){n=n[s-1];for(const o in n)!isNaN(o)&&e(+o,n[o])}}var h0={};function Xa(n){return 128&n?h0:void 0}function oc(n){return n.Na=!0,n}var nM=oc((n=>typeof n=="number")),cf=oc((n=>typeof n=="string")),iM=oc((n=>typeof n=="boolean")),cc=typeof Ra.BigInt=="function"&&typeof Ra.BigInt(0)=="bigint";function Wn(n){var t=n;if(cf(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(nM(t)&&!Number.isSafeInteger(t))throw Error(String(t));return cc?BigInt(n):n=iM(n)?n?"1":"0":cf(n)?n.trim()||"0":String(n)}var hh=oc((n=>cc?n>=aM&&n<=oM:n[0]==="-"?lf(n,sM):lf(n,rM)));const sM=Number.MIN_SAFE_INTEGER.toString(),aM=cc?BigInt(Number.MIN_SAFE_INTEGER):void 0,rM=Number.MAX_SAFE_INTEGER.toString(),oM=cc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function lf(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const cM=typeof Uint8Array.prototype.slice=="function";let lM,Ue=0,$e=0;function hf(n){const t=n>>>0;Ue=t,$e=(n-t)/4294967296>>>0}function Ia(n){if(n<0){hf(-n);const[t,e]=Kh(Ue,$e);Ue=t>>>0,$e=e>>>0}else hf(n)}function qh(n){const t=lM||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),$e=0,Ue=t.getUint32(0,!0)}function u0(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:Pr(n,t)}function hM(n,t){return Wn(Ga()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):Pr(n,t))}function d0(n,t){return Ga()?Wn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Wn(Yh(n,t))}function Pr(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else Ga()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+uf(e)+uf(n));return e}function uf(n){return n=String(n),"0000000".slice(n.length)+n}function Yh(n,t){if(2147483648&t)if(Ga())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=Kh(n,t);n="-"+Pr(e,i)}else n=Pr(n,t);return n}function lc(n){if(n.length<16)Ia(Number(n));else if(Ga())n=BigInt(n),Ue=Number(n&BigInt(4294967295))>>>0,$e=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");$e=Ue=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const a=Number(n.slice(i,s));$e*=1e6,Ue=1e6*Ue+a,Ue>=4294967296&&($e+=Math.trunc(Ue/4294967296),$e>>>=0,Ue>>>=0)}if(t){const[i,s]=Kh(Ue,$e);Ue=i,$e=s}}}function Kh(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function fi(n){return Array.prototype.slice.call(n)}const Ur=typeof BigInt=="function"?BigInt.asIntN:void 0,uM=typeof BigInt=="function"?BigInt.asUintN:void 0,Ws=Number.isSafeInteger,hc=Number.isFinite,Fa=Math.trunc,dM=Wn(0);function xr(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function wi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function Lr(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function f0(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const fM=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Or(n){switch(typeof n){case"bigint":return!0;case"number":return hc(n);case"string":return fM.test(n);default:return!1}}function qa(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return hc(n)?0|n:void 0}function p0(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return hc(n)?n>>>0:void 0}function m0(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(lc(n),Yh(Ue,$e))}function $h(n){if(n=Fa(n),!Ws(n)){Ia(n);var t=Ue,e=$e;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=u0(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function g0(n){var t=Fa(Number(n));return Ws(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),m0(n))}function _0(n){var t=Fa(Number(n));return Ws(t)?Wn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Ga()?Wn(Ur(64,BigInt(n))):Wn(m0(n)))}function x0(n){return Ws(n)?n=Wn($h(n)):(n=Fa(n),Ws(n)?n=String(n):(Ia(n),n=Yh(Ue,$e)),n=Wn(n)),n}function Zo(n){const t=typeof n;return n==null?n:t==="bigint"?Wn(Ur(64,n)):Or(n)?t==="string"?_0(n):x0(n):void 0}function v0(n){if(typeof n!="string")throw Error();return n}function Br(n){if(n!=null&&typeof n!="string")throw Error();return n}function pn(n){return n==null||typeof n=="string"?n:void 0}function Zh(n,t,e,i){return n!=null&&n[La]===Da?n:Array.isArray(n)?((i=(e=0|n[Ft])|32&i|2&i)!==e&&rn(n,i),new t(n)):(e?2&i?((n=t[sf])||(Nr((n=new t).v),n=t[sf]=n),t=n):t=new t:t=void 0,t)}function pM(n,t,e){if(t)t:{if(!Or(t=n))throw ch("int64");switch(typeof t){case"string":t=_0(t);break t;case"bigint":t=Wn(Ur(64,t));break t;default:t=x0(t)}}else t=Zo(n);return(n=t)==null?e?dM:void 0:n}const mM={};let gM=(function(){try{return rc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class hl{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const _M=gM?(Object.setPrototypeOf(hl.prototype,Map.prototype),Object.defineProperties(hl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),hl):class extends Map{constructor(){super()}};function df(n){return n}function ul(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var Ji=class extends _M{constructor(n,t,e=df,i=df){super(),this.J=0|n[Ft],this.K=t,this.S=e,this.fa=this.K?xM:i;for(let s=0;s<n.length;s++){const a=n[s],r=e(a[0],!1,!0);let o=a[1];t?o===void 0&&(o=null):o=i(a[1],!1,!0,void 0,void 0,this.J),super.set(r,o)}}V(n){return Cr(Array.from(super.entries(),n))}clear(){ul(this),super.clear()}delete(n){return ul(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new of(n,vM,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new of(n,Ji.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return ul(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function xM(n,t,e,i,s,a){return n=Zh(n,i,e,a),s&&(n=Qh(n)),n}function vM(n){return[n,this.get(n)]}let MM;function ff(){return MM||=new Ji(Nr([]),void 0,void 0,void 0,mM)}function uc(n){return Gn?n[Gn]:void 0}function Jo(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}Ji.prototype.toJSON=void 0;var uh=class{};const SM={Ka:!0};function yM(n,t){t<100||Pa(j3,1)}function dc(n,t,e,i){const s=i!==void 0;i=!!i;var a,r=Gn;!s&&Wa&&r&&(a=n[r])&&Jo(a,yM),r=[];var o=n.length;let c;a=4294967295;let l=!1;const u=!!(64&t),f=u?128&t?0:-1:void 0;1&t||(c=o&&n[o-1],c!=null&&typeof c=="object"&&c.constructor===Object?a=--o:c=void 0,!u||128&t||s||(l=!0,a=a-f+f)),t=void 0;for(var h=0;h<o;h++){let d=n[h];if(d!=null&&(d=e(d,i))!=null)if(u&&h>=a){const p=h-f;(t??={})[p]=d}else r[h]=d}if(c)for(let d in c){if((o=c[d])==null||(o=e(o,i))==null)continue;let p;h=+d,u&&!Number.isNaN(h)&&(p=h+f)<a?r[p]=o:(t??={})[d]=o}return t&&(l?r.push(t):r[a]=t),s&&Gn&&(n=uc(n))&&n instanceof uh&&(r[Gn]=(function(d){const p=new uh;return Jo(d,((_,g,m)=>{p[g]=fi(m)})),p.da=d.da,p})(n)),r}function bM(n){return n[0]=Dr(n[0]),n[1]=Dr(n[1]),n}function Dr(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return hh(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Ft];return n.length===0&&1&t?void 0:dc(n,t,Dr)}if(n!=null&&n[La]===Da)return M0(n);if(n instanceof Ri){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(i0){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),n0(),e=e0[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let l=0,u=0;for(;l<t.length-2;l+=3){var a=t[l],r=t[l+1],o=t[l+2],c=e[a>>2];a=e[(3&a)<<4|r>>4],r=e[(15&r)<<2|o>>6],o=e[63&o],i[u++]=c+a+r+o}switch(c=0,o=s,t.length-l){case 2:o=e[(15&(c=t[l+1]))<<2]||s;case 1:t=t[l],i[u]=e[t>>2]+e[(3&t)<<4|c>>4]+o+s}t=i.join("")}n=n.g=t}return n}return n instanceof Ji?n=n.size!==0?n.V(bM):void 0:void 0}return n}let EM,TM;function M0(n){return dc(n=n.v,0|n[Ft],Dr)}function Ds(n,t){return S0(n,t[0],t[1])}function S0(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Ft],jd&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(jd)throw Error("carr");Pa(tM,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&rn(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var a=(e=n).length;if(a){var r=a-1;const c=e[r];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((r-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in c)(a=+o)<r&&(e[a+t]=c[o],delete c[o]);s=-16760833&s|(1023&r)<<14;break t}}if(t){if((o=Math.max(t,a-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return rn(n,64|s|i),n}function wM(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Ft];return n.length===0&&1&e?void 0:pf(n,e,t)}if(n!=null&&n[La]===Da)return mf(n);if(n instanceof Ji){if(2&(t=n.J))return n;if(!n.size)return;if(e=Nr(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[La]===Da?mf(s):Array.isArray(s)?pf(s,0|s[Ft],!!(32&t)):void 0,i[1]=s}return e}return n instanceof Ri?n:void 0}function pf(n,t,e){return 2&t||(!e||4096&t||16&t?n=Ya(n,t,!1,e&&!(16&t)):(Fr(n,34),4&t&&Object.freeze(n))),n}function Jh(n,t,e){return n=new n.constructor(t),e&&(n.h=Gs),n.m=Gs,n}function mf(n){const t=n.v,e=0|t[Ft];return Xn(n,e)?n:jh(n,t,e)?Jh(n,t):Ya(t,e)}function Ya(n,t,e,i){return i??=!!(34&t),n=dc(n,t,wM,i),i=32,e&&(i|=2),rn(n,t=16769217&t|i),n}function Qh(n){const t=n.v,e=0|t[Ft];return Xn(n,e)?jh(n,t,e)?Jh(n,t,!0):new n.constructor(Ya(t,e,!1)):n}function Ka(n){if(n.h!==Gs)return!1;var t=n.v;return Fr(t=Ya(t,0|t[Ft]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function $a(n){if(!Ka(n)&&Xn(n,0|n.v[Ft]))throw Error()}function $s(n,t){t===void 0&&(t=0|n[Ft]),32&t&&!(4096&t)&&rn(n,4096|t)}function jh(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(rn(t,2|e),n.h=Gs,!0)}const y0=Wn(0),os={};function Be(n,t,e,i,s){if((t=Qi(n.v,t,e,s))!==null||i&&n.m!==Gs)return t}function Qi(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),a=n.length-1;let r,o;if(!(a<1+(e?0:-1))){if(s>=a)if(r=n[a],r!=null&&typeof r=="object"&&r.constructor===Object)e=r[t],o=!0;else{if(s!==a)return;e=r}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return o?r[t]=i:n[s]=i,i}return e}}function be(n,t,e,i){$a(n),en(n=n.v,0|n[Ft],t,e,i)}function en(n,t,e,i,s){const a=e+(s?0:-1);var r=n.length-1;if(r>=1+(s?0:-1)&&a>=r){const o=n[r];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[e]=i,t}return a<=r?(n[a]=i,t):(i!==void 0&&(e>=(r=(t??=0|n[Ft])>>14&1023||536870912)?i!=null&&(n[r+(s?0:-1)]={[e]:i}):n[a]=i),t)}function Ps(){return eM===void 0?2:4}function Ls(n,t,e,i,s){let a=n.v,r=0|a[Ft];i=Xn(n,r)?1:i,s=!!s||i===3,i===2&&Ka(n)&&(a=n.v,r=0|a[Ft]);let o=(n=tu(a,t))===Ks?7:0|n[Ft],c=eu(o,r);var l=!(4&c);if(l){4&c&&(n=fi(n),o=0,c=Fs(c,r),r=en(a,r,t,n));let u=0,f=0;for(;u<n.length;u++){const h=e(n[u]);h!=null&&(n[f++]=h)}f<u&&(n.length=f),e=-513&(4|c),c=e&=-1025,c&=-4097}return c!==o&&(rn(n,c),2&c&&Object.freeze(n)),b0(n,c,a,r,t,i,l,s)}function b0(n,t,e,i,s,a,r,o){let c=t;return a===1||a===4&&(2&t||!(16&t)&&32&i)?Is(t)||((t|=!n.length||r&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&rn(n,t),Object.freeze(n)):(a===2&&Is(t)&&(n=fi(n),c=0,t=Fs(t,i),i=en(e,i,s,n)),Is(t)||(o||(t|=16),t!==c&&rn(n,t))),2&t||!(4096&t||16&t)||$s(e,i),n}function tu(n,t,e){return n=Qi(n,t,e),Array.isArray(n)?n:Ks}function eu(n,t){return 2&t&&(n|=2),1|n}function Is(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function E0(n){return Xh(n,!0)}function T0(n){n=fi(n);for(let t=0;t<n.length;t++){const e=n[t]=fi(n[t]);Array.isArray(e[1])&&(e[1]=Nr(e[1]))}return Cr(n)}function hs(n,t,e,i){$a(n),en(n=n.v,0|n[Ft],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function Za(n,t,e){if(2&t)throw Error();const i=Xa(t);let s=tu(n,e,i),a=s===Ks?7:0|s[Ft],r=eu(a,t);return(2&r||Is(r)||16&r)&&(r===a||Is(r)||rn(s,r),s=fi(s),a=0,r=Fs(r,t),en(n,t,e,s,i)),r&=-13,r!==a&&rn(s,r),s}function dl(n,t){var e=gm;return iu(nu(n=n.v),n,void 0,e)===t?t:-1}function nu(n){if(Wa)return n[fr]??(n[fr]=new Map);if(fr in n)return n[fr];const t=new Map;return Object.defineProperty(n,fr,{value:t}),t}function w0(n,t,e,i,s){const a=nu(n),r=iu(a,n,t,e,s);return r!==i&&(r&&(t=en(n,t,r,void 0,s)),a.set(e,i)),t}function iu(n,t,e,i,s){let a=n.get(i);if(a!=null)return a;a=0;for(let r=0;r<i.length;r++){const o=i[r];Qi(t,o,s)!=null&&(a!==0&&(e=en(t,e,a,void 0,s)),a=o)}return n.set(i,a),a}function su(n,t,e){let i=0|n[Ft];const s=Xa(i),a=Qi(n,e,s);let r;if(a!=null&&a[La]===Da){if(!Xn(a))return Ka(a),a.v;r=a.v}else Array.isArray(a)&&(r=a);if(r){const o=0|r[Ft];2&o&&(r=Ya(r,o))}return r=Ds(r,t),r!==a&&en(n,i,e,r,s),r}function A0(n,t,e,i,s){let a=!1;if((i=Qi(n,i,s,(r=>{const o=Zh(r,e,!1,t);return a=o!==r&&o!=null,o})))!=null)return a&&!Xn(i)&&$s(n,t),i}function xe(n,t,e,i){let s=n.v,a=0|s[Ft];if((t=A0(s,a,t,e,i))==null)return t;if(a=0|s[Ft],!Xn(n,a)){const r=Qh(t);r!==t&&(Ka(n)&&(s=n.v,a=0|s[Ft]),a=en(s,a,e,t=r,i),$s(s,a))}return t}function R0(n,t,e,i,s,a,r,o){var c=Xn(n,e);a=c?1:a,r=!!r||a===3,c=o&&!c,(a===2||c)&&Ka(n)&&(e=0|(t=n.v)[Ft]);var l=(n=tu(t,s))===Ks?7:0|n[Ft],u=eu(l,e);if(o=!(4&u)){var f=n,h=e;const d=!!(2&u);d&&(h|=2);let p=!d,_=!0,g=0,m=0;for(;g<f.length;g++){const M=Zh(f[g],i,!1,h);if(M instanceof i){if(!d){const T=Xn(M);p&&=!T,_&&=T}f[m++]=M}}m<g&&(f.length=m),u|=4,u=_?-4097&u:4096|u,u=p?8|u:-9&u}if(u!==l&&(rn(n,u),2&u&&Object.freeze(n)),c&&!(8&u||!n.length&&(a===1||a===4&&(2&u||!(16&u)&&32&e)))){for(Is(u)&&(n=fi(n),u=Fs(u,e),e=en(t,e,s,n)),i=n,c=u,l=0;l<i.length;l++)(f=i[l])!==(u=Qh(f))&&(i[l]=u);c|=8,rn(n,u=c=i.length?4096|c:-4097&c)}return b0(n,u,t,e,s,a,o,r)}function ji(n,t,e){const i=n.v;return R0(n,i,0|i[Ft],t,e,Ps(),!1,!0)}function C0(n){return n==null&&(n=void 0),n}function Ht(n,t,e,i,s){return be(n,e,i=C0(i),s),i&&!Xn(i)&&$s(n.v),n}function Sr(n,t,e,i){t:{var s=i=C0(i);$a(n);const a=n.v;let r=0|a[Ft];if(s==null){const o=nu(a);if(iu(o,a,r,e)!==t)break t;o.set(e,0)}else r=w0(a,r,e,t);en(a,r,t,s)}i&&!Xn(i)&&$s(n.v)}function Fs(n,t){return-273&(2&t?2|n:-3&n)}function au(n,t,e,i){var s=i;$a(n),n=R0(n,i=n.v,0|i[Ft],e,t,2,!0),s=s??new e,n.push(s),t=e=n===Ks?7:0|n[Ft],(s=Xn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&rn(n,e),s||$s(i)}function ni(n,t,e){return qa(Be(n,t,void 0,e))}function We(n,t){return Be(n,t,void 0,void 0,wi)??0}function ts(n,t,e){if(e!=null){if(typeof e!="number"||!hc(e))throw ch("int32");e|=0}be(n,t,e)}function kt(n,t,e){be(n,t,xr(e))}function qn(n,t,e){hs(n,t,Br(e),"")}function Qo(n,t,e){{$a(n);const r=n.v;let o=0|r[Ft];if(e==null)en(r,o,t);else{var i=n=e===Ks?7:0|e[Ft],s=Is(n),a=s||Object.isFrozen(e);for(s||(n=0),a||(e=fi(e),i=0,n=Fs(n,o),a=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const c=e[s],l=v0(c);Object.is(c,l)||(a&&(e=fi(e),i=0,n=Fs(n,o),a=!1),e[s]=l)}n!==i&&(a&&(e=fi(e),n=Fs(n,o)),rn(e,n)),en(r,o,t,e)}}}function fc(n,t,e){$a(n),Ls(n,t,pn,2,!0).push(v0(e))}var pa=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function ru(n,t){if(typeof n=="string")return new pa(s0(n),t);if(Array.isArray(n))return new pa(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new pa(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new pa(n,!1);if(n.constructor===Ri)return t=Wh(n)||new Uint8Array(0),new pa(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new pa(n,!1);throw Error()}function ou(n,t){let e,i=0,s=0,a=0;const r=n.h;let o=n.g;do e=r[o++],i|=(127&e)<<a,a+=7;while(a<32&&128&e);if(a>32)for(s|=(127&e)>>4,a=3;a<32&&128&e;a+=7)e=r[o++],s|=(127&e)<<a;if(Ns(n,o),!(128&e))return t(i>>>0,s>>>0);throw Error()}function cu(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const a=s[e++];if(t|=a,(128&a)==0)return Ns(n,e),!!(127&t)}throw Error()}function gs(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Ns(n,e),s}function Li(n){return gs(n)>>>0}function jo(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const a=t[e+2];return t=t[e+3],Ns(n,n.g+4),n=2*((s=(i<<0|s<<8|a<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function AM(n){return gs(n)}function Ns(n,t){if(n.g=t,t>n.l)throw Error()}function P0(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function L0(n,t){if(t==0)return Hs();var e=P0(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):cM?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?Hs():new Ri(e,Ca)}var gf=[];function D0(n,t,e,i){if(tc.length){const s=tc.pop();return s.o(i),s.g.init(n,t,e,i),s}return new RM(n,t,e,i)}function I0(n){n.g.clear(),n.l=-1,n.h=-1,tc.length<100&&tc.push(n)}function F0(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=Li(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Bo(n){switch(n.h){case 0:n.h!=0?Bo(n):cu(n.g);break;case 1:Ns(n=n.g,n.g+8);break;case 2:if(n.h!=2)Bo(n);else{var t=Li(n.g);Ns(n=n.g,n.g+t)}break;case 5:Ns(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!F0(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Bo(n)}break;default:throw Error()}}function kr(n,t,e){const i=n.g.l;var s=Li(n.g);let a=(s=n.g.g+s)-i;if(a<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),a=s-n.g.g),a)throw Error();return n.g.g=s,n.g.l=i,t}function lu(n){var t=Li(n.g),e=P0(n=n.g,t);if(n=n.h,V3){var i,s=n;(i=ll)||(i=ll=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var a=i.decode(s)}catch(o){if(bo===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),bo=!0}catch{bo=!1}}throw!bo&&(ll=void 0),o}}else{t=(a=e)+t,e=[];let o,c=null;for(;a<t;){var r=n[a++];r<128?e.push(r):r<224?a>=t?Rs():(o=n[a++],r<194||(192&o)!=128?(a--,Rs()):e.push((31&r)<<6|63&o)):r<240?a>=t-1?Rs():(o=n[a++],(192&o)!=128||r===224&&o<160||r===237&&o>=160||(192&(i=n[a++]))!=128?(a--,Rs()):e.push((15&r)<<12|(63&o)<<6|63&i)):r<=244?a>=t-2?Rs():(o=n[a++],(192&o)!=128||o-144+(r<<28)>>30!=0||(192&(i=n[a++]))!=128||(192&(s=n[a++]))!=128?(a--,Rs()):(r=(7&r)<<18|(63&o)<<12|(63&i)<<6|63&s,r-=65536,e.push(55296+(r>>10&1023),56320+(1023&r)))):Rs(),e.length>=8192&&(c=Qd(c,e),e.length=0)}a=Qd(c,e)}return a}function N0(n){const t=Li(n.g);return L0(n.g,t)}function pc(n,t,e){var i=Li(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var RM=class{constructor(n,t,e,i){if(gf.length){const s=gf.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,a,r,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,a,r,o)}init(s,a,r,{Y:o=!1,ea:c=!1}={}){this.Y=o,this.ea=c,s&&(s=ru(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=a||0,this.l=r!==void 0?this.m+r:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},tc=[];function _f(n){return n?/^\d+$/.test(n)?(lc(n),new dh(Ue,$e)):null:CM||=new dh(0,0)}var dh=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let CM;function xf(n){return n?/^-?\d+$/.test(n)?(lc(n),new fh(Ue,$e)):null:PM||=new fh(0,0)}var fh=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let PM;function Sa(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function Ja(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function mc(n,t){if(t>=0)Ja(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function hu(n){var t=Ue;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Na(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function si(n,t,e){Ja(n.g,8*t+e)}function uu(n,t){return si(n,t,2),t=n.g.end(),Na(n,t),t.push(n.h),t}function du(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function gc(n,t,e){si(n,t,2),Ja(n.g,e.length),Na(n,n.g.end()),Na(n,e)}function ec(n,t,e,i){e!=null&&(t=uu(n,t),i(e,n),du(n,t))}function Ii(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var fu=Ii(),U0=Ii(),pu=Ii(),mu=Ii(),gu=Ii(),O0=Ii(),LM=Ii(),_c=Ii(),B0=Ii(),k0=Ii();function Fi(n,t,e){var i=n.v;Gn&&Gn in i&&(i=i[Gn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var Nt=class{constructor(n,t){this.v=S0(n,t,void 0,2048)}toJSON(){return M0(this)}j(){var n=dS,t=this.v,e=n.g,i=Gn;if(Wa&&i&&t[i]?.[e]!=null&&Pa(Q3,3),t=n.g,af&&Gn&&af===void 0&&(i=(e=this.v)[Gn])&&(i=i.da))try{i(e,t,SM)}catch(s){t0(s)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[Ft];return jh(this,n,t)?Jh(this,n,!0):new this.constructor(Ya(n,t,!1))}};Nt.prototype[La]=Da,Nt.prototype.toString=function(){return this.v.toString()};var Qa=class{constructor(n,t,e){this.g=n,this.h=t,n=fu,this.l=!!n&&e===n||!1}};function xc(n,t){return new Qa(n,t,fu)}function z0(n,t,e,i,s){ec(n,e,W0(t,i),s)}const DM=xc((function(n,t,e,i,s){return n.h===2&&(kr(n,su(t,i,e),s),!0)}),z0),IM=xc((function(n,t,e,i,s){return n.h===2&&(kr(n,su(t,i,e),s),!0)}),z0);var vc=Symbol(),Mc=Symbol(),ph=Symbol(),vf=Symbol(),Mf=Symbol();let V0,H0;function Zs(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(f){switch(typeof f){case"boolean":return EM||=[0,void 0,!0];case"number":return f>0?void 0:f===0?TM||=[0,void 0]:[-f,void 0];case"string":return[0,f];case"object":return f}})(i[0]);var a=i[1];let r=1;a&&a.constructor===Object&&(s.ba=a,typeof(a=i[++r])=="function"&&(s.ma=!0,V0??=a,H0??=i[r+1],a=i[r+=2]));const o={};for(;a&&Array.isArray(a)&&a.length&&typeof a[0]=="number"&&a[0]>0;){for(var c=0;c<a.length;c++)o[a[c]]=a;a=i[++r]}for(c=1;a!==void 0;){let f;typeof a=="number"&&(c+=a,a=i[++r]);var l=void 0;if(a instanceof Qa?f=a:(f=DM,r--),f?.l){a=i[++r],l=i;var u=r;typeof a=="function"&&(a=a(),l[u]=a),l=a}for(u=c+1,typeof(a=i[++r])=="number"&&a<0&&(u-=a,a=i[++r]);c<u;c++){const h=o[c];l?e(s,c,f,l,h):t(s,c,f,h)}}return i[n]=s}function G0(n){return Array.isArray(n)?n[0]instanceof Qa?n:[IM,n]:[n,void 0]}function W0(n,t){return n instanceof Nt?n.v:Array.isArray(n)?Ds(n,t):void 0}function _u(n,t,e,i){const s=e.g;n[t]=i?(a,r,o)=>s(a,r,o,i):s}function xu(n,t,e,i,s){const a=e.g;let r,o;n[t]=(c,l,u)=>a(c,l,u,o||=Zs(Mc,_u,xu,i).T,r||=vu(i),s)}function vu(n){let t=n[ph];if(t!=null)return t;const e=Zs(Mc,_u,xu,n);return t=e.ma?(i,s)=>V0(i,s,e):(i,s)=>{for(;F0(s)&&s.h!=4;){var a=s.l,r=e[a];if(r==null){var o=e.ba;o&&(o=o[a])&&(o=NM(o))!=null&&(r=e[a]=o)}if(r==null||!r(s,i,a)){if(r=(o=s).m,Bo(o),o.ha)var c=void 0;else c=o.g.g-r,o.g.g=r,c=L0(o.g,c);r=void 0,o=i,c&&((r=o[Gn]??(o[Gn]=new uh))[a]??(r[a]=[])).push(c)}}return(i=uc(i))&&(i.da=e.qa[Mf]),!0},n[ph]=t,n[Mf]=FM.bind(n),t}function FM(n,t,e,i){var s=this[Mc];const a=this[ph],r=Ds(void 0,s.T),o=uc(n);if(o){var c=!1,l=s.ba;if(l){if(s=(u,f,h)=>{if(h.length!==0)if(l[f])for(const d of h){u=D0(d);try{c=!0,a(r,u)}finally{I0(u)}}else i?.(n,f,h)},t==null)Jo(o,s);else if(o!=null){const u=o[t];u&&s(o,t,u)}if(c){let u=0|n[Ft];if(2&u&&2048&u&&!e?.Ka)throw Error();const f=Xa(u),h=(d,p)=>{if(Qi(n,d,f)!=null){if(e?.Qa===1)return;throw Error()}p!=null&&(u=en(n,u,d,p,f)),delete o[d]};t==null?l0(r,0|r[Ft],((d,p)=>{h(d,p)})):h(t,Qi(r,t,f))}}}}function NM(n){const t=(n=G0(n))[0].g;if(n=n[1]){const e=vu(n),i=Zs(Mc,_u,xu,n).T;return(s,a,r)=>t(s,a,r,i,e)}return t}function Sc(n,t,e){n[t]=e.h}function yc(n,t,e,i){let s,a;const r=e.h;n[t]=(o,c,l)=>r(o,c,l,a||=Zs(vc,Sc,yc,i).T,s||=X0(i))}function X0(n){let t=n[vf];if(!t){const e=Zs(vc,Sc,yc,n);t=(i,s)=>q0(i,s,e),n[vf]=t}return t}function q0(n,t,e){l0(n,0|n[Ft],((i,s)=>{if(s!=null){var a=(function(r,o){var c=r[o];if(c)return c;if((c=r.ba)&&(c=c[o])){var l=(c=G0(c))[0].h;if(c=c[1]){const u=X0(c),f=Zs(vc,Sc,yc,c).T;c=r.ma?H0(f,u):(h,d,p)=>l(h,d,p,f,u)}else c=l;return r[o]=c}})(e,i);a?a(t,s,i):i<500||Pa(lh,3)}})),(n=uc(n))&&Jo(n,((i,s,a)=>{for(Na(t,t.g.end()),i=0;i<a.length;i++)Na(t,Wh(a[i])||new Uint8Array(0))}))}const UM=Wn(0);function ja(n,t){if(Array.isArray(t)){var e=0|t[Ft];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const a=n(t[i]);a!=null&&(t[s++]=a)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&rn(t,n),2&n&&Object.freeze(t),t}}function En(n,t,e){return new Qa(n,t,e)}function tr(n,t,e){return new Qa(n,t,e)}function Tn(n,t,e){en(n,0|n[Ft],t,e,Xa(0|n[Ft]))}var OM=xc((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=fi(n=kr(n,Ds([void 0,void 0],i),s)),s=Xa(i=0|t[Ft]),2&i)throw Error();let a=Qi(t,e,s);if(a instanceof Ji)(2&a.J)!=0?(a=a.V(),a.push(n),en(t,i,e,a,s)):a.Ma(n);else if(Array.isArray(a)){var r=0|a[Ft];8192&r||rn(a,r|=8192),2&r&&(a=T0(a),en(t,i,e,a,s)),a.push(n)}else en(t,i,e,Cr([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof Ji)t.forEach(((a,r)=>{ec(n,e,Ds([r,a],i),s)}));else if(Array.isArray(t)){for(let a=0;a<t.length;a++){const r=t[a];Array.isArray(r)&&ec(n,e,Ds(r,i),s)}Cr(t)}}));function Y0(n,t,e){(t=wi(t))!=null&&(si(n,e,5),n=n.g,qh(t),hu(n))}function K0(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Ur(64,i));if(Or(i)){if(s==="string")return g0(i);if(s==="number")return $h(i)}})(t),t!=null&&(typeof t=="string"&&xf(t),t!=null))switch(si(n,e,0),typeof t){case"number":n=n.g,Ia(t),Sa(n,Ue,$e);break;case"bigint":e=BigInt.asUintN(64,t),e=new fh(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Sa(n.g,e.h,e.g);break;default:e=xf(t),Sa(n.g,e.h,e.g)}}function $0(n,t,e){(t=qa(t))!=null&&t!=null&&(si(n,e,0),mc(n.g,t))}function Z0(n,t,e){(t=f0(t))!=null&&(si(n,e,0),n.g.g.push(t?1:0))}function J0(n,t,e){(t=pn(t))!=null&&gc(n,e,jp(t))}function Q0(n,t,e,i,s){ec(n,e,W0(t,i),s)}function j0(n,t,e){(t=t==null||typeof t=="string"||t instanceof Ri?t:void 0)!=null&&gc(n,e,ru(t,!0).buffer)}function tm(n,t,e){(t=p0(t))!=null&&t!=null&&(si(n,e,0),Ja(n.g,t))}function em(n,t,e){return(n.h===5||n.h===2)&&(t=Za(t,0|t[Ft],e),n.h==2?pc(n,jo,t):t.push(jo(n.g)),!0)}var Ze=En((function(n,t,e){return n.h===5&&(Tn(t,e,jo(n.g)),!0)}),Y0,_c),BM=tr(em,(function(n,t,e){if((t=ja(wi,t))!=null)for(let r=0;r<t.length;r++){var i=n,s=e,a=t[r];a!=null&&(si(i,s,5),i=i.g,qh(a),hu(i))}}),_c),Mu=tr(em,(function(n,t,e){if((t=ja(wi,t))!=null&&t.length){si(n,e,2),Ja(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,qh(t[i]),hu(e)}}),_c),kM=En((function(n,t,e){return n.h===5&&(Tn(t,e,(n=jo(n.g))===0?void 0:n),!0)}),Y0,_c),_s=En((function(n,t,e){return n.h!==0?n=!1:(Tn(t,e,ou(n.g,d0)),n=!0),n}),K0,O0),fl=En((function(n,t,e){return n.h!==0?t=!1:(Tn(t,e,(n=ou(n.g,d0))===UM?void 0:n),t=!0),t}),K0,O0),zM=En((function(n,t,e){return n.h!==0?n=!1:(Tn(t,e,ou(n.g,hM)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(uM(64,i));if(Or(i)){if(s==="string")return s=Fa(Number(i)),Ws(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(lc(i),i=Pr(Ue,$e))),i;if(s==="number")return(i=Fa(i))>=0&&Ws(i)||(Ia(i),i=u0(Ue,$e)),i}})(t),t!=null&&(typeof t=="string"&&_f(t),t!=null))switch(si(n,e,0),typeof t){case"number":n=n.g,Ia(t),Sa(n,Ue,$e);break;case"bigint":e=BigInt.asUintN(64,t),e=new dh(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Sa(n.g,e.h,e.g);break;default:e=_f(t),Sa(n.g,e.h,e.g)}}),LM),tn=En((function(n,t,e){return n.h===0&&(Tn(t,e,gs(n.g)),!0)}),$0,mu),zr=tr((function(n,t,e){return(n.h===0||n.h===2)&&(t=Za(t,0|t[Ft],e),n.h==2?pc(n,gs,t):t.push(gs(n.g)),!0)}),(function(n,t,e){if((t=ja(qa,t))!=null&&t.length){e=uu(n,e);for(let i=0;i<t.length;i++)mc(n.g,t[i]);du(n,e)}}),mu),xa=En((function(n,t,e){return n.h===0&&(Tn(t,e,(n=gs(n.g))===0?void 0:n),!0)}),$0,mu),ke=En((function(n,t,e){return n.h===0&&(Tn(t,e,cu(n.g)),!0)}),Z0,U0),Us=En((function(n,t,e){return n.h===0&&(Tn(t,e,(n=cu(n.g))===!1?void 0:n),!0)}),Z0,U0),Mn=tr((function(n,t,e){return n.h===2&&(n=lu(n),Za(t,0|t[Ft],e).push(n),!0)}),(function(n,t,e){if((t=ja(pn,t))!=null)for(let r=0;r<t.length;r++){var i=n,s=e,a=t[r];a!=null&&gc(i,s,jp(a))}}),pu),ds=En((function(n,t,e){return n.h===2&&(Tn(t,e,(n=lu(n))===""?void 0:n),!0)}),J0,pu),Te=En((function(n,t,e){return n.h===2&&(Tn(t,e,lu(n)),!0)}),J0,pu),un=(function(n,t,e=fu){return new Qa(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Ds(void 0,i),Za(t,0|t[Ft],e).push(i),kr(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let a=0;a<t.length;a++)Q0(n,t[a],e,i,s);1&(n=0|t[Ft])||rn(t,1|n)}})),Ie=xc((function(n,t,e,i,s,a){if(n.h!==2)return!1;let r=0|t[Ft];return w0(t,r,a,e,Xa(r)),kr(n,t=su(t,i,e),s),!0}),Q0),nm=En((function(n,t,e){return n.h===2&&(Tn(t,e,N0(n)),!0)}),j0,B0),VM=tr((function(n,t,e){return(n.h===0||n.h===2)&&(t=Za(t,0|t[Ft],e),n.h==2?pc(n,Li,t):t.push(Li(n.g)),!0)}),(function(n,t,e){if((t=ja(p0,t))!=null)for(let r=0;r<t.length;r++){var i=n,s=e,a=t[r];a!=null&&(si(i,s,0),Ja(i.g,a))}}),gu),HM=En((function(n,t,e){return n.h===0&&(Tn(t,e,(n=Li(n.g))===0?void 0:n),!0)}),tm,gu),yn=En((function(n,t,e){return n.h===0&&(Tn(t,e,gs(n.g)),!0)}),(function(n,t,e){(t=qa(t))!=null&&(t=parseInt(t,10),si(n,e,0),mc(n.g,t))}),k0);class GM{constructor(t,e){var i=Kn;this.g=t,this.h=e,this.m=xe,this.j=Ht,this.defaultValue=void 0,this.l=i.Oa!=null?h0:void 0}register(){rc(this)}}function Ni(n,t){return new GM(n,t)}function xs(n,t){return(e,i)=>{{const a={ea:!0};i&&Object.assign(a,i),e=D0(e,void 0,void 0,a);try{const r=new n,o=r.v;vu(t)(o,e);var s=r}finally{I0(e)}}return s}}function bc(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const r=this.g;return this.g=[],r}}}};q0(this.v,t,Zs(vc,Sc,yc,n)),Na(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let a=0;for(let r=0;r<s;r++){const o=i[r];e.set(o,a),a+=o.length}return t.l=[e],e}}var Sf=class extends Nt{constructor(n){super(n)}},yf=[0,ds,En((function(n,t,e){return n.h===2&&(Tn(t,e,(n=N0(n))===Hs()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof Nt){const i=t.Ra;return void(i?(t=i(t),t!=null&&gc(n,e,ru(t,!0).buffer)):Pa(lh,3))}if(Array.isArray(t))return void Pa(lh,3)}j0(n,t,e)}),B0)];let pl,bf=globalThis.trustedTypes;function Ef(n){var t;return pl===void 0&&(pl=(function(){let e=null;if(!bf)return e;try{const i=s=>s;e=bf.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=pl)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function Eo(n,...t){if(t.length===0)return Ef(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return Ef(e)}var im=[0,tn,yn,ke,-1,zr,yn,-1,ke],WM=class extends Nt{constructor(n){super(n)}},sm=[0,ke,Te,ke,yn,-1,tr((function(n,t,e){return(n.h===0||n.h===2)&&(t=Za(t,0|t[Ft],e),n.h==2?pc(n,AM,t):t.push(gs(n.g)),!0)}),(function(n,t,e){if((t=ja(qa,t))!=null&&t.length){e=uu(n,e);for(let i=0;i<t.length;i++)mc(n.g,t[i]);du(n,e)}}),k0),Te,-1,[0,ke,-1],yn,ke,-1],am=[0,3,ke,-1,2,[0,[2],tn,Ie,[0,En((function(n,t,e){return n.h===0&&(Tn(t,e,Li(n.g)),!0)}),tm,gu)]],[0,yn,ke,yn,ke,yn,ke,Te,-1],[0,[3,4],Te,-1,Ie,[0,tn],Ie,[0,yn]],[0]],rm=[0,Te,-2],Tf=class extends Nt{constructor(n){super(n)}},om=[0],cm=[0,tn,ke,1,ke,-4],Kn=class extends Nt{constructor(n){super(n,2)}},nn={};nn[336783863]=[0,Te,ke,-1,tn,[0,[1,2,3,4,5,6,7,8,9],Ie,om,Ie,sm,Ie,rm,Ie,cm,Ie,im,Ie,[0,Te,-2],Ie,[0,Te,yn],Ie,am,Ie,[0,yn,-1,ke]],[0,Te],ke,[0,[1,3],[2,4],Ie,[0,zr],-1,Ie,[0,Mn],-1,un,[0,Te,-1]],Te];var wf=[0,fl,-1,Us,-3,fl,zr,ds,xa,fl,-1,Us,xa,Us,-2,ds];function Fe(n,t){fc(n,3,t)}function fe(n,t){fc(n,4,t)}var Un=class extends Nt{constructor(n){super(n,500)}o(n){return Ht(this,0,7,n)}},yr=[-1,{}],Af=[0,Te,1,yr],Rf=[0,Te,Mn,yr];function ai(n,t){au(n,1,Un,t)}function ze(n,t){fc(n,10,t)}function Me(n,t){fc(n,15,t)}var $n=class extends Nt{constructor(n){super(n,500)}o(n){return Ht(this,0,1001,n)}},lm=[-500,un,[-500,ds,-1,Mn,-3,[-2,nn,ke],un,yf,xa,-1,Af,Rf,un,[0,ds,Us],ds,wf,xa,Mn,987,Mn],4,un,[-500,Te,-1,[-1,{}],998,Te],un,[-500,Te,Mn,-1,[-2,{},ke],997,Mn,-1],xa,un,[-500,Te,Mn,yr,998,Mn],Mn,xa,Af,Rf,un,[0,ds,-1,yr],Mn,-2,wf,ds,-1,Us,[0,Us,HM],978,yr,un,yf];$n.prototype.g=bc(lm);var XM=xs($n,lm),qM=class extends Nt{constructor(n){super(n)}},hm=class extends Nt{constructor(n){super(n)}g(){return ji(this,qM,1)}},um=[0,un,[0,tn,Ze,Te,-1]],Ec=xs(hm,um),YM=class extends Nt{constructor(n){super(n)}},KM=class extends Nt{constructor(n){super(n)}},ml=class extends Nt{constructor(n){super(n)}l(){return xe(this,YM,2)}g(){return ji(this,KM,5)}},dm=xs(class extends Nt{constructor(n){super(n)}},[0,Mn,zr,Mu,[0,yn,[0,tn,-3],[0,Ze,-3],[0,tn,-1,[0,un,[0,tn,-2]]],un,[0,Ze,-1,Te,Ze]],Te,-1,_s,un,[0,tn,Ze],Mn,_s]),fm=class extends Nt{constructor(n){super(n)}},ya=xs(class extends Nt{constructor(n){super(n)}},[0,un,[0,Ze,-4]]),pm=class extends Nt{constructor(n){super(n)}},Vr=xs(class extends Nt{constructor(n){super(n)}},[0,un,[0,Ze,-4]]),$M=class extends Nt{constructor(n){super(n)}},ZM=[0,tn,-1,Mu,yn],mm=class extends Nt{constructor(n){super(n)}};mm.prototype.g=bc([0,Ze,-4,_s]);var JM=class extends Nt{constructor(n){super(n)}},QM=xs(class extends Nt{constructor(n){super(n)}},[0,un,[0,1,tn,Te,um],_s]),Cf=class extends Nt{constructor(n){super(n)}},jM=class extends Nt{constructor(n){super(n)}na(){const n=Be(this,1,void 0,void 0,E0);return n??Hs()}},tS=class extends Nt{constructor(n){super(n)}},gm=[1,2],eS=xs(class extends Nt{constructor(n){super(n)}},[0,un,[0,gm,Ie,[0,Mu],Ie,[0,nm],tn,Te],_s]),Su=class extends Nt{constructor(n){super(n)}},_m=[0,Te,tn,Ze,Mn,-1],Pf=class extends Nt{constructor(n){super(n)}},nS=[0,ke,-1],Lf=class extends Nt{constructor(n){super(n)}},ko=[1,2,3,4,5,6],nc=class extends Nt{constructor(n){super(n)}g(){return Be(this,1,void 0,void 0,E0)!=null}l(){return pn(Be(this,2))!=null}},Ge=class extends Nt{constructor(n){super(n)}g(){return f0(Be(this,2))??!1}},xm=[0,nm,Te,[0,tn,_s,-1],[0,zM,_s]],Je=[0,xm,ke,[0,ko,Ie,cm,Ie,sm,Ie,im,Ie,om,Ie,rm,Ie,am],yn],Tc=class extends Nt{constructor(n){super(n)}},yu=[0,Je,Ze,-1,tn],iS=Ni(502141897,Tc);nn[502141897]=yu;var sS=xs(class extends Nt{constructor(n){super(n)}},[0,[0,yn,-1,BM,VM],ZM]),vm=class extends Nt{constructor(n){super(n)}},Mm=class extends Nt{constructor(n){super(n)}},mh=[0,Je,Ze,[0,Je],ke],aS=Ni(508968150,Mm);nn[508968150]=[0,Je,yu,mh,Ze,[0,[0,xm]]],nn[508968149]=mh;var ma=class extends Nt{constructor(n){super(n)}l(){return xe(this,Su,2)}g(){be(this,2)}},Sm=[0,Je,_m];nn[478825465]=Sm;var rS=class extends Nt{constructor(n){super(n)}},ym=class extends Nt{constructor(n){super(n)}},bu=class extends Nt{constructor(n){super(n)}},Eu=class extends Nt{constructor(n){super(n)}},bm=class extends Nt{constructor(n){super(n)}},Df=[0,Je,[0,Je],Sm,-1],Em=[0,Je,Ze,tn],Tu=[0,Je,Ze],Tm=[0,Je,Em,Tu,Ze],oS=Ni(479097054,bm);nn[479097054]=[0,Je,Tm,Df],nn[463370452]=Df,nn[464864288]=Em;var cS=Ni(462713202,Eu);nn[462713202]=Tm,nn[474472470]=Tu;var lS=class extends Nt{constructor(n){super(n)}},wm=class extends Nt{constructor(n){super(n)}},Am=class extends Nt{constructor(n){super(n)}},Rm=class extends Nt{constructor(n){super(n)}},wu=[0,Je,Ze,-1,tn],gh=[0,Je,Ze,ke];Rm.prototype.g=bc([0,Je,Tu,[0,Je],yu,mh,wu,gh]);var Cm=class extends Nt{constructor(n){super(n)}},hS=Ni(456383383,Cm);nn[456383383]=[0,Je,_m];var Pm=class extends Nt{constructor(n){super(n)}},uS=Ni(476348187,Pm);nn[476348187]=[0,Je,nS];var Lm=class extends Nt{constructor(n){super(n)}},If=class extends Nt{constructor(n){super(n)}},Dm=[0,yn,-1],dS=Ni(458105876,class extends Nt{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[Ft];return n=Xn(this,e),t=(function(i,s,a,r){var o=If;!r&&Ka(i)&&(a=0|(s=i.v)[Ft]);var c=Qi(s,2);if(i=!1,c==null){if(r)return ff();c=[]}else if(c.constructor===Ji){if(!(2&c.J)||r)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Ft])):c=[];if(r){if(!c.length)return ff();i||(i=!0,Nr(c))}else i&&(i=!1,Cr(c),c=T0(c));return!i&&32&a&&Fr(c,32),a=en(s,a,2,r=new Ji(c,o,pM,void 0)),i||$s(s,a),r})(this,t,e,n),!n&&If&&(t.ra=!0),t}});nn[458105876]=[0,Dm,OM,[!0,_s,[0,Te,-1,Mn]],[0,zr,ke,yn]];var Au=class extends Nt{constructor(n){super(n)}},Im=Ni(458105758,Au);nn[458105758]=[0,Je,Te,Dm];var gl=class extends Nt{constructor(n){super(n)}},Ff=[0,kM,-1,Us],fS=class extends Nt{constructor(n){super(n)}},Fm=class extends Nt{constructor(n){super(n)}},_h=[1,2];Fm.prototype.g=bc([0,_h,Ie,Ff,Ie,[0,un,Ff]]);var Nm=class extends Nt{constructor(n){super(n)}},pS=Ni(443442058,Nm);nn[443442058]=[0,Je,Te,tn,Ze,Mn,-1,ke,Ze],nn[514774813]=wu;var Um=class extends Nt{constructor(n){super(n)}},mS=Ni(516587230,Um);function xh(n,t){return t=t?t.clone():new Su,n.displayNamesLocale!==void 0?be(t,1,Br(n.displayNamesLocale)):n.displayNamesLocale===void 0&&be(t,1),n.maxResults!==void 0?ts(t,2,n.maxResults):"maxResults"in n&&be(t,2),n.scoreThreshold!==void 0?kt(t,3,n.scoreThreshold):"scoreThreshold"in n&&be(t,3),n.categoryAllowlist!==void 0?Qo(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&be(t,4),n.categoryDenylist!==void 0?Qo(t,5,n.categoryDenylist):"categoryDenylist"in n&&be(t,5),t}function Om(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function Ru(n,t=-1,e=""){return{categories:n.map((i=>({index:ni(i,1)??0??-1,score:We(i,2)??0,categoryName:pn(Be(i,3))??""??"",displayName:pn(Be(i,4))??""??""}))),headIndex:t,headName:e}}function gS(n){const t={classifications:ji(n,JM,1).map((e=>Ru(xe(e,hm,4)?.g()??[],ni(e,2)??0,pn(Be(e,3))??"")))};return(function(e){return e==null?e:typeof e=="bigint"?(hh(e)?e=Number(e):(e=Ur(64,e),e=hh(e)?Number(e):String(e)),e):Or(e)?typeof e=="number"?$h(e):g0(e):void 0})(Be(n,2,void 0,void 0,Zo))!=null&&(t.timestampMs=Om(Be(n,2,void 0,void 0,Zo)??y0)),t}function Bm(n){var t=Ls(n,3,wi,Ps()),e=Ls(n,2,qa,Ps()),i=Ls(n,1,pn,Ps()),s=Ls(n,9,pn,Ps());const a={categories:[],keypoints:[]};for(let r=0;r<t.length;r++)a.categories.push({score:t[r],index:e[r]??-1,categoryName:i[r]??"",displayName:s[r]??""});if((t=xe(n,ml,4)?.l())&&(a.boundingBox={originX:ni(t,1,os)??0,originY:ni(t,2,os)??0,width:ni(t,3,os)??0,height:ni(t,4,os)??0,angle:0}),xe(n,ml,4)?.g().length)for(const r of xe(n,ml,4).g())a.keypoints.push({x:Be(r,1,void 0,os,wi)??0,y:Be(r,2,void 0,os,wi)??0,score:Be(r,4,void 0,os,wi)??0,label:pn(Be(r,3,void 0,os))??""});return a}function wc(n){const t=[];for(const e of ji(n,pm,1))t.push({x:We(e,1)??0,y:We(e,2)??0,z:We(e,3)??0,visibility:We(e,4)??0});return t}function br(n){const t=[];for(const e of ji(n,fm,1))t.push({x:We(e,1)??0,y:We(e,2)??0,z:We(e,3)??0,visibility:We(e,4)??0});return t}function Nf(n){return Array.from(n,(t=>t>127?t-256:t))}function Uf(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let a=0;a<n.length;a++)e+=n[a]*t[a],i+=n[a]*n[a],s+=t[a]*t[a];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let To;nn[516587230]=[0,Je,wu,gh,Ze],nn[518928384]=gh;const _S=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function km(n){if(n)return!0;if(To===void 0)try{await WebAssembly.instantiate(_S),To=!0}catch{To=!1}return To}async function wo(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await km(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var Cs=class{};function zm(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function Of(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function Vm(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Ot(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function Bf(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=Vm(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function kf(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function Si(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function cs(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,a,r)=>{a?(e(i,r),i=[]):i.push(s)}}Cs.forVisionTasks=function(n,t=!1){return wo("vision",n??Eo``,t)},Cs.forTextTasks=function(n,t=!1){return wo("text",n??Eo``,t)},Cs.forGenAiTasks=function(n,t=!1){return wo("genai",n??Eo``,t)},Cs.forAudioTasks=function(n,t=!1){return wo("audio",n??Eo``,t)},Cs.isSimdSupported=function(n=!1){return km(n)};async function xS(n,t,e,i){return n=await(async(s,a,r,o,c)=>{if(a&&await Of(a),!self.ModuleFactory||r&&(await Of(r),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((a=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(a.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,o)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function _l(n,t){const e=xe(n.baseOptions,nc,1)||new nc;typeof t=="string"?(be(e,2,Br(t)),be(e,1)):t instanceof Uint8Array&&(be(e,1,Xh(t,!1)),be(e,2)),Ht(n.baseOptions,0,1,e)}function zf(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function wt(n,t){n.C=Math.max(n.C,t)}function Ac(n,t){n.B=new Un,qn(n.B,2,"PassThroughCalculator"),Fe(n.B,"free_memory"),fe(n.B,"free_memory_unused_out"),ze(t,"free_memory"),ai(t,n.B)}function Ua(n,t){Fe(n.B,t),fe(n.B,t+"_unused_out")}function Rc(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var vh=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){const e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(xe(this.baseOptions,nc,1)?.g()||xe(this.baseOptions,nc,1)?.l()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let a=xe(i.baseOptions,Lf,3);if(!a){var r=a=new Lf,o=new Tf;Sr(r,4,ko,o)}"delegate"in s&&(s.delegate==="GPU"?(s=a,r=new WM,Sr(s,2,ko,r)):(s=a,r=new Tf,Sr(s,4,ko,r))),Ht(i.baseOptions,0,3,a)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),_l(this,"/model.dat"),this.m(),this.L()}));if(e.modelAssetBuffer instanceof Uint8Array)_l(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){const s=[];for(var a=0;;){const{done:r,value:o}=await i.read();if(r)break;s.push(o),a+=o.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(a),a=0;for(const r of s)i.set(r,a),a+=r.length;return i})(e.modelAssetBuffer).then((i=>{_l(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=XM(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,zf(this)}finishProcessing(){this.g.finishProcessing(),zf(this)}close(){this.B=void 0,this.g.closeGraph()}};function fs(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}vh.prototype.close=vh.prototype.close;class vS{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Vf(n,t,e){const i=n.g;if(e=fs(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function Hf(n,t){const e=n.g,i=fs(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=fs(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const a=fs(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new vS(e,i,s,a)}function Cu(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function MS(n,t,e,i){return Cu(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=Hf(n,!0)),e=n.u):(n.A||(n.A=Hf(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function Hm(n,t,e){return Cu(n,t),n=fs(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function Gm(n,t,e){Cu(n,t),n.B||(n.B=fs(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function SS(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}var Wm=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=fs(n.createProgram(),"Failed to create WebGL program"),this.X=Vf(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=Vf(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Wi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Mh(n){var t=Wi(n,1);if(!t){if(t=Wi(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=Oa(n);var e=Pu(n);if(Gm(e,i,Xm(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,a=0;s<t.length;++s,a+=4)t[s]=e[a]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function Xm(n){let t=Wi(n,2);if(!t){const e=Oa(n);t=Ym(n);const i=Mh(n),s=qm(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Sh(n)}return t}function Oa(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=fs(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function qm(n){if(n=Oa(n),!Ao)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Ao=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ao=n.R16F}return Ao}function Pu(n){return n.l||(n.l=new Wm),n.l}function Ym(n){const t=Oa(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Wi(n,2);return e||(e=Hm(Pu(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Sh(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var Ao,cn=class{constructor(n,t,e,i,s,a,r){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=a,this.height=r,this.j&&--Gf===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Wi(this,0)}ka(){return!!Wi(this,1)}R(){return!!Wi(this,2)}ja(){return(t=Wi(n=this,0))||(t=Mh(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return Mh(this)}N(){return Xm(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Oa(this),s=Pu(this);i.activeTexture(i.TEXTURE1),e=Hm(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const a=qm(this);i.texImage2D(i.TEXTURE_2D,0,a,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Gm(s,i,e),MS(s,i,!1,(()=>{Ym(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Sh(this)})),SS(s),Sh(this)}}n.push(e)}return new cn(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Oa(this).deleteTexture(Wi(this,2)),Gf=-1}};cn.prototype.close=cn.prototype.close,cn.prototype.clone=cn.prototype.clone,cn.prototype.getAsWebGLTexture=cn.prototype.N,cn.prototype.getAsFloat32Array=cn.prototype.ia,cn.prototype.getAsUint8Array=cn.prototype.ja,cn.prototype.hasWebGLTexture=cn.prototype.R,cn.prototype.hasFloat32Array=cn.prototype.ka,cn.prototype.hasUint8Array=cn.prototype.Fa;var Gf=250;function pi(...n){return n.map((([t,e])=>({start:t,end:e})))}const yS=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((Wf=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:zm()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ot(this,i||"input_audio",(a=>{Ot(this,s=s||"audio_header",(r=>{this.i._configureAudio(a,r,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){Si(this,"__graph_config__",(t=>{n(t)})),Ot(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const a=4*n.length;this.h!==a&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(a),this.h=a),this.i.HEAPF32.set(n,this.g/4),Ot(this,i,(r=>{this.i._addAudioToInputStream(this.g,t,e,r,s)}))}addGpuBufferToStream(n,t,e){Ot(this,t,(i=>{const[s,a]=Bf(this,n,i);this.i._addBoundTextureToStream(i,s,a,e)}))}addBoolToStream(n,t,e){Ot(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Ot(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Ot(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Ot(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Ot(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Ot(this,t,(i=>{Ot(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Ot(this,t,(i=>{kf(this,Object.keys(n),(s=>{kf(this,Object.values(n),(a=>{this.i._addFlatHashMapToInputStream(s,a,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Ot(this,e,(s=>{Ot(this,t,(a=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputStream(r,n.length,a,s,i),this.i._free(r)}))}))}addEmptyPacketToStream(n,t){Ot(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Ot(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const a of n)this.i._addBoolVectorEntry(s,a);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Ot(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const a of n)this.i._addDoubleVectorEntry(s,a);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Ot(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const a of n)this.i._addFloatVectorEntry(s,a);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Ot(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const a of n)this.i._addIntVectorEntry(s,a);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Ot(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const a of n)this.i._addUintVectorEntry(s,a);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Ot(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const a of n)Ot(this,a,(r=>{this.i._addStringVectorEntry(s,r)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Ot(this,t,(e=>{Ot(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Ot(this,e,(i=>{Ot(this,t,(s=>{const a=this.i._malloc(n.length);this.i.HEAPU8.set(n,a),this.i._addProtoToInputSidePacket(a,n.length,s,i),this.i._free(a)}))}))}addBoolVectorToInputSidePacket(n,t){Ot(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Ot(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Ot(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Ot(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Ot(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Ot(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)Ot(this,s,(a=>{this.i._addStringVectorEntry(i,a)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){Si(this,n,t),Ot(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){cs(this,n,t),Ot(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){Si(this,n,t),Ot(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){cs(this,n,t),Ot(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){Si(this,n,t),Ot(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){cs(this,n,t),Ot(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){Si(this,n,t),Ot(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){cs(this,n,t),Ot(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){Si(this,n,t),Ot(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){cs(this,n,t),Ot(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){Si(this,n,t),Ot(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){cs(this,n,t),Ot(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){Si(this,n,t),Ot(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){cs(this,n,t),Ot(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Si(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Ot(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Wf{get ga(){return this.i}pa(n,t,e){Ot(this,t,(i=>{const[s,a]=Bf(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,a,e)}))}Z(n,t){Si(this,n,t),Ot(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){cs(this,n,t),Ot(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var Wf,mi=class extends yS{};async function me(n,t,e){return(async function(i,s,a,r){return xS(i,s,a,r)})(n,e.canvas??(zm()?void 0:document.createElement("canvas")),t,e)}function Km(n,t,e,i){if(n.U){const a=new mm;if(e?.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");kt(a,1,(s.left+s.right)/2),kt(a,2,(s.top+s.bottom)/2),kt(a,4,s.right-s.left),kt(a,3,s.bottom-s.top)}else kt(a,1,.5),kt(a,2,.5),kt(a,4,1),kt(a,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(kt(a,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){const[r,o]=Vm(t);e=We(a,3)*o/r,s=We(a,4)*r/o,kt(a,4,e),kt(a,3,s)}}n.g.addProtoToStream(a.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function gi(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Km(n,t,e,n.C+1)}function Ui(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Km(n,t,e,i)}function Ba(n,t,e,i){var s=t.data;const a=t.width,r=a*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==r)throw Error("Unsupported channel count: "+s.length/r);return n=new cn([s],e,!1,n.g.i.canvas,n.P,a,t),i?n.clone():n}var Yn=class extends vh{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new Wm}l(n,t=!0){if("runningMode"in n&&be(this.baseOptions,2,Lr(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};Yn.prototype.close=Yn.prototype.close;var Jn=class extends Yn{constructor(n,t){super(new mi(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ht(n=this.h=new Tc,0,1,t=new Ge),kt(this.h,2,.5),kt(this.h,3,.3)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&kt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&kt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},gi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ui(this,n,e,t),this.j}m(){var n=new $n;ze(n,"image_in"),ze(n,"norm_rect_in"),Me(n,"detections");const t=new Kn;Fi(t,iS,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect_in"),fe(e,"DETECTIONS:detections"),e.o(t),ai(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const a of i)i=dm(a),this.j.detections.push(Bm(i));wt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{wt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Jn.prototype.detectForVideo=Jn.prototype.G,Jn.prototype.detect=Jn.prototype.F,Jn.prototype.setOptions=Jn.prototype.o,Jn.createFromModelPath=async function(n,t){return me(Jn,n,{baseOptions:{modelAssetPath:t}})},Jn.createFromModelBuffer=function(n,t){return me(Jn,n,{baseOptions:{modelAssetBuffer:t}})},Jn.createFromOptions=function(n,t){return me(Jn,n,t)};var Lu=pi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Du=pi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Iu=pi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),$m=pi([474,475],[475,476],[476,477],[477,474]),Fu=pi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Nu=pi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Zm=pi([469,470],[470,471],[471,472],[472,469]),Uu=pi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Jm=[...Lu,...Du,...Iu,...Fu,...Nu,...Uu],Qm=pi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Xf(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var He=class extends Yn{constructor(n,t){super(new mi(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ht(n=this.h=new Mm,0,1,t=new Ge),this.A=new vm,Ht(this.h,0,3,this.A),this.u=new Tc,Ht(this.h,0,2,this.u),ts(this.u,4,1),kt(this.u,2,.5),kt(this.A,2,.5),kt(this.h,4,.5)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){return"numFaces"in n&&ts(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&kt(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&kt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&kt(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return Xf(this),gi(this,n,t),this.j}G(n,t,e){return Xf(this),Ui(this,n,e,t),this.j}m(){var n=new $n;ze(n,"image_in"),ze(n,"norm_rect"),Me(n,"face_landmarks");const t=new Kn;Fi(t,aS,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),fe(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),ai(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const a of i)i=Vr(a),this.j.faceLandmarks.push(wc(i));wt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{wt(this,i)})),this.outputFaceBlendshapes&&(Me(n,"blendshapes"),fe(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const a of i)i=Ec(a),this.j.faceBlendshapes.push(Ru(i.g()??[]));wt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{wt(this,i)}))),this.outputFacialTransformationMatrixes&&(Me(n,"face_geometry"),fe(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const a of i)(i=xe(i=sS(a),$M,2))&&this.j.facialTransformationMatrixes.push({rows:ni(i,1)??0??0,columns:ni(i,2)??0??0,data:Ls(i,3,wi,Ps()).slice()??[]});wt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{wt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};He.prototype.detectForVideo=He.prototype.G,He.prototype.detect=He.prototype.F,He.prototype.setOptions=He.prototype.o,He.createFromModelPath=function(n,t){return me(He,n,{baseOptions:{modelAssetPath:t}})},He.createFromModelBuffer=function(n,t){return me(He,n,{baseOptions:{modelAssetBuffer:t}})},He.createFromOptions=function(n,t){return me(He,n,t)},He.FACE_LANDMARKS_LIPS=Lu,He.FACE_LANDMARKS_LEFT_EYE=Du,He.FACE_LANDMARKS_LEFT_EYEBROW=Iu,He.FACE_LANDMARKS_LEFT_IRIS=$m,He.FACE_LANDMARKS_RIGHT_EYE=Fu,He.FACE_LANDMARKS_RIGHT_EYEBROW=Nu,He.FACE_LANDMARKS_RIGHT_IRIS=Zm,He.FACE_LANDMARKS_FACE_OVAL=Uu,He.FACE_LANDMARKS_CONTOURS=Jm,He.FACE_LANDMARKS_TESSELATION=Qm;var Ou=pi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function qf(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function Yf(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function Kf(n,t=!0){const e=[];for(const s of n){var i=Ec(s);n=[];for(const a of i.g())i=t&&ni(a,1)!=null?ni(a,1)??0:-1,n.push({score:We(a,2)??0,index:i,categoryName:pn(Be(a,3))??""??"",displayName:pn(Be(a,4))??""??""});e.push(n)}return e}var kn=class extends Yn{constructor(n,t){super(new mi(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ht(n=this.j=new bm,0,1,t=new Ge),this.u=new Eu,Ht(this.j,0,2,this.u),this.D=new bu,Ht(this.u,0,3,this.D),this.A=new ym,Ht(this.u,0,2,this.A),this.h=new rS,Ht(this.j,0,3,this.h),kt(this.A,2,.5),kt(this.u,4,.5),kt(this.D,2,.5)}get baseOptions(){return xe(this.j,Ge,1)}set baseOptions(n){Ht(this.j,0,1,n)}o(n){if(ts(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&kt(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&kt(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&kt(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new ma,e=t,i=xh(n.cannedGesturesClassifierOptions,xe(this.h,ma,3)?.l());Ht(e,0,2,i),Ht(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&xe(this.h,ma,3)?.g();return n.customGesturesClassifierOptions?(Ht(e=t=new ma,0,2,i=xh(n.customGesturesClassifierOptions,xe(this.h,ma,4)?.l())),Ht(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&xe(this.h,ma,4)?.g(),this.l(n)}Ha(n,t){return qf(this),gi(this,n,t),Yf(this)}Ia(n,t,e){return qf(this),Ui(this,n,e,t),Yf(this)}m(){var n=new $n;ze(n,"image_in"),ze(n,"norm_rect"),Me(n,"hand_gestures"),Me(n,"hand_landmarks"),Me(n,"world_hand_landmarks"),Me(n,"handedness");const t=new Kn;Fi(t,oS,this.j);const e=new Un;qn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),fe(e,"HAND_GESTURES:hand_gestures"),fe(e,"LANDMARKS:hand_landmarks"),fe(e,"WORLD_LANDMARKS:world_hand_landmarks"),fe(e,"HANDEDNESS:handedness"),e.o(t),ai(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const a of i){i=Vr(a);const r=[];for(const o of ji(i,pm,1))r.push({x:We(o,1)??0,y:We(o,2)??0,z:We(o,3)??0,visibility:We(o,4)??0});this.landmarks.push(r)}wt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{wt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const a of i){i=ya(a);const r=[];for(const o of ji(i,fm,1))r.push({x:We(o,1)??0,y:We(o,2)??0,z:We(o,3)??0,visibility:We(o,4)??0});this.worldLandmarks.push(r)}wt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{wt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Kf(i,!1)),wt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{wt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Kf(i)),wt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{wt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function $f(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}kn.prototype.recognizeForVideo=kn.prototype.Ia,kn.prototype.recognize=kn.prototype.Ha,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=function(n,t){return me(kn,n,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(n,t){return me(kn,n,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(n,t){return me(kn,n,t)},kn.HAND_CONNECTIONS=Ou;var In=class extends Yn{constructor(n,t){super(new mi(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ht(n=this.h=new Eu,0,1,t=new Ge),this.u=new bu,Ht(this.h,0,3,this.u),this.j=new ym,Ht(this.h,0,2,this.j),ts(this.j,3,1),kt(this.j,2,.5),kt(this.u,2,.5),kt(this.h,4,.5)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){return"numHands"in n&&ts(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&kt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&kt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&kt(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],gi(this,n,t),$f(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ui(this,n,e,t),$f(this)}m(){var n=new $n;ze(n,"image_in"),ze(n,"norm_rect"),Me(n,"hand_landmarks"),Me(n,"world_hand_landmarks"),Me(n,"handedness");const t=new Kn;Fi(t,cS,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),fe(e,"LANDMARKS:hand_landmarks"),fe(e,"WORLD_LANDMARKS:world_hand_landmarks"),fe(e,"HANDEDNESS:handedness"),e.o(t),ai(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const a of i)i=Vr(a),this.landmarks.push(wc(i));wt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{wt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const a of i)i=ya(a),this.worldLandmarks.push(br(i));wt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{wt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var a=this.handedness,r=a.push;const o=[];for(const c of i){i=Ec(c);const l=[];for(const u of i.g())l.push({score:We(u,2)??0,index:ni(u,1)??0??-1,categoryName:pn(Be(u,3))??""??"",displayName:pn(Be(u,4))??""??""});o.push(l)}r.call(a,...o),wt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{wt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};In.prototype.detectForVideo=In.prototype.G,In.prototype.detect=In.prototype.F,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(n,t){return me(In,n,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(n,t){return me(In,n,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(n,t){return me(In,n,t)},In.HAND_CONNECTIONS=Ou;var jm=pi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Zf(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Jf(n){try{if(!n.D)return n.h;n.D(n.h)}finally{Rc(n)}}function Ro(n,t){n=Vr(n),t.push(wc(n))}var De=class extends Yn{constructor(n,t){super(new mi(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ht(n=this.j=new Rm,0,1,t=new Ge),this.I=new bu,Ht(this.j,0,2,this.I),this.W=new lS,Ht(this.j,0,3,this.W),this.u=new Tc,Ht(this.j,0,4,this.u),this.O=new vm,Ht(this.j,0,5,this.O),this.A=new wm,Ht(this.j,0,6,this.A),this.M=new Am,Ht(this.j,0,7,this.M),kt(this.u,2,.5),kt(this.u,3,.3),kt(this.O,2,.5),kt(this.A,2,.5),kt(this.A,3,.3),kt(this.M,2,.5),kt(this.I,2,.5)}get baseOptions(){return xe(this.j,Ge,1)}set baseOptions(n){Ht(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&kt(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&kt(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&kt(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&kt(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&kt(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&kt(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&kt(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,Zf(this),gi(this,n,i),Jf(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,Zf(this),Ui(this,n,s,t),Jf(this)}m(){var n=new $n;ze(n,"input_frames_image"),Me(n,"pose_landmarks"),Me(n,"pose_world_landmarks"),Me(n,"face_landmarks"),Me(n,"left_hand_landmarks"),Me(n,"left_hand_world_landmarks"),Me(n,"right_hand_landmarks"),Me(n,"right_hand_world_landmarks");const t=new Kn,e=new Sf;qn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,a){if(a!=null)if(Array.isArray(a))be(s,2,dc(a,0,Dr));else{if(!(typeof a=="string"||a instanceof Ri||Gh(a)))throw Error("invalid value in Any.value field: "+a+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");hs(s,2,Xh(a,!1),Hs())}})(e,this.j.g());const i=new Un;qn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),au(i,8,Sf,e),Fe(i,"IMAGE:input_frames_image"),fe(i,"POSE_LANDMARKS:pose_landmarks"),fe(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),fe(i,"FACE_LANDMARKS:face_landmarks"),fe(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),fe(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),fe(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),fe(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),ai(n,i),Ac(this,n),this.g.attachProtoListener("pose_landmarks",((s,a)=>{Ro(s,this.h.poseLandmarks),wt(this,a)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{wt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,a)=>{var r=this.h.poseWorldLandmarks;s=ya(s),r.push(br(s)),wt(this,a)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{wt(this,s)})),this.outputPoseSegmentationMasks&&(fe(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Ua(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,a)=>{this.h.poseSegmentationMasks=[Ba(this,s,!0,!this.D)],wt(this,a)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],wt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,a)=>{Ro(s,this.h.faceLandmarks),wt(this,a)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{wt(this,s)})),this.outputFaceBlendshapes&&(Me(n,"extra_blendshapes"),fe(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,a)=>{var r=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ec(s),r.push(Ru(s.g()??[]))),wt(this,a)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{wt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,a)=>{Ro(s,this.h.leftHandLandmarks),wt(this,a)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{wt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,a)=>{var r=this.h.leftHandWorldLandmarks;s=ya(s),r.push(br(s)),wt(this,a)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{wt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,a)=>{Ro(s,this.h.rightHandLandmarks),wt(this,a)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{wt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,a)=>{var r=this.h.rightHandWorldLandmarks;s=ya(s),r.push(br(s)),wt(this,a)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{wt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};De.prototype.detectForVideo=De.prototype.G,De.prototype.detect=De.prototype.F,De.prototype.setOptions=De.prototype.o,De.createFromModelPath=function(n,t){return me(De,n,{baseOptions:{modelAssetPath:t}})},De.createFromModelBuffer=function(n,t){return me(De,n,{baseOptions:{modelAssetBuffer:t}})},De.createFromOptions=function(n,t){return me(De,n,t)},De.HAND_CONNECTIONS=Ou,De.POSE_CONNECTIONS=jm,De.FACE_LANDMARKS_LIPS=Lu,De.FACE_LANDMARKS_LEFT_EYE=Du,De.FACE_LANDMARKS_LEFT_EYEBROW=Iu,De.FACE_LANDMARKS_LEFT_IRIS=$m,De.FACE_LANDMARKS_RIGHT_EYE=Fu,De.FACE_LANDMARKS_RIGHT_EYEBROW=Nu,De.FACE_LANDMARKS_RIGHT_IRIS=Zm,De.FACE_LANDMARKS_FACE_OVAL=Uu,De.FACE_LANDMARKS_CONTOURS=Jm,De.FACE_LANDMARKS_TESSELATION=Qm;var Qn=class extends Yn{constructor(n,t){super(new mi(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ht(n=this.h=new Cm,0,1,t=new Ge)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){return Ht(this.h,0,2,xh(n,xe(this.h,Su,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},gi(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Ui(this,n,e,t),this.j}m(){var n=new $n;ze(n,"input_image"),ze(n,"norm_rect"),Me(n,"classifications");const t=new Kn;Fi(t,hS,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Fe(e,"IMAGE:input_image"),Fe(e,"NORM_RECT:norm_rect"),fe(e,"CLASSIFICATIONS:classifications"),e.o(t),ai(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=gS(QM(i)),wt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{wt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Qn.prototype.classifyForVideo=Qn.prototype.ta,Qn.prototype.classify=Qn.prototype.sa,Qn.prototype.setOptions=Qn.prototype.o,Qn.createFromModelPath=function(n,t){return me(Qn,n,{baseOptions:{modelAssetPath:t}})},Qn.createFromModelBuffer=function(n,t){return me(Qn,n,{baseOptions:{modelAssetBuffer:t}})},Qn.createFromOptions=function(n,t){return me(Qn,n,t)};var zn=class extends Yn{constructor(n,t){super(new mi(n,t),"image_in","norm_rect",!0),this.h=new Pm,this.embeddings={embeddings:[]},Ht(n=this.h,0,1,t=new Ge)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){var t=this.h,e=xe(this.h,Pf,2);return e=e?e.clone():new Pf,n.l2Normalize!==void 0?be(e,1,Lr(n.l2Normalize)):"l2Normalize"in n&&be(e,1),n.quantize!==void 0?be(e,2,Lr(n.quantize)):"quantize"in n&&be(e,2),Ht(t,0,2,e),this.l(n)}za(n,t){return gi(this,n,t),this.embeddings}Aa(n,t,e){return Ui(this,n,e,t),this.embeddings}m(){var n=new $n;ze(n,"image_in"),ze(n,"norm_rect"),Me(n,"embeddings_out");const t=new Kn;Fi(t,uS,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),fe(e,"EMBEDDINGS:embeddings_out"),e.o(t),ai(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=eS(i),this.embeddings=(function(a){return{embeddings:ji(a,tS,1).map((r=>{const o={headIndex:ni(r,3)??0??-1,headName:pn(Be(r,4))??""??""};var c=r.v;return A0(c,0|c[Ft],Cf,dl(r,1))!==void 0?(r=Ls(r=xe(r,Cf,dl(r,1),void 0),1,wi,Ps()),o.floatEmbedding=r.slice()):(c=new Uint8Array(0),o.quantizedEmbedding=xe(r,jM,dl(r,2),void 0)?.na()?.h()??c),o})),timestampMs:Om(Be(a,2,void 0,void 0,Zo)??y0)}})(i),wt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{wt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};zn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=Uf(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=Uf(Nf(n.quantizedEmbedding),Nf(t.quantizedEmbedding))}return n},zn.prototype.embedForVideo=zn.prototype.Aa,zn.prototype.embed=zn.prototype.za,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(n,t){return me(zn,n,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(n,t){return me(zn,n,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(n,t){return me(zn,n,t)};var yh=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};function bS(n){const t=(function(e){return ji(e,Un,1)})(n.ca()).filter((e=>(pn(Be(e,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(xe(t[0],Kn,7)?.j()?.g()??new Map).forEach(((e,i)=>{n.u[Number(i)]=pn(Be(e,1))??""}))}function Qf(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function jf(n){try{const t=new yh(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{Rc(n)}}yh.prototype.close=yh.prototype.close;var Dn=class extends Yn{constructor(n,t){super(new mi(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Au,this.A=new Lm,Ht(this.h,0,3,this.A),Ht(n=this.h,0,1,t=new Ge)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?be(this.h,2,Br(n.displayNamesLocale)):"displayNamesLocale"in n&&be(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){bS(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,Qf(this),gi(this,n,i),jf(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,Qf(this),Ui(this,n,s,t),jf(this)}Da(){return this.u}m(){var n=new $n;ze(n,"image_in"),ze(n,"norm_rect");const t=new Kn;Fi(t,Im,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),e.o(t),ai(n,e),Ac(this,n),this.outputConfidenceMasks&&(Me(n,"confidence_masks"),fe(e,"CONFIDENCE_MASKS:confidence_masks"),Ua(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((a=>Ba(this,a,!0,!this.j))),wt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],wt(this,i)}))),this.outputCategoryMask&&(Me(n,"category_mask"),fe(e,"CATEGORY_MASK:category_mask"),Ua(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ba(this,i,!1,!this.j),wt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,wt(this,i)}))),Me(n,"quality_scores"),fe(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,wt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,wt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Dn.prototype.getLabels=Dn.prototype.Da,Dn.prototype.segmentForVideo=Dn.prototype.La,Dn.prototype.segment=Dn.prototype.segment,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(n,t){return me(Dn,n,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(n,t){return me(Dn,n,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(n,t){return me(Dn,n,t)};var bh=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};bh.prototype.close=bh.prototype.close;var yi=class extends Yn{constructor(n,t){super(new mi(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Au,this.u=new Lm,Ht(this.h,0,3,this.u),Ht(n=this.h,0,1,t=new Ge)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new Fm,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new gl;hs(a,3,Lr(!0),!1),hs(a,1,xr(t.keypoint.x),0),hs(a,2,xr(t.keypoint.y),0),Sr(i,1,_h,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const o=new fS;for(a of t.scribble)hs(t=new gl,3,Lr(!0),!1),hs(t,1,xr(a.x),0),hs(t,2,xr(a.y),0),au(o,1,gl,t);Sr(i,2,_h,o)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),gi(this,n,s);t:{try{const o=new bh(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var r=o;break t}this.j(o)}finally{Rc(this)}r=void 0}return r}m(){var n=new $n;ze(n,"image_in"),ze(n,"roi_in"),ze(n,"norm_rect_in");const t=new Kn;Fi(t,Im,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Fe(e,"IMAGE:image_in"),Fe(e,"ROI:roi_in"),Fe(e,"NORM_RECT:norm_rect_in"),e.o(t),ai(n,e),Ac(this,n),this.outputConfidenceMasks&&(Me(n,"confidence_masks"),fe(e,"CONFIDENCE_MASKS:confidence_masks"),Ua(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((a=>Ba(this,a,!0,!this.j))),wt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],wt(this,i)}))),this.outputCategoryMask&&(Me(n,"category_mask"),fe(e,"CATEGORY_MASK:category_mask"),Ua(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ba(this,i,!1,!this.j),wt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,wt(this,i)}))),Me(n,"quality_scores"),fe(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,wt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,wt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};yi.prototype.segment=yi.prototype.segment,yi.prototype.setOptions=yi.prototype.o,yi.createFromModelPath=function(n,t){return me(yi,n,{baseOptions:{modelAssetPath:t}})},yi.createFromModelBuffer=function(n,t){return me(yi,n,{baseOptions:{modelAssetBuffer:t}})},yi.createFromOptions=function(n,t){return me(yi,n,t)};var jn=class extends Yn{constructor(n,t){super(new mi(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ht(n=this.h=new Nm,0,1,t=new Ge)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?be(this.h,2,Br(n.displayNamesLocale)):"displayNamesLocale"in n&&be(this.h,2),n.maxResults!==void 0?ts(this.h,3,n.maxResults):"maxResults"in n&&be(this.h,3),n.scoreThreshold!==void 0?kt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&be(this.h,4),n.categoryAllowlist!==void 0?Qo(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&be(this.h,5),n.categoryDenylist!==void 0?Qo(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&be(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},gi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ui(this,n,e,t),this.j}m(){var n=new $n;ze(n,"input_frame_gpu"),ze(n,"norm_rect"),Me(n,"detections");const t=new Kn;Fi(t,pS,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Fe(e,"IMAGE:input_frame_gpu"),Fe(e,"NORM_RECT:norm_rect"),fe(e,"DETECTIONS:detections"),e.o(t),ai(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const a of i)i=dm(a),this.j.detections.push(Bm(i));wt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{wt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};jn.prototype.detectForVideo=jn.prototype.G,jn.prototype.detect=jn.prototype.F,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=async function(n,t){return me(jn,n,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(n,t){return me(jn,n,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(n,t){return me(jn,n,t)};var Eh=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};function tp(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function ep(n){try{const t=new Eh(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{Rc(n)}}Eh.prototype.close=Eh.prototype.close;var Vn=class extends Yn{constructor(n,t){super(new mi(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ht(n=this.h=new Um,0,1,t=new Ge),this.A=new Am,Ht(this.h,0,3,this.A),this.j=new wm,Ht(this.h,0,2,this.j),ts(this.j,4,1),kt(this.j,2,.5),kt(this.A,2,.5),kt(this.h,4,.5)}get baseOptions(){return xe(this.h,Ge,1)}set baseOptions(n){Ht(this.h,0,1,n)}o(n){return"numPoses"in n&&ts(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&kt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&kt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&kt(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,tp(this),gi(this,n,i),ep(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,tp(this),Ui(this,n,s,t),ep(this)}m(){var n=new $n;ze(n,"image_in"),ze(n,"norm_rect"),Me(n,"normalized_landmarks"),Me(n,"world_landmarks"),Me(n,"segmentation_masks");const t=new Kn;Fi(t,mS,this.h);const e=new Un;qn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),fe(e,"NORM_LANDMARKS:normalized_landmarks"),fe(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),ai(n,e),Ac(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const a of i)i=Vr(a),this.landmarks.push(wc(i));wt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],wt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const a of i)i=ya(a),this.worldLandmarks.push(br(i));wt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],wt(this,i)})),this.outputSegmentationMasks&&(fe(e,"SEGMENTATION_MASK:segmentation_masks"),Ua(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((a=>Ba(this,a,!0,!this.u))),wt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],wt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Vn.prototype.detectForVideo=Vn.prototype.G,Vn.prototype.detect=Vn.prototype.F,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(n,t){return me(Vn,n,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(n,t){return me(Vn,n,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(n,t){return me(Vn,n,t)},Vn.POSE_CONNECTIONS=jm;function Bt(n,t,e){return n<t?t:n>e?e:n}function vr(n,t,e,i){return Math.hypot(n-e,t-i)}function ga(n,t){return Math.hypot(n.x-t.x,n.y-t.y,(n.z-t.z)*.85)}class xl{minCutoff;beta;dCutoff;prevVal=0;prevDeriv=0;initialized=!1;constructor(t=1.6,e=6.5,i=2){this.minCutoff=t,this.beta=e,this.dCutoff=i}reset(t){t===void 0?(this.initialized=!1,this.prevDeriv=0):(this.initialized=!0,this.prevVal=t,this.prevDeriv=0)}alpha(t,e){return 1/(1+1/(2*Math.PI*Math.max(.001,t))/Math.max(.001,e))}filter(t,e){const i=Bt(e,.005,.2);if(!this.initialized)return this.initialized=!0,this.prevVal=t,this.prevDeriv=0,t;const s=(t-this.prevVal)/i,a=this.alpha(this.dCutoff,i),r=this.prevDeriv+a*(s-this.prevDeriv),o=this.minCutoff+this.beta*Math.abs(r),c=this.alpha(o,i),l=this.prevVal+c*(t-this.prevVal);return this.prevVal=l,this.prevDeriv=r,l}}function ES(n,t,e){if(!n||n.length<21)return null;const i=new Array(21);for(let I=0;I<21;I++){const C=n[I];if(!Number.isFinite(C.x)||!Number.isFinite(C.y))return null;i[I]={x:t?1-C.x:C.x,y:C.y,z:Number.isFinite(C.z)?C.z:0}}const s=i[0],a=i[5],r=i[9],o=i[13],c=i[17],l=s.x*.2+a.x*.25+r.x*.3+c.x*.25,u=s.y*.2+a.y*.25+r.y*.3+c.y*.25,f=s.z*.2+a.z*.25+r.z*.3+c.z*.25,h=vr(s.x,s.y,r.x,r.y),d=vr(a.x,a.y,c.x,c.y),p=vr(a.x,a.y,o.x,o.y)+vr(s.x,s.y,a.x,a.y)*.5,_=Math.max(h*.52+d*.68,p*.52);if(_<.04||_>.62)return null;const g=Math.max(.04,ga(s,r)*.55+ga(a,c)*.65),m=[5,9,13,17],M=[6,10,14,18],T=[8,12,16,20];let E=0,w=0;for(let I=0;I<4;I++){const C=i[m[I]],F=i[M[I]],R=i[T[I]],L=ga(s,R),k=Math.max(.015,ga(s,F)),O=Math.max(.02,ga(s,C)),Y=ga(C,R),B=L/k,J=Y/g,H=L/O;B>1.13&&J>.62&&E++;const at=Math.min(H,.95+J*1.05);w+=at}const b=w/4,x=E/4;let y="Unknown";return(e==="Left"||e==="Right")&&(y=t?e==="Left"?"Right":"Left":e),{x:l,y:u,z:f,palmSize:_,curlRatio:b,extensionScore:x,landmarks:i,handedness:y}}function TS(n,t,e,i){const s=new Map;if(n.length===0||t.length===0)return s;const a=[...n].sort((p,_)=>_.palmSize-p.palmSize).slice(0,t.length),r=a.length,o=t.length,c=Array.from({length:r},()=>new Array(o).fill(0));for(let p=0;p<r;p++){const _=a[p];for(let g=0;g<o;g++){const m=t[g],M=Bt((e-m.lastSeenMs)/1e3,0,.55),T=(m.detected||m.coasting)&&M<.55,E=T?Bt(m.x+m.vx*Math.min(M,.14),.02,.98):m.restX,w=T?Bt(m.y+m.vy*Math.min(M,.14),.02,.98):m.restY,b=vr(_.x,_.y,E,w),x=T?Math.abs(_.palmSize-m.palmSize)/Math.max(.06,m.palmSize):0;let y=T?b*2.5+x*.28:b*1.15;if(!i&&(m.playerId===1?_.x>.54:_.x<.46)){const C=Math.abs(_.x-.5);y+=T?C*.85:.72+C*1.8}if(_.handedness!=="Unknown"){const I=_.handedness==="Left"&&m.side==="left"||_.handedness==="Right"&&m.side==="right";y+=I?-.22:.28}T&&(y-=.08),c[p][g]=y}}let l=1/0,u=[];const f=new Array(o).fill(!1),h=new Array(r).fill(-1),d=(p,_)=>{if(!(_>=l)){if(p===r){let g=0;const m=h.indexOf(0),M=h.indexOf(1);if(m!==-1&&M!==-1&&!t[0].detected&&!t[1].detected&&a[m].x>a[M].x&&(g+=.35),o>=4){const E=h.indexOf(2),w=h.indexOf(3);E!==-1&&w!==-1&&!t[2].detected&&!t[3].detected&&a[E].x>a[w].x&&(g+=.35)}const T=_+g;T<l&&(l=T,u=[...h]);return}for(let g=0;g<o;g++)f[g]||(f[g]=!0,h[p]=g,d(p+1,_+c[p][g]),f[g]=!1)}};d(0,0);for(let p=0;p<u.length;p++){const _=u[p];_>=0&&_<o&&s.set(t[_].slotId,a[p])}return s}function wS(n,t,e,i,s,a,r){return r>0||i>.88||s>1.25||a>.85?!1:n?e>=.5||t>=1.48:e>=.75&&t>=1.56}function AS(n,t,e,i,s,a,r,o,c){if(o||n.length<2)return{punchType:"none",power:0,charge:0,isRetracting:!1};const l=n[n.length-1],u=l.tMs-170;let f=n[0],h=l.palmSize,d=l.z;for(let k=n.length-1;k>=0;k--){const O=n[k];if(O.tMs<u)break;f=O,O.palmSize<h&&(h=O.palmSize),O.z>d&&(d=O.z)}const p=Math.max(.03,(l.tMs-f.tMs)/1e3),_=l.x-f.x,g=l.y-f.y,m=l.z-d,M=Math.max(.05,Math.min(h,a)),T=(l.palmSize-h)/M,E=s<-.95&&T<.05,w=Math.hypot(t,e),b=Math.hypot(_,g)/p,x=Math.max(w,b*.92),y=Bt(r,.5,1.8),I=Math.max(-e/(1.28/y),-g/(.125/y)),C=Math.max(Math.abs(t)/(1.42/y),Math.abs(_)/(.145/y)),F=Math.max(s/(1.25/y),T/(.155/y),m<-.025?-m/(.055/y):0,i<-.25?-i/(.55/y):0),R=c?x/(1.72/y):0,L=Bt(Math.max(I,C,F,R),0,1.6);if(E)return{punchType:"none",power:0,charge:L*.3,isRetracting:!0};if(I>=1&&(Math.abs(e)>Math.abs(t)*1.05||-g>Math.abs(_)*1.1))return{punchType:"uppercut",power:Bt(.8+(I-1)*.55,.8,1.55),charge:L,isRetracting:!1};if(C>=1&&c&&(Math.abs(t)>Math.abs(e)*1.05||Math.abs(_)>Math.abs(g)*1.05))return{punchType:"hook",power:Bt(.78+(C-1)*.52,.78,1.5),charge:L,isRetracting:!1};if(F>=1||R>=1){const k=Math.max(F,R);return{punchType:"jab",power:Bt(.75+(k-1)*.55,.75,1.5),charge:L,isRetracting:!1}}return{punchType:"none",power:0,charge:L,isRetracting:!1}}const Th={"p1-left":{playerId:1,side:"left",restX:.17,restY:.74},"p1-right":{playerId:1,side:"right",restX:.34,restY:.71},"p2-left":{playerId:2,side:"left",restX:.66,restY:.71},"p2-right":{playerId:2,side:"right",restX:.83,restY:.74}};function Co(n){const t=Th[n];return{slotId:n,playerId:t.playerId,side:t.side,detected:!1,source:"virtual",x:t.restX,y:t.restY,z:0,vx:0,vy:0,vz:0,palmSize:.14,palmScaleVel:0,curlRatio:1.2,gesture:"idle",punchType:"none",punchPower:0,punchTimer:0,cooldown:0,isBlocking:!1,blockStartedAt:0,worldX:(t.restX-.5)*6.8,worldY:1.6,worldZ:2.65,landmarks:wh(t.restX,t.restY,.14,1.2,t.side==="left"?-1:1),lastSeenMs:0,trackingQuality:"lost",punchCharge:0}}function pr(){return{x:new xl(1.6,6.5,2),y:new xl(1.6,6.5,2),palm:new xl(2,9,2.2),baselinePalm:.13,history:[],preDropPunchCharge:0,preDropPunchDirX:0,preDropPunchDirY:0,preDropPalm:.13,coastingMs:0,rescueFired:!1}}function wh(n,t,e,i,s){const a=Bt(e,.08,.28),r=Bt((i-1.05)/.85,0,1),o=[],c=n,l=t+a*.52;o.push({x:c,y:l,z:0});const u=a*(.36+r*.25)*s;o.push({x:c+u*.35,y:l-a*.18,z:-.01}),o.push({x:c+u*.65,y:l-a*.38,z:-.02}),o.push({x:c+u*.9,y:l-a*.52,z:-.03}),o.push({x:c+u*(.75+r*.4),y:l-a*(.58+r*.18),z:-.04});const f=[-.3,-.1,.12,.32],h=[.92,1.05,.96,.78];for(let d=0;d<4;d++){const p=f[d]*a*-s,_=h[d]*a,g=c+p,m=l-a*.62,M=m-_*(.18+r*.28),T=M-_*(.08+r*.26)+(1-r)*_*.16,E=T-_*(-.06+r*.34)+(1-r)*_*.22,w=p*(1+r*.42);o.push({x:g,y:m,z:-.01}),o.push({x:c+w*1.08,y:M,z:-.02}),o.push({x:c+w*1.15,y:T,z:-.02}),o.push({x:c+w*1.22,y:E,z:-.01})}return o}function RS(n,t,e){const i=new Array(n.length);for(let s=0;s<n.length;s++)i[s]={x:Bt(n[s].x+t,.01,.99),y:Bt(n[s].y+e,.01,.99),z:n[s].z};return i}class CS{handLandmarker=null;videoEl=null;stream=null;activeDeviceId=void 0;mirrored=!0;mode="virtual";sensitivity=1;cameraReady=!1;modelReady=!1;initializing=!1;statusText="Ready — Enable 4-Hand Webcam or play with Virtual Co-op Controls";errorText=null;lastVideoTime=-1;lastWebcamSampleMs=0;pendingVideoFrame=!1;vfcHandle=null;trackingFps=0;fpsAccum=0;fpsFrames=0;camFps=0;camFpsAccum=0;camFpsFrames=0;hands={"p1-left":Co("p1-left"),"p1-right":Co("p1-right"),"p2-left":Co("p2-left"),"p2-right":Co("p2-right")};filters={"p1-left":pr(),"p1-right":pr(),"p2-left":pr(),"p2-right":pr()};pointerX=.32;pointerY=.56;keys=new Set;queuedVirtualPunches=[];p2VirtualX=.72;p2VirtualY=.56;demoPhase=0;lastWebcamRawCount=0;constructor(){this.bindVirtualInputs()}getVideoElement(){return this.videoEl}getMode(){return this.mode}isMirrored(){return this.mirrored}setMirrored(t){this.mirrored=t}getActiveDeviceId(){return this.activeDeviceId}async listVideoDevices(){if(!navigator.mediaDevices||!navigator.mediaDevices.enumerateDevices)return[];try{return(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind==="videoinput")}catch{return[]}}setMode(t){this.mode=t,t==="virtual"?this.statusText="Virtual 4-Hand Mode — Mouse + Click (P1) & IJKL/UO (P2)":t==="auto_demo"?(this.demoPhase=0,this.statusText="4-Hand Auto-Spar Showcase — All 4 Tracked Fists Active"):t==="hybrid"?this.statusText=this.cameraReady?"Hybrid 4-Hand Co-op — Webcam (P1) + AI/Keyboard Partner (P2)":"Hybrid Mode — Enable Webcam for P1 while AI Partner controls P2":this.statusText=this.cameraReady?"Live 4-Hand Webcam Active (One-Euro + Blur-Rescue Tracking)":"Webcam Standby — Click Enable 4-Hand Webcam"}setSensitivity(t){this.sensitivity=Bt(t,.5,1.8)}getSensitivity(){return this.sensitivity}isCameraReady(){return this.cameraReady}isModelReady(){return this.modelReady}triggerVirtualPunch(t,e){this.queuedVirtualPunches.push({slotId:t,type:e})}scheduleVideoFrameCallback(){if(!this.videoEl||!this.videoEl.requestVideoFrameCallback)return;const t=()=>{this.pendingVideoFrame=!0,this.cameraReady&&this.videoEl&&this.videoEl.requestVideoFrameCallback&&(this.vfcHandle=this.videoEl.requestVideoFrameCallback(t))};this.vfcHandle=this.videoEl.requestVideoFrameCallback(t)}async enableWebcam(t){if(this.initializing)return!1;this.initializing=!0,this.errorText=null,this.statusText="Requesting webcam access...";try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("Webcam API unavailable in this browser context. Use Virtual 4-Hand Mode!");if(t&&t!==this.activeDeviceId&&this.stream){for(const e of this.stream.getTracks())e.stop();this.stream=null}if(!this.stream){const e={width:{ideal:640},height:{ideal:360},frameRate:{ideal:60}};t?e.deviceId={ideal:t}:e.facingMode={ideal:"user"};try{this.stream=await navigator.mediaDevices.getUserMedia({video:e,audio:!1})}catch{this.stream=await navigator.mediaDevices.getUserMedia({video:t?{deviceId:t}:!0,audio:!1})}const i=this.stream.getVideoTracks()[0];this.activeDeviceId=i?.getSettings()?.deviceId??t}this.videoEl||(this.videoEl=document.createElement("video"),this.videoEl.playsInline=!0,this.videoEl.muted=!0,this.videoEl.autoplay=!0),this.videoEl.srcObject=this.stream,await this.videoEl.play(),this.cameraReady=!0,this.lastVideoTime=-1,this.lastWebcamSampleMs=0,this.pendingVideoFrame=!0,this.scheduleVideoFrameCallback();for(const e of Pn)this.filters[e]=pr();return this.handLandmarker||(this.statusText="Loading MediaPipe 4-Hand Vision Model...",await this.loadModel()),this.mode=this.mode==="hybrid"?"hybrid":"webcam",this.statusText="4-Hand Webcam Tracking LIVE! Show 1–4 hands (P1 Left / P2 Right)",this.initializing=!1,!0}catch(e){const i=e instanceof Error?e.message:"Unable to access webcam";return this.errorText=i,this.statusText="Webcam unavailable — switched to Virtual 4-Hand Controls",this.cameraReady=!1,this.mode==="webcam"&&(this.mode="virtual"),this.initializing=!1,!1}}disableWebcam(){if(this.videoEl&&this.vfcHandle!==null&&this.videoEl.cancelVideoFrameCallback&&(this.videoEl.cancelVideoFrameCallback(this.vfcHandle),this.vfcHandle=null),this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.videoEl&&(this.videoEl.srcObject=null),this.cameraReady=!1,this.lastWebcamRawCount=0,this.camFps=0,this.mode==="webcam"&&(this.mode="virtual"),this.statusText="Webcam stopped — Virtual 4-Hand Controls active"}async loadModel(){const t=new URL("./mediapipe/wasm",document.baseURI).href.replace(/\/$/,""),e=new URL("./mediapipe/hand_landmarker.task",document.baseURI).href;let i;try{i=await Cs.forVisionTasks(t)}catch{i=await Cs.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm")}const s=async(a,r)=>In.createFromOptions(i,{baseOptions:{modelAssetPath:a,delegate:r},runningMode:"VIDEO",numHands:6,minHandDetectionConfidence:.28,minHandPresenceConfidence:.24,minTrackingConfidence:.22});try{this.handLandmarker=await s(e,"GPU")}catch{try{this.handLandmarker=await s(e,"CPU")}catch{this.handLandmarker=await s("https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task","CPU")}}this.modelReady=!0}bindVirtualInputs(){window.addEventListener("pointermove",t=>{this.pointerX=Bt(t.clientX/Math.max(1,window.innerWidth),.05,.95),this.pointerY=Bt(t.clientY/Math.max(1,window.innerHeight),.08,.92)}),window.addEventListener("keydown",t=>{const e=t.code;this.keys.add(e),(this.mode==="virtual"||this.mode==="hybrid")&&(e==="KeyQ"&&this.triggerVirtualPunch("p1-left","jab"),e==="KeyE"&&this.triggerVirtualPunch("p1-right","hook"),e==="Space"&&document.activeElement?.tagName!=="BUTTON"&&this.triggerVirtualPunch("p1-right","uppercut"),e==="KeyU"&&this.triggerVirtualPunch("p2-left","jab"),e==="KeyO"&&this.triggerVirtualPunch("p2-right","hook"),e==="KeyP"&&this.triggerVirtualPunch("p2-left","uppercut"),e==="KeyF"&&(this.triggerVirtualPunch("p1-left","coop_smash"),this.triggerVirtualPunch("p2-right","coop_smash")))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)})}update(t,e,i){const s=Bt(t,.005,.08);this.fpsAccum+=s,this.fpsFrames++,this.fpsAccum>=.5&&(this.trackingFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0);for(const c of Pn){const l=this.hands[c];l.cooldown=Math.max(0,l.cooldown-s),l.punchTimer=Math.max(0,l.punchTimer-s),l.punchTimer<=0&&(l.punchType="none",l.punchPower=0)}(this.mode==="webcam"||this.mode==="hybrid")&&this.cameraReady&&this.modelReady&&this.videoEl&&this.handLandmarker?(this.updateFromWebcam(s,e,this.mode==="hybrid"),this.mode==="hybrid"&&this.updatePartnerSlotAI(s,e,i,["p2-left","p2-right"])):this.mode==="auto_demo"?this.updateAutoDemo(s,e,i):this.updateVirtualControls(s,e),this.detectCoopSynergyClashes(e),this.mapAllHandsToWorld();let a=0,r=0,o=0;for(const c of Pn){const l=this.hands[c];l.detected&&(a++,l.playerId===1?r++:o++)}return{timestampMs:e,hands:this.hands,activeHandCount:a,webcamHandCount:this.lastWebcamRawCount,p1HandsDetected:r,p2HandsDetected:o,cameraReady:this.cameraReady,modelReady:this.modelReady,trackingFps:this.trackingFps,cameraFps:this.camFps,mirrored:this.mirrored,statusText:this.statusText,errorText:this.errorText}}updateFromWebcam(t,e,i){if(!this.videoEl||!this.handLandmarker||this.videoEl.readyState<2)return;const s=i?["p1-left","p1-right"]:["p1-left","p1-right","p2-left","p2-right"];if(!(typeof this.videoEl.requestVideoFrameCallback=="function"?this.pendingVideoFrame||this.videoEl.currentTime!==this.lastVideoTime:this.videoEl.currentTime!==this.lastVideoTime)){this.extrapolateBetweenWebcamFrames(s,t,e);return}this.pendingVideoFrame=!1,this.lastVideoTime=this.videoEl.currentTime;const r=this.lastWebcamSampleMs>0?Bt((e-this.lastWebcamSampleMs)/1e3,.012,.14):.033;this.lastWebcamSampleMs=e,this.camFpsAccum+=r,this.camFpsFrames++,this.camFpsAccum>=.5&&(this.camFps=Math.round(this.camFpsFrames/this.camFpsAccum),this.camFpsAccum=0,this.camFpsFrames=0);const o=this.handLandmarker.detectForVideo(this.videoEl,e),c=o.landmarks||[],l=o.handednesses||[];this.lastWebcamRawCount=c.length;const u=[];for(let d=0;d<c.length;d++){const p=l[d]?.[0]?.categoryName,_=ES(c[d],this.mirrored,p);_&&u.push(_)}const f=s.map(d=>{const p=this.hands[d],_=Th[d];return{slotId:d,playerId:_.playerId,side:_.side,detected:p.detected,coasting:p.trackingQuality==="coasting",x:p.x,y:p.y,vx:p.vx,vy:p.vy,palmSize:p.palmSize,restX:_.restX,restY:_.restY,lastSeenMs:p.lastSeenMs}}),h=TS(u,f,e,i);for(const d of s){const p=this.hands[d],_=this.filters[d],g=h.get(d);if(!g){const K=e-p.lastSeenMs;if(p.detected&&K<=420){if(_.coastingMs=K,p.trackingQuality="coasting",!_.rescueFired&&p.cooldown<=0&&!p.isBlocking&&K<=140&&_.preDropPunchCharge>=.62){_.rescueFired=!0;const $=_.preDropPunchDirY<-1&&Math.abs(_.preDropPunchDirY)>Math.abs(_.preDropPunchDirX)?"uppercut":Math.abs(_.preDropPunchDirX)>1.2?"hook":"jab";this.firePunch(p,$,Bt(.82+_.preDropPunchCharge*.45,.85,1.45))}const at=K<=220?Math.exp(-5.5*r):Math.exp(-12*r),mt=Bt(p.vx*r*.55,-.07,.07),Yt=Bt(p.vy*r*.55,-.07,.07);p.x=Bt(p.x+mt,.03,.97),p.y=Bt(p.y+Yt,.04,.96),p.vx*=at,p.vy*=at,p.palmScaleVel*=at,p.landmarks=RS(p.landmarks,mt,Yt),p.punchTimer>0&&p.punchType!=="none"&&(p.gesture=p.punchType)}else p.detected=!1,p.trackingQuality="lost",p.isBlocking=!1,p.gesture="idle",p.punchCharge=0,p.vx*=.6,p.vy*=.6,p.palmScaleVel*=.6,_.history.length=0,_.preDropPunchCharge=0,_.rescueFired=!1,_.x.reset(),_.y.reset(),_.palm.reset();continue}const m=p.detected,M=p.trackingQuality==="coasting",T=m&&p.lastSeenMs>0?Bt((e-p.lastSeenMs)/1e3,.012,.35):r,E=p.x,w=p.y,b=p.z,x=p.palmSize;let y,I,C;m?(y=_.x.filter(g.x,T),I=_.y.filter(g.y,T),C=_.palm.filter(g.palmSize,T)):(_.x.reset(g.x),_.y.reset(g.y),_.palm.reset(g.palmSize),_.baselinePalm=g.palmSize,_.history.length=0,y=g.x,I=g.y,C=g.palmSize);const F=m?(y-E)/T:0,R=m?(I-w)/T:0,L=m?(g.z-b)/T:0,k=m?(C-x)/T:0;p.vx=m?p.vx*.25+F*.75:0,p.vy=m?p.vy*.25+R*.75:0,p.vz=m?p.vz*.3+L*.7:0,p.palmScaleVel=m?p.palmScaleVel*.25+k*.75:0;const O=p.palmScaleVel/Math.max(.05,_.baselinePalm);for(Math.abs(O)<.7&&p.punchTimer<=0&&(_.baselinePalm=_.baselinePalm*.96+C*.04),p.x=y,p.y=I,p.z=g.z,p.palmSize=C,p.curlRatio=g.curlRatio,p.landmarks=g.landmarks,p.detected=!0,p.source="webcam",p.trackingQuality="locked",p.lastSeenMs=e,_.history.push({tMs:e,x:y,y:I,z:g.z,palmSize:C});_.history.length>8||_.history.length>2&&e-_.history[0].tMs>240;)_.history.shift();const Y=Math.hypot(p.vx,p.vy),B=wS(p.isBlocking,g.curlRatio,g.extensionScore,I,Y,O,p.punchTimer);B?(p.isBlocking||(p.blockStartedAt=e),p.isBlocking=!0,p.gesture="open_palm"):p.isBlocking=!1;const J=g.extensionScore<=.5||g.curlRatio<=1.52;if(M&&!_.rescueFired&&p.cooldown<=0&&!B){const K=(C-_.preDropPalm)/Math.max(.05,_.preDropPalm);K>=.14/this.sensitivity&&(this.firePunch(p,"jab",Bt(.88+K*2.2,.88,1.5)),_.rescueFired=!0)}_.coastingMs=0,_.rescueFired=!1;const H=AS(_.history,p.vx,p.vy,p.vz,O,_.baselinePalm,this.sensitivity,B,J);p.punchCharge=H.charge,_.preDropPunchCharge=H.charge,_.preDropPunchDirX=p.vx,_.preDropPunchDirY=p.vy,_.preDropPalm=C,p.cooldown<=0&&H.punchType!=="none"&&this.firePunch(p,H.punchType,H.power),p.punchTimer>0&&p.punchType!=="none"?p.gesture=p.punchType:p.isBlocking||(p.gesture=J?"fist":"idle")}}extrapolateBetweenWebcamFrames(t,e,i){for(const s of t){const a=this.hands[s];if(!a.detected)continue;const r=i-a.lastSeenMs;if(r>420){a.detected=!1,a.trackingQuality="lost",a.isBlocking=!1,a.gesture="idle";continue}if(r>18&&r<=160){const o=a.trackingQuality==="coasting"?.35:.45,c=Bt(a.vx*e*o,-.025,.025),l=Bt(a.vy*e*o,-.025,.025);a.x=Bt(a.x+c,.02,.98),a.y=Bt(a.y+l,.03,.97)}}}updateVirtualControls(t,e){this.keys.has("KeyA")&&(this.pointerX=Bt(this.pointerX-1.15*t,.08,.68)),this.keys.has("KeyD")&&(this.pointerX=Bt(this.pointerX+1.15*t,.08,.68)),this.keys.has("KeyW")&&(this.pointerY=Bt(this.pointerY-1.15*t,.14,.82)),this.keys.has("KeyS")&&(this.pointerY=Bt(this.pointerY+1.15*t,.14,.82));const s=1.25;(this.keys.has("KeyJ")||this.keys.has("ArrowLeft"))&&(this.p2VirtualX=Bt(this.p2VirtualX-s*t,.34,.92)),(this.keys.has("KeyL")||this.keys.has("ArrowRight"))&&(this.p2VirtualX=Bt(this.p2VirtualX+s*t,.34,.92)),(this.keys.has("KeyI")||this.keys.has("ArrowUp"))&&(this.p2VirtualY=Bt(this.p2VirtualY-s*t,.14,.82)),(this.keys.has("KeyK")||this.keys.has("ArrowDown"))&&(this.p2VirtualY=Bt(this.p2VirtualY+s*t,.14,.82));const a=this.keys.has("ShiftLeft")||this.keys.has("KeyC"),r=this.keys.has("ShiftRight")||this.keys.has("KeyM"),o={"p1-left":{x:Bt(this.pointerX-.09,.07,.86),y:Bt(this.pointerY+.04,.14,.86),guard:a},"p1-right":{x:Bt(this.pointerX+.09,.14,.93),y:Bt(this.pointerY,.14,.86),guard:a},"p2-left":{x:Bt(this.p2VirtualX-.09,.12,.88),y:Bt(this.p2VirtualY,.14,.86),guard:r},"p2-right":{x:Bt(this.p2VirtualX+.09,.18,.94),y:Bt(this.p2VirtualY+.04,.14,.86),guard:r}};for(;this.queuedVirtualPunches.length>0;){const c=this.queuedVirtualPunches.shift(),l=this.hands[c.slotId];l.cooldown<=0&&this.firePunch(l,c.type,c.type==="uppercut"?1.35:c.type==="coop_smash"?1.5:1.15)}for(const c of Pn){const l=this.hands[c],u=o[c],f=l.x,h=l.y;l.x+=(u.x-l.x)*Math.min(1,t*15),l.y+=(u.y-l.y)*Math.min(1,t*15),l.vx=(l.x-f)/t,l.vy=(l.y-h)/t,l.detected=!0,l.source="virtual",l.trackingQuality="locked",l.lastSeenMs=e,u.guard&&l.punchTimer<=0?(l.isBlocking||(l.blockStartedAt=e),l.isBlocking=!0,l.curlRatio=1.85,l.gesture="open_palm"):(l.isBlocking=!1,l.curlRatio=l.punchTimer>0?1.1:1.25,l.gesture=l.punchTimer>0&&l.punchType!=="none"?l.punchType:"fist"),l.punchCharge=l.punchTimer>0?1:0,l.palmSize=.14+(l.punchTimer>0?.09:0),l.landmarks=wh(l.x,l.y,l.palmSize,l.curlRatio,l.side==="left"?-1:1)}}updateAutoDemo(t,e,i){this.demoPhase+=t,this.updatePartnerSlotAI(t,e,i,["p1-left","p1-right","p2-left","p2-right"])}updatePartnerSlotAI(t,e,i,s){const a=i.filter(r=>r.state!=="ko");for(let r=0;r<s.length;r++){const o=s[r],c=this.hands[o],l=Th[o],u=r*1.45,f=e*.0026+u,h=o==="p1-left"?.14:o==="p1-right"?.27:o==="p2-left"?.62:.75,d=o==="p1-left"?.25:o==="p1-right"?.38:o==="p2-left"?.73:.86;let p=Bt(l.restX+Math.sin(f*1.2)*.035,h,d),_=Bt(l.restY+Math.cos(f*1.6)*.035,.68,.76);const g=a.filter(b=>c.playerId===1?b.x<=.65:b.x>=-.65).sort((b,x)=>x.z-b.z),m=[...a].sort((b,x)=>x.z-b.z),M=g[0]??m[0]??null,T=a.some(b=>b.state==="windup"&&b.attackTelegraph>.58&&(b.targetPlayer===c.playerId||b.attackKind==="roar"));if(M){const b=c.playerId===1?.14:.62,x=c.playerId===1?.38:.86,y=Bt(M.x/6.8+.5,b,x),I=M.archetype==="pteranodon"||M.y>.45,F=.88-((M.archetype==="pteranodon"?M.y+.65:M.y+1.25*M.scale)-1.18)/2.95,R=I?Bt(F,.48,.64):Bt(F,.68,.75),L=c.side==="left"?-.065:.065;if(p=Bt(y+L+Math.sin(f*2)*.018,h,d),_=Bt(R+Math.cos(f*2.2)*.025,I?.46:.67,.76),T&&c.punchTimer<=0)c.isBlocking||(c.blockStartedAt=e),c.isBlocking=!0,c.curlRatio=1.88,c.gesture="open_palm";else if(c.isBlocking=!1,c.cooldown<=0&&M.z>-1.45&&M.z<3.6){const O=(Math.floor(e/210)+r)%4;if(O===0||O===2){let Y;M.armor>0?Y="uppercut":M.archetype==="pteranodon"?Y=O===0?"uppercut":"hook":O===0?Y="jab":Y="hook",this.firePunch(c,Y,Y==="uppercut"?1.32:Y==="hook"?1.2:1.1)}}}else _=Bt(l.restY+Math.cos(f*1.6)*.03,.68,.76),c.isBlocking=!1;const E=c.x,w=c.y;c.x+=(p-c.x)*Math.min(1,t*12),c.y+=(_-c.y)*Math.min(1,t*12),c.vx=(c.x-E)/t,c.vy=(c.y-w)/t,c.detected=!0,c.source="bot",c.trackingQuality="locked",c.lastSeenMs=e,c.isBlocking||(c.curlRatio=c.punchTimer>0?1.08:1.25,c.gesture=c.punchTimer>0&&c.punchType!=="none"?c.punchType:"fist"),c.punchCharge=c.punchTimer>0?1:0,c.palmSize=.145+(c.punchTimer>0?.085:0),c.landmarks=wh(c.x,c.y,c.palmSize,c.curlRatio,c.side==="left"?-1:1)}}firePunch(t,e,i){t.punchType=e,t.punchPower=i,t.punchTimer=e==="uppercut"?.28:e==="coop_smash"?.34:.24,t.cooldown=e==="coop_smash"?.36:.19,t.isBlocking=!1,t.gesture=e}detectCoopSynergyClashes(t){if(this.mode==="auto_demo"&&this.demoPhase<3.5)return;const e=this.hands["p1-left"].punchTimer>.1&&this.hands["p1-left"].detected||this.hands["p1-right"].punchTimer>.1&&this.hands["p1-right"].detected,i=this.hands["p2-left"].punchTimer>.1&&this.hands["p2-left"].detected||this.hands["p2-right"].punchTimer>.1&&this.hands["p2-right"].detected;if(e&&i)for(const s of Pn){const a=this.hands[s];a.punchTimer>.1&&(a.punchType="coop_smash",a.gesture="coop_smash",a.punchPower=Math.max(a.punchPower,1.45))}}mapAllHandsToWorld(){for(const t of Pn){const e=this.hands[t],i=(e.x-.5)*6.8,s=Bt((.88-e.y)*2.95+1.18,1.12,3.65),a=e.punchTimer>0?Math.sin(Bt(e.punchTimer/.24,0,1)*Math.PI):0,r=Bt((e.palmSize-.11)*4.4,-.25,.85),o=e.isBlocking?2.95:2.65,c=e.punchType==="coop_smash"?2.45:e.punchType==="jab"?2.25:e.punchType==="uppercut"?1.98:e.punchType==="hook"?2.1:0,l=o-a*c-r*.45;e.worldX=i,e.worldY=s+(e.punchType==="uppercut"?a*.78:0),e.worldZ=Bt(l,.1,3.35)}}dispose(){this.disableWebcam(),this.handLandmarker&&(this.handLandmarker.close(),this.handLandmarker=null)}}function PS(){const n=document.getElementById("app");if(!n)return;const t=new CS,e=new a1;let i,s,a=!1;const r=async()=>{const d=await t.listVideoDevices();o.setCameraDevices(d,t.getActiveDeviceId())},o=new z3(n,{onStartWebcamCoop:async()=>{e.unlock();const d=await t.enableWebcam(),p=d?"webcam":"virtual";t.setMode(p),s.startNewGame(p),d&&r()},onStartHybridCoop:async()=>{e.unlock(),t.setMode("hybrid");const d=await t.enableWebcam(),p=d?"hybrid":"virtual";t.setMode(p),s.startNewGame(p),d&&r()},onStartVirtualCoop:()=>{e.unlock(),t.setMode("virtual"),s.startNewGame("virtual")},onStartAutoDemo:()=>{e.unlock(),t.setMode("auto_demo"),s.startNewGame("auto_demo")},onToggleWebcam:async()=>{e.unlock(),t.isCameraReady()?(t.disableWebcam(),s.setInputMode(t.getMode())):await t.enableWebcam()&&(s.setInputMode(t.getMode()),r())},onToggleMute:()=>{e.unlock(),e.toggleMute()},onTriggerShockwave:()=>{e.unlock(),s.triggerCoopShockwave()},onSetMode:async d=>{e.unlock(),t.setMode(d),(d==="webcam"||d==="hybrid")&&!t.isCameraReady()&&await t.enableWebcam()&&r(),s.setInputMode(t.getMode())},onSetSensitivity:d=>{t.setSensitivity(d)},onSetMirrored:d=>{t.setMirrored(d)},onSelectCamera:async d=>{e.unlock(),await t.enableWebcam(d||void 0)&&(s.setInputMode(t.getMode()),r())},onRestart:()=>{e.unlock(),s.startNewGame(t.getMode())},onReturnTitle:()=>{t.disableWebcam(),location.reload()},onTogglePause:()=>{s.togglePause()}});i=new F3(o.arenaContainer),s=new N3(i,e),o.arenaContainer.addEventListener("pointerdown",d=>{if(e.unlock(),s.getPhase()!=="playing"||t.getMode()!=="virtual"&&t.getMode()!=="hybrid")return;a=!a;const p=a?"p1-left":"p1-right";d.button===2?t.triggerVirtualPunch(p,"hook"):t.triggerVirtualPunch(p,"jab")}),o.arenaContainer.addEventListener("contextmenu",d=>d.preventDefault()),window.addEventListener("keydown",d=>{if(o.isAnyDialogOpen())return;const p=document.activeElement?.tagName;p==="INPUT"||p==="SELECT"||p==="TEXTAREA"||d.code==="KeyF"&&s.getPhase()==="playing"&&(e.unlock(),s.triggerCoopShockwave())});let c=performance.now(),l=0,u=0,f=60;const h=d=>{const p=Math.min(.05,Math.max(.001,(d-c)/1e3));c=d,l+=p,u++,l>=.5&&(f=Math.round(u/l),l=0,u=0);const _=t.update(p,d,s.getEnemies()),g=s.update(p,_,d,f);i.render(g,_,p,d*.001),o.pipOverlay.render(_,t.getVideoElement()),o.update(g,_,i),requestAnimationFrame(h)};requestAnimationFrame(h)}PS();
