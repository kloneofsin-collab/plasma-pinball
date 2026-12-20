var xh=Object.defineProperty;var _h=(r,e,t)=>e in r?xh(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var $=(r,e,t)=>_h(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();class yh{constructor(){$(this,"ctx",null);$(this,"muted",!1)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.muted}setMuted(e){this.muted=e}ready(){return this.muted||!this.ctx?null:(this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx)}flipperUp(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(170,t),n.frequency.exponentialRampToValueAtTime(520,t+.045),i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+.075),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.08)}flipperDown(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(75,t+.04),i.gain.setValueAtTime(.07,t),i.gain.exponentialRampToValueAtTime(.001,t+.05),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.055)}bumperHit(e=0){const t=this.ready();if(!t)return;const n=t.currentTime,i=320+e*55,s=t.createOscillator(),a=t.createOscillator(),o=t.createGain();s.type="sawtooth",a.type="sine",s.frequency.setValueAtTime(i*1.4,n),s.frequency.exponentialRampToValueAtTime(i*.55,n+.12),a.frequency.setValueAtTime(i*2.2,n),a.frequency.exponentialRampToValueAtTime(i*.9,n+.1),o.gain.setValueAtTime(.14,n),o.gain.exponentialRampToValueAtTime(.001,n+.14),s.connect(o),a.connect(o),o.connect(t.destination),s.start(n),a.start(n),s.stop(n+.145),a.stop(n+.145)}slingshotHit(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="square",n.frequency.setValueAtTime(240,t),n.frequency.exponentialRampToValueAtTime(640,t+.05),n.frequency.exponentialRampToValueAtTime(160,t+.13),i.gain.setValueAtTime(.13,t),i.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.15)}targetHit(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=440*Math.pow(1.06,Math.min(e,14)),s=t.createOscillator(),a=t.createGain();s.type="sine",s.frequency.setValueAtTime(i,n),s.frequency.exponentialRampToValueAtTime(i*1.5,n+.09),a.gain.setValueAtTime(.15,n),a.gain.exponentialRampToValueAtTime(.001,n+.16),s.connect(a).connect(t.destination),s.start(n),s.stop(n+.17)}laneBoost(e=!1){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="triangle";const a=e?520:340,o=e?1280:880;i.frequency.setValueAtTime(a,n),i.frequency.exponentialRampToValueAtTime(o,n+.18),s.gain.setValueAtTime(.15,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.23)}wormholeEnter(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(620,t),n.frequency.exponentialRampToValueAtTime(140,t+.35),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.4)}wormholeEject(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(180,t),n.frequency.exponentialRampToValueAtTime(980,t+.16),i.gain.setValueAtTime(.15,t),i.gain.exponentialRampToValueAtTime(.001,t+.2),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.22)}plungerLaunch(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(120+e*120,n),i.frequency.exponentialRampToValueAtTime(520+e*420,n+.18),s.gain.setValueAtTime(.16,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.24)}multiball(){const e=this.ready();if(!e)return;[440,554.37,659.25,880,1108.73].forEach((n,i)=>{const s=e.currentTime+i*.065,a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.15,s),o.gain.exponentialRampToValueAtTime(.001,s+.22),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.24)})}overload(){const e=this.ready();if(!e)return;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,i)=>{const s=e.currentTime+i*.05,a=e.createOscillator(),o=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.11,s),o.gain.exponentialRampToValueAtTime(.001,s+.45),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.48)})}ballSave(){const e=this.ready();e&&[520,780].forEach((t,n)=>{const i=e.currentTime+n*.08,s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(t,i),a.gain.setValueAtTime(.14,i),a.gain.exponentialRampToValueAtTime(.001,i+.16),s.connect(a).connect(e.destination),s.start(i),s.stop(i+.18)})}drain(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(280,t),n.frequency.exponentialRampToValueAtTime(58,t+.42),i.gain.setValueAtTime(.15,t),i.gain.exponentialRampToValueAtTime(.001,t+.45),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.48)}nudge(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(95,t),n.frequency.exponentialRampToValueAtTime(38,t+.09),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.11)}}class Sh{constructor(){$(this,"ctx",null);$(this,"muted",!1)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.muted}setMuted(e){this.muted=e}dispose(){if(this.ctx){const e=this.ctx;this.ctx=null,e.state!=="closed"&&e.close().catch(()=>{})}}ready(){return this.muted||!this.ctx?null:(this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx)}flipperUp(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(610,t+.042),i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+.072),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.078)}flipperDown(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(240,t),n.frequency.exponentialRampToValueAtTime(95,t+.05),i.gain.setValueAtTime(.1,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.065)}holoNodeHit(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=[523.25,659.25,783.99],s=i[e%i.length];[1,1.5].forEach((a,o)=>{const l=t.createOscillator(),u=t.createGain();l.type=o===0?"sine":"triangle",l.frequency.setValueAtTime(s*a,n),l.frequency.exponentialRampToValueAtTime(s*a*1.18,n+.12),u.gain.setValueAtTime(o===0?.16:.08,n),u.gain.exponentialRampToValueAtTime(.001,n+.18),l.connect(u).connect(t.destination),l.start(n),l.stop(n+.19)})}hexBumperHit(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=[330,392,440,493.88,370,554.37],s=i[e%i.length],a=t.createOscillator(),o=t.createGain();a.type="sawtooth";const l=t.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1900,n),l.frequency.exponentialRampToValueAtTime(360,n+.12),a.frequency.setValueAtTime(s,n),a.frequency.exponentialRampToValueAtTime(s*.55,n+.11),o.gain.setValueAtTime(.14,n),o.gain.exponentialRampToValueAtTime(.001,n+.13),a.connect(l).connect(o).connect(t.destination),a.start(n),a.stop(n+.14)}laserTrackZap(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sine";const a=e?920:1140,o=e?460:620;i.frequency.setValueAtTime(a,n),i.frequency.exponentialRampToValueAtTime(o,n+.085),s.gain.setValueAtTime(.11,n),s.gain.exponentialRampToValueAtTime(.001,n+.095),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.1)}slingshotHit(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="square",n.frequency.setValueAtTime(290,t),n.frequency.exponentialRampToValueAtTime(840,t+.065),i.gain.setValueAtTime(.13,t),i.gain.exponentialRampToValueAtTime(.001,t+.09),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.095)}targetHit(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="triangle";const a=440+Math.min(e,10)*55;i.frequency.setValueAtTime(a,n),i.frequency.exponentialRampToValueAtTime(a*1.25,n+.08),s.gain.setValueAtTime(.15,n),s.gain.exponentialRampToValueAtTime(.001,n+.12),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.13)}coreReactorPulse(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(160,t),n.frequency.exponentialRampToValueAtTime(480,t+.16),i.gain.setValueAtTime(.17,t),i.gain.exponentialRampToValueAtTime(.001,t+.22),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.23)}gravityLockHum(){const e=this.ready();if(!e)return;const t=e.currentTime;[220,330,440].forEach((n,i)=>{const s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(n*1.5,t+.35),a.gain.setValueAtTime(.09/(i+1),t),a.gain.exponentialRampToValueAtTime(.001,t+.4),s.connect(a).connect(e.destination),s.start(t),s.stop(t+.42)})}overdriveFanfare(){const e=this.ready();if(!e)return;const t=e.currentTime;[440,554.37,659.25,880,1108.73].forEach((i,s)=>{const a=e.createOscillator(),o=e.createGain();a.type="triangle";const l=t+s*.065;a.frequency.setValueAtTime(i,l),o.gain.setValueAtTime(.16,l),o.gain.exponentialRampToValueAtTime(.001,l+.24),a.connect(o).connect(e.destination),a.start(l),a.stop(l+.25)})}plungerLaunch(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sawtooth";const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(420+e*700,n),i.frequency.setValueAtTime(110,n),i.frequency.exponentialRampToValueAtTime(340+e*360,n+.14),s.gain.setValueAtTime(.18,n),s.gain.exponentialRampToValueAtTime(.001,n+.18),i.connect(a).connect(s).connect(t.destination),i.start(n),i.stop(n+.19)}nudge(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(130,t),n.frequency.exponentialRampToValueAtTime(52,t+.11),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.13),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.14)}ballDrain(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth";const s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(700,t),n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(85,t+.32),i.gain.setValueAtTime(.14,t),i.gain.exponentialRampToValueAtTime(.001,t+.35),n.connect(s).connect(i).connect(e.destination),n.start(t),n.stop(t+.36)}ballSave(){const e=this.ready();if(!e)return;const t=e.currentTime;[523.25,783.99].forEach((n,i)=>{const s=e.createOscillator(),a=e.createGain();s.type="sine";const o=t+i*.08;s.frequency.setValueAtTime(n,o),a.gain.setValueAtTime(.15,o),a.gain.exponentialRampToValueAtTime(.001,o+.18),s.connect(a).connect(e.destination),s.start(o),s.stop(o+.19)})}}class Mh{constructor(){$(this,"ctx",null);$(this,"muted",!1)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}toggleMute(){return this.muted=!this.muted,this.muted}ready(){return this.muted||(this.ctx||this.unlock(),!this.ctx||this.ctx.state!=="running")?null:this.ctx}flipper(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(210,t),n.frequency.exponentialRampToValueAtTime(52,t+.055),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.065);const s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(1480,t),a.gain.setValueAtTime(.045,t),a.gain.exponentialRampToValueAtTime(.001,t+.035),s.connect(a).connect(e.destination),s.start(t),s.stop(t+.04)}orbHit(e=0){const t=this.ready();if(!t)return;const n=t.currentTime,i=[587.33,739.99,880],s=i[e%i.length],a=t.createOscillator(),o=t.createOscillator(),l=t.createGain();a.type="sine",o.type="triangle",a.frequency.setValueAtTime(s,n),o.frequency.setValueAtTime(s*2,n),l.gain.setValueAtTime(.18,n),l.gain.exponentialRampToValueAtTime(.001,n+.24),a.connect(l),o.connect(l),l.connect(t.destination),a.start(n),o.start(n),a.stop(n+.25),o.stop(n+.25)}slingshot(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(920,t+.08),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(.001,t+.11),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.12)}targetHit(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(1046.5,t),n.frequency.exponentialRampToValueAtTime(1568,t+.09),i.gain.setValueAtTime(.13,t),i.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.15)}rampLevelUp(e){const t=this.ready();if(!t)return;const n=523.25+(e-1)*110;[1,1.25,1.5,2].forEach((i,s)=>{const a=t.currentTime+s*.055,o=t.createOscillator(),l=t.createGain();o.type="sine",o.frequency.setValueAtTime(n*i,a),l.gain.setValueAtTime(.14,a),l.gain.exponentialRampToValueAtTime(.001,a+.22),o.connect(l).connect(t.destination),o.start(a),o.stop(a+.24)})}entangledGate(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(392,t),n.frequency.exponentialRampToValueAtTime(1174.66,t+.26),i.gain.setValueAtTime(.17,t),i.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.32)}phaseShift(){const e=this.ready();if(!e)return;const t=e.currentTime;[659.25,987.77].forEach((n,i)=>{const s=t+i*.045,a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.13,s),o.gain.exponentialRampToValueAtTime(.001,s+.16),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.18)})}collapseCharge(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sine";const a=260+e*4.5;i.frequency.setValueAtTime(a,n),i.frequency.exponentialRampToValueAtTime(a*1.45,n+.18),s.gain.setValueAtTime(.15,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.24)}collapseMultiball(){const e=this.ready();if(!e)return;[440,554.37,659.25,880,1108.73,1318.51].forEach((n,i)=>{const s=e.currentTime+i*.055,a=e.createOscillator(),o=e.createGain();a.type=i%2===0?"triangle":"sine",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.13,s),o.gain.exponentialRampToValueAtTime(.001,s+.45),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.48)})}plungerLaunch(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sine",i.frequency.setValueAtTime(140,n),i.frequency.exponentialRampToValueAtTime(420+e*420,n+.18),s.gain.setValueAtTime(.2,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.24)}ballSave(){const e=this.ready();e&&[587.33,880].forEach((t,n)=>{const i=e.currentTime+n*.08,s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(t,i),a.gain.setValueAtTime(.15,i),a.gain.exponentialRampToValueAtTime(.001,i+.18),s.connect(a).connect(e.destination),s.start(i),s.stop(i+.2)})}drain(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(64,t+.42),i.gain.setValueAtTime(.15,t),i.gain.exponentialRampToValueAtTime(.001,t+.45),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.48)}nudge(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(92,t),n.frequency.exponentialRampToValueAtTime(36,t+.09),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.11)}}const Er=540,Ni=10.5,Wo=27.5,Et={leftWallX:24,dividerX:474,rightWallX:518,shooterCenterX:496,shooterRestY:814,centerX:249,archCenterX:271,archCenterY:302,archRx:247,archRy:104,drainY:862},Zt={left:{pivotX:160,pivotY:782,length:72,thickness:16,restDeg:27,activeDeg:-29},right:{pivotX:338,pivotY:782,length:72,thickness:16,restDeg:153,activeDeg:209}};function Th(){const r=new yh;return{unlock:()=>r.unlock(),toggleMute:()=>r.toggleMute(),isMuted:()=>r.isMuted(),flipperUp:()=>r.flipperUp(),flipperDown:()=>r.flipperDown(),bumperHit:e=>r.bumperHit(e),slingshotHit:()=>r.slingshotHit(),targetHit:e=>r.targetHit(e),zoneHit:e=>{e==="wormhole"?r.wormholeEnter():e==="core"?r.overload():r.laneBoost(e==="loop")},plungerLaunch:e=>r.plungerLaunch(e),multiball:()=>r.multiball(),ballSave:()=>r.ballSave(),drain:()=>r.drain(),nudge:()=>r.nudge()}}function Eh(){const r=new Sh;return{unlock:()=>r.unlock(),toggleMute:()=>r.toggleMute(),isMuted:()=>r.isMuted(),flipperUp:()=>r.flipperUp(),flipperDown:()=>r.flipperDown(),bumperHit:e=>e<3?r.holoNodeHit(e):r.hexBumperHit(e),slingshotHit:()=>r.slingshotHit(),targetHit:e=>r.targetHit(e),zoneHit:e=>{e==="zerog"?r.gravityLockHum():e==="core"?r.coreReactorPulse():r.laserTrackZap(e==="ramp")},plungerLaunch:e=>r.plungerLaunch(e),multiball:()=>r.overdriveFanfare(),ballSave:()=>r.ballSave(),drain:()=>r.ballDrain(),nudge:()=>r.nudge(),dispose:()=>r.dispose()}}function Ah(){const r=new Mh;let e=!1;return{unlock:()=>r.unlock(),toggleMute:()=>(e=r.toggleMute(),e),isMuted:()=>e,flipperUp:()=>r.flipper(),flipperDown:()=>{},bumperHit:t=>r.orbHit(t),slingshotHit:()=>r.slingshot(),targetHit:()=>r.targetHit(),zoneHit:t=>{t==="gate"?r.entangledGate():t==="collapse"?r.collapseCharge(.75):t==="ramp"?r.rampLevelUp(2):r.phaseShift()},plungerLaunch:t=>r.plungerLaunch(t),multiball:()=>r.collapseMultiball(),ballSave:()=>r.ballSave(),drain:()=>r.drain(),nudge:()=>r.nudge()}}const qt={plasma:{id:"plasma",name:"PLASMA PINBALL",subtitle:"ENERGY · CONTROL · DOMINATE",tagline:"Quantum Reactor · Hyper Loop · Wormhole 2x · Plasma Core Multiball",storageKey:"plasma_pinball_grand_champion_v1",badgeText:"REACTOR ONLINE",primaryHex:"#a855f7",secondaryHex:"#38bdf8",accentHex:"#c084fc",primaryColor:11032055,secondaryColor:3718648,accentColor:12616956,cabinetColor:724504,trimColor:9133302,trimMetalness:.85,deckBg:"#070914",scoreScale:1e6,ballSaveSeconds:18,bumpers:[{id:"p_b1",x:174,y:312,radius:17,color:3718648,accent:11032055,score:15e6,shape:"round"},{id:"p_b2",x:252,y:274,radius:18,color:12616956,accent:3718648,score:25e6,shape:"round",label:"REACTOR"},{id:"p_b3",x:326,y:316,radius:17,color:3718648,accent:12616956,score:15e6,shape:"round"}],targets:[{id:0,x:34,y:492,angleDeg:90,width:24,height:8,color:12616956},{id:1,x:34,y:526,angleDeg:90,width:24,height:8,color:3718648},{id:2,x:34,y:560,angleDeg:90,width:24,height:8,color:12616956},{id:3,x:178,y:222,angleDeg:-14,width:26,height:8,color:3718648},{id:4,x:249,y:210,angleDeg:0,width:28,height:8,color:12616956},{id:5,x:320,y:222,angleDeg:14,width:26,height:8,color:3718648},{id:6,x:112,y:392,angleDeg:90,width:24,height:8,color:11032055},{id:7,x:112,y:432,angleDeg:90,width:24,height:8,color:3718648},{id:8,x:384,y:392,angleDeg:90,width:24,height:8,color:3718648},{id:9,x:384,y:432,angleDeg:90,width:24,height:8,color:11032055},{id:10,x:152,y:536,angleDeg:50,width:24,height:8,color:3718648},{id:11,x:346,y:536,angleDeg:-50,width:24,height:8,color:12616956},{id:12,x:34,y:610,angleDeg:90,width:24,height:8,color:3718648},{id:13,x:462,y:604,angleDeg:90,width:24,height:8,color:12616956}],rails:[{id:"hyper_loop_guide",points:[{x:104,y:348},{x:104,y:452}],thickness:9,color:11032055,physics:!0},{id:"ion_strike_guide",points:[{x:392,y:348},{x:392,y:452}],thickness:9,color:3718648,physics:!0},{id:"energy_cascade_ramp",points:[{x:346,y:382},{x:276,y:438},{x:204,y:478}],thickness:10,color:3718648,elevated:!0,physics:!1}],zones:[{id:"hyper_loop",kind:"loop",label:"HYPER LOOP",x:64,y:398,radius:24,color:11032055,score:5e7},{id:"quantum_boost",kind:"boost",label:"QUANTUM BOOST",x:249,y:384,radius:26,color:3718648,score:3e7},{id:"ion_strike",kind:"ramp",label:"ION STRIKE",x:432,y:398,radius:24,color:3718648,score:5e7},{id:"wormhole",kind:"wormhole",label:"WORMHOLE 2X",x:428,y:508,radius:22,color:12616956,score:4e7},{id:"plasma_core",kind:"core",label:"PLASMA CORE",x:249,y:586,radius:34,color:11032055,score:75e6}],createAudio:Th},"neon-gravity":{id:"neon-gravity",name:"NEON GRAVITY",subtitle:"QUANTUM PINBALL SYSTEM · NG-7X",tagline:"Holo Hex Beacons · Gravity Core Gyro · Zero-G Zone · Vortex Multiball",storageKey:"neon_gravity_pinball_best_v1",badgeText:"ZERO-G READY",primaryHex:"#ec4899",secondaryHex:"#22d3ee",accentHex:"#f59e0b",primaryColor:15485081,secondaryColor:2282478,accentColor:16096779,cabinetColor:591894,trimColor:15485081,trimMetalness:.82,deckBg:"#060612",scoreScale:1e3,ballSaveSeconds:16,bumpers:[{id:"ng_holo_1",x:138,y:304,radius:17,color:2282478,accent:11032055,score:25e3,shape:"hex",label:"HYPER BOOST"},{id:"ng_holo_2",x:249,y:274,radius:18,color:15485081,accent:2282478,score:35e3,shape:"hex",label:"ENERGY CORE"},{id:"ng_holo_3",x:360,y:304,radius:17,color:11032055,accent:2282478,score:3e4,shape:"hex",label:"GRAVITY LOCK"},{id:"ng_hex_l",x:102,y:444,radius:16,color:15485081,accent:2282478,score:18e3,shape:"hex"},{id:"ng_hex_r",x:396,y:444,radius:16,color:2282478,accent:15485081,score:18e3,shape:"hex"}],targets:[{id:0,x:186,y:218,angleDeg:-12,width:26,height:8,color:2282478},{id:1,x:249,y:208,angleDeg:0,width:28,height:8,color:15485081},{id:2,x:312,y:218,angleDeg:12,width:26,height:8,color:2282478},{id:3,x:34,y:500,angleDeg:90,width:24,height:8,color:15485081},{id:4,x:34,y:540,angleDeg:90,width:24,height:8,color:2282478},{id:5,x:34,y:580,angleDeg:90,width:24,height:8,color:16096779},{id:6,x:462,y:500,angleDeg:90,width:24,height:8,color:2282478},{id:7,x:462,y:540,angleDeg:90,width:24,height:8,color:15485081},{id:8,x:462,y:580,angleDeg:90,width:24,height:8,color:16096779},{id:9,x:170,y:570,angleDeg:45,width:24,height:8,color:2282478},{id:10,x:328,y:570,angleDeg:-45,width:24,height:8,color:15485081}],rails:[{id:"ng_laser_left",points:[{x:76,y:314},{x:158,y:390},{x:249,y:492}],thickness:8,color:2282478,elevated:!0,physics:!1},{id:"ng_laser_right",points:[{x:422,y:314},{x:340,y:390},{x:249,y:492}],thickness:8,color:15485081,elevated:!0,physics:!1}],zones:[{id:"ng_core_reactor",kind:"core",label:"GRAVITY CORE",x:249,y:416,radius:34,color:15485081,score:45e3},{id:"ng_zerog",kind:"zerog",label:"ZERO-G ZONE",x:249,y:534,radius:38,color:2282478,score:35e3},{id:"ng_left_spinner",kind:"loop",label:"LASER RAMP",x:64,y:368,radius:22,color:2282478,score:3e4},{id:"ng_right_spinner",kind:"ramp",label:"VORTEX LANE",x:432,y:368,radius:22,color:15485081,score:3e4}],createAudio:Eh},quantum:{id:"quantum",name:"QUANTUM PINBALL",subtitle:"OBSERVE · COLLAPSE · CONTROL",tagline:"Golden Quantum Sphere · S-Curve Ramps · Entangled Gate · Collapse Well",storageKey:"quantum_pinball_best_v1",badgeText:"SUPERPOSITION",primaryHex:"#f5c542",secondaryHex:"#00f0ff",accentHex:"#fde68a",primaryColor:16106818,secondaryColor:61695,accentColor:16639626,cabinetColor:461330,trimColor:16106818,trimMetalness:.92,deckBg:"#05070e",scoreScale:1e6,ballSaveSeconds:18,bumpers:[{id:"q_orb_1",x:196,y:294,radius:17,color:16106818,accent:61695,score:25e6,shape:"orb"},{id:"q_orb_2",x:302,y:294,radius:17,color:16639626,accent:61695,score:25e6,shape:"orb"},{id:"q_orb_3",x:249,y:366,radius:17,color:61695,accent:16106818,score:35e6,shape:"orb"}],targets:[{id:0,x:184,y:218,angleDeg:-14,width:26,height:8,color:61695},{id:1,x:249,y:207,angleDeg:0,width:28,height:8,color:16639626},{id:2,x:314,y:218,angleDeg:14,width:26,height:8,color:61695},{id:3,x:34,y:536,angleDeg:90,width:24,height:8,color:16106818},{id:4,x:34,y:576,angleDeg:90,width:24,height:8,color:61695},{id:5,x:462,y:536,angleDeg:90,width:24,height:8,color:16106818},{id:6,x:462,y:576,angleDeg:90,width:24,height:8,color:61695},{id:7,x:148,y:506,angleDeg:48,width:24,height:8,color:16106818},{id:8,x:350,y:506,angleDeg:-48,width:24,height:8,color:61695},{id:9,x:249,y:466,angleDeg:0,width:28,height:8,color:16639626}],rails:[{id:"quantum_ramp_left",points:[{x:120,y:262},{x:84,y:312},{x:132,y:374},{x:88,y:446},{x:112,y:518}],thickness:11,color:61695,elevated:!0,physics:!1},{id:"superposition_loop_right",points:[{x:378,y:262},{x:414,y:312},{x:366,y:374},{x:410,y:446},{x:386,y:518}],thickness:11,color:61695,elevated:!0,physics:!1}],zones:[{id:"q_ramp_l",kind:"ramp",label:"QUANTUM RAMP",x:96,y:388,radius:26,color:61695,score:45e6},{id:"q_loop_r",kind:"loop",label:"SUPERPOSITION LOOP",x:402,y:388,radius:26,color:61695,score:45e6},{id:"q_entangled",kind:"gate",label:"ENTANGLED GATE",x:249,y:442,radius:30,color:61695,score:5e7},{id:"q_collapse",kind:"collapse",label:"COLLAPSE WELL",x:249,y:588,radius:36,color:16106818,score:85e6}],createAudio:Ah}},wh=["plasma","neon-gravity","quantum"];function ro(r){try{const e=localStorage.getItem(qt[r].storageKey),t=e?parseInt(e,10):0;return Number.isFinite(t)&&t>0?t:0}catch{return 0}}function bh(r,e){const t=ro(r),n=Math.max(t,Math.floor(e));try{localStorage.setItem(qt[r].storageKey,String(n))}catch{}return n}var Xo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Rh(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var sr={exports:{}};/*!
 * matter-js 0.20.0 by @liabru
 * http://brm.io/matter-js/
 * License MIT
 * 
 * The MIT License (MIT)
 * 
 * Copyright (c) Liam Brummitt and contributors.
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */var Ch=sr.exports,qo;function Ph(){return qo||(qo=1,(function(r,e){(function(n,i){r.exports=i()})(Ch,function(){return(function(t){var n={};function i(s){if(n[s])return n[s].exports;var a=n[s]={i:s,l:!1,exports:{}};return t[s].call(a.exports,a,a.exports,i),a.l=!0,a.exports}return i.m=t,i.c=n,i.d=function(s,a,o){i.o(s,a)||Object.defineProperty(s,a,{enumerable:!0,get:o})},i.r=function(s){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(s,"__esModule",{value:!0})},i.t=function(s,a){if(a&1&&(s=i(s)),a&8||a&4&&typeof s=="object"&&s&&s.__esModule)return s;var o=Object.create(null);if(i.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:s}),a&2&&typeof s!="string")for(var l in s)i.d(o,l,function(u){return s[u]}.bind(null,l));return o},i.n=function(s){var a=s&&s.__esModule?function(){return s.default}:function(){return s};return i.d(a,"a",a),a},i.o=function(s,a){return Object.prototype.hasOwnProperty.call(s,a)},i.p="",i(i.s=20)})([(function(t,n){var i={};t.exports=i,(function(){i._baseDelta=1e3/60,i._nextId=0,i._seed=0,i._nowStartTime=+new Date,i._warnedOnce={},i._decomp=null,i.extend=function(a,o){var l,u;typeof o=="boolean"?(l=2,u=o):(l=1,u=!0);for(var h=l;h<arguments.length;h++){var p=arguments[h];if(p)for(var f in p)u&&p[f]&&p[f].constructor===Object&&(!a[f]||a[f].constructor===Object)?(a[f]=a[f]||{},i.extend(a[f],u,p[f])):a[f]=p[f]}return a},i.clone=function(a,o){return i.extend({},o,a)},i.keys=function(a){if(Object.keys)return Object.keys(a);var o=[];for(var l in a)o.push(l);return o},i.values=function(a){var o=[];if(Object.keys){for(var l=Object.keys(a),u=0;u<l.length;u++)o.push(a[l[u]]);return o}for(var h in a)o.push(a[h]);return o},i.get=function(a,o,l,u){o=o.split(".").slice(l,u);for(var h=0;h<o.length;h+=1)a=a[o[h]];return a},i.set=function(a,o,l,u,h){var p=o.split(".").slice(u,h);return i.get(a,o,0,-1)[p[p.length-1]]=l,l},i.shuffle=function(a){for(var o=a.length-1;o>0;o--){var l=Math.floor(i.random()*(o+1)),u=a[o];a[o]=a[l],a[l]=u}return a},i.choose=function(a){return a[Math.floor(i.random()*a.length)]},i.isElement=function(a){return typeof HTMLElement<"u"?a instanceof HTMLElement:!!(a&&a.nodeType&&a.nodeName)},i.isArray=function(a){return Object.prototype.toString.call(a)==="[object Array]"},i.isFunction=function(a){return typeof a=="function"},i.isPlainObject=function(a){return typeof a=="object"&&a.constructor===Object},i.isString=function(a){return toString.call(a)==="[object String]"},i.clamp=function(a,o,l){return a<o?o:a>l?l:a},i.sign=function(a){return a<0?-1:1},i.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-i._nowStartTime},i.random=function(a,o){return a=typeof a<"u"?a:0,o=typeof o<"u"?o:1,a+s()*(o-a)};var s=function(){return i._seed=(i._seed*9301+49297)%233280,i._seed/233280};i.colorToNumber=function(a){return a=a.replace("#",""),a.length==3&&(a=a.charAt(0)+a.charAt(0)+a.charAt(1)+a.charAt(1)+a.charAt(2)+a.charAt(2)),parseInt(a,16)},i.logLevel=1,i.log=function(){console&&i.logLevel>0&&i.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},i.info=function(){console&&i.logLevel>0&&i.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},i.warn=function(){console&&i.logLevel>0&&i.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},i.warnOnce=function(){var a=Array.prototype.slice.call(arguments).join(" ");i._warnedOnce[a]||(i.warn(a),i._warnedOnce[a]=!0)},i.deprecated=function(a,o,l){a[o]=i.chain(function(){i.warnOnce("🔅 deprecated 🔅",l)},a[o])},i.nextId=function(){return i._nextId++},i.indexOf=function(a,o){if(a.indexOf)return a.indexOf(o);for(var l=0;l<a.length;l++)if(a[l]===o)return l;return-1},i.map=function(a,o){if(a.map)return a.map(o);for(var l=[],u=0;u<a.length;u+=1)l.push(o(a[u]));return l},i.topologicalSort=function(a){var o=[],l=[],u=[];for(var h in a)!l[h]&&!u[h]&&i._topologicalSort(h,l,u,a,o);return o},i._topologicalSort=function(a,o,l,u,h){var p=u[a]||[];l[a]=!0;for(var f=0;f<p.length;f+=1){var c=p[f];l[c]||o[c]||i._topologicalSort(c,o,l,u,h)}l[a]=!1,o[a]=!0,h.push(a)},i.chain=function(){for(var a=[],o=0;o<arguments.length;o+=1){var l=arguments[o];l._chained?a.push.apply(a,l._chained):a.push(l)}var u=function(){for(var h,p=new Array(arguments.length),f=0,c=arguments.length;f<c;f++)p[f]=arguments[f];for(f=0;f<a.length;f+=1){var d=a[f].apply(h,p);typeof d<"u"&&(h=d)}return h};return u._chained=a,u},i.chainPathBefore=function(a,o,l){return i.set(a,o,i.chain(l,i.get(a,o)))},i.chainPathAfter=function(a,o,l){return i.set(a,o,i.chain(i.get(a,o),l))},i.setDecomp=function(a){i._decomp=a},i.getDecomp=function(){var a=i._decomp;try{!a&&typeof window<"u"&&(a=window.decomp),!a&&typeof Xo<"u"&&(a=Xo.decomp)}catch{a=null}return a}})()}),(function(t,n){var i={};t.exports=i,(function(){i.create=function(s){var a={min:{x:0,y:0},max:{x:0,y:0}};return s&&i.update(a,s),a},i.update=function(s,a,o){s.min.x=1/0,s.max.x=-1/0,s.min.y=1/0,s.max.y=-1/0;for(var l=0;l<a.length;l++){var u=a[l];u.x>s.max.x&&(s.max.x=u.x),u.x<s.min.x&&(s.min.x=u.x),u.y>s.max.y&&(s.max.y=u.y),u.y<s.min.y&&(s.min.y=u.y)}o&&(o.x>0?s.max.x+=o.x:s.min.x+=o.x,o.y>0?s.max.y+=o.y:s.min.y+=o.y)},i.contains=function(s,a){return a.x>=s.min.x&&a.x<=s.max.x&&a.y>=s.min.y&&a.y<=s.max.y},i.overlaps=function(s,a){return s.min.x<=a.max.x&&s.max.x>=a.min.x&&s.max.y>=a.min.y&&s.min.y<=a.max.y},i.translate=function(s,a){s.min.x+=a.x,s.max.x+=a.x,s.min.y+=a.y,s.max.y+=a.y},i.shift=function(s,a){var o=s.max.x-s.min.x,l=s.max.y-s.min.y;s.min.x=a.x,s.max.x=a.x+o,s.min.y=a.y,s.max.y=a.y+l}})()}),(function(t,n){var i={};t.exports=i,(function(){i.create=function(s,a){return{x:s||0,y:a||0}},i.clone=function(s){return{x:s.x,y:s.y}},i.magnitude=function(s){return Math.sqrt(s.x*s.x+s.y*s.y)},i.magnitudeSquared=function(s){return s.x*s.x+s.y*s.y},i.rotate=function(s,a,o){var l=Math.cos(a),u=Math.sin(a);o||(o={});var h=s.x*l-s.y*u;return o.y=s.x*u+s.y*l,o.x=h,o},i.rotateAbout=function(s,a,o,l){var u=Math.cos(a),h=Math.sin(a);l||(l={});var p=o.x+((s.x-o.x)*u-(s.y-o.y)*h);return l.y=o.y+((s.x-o.x)*h+(s.y-o.y)*u),l.x=p,l},i.normalise=function(s){var a=i.magnitude(s);return a===0?{x:0,y:0}:{x:s.x/a,y:s.y/a}},i.dot=function(s,a){return s.x*a.x+s.y*a.y},i.cross=function(s,a){return s.x*a.y-s.y*a.x},i.cross3=function(s,a,o){return(a.x-s.x)*(o.y-s.y)-(a.y-s.y)*(o.x-s.x)},i.add=function(s,a,o){return o||(o={}),o.x=s.x+a.x,o.y=s.y+a.y,o},i.sub=function(s,a,o){return o||(o={}),o.x=s.x-a.x,o.y=s.y-a.y,o},i.mult=function(s,a){return{x:s.x*a,y:s.y*a}},i.div=function(s,a){return{x:s.x/a,y:s.y/a}},i.perp=function(s,a){return a=a===!0?-1:1,{x:a*-s.y,y:a*s.x}},i.neg=function(s){return{x:-s.x,y:-s.y}},i.angle=function(s,a){return Math.atan2(a.y-s.y,a.x-s.x)},i._temp=[i.create(),i.create(),i.create(),i.create(),i.create(),i.create()]})()}),(function(t,n,i){var s={};t.exports=s;var a=i(2),o=i(0);(function(){s.create=function(l,u){for(var h=[],p=0;p<l.length;p++){var f=l[p],c={x:f.x,y:f.y,index:p,body:u,isInternal:!1};h.push(c)}return h},s.fromPath=function(l,u){var h=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,p=[];return l.replace(h,function(f,c,d){p.push({x:parseFloat(c),y:parseFloat(d)})}),s.create(p,u)},s.centre=function(l){for(var u=s.area(l,!0),h={x:0,y:0},p,f,c,d=0;d<l.length;d++)c=(d+1)%l.length,p=a.cross(l[d],l[c]),f=a.mult(a.add(l[d],l[c]),p),h=a.add(h,f);return a.div(h,6*u)},s.mean=function(l){for(var u={x:0,y:0},h=0;h<l.length;h++)u.x+=l[h].x,u.y+=l[h].y;return a.div(u,l.length)},s.area=function(l,u){for(var h=0,p=l.length-1,f=0;f<l.length;f++)h+=(l[p].x-l[f].x)*(l[p].y+l[f].y),p=f;return u?h/2:Math.abs(h)/2},s.inertia=function(l,u){for(var h=0,p=0,f=l,c,d,g=0;g<f.length;g++)d=(g+1)%f.length,c=Math.abs(a.cross(f[d],f[g])),h+=c*(a.dot(f[d],f[d])+a.dot(f[d],f[g])+a.dot(f[g],f[g])),p+=c;return u/6*(h/p)},s.translate=function(l,u,h){h=typeof h<"u"?h:1;var p=l.length,f=u.x*h,c=u.y*h,d;for(d=0;d<p;d++)l[d].x+=f,l[d].y+=c;return l},s.rotate=function(l,u,h){if(u!==0){var p=Math.cos(u),f=Math.sin(u),c=h.x,d=h.y,g=l.length,m,v,S,E;for(E=0;E<g;E++)m=l[E],v=m.x-c,S=m.y-d,m.x=c+(v*p-S*f),m.y=d+(v*f+S*p);return l}},s.contains=function(l,u){for(var h=u.x,p=u.y,f=l.length,c=l[f-1],d,g=0;g<f;g++){if(d=l[g],(h-c.x)*(d.y-c.y)+(p-c.y)*(c.x-d.x)>0)return!1;c=d}return!0},s.scale=function(l,u,h,p){if(u===1&&h===1)return l;p=p||s.centre(l);for(var f,c,d=0;d<l.length;d++)f=l[d],c=a.sub(f,p),l[d].x=p.x+c.x*u,l[d].y=p.y+c.y*h;return l},s.chamfer=function(l,u,h,p,f){typeof u=="number"?u=[u]:u=u||[8],h=typeof h<"u"?h:-1,p=p||2,f=f||14;for(var c=[],d=0;d<l.length;d++){var g=l[d-1>=0?d-1:l.length-1],m=l[d],v=l[(d+1)%l.length],S=u[d<u.length?d:u.length-1];if(S===0){c.push(m);continue}var E=a.normalise({x:m.y-g.y,y:g.x-m.x}),M=a.normalise({x:v.y-m.y,y:m.x-v.x}),_=Math.sqrt(2*Math.pow(S,2)),T=a.mult(o.clone(E),S),x=a.normalise(a.mult(a.add(E,M),.5)),y=a.sub(m,a.mult(x,_)),w=h;h===-1&&(w=Math.pow(S,.32)*1.75),w=o.clamp(w,p,f),w%2===1&&(w+=1);for(var A=Math.acos(a.dot(E,M)),b=A/w,C=0;C<w;C++)c.push(a.add(a.rotate(T,b*C),y))}return c},s.clockwiseSort=function(l){var u=s.mean(l);return l.sort(function(h,p){return a.angle(u,h)-a.angle(u,p)}),l},s.isConvex=function(l){var u=0,h=l.length,p,f,c,d;if(h<3)return null;for(p=0;p<h;p++)if(f=(p+1)%h,c=(p+2)%h,d=(l[f].x-l[p].x)*(l[c].y-l[f].y),d-=(l[f].y-l[p].y)*(l[c].x-l[f].x),d<0?u|=1:d>0&&(u|=2),u===3)return!1;return u!==0?!0:null},s.hull=function(l){var u=[],h=[],p,f;for(l=l.slice(0),l.sort(function(c,d){var g=c.x-d.x;return g!==0?g:c.y-d.y}),f=0;f<l.length;f+=1){for(p=l[f];h.length>=2&&a.cross3(h[h.length-2],h[h.length-1],p)<=0;)h.pop();h.push(p)}for(f=l.length-1;f>=0;f-=1){for(p=l[f];u.length>=2&&a.cross3(u[u.length-2],u[u.length-1],p)<=0;)u.pop();u.push(p)}return u.pop(),h.pop(),u.concat(h)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(2),l=i(7),u=i(0),h=i(1),p=i(11);(function(){s._timeCorrection=!0,s._inertiaScale=4,s._nextCollidingGroupId=1,s._nextNonCollidingGroupId=-1,s._nextCategory=1,s._baseDelta=1e3/60,s.create=function(c){var d={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:a.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},g=u.extend(d,c);return f(g,c),g},s.nextGroup=function(c){return c?s._nextNonCollidingGroupId--:s._nextCollidingGroupId++},s.nextCategory=function(){return s._nextCategory=s._nextCategory<<1,s._nextCategory};var f=function(c,d){d=d||{},s.set(c,{bounds:c.bounds||h.create(c.vertices),positionPrev:c.positionPrev||o.clone(c.position),anglePrev:c.anglePrev||c.angle,vertices:c.vertices,parts:c.parts||[c],isStatic:c.isStatic,isSleeping:c.isSleeping,parent:c.parent||c}),a.rotate(c.vertices,c.angle,c.position),p.rotate(c.axes,c.angle),h.update(c.bounds,c.vertices,c.velocity),s.set(c,{axes:d.axes||c.axes,area:d.area||c.area,mass:d.mass||c.mass,inertia:d.inertia||c.inertia});var g=c.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),m=c.isStatic?"#555":"#ccc",v=c.isStatic&&c.render.fillStyle===null?1:0;c.render.fillStyle=c.render.fillStyle||g,c.render.strokeStyle=c.render.strokeStyle||m,c.render.lineWidth=c.render.lineWidth||v,c.render.sprite.xOffset+=-(c.bounds.min.x-c.position.x)/(c.bounds.max.x-c.bounds.min.x),c.render.sprite.yOffset+=-(c.bounds.min.y-c.position.y)/(c.bounds.max.y-c.bounds.min.y)};s.set=function(c,d,g){var m;typeof d=="string"&&(m=d,d={},d[m]=g);for(m in d)if(Object.prototype.hasOwnProperty.call(d,m))switch(g=d[m],m){case"isStatic":s.setStatic(c,g);break;case"isSleeping":l.set(c,g);break;case"mass":s.setMass(c,g);break;case"density":s.setDensity(c,g);break;case"inertia":s.setInertia(c,g);break;case"vertices":s.setVertices(c,g);break;case"position":s.setPosition(c,g);break;case"angle":s.setAngle(c,g);break;case"velocity":s.setVelocity(c,g);break;case"angularVelocity":s.setAngularVelocity(c,g);break;case"speed":s.setSpeed(c,g);break;case"angularSpeed":s.setAngularSpeed(c,g);break;case"parts":s.setParts(c,g);break;case"centre":s.setCentre(c,g);break;default:c[m]=g}},s.setStatic=function(c,d){for(var g=0;g<c.parts.length;g++){var m=c.parts[g];d?(m.isStatic||(m._original={restitution:m.restitution,friction:m.friction,mass:m.mass,inertia:m.inertia,density:m.density,inverseMass:m.inverseMass,inverseInertia:m.inverseInertia}),m.restitution=0,m.friction=1,m.mass=m.inertia=m.density=1/0,m.inverseMass=m.inverseInertia=0,m.positionPrev.x=m.position.x,m.positionPrev.y=m.position.y,m.anglePrev=m.angle,m.angularVelocity=0,m.speed=0,m.angularSpeed=0,m.motion=0):m._original&&(m.restitution=m._original.restitution,m.friction=m._original.friction,m.mass=m._original.mass,m.inertia=m._original.inertia,m.density=m._original.density,m.inverseMass=m._original.inverseMass,m.inverseInertia=m._original.inverseInertia,m._original=null),m.isStatic=d}},s.setMass=function(c,d){var g=c.inertia/(c.mass/6);c.inertia=g*(d/6),c.inverseInertia=1/c.inertia,c.mass=d,c.inverseMass=1/c.mass,c.density=c.mass/c.area},s.setDensity=function(c,d){s.setMass(c,d*c.area),c.density=d},s.setInertia=function(c,d){c.inertia=d,c.inverseInertia=1/c.inertia},s.setVertices=function(c,d){d[0].body===c?c.vertices=d:c.vertices=a.create(d,c),c.axes=p.fromVertices(c.vertices),c.area=a.area(c.vertices),s.setMass(c,c.density*c.area);var g=a.centre(c.vertices);a.translate(c.vertices,g,-1),s.setInertia(c,s._inertiaScale*a.inertia(c.vertices,c.mass)),a.translate(c.vertices,c.position),h.update(c.bounds,c.vertices,c.velocity)},s.setParts=function(c,d,g){var m;for(d=d.slice(0),c.parts.length=0,c.parts.push(c),c.parent=c,m=0;m<d.length;m++){var v=d[m];v!==c&&(v.parent=c,c.parts.push(v))}if(c.parts.length!==1){if(g=typeof g<"u"?g:!0,g){var S=[];for(m=0;m<d.length;m++)S=S.concat(d[m].vertices);a.clockwiseSort(S);var E=a.hull(S),M=a.centre(E);s.setVertices(c,E),a.translate(c.vertices,M)}var _=s._totalProperties(c);c.area=_.area,c.parent=c,c.position.x=_.centre.x,c.position.y=_.centre.y,c.positionPrev.x=_.centre.x,c.positionPrev.y=_.centre.y,s.setMass(c,_.mass),s.setInertia(c,_.inertia),s.setPosition(c,_.centre)}},s.setCentre=function(c,d,g){g?(c.positionPrev.x+=d.x,c.positionPrev.y+=d.y,c.position.x+=d.x,c.position.y+=d.y):(c.positionPrev.x=d.x-(c.position.x-c.positionPrev.x),c.positionPrev.y=d.y-(c.position.y-c.positionPrev.y),c.position.x=d.x,c.position.y=d.y)},s.setPosition=function(c,d,g){var m=o.sub(d,c.position);g?(c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.velocity.x=m.x,c.velocity.y=m.y,c.speed=o.magnitude(m)):(c.positionPrev.x+=m.x,c.positionPrev.y+=m.y);for(var v=0;v<c.parts.length;v++){var S=c.parts[v];S.position.x+=m.x,S.position.y+=m.y,a.translate(S.vertices,m),h.update(S.bounds,S.vertices,c.velocity)}},s.setAngle=function(c,d,g){var m=d-c.angle;g?(c.anglePrev=c.angle,c.angularVelocity=m,c.angularSpeed=Math.abs(m)):c.anglePrev+=m;for(var v=0;v<c.parts.length;v++){var S=c.parts[v];S.angle+=m,a.rotate(S.vertices,m,c.position),p.rotate(S.axes,m),h.update(S.bounds,S.vertices,c.velocity),v>0&&o.rotateAbout(S.position,m,c.position,S.position)}},s.setVelocity=function(c,d){var g=c.deltaTime/s._baseDelta;c.positionPrev.x=c.position.x-d.x*g,c.positionPrev.y=c.position.y-d.y*g,c.velocity.x=(c.position.x-c.positionPrev.x)/g,c.velocity.y=(c.position.y-c.positionPrev.y)/g,c.speed=o.magnitude(c.velocity)},s.getVelocity=function(c){var d=s._baseDelta/c.deltaTime;return{x:(c.position.x-c.positionPrev.x)*d,y:(c.position.y-c.positionPrev.y)*d}},s.getSpeed=function(c){return o.magnitude(s.getVelocity(c))},s.setSpeed=function(c,d){s.setVelocity(c,o.mult(o.normalise(s.getVelocity(c)),d))},s.setAngularVelocity=function(c,d){var g=c.deltaTime/s._baseDelta;c.anglePrev=c.angle-d*g,c.angularVelocity=(c.angle-c.anglePrev)/g,c.angularSpeed=Math.abs(c.angularVelocity)},s.getAngularVelocity=function(c){return(c.angle-c.anglePrev)*s._baseDelta/c.deltaTime},s.getAngularSpeed=function(c){return Math.abs(s.getAngularVelocity(c))},s.setAngularSpeed=function(c,d){s.setAngularVelocity(c,u.sign(s.getAngularVelocity(c))*d)},s.translate=function(c,d,g){s.setPosition(c,o.add(c.position,d),g)},s.rotate=function(c,d,g,m){if(!g)s.setAngle(c,c.angle+d,m);else{var v=Math.cos(d),S=Math.sin(d),E=c.position.x-g.x,M=c.position.y-g.y;s.setPosition(c,{x:g.x+(E*v-M*S),y:g.y+(E*S+M*v)},m),s.setAngle(c,c.angle+d,m)}},s.scale=function(c,d,g,m){var v=0,S=0;m=m||c.position;for(var E=0;E<c.parts.length;E++){var M=c.parts[E];a.scale(M.vertices,d,g,m),M.axes=p.fromVertices(M.vertices),M.area=a.area(M.vertices),s.setMass(M,c.density*M.area),a.translate(M.vertices,{x:-M.position.x,y:-M.position.y}),s.setInertia(M,s._inertiaScale*a.inertia(M.vertices,M.mass)),a.translate(M.vertices,{x:M.position.x,y:M.position.y}),E>0&&(v+=M.area,S+=M.inertia),M.position.x=m.x+(M.position.x-m.x)*d,M.position.y=m.y+(M.position.y-m.y)*g,h.update(M.bounds,M.vertices,c.velocity)}c.parts.length>1&&(c.area=v,c.isStatic||(s.setMass(c,c.density*v),s.setInertia(c,S))),c.circleRadius&&(d===g?c.circleRadius*=d:c.circleRadius=null)},s.update=function(c,d){d=(typeof d<"u"?d:1e3/60)*c.timeScale;var g=d*d,m=s._timeCorrection?d/(c.deltaTime||d):1,v=1-c.frictionAir*(d/u._baseDelta),S=(c.position.x-c.positionPrev.x)*m,E=(c.position.y-c.positionPrev.y)*m;c.velocity.x=S*v+c.force.x/c.mass*g,c.velocity.y=E*v+c.force.y/c.mass*g,c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.position.x+=c.velocity.x,c.position.y+=c.velocity.y,c.deltaTime=d,c.angularVelocity=(c.angle-c.anglePrev)*v*m+c.torque/c.inertia*g,c.anglePrev=c.angle,c.angle+=c.angularVelocity;for(var M=0;M<c.parts.length;M++){var _=c.parts[M];a.translate(_.vertices,c.velocity),M>0&&(_.position.x+=c.velocity.x,_.position.y+=c.velocity.y),c.angularVelocity!==0&&(a.rotate(_.vertices,c.angularVelocity,c.position),p.rotate(_.axes,c.angularVelocity),M>0&&o.rotateAbout(_.position,c.angularVelocity,c.position,_.position)),h.update(_.bounds,_.vertices,c.velocity)}},s.updateVelocities=function(c){var d=s._baseDelta/c.deltaTime,g=c.velocity;g.x=(c.position.x-c.positionPrev.x)*d,g.y=(c.position.y-c.positionPrev.y)*d,c.speed=Math.sqrt(g.x*g.x+g.y*g.y),c.angularVelocity=(c.angle-c.anglePrev)*d,c.angularSpeed=Math.abs(c.angularVelocity)},s.applyForce=function(c,d,g){var m={x:d.x-c.position.x,y:d.y-c.position.y};c.force.x+=g.x,c.force.y+=g.y,c.torque+=m.x*g.y-m.y*g.x},s._totalProperties=function(c){for(var d={mass:0,area:0,inertia:0,centre:{x:0,y:0}},g=c.parts.length===1?0:1;g<c.parts.length;g++){var m=c.parts[g],v=m.mass!==1/0?m.mass:1;d.mass+=v,d.area+=m.area,d.inertia+=m.inertia,d.centre=o.add(d.centre,o.mult(m.position,v))}return d.centre=o.div(d.centre,d.mass),d}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(0);(function(){s.on=function(o,l,u){for(var h=l.split(" "),p,f=0;f<h.length;f++)p=h[f],o.events=o.events||{},o.events[p]=o.events[p]||[],o.events[p].push(u);return u},s.off=function(o,l,u){if(!l){o.events={};return}typeof l=="function"&&(u=l,l=a.keys(o.events).join(" "));for(var h=l.split(" "),p=0;p<h.length;p++){var f=o.events[h[p]],c=[];if(u&&f)for(var d=0;d<f.length;d++)f[d]!==u&&c.push(f[d]);o.events[h[p]]=c}},s.trigger=function(o,l,u){var h,p,f,c,d=o.events;if(d&&a.keys(d).length>0){u||(u={}),h=l.split(" ");for(var g=0;g<h.length;g++)if(p=h[g],f=d[p],f){c=a.clone(u,!1),c.name=p,c.source=o;for(var m=0;m<f.length;m++)f[m].apply(o,[c])}}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(5),o=i(0),l=i(1),u=i(4);(function(){s.create=function(h){return o.extend({id:o.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},h)},s.setModified=function(h,p,f,c){if(h.isModified=p,p&&h.cache&&(h.cache.allBodies=null,h.cache.allConstraints=null,h.cache.allComposites=null),f&&h.parent&&s.setModified(h.parent,p,f,c),c)for(var d=0;d<h.composites.length;d++){var g=h.composites[d];s.setModified(g,p,f,c)}},s.add=function(h,p){var f=[].concat(p);a.trigger(h,"beforeAdd",{object:p});for(var c=0;c<f.length;c++){var d=f[c];switch(d.type){case"body":if(d.parent!==d){o.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}s.addBody(h,d);break;case"constraint":s.addConstraint(h,d);break;case"composite":s.addComposite(h,d);break;case"mouseConstraint":s.addConstraint(h,d.constraint);break}}return a.trigger(h,"afterAdd",{object:p}),h},s.remove=function(h,p,f){var c=[].concat(p);a.trigger(h,"beforeRemove",{object:p});for(var d=0;d<c.length;d++){var g=c[d];switch(g.type){case"body":s.removeBody(h,g,f);break;case"constraint":s.removeConstraint(h,g,f);break;case"composite":s.removeComposite(h,g,f);break;case"mouseConstraint":s.removeConstraint(h,g.constraint);break}}return a.trigger(h,"afterRemove",{object:p}),h},s.addComposite=function(h,p){return h.composites.push(p),p.parent=h,s.setModified(h,!0,!0,!1),h},s.removeComposite=function(h,p,f){var c=o.indexOf(h.composites,p);if(c!==-1){var d=s.allBodies(p);s.removeCompositeAt(h,c);for(var g=0;g<d.length;g++)d[g].sleepCounter=0}if(f)for(var g=0;g<h.composites.length;g++)s.removeComposite(h.composites[g],p,!0);return h},s.removeCompositeAt=function(h,p){return h.composites.splice(p,1),s.setModified(h,!0,!0,!1),h},s.addBody=function(h,p){return h.bodies.push(p),s.setModified(h,!0,!0,!1),h},s.removeBody=function(h,p,f){var c=o.indexOf(h.bodies,p);if(c!==-1&&(s.removeBodyAt(h,c),p.sleepCounter=0),f)for(var d=0;d<h.composites.length;d++)s.removeBody(h.composites[d],p,!0);return h},s.removeBodyAt=function(h,p){return h.bodies.splice(p,1),s.setModified(h,!0,!0,!1),h},s.addConstraint=function(h,p){return h.constraints.push(p),s.setModified(h,!0,!0,!1),h},s.removeConstraint=function(h,p,f){var c=o.indexOf(h.constraints,p);if(c!==-1&&s.removeConstraintAt(h,c),f)for(var d=0;d<h.composites.length;d++)s.removeConstraint(h.composites[d],p,!0);return h},s.removeConstraintAt=function(h,p){return h.constraints.splice(p,1),s.setModified(h,!0,!0,!1),h},s.clear=function(h,p,f){if(f)for(var c=0;c<h.composites.length;c++)s.clear(h.composites[c],p,!0);return p?h.bodies=h.bodies.filter(function(d){return d.isStatic}):h.bodies.length=0,h.constraints.length=0,h.composites.length=0,s.setModified(h,!0,!0,!1),h},s.allBodies=function(h){if(h.cache&&h.cache.allBodies)return h.cache.allBodies;for(var p=[].concat(h.bodies),f=0;f<h.composites.length;f++)p=p.concat(s.allBodies(h.composites[f]));return h.cache&&(h.cache.allBodies=p),p},s.allConstraints=function(h){if(h.cache&&h.cache.allConstraints)return h.cache.allConstraints;for(var p=[].concat(h.constraints),f=0;f<h.composites.length;f++)p=p.concat(s.allConstraints(h.composites[f]));return h.cache&&(h.cache.allConstraints=p),p},s.allComposites=function(h){if(h.cache&&h.cache.allComposites)return h.cache.allComposites;for(var p=[].concat(h.composites),f=0;f<h.composites.length;f++)p=p.concat(s.allComposites(h.composites[f]));return h.cache&&(h.cache.allComposites=p),p},s.get=function(h,p,f){var c,d;switch(f){case"body":c=s.allBodies(h);break;case"constraint":c=s.allConstraints(h);break;case"composite":c=s.allComposites(h).concat(h);break}return c?(d=c.filter(function(g){return g.id.toString()===p.toString()}),d.length===0?null:d[0]):null},s.move=function(h,p,f){return s.remove(h,p),s.add(f,p),h},s.rebase=function(h){for(var p=s.allBodies(h).concat(s.allConstraints(h)).concat(s.allComposites(h)),f=0;f<p.length;f++)p[f].id=o.nextId();return h},s.translate=function(h,p,f){for(var c=f?s.allBodies(h):h.bodies,d=0;d<c.length;d++)u.translate(c[d],p);return h},s.rotate=function(h,p,f,c){for(var d=Math.cos(p),g=Math.sin(p),m=c?s.allBodies(h):h.bodies,v=0;v<m.length;v++){var S=m[v],E=S.position.x-f.x,M=S.position.y-f.y;u.setPosition(S,{x:f.x+(E*d-M*g),y:f.y+(E*g+M*d)}),u.rotate(S,p)}return h},s.scale=function(h,p,f,c,d){for(var g=d?s.allBodies(h):h.bodies,m=0;m<g.length;m++){var v=g[m],S=v.position.x-c.x,E=v.position.y-c.y;u.setPosition(v,{x:c.x+S*p,y:c.y+E*f}),u.scale(v,p,f)}return h},s.bounds=function(h){for(var p=s.allBodies(h),f=[],c=0;c<p.length;c+=1){var d=p[c];f.push(d.bounds.min,d.bounds.max)}return l.create(f)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(4),o=i(5),l=i(0);(function(){s._motionWakeThreshold=.18,s._motionSleepThreshold=.08,s._minBias=.9,s.update=function(u,h){for(var p=h/l._baseDelta,f=s._motionSleepThreshold,c=0;c<u.length;c++){var d=u[c],g=a.getSpeed(d),m=a.getAngularSpeed(d),v=g*g+m*m;if(d.force.x!==0||d.force.y!==0){s.set(d,!1);continue}var S=Math.min(d.motion,v),E=Math.max(d.motion,v);d.motion=s._minBias*S+(1-s._minBias)*E,d.sleepThreshold>0&&d.motion<f?(d.sleepCounter+=1,d.sleepCounter>=d.sleepThreshold/p&&s.set(d,!0)):d.sleepCounter>0&&(d.sleepCounter-=1)}},s.afterCollisions=function(u){for(var h=s._motionSleepThreshold,p=0;p<u.length;p++){var f=u[p];if(f.isActive){var c=f.collision,d=c.bodyA.parent,g=c.bodyB.parent;if(!(d.isSleeping&&g.isSleeping||d.isStatic||g.isStatic)&&(d.isSleeping||g.isSleeping)){var m=d.isSleeping&&!d.isStatic?d:g,v=m===d?g:d;!m.isStatic&&v.motion>h&&s.set(m,!1)}}}},s.set=function(u,h){var p=u.isSleeping;h?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,p||o.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,p&&o.trigger(u,"sleepEnd"))}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(9);(function(){var l=[],u={overlap:0,axis:null},h={overlap:0,axis:null};s.create=function(p,f){return{pair:null,collided:!1,bodyA:p,bodyB:f,parentA:p.parent,parentB:f.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},s.collides=function(p,f,c){if(s._overlapAxes(u,p.vertices,f.vertices,p.axes),u.overlap<=0||(s._overlapAxes(h,f.vertices,p.vertices,f.axes),h.overlap<=0))return null;var d=c&&c.table[o.id(p,f)],g;d?g=d.collision:(g=s.create(p,f),g.collided=!0,g.bodyA=p.id<f.id?p:f,g.bodyB=p.id<f.id?f:p,g.parentA=g.bodyA.parent,g.parentB=g.bodyB.parent),p=g.bodyA,f=g.bodyB;var m;u.overlap<h.overlap?m=u:m=h;var v=g.normal,S=g.tangent,E=g.penetration,M=g.supports,_=m.overlap,T=m.axis,x=T.x,y=T.y,w=f.position.x-p.position.x,A=f.position.y-p.position.y;x*w+y*A>=0&&(x=-x,y=-y),v.x=x,v.y=y,S.x=-y,S.y=x,E.x=x*_,E.y=y*_,g.depth=_;var b=s._findSupports(p,f,v,1),C=0;if(a.contains(p.vertices,b[0])&&(M[C++]=b[0]),a.contains(p.vertices,b[1])&&(M[C++]=b[1]),C<2){var D=s._findSupports(f,p,v,-1);a.contains(f.vertices,D[0])&&(M[C++]=D[0]),C<2&&a.contains(f.vertices,D[1])&&(M[C++]=D[1])}return C===0&&(M[C++]=b[0]),g.supportCount=C,g},s._overlapAxes=function(p,f,c,d){var g=f.length,m=c.length,v=f[0].x,S=f[0].y,E=c[0].x,M=c[0].y,_=d.length,T=Number.MAX_VALUE,x=0,y,w,A,b,C,D;for(C=0;C<_;C++){var L=d[C],N=L.x,H=L.y,U=v*N+S*H,X=E*N+M*H,V=U,Y=X;for(D=1;D<g;D+=1)b=f[D].x*N+f[D].y*H,b>V?V=b:b<U&&(U=b);for(D=1;D<m;D+=1)b=c[D].x*N+c[D].y*H,b>Y?Y=b:b<X&&(X=b);if(w=V-X,A=Y-U,y=w<A?w:A,y<T&&(T=y,x=C,y<=0))break}p.axis=d[x],p.overlap=T},s._findSupports=function(p,f,c,d){var g=f.vertices,m=g.length,v=p.position.x,S=p.position.y,E=c.x*d,M=c.y*d,_=g[0],T=_,x=E*(v-T.x)+M*(S-T.y),y,w,A;for(A=1;A<m;A+=1)T=g[A],w=E*(v-T.x)+M*(S-T.y),w<x&&(x=w,_=T);return y=g[(m+_.index-1)%m],x=E*(v-y.x)+M*(S-y.y),T=g[(_.index+1)%m],E*(v-T.x)+M*(S-T.y)<x?(l[0]=_,l[1]=T,l):(l[0]=_,l[1]=y,l)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(16);(function(){s.create=function(o,l){var u=o.bodyA,h=o.bodyB,p={id:s.id(u,h),bodyA:u,bodyB:h,collision:o,contacts:[a.create(),a.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||h.isSensor,timeCreated:l,timeUpdated:l,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return s.update(p,o,l),p},s.update=function(o,l,u){var h=l.supports,p=l.supportCount,f=o.contacts,c=l.parentA,d=l.parentB;o.isActive=!0,o.timeUpdated=u,o.collision=l,o.separation=l.depth,o.inverseMass=c.inverseMass+d.inverseMass,o.friction=c.friction<d.friction?c.friction:d.friction,o.frictionStatic=c.frictionStatic>d.frictionStatic?c.frictionStatic:d.frictionStatic,o.restitution=c.restitution>d.restitution?c.restitution:d.restitution,o.slop=c.slop>d.slop?c.slop:d.slop,o.contactCount=p,l.pair=o;var g=h[0],m=f[0],v=h[1],S=f[1];(S.vertex===g||m.vertex===v)&&(f[1]=m,f[0]=m=S,S=f[1]),m.vertex=g,S.vertex=v},s.setActive=function(o,l,u){l?(o.isActive=!0,o.timeUpdated=u):(o.isActive=!1,o.contactCount=0)},s.id=function(o,l){return o.id<l.id?o.id.toString(36)+":"+l.id.toString(36):l.id.toString(36)+":"+o.id.toString(36)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(2),l=i(7),u=i(1),h=i(11),p=i(0);(function(){s._warming=.4,s._torqueDampen=1,s._minLength=1e-6,s.create=function(f){var c=f;c.bodyA&&!c.pointA&&(c.pointA={x:0,y:0}),c.bodyB&&!c.pointB&&(c.pointB={x:0,y:0});var d=c.bodyA?o.add(c.bodyA.position,c.pointA):c.pointA,g=c.bodyB?o.add(c.bodyB.position,c.pointB):c.pointB,m=o.magnitude(o.sub(d,g));c.length=typeof c.length<"u"?c.length:m,c.id=c.id||p.nextId(),c.label=c.label||"Constraint",c.type="constraint",c.stiffness=c.stiffness||(c.length>0?1:.7),c.damping=c.damping||0,c.angularStiffness=c.angularStiffness||0,c.angleA=c.bodyA?c.bodyA.angle:c.angleA,c.angleB=c.bodyB?c.bodyB.angle:c.angleB,c.plugin={};var v={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return c.length===0&&c.stiffness>.1?(v.type="pin",v.anchors=!1):c.stiffness<.9&&(v.type="spring"),c.render=p.extend(v,c.render),c},s.preSolveAll=function(f){for(var c=0;c<f.length;c+=1){var d=f[c],g=d.constraintImpulse;d.isStatic||g.x===0&&g.y===0&&g.angle===0||(d.position.x+=g.x,d.position.y+=g.y,d.angle+=g.angle)}},s.solveAll=function(f,c){for(var d=p.clamp(c/p._baseDelta,0,1),g=0;g<f.length;g+=1){var m=f[g],v=!m.bodyA||m.bodyA&&m.bodyA.isStatic,S=!m.bodyB||m.bodyB&&m.bodyB.isStatic;(v||S)&&s.solve(f[g],d)}for(g=0;g<f.length;g+=1)m=f[g],v=!m.bodyA||m.bodyA&&m.bodyA.isStatic,S=!m.bodyB||m.bodyB&&m.bodyB.isStatic,!v&&!S&&s.solve(f[g],d)},s.solve=function(f,c){var d=f.bodyA,g=f.bodyB,m=f.pointA,v=f.pointB;if(!(!d&&!g)){d&&!d.isStatic&&(o.rotate(m,d.angle-f.angleA,m),f.angleA=d.angle),g&&!g.isStatic&&(o.rotate(v,g.angle-f.angleB,v),f.angleB=g.angle);var S=m,E=v;if(d&&(S=o.add(d.position,m)),g&&(E=o.add(g.position,v)),!(!S||!E)){var M=o.sub(S,E),_=o.magnitude(M);_<s._minLength&&(_=s._minLength);var T=(_-f.length)/_,x=f.stiffness>=1||f.length===0,y=x?f.stiffness*c:f.stiffness*c*c,w=f.damping*c,A=o.mult(M,T*y),b=(d?d.inverseMass:0)+(g?g.inverseMass:0),C=(d?d.inverseInertia:0)+(g?g.inverseInertia:0),D=b+C,L,N,H,U,X;if(w>0){var V=o.create();H=o.div(M,_),X=o.sub(g&&o.sub(g.position,g.positionPrev)||V,d&&o.sub(d.position,d.positionPrev)||V),U=o.dot(H,X)}d&&!d.isStatic&&(N=d.inverseMass/b,d.constraintImpulse.x-=A.x*N,d.constraintImpulse.y-=A.y*N,d.position.x-=A.x*N,d.position.y-=A.y*N,w>0&&(d.positionPrev.x-=w*H.x*U*N,d.positionPrev.y-=w*H.y*U*N),L=o.cross(m,A)/D*s._torqueDampen*d.inverseInertia*(1-f.angularStiffness),d.constraintImpulse.angle-=L,d.angle-=L),g&&!g.isStatic&&(N=g.inverseMass/b,g.constraintImpulse.x+=A.x*N,g.constraintImpulse.y+=A.y*N,g.position.x+=A.x*N,g.position.y+=A.y*N,w>0&&(g.positionPrev.x+=w*H.x*U*N,g.positionPrev.y+=w*H.y*U*N),L=o.cross(v,A)/D*s._torqueDampen*g.inverseInertia*(1-f.angularStiffness),g.constraintImpulse.angle+=L,g.angle+=L)}}},s.postSolveAll=function(f){for(var c=0;c<f.length;c++){var d=f[c],g=d.constraintImpulse;if(!(d.isStatic||g.x===0&&g.y===0&&g.angle===0)){l.set(d,!1);for(var m=0;m<d.parts.length;m++){var v=d.parts[m];a.translate(v.vertices,g),m>0&&(v.position.x+=g.x,v.position.y+=g.y),g.angle!==0&&(a.rotate(v.vertices,g.angle,d.position),h.rotate(v.axes,g.angle),m>0&&o.rotateAbout(v.position,g.angle,d.position,v.position)),u.update(v.bounds,v.vertices,d.velocity)}g.angle*=s._warming,g.x*=s._warming,g.y*=s._warming}}},s.pointAWorld=function(f){return{x:(f.bodyA?f.bodyA.position.x:0)+(f.pointA?f.pointA.x:0),y:(f.bodyA?f.bodyA.position.y:0)+(f.pointA?f.pointA.y:0)}},s.pointBWorld=function(f){return{x:(f.bodyB?f.bodyB.position.x:0)+(f.pointB?f.pointB.x:0),y:(f.bodyB?f.bodyB.position.y:0)+(f.pointB?f.pointB.y:0)}},s.currentLength=function(f){var c=(f.bodyA?f.bodyA.position.x:0)+(f.pointA?f.pointA.x:0),d=(f.bodyA?f.bodyA.position.y:0)+(f.pointA?f.pointA.y:0),g=(f.bodyB?f.bodyB.position.x:0)+(f.pointB?f.pointB.x:0),m=(f.bodyB?f.bodyB.position.y:0)+(f.pointB?f.pointB.y:0),v=c-g,S=d-m;return Math.sqrt(v*v+S*S)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(2),o=i(0);(function(){s.fromVertices=function(l){for(var u={},h=0;h<l.length;h++){var p=(h+1)%l.length,f=a.normalise({x:l[p].y-l[h].y,y:l[h].x-l[p].x}),c=f.y===0?1/0:f.x/f.y;c=c.toFixed(3).toString(),u[c]=f}return o.values(u)},s.rotate=function(l,u){if(u!==0)for(var h=Math.cos(u),p=Math.sin(u),f=0;f<l.length;f++){var c=l[f],d;d=c.x*h-c.y*p,c.y=c.x*p+c.y*h,c.x=d}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(0),l=i(4),u=i(1),h=i(2);(function(){s.rectangle=function(p,f,c,d,g){g=g||{};var m={label:"Rectangle Body",position:{x:p,y:f},vertices:a.fromPath("L 0 0 L "+c+" 0 L "+c+" "+d+" L 0 "+d)};if(g.chamfer){var v=g.chamfer;m.vertices=a.chamfer(m.vertices,v.radius,v.quality,v.qualityMin,v.qualityMax),delete g.chamfer}return l.create(o.extend({},m,g))},s.trapezoid=function(p,f,c,d,g,m){m=m||{},g>=1&&o.warn("Bodies.trapezoid: slope parameter must be < 1."),g*=.5;var v=(1-g*2)*c,S=c*g,E=S+v,M=E+S,_;g<.5?_="L 0 0 L "+S+" "+-d+" L "+E+" "+-d+" L "+M+" 0":_="L 0 0 L "+E+" "+-d+" L "+M+" 0";var T={label:"Trapezoid Body",position:{x:p,y:f},vertices:a.fromPath(_)};if(m.chamfer){var x=m.chamfer;T.vertices=a.chamfer(T.vertices,x.radius,x.quality,x.qualityMin,x.qualityMax),delete m.chamfer}return l.create(o.extend({},T,m))},s.circle=function(p,f,c,d,g){d=d||{};var m={label:"Circle Body",circleRadius:c};g=g||25;var v=Math.ceil(Math.max(10,Math.min(g,c)));return v%2===1&&(v+=1),s.polygon(p,f,v,c,o.extend({},m,d))},s.polygon=function(p,f,c,d,g){if(g=g||{},c<3)return s.circle(p,f,d,g);for(var m=2*Math.PI/c,v="",S=m*.5,E=0;E<c;E+=1){var M=S+E*m,_=Math.cos(M)*d,T=Math.sin(M)*d;v+="L "+_.toFixed(3)+" "+T.toFixed(3)+" "}var x={label:"Polygon Body",position:{x:p,y:f},vertices:a.fromPath(v)};if(g.chamfer){var y=g.chamfer;x.vertices=a.chamfer(x.vertices,y.radius,y.quality,y.qualityMin,y.qualityMax),delete g.chamfer}return l.create(o.extend({},x,g))},s.fromVertices=function(p,f,c,d,g,m,v,S){var E=o.getDecomp(),M,_,T,x,y,w,A,b,C,D,L;for(M=!!(E&&E.quickDecomp),d=d||{},T=[],g=typeof g<"u"?g:!1,m=typeof m<"u"?m:.01,v=typeof v<"u"?v:10,S=typeof S<"u"?S:.01,o.isArray(c[0])||(c=[c]),D=0;D<c.length;D+=1)if(w=c[D],x=a.isConvex(w),y=!x,y&&!M&&o.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),x||!M)x?w=a.clockwiseSort(w):w=a.hull(w),T.push({position:{x:p,y:f},vertices:w});else{var N=w.map(function(ie){return[ie.x,ie.y]});E.makeCCW(N),m!==!1&&E.removeCollinearPoints(N,m),S!==!1&&E.removeDuplicatePoints&&E.removeDuplicatePoints(N,S);var H=E.quickDecomp(N);for(A=0;A<H.length;A++){var U=H[A],X=U.map(function(ie){return{x:ie[0],y:ie[1]}});v>0&&a.area(X)<v||T.push({position:a.centre(X),vertices:X})}}for(A=0;A<T.length;A++)T[A]=l.create(o.extend(T[A],d));if(g){var V=5;for(A=0;A<T.length;A++){var Y=T[A];for(b=A+1;b<T.length;b++){var J=T[b];if(u.overlaps(Y.bounds,J.bounds)){var ce=Y.vertices,we=J.vertices;for(C=0;C<Y.vertices.length;C++)for(L=0;L<J.vertices.length;L++){var Z=h.magnitudeSquared(h.sub(ce[(C+1)%ce.length],we[L])),le=h.magnitudeSquared(h.sub(ce[C],we[(L+1)%we.length]));Z<V&&le<V&&(ce[C].isInternal=!0,we[L].isInternal=!0)}}}}}return T.length>1?(_=l.create(o.extend({parts:T.slice(0)},d)),l.setPosition(_,{x:p,y:f}),_):T[0]}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(0),o=i(8);(function(){s.create=function(l){var u={bodies:[],collisions:[],pairs:null};return a.extend(u,l)},s.setBodies=function(l,u){l.bodies=u.slice(0)},s.clear=function(l){l.bodies=[],l.collisions=[]},s.collisions=function(l){var u=l.pairs,h=l.bodies,p=h.length,f=s.canCollide,c=o.collides,d=l.collisions,g=0,m,v;for(h.sort(s._compareBoundsX),m=0;m<p;m++){var S=h[m],E=S.bounds,M=S.bounds.max.x,_=S.bounds.max.y,T=S.bounds.min.y,x=S.isStatic||S.isSleeping,y=S.parts.length,w=y===1;for(v=m+1;v<p;v++){var A=h[v],b=A.bounds;if(b.min.x>M)break;if(!(_<b.min.y||T>b.max.y)&&!(x&&(A.isStatic||A.isSleeping))&&f(S.collisionFilter,A.collisionFilter)){var C=A.parts.length;if(w&&C===1){var D=c(S,A,u);D&&(d[g++]=D)}else for(var L=y>1?1:0,N=C>1?1:0,H=L;H<y;H++)for(var U=S.parts[H],E=U.bounds,X=N;X<C;X++){var V=A.parts[X],b=V.bounds;if(!(E.min.x>b.max.x||E.max.x<b.min.x||E.max.y<b.min.y||E.min.y>b.max.y)){var D=c(U,V,u);D&&(d[g++]=D)}}}}}return d.length!==g&&(d.length=g),d},s.canCollide=function(l,u){return l.group===u.group&&l.group!==0?l.group>0:(l.mask&u.category)!==0&&(u.mask&l.category)!==0},s._compareBoundsX=function(l,u){return l.bounds.min.x-u.bounds.min.x}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(0);(function(){s.create=function(o){var l={};return o||a.log("Mouse.create: element was undefined, defaulting to document.body","warn"),l.element=o||document.body,l.absolute={x:0,y:0},l.position={x:0,y:0},l.mousedownPosition={x:0,y:0},l.mouseupPosition={x:0,y:0},l.offset={x:0,y:0},l.scale={x:1,y:1},l.wheelDelta=0,l.button=-1,l.pixelRatio=parseInt(l.element.getAttribute("data-pixel-ratio"),10)||1,l.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},l.mousemove=function(u){var h=s._getRelativeMousePosition(u,l.element,l.pixelRatio),p=u.changedTouches;p&&(l.button=0,u.preventDefault()),l.absolute.x=h.x,l.absolute.y=h.y,l.position.x=l.absolute.x*l.scale.x+l.offset.x,l.position.y=l.absolute.y*l.scale.y+l.offset.y,l.sourceEvents.mousemove=u},l.mousedown=function(u){var h=s._getRelativeMousePosition(u,l.element,l.pixelRatio),p=u.changedTouches;p?(l.button=0,u.preventDefault()):l.button=u.button,l.absolute.x=h.x,l.absolute.y=h.y,l.position.x=l.absolute.x*l.scale.x+l.offset.x,l.position.y=l.absolute.y*l.scale.y+l.offset.y,l.mousedownPosition.x=l.position.x,l.mousedownPosition.y=l.position.y,l.sourceEvents.mousedown=u},l.mouseup=function(u){var h=s._getRelativeMousePosition(u,l.element,l.pixelRatio),p=u.changedTouches;p&&u.preventDefault(),l.button=-1,l.absolute.x=h.x,l.absolute.y=h.y,l.position.x=l.absolute.x*l.scale.x+l.offset.x,l.position.y=l.absolute.y*l.scale.y+l.offset.y,l.mouseupPosition.x=l.position.x,l.mouseupPosition.y=l.position.y,l.sourceEvents.mouseup=u},l.mousewheel=function(u){l.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),l.sourceEvents.mousewheel=u},s.setElement(l,l.element),l},s.setElement=function(o,l){o.element=l,l.addEventListener("mousemove",o.mousemove,{passive:!0}),l.addEventListener("mousedown",o.mousedown,{passive:!0}),l.addEventListener("mouseup",o.mouseup,{passive:!0}),l.addEventListener("wheel",o.mousewheel,{passive:!1}),l.addEventListener("touchmove",o.mousemove,{passive:!1}),l.addEventListener("touchstart",o.mousedown,{passive:!1}),l.addEventListener("touchend",o.mouseup,{passive:!1})},s.clearSourceEvents=function(o){o.sourceEvents.mousemove=null,o.sourceEvents.mousedown=null,o.sourceEvents.mouseup=null,o.sourceEvents.mousewheel=null,o.wheelDelta=0},s.setOffset=function(o,l){o.offset.x=l.x,o.offset.y=l.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},s.setScale=function(o,l){o.scale.x=l.x,o.scale.y=l.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},s._getRelativeMousePosition=function(o,l,u){var h=l.getBoundingClientRect(),p=document.documentElement||document.body.parentNode||document.body,f=window.pageXOffset!==void 0?window.pageXOffset:p.scrollLeft,c=window.pageYOffset!==void 0?window.pageYOffset:p.scrollTop,d=o.changedTouches,g,m;return d?(g=d[0].pageX-h.left-f,m=d[0].pageY-h.top-c):(g=o.pageX-h.left-f,m=o.pageY-h.top-c),{x:g/(l.clientWidth/(l.width||l.clientWidth)*u),y:m/(l.clientHeight/(l.height||l.clientHeight)*u)}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(0);(function(){s._registry={},s.register=function(o){if(s.isPlugin(o)||a.warn("Plugin.register:",s.toString(o),"does not implement all required fields."),o.name in s._registry){var l=s._registry[o.name],u=s.versionParse(o.version).number,h=s.versionParse(l.version).number;u>h?(a.warn("Plugin.register:",s.toString(l),"was upgraded to",s.toString(o)),s._registry[o.name]=o):u<h?a.warn("Plugin.register:",s.toString(l),"can not be downgraded to",s.toString(o)):o!==l&&a.warn("Plugin.register:",s.toString(o),"is already registered to different plugin object")}else s._registry[o.name]=o;return o},s.resolve=function(o){return s._registry[s.dependencyParse(o).name]},s.toString=function(o){return typeof o=="string"?o:(o.name||"anonymous")+"@"+(o.version||o.range||"0.0.0")},s.isPlugin=function(o){return o&&o.name&&o.version&&o.install},s.isUsed=function(o,l){return o.used.indexOf(l)>-1},s.isFor=function(o,l){var u=o.for&&s.dependencyParse(o.for);return!o.for||l.name===u.name&&s.versionSatisfies(l.version,u.range)},s.use=function(o,l){if(o.uses=(o.uses||[]).concat(l||[]),o.uses.length===0){a.warn("Plugin.use:",s.toString(o),"does not specify any dependencies to install.");return}for(var u=s.dependencies(o),h=a.topologicalSort(u),p=[],f=0;f<h.length;f+=1)if(h[f]!==o.name){var c=s.resolve(h[f]);if(!c){p.push("❌ "+h[f]);continue}s.isUsed(o,c.name)||(s.isFor(c,o)||(a.warn("Plugin.use:",s.toString(c),"is for",c.for,"but installed on",s.toString(o)+"."),c._warned=!0),c.install?c.install(o):(a.warn("Plugin.use:",s.toString(c),"does not specify an install function."),c._warned=!0),c._warned?(p.push("🔶 "+s.toString(c)),delete c._warned):p.push("✅ "+s.toString(c)),o.used.push(c.name))}p.length>0&&a.info(p.join("  "))},s.dependencies=function(o,l){var u=s.dependencyParse(o),h=u.name;if(l=l||{},!(h in l)){o=s.resolve(o)||o,l[h]=a.map(o.uses||[],function(f){s.isPlugin(f)&&s.register(f);var c=s.dependencyParse(f),d=s.resolve(f);return d&&!s.versionSatisfies(d.version,c.range)?(a.warn("Plugin.dependencies:",s.toString(d),"does not satisfy",s.toString(c),"used by",s.toString(u)+"."),d._warned=!0,o._warned=!0):d||(a.warn("Plugin.dependencies:",s.toString(f),"used by",s.toString(u),"could not be resolved."),o._warned=!0),c.name});for(var p=0;p<l[h].length;p+=1)s.dependencies(l[h][p],l);return l}},s.dependencyParse=function(o){if(a.isString(o)){var l=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return l.test(o)||a.warn("Plugin.dependencyParse:",o,"is not a valid dependency string."),{name:o.split("@")[0],range:o.split("@")[1]||"*"}}return{name:o.name,range:o.range||o.version}},s.versionParse=function(o){var l=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;l.test(o)||a.warn("Plugin.versionParse:",o,"is not a valid version or range.");var u=l.exec(o),h=Number(u[4]),p=Number(u[5]),f=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:o,operator:u[1]||u[2]||"",major:h,minor:p,patch:f,parts:[h,p,f],prerelease:u[7],number:h*1e8+p*1e4+f}},s.versionSatisfies=function(o,l){l=l||"*";var u=s.versionParse(l),h=s.versionParse(o);if(u.isRange){if(u.operator==="*"||o==="*")return!0;if(u.operator===">")return h.number>u.number;if(u.operator===">=")return h.number>=u.number;if(u.operator==="~")return h.major===u.major&&h.minor===u.minor&&h.patch>=u.patch;if(u.operator==="^")return u.major>0?h.major===u.major&&h.number>=u.number:u.minor>0?h.minor===u.minor&&h.patch>=u.patch:h.patch===u.patch}return o===l||o==="*"}})()}),(function(t,n){var i={};t.exports=i,(function(){i.create=function(s){return{vertex:s,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(7),o=i(18),l=i(13),u=i(19),h=i(5),p=i(6),f=i(10),c=i(0),d=i(4);(function(){s._deltaMax=1e3/60,s.create=function(g){g=g||{};var m={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},v=c.extend(m,g);return v.world=g.world||p.create({label:"World"}),v.pairs=g.pairs||u.create(),v.detector=g.detector||l.create(),v.detector.pairs=v.pairs,v.grid={buckets:[]},v.world.gravity=v.gravity,v.broadphase=v.grid,v.metrics={},v},s.update=function(g,m){var v=c.now(),S=g.world,E=g.detector,M=g.pairs,_=g.timing,T=_.timestamp,x;m>s._deltaMax&&c.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",s._deltaMax.toFixed(3),"ms."),m=typeof m<"u"?m:c._baseDelta,m*=_.timeScale,_.timestamp+=m,_.lastDelta=m;var y={timestamp:_.timestamp,delta:m};h.trigger(g,"beforeUpdate",y);var w=p.allBodies(S),A=p.allConstraints(S);for(S.isModified&&(l.setBodies(E,w),p.setModified(S,!1,!1,!0)),g.enableSleeping&&a.update(w,m),s._bodiesApplyGravity(w,g.gravity),m>0&&s._bodiesUpdate(w,m),h.trigger(g,"beforeSolve",y),f.preSolveAll(w),x=0;x<g.constraintIterations;x++)f.solveAll(A,m);f.postSolveAll(w);var b=l.collisions(E);u.update(M,b,T),g.enableSleeping&&a.afterCollisions(M.list),M.collisionStart.length>0&&h.trigger(g,"collisionStart",{pairs:M.collisionStart,timestamp:_.timestamp,delta:m});var C=c.clamp(20/g.positionIterations,0,1);for(o.preSolvePosition(M.list),x=0;x<g.positionIterations;x++)o.solvePosition(M.list,m,C);for(o.postSolvePosition(w),f.preSolveAll(w),x=0;x<g.constraintIterations;x++)f.solveAll(A,m);for(f.postSolveAll(w),o.preSolveVelocity(M.list),x=0;x<g.velocityIterations;x++)o.solveVelocity(M.list,m);return s._bodiesUpdateVelocities(w),M.collisionActive.length>0&&h.trigger(g,"collisionActive",{pairs:M.collisionActive,timestamp:_.timestamp,delta:m}),M.collisionEnd.length>0&&h.trigger(g,"collisionEnd",{pairs:M.collisionEnd,timestamp:_.timestamp,delta:m}),s._bodiesClearForces(w),h.trigger(g,"afterUpdate",y),g.timing.lastElapsed=c.now()-v,g},s.merge=function(g,m){if(c.extend(g,m),m.world){g.world=m.world,s.clear(g);for(var v=p.allBodies(g.world),S=0;S<v.length;S++){var E=v[S];a.set(E,!1),E.id=c.nextId()}}},s.clear=function(g){u.clear(g.pairs),l.clear(g.detector)},s._bodiesClearForces=function(g){for(var m=g.length,v=0;v<m;v++){var S=g[v];S.force.x=0,S.force.y=0,S.torque=0}},s._bodiesApplyGravity=function(g,m){var v=typeof m.scale<"u"?m.scale:.001,S=g.length;if(!(m.x===0&&m.y===0||v===0))for(var E=0;E<S;E++){var M=g[E];M.isStatic||M.isSleeping||(M.force.y+=M.mass*m.y*v,M.force.x+=M.mass*m.x*v)}},s._bodiesUpdate=function(g,m){for(var v=g.length,S=0;S<v;S++){var E=g[S];E.isStatic||E.isSleeping||d.update(E,m)}},s._bodiesUpdateVelocities=function(g){for(var m=g.length,v=0;v<m;v++)d.updateVelocities(g[v])}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(0),l=i(1);(function(){s._restingThresh=2,s._restingThreshTangent=Math.sqrt(6),s._positionDampen=.9,s._positionWarming=.8,s._frictionNormalMultiplier=5,s._frictionMaxStatic=Number.MAX_VALUE,s.preSolvePosition=function(u){var h,p,f,c=u.length;for(h=0;h<c;h++)p=u[h],p.isActive&&(f=p.contactCount,p.collision.parentA.totalContacts+=f,p.collision.parentB.totalContacts+=f)},s.solvePosition=function(u,h,p){var f,c,d,g,m,v,S,E,M=s._positionDampen*(p||1),_=o.clamp(h/o._baseDelta,0,1),T=u.length;for(f=0;f<T;f++)c=u[f],!(!c.isActive||c.isSensor)&&(d=c.collision,g=d.parentA,m=d.parentB,v=d.normal,c.separation=d.depth+v.x*(m.positionImpulse.x-g.positionImpulse.x)+v.y*(m.positionImpulse.y-g.positionImpulse.y));for(f=0;f<T;f++)c=u[f],!(!c.isActive||c.isSensor)&&(d=c.collision,g=d.parentA,m=d.parentB,v=d.normal,E=c.separation-c.slop*_,(g.isStatic||m.isStatic)&&(E*=2),g.isStatic||g.isSleeping||(S=M/g.totalContacts,g.positionImpulse.x+=v.x*E*S,g.positionImpulse.y+=v.y*E*S),m.isStatic||m.isSleeping||(S=M/m.totalContacts,m.positionImpulse.x-=v.x*E*S,m.positionImpulse.y-=v.y*E*S))},s.postSolvePosition=function(u){for(var h=s._positionWarming,p=u.length,f=a.translate,c=l.update,d=0;d<p;d++){var g=u[d],m=g.positionImpulse,v=m.x,S=m.y,E=g.velocity;if(g.totalContacts=0,v!==0||S!==0){for(var M=0;M<g.parts.length;M++){var _=g.parts[M];f(_.vertices,m),c(_.bounds,_.vertices,E),_.position.x+=v,_.position.y+=S}g.positionPrev.x+=v,g.positionPrev.y+=S,v*E.x+S*E.y<0?(m.x=0,m.y=0):(m.x*=h,m.y*=h)}}},s.preSolveVelocity=function(u){var h=u.length,p,f;for(p=0;p<h;p++){var c=u[p];if(!(!c.isActive||c.isSensor)){var d=c.contacts,g=c.contactCount,m=c.collision,v=m.parentA,S=m.parentB,E=m.normal,M=m.tangent;for(f=0;f<g;f++){var _=d[f],T=_.vertex,x=_.normalImpulse,y=_.tangentImpulse;if(x!==0||y!==0){var w=E.x*x+M.x*y,A=E.y*x+M.y*y;v.isStatic||v.isSleeping||(v.positionPrev.x+=w*v.inverseMass,v.positionPrev.y+=A*v.inverseMass,v.anglePrev+=v.inverseInertia*((T.x-v.position.x)*A-(T.y-v.position.y)*w)),S.isStatic||S.isSleeping||(S.positionPrev.x-=w*S.inverseMass,S.positionPrev.y-=A*S.inverseMass,S.anglePrev-=S.inverseInertia*((T.x-S.position.x)*A-(T.y-S.position.y)*w))}}}}},s.solveVelocity=function(u,h){var p=h/o._baseDelta,f=p*p,c=f*p,d=-s._restingThresh*p,g=s._restingThreshTangent,m=s._frictionNormalMultiplier*p,v=s._frictionMaxStatic,S=u.length,E,M,_,T;for(_=0;_<S;_++){var x=u[_];if(!(!x.isActive||x.isSensor)){var y=x.collision,w=y.parentA,A=y.parentB,b=y.normal.x,C=y.normal.y,D=y.tangent.x,L=y.tangent.y,N=x.inverseMass,H=x.friction*x.frictionStatic*m,U=x.contacts,X=x.contactCount,V=1/X,Y=w.position.x-w.positionPrev.x,J=w.position.y-w.positionPrev.y,ce=w.angle-w.anglePrev,we=A.position.x-A.positionPrev.x,Z=A.position.y-A.positionPrev.y,le=A.angle-A.anglePrev;for(T=0;T<X;T++){var ie=U[T],Re=ie.vertex,re=Re.x-w.position.x,Ue=Re.y-w.position.y,nt=Re.x-A.position.x,Ie=Re.y-A.position.y,Be=Y-Ue*ce,je=J+re*ce,ne=we-Ie*le,fe=Z+nt*le,ue=Be-ne,be=je-fe,me=b*ue+C*be,He=D*ue+L*be,De=x.separation+me,Ze=Math.min(De,1);Ze=De<0?0:Ze;var et=Ze*H;He<-et||He>et?(M=He>0?He:-He,E=x.friction*(He>0?1:-1)*c,E<-M?E=-M:E>M&&(E=M)):(E=He,M=v);var rt=re*C-Ue*b,z=nt*C-Ie*b,yt=V/(N+w.inverseInertia*rt*rt+A.inverseInertia*z*z),Ye=(1+x.restitution)*me*yt;if(E*=yt,me<d)ie.normalImpulse=0;else{var ut=ie.normalImpulse;ie.normalImpulse+=Ye,ie.normalImpulse>0&&(ie.normalImpulse=0),Ye=ie.normalImpulse-ut}if(He<-g||He>g)ie.tangentImpulse=0;else{var ge=ie.tangentImpulse;ie.tangentImpulse+=E,ie.tangentImpulse<-M&&(ie.tangentImpulse=-M),ie.tangentImpulse>M&&(ie.tangentImpulse=M),E=ie.tangentImpulse-ge}var mt=b*Ye+D*E,Fe=C*Ye+L*E;w.isStatic||w.isSleeping||(w.positionPrev.x+=mt*w.inverseMass,w.positionPrev.y+=Fe*w.inverseMass,w.anglePrev+=(re*Fe-Ue*mt)*w.inverseInertia),A.isStatic||A.isSleeping||(A.positionPrev.x-=mt*A.inverseMass,A.positionPrev.y-=Fe*A.inverseMass,A.anglePrev-=(nt*Fe-Ie*mt)*A.inverseInertia)}}}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(9),o=i(0);(function(){s.create=function(l){return o.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},l)},s.update=function(l,u,h){var p=a.update,f=a.create,c=a.setActive,d=l.table,g=l.list,m=g.length,v=m,S=l.collisionStart,E=l.collisionEnd,M=l.collisionActive,_=u.length,T=0,x=0,y=0,w,A,b;for(b=0;b<_;b++)w=u[b],A=w.pair,A?(A.isActive&&(M[y++]=A),p(A,w,h)):(A=f(w,h),d[A.id]=A,S[T++]=A,g[v++]=A);for(v=0,m=g.length,b=0;b<m;b++)A=g[b],A.timeUpdated>=h?g[v++]=A:(c(A,!1,h),A.collision.bodyA.sleepCounter>0&&A.collision.bodyB.sleepCounter>0?g[v++]=A:(E[x++]=A,delete d[A.id]));g.length!==v&&(g.length=v),S.length!==T&&(S.length=T),E.length!==x&&(E.length=x),M.length!==y&&(M.length=y)},s.clear=function(l){return l.table={},l.list.length=0,l.collisionStart.length=0,l.collisionActive.length=0,l.collisionEnd.length=0,l}})()}),(function(t,n,i){var s=t.exports=i(21);s.Axes=i(11),s.Bodies=i(12),s.Body=i(4),s.Bounds=i(1),s.Collision=i(8),s.Common=i(0),s.Composite=i(6),s.Composites=i(22),s.Constraint=i(10),s.Contact=i(16),s.Detector=i(13),s.Engine=i(17),s.Events=i(5),s.Grid=i(23),s.Mouse=i(14),s.MouseConstraint=i(24),s.Pair=i(9),s.Pairs=i(19),s.Plugin=i(15),s.Query=i(25),s.Render=i(26),s.Resolver=i(18),s.Runner=i(27),s.SAT=i(28),s.Sleeping=i(7),s.Svg=i(29),s.Vector=i(2),s.Vertices=i(3),s.World=i(30),s.Engine.run=s.Runner.run,s.Common.deprecated(s.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,n,i){var s={};t.exports=s;var a=i(15),o=i(0);(function(){s.name="matter-js",s.version="0.20.0",s.uses=[],s.used=[],s.use=function(){a.use(s,Array.prototype.slice.call(arguments))},s.before=function(l,u){return l=l.replace(/^Matter./,""),o.chainPathBefore(s,l,u)},s.after=function(l,u){return l=l.replace(/^Matter./,""),o.chainPathAfter(s,l,u)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(6),o=i(10),l=i(0),u=i(4),h=i(12),p=l.deprecated;(function(){s.stack=function(f,c,d,g,m,v,S){for(var E=a.create({label:"Stack"}),M=f,_=c,T,x=0,y=0;y<g;y++){for(var w=0,A=0;A<d;A++){var b=S(M,_,A,y,T,x);if(b){var C=b.bounds.max.y-b.bounds.min.y,D=b.bounds.max.x-b.bounds.min.x;C>w&&(w=C),u.translate(b,{x:D*.5,y:C*.5}),M=b.bounds.max.x+m,a.addBody(E,b),T=b,x+=1}else M+=m}_+=w+v,M=f}return E},s.chain=function(f,c,d,g,m,v){for(var S=f.bodies,E=1;E<S.length;E++){var M=S[E-1],_=S[E],T=M.bounds.max.y-M.bounds.min.y,x=M.bounds.max.x-M.bounds.min.x,y=_.bounds.max.y-_.bounds.min.y,w=_.bounds.max.x-_.bounds.min.x,A={bodyA:M,pointA:{x:x*c,y:T*d},bodyB:_,pointB:{x:w*g,y:y*m}},b=l.extend(A,v);a.addConstraint(f,o.create(b))}return f.label+=" Chain",f},s.mesh=function(f,c,d,g,m){var v=f.bodies,S,E,M,_,T;for(S=0;S<d;S++){for(E=1;E<c;E++)M=v[E-1+S*c],_=v[E+S*c],a.addConstraint(f,o.create(l.extend({bodyA:M,bodyB:_},m)));if(S>0)for(E=0;E<c;E++)M=v[E+(S-1)*c],_=v[E+S*c],a.addConstraint(f,o.create(l.extend({bodyA:M,bodyB:_},m))),g&&E>0&&(T=v[E-1+(S-1)*c],a.addConstraint(f,o.create(l.extend({bodyA:T,bodyB:_},m)))),g&&E<c-1&&(T=v[E+1+(S-1)*c],a.addConstraint(f,o.create(l.extend({bodyA:T,bodyB:_},m))))}return f.label+=" Mesh",f},s.pyramid=function(f,c,d,g,m,v,S){return s.stack(f,c,d,g,m,v,function(E,M,_,T,x,y){var w=Math.min(g,Math.ceil(d/2)),A=x?x.bounds.max.x-x.bounds.min.x:0;if(!(T>w)){T=w-T;var b=T,C=d-1-T;if(!(_<b||_>C)){y===1&&u.translate(x,{x:(_+(d%2===1?1:-1))*A,y:0});var D=x?_*A:0;return S(f+D+_*m,M,_,T,x,y)}}})},s.newtonsCradle=function(f,c,d,g,m){for(var v=a.create({label:"Newtons Cradle"}),S=0;S<d;S++){var E=1.9,M=h.circle(f+S*(g*E),c+m,g,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),_=o.create({pointA:{x:f+S*(g*E),y:c},bodyB:M});a.addBody(v,M),a.addConstraint(v,_)}return v},p(s,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),s.car=function(f,c,d,g,m){var v=u.nextGroup(!0),S=20,E=-d*.5+S,M=d*.5-S,_=0,T=a.create({label:"Car"}),x=h.rectangle(f,c,d,g,{collisionFilter:{group:v},chamfer:{radius:g*.5},density:2e-4}),y=h.circle(f+E,c+_,m,{collisionFilter:{group:v},friction:.8}),w=h.circle(f+M,c+_,m,{collisionFilter:{group:v},friction:.8}),A=o.create({bodyB:x,pointB:{x:E,y:_},bodyA:y,stiffness:1,length:0}),b=o.create({bodyB:x,pointB:{x:M,y:_},bodyA:w,stiffness:1,length:0});return a.addBody(T,x),a.addBody(T,y),a.addBody(T,w),a.addConstraint(T,A),a.addConstraint(T,b),T},p(s,"car","Composites.car ➤ moved to car example"),s.softBody=function(f,c,d,g,m,v,S,E,M,_){M=l.extend({inertia:1/0},M),_=l.extend({stiffness:.2,render:{type:"line",anchors:!1}},_);var T=s.stack(f,c,d,g,m,v,function(x,y){return h.circle(x,y,E,M)});return s.mesh(T,d,g,S,_),T.label="Soft Body",T},p(s,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,n,i){var s={};t.exports=s;var a=i(9),o=i(0),l=o.deprecated;(function(){s.create=function(u){var h={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return o.extend(h,u)},s.update=function(u,h,p,f){var c,d,g,m=p.world,v=u.buckets,S,E,M=!1;for(c=0;c<h.length;c++){var _=h[c];if(!(_.isSleeping&&!f)&&!(m.bounds&&(_.bounds.max.x<m.bounds.min.x||_.bounds.min.x>m.bounds.max.x||_.bounds.max.y<m.bounds.min.y||_.bounds.min.y>m.bounds.max.y))){var T=s._getRegion(u,_);if(!_.region||T.id!==_.region.id||f){(!_.region||f)&&(_.region=T);var x=s._regionUnion(T,_.region);for(d=x.startCol;d<=x.endCol;d++)for(g=x.startRow;g<=x.endRow;g++){E=s._getBucketId(d,g),S=v[E];var y=d>=T.startCol&&d<=T.endCol&&g>=T.startRow&&g<=T.endRow,w=d>=_.region.startCol&&d<=_.region.endCol&&g>=_.region.startRow&&g<=_.region.endRow;!y&&w&&w&&S&&s._bucketRemoveBody(u,S,_),(_.region===T||y&&!w||f)&&(S||(S=s._createBucket(v,E)),s._bucketAddBody(u,S,_))}_.region=T,M=!0}}}M&&(u.pairsList=s._createActivePairsList(u))},l(s,"update","Grid.update ➤ replaced by Matter.Detector"),s.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},l(s,"clear","Grid.clear ➤ replaced by Matter.Detector"),s._regionUnion=function(u,h){var p=Math.min(u.startCol,h.startCol),f=Math.max(u.endCol,h.endCol),c=Math.min(u.startRow,h.startRow),d=Math.max(u.endRow,h.endRow);return s._createRegion(p,f,c,d)},s._getRegion=function(u,h){var p=h.bounds,f=Math.floor(p.min.x/u.bucketWidth),c=Math.floor(p.max.x/u.bucketWidth),d=Math.floor(p.min.y/u.bucketHeight),g=Math.floor(p.max.y/u.bucketHeight);return s._createRegion(f,c,d,g)},s._createRegion=function(u,h,p,f){return{id:u+","+h+","+p+","+f,startCol:u,endCol:h,startRow:p,endRow:f}},s._getBucketId=function(u,h){return"C"+u+"R"+h},s._createBucket=function(u,h){var p=u[h]=[];return p},s._bucketAddBody=function(u,h,p){var f=u.pairs,c=a.id,d=h.length,g;for(g=0;g<d;g++){var m=h[g];if(!(p.id===m.id||p.isStatic&&m.isStatic)){var v=c(p,m),S=f[v];S?S[2]+=1:f[v]=[p,m,1]}}h.push(p)},s._bucketRemoveBody=function(u,h,p){var f=u.pairs,c=a.id,d;h.splice(o.indexOf(h,p),1);var g=h.length;for(d=0;d<g;d++){var m=f[c(p,h[d])];m&&(m[2]-=1)}},s._createActivePairsList=function(u){var h,p=u.pairs,f=o.keys(p),c=f.length,d=[],g;for(g=0;g<c;g++)h=p[f[g]],h[2]>0?d.push(h):delete p[f[g]];return d}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(7),l=i(14),u=i(5),h=i(13),p=i(10),f=i(6),c=i(0),d=i(1);(function(){s.create=function(g,m){var v=(g?g.mouse:null)||(m?m.mouse:null);v||(g&&g.render&&g.render.canvas?v=l.create(g.render.canvas):m&&m.element?v=l.create(m.element):(v=l.create(),c.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var S=p.create({label:"Mouse Constraint",pointA:v.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),E={type:"mouseConstraint",mouse:v,element:null,body:null,constraint:S,collisionFilter:{category:1,mask:4294967295,group:0}},M=c.extend(E,m);return u.on(g,"beforeUpdate",function(){var _=f.allBodies(g.world);s.update(M,_),s._triggerEvents(M)}),M},s.update=function(g,m){var v=g.mouse,S=g.constraint,E=g.body;if(v.button===0){if(S.bodyB)o.set(S.bodyB,!1),S.pointA=v.position;else for(var M=0;M<m.length;M++)if(E=m[M],d.contains(E.bounds,v.position)&&h.canCollide(E.collisionFilter,g.collisionFilter))for(var _=E.parts.length>1?1:0;_<E.parts.length;_++){var T=E.parts[_];if(a.contains(T.vertices,v.position)){S.pointA=v.position,S.bodyB=g.body=E,S.pointB={x:v.position.x-E.position.x,y:v.position.y-E.position.y},S.angleB=E.angle,o.set(E,!1),u.trigger(g,"startdrag",{mouse:v,body:E});break}}}else S.bodyB=g.body=null,S.pointB=null,E&&u.trigger(g,"enddrag",{mouse:v,body:E})},s._triggerEvents=function(g){var m=g.mouse,v=m.sourceEvents;v.mousemove&&u.trigger(g,"mousemove",{mouse:m}),v.mousedown&&u.trigger(g,"mousedown",{mouse:m}),v.mouseup&&u.trigger(g,"mouseup",{mouse:m}),l.clearSourceEvents(m)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(2),o=i(8),l=i(1),u=i(12),h=i(3);(function(){s.collides=function(p,f){for(var c=[],d=f.length,g=p.bounds,m=o.collides,v=l.overlaps,S=0;S<d;S++){var E=f[S],M=E.parts.length,_=M===1?0:1;if(v(E.bounds,g))for(var T=_;T<M;T++){var x=E.parts[T];if(v(x.bounds,g)){var y=m(x,p);if(y){c.push(y);break}}}}return c},s.ray=function(p,f,c,d){d=d||1e-100;for(var g=a.angle(f,c),m=a.magnitude(a.sub(f,c)),v=(c.x+f.x)*.5,S=(c.y+f.y)*.5,E=u.rectangle(v,S,m,d,{angle:g}),M=s.collides(E,p),_=0;_<M.length;_+=1){var T=M[_];T.body=T.bodyB=T.bodyA}return M},s.region=function(p,f,c){for(var d=[],g=0;g<p.length;g++){var m=p[g],v=l.overlaps(m.bounds,f);(v&&!c||!v&&c)&&d.push(m)}return d},s.point=function(p,f){for(var c=[],d=0;d<p.length;d++){var g=p[d];if(l.contains(g.bounds,f))for(var m=g.parts.length===1?0:1;m<g.parts.length;m++){var v=g.parts[m];if(l.contains(v.bounds,f)&&h.contains(v.vertices,f)){c.push(g);break}}}return c}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(4),o=i(0),l=i(6),u=i(1),h=i(5),p=i(2),f=i(14);(function(){var c,d;typeof window<"u"&&(c=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(_){window.setTimeout(function(){_(o.now())},1e3/60)},d=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),s._goodFps=30,s._goodDelta=1e3/60,s.create=function(_){var T={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!_.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},x=o.extend(T,_);return x.canvas&&(x.canvas.width=x.options.width||x.canvas.width,x.canvas.height=x.options.height||x.canvas.height),x.mouse=_.mouse,x.engine=_.engine,x.canvas=x.canvas||v(x.options.width,x.options.height),x.context=x.canvas.getContext("2d"),x.textures={},x.bounds=x.bounds||{min:{x:0,y:0},max:{x:x.canvas.width,y:x.canvas.height}},x.controller=s,x.options.showBroadphase=!1,x.options.pixelRatio!==1&&s.setPixelRatio(x,x.options.pixelRatio),o.isElement(x.element)&&x.element.appendChild(x.canvas),x},s.run=function(_){(function T(x){_.frameRequestId=c(T),g(_,x),s.world(_,x),_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0),(_.options.showStats||_.options.showDebug)&&s.stats(_,_.context,x),(_.options.showPerformance||_.options.showDebug)&&s.performance(_,_.context,x),_.context.setTransform(1,0,0,1,0,0)})()},s.stop=function(_){d(_.frameRequestId)},s.setPixelRatio=function(_,T){var x=_.options,y=_.canvas;T==="auto"&&(T=S(y)),x.pixelRatio=T,y.setAttribute("data-pixel-ratio",T),y.width=x.width*T,y.height=x.height*T,y.style.width=x.width+"px",y.style.height=x.height+"px"},s.setSize=function(_,T,x){_.options.width=T,_.options.height=x,_.bounds.max.x=_.bounds.min.x+T,_.bounds.max.y=_.bounds.min.y+x,_.options.pixelRatio!==1?s.setPixelRatio(_,_.options.pixelRatio):(_.canvas.width=T,_.canvas.height=x)},s.lookAt=function(_,T,x,y){y=typeof y<"u"?y:!0,T=o.isArray(T)?T:[T],x=x||{x:0,y:0};for(var w={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},A=0;A<T.length;A+=1){var b=T[A],C=b.bounds?b.bounds.min:b.min||b.position||b,D=b.bounds?b.bounds.max:b.max||b.position||b;C&&D&&(C.x<w.min.x&&(w.min.x=C.x),D.x>w.max.x&&(w.max.x=D.x),C.y<w.min.y&&(w.min.y=C.y),D.y>w.max.y&&(w.max.y=D.y))}var L=w.max.x-w.min.x+2*x.x,N=w.max.y-w.min.y+2*x.y,H=_.canvas.height,U=_.canvas.width,X=U/H,V=L/N,Y=1,J=1;V>X?J=V/X:Y=X/V,_.options.hasBounds=!0,_.bounds.min.x=w.min.x,_.bounds.max.x=w.min.x+L*Y,_.bounds.min.y=w.min.y,_.bounds.max.y=w.min.y+N*J,y&&(_.bounds.min.x+=L*.5-L*Y*.5,_.bounds.max.x+=L*.5-L*Y*.5,_.bounds.min.y+=N*.5-N*J*.5,_.bounds.max.y+=N*.5-N*J*.5),_.bounds.min.x-=x.x,_.bounds.max.x-=x.x,_.bounds.min.y-=x.y,_.bounds.max.y-=x.y,_.mouse&&(f.setScale(_.mouse,{x:(_.bounds.max.x-_.bounds.min.x)/_.canvas.width,y:(_.bounds.max.y-_.bounds.min.y)/_.canvas.height}),f.setOffset(_.mouse,_.bounds.min))},s.startViewTransform=function(_){var T=_.bounds.max.x-_.bounds.min.x,x=_.bounds.max.y-_.bounds.min.y,y=T/_.options.width,w=x/_.options.height;_.context.setTransform(_.options.pixelRatio/y,0,0,_.options.pixelRatio/w,0,0),_.context.translate(-_.bounds.min.x,-_.bounds.min.y)},s.endViewTransform=function(_){_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0)},s.world=function(_,T){var x=o.now(),y=_.engine,w=y.world,A=_.canvas,b=_.context,C=_.options,D=_.timing,L=l.allBodies(w),N=l.allConstraints(w),H=C.wireframes?C.wireframeBackground:C.background,U=[],X=[],V,Y={timestamp:y.timing.timestamp};if(h.trigger(_,"beforeRender",Y),_.currentBackground!==H&&M(_,H),b.globalCompositeOperation="source-in",b.fillStyle="transparent",b.fillRect(0,0,A.width,A.height),b.globalCompositeOperation="source-over",C.hasBounds){for(V=0;V<L.length;V++){var J=L[V];u.overlaps(J.bounds,_.bounds)&&U.push(J)}for(V=0;V<N.length;V++){var ce=N[V],we=ce.bodyA,Z=ce.bodyB,le=ce.pointA,ie=ce.pointB;we&&(le=p.add(we.position,ce.pointA)),Z&&(ie=p.add(Z.position,ce.pointB)),!(!le||!ie)&&(u.contains(_.bounds,le)||u.contains(_.bounds,ie))&&X.push(ce)}s.startViewTransform(_),_.mouse&&(f.setScale(_.mouse,{x:(_.bounds.max.x-_.bounds.min.x)/_.options.width,y:(_.bounds.max.y-_.bounds.min.y)/_.options.height}),f.setOffset(_.mouse,_.bounds.min))}else X=N,U=L,_.options.pixelRatio!==1&&_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0);!C.wireframes||y.enableSleeping&&C.showSleeping?s.bodies(_,U,b):(C.showConvexHulls&&s.bodyConvexHulls(_,U,b),s.bodyWireframes(_,U,b)),C.showBounds&&s.bodyBounds(_,U,b),(C.showAxes||C.showAngleIndicator)&&s.bodyAxes(_,U,b),C.showPositions&&s.bodyPositions(_,U,b),C.showVelocity&&s.bodyVelocity(_,U,b),C.showIds&&s.bodyIds(_,U,b),C.showSeparations&&s.separations(_,y.pairs.list,b),C.showCollisions&&s.collisions(_,y.pairs.list,b),C.showVertexNumbers&&s.vertexNumbers(_,U,b),C.showMousePosition&&s.mousePosition(_,_.mouse,b),s.constraints(X,b),C.hasBounds&&s.endViewTransform(_),h.trigger(_,"afterRender",Y),D.lastElapsed=o.now()-x},s.stats=function(_,T,x){for(var y=_.engine,w=y.world,A=l.allBodies(w),b=0,C=55,D=44,L=0,N=0,H=0;H<A.length;H+=1)b+=A[H].parts.length;var U={Part:b,Body:A.length,Cons:l.allConstraints(w).length,Comp:l.allComposites(w).length,Pair:y.pairs.list.length};T.fillStyle="#0e0f19",T.fillRect(L,N,C*5.5,D),T.font="12px Arial",T.textBaseline="top",T.textAlign="right";for(var X in U){var V=U[X];T.fillStyle="#aaa",T.fillText(X,L+C,N+8),T.fillStyle="#eee",T.fillText(V,L+C,N+26),L+=C}},s.performance=function(_,T){var x=_.engine,y=_.timing,w=y.deltaHistory,A=y.elapsedHistory,b=y.timestampElapsedHistory,C=y.engineDeltaHistory,D=y.engineUpdatesHistory,L=y.engineElapsedHistory,N=x.timing.lastUpdatesPerFrame,H=x.timing.lastDelta,U=m(w),X=m(A),V=m(C),Y=m(D),J=m(L),ce=m(b),we=ce/U||0,Z=Math.round(U/H),le=1e3/U||0,ie=4,Re=12,re=60,Ue=34,nt=10,Ie=69;T.fillStyle="#0e0f19",T.fillRect(0,50,Re*5+re*6+22,Ue),s.status(T,nt,Ie,re,ie,w.length,Math.round(le)+" fps",le/s._goodFps,function(Be){return w[Be]/U-1}),s.status(T,nt+Re+re,Ie,re,ie,C.length,H.toFixed(2)+" dt",s._goodDelta/H,function(Be){return C[Be]/V-1}),s.status(T,nt+(Re+re)*2,Ie,re,ie,D.length,N+" upf",Math.pow(o.clamp(Y/Z||1,0,1),4),function(Be){return D[Be]/Y-1}),s.status(T,nt+(Re+re)*3,Ie,re,ie,L.length,J.toFixed(2)+" ut",1-N*J/s._goodFps,function(Be){return L[Be]/J-1}),s.status(T,nt+(Re+re)*4,Ie,re,ie,A.length,X.toFixed(2)+" rt",1-X/s._goodFps,function(Be){return A[Be]/X-1}),s.status(T,nt+(Re+re)*5,Ie,re,ie,b.length,we.toFixed(2)+" x",we*we*we,function(Be){return(b[Be]/w[Be]/we||0)-1})},s.status=function(_,T,x,y,w,A,b,C,D){_.strokeStyle="#888",_.fillStyle="#444",_.lineWidth=1,_.fillRect(T,x+7,y,1),_.beginPath(),_.moveTo(T,x+7-w*o.clamp(.4*D(0),-2,2));for(var L=0;L<y;L+=1)_.lineTo(T+L,x+7-(L<A?w*o.clamp(.4*D(L),-2,2):0));_.stroke(),_.fillStyle="hsl("+o.clamp(25+95*C,0,120)+",100%,60%)",_.fillRect(T,x-7,4,4),_.font="12px Arial",_.textBaseline="middle",_.textAlign="right",_.fillStyle="#eee",_.fillText(b,T+y,x-5)},s.constraints=function(_,T){for(var x=T,y=0;y<_.length;y++){var w=_[y];if(!(!w.render.visible||!w.pointA||!w.pointB)){var A=w.bodyA,b=w.bodyB,C,D;if(A?C=p.add(A.position,w.pointA):C=w.pointA,w.render.type==="pin")x.beginPath(),x.arc(C.x,C.y,3,0,2*Math.PI),x.closePath();else{if(b?D=p.add(b.position,w.pointB):D=w.pointB,x.beginPath(),x.moveTo(C.x,C.y),w.render.type==="spring")for(var L=p.sub(D,C),N=p.perp(p.normalise(L)),H=Math.ceil(o.clamp(w.length/5,12,20)),U,X=1;X<H;X+=1)U=X%2===0?1:-1,x.lineTo(C.x+L.x*(X/H)+N.x*U*4,C.y+L.y*(X/H)+N.y*U*4);x.lineTo(D.x,D.y)}w.render.lineWidth&&(x.lineWidth=w.render.lineWidth,x.strokeStyle=w.render.strokeStyle,x.stroke()),w.render.anchors&&(x.fillStyle=w.render.strokeStyle,x.beginPath(),x.arc(C.x,C.y,3,0,2*Math.PI),x.arc(D.x,D.y,3,0,2*Math.PI),x.closePath(),x.fill())}}},s.bodies=function(_,T,x){var y=x;_.engine;var w=_.options,A=w.showInternalEdges||!w.wireframes,b,C,D,L;for(D=0;D<T.length;D++)if(b=T[D],!!b.render.visible){for(L=b.parts.length>1?1:0;L<b.parts.length;L++)if(C=b.parts[L],!!C.render.visible){if(w.showSleeping&&b.isSleeping?y.globalAlpha=.5*C.render.opacity:C.render.opacity!==1&&(y.globalAlpha=C.render.opacity),C.render.sprite&&C.render.sprite.texture&&!w.wireframes){var N=C.render.sprite,H=E(_,N.texture);y.translate(C.position.x,C.position.y),y.rotate(C.angle),y.drawImage(H,H.width*-N.xOffset*N.xScale,H.height*-N.yOffset*N.yScale,H.width*N.xScale,H.height*N.yScale),y.rotate(-C.angle),y.translate(-C.position.x,-C.position.y)}else{if(C.circleRadius)y.beginPath(),y.arc(C.position.x,C.position.y,C.circleRadius,0,2*Math.PI);else{y.beginPath(),y.moveTo(C.vertices[0].x,C.vertices[0].y);for(var U=1;U<C.vertices.length;U++)!C.vertices[U-1].isInternal||A?y.lineTo(C.vertices[U].x,C.vertices[U].y):y.moveTo(C.vertices[U].x,C.vertices[U].y),C.vertices[U].isInternal&&!A&&y.moveTo(C.vertices[(U+1)%C.vertices.length].x,C.vertices[(U+1)%C.vertices.length].y);y.lineTo(C.vertices[0].x,C.vertices[0].y),y.closePath()}w.wireframes?(y.lineWidth=1,y.strokeStyle=_.options.wireframeStrokeStyle,y.stroke()):(y.fillStyle=C.render.fillStyle,C.render.lineWidth&&(y.lineWidth=C.render.lineWidth,y.strokeStyle=C.render.strokeStyle,y.stroke()),y.fill())}y.globalAlpha=1}}},s.bodyWireframes=function(_,T,x){var y=x,w=_.options.showInternalEdges,A,b,C,D,L;for(y.beginPath(),C=0;C<T.length;C++)if(A=T[C],!!A.render.visible)for(L=A.parts.length>1?1:0;L<A.parts.length;L++){for(b=A.parts[L],y.moveTo(b.vertices[0].x,b.vertices[0].y),D=1;D<b.vertices.length;D++)!b.vertices[D-1].isInternal||w?y.lineTo(b.vertices[D].x,b.vertices[D].y):y.moveTo(b.vertices[D].x,b.vertices[D].y),b.vertices[D].isInternal&&!w&&y.moveTo(b.vertices[(D+1)%b.vertices.length].x,b.vertices[(D+1)%b.vertices.length].y);y.lineTo(b.vertices[0].x,b.vertices[0].y)}y.lineWidth=1,y.strokeStyle=_.options.wireframeStrokeStyle,y.stroke()},s.bodyConvexHulls=function(_,T,x){var y=x,w,A,b;for(y.beginPath(),A=0;A<T.length;A++)if(w=T[A],!(!w.render.visible||w.parts.length===1)){for(y.moveTo(w.vertices[0].x,w.vertices[0].y),b=1;b<w.vertices.length;b++)y.lineTo(w.vertices[b].x,w.vertices[b].y);y.lineTo(w.vertices[0].x,w.vertices[0].y)}y.lineWidth=1,y.strokeStyle="rgba(255,255,255,0.2)",y.stroke()},s.vertexNumbers=function(_,T,x){var y=x,w,A,b;for(w=0;w<T.length;w++){var C=T[w].parts;for(b=C.length>1?1:0;b<C.length;b++){var D=C[b];for(A=0;A<D.vertices.length;A++)y.fillStyle="rgba(255,255,255,0.2)",y.fillText(w+"_"+A,D.position.x+(D.vertices[A].x-D.position.x)*.8,D.position.y+(D.vertices[A].y-D.position.y)*.8)}}},s.mousePosition=function(_,T,x){var y=x;y.fillStyle="rgba(255,255,255,0.8)",y.fillText(T.position.x+"  "+T.position.y,T.position.x+5,T.position.y-5)},s.bodyBounds=function(_,T,x){var y=x;_.engine;var w=_.options;y.beginPath();for(var A=0;A<T.length;A++){var b=T[A];if(b.render.visible)for(var C=T[A].parts,D=C.length>1?1:0;D<C.length;D++){var L=C[D];y.rect(L.bounds.min.x,L.bounds.min.y,L.bounds.max.x-L.bounds.min.x,L.bounds.max.y-L.bounds.min.y)}}w.wireframes?y.strokeStyle="rgba(255,255,255,0.08)":y.strokeStyle="rgba(0,0,0,0.1)",y.lineWidth=1,y.stroke()},s.bodyAxes=function(_,T,x){var y=x;_.engine;var w=_.options,A,b,C,D;for(y.beginPath(),b=0;b<T.length;b++){var L=T[b],N=L.parts;if(L.render.visible)if(w.showAxes)for(C=N.length>1?1:0;C<N.length;C++)for(A=N[C],D=0;D<A.axes.length;D++){var H=A.axes[D];y.moveTo(A.position.x,A.position.y),y.lineTo(A.position.x+H.x*20,A.position.y+H.y*20)}else for(C=N.length>1?1:0;C<N.length;C++)for(A=N[C],D=0;D<A.axes.length;D++)y.moveTo(A.position.x,A.position.y),y.lineTo((A.vertices[0].x+A.vertices[A.vertices.length-1].x)/2,(A.vertices[0].y+A.vertices[A.vertices.length-1].y)/2)}w.wireframes?(y.strokeStyle="indianred",y.lineWidth=1):(y.strokeStyle="rgba(255, 255, 255, 0.4)",y.globalCompositeOperation="overlay",y.lineWidth=2),y.stroke(),y.globalCompositeOperation="source-over"},s.bodyPositions=function(_,T,x){var y=x;_.engine;var w=_.options,A,b,C,D;for(y.beginPath(),C=0;C<T.length;C++)if(A=T[C],!!A.render.visible)for(D=0;D<A.parts.length;D++)b=A.parts[D],y.arc(b.position.x,b.position.y,3,0,2*Math.PI,!1),y.closePath();for(w.wireframes?y.fillStyle="indianred":y.fillStyle="rgba(0,0,0,0.5)",y.fill(),y.beginPath(),C=0;C<T.length;C++)A=T[C],A.render.visible&&(y.arc(A.positionPrev.x,A.positionPrev.y,2,0,2*Math.PI,!1),y.closePath());y.fillStyle="rgba(255,165,0,0.8)",y.fill()},s.bodyVelocity=function(_,T,x){var y=x;y.beginPath();for(var w=0;w<T.length;w++){var A=T[w];if(A.render.visible){var b=a.getVelocity(A);y.moveTo(A.position.x,A.position.y),y.lineTo(A.position.x+b.x,A.position.y+b.y)}}y.lineWidth=3,y.strokeStyle="cornflowerblue",y.stroke()},s.bodyIds=function(_,T,x){var y=x,w,A;for(w=0;w<T.length;w++)if(T[w].render.visible){var b=T[w].parts;for(A=b.length>1?1:0;A<b.length;A++){var C=b[A];y.font="12px Arial",y.fillStyle="rgba(255,255,255,0.5)",y.fillText(C.id,C.position.x+10,C.position.y-10)}}},s.collisions=function(_,T,x){var y=x,w=_.options,A,b,C,D;for(y.beginPath(),C=0;C<T.length;C++)if(A=T[C],!!A.isActive)for(b=A.collision,D=0;D<A.contactCount;D++){var L=A.contacts[D],N=L.vertex;y.rect(N.x-1.5,N.y-1.5,3.5,3.5)}for(w.wireframes?y.fillStyle="rgba(255,255,255,0.7)":y.fillStyle="orange",y.fill(),y.beginPath(),C=0;C<T.length;C++)if(A=T[C],!!A.isActive&&(b=A.collision,A.contactCount>0)){var H=A.contacts[0].vertex.x,U=A.contacts[0].vertex.y;A.contactCount===2&&(H=(A.contacts[0].vertex.x+A.contacts[1].vertex.x)/2,U=(A.contacts[0].vertex.y+A.contacts[1].vertex.y)/2),b.bodyB===b.supports[0].body||b.bodyA.isStatic===!0?y.moveTo(H-b.normal.x*8,U-b.normal.y*8):y.moveTo(H+b.normal.x*8,U+b.normal.y*8),y.lineTo(H,U)}w.wireframes?y.strokeStyle="rgba(255,165,0,0.7)":y.strokeStyle="orange",y.lineWidth=1,y.stroke()},s.separations=function(_,T,x){var y=x,w=_.options,A,b,C,D,L;for(y.beginPath(),L=0;L<T.length;L++)if(A=T[L],!!A.isActive){b=A.collision,C=b.bodyA,D=b.bodyB;var N=1;!D.isStatic&&!C.isStatic&&(N=.5),D.isStatic&&(N=0),y.moveTo(D.position.x,D.position.y),y.lineTo(D.position.x-b.penetration.x*N,D.position.y-b.penetration.y*N),N=1,!D.isStatic&&!C.isStatic&&(N=.5),C.isStatic&&(N=0),y.moveTo(C.position.x,C.position.y),y.lineTo(C.position.x+b.penetration.x*N,C.position.y+b.penetration.y*N)}w.wireframes?y.strokeStyle="rgba(255,165,0,0.5)":y.strokeStyle="orange",y.stroke()},s.inspector=function(_,T){_.engine;var x=_.selected,y=_.render,w=y.options,A;if(w.hasBounds){var b=y.bounds.max.x-y.bounds.min.x,C=y.bounds.max.y-y.bounds.min.y,D=b/y.options.width,L=C/y.options.height;T.scale(1/D,1/L),T.translate(-y.bounds.min.x,-y.bounds.min.y)}for(var N=0;N<x.length;N++){var H=x[N].data;switch(T.translate(.5,.5),T.lineWidth=1,T.strokeStyle="rgba(255,165,0,0.9)",T.setLineDash([1,2]),H.type){case"body":A=H.bounds,T.beginPath(),T.rect(Math.floor(A.min.x-3),Math.floor(A.min.y-3),Math.floor(A.max.x-A.min.x+6),Math.floor(A.max.y-A.min.y+6)),T.closePath(),T.stroke();break;case"constraint":var U=H.pointA;H.bodyA&&(U=H.pointB),T.beginPath(),T.arc(U.x,U.y,10,0,2*Math.PI),T.closePath(),T.stroke();break}T.setLineDash([]),T.translate(-.5,-.5)}_.selectStart!==null&&(T.translate(.5,.5),T.lineWidth=1,T.strokeStyle="rgba(255,165,0,0.6)",T.fillStyle="rgba(255,165,0,0.1)",A=_.selectBounds,T.beginPath(),T.rect(Math.floor(A.min.x),Math.floor(A.min.y),Math.floor(A.max.x-A.min.x),Math.floor(A.max.y-A.min.y)),T.closePath(),T.stroke(),T.fill(),T.translate(-.5,-.5)),w.hasBounds&&T.setTransform(1,0,0,1,0,0)};var g=function(_,T){var x=_.engine,y=_.timing,w=y.historySize,A=x.timing.timestamp;y.delta=T-y.lastTime||s._goodDelta,y.lastTime=T,y.timestampElapsed=A-y.lastTimestamp||0,y.lastTimestamp=A,y.deltaHistory.unshift(y.delta),y.deltaHistory.length=Math.min(y.deltaHistory.length,w),y.engineDeltaHistory.unshift(x.timing.lastDelta),y.engineDeltaHistory.length=Math.min(y.engineDeltaHistory.length,w),y.timestampElapsedHistory.unshift(y.timestampElapsed),y.timestampElapsedHistory.length=Math.min(y.timestampElapsedHistory.length,w),y.engineUpdatesHistory.unshift(x.timing.lastUpdatesPerFrame),y.engineUpdatesHistory.length=Math.min(y.engineUpdatesHistory.length,w),y.engineElapsedHistory.unshift(x.timing.lastElapsed),y.engineElapsedHistory.length=Math.min(y.engineElapsedHistory.length,w),y.elapsedHistory.unshift(y.lastElapsed),y.elapsedHistory.length=Math.min(y.elapsedHistory.length,w)},m=function(_){for(var T=0,x=0;x<_.length;x+=1)T+=_[x];return T/_.length||0},v=function(_,T){var x=document.createElement("canvas");return x.width=_,x.height=T,x.oncontextmenu=function(){return!1},x.onselectstart=function(){return!1},x},S=function(_){var T=_.getContext("2d"),x=window.devicePixelRatio||1,y=T.webkitBackingStorePixelRatio||T.mozBackingStorePixelRatio||T.msBackingStorePixelRatio||T.oBackingStorePixelRatio||T.backingStorePixelRatio||1;return x/y},E=function(_,T){var x=_.textures[T];return x||(x=_.textures[T]=new Image,x.src=T,x)},M=function(_,T){var x=T;/(jpg|gif|png)$/.test(T)&&(x="url("+T+")"),_.canvas.style.background=x,_.canvas.style.backgroundSize="contain",_.currentBackground=T}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(5),o=i(17),l=i(0);(function(){s._maxFrameDelta=1e3/15,s._frameDeltaFallback=1e3/60,s._timeBufferMargin=1.5,s._elapsedNextEstimate=1,s._smoothingLowerBound=.1,s._smoothingUpperBound=.9,s.create=function(h){var p={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},f=l.extend(p,h);return f.fps=0,f},s.run=function(h,p){return h.timeBuffer=s._frameDeltaFallback,(function f(c){h.frameRequestId=s._onNextFrame(h,f),c&&h.enabled&&s.tick(h,p,c)})(),h},s.tick=function(h,p,f){var c=l.now(),d=h.delta,g=0,m=f-h.timeLastTick;if((!m||!h.timeLastTick||m>Math.max(s._maxFrameDelta,h.maxFrameTime))&&(m=h.frameDelta||s._frameDeltaFallback),h.frameDeltaSmoothing){h.frameDeltaHistory.push(m),h.frameDeltaHistory=h.frameDeltaHistory.slice(-h.frameDeltaHistorySize);var v=h.frameDeltaHistory.slice(0).sort(),S=h.frameDeltaHistory.slice(v.length*s._smoothingLowerBound,v.length*s._smoothingUpperBound),E=u(S);m=E||m}h.frameDeltaSnapping&&(m=1e3/Math.round(1e3/m)),h.frameDelta=m,h.timeLastTick=f,h.timeBuffer+=h.frameDelta,h.timeBuffer=l.clamp(h.timeBuffer,0,h.frameDelta+d*s._timeBufferMargin),h.lastUpdatesDeferred=0;var M=h.maxUpdates||Math.ceil(h.maxFrameTime/d),_={timestamp:p.timing.timestamp};a.trigger(h,"beforeTick",_),a.trigger(h,"tick",_);for(var T=l.now();d>0&&h.timeBuffer>=d*s._timeBufferMargin;){a.trigger(h,"beforeUpdate",_),o.update(p,d),a.trigger(h,"afterUpdate",_),h.timeBuffer-=d,g+=1;var x=l.now()-c,y=l.now()-T,w=x+s._elapsedNextEstimate*y/g;if(g>=M||w>h.maxFrameTime){h.lastUpdatesDeferred=Math.round(Math.max(0,h.timeBuffer/d-s._timeBufferMargin));break}}p.timing.lastUpdatesPerFrame=g,a.trigger(h,"afterTick",_),h.frameDeltaHistory.length>=100&&(h.lastUpdatesDeferred&&Math.round(h.frameDelta/d)>M?l.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):h.lastUpdatesDeferred&&l.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof h.isFixed<"u"&&l.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(h.deltaMin||h.deltaMax)&&l.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),h.fps!==0&&l.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},s.stop=function(h){s._cancelNextFrame(h)},s._onNextFrame=function(h,p){if(typeof window<"u"&&window.requestAnimationFrame)h.frameRequestId=window.requestAnimationFrame(p);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return h.frameRequestId},s._cancelNextFrame=function(h){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(h.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(h){for(var p=0,f=h.length,c=0;c<f;c+=1)p+=h[c];return p/f||0}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(8),o=i(0),l=o.deprecated;(function(){s.collides=function(u,h){return a.collides(u,h)},l(s,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,n,i){var s={};t.exports=s,i(1);var a=i(0);(function(){s.pathToVertices=function(o,l){typeof window<"u"&&!("SVGPathSeg"in window)&&a.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,h,p,f,c,d,g,m,v,S,E=[],M,_,T=0,x=0,y=0;l=l||15;var w=function(b,C,D){var L=D%2===1&&D>1;if(!v||b!=v.x||C!=v.y){v&&L?(M=v.x,_=v.y):(M=0,_=0);var N={x:M+b,y:_+C};(L||!v)&&(v=N),E.push(N),x=M+b,y=_+C}},A=function(b){var C=b.pathSegTypeAsLetter.toUpperCase();if(C!=="Z"){switch(C){case"M":case"L":case"T":case"C":case"S":case"Q":x=b.x,y=b.y;break;case"H":x=b.x;break;case"V":y=b.y;break}w(x,y,b.pathSegType)}};for(s._svgPathToAbsolute(o),p=o.getTotalLength(),d=[],u=0;u<o.pathSegList.numberOfItems;u+=1)d.push(o.pathSegList.getItem(u));for(g=d.concat();T<p;){if(S=o.getPathSegAtLength(T),c=d[S],c!=m){for(;g.length&&g[0]!=c;)A(g.shift());m=c}switch(c.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":f=o.getPointAtLength(T),w(f.x,f.y,0);break}T+=l}for(u=0,h=g.length;u<h;++u)A(g[u]);return E},s._svgPathToAbsolute=function(o){for(var l,u,h,p,f,c,d=o.pathSegList,g=0,m=0,v=d.numberOfItems,S=0;S<v;++S){var E=d.getItem(S),M=E.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(M))"x"in E&&(g=E.x),"y"in E&&(m=E.y);else switch("x1"in E&&(h=g+E.x1),"x2"in E&&(f=g+E.x2),"y1"in E&&(p=m+E.y1),"y2"in E&&(c=m+E.y2),"x"in E&&(g+=E.x),"y"in E&&(m+=E.y),M){case"m":d.replaceItem(o.createSVGPathSegMovetoAbs(g,m),S);break;case"l":d.replaceItem(o.createSVGPathSegLinetoAbs(g,m),S);break;case"h":d.replaceItem(o.createSVGPathSegLinetoHorizontalAbs(g),S);break;case"v":d.replaceItem(o.createSVGPathSegLinetoVerticalAbs(m),S);break;case"c":d.replaceItem(o.createSVGPathSegCurvetoCubicAbs(g,m,h,p,f,c),S);break;case"s":d.replaceItem(o.createSVGPathSegCurvetoCubicSmoothAbs(g,m,f,c),S);break;case"q":d.replaceItem(o.createSVGPathSegCurvetoQuadraticAbs(g,m,h,p),S);break;case"t":d.replaceItem(o.createSVGPathSegCurvetoQuadraticSmoothAbs(g,m),S);break;case"a":d.replaceItem(o.createSVGPathSegArcAbs(g,m,E.r1,E.r2,E.angle,E.largeArcFlag,E.sweepFlag),S);break;case"z":case"Z":g=l,m=u;break}(M=="M"||M=="m")&&(l=g,u=m)}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(6);i(0),(function(){s.create=a.create,s.add=a.add,s.remove=a.remove,s.clear=a.clear,s.addComposite=a.addComposite,s.addBody=a.addBody,s.addConstraint=a.addConstraint})()})])})})(sr)),sr.exports}var Lh=Ph();const Ve=Rh(Lh),da=[{x:78,y:664,h:.3},{x:70,y:612,h:.62},{x:60,y:556,h:.95},{x:58,y:498,h:1.2},{x:70,y:440,h:1.38},{x:96,y:392,h:1.48},{x:112,y:340,h:1.52},{x:98,y:288,h:1.54},{x:76,y:246,h:1.56},{x:96,y:214,h:1.58},{x:146,y:200,h:1.6},{x:200,y:194,h:1.6},{x:249,y:192,h:1.6},{x:298,y:194,h:1.6},{x:352,y:200,h:1.6},{x:402,y:214,h:1.58},{x:422,y:246,h:1.56},{x:400,y:288,h:1.54},{x:386,y:340,h:1.52},{x:402,y:392,h:1.48},{x:428,y:440,h:1.38},{x:440,y:498,h:1.2},{x:438,y:556,h:.95},{x:428,y:612,h:.62},{x:420,y:664,h:.3},{x:404,y:708,h:.08},{x:372,y:744,h:0}],Ir={x:126,y:744,h:0},Ih=[{id:"quantum_ramp",side:"left",label:"QUANTUM TUNNEL",mouth:{x:78,y:664},mouthRadius:30,exit:{x:372,y:744},exitVelocity:{x:-1.2,y:6.5},points:da},{id:"superposition_loop",side:"right",label:"SUPERPOSITION TUNNEL",mouth:{x:420,y:664},mouthRadius:30,exit:{x:Ir.x,y:Ir.y},exitVelocity:{x:1.2,y:6.5},points:[...da.slice(0,25)].reverse().concat([{x:94,y:708,h:.08},Ir])}],ws=1,as=304,Dh=292,ln=2,kt=.2,Yo=.2,Zo=.0075,Dr=4,bs=8,Ji=16,Rs=32;class ao{constructor(e,t){$(this,"engine");$(this,"world");$(this,"theme");$(this,"callbacks");$(this,"balls",[]);$(this,"nextBallId",1);$(this,"leftFlipperBody");$(this,"rightFlipperBody");$(this,"leftFlipperAngle");$(this,"rightFlipperAngle");$(this,"leftFlipperPressed",!1);$(this,"rightFlipperPressed",!1);$(this,"leftFlipperAngVel",0);$(this,"rightFlipperAngVel",0);$(this,"plungerCharging",!1);$(this,"plungerPower",0);$(this,"baseGravityY",1.2);$(this,"zeroGUntil",0);$(this,"simTime",0);$(this,"zoneCooldowns",new Map);$(this,"targetCooldowns",new Map);$(this,"bumperCooldowns",new Map);$(this,"slingshotPolygons",[]);$(this,"inlaneRails",[]);$(this,"slingshotKicks",0);$(this,"slingshotBackTouches",0);$(this,"rampSampleCache",new Map);$(this,"flipperUnsticks",0);this.theme=e,this.callbacks=t,this.engine=Ve.Engine.create({gravity:{x:0,y:this.baseGravityY,scale:.001},enableSleeping:!1,positionIterations:10,velocityIterations:8,constraintIterations:4}),this.world=this.engine.world,this.leftFlipperAngle=Zt.left.restDeg*Math.PI/180,this.rightFlipperAngle=Zt.right.restDeg*Math.PI/180,this.buildCabinetWalls(),this.buildInlanesAndSlingshots(),this.buildThemeRails(),this.buildBumpers(),this.buildTargets(),this.buildFlippers(),this.wireCollisions()}wallOpts(e,t=kt){return{isStatic:!0,label:e,friction:0,frictionStatic:0,restitution:t,collisionFilter:{category:ws,mask:ln}}}addSegmentWall(e,t,n,i,s,a,o=kt){const l=n-e,u=i-t,h=Math.hypot(l,u),p=Math.atan2(u,l),f=Ve.Bodies.rectangle((e+n)/2,(t+i)/2,h,s,{...this.wallOpts(a,o),angle:p});return Ve.Composite.add(this.world,f),f}buildCabinetWalls(){const{leftWallX:e,dividerX:t,rightWallX:n,archCenterX:i,archCenterY:s,archRx:a,archRy:o}=Et,l=36,u=[];for(let f=0;f<=l;f++){const c=Math.PI+Math.PI*f/l;u.push({x:i+Math.cos(c)*a,y:s+Math.sin(c)*o})}for(let f=0;f<u.length-1;f++)this.addSegmentWall(u[f].x,u[f].y,u[f+1].x,u[f+1].y,14,"wall_arch",kt);this.addSegmentWall(e,s,e,740,14,"wall_left",kt),this.addSegmentWall(n,s,n,854,14,"wall_right",kt),this.addSegmentWall(t,846,n,846,16,"wall_shooter_floor",kt),this.addSegmentWall(t,as,t,848,12,"wall_divider",kt);const h=Math.hypot(t-456,as-222)+4,p=Ve.Bodies.rectangle((t+456)/2,(as+222)/2,h,7,{angle:Math.atan2(222-as,456-t),isStatic:!0,label:"oneway_gate",friction:0,frictionStatic:0,restitution:kt,collisionFilter:{category:Dr,mask:ln}});Ve.Composite.add(this.world,p),this.addSegmentWall(e,738,158,838,14,"wall_apron_left",kt),this.addSegmentWall(t,738,340,838,14,"wall_apron_right",kt)}buildInlanesAndSlingshots(){const e=[{x:58,y:630},{x:58,y:698},{x:152,y:768},{x:160,y:781}],t=[{x:440,y:630},{x:440,y:698},{x:346,y:768},{x:338,y:781}];this.inlaneRails.push({side:"left",points:e},{side:"right",points:t});for(const s of this.inlaneRails){for(let l=0;l<s.points.length-1;l++)this.addSegmentWall(s.points[l].x,s.points[l].y,s.points[l+1].x,s.points[l+1].y,8,"inlane_"+s.side,kt);const a=s.points[0],o=s.side==="left"?1:-1;this.addSegmentWall(a.x-4*o,a.y-3,a.x+5*o,a.y+4,7,"inlane_cap_"+s.side,kt)}const n=[{x:122,y:626},{x:122,y:700},{x:170,y:722}],i=[{x:376,y:626},{x:376,y:700},{x:328,y:722}];this.slingshotPolygons.push({side:"left",vertices:n},{side:"right",vertices:i});for(const s of this.slingshotPolygons){const a=(s.vertices[0].x+s.vertices[1].x+s.vertices[2].x)/3,o=(s.vertices[0].y+s.vertices[1].y+s.vertices[2].y)/3,l=Ve.Bodies.fromVertices(a,o,[s.vertices],{isStatic:!0,label:"slingshot_"+s.side,friction:0,frictionStatic:0,restitution:1.15,collisionFilter:{category:Ji,mask:ln}});Ve.Composite.add(this.world,l)}}buildThemeRails(){for(const e of this.theme.rails)if(e.physics!==!1){for(let t=0;t<e.points.length-1;t++)this.addSegmentWall(e.points[t].x,e.points[t].y,e.points[t+1].x,e.points[t+1].y,e.thickness,"rail_"+e.id,kt);if(e.points.length>=2){const t=e.points[0],n=t.x<Et.centerX?1:-1;this.addSegmentWall(t.x-4*n,t.y-4,t.x+6*n,t.y+4,7,"rail_cap_"+e.id,kt)}}}buildBumpers(){this.theme.bumpers.forEach((e,t)=>{const n=Ve.Bodies.circle(e.x,e.y,e.radius,{isStatic:!0,label:"bumper:"+e.id+":"+t,friction:0,frictionStatic:0,restitution:1.12,collisionFilter:{category:Ji,mask:ln}});Ve.Composite.add(this.world,n)})}buildTargets(){for(const e of this.theme.targets){const t=Ve.Bodies.rectangle(e.x,e.y,e.width,e.height,{isStatic:!0,angle:e.angleDeg*Math.PI/180,label:"target:"+e.id,friction:0,frictionStatic:0,restitution:.3,collisionFilter:{category:Rs,mask:ln}});Ve.Composite.add(this.world,t)}}buildFlippers(){const e=(t,n)=>{const i=t.restDeg*Math.PI/180,s=t.length*.5,a=t.pivotX+Math.cos(i)*s,o=t.pivotY+Math.sin(i)*s,l=Ve.Bodies.rectangle(a,o,t.length,t.thickness,{isStatic:!0,chamfer:{radius:t.thickness*.48},angle:i,label:"flipper_"+n,friction:0,frictionStatic:0,restitution:kt,collisionFilter:{category:bs,mask:ln}});return Ve.Composite.add(this.world,l),l};this.leftFlipperBody=e(Zt.left,"left"),this.rightFlipperBody=e(Zt.right,"right")}isInnerSlingshotFaceHit(e,t,n,i){const s=e.collision.normal;let a=s.x,o=s.y;const l=t.position.x-n.position.x,u=t.position.y-n.position.y;a*l+o*u<0&&(a=-a,o=-o);const p=(i==="left"?a>.45:a<-.45)&&o<.2;return p?this.slingshotKicks++:this.slingshotBackTouches++,p}wireCollisions(){Ve.Events.on(this.engine,"collisionStart",e=>{for(const t of e.pairs){const{bodyA:n,bodyB:i}=t,s=n.label.startsWith("ball:")?n:i.label.startsWith("ball:")?i:null;if(!s)continue;const a=s===n?i:n;if(a.label.startsWith("bumper:")){const o=a.label.split(":"),l=o[1],u=parseInt(o[2],10),h=this.bumperCooldowns.get(l)??-1;if(this.simTime-h>.055){this.bumperCooldowns.set(l,this.simTime);const p=this.theme.bumpers[u];if(p){let f=s.position.x-a.position.x,c=s.position.y-a.position.y;const d=Math.hypot(f,c)||1;f/=d,c/=d,c<-.75&&Math.abs(f)<.35&&(f=f>=0?.55:-.55,c=-.5);const g=13.8;Ve.Body.setVelocity(s,{x:f*g+(Math.random()-.5)*1.1,y:c*g+.8}),this.callbacks.onBumperHit(p.id,u,p.x,p.y,p.color,p.score)}}}if(a.label==="slingshot_left"||a.label==="slingshot_right"){const o=a.label==="slingshot_left"?"left":"right",l=o==="left"?1:-1;if(!this.isInnerSlingshotFaceHit(t,s,a,o))continue;Ve.Body.setVelocity(s,{x:l*(11.5+Math.random()*1.5),y:-9.5-Math.random()*1.5}),this.callbacks.onSlingshotHit(o,s.position.x,s.position.y)}if(a.label.startsWith("target:")){const o=parseInt(a.label.split(":")[1],10),l=this.targetCooldowns.get(o)??-1;if(this.simTime-l>.14){this.targetCooldowns.set(o,this.simTime);const u=this.theme.targets.find(h=>h.id===o);u&&this.callbacks.onTargetHit(o,u.x,u.y,u.color)}}if(a.label==="flipper_left"||a.label==="flipper_right"){const o=a.label==="flipper_left",l=o?this.leftFlipperAngVel:this.rightFlipperAngVel;if(o?l<-.02:l>.02){const h=o?Zt.left:Zt.right,p=Math.hypot(s.position.x-h.pivotX,s.position.y-h.pivotY),f=Math.max(.45,Math.min(1.18,p/h.length)),c=(s.position.x-h.pivotX)/h.length*9.5;Ve.Body.setVelocity(s,{x:s.velocity.x*.45+c+(o?2:-2),y:-(17.5+8.5*f)})}}}})}spawnBallInShooter(){const e=this.nextBallId++,t=Ve.Bodies.circle(Et.shooterCenterX,Et.shooterRestY,Ni,{label:"ball:"+e,friction:0,frictionStatic:0,frictionAir:8e-4,restitution:Yo,density:Zo,collisionFilter:{category:ln,mask:ws|ln|bs|Ji|Rs}});Ve.Composite.add(this.world,t);const n={id:e,body:t,inPlayfield:!1,trail:[],lastCheckX:t.position.x,lastCheckY:t.position.y,stuckTimer:0,capturedUntil:0,captureX:0,captureY:0,ride:null,rideCooldownUntil:0,gold:!1,height:0,savedMask:0,zoneIgnoreUntil:0,ejectVy:0,ejectVx:0};return this.balls.push(n),n}spawnBallInPlayfield(e,t,n=0,i=0,s=!1){const a=this.nextBallId++,o=Ve.Bodies.circle(e,t,Ni,{label:"ball:"+a,friction:0,frictionStatic:0,frictionAir:8e-4,restitution:Yo,density:Zo,collisionFilter:{category:ln,mask:ws|ln|Dr|bs|Ji|Rs}});Ve.Body.setVelocity(o,{x:n,y:i}),Ve.Composite.add(this.world,o);const l={id:a,body:o,inPlayfield:!0,trail:[{x:e,y:t}],lastCheckX:e,lastCheckY:t,stuckTimer:0,capturedUntil:0,captureX:0,captureY:0,ride:null,rideCooldownUntil:0,gold:!1,height:0,savedMask:0,zoneIgnoreUntil:0,ejectVy:0,ejectVx:0};return l.gold=s,this.balls.push(l),l}clearAllBalls(){for(const e of this.balls)Ve.Composite.remove(this.world,e.body);this.balls=[]}hasBallInShooter(){return this.balls.some(e=>!e.inPlayfield&&e.body.position.x>Et.dividerX+2)}releasePlunger(){const e=this.balls.find(i=>!i.inPlayfield&&i.body.position.x>Et.dividerX+2&&i.body.position.y>700),t=Math.max(.45,this.plungerPower);if(this.plungerCharging=!1,this.plungerPower=0,!e)return!1;const n=24.5+t*7.6;return Ve.Body.setVelocity(e.body,{x:-.35+(Math.random()-.5)*.45,y:-n}),this.callbacks.onLaunch(t),!0}nudgeTable(e=0){for(const t of this.balls)t.inPlayfield&&Ve.Body.setVelocity(t.body,{x:t.body.velocity.x+(e!==0?e*3.4:(Math.random()-.5)*4.5),y:t.body.velocity.y-2.6})}captureBallForGravityEject(e,t,n,i=.4){e.capturedUntil=this.simTime+i,e.captureX=t,e.captureY=n;const s=this.theme.bumpers.filter(h=>h.y<n-60),a=s.length?s[Math.floor(Math.random()*s.length)]:{x:t,y:n-140},l=Math.max(40,n-a.y)/(23.5*60*.72);let u=(a.x-t)/Math.max(.12,l)/60+(Math.random()-.5)*1.2;u=Math.max(-6,Math.min(6,u)),e.ejectVx=u,e.ejectVy=-23.5,e.zoneIgnoreUntil=this.simTime+i+.6,Ve.Body.setPosition(e.body,{x:t,y:n}),Ve.Body.setVelocity(e.body,{x:0,y:0})}activateZeroG(e){this.zeroGUntil=Math.max(this.zeroGUntil,this.simTime+e)}isZeroGActive(){return this.simTime<this.zeroGUntil}captureBallInWormhole(e,t,n,i=.65){e.capturedUntil=this.simTime+i,e.captureX=t,e.captureY=n,Ve.Body.setPosition(e.body,{x:t,y:n}),Ve.Body.setVelocity(e.body,{x:0,y:0})}updateFlipperBody(e,t,n,i,s){const a=t.restDeg*Math.PI/180,o=t.activeDeg*Math.PI/180,l=i?o:a,u=i?24:15,h=l-n,p=u*s,f=Math.abs(h)<=p?h:Math.sign(h)*p,c=n+f,d=t.length*.5,g=t.pivotX+Math.cos(c)*d,m=t.pivotY+Math.sin(c)*d;return Ve.Body.setPosition(e,{x:g,y:m}),Ve.Body.setAngle(e,c),{nextAngle:c,angVel:f}}static buildRampSamples(e){const t=e.points,n=[],i=(o,l,u,h,p)=>.5*(2*l+(-o+u)*p+(2*o-5*l+4*u-h)*p*p+(-o+3*l-3*u+h)*p*p*p);for(let o=0;o<t.length-1;o++){const l=t[Math.max(0,o-1)],u=t[o],h=t[o+1],p=t[Math.min(t.length-1,o+2)],f=10;for(let c=0;c<f;c++){const d=c/f;n.push({x:i(l.x,u.x,h.x,p.x,d),y:i(l.y,u.y,h.y,p.y,d),h:Math.max(0,i(l.h,u.h,h.h,p.h,d)),d:0})}}const s=t[t.length-1];n.push({x:s.x,y:s.y,h:s.h,d:0});let a=0;for(let o=1;o<n.length;o++)a+=Math.hypot(n[o].x-n[o-1].x,n[o].y-n[o-1].y),n[o].d=a;return{samples:n,total:a}}startRampRide(e,t){let n=this.rampSampleCache.get(t.id);n||(n=ao.buildRampSamples(t),this.rampSampleCache.set(t.id,n));const i=Math.min(330,Math.max(230,Math.abs(e.body.velocity.y)*60*.62));e.savedMask=e.body.collisionFilter.mask??65535,e.body.collisionFilter.mask=0,e.ride={ramp:t,dist:0,speed:i,samples:n.samples,total:n.total};const s=n.samples[0];Ve.Body.setPosition(e.body,{x:s.x,y:s.y}),Ve.Body.setVelocity(e.body,{x:0,y:0}),e.trail=[],this.callbacks.onRampRide?.(t,e)}advanceRampRide(e,t){const n=e.ride;if(n.dist+=n.speed*t,n.dist>=n.total){e.ride=null,e.height=0,e.body.collisionFilter.mask=e.savedMask,e.rideCooldownUntil=this.simTime+1.2,this.callbacks.onRampComplete?.(n.ramp,e),Ve.Body.setPosition(e.body,{x:n.ramp.exit.x,y:n.ramp.exit.y}),Ve.Body.setVelocity(e.body,n.ramp.exitVelocity),e.stuckTimer=0,e.lastCheckX=n.ramp.exit.x,e.lastCheckY=n.ramp.exit.y;return}const i=n.samples;let s=1;for(;s<i.length-1&&i[s].d<n.dist;)s++;const a=i[s-1],o=i[s],l=o.d>a.d?(n.dist-a.d)/(o.d-a.d):0,u=a.x+(o.x-a.x)*l,h=a.y+(o.y-a.y)*l;e.height=a.h+(o.h-a.h)*l,Ve.Body.setPosition(e.body,{x:u,y:h}),Ve.Body.setVelocity(e.body,{x:0,y:0})}stepFixed(e){this.plungerCharging&&(this.plungerPower=Math.min(1,this.plungerPower+e*1.15));const t=this.simTime<this.zeroGUntil;this.engine.gravity.y=t?this.baseGravityY*.58:this.baseGravityY;const n=2,i=e/n,s=i*1e3;for(let o=0;o<n;o++){this.simTime+=i;const l=this.updateFlipperBody(this.leftFlipperBody,Zt.left,this.leftFlipperAngle,this.leftFlipperPressed,i);this.leftFlipperAngle=l.nextAngle,this.leftFlipperAngVel=l.angVel;const u=this.updateFlipperBody(this.rightFlipperBody,Zt.right,this.rightFlipperAngle,this.rightFlipperPressed,i);this.rightFlipperAngle=u.nextAngle,this.rightFlipperAngVel=u.angVel;for(const h of this.balls)if(!h.ride&&h.capturedUntil>0)if(this.simTime<h.capturedUntil){const p=this.simTime*18;Ve.Body.setPosition(h.body,{x:h.captureX+Math.cos(p)*4,y:h.captureY+Math.sin(p)*4}),Ve.Body.setVelocity(h.body,{x:0,y:0})}else h.capturedUntil=0,h.ejectVy!==0?(Ve.Body.setVelocity(h.body,{x:h.ejectVx,y:h.ejectVy}),h.ejectVy=0,h.ejectVx=0):Ve.Body.setVelocity(h.body,{x:-13.5,y:4.5}),h.stuckTimer=0,h.lastCheckX=h.body.position.x,h.lastCheckY=h.body.position.y;Ve.Engine.update(this.engine,s);for(const h of this.balls){if(h.ride){this.advanceRampRide(h,i);continue}if(this.theme.id==="quantum"&&h.inPlayfield&&h.capturedUntil===0&&this.simTime>h.rideCooldownUntil){const p=h.body.velocity;if(p.y<-5&&Math.abs(p.y)>Math.abs(p.x)*.55){for(const f of Ih)if(Math.hypot(h.body.position.x-f.mouth.x,h.body.position.y-f.mouth.y)<f.mouthRadius){this.startRampRide(h,f);break}}}}for(const h of this.balls){if(h.ride)continue;const p=h.body.position,f=h.body.velocity,c=Math.hypot(f.x,f.y);if(c>Wo){const d=Wo/c;Ve.Body.setVelocity(h.body,{x:f.x*d,y:f.y*d})}if(!h.inPlayfield&&p.x>Et.dividerX-2&&p.y<Dh&&h.body.velocity.y<2){const d=Math.max(11,Math.hypot(h.body.velocity.x,h.body.velocity.y));Ve.Body.setVelocity(h.body,{x:-d*.8,y:-d*.6})}if(!h.inPlayfield&&p.x<Et.dividerX-Ni-12&&(h.inPlayfield=!0,h.body.collisionFilter.mask=ws|ln|Dr|bs|Ji|Rs),h.inPlayfield&&h.capturedUntil===0){for(const d of this.theme.zones)if(Math.hypot(p.x-d.x,p.y-d.y)<d.radius+Ni*.5&&this.simTime>=h.zoneIgnoreUntil){const m=d.id+":"+h.id,v=this.zoneCooldowns.get(m)??-10;this.simTime-v>1.05&&(this.zoneCooldowns.set(m,this.simTime),this.callbacks.onZoneTrigger(d,h))}}}}const a=[];for(const o of this.balls){const l=o.body.position,u=o.trail[o.trail.length-1];if(!u||Math.hypot(l.x-u.x,l.y-u.y)>2.2?(o.trail.push({x:l.x,y:l.y,h:o.height}),o.trail.length>26&&o.trail.shift()):o.trail.length>1&&o.trail.shift(),!o.ride){if(o.inPlayfield&&o.capturedUntil===0&&(o.stuckTimer+=e,o.stuckTimer>=.85)){const h=Math.hypot(l.x-o.lastCheckX,l.y-o.lastCheckY);o.lastCheckX=l.x,o.lastCheckY=l.y,o.stuckTimer=0;const p=this.leftFlipperPressed&&this.nearFlipper(l,Zt.left,this.leftFlipperAngle)||this.rightFlipperPressed&&this.nearFlipper(l,Zt.right,this.rightFlipperAngle);if(h<13&&!p){(this.nearFlipper(l,Zt.left,this.leftFlipperAngle)||this.nearFlipper(l,Zt.right,this.rightFlipperAngle))&&this.flipperUnsticks++;const c=l.x<Et.centerX?1:-1;Ve.Body.setVelocity(o.body,{x:c*(4.8+Math.random()*2.2),y:5.5+Math.random()*2})}}l.y>Et.drainY&&l.x<Et.dividerX&&a.push(o)}}for(const o of a)Ve.Composite.remove(this.world,o.body),this.balls=this.balls.filter(l=>l.id!==o.id),this.callbacks.onBallDrained(o.id,this.balls.length)}nearFlipper(e,t,n){const i=t.pivotX,s=t.pivotY,a=i+Math.cos(n)*t.length,o=s+Math.sin(n)*t.length,l=a-i,u=o-s,h=Math.max(0,Math.min(1,((e.x-i)*l+(e.y-s)*u)/(l*l+u*u)));return Math.hypot(e.x-(i+l*h),e.y-(s+u*h))<t.thickness*.5+Ni+8}getRestitutionInfo(){return Ve.Composite.allBodies(this.world).map(e=>({label:e.label,restitution:e.restitution}))}dispose(){Ve.Events.off(this.engine,"collisionStart"),Ve.World.clear(this.world,!1),Ve.Engine.clear(this.engine)}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oo="187",Nh=0,Jo=1,Uh=2,rr=1,Fh=2,os=3,ai=0,Yt=1,nn=2,Fi=0,hs=1,ur=2,Ko=3,$o=4,Oh=5,Ui=100,Bh=101,zh=102,Hh=103,Vh=104,Gh=200,kh=201,Wh=202,Xh=203,nc=204,ic=205,qh=206,Yh=207,Zh=208,Jh=209,Kh=210,$h=211,Qh=212,jh=213,eu=214,pa=0,ma=1,ga=2,ds=3,va=4,xa=5,_a=6,ya=7,lo=0,tu=1,nu=2,Dn=0,sc=1,rc=2,ac=3,Ar=4,oc=5,lc=6,cc=7,hc=300,zi=301,ps=302,Nr=303,Ur=304,Sa=1e3,Ln=1001,Ma=1002,Nt=1003,iu=1004,Cs=1005,Jt=1006,Fr=1007,Yn=1008,sn=1009,uc=1010,fc=1011,ms=1012,co=1013,Sn=1014,fn=1015,Mn=1016,ho=1017,uo=1018,Hi=1020,dc=35902,pc=35899,mc=1021,gc=1022,_n=1023,Jn=1026,Zn=1027,fo=1028,po=1029,oi=1030,mo=1031,go=1033,ar=33776,or=33777,lr=33778,cr=33779,Ta=35840,Ea=35841,Aa=35842,wa=35843,ba=36196,Ra=37492,Ca=37496,Pa=37488,La=37489,fr=37490,Ia=37491,Da=37808,Na=37809,Ua=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,Ha=37815,Va=37816,Ga=37817,ka=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,Ka=36283,$a=36284,dr=36285,Qa=36286,su=3200,pr=0,ru=1,qn="",Ht="srgb",mr="srgb-linear",gr="linear",dt="srgb",Or=7680,au=519,ou=512,lu=513,cu=514,vc=515,hu=516,uu=517,xc=518,_c=519,yc=35044,Qo="300 es",dn=2e3,gs=2001;function fu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function du(){const r=vr("canvas");return r.style.display="block",r}const jo={};function xr(...r){const e="THREE."+r.shift();console.log(e,...r)}function Sc(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ke(...r){r=Sc(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function lt(...r){r=Sc(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Oi(...r){const e=r.join(" ");e in jo||(jo[e]=!0,ke(...r))}function pu(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const mu={[pa]:pa,[ga]:_a,[va]:va,[ds]:xa,[ma]:ma,[_a]:ga,[ya]:ya,[xa]:ds};class hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Br=Math.PI/180,ja=180/Math.PI;function Kn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[r&255]+Bt[r>>8&255]+Bt[r>>16&255]+Bt[r>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function tt(r,e,t){return Math.max(e,Math.min(t,r))}function gu(r,e){return(r%e+e)%e}function zr(r,e,t){return(1-t)*r+t*e}function vu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function wr(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mc(r,e){if(e.constructor===Float32Array)return r;const t=wr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Tc(r,e){if(e.constructor===Float32Array)return r;const t=wr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const Co=class Co{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Co.prototype.isVector2=!0;let ae=Co;class qi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],u=n[i+1],h=n[i+2],p=n[i+3],f=s[a+0],c=s[a+1],d=s[a+2],g=s[a+3];if(p!==g||l!==f||u!==c||h!==d){let m=l*f+u*c+h*d+p*g;m<0&&(f=-f,c=-c,d=-d,g=-g,m=-m);let v=1-o;if(m<.9995){const S=Math.acos(m),E=Math.sin(S);v=Math.sin(v*S)/E,o=Math.sin(o*S)/E,l=l*v+f*o,u=u*v+c*o,h=h*v+d*o,p=p*v+g*o}else{l=l*v+f*o,u=u*v+c*o,h=h*v+d*o,p=p*v+g*o;const S=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=S,u*=S,h*=S,p*=S}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],u=n[i+2],h=n[i+3],p=s[a],f=s[a+1],c=s[a+2],d=s[a+3];return e[t]=o*d+h*p+l*c-u*f,e[t+1]=l*d+h*f+u*p-o*c,e[t+2]=u*d+h*c+o*f-l*p,e[t+3]=h*d-o*p-l*f-u*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(i/2),p=o(s/2),f=l(n/2),c=l(i/2),d=l(s/2);switch(a){case"XYZ":this._x=f*h*p+u*c*d,this._y=u*c*p-f*h*d,this._z=u*h*d+f*c*p,this._w=u*h*p-f*c*d;break;case"YXZ":this._x=f*h*p+u*c*d,this._y=u*c*p-f*h*d,this._z=u*h*d-f*c*p,this._w=u*h*p+f*c*d;break;case"ZXY":this._x=f*h*p-u*c*d,this._y=u*c*p+f*h*d,this._z=u*h*d+f*c*p,this._w=u*h*p-f*c*d;break;case"ZYX":this._x=f*h*p-u*c*d,this._y=u*c*p+f*h*d,this._z=u*h*d-f*c*p,this._w=u*h*p+f*c*d;break;case"YZX":this._x=f*h*p+u*c*d,this._y=u*c*p+f*h*d,this._z=u*h*d-f*c*p,this._w=u*h*p-f*c*d;break;case"XZY":this._x=f*h*p-u*c*d,this._y=u*c*p-f*h*d,this._z=u*h*d+f*c*p,this._w=u*h*p+f*c*d;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],p=t[10],f=n+o+p;if(f>0){const c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(h-l)*c,this._y=(s-u)*c,this._z=(a-i)*c}else if(n>o&&n>p){const c=2*Math.sqrt(1+n-o-p);this._w=(h-l)/c,this._x=.25*c,this._y=(i+a)/c,this._z=(s+u)/c}else if(o>p){const c=2*Math.sqrt(1+o-n-p);this._w=(s-u)/c,this._x=(i+a)/c,this._y=.25*c,this._z=(l+h)/c}else{const c=2*Math.sqrt(1+p-n-o);this._w=(a-i)/c,this._x=(s+u)/c,this._y=(l+h)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+i*u-s*l,this._y=i*h+a*l+s*o-n*u,this._z=s*h+a*u+n*l-i*o,this._w=a*h-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Po=class Po{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(el.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(el.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*i-o*n),h=2*(o*t-s*i),p=2*(s*n-a*t);return this.x=t+l*u+a*p-o*h,this.y=n+l*h+o*u-s*p,this.z=i+l*p+s*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hr.copy(this).projectOnVector(e),this.sub(Hr)}reflect(e){return this.sub(Hr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Po.prototype.isVector3=!0;let O=Po;const Hr=new O,el=new qi,Lo=class Lo{constructor(e,t,n,i,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,u)}set(e,t,n,i,s,a,o,l,u){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],p=n[7],f=n[2],c=n[5],d=n[8],g=i[0],m=i[3],v=i[6],S=i[1],E=i[4],M=i[7],_=i[2],T=i[5],x=i[8];return s[0]=a*g+o*S+l*_,s[3]=a*m+o*E+l*T,s[6]=a*v+o*M+l*x,s[1]=u*g+h*S+p*_,s[4]=u*m+h*E+p*T,s[7]=u*v+h*M+p*x,s[2]=f*g+c*S+d*_,s[5]=f*m+c*E+d*T,s[8]=f*v+c*M+d*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*s*h+n*o*l+i*s*u-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=h*a-o*u,f=o*l-h*s,c=u*s-a*l,d=t*p+n*f+i*c;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/d;return e[0]=p*g,e[1]=(i*u-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=f*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=c*g,e[7]=(n*l-u*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-i*u,i*l,-i*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vr.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vr.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lo.prototype.isMatrix3=!0;let Xe=Lo;const Vr=new Xe,tl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nl=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xu(){const r={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[mr]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:tl,fromXYZ:nl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:tl,fromXYZ:nl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),r}const at=xu();function Nn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Bi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let di;class _u{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{di===void 0&&(di=vr("canvas")),di.width=e.width,di.height=e.height;const i=di.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Nn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yu=0;class vo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Gr(i[a].image)):s.push(Gr(i[a]))}else s=Gr(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Gr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_u.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let Su=0;const kr=new O;class Vt extends hi{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Ln,i=Ln,s=Jt,a=Yn,o=_n,l=sn,u=Vt.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Kn(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kr).x}get height(){return this.source.getSize(kr).y}get depth(){return this.source.getSize(kr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sa:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sa:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=hc;Vt.DEFAULT_ANISOTROPY=1;const Io=class Io{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,u=l[0],h=l[4],p=l[8],f=l[1],c=l[5],d=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-g)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+g)<.1&&Math.abs(d+m)<.1&&Math.abs(u+c+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,M=(c+1)/2,_=(v+1)/2,T=(h+f)/4,x=(p+g)/4,y=(d+m)/4;return E>M&&E>_?E<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(E),i=T/n,s=x/n):M>_?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=T/i,s=y/i):_<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(_),n=x/s,i=y/s),this.set(n,i,s,t),this}let S=Math.sqrt((m-d)*(m-d)+(p-g)*(p-g)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-d)/S,this.y=(p-g)/S,this.z=(f-h)/S,this.w=Math.acos((u+c+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Io.prototype.isVector4=!0;let Mt=Io;class Mu extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Vt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new vo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends Mu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ec extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tu extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Tr=class Tr{constructor(e,t,n,i,s,a,o,l,u,h,p,f,c,d,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,u,h,p,f,c,d,g,m)}set(e,t,n,i,s,a,o,l,u,h,p,f,c,d,g,m){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=u,v[6]=h,v[10]=p,v[14]=f,v[3]=c,v[7]=d,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/pi.setFromMatrixColumn(e,0).length(),s=1/pi.setFromMatrixColumn(e,1).length(),a=1/pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const f=a*h,c=a*p,d=o*h,g=o*p;t[0]=l*h,t[4]=-l*p,t[8]=u,t[1]=c+d*u,t[5]=f-g*u,t[9]=-o*l,t[2]=g-f*u,t[6]=d+c*u,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,c=l*p,d=u*h,g=u*p;t[0]=f+g*o,t[4]=d*o-c,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=c*o-d,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,c=l*p,d=u*h,g=u*p;t[0]=f-g*o,t[4]=-a*p,t[8]=d+c*o,t[1]=c+d*o,t[5]=a*h,t[9]=g-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,c=a*p,d=o*h,g=o*p;t[0]=l*h,t[4]=d*u-c,t[8]=f*u+g,t[1]=l*p,t[5]=g*u+f,t[9]=c*u-d,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,c=a*u,d=o*l,g=o*u;t[0]=l*h,t[4]=g-f*p,t[8]=d*p+c,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=c*p+d,t[10]=f-g*p}else if(e.order==="XZY"){const f=a*l,c=a*u,d=o*l,g=o*u;t[0]=l*h,t[4]=-p,t[8]=u*h,t[1]=f*p+g,t[5]=a*h,t[9]=c*p-d,t[2]=d*p-c,t[6]=o*h,t[10]=g*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eu,e,Au)}lookAt(e,t,n){const i=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Bn.crossVectors(n,Kt),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Bn.crossVectors(n,Kt)),Bn.normalize(),Ps.crossVectors(Kt,Bn),i[0]=Bn.x,i[4]=Ps.x,i[8]=Kt.x,i[1]=Bn.y,i[5]=Ps.y,i[9]=Kt.y,i[2]=Bn.z,i[6]=Ps.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],p=n[5],f=n[9],c=n[13],d=n[2],g=n[6],m=n[10],v=n[14],S=n[3],E=n[7],M=n[11],_=n[15],T=i[0],x=i[4],y=i[8],w=i[12],A=i[1],b=i[5],C=i[9],D=i[13],L=i[2],N=i[6],H=i[10],U=i[14],X=i[3],V=i[7],Y=i[11],J=i[15];return s[0]=a*T+o*A+l*L+u*X,s[4]=a*x+o*b+l*N+u*V,s[8]=a*y+o*C+l*H+u*Y,s[12]=a*w+o*D+l*U+u*J,s[1]=h*T+p*A+f*L+c*X,s[5]=h*x+p*b+f*N+c*V,s[9]=h*y+p*C+f*H+c*Y,s[13]=h*w+p*D+f*U+c*J,s[2]=d*T+g*A+m*L+v*X,s[6]=d*x+g*b+m*N+v*V,s[10]=d*y+g*C+m*H+v*Y,s[14]=d*w+g*D+m*U+v*J,s[3]=S*T+E*A+M*L+_*X,s[7]=S*x+E*b+M*N+_*V,s[11]=S*y+E*C+M*H+_*Y,s[15]=S*w+E*D+M*U+_*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],p=e[6],f=e[10],c=e[14],d=e[3],g=e[7],m=e[11],v=e[15],S=l*c-u*f,E=o*c-u*p,M=o*f-l*p,_=a*c-u*h,T=a*f-l*h,x=a*p-o*h;return t*(g*S-m*E+v*M)-n*(d*S-m*_+v*T)+i*(d*E-g*_+v*x)-s*(d*M-g*T+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],h=e[10];return t*(a*h-o*u)-n*(s*h-o*l)+i*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=e[9],f=e[10],c=e[11],d=e[12],g=e[13],m=e[14],v=e[15],S=t*o-n*a,E=t*l-i*a,M=t*u-s*a,_=n*l-i*o,T=n*u-s*o,x=i*u-s*l,y=h*g-p*d,w=h*m-f*d,A=h*v-c*d,b=p*m-f*g,C=p*v-c*g,D=f*v-c*m,L=S*D-E*C+M*b+_*A-T*w+x*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/L;return e[0]=(o*D-l*C+u*b)*N,e[1]=(i*C-n*D-s*b)*N,e[2]=(g*x-m*T+v*_)*N,e[3]=(f*T-p*x-c*_)*N,e[4]=(l*A-a*D-u*w)*N,e[5]=(t*D-i*A+s*w)*N,e[6]=(m*M-d*x-v*E)*N,e[7]=(h*x-f*M+c*E)*N,e[8]=(a*C-o*A+u*y)*N,e[9]=(n*A-t*C-s*y)*N,e[10]=(d*T-g*M+v*S)*N,e[11]=(p*M-h*T-c*S)*N,e[12]=(o*w-a*b-l*y)*N,e[13]=(t*b-n*w+i*y)*N,e[14]=(g*E-d*_-m*S)*N,e[15]=(h*_-p*E+f*S)*N,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,u=s*a,h=s*o;return this.set(u*a+n,u*o-i*l,u*l+i*o,0,u*o+i*l,h*o+n,h*l-i*a,0,u*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,h=a+a,p=o+o,f=s*u,c=s*h,d=s*p,g=a*h,m=a*p,v=o*p,S=l*u,E=l*h,M=l*p,_=n.x,T=n.y,x=n.z;return i[0]=(1-(g+v))*_,i[1]=(c+M)*_,i[2]=(d-E)*_,i[3]=0,i[4]=(c-M)*T,i[5]=(1-(f+v))*T,i[6]=(m+S)*T,i[7]=0,i[8]=(d+E)*x,i[9]=(m-S)*x,i[10]=(1-(f+g))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=pi.set(i[0],i[1],i[2]).length();const o=pi.set(i[4],i[5],i[6]).length(),l=pi.set(i[8],i[9],i[10]).length();s<0&&(a=-a),cn.copy(this);const u=1/a,h=1/o,p=1/l;return cn.elements[0]*=u,cn.elements[1]*=u,cn.elements[2]*=u,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=p,cn.elements[9]*=p,cn.elements[10]*=p,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=dn,l=!1){const u=this.elements,h=2*s/(t-e),p=2*s/(n-i),f=(t+e)/(t-e),c=(n+i)/(n-i);let d,g;if(l)d=s/(a-s),g=a*s/(a-s);else if(o===dn)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===gs)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=c,u[13]=0,u[2]=0,u[6]=0,u[10]=d,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=dn,l=!1){const u=this.elements,h=2/(t-e),p=2/(n-i),f=-(t+e)/(t-e),c=-(n+i)/(n-i);let d,g;if(l)d=1/(a-s),g=a/(a-s);else if(o===dn)d=-2/(a-s),g=-(a+s)/(a-s);else if(o===gs)d=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=c,u[2]=0,u[6]=0,u[10]=d,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tr.prototype.isMatrix4=!0;let pt=Tr;const pi=new O,cn=new pt,Eu=new O(0,0,0),Au=new O(1,1,1),Bn=new O,Ps=new O,Kt=new O,il=new pt,sl=new qi;class Un{constructor(e=0,t=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],u=i[5],h=i[9],p=i[2],f=i[6],c=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,c),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,c),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,c),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return il.makeRotationFromQuaternion(e),this.setFromRotationMatrix(il,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sl.setFromEuler(this),this.setFromQuaternion(sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wu=0;const rl=new O,mi=new qi,An=new pt,Ls=new O,Ki=new O,bu=new O,Ru=new qi,al=new O(1,0,0),ol=new O(0,1,0),ll=new O(0,0,1),cl={type:"added"},Cu={type:"removed"},gi={type:"childadded",child:null},Wr={type:"childremoved",child:null};class bt extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new O,t=new Un,n=new qi,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new Xe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(al,e)}rotateY(e){return this.rotateOnAxis(ol,e)}rotateZ(e){return this.rotateOnAxis(ll,e)}translateOnAxis(e,t){return rl.copy(e).applyQuaternion(this.quaternion),this.position.add(rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(al,e)}translateY(e){return this.translateOnAxis(ol,e)}translateZ(e){return this.translateOnAxis(ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ls.copy(e):Ls.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ki,Ls,this.up):An.lookAt(Ls,Ki,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),mi.setFromRotationMatrix(An),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cl),gi.child=e,this.dispatchEvent(gi),gi.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cu),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cl),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,e,bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,Ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),c=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),c.length>0&&(n.animations=c),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){const l=[];for(const u in o){const h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new O(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xn extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pu={type:"move"};class Xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),v=this._getHandJoint(u,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}const h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=h.position.distanceTo(p.position),c=.02,d=.005;u.inputState.pinching&&f>c+d?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=c-d&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function qr(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=gu(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=qr(a,s,e+1/3),this.g=qr(a,s,e),this.b=qr(a,s,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return at.workingToColorSpace(zt.copy(this),e),Math.round(tt(zt.r*255,0,255))*65536+Math.round(tt(zt.g*255,0,255))*256+Math.round(tt(zt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(zt.copy(this),t);const n=zt.r,i=zt.g,s=zt.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,u;const h=(o+a)/2;if(o===a)l=0,u=0;else{const p=a-o;switch(u=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Ht){at.workingToColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,i=zt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Is);const n=zr(zn.h,Is.h,t),i=zr(zn.s,Is.s,t),s=zr(zn.l,Is.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new We;We.NAMES=wc;class br{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new br(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xo extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const hn=new O,wn=new O,Yr=new O,bn=new O,vi=new O,xi=new O,hl=new O,Zr=new O,Jr=new O,Kr=new O,$r=new Mt,Qr=new Mt,jr=new Mt;class an{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){hn.subVectors(i,t),wn.subVectors(n,t),Yr.subVectors(e,t);const a=hn.dot(hn),o=hn.dot(wn),l=hn.dot(Yr),u=wn.dot(wn),h=wn.dot(Yr),p=a*u-o*o;if(p===0)return s.set(0,0,0),null;const f=1/p,c=(u*l-o*h)*f,d=(a*h-o*l)*f;return s.set(1-c-d,d,c)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return $r.setScalar(0),Qr.setScalar(0),jr.setScalar(0),$r.fromBufferAttribute(e,t),Qr.fromBufferAttribute(e,n),jr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector($r,s.x),a.addScaledVector(Qr,s.y),a.addScaledVector(jr,s.z),a}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),wn.subVectors(e,t),hn.cross(wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),hn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return an.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;vi.subVectors(i,n),xi.subVectors(s,n),Zr.subVectors(e,n);const l=vi.dot(Zr),u=xi.dot(Zr);if(l<=0&&u<=0)return t.copy(n);Jr.subVectors(e,i);const h=vi.dot(Jr),p=xi.dot(Jr);if(h>=0&&p<=h)return t.copy(i);const f=l*p-h*u;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(vi,a);Kr.subVectors(e,s);const c=vi.dot(Kr),d=xi.dot(Kr);if(d>=0&&c<=d)return t.copy(s);const g=c*u-l*d;if(g<=0&&u>=0&&d<=0)return o=u/(u-d),t.copy(n).addScaledVector(xi,o);const m=h*d-c*p;if(m<=0&&p-h>=0&&c-d>=0)return hl.subVectors(s,i),o=(p-h)/(p-h+(c-d)),t.copy(i).addScaledVector(hl,o);const v=1/(m+g+f);return a=g*v,o=f*v,t.copy(n).addScaledVector(vi,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ui{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(s,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ds.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(e.matrixWorld),this.union(Ds)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),Ns.subVectors(this.max,$i),_i.subVectors(e.a,$i),yi.subVectors(e.b,$i),Si.subVectors(e.c,$i),Hn.subVectors(yi,_i),Vn.subVectors(Si,yi),ei.subVectors(_i,Si);let t=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-ei.z,ei.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,ei.z,0,-ei.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-ei.y,ei.x,0];return!ea(t,_i,yi,Si,Ns)||(t=[1,0,0,0,1,0,0,0,1],!ea(t,_i,yi,Si,Ns))?!1:(Us.crossVectors(Hn,Vn),t=[Us.x,Us.y,Us.z],ea(t,_i,yi,Si,Ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Rn=[new O,new O,new O,new O,new O,new O,new O,new O],un=new O,Ds=new ui,_i=new O,yi=new O,Si=new O,Hn=new O,Vn=new O,ei=new O,$i=new O,Ns=new O,Us=new O,ti=new O;function ea(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ti.fromArray(r,s);const o=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),l=e.dot(ti),u=t.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}const wt=new O,Fs=new ae;let Lu=0;class pn extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?wr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fs.fromBufferAttribute(this,t),Fs.applyMatrix3(e),this.setXY(t,Fs.x,Fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tc(e,this.array)}}class bc extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rc extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Iu=new ui,Qi=new O,ta=new O;class Ms{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Iu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);const t=Qi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(ta)),this.expandByPoint(Qi.copy(e.center).sub(ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Du=0;const rn=new pt,na=new bt,Mi=new O,$t=new ui,ji=new ui,It=new O;class Ut extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fu(e)?Rc:bc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return na.lookAt(e),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ji.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors($t.min,ji.min),$t.expandByPoint(It),It.addVectors($t.max,ji.max),$t.expandByPoint(It)):($t.expandByPoint(ji.min),$t.expandByPoint(ji.max))}$t.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(It));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)It.fromBufferAttribute(o,u),l&&(Mi.fromBufferAttribute(e,u),It.add(Mi)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new O,l[w]=new O;const h=new O,p=new O,f=new O,c=new ae,d=new ae,g=new ae,m=new O,v=new O;function S(w,A,b){u[w]=u[A]=u[b]=1,h.fromBufferAttribute(n,w),p.fromBufferAttribute(n,A),f.fromBufferAttribute(n,b),c.fromBufferAttribute(s,w),d.fromBufferAttribute(s,A),g.fromBufferAttribute(s,b),p.sub(h),f.sub(h),d.sub(c),g.sub(c);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(m.copy(p).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(C),v.copy(f).multiplyScalar(d.x).addScaledVector(p,-g.x).multiplyScalar(C),o[w].add(m),o[A].add(m),o[b].add(m),l[w].add(v),l[A].add(v),l[b].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let w=0,A=E.length;w<A;++w){const b=E[w],C=b.start,D=b.count;for(let L=C,N=C+D;L<N;L+=3)S(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new O,_=new O,T=new O,x=new O;function y(w){T.fromBufferAttribute(i,w),x.copy(T);const A=o[w];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),_.crossVectors(x,A);const C=_.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,C)}for(let w=0,A=n.count;w<A;++w)u[w]&&y(w);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,c=n.count;f<c;f++)n.setXYZ(f,0,0,0);const i=new O,s=new O,a=new O,o=new O,l=new O,u=new O,h=new O,p=new O;if(e)for(let f=0,c=e.count;f<c;f+=3){const d=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,d),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),p.subVectors(i,s),h.cross(p),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),u.fromBufferAttribute(n,m),o.add(h),l.add(h),u.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,c=t.count;f<c;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),p.subVectors(i,s),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){const u=o.array,h=o.itemSize,p=o.normalized,f=new u.constructor(l.length*h);let c=0,d=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?c=l[g]*o.data.stride+o.offset:c=l[g]*h;for(let v=0;v<h;v++)f[d++]=u[c++]}return new pn(f,h,p)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],u=e(l,n);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let h=0,p=u.length;h<p;h++){const f=u[h],c=e(f,n);l.push(c)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const u=n[l];e.data.attributes[l]=u.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let p=0,f=u.length;p<f;p++){const c=u[p];h.push(c.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const u in i){const h=i[u];this.setAttribute(u,h.clone(t))}const s=e.morphAttributes;for(const u in s){const h=[],p=s[u];for(let f=0,c=p.length;f<c;f++)h.push(p[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,h=a.length;u<h;u++){const p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ul(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ul(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function ul(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Kn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const Wt=new O;class _r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?wr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tc(e,this.data.array)}}const ia=new O,Uu=new O,Fu=new Xe;class Xn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ia.subVectors(n,t).cross(Uu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(ia),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Fu.getNormalMatrix(e),i=this.coplanarPoint(ia).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ou=0;class fi extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=hs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Cc extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ti;const es=new O,Ei=new O,Ai=new O,wi=new ae,ts=new ae,Pc=new pt,Os=new O,ns=new O,Bs=new O,fl=new ae,sa=new ae,dl=new ae;class Bu extends bt{constructor(e=new Cc){if(super(),this.isSprite=!0,this.type="Sprite",Ti===void 0){Ti=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nu(t,5);Ti.setIndex([0,1,2,0,2,3]),Ti.setAttribute("position",new _r(n,3,0,!1)),Ti.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=Ti,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ei.setFromMatrixScale(this.matrixWorld),Pc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ai.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-Ai.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;zs(Os.set(-.5,-.5,0),Ai,a,Ei,i,s),zs(ns.set(.5,-.5,0),Ai,a,Ei,i,s),zs(Bs.set(.5,.5,0),Ai,a,Ei,i,s),fl.set(0,0),sa.set(1,0),dl.set(1,1);let o=e.ray.intersectTriangle(Os,ns,Bs,!1,es);if(o===null&&(zs(ns.set(-.5,.5,0),Ai,a,Ei,i,s),sa.set(0,1),o=e.ray.intersectTriangle(Os,Bs,ns,!1,es),o===null))return;const l=e.ray.origin.distanceTo(es);l<e.near||l>e.far||t.push({distance:l,point:es.clone(),uv:an.getInterpolation(es,Os,ns,Bs,fl,sa,dl,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function zs(r,e,t,n,i,s){wi.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ts.x=s*wi.x-i*wi.y,ts.y=i*wi.x+s*wi.y):ts.copy(wi),r.copy(e),r.x+=ts.x,r.y+=ts.y,r.applyMatrix4(Pc)}const Cn=new O,ra=new O,Hs=new O,Vs=new O;class zu{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ra.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub(ra);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Hs),o=Vs.dot(this.direction),l=-Vs.dot(Hs),u=Vs.lengthSq(),h=Math.abs(1-a*a);let p,f,c,d;if(h>0)if(p=a*l-o,f=a*o-l,d=s*h,p>=0)if(f>=-d)if(f<=d){const g=1/h;p*=g,f*=g,c=p*(p+a*f+2*o)+f*(a*p+f+2*l)+u}else f=s,p=Math.max(0,-(a*f+o)),c=-p*p+f*(f+2*l)+u;else f=-s,p=Math.max(0,-(a*f+o)),c=-p*p+f*(f+2*l)+u;else f<=-d?(p=Math.max(0,-(-a*s+o)),f=p>0?-s:Math.min(Math.max(-s,-l),s),c=-p*p+f*(f+2*l)+u):f<=d?(p=0,f=Math.min(Math.max(-s,-l),s),c=f*(f+2*l)+u):(p=Math.max(0,-(a*s+o)),f=p>0?s:Math.min(Math.max(-s,-l),s),c=-p*p+f*(f+2*l)+u);else f=a>0?-s:s,p=Math.max(0,-(a*f+o)),c=-p*p+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(ra).addScaledVector(Hs,f),c}intersectSphere(e,t){if(e.radius<0)return null;Cn.subVectors(e.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,i=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,i=(e.min.x-f.x)*u),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,i,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,p=e.x-a.x,f=e.y-a.y,c=e.z-a.z,d=t.x-a.x,g=t.y-a.y,m=t.z-a.z,v=n.x-a.x,S=n.y-a.y,E=n.z-a.z,M=Math.abs(l),_=Math.abs(u),T=Math.abs(h);let x,y,w,A,b,C,D,L,N,H,U,X;if(M>=_&&M>=T?(w=l,C=p,N=d,X=v,l>=0?(x=u,y=h,A=f,b=c,D=g,L=m,H=S,U=E):(x=h,y=u,A=c,b=f,D=m,L=g,H=E,U=S)):_>=T?(w=u,C=f,N=g,X=S,u>=0?(x=h,y=l,A=c,b=p,D=m,L=d,H=E,U=v):(x=l,y=h,A=p,b=c,D=d,L=m,H=v,U=E)):(w=h,C=c,N=m,X=E,h>=0?(x=l,y=u,A=p,b=f,D=d,L=g,H=v,U=S):(x=u,y=l,A=f,b=p,D=g,L=d,H=S,U=v)),w===0)return null;const V=x/w,Y=y/w,J=1/w,ce=A-V*C,we=b-Y*C,Z=D-V*N,le=L-Y*N,ie=H-V*X,Re=U-Y*X,re=ie*le-Re*Z,Ue=ce*Re-we*ie,nt=Z*we-le*ce;if(i){if(re<0||Ue<0||nt<0)return null}else if((re<0||Ue<0||nt<0)&&(re>0||Ue>0||nt>0))return null;const Ie=re+Ue+nt;if(Ie===0)return null;const Be=J*(re*C+Ue*N+nt*X);return(Ie>0?Be<0:Be>0)?null:this.at(Be/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kn extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pl=new pt,ni=new zu,Gs=new Ms,ml=new O,ks=new O,Ws=new O,Xs=new O,aa=new O,qs=new O,gl=new O,Ys=new O;class Me extends bt{constructor(e=new Ut,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){qs.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const h=o[l],p=s[l];h!==0&&(aa.fromBufferAttribute(p,e),a?qs.addScaledVector(aa,h):qs.addScaledVector(aa.sub(t),h))}t.add(qs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(s),ni.copy(e.ray).recast(e.near),!(Gs.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Gs,ml)===null||ni.origin.distanceToSquared(ml)>(e.far-e.near)**2))&&(pl.copy(s).invert(),ni.copy(e.ray).applyMatrix4(pl),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,f=s.groups,c=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,g=f.length;d<g;d++){const m=f[d],v=a[m.materialIndex],S=Math.max(m.start,c.start),E=Math.min(o.count,Math.min(m.start+m.count,c.start+c.count));for(let M=S,_=E;M<_;M+=3){const T=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);i=Zs(this,v,e,n,u,h,p,T,x,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const d=Math.max(0,c.start),g=Math.min(o.count,c.start+c.count);for(let m=d,v=g;m<v;m+=3){const S=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);i=Zs(this,a,e,n,u,h,p,S,E,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,g=f.length;d<g;d++){const m=f[d],v=a[m.materialIndex],S=Math.max(m.start,c.start),E=Math.min(l.count,Math.min(m.start+m.count,c.start+c.count));for(let M=S,_=E;M<_;M+=3){const T=M,x=M+1,y=M+2;i=Zs(this,v,e,n,u,h,p,T,x,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const d=Math.max(0,c.start),g=Math.min(l.count,c.start+c.count);for(let m=d,v=g;m<v;m+=3){const S=m,E=m+1,M=m+2;i=Zs(this,a,e,n,u,h,p,S,E,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Hu(r,e,t,n,i,s,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===ai,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(r.matrixWorld);const u=t.ray.origin.distanceTo(Ys);return u<t.near||u>t.far?null:{distance:u,point:Ys.clone(),object:r}}function Zs(r,e,t,n,i,s,a,o,l,u){r.getVertexPosition(o,ks),r.getVertexPosition(l,Ws),r.getVertexPosition(u,Xs);const h=Hu(r,e,t,n,ks,Ws,Xs,gl);if(h){const p=new O;an.getBarycoord(gl,ks,Ws,Xs,p),i&&(h.uv=an.getInterpolatedAttribute(i,o,l,u,p,new ae)),s&&(h.uv1=an.getInterpolatedAttribute(s,o,l,u,p,new ae)),a&&(h.normal=an.getInterpolatedAttribute(a,o,l,u,p,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new O,materialIndex:0};an.getNormal(ks,Ws,Xs,f.normal),h.face=f,h.barycoord=p}return h}class Lc extends Vt{constructor(e=null,t=1,n=1,i,s,a,o,l,u=Nt,h=Nt,p,f){super(null,a,o,l,u,h,i,s,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vl extends pn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bi=new pt,xl=new pt,Js=[],_l=new ui,Vu=new pt,is=new Me,ss=new Ms;class Gu extends Me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),_l.copy(e.boundingBox).applyMatrix4(bi),this.boundingBox.union(_l)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),ss.copy(e.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),e.ray.intersectsSphere(ss)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,bi),xl.multiplyMatrices(n,bi),is.matrixWorld=xl,is.raycast(e,Js);for(let a=0,o=Js.length;a<o;a++){const l=Js[a];l.instanceId=s,l.object=this,t.push(l)}Js.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(i*this.count),i,this.count,fo,fn));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ii=new Ms,ku=new ae(.5,.5),Ks=new O;class vs{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,s=new Xn,a=new Xn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],h=s[4],p=s[5],f=s[6],c=s[7],d=s[8],g=s[9],m=s[10],v=s[11],S=s[12],E=s[13],M=s[14],_=s[15];if(i[0].setComponents(u-a,c-h,v-d,_-S).normalize(),i[1].setComponents(u+a,c+h,v+d,_+S).normalize(),i[2].setComponents(u+o,c+p,v+g,_+E).normalize(),i[3].setComponents(u-o,c-p,v-g,_-E).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(u-l,c-f,v-m,_-M).normalize();else if(i[4].setComponents(u-l,c-f,v-m,_-M).normalize(),t===dn)i[5].setComponents(u+l,c+f,v+m,_+M).normalize();else if(t===gs)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){ii.center.set(0,0,0);const t=ku.distanceTo(e.center);return ii.radius=.7071067811865476+t,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ks.x=i.normal.x>0?e.max.x:e.min.x,Ks.y=i.normal.y>0?e.max.y:e.min.y,Ks.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yl=new pt;class _o{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const s=t[i];yl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new vs),n[i].setFromProjectionMatrix(yl,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new vs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new _o().copy(this)}}class Ic extends Vt{constructor(e=[],t=zi,n,i,s,a,o,l,u,h){super(e,t,n,i,s,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yr extends Vt{constructor(e,t,n,i,s,a,o,l,u){super(e,t,n,i,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vi extends Vt{constructor(e,t,n=Sn,i,s,a,o=Nt,l=Nt,u,h=Jn,p=1){if(h!==Jn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:p};super(f,i,s,a,o,l,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Dc extends Vi{constructor(e,t=Sn,n=zi,i,s,a=Nt,o=Nt,l,u=Jn){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Nc extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _t extends Ut{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],h=[],p=[];let f=0,c=0;d("z","y","x",-1,-1,n,t,e,a,s,0),d("z","y","x",1,-1,n,t,-e,a,s,1),d("x","z","y",1,1,e,n,t,i,a,2),d("x","z","y",1,-1,e,n,-t,i,a,3),d("x","y","z",1,-1,e,t,n,i,s,4),d("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(p,2));function d(g,m,v,S,E,M,_,T,x,y,w){const A=M/x,b=_/y,C=M/2,D=_/2,L=T/2,N=x+1,H=y+1;let U=0,X=0;const V=new O;for(let Y=0;Y<H;Y++){const J=Y*b-D;for(let ce=0;ce<N;ce++){const we=ce*A-C;V[g]=we*S,V[m]=J*E,V[v]=L,u.push(V.x,V.y,V.z),V[g]=0,V[m]=0,V[v]=T>0?1:-1,h.push(V.x,V.y,V.z),p.push(ce/x),p.push(1-Y/y),U+=1}}for(let Y=0;Y<y;Y++)for(let J=0;J<x;J++){const ce=f+J+N*Y,we=f+J+N*(Y+1),Z=f+(J+1)+N*(Y+1),le=f+(J+1)+N*Y;l.push(ce,we,le),l.push(we,Z,le),X+=6}o.addGroup(c,X,w),c+=X,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Qt extends Ut{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;i=Math.floor(i),s=Math.floor(s);const h=[],p=[],f=[],c=[];let d=0;const g=[],m=n/2;let v=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(c,2));function S(){const M=new O,_=new O;let T=0;const x=(t-e)/n;for(let y=0;y<=s;y++){const w=[],A=y/s,b=A*(t-e)+e;for(let C=0;C<=i;C++){const D=C/i,L=D*l+o,N=Math.sin(L),H=Math.cos(L);_.x=b*N,_.y=-A*n+m,_.z=b*H,p.push(_.x,_.y,_.z),M.set(N,x,H).normalize(),f.push(M.x,M.y,M.z),c.push(D,1-A),w.push(d++)}g.push(w)}for(let y=0;y<i;y++)for(let w=0;w<s;w++){const A=g[w][y],b=g[w+1][y],C=g[w+1][y+1],D=g[w][y+1];(e>0||w!==0)&&(h.push(A,b,D),T+=3),(t>0||w!==s-1)&&(h.push(b,C,D),T+=3)}u.addGroup(v,T,0),v+=T}function E(M){const _=d,T=new ae,x=new O;let y=0;const w=M===!0?e:t,A=M===!0?1:-1;for(let C=1;C<=i;C++)p.push(0,m*A,0),f.push(0,A,0),c.push(.5,.5),d++;const b=d;for(let C=0;C<=i;C++){const L=C/i*l+o,N=Math.cos(L),H=Math.sin(L);x.x=w*H,x.y=m*A,x.z=w*N,p.push(x.x,x.y,x.z),f.push(0,A,0),T.x=N*.5+.5,T.y=H*.5*A+.5,c.push(T.x,T.y),d++}for(let C=0;C<i;C++){const D=_+C,L=b+C;M===!0?h.push(L,L+1,D):h.push(L+1,L,D),y+=3}u.addGroup(v,y,M===!0?1:2),v+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yo extends Ut{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),u(n),h(),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(s.slice(),3)),this.setAttribute("uv",new ct(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const E=new O,M=new O,_=new O;for(let T=0;T<t.length;T+=3)c(t[T+0],E),c(t[T+1],M),c(t[T+2],_),l(E,M,_,S)}function l(S,E,M,_){const T=_+1,x=[];for(let y=0;y<=T;y++){x[y]=[];const w=S.clone().lerp(M,y/T),A=E.clone().lerp(M,y/T),b=T-y;for(let C=0;C<=b;C++)C===0&&y===T?x[y][C]=w:x[y][C]=w.clone().lerp(A,C/b)}for(let y=0;y<T;y++)for(let w=0;w<2*(T-y)-1;w++){const A=Math.floor(w/2);w%2===0?(f(x[y][A+1]),f(x[y+1][A]),f(x[y][A])):(f(x[y][A+1]),f(x[y+1][A+1]),f(x[y+1][A]))}}function u(S){const E=new O;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(S),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function h(){const S=new O;for(let E=0;E<s.length;E+=3){S.x=s[E+0],S.y=s[E+1],S.z=s[E+2];const M=m(S)/2/Math.PI+.5,_=v(S)/Math.PI+.5;a.push(M,1-_)}d(),p()}function p(){for(let S=0;S<a.length;S+=6){const E=a[S+0],M=a[S+2],_=a[S+4],T=Math.max(E,M,_),x=Math.min(E,M,_);T>.9&&x<.1&&(E<.2&&(a[S+0]+=1),M<.2&&(a[S+2]+=1),_<.2&&(a[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function c(S,E){const M=S*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function d(){const S=new O,E=new O,M=new O,_=new O,T=new ae,x=new ae,y=new ae;for(let w=0,A=0;w<s.length;w+=9,A+=6){S.set(s[w+0],s[w+1],s[w+2]),E.set(s[w+3],s[w+4],s[w+5]),M.set(s[w+6],s[w+7],s[w+8]),T.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),_.copy(S).add(E).add(M).divideScalar(3);const b=m(_);g(T,A+0,S,b),g(x,A+2,E,b),g(y,A+4,M,b)}}function g(S,E,M,_){_<0&&S.x===1&&(a[E]=S.x-1),M.x===0&&M.z===0&&(a[E]=_/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function v(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.vertices,e.indices,e.radius,e.detail)}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,u;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),u=n[i]-a,u<0)o=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],f=n[i+1]-h,c=(a-h)/f;return(i+c)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new ae:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new O,i=[],s=[],a=[],o=new O,l=new pt;for(let c=0;c<=e;c++){const d=c/e;i[c]=this.getTangentAt(d,new O)}s[0]=new O,a[0]=new O;let u=Number.MAX_VALUE;const h=Math.abs(i[0].x),p=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=u&&(u=h,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),f<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let c=1;c<=e;c++){if(s[c]=s[c-1].clone(),a[c]=a[c-1].clone(),o.crossVectors(i[c-1],i[c]),o.length()>Number.EPSILON){o.normalize();const d=Math.acos(tt(i[c-1].dot(i[c]),-1,1));s[c].applyMatrix4(l.makeRotationAxis(o,d))}a[c].crossVectors(i[c],s[c])}if(t===!0){let c=Math.acos(tt(s[0].dot(s[e]),-1,1));c/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(c=-c);for(let d=1;d<=e;d++)s[d].applyMatrix4(l.makeRotationAxis(i[d],c*d)),a[d].crossVectors(i[d],s[d])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class So extends Tn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,c=u-this.aY;l=f*h-c*p+this.aX,u=f*p+c*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wu extends So{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Mo(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,u){i(a,o,u*(o-s),u*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,u,h,p){let f=(a-s)/u-(o-s)/(u+h)+(o-a)/h,c=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,c*=h,i(a,o,f,c)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const Sl=new O,Ml=new O,oa=new Mo,la=new Mo,ca=new Mo;class Wn extends Tn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,h;this.closed||o>0?u=i[(o-1)%s]:(Ml.subVectors(i[0],i[1]).add(i[0]),u=Ml);const p=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Sl.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Sl),this.curveType==="centripetal"||this.curveType==="chordal"){const c=this.curveType==="chordal"?.5:.25;let d=Math.pow(u.distanceToSquared(p),c),g=Math.pow(p.distanceToSquared(f),c),m=Math.pow(f.distanceToSquared(h),c);g<1e-4&&(g=1),d<1e-4&&(d=g),m<1e-4&&(m=g),oa.initNonuniformCatmullRom(u.x,p.x,f.x,h.x,d,g,m),la.initNonuniformCatmullRom(u.y,p.y,f.y,h.y,d,g,m),ca.initNonuniformCatmullRom(u.z,p.z,f.z,h.z,d,g,m)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(u.x,p.x,f.x,h.x,this.tension),la.initCatmullRom(u.y,p.y,f.y,h.y,this.tension),ca.initCatmullRom(u.z,p.z,f.z,h.z,this.tension));return n.set(oa.calc(l),la.calc(l),ca.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tl(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function Xu(r,e){const t=1-r;return t*t*e}function qu(r,e){return 2*(1-r)*r*e}function Yu(r,e){return r*r*e}function us(r,e,t,n){return Xu(r,e)+qu(r,t)+Yu(r,n)}function Zu(r,e){const t=1-r;return t*t*t*e}function Ju(r,e){const t=1-r;return 3*t*t*r*e}function Ku(r,e){return 3*(1-r)*r*r*e}function $u(r,e){return r*r*r*e}function fs(r,e,t,n,i){return Zu(r,e)+Ju(r,t)+Ku(r,n)+$u(r,i)}class Uc extends Tn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(fs(e,i.x,s.x,a.x,o.x),fs(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qu extends Tn{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(fs(e,i.x,s.x,a.x,o.x),fs(e,i.y,s.y,a.y,o.y),fs(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fc extends Tn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ju extends Tn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oc extends Tn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(us(e,i.x,s.x,a.x),us(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bc extends Tn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(us(e,i.x,s.x,a.x),us(e,i.y,s.y,a.y),us(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zc extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],u=i[a],h=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(Tl(o,l.x,u.x,h.x,p.x),Tl(o,l.y,u.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var Sr=Object.freeze({__proto__:null,ArcCurve:Wu,CatmullRomCurve3:Wn,CubicBezierCurve:Uc,CubicBezierCurve3:Qu,EllipseCurve:So,LineCurve:Fc,LineCurve3:ju,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:Bc,SplineCurve:zc});class ef extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){const h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Sr[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class El extends ef{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Fc(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Oc(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new Uc(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new zc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){const u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){const u=new So(e,t,n,i,s,a,o,l);if(this.curves.length>0){const p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);const h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Mr extends El{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new El().fromJSON(i))}return this}}function tf(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Hc(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,u;if(n&&(s=of(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,p=l;for(let f=t;f<i;f+=t){const c=r[f],d=r[f+1];c<o&&(o=c),d<l&&(l=d),c>h&&(h=c),d>p&&(p=d)}u=Math.max(h-o,p-l),u=u!==0?32767/u:0}return xs(s,a,t,o,l,u,0),a}function Hc(r,e,t,n,i){let s;if(i===xf(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Al(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Al(a/n|0,r[a],r[a+1],s);return s&&Gi(s,s.next)&&(ys(s),s=s.next),s}function li(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Gi(t,t.next)||Tt(t.prev,t,t.next)===0)){if(ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xs(r,e,t,n,i,s,a){if(!r)return;!a&&s&&ff(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,u=r.next;if(s?sf(r,n,i,s):nf(r)){e.push(l.i,r.i,u.i),ys(r),r=u.next,o=u.next;continue}if(r=u,r===o){a?a===1?(r=rf(li(r),e),xs(r,e,t,n,i,s,2)):a===2&&af(r,e,t,n,i,s):xs(li(r),e,t,n,i,s,1);break}}}function nf(r){const e=r.prev,t=r,n=r.next;if(Tt(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=Math.min(i,s,a),p=Math.min(o,l,u),f=Math.max(i,s,a),c=Math.max(o,l,u);let d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=p&&d.y<=c&&ls(i,o,s,l,a,u,d.x,d.y)&&Tt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function sf(r,e,t,n){const i=r.prev,s=r,a=r.next;if(Tt(i,s,a)>=0)return!1;const o=i.x,l=s.x,u=a.x,h=i.y,p=s.y,f=a.y,c=Math.min(o,l,u),d=Math.min(h,p,f),g=Math.max(o,l,u),m=Math.max(h,p,f),v=eo(c,d,e,t,n),S=eo(g,m,e,t,n);let E=r.prevZ,M=r.nextZ;for(;E&&E.z>=v&&M&&M.z<=S;){if(E.x>=c&&E.x<=g&&E.y>=d&&E.y<=m&&E!==i&&E!==a&&ls(o,h,l,p,u,f,E.x,E.y)&&Tt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=c&&M.x<=g&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&ls(o,h,l,p,u,f,M.x,M.y)&&Tt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=v;){if(E.x>=c&&E.x<=g&&E.y>=d&&E.y<=m&&E!==i&&E!==a&&ls(o,h,l,p,u,f,E.x,E.y)&&Tt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=S;){if(M.x>=c&&M.x<=g&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&ls(o,h,l,p,u,f,M.x,M.y)&&Tt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function rf(r,e){let t=r;do{const n=t.prev,i=t.next.next;!Gi(n,i)&&Gc(n,t,t.next,i)&&_s(n,i)&&_s(i,n)&&(e.push(n.i,t.i,i.i),ys(t),ys(t.next),t=r=i),t=t.next}while(t!==r);return li(t)}function af(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mf(a,o)){let l=kc(a,o);a=li(a,a.next),l=li(l,l.next),xs(a,e,t,n,i,s,0),xs(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function of(r,e,t,n){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,u=Hc(r,o,l,n,!1);u===u.next&&(u.steiner=!0),i.push(pf(u))}i.sort(lf);for(let s=0;s<i.length;s++)t=cf(i[s],t);return t}function lf(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function cf(r,e){const t=hf(r,e);if(!t)return e;const n=kc(t,r);return li(n,n.next),li(t,t.next)}function hf(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,a;if(Gi(r,t))return t;do{if(Gi(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const p=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>s&&(s=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,u=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Vc(i<u?n:s,i,l,u,i<u?s:n,i,t.x,t.y)){const p=Math.abs(i-t.y)/(n-t.x);_s(t,r)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&uf(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function uf(r,e){return Tt(r.prev,r,e.prev)<0&&Tt(e.next,r,r.next)<0}function ff(r,e,t,n){let i=r;do i.z===0&&(i.z=eo(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,df(i)}function df(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function eo(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function pf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Vc(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function ls(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Vc(r,e,t,n,i,s,a,o)}function mf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!gf(r,e)&&(_s(r,e)&&_s(e,r)&&vf(r,e)&&(Tt(r.prev,r,e.prev)||Tt(r,e.prev,e))||Gi(r,e)&&Tt(r.prev,r,r.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Gi(r,e){return r.x===e.x&&r.y===e.y}function Gc(r,e,t,n){const i=Qs(Tt(r,e,t)),s=Qs(Tt(r,e,n)),a=Qs(Tt(t,n,r)),o=Qs(Tt(t,n,e));return!!(i!==s&&a!==o||i===0&&$s(r,t,e)||s===0&&$s(r,n,e)||a===0&&$s(t,r,n)||o===0&&$s(t,e,n))}function $s(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Qs(r){return r>0?1:r<0?-1:0}function gf(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Gc(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function _s(r,e){return Tt(r.prev,r,r.next)<0?Tt(r,e,r.next)>=0&&Tt(r,r.prev,e)>=0:Tt(r,e,r.prev)<0||Tt(r,r.next,e)<0}function vf(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function kc(r,e){const t=to(r.i,r.x,r.y),n=to(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Al(r,e,t,n){const i=to(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ys(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function to(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xf(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class _f{static triangulate(e,t,n=2){return tf(e,t,n)}}class In{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return In.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];wl(e),bl(n,e);let a=e.length;t.forEach(wl);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,bl(n,t[l]);const o=_f.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function wl(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function bl(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class To extends Ut{constructor(e=new Mr([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];a(u)}this.setAttribute("position",new ct(i,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function a(o){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,c=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:c-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const v=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:yf;let E,M=!1,_,T,x,y;if(v){E=v.getSpacedPoints(h),M=!0,f=!1;const ne=v.isCatmullRomCurve3?v.closed:!1;_=v.computeFrenetFrames(h,ne),T=new O,x=new O,y=new O}f||(m=0,c=0,d=0,g=0);const w=o.extractPoints(u);let A=w.shape;const b=w.holes;if(!In.isClockWise(A)){A=A.reverse();for(let ne=0,fe=b.length;ne<fe;ne++){const ue=b[ne];In.isClockWise(ue)&&(b[ne]=ue.reverse())}}function D(ne){const ue=10000000000000001e-36;let be=ne[0];for(let me=1;me<=ne.length;me++){const He=me%ne.length,De=ne[He],Ze=De.x-be.x,et=De.y-be.y,rt=Ze*Ze+et*et,z=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(be.x),Math.abs(be.y)),yt=ue*z*z;if(rt<=yt){ne.splice(He,1),me--;continue}be=De}}D(A),b.forEach(D);const L=b.length,N=A;for(let ne=0;ne<L;ne++){const fe=b[ne];A=A.concat(fe)}function H(ne,fe,ue){return fe||lt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(fe,ue)}const U=A.length;function X(ne,fe,ue){let be,me,He;const De=ne.x-fe.x,Ze=ne.y-fe.y,et=ue.x-ne.x,rt=ue.y-ne.y,z=De*De+Ze*Ze,yt=De*rt-Ze*et;if(Math.abs(yt)>Number.EPSILON){const Ye=Math.sqrt(z),ut=Math.sqrt(et*et+rt*rt),ge=fe.x-Ze/Ye,mt=fe.y+De/Ye,Fe=ue.x-rt/ut,Ge=ue.y+et/ut,I=((Fe-ge)*rt-(Ge-mt)*et)/(De*rt-Ze*et);be=ge+De*I-ne.x,me=mt+Ze*I-ne.y;const R=be*be+me*me;if(R<=2)return new ae(be,me);He=Math.sqrt(R/2)}else{let Ye=!1;De>Number.EPSILON?et>Number.EPSILON&&(Ye=!0):De<-Number.EPSILON?et<-Number.EPSILON&&(Ye=!0):Math.sign(Ze)===Math.sign(rt)&&(Ye=!0),Ye?(be=-Ze,me=De,He=Math.sqrt(z)):(be=De,me=Ze,He=Math.sqrt(z/2))}return new ae(be/He,me/He)}const V=[];for(let ne=0,fe=N.length,ue=fe-1,be=ne+1;ne<fe;ne++,ue++,be++)ue===fe&&(ue=0),be===fe&&(be=0),V[ne]=X(N[ne],N[ue],N[be]);const Y=[];let J,ce=V.concat();for(let ne=0,fe=L;ne<fe;ne++){const ue=b[ne];J=[];for(let be=0,me=ue.length,He=me-1,De=be+1;be<me;be++,He++,De++)He===me&&(He=0),De===me&&(De=0),J[be]=X(ue[be],ue[He],ue[De]);Y.push(J),ce=ce.concat(J)}let we;if(m===0)we=In.triangulateShape(N,b);else{const ne=[],fe=[];for(let ue=0;ue<m;ue++){const be=ue/m,me=c*Math.cos(be*Math.PI/2),He=d*Math.sin(be*Math.PI/2)+g;for(let De=0,Ze=N.length;De<Ze;De++){const et=H(N[De],V[De],He);Ue(et.x,et.y,-me),be===0&&ne.push(et)}for(let De=0,Ze=L;De<Ze;De++){const et=b[De];J=Y[De];const rt=[];for(let z=0,yt=et.length;z<yt;z++){const Ye=H(et[z],J[z],He);Ue(Ye.x,Ye.y,-me),be===0&&rt.push(Ye)}be===0&&fe.push(rt)}}we=In.triangulateShape(ne,fe)}const Z=we.length,le=d+g;for(let ne=0;ne<U;ne++){const fe=f?H(A[ne],ce[ne],le):A[ne];M?(x.copy(_.normals[0]).multiplyScalar(fe.x),T.copy(_.binormals[0]).multiplyScalar(fe.y),y.copy(E[0]).add(x).add(T),Ue(y.x,y.y,y.z)):Ue(fe.x,fe.y,0)}for(let ne=1;ne<=h;ne++)for(let fe=0;fe<U;fe++){const ue=f?H(A[fe],ce[fe],le):A[fe];M?(x.copy(_.normals[ne]).multiplyScalar(ue.x),T.copy(_.binormals[ne]).multiplyScalar(ue.y),y.copy(E[ne]).add(x).add(T),Ue(y.x,y.y,y.z)):Ue(ue.x,ue.y,p/h*ne)}for(let ne=m-1;ne>=0;ne--){const fe=ne/m,ue=c*Math.cos(fe*Math.PI/2),be=d*Math.sin(fe*Math.PI/2)+g;for(let me=0,He=N.length;me<He;me++){const De=H(N[me],V[me],be);Ue(De.x,De.y,p+ue)}for(let me=0,He=b.length;me<He;me++){const De=b[me];J=Y[me];for(let Ze=0,et=De.length;Ze<et;Ze++){const rt=H(De[Ze],J[Ze],be);M?Ue(rt.x,rt.y+E[h-1].y,E[h-1].x+ue):Ue(rt.x,rt.y,p+ue)}}}ie(),Re();function ie(){const ne=i.length/3;if(f){let fe=0,ue=U*fe;for(let be=0;be<Z;be++){const me=we[be];nt(me[2]+ue,me[1]+ue,me[0]+ue)}fe=h+m*2,ue=U*fe;for(let be=0;be<Z;be++){const me=we[be];nt(me[0]+ue,me[1]+ue,me[2]+ue)}}else{for(let fe=0;fe<Z;fe++){const ue=we[fe];nt(ue[2],ue[1],ue[0])}for(let fe=0;fe<Z;fe++){const ue=we[fe];nt(ue[0]+U*h,ue[1]+U*h,ue[2]+U*h)}}n.addGroup(ne,i.length/3-ne,0)}function Re(){const ne=i.length/3;let fe=0;re(N,fe),fe+=N.length;for(let ue=0,be=b.length;ue<be;ue++){const me=b[ue];re(me,fe),fe+=me.length}n.addGroup(ne,i.length/3-ne,1)}function re(ne,fe){let ue=ne.length;for(;--ue>=0;){const be=ue;let me=ue-1;me<0&&(me=ne.length-1);for(let He=0,De=h+m*2;He<De;He++){const Ze=U*He,et=U*(He+1),rt=fe+be+Ze,z=fe+me+Ze,yt=fe+me+et,Ye=fe+be+et;Ie(rt,z,yt,Ye)}}}function Ue(ne,fe,ue){l.push(ne),l.push(fe),l.push(ue)}function nt(ne,fe,ue){Be(ne),Be(fe),Be(ue);const be=i.length/3,me=S.generateTopUV(n,i,be-3,be-2,be-1);je(me[0]),je(me[1]),je(me[2])}function Ie(ne,fe,ue,be){Be(ne),Be(fe),Be(be),Be(fe),Be(ue),Be(be);const me=i.length/3,He=S.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);je(He[0]),je(He[1]),je(He[3]),je(He[1]),je(He[2]),je(He[3])}function Be(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function je(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sf(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Sr[i.type]().fromJSON(i)),new To(n,e.options)}}const yf={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[i*3],h=e[i*3+1];return[new ae(s,a),new ae(o,l),new ae(u,h)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],p=e[n*3+2],f=e[i*3],c=e[i*3+1],d=e[i*3+2],g=e[s*3],m=e[s*3+1],v=e[s*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new ae(a,1-l),new ae(u,1-p),new ae(f,1-d),new ae(g,1-v)]:[new ae(o,1-l),new ae(h,1-p),new ae(c,1-d),new ae(m,1-v)]}};function Sf(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ss extends yo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class ki extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),u=o+1,h=l+1,p=e/o,f=t/l,c=[],d=[],g=[],m=[];for(let v=0;v<h;v++){const S=v*f-a;for(let E=0;E<u;E++){const M=E*p-s;d.push(M,-S,0),g.push(0,0,1),m.push(E/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let S=0;S<o;S++){const E=S+u*v,M=S+u*(v+1),_=S+1+u*(v+1),T=S+1+u*v;c.push(E,M,T),c.push(M,_,T)}this.setIndex(c),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.width,e.height,e.widthSegments,e.heightSegments)}}class Eo extends Ut{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],u=[],h=[];let p=e;const f=(t-e)/i,c=new O,d=new ae;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const v=s+m/n*a;c.x=p*Math.cos(v),c.y=p*Math.sin(v),l.push(c.x,c.y,c.z),u.push(0,0,1),d.x=(c.x/t+1)/2,d.y=(c.y/t+1)/2,h.push(d.x,d.y)}p+=f}for(let g=0;g<i;g++){const m=g*(n+1);for(let v=0;v<n;v++){const S=v+m,E=S,M=S+n+1,_=S+n+2,T=S+1;o.push(E,M,T),o.push(M,_,T)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ao extends Ut{constructor(e=new Mr([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let h=0;h<e.length;h++)u(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ct(i,3)),this.setAttribute("normal",new ct(s,3)),this.setAttribute("uv",new ct(a,2));function u(h){const p=i.length/3,f=h.extractPoints(t);let c=f.shape;const d=f.holes;In.isClockWise(c)===!1&&(c=c.reverse());for(let m=0,v=d.length;m<v;m++){const S=d[m];In.isClockWise(S)===!0&&(d[m]=S.reverse())}const g=In.triangulateShape(c,d);for(let m=0,v=d.length;m<v;m++){const S=d[m];c=c.concat(S)}for(let m=0,v=c.length;m<v;m++){const S=c[m];i.push(S.x,S.y,0),s.push(0,0,1),a.push(S.x,S.y)}for(let m=0,v=g.length;m<v;m++){const S=g[m],E=S[0]+p,M=S[1]+p,_=S[2]+p;n.push(E,M,_),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Mf(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const a=t[e.shapes[i]];n.push(a)}return new Ao(n,e.curveSegments)}}function Mf(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class si extends Ut{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let u=0;const h=[],p=new O,f=new O,c=[],d=[],g=[],m=[];for(let v=0;v<=n;v++){const S=[],E=v/n,M=a+E*o,_=e*Math.cos(M),T=Math.sqrt(e*e-_*_);let x=0;v===0&&a===0?x=.5/t:v===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){const w=y/t,A=i+w*s;p.x=-T*Math.cos(A),p.y=_,p.z=T*Math.sin(A),d.push(p.x,p.y,p.z),f.copy(p).normalize(),g.push(f.x,f.y,f.z),m.push(w+x,1-E),S.push(u++)}h.push(S)}for(let v=0;v<n;v++)for(let S=0;S<t;S++){const E=h[v][S+1],M=h[v][S],_=h[v+1][S],T=h[v+1][S+1];(v!==0||a>0)&&c.push(E,M,T),(v!==n-1||l<Math.PI)&&c.push(M,_,T)}this.setIndex(c),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class jt extends Ut{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],u=[],h=[],p=[],f=new O,c=new O,d=new O;for(let g=0;g<=n;g++){const m=a+g/n*o;for(let v=0;v<=i;v++){const S=v/i*s;c.x=(e+t*Math.cos(m))*Math.cos(S),c.y=(e+t*Math.cos(m))*Math.sin(S),c.z=t*Math.sin(m),u.push(c.x,c.y,c.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),d.subVectors(c,f).normalize(),h.push(d.x,d.y,d.z),p.push(v/i),p.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){const v=(i+1)*g+m-1,S=(i+1)*(g-1)+m-1,E=(i+1)*(g-1)+m,M=(i+1)*g+m;l.push(v,S,M),l.push(S,E,M)}this.setIndex(l),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Pn extends Ut{constructor(e=new Bc(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new O,l=new O,u=new ae;let h=new O;const p=[],f=[],c=[],d=[];g(),this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(c,2));function g(){for(let E=0;E<t;E++)m(E);m(s===!1?t:0),S(),v()}function m(E){h=e.getPointAt(E/t,h);const M=a.normals[E],_=a.binormals[E];for(let T=0;T<=i;T++){const x=T/i*Math.PI*2,y=Math.sin(x),w=-Math.cos(x);l.x=w*M.x+y*_.x,l.y=w*M.y+y*_.y,l.z=w*M.z+y*_.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function v(){for(let E=1;E<=t;E++)for(let M=1;M<=i;M++){const _=(i+1)*(E-1)+(M-1),T=(i+1)*E+(M-1),x=(i+1)*E+M,y=(i+1)*(E-1)+M;d.push(_,T,y),d.push(T,x,y)}}function S(){for(let E=0;E<=t;E++)for(let M=0;M<=i;M++)u.x=E/t,u.y=M/i,c.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Pn(new Sr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Wi(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(Rl(i))i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Rl(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Xt(r){const e={};for(let t=0;t<r.length;t++){const n=Wi(r[t]);for(const i in n)e[i]=n[i]}return e}function Rl(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Tf(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wc(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Ef={clone:Wi,merge:Xt};var Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class bf extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rf extends Qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Cf extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pf extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lf extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class wo extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Xc extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ha=new pt,Cl=new O,Pl=new O;class qc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Cl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cl),Pl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ha,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const js=new O,er=new qi,mn=new O;class Yc extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(js,er,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(js,er,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(js,er,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(js,er,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new O,Ll=new ae,Il=new ae;class tn extends Yc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Ll,Il),t.subVectors(Il,Ll)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Br*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/u,i*=a.width/l,n*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class If extends qc{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}}class ri extends wo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new If}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Zc extends Yc{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Df extends qc{constructor(){super(new Zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jc extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ri=-90,Ci=1;class no extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(Ri,Ci,e,t);i.layers=this.layers,this.add(i);const s=new tn(Ri,Ci,e,t);s.layers=this.layers,this.add(s);const a=new tn(Ri,Ci,e,t);a.layers=this.layers,this.add(a);const o=new tn(Ri,Ci,e,t);o.layers=this.layers,this.add(o);const l=new tn(Ri,Ci,e,t);l.layers=this.layers,this.add(l);const u=new tn(Ri,Ci,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,c),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class Nf extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Dl(r,e,t,n){const i=Uf(n);switch(t){case mc:return r*e;case fo:return r*e/i.components*i.byteLength;case po:return r*e/i.components*i.byteLength;case oi:return r*e*2/i.components*i.byteLength;case mo:return r*e*2/i.components*i.byteLength;case gc:return r*e*3/i.components*i.byteLength;case _n:return r*e*4/i.components*i.byteLength;case go:return r*e*4/i.components*i.byteLength;case ar:case or:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case lr:case cr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ea:case wa:return Math.max(r,16)*Math.max(e,8)/4;case Ta:case Aa:return Math.max(r,8)*Math.max(e,8)/2;case ba:case Ra:case Pa:case La:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ca:case fr:case Ia:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case za:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ka:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Za:case Ja:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ka:case $a:return Math.ceil(r/4)*Math.ceil(e/4)*8;case dr:case Qa:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uf(r){switch(r){case sn:case uc:return{byteLength:1,components:1};case ms:case fc:case Mn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Sn:case co:case fn:return{byteLength:4,components:1};case dc:case pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oo}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kc(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Ff(r){const e=new WeakMap;function t(o,l){const u=o.array,h=o.usage,p=u.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,u,h),o.onUploadCallback();let c;if(u instanceof Float32Array)c=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)c=r.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?c=r.HALF_FLOAT:c=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)c=r.SHORT;else if(u instanceof Uint32Array)c=r.UNSIGNED_INT;else if(u instanceof Int32Array)c=r.INT;else if(u instanceof Int8Array)c=r.BYTE;else if(u instanceof Uint8Array)c=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)c=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:c,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){const h=l.array,p=l.updateRanges;if(r.bindBuffer(u,o),p.length===0)r.bufferSubData(u,0,h);else{p.sort((c,d)=>c.start-d.start);let f=0;for(let c=1;c<p.length;c++){const d=p[f],g=p[c];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++f,p[f]=g)}p.length=f+1;for(let c=0,d=p.length;c<d;c++){const g=p[c];r.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:a}}var Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ad=`#define PI 3.141592653589793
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
} // validated`,od=`vec3 transformedNormal = objectNormal;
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
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Td=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Rd=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
#endif`,Nd=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ud=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qd=`#if defined( USE_POINTS_UV )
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
#endif`,Yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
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
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`#ifdef USE_MORPHTARGETS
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
#endif`,jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,am=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:zf,alphamap_pars_fragment:Hf,alphatest_fragment:Vf,alphatest_pars_fragment:Gf,aomap_fragment:kf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:qf,begin_vertex:Yf,beginnormal_vertex:Zf,bsdfs:Jf,iridescence_fragment:Kf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:ed,clipping_planes_vertex:td,color_fragment:nd,color_pars_fragment:id,color_pars_vertex:sd,color_vertex:rd,common:ad,defaultnormal_vertex:od,displacementmap_pars_vertex:ld,displacementmap_vertex:cd,emissivemap_fragment:hd,emissivemap_pars_fragment:ud,colorspace_fragment:fd,colorspace_pars_fragment:dd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:vd,envmap_physical_pars_fragment:Rd,envmap_vertex:xd,fog_vertex:_d,fog_pars_vertex:yd,fog_fragment:Sd,fog_pars_fragment:Md,gradientmap_pars_fragment:Td,lightmap_pars_fragment:Ed,lights_lambert_fragment:Ad,lights_lambert_pars_fragment:wd,lights_pars_begin:bd,lights_toon_fragment:Cd,lights_toon_pars_fragment:Pd,lights_phong_fragment:Ld,lights_phong_pars_fragment:Id,lights_physical_fragment:Dd,lights_physical_pars_fragment:Nd,lights_fragment_begin:Ud,lights_fragment_maps:Fd,lights_fragment_end:Od,lightprobes_pars_fragment:Bd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:Hd,logdepthbuf_pars_vertex:Vd,logdepthbuf_vertex:Gd,map_fragment:kd,map_pars_fragment:Wd,map_particle_fragment:Xd,map_particle_pars_fragment:qd,metalnessmap_fragment:Yd,metalnessmap_pars_fragment:Zd,morphinstance_vertex:Jd,morphcolor_vertex:Kd,morphnormal_vertex:$d,morphtarget_pars_vertex:Qd,morphtarget_vertex:jd,normal_fragment_begin:ep,normal_fragment_maps:tp,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:fp,project_vertex:dp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:_p,shadowmap_vertex:yp,shadowmask_pars_fragment:Sp,skinbase_vertex:Mp,skinning_pars_vertex:Tp,skinning_vertex:Ep,skinnormal_vertex:Ap,specularmap_fragment:wp,specularmap_pars_fragment:bp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Cp,transmission_fragment:Pp,transmission_pars_fragment:Lp,uv_pars_fragment:Ip,uv_pars_vertex:Dp,uv_vertex:Np,worldpos_vertex:Up,background_vert:Fp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:zp,cube_vert:Hp,cube_frag:Vp,depth_vert:Gp,depth_frag:kp,distance_vert:Wp,distance_frag:Xp,equirect_vert:qp,equirect_frag:Yp,linedashed_vert:Zp,linedashed_frag:Jp,meshbasic_vert:Kp,meshbasic_frag:$p,meshlambert_vert:Qp,meshlambert_frag:jp,meshmatcap_vert:em,meshmatcap_frag:tm,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:am,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:um,shadow_vert:fm,shadow_frag:dm,sprite_vert:pm,sprite_frag:mm},Ee={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},vn={basic:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Xt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Xt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Xt([Ee.points,Ee.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Xt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Xt([Ee.common,Ee.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Xt([Ee.sprite,Ee.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Xt([Ee.common,Ee.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Xt([Ee.lights,Ee.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};vn.physical={uniforms:Xt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const tr={r:0,b:0,g:0},gm=new pt,$c=new Xe;$c.set(-1,0,0,0,1,0,0,0,1);function vm(r,e,t,n,i,s){const a=new We(0);let o=i===!0?0:1,l,u,h=null,p=0,f=null;function c(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){const M=S.backgroundBlurriness>0;E=e.get(E,M)}return E}function d(S){let E=!1;const M=c(S);M===null?m(a,o):M&&M.isColor&&(m(M,1),E=!0);const _=r.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(S,E){const M=c(E);M&&M.isCubeTexture?(u===void 0&&(u=new Me(new _t(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Wi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply($c),u.material.toneMapped=at.getTransfer(M.colorSpace)!==dt,(h!==M||p!==M.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=M,p=M.version,f=r.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Me(new ki(2,2),new ci({name:"BackgroundMaterial",uniforms:Wi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||p!==M.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=M,p=M.version,f=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,E){S.getRGB(tr,Wc(r)),t.buffers.color.setClear(tr.r,tr.g,tr.b,E,s)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:d,addToRenderList:g,dispose:v}}function xm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(b,C,D,L,N){let H=!1;const U=p(b,L,D,C);s!==U&&(s=U,u(s.object)),H=c(b,L,D,N),H&&d(b,L,D,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(b,C,D,L),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return r.createVertexArray()}function u(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function p(b,C,D,L){const N=L.wireframe===!0;let H=n[C.id];H===void 0&&(H={},n[C.id]=H);const U=b.isInstancedMesh===!0?b.id:0;let X=H[U];X===void 0&&(X={},H[U]=X);let V=X[D.id];V===void 0&&(V={},X[D.id]=V);let Y=V[N];return Y===void 0&&(Y=f(l()),V[N]=Y),Y}function f(b){const C=[],D=[],L=[];for(let N=0;N<t;N++)C[N]=0,D[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:L,object:b,attributes:{},index:null}}function c(b,C,D,L){const N=s.attributes,H=C.attributes;let U=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){const J=N[V];let ce=H[V];if(ce===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),J===void 0||J.attribute!==ce||ce&&J.data!==ce.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function d(b,C,D,L){const N={},H=C.attributes;let U=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){let J=H[V];J===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));const ce={};ce.attribute=J,J&&J.data&&(ce.data=J.data),N[V]=ce,U++}s.attributes=N,s.attributesNum=U,s.index=L}function g(){const b=s.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function m(b){v(b,0)}function v(b,C){const D=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;D[b]=1,L[b]===0&&(r.enableVertexAttribArray(b),L[b]=1),N[b]!==C&&(r.vertexAttribDivisor(b,C),N[b]=C)}function S(){const b=s.newAttributes,C=s.enabledAttributes;for(let D=0,L=C.length;D<L;D++)C[D]!==b[D]&&(r.disableVertexAttribArray(D),C[D]=0)}function E(b,C,D,L,N,H,U){U===!0?r.vertexAttribIPointer(b,C,D,N,H):r.vertexAttribPointer(b,C,D,L,N,H)}function M(b,C,D,L){g();const N=L.attributes,H=D.getAttributes(),U=C.defaultAttributeValues;for(const X in H){const V=H[X];if(V.location>=0){let Y=N[X];if(Y===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){const J=Y.normalized,ce=Y.itemSize,we=e.get(Y);if(we===void 0)continue;const Z=we.buffer,le=we.type,ie=we.bytesPerElement,Re=le===r.INT||le===r.UNSIGNED_INT||Y.gpuType===co;if(Y.isInterleavedBufferAttribute){const re=Y.data,Ue=re.isInterleavedBuffer===!0?re.stride:re.itemSize,nt=Y.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Ie=0;Ie<V.locationSize;Ie++)v(V.location+Ie,re.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ie=0;Ie<V.locationSize;Ie++)m(V.location+Ie);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let Ie=0;Ie<V.locationSize;Ie++)E(V.location+Ie,ce/V.locationSize,le,J,Ue*ie,(nt+ce/V.locationSize*Ie)*ie,Re)}else{if(Y.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)v(V.location+re,Y.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let re=0;re<V.locationSize;re++)m(V.location+re);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let re=0;re<V.locationSize;re++)E(V.location+re,ce/V.locationSize,le,J,ce*ie,ce/V.locationSize*re*ie,Re)}}else if(U!==void 0){const J=U[X];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(V.location,J);break;case 3:r.vertexAttrib3fv(V.location,J);break;case 4:r.vertexAttrib4fv(V.location,J);break;default:r.vertexAttrib1fv(V.location,J)}}}}S()}function _(){w();for(const b in n){const C=n[b];for(const D in C){const L=C[D];for(const N in L){const H=L[N];for(const U in H)h(H[U].object),delete H[U];delete L[N]}}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const D in C){const L=C[D];for(const N in L){const H=L[N];for(const U in H)h(H[U].object),delete H[U];delete L[N]}}delete n[b.id]}function x(b){for(const C in n){const D=n[C];for(const L in D){const N=D[L];if(N[b.id]===void 0)continue;const H=N[b.id];for(const U in H)h(H[U].object),delete H[U];delete N[b.id]}}}function y(b){for(const C in n){const D=n[C],L=b.isInstancedMesh===!0?b.id:0,N=D[L];if(N!==void 0){for(const H in N){const U=N[H];for(const X in U)h(U[X].object),delete U[X];delete N[H]}delete D[L],Object.keys(D).length===0&&delete n[C]}}}function w(){A(),a=!0,s!==i&&(s=i,u(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function _m(r,e,t){let n;function i(l){n=l}function s(l,u){r.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(r.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let c=0;c<h;c++)f+=u[c];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ym(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==_n&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const y=x===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==sn&&x!==fn&&!y&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const h=l(u);h!==u&&(ke("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const c=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:c,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:M,maxSamples:_,samples:T}}function Sm(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Xn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const c=p.length!==0||f||n!==0||i;return i=f,n=p.length,c},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,c){const d=p.clippingPlanes,g=p.clipIntersection,m=p.clipShadows,v=r.get(p);if(!i||d===null||d.length===0||s&&!m)s?h(null):u();else{const S=s?0:n,E=S*4;let M=v.clippingState||null;l.value=M,M=h(d,f,E,c);for(let _=0;_!==E;++_)M[_]=t[_];v.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,f,c,d){const g=p!==null?p.length:0;let m=null;if(g!==0){if(m=l.value,d!==!0||m===null){const v=c+g*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<v)&&(m=new Float32Array(v));for(let E=0,M=c;E!==g;++E,M+=4)a.copy(p[E]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}class bo extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ic(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _t(5,5,5),s=new ci({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Fi});s.uniforms.tEquirect.value=t;const a=new Me(i,s),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Jt),new no(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const Nl=256,Mm=3,Tm=20,Qc=256,jc=16,Em=3,Am=new O,wm=new We;class Xi{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new no(1,10,null),this._boxMesh=new Me(new _t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=Am}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,f=l.autoClearColor,c=l.autoClearDepth,d=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(wm));const m=new no(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=c,l.autoClearStencil=d,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nl,vu(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===ps?this._setSize(e.image.length===0?Nl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ul(e,!1,!1),n=Math.log2(e)-Mm;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ul(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zi||e.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bm(),this._integrationMaterial=Rm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/jc);for(let a=0;a<=n;a++){const o=Xi.lodToRoughness(a,n);if(a>n-Em)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Qc*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cm());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function Ul(r,e,t){return new bo(r,{minFilter:Yn,generateMipmaps:e,type:Mn,colorSpace:mr,depthBuffer:t})}function Ts(r,e,t){return new ci({name:r,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Yt,blending:Fi,depthTest:!1,depthWrite:!1})}function bm(){return Ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qc}u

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
	`)}function Rm(){return Ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jc}},`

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
	`)}function Cm(){return Ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tm}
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
	`)}function Fl(){return Ts("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ol(){return Ts("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pm(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,c=!1){return f==null?null:c?a(f):s(f)}function s(f){if(f&&f.isTexture){const c=f.mapping;if(c===Nr||c===Ur)if(e.has(f)){const d=e.get(f).texture;return o(d,f.mapping)}else{const d=f.image;if(d&&d.height>0){const g=new bo(d.height);return g.fromEquirectangularTexture(r,f),e.set(f,g),f.addEventListener("dispose",u),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const c=f.mapping,d=c===Nr||c===Ur,g=c===zi||c===ps;if(d||g){let m=t.get(f);const v=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Xi(r)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const S=f.image;return d&&S&&S.height>0||g&&S&&l(S)?(n===null&&(n=new Xi(r)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,c){return c===Nr?f.mapping=zi:c===Ur&&(f.mapping=ps),f}function l(f){let c=0;const d=6;for(let g=0;g<d;g++)f[g]!==void 0&&c++;return c===d}function u(f){const c=f.target;c.removeEventListener("dispose",u);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function h(f){const c=f.target;c.removeEventListener("dispose",h);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function Lm(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Oi("WebGLRenderer: "+n+" extension not supported."),i}}}function Im(r,e,t,n){const i={},s=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);const g=s.get(d);g&&(e.remove(g),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function u(d,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(d){const g=d.attributes;for(const m in g)e.update(g[m],r.ARRAY_BUFFER)}function p(d){const g=d.index,m=d.attributes.position;let v=0;if(m===void 0)return;const S=g!==null?g.array.length:m.array.length/3-1,E=m.count>=65535?Rc:bc,M=new E(Math.ceil(S/3)*6,1),_=M.array;if(g!==null){const x=g.array;v=g.version;for(let y=0,w=0;y<S;y+=3){const A=x[y+0],b=x[y+1],C=x[y+2];_[w++]=A,_[w++]=b,_[w++]=b,_[w++]=C,_[w++]=C,_[w++]=A}}else{v=m.version;for(let x=0,y=0;x<S;x+=3){const w=x+0,A=x+1,b=x+2;_[y++]=w,_[y++]=A,_[y++]=A,_[y++]=b,_[y++]=b,_[y++]=w}}M.version=v;const T=s.get(d);T&&e.remove(T),s.set(d,M)}function f(d){const g=s.get(d);if(g){const m=d.index;m!==null&&g.version<m.version&&p(d)}else p(d);return s.get(d)}function c(){for(const d in i){const g=i[d].deref();g!==void 0&&l(g)}}return{get:u,update:h,getWireframeAttribute:f,dispose:c}}function Dm(r,e,t){let n;function i(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,f){r.drawElements(n,f,s,p*a),t.update(f,n,1)}function u(p,f,c){c!==0&&(r.drawElementsInstanced(n,f,s,p*a,c),t.update(f,n,c))}function h(p,f,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,c);let g=0;for(let m=0;m<c;m++)g+=f[m];t.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function Nm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Um(r,e,t){const n=new WeakMap,i=new Mt;function s(a,o,l){const u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==p){let A=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var c=A;f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let _=o.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const x=new Float32Array(_*T*4*p),y=new Ec(x,_,T,p);y.type=fn,y.needsUpdate=!0;const w=M*4;for(let b=0;b<p;b++){const C=v[b],D=S[b],L=E[b],N=_*T*4*b;for(let H=0;H<C.count;H++){const U=H*w;d===!0&&(i.fromBufferAttribute(C,H),x[N+U+0]=i.x,x[N+U+1]=i.y,x[N+U+2]=i.z,x[N+U+3]=0),g===!0&&(i.fromBufferAttribute(D,H),x[N+U+4]=i.x,x[N+U+5]=i.y,x[N+U+6]=i.z,x[N+U+7]=0),m===!0&&(i.fromBufferAttribute(L,H),x[N+U+8]=i.x,x[N+U+9]=i.y,x[N+U+10]=i.z,x[N+U+11]=L.itemSize===4?i.w:1)}}f={count:p,texture:y,size:new ae(_,T)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<u.length;m++)d+=u[m];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",u)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Fm(r,e,t,n,i){let s=new WeakMap;function a(u){const h=i.render.frame,p=u.geometry,f=e.get(u,p);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==h&&(t.update(u.instanceMatrix,r.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,r.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const c=u.skeleton;s.get(c)!==h&&(c.update(),s.set(c,h))}return f}function o(){s=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Om={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[Ar]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function Bm(r,e,t,n,i,s){const a=new yn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const h=new Ut;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));const p=new bf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Me(h,p),c=new Zc(-1,1,1,-1,0,1);let d=null,g=null,m=!1,v,S=null,E=[],M=!1;this.setSize=function(_,T){a.setSize(_,T),o!==null&&o.setSize(_,T),l!==null&&l.setSize(_,T);for(let x=0;x<E.length;x++){const y=E[x];y.setSize&&y.setSize(_,T)}},this.setEffects=function(_){E=_,M=E.length>0&&E[0].isRenderPass===!0;const T=a.width,x=a.height;E.length>0&&o===null&&(o=new yn(T,x,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(T,x,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&E.some(w=>w.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&u===null&&(u=new Vi(T,x),s===!0&&(u.format=Zn,u.type=Hi)),a.dispose(),a.depthTexture=y?u:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let w=0;w<E.length;w++){const A=E[w];A.setSize&&A.setSize(T,x),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(_,T){if(m||_.toneMapping===Dn&&E.length===0)return!1;if(S=T,T!==null){const x=T.width,y=T.height;(a.width!==x||a.height!==y)&&this.setSize(x,y)}return M===!1&&_.setRenderTarget(a),v=_.toneMapping,_.toneMapping=Dn,!0},this.hasRenderPass=function(){return M},this.end=function(_,T){_.toneMapping=v,m=!0;let x=a,y=o;for(let w=0;w<E.length;w++){const A=E[w];A.enabled!==!1&&(A.render(_,y,x,T),A.needsSwap!==!1&&(x=y,y=y===o?l:o))}if(d!==_.outputColorSpace||g!==_.toneMapping){d=_.outputColorSpace,g=_.toneMapping,p.defines={},at.getTransfer(d)===dt&&(p.defines.SRGB_TRANSFER="");const w=Om[g];w&&(p.defines[w]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,_.setRenderTarget(S),_.render(f,c),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}const eh=new Vt,th=new Vi(1,1),nh=new Dc(1),ih=new Ec,sh=new Tu,rh=new Ic,Bl=[],zl=[],Hl=new Float32Array(16),Vl=new Float32Array(9),Gl=new Float32Array(4);function Yi(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Bl[i];if(s===void 0&&(s=new Float32Array(i),Bl[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Rt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Ct(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Rr(r,e){let t=zl[e];t===void 0&&(t=new Int32Array(e),zl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function zm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Hm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2fv(this.addr,e),Ct(t,e)}}function Vm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;r.uniform3fv(this.addr,e),Ct(t,e)}}function Gm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4fv(this.addr,e),Ct(t,e)}}function km(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Gl.set(n),r.uniformMatrix2fv(this.addr,!1,Gl),Ct(t,n)}}function Wm(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Vl.set(n),r.uniformMatrix3fv(this.addr,!1,Vl),Ct(t,n)}}function Xm(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Hl.set(n),r.uniformMatrix4fv(this.addr,!1,Hl),Ct(t,n)}}function qm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Ym(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2iv(this.addr,e),Ct(t,e)}}function Zm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;r.uniform3iv(this.addr,e),Ct(t,e)}}function Jm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4iv(this.addr,e),Ct(t,e)}}function Km(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function $m(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2uiv(this.addr,e),Ct(t,e)}}function Qm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;r.uniform3uiv(this.addr,e),Ct(t,e)}}function jm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4uiv(this.addr,e),Ct(t,e)}}function Cr(r){return r.version===0&&(r.compareFunction=_c,r.needsUpdate=!0),r}function e0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Cr(th):s=eh,t.setTexture2D(e||s,i)}function t0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sh,i)}function n0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Cr(nh):s=rh,t.setTextureCube(e||s,i)}function i0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ih,i)}function s0(r){switch(r){case 5126:return zm;case 35664:return Hm;case 35665:return Vm;case 35666:return Gm;case 35674:return km;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return Km;case 36294:return $m;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}function r0(r,e){r.uniform1fv(this.addr,e)}function a0(r,e){const t=Yi(e,this.size,2);r.uniform2fv(this.addr,t)}function o0(r,e){const t=Yi(e,this.size,3);r.uniform3fv(this.addr,t)}function l0(r,e){const t=Yi(e,this.size,4);r.uniform4fv(this.addr,t)}function c0(r,e){const t=Yi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function h0(r,e){const t=Yi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function u0(r,e){const t=Yi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function f0(r,e){r.uniform1iv(this.addr,e)}function d0(r,e){r.uniform2iv(this.addr,e)}function p0(r,e){r.uniform3iv(this.addr,e)}function m0(r,e){r.uniform4iv(this.addr,e)}function g0(r,e){r.uniform1uiv(this.addr,e)}function v0(r,e){r.uniform2uiv(this.addr,e)}function x0(r,e){r.uniform3uiv(this.addr,e)}function _0(r,e){r.uniform4uiv(this.addr,e)}function y0(r,e,t){const n=this.cache,i=e.length,s=Rr(t,i);Rt(n,s)||(r.uniform1iv(this.addr,s),Ct(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Cr(th):a=eh;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function S0(r,e,t){const n=this.cache,i=e.length,s=Rr(t,i);Rt(n,s)||(r.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||sh,s[a])}function M0(r,e,t){const n=this.cache,i=e.length,s=Rr(t,i);Rt(n,s)||(r.uniform1iv(this.addr,s),Ct(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Cr(nh):a=rh;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function T0(r,e,t){const n=this.cache,i=e.length,s=Rr(t,i);Rt(n,s)||(r.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ih,s[a])}function E0(r){switch(r){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return d0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return v0;case 36295:return x0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return T0}}class A0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}}class w0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}}class b0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function kl(r,e){r.seq.push(e),r.map[e.id]=e}function R0(r,e,t){const n=r.name,i=n.length;for(ua.lastIndex=0;;){const s=ua.exec(n),a=ua.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===i){kl(t,u===void 0?new A0(o,r,e):new w0(o,r,e));break}else{let p=t.map[o];p===void 0&&(p=new b0(o),kl(t,p)),t=p}}}class hr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);R0(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Wl(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const C0=37297;let P0=0;function L0(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Xl=new Xe;function I0(r){at._getMatrix(Xl,at.workingColorSpace,r);const e=`mat3( ${Xl.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(r)){case gr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function ql(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+L0(r.getShaderSource(e),o)}else return s}function D0(r,e){const t=I0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const N0={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[Ar]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[oc]:"Custom"};function U0(r,e){const t=N0[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nr=new O;function F0(){at.getLuminanceCoefficients(nr);const r=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function B0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z0(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function cs(r){return r!==""}function Yl(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function io(r){return r.replace(H0,V0)}function V0(r,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return io(t)}const G0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(r){return r.replace(G0,k0)}function k0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Kl(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const W0={[rr]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function X0(r){return W0[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q0={[ps]:"ENVMAP_MODE_REFRACTION"};function Y0(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":q0[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Z0={[lo]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[nu]:"ENVMAP_BLENDING_ADD"};function J0(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Z0[r.combine]||"ENVMAP_BLENDING_NONE"}function K0(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=X0(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y0(t),p=J0(t),f=O0(t),c=B0(s),d=i.createProgram();let g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(cs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(cs).join(`
`),m.length>0&&(m+=`
`)):(g=[Kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),m=[Kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Dn?U0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),F0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=io(a),a=Yl(a,t),a=Zl(a,t),o=io(o),o=Yl(o,t),o=Zl(o,t),a=Jl(a),o=Jl(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=v+g+a,E=v+m+o,M=Wl(i,i.VERTEX_SHADER,S),_=Wl(i,i.FRAGMENT_SHADER,E);i.attachShader(d,M),i.attachShader(d,_),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function T(A){if(r.debug.checkShaderErrors){const b=i.getProgramInfoLog(d)||"",C=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(_)||"",L=b.trim(),N=C.trim(),H=D.trim();let U=!0,X=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,d,M,_);else{const V=ql(i,M,"vertex"),Y=ql(i,_,"fragment");lt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+V+`
`+Y)}else L!==""?ke("WebGLProgram: Program Info Log:",L):(N===""||H==="")&&(X=!1);X&&(A.diagnostics={runnable:U,programLog:L,vertexShader:{log:N,prefix:g},fragmentShader:{log:H,prefix:m}})}i.deleteShader(M),i.deleteShader(_),x=new hr(i,d),y=z0(i,d)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(d,C0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P0++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=_,this}let $0=0;class Q0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new j0(e),t.set(e,n)),n}}class j0{constructor(e){this.id=$0++,this.code=e,this.usedTimes=0}}function eg(r){return r===oi||r===fr||r===dr}function tg(r,e,t,n,i,s){const a=new Ac,o=new Q0,l=new Set,u=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,y,w,A,b,C){const D=A.fog,L=b.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||N,H),X=f[x.type];let V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=Y!==void 0?Y.length:0;let ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let we,Z,le,ie;if(X){const Te=vn[X];we=Te.vertexShader,Z=Te.fragmentShader}else{we=x.vertexShader,Z=x.fragmentShader;const Te=o.getVertexShaderStage(x),ft=o.getFragmentShaderStage(x);o.update(x,Te,ft),le=Te.id,ie=ft.id}const Re=r.getRenderTarget(),re=r.state.buffers.depth.getReversed(),Ue=b.isInstancedMesh===!0,nt=b.isBatchedMesh===!0,Ie=!!x.map,Be=!!x.matcap,je=!!U,ne=je&&U.isPMREMTexture===!0,fe=!!x.aoMap,ue=!!x.lightMap,be=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,He=!!x.displacementMap,De=!!x.emissiveMap,Ze=!!x.metalnessMap,et=!!x.roughnessMap,rt=x.anisotropy>0,z=x.clearcoat>0,yt=x.diffuseRoughness>0,Ye=x.dispersion>0,ut=x.retroreflectivity>0,ge=x.iridescence>0,mt=x.sheen>0,Fe=x.transmission>0,Ge=rt&&!!x.anisotropyMap,I=z&&!!x.clearcoatMap,R=z&&!!x.clearcoatNormalMap,k=z&&!!x.clearcoatRoughnessMap,se=yt&&!!x.diffuseRoughnessMap,te=ge&&!!x.iridescenceMap,de=ge&&!!x.iridescenceThicknessMap,ye=mt&&!!x.sheenColorMap,Q=mt&&!!x.sheenRoughnessMap,j=!!x.specularMap,ve=!!x.specularColorMap,F=!!x.specularIntensityMap,ee=Fe&&!!x.transmissionMap,K=Fe&&!!x.thicknessMap,xe=!!x.gradientMap,he=!!x.alphaMap,pe=x.alphaTest>0,Oe=!!x.alphaHash,Ke=!!x.extensions;let oe=Dn;x.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(oe=r.toneMapping);const ze=ne?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Je={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:we,fragmentShader:Z,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:nt,batchingColor:nt&&b._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&b.instanceColor!==null,instancingMorph:Ue&&b.morphTexture!==null,outputColorSpace:Re===null?r.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:Be,envMap:je,envMapMode:je&&U.mapping,envMapPMREM:ne,envMapMaxLod:ne?ze.length-1:null,envMapSize:ne?ze[0].width:null,aoMap:fe,lightMap:ue,bumpMap:be,normalMap:me,displacementMap:He,emissiveMap:De,normalMapObjectSpace:me&&x.normalMapType===ru,normalMapTangentSpace:me&&x.normalMapType===pr,packedNormalMap:me&&x.normalMapType===pr&&eg(x.normalMap.format),metalnessMap:Ze,roughnessMap:et,anisotropy:rt,anisotropyMap:Ge,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:k,diffuseRoughness:yt,diffuseRoughnessMap:se,dispersion:Ye,retroreflection:ut,iridescence:ge,iridescenceMap:te,iridescenceThicknessMap:de,sheen:mt,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:j,specularColorMap:ve,specularIntensityMap:F,transmission:Fe,transmissionMap:ee,thicknessMap:K,gradientMap:xe,opaque:x.transparent===!1&&x.blending===hs&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Oe,combine:x.combine,mapUv:Ie&&c(x.map.channel),aoMapUv:fe&&c(x.aoMap.channel),lightMapUv:ue&&c(x.lightMap.channel),bumpMapUv:be&&c(x.bumpMap.channel),normalMapUv:me&&c(x.normalMap.channel),displacementMapUv:He&&c(x.displacementMap.channel),emissiveMapUv:De&&c(x.emissiveMap.channel),metalnessMapUv:Ze&&c(x.metalnessMap.channel),roughnessMapUv:et&&c(x.roughnessMap.channel),anisotropyMapUv:Ge&&c(x.anisotropyMap.channel),clearcoatMapUv:I&&c(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&c(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&c(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&c(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&c(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&c(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&c(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&c(x.sheenRoughnessMap.channel),specularMapUv:j&&c(x.specularMap.channel),specularColorMapUv:ve&&c(x.specularColorMap.channel),specularIntensityMapUv:F&&c(x.specularIntensityMap.channel),transmissionMapUv:ee&&c(x.transmissionMap.channel),thicknessMapUv:K&&c(x.thicknessMap.channel),alphaMapUv:he&&c(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(me||rt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!L.attributes.uv&&(Ie||he),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:re,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ce,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:C.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&w.length>0,shadowMapType:r.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function g(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const w in x.defines)y.push(w),y.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(m(y,x),v(y,x),y.push(r.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function v(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){const y=f[x.type];let w;if(y){const A=vn[y];w=Ef.clone(A.uniforms)}else w=x.uniforms;return w}function E(x,y){let w=h.get(y);return w!==void 0?++w.usedTimes:(w=new K0(r,y,x,i),u.push(w),h.set(y,w)),w}function M(x){if(--x.usedTimes===0){const y=u.indexOf(x);u[y]=u[u.length-1],u.pop(),h.delete(x.cacheKey),x.destroy()}}function _(x){o.remove(x)}function T(){o.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:S,acquireProgram:E,releaseProgram:M,releaseShaderCache:_,programs:u,dispose:T}}function ng(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function ig(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function $l(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ql(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let c=0;return f.isInstancedMesh&&(c+=2),f.isSkinnedMesh&&(c+=1),c}function o(f,c,d,g,m,v){let S=r[e];return S===void 0?(S={id:f.id,object:f,geometry:c,material:d,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:v},r[e]=S):(S.id=f.id,S.object=f,S.geometry=c,S.material=d,S.materialVariant=a(f),S.groupOrder=g,S.renderOrder=f.renderOrder,S.z=m,S.group=v),e++,S}function l(f,c,d,g,m,v,S){S.reversedDepth===!0&&(m=-m);const E=o(f,c,d,g,m,v);d.transmission>0?n.push(E):d.transparent===!0?i.push(E):t.push(E)}function u(f,c,d,g,m,v){const S=o(f,c,d,g,m,v);d.transmission>0?n.unshift(S):d.transparent===!0?i.unshift(S):t.unshift(S)}function h(f,c){t.length>1&&t.sort(f||ig),n.length>1&&n.sort(c||$l),i.length>1&&i.sort(c||$l)}function p(){for(let f=e,c=r.length;f<c;f++){const d=r[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:p,sort:h}}function sg(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new Ql,r.set(n,[a])):i>=s.length?(a=new Ql,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function rg(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new We};break;case"SpotLight":t={position:new O,direction:new O,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new O,halfWidth:new O,halfHeight:new O};break}return r[e.id]=t,t}}}function ag(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let og=0;function lg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function cg(r){const e=new rg,t=ag(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new O);const i=new O,s=new pt,a=new pt;function o(u){let h=0,p=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let c=0,d=0,g=0,m=0,v=0,S=0,E=0,M=0,_=0,T=0,x=0,y=0,w=0,A=0;u.sort(lg);for(let C=0,D=u.length;C<D;C++){const L=u[C],N=L.color,H=L.intensity,U=L.distance;let X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===oi?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*H,p+=N.g*H,f+=N.b*H;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],H);A++}else if(L.isSunLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,J=t.get(L);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[d]=J,n.sunShadowMap[d]=X;const ce=Y.getViewportCount();for(let we=0;we<ce;we++)n.sunShadowMatrix[g+we]=Y.getMatrix(we),n.sunShadowCascade[g+we]=Y._cascadeData[we];g+=ce,d++}n.sun[c]=V,c++}else if(L.isDirectionalLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,J=t.get(L);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=L.shadow.matrix,_++}n.directional[m]=V,m++}else if(L.isSpotLight){const V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(N).multiplyScalar(H),V.distance=U,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[S]=V;const Y=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,Y.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[S]=Y.matrix,L.castShadow){const J=t.get(L);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.spotShadow[S]=J,n.spotShadowMap[S]=X,x++}S++}else if(L.isRectAreaLight){const V=e.get(L);V.color.copy(N).multiplyScalar(H),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=V,E++}else if(L.isPointLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const Y=L.shadow,J=t.get(L);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,n.pointShadow[v]=J,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=L.shadow.matrix,T++}n.point[v]=V,v++}else if(L.isHemisphereLight){const V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(H),V.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[M]=V,M++}}E>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;const b=n.hash;(b.sunLength!==c||b.directionalLength!==m||b.pointLength!==v||b.spotLength!==S||b.rectAreaLength!==E||b.hemiLength!==M||b.numSunShadows!==d||b.numDirectionalShadows!==_||b.numPointShadows!==T||b.numSpotShadows!==x||b.numSpotMaps!==y||b.numLightProbes!==A)&&(n.sun.length=c,n.directional.length=m,n.spot.length=S,n.rectArea.length=E,n.point.length=v,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,b.sunLength=c,b.directionalLength=m,b.pointLength=v,b.spotLength=S,b.rectAreaLength=E,b.hemiLength=M,b.numSunShadows=d,b.numDirectionalShadows=_,b.numPointShadows=T,b.numSpotShadows=x,b.numSpotMaps=y,b.numLightProbes=A,n.version=og++)}function l(u,h){let p=0,f=0,c=0,d=0,g=0,m=0;const v=h.matrixWorldInverse;for(let S=0,E=u.length;S<E;S++){const M=u[S];if(M.isSunLight){const _=n.sun[p];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(v),p++}else if(M.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),f++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),d++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),a.identity(),s.copy(M.matrixWorld),s.premultiply(v),a.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const _=n.point[c];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),c++}else if(M.isHemisphereLight){const _=n.hemi[m];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(v),m++}}}return{setup:o,setupView:l,state:n}}function jl(r){const e=new cg(r),t=[],n=[],i=[];function s(p){h.camera=p,t.length=0,n.length=0,i.length=0}function a(p){p.isLightProbeGrid?i.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),i.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function u(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function hg(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new jl(r),e.set(i,[o])):s>=a.length?(o=new jl(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],pg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ec=new pt,rs=new O,fa=new O;function mg(r,e,t){let n=new vs;const i=new ae,s=new ae,a=new Mt,o=new Pf,l=new Lf,u={},h=t.maxTextureSize,p={[ai]:Yt,[Yt]:ai,[nn]:nn},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:ug,fragmentShader:fg}),c=f.clone();c.defines.HORIZONTAL_PASS=1;const d=new Ut;d.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Me(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let v=this.type;this.render=function(T,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Fh&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);const w=r.getRenderTarget(),A=r.getActiveCubeFace(),b=r.getActiveMipmapLevel(),C=r.state;C.setBlending(Fi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const D=v!==this.type;D&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=T.length;L<N;L++){const H=T[L],U=H.shadow;if(U===void 0){ke("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const X=U.getFrameExtents();i.multiply(X),s.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/X.x),i.x=s.x*X.x,U.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/X.y),i.y=s.y*X.y,U.mapSize.y=s.y));const V=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===os){if(H.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new yn(i.x,i.y,{format:oi,type:Mn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new Vi(i.x,i.y,fn),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=Jn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Nt,U.map.depthTexture.magFilter=Nt}else H.isPointLight?(U.map=new bo(i.x),U.map.depthTexture=new Dc(i.x,Sn)):(U.map=new yn(i.x,i.y),U.map.depthTexture=new Vi(i.x,i.y,Sn)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=Jn,this.type===rr?(U.map.depthTexture.compareFunction=V?xc:vc,U.map.depthTexture.minFilter=Jt,U.map.depthTexture.magFilter=Jt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Nt,U.map.depthTexture.magFilter=Nt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);const Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,y);const J=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let ce=0;ce<Y;ce++){const we=U.getCamera(ce);if(H.isPointLight){const Z=U.camera,le=U.matrix,ie=H.distance||Z.far;ie!==Z.far&&(Z.far=ie,Z.updateProjectionMatrix()),rs.setFromMatrixPosition(H.matrixWorld),Z.position.copy(rs),fa.copy(Z.position),fa.add(dg[ce]),Z.up.copy(pg[ce]),Z.lookAt(fa),Z.updateMatrixWorld(),le.makeTranslation(-rs.x,-rs.y,-rs.z),ec.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ec,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,ce),r.clear();else{ce===0&&(r.setRenderTarget(U.map),r.clear());const Z=U.getViewport(ce);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),C.viewport(a)}n=U.getFrustum(ce),M(x,y,we,H,J,this.type)}U.isPointLightShadow!==!0&&this.type===os&&S(U,y),U.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(w,A,b)};function S(T,x){const y=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,c.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,c.needsUpdate=!0),T.mapPass===null?T.mapPass=new yn(i.x,i.y,{format:oi,type:Mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(x,null,y,f,g,null),c.uniforms.shadow_pass.value=T.mapPass.texture,c.uniforms.resolution.value.set(T.map.width,T.map.height),c.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(x,null,y,c,g,null)}function E(T,x,y,w){let A=null;const b=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)A=b;else if(A=y.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const C=A.uuid,D=x.uuid;let L=u[C];L===void 0&&(L={},u[C]=L);let N=L[D];N===void 0&&(N=A.clone(),L[D]=N,x.addEventListener("dispose",_)),A=N}if(A.visible=x.visible,A.wireframe=x.wireframe,w===os?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:p[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const C=r.properties.get(A);C.light=y}return A}function M(T,x,y,w,A,b){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===os)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const L=e.update(T),N=T.material;if(Array.isArray(N)){const H=L.groups;for(let U=0,X=H.length;U<X;U++){const V=H[U],Y=N[V.materialIndex];if(Y&&Y.visible){const J=E(T,Y,w,b);T.onBeforeShadow(r,T,x,y,L,J,V),r.renderBufferDirect(y,null,L,J,T,V),T.onAfterShadow(r,T,x,y,L,J,V)}}}else if(N.visible){const H=E(T,N,w,b);T.onBeforeShadow(r,T,x,y,L,H,null),r.renderBufferDirect(y,null,L,H,T,null),T.onAfterShadow(r,T,x,y,L,H,null)}}const D=T.children;for(let L=0,N=D.length;L<N;L++)M(D[L],x,y,w,A,b)}function _(T){T.target.removeEventListener("dispose",_);for(const y in u){const w=u[y],A=T.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function gg(r,e){function t(){let F=!1;const ee=new Mt;let K=null;const xe=new Mt(0,0,0,0);return{setMask:function(he){K!==he&&!F&&(r.colorMask(he,he,he,he),K=he)},setLocked:function(he){F=he},setClear:function(he,pe,Oe,Ke,oe){oe===!0&&(he*=Ke,pe*=Ke,Oe*=Ke),ee.set(he,pe,Oe,Ke),xe.equals(ee)===!1&&(r.clearColor(he,pe,Oe,Ke),xe.copy(ee))},reset:function(){F=!1,K=null,xe.set(-1,0,0,0)}}}function n(){let F=!1,ee=!1,K=null,xe=null,he=null;return{setReversed:function(pe){if(ee!==pe){const Oe=e.get("EXT_clip_control");pe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ee=pe;const Ke=he;he=null,this.setClear(Ke)}},getReversed:function(){return ee},setTest:function(pe){pe?re(r.DEPTH_TEST):Ue(r.DEPTH_TEST)},setMask:function(pe){K!==pe&&!F&&(r.depthMask(pe),K=pe)},setFunc:function(pe){if(ee&&(pe=mu[pe]),xe!==pe){switch(pe){case pa:r.depthFunc(r.NEVER);break;case ma:r.depthFunc(r.ALWAYS);break;case ga:r.depthFunc(r.LESS);break;case ds:r.depthFunc(r.LEQUAL);break;case va:r.depthFunc(r.EQUAL);break;case xa:r.depthFunc(r.GEQUAL);break;case _a:r.depthFunc(r.GREATER);break;case ya:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xe=pe}},setLocked:function(pe){F=pe},setClear:function(pe){he!==pe&&(he=pe,ee&&(pe=1-pe),r.clearDepth(pe))},reset:function(){F=!1,K=null,xe=null,he=null,ee=!1}}}function i(){let F=!1,ee=null,K=null,xe=null,he=null,pe=null,Oe=null,Ke=null,oe=null;return{setTest:function(ze){F||(ze?re(r.STENCIL_TEST):Ue(r.STENCIL_TEST))},setMask:function(ze){ee!==ze&&!F&&(r.stencilMask(ze),ee=ze)},setFunc:function(ze,Je,Te){(K!==ze||xe!==Je||he!==Te)&&(r.stencilFunc(ze,Je,Te),K=ze,xe=Je,he=Te)},setOp:function(ze,Je,Te){(pe!==ze||Oe!==Je||Ke!==Te)&&(r.stencilOp(ze,Je,Te),pe=ze,Oe=Je,Ke=Te)},setLocked:function(ze){F=ze},setClear:function(ze){oe!==ze&&(r.clearStencil(ze),oe=ze)},reset:function(){F=!1,ee=null,K=null,xe=null,he=null,pe=null,Oe=null,Ke=null,oe=null}}}const s=new t,a=new n,o=new i;let l={};const u=new WeakMap;let h={},p={},f={},c=new WeakMap,d=[],g=null,m=!1,v=null,S=null,E=null,M=null,_=null,T=null,x=null,y=new We(0,0,0),w=0,A=!1,b=null,C=null,D=null,L=null,N=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,X=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=X>=2);let Y=null,J={};const ce=r.getParameter(r.SCISSOR_BOX),we=r.getParameter(r.VIEWPORT),Z=new Mt().fromArray(ce),le=new Mt().fromArray(we);function ie(F,ee,K,xe){const he=new Uint8Array(4),pe=r.createTexture();r.bindTexture(F,pe),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Oe=0;Oe<K;Oe++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,xe,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(ee+Oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return pe}const Re={};Re[r.TEXTURE_2D]=ie(r.TEXTURE_2D,r.TEXTURE_2D,1),Re[r.TEXTURE_CUBE_MAP]=ie(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[r.TEXTURE_2D_ARRAY]=ie(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Re[r.TEXTURE_3D]=ie(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(r.DEPTH_TEST),a.setFunc(ds),be(!1),me(Jo),re(r.CULL_FACE),fe(Fi);function re(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Ue(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function nt(F,ee){return f[F]!==ee?(r.bindFramebuffer(F,ee),f[F]=ee,F===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ee),F===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ie(F,ee){let K=d,xe=!1;if(F){K=c.get(ee),K===void 0&&(K=[],c.set(ee,K));const he=F.textures;if(K.length!==he.length||K[0]!==r.COLOR_ATTACHMENT0){for(let pe=0,Oe=he.length;pe<Oe;pe++)K[pe]=r.COLOR_ATTACHMENT0+pe;K.length=he.length,xe=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,xe=!0);xe&&r.drawBuffers(K)}function Be(F){return g!==F?(r.useProgram(F),g=F,!0):!1}const je={[Ui]:r.FUNC_ADD,[Bh]:r.FUNC_SUBTRACT,[zh]:r.FUNC_REVERSE_SUBTRACT};je[Hh]=r.MIN,je[Vh]=r.MAX;const ne={[Gh]:r.ZERO,[kh]:r.ONE,[Wh]:r.SRC_COLOR,[nc]:r.SRC_ALPHA,[Kh]:r.SRC_ALPHA_SATURATE,[Zh]:r.DST_COLOR,[qh]:r.DST_ALPHA,[Xh]:r.ONE_MINUS_SRC_COLOR,[ic]:r.ONE_MINUS_SRC_ALPHA,[Jh]:r.ONE_MINUS_DST_COLOR,[Yh]:r.ONE_MINUS_DST_ALPHA,[$h]:r.CONSTANT_COLOR,[Qh]:r.ONE_MINUS_CONSTANT_COLOR,[jh]:r.CONSTANT_ALPHA,[eu]:r.ONE_MINUS_CONSTANT_ALPHA};function fe(F,ee,K,xe,he,pe,Oe,Ke,oe,ze){if(F===Fi){m===!0&&(Ue(r.BLEND),m=!1);return}if(m===!1&&(re(r.BLEND),m=!0),F!==Oh){if(F!==v||ze!==A){if((S!==Ui||_!==Ui)&&(r.blendEquation(r.FUNC_ADD),S=Ui,_=Ui),ze)switch(F){case hs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ur:r.blendFunc(r.ONE,r.ONE);break;case Ko:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $o:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:lt("WebGLState: Invalid blending: ",F);break}else switch(F){case hs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ur:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ko:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $o:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",F);break}E=null,M=null,T=null,x=null,y.set(0,0,0),w=0,v=F,A=ze}return}he=he||ee,pe=pe||K,Oe=Oe||xe,(ee!==S||he!==_)&&(r.blendEquationSeparate(je[ee],je[he]),S=ee,_=he),(K!==E||xe!==M||pe!==T||Oe!==x)&&(r.blendFuncSeparate(ne[K],ne[xe],ne[pe],ne[Oe]),E=K,M=xe,T=pe,x=Oe),(Ke.equals(y)===!1||oe!==w)&&(r.blendColor(Ke.r,Ke.g,Ke.b,oe),y.copy(Ke),w=oe),v=F,A=!1}function ue(F,ee){F.side===nn?Ue(r.CULL_FACE):re(r.CULL_FACE);let K=F.side===Yt;ee&&(K=!K),be(K),F.blending===hs&&F.transparent===!1?fe(Fi):fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const xe=F.stencilWrite;o.setTest(xe),xe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),De(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):Ue(r.SAMPLE_ALPHA_TO_COVERAGE)}function be(F){b!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),b=F)}function me(F){F!==Nh?(re(r.CULL_FACE),F!==C&&(F===Jo?r.cullFace(r.BACK):F===Uh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ue(r.CULL_FACE),C=F}function He(F){F!==D&&(U&&r.lineWidth(F),D=F)}function De(F,ee,K){F?(re(r.POLYGON_OFFSET_FILL),(L!==ee||N!==K)&&(L=ee,N=K,a.getReversed()&&(ee=-ee,K=-K),r.polygonOffset(ee,K))):Ue(r.POLYGON_OFFSET_FILL)}function Ze(F){F?re(r.SCISSOR_TEST):Ue(r.SCISSOR_TEST)}function et(F){F===void 0&&(F=r.TEXTURE0+H-1),Y!==F&&(r.activeTexture(F),Y=F)}function rt(F,ee,K){K===void 0&&(Y===null?K=r.TEXTURE0+H-1:K=Y);let xe=J[K];xe===void 0&&(xe={type:void 0,texture:void 0},J[K]=xe),(xe.type!==F||xe.texture!==ee)&&(Y!==K&&(r.activeTexture(K),Y=K),r.bindTexture(F,ee||Re[F]),xe.type=F,xe.texture=ee)}function z(){const F=J[Y];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function yt(){try{r.compressedTexImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function Ye(){try{r.compressedTexImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function ut(){try{r.texSubImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function ge(){try{r.texSubImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function mt(){try{r.compressedTexSubImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function Fe(){try{r.compressedTexSubImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function Ge(){try{r.texStorage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function I(){try{r.texStorage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function R(){try{r.texImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function k(){try{r.texImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function se(F){return p[F]!==void 0?p[F]:r.getParameter(F)}function te(F,ee){p[F]!==ee&&(r.pixelStorei(F,ee),p[F]=ee)}function de(F){Z.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function ye(F){le.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),le.copy(F))}function Q(F,ee){let K=u.get(ee);K===void 0&&(K=new WeakMap,u.set(ee,K));let xe=K.get(F);xe===void 0&&(xe=r.getUniformBlockIndex(ee,F.name),r.uniformBlockBinding(ee,xe,xe),K.set(F,xe))}function j(F,ee,K){const he=u.get(ee).get(F);l[he]!==K&&(r.bindBufferBase(r.UNIFORM_BUFFER,he,K),l[he]=K)}function ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,J={},f={},l={},c=new WeakMap,d=[],g=null,m=!1,v=null,S=null,E=null,M=null,_=null,T=null,x=null,y=new We(0,0,0),w=0,A=!1,b=null,C=null,D=null,L=null,N=null,Z.set(0,0,r.canvas.width,r.canvas.height),le.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:re,disable:Ue,bindFramebuffer:nt,drawBuffers:Ie,useProgram:Be,setBlending:fe,setMaterial:ue,setFlipSided:be,setCullFace:me,setLineWidth:He,setPolygonOffset:De,setScissorTest:Ze,activeTexture:et,bindTexture:rt,unbindTexture:z,compressedTexImage2D:yt,compressedTexImage3D:Ye,texImage2D:R,texImage3D:k,pixelStorei:te,getParameter:se,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Ge,texStorage3D:I,texSubImage2D:ut,texSubImage3D:ge,compressedTexSubImage2D:mt,compressedTexSubImage3D:Fe,scissor:de,viewport:ye,reset:ve}}function vg(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ae,h=new WeakMap,p=new Set;let f;const c=new WeakMap,d=new Set,g=new FinalizationRegistry(I=>d.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,R){return m?new OffscreenCanvas(I,R):vr("canvas")}function S(I,R,k){let se=1;const te=Ge(I);if((te.width>k||te.height>k)&&(se=k/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const de=Math.floor(se*te.width),ye=Math.floor(se*te.height);f===void 0&&(f=v(de,ye));const Q=R?v(de,ye):f;return Q.width=de,Q.height=ye,Q.getContext("2d").drawImage(I,0,0,de,ye),ke("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+ye+")."),Q}else return"data"in I&&ke("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function E(I){return I.generateMipmaps}function M(I){r.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(I,R,k,se,te,de=!1){if(I!==null){if(r[I]!==void 0)return r[I];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ye;se&&(ye=e.get("EXT_texture_norm16"),ye||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=R;if(R===r.RED&&(k===r.FLOAT&&(Q=r.R32F),k===r.HALF_FLOAT&&(Q=r.R16F),k===r.UNSIGNED_BYTE&&(Q=r.R8),k===r.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),k===r.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),R===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(Q=r.R8UI),k===r.UNSIGNED_SHORT&&(Q=r.R16UI),k===r.UNSIGNED_INT&&(Q=r.R32UI),k===r.BYTE&&(Q=r.R8I),k===r.SHORT&&(Q=r.R16I),k===r.INT&&(Q=r.R32I)),R===r.RG&&(k===r.FLOAT&&(Q=r.RG32F),k===r.HALF_FLOAT&&(Q=r.RG16F),k===r.UNSIGNED_BYTE&&(Q=r.RG8),k===r.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),k===r.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),R===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(Q=r.RG8UI),k===r.UNSIGNED_SHORT&&(Q=r.RG16UI),k===r.UNSIGNED_INT&&(Q=r.RG32UI),k===r.BYTE&&(Q=r.RG8I),k===r.SHORT&&(Q=r.RG16I),k===r.INT&&(Q=r.RG32I)),R===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),k===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),k===r.UNSIGNED_INT&&(Q=r.RGB32UI),k===r.BYTE&&(Q=r.RGB8I),k===r.SHORT&&(Q=r.RGB16I),k===r.INT&&(Q=r.RGB32I)),R===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),k===r.UNSIGNED_INT&&(Q=r.RGBA32UI),k===r.BYTE&&(Q=r.RGBA8I),k===r.SHORT&&(Q=r.RGBA16I),k===r.INT&&(Q=r.RGBA32I)),R===r.RGB&&(k===r.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),k===r.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),k===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),k===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),R===r.RGBA){const j=de?gr:at.getTransfer(te);k===r.FLOAT&&(Q=r.RGBA32F),k===r.HALF_FLOAT&&(Q=r.RGBA16F),k===r.UNSIGNED_BYTE&&(Q=j===dt?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),k===r.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),k===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(I,R){let k;return I?R===null||R===Sn||R===Hi?k=r.DEPTH24_STENCIL8:R===fn?k=r.DEPTH32F_STENCIL8:R===ms&&(k=r.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Sn||R===Hi?k=r.DEPTH_COMPONENT24:R===fn?k=r.DEPTH_COMPONENT32F:R===ms&&(k=r.DEPTH_COMPONENT16),k}function y(I,R){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nt&&I.minFilter!==Jt?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function w(I){const R=new WeakRef(I);n.get(I).__ref=R,d.add(R),g.register(I,R,R)}function A(I){const R=n.get(I).__ref;R!==void 0&&(d.delete(R),g.unregister(R))}function b(I){D(I.target)}function C(I){L(I.target)}function D(I){I.removeEventListener("dispose",b),A(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function L(I){I.removeEventListener("dispose",C),A(I),X(I)}function N(){for(const I of d){const R=I.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):D(R))}d.clear(),p.clear()}function H(I){const R=n.get(I);if(R.__webglInit===void 0)return;const k=I.source,se=c.get(k);if(se){const te=se[R.__cacheKey];te.usedTimes--,te.usedTimes===0&&U(I),Object.keys(se).length===0&&c.delete(k)}n.remove(I)}function U(I){const R=n.get(I);r.deleteTexture(R.__webglTexture);const k=I.source,se=c.get(k);delete se[R.__cacheKey],a.memory.textures--}function X(I){const R=n.get(I);R.__depthDisposeCallback&&R.__depthDisposeCallback();const k=I.depthTexture;if(k&&k.renderTarget===I&&D(k),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(R.__webglFramebuffer[te]))for(let de=0;de<R.__webglFramebuffer[te].length;de++)r.deleteFramebuffer(R.__webglFramebuffer[te][de]);else r.deleteFramebuffer(R.__webglFramebuffer[te]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[te])}else{if(Array.isArray(R.__webglFramebuffer))for(let te=0;te<R.__webglFramebuffer.length;te++)r.deleteFramebuffer(R.__webglFramebuffer[te]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let te=0;te<R.__webglColorRenderbuffer.length;te++)R.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[te]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const se=I.textures;for(let te=0,de=se.length;te<de;te++){const ye=n.get(se[te]);ye.__webglTexture&&(r.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(se[te])}n.remove(I)}let V=0;function Y(){V=0}function J(){return V}function ce(I){V=I}function we(){const I=V;return I>=i.maxTextures&&ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,I}function Z(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function le(I,R){const k=n.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){const se=I.image;if(se===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(k,I,R);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+R)}function ie(I,R){const k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ue(k,I,R);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+R)}function Re(I,R){const k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ue(k,I,R);return}t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+R)}function re(I,R){const k=n.get(I);if(I.version>0&&k.__version!==I.version){be(k,I,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+R)}const Ue={[Sa]:r.REPEAT,[Ln]:r.CLAMP_TO_EDGE,[Ma]:r.MIRRORED_REPEAT},nt={[Nt]:r.NEAREST,[iu]:r.NEAREST_MIPMAP_NEAREST,[Cs]:r.NEAREST_MIPMAP_LINEAR,[Jt]:r.LINEAR,[Fr]:r.LINEAR_MIPMAP_NEAREST,[Yn]:r.LINEAR_MIPMAP_LINEAR},Ie={[ou]:r.NEVER,[_c]:r.ALWAYS,[lu]:r.LESS,[vc]:r.LEQUAL,[cu]:r.EQUAL,[xc]:r.GEQUAL,[hu]:r.GREATER,[uu]:r.NOTEQUAL};function Be(I,R){if(R.type===fn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Jt||R.magFilter===Fr||R.magFilter===Cs||R.magFilter===Yn||R.minFilter===Jt||R.minFilter===Fr||R.minFilter===Cs||R.minFilter===Yn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Ue[R.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Ue[R.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Ue[R.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,nt[R.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,nt[R.minFilter]),R.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ie[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Nt||R.minFilter!==Cs&&R.minFilter!==Yn||R.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function je(I,R){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",b),w(R));const se=R.source;let te=c.get(se);te===void 0&&(te={},c.set(se,te));const de=Z(R);if(de!==I.__cacheKey){te[de]===void 0&&(te[de]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[de].usedTimes++;const ye=te[I.__cacheKey];ye!==void 0&&(te[I.__cacheKey].usedTimes--,ye.usedTimes===0&&U(R)),I.__cacheKey=de,I.__webglTexture=te[de].texture}return k}function ne(I,R,k){return Math.floor(Math.floor(I/k)/R)}function fe(I,R,k,se){const de=I.updateRanges;if(de.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,k,se,R.data);else{de.sort((F,ee)=>F.start-ee.start);let ye=0;for(let F=1;F<de.length;F++){const ee=de[ye],K=de[F],xe=ee.start+ee.count,he=ne(K.start,R.width,4),pe=ne(ee.start,R.width,4);K.start<=xe+1&&he===pe&&ne(K.start+K.count-1,R.width,4)===he?ee.count=Math.max(ee.count,K.start+K.count-ee.start):(++ye,de[ye]=K)}de.length=ye+1;const Q=t.getParameter(r.UNPACK_ROW_LENGTH),j=t.getParameter(r.UNPACK_SKIP_PIXELS),ve=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let F=0,ee=de.length;F<ee;F++){const K=de[F],xe=Math.floor(K.start/4),he=Math.ceil(K.count/4),pe=xe%R.width,Oe=Math.floor(xe/R.width),Ke=he,oe=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,pe,Oe,Ke,oe,k,se,R.data)}I.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,j),t.pixelStorei(r.UNPACK_SKIP_ROWS,ve)}}function ue(I,R,k){let se=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(se=r.TEXTURE_3D);const te=je(I,R),de=R.source;t.bindTexture(se,I.__webglTexture,r.TEXTURE0+k);const ye=n.get(de);if(de.version!==ye.__version||te===!0){if(t.activeTexture(r.TEXTURE0+k),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const oe=at.getPrimaries(at.workingColorSpace),ze=R.colorSpace===qn?null:at.getPrimaries(R.colorSpace),Je=R.colorSpace===qn||oe===ze?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment);let j=S(R.image,!1,i.maxTextureSize);j=Fe(R,j);const ve=s.convert(R.format,R.colorSpace),F=s.convert(R.type);let ee=T(R.internalFormat,ve,F,R.normalized,R.colorSpace,R.isVideoTexture);Be(se,R);let K;const xe=R.mipmaps,he=R.isVideoTexture!==!0,pe=ye.__version===void 0||te===!0,Oe=de.dataReady,Ke=y(R,j);if(R.isDepthTexture)ee=x(R.format===Zn,R.type),pe&&(he?t.texStorage2D(r.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,ee,j.width,j.height,0,ve,F,null));else if(R.isDataTexture)if(xe.length>0){he&&pe&&t.texStorage2D(r.TEXTURE_2D,Ke,ee,xe[0].width,xe[0].height);for(let oe=0,ze=xe.length;oe<ze;oe++)K=xe[oe],he?Oe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,K.width,K.height,ve,F,K.data):t.texImage2D(r.TEXTURE_2D,oe,ee,K.width,K.height,0,ve,F,K.data);R.generateMipmaps=!1}else he?(pe&&t.texStorage2D(r.TEXTURE_2D,Ke,ee,j.width,j.height),Oe&&fe(R,j,ve,F)):t.texImage2D(r.TEXTURE_2D,0,ee,j.width,j.height,0,ve,F,j.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){he&&pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,ee,xe[0].width,xe[0].height,j.depth);for(let oe=0,ze=xe.length;oe<ze;oe++)if(K=xe[oe],R.format!==_n)if(ve!==null)if(he){if(Oe)if(R.layerUpdates.size>0){const Je=Dl(K.width,K.height,R.format,R.type);for(const Te of R.layerUpdates){const ft=K.data.subarray(Te*Je/K.data.BYTES_PER_ELEMENT,(Te+1)*Je/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,Te,K.width,K.height,1,ve,ft)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,j.depth,ve,K.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,oe,ee,K.width,K.height,j.depth,0,K.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,j.depth,ve,F,K.data):t.texImage3D(r.TEXTURE_2D_ARRAY,oe,ee,K.width,K.height,j.depth,0,ve,F,K.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{he&&pe&&t.texStorage2D(r.TEXTURE_2D,Ke,ee,xe[0].width,xe[0].height);for(let oe=0,ze=xe.length;oe<ze;oe++)K=xe[oe],R.format!==_n?ve!==null?he?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,oe,0,0,K.width,K.height,ve,K.data):t.compressedTexImage2D(r.TEXTURE_2D,oe,ee,K.width,K.height,0,K.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Oe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,K.width,K.height,ve,F,K.data):t.texImage2D(r.TEXTURE_2D,oe,ee,K.width,K.height,0,ve,F,K.data)}else if(R.isDataArrayTexture)if(he){if(pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,ee,j.width,j.height,j.depth),Oe)if(R.layerUpdates.size>0){const oe=Dl(j.width,j.height,R.format,R.type);for(const ze of R.layerUpdates){const Je=j.data.subarray(ze*oe/j.data.BYTES_PER_ELEMENT,(ze+1)*oe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ze,j.width,j.height,1,ve,F,Je)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ve,F,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,ve,F,j.data);else if(R.isData3DTexture)he?(pe&&t.texStorage3D(r.TEXTURE_3D,Ke,ee,j.width,j.height,j.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ve,F,j.data)):t.texImage3D(r.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,ve,F,j.data);else if(R.isFramebufferTexture){if(pe)if(he)t.texStorage2D(r.TEXTURE_2D,Ke,ee,j.width,j.height);else{let oe=j.width,ze=j.height;for(let Je=0;Je<Ke;Je++)t.texImage2D(r.TEXTURE_2D,Je,ee,oe,ze,0,ve,F,null),oe>>=1,ze>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in r){const oe=r.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),j.parentNode!==oe){oe.appendChild(j),p.add(R),oe.onpaint=ze=>{const Je=ze.changedElements;for(const Te of p)Je.includes(Te.image)&&(Te.needsUpdate=!0)},oe.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,j);else{const Je=r.RGBA,Te=r.RGBA,ft=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Je,Te,ft,j)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(xe.length>0){if(he&&pe){const oe=Ge(xe[0]);t.texStorage2D(r.TEXTURE_2D,Ke,ee,oe.width,oe.height)}for(let oe=0,ze=xe.length;oe<ze;oe++)K=xe[oe],he?Oe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,ve,F,K):t.texImage2D(r.TEXTURE_2D,oe,ee,ve,F,K);R.generateMipmaps=!1}else if(he){if(pe){const oe=Ge(j);t.texStorage2D(r.TEXTURE_2D,Ke,ee,oe.width,oe.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ve,F,j)}else t.texImage2D(r.TEXTURE_2D,0,ee,ve,F,j);E(R)&&R.mipmapsAutoUpdate===!0&&M(se),ye.__version=de.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function be(I,R,k){if(R.image.length!==6)return;const se=je(I,R),te=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+k);const de=n.get(te);if(te.version!==de.__version||se===!0){t.activeTexture(r.TEXTURE0+k);const ye=at.getPrimaries(at.workingColorSpace),Q=R.colorSpace===qn?null:at.getPrimaries(R.colorSpace),j=R.colorSpace===qn||ye===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ve=R.isCompressedTexture||R.image[0].isCompressedTexture,F=R.image[0]&&R.image[0].isDataTexture,ee=[];for(let Te=0;Te<6;Te++)!ve&&!F?ee[Te]=S(R.image[Te],!0,i.maxCubemapSize):ee[Te]=F?R.image[Te].image:R.image[Te],ee[Te]=Fe(R,ee[Te]);const K=ee[0],xe=s.convert(R.format,R.colorSpace),he=s.convert(R.type);let pe=T(R.internalFormat,xe,he,R.normalized,R.colorSpace);const Oe=R.isVideoTexture!==!0,Ke=de.__version===void 0||se===!0,oe=te.dataReady;let ze=y(R,K);Be(r.TEXTURE_CUBE_MAP,R);let Je;if(R.isDepthTexture){if(pe=x(R.format===Zn,R.type),Ke)if(Oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let Te=0;Te<6;Te++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,K.width,K.height,0,xe,he,null)}else if(ve){Oe&&Ke&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,pe,K.width,K.height);for(let Te=0;Te<6;Te++){Je=ee[Te].mipmaps;for(let ft=0;ft<Je.length;ft++){const Pt=Je[ft];R.format!==_n?xe!==null?Oe?oe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,Pt.width,Pt.height,xe,Pt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,pe,Pt.width,Pt.height,0,Pt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,Pt.width,Pt.height,xe,he,Pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,pe,Pt.width,Pt.height,0,xe,he,Pt.data)}}}else{if(Je=R.mipmaps,Oe&&Ke){Je.length>0&&ze++;const Te=Ge(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,pe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(F){Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ee[Te].width,ee[Te].height,xe,he,ee[Te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,ee[Te].width,ee[Te].height,0,xe,he,ee[Te].data);for(let ft=0;ft<Je.length;ft++){const Fn=Je[ft].image[Te].image;Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,Fn.width,Fn.height,xe,he,Fn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,pe,Fn.width,Fn.height,0,xe,he,Fn.data)}}else{Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,xe,he,ee[Te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,xe,he,ee[Te]);for(let ft=0;ft<Je.length;ft++){const Pt=Je[ft];Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,xe,he,Pt.image[Te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,pe,xe,he,Pt.image[Te])}}}E(R)&&R.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),de.__version=te.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function me(I,R,k,se,te,de){const ye=s.convert(k.format,k.colorSpace),Q=s.convert(k.type),j=T(k.internalFormat,ye,Q,k.normalized,k.colorSpace),ve=n.get(R),F=n.get(k);if(F.__renderTarget=R,!ve.__hasExternalTextures){const ee=Math.max(1,R.width>>de),K=Math.max(1,R.height>>de);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,de,j,ee,K,R.depth,0,ye,Q,null):t.texImage2D(te,de,j,ee,K,0,ye,Q,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),ge(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,te,F.__webglTexture,0,ut(R)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,te,F.__webglTexture,de),t.bindFramebuffer(r.FRAMEBUFFER,null)}function He(I,R,k){if(r.bindRenderbuffer(r.RENDERBUFFER,I),R.depthBuffer){const se=R.depthTexture,te=se&&se.isDepthTexture?se.type:null,de=x(R.stencilBuffer,te),ye=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ge(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut(R),de,R.width,R.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut(R),de,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,de,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,I)}else{const se=R.textures;for(let te=0;te<se.length;te++){const de=se[te],ye=s.convert(de.format,de.colorSpace),Q=s.convert(de.type),j=T(de.internalFormat,ye,Q,de.normalized,de.colorSpace);ge(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut(R),j,R.width,R.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut(R),j,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,j,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function De(I,R,k){const se=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(R.depthTexture);te.__renderTarget=R;const de=se?R.depthTexture.image[0]:R.depthTexture.image;(!te.__webglTexture||de.width!==R.width||de.height!==R.height)&&(de.width=R.width,de.height=R.height,R.depthTexture.needsUpdate=!0),se?re(R.depthTexture,0):le(R.depthTexture,0);const ye=te.__webglTexture,Q=ut(R),j=se?r.TEXTURE_CUBE_MAP_POSITIVE_X+k:r.TEXTURE_2D,ve=R.depthTexture.format===Zn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(R.depthTexture.format===Jn)ge(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,j,ye,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,ve,j,ye,0);else if(R.depthTexture.format===Zn)ge(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,j,ye,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,ve,j,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(I){const R=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const se=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),se){const te=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),R.__depthDisposeCallback=te}R.__boundDepthTexture=se}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)De(R.__webglFramebuffer[se],I,se);else I.texture.mipmaps.length>0?De(R.__webglFramebuffer[0],I,0):De(R.__webglFramebuffer,I,0);else if(k){R.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[se]),R.__webglDepthbuffer[se]===void 0)R.__webglDepthbuffer[se]=r.createRenderbuffer(),He(R.__webglDepthbuffer[se],I,!1);else{const te=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=R.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,de)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),He(R.__webglDepthbuffer,I,!1);else{const te=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,de)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function et(I,R,k){const se=n.get(I);R!==void 0&&me(se.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Ze(I)}function rt(I){const R=I.texture,k=n.get(I),se=n.get(R);I.addEventListener("dispose",C),w(I);const te=I.textures,de=I.isWebGLCubeRenderTarget===!0,ye=te.length>1;if(ye||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=R.version,a.memory.textures++),de){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(R.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let j=0;j<R.mipmaps.length;j++)k.__webglFramebuffer[Q][j]=r.createFramebuffer()}else k.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(R.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<R.mipmaps.length;Q++)k.__webglFramebuffer[Q]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(ye)for(let Q=0,j=te.length;Q<j;Q++){const ve=n.get(te[Q]);ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture(),a.memory.textures++)}if(I.samples>0&&ge(I)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){const j=te[Q];k.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);const ve=s.convert(j.format,j.colorSpace),F=s.convert(j.type),ee=T(j.internalFormat,ve,F,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),K=ut(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,ee,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),He(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(de){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),Be(r.TEXTURE_CUBE_MAP,R);for(let Q=0;Q<6;Q++)if(R.mipmaps.length>0)for(let j=0;j<R.mipmaps.length;j++)me(k.__webglFramebuffer[Q][j],I,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else me(k.__webglFramebuffer[Q],I,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);E(R)?M(r.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,j=te.length;Q<j;Q++){const ve=te[Q],F=n.get(ve);let ee=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,F.__webglTexture),Be(ee,ve),me(k.__webglFramebuffer,I,ve,r.COLOR_ATTACHMENT0+Q,ee,0),E(ve)&&M(ee)}t.unbindTexture()}else{let Q=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,se.__webglTexture),Be(Q,R),R.mipmaps.length>0)for(let j=0;j<R.mipmaps.length;j++)me(k.__webglFramebuffer[j],I,R,r.COLOR_ATTACHMENT0,Q,j);else me(k.__webglFramebuffer,I,R,r.COLOR_ATTACHMENT0,Q,0);E(R)?M(Q):R.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ze(I)}function z(I){const R=I.textures;for(let k=0,se=R.length;k<se;k++){const te=R[k];if(E(te)&&te.mipmapsAutoUpdate===!0){const de=_(I),ye=n.get(te).__webglTexture;t.bindTexture(de,ye),M(de),t.unbindTexture()}}}const yt=[];function Ye(I){if(I.samples>0){if(ge(I)===!1){const R=I.textures,k=I.width,se=I.height;let te=r.COLOR_BUFFER_BIT;const de=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=n.get(I),Q=R.length>1;if(Q)for(let ve=0;ve<R.length;ve++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<R.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const F=n.get(R[ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,F,0)}r.blitFramebuffer(0,0,k,se,0,0,k,se,te,r.NEAREST),l===!0&&(yt.length=0,yt.push(r.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&yt.push(de),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let ve=0;ve<R.length;ve++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const F=n.get(R[ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,F,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const R=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function ut(I){return Math.min(i.maxSamples,I.samples)}function ge(I){const R=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(I){const R=a.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Fe(I,R){const k=I.colorSpace,se=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==mr&&k!==qn&&(at.getTransfer(k)===dt?(se!==_n||te!==sn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",k)),R}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=we,this.resetTextureUnits=Y,this.getTextureUnits=J,this.setTextureUnits=ce,this.setTexture2D=le,this.setTexture2DArray=ie,this.setTexture3D=Re,this.setTextureCube=re,this.rebindTextures=et,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ge,this.dispose=N}function xg(r,e){function t(n,i=qn){let s;const a=at.getTransfer(i);if(n===sn)return r.UNSIGNED_BYTE;if(n===ho)return r.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return r.BYTE;if(n===fc)return r.SHORT;if(n===ms)return r.UNSIGNED_SHORT;if(n===co)return r.INT;if(n===Sn)return r.UNSIGNED_INT;if(n===fn)return r.FLOAT;if(n===Mn)return r.HALF_FLOAT;if(n===mc)return r.ALPHA;if(n===gc)return r.RGB;if(n===_n)return r.RGBA;if(n===Jn)return r.DEPTH_COMPONENT;if(n===Zn)return r.DEPTH_STENCIL;if(n===fo)return r.RED;if(n===po)return r.RED_INTEGER;if(n===oi)return r.RG;if(n===mo)return r.RG_INTEGER;if(n===go)return r.RGBA_INTEGER;if(n===ar||n===or||n===lr||n===cr)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ar)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ar)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Ea||n===Aa||n===wa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Ra||n===Ca||n===Pa||n===La||n===fr||n===Ia)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ba||n===Ra)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ca)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pa)return s.COMPRESSED_R11_EAC;if(n===La)return s.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return s.COMPRESSED_RG11_EAC;if(n===Ia)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===Ha||n===Va||n===Ga||n===ka||n===Wa||n===Xa||n===qa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Da)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ja)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ya)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===$a||n===dr||n===Qa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`;class Sg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Nc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ci({vertexShader:_g,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mg extends hi{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,u=null,h=null,p=null,f=null,c=null,d=null;const g=typeof XRWebGLBinding<"u",m=new Sg,v={},S=t.getContextAttributes();let E=null,M=null;const _=[],T=[],x=new ae;let y=null,w=null;const A=new tn;A.viewport=new Mt;const b=new tn;b.viewport=new Mt;const C=[A,b],D=new Nf;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=_[Z];return le===void 0&&(le=new Xr,_[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=_[Z];return le===void 0&&(le=new Xr,_[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=_[Z];return le===void 0&&(le=new Xr,_[Z]=le),le.getHandSpace()};function H(Z){const le=T.indexOf(Z.inputSource);if(le===-1)return;const ie=_[le];ie!==void 0&&(ie.update(Z.inputSource,Z.frame,u||a),ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",X);for(let Z=0;Z<_.length;Z++){const le=T[Z];le!==null&&(T[Z]=null,_[Z].disconnect(le))}L=null,N=null,m.reset();for(const Z in v)delete v[Z];if(e.setRenderTarget(E),c=null,f=null,p=null,i=null,M=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),w!==null){const Z=w.camera;Z.fov=w.fov,Z.zoom=w.zoom,Z.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return f!==null?f:c},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",U),i.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Re=null,re=null;S.depth&&(re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=S.stencil?Zn:Jn,Re=S.stencil?Hi:Sn);const Ue={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(Ue),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new yn(f.textureWidth,f.textureHeight,{format:_n,type:sn,depthTexture:new Vi(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ie={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};c=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),M=new yn(c.framebufferWidth,c.framebufferHeight,{format:_n,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await i.requestReferenceSpace(o),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let le=0;le<Z.removed.length;le++){const ie=Z.removed[le],Re=T.indexOf(ie);Re>=0&&(T[Re]=null,_[Re].disconnect(ie))}for(let le=0;le<Z.added.length;le++){const ie=Z.added[le];let Re=T.indexOf(ie);if(Re===-1){for(let Ue=0;Ue<_.length;Ue++)if(Ue>=T.length){T.push(ie),Re=Ue;break}else if(T[Ue]===null){T[Ue]=ie,Re=Ue;break}if(Re===-1)break}const re=_[Re];re&&re.connect(ie)}}function V(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let le=Z.near,ie=Z.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),D.near=b.near=A.near=le,D.far=b.far=A.far=ie,(L!==D.near||N!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,N=D.far),D.layers.mask=Z.layers.mask|6,A.layers.mask=D.layers.mask&-5,b.layers.mask=D.layers.mask&-3;const Re=Z.parent,re=D.cameras;V(D,Re);for(let Ue=0;Ue<re.length;Ue++)V(re[Ue],Re);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),w===null&&Z.isPerspectiveCamera&&(w={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,D,Re)};function Y(Z,le,ie){ie===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(ie.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ja*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&c===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return v[Z]};let J=null;function ce(Z,le){if(h=le.getViewerPose(u||a),d=le,h!==null){const ie=h.views;c!==null&&(e.setRenderTargetFramebuffer(M,c.framebuffer),e.setRenderTarget(M));let Re=!1;ie.length!==D.cameras.length&&(D.cameras.length=0,Re=!0);for(let Ie=0;Ie<ie.length;Ie++){const Be=ie[Ie];let je=null;if(c!==null)je=c.getViewport(Be);else{const fe=p.getViewSubImage(f,Be);je=fe.viewport,Ie===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let ne=C[Ie];ne===void 0&&(ne=new tn,ne.layers.enable(Ie),ne.viewport=new Mt,C[Ie]=ne),ne.matrix.fromArray(Be.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Be.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(je.x,je.y,je.width,je.height),Ie===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Re===!0&&D.cameras.push(ne)}const re=i.enabledFeatures;if(re&&re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){p=n.getBinding();const Ie=p.getDepthInformation(ie[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,i.renderState)}if(re&&re.includes("camera-access")&&g){e.state.unbindTexture(),p=n.getBinding();for(let Ie=0;Ie<ie.length;Ie++){const Be=ie[Ie].camera;if(Be){let je=v[Be];je||(je=new Nc,v[Be]=je);const ne=p.getCameraImage(Be);je.sourceTexture=ne}}}}for(let ie=0;ie<_.length;ie++){const Re=T[ie],re=_[ie];Re!==null&&re!==void 0&&re.update(Re,le,u||a)}J&&J(Z,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),d=null}const we=new Kc;we.setAnimationLoop(ce),this.setAnimationLoop=function(Z){J=Z},this.dispose=function(){}}}const Tg=new pt,ah=new Xe;ah.set(-1,0,0,0,1,0,0,0,1);function Eg(r,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,Wc(r)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function i(m,v,S,E,M){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?s(m,v):v.isMeshLambertMaterial?(s(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(s(m,v),p(m,v)):v.isMeshPhongMaterial?(s(m,v),h(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(s(m,v),f(m,v),v.isMeshPhysicalMaterial&&c(m,v,M)):v.isMeshMatcapMaterial?(s(m,v),d(m,v)):v.isMeshDepthMaterial?s(m,v):v.isMeshDistanceMaterial?(s(m,v),g(m,v)):v.isMeshNormalMaterial?s(m,v):v.isLineBasicMaterial?(a(m,v),v.isLineDashedMaterial&&o(m,v)):v.isPointsMaterial?l(m,v,S,E):v.isSpriteMaterial?u(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===Yt&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===Yt&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);const S=e.get(v),E=S.envMap,M=S.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ah),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function a(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function o(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,S,E){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*S,m.scale.value=E*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function u(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function p(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function f(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function c(m,v,S){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Yt&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,v){v.matcap&&(m.matcap.value=v.matcap)}function g(m,v){const S=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ag(r,e,t,n){let i={},s={};function a(S,E){const M=E.program;n.uniformBlockBinding(S,M,i[S.id])}function o(S,E){let M=i[S.id];M===void 0&&(d(S),M=l(S),i[S.id]=M,S.addEventListener("dispose",m));const _=E.program;n.updateUBOMapping(S,_);const T=e.render.frame;s[S.id]!==T&&(u(S),s[S.id]=T)}function l(S){const E=r.createBuffer(),M=S.__size,_=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,M,_),r.bindBuffer(r.UNIFORM_BUFFER,null),E}function u(S){const E=i[S.id],M=S.uniforms,_=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let T=0,x=M.length;T<x;T++){const y=M[T];if(Array.isArray(y))for(let w=0,A=y.length;w<A;w++)h(y[w],T,w,_);else h(y,T,0,_)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(S,E,M,_){if(f(S,E,M,_)===!0){const T=S.__offset,x=S.value;if(Array.isArray(x)){let y=0;for(let w=0;w<x.length;w++){const A=x[w],b=g(A,!0);p(A,S.__data,y),y+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,S.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,S.__data)}}function p(S,E,M){typeof S=="number"||typeof S=="boolean"?E[M]=S:S.isMatrix3?(E[M]=S.elements[0],E[M+1]=S.elements[1],E[M+2]=S.elements[2],E[M+3]=0,E[M+4]=S.elements[3],E[M+5]=S.elements[4],E[M+6]=S.elements[5],E[M+7]=0,E[M+8]=S.elements[6],E[M+9]=S.elements[7],E[M+10]=S.elements[8],E[M+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-M),M):S.toArray(E,M)}function f(S,E,M,_){const T=S.value,x=E+"_"+M;if(Array.isArray(T)){_[x]===void 0&&(_[x]=[]);const y=_[x];let w=!1;for(let A=0;A<T.length;A++)c(T[A],y,A)===!0&&(w=!0);return w}return c(T,_,x)}function c(S,E,M){if(E[M]===void 0)return typeof S=="number"||typeof S=="boolean"?E[M]=S:ArrayBuffer.isView(S)?E[M]=S.slice():E[M]=S.clone(),!0;{const _=E[M];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return E[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(_.equals(S)===!1)return _.copy(S),!0}}return!1}function d(S){const E=S.uniforms;let M=0;const _=16;for(let x=0,y=E.length;x<y;x++){const w=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,b=w.length;A<b;A++){const C=w[A],D=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(E[x])||Array.isArray(C.value);let N=M;for(let U=0,X=D.length;U<X;U++){const V=D[U],Y=g(V,L),J=M%_,ce=J%Y.boundary,we=J+ce;M+=ce,we!==0&&_-we<Y.storage&&(M+=_-we),U===0&&(N=M),M+=Y.storage}const H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((M-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}const T=M%_;return T>0&&(M+=_-T),S.__size=M,S.__cache={},this}function g(S,E){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(S){const E=S.target;E.removeEventListener("dispose",m),r.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function v(){for(const S in i)r.deleteBuffer(i[S]);i={},s={}}return{bind:a,update:o,dispose:v}}const wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gn=null;function bg(){return gn===null&&(gn=new Lc(wg,16,16,oi,Mn),gn.name="DFG_LUT",gn.minFilter=Jt,gn.magFilter=Jt,gn.wrapS=Ln,gn.wrapT=Ln,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}class oh{constructor(e={}){const{canvas:t=du(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:c=sn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=c,m=new Set([go,mo,po]),v=new Set([sn,Sn,ms,Hi,ho,uo]),S=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let _=null,T=null;const x=[],y=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let b=!1,C=null,D=null,L=null,N=null;this._outputColorSpace=Ht;let H=0,U=0,X=null,V=-1,Y=null;const J=new Mt,ce=new Mt;let we=null;const Z=new We(0);let le=0,ie=t.width,Re=t.height,re=1,Ue=null,nt=null;const Ie=new Mt(0,0,ie,Re),Be=new Mt(0,0,ie,Re);let je=!1;const ne=new vs,fe=new _o;let ue=!1,be=!1;const me=new pt,He=new O,De=new Mt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function rt(){return X===null?re:1}let z=n;function yt(P,B){return t.getContext(P,B)}let Ye,ut,ge,mt,Fe,Ge,I,R,k,se,te,de,ye,Q,j,ve,F,ee,K,xe,he,pe,Oe;try{const P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oo}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Te,!1),z===null){const B="webgl2";if(z=yt(B,P),z===null)throw yt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(P){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),lt("WebGLRenderer: "+P.message),P}function Ke(){Ye=new Lm(z),Ye.init(),he=new xg(z,Ye),ut=new ym(z,Ye,e,he),ge=new gg(z,Ye),ut.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),D=z.createFramebuffer(),L=z.createFramebuffer(),N=z.createFramebuffer(),mt=new Nm(z),Fe=new ng,Ge=new vg(z,Ye,ge,Fe,ut,he,mt),I=new Pm(A),R=new Ff(z),pe=new xm(z,R),k=new Im(z,R,mt,pe),se=new Fm(z,k,R,pe,mt),ee=new Um(z,ut,Ge),j=new Sm(Fe),te=new tg(A,I,Ye,ut,pe,j),de=new Eg(A,Fe),ye=new sg,Q=new hg(Ye),F=new vm(A,I,ge,se,d,l),ve=new mg(A,se,ut),Oe=new Ag(z,mt,ut,ge),K=new _m(z,Ye,mt),xe=new Dm(z,Ye,mt),mt.programs=te.programs,A.capabilities=ut,A.extensions=Ye,A.properties=Fe,A.renderLists=ye,A.shadowMap=ve,A.state=ge,A.info=mt}g!==sn&&(w=new Bm(g,t.width,t.height,o,i,s));const oe=new Mg(A,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const P=Ye.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ye.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(P){P!==void 0&&(re=P,this.setSize(ie,Re,!1))},this.getSize=function(P){return P.set(ie,Re)},this.setSize=function(P,B,q=!0){if(oe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=P,Re=B,t.width=Math.floor(P*re),t.height=Math.floor(B*re),q===!0&&(t.style.width=P+"px",t.style.height=B+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(ie*re,Re*re).floor()},this.setDrawingBufferSize=function(P,B,q){ie=P,Re=B,re=q,t.width=Math.floor(P*q),t.height=Math.floor(B*q),this.setViewport(0,0,P,B)},this.setEffects=function(P){if(g===sn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let B=0;B<P.length;B++)if(P[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(J)},this.getViewport=function(P){return P.copy(Ie)},this.setViewport=function(P,B,q,G){P.isVector4?Ie.set(P.x,P.y,P.z,P.w):Ie.set(P,B,q,G),ge.viewport(J.copy(Ie).multiplyScalar(rt()).round())},this.getScissor=function(P){return P.copy(Be)},this.setScissor=function(P,B,q,G){P.isVector4?Be.set(P.x,P.y,P.z,P.w):Be.set(P,B,q,G),ge.scissor(ce.copy(Be).multiplyScalar(rt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(P){ge.setScissorTest(je=P)},this.setOpaqueSort=function(P){Ue=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(P=!0,B=!0,q=!0){let G=0;if(P){let W=!1;if(X!==null){const Se=X.texture.format;W=m.has(Se)}if(W){const Se=X.texture.type,Ce=v.has(Se),_e=F.getClearColor(),Ae=F.getClearAlpha(),Ne=_e.r,qe=_e.g,it=_e.b;Ce?(S[0]=Ne,S[1]=qe,S[2]=it,S[3]=Ae,z.clearBufferuiv(z.COLOR,0,S)):(E[0]=Ne,E[1]=qe,E[2]=it,E[3]=Ae,z.clearBufferiv(z.COLOR,0,E))}else G|=z.COLOR_BUFFER_BIT}B&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),F.dispose(),ye.dispose(),Q.dispose(),Ge.dispose(),Fe.dispose(),I.dispose(),se.dispose(),k.dispose(),pe.dispose(),Oe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",No),oe.removeEventListener("sessionend",Uo),$n.stop()};function ze(P){P.preventDefault(),xr("WebGLRenderer: Context Lost."),b=!0}function Je(){xr("WebGLRenderer: Context Restored."),b=!1;const P=mt.autoReset,B=ve.enabled,q=ve.autoUpdate,G=ve.needsUpdate,W=ve.type;Ke(),mt.autoReset=P,ve.enabled=B,ve.autoUpdate=q,ve.needsUpdate=G,ve.type=W}function Te(P){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ft(P){const B=P.target;B.removeEventListener("dispose",ft),Pt(B)}function Pt(P){Fn(P),Fe.remove(P)}function Fn(P){const B=Fe.get(P).programs;B!==void 0&&(B.forEach(function(q){te.releaseProgram(q)}),P.isShaderMaterial&&te.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,q,G,W,Se){B===null&&(B=Ze);const Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=mh(P,B,q,G,W);ge.setMaterial(G,Ce);let Ae=q.index,Ne=1;if(G.wireframe===!0){if(Ae=k.getWireframeAttribute(q),Ae===void 0)return;Ne=2}const qe=q.drawRange,it=q.attributes.position;let Pe=qe.start*Ne,st=(qe.start+qe.count)*Ne;Se!==null&&(Pe=Math.max(Pe,Se.start*Ne),st=Math.min(st,(Se.start+Se.count)*Ne)),Ae!==null?(Pe=Math.max(Pe,0),st=Math.min(st,Ae.count)):it!=null&&(Pe=Math.max(Pe,0),st=Math.min(st,it.count));const At=st-Pe;if(At<0||At===1/0)return;pe.setup(W,G,_e,q,Ae);let vt,gt=K;if(Ae!==null&&(vt=R.get(Ae),gt=xe,gt.setIndex(vt)),W.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*rt()),gt.setMode(z.LINES)):gt.setMode(z.TRIANGLES);else if(W.isLine){let Ft=G.linewidth;Ft===void 0&&(Ft=1),ge.setLineWidth(Ft*rt()),W.isLineSegments?gt.setMode(z.LINES):W.isLineLoop?gt.setMode(z.LINE_LOOP):gt.setMode(z.LINE_STRIP)}else W.isPoints?gt.setMode(z.POINTS):W.isSprite&&gt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ft=W._multiDrawStarts,Le=W._multiDrawCounts,Gt=W._multiDrawCount,ht=Ae?R.get(Ae).bytesPerElement:1,Qn=Fe.get(G).currentProgram.getUniforms();for(let Ot=0;Ot<Gt;Ot++)Qn.setValue(z,"_gl_DrawID",Ot),gt.render(Ft[Ot]/ht,Le[Ot])}else if(W.isInstancedMesh)gt.renderInstances(Pe,At,W.count);else if(q.isInstancedBufferGeometry){const Ft=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Le=Math.min(q.instanceCount,Ft);gt.renderInstances(Pe,At,Le)}else gt.render(Pe,At)};function Do(P,B,q,G){C!==null&&P.isNodeMaterial&&C.setObject(G,P),ue===!0&&j.setState(P,q,!1),P.transparent===!0&&P.side===nn&&P.forceSinglePass===!1?(P.side=Yt,P.needsUpdate=!0,Zi(P,B,G),P.side=ai,P.needsUpdate=!0,Zi(P,B,G),P.side=nn):Zi(P,B,G)}this.compile=function(P,B,q=null){q===null&&(q=P),C!==null&&C.renderStart(P,B,q),T=Q.get(q),T.init(B),y.push(T),q.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),P!==q&&P.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),be=this.localClippingEnabled,ue=j.init(this.clippingPlanes,be),ue===!0&&j.setGlobalState(this.clippingPlanes,B),C!==null&&ve.render(T.state.shadowsArray,q,B);const G=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Se=W.material;if(Se)if(Array.isArray(Se))for(let Ce=0;Ce<Se.length;Ce++){const _e=Se[Ce];Do(_e,q,B,W),G.add(_e)}else Do(Se,q,B,W),G.add(Se)}),T=y.pop(),C!==null&&C.renderEnd(),G},this.compileAsync=function(P,B,q=null){const G=this.compile(P,B,q);return new Promise(W=>{function Se(){if(G.forEach(function(Ce){const Ae=Fe.get(Ce).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(Ce)}),G.size===0){W(P);return}setTimeout(Se,10)}Ye.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Pr=null;function dh(P){Pr&&Pr(P)}function No(){$n.stop()}function Uo(){$n.start()}const $n=new Kc;$n.setAnimationLoop(dh),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(P){Pr=P,oe.setAnimationLoop(P),P===null?$n.stop():$n.start()},oe.addEventListener("sessionstart",No),oe.addEventListener("sessionend",Uo),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;C!==null&&C.renderStart(P,B);const q=oe.enabled===!0&&oe.isPresenting===!0,G=w!==null&&(X===null||q)&&w.begin(A,X);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,B,X),T=Q.get(P,y.length),T.init(B),T.state.textureUnits=Ge.getTextureUnits(),y.push(T),me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?fe.setFromArrayCamera(B):ne.setFromProjectionMatrix(me,dn,B.reversedDepth),be=this.localClippingEnabled,ue=j.init(this.clippingPlanes,be),_=ye.get(P,x.length),_.init(),x.push(_),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Ce=A.xr.getDepthSensingMesh();Ce!==null&&Lr(Ce,B,-1/0,A.sortObjects)}Lr(P,B,0,A.sortObjects),_.finish(),C!==null&&C.updateLights(T.state.lightsArray),A.sortObjects===!0&&_.sort(Ue,nt),et=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,et&&F.addToRenderList(_,P),this.info.autoReset===!0&&this.info.reset(),ue===!0&&j.beginShadows();const W=T.state.shadowsArray;if(ve.render(W,P,B),ue===!0&&j.endShadows(),(G&&w.hasRenderPass())===!1){const Ce=_.opaque,_e=_.transmissive;if(T.setupLights(),B.isArrayCamera){const Ae=B.cameras;if(_e.length>0)for(let Ne=0,qe=Ae.length;Ne<qe;Ne++){const it=Ae[Ne];Oo(Ce,_e,P,it)}et&&F.render(P);for(let Ne=0,qe=Ae.length;Ne<qe;Ne++){const it=Ae[Ne];Fo(_,P,it,it.viewport)}}else _e.length>0&&Oo(Ce,_e,P,B),et&&F.render(P),Fo(_,P,B)}X!==null&&U===0&&(Ge.updateMultisampleRenderTarget(X),Ge.updateRenderTargetMipmap(X)),G&&w.end(A),P.isScene===!0&&P.onAfterRender(A,P,B),pe.resetDefaultState(),V=-1,Y=null,y.pop(),y.length>0?(T=y[y.length-1],Ge.setTextureUnits(T.state.textureUnits),ue===!0&&j.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?_=x[x.length-1]:_=null,C!==null&&C.renderEnd()};function Lr(P,B,q,G){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){const Ce=B.isArrayCamera?fe:ne;if(!P.frustumCulled||P.intersectsFrustum(Ce)){G&&De.setFromMatrixPosition(P.matrixWorld).applyMatrix4(me);const _e=se.update(P),Ae=P.material;Ae.visible&&_.push(P,_e,Ae,q,De.z,null,B)}}else if(P.isMesh||P.isLine||P.isPoints){const Ce=B.isArrayCamera?fe:ne;if(!P.frustumCulled||P.intersectsFrustum(Ce)){const _e=se.update(P),Ae=P.material;if(G&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),De.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),De.copy(_e.boundingSphere.center)),De.applyMatrix4(P.matrixWorld).applyMatrix4(me)),Array.isArray(Ae)){const Ne=_e.groups;for(let qe=0,it=Ne.length;qe<it;qe++){const Pe=Ne[qe],st=Ae[Pe.materialIndex];st&&st.visible&&_.push(P,_e,st,q,De.z,Pe,B)}}else Ae.visible&&_.push(P,_e,Ae,q,De.z,null,B)}}}const Se=P.children;for(let Ce=0,_e=Se.length;Ce<_e;Ce++)Lr(Se[Ce],B,q,G)}function Fo(P,B,q,G){const{opaque:W,transmissive:Se,transparent:Ce}=P;T.setupLightsView(q),ue===!0&&j.setGlobalState(A.clippingPlanes,q),G&&ge.viewport(J.copy(G)),W.length>0&&Es(W,B,q),Se.length>0&&Es(Se,B,q),Ce.length>0&&Es(Ce,B,q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Oo(P,B,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){const Pe=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new yn(1,1,{generateMipmaps:!0,type:Pe?Mn:sn,minFilter:Yn,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const Se=T.state.transmissionRenderTarget[G.id],Ce=G.viewport||J;Se.setSize(Ce.z*A.transmissionResolutionScale,Ce.w*A.transmissionResolutionScale);const _e=A.getRenderTarget(),Ae=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(Z),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),et&&F.render(q);const qe=A.toneMapping;A.toneMapping=Dn;const it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),ue===!0&&j.setGlobalState(A.clippingPlanes,G),Es(P,q,G),Ge.updateMultisampleRenderTarget(Se),Ge.updateRenderTargetMipmap(Se),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let st=0,At=B.length;st<At;st++){const vt=B[st],{object:gt,geometry:Ft,material:Le,group:Gt}=vt;if(Le.side===nn&&gt.layers.test(G.layers)){const ht=Le.side;Le.side=Yt,Le.needsUpdate=!0,Bo(gt,q,G,Ft,Le,Gt),Le.side=ht,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ge.updateMultisampleRenderTarget(Se),Ge.updateRenderTargetMipmap(Se))}A.setRenderTarget(_e,Ae,Ne),A.setClearColor(Z,le),it!==void 0&&(G.viewport=it),A.toneMapping=qe}function Es(P,B,q){const G=B.isScene===!0?B.overrideMaterial:null;for(let W=0,Se=P.length;W<Se;W++){const Ce=P[W],{object:_e,geometry:Ae,group:Ne}=Ce;let qe=Ce.material;qe.allowOverride===!0&&G!==null&&(qe=G),_e.layers.test(q.layers)&&Bo(_e,B,q,Ae,qe,Ne)}}function Bo(P,B,q,G,W,Se){C!==null&&W.isNodeMaterial&&C.setObject(P,W),P.onBeforeRender(A,B,q,G,W,Se),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(A,B,q,G,P,Se),W.transparent===!0&&W.side===nn&&W.forceSinglePass===!1?(W.side=Yt,W.needsUpdate=!0,A.renderBufferDirect(q,B,G,W,P,Se),W.side=ai,W.needsUpdate=!0,A.renderBufferDirect(q,B,G,W,P,Se),W.side=nn):A.renderBufferDirect(q,B,G,W,P,Se),P.onAfterRender(A,B,q,G,W,Se)}function zo(P){let B=0;for(const q of P)q.texture!==null&&B++;return B}function Zi(P,B,q){B.isScene!==!0&&(B=Ze);const G=Fe.get(P),W=T.state.lights,Se=T.state.shadowsArray,Ce=W.state.version,_e=te.getParameters(P,W.state,Se,B,q,T.state.lightProbeGridArray),Ae=te.getProgramCacheKey(_e);let Ne=G.programs;G.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?B.environment:null,G.fog=B.fog;const qe=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;G.envMap=I.get(P.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,Ne===void 0&&(P.addEventListener("dispose",ft),Ne=new Map,G.programs=Ne,G.programVariants=new Map);let it=Ne.get(Ae);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===Ce)return Vo(P,_e),it}else _e.uniforms=te.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,q,_e),P.onBeforeCompile(_e,A),it=te.acquireProgram(_e,Ae),Ne.set(Ae,it),G.uniforms=_e.uniforms;const Pe=G.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Pe.clippingPlanes=j.uniform),Vo(P,_e),G.needsLights=vh(P),G.lightsStateVersion=Ce,G.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.sunLights.value=W.state.sun,Pe.sunLightShadows.value=W.state.sunShadow,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.sunShadowMatrix.value=W.state.sunShadowMatrix,Pe.sunShadowCascade.value=W.state.sunShadowCascade,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=zo(T.state.lightProbeGridArray),G.currentProgram=it,G.uniformsList=null,it}function ph(P,B,q,G,W){const Se=Fe.get(P),Ce=Se.currentProgram.id+","+G+","+W;let _e=Se.programVariants.get(Ce);return _e===void 0?(_e=Zi(P,B,q),Se.programVariants.set(Ce,_e)):(Se.currentProgram=_e,Se.uniformsList=null,Se.outputColorSpace=G,Se.toneMapping=W),_e}function Ho(P){if(P.uniformsList===null){const B=P.currentProgram.getUniforms();P.uniformsList=hr.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function Vo(P,B){const q=Fe.get(P);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function mh(P,B,q,G,W){B.isScene!==!0&&(B=Ze),Ge.resetTextureUnits();const Se=B.fog,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?B.environment:null,_e=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:at.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ne=I.get(G.envMap||Ce,Ae),qe=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,it=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!q.morphAttributes.position,st=!!q.morphAttributes.normal,At=!!q.morphAttributes.color;let vt=Dn;G.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(vt=A.toneMapping);const gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ft=gt!==void 0?gt.length:0,Le=Fe.get(G),Gt=T.state.lights;if(ue===!0&&(be===!0||P!==Y)){const St=P===Y&&G.id===V;j.setState(G,P,St)}let ht=!1,Qn=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Gt.state.version||W.isBatchedMesh&&Le.batching===!1||!W.isBatchedMesh&&Le.batching===!0||W.isBatchedMesh&&Le.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Le.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Le.instancing===!1||!W.isInstancedMesh&&Le.instancing===!0||W.isSkinnedMesh&&Le.skinning===!1||!W.isSkinnedMesh&&Le.skinning===!0||W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null||Le.envMap!==Ne||G.fog===!0&&Le.fog!==Se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==j.numPlanes||Le.numIntersection!==j.numIntersection)||Le.vertexAlphas!==qe||Le.vertexTangents!==it||Le.morphTargets!==Pe||Le.morphNormals!==st||Le.morphColors!==At||Le.morphTargetsCount!==Ft||Le.numLightProbeGrids!==zo(T.state.lightProbeGridArray)?ht=!0:(Le.outputColorSpace!==_e||Le.toneMapping!==vt)&&(Qn=!0):(ht=!0,Le.__version=G.version);let Ot=Le.currentProgram;(ht===!0||Qn===!0)&&(Ot=Qn===!0?ph(G,B,W,_e,vt):Zi(G,B,W),C&&G.isNodeMaterial&&C.onUpdateProgram(G,Ot,Le));let As=!1,On=!1,jn=!1;const ot=Ot.getUniforms(),Dt=Le.uniforms;if(ge.useProgram(Ot.program)&&(As=!0,On=!0,jn=!0),G.id!==V&&(V=G.id,On=!0),As||Y!==P){ge.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",P.projectionMatrix),ot.setValue(z,"viewMatrix",P.matrixWorldInverse);const Lt=ot.map.cameraPosition;Lt!==void 0&&Lt.setValue(z,He.setFromMatrixPosition(P.matrixWorld)),ut.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ot.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),Y!==P&&(Y=P,On=!0,jn=!0)}if(Le.needsLights&&(Gt.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",Gt.state.sunShadowMap,Ge),Gt.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",Gt.state.directionalShadowMap,Ge),Gt.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",Gt.state.spotShadowMap,Ge),Gt.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",Gt.state.pointShadowMap,Ge)),W.isSkinnedMesh){ot.setOptional(z,W,"bindMatrix"),ot.setOptional(z,W,"bindMatrixInverse");const St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(z,"boneTexture",St.boneTexture,Ge))}W.isBatchedMesh&&(ot.setOptional(z,W,"batchingTexture"),ot.setValue(z,"batchingTexture",W._matricesTexture,Ge),ot.setOptional(z,W,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",W._indirectTexture,Ge),ot.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",W._colorsTexture,Ge));const on=q.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ee.update(W,q,Ot),(On||Le.receiveShadow!==W.receiveShadow)&&(Le.receiveShadow=W.receiveShadow,ot.setValue(z,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&B.environment!==null&&(Dt.envMapIntensity.value=B.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=bg()),On){if(ot.setValue(z,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&gh(Dt,jn),Se&&G.fog===!0&&de.refreshFogUniforms(Dt,Se),de.refreshMaterialUniforms(Dt,G,re,Re,T.state.transmissionRenderTarget[P.id]),Le.needsLights&&Le.numLightProbeGrids>0){const St=M;let Lt=0;for(const En of T.state.lightProbeGridArray)En.texture!==null&&(St.textures[Lt]=En.texture,St.min[Lt]=En.boundingBox.min,St.max[Lt]=En.boundingBox.max,St.resolution[Lt]=En.resolution,Lt++);for(const En in St)St[En].length=Lt;Dt.probesSH.value=St.textures,Dt.probesMin.value=St.min,Dt.probesMax.value=St.max,Dt.probesResolution.value=St.resolution}hr.upload(z,Ho(Le),Dt,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(hr.upload(z,Ho(Le),Dt,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ot.setValue(z,"center",W.center),ot.setValue(z,"modelViewMatrix",W.modelViewMatrix),ot.setValue(z,"normalMatrix",W.normalMatrix),ot.setValue(z,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const St=G.uniformsGroups;for(let Lt=0,En=St.length;Lt<En;Lt++){const ko=St[Lt];Oe.update(ko,Ot),Oe.bind(ko,Ot)}}return Ot}function gh(P,B){P.ambientLightColor.needsUpdate=B,P.lightProbe.needsUpdate=B,P.sunLights.needsUpdate=B,P.sunLightShadows.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function vh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(P,B,q){const G=Fe.get(P);G.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Fe.get(P.texture).__webglTexture=B,Fe.get(P.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,B){const q=Fe.get(P);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,q=0){X=P,H=B,U=q;let G=null,W=!1,Se=!1;if(P){const _e=Fe.get(P);if(_e.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),J.copy(P.viewport),ce.copy(P.scissor),we=P.scissorTest,ge.viewport(J),ge.scissor(ce),ge.setScissorTest(we),V=-1;return}else if(_e.__webglFramebuffer===void 0)Ge.setupRenderTarget(P);else if(_e.__hasExternalTextures)Ge.rebindTextures(P,Fe.get(P.texture).__webglTexture,Fe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const qe=P.depthTexture;if(_e.__boundDepthTexture!==qe){if(qe!==null&&Fe.has(qe)&&(P.width!==qe.image.width||P.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(P)}}const Ae=P.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);const Ne=Fe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?G=Ne[B][q]:G=Ne[B],W=!0):P.samples>0&&Ge.useMultisampledRTT(P)===!1?G=Fe.get(P).__webglMultisampledFramebuffer:Array.isArray(Ne)?G=Ne[q]:G=Ne,J.copy(P.viewport),ce.copy(P.scissor),we=P.scissorTest}else J.copy(Ie).multiplyScalar(re).floor(),ce.copy(Be).multiplyScalar(re).floor(),we=je;if(q!==0&&(G=D),ge.bindFramebuffer(z.FRAMEBUFFER,G)&&ge.drawBuffers(P,G),ge.viewport(J),ge.scissor(ce),ge.setScissorTest(we),W){const _e=Fe.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,q)}else if(Se){const _e=B;for(let Ae=0;Ae<P.textures.length;Ae++){const Ne=Fe.get(P.textures[Ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,q,_e)}}else if(P!==null&&q!==0){const _e=Fe.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,q)}V=-1};function Go(P){const B=Fe.get(P);return(B.__readFormat!==P.format||B.__readType!==P.type)&&(B.__readFormat=P.format,B.__readType=P.type,B.__formatReadable=ut.textureFormatReadable(P.format),B.__typeReadable=ut.textureTypeReadable(P.type)),B}this.readRenderTargetPixels=function(P,B,q,G,W,Se,Ce,_e=0){if(!(P&&P.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Fe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){ge.bindFramebuffer(z.FRAMEBUFFER,Ae);try{const Ne=P.textures[_e],qe=Ne.format,it=Ne.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);const Pe=Go(Ne);if(Pe.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-G&&q>=0&&q<=P.height-W&&z.readPixels(B,q,G,W,he.convert(qe),he.convert(it),Se)}finally{const Ne=X!==null?Fe.get(X).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(P,B,q,G,W,Se,Ce,_e=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Fe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(B>=0&&B<=P.width-G&&q>=0&&q<=P.height-W){ge.bindFramebuffer(z.FRAMEBUFFER,Ae);const Ne=P.textures[_e],qe=Ne.format,it=Ne.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);const Pe=Go(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(B,q,G,W,he.convert(qe),he.convert(it),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const At=X!==null?Fe.get(X).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,At);const vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await pu(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(st),z.deleteSync(vt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,B=null,q=0){const G=Math.pow(2,-q),W=Math.floor(P.image.width*G),Se=Math.floor(P.image.height*G),Ce=B!==null?B.x:0,_e=B!==null?B.y:0;Ge.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,Ce,_e,W,Se),ge.unbindTexture()},this.copyTextureToTexture=function(P,B,q=null,G=null,W=0,Se=0){let Ce,_e,Ae,Ne,qe,it,Pe,st,At;const vt=P.isCompressedTexture?P.mipmaps[Se]:P.image;if(q!==null)Ce=q.max.x-q.min.x,_e=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,qe=q.min.y,it=q.isBox3?q.min.z:0;else{const ot=Math.pow(2,-W);Ce=Math.floor(vt.width*ot),_e=Math.floor(vt.height*ot),P.isDataArrayTexture?Ae=vt.depth:P.isData3DTexture?Ae=Math.floor(vt.depth*ot):Ae=1,Ne=0,qe=0,it=0}G!==null?(Pe=G.x,st=G.y,At=G.z):(Pe=0,st=0,At=0);const gt=he.convert(B.format),Ft=he.convert(B.type);let Le;B.isData3DTexture?(Ge.setTexture3D(B,0),Le=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ge.setTexture2DArray(B,0),Le=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(B,0),Le=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const Gt=ge.getParameter(z.UNPACK_ROW_LENGTH),ht=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),Qn=ge.getParameter(z.UNPACK_SKIP_PIXELS),Ot=ge.getParameter(z.UNPACK_SKIP_ROWS),As=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Ne),ge.pixelStorei(z.UNPACK_SKIP_ROWS,qe),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,it);const On=P.isDataArrayTexture||P.isData3DTexture,jn=B.isDataArrayTexture||B.isData3DTexture;if(P.isDepthTexture){const ot=Fe.get(P),Dt=Fe.get(B),on=Fe.get(ot.__renderTarget),St=Fe.get(Dt.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,on.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Lt=0;Lt<Ae;Lt++)On&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(P).__webglTexture,W,it+Lt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(B).__webglTexture,Se,At+Lt)),z.blitFramebuffer(Ne,qe,Ne+Ce,qe+_e,Pe,st,Pe+Ce,st+_e,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||Fe.has(P)){const ot=Fe.get(P),Dt=Fe.get(B);ge.bindFramebuffer(z.READ_FRAMEBUFFER,L),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let on=0;on<Ae;on++)On?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,W,it+on):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,W),jn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.__webglTexture,Se,At+on):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,Se),W!==0?z.blitFramebuffer(Ne,qe,Ne+Ce,qe+_e,Pe,st,Pe+Ce,st+_e,z.COLOR_BUFFER_BIT,z.NEAREST):jn?z.copyTexSubImage3D(Le,Se,Pe,st,At+on,Ne,qe,Ce,_e):z.copyTexSubImage2D(Le,Se,Pe,st,Ne,qe,Ce,_e);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else jn?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Le,Se,Pe,st,At,Ce,_e,Ae,gt,Ft,vt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,Se,Pe,st,At,Ce,_e,Ae,gt,vt.data):z.texSubImage3D(Le,Se,Pe,st,At,Ce,_e,Ae,gt,Ft,vt):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,Pe,st,Ce,_e,gt,Ft,vt.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,Pe,st,vt.width,vt.height,gt,vt.data):z.texSubImage2D(z.TEXTURE_2D,Se,Pe,st,Ce,_e,gt,Ft,vt);ge.pixelStorei(z.UNPACK_ROW_LENGTH,Gt),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ht),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Qn),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Ot),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,As),Se===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),ge.unbindTexture()},this.initRenderTarget=function(P){Fe.get(P).__webglFramebuffer===void 0&&Ge.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ge.setTextureCube(P,0):P.isData3DTexture?Ge.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ge.setTexture2DArray(P,0):Ge.setTexture2D(P,0),ge.unbindTexture()},this.resetState=function(){H=0,U=0,X=null,ge.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class lh extends xo{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new _t;e.deleteAttribute("uv");const t=new Qe({side:Yt}),n=new Qe,i=new ri(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new Me(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Gu(e,n,6),o=new bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new Me(e,Pi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const u=new Me(e,Pi(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const h=new Me(e,Pi(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const p=new Me(e,Pi(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const f=new Me(e,Pi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const c=new Me(e,Pi(100));c.position.set(0,20,0),c.scale.set(1,.1,1),this.add(c)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Pi(r){return new Cf({color:0,emissive:16777215,emissiveIntensity:r})}const Ro=186,ch=884,hh=ch-Ro;function Li(r,e){return r/Er*e}function Ii(r,e){return(r-Ro)/hh*e}function Rg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(125, 211, 252, 0.55)"),n.addColorStop(.28,"rgba(56, 189, 248, 0.34)"),n.addColorStop(.62,"rgba(37, 99, 235, 0.14)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new yr(e);return i.colorSpace=Ht,i}function Cg(r){const n=document.createElement("canvas");n.width=1024,n.height=384;const i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,384);s.addColorStop(0,"#050712"),s.addColorStop(.5,r.id==="quantum"?"#0b0e18":r.id==="neon-gravity"?"#100820":"#0e0820"),s.addColorStop(1,"#04050c"),i.fillStyle=s,i.fillRect(0,0,1024,384);const a=i.createRadialGradient(1024*.5,384*.56,18,1024*.5,384*.56,360);r.id==="plasma"?(a.addColorStop(0,"rgba(192, 132, 252, 0.45)"),a.addColorStop(.45,"rgba(56, 189, 248, 0.18)"),a.addColorStop(1,"rgba(0, 0, 0, 0)")):r.id==="neon-gravity"?(a.addColorStop(0,"rgba(236, 72, 153, 0.45)"),a.addColorStop(.45,"rgba(34, 211, 238, 0.18)"),a.addColorStop(1,"rgba(0, 0, 0, 0)")):(a.addColorStop(0,"rgba(245, 197, 66, 0.42)"),a.addColorStop(.45,"rgba(0, 240, 255, 0.18)"),a.addColorStop(1,"rgba(0, 0, 0, 0)")),i.fillStyle=a,i.fillRect(0,0,1024,384),i.strokeStyle=r.primaryHex,i.lineWidth=4,i.strokeRect(18,18,988,348),i.strokeStyle=r.secondaryHex,i.globalAlpha=.55,i.lineWidth=2,i.strokeRect(30,30,964,324);for(let l=0;l<18;l++){const u=56+l*10,h=968-l*10,p=40+l*37%140;i.fillStyle=l%2===0?r.primaryHex:r.secondaryHex,i.globalAlpha=.18,i.fillRect(u,384/2-p/2,4,p),i.fillRect(h,384/2-p/2,4,p)}i.globalAlpha=1,i.save(),i.translate(1024/2,384*.58),i.strokeStyle=r.secondaryHex,i.globalAlpha=.32,i.lineWidth=2;for(let l=64;l<=136;l+=24)i.beginPath(),i.arc(0,0,l,0,Math.PI*2),i.stroke();i.restore(),i.textAlign="center",i.textBaseline="middle",i.shadowColor=r.primaryHex,i.shadowBlur=28,i.fillStyle="#ffffff",i.font="900 84px Orbitron, system-ui, sans-serif",i.fillText(r.name,1024/2,384*.42),i.shadowColor=r.secondaryHex,i.shadowBlur=14,i.fillStyle=r.secondaryHex,i.font="700 26px Orbitron, system-ui, sans-serif",i.fillText(r.subtitle,1024/2,384*.68),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,0.72)",i.font="600 18px Orbitron, system-ui, sans-serif",i.fillText(">>  "+r.badgeText+"  <<",1024/2,384*.84);const o=new yr(n);return o.colorSpace=Ht,o.anisotropy=4,o}function Pg(r){const n=document.createElement("canvas");n.width=1024,n.height=1408;const i=n.getContext("2d"),s=document.createElement("canvas");s.width=1024,s.height=1408;const a=s.getContext("2d");i.fillStyle=r.deckBg,i.fillRect(0,0,1024,1408),a.fillStyle="#000000",a.fillRect(0,0,1024,1408);const o=i.createRadialGradient(1024*.46,1408*.56,30,1024*.46,1408*.56,1408*.6);if(r.id==="plasma"?(o.addColorStop(0,"rgba(109, 40, 217, 0.24)"),o.addColorStop(.55,"rgba(14, 165, 233, 0.08)"),o.addColorStop(1,"rgba(5, 6, 14, 0.96)")):r.id==="neon-gravity"?(o.addColorStop(0,"rgba(236, 72, 153, 0.22)"),o.addColorStop(.55,"rgba(34, 211, 238, 0.10)"),o.addColorStop(1,"rgba(4, 5, 12, 0.96)")):(o.addColorStop(0,"rgba(245, 197, 66, 0.18)"),o.addColorStop(.5,"rgba(0, 240, 255, 0.10)"),o.addColorStop(1,"rgba(4, 6, 12, 0.98)")),i.fillStyle=o,i.fillRect(0,0,1024,1408),r.id==="plasma"){i.fillStyle="rgba(255,255,255,0.032)";for(let d=0;d<1408;d+=16)for(let g=0;g<1024;g+=16)(g+d)/16%2===0&&i.fillRect(g,d,8,8)}else if(r.id==="neon-gravity"){i.strokeStyle="rgba(34, 211, 238, 0.09)",i.lineWidth=1.5;for(let d=0;d<1024;d+=48)i.beginPath(),i.moveTo(d,0),i.lineTo(d,1408),i.stroke();for(let d=0;d<1408;d+=48)i.beginPath(),i.moveTo(0,d),i.lineTo(1024,d),i.stroke()}else{for(let d=0;d<240;d++){const g=d*197.3%1024,m=d*353.7%1408,v=d%3+.8;i.fillStyle=d%3===0?"rgba(245, 197, 66, 0.55)":"rgba(0, 240, 255, 0.45)",i.beginPath(),i.arc(g,m,v,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(245, 197, 66, 0.16)",i.lineWidth=2;for(let d=120;d<=440;d+=80)i.beginPath(),i.arc(Li(249,1024),Ii(520,1408),d,0,Math.PI*2),i.stroke()}const l=(d,g,m,v=.72)=>{for(const[S,E]of[[i,.9],[a,v]])S.save(),S.strokeStyle=g,S.globalAlpha=E,S.lineWidth=m,S.lineCap="round",S.lineJoin="round",S.shadowColor=g,S.shadowBlur=m*2.4,S.beginPath(),d.forEach((M,_)=>{const T=Li(M.x,1024),x=Ii(M.y,1408);_===0?S.moveTo(T,x):S.lineTo(T,x)}),S.stroke(),S.restore()};if(r.id==="plasma"){l([{x:136,y:270},{x:158,y:420},{x:196,y:540},{x:186,y:740}],"#38bdf8",8,.65),l([{x:362,y:270},{x:340,y:420},{x:302,y:540},{x:312,y:740}],"#a855f7",8,.65);for(let d=0;d<5;d++){const g=Li(64,1024),m=Ii(346+d*26,1408);for(const v of[i,a])v.save(),v.strokeStyle="#c084fc",v.lineWidth=5,v.globalAlpha=.72,v.beginPath(),v.ellipse(g,m,34,15,0,0,Math.PI*2),v.stroke(),v.restore()}}else r.id==="neon-gravity"?(l([{x:86,y:290},{x:182,y:410},{x:249,y:534},{x:174,y:734}],"#22d3ee",9,.75),l([{x:412,y:290},{x:316,y:410},{x:249,y:534},{x:324,y:734}],"#ec4899",9,.75)):(l([{x:120,y:262},{x:84,y:312},{x:132,y:374},{x:88,y:446},{x:112,y:518},{x:180,y:736}],"#00f0ff",8,.7),l([{x:378,y:262},{x:414,y:312},{x:366,y:374},{x:410,y:446},{x:386,y:518},{x:318,y:736}],"#f5c542",8,.65));for(const d of r.zones){const g=Li(d.x,1024),m=Ii(d.y,1408),v=d.radius/Er*1024*1.35,S="#"+d.color.toString(16).padStart(6,"0");for(const[M,_]of[[i,.92],[a,.72]]){M.save(),M.globalAlpha=_;const T=M.createRadialGradient(g,m,4,g,m,v);T.addColorStop(0,S),T.addColorStop(.5,S+"44"),T.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=T,M.beginPath(),M.arc(g,m,v,0,Math.PI*2),M.fill(),M.strokeStyle=S,M.lineWidth=4,M.beginPath(),M.arc(g,m,v*.78,0,Math.PI*2),M.stroke(),M.beginPath(),M.arc(g,m,v*.46,0,Math.PI*2),M.stroke(),M.restore()}i.save(),i.font="800 20px Orbitron, system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle";const E=i.measureText(d.label).width+24;i.fillStyle="rgba(5, 8, 18, 0.85)",i.strokeStyle=S,i.lineWidth=2.5,i.beginPath(),i.roundRect(g-E/2,m+v*.82-14,E,28,8),i.fill(),i.stroke(),i.fillStyle="#f8fafc",i.fillText(d.label,g,m+v*.82),i.restore()}const u=Li(Et.shooterCenterX,1024);for(let d=340;d<=740;d+=56){const g=Ii(d,1408);for(const m of[i,a])m.save(),m.strokeStyle=r.secondaryHex,m.globalAlpha=.42,m.lineWidth=4,m.beginPath(),m.moveTo(u-14,g+10),m.lineTo(u,g-6),m.lineTo(u+14,g+10),m.stroke(),m.restore()}const h=Li(Et.centerX,1024),p=Ii(842,1408);i.save(),i.textAlign="center",i.font="800 24px Orbitron, system-ui, sans-serif",i.fillStyle=r.primaryHex,i.fillText(r.name,h,p),i.restore();const f=new yr(n);f.colorSpace=Ht,f.anisotropy=4;const c=new yr(s);return c.colorSpace=Ht,c.anisotropy=4,{colorMap:f,emissiveMap:c,backglassMap:Cg(r),haloMap:Rg()}}const en=.02,uh=Er*.5,so=(Ro+ch)*.5,Di=Ni*en;function xt(r,e,t=0){return new O((r-uh)*en,t,(e-so)*en)}class Lg{constructor(e,t,n){$(this,"renderer");$(this,"scene");$(this,"camera");$(this,"container");$(this,"theme");$(this,"physics");$(this,"pmremGenerator");$(this,"envRenderTarget");$(this,"haloMap");$(this,"ballVisuals",new Map);$(this,"bumperVisuals",new Map);$(this,"targetVisuals",new Map);$(this,"slingshotMats",{});$(this,"slingshotPulse",{left:0,right:0});$(this,"leftFlipperGroup");$(this,"rightFlipperGroup");$(this,"plungerSpringMesh");$(this,"plungerRodMesh");$(this,"animatedSpinners",[]);$(this,"zeroGAuraMesh");$(this,"sparks",[]);$(this,"sparkGeo",new si(.055,6,6));$(this,"cameraMode","3d");$(this,"currentCamPos",new O(0,14.5,11.8));$(this,"currentCamLook",new O(0,-.3,.4));$(this,"shakeIntensity",0);$(this,"elapsed",0);$(this,"disposed",!1);this.container=e,this.theme=t,this.physics=n,this.renderer=new oh({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||393,e.clientHeight||851),this.renderer.toneMapping=Ar,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=!1,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new xo,this.scene.background=new We(263436),this.scene.fog=new br(263436,.016);const i=(e.clientWidth||393)/(e.clientHeight||851);this.camera=new tn(42,i,.1,80),this.pmremGenerator=new Xi(this.renderer),this.envRenderTarget=this.pmremGenerator.fromScene(new lh,.04),this.scene.environment=this.envRenderTarget.texture;const s=Pg(t);this.haloMap=s.haloMap,this.setupLights(),this.buildCabinetAndDeck(s.colorMap,s.emissiveMap,s.backglassMap),this.buildInlanesAndSlingshots(),this.buildThemeRails(),this.buildBumpers(),this.buildTargets(),this.buildFlippers(),this.buildPlunger(),this.buildCenterpieces(),this.snapCameraImmediate()}setupLights(){const e=new Xc(14412542,592664,.72);this.scene.add(e);const t=new Jc(16777215,1.35);t.position.set(4.5,16,7.5),this.scene.add(t);const n=new ri(this.theme.primaryColor,2.2,22,1.6);n.position.set(-4.6,3.8,-3.5),this.scene.add(n);const i=new ri(this.theme.secondaryColor,2.2,22,1.6);i.position.set(4.6,3.8,2),this.scene.add(i);const s=new ri(this.theme.primaryColor,1.8,16,1.8);s.position.set(0,4.6,-7.2),this.scene.add(s)}buildCabinetAndDeck(e,t,n){const i=Er*en,s=hh*en,a=new ki(i,s),o=new Qe({map:e,emissive:new We(16777215),emissiveMap:t,emissiveIntensity:.75,roughness:.34,metalness:.38}),l=new Me(a,o);l.rotation.x=-Math.PI/2,l.position.set(0,0,0),this.scene.add(l);const u=new _t(i+1,1.6,s+1.1),h=new Qe({color:this.theme.cabinetColor,metalness:.75,roughness:.32}),p=new Me(u,h);p.position.set(0,-.84,0),this.scene.add(p);const f=new Qe({color:this.theme.id==="quantum"?1446930:1119524,metalness:.85,roughness:.25}),c=new Qe({color:this.theme.trimColor,emissive:this.theme.trimColor,emissiveIntensity:this.theme.id==="quantum"?.35:.75,metalness:this.theme.trimMetalness,roughness:.2}),d=new Qe({color:this.theme.secondaryColor,emissive:this.theme.secondaryColor,emissiveIntensity:.85,metalness:.4,roughness:.2});for(const X of[-1,1]){const V=X*(i*.5+.28),Y=new Me(new _t(.56,1.15,s+.9),f);Y.position.set(V,.38,0),this.scene.add(Y);const J=new Me(new _t(.62,.12,s+.96),c);J.position.set(V,.98,0),this.scene.add(J);const ce=new Me(new _t(.08,.14,s-.5),X===-1?d:c);ce.position.set(X*(i*.5-.04),.48,0),this.scene.add(ce)}const g=new Me(new _t(i+1,1.12,.56),f);g.position.set(0,.35,s*.5+.28),this.scene.add(g);const m=new Me(new _t(i+1.04,.12,.62),c);m.position.set(0,.92,s*.5+.28),this.scene.add(m);const{archCenterX:v,archCenterY:S,archRx:E,archRy:M,dividerX:_}=Et,T=[];for(let X=0;X<=36;X++){const V=Math.PI+Math.PI*X/36,Y=v+Math.cos(V)*E,J=S+Math.sin(V)*M;T.push(xt(Y,J,.26))}const x=new Wn(T),y=new Me(new Pn(x,44,.14,10,!1),c);this.scene.add(y);const w=xt(_,as,.22),A=xt(_,848,.22),b=w.distanceTo(A),C=new Me(new _t(.18,.42,b),new Qe({color:3359061,metalness:.9,roughness:.2,emissive:this.theme.secondaryColor,emissiveIntensity:.18}));C.position.set(w.x,.21,(w.z+A.z)*.5),this.scene.add(C);const D=new xn;D.position.set(0,2.35,-s*.5-.55),D.rotation.x=.22;const L=new Me(new _t(i+1,3.85,.55),f);D.add(L);const N=new Me(new _t(i+1.06,3.92,.42),c);N.position.z=-.02,D.add(N);const H=new Me(new ki(i+.55,3.45),new kn({map:n}));H.position.z=.29,D.add(H),this.scene.add(D);const U=(X,V,Y,J,ce)=>{const we=xt(X,V,.2),Z=xt(Y,J,.2),le=we.distanceTo(Z),ie=Math.atan2(J-V,Y-X),Re=new Me(new _t(le,.36,.18),new Qe({color:1976635,metalness:.85,roughness:.22,emissive:ce,emissiveIntensity:.25}));Re.position.set((we.x+Z.x)*.5,.18,(we.z+Z.z)*.5),Re.rotation.y=-ie,this.scene.add(Re)};U(Et.leftWallX,738,158,838,this.theme.secondaryColor),U(Et.dividerX,738,340,838,this.theme.primaryColor)}buildInlanesAndSlingshots(){const e=new Qe({color:14870768,metalness:.95,roughness:.12});for(const t of this.physics.inlaneRails){const n=t.points.map(a=>xt(a.x,a.y,.24)),i=new Wn(n),s=new Me(new Pn(i,18,.085,8,!1),new Qe({color:13358561,metalness:.92,roughness:.16,emissive:t.side==="left"?this.theme.secondaryColor:this.theme.primaryColor,emissiveIntensity:.35}));this.scene.add(s);for(const a of n){const o=new Me(new Qt(.1,.12,.34,12),e);o.position.set(a.x,.17,a.z),this.scene.add(o)}}for(const t of this.physics.slingshotPolygons){const n=new Mr,i=xt(t.vertices[0].x,t.vertices[0].y,0);n.moveTo(i.x,-i.z);for(let f=1;f<t.vertices.length;f++){const c=xt(t.vertices[f].x,t.vertices[f].y,0);n.lineTo(c.x,-c.z)}n.closePath();const s=new To(n,{depth:.34,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});s.rotateX(-Math.PI/2);const a=t.side==="left"?this.theme.secondaryColor:this.theme.primaryColor,o=new Qe({color:1448750,metalness:.7,roughness:.25,emissive:a,emissiveIntensity:.52});this.slingshotMats[t.side]=o;const l=new Me(s,o);l.position.y=.02,this.scene.add(l);const u=[...t.vertices,t.vertices[0]].map(f=>xt(f.x,f.y,.22)),h=new Wn(u),p=new Me(new Pn(h,20,.045,6,!1),new kn({color:a}));this.scene.add(p)}}buildThemeRails(){const e=new Qe({color:15857145,metalness:.96,roughness:.1});this.theme.id==="quantum"&&this.buildQuantumRamps();for(const t of this.theme.rails){if(this.theme.id==="quantum"&&t.elevated)continue;const n=t.elevated?.58:.26,i=t.points.map(l=>xt(l.x,l.y,n)),s=new Wn(i),a=new Qe({color:t.color,emissive:t.color,emissiveIntensity:t.elevated?.72:.45,metalness:.75,roughness:.18,transparent:!!t.elevated,opacity:t.elevated?.72:1}),o=new Me(new Pn(s,Math.max(16,t.points.length*10),t.elevated?.11:.09,10,!1),a);this.scene.add(o);for(const l of[0,i.length-1]){const u=i[l],h=new Me(new Qt(.08,.1,n,10),e);h.position.set(u.x,n*.5,u.z),this.scene.add(h)}}}buildQuantumRamps(){const e=new Qe({color:16106818,emissive:16106818,emissiveIntensity:.3,metalness:.92,roughness:.22}),t=new Qe({color:61695,emissive:61695,emissiveIntensity:.9,metalness:.35,roughness:.18}),n=new Rf({color:12580607,emissive:55551,emissiveIntensity:.12,transparent:!0,opacity:.2,metalness:.05,roughness:.05,side:nn,depthWrite:!1}),i=da,s=i.map(c=>xt(c.x,c.y,c.h)),a=new Wn(s,!1,"catmullrom",.5),o=260,l=.36;this.scene.add(new Me(new Pn(a,o,l,18,!1),n));const u=a.getSpacedPoints(o),h=c=>{const d=u[Math.max(0,c-1)],g=u[Math.min(u.length-1,c+1)],m=g.x-d.x,v=g.z-d.z,S=Math.hypot(m,v)||1;return{x:-v/S,z:m/S}};for(const c of[-1,1]){const d=u.map((g,m)=>{const v=h(m);return new O(g.x+v.x*(l+.015)*c,g.y,g.z+v.z*(l+.015)*c)});this.scene.add(new Me(new Pn(new Wn(d),o,.035,8,!1),t))}const p=a.computeFrenetFrames(o,!1);for(let c=4;c<o-2;c+=11){const d=u[c],g=new Me(new jt(l+.03,.028,8,28),e),m=p.tangents[c];if(g.quaternion.setFromUnitVectors(new O(0,0,1),m.clone().normalize()),g.position.copy(d),this.scene.add(g),(c-4)%33===0&&d.y>.45){const v=d.y-l*.8,S=new Me(new Qt(.04,.065,v,10),e);S.position.set(d.x,v*.5,d.z),this.scene.add(S);const E=new Me(new Qt(.1,.11,.05,12),e);E.position.set(d.x,.025,d.z),this.scene.add(E)}}for(const c of[0,24]){const d=i[c],g=xt(d.x,d.y,d.h),m=new Me(new jt(l+.05,.04,8,28),e),v=c===0?a.getTangent(0):a.getTangent(24/(i.length-1));m.quaternion.setFromUnitVectors(new O(0,0,1),v.clone().normalize()),m.position.copy(g),this.scene.add(m)}const f=new kn({color:61695,transparent:!0,opacity:.8,side:nn});for(const c of[78,420])for(let d=0;d<2;d++){const g=xt(c,700+d*30,.02),m=new Mr;m.moveTo(0,-.13),m.lineTo(.12,.08),m.lineTo(.04,.08),m.lineTo(.04,.16),m.lineTo(-.04,.16),m.lineTo(-.04,.08),m.lineTo(-.12,.08),m.closePath();const v=new Me(new Ao(m),f);v.rotation.x=-Math.PI/2,v.position.set(g.x,.02,g.z),this.scene.add(v)}}buildBumpers(){const e=new Qe({color:14870768,metalness:.95,roughness:.12});for(const t of this.theme.bumpers){const n=t.radius*en,i=xt(t.x,t.y,0),s=new xn;s.position.copy(i);const a=t.shape==="hex"?6:24,o=new Me(new Qt(n*1.06,n*1.15,.16,a),e);o.position.y=.08,s.add(o);const l=new Qe({color:t.color,emissive:t.color,emissiveIntensity:.85,metalness:.4,roughness:.2}),u=new Me(new jt(n*.95,.06,10,a),l);u.rotation.x=Math.PI/2,u.position.y=.26,s.add(u);const h=new Qe({color:t.shape==="orb"?t.color:1449010,emissive:t.accent,emissiveIntensity:t.shape==="orb"?.65:.55,metalness:t.shape==="orb"?.92:.65,roughness:.18});if(t.shape==="orb"){const p=new Me(new si(n*.84,20,20),h);p.position.y=.46,s.add(p);const f=new Me(new jt(n*1.08,.025,8,28),l);f.position.y=.46,f.rotation.x=.9,s.add(f),this.animatedSpinners.push({obj:f,sx:.4,sy:1.8,sz:.6})}else{const p=new Me(new Qt(n*.88,n*.96,.26,a),h);p.position.y=.36,s.add(p);const f=new Me(new si(n*.45,14,14),l);f.position.y=.5,f.scale.y=.55,s.add(f)}if(this.theme.id==="neon-gravity"&&t.label){const p=new Qt(n*1.25,n*1.25,.08,6,1,!0),f=new kn({color:t.color,wireframe:!0,transparent:!0,opacity:.72}),c=new Me(p,f);c.position.y=1.35,c.rotation.x=Math.PI/2,s.add(c),this.animatedSpinners.push({obj:c,sx:0,sy:0,sz:1.2,baseY:1.35,bob:.12})}this.scene.add(s),this.bumperVisuals.set(t.id,{group:s,capMat:h,ringMat:l,pulse:0,baseY:0})}}buildTargets(){for(const e of this.theme.targets){const t=new _t(e.width*en,.32,e.height*en*1.15),n=new Qe({color:e.color,emissive:e.color,emissiveIntensity:.55,metalness:.5,roughness:.22}),i=new Me(t,n),s=xt(e.x,e.y,.16);i.position.copy(s),i.rotation.y=-(e.angleDeg*Math.PI)/180,this.scene.add(i),this.targetVisuals.set(e.id,{mesh:i,mat:n,hit:!1,flash:0})}}buildFlippers(){const e=(t,n)=>{const i=new xn,s=xt(t.pivotX,t.pivotY,.22);i.position.copy(s);const a=t.length*en,o=t.thickness*en,l=new Qe({color:this.theme.id==="quantum"?16106818:1976635,metalness:.88,roughness:.18,emissive:n,emissiveIntensity:.28}),u=new Me(new _t(a,.26,o*.9),l);u.position.x=a*.5,i.add(u);const h=new Qe({color:n,emissive:n,emissiveIntensity:.82,roughness:.25,metalness:.2}),p=new Me(new _t(a+.04,.14,o*1.06),h);p.position.x=a*.5,i.add(p);const f=new Qe({color:16317180,metalness:.96,roughness:.1}),c=new Me(new Qt(o*.62,o*.68,.34,16),f);i.add(c);const d=new Me(new Qt(o*.42,o*.46,.28,14),h);return d.position.x=a,i.add(d),this.scene.add(i),i};this.leftFlipperGroup=e(Zt.left,this.theme.secondaryColor),this.rightFlipperGroup=e(Zt.right,this.theme.primaryColor)}buildPlunger(){const e=(Et.shooterCenterX-uh)*en,t=(Et.shooterRestY+34-so)*en,n=[],i=7,s=70;for(let u=0;u<=s;u++){const h=u/s,p=h*i*Math.PI*2;n.push(new O(Math.cos(p)*.13,Math.sin(p)*.13,h*1.15))}const a=new Pn(new Wn(n),64,.025,6,!1),o=new Qe({color:14870768,metalness:.95,roughness:.14});this.plungerSpringMesh=new Me(a,o),this.plungerSpringMesh.position.set(e,.22,t-.15),this.scene.add(this.plungerSpringMesh);const l=new Qe({color:this.theme.secondaryColor,emissive:this.theme.secondaryColor,emissiveIntensity:.65,metalness:.7,roughness:.2});this.plungerRodMesh=new Me(new Qt(.16,.16,.22,16),l),this.plungerRodMesh.rotation.x=Math.PI/2,this.plungerRodMesh.position.set(e,.22,t-.18),this.scene.add(this.plungerRodMesh)}buildCenterpieces(){if(this.theme.id==="plasma"){const e=xt(249,250,.85),t=new xn;t.position.copy(e);const n=new Me(new Ss(.32,1),new Qe({color:12616956,emissive:11032055,emissiveIntensity:.8,wireframe:!0})),i=new Me(new jt(.55,.04,10,32),new Qe({color:3718648,emissive:3718648,emissiveIntensity:.8}));t.add(n,i),this.scene.add(t),this.animatedSpinners.push({obj:n,sx:.8,sy:1.5,sz:.4}),this.animatedSpinners.push({obj:i,sx:1.2,sy:.5,sz:.9});const s=new Me(new jt(.42,.045,10,28),new Qe({color:12616956,emissive:11032055,emissiveIntensity:.85}));s.position.copy(xt(428,508,.08)),s.rotation.x=Math.PI/2,this.scene.add(s),this.animatedSpinners.push({obj:s,sx:0,sy:0,sz:2.2})}else if(this.theme.id==="neon-gravity"){const e=new xn;e.position.copy(xt(249,416,.55));const t=new Me(new jt(.62,.035,10,32),new Qe({color:15485081,emissive:15485081,emissiveIntensity:.8})),n=new Me(new jt(.45,.035,10,28),new Qe({color:2282478,emissive:2282478,emissiveIntensity:.8}));e.add(t,n),this.scene.add(e),this.animatedSpinners.push({obj:t,sx:1.3,sy:.9,sz:.4}),this.animatedSpinners.push({obj:n,sx:-.7,sy:1.6,sz:.8});const i=new Me(new Eo(.55,.78,32),new kn({color:2282478,transparent:!0,opacity:.25,side:nn}));i.rotation.x=-Math.PI/2,i.position.copy(xt(249,534,.04)),this.scene.add(i),this.zeroGAuraMesh=i}else{const e=new Me(new Ss(.54,1),new Qe({color:16106818,emissive:16106818,emissiveIntensity:.55,metalness:.92,roughness:.18,wireframe:!0}));e.position.copy(xt(249,242,.95)),this.scene.add(e),this.animatedSpinners.push({obj:e,sx:.35,sy:.9,sz:.25,baseY:.95,bob:.08});const t=new Me(new jt(.54,.04,10,32),new Qe({color:61695,emissive:61695,emissiveIntensity:.75}));t.position.copy(xt(249,442,.07)),t.rotation.x=Math.PI/2,this.scene.add(t),this.animatedSpinners.push({obj:t,sx:0,sy:0,sz:1.6});const n=new Me(new jt(.66,.05,10,32),new Qe({color:16106818,emissive:16106818,emissiveIntensity:.65,metalness:.9,roughness:.2}));n.position.copy(xt(249,588,.07)),n.rotation.x=Math.PI/2,this.scene.add(n),this.animatedSpinners.push({obj:n,sx:0,sy:0,sz:-1.8})}}createBallVisual(e=!1){const t=new Me(new si(Di,28,28),new Qe({color:e?16106818:12770815,metalness:e?.92:.94,roughness:e?.16:.1,emissive:new We(e?14260754:2460159),emissiveIntensity:e?.42:.38}));this.scene.add(t);const n=new Cc({map:this.haloMap,color:e?16172115:6333946,transparent:!0,opacity:e?.3:.28,blending:ur,depthWrite:!1}),i=new Bu(n);i.scale.set(Di*4.4,Di*4.4,1),this.scene.add(i);const s=new ri(e?16106818:3718648,1.05,3.1,2);this.scene.add(s);const a=26,o=a*2,l=new Float32Array(o*3),u=new Float32Array(o*3),h=[];for(let d=0;d<a-1;d++){const g=d*2,m=g+1,v=g+2,S=g+3;h.push(g,m,v,m,S,v)}const p=new Ut;p.setAttribute("position",new pn(l,3)),p.setAttribute("color",new pn(u,3)),p.setIndex(h),p.setDrawRange(0,0);const f=new kn({vertexColors:!0,transparent:!0,opacity:.4,blending:ur,depthWrite:!1,side:nn}),c=new Me(p,f);return c.frustumCulled=!1,this.scene.add(c),{mesh:t,halo:i,light:s,trailMesh:c,trailGeo:p,gold:e}}updateBallTrail(e,t){const n=Math.min(t.length,26);if(n<2){e.trailGeo.setDrawRange(0,0);return}const i=e.trailGeo.getAttribute("position"),s=e.trailGeo.getAttribute("color"),a=Di*.72;for(let o=0;o<n;o++){const l=t[o],u=t[Math.max(0,o-1)],h=t[Math.min(n-1,o+1)];let p=h.x-u.x,f=h.y-u.y;const c=Math.hypot(p,f)||1;p/=c,f/=c;const d=-f,g=p,m=o/(n-1),v=Di*.78*Math.pow(m,.75),S=a+(l.h||0),E=xt(l.x,l.y,S),M=o*2;i.setXYZ(M,E.x+d*v,S,E.z+g*v),i.setXYZ(M+1,E.x-d*v,S,E.z-g*v);const _=Math.pow(m,1.45);let T=(.12+.14*m)*_,x=(.38+.38*m)*_,y=(.85+.15*m)*_;e.gold&&(T=(.85+.15*m)*_,x=(.58+.2*m)*_,y=(.12+.12*m)*_),s.setXYZ(M,T,x,y),s.setXYZ(M+1,T,x,y)}i.needsUpdate=!0,s.needsUpdate=!0,e.trailGeo.setDrawRange(0,(n-1)*6)}triggerBumperPulse(e,t,n,i){const s=this.bumperVisuals.get(e);s&&(s.pulse=1),this.spawnSparks(t,n,i,10),this.addCameraShake(.08)}triggerSlingshotPulse(e,t,n){this.slingshotPulse[e]=1;const i=e==="left"?this.theme.secondaryColor:this.theme.primaryColor;this.spawnSparks(t,n,i,8),this.addCameraShake(.06)}triggerTargetHit(e,t,n,i){const s=this.targetVisuals.get(e);s&&(s.hit=!0,s.flash=1,s.mesh.position.y=.07),this.spawnSparks(t,n,i,7)}resetTargets(){for(const e of this.targetVisuals.values())e.hit=!1,e.flash=.6,e.mesh.position.y=.16}spawnSparks(e,t,n,i=12){const s=xt(e,t,.28),a=new kn({color:n});for(let o=0;o<i;o++){const l=Math.random()*Math.PI*2,u=1.8+Math.random()*3.8,h=new Me(this.sparkGeo,a);h.position.copy(s),this.scene.add(h),this.sparks.push({mesh:h,vx:Math.cos(l)*u,vy:1.6+Math.random()*2.8,vz:Math.sin(l)*u,life:0,maxLife:.26+Math.random()*.22})}}addCameraShake(e){this.shakeIntensity=Math.min(.24,this.shakeIntensity+e)}setCameraMode(e){this.cameraMode=e}getCameraMode(){return this.cameraMode}getTargetCamera(){const e=this.container.clientWidth||393,t=this.container.clientHeight||851,i=e/t<.78;return this.cameraMode==="high"?i?{pos:new O(0,31.5,8.6),look:new O(0,.4,-.9)}:{pos:new O(0,19.6,5.9),look:new O(0,.4,-.8)}:i?{pos:new O(0,26.4,19.4),look:new O(0,.6,-1.1)}:{pos:new O(0,15.8,12.7),look:new O(0,.5,-1.1)}}snapCameraImmediate(){const e=this.getTargetCamera();this.currentCamPos.copy(e.pos),this.currentCamLook.copy(e.look),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentCamLook)}resize(){if(this.disposed)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}render(e,t){if(this.disposed)return;this.elapsed+=e,this.leftFlipperGroup.rotation.y=-this.physics.leftFlipperAngle,this.rightFlipperGroup.rotation.y=-this.physics.rightFlipperAngle;const n=this.physics.plungerPower;this.plungerSpringMesh.scale.z=1-n*.55;const i=(Et.shooterRestY+34-so)*en-.18;this.plungerRodMesh.position.z=i+n*.58;const s=new Set;for(const h of t){s.add(h.id);let p=this.ballVisuals.get(h.id);p||(p=this.createBallVisual(!!h.gold),this.ballVisuals.set(h.id,p));const f=xt(h.body.position.x,h.body.position.y,Di+(h.height||0));p.mesh.position.copy(f),p.halo.position.set(f.x,f.y+.04,f.z),p.light.position.set(f.x,f.y+.35,f.z),p.mesh.rotation.x+=h.body.velocity.y*e*.55,p.mesh.rotation.z-=h.body.velocity.x*e*.55,this.updateBallTrail(p,h.trail)}for(const[h,p]of this.ballVisuals.entries())s.has(h)||(this.scene.remove(p.mesh,p.halo,p.light,p.trailMesh),p.mesh.geometry.dispose(),p.mesh.material.dispose(),p.halo.material.dispose(),p.trailGeo.dispose(),p.trailMesh.material.dispose(),this.ballVisuals.delete(h));for(const h of this.bumperVisuals.values())if(h.pulse>0){h.pulse=Math.max(0,h.pulse-e*5.2);const p=1+h.pulse*.22;h.group.scale.set(p,1+h.pulse*.35,p),h.ringMat.emissiveIntensity=.85+h.pulse*1.4,h.capMat.emissiveIntensity=.55+h.pulse*1.1}else h.group.scale.set(1,1,1);for(const h of["left","right"])if(this.slingshotPulse[h]>0){this.slingshotPulse[h]=Math.max(0,this.slingshotPulse[h]-e*5.5);const p=this.slingshotMats[h];p&&(p.emissiveIntensity=.52+this.slingshotPulse[h]*1.5)}for(const h of this.targetVisuals.values())h.flash>0&&(h.flash=Math.max(0,h.flash-e*3.5),h.mat.emissiveIntensity=(h.hit?.95:.55)+h.flash*1.2);for(const h of this.animatedSpinners)h.obj.rotation.x+=h.sx*e,h.obj.rotation.y+=h.sy*e,h.obj.rotation.z+=h.sz*e,h.baseY!==void 0&&h.bob&&(h.obj.position.y=h.baseY+Math.sin(this.elapsed*2.6)*h.bob);if(this.zeroGAuraMesh){const h=this.physics.isZeroGActive(),p=this.zeroGAuraMesh.material;p.opacity=h?.52+Math.sin(this.elapsed*8)*.16:.18+Math.sin(this.elapsed*2.5)*.06;const f=h?1.18+Math.sin(this.elapsed*6)*.08:1;this.zeroGAuraMesh.scale.set(f,f,1)}for(let h=this.sparks.length-1;h>=0;h--){const p=this.sparks[h];if(p.life+=e,p.life>=p.maxLife){this.scene.remove(p.mesh),this.sparks.splice(h,1);continue}p.vy-=9.5*e,p.mesh.position.x+=p.vx*e,p.mesh.position.y=Math.max(.05,p.mesh.position.y+p.vy*e),p.mesh.position.z+=p.vz*e;const f=1-p.life/p.maxLife;p.mesh.scale.setScalar(f)}const a=this.getTargetCamera(),o=Math.min(1,e*6.5);this.currentCamPos.lerp(a.pos,o),this.currentCamLook.lerp(a.look,o);let l=0,u=0;this.shakeIntensity>.002?(l=(Math.random()-.5)*this.shakeIntensity,u=(Math.random()-.5)*this.shakeIntensity,this.shakeIntensity*=Math.pow(.04,e)):this.shakeIntensity=0,this.camera.position.set(this.currentCamPos.x+l,this.currentCamPos.y+u,this.currentCamPos.z),this.camera.lookAt(this.currentCamLook),this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0;for(const e of this.sparks)this.scene.remove(e.mesh);this.sparks=[],this.sparkGeo.dispose(),this.scene.traverse(e=>{if(e instanceof Me){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n&&typeof n.dispose=="function"&&n.dispose()}}),this.haloMap.dispose(),this.envRenderTarget.dispose(),this.pmremGenerator.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}class Ig{constructor(e,t,n){$(this,"theme");$(this,"physics");$(this,"view");$(this,"audio");$(this,"onHudUpdate");$(this,"score",0);$(this,"bestScore",0);$(this,"ballNumber",1);$(this,"totalBalls",3);$(this,"multiplier",1);$(this,"ballSaveRemaining",0);$(this,"targetsHitSet",new Set);$(this,"energyPct",20);$(this,"eventText","PULL PLUNGER TO LAUNCH");$(this,"eventTimer",0);$(this,"gameOver",!1);$(this,"multiballCooldown",0);$(this,"rafId",0);$(this,"lastFrameMs",0);$(this,"accumulator",0);$(this,"disposed",!1);$(this,"rampLevels",{left:1,right:1});$(this,"loop",e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(.001,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;const n=1/60;for(this.accumulator+=t;this.accumulator>=n;)this.physics.stepFixed(n),this.accumulator-=n;if(this.ballSaveRemaining>0&&!this.physics.hasBallInShooter()){const i=Math.ceil(this.ballSaveRemaining);this.ballSaveRemaining=Math.max(0,this.ballSaveRemaining-t),Math.ceil(this.ballSaveRemaining)!==i&&this.emitHud()}this.multiballCooldown>0&&(this.multiballCooldown=Math.max(0,this.multiballCooldown-t)),this.eventTimer>0&&(this.eventTimer-=t,this.eventTimer<=0&&!this.gameOver&&(this.eventText=this.physics.hasBallInShooter()?"HOLD LAUNCH TO SHOOT":this.theme.badgeText,this.emitHud())),this.view.render(t,this.physics.balls)});this.theme=qt[t],this.onHudUpdate=n,this.bestScore=ro(t),this.audio=this.theme.createAudio(),this.physics=new ao(this.theme,{onBumperHit:(i,s,a,o,l,u)=>this.handleBumperHit(i,s,a,o,l,u),onSlingshotHit:(i,s,a)=>this.handleSlingshotHit(i,s,a),onTargetHit:(i,s,a,o)=>this.handleTargetHit(i,s,a,o),onZoneTrigger:(i,s)=>this.handleZoneTrigger(i,s),onBallDrained:(i,s)=>this.handleBallDrained(s),onLaunch:i=>this.handleLaunch(i),onRampRide:i=>this.handleRampRide(i.side,i.label),onRampComplete:i=>this.handleRampComplete(i.label)}),this.view=new Lg(e,this.theme,this.physics),this.startNewGame(),this.exposeDebugHook(),this.lastFrameMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}exposeDebugHook(){window.__PINBALL_3D__={tableId:this.theme.id,getState:()=>({tableId:this.theme.id,score:this.score,bestScore:this.bestScore,ballNumber:this.ballNumber,multiplier:this.multiplier,cameraMode:this.view.getCameraMode(),ballCount:this.physics.balls.length,balls:this.physics.balls.map(e=>({id:e.id,x:e.body.position.x,y:e.body.position.y,vx:e.body.velocity.x,vy:e.body.velocity.y,inPlayfield:e.inPlayfield,trailLen:e.trail.length,riding:!!e.ride,gold:!!e.gold,height:Number(e.height.toFixed(3))}))}),launchNow:(e=.85)=>{this.physics.plungerPower=e,this.physics.releasePlunger()},flipLeft:e=>this.setLeftFlipper(e),flipRight:e=>this.setRightFlipper(e),toggleCamera:()=>this.toggleCameraMode(),testDropBall:(e,t)=>{this.physics.clearAllBalls(),this.ballSaveRemaining=0,this.gameOver=!1,this.physics.spawnBallInPlayfield(e,t,.25,.4)},triggerMultiballTest:()=>this.triggerMultiball(),shootRampTest:e=>{this.physics.clearAllBalls(),this.ballSaveRemaining=30,this.gameOver=!1;const t=e==="left"?96:402;this.physics.spawnBallInPlayfield(t,720,0,-17)},restitutionInfo:()=>this.physics.getRestitutionInfo(),slingStats:()=>({kicks:this.physics.slingshotKicks,backTouches:this.physics.slingshotBackTouches}),dropBallVel:(e,t,n,i)=>{this.physics.clearAllBalls(),this.ballSaveRemaining=30,this.gameOver=!1,this.physics.spawnBallInPlayfield(e,t,n,i)},flippers:(e,t)=>{this.physics.leftFlipperPressed=e,this.physics.rightFlipperPressed=t},stepSim:e=>{const t=.016666666666666666;for(let n=0;n<e;n++)this.physics.stepFixed(t)}}}startNewGame(){this.score=0,this.ballNumber=1,this.multiplier=1,this.targetsHitSet.clear(),this.view.resetTargets(),this.energyPct=20,this.gameOver=!1,this.ballSaveRemaining=0,this.physics.clearAllBalls(),this.physics.spawnBallInShooter(),this.setEvent("BALL 1 READY · HOLD LAUNCH"),this.emitHud()}addScore(e){const t=Math.floor(e*this.multiplier);this.score+=t,this.score>this.bestScore&&(this.bestScore=bh(this.theme.id,this.score))}setEvent(e,t=2.4){this.eventText=e,this.eventTimer=t}handleLaunch(e){this.audio.unlock(),this.audio.plungerLaunch(e),this.ballSaveRemaining=this.theme.ballSaveSeconds,this.setEvent("LAUNCH! BALL SAVE "+this.theme.ballSaveSeconds+"S"),this.emitHud()}handleBumperHit(e,t,n,i,s,a){this.audio.bumperHit(t),this.view.triggerBumperPulse(e,n,i,s),this.addScore(a),this.energyPct=Math.min(100,this.energyPct+6),this.emitHud()}handleSlingshotHit(e,t,n){this.audio.slingshotHit(),this.view.triggerSlingshotPulse(e,t,n),this.addScore(this.theme.scoreScale*8),this.emitHud()}handleTargetHit(e,t,n,i){this.targetsHitSet.add(e),this.audio.targetHit(this.targetsHitSet.size),this.view.triggerTargetHit(e,t,n,i),this.addScore(this.theme.scoreScale*15),this.energyPct=Math.min(100,this.energyPct+8),this.targetsHitSet.size>=this.theme.targets.length?(this.targetsHitSet.clear(),this.view.resetTargets(),this.multiplier=Math.min(8,this.multiplier+1),this.addScore(this.theme.scoreScale*100),this.setEvent("ALL TARGETS! "+this.multiplier+"X MULTIBALL!",3.2),this.triggerMultiball()):this.setEvent("TARGET "+this.targetsHitSet.size+"/"+this.theme.targets.length),this.emitHud()}handleRampRide(e,t){const n=this.rampLevels[e];this.rampLevels[e]=Math.min(9,n+1),this.audio.zoneHit("ramp"),this.addScore(this.theme.scoreScale*25*n),this.energyPct=Math.min(100,this.energyPct+10),this.view.addCameraShake(.05),this.setEvent(t+" LEVEL "+n+"!",2.2),this.emitHud()}handleRampComplete(e){this.theme.id==="quantum"&&(this.setEvent(e+" RUN COMPLETE! GOLD MULTIBALL!",3),this.triggerMultiball(),this.emitHud())}handleZoneTrigger(e,t){this.audio.zoneHit(e.kind),this.view.spawnSparks(e.x,e.y,e.color,16),this.view.addCameraShake(.1),this.addScore(e.score),this.energyPct=Math.min(100,this.energyPct+18),e.kind==="wormhole"?(this.multiplier=Math.min(8,this.multiplier+1),this.physics.captureBallInWormhole(t,e.x,e.y,.6),this.setEvent("WORMHOLE LOCK! "+this.multiplier+"X BOOST")):e.kind==="core"&&this.theme.id==="neon-gravity"?(this.physics.captureBallForGravityEject(t,e.x,e.y,.4),this.audio.slingshotHit(),this.view.spawnSparks(e.x,e.y,e.color,28),this.setEvent("GRAVITY EJECT!",2.2)):e.kind==="zerog"?(this.physics.activateZeroG(7.5),this.setEvent("ZERO-G FIELD ACTIVE!")):e.kind==="gate"&&this.theme.id==="quantum"?(this.multiplier=Math.min(8,this.multiplier+1),this.setEvent("ENTANGLED GATE "+this.multiplier+"X! GOLD MULTIBALL!",3),this.triggerMultiball()):e.kind==="gate"?(this.multiplier=Math.min(8,this.multiplier+1),this.setEvent("ENTANGLED GATE "+this.multiplier+"X!")):e.kind==="collapse"?(this.setEvent("COLLAPSE WELL GOLD MULTIBALL!",3),this.triggerMultiball()):e.kind==="core"&&this.energyPct>=75&&this.multiballCooldown<=0?(this.energyPct=20,this.setEvent(e.label+" MULTIBALL!",3.2),this.triggerMultiball()):this.setEvent(e.label+"!"),this.emitHud()}triggerMultiball(){const e=this.theme.id==="quantum"?4:3;if(this.physics.balls.length>=e)return;this.multiballCooldown=10,this.audio.multiball(),this.view.addCameraShake(.18),this.view.spawnSparks(Et.centerX,460,this.theme.secondaryColor,26);const t=Math.min(e-1,e-this.physics.balls.length),n=this.theme.id==="quantum",i=[-6.5,6.5,0];for(let s=0;s<t;s++)this.physics.spawnBallInPlayfield(Et.centerX+(s===0?-18:s===1?18:0),440+(s===2?-40:0),i[s],s===2?-12:-9.5,n)}handleBallDrained(e){if(e>0){this.emitHud();return}if(this.ballSaveRemaining>0){this.audio.ballSave(),this.setEvent("BALL SAVED! RE-LAUNCH",2.6),this.physics.spawnBallInShooter(),this.emitHud();return}this.audio.drain(),this.ballNumber<this.totalBalls?(this.ballNumber++,this.multiplier=1,this.physics.spawnBallInShooter(),this.setEvent("BALL "+this.ballNumber+" READY · HOLD LAUNCH",2.8)):(this.gameOver=!0,this.setEvent("GAME OVER · TAP REPLAY",10)),this.emitHud()}setLeftFlipper(e){this.audio.unlock(),e&&!this.physics.leftFlipperPressed?this.audio.flipperUp():!e&&this.physics.leftFlipperPressed&&this.audio.flipperDown(),this.physics.leftFlipperPressed=e}setRightFlipper(e){this.audio.unlock(),e&&!this.physics.rightFlipperPressed?this.audio.flipperUp():!e&&this.physics.rightFlipperPressed&&this.audio.flipperDown(),this.physics.rightFlipperPressed=e}startPlunger(){if(this.audio.unlock(),this.gameOver){this.startNewGame();return}this.physics.hasBallInShooter()?this.physics.plungerCharging=!0:this.nudge()}endPlunger(){this.physics.plungerCharging&&this.physics.releasePlunger()}nudge(e=0){this.audio.unlock(),this.audio.nudge(),this.physics.nudgeTable(e),this.view.addCameraShake(.11),this.setEvent("TABLE NUDGE!",1.1),this.emitHud()}toggleCameraMode(){const e=this.view.getCameraMode()==="3d"?"high":"3d";return this.view.setCameraMode(e),this.emitHud(),e}toggleMute(){const e=this.audio.toggleMute();return this.emitHud(),e}resize(){this.view.resize()}emitHud(){this.onHudUpdate({tableId:this.theme.id,score:this.score,bestScore:this.bestScore,ballNumber:this.ballNumber,totalBalls:this.totalBalls,multiplier:this.multiplier,activeBalls:this.physics.balls.length,ballInShooter:this.physics.hasBallInShooter(),ballSaveRemaining:Math.ceil(this.ballSaveRemaining),targetsHit:this.targetsHitSet.size,targetsTotal:this.theme.targets.length,energyPct:Math.round(this.energyPct),zeroGActive:this.physics.isZeroGActive(),eventText:this.eventText,gameOver:this.gameOver,cameraMode:this.view.getCameraMode(),muted:this.audio.isMuted()})}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.audio.dispose?.(),this.physics.dispose(),this.view.dispose()}}class Dg{constructor(e){$(this,"renderer");$(this,"scene");$(this,"camera");$(this,"container");$(this,"pmrem");$(this,"envRT");$(this,"cabinetGroup",new xn);$(this,"trimMat");$(this,"secondaryMat");$(this,"coreMesh");$(this,"ringMesh");$(this,"rimLight1");$(this,"rimLight2");$(this,"orbBall");$(this,"targetPrimary",new We(qt.plasma.primaryColor));$(this,"targetSecondary",new We(qt.plasma.secondaryColor));$(this,"rafId",0);$(this,"lastMs",0);$(this,"elapsed",0);$(this,"disposed",!1);$(this,"loop",e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const n=Math.min(1,t*4.5);this.trimMat.color.lerp(this.targetPrimary,n),this.trimMat.emissive.lerp(this.targetPrimary,n),this.secondaryMat.color.lerp(this.targetSecondary,n),this.secondaryMat.emissive.lerp(this.targetSecondary,n),this.rimLight1.color.lerp(this.targetPrimary,n),this.rimLight2.color.lerp(this.targetSecondary,n),this.coreMesh.material.emissive.lerp(this.targetPrimary,n),this.cabinetGroup.rotation.y=Math.sin(this.elapsed*.45)*.55,this.coreMesh.rotation.y+=t*1.1,this.coreMesh.rotation.x+=t*.5,this.ringMesh.rotation.z+=t*.9;const i=this.elapsed*1.9;this.orbBall.position.set(Math.cos(i)*1.05,.52,.45+Math.sin(i)*1.05),this.renderer.render(this.scene,this.camera)});this.container=e,this.renderer=new oh({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||393,e.clientHeight||851),this.renderer.toneMapping=Ar,this.renderer.toneMappingExposure=1.15,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new xo,this.scene.background=new We(263436),this.scene.fog=new br(263436,.04);const t=(e.clientWidth||393)/(e.clientHeight||851);this.camera=new tn(42,t,.1,60),this.camera.position.set(0,4.4,8.6),this.camera.lookAt(0,.2,0),this.pmrem=new Xi(this.renderer),this.envRT=this.pmrem.fromScene(new lh,.04),this.scene.environment=this.envRT.texture,this.buildShowcase(),this.lastMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}buildShowcase(){const e=new Xc(14412542,592664,.65);this.scene.add(e);const t=new Jc(16777215,1.2);t.position.set(4,9,6),this.scene.add(t),this.rimLight1=new ri(qt.plasma.primaryColor,3,18),this.rimLight1.position.set(-4,3,2),this.scene.add(this.rimLight1),this.rimLight2=new ri(qt.plasma.secondaryColor,3,18),this.rimLight2.position.set(4,3,-2),this.scene.add(this.rimLight2),this.trimMat=new Qe({color:qt.plasma.primaryColor,emissive:qt.plasma.primaryColor,emissiveIntensity:.72,metalness:.88,roughness:.2}),this.secondaryMat=new Qe({color:qt.plasma.secondaryColor,emissive:qt.plasma.secondaryColor,emissiveIntensity:.75,metalness:.6,roughness:.2});const n=new Qe({color:724506,metalness:.82,roughness:.28}),i=new Me(new _t(3.4,.65,5.4),n);this.cabinetGroup.add(i);for(const l of[-1,1]){const u=new Me(new _t(.18,.26,5.46),l<0?this.secondaryMat:this.trimMat);u.position.set(l*1.72,.36,0),this.cabinetGroup.add(u)}const s=new Me(new _t(3.45,2.2,.45),n);s.position.set(0,1.35,-2.55),this.cabinetGroup.add(s);const a=new Me(new _t(3.55,2.28,.35),this.trimMat);a.position.set(0,1.35,-2.58),this.cabinetGroup.add(a);const o=[[-.75,-.75],[.75,-.75],[0,.1]];for(const[l,u]of o){const h=new Me(new Qt(.28,.32,.26,16),this.secondaryMat);h.position.set(l,.46,u),this.cabinetGroup.add(h)}this.coreMesh=new Me(new Ss(.55,1),new Qe({color:16777215,emissive:qt.plasma.primaryColor,emissiveIntensity:.7,wireframe:!0})),this.coreMesh.position.set(0,1.35,-.2),this.cabinetGroup.add(this.coreMesh),this.ringMesh=new Me(new jt(1.05,.045,10,36),this.secondaryMat),this.ringMesh.position.set(0,.42,.5),this.ringMesh.rotation.x=Math.PI/2,this.cabinetGroup.add(this.ringMesh),this.orbBall=new Me(new si(.18,22,22),new Qe({color:12770815,metalness:.94,roughness:.1,emissive:2460159,emissiveIntensity:.38})),this.cabinetGroup.add(this.orbBall);for(const l of[-1,1]){const u=new Me(new _t(.95,.16,.2),this.trimMat);u.position.set(l*.58,.42,1.85),u.rotation.y=l*-.45,this.cabinetGroup.add(u)}this.cabinetGroup.rotation.x=.16,this.cabinetGroup.position.y=.35,this.scene.add(this.cabinetGroup)}setPreviewTable(e){const t=qt[e];this.targetPrimary.setHex(t.primaryColor),this.targetSecondary.setHex(t.secondaryColor)}resize(){if(this.disposed)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.scene.traverse(e=>{if(e instanceof Me){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n?.dispose?.()}}),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}function ir(r){return Math.floor(r).toLocaleString("en-US")}function tc(){const r=window.location.hash.replace(/^#/,"").trim().toLowerCase(),e=new URLSearchParams(window.location.search).get("table")?.trim().toLowerCase()??"",t=r||e;return t==="plasma"||t==="neon-gravity"||t==="quantum"?t:null}class Ng{constructor(e){$(this,"root");$(this,"hubShowcase",null);$(this,"activeTable",null);$(this,"activeTableId",null);$(this,"fullscreenTried",!1);$(this,"actionPointerActive",!1);$(this,"actionReleaseCleanup",null);$(this,"leftPointers",new Set);$(this,"rightPointers",new Set);$(this,"scoreEl",null);$(this,"bestEl",null);$(this,"ballEl",null);$(this,"multEl",null);$(this,"tickerEl",null);$(this,"camBtn",null);$(this,"sfxBtn",null);$(this,"actionBtn",null);$(this,"gameOverOverlay",null);$(this,"gameOverScoreEl",null);$(this,"handleResize",()=>{this.hubShowcase?.resize(),this.activeTable?.resize()});$(this,"handleHashChange",()=>{const e=tc();e&&e!==this.activeTableId?this.openTable(e,!1):!e&&this.activeTableId!==null&&this.openHub(!1)});$(this,"handleKeyDown",e=>{if(!this.activeTable||e.repeat)return;const t=e.key.toLowerCase();t==="z"||t==="arrowleft"||t==="a"?(e.preventDefault(),this.activeTable.setLeftFlipper(!0)):t==="/"||t==="arrowright"||t==="d"?(e.preventDefault(),this.activeTable.setRightFlipper(!0)):t===" "||t==="arrowdown"?(e.preventDefault(),this.activeTable.startPlunger()):t==="shift"||t==="w"||t==="arrowup"?(e.preventDefault(),this.activeTable.nudge()):t==="c"?this.activeTable.toggleCameraMode():t==="m"&&this.activeTable.toggleMute()});$(this,"handleKeyUp",e=>{if(!this.activeTable)return;const t=e.key.toLowerCase();t==="z"||t==="arrowleft"||t==="a"?this.activeTable.setLeftFlipper(!1):t==="/"||t==="arrowright"||t==="d"?this.activeTable.setRightFlipper(!1):(t===" "||t==="arrowdown")&&this.activeTable.endPlunger()});this.root=e,window.addEventListener("resize",this.handleResize),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("hashchange",this.handleHashChange);const t=tc();t?this.openTable(t,!1):this.openHub(!1)}tryAutoFullscreen(){if(!this.fullscreenTried){this.fullscreenTried=!0;try{const e=document.documentElement;!document.fullscreenElement&&e.requestFullscreen&&e.requestFullscreen().catch(()=>{})}catch{}}}toggleFullscreen(){try{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}}teardownCurrent(){this.actionReleaseCleanup?.(),this.actionReleaseCleanup=null,this.actionPointerActive=!1,this.leftPointers.clear(),this.rightPointers.clear(),this.hubShowcase&&(this.hubShowcase.dispose(),this.hubShowcase=null),this.activeTable&&(this.activeTable.dispose(),this.activeTable=null),this.activeTableId=null,this.scoreEl=null,this.bestEl=null,this.ballEl=null,this.multEl=null,this.tickerEl=null,this.camBtn=null,this.sfxBtn=null,this.actionBtn=null,this.gameOverOverlay=null,this.gameOverScoreEl=null,this.root.innerHTML=""}openHub(e=!0){this.teardownCurrent(),e&&window.location.hash&&history.replaceState(null,"",window.location.pathname+window.location.search);const t=document.createElement("div");t.className="hub-screen";const n=document.createElement("div");n.className="hub-canvas-layer",t.appendChild(n);const i=document.createElement("div");i.className="hub-ui";const s=document.createElement("header");s.className="hub-header",s.innerHTML='<div class="hub-badge">3D WEBGL ARCADE · THREE.JS</div><h1 class="hub-title">PINBALL ARCADE</h1><p class="hub-sub">Choose your 3D cabinet — tap any table to play</p>',i.appendChild(s);const a=document.createElement("div");a.className="hub-cards";for(const o of wh){const l=qt[o],u=ro(o),h=document.createElement("div");h.className="table-card",h.dataset.table=o,h.style.setProperty("--primary",l.primaryHex),h.style.setProperty("--secondary",l.secondaryHex),h.innerHTML='<div class="card-top"><span class="card-pill">'+l.badgeText+'</span><span class="card-best">BEST <strong>'+ir(u)+'</strong></span></div><h2 class="card-title">'+l.name+'</h2><p class="card-tagline">'+l.tagline+'</p><div class="card-footer"><span class="card-sub">'+l.subtitle+'</span><button class="play-btn" type="button">PLAY 3D ▶</button></div>',h.addEventListener("pointerenter",()=>this.hubShowcase?.setPreviewTable(o)),h.addEventListener("click",()=>{this.tryAutoFullscreen(),this.openTable(o,!0)}),a.appendChild(h)}i.appendChild(a),t.appendChild(i),this.root.appendChild(t),this.hubShowcase=new Dg(n)}openTable(e,t=!0){if(this.teardownCurrent(),this.activeTableId=e,t){const c="#"+e;window.location.hash!==c&&history.replaceState(null,"",c)}const n=qt[e],i=document.createElement("div");i.className="game-screen",i.style.setProperty("--primary",n.primaryHex),i.style.setProperty("--secondary",n.secondaryHex);const s=document.createElement("div");s.className="stage-3d",i.appendChild(s);const a=document.createElement("div");a.className="touch-layer",a.addEventListener("pointerdown",c=>{c.preventDefault(),this.tryAutoFullscreen();const d=a.getBoundingClientRect();c.clientX-d.left<d.width*.5?(this.leftPointers.add(c.pointerId),this.activeTable?.setLeftFlipper(!0)):(this.rightPointers.add(c.pointerId),this.activeTable?.setRightFlipper(!0));try{a.setPointerCapture(c.pointerId)}catch{}});const o=c=>{this.leftPointers.delete(c.pointerId)&&this.leftPointers.size===0&&this.activeTable?.setLeftFlipper(!1),this.rightPointers.delete(c.pointerId)&&this.rightPointers.size===0&&this.activeTable?.setRightFlipper(!1)};a.addEventListener("pointerup",o),a.addEventListener("pointercancel",o),i.appendChild(a);const l=document.createElement("div");l.className="hud-bar",l.innerHTML='<div class="hud-row hud-row-top"><button class="hud-btn hud-back" type="button" id="btn-tables">◀ TABLES</button><div class="hud-title-wrap"><span class="hud-table-name">'+n.name+'</span><span class="hud-ticker" id="hud-ticker">READY</span></div><div class="hud-actions"><button class="hud-btn" type="button" id="btn-cam">CAM 3D</button><button class="hud-btn" type="button" id="btn-fs" title="Fullscreen">⛶</button><button class="hud-btn" type="button" id="btn-sfx">SFX</button></div></div><div class="hud-row hud-row-stats"><div class="stat-pill"><span class="stat-lbl">SCORE</span><strong id="hud-score">0</strong></div><div class="stat-pill"><span class="stat-lbl">BEST</span><strong id="hud-best">0</strong></div><div class="stat-pill stat-mini"><span class="stat-lbl">BALL</span><strong id="hud-ball">1/3</strong></div><div class="stat-pill stat-mini"><span class="stat-lbl">MULT</span><strong id="hud-mult">1X</strong></div></div>',i.appendChild(l);const u=document.createElement("div");u.className="bottom-bar",u.innerHTML='<div class="flip-hint">◀ L FLIP</div><button class="action-btn" type="button" id="btn-action">HOLD TO LAUNCH</button><div class="flip-hint">R FLIP ▶</div>',i.appendChild(u);const h=document.createElement("div");h.className="gameover-overlay hidden",h.innerHTML='<div class="gameover-card"><div class="gameover-badge">SESSION COMPLETE</div><h2>GAME OVER</h2><div class="gameover-score" id="gameover-score">0</div><div class="gameover-btns"><button class="play-btn" type="button" id="btn-replay">PLAY AGAIN</button><button class="hud-btn" type="button" id="btn-over-tables">◀ ALL TABLES</button></div></div>',i.appendChild(h),this.root.appendChild(i),this.scoreEl=i.querySelector("#hud-score"),this.bestEl=i.querySelector("#hud-best"),this.ballEl=i.querySelector("#hud-ball"),this.multEl=i.querySelector("#hud-mult"),this.tickerEl=i.querySelector("#hud-ticker"),this.camBtn=i.querySelector("#btn-cam"),this.sfxBtn=i.querySelector("#btn-sfx"),this.actionBtn=i.querySelector("#btn-action"),this.gameOverOverlay=h,this.gameOverScoreEl=i.querySelector("#gameover-score"),i.querySelector("#btn-tables")?.addEventListener("click",c=>{c.stopPropagation(),this.openHub(!0)}),this.camBtn?.addEventListener("click",c=>{c.stopPropagation(),this.activeTable?.toggleCameraMode()}),i.querySelector("#btn-fs")?.addEventListener("click",c=>{c.stopPropagation(),this.toggleFullscreen()}),this.sfxBtn?.addEventListener("click",c=>{c.stopPropagation(),this.activeTable?.toggleMute()}),this.actionBtn?.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.tryAutoFullscreen(),this.activeTable?.startPlunger(),this.actionPointerActive=!0,this.actionBtn?.classList.add("pressed")});const p=c=>{c.preventDefault(),c.stopPropagation(),this.activeTable?.endPlunger(),this.actionBtn?.classList.remove("pressed")};this.actionBtn?.addEventListener("pointerup",p),this.actionBtn?.addEventListener("pointercancel",p);const f=()=>{this.actionPointerActive&&(this.actionPointerActive=!1,this.activeTable?.endPlunger(),this.actionBtn?.classList.remove("pressed"))};window.addEventListener("pointerup",f),window.addEventListener("pointercancel",f),this.actionReleaseCleanup=()=>{window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",f)},i.querySelector("#btn-replay")?.addEventListener("click",()=>{this.activeTable?.startNewGame()}),i.querySelector("#btn-over-tables")?.addEventListener("click",()=>{this.openHub(!0)}),this.activeTable=new Ig(s,e,c=>this.renderHud(c))}renderHud(e){if(this.scoreEl&&(this.scoreEl.textContent=ir(e.score)),this.bestEl&&(this.bestEl.textContent=ir(e.bestScore)),this.ballEl&&(this.ballEl.textContent=e.ballNumber+"/"+e.totalBalls),this.multEl&&(this.multEl.textContent=e.multiplier+"X"),this.tickerEl){const t=e.ballSaveRemaining>0&&!e.ballInShooter?" · SAVE "+e.ballSaveRemaining+"S":"";this.tickerEl.textContent=e.eventText+t}this.camBtn&&(this.camBtn.textContent=e.cameraMode==="3d"?"CAM 3D":"CAM HIGH"),this.sfxBtn&&(this.sfxBtn.textContent=e.muted?"MUTE":"SFX",this.sfxBtn.classList.toggle("muted",e.muted)),this.actionBtn&&(this.actionBtn.textContent=e.gameOver?"PLAY AGAIN":e.ballInShooter?"HOLD TO LAUNCH":"NUDGE",this.actionBtn.classList.toggle("launch-ready",e.ballInShooter)),this.gameOverOverlay&&this.gameOverScoreEl&&(this.gameOverOverlay.classList.toggle("hidden",!e.gameOver),this.gameOverScoreEl.textContent=ir(e.score))}}const fh=document.getElementById("app");if(!fh)throw new Error("Missing #app mount element");const Ug=new Ng(fh);window.__ARCADE_APP__=Ug;
