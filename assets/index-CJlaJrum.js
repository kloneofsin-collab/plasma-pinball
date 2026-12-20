var wh=Object.defineProperty;var bh=(r,e,t)=>e in r?wh(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var q=(r,e,t)=>bh(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();class Ah{constructor(){q(this,"ctx",null);q(this,"muted",!1)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.muted}setMuted(e){this.muted=e}ready(){return this.muted||!this.ctx?null:(this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx)}flipperUp(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(170,t),n.frequency.exponentialRampToValueAtTime(520,t+.045),i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+.075),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.08)}flipperDown(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(75,t+.04),i.gain.setValueAtTime(.07,t),i.gain.exponentialRampToValueAtTime(.001,t+.05),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.055)}bumperHit(e=0){const t=this.ready();if(!t)return;const n=t.currentTime,i=320+e*55,s=t.createOscillator(),a=t.createOscillator(),o=t.createGain();s.type="sawtooth",a.type="sine",s.frequency.setValueAtTime(i*1.4,n),s.frequency.exponentialRampToValueAtTime(i*.55,n+.12),a.frequency.setValueAtTime(i*2.2,n),a.frequency.exponentialRampToValueAtTime(i*.9,n+.1),o.gain.setValueAtTime(.14,n),o.gain.exponentialRampToValueAtTime(.001,n+.14),s.connect(o),a.connect(o),o.connect(t.destination),s.start(n),a.start(n),s.stop(n+.145),a.stop(n+.145)}slingshotHit(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="square",n.frequency.setValueAtTime(240,t),n.frequency.exponentialRampToValueAtTime(640,t+.05),n.frequency.exponentialRampToValueAtTime(160,t+.13),i.gain.setValueAtTime(.13,t),i.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.15)}targetHit(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=440*Math.pow(1.06,Math.min(e,14)),s=t.createOscillator(),a=t.createGain();s.type="sine",s.frequency.setValueAtTime(i,n),s.frequency.exponentialRampToValueAtTime(i*1.5,n+.09),a.gain.setValueAtTime(.15,n),a.gain.exponentialRampToValueAtTime(.001,n+.16),s.connect(a).connect(t.destination),s.start(n),s.stop(n+.17)}laneBoost(e=!1){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="triangle";const a=e?520:340,o=e?1280:880;i.frequency.setValueAtTime(a,n),i.frequency.exponentialRampToValueAtTime(o,n+.18),s.gain.setValueAtTime(.15,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.23)}wormholeEnter(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(620,t),n.frequency.exponentialRampToValueAtTime(140,t+.35),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.4)}wormholeEject(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(180,t),n.frequency.exponentialRampToValueAtTime(980,t+.16),i.gain.setValueAtTime(.15,t),i.gain.exponentialRampToValueAtTime(.001,t+.2),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.22)}plungerLaunch(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(120+e*120,n),i.frequency.exponentialRampToValueAtTime(520+e*420,n+.18),s.gain.setValueAtTime(.16,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.24)}multiball(){const e=this.ready();if(!e)return;[440,554.37,659.25,880,1108.73].forEach((n,i)=>{const s=e.currentTime+i*.065,a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.15,s),o.gain.exponentialRampToValueAtTime(.001,s+.22),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.24)})}overload(){const e=this.ready();if(!e)return;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,i)=>{const s=e.currentTime+i*.05,a=e.createOscillator(),o=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.11,s),o.gain.exponentialRampToValueAtTime(.001,s+.45),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.48)})}ballSave(){const e=this.ready();e&&[520,780].forEach((t,n)=>{const i=e.currentTime+n*.08,s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(t,i),a.gain.setValueAtTime(.14,i),a.gain.exponentialRampToValueAtTime(.001,i+.16),s.connect(a).connect(e.destination),s.start(i),s.stop(i+.18)})}drain(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(280,t),n.frequency.exponentialRampToValueAtTime(58,t+.42),i.gain.setValueAtTime(.15,t),i.gain.exponentialRampToValueAtTime(.001,t+.45),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.48)}nudge(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(95,t),n.frequency.exponentialRampToValueAtTime(38,t+.09),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.11)}}class Ch{constructor(){q(this,"ctx",null);q(this,"muted",!1)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.muted}setMuted(e){this.muted=e}dispose(){if(this.ctx){const e=this.ctx;this.ctx=null,e.state!=="closed"&&e.close().catch(()=>{})}}ready(){return this.muted||!this.ctx?null:(this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx)}flipperUp(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(610,t+.042),i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+.072),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.078)}flipperDown(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(240,t),n.frequency.exponentialRampToValueAtTime(95,t+.05),i.gain.setValueAtTime(.1,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.065)}holoNodeHit(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=[523.25,659.25,783.99],s=i[e%i.length];[1,1.5].forEach((a,o)=>{const l=t.createOscillator(),u=t.createGain();l.type=o===0?"sine":"triangle",l.frequency.setValueAtTime(s*a,n),l.frequency.exponentialRampToValueAtTime(s*a*1.18,n+.12),u.gain.setValueAtTime(o===0?.16:.08,n),u.gain.exponentialRampToValueAtTime(.001,n+.18),l.connect(u).connect(t.destination),l.start(n),l.stop(n+.19)})}hexBumperHit(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=[330,392,440,493.88,370,554.37],s=i[e%i.length],a=t.createOscillator(),o=t.createGain();a.type="sawtooth";const l=t.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1900,n),l.frequency.exponentialRampToValueAtTime(360,n+.12),a.frequency.setValueAtTime(s,n),a.frequency.exponentialRampToValueAtTime(s*.55,n+.11),o.gain.setValueAtTime(.14,n),o.gain.exponentialRampToValueAtTime(.001,n+.13),a.connect(l).connect(o).connect(t.destination),a.start(n),a.stop(n+.14)}laserTrackZap(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sine";const a=e?920:1140,o=e?460:620;i.frequency.setValueAtTime(a,n),i.frequency.exponentialRampToValueAtTime(o,n+.085),s.gain.setValueAtTime(.11,n),s.gain.exponentialRampToValueAtTime(.001,n+.095),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.1)}slingshotHit(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="square",n.frequency.setValueAtTime(290,t),n.frequency.exponentialRampToValueAtTime(840,t+.065),i.gain.setValueAtTime(.13,t),i.gain.exponentialRampToValueAtTime(.001,t+.09),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.095)}targetHit(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="triangle";const a=440+Math.min(e,10)*55;i.frequency.setValueAtTime(a,n),i.frequency.exponentialRampToValueAtTime(a*1.25,n+.08),s.gain.setValueAtTime(.15,n),s.gain.exponentialRampToValueAtTime(.001,n+.12),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.13)}coreReactorPulse(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(160,t),n.frequency.exponentialRampToValueAtTime(480,t+.16),i.gain.setValueAtTime(.17,t),i.gain.exponentialRampToValueAtTime(.001,t+.22),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.23)}gravityLockHum(){const e=this.ready();if(!e)return;const t=e.currentTime;[220,330,440].forEach((n,i)=>{const s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(n*1.5,t+.35),a.gain.setValueAtTime(.09/(i+1),t),a.gain.exponentialRampToValueAtTime(.001,t+.4),s.connect(a).connect(e.destination),s.start(t),s.stop(t+.42)})}overdriveFanfare(){const e=this.ready();if(!e)return;const t=e.currentTime;[440,554.37,659.25,880,1108.73].forEach((i,s)=>{const a=e.createOscillator(),o=e.createGain();a.type="triangle";const l=t+s*.065;a.frequency.setValueAtTime(i,l),o.gain.setValueAtTime(.16,l),o.gain.exponentialRampToValueAtTime(.001,l+.24),a.connect(o).connect(e.destination),a.start(l),a.stop(l+.25)})}plungerLaunch(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sawtooth";const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(420+e*700,n),i.frequency.setValueAtTime(110,n),i.frequency.exponentialRampToValueAtTime(340+e*360,n+.14),s.gain.setValueAtTime(.18,n),s.gain.exponentialRampToValueAtTime(.001,n+.18),i.connect(a).connect(s).connect(t.destination),i.start(n),i.stop(n+.19)}nudge(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(130,t),n.frequency.exponentialRampToValueAtTime(52,t+.11),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.13),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.14)}ballDrain(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth";const s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(700,t),n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(85,t+.32),i.gain.setValueAtTime(.14,t),i.gain.exponentialRampToValueAtTime(.001,t+.35),n.connect(s).connect(i).connect(e.destination),n.start(t),n.stop(t+.36)}ballSave(){const e=this.ready();if(!e)return;const t=e.currentTime;[523.25,783.99].forEach((n,i)=>{const s=e.createOscillator(),a=e.createGain();s.type="sine";const o=t+i*.08;s.frequency.setValueAtTime(n,o),a.gain.setValueAtTime(.15,o),a.gain.exponentialRampToValueAtTime(.001,o+.18),s.connect(a).connect(e.destination),s.start(o),s.stop(o+.19)})}}class Rh{constructor(){q(this,"ctx",null);q(this,"muted",!1)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}toggleMute(){return this.muted=!this.muted,this.muted}ready(){return this.muted||(this.ctx||this.unlock(),!this.ctx||this.ctx.state!=="running")?null:this.ctx}flipper(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(210,t),n.frequency.exponentialRampToValueAtTime(52,t+.055),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.065);const s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(1480,t),a.gain.setValueAtTime(.045,t),a.gain.exponentialRampToValueAtTime(.001,t+.035),s.connect(a).connect(e.destination),s.start(t),s.stop(t+.04)}orbHit(e=0){const t=this.ready();if(!t)return;const n=t.currentTime,i=[587.33,739.99,880],s=i[e%i.length],a=t.createOscillator(),o=t.createOscillator(),l=t.createGain();a.type="sine",o.type="triangle",a.frequency.setValueAtTime(s,n),o.frequency.setValueAtTime(s*2,n),l.gain.setValueAtTime(.18,n),l.gain.exponentialRampToValueAtTime(.001,n+.24),a.connect(l),o.connect(l),l.connect(t.destination),a.start(n),o.start(n),a.stop(n+.25),o.stop(n+.25)}slingshot(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(920,t+.08),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(.001,t+.11),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.12)}targetHit(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(1046.5,t),n.frequency.exponentialRampToValueAtTime(1568,t+.09),i.gain.setValueAtTime(.13,t),i.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.15)}rampLevelUp(e){const t=this.ready();if(!t)return;const n=523.25+(e-1)*110;[1,1.25,1.5,2].forEach((i,s)=>{const a=t.currentTime+s*.055,o=t.createOscillator(),l=t.createGain();o.type="sine",o.frequency.setValueAtTime(n*i,a),l.gain.setValueAtTime(.14,a),l.gain.exponentialRampToValueAtTime(.001,a+.22),o.connect(l).connect(t.destination),o.start(a),o.stop(a+.24)})}entangledGate(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(392,t),n.frequency.exponentialRampToValueAtTime(1174.66,t+.26),i.gain.setValueAtTime(.17,t),i.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.32)}phaseShift(){const e=this.ready();if(!e)return;const t=e.currentTime;[659.25,987.77].forEach((n,i)=>{const s=t+i*.045,a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.13,s),o.gain.exponentialRampToValueAtTime(.001,s+.16),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.18)})}collapseCharge(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sine";const a=260+e*4.5;i.frequency.setValueAtTime(a,n),i.frequency.exponentialRampToValueAtTime(a*1.45,n+.18),s.gain.setValueAtTime(.15,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.24)}collapseMultiball(){const e=this.ready();if(!e)return;[440,554.37,659.25,880,1108.73,1318.51].forEach((n,i)=>{const s=e.currentTime+i*.055,a=e.createOscillator(),o=e.createGain();a.type=i%2===0?"triangle":"sine",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.13,s),o.gain.exponentialRampToValueAtTime(.001,s+.45),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.48)})}plungerLaunch(e){const t=this.ready();if(!t)return;const n=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sine",i.frequency.setValueAtTime(140,n),i.frequency.exponentialRampToValueAtTime(420+e*420,n+.18),s.gain.setValueAtTime(.2,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s).connect(t.destination),i.start(n),i.stop(n+.24)}ballSave(){const e=this.ready();e&&[587.33,880].forEach((t,n)=>{const i=e.currentTime+n*.08,s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(t,i),a.gain.setValueAtTime(.15,i),a.gain.exponentialRampToValueAtTime(.001,i+.18),s.connect(a).connect(e.destination),s.start(i),s.stop(i+.2)})}drain(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(64,t+.42),i.gain.setValueAtTime(.15,t),i.gain.exponentialRampToValueAtTime(.001,t+.45),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.48)}nudge(){const e=this.ready();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(92,t),n.frequency.exponentialRampToValueAtTime(36,t+.09),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.11)}}class Ph{constructor(){q(this,"ctx",null);q(this,"master",null);q(this,"muted",!1)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.44,this.master.connect(this.ctx.destination)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}toggleMute(){return this.muted=!this.muted,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.44,this.ctx.currentTime,.02),this.muted}isMuted(){return this.muted}tone(e,t,n,i,s,a=0){if(this.muted||!this.ctx||!this.master)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(Math.max(20,t),o),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o+i),u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(s,o+Math.min(.012,i*.22)),u.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(u),u.connect(this.master),l.start(o),l.stop(o+i+.02)}flipperUp(){this.unlock(),this.tone("triangle",200,460,.065,.34),this.tone("sine",95,185,.05,.24)}flipperDown(){this.tone("sine",160,82,.045,.14)}bumperHit(e){this.unlock();const t=[349.23,440,523.25,587.33,659.25,783.99],n=t[e%t.length];this.tone("triangle",n*1.25,n*.92,.14,.38),this.tone("sine",n*2,n*1.96,.18,.22,.008),this.tone("square",n*.5,n*.38,.06,.12)}slingshotHit(){this.unlock(),this.tone("sawtooth",280,680,.085,.24),this.tone("triangle",540,320,.09,.22,.015)}targetHit(e){this.unlock();const t=[440,493.88,554.37,659.25,739.99,880,987.77,1108.73],n=t[e%t.length];this.tone("triangle",n,n*1.18,.14,.3),this.tone("sine",n*2,n*2.25,.2,.18,.015)}enemyHit(e){this.unlock();const t=240+e*45;this.tone("sawtooth",t*1.8,t*.65,.14,.28),this.tone("square",t,t*.45,.11,.18,.02)}laserZapEnemies(e){this.unlock(),this.tone("sawtooth",1480,220,.36,.3),this.tone("sine",140,48,.42,.36),this.tone("triangle",980,1760,.22,.2,.03);const t=Math.max(1,Math.min(3,e));for(let n=0;n<t;n++){const i=.07+n*.085;this.tone("sawtooth",340+n*70,58,.2,.28,i),this.tone("triangle",720+n*160,1180+n*180,.16,.2,i+.02)}}bongLockChime(){this.unlock(),[280,340,420,510,620].forEach((n,i)=>{this.tone("sine",n*.72,n*1.38,.075,.24,i*.055)}),[261.63,329.63,392,493.88,587.33].forEach((n,i)=>{this.tone("triangle",n,n*1.01,.55,.15,.16+i*.025)})}cannonBeam(){this.laserZapEnemies(3)}plungerLaunch(e){this.unlock();const t=Math.max(.2,Math.min(1,e));this.tone("sawtooth",110+t*80,320+t*260,.22,.28),this.tone("sine",85,220+t*140,.24,.3)}multiball(){this.unlock(),this.bongLockChime(),this.laserZapEnemies(3)}ballSave(){this.unlock(),this.tone("triangle",330,660,.18,.26),this.tone("sine",440,880,.24,.22,.09)}drain(){this.tone("triangle",260,95,.38,.26),this.tone("sine",150,62,.42,.22,.05)}nudge(){this.unlock(),this.tone("sine",120,52,.1,.32)}}const Pr=540,Bi=10.5,Ko=27.5,wt={leftWallX:24,dividerX:474,rightWallX:518,shooterCenterX:496,shooterRestY:814,centerX:249,archCenterX:271,archCenterY:302,archRx:247,archRy:104,drainY:862},Qt={left:{pivotX:160,pivotY:782,length:72,thickness:16,restDeg:27,activeDeg:-29},right:{pivotX:338,pivotY:782,length:72,thickness:16,restDeg:153,activeDeg:209}};function Lh(){const r=new Ah;return{unlock:()=>r.unlock(),toggleMute:()=>r.toggleMute(),isMuted:()=>r.isMuted(),flipperUp:()=>r.flipperUp(),flipperDown:()=>r.flipperDown(),bumperHit:e=>r.bumperHit(e),slingshotHit:()=>r.slingshotHit(),targetHit:e=>r.targetHit(e),zoneHit:e=>{e==="wormhole"?r.wormholeEnter():e==="core"?r.overload():r.laneBoost(e==="loop")},plungerLaunch:e=>r.plungerLaunch(e),multiball:()=>r.multiball(),ballSave:()=>r.ballSave(),drain:()=>r.drain(),nudge:()=>r.nudge()}}function Ih(){const r=new Ch;return{unlock:()=>r.unlock(),toggleMute:()=>r.toggleMute(),isMuted:()=>r.isMuted(),flipperUp:()=>r.flipperUp(),flipperDown:()=>r.flipperDown(),bumperHit:e=>e<3?r.holoNodeHit(e):r.hexBumperHit(e),slingshotHit:()=>r.slingshotHit(),targetHit:e=>r.targetHit(e),zoneHit:e=>{e==="zerog"?r.gravityLockHum():e==="core"?r.coreReactorPulse():r.laserTrackZap(e==="ramp")},plungerLaunch:e=>r.plungerLaunch(e),multiball:()=>r.overdriveFanfare(),ballSave:()=>r.ballSave(),drain:()=>r.ballDrain(),nudge:()=>r.nudge(),dispose:()=>r.dispose()}}function Dh(){const r=new Rh;let e=!1;return{unlock:()=>r.unlock(),toggleMute:()=>(e=r.toggleMute(),e),isMuted:()=>e,flipperUp:()=>r.flipper(),flipperDown:()=>{},bumperHit:t=>r.orbHit(t),slingshotHit:()=>r.slingshot(),targetHit:()=>r.targetHit(),zoneHit:t=>{t==="gate"?r.entangledGate():t==="collapse"?r.collapseCharge(.75):t==="ramp"?r.rampLevelUp(2):r.phaseShift()},plungerLaunch:t=>r.plungerLaunch(t),multiball:()=>r.collapseMultiball(),ballSave:()=>r.ballSave(),drain:()=>r.drain(),nudge:()=>r.nudge()}}function Nh(){const r=new Ph;return{unlock:()=>r.unlock(),toggleMute:()=>r.toggleMute(),isMuted:()=>r.isMuted(),flipperUp:()=>r.flipperUp(),flipperDown:()=>r.flipperDown(),bumperHit:e=>r.bumperHit(e),slingshotHit:()=>r.slingshotHit(),targetHit:e=>r.targetHit(e),zoneHit:e=>{e==="bong"?r.bongLockChime():r.cannonBeam()},plungerLaunch:e=>r.plungerLaunch(e),multiball:()=>r.multiball(),ballSave:()=>r.ballSave(),drain:()=>r.drain(),nudge:()=>r.nudge(),enemyHit:e=>r.enemyHit(e),laserZapEnemies:e=>r.laserZapEnemies(e)}}const Kt={plasma:{id:"plasma",name:"PLASMA PINBALL",subtitle:"ENERGY · CONTROL · DOMINATE",tagline:"Quantum Reactor · Hyper Loop · Wormhole 2x · Plasma Core Multiball",storageKey:"plasma_pinball_grand_champion_v1",badgeText:"REACTOR ONLINE",primaryHex:"#a855f7",secondaryHex:"#38bdf8",accentHex:"#c084fc",primaryColor:11032055,secondaryColor:3718648,accentColor:12616956,cabinetColor:724504,trimColor:9133302,trimMetalness:.85,deckBg:"#070914",scoreScale:1e6,ballSaveSeconds:18,bumpers:[{id:"p_b1",x:174,y:312,radius:17,color:3718648,accent:11032055,score:15e6,shape:"round"},{id:"p_b2",x:252,y:274,radius:18,color:12616956,accent:3718648,score:25e6,shape:"round",label:"REACTOR"},{id:"p_b3",x:326,y:316,radius:17,color:3718648,accent:12616956,score:15e6,shape:"round"}],targets:[{id:0,x:34,y:492,angleDeg:90,width:24,height:8,color:12616956},{id:1,x:34,y:526,angleDeg:90,width:24,height:8,color:3718648},{id:2,x:34,y:560,angleDeg:90,width:24,height:8,color:12616956},{id:3,x:178,y:222,angleDeg:-14,width:26,height:8,color:3718648},{id:4,x:249,y:210,angleDeg:0,width:28,height:8,color:12616956},{id:5,x:320,y:222,angleDeg:14,width:26,height:8,color:3718648},{id:6,x:112,y:392,angleDeg:90,width:24,height:8,color:11032055},{id:7,x:112,y:432,angleDeg:90,width:24,height:8,color:3718648},{id:8,x:384,y:392,angleDeg:90,width:24,height:8,color:3718648},{id:9,x:384,y:432,angleDeg:90,width:24,height:8,color:11032055},{id:10,x:152,y:536,angleDeg:50,width:24,height:8,color:3718648},{id:11,x:346,y:536,angleDeg:-50,width:24,height:8,color:12616956},{id:12,x:34,y:610,angleDeg:90,width:24,height:8,color:3718648},{id:13,x:462,y:604,angleDeg:90,width:24,height:8,color:12616956}],rails:[{id:"hyper_loop_guide",points:[{x:104,y:348},{x:104,y:452}],thickness:9,color:11032055,physics:!0},{id:"ion_strike_guide",points:[{x:392,y:348},{x:392,y:452}],thickness:9,color:3718648,physics:!0},{id:"energy_cascade_ramp",points:[{x:346,y:382},{x:276,y:438},{x:204,y:478}],thickness:10,color:3718648,elevated:!0,physics:!1}],zones:[{id:"hyper_loop",kind:"loop",label:"HYPER LOOP",x:64,y:398,radius:24,color:11032055,score:5e7},{id:"quantum_boost",kind:"boost",label:"QUANTUM BOOST",x:249,y:384,radius:26,color:3718648,score:3e7},{id:"ion_strike",kind:"ramp",label:"ION STRIKE",x:432,y:398,radius:24,color:3718648,score:5e7},{id:"wormhole",kind:"wormhole",label:"WORMHOLE 2X",x:428,y:508,radius:22,color:12616956,score:4e7},{id:"plasma_core",kind:"core",label:"PLASMA CORE",x:249,y:586,radius:34,color:11032055,score:75e6}],createAudio:Lh},"neon-gravity":{id:"neon-gravity",name:"NEON GRAVITY",subtitle:"QUANTUM PINBALL SYSTEM · NG-7X",tagline:"Holo Hex Beacons · Gravity Core Gyro · Zero-G Zone · Vortex Multiball",storageKey:"neon_gravity_pinball_best_v1",badgeText:"ZERO-G READY",primaryHex:"#ec4899",secondaryHex:"#22d3ee",accentHex:"#f59e0b",primaryColor:15485081,secondaryColor:2282478,accentColor:16096779,cabinetColor:591894,trimColor:15485081,trimMetalness:.82,deckBg:"#060612",scoreScale:1e3,ballSaveSeconds:16,bumpers:[{id:"ng_holo_1",x:138,y:304,radius:17,color:2282478,accent:11032055,score:25e3,shape:"hex",label:"HYPER BOOST"},{id:"ng_holo_2",x:249,y:274,radius:18,color:15485081,accent:2282478,score:35e3,shape:"hex",label:"ENERGY CORE"},{id:"ng_holo_3",x:360,y:304,radius:17,color:11032055,accent:2282478,score:3e4,shape:"hex",label:"GRAVITY LOCK"},{id:"ng_hex_l",x:102,y:444,radius:16,color:15485081,accent:2282478,score:18e3,shape:"hex"},{id:"ng_hex_r",x:396,y:444,radius:16,color:2282478,accent:15485081,score:18e3,shape:"hex"}],targets:[{id:0,x:186,y:218,angleDeg:-12,width:26,height:8,color:2282478},{id:1,x:249,y:208,angleDeg:0,width:28,height:8,color:15485081},{id:2,x:312,y:218,angleDeg:12,width:26,height:8,color:2282478},{id:3,x:34,y:500,angleDeg:90,width:24,height:8,color:15485081},{id:4,x:34,y:540,angleDeg:90,width:24,height:8,color:2282478},{id:5,x:34,y:580,angleDeg:90,width:24,height:8,color:16096779},{id:6,x:462,y:500,angleDeg:90,width:24,height:8,color:2282478},{id:7,x:462,y:540,angleDeg:90,width:24,height:8,color:15485081},{id:8,x:462,y:580,angleDeg:90,width:24,height:8,color:16096779},{id:9,x:170,y:570,angleDeg:45,width:24,height:8,color:2282478},{id:10,x:328,y:570,angleDeg:-45,width:24,height:8,color:15485081}],rails:[{id:"ng_laser_left",points:[{x:76,y:314},{x:158,y:390},{x:249,y:492}],thickness:8,color:2282478,elevated:!0,physics:!1},{id:"ng_laser_right",points:[{x:422,y:314},{x:340,y:390},{x:249,y:492}],thickness:8,color:15485081,elevated:!0,physics:!1}],zones:[{id:"ng_core_reactor",kind:"core",label:"GRAVITY CORE",x:249,y:416,radius:34,color:15485081,score:45e3},{id:"ng_zerog",kind:"zerog",label:"ZERO-G ZONE",x:249,y:534,radius:38,color:2282478,score:35e3},{id:"ng_left_spinner",kind:"loop",label:"LASER RAMP",x:64,y:368,radius:22,color:2282478,score:3e4},{id:"ng_right_spinner",kind:"ramp",label:"VORTEX LANE",x:432,y:368,radius:22,color:15485081,score:3e4}],createAudio:Ih},quantum:{id:"quantum",name:"QUANTUM PINBALL",subtitle:"OBSERVE · COLLAPSE · CONTROL",tagline:"Golden Quantum Sphere · S-Curve Ramps · Entangled Gate · Collapse Well",storageKey:"quantum_pinball_best_v1",badgeText:"SUPERPOSITION",primaryHex:"#f5c542",secondaryHex:"#00f0ff",accentHex:"#fde68a",primaryColor:16106818,secondaryColor:61695,accentColor:16639626,cabinetColor:461330,trimColor:16106818,trimMetalness:.92,deckBg:"#05070e",scoreScale:1e6,ballSaveSeconds:18,bumpers:[{id:"q_orb_1",x:196,y:294,radius:17,color:16106818,accent:61695,score:25e6,shape:"orb"},{id:"q_orb_2",x:302,y:294,radius:17,color:16639626,accent:61695,score:25e6,shape:"orb"},{id:"q_orb_3",x:249,y:366,radius:17,color:61695,accent:16106818,score:35e6,shape:"orb"}],targets:[{id:0,x:184,y:218,angleDeg:-14,width:26,height:8,color:61695},{id:1,x:249,y:207,angleDeg:0,width:28,height:8,color:16639626},{id:2,x:314,y:218,angleDeg:14,width:26,height:8,color:61695},{id:3,x:34,y:536,angleDeg:90,width:24,height:8,color:16106818},{id:4,x:34,y:576,angleDeg:90,width:24,height:8,color:61695},{id:5,x:462,y:536,angleDeg:90,width:24,height:8,color:16106818},{id:6,x:462,y:576,angleDeg:90,width:24,height:8,color:61695},{id:7,x:148,y:506,angleDeg:48,width:24,height:8,color:16106818},{id:8,x:350,y:506,angleDeg:-48,width:24,height:8,color:61695},{id:9,x:249,y:466,angleDeg:0,width:28,height:8,color:16639626}],rails:[{id:"quantum_ramp_left",points:[{x:120,y:262},{x:84,y:312},{x:132,y:374},{x:88,y:446},{x:112,y:518}],thickness:11,color:61695,elevated:!0,physics:!1},{id:"superposition_loop_right",points:[{x:378,y:262},{x:414,y:312},{x:366,y:374},{x:410,y:446},{x:386,y:518}],thickness:11,color:61695,elevated:!0,physics:!1}],zones:[{id:"q_ramp_l",kind:"ramp",label:"QUANTUM RAMP",x:96,y:388,radius:26,color:61695,score:45e6},{id:"q_loop_r",kind:"loop",label:"SUPERPOSITION LOOP",x:402,y:388,radius:26,color:61695,score:45e6},{id:"q_entangled",kind:"gate",label:"ENTANGLED GATE",x:249,y:442,radius:30,color:61695,score:5e7},{id:"q_collapse",kind:"collapse",label:"COLLAPSE WELL",x:249,y:588,radius:36,color:16106818,score:85e6}],createAudio:Dh},chillblazer:{id:"chillblazer",name:"CHILLBLAZER",subtitle:"COSMIC LEAF · KUSH MULTIBALL · CHILL",tagline:"Glass Bong Multiball · Rotating Laser Cannon · 3 Left-Wall Enemies · Gold Targets",storageKey:"chillblazer_pinball_best_v1",badgeText:"LASER ARMED · 3 ENEMIES",primaryHex:"#22ff66",secondaryHex:"#a855f7",accentHex:"#f5c542",primaryColor:2293606,secondaryColor:11032055,accentColor:16106818,cabinetColor:722966,trimColor:16106818,trimMetalness:.9,deckBg:"#060412",scoreScale:1e6,ballSaveSeconds:12,bumpers:[{id:"cb_b1",x:184,y:272,radius:20,color:2293606,accent:16106818,score:25e6,shape:"round",label:"LEAF"},{id:"cb_b2",x:286,y:264,radius:20,color:16106818,accent:2293606,score:3e7,shape:"cone",label:"GOLD"},{id:"cb_b3",x:238,y:352,radius:22,color:1096065,accent:16498468,score:35e6,shape:"round",label:"CHILL"},{id:"cb_b4",x:358,y:326,radius:19,color:16106818,accent:11032055,score:25e6,shape:"cone"},{id:"cb_b5",x:154,y:412,radius:18,color:11032055,accent:2293606,score:3e7,shape:"orb"},{id:"cb_b6",x:350,y:424,radius:18,color:2282478,accent:16106818,score:3e7,shape:"cone"}],targets:[{id:1,x:140,y:452,angleDeg:0,width:30,height:10,color:16106818},{id:2,x:140,y:506,angleDeg:0,width:30,height:10,color:11032055},{id:3,x:140,y:560,angleDeg:0,width:30,height:10,color:2293606},{id:4,x:448,y:392,angleDeg:-85,width:30,height:10,color:16106818},{id:5,x:448,y:444,angleDeg:-85,width:30,height:10,color:61695},{id:6,x:448,y:496,angleDeg:-85,width:30,height:10,color:16106818},{id:7,x:446,y:556,angleDeg:-75,width:28,height:10,color:15485081},{id:8,x:152,y:330,angleDeg:35,width:28,height:10,color:61695}],rails:[{id:"cb_arch_deflector",points:[{x:26,y:286},{x:84,y:338}],thickness:12,color:16106818,elevated:!1,physics:!0},{id:"cb_left_guard_rail",points:[{x:24,y:356},{x:40,y:396},{x:40,y:560},{x:56,y:624}],thickness:10,color:11032055,elevated:!1,physics:!0}],zones:[{id:"cb_bong_lock",kind:"bong",label:"BONG LOCK",x:112,y:294,radius:32,color:2293606,score:75e6},{id:"cb_leaf_core",kind:"core",label:"COSMIC LEAF",x:249,y:576,radius:32,color:2293606,score:6e7},{id:"cb_cannon_trigger",kind:"boost",label:"LASER CANNON",x:392,y:536,radius:26,color:2293606,score:5e7}],createAudio:Nh}},Uh=["plasma","neon-gravity","quantum","chillblazer"];function uo(r){try{const e=localStorage.getItem(Kt[r].storageKey),t=e?parseInt(e,10):0;return Number.isFinite(t)&&t>0?t:0}catch{return 0}}function Fh(r,e){const t=uo(r),n=Math.max(t,Math.floor(e));try{localStorage.setItem(Kt[r].storageKey,String(n))}catch{}return n}var $o=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Oh(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var hr={exports:{}};/*!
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
 */var Bh=hr.exports,Qo;function zh(){return Qo||(Qo=1,(function(r,e){(function(n,i){r.exports=i()})(Bh,function(){return(function(t){var n={};function i(s){if(n[s])return n[s].exports;var a=n[s]={i:s,l:!1,exports:{}};return t[s].call(a.exports,a,a.exports,i),a.l=!0,a.exports}return i.m=t,i.c=n,i.d=function(s,a,o){i.o(s,a)||Object.defineProperty(s,a,{enumerable:!0,get:o})},i.r=function(s){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(s,"__esModule",{value:!0})},i.t=function(s,a){if(a&1&&(s=i(s)),a&8||a&4&&typeof s=="object"&&s&&s.__esModule)return s;var o=Object.create(null);if(i.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:s}),a&2&&typeof s!="string")for(var l in s)i.d(o,l,function(u){return s[u]}.bind(null,l));return o},i.n=function(s){var a=s&&s.__esModule?function(){return s.default}:function(){return s};return i.d(a,"a",a),a},i.o=function(s,a){return Object.prototype.hasOwnProperty.call(s,a)},i.p="",i(i.s=20)})([(function(t,n){var i={};t.exports=i,(function(){i._baseDelta=1e3/60,i._nextId=0,i._seed=0,i._nowStartTime=+new Date,i._warnedOnce={},i._decomp=null,i.extend=function(a,o){var l,u;typeof o=="boolean"?(l=2,u=o):(l=1,u=!0);for(var h=l;h<arguments.length;h++){var d=arguments[h];if(d)for(var f in d)u&&d[f]&&d[f].constructor===Object&&(!a[f]||a[f].constructor===Object)?(a[f]=a[f]||{},i.extend(a[f],u,d[f])):a[f]=d[f]}return a},i.clone=function(a,o){return i.extend({},o,a)},i.keys=function(a){if(Object.keys)return Object.keys(a);var o=[];for(var l in a)o.push(l);return o},i.values=function(a){var o=[];if(Object.keys){for(var l=Object.keys(a),u=0;u<l.length;u++)o.push(a[l[u]]);return o}for(var h in a)o.push(a[h]);return o},i.get=function(a,o,l,u){o=o.split(".").slice(l,u);for(var h=0;h<o.length;h+=1)a=a[o[h]];return a},i.set=function(a,o,l,u,h){var d=o.split(".").slice(u,h);return i.get(a,o,0,-1)[d[d.length-1]]=l,l},i.shuffle=function(a){for(var o=a.length-1;o>0;o--){var l=Math.floor(i.random()*(o+1)),u=a[o];a[o]=a[l],a[l]=u}return a},i.choose=function(a){return a[Math.floor(i.random()*a.length)]},i.isElement=function(a){return typeof HTMLElement<"u"?a instanceof HTMLElement:!!(a&&a.nodeType&&a.nodeName)},i.isArray=function(a){return Object.prototype.toString.call(a)==="[object Array]"},i.isFunction=function(a){return typeof a=="function"},i.isPlainObject=function(a){return typeof a=="object"&&a.constructor===Object},i.isString=function(a){return toString.call(a)==="[object String]"},i.clamp=function(a,o,l){return a<o?o:a>l?l:a},i.sign=function(a){return a<0?-1:1},i.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-i._nowStartTime},i.random=function(a,o){return a=typeof a<"u"?a:0,o=typeof o<"u"?o:1,a+s()*(o-a)};var s=function(){return i._seed=(i._seed*9301+49297)%233280,i._seed/233280};i.colorToNumber=function(a){return a=a.replace("#",""),a.length==3&&(a=a.charAt(0)+a.charAt(0)+a.charAt(1)+a.charAt(1)+a.charAt(2)+a.charAt(2)),parseInt(a,16)},i.logLevel=1,i.log=function(){console&&i.logLevel>0&&i.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},i.info=function(){console&&i.logLevel>0&&i.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},i.warn=function(){console&&i.logLevel>0&&i.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},i.warnOnce=function(){var a=Array.prototype.slice.call(arguments).join(" ");i._warnedOnce[a]||(i.warn(a),i._warnedOnce[a]=!0)},i.deprecated=function(a,o,l){a[o]=i.chain(function(){i.warnOnce("🔅 deprecated 🔅",l)},a[o])},i.nextId=function(){return i._nextId++},i.indexOf=function(a,o){if(a.indexOf)return a.indexOf(o);for(var l=0;l<a.length;l++)if(a[l]===o)return l;return-1},i.map=function(a,o){if(a.map)return a.map(o);for(var l=[],u=0;u<a.length;u+=1)l.push(o(a[u]));return l},i.topologicalSort=function(a){var o=[],l=[],u=[];for(var h in a)!l[h]&&!u[h]&&i._topologicalSort(h,l,u,a,o);return o},i._topologicalSort=function(a,o,l,u,h){var d=u[a]||[];l[a]=!0;for(var f=0;f<d.length;f+=1){var c=d[f];l[c]||o[c]||i._topologicalSort(c,o,l,u,h)}l[a]=!1,o[a]=!0,h.push(a)},i.chain=function(){for(var a=[],o=0;o<arguments.length;o+=1){var l=arguments[o];l._chained?a.push.apply(a,l._chained):a.push(l)}var u=function(){for(var h,d=new Array(arguments.length),f=0,c=arguments.length;f<c;f++)d[f]=arguments[f];for(f=0;f<a.length;f+=1){var p=a[f].apply(h,d);typeof p<"u"&&(h=p)}return h};return u._chained=a,u},i.chainPathBefore=function(a,o,l){return i.set(a,o,i.chain(l,i.get(a,o)))},i.chainPathAfter=function(a,o,l){return i.set(a,o,i.chain(i.get(a,o),l))},i.setDecomp=function(a){i._decomp=a},i.getDecomp=function(){var a=i._decomp;try{!a&&typeof window<"u"&&(a=window.decomp),!a&&typeof $o<"u"&&(a=$o.decomp)}catch{a=null}return a}})()}),(function(t,n){var i={};t.exports=i,(function(){i.create=function(s){var a={min:{x:0,y:0},max:{x:0,y:0}};return s&&i.update(a,s),a},i.update=function(s,a,o){s.min.x=1/0,s.max.x=-1/0,s.min.y=1/0,s.max.y=-1/0;for(var l=0;l<a.length;l++){var u=a[l];u.x>s.max.x&&(s.max.x=u.x),u.x<s.min.x&&(s.min.x=u.x),u.y>s.max.y&&(s.max.y=u.y),u.y<s.min.y&&(s.min.y=u.y)}o&&(o.x>0?s.max.x+=o.x:s.min.x+=o.x,o.y>0?s.max.y+=o.y:s.min.y+=o.y)},i.contains=function(s,a){return a.x>=s.min.x&&a.x<=s.max.x&&a.y>=s.min.y&&a.y<=s.max.y},i.overlaps=function(s,a){return s.min.x<=a.max.x&&s.max.x>=a.min.x&&s.max.y>=a.min.y&&s.min.y<=a.max.y},i.translate=function(s,a){s.min.x+=a.x,s.max.x+=a.x,s.min.y+=a.y,s.max.y+=a.y},i.shift=function(s,a){var o=s.max.x-s.min.x,l=s.max.y-s.min.y;s.min.x=a.x,s.max.x=a.x+o,s.min.y=a.y,s.max.y=a.y+l}})()}),(function(t,n){var i={};t.exports=i,(function(){i.create=function(s,a){return{x:s||0,y:a||0}},i.clone=function(s){return{x:s.x,y:s.y}},i.magnitude=function(s){return Math.sqrt(s.x*s.x+s.y*s.y)},i.magnitudeSquared=function(s){return s.x*s.x+s.y*s.y},i.rotate=function(s,a,o){var l=Math.cos(a),u=Math.sin(a);o||(o={});var h=s.x*l-s.y*u;return o.y=s.x*u+s.y*l,o.x=h,o},i.rotateAbout=function(s,a,o,l){var u=Math.cos(a),h=Math.sin(a);l||(l={});var d=o.x+((s.x-o.x)*u-(s.y-o.y)*h);return l.y=o.y+((s.x-o.x)*h+(s.y-o.y)*u),l.x=d,l},i.normalise=function(s){var a=i.magnitude(s);return a===0?{x:0,y:0}:{x:s.x/a,y:s.y/a}},i.dot=function(s,a){return s.x*a.x+s.y*a.y},i.cross=function(s,a){return s.x*a.y-s.y*a.x},i.cross3=function(s,a,o){return(a.x-s.x)*(o.y-s.y)-(a.y-s.y)*(o.x-s.x)},i.add=function(s,a,o){return o||(o={}),o.x=s.x+a.x,o.y=s.y+a.y,o},i.sub=function(s,a,o){return o||(o={}),o.x=s.x-a.x,o.y=s.y-a.y,o},i.mult=function(s,a){return{x:s.x*a,y:s.y*a}},i.div=function(s,a){return{x:s.x/a,y:s.y/a}},i.perp=function(s,a){return a=a===!0?-1:1,{x:a*-s.y,y:a*s.x}},i.neg=function(s){return{x:-s.x,y:-s.y}},i.angle=function(s,a){return Math.atan2(a.y-s.y,a.x-s.x)},i._temp=[i.create(),i.create(),i.create(),i.create(),i.create(),i.create()]})()}),(function(t,n,i){var s={};t.exports=s;var a=i(2),o=i(0);(function(){s.create=function(l,u){for(var h=[],d=0;d<l.length;d++){var f=l[d],c={x:f.x,y:f.y,index:d,body:u,isInternal:!1};h.push(c)}return h},s.fromPath=function(l,u){var h=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return l.replace(h,function(f,c,p){d.push({x:parseFloat(c),y:parseFloat(p)})}),s.create(d,u)},s.centre=function(l){for(var u=s.area(l,!0),h={x:0,y:0},d,f,c,p=0;p<l.length;p++)c=(p+1)%l.length,d=a.cross(l[p],l[c]),f=a.mult(a.add(l[p],l[c]),d),h=a.add(h,f);return a.div(h,6*u)},s.mean=function(l){for(var u={x:0,y:0},h=0;h<l.length;h++)u.x+=l[h].x,u.y+=l[h].y;return a.div(u,l.length)},s.area=function(l,u){for(var h=0,d=l.length-1,f=0;f<l.length;f++)h+=(l[d].x-l[f].x)*(l[d].y+l[f].y),d=f;return u?h/2:Math.abs(h)/2},s.inertia=function(l,u){for(var h=0,d=0,f=l,c,p,g=0;g<f.length;g++)p=(g+1)%f.length,c=Math.abs(a.cross(f[p],f[g])),h+=c*(a.dot(f[p],f[p])+a.dot(f[p],f[g])+a.dot(f[g],f[g])),d+=c;return u/6*(h/d)},s.translate=function(l,u,h){h=typeof h<"u"?h:1;var d=l.length,f=u.x*h,c=u.y*h,p;for(p=0;p<d;p++)l[p].x+=f,l[p].y+=c;return l},s.rotate=function(l,u,h){if(u!==0){var d=Math.cos(u),f=Math.sin(u),c=h.x,p=h.y,g=l.length,m,x,_,E;for(E=0;E<g;E++)m=l[E],x=m.x-c,_=m.y-p,m.x=c+(x*d-_*f),m.y=p+(x*f+_*d);return l}},s.contains=function(l,u){for(var h=u.x,d=u.y,f=l.length,c=l[f-1],p,g=0;g<f;g++){if(p=l[g],(h-c.x)*(p.y-c.y)+(d-c.y)*(c.x-p.x)>0)return!1;c=p}return!0},s.scale=function(l,u,h,d){if(u===1&&h===1)return l;d=d||s.centre(l);for(var f,c,p=0;p<l.length;p++)f=l[p],c=a.sub(f,d),l[p].x=d.x+c.x*u,l[p].y=d.y+c.y*h;return l},s.chamfer=function(l,u,h,d,f){typeof u=="number"?u=[u]:u=u||[8],h=typeof h<"u"?h:-1,d=d||2,f=f||14;for(var c=[],p=0;p<l.length;p++){var g=l[p-1>=0?p-1:l.length-1],m=l[p],x=l[(p+1)%l.length],_=u[p<u.length?p:u.length-1];if(_===0){c.push(m);continue}var E=a.normalise({x:m.y-g.y,y:g.x-m.x}),T=a.normalise({x:x.y-m.y,y:m.x-x.x}),y=Math.sqrt(2*Math.pow(_,2)),M=a.mult(o.clone(E),_),v=a.normalise(a.mult(a.add(E,T),.5)),S=a.sub(m,a.mult(v,y)),b=h;h===-1&&(b=Math.pow(_,.32)*1.75),b=o.clamp(b,d,f),b%2===1&&(b+=1);for(var w=Math.acos(a.dot(E,T)),A=w/b,R=0;R<b;R++)c.push(a.add(a.rotate(M,A*R),S))}return c},s.clockwiseSort=function(l){var u=s.mean(l);return l.sort(function(h,d){return a.angle(u,h)-a.angle(u,d)}),l},s.isConvex=function(l){var u=0,h=l.length,d,f,c,p;if(h<3)return null;for(d=0;d<h;d++)if(f=(d+1)%h,c=(d+2)%h,p=(l[f].x-l[d].x)*(l[c].y-l[f].y),p-=(l[f].y-l[d].y)*(l[c].x-l[f].x),p<0?u|=1:p>0&&(u|=2),u===3)return!1;return u!==0?!0:null},s.hull=function(l){var u=[],h=[],d,f;for(l=l.slice(0),l.sort(function(c,p){var g=c.x-p.x;return g!==0?g:c.y-p.y}),f=0;f<l.length;f+=1){for(d=l[f];h.length>=2&&a.cross3(h[h.length-2],h[h.length-1],d)<=0;)h.pop();h.push(d)}for(f=l.length-1;f>=0;f-=1){for(d=l[f];u.length>=2&&a.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),h.pop(),u.concat(h)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(2),l=i(7),u=i(0),h=i(1),d=i(11);(function(){s._timeCorrection=!0,s._inertiaScale=4,s._nextCollidingGroupId=1,s._nextNonCollidingGroupId=-1,s._nextCategory=1,s._baseDelta=1e3/60,s.create=function(c){var p={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:a.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},g=u.extend(p,c);return f(g,c),g},s.nextGroup=function(c){return c?s._nextNonCollidingGroupId--:s._nextCollidingGroupId++},s.nextCategory=function(){return s._nextCategory=s._nextCategory<<1,s._nextCategory};var f=function(c,p){p=p||{},s.set(c,{bounds:c.bounds||h.create(c.vertices),positionPrev:c.positionPrev||o.clone(c.position),anglePrev:c.anglePrev||c.angle,vertices:c.vertices,parts:c.parts||[c],isStatic:c.isStatic,isSleeping:c.isSleeping,parent:c.parent||c}),a.rotate(c.vertices,c.angle,c.position),d.rotate(c.axes,c.angle),h.update(c.bounds,c.vertices,c.velocity),s.set(c,{axes:p.axes||c.axes,area:p.area||c.area,mass:p.mass||c.mass,inertia:p.inertia||c.inertia});var g=c.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),m=c.isStatic?"#555":"#ccc",x=c.isStatic&&c.render.fillStyle===null?1:0;c.render.fillStyle=c.render.fillStyle||g,c.render.strokeStyle=c.render.strokeStyle||m,c.render.lineWidth=c.render.lineWidth||x,c.render.sprite.xOffset+=-(c.bounds.min.x-c.position.x)/(c.bounds.max.x-c.bounds.min.x),c.render.sprite.yOffset+=-(c.bounds.min.y-c.position.y)/(c.bounds.max.y-c.bounds.min.y)};s.set=function(c,p,g){var m;typeof p=="string"&&(m=p,p={},p[m]=g);for(m in p)if(Object.prototype.hasOwnProperty.call(p,m))switch(g=p[m],m){case"isStatic":s.setStatic(c,g);break;case"isSleeping":l.set(c,g);break;case"mass":s.setMass(c,g);break;case"density":s.setDensity(c,g);break;case"inertia":s.setInertia(c,g);break;case"vertices":s.setVertices(c,g);break;case"position":s.setPosition(c,g);break;case"angle":s.setAngle(c,g);break;case"velocity":s.setVelocity(c,g);break;case"angularVelocity":s.setAngularVelocity(c,g);break;case"speed":s.setSpeed(c,g);break;case"angularSpeed":s.setAngularSpeed(c,g);break;case"parts":s.setParts(c,g);break;case"centre":s.setCentre(c,g);break;default:c[m]=g}},s.setStatic=function(c,p){for(var g=0;g<c.parts.length;g++){var m=c.parts[g];p?(m.isStatic||(m._original={restitution:m.restitution,friction:m.friction,mass:m.mass,inertia:m.inertia,density:m.density,inverseMass:m.inverseMass,inverseInertia:m.inverseInertia}),m.restitution=0,m.friction=1,m.mass=m.inertia=m.density=1/0,m.inverseMass=m.inverseInertia=0,m.positionPrev.x=m.position.x,m.positionPrev.y=m.position.y,m.anglePrev=m.angle,m.angularVelocity=0,m.speed=0,m.angularSpeed=0,m.motion=0):m._original&&(m.restitution=m._original.restitution,m.friction=m._original.friction,m.mass=m._original.mass,m.inertia=m._original.inertia,m.density=m._original.density,m.inverseMass=m._original.inverseMass,m.inverseInertia=m._original.inverseInertia,m._original=null),m.isStatic=p}},s.setMass=function(c,p){var g=c.inertia/(c.mass/6);c.inertia=g*(p/6),c.inverseInertia=1/c.inertia,c.mass=p,c.inverseMass=1/c.mass,c.density=c.mass/c.area},s.setDensity=function(c,p){s.setMass(c,p*c.area),c.density=p},s.setInertia=function(c,p){c.inertia=p,c.inverseInertia=1/c.inertia},s.setVertices=function(c,p){p[0].body===c?c.vertices=p:c.vertices=a.create(p,c),c.axes=d.fromVertices(c.vertices),c.area=a.area(c.vertices),s.setMass(c,c.density*c.area);var g=a.centre(c.vertices);a.translate(c.vertices,g,-1),s.setInertia(c,s._inertiaScale*a.inertia(c.vertices,c.mass)),a.translate(c.vertices,c.position),h.update(c.bounds,c.vertices,c.velocity)},s.setParts=function(c,p,g){var m;for(p=p.slice(0),c.parts.length=0,c.parts.push(c),c.parent=c,m=0;m<p.length;m++){var x=p[m];x!==c&&(x.parent=c,c.parts.push(x))}if(c.parts.length!==1){if(g=typeof g<"u"?g:!0,g){var _=[];for(m=0;m<p.length;m++)_=_.concat(p[m].vertices);a.clockwiseSort(_);var E=a.hull(_),T=a.centre(E);s.setVertices(c,E),a.translate(c.vertices,T)}var y=s._totalProperties(c);c.area=y.area,c.parent=c,c.position.x=y.centre.x,c.position.y=y.centre.y,c.positionPrev.x=y.centre.x,c.positionPrev.y=y.centre.y,s.setMass(c,y.mass),s.setInertia(c,y.inertia),s.setPosition(c,y.centre)}},s.setCentre=function(c,p,g){g?(c.positionPrev.x+=p.x,c.positionPrev.y+=p.y,c.position.x+=p.x,c.position.y+=p.y):(c.positionPrev.x=p.x-(c.position.x-c.positionPrev.x),c.positionPrev.y=p.y-(c.position.y-c.positionPrev.y),c.position.x=p.x,c.position.y=p.y)},s.setPosition=function(c,p,g){var m=o.sub(p,c.position);g?(c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.velocity.x=m.x,c.velocity.y=m.y,c.speed=o.magnitude(m)):(c.positionPrev.x+=m.x,c.positionPrev.y+=m.y);for(var x=0;x<c.parts.length;x++){var _=c.parts[x];_.position.x+=m.x,_.position.y+=m.y,a.translate(_.vertices,m),h.update(_.bounds,_.vertices,c.velocity)}},s.setAngle=function(c,p,g){var m=p-c.angle;g?(c.anglePrev=c.angle,c.angularVelocity=m,c.angularSpeed=Math.abs(m)):c.anglePrev+=m;for(var x=0;x<c.parts.length;x++){var _=c.parts[x];_.angle+=m,a.rotate(_.vertices,m,c.position),d.rotate(_.axes,m),h.update(_.bounds,_.vertices,c.velocity),x>0&&o.rotateAbout(_.position,m,c.position,_.position)}},s.setVelocity=function(c,p){var g=c.deltaTime/s._baseDelta;c.positionPrev.x=c.position.x-p.x*g,c.positionPrev.y=c.position.y-p.y*g,c.velocity.x=(c.position.x-c.positionPrev.x)/g,c.velocity.y=(c.position.y-c.positionPrev.y)/g,c.speed=o.magnitude(c.velocity)},s.getVelocity=function(c){var p=s._baseDelta/c.deltaTime;return{x:(c.position.x-c.positionPrev.x)*p,y:(c.position.y-c.positionPrev.y)*p}},s.getSpeed=function(c){return o.magnitude(s.getVelocity(c))},s.setSpeed=function(c,p){s.setVelocity(c,o.mult(o.normalise(s.getVelocity(c)),p))},s.setAngularVelocity=function(c,p){var g=c.deltaTime/s._baseDelta;c.anglePrev=c.angle-p*g,c.angularVelocity=(c.angle-c.anglePrev)/g,c.angularSpeed=Math.abs(c.angularVelocity)},s.getAngularVelocity=function(c){return(c.angle-c.anglePrev)*s._baseDelta/c.deltaTime},s.getAngularSpeed=function(c){return Math.abs(s.getAngularVelocity(c))},s.setAngularSpeed=function(c,p){s.setAngularVelocity(c,u.sign(s.getAngularVelocity(c))*p)},s.translate=function(c,p,g){s.setPosition(c,o.add(c.position,p),g)},s.rotate=function(c,p,g,m){if(!g)s.setAngle(c,c.angle+p,m);else{var x=Math.cos(p),_=Math.sin(p),E=c.position.x-g.x,T=c.position.y-g.y;s.setPosition(c,{x:g.x+(E*x-T*_),y:g.y+(E*_+T*x)},m),s.setAngle(c,c.angle+p,m)}},s.scale=function(c,p,g,m){var x=0,_=0;m=m||c.position;for(var E=0;E<c.parts.length;E++){var T=c.parts[E];a.scale(T.vertices,p,g,m),T.axes=d.fromVertices(T.vertices),T.area=a.area(T.vertices),s.setMass(T,c.density*T.area),a.translate(T.vertices,{x:-T.position.x,y:-T.position.y}),s.setInertia(T,s._inertiaScale*a.inertia(T.vertices,T.mass)),a.translate(T.vertices,{x:T.position.x,y:T.position.y}),E>0&&(x+=T.area,_+=T.inertia),T.position.x=m.x+(T.position.x-m.x)*p,T.position.y=m.y+(T.position.y-m.y)*g,h.update(T.bounds,T.vertices,c.velocity)}c.parts.length>1&&(c.area=x,c.isStatic||(s.setMass(c,c.density*x),s.setInertia(c,_))),c.circleRadius&&(p===g?c.circleRadius*=p:c.circleRadius=null)},s.update=function(c,p){p=(typeof p<"u"?p:1e3/60)*c.timeScale;var g=p*p,m=s._timeCorrection?p/(c.deltaTime||p):1,x=1-c.frictionAir*(p/u._baseDelta),_=(c.position.x-c.positionPrev.x)*m,E=(c.position.y-c.positionPrev.y)*m;c.velocity.x=_*x+c.force.x/c.mass*g,c.velocity.y=E*x+c.force.y/c.mass*g,c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.position.x+=c.velocity.x,c.position.y+=c.velocity.y,c.deltaTime=p,c.angularVelocity=(c.angle-c.anglePrev)*x*m+c.torque/c.inertia*g,c.anglePrev=c.angle,c.angle+=c.angularVelocity;for(var T=0;T<c.parts.length;T++){var y=c.parts[T];a.translate(y.vertices,c.velocity),T>0&&(y.position.x+=c.velocity.x,y.position.y+=c.velocity.y),c.angularVelocity!==0&&(a.rotate(y.vertices,c.angularVelocity,c.position),d.rotate(y.axes,c.angularVelocity),T>0&&o.rotateAbout(y.position,c.angularVelocity,c.position,y.position)),h.update(y.bounds,y.vertices,c.velocity)}},s.updateVelocities=function(c){var p=s._baseDelta/c.deltaTime,g=c.velocity;g.x=(c.position.x-c.positionPrev.x)*p,g.y=(c.position.y-c.positionPrev.y)*p,c.speed=Math.sqrt(g.x*g.x+g.y*g.y),c.angularVelocity=(c.angle-c.anglePrev)*p,c.angularSpeed=Math.abs(c.angularVelocity)},s.applyForce=function(c,p,g){var m={x:p.x-c.position.x,y:p.y-c.position.y};c.force.x+=g.x,c.force.y+=g.y,c.torque+=m.x*g.y-m.y*g.x},s._totalProperties=function(c){for(var p={mass:0,area:0,inertia:0,centre:{x:0,y:0}},g=c.parts.length===1?0:1;g<c.parts.length;g++){var m=c.parts[g],x=m.mass!==1/0?m.mass:1;p.mass+=x,p.area+=m.area,p.inertia+=m.inertia,p.centre=o.add(p.centre,o.mult(m.position,x))}return p.centre=o.div(p.centre,p.mass),p}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(0);(function(){s.on=function(o,l,u){for(var h=l.split(" "),d,f=0;f<h.length;f++)d=h[f],o.events=o.events||{},o.events[d]=o.events[d]||[],o.events[d].push(u);return u},s.off=function(o,l,u){if(!l){o.events={};return}typeof l=="function"&&(u=l,l=a.keys(o.events).join(" "));for(var h=l.split(" "),d=0;d<h.length;d++){var f=o.events[h[d]],c=[];if(u&&f)for(var p=0;p<f.length;p++)f[p]!==u&&c.push(f[p]);o.events[h[d]]=c}},s.trigger=function(o,l,u){var h,d,f,c,p=o.events;if(p&&a.keys(p).length>0){u||(u={}),h=l.split(" ");for(var g=0;g<h.length;g++)if(d=h[g],f=p[d],f){c=a.clone(u,!1),c.name=d,c.source=o;for(var m=0;m<f.length;m++)f[m].apply(o,[c])}}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(5),o=i(0),l=i(1),u=i(4);(function(){s.create=function(h){return o.extend({id:o.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},h)},s.setModified=function(h,d,f,c){if(h.isModified=d,d&&h.cache&&(h.cache.allBodies=null,h.cache.allConstraints=null,h.cache.allComposites=null),f&&h.parent&&s.setModified(h.parent,d,f,c),c)for(var p=0;p<h.composites.length;p++){var g=h.composites[p];s.setModified(g,d,f,c)}},s.add=function(h,d){var f=[].concat(d);a.trigger(h,"beforeAdd",{object:d});for(var c=0;c<f.length;c++){var p=f[c];switch(p.type){case"body":if(p.parent!==p){o.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}s.addBody(h,p);break;case"constraint":s.addConstraint(h,p);break;case"composite":s.addComposite(h,p);break;case"mouseConstraint":s.addConstraint(h,p.constraint);break}}return a.trigger(h,"afterAdd",{object:d}),h},s.remove=function(h,d,f){var c=[].concat(d);a.trigger(h,"beforeRemove",{object:d});for(var p=0;p<c.length;p++){var g=c[p];switch(g.type){case"body":s.removeBody(h,g,f);break;case"constraint":s.removeConstraint(h,g,f);break;case"composite":s.removeComposite(h,g,f);break;case"mouseConstraint":s.removeConstraint(h,g.constraint);break}}return a.trigger(h,"afterRemove",{object:d}),h},s.addComposite=function(h,d){return h.composites.push(d),d.parent=h,s.setModified(h,!0,!0,!1),h},s.removeComposite=function(h,d,f){var c=o.indexOf(h.composites,d);if(c!==-1){var p=s.allBodies(d);s.removeCompositeAt(h,c);for(var g=0;g<p.length;g++)p[g].sleepCounter=0}if(f)for(var g=0;g<h.composites.length;g++)s.removeComposite(h.composites[g],d,!0);return h},s.removeCompositeAt=function(h,d){return h.composites.splice(d,1),s.setModified(h,!0,!0,!1),h},s.addBody=function(h,d){return h.bodies.push(d),s.setModified(h,!0,!0,!1),h},s.removeBody=function(h,d,f){var c=o.indexOf(h.bodies,d);if(c!==-1&&(s.removeBodyAt(h,c),d.sleepCounter=0),f)for(var p=0;p<h.composites.length;p++)s.removeBody(h.composites[p],d,!0);return h},s.removeBodyAt=function(h,d){return h.bodies.splice(d,1),s.setModified(h,!0,!0,!1),h},s.addConstraint=function(h,d){return h.constraints.push(d),s.setModified(h,!0,!0,!1),h},s.removeConstraint=function(h,d,f){var c=o.indexOf(h.constraints,d);if(c!==-1&&s.removeConstraintAt(h,c),f)for(var p=0;p<h.composites.length;p++)s.removeConstraint(h.composites[p],d,!0);return h},s.removeConstraintAt=function(h,d){return h.constraints.splice(d,1),s.setModified(h,!0,!0,!1),h},s.clear=function(h,d,f){if(f)for(var c=0;c<h.composites.length;c++)s.clear(h.composites[c],d,!0);return d?h.bodies=h.bodies.filter(function(p){return p.isStatic}):h.bodies.length=0,h.constraints.length=0,h.composites.length=0,s.setModified(h,!0,!0,!1),h},s.allBodies=function(h){if(h.cache&&h.cache.allBodies)return h.cache.allBodies;for(var d=[].concat(h.bodies),f=0;f<h.composites.length;f++)d=d.concat(s.allBodies(h.composites[f]));return h.cache&&(h.cache.allBodies=d),d},s.allConstraints=function(h){if(h.cache&&h.cache.allConstraints)return h.cache.allConstraints;for(var d=[].concat(h.constraints),f=0;f<h.composites.length;f++)d=d.concat(s.allConstraints(h.composites[f]));return h.cache&&(h.cache.allConstraints=d),d},s.allComposites=function(h){if(h.cache&&h.cache.allComposites)return h.cache.allComposites;for(var d=[].concat(h.composites),f=0;f<h.composites.length;f++)d=d.concat(s.allComposites(h.composites[f]));return h.cache&&(h.cache.allComposites=d),d},s.get=function(h,d,f){var c,p;switch(f){case"body":c=s.allBodies(h);break;case"constraint":c=s.allConstraints(h);break;case"composite":c=s.allComposites(h).concat(h);break}return c?(p=c.filter(function(g){return g.id.toString()===d.toString()}),p.length===0?null:p[0]):null},s.move=function(h,d,f){return s.remove(h,d),s.add(f,d),h},s.rebase=function(h){for(var d=s.allBodies(h).concat(s.allConstraints(h)).concat(s.allComposites(h)),f=0;f<d.length;f++)d[f].id=o.nextId();return h},s.translate=function(h,d,f){for(var c=f?s.allBodies(h):h.bodies,p=0;p<c.length;p++)u.translate(c[p],d);return h},s.rotate=function(h,d,f,c){for(var p=Math.cos(d),g=Math.sin(d),m=c?s.allBodies(h):h.bodies,x=0;x<m.length;x++){var _=m[x],E=_.position.x-f.x,T=_.position.y-f.y;u.setPosition(_,{x:f.x+(E*p-T*g),y:f.y+(E*g+T*p)}),u.rotate(_,d)}return h},s.scale=function(h,d,f,c,p){for(var g=p?s.allBodies(h):h.bodies,m=0;m<g.length;m++){var x=g[m],_=x.position.x-c.x,E=x.position.y-c.y;u.setPosition(x,{x:c.x+_*d,y:c.y+E*f}),u.scale(x,d,f)}return h},s.bounds=function(h){for(var d=s.allBodies(h),f=[],c=0;c<d.length;c+=1){var p=d[c];f.push(p.bounds.min,p.bounds.max)}return l.create(f)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(4),o=i(5),l=i(0);(function(){s._motionWakeThreshold=.18,s._motionSleepThreshold=.08,s._minBias=.9,s.update=function(u,h){for(var d=h/l._baseDelta,f=s._motionSleepThreshold,c=0;c<u.length;c++){var p=u[c],g=a.getSpeed(p),m=a.getAngularSpeed(p),x=g*g+m*m;if(p.force.x!==0||p.force.y!==0){s.set(p,!1);continue}var _=Math.min(p.motion,x),E=Math.max(p.motion,x);p.motion=s._minBias*_+(1-s._minBias)*E,p.sleepThreshold>0&&p.motion<f?(p.sleepCounter+=1,p.sleepCounter>=p.sleepThreshold/d&&s.set(p,!0)):p.sleepCounter>0&&(p.sleepCounter-=1)}},s.afterCollisions=function(u){for(var h=s._motionSleepThreshold,d=0;d<u.length;d++){var f=u[d];if(f.isActive){var c=f.collision,p=c.bodyA.parent,g=c.bodyB.parent;if(!(p.isSleeping&&g.isSleeping||p.isStatic||g.isStatic)&&(p.isSleeping||g.isSleeping)){var m=p.isSleeping&&!p.isStatic?p:g,x=m===p?g:p;!m.isStatic&&x.motion>h&&s.set(m,!1)}}}},s.set=function(u,h){var d=u.isSleeping;h?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||o.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&o.trigger(u,"sleepEnd"))}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(9);(function(){var l=[],u={overlap:0,axis:null},h={overlap:0,axis:null};s.create=function(d,f){return{pair:null,collided:!1,bodyA:d,bodyB:f,parentA:d.parent,parentB:f.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},s.collides=function(d,f,c){if(s._overlapAxes(u,d.vertices,f.vertices,d.axes),u.overlap<=0||(s._overlapAxes(h,f.vertices,d.vertices,f.axes),h.overlap<=0))return null;var p=c&&c.table[o.id(d,f)],g;p?g=p.collision:(g=s.create(d,f),g.collided=!0,g.bodyA=d.id<f.id?d:f,g.bodyB=d.id<f.id?f:d,g.parentA=g.bodyA.parent,g.parentB=g.bodyB.parent),d=g.bodyA,f=g.bodyB;var m;u.overlap<h.overlap?m=u:m=h;var x=g.normal,_=g.tangent,E=g.penetration,T=g.supports,y=m.overlap,M=m.axis,v=M.x,S=M.y,b=f.position.x-d.position.x,w=f.position.y-d.position.y;v*b+S*w>=0&&(v=-v,S=-S),x.x=v,x.y=S,_.x=-S,_.y=v,E.x=v*y,E.y=S*y,g.depth=y;var A=s._findSupports(d,f,x,1),R=0;if(a.contains(d.vertices,A[0])&&(T[R++]=A[0]),a.contains(d.vertices,A[1])&&(T[R++]=A[1]),R<2){var D=s._findSupports(f,d,x,-1);a.contains(f.vertices,D[0])&&(T[R++]=D[0]),R<2&&a.contains(f.vertices,D[1])&&(T[R++]=D[1])}return R===0&&(T[R++]=A[0]),g.supportCount=R,g},s._overlapAxes=function(d,f,c,p){var g=f.length,m=c.length,x=f[0].x,_=f[0].y,E=c[0].x,T=c[0].y,y=p.length,M=Number.MAX_VALUE,v=0,S,b,w,A,R,D;for(R=0;R<y;R++){var L=p[R],N=L.x,H=L.y,O=x*N+_*H,k=E*N+T*H,G=O,Y=k;for(D=1;D<g;D+=1)A=f[D].x*N+f[D].y*H,A>G?G=A:A<O&&(O=A);for(D=1;D<m;D+=1)A=c[D].x*N+c[D].y*H,A>Y?Y=A:A<k&&(k=A);if(b=G-k,w=Y-O,S=b<w?b:w,S<M&&(M=S,v=R,S<=0))break}d.axis=p[v],d.overlap=M},s._findSupports=function(d,f,c,p){var g=f.vertices,m=g.length,x=d.position.x,_=d.position.y,E=c.x*p,T=c.y*p,y=g[0],M=y,v=E*(x-M.x)+T*(_-M.y),S,b,w;for(w=1;w<m;w+=1)M=g[w],b=E*(x-M.x)+T*(_-M.y),b<v&&(v=b,y=M);return S=g[(m+y.index-1)%m],v=E*(x-S.x)+T*(_-S.y),M=g[(y.index+1)%m],E*(x-M.x)+T*(_-M.y)<v?(l[0]=y,l[1]=M,l):(l[0]=y,l[1]=S,l)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(16);(function(){s.create=function(o,l){var u=o.bodyA,h=o.bodyB,d={id:s.id(u,h),bodyA:u,bodyB:h,collision:o,contacts:[a.create(),a.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||h.isSensor,timeCreated:l,timeUpdated:l,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return s.update(d,o,l),d},s.update=function(o,l,u){var h=l.supports,d=l.supportCount,f=o.contacts,c=l.parentA,p=l.parentB;o.isActive=!0,o.timeUpdated=u,o.collision=l,o.separation=l.depth,o.inverseMass=c.inverseMass+p.inverseMass,o.friction=c.friction<p.friction?c.friction:p.friction,o.frictionStatic=c.frictionStatic>p.frictionStatic?c.frictionStatic:p.frictionStatic,o.restitution=c.restitution>p.restitution?c.restitution:p.restitution,o.slop=c.slop>p.slop?c.slop:p.slop,o.contactCount=d,l.pair=o;var g=h[0],m=f[0],x=h[1],_=f[1];(_.vertex===g||m.vertex===x)&&(f[1]=m,f[0]=m=_,_=f[1]),m.vertex=g,_.vertex=x},s.setActive=function(o,l,u){l?(o.isActive=!0,o.timeUpdated=u):(o.isActive=!1,o.contactCount=0)},s.id=function(o,l){return o.id<l.id?o.id.toString(36)+":"+l.id.toString(36):l.id.toString(36)+":"+o.id.toString(36)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(2),l=i(7),u=i(1),h=i(11),d=i(0);(function(){s._warming=.4,s._torqueDampen=1,s._minLength=1e-6,s.create=function(f){var c=f;c.bodyA&&!c.pointA&&(c.pointA={x:0,y:0}),c.bodyB&&!c.pointB&&(c.pointB={x:0,y:0});var p=c.bodyA?o.add(c.bodyA.position,c.pointA):c.pointA,g=c.bodyB?o.add(c.bodyB.position,c.pointB):c.pointB,m=o.magnitude(o.sub(p,g));c.length=typeof c.length<"u"?c.length:m,c.id=c.id||d.nextId(),c.label=c.label||"Constraint",c.type="constraint",c.stiffness=c.stiffness||(c.length>0?1:.7),c.damping=c.damping||0,c.angularStiffness=c.angularStiffness||0,c.angleA=c.bodyA?c.bodyA.angle:c.angleA,c.angleB=c.bodyB?c.bodyB.angle:c.angleB,c.plugin={};var x={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return c.length===0&&c.stiffness>.1?(x.type="pin",x.anchors=!1):c.stiffness<.9&&(x.type="spring"),c.render=d.extend(x,c.render),c},s.preSolveAll=function(f){for(var c=0;c<f.length;c+=1){var p=f[c],g=p.constraintImpulse;p.isStatic||g.x===0&&g.y===0&&g.angle===0||(p.position.x+=g.x,p.position.y+=g.y,p.angle+=g.angle)}},s.solveAll=function(f,c){for(var p=d.clamp(c/d._baseDelta,0,1),g=0;g<f.length;g+=1){var m=f[g],x=!m.bodyA||m.bodyA&&m.bodyA.isStatic,_=!m.bodyB||m.bodyB&&m.bodyB.isStatic;(x||_)&&s.solve(f[g],p)}for(g=0;g<f.length;g+=1)m=f[g],x=!m.bodyA||m.bodyA&&m.bodyA.isStatic,_=!m.bodyB||m.bodyB&&m.bodyB.isStatic,!x&&!_&&s.solve(f[g],p)},s.solve=function(f,c){var p=f.bodyA,g=f.bodyB,m=f.pointA,x=f.pointB;if(!(!p&&!g)){p&&!p.isStatic&&(o.rotate(m,p.angle-f.angleA,m),f.angleA=p.angle),g&&!g.isStatic&&(o.rotate(x,g.angle-f.angleB,x),f.angleB=g.angle);var _=m,E=x;if(p&&(_=o.add(p.position,m)),g&&(E=o.add(g.position,x)),!(!_||!E)){var T=o.sub(_,E),y=o.magnitude(T);y<s._minLength&&(y=s._minLength);var M=(y-f.length)/y,v=f.stiffness>=1||f.length===0,S=v?f.stiffness*c:f.stiffness*c*c,b=f.damping*c,w=o.mult(T,M*S),A=(p?p.inverseMass:0)+(g?g.inverseMass:0),R=(p?p.inverseInertia:0)+(g?g.inverseInertia:0),D=A+R,L,N,H,O,k;if(b>0){var G=o.create();H=o.div(T,y),k=o.sub(g&&o.sub(g.position,g.positionPrev)||G,p&&o.sub(p.position,p.positionPrev)||G),O=o.dot(H,k)}p&&!p.isStatic&&(N=p.inverseMass/A,p.constraintImpulse.x-=w.x*N,p.constraintImpulse.y-=w.y*N,p.position.x-=w.x*N,p.position.y-=w.y*N,b>0&&(p.positionPrev.x-=b*H.x*O*N,p.positionPrev.y-=b*H.y*O*N),L=o.cross(m,w)/D*s._torqueDampen*p.inverseInertia*(1-f.angularStiffness),p.constraintImpulse.angle-=L,p.angle-=L),g&&!g.isStatic&&(N=g.inverseMass/A,g.constraintImpulse.x+=w.x*N,g.constraintImpulse.y+=w.y*N,g.position.x+=w.x*N,g.position.y+=w.y*N,b>0&&(g.positionPrev.x+=b*H.x*O*N,g.positionPrev.y+=b*H.y*O*N),L=o.cross(x,w)/D*s._torqueDampen*g.inverseInertia*(1-f.angularStiffness),g.constraintImpulse.angle+=L,g.angle+=L)}}},s.postSolveAll=function(f){for(var c=0;c<f.length;c++){var p=f[c],g=p.constraintImpulse;if(!(p.isStatic||g.x===0&&g.y===0&&g.angle===0)){l.set(p,!1);for(var m=0;m<p.parts.length;m++){var x=p.parts[m];a.translate(x.vertices,g),m>0&&(x.position.x+=g.x,x.position.y+=g.y),g.angle!==0&&(a.rotate(x.vertices,g.angle,p.position),h.rotate(x.axes,g.angle),m>0&&o.rotateAbout(x.position,g.angle,p.position,x.position)),u.update(x.bounds,x.vertices,p.velocity)}g.angle*=s._warming,g.x*=s._warming,g.y*=s._warming}}},s.pointAWorld=function(f){return{x:(f.bodyA?f.bodyA.position.x:0)+(f.pointA?f.pointA.x:0),y:(f.bodyA?f.bodyA.position.y:0)+(f.pointA?f.pointA.y:0)}},s.pointBWorld=function(f){return{x:(f.bodyB?f.bodyB.position.x:0)+(f.pointB?f.pointB.x:0),y:(f.bodyB?f.bodyB.position.y:0)+(f.pointB?f.pointB.y:0)}},s.currentLength=function(f){var c=(f.bodyA?f.bodyA.position.x:0)+(f.pointA?f.pointA.x:0),p=(f.bodyA?f.bodyA.position.y:0)+(f.pointA?f.pointA.y:0),g=(f.bodyB?f.bodyB.position.x:0)+(f.pointB?f.pointB.x:0),m=(f.bodyB?f.bodyB.position.y:0)+(f.pointB?f.pointB.y:0),x=c-g,_=p-m;return Math.sqrt(x*x+_*_)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(2),o=i(0);(function(){s.fromVertices=function(l){for(var u={},h=0;h<l.length;h++){var d=(h+1)%l.length,f=a.normalise({x:l[d].y-l[h].y,y:l[h].x-l[d].x}),c=f.y===0?1/0:f.x/f.y;c=c.toFixed(3).toString(),u[c]=f}return o.values(u)},s.rotate=function(l,u){if(u!==0)for(var h=Math.cos(u),d=Math.sin(u),f=0;f<l.length;f++){var c=l[f],p;p=c.x*h-c.y*d,c.y=c.x*d+c.y*h,c.x=p}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(0),l=i(4),u=i(1),h=i(2);(function(){s.rectangle=function(d,f,c,p,g){g=g||{};var m={label:"Rectangle Body",position:{x:d,y:f},vertices:a.fromPath("L 0 0 L "+c+" 0 L "+c+" "+p+" L 0 "+p)};if(g.chamfer){var x=g.chamfer;m.vertices=a.chamfer(m.vertices,x.radius,x.quality,x.qualityMin,x.qualityMax),delete g.chamfer}return l.create(o.extend({},m,g))},s.trapezoid=function(d,f,c,p,g,m){m=m||{},g>=1&&o.warn("Bodies.trapezoid: slope parameter must be < 1."),g*=.5;var x=(1-g*2)*c,_=c*g,E=_+x,T=E+_,y;g<.5?y="L 0 0 L "+_+" "+-p+" L "+E+" "+-p+" L "+T+" 0":y="L 0 0 L "+E+" "+-p+" L "+T+" 0";var M={label:"Trapezoid Body",position:{x:d,y:f},vertices:a.fromPath(y)};if(m.chamfer){var v=m.chamfer;M.vertices=a.chamfer(M.vertices,v.radius,v.quality,v.qualityMin,v.qualityMax),delete m.chamfer}return l.create(o.extend({},M,m))},s.circle=function(d,f,c,p,g){p=p||{};var m={label:"Circle Body",circleRadius:c};g=g||25;var x=Math.ceil(Math.max(10,Math.min(g,c)));return x%2===1&&(x+=1),s.polygon(d,f,x,c,o.extend({},m,p))},s.polygon=function(d,f,c,p,g){if(g=g||{},c<3)return s.circle(d,f,p,g);for(var m=2*Math.PI/c,x="",_=m*.5,E=0;E<c;E+=1){var T=_+E*m,y=Math.cos(T)*p,M=Math.sin(T)*p;x+="L "+y.toFixed(3)+" "+M.toFixed(3)+" "}var v={label:"Polygon Body",position:{x:d,y:f},vertices:a.fromPath(x)};if(g.chamfer){var S=g.chamfer;v.vertices=a.chamfer(v.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete g.chamfer}return l.create(o.extend({},v,g))},s.fromVertices=function(d,f,c,p,g,m,x,_){var E=o.getDecomp(),T,y,M,v,S,b,w,A,R,D,L;for(T=!!(E&&E.quickDecomp),p=p||{},M=[],g=typeof g<"u"?g:!1,m=typeof m<"u"?m:.01,x=typeof x<"u"?x:10,_=typeof _<"u"?_:.01,o.isArray(c[0])||(c=[c]),D=0;D<c.length;D+=1)if(b=c[D],v=a.isConvex(b),S=!v,S&&!T&&o.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),v||!T)v?b=a.clockwiseSort(b):b=a.hull(b),M.push({position:{x:d,y:f},vertices:b});else{var N=b.map(function(se){return[se.x,se.y]});E.makeCCW(N),m!==!1&&E.removeCollinearPoints(N,m),_!==!1&&E.removeDuplicatePoints&&E.removeDuplicatePoints(N,_);var H=E.quickDecomp(N);for(w=0;w<H.length;w++){var O=H[w],k=O.map(function(se){return{x:se[0],y:se[1]}});x>0&&a.area(k)<x||M.push({position:a.centre(k),vertices:k})}}for(w=0;w<M.length;w++)M[w]=l.create(o.extend(M[w],p));if(g){var G=5;for(w=0;w<M.length;w++){var Y=M[w];for(A=w+1;A<M.length;A++){var K=M[A];if(u.overlaps(Y.bounds,K.bounds)){var he=Y.vertices,Te=K.vertices;for(R=0;R<Y.vertices.length;R++)for(L=0;L<K.vertices.length;L++){var J=h.magnitudeSquared(h.sub(he[(R+1)%he.length],Te[L])),ae=h.magnitudeSquared(h.sub(he[R],Te[(L+1)%Te.length]));J<G&&ae<G&&(he[R].isInternal=!0,Te[L].isInternal=!0)}}}}}return M.length>1?(y=l.create(o.extend({parts:M.slice(0)},p)),l.setPosition(y,{x:d,y:f}),y):M[0]}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(0),o=i(8);(function(){s.create=function(l){var u={bodies:[],collisions:[],pairs:null};return a.extend(u,l)},s.setBodies=function(l,u){l.bodies=u.slice(0)},s.clear=function(l){l.bodies=[],l.collisions=[]},s.collisions=function(l){var u=l.pairs,h=l.bodies,d=h.length,f=s.canCollide,c=o.collides,p=l.collisions,g=0,m,x;for(h.sort(s._compareBoundsX),m=0;m<d;m++){var _=h[m],E=_.bounds,T=_.bounds.max.x,y=_.bounds.max.y,M=_.bounds.min.y,v=_.isStatic||_.isSleeping,S=_.parts.length,b=S===1;for(x=m+1;x<d;x++){var w=h[x],A=w.bounds;if(A.min.x>T)break;if(!(y<A.min.y||M>A.max.y)&&!(v&&(w.isStatic||w.isSleeping))&&f(_.collisionFilter,w.collisionFilter)){var R=w.parts.length;if(b&&R===1){var D=c(_,w,u);D&&(p[g++]=D)}else for(var L=S>1?1:0,N=R>1?1:0,H=L;H<S;H++)for(var O=_.parts[H],E=O.bounds,k=N;k<R;k++){var G=w.parts[k],A=G.bounds;if(!(E.min.x>A.max.x||E.max.x<A.min.x||E.max.y<A.min.y||E.min.y>A.max.y)){var D=c(O,G,u);D&&(p[g++]=D)}}}}}return p.length!==g&&(p.length=g),p},s.canCollide=function(l,u){return l.group===u.group&&l.group!==0?l.group>0:(l.mask&u.category)!==0&&(u.mask&l.category)!==0},s._compareBoundsX=function(l,u){return l.bounds.min.x-u.bounds.min.x}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(0);(function(){s.create=function(o){var l={};return o||a.log("Mouse.create: element was undefined, defaulting to document.body","warn"),l.element=o||document.body,l.absolute={x:0,y:0},l.position={x:0,y:0},l.mousedownPosition={x:0,y:0},l.mouseupPosition={x:0,y:0},l.offset={x:0,y:0},l.scale={x:1,y:1},l.wheelDelta=0,l.button=-1,l.pixelRatio=parseInt(l.element.getAttribute("data-pixel-ratio"),10)||1,l.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},l.mousemove=function(u){var h=s._getRelativeMousePosition(u,l.element,l.pixelRatio),d=u.changedTouches;d&&(l.button=0,u.preventDefault()),l.absolute.x=h.x,l.absolute.y=h.y,l.position.x=l.absolute.x*l.scale.x+l.offset.x,l.position.y=l.absolute.y*l.scale.y+l.offset.y,l.sourceEvents.mousemove=u},l.mousedown=function(u){var h=s._getRelativeMousePosition(u,l.element,l.pixelRatio),d=u.changedTouches;d?(l.button=0,u.preventDefault()):l.button=u.button,l.absolute.x=h.x,l.absolute.y=h.y,l.position.x=l.absolute.x*l.scale.x+l.offset.x,l.position.y=l.absolute.y*l.scale.y+l.offset.y,l.mousedownPosition.x=l.position.x,l.mousedownPosition.y=l.position.y,l.sourceEvents.mousedown=u},l.mouseup=function(u){var h=s._getRelativeMousePosition(u,l.element,l.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),l.button=-1,l.absolute.x=h.x,l.absolute.y=h.y,l.position.x=l.absolute.x*l.scale.x+l.offset.x,l.position.y=l.absolute.y*l.scale.y+l.offset.y,l.mouseupPosition.x=l.position.x,l.mouseupPosition.y=l.position.y,l.sourceEvents.mouseup=u},l.mousewheel=function(u){l.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),l.sourceEvents.mousewheel=u},s.setElement(l,l.element),l},s.setElement=function(o,l){o.element=l,l.addEventListener("mousemove",o.mousemove,{passive:!0}),l.addEventListener("mousedown",o.mousedown,{passive:!0}),l.addEventListener("mouseup",o.mouseup,{passive:!0}),l.addEventListener("wheel",o.mousewheel,{passive:!1}),l.addEventListener("touchmove",o.mousemove,{passive:!1}),l.addEventListener("touchstart",o.mousedown,{passive:!1}),l.addEventListener("touchend",o.mouseup,{passive:!1})},s.clearSourceEvents=function(o){o.sourceEvents.mousemove=null,o.sourceEvents.mousedown=null,o.sourceEvents.mouseup=null,o.sourceEvents.mousewheel=null,o.wheelDelta=0},s.setOffset=function(o,l){o.offset.x=l.x,o.offset.y=l.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},s.setScale=function(o,l){o.scale.x=l.x,o.scale.y=l.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},s._getRelativeMousePosition=function(o,l,u){var h=l.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,f=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,c=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,p=o.changedTouches,g,m;return p?(g=p[0].pageX-h.left-f,m=p[0].pageY-h.top-c):(g=o.pageX-h.left-f,m=o.pageY-h.top-c),{x:g/(l.clientWidth/(l.width||l.clientWidth)*u),y:m/(l.clientHeight/(l.height||l.clientHeight)*u)}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(0);(function(){s._registry={},s.register=function(o){if(s.isPlugin(o)||a.warn("Plugin.register:",s.toString(o),"does not implement all required fields."),o.name in s._registry){var l=s._registry[o.name],u=s.versionParse(o.version).number,h=s.versionParse(l.version).number;u>h?(a.warn("Plugin.register:",s.toString(l),"was upgraded to",s.toString(o)),s._registry[o.name]=o):u<h?a.warn("Plugin.register:",s.toString(l),"can not be downgraded to",s.toString(o)):o!==l&&a.warn("Plugin.register:",s.toString(o),"is already registered to different plugin object")}else s._registry[o.name]=o;return o},s.resolve=function(o){return s._registry[s.dependencyParse(o).name]},s.toString=function(o){return typeof o=="string"?o:(o.name||"anonymous")+"@"+(o.version||o.range||"0.0.0")},s.isPlugin=function(o){return o&&o.name&&o.version&&o.install},s.isUsed=function(o,l){return o.used.indexOf(l)>-1},s.isFor=function(o,l){var u=o.for&&s.dependencyParse(o.for);return!o.for||l.name===u.name&&s.versionSatisfies(l.version,u.range)},s.use=function(o,l){if(o.uses=(o.uses||[]).concat(l||[]),o.uses.length===0){a.warn("Plugin.use:",s.toString(o),"does not specify any dependencies to install.");return}for(var u=s.dependencies(o),h=a.topologicalSort(u),d=[],f=0;f<h.length;f+=1)if(h[f]!==o.name){var c=s.resolve(h[f]);if(!c){d.push("❌ "+h[f]);continue}s.isUsed(o,c.name)||(s.isFor(c,o)||(a.warn("Plugin.use:",s.toString(c),"is for",c.for,"but installed on",s.toString(o)+"."),c._warned=!0),c.install?c.install(o):(a.warn("Plugin.use:",s.toString(c),"does not specify an install function."),c._warned=!0),c._warned?(d.push("🔶 "+s.toString(c)),delete c._warned):d.push("✅ "+s.toString(c)),o.used.push(c.name))}d.length>0&&a.info(d.join("  "))},s.dependencies=function(o,l){var u=s.dependencyParse(o),h=u.name;if(l=l||{},!(h in l)){o=s.resolve(o)||o,l[h]=a.map(o.uses||[],function(f){s.isPlugin(f)&&s.register(f);var c=s.dependencyParse(f),p=s.resolve(f);return p&&!s.versionSatisfies(p.version,c.range)?(a.warn("Plugin.dependencies:",s.toString(p),"does not satisfy",s.toString(c),"used by",s.toString(u)+"."),p._warned=!0,o._warned=!0):p||(a.warn("Plugin.dependencies:",s.toString(f),"used by",s.toString(u),"could not be resolved."),o._warned=!0),c.name});for(var d=0;d<l[h].length;d+=1)s.dependencies(l[h][d],l);return l}},s.dependencyParse=function(o){if(a.isString(o)){var l=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return l.test(o)||a.warn("Plugin.dependencyParse:",o,"is not a valid dependency string."),{name:o.split("@")[0],range:o.split("@")[1]||"*"}}return{name:o.name,range:o.range||o.version}},s.versionParse=function(o){var l=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;l.test(o)||a.warn("Plugin.versionParse:",o,"is not a valid version or range.");var u=l.exec(o),h=Number(u[4]),d=Number(u[5]),f=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:o,operator:u[1]||u[2]||"",major:h,minor:d,patch:f,parts:[h,d,f],prerelease:u[7],number:h*1e8+d*1e4+f}},s.versionSatisfies=function(o,l){l=l||"*";var u=s.versionParse(l),h=s.versionParse(o);if(u.isRange){if(u.operator==="*"||o==="*")return!0;if(u.operator===">")return h.number>u.number;if(u.operator===">=")return h.number>=u.number;if(u.operator==="~")return h.major===u.major&&h.minor===u.minor&&h.patch>=u.patch;if(u.operator==="^")return u.major>0?h.major===u.major&&h.number>=u.number:u.minor>0?h.minor===u.minor&&h.patch>=u.patch:h.patch===u.patch}return o===l||o==="*"}})()}),(function(t,n){var i={};t.exports=i,(function(){i.create=function(s){return{vertex:s,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(7),o=i(18),l=i(13),u=i(19),h=i(5),d=i(6),f=i(10),c=i(0),p=i(4);(function(){s._deltaMax=1e3/60,s.create=function(g){g=g||{};var m={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},x=c.extend(m,g);return x.world=g.world||d.create({label:"World"}),x.pairs=g.pairs||u.create(),x.detector=g.detector||l.create(),x.detector.pairs=x.pairs,x.grid={buckets:[]},x.world.gravity=x.gravity,x.broadphase=x.grid,x.metrics={},x},s.update=function(g,m){var x=c.now(),_=g.world,E=g.detector,T=g.pairs,y=g.timing,M=y.timestamp,v;m>s._deltaMax&&c.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",s._deltaMax.toFixed(3),"ms."),m=typeof m<"u"?m:c._baseDelta,m*=y.timeScale,y.timestamp+=m,y.lastDelta=m;var S={timestamp:y.timestamp,delta:m};h.trigger(g,"beforeUpdate",S);var b=d.allBodies(_),w=d.allConstraints(_);for(_.isModified&&(l.setBodies(E,b),d.setModified(_,!1,!1,!0)),g.enableSleeping&&a.update(b,m),s._bodiesApplyGravity(b,g.gravity),m>0&&s._bodiesUpdate(b,m),h.trigger(g,"beforeSolve",S),f.preSolveAll(b),v=0;v<g.constraintIterations;v++)f.solveAll(w,m);f.postSolveAll(b);var A=l.collisions(E);u.update(T,A,M),g.enableSleeping&&a.afterCollisions(T.list),T.collisionStart.length>0&&h.trigger(g,"collisionStart",{pairs:T.collisionStart,timestamp:y.timestamp,delta:m});var R=c.clamp(20/g.positionIterations,0,1);for(o.preSolvePosition(T.list),v=0;v<g.positionIterations;v++)o.solvePosition(T.list,m,R);for(o.postSolvePosition(b),f.preSolveAll(b),v=0;v<g.constraintIterations;v++)f.solveAll(w,m);for(f.postSolveAll(b),o.preSolveVelocity(T.list),v=0;v<g.velocityIterations;v++)o.solveVelocity(T.list,m);return s._bodiesUpdateVelocities(b),T.collisionActive.length>0&&h.trigger(g,"collisionActive",{pairs:T.collisionActive,timestamp:y.timestamp,delta:m}),T.collisionEnd.length>0&&h.trigger(g,"collisionEnd",{pairs:T.collisionEnd,timestamp:y.timestamp,delta:m}),s._bodiesClearForces(b),h.trigger(g,"afterUpdate",S),g.timing.lastElapsed=c.now()-x,g},s.merge=function(g,m){if(c.extend(g,m),m.world){g.world=m.world,s.clear(g);for(var x=d.allBodies(g.world),_=0;_<x.length;_++){var E=x[_];a.set(E,!1),E.id=c.nextId()}}},s.clear=function(g){u.clear(g.pairs),l.clear(g.detector)},s._bodiesClearForces=function(g){for(var m=g.length,x=0;x<m;x++){var _=g[x];_.force.x=0,_.force.y=0,_.torque=0}},s._bodiesApplyGravity=function(g,m){var x=typeof m.scale<"u"?m.scale:.001,_=g.length;if(!(m.x===0&&m.y===0||x===0))for(var E=0;E<_;E++){var T=g[E];T.isStatic||T.isSleeping||(T.force.y+=T.mass*m.y*x,T.force.x+=T.mass*m.x*x)}},s._bodiesUpdate=function(g,m){for(var x=g.length,_=0;_<x;_++){var E=g[_];E.isStatic||E.isSleeping||p.update(E,m)}},s._bodiesUpdateVelocities=function(g){for(var m=g.length,x=0;x<m;x++)p.updateVelocities(g[x])}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(0),l=i(1);(function(){s._restingThresh=2,s._restingThreshTangent=Math.sqrt(6),s._positionDampen=.9,s._positionWarming=.8,s._frictionNormalMultiplier=5,s._frictionMaxStatic=Number.MAX_VALUE,s.preSolvePosition=function(u){var h,d,f,c=u.length;for(h=0;h<c;h++)d=u[h],d.isActive&&(f=d.contactCount,d.collision.parentA.totalContacts+=f,d.collision.parentB.totalContacts+=f)},s.solvePosition=function(u,h,d){var f,c,p,g,m,x,_,E,T=s._positionDampen*(d||1),y=o.clamp(h/o._baseDelta,0,1),M=u.length;for(f=0;f<M;f++)c=u[f],!(!c.isActive||c.isSensor)&&(p=c.collision,g=p.parentA,m=p.parentB,x=p.normal,c.separation=p.depth+x.x*(m.positionImpulse.x-g.positionImpulse.x)+x.y*(m.positionImpulse.y-g.positionImpulse.y));for(f=0;f<M;f++)c=u[f],!(!c.isActive||c.isSensor)&&(p=c.collision,g=p.parentA,m=p.parentB,x=p.normal,E=c.separation-c.slop*y,(g.isStatic||m.isStatic)&&(E*=2),g.isStatic||g.isSleeping||(_=T/g.totalContacts,g.positionImpulse.x+=x.x*E*_,g.positionImpulse.y+=x.y*E*_),m.isStatic||m.isSleeping||(_=T/m.totalContacts,m.positionImpulse.x-=x.x*E*_,m.positionImpulse.y-=x.y*E*_))},s.postSolvePosition=function(u){for(var h=s._positionWarming,d=u.length,f=a.translate,c=l.update,p=0;p<d;p++){var g=u[p],m=g.positionImpulse,x=m.x,_=m.y,E=g.velocity;if(g.totalContacts=0,x!==0||_!==0){for(var T=0;T<g.parts.length;T++){var y=g.parts[T];f(y.vertices,m),c(y.bounds,y.vertices,E),y.position.x+=x,y.position.y+=_}g.positionPrev.x+=x,g.positionPrev.y+=_,x*E.x+_*E.y<0?(m.x=0,m.y=0):(m.x*=h,m.y*=h)}}},s.preSolveVelocity=function(u){var h=u.length,d,f;for(d=0;d<h;d++){var c=u[d];if(!(!c.isActive||c.isSensor)){var p=c.contacts,g=c.contactCount,m=c.collision,x=m.parentA,_=m.parentB,E=m.normal,T=m.tangent;for(f=0;f<g;f++){var y=p[f],M=y.vertex,v=y.normalImpulse,S=y.tangentImpulse;if(v!==0||S!==0){var b=E.x*v+T.x*S,w=E.y*v+T.y*S;x.isStatic||x.isSleeping||(x.positionPrev.x+=b*x.inverseMass,x.positionPrev.y+=w*x.inverseMass,x.anglePrev+=x.inverseInertia*((M.x-x.position.x)*w-(M.y-x.position.y)*b)),_.isStatic||_.isSleeping||(_.positionPrev.x-=b*_.inverseMass,_.positionPrev.y-=w*_.inverseMass,_.anglePrev-=_.inverseInertia*((M.x-_.position.x)*w-(M.y-_.position.y)*b))}}}}},s.solveVelocity=function(u,h){var d=h/o._baseDelta,f=d*d,c=f*d,p=-s._restingThresh*d,g=s._restingThreshTangent,m=s._frictionNormalMultiplier*d,x=s._frictionMaxStatic,_=u.length,E,T,y,M;for(y=0;y<_;y++){var v=u[y];if(!(!v.isActive||v.isSensor)){var S=v.collision,b=S.parentA,w=S.parentB,A=S.normal.x,R=S.normal.y,D=S.tangent.x,L=S.tangent.y,N=v.inverseMass,H=v.friction*v.frictionStatic*m,O=v.contacts,k=v.contactCount,G=1/k,Y=b.position.x-b.positionPrev.x,K=b.position.y-b.positionPrev.y,he=b.angle-b.anglePrev,Te=w.position.x-w.positionPrev.x,J=w.position.y-w.positionPrev.y,ae=w.angle-w.anglePrev;for(M=0;M<k;M++){var se=O[M],Ce=se.vertex,le=Ce.x-b.position.x,Ue=Ce.y-b.position.y,it=Ce.x-w.position.x,Ie=Ce.y-w.position.y,Be=Y-Ue*he,je=K+le*he,ne=Te-Ie*ae,de=J+it*ae,fe=Be-ne,Ae=je-de,ge=A*fe+R*Ae,Ge=D*fe+L*Ae,De=v.separation+ge,Je=Math.min(De,1);Je=De<0?0:Je;var et=Je*H;Ge<-et||Ge>et?(T=Ge>0?Ge:-Ge,E=v.friction*(Ge>0?1:-1)*c,E<-T?E=-T:E>T&&(E=T)):(E=Ge,T=x);var at=le*R-Ue*A,z=it*R-Ie*A,St=G/(N+b.inverseInertia*at*at+w.inverseInertia*z*z),Ze=(1+v.restitution)*ge*St;if(E*=St,ge<p)se.normalImpulse=0;else{var ft=se.normalImpulse;se.normalImpulse+=Ze,se.normalImpulse>0&&(se.normalImpulse=0),Ze=se.normalImpulse-ft}if(Ge<-g||Ge>g)se.tangentImpulse=0;else{var xe=se.tangentImpulse;se.tangentImpulse+=E,se.tangentImpulse<-T&&(se.tangentImpulse=-T),se.tangentImpulse>T&&(se.tangentImpulse=T),E=se.tangentImpulse-xe}var gt=A*Ze+D*E,Fe=R*Ze+L*E;b.isStatic||b.isSleeping||(b.positionPrev.x+=gt*b.inverseMass,b.positionPrev.y+=Fe*b.inverseMass,b.anglePrev+=(le*Fe-Ue*gt)*b.inverseInertia),w.isStatic||w.isSleeping||(w.positionPrev.x-=gt*w.inverseMass,w.positionPrev.y-=Fe*w.inverseMass,w.anglePrev-=(it*Fe-Ie*gt)*w.inverseInertia)}}}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(9),o=i(0);(function(){s.create=function(l){return o.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},l)},s.update=function(l,u,h){var d=a.update,f=a.create,c=a.setActive,p=l.table,g=l.list,m=g.length,x=m,_=l.collisionStart,E=l.collisionEnd,T=l.collisionActive,y=u.length,M=0,v=0,S=0,b,w,A;for(A=0;A<y;A++)b=u[A],w=b.pair,w?(w.isActive&&(T[S++]=w),d(w,b,h)):(w=f(b,h),p[w.id]=w,_[M++]=w,g[x++]=w);for(x=0,m=g.length,A=0;A<m;A++)w=g[A],w.timeUpdated>=h?g[x++]=w:(c(w,!1,h),w.collision.bodyA.sleepCounter>0&&w.collision.bodyB.sleepCounter>0?g[x++]=w:(E[v++]=w,delete p[w.id]));g.length!==x&&(g.length=x),_.length!==M&&(_.length=M),E.length!==v&&(E.length=v),T.length!==S&&(T.length=S)},s.clear=function(l){return l.table={},l.list.length=0,l.collisionStart.length=0,l.collisionActive.length=0,l.collisionEnd.length=0,l}})()}),(function(t,n,i){var s=t.exports=i(21);s.Axes=i(11),s.Bodies=i(12),s.Body=i(4),s.Bounds=i(1),s.Collision=i(8),s.Common=i(0),s.Composite=i(6),s.Composites=i(22),s.Constraint=i(10),s.Contact=i(16),s.Detector=i(13),s.Engine=i(17),s.Events=i(5),s.Grid=i(23),s.Mouse=i(14),s.MouseConstraint=i(24),s.Pair=i(9),s.Pairs=i(19),s.Plugin=i(15),s.Query=i(25),s.Render=i(26),s.Resolver=i(18),s.Runner=i(27),s.SAT=i(28),s.Sleeping=i(7),s.Svg=i(29),s.Vector=i(2),s.Vertices=i(3),s.World=i(30),s.Engine.run=s.Runner.run,s.Common.deprecated(s.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,n,i){var s={};t.exports=s;var a=i(15),o=i(0);(function(){s.name="matter-js",s.version="0.20.0",s.uses=[],s.used=[],s.use=function(){a.use(s,Array.prototype.slice.call(arguments))},s.before=function(l,u){return l=l.replace(/^Matter./,""),o.chainPathBefore(s,l,u)},s.after=function(l,u){return l=l.replace(/^Matter./,""),o.chainPathAfter(s,l,u)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(6),o=i(10),l=i(0),u=i(4),h=i(12),d=l.deprecated;(function(){s.stack=function(f,c,p,g,m,x,_){for(var E=a.create({label:"Stack"}),T=f,y=c,M,v=0,S=0;S<g;S++){for(var b=0,w=0;w<p;w++){var A=_(T,y,w,S,M,v);if(A){var R=A.bounds.max.y-A.bounds.min.y,D=A.bounds.max.x-A.bounds.min.x;R>b&&(b=R),u.translate(A,{x:D*.5,y:R*.5}),T=A.bounds.max.x+m,a.addBody(E,A),M=A,v+=1}else T+=m}y+=b+x,T=f}return E},s.chain=function(f,c,p,g,m,x){for(var _=f.bodies,E=1;E<_.length;E++){var T=_[E-1],y=_[E],M=T.bounds.max.y-T.bounds.min.y,v=T.bounds.max.x-T.bounds.min.x,S=y.bounds.max.y-y.bounds.min.y,b=y.bounds.max.x-y.bounds.min.x,w={bodyA:T,pointA:{x:v*c,y:M*p},bodyB:y,pointB:{x:b*g,y:S*m}},A=l.extend(w,x);a.addConstraint(f,o.create(A))}return f.label+=" Chain",f},s.mesh=function(f,c,p,g,m){var x=f.bodies,_,E,T,y,M;for(_=0;_<p;_++){for(E=1;E<c;E++)T=x[E-1+_*c],y=x[E+_*c],a.addConstraint(f,o.create(l.extend({bodyA:T,bodyB:y},m)));if(_>0)for(E=0;E<c;E++)T=x[E+(_-1)*c],y=x[E+_*c],a.addConstraint(f,o.create(l.extend({bodyA:T,bodyB:y},m))),g&&E>0&&(M=x[E-1+(_-1)*c],a.addConstraint(f,o.create(l.extend({bodyA:M,bodyB:y},m)))),g&&E<c-1&&(M=x[E+1+(_-1)*c],a.addConstraint(f,o.create(l.extend({bodyA:M,bodyB:y},m))))}return f.label+=" Mesh",f},s.pyramid=function(f,c,p,g,m,x,_){return s.stack(f,c,p,g,m,x,function(E,T,y,M,v,S){var b=Math.min(g,Math.ceil(p/2)),w=v?v.bounds.max.x-v.bounds.min.x:0;if(!(M>b)){M=b-M;var A=M,R=p-1-M;if(!(y<A||y>R)){S===1&&u.translate(v,{x:(y+(p%2===1?1:-1))*w,y:0});var D=v?y*w:0;return _(f+D+y*m,T,y,M,v,S)}}})},s.newtonsCradle=function(f,c,p,g,m){for(var x=a.create({label:"Newtons Cradle"}),_=0;_<p;_++){var E=1.9,T=h.circle(f+_*(g*E),c+m,g,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),y=o.create({pointA:{x:f+_*(g*E),y:c},bodyB:T});a.addBody(x,T),a.addConstraint(x,y)}return x},d(s,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),s.car=function(f,c,p,g,m){var x=u.nextGroup(!0),_=20,E=-p*.5+_,T=p*.5-_,y=0,M=a.create({label:"Car"}),v=h.rectangle(f,c,p,g,{collisionFilter:{group:x},chamfer:{radius:g*.5},density:2e-4}),S=h.circle(f+E,c+y,m,{collisionFilter:{group:x},friction:.8}),b=h.circle(f+T,c+y,m,{collisionFilter:{group:x},friction:.8}),w=o.create({bodyB:v,pointB:{x:E,y},bodyA:S,stiffness:1,length:0}),A=o.create({bodyB:v,pointB:{x:T,y},bodyA:b,stiffness:1,length:0});return a.addBody(M,v),a.addBody(M,S),a.addBody(M,b),a.addConstraint(M,w),a.addConstraint(M,A),M},d(s,"car","Composites.car ➤ moved to car example"),s.softBody=function(f,c,p,g,m,x,_,E,T,y){T=l.extend({inertia:1/0},T),y=l.extend({stiffness:.2,render:{type:"line",anchors:!1}},y);var M=s.stack(f,c,p,g,m,x,function(v,S){return h.circle(v,S,E,T)});return s.mesh(M,p,g,_,y),M.label="Soft Body",M},d(s,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,n,i){var s={};t.exports=s;var a=i(9),o=i(0),l=o.deprecated;(function(){s.create=function(u){var h={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return o.extend(h,u)},s.update=function(u,h,d,f){var c,p,g,m=d.world,x=u.buckets,_,E,T=!1;for(c=0;c<h.length;c++){var y=h[c];if(!(y.isSleeping&&!f)&&!(m.bounds&&(y.bounds.max.x<m.bounds.min.x||y.bounds.min.x>m.bounds.max.x||y.bounds.max.y<m.bounds.min.y||y.bounds.min.y>m.bounds.max.y))){var M=s._getRegion(u,y);if(!y.region||M.id!==y.region.id||f){(!y.region||f)&&(y.region=M);var v=s._regionUnion(M,y.region);for(p=v.startCol;p<=v.endCol;p++)for(g=v.startRow;g<=v.endRow;g++){E=s._getBucketId(p,g),_=x[E];var S=p>=M.startCol&&p<=M.endCol&&g>=M.startRow&&g<=M.endRow,b=p>=y.region.startCol&&p<=y.region.endCol&&g>=y.region.startRow&&g<=y.region.endRow;!S&&b&&b&&_&&s._bucketRemoveBody(u,_,y),(y.region===M||S&&!b||f)&&(_||(_=s._createBucket(x,E)),s._bucketAddBody(u,_,y))}y.region=M,T=!0}}}T&&(u.pairsList=s._createActivePairsList(u))},l(s,"update","Grid.update ➤ replaced by Matter.Detector"),s.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},l(s,"clear","Grid.clear ➤ replaced by Matter.Detector"),s._regionUnion=function(u,h){var d=Math.min(u.startCol,h.startCol),f=Math.max(u.endCol,h.endCol),c=Math.min(u.startRow,h.startRow),p=Math.max(u.endRow,h.endRow);return s._createRegion(d,f,c,p)},s._getRegion=function(u,h){var d=h.bounds,f=Math.floor(d.min.x/u.bucketWidth),c=Math.floor(d.max.x/u.bucketWidth),p=Math.floor(d.min.y/u.bucketHeight),g=Math.floor(d.max.y/u.bucketHeight);return s._createRegion(f,c,p,g)},s._createRegion=function(u,h,d,f){return{id:u+","+h+","+d+","+f,startCol:u,endCol:h,startRow:d,endRow:f}},s._getBucketId=function(u,h){return"C"+u+"R"+h},s._createBucket=function(u,h){var d=u[h]=[];return d},s._bucketAddBody=function(u,h,d){var f=u.pairs,c=a.id,p=h.length,g;for(g=0;g<p;g++){var m=h[g];if(!(d.id===m.id||d.isStatic&&m.isStatic)){var x=c(d,m),_=f[x];_?_[2]+=1:f[x]=[d,m,1]}}h.push(d)},s._bucketRemoveBody=function(u,h,d){var f=u.pairs,c=a.id,p;h.splice(o.indexOf(h,d),1);var g=h.length;for(p=0;p<g;p++){var m=f[c(d,h[p])];m&&(m[2]-=1)}},s._createActivePairsList=function(u){var h,d=u.pairs,f=o.keys(d),c=f.length,p=[],g;for(g=0;g<c;g++)h=d[f[g]],h[2]>0?p.push(h):delete d[f[g]];return p}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(3),o=i(7),l=i(14),u=i(5),h=i(13),d=i(10),f=i(6),c=i(0),p=i(1);(function(){s.create=function(g,m){var x=(g?g.mouse:null)||(m?m.mouse:null);x||(g&&g.render&&g.render.canvas?x=l.create(g.render.canvas):m&&m.element?x=l.create(m.element):(x=l.create(),c.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var _=d.create({label:"Mouse Constraint",pointA:x.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),E={type:"mouseConstraint",mouse:x,element:null,body:null,constraint:_,collisionFilter:{category:1,mask:4294967295,group:0}},T=c.extend(E,m);return u.on(g,"beforeUpdate",function(){var y=f.allBodies(g.world);s.update(T,y),s._triggerEvents(T)}),T},s.update=function(g,m){var x=g.mouse,_=g.constraint,E=g.body;if(x.button===0){if(_.bodyB)o.set(_.bodyB,!1),_.pointA=x.position;else for(var T=0;T<m.length;T++)if(E=m[T],p.contains(E.bounds,x.position)&&h.canCollide(E.collisionFilter,g.collisionFilter))for(var y=E.parts.length>1?1:0;y<E.parts.length;y++){var M=E.parts[y];if(a.contains(M.vertices,x.position)){_.pointA=x.position,_.bodyB=g.body=E,_.pointB={x:x.position.x-E.position.x,y:x.position.y-E.position.y},_.angleB=E.angle,o.set(E,!1),u.trigger(g,"startdrag",{mouse:x,body:E});break}}}else _.bodyB=g.body=null,_.pointB=null,E&&u.trigger(g,"enddrag",{mouse:x,body:E})},s._triggerEvents=function(g){var m=g.mouse,x=m.sourceEvents;x.mousemove&&u.trigger(g,"mousemove",{mouse:m}),x.mousedown&&u.trigger(g,"mousedown",{mouse:m}),x.mouseup&&u.trigger(g,"mouseup",{mouse:m}),l.clearSourceEvents(m)}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(2),o=i(8),l=i(1),u=i(12),h=i(3);(function(){s.collides=function(d,f){for(var c=[],p=f.length,g=d.bounds,m=o.collides,x=l.overlaps,_=0;_<p;_++){var E=f[_],T=E.parts.length,y=T===1?0:1;if(x(E.bounds,g))for(var M=y;M<T;M++){var v=E.parts[M];if(x(v.bounds,g)){var S=m(v,d);if(S){c.push(S);break}}}}return c},s.ray=function(d,f,c,p){p=p||1e-100;for(var g=a.angle(f,c),m=a.magnitude(a.sub(f,c)),x=(c.x+f.x)*.5,_=(c.y+f.y)*.5,E=u.rectangle(x,_,m,p,{angle:g}),T=s.collides(E,d),y=0;y<T.length;y+=1){var M=T[y];M.body=M.bodyB=M.bodyA}return T},s.region=function(d,f,c){for(var p=[],g=0;g<d.length;g++){var m=d[g],x=l.overlaps(m.bounds,f);(x&&!c||!x&&c)&&p.push(m)}return p},s.point=function(d,f){for(var c=[],p=0;p<d.length;p++){var g=d[p];if(l.contains(g.bounds,f))for(var m=g.parts.length===1?0:1;m<g.parts.length;m++){var x=g.parts[m];if(l.contains(x.bounds,f)&&h.contains(x.vertices,f)){c.push(g);break}}}return c}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(4),o=i(0),l=i(6),u=i(1),h=i(5),d=i(2),f=i(14);(function(){var c,p;typeof window<"u"&&(c=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(y){window.setTimeout(function(){y(o.now())},1e3/60)},p=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),s._goodFps=30,s._goodDelta=1e3/60,s.create=function(y){var M={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!y.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},v=o.extend(M,y);return v.canvas&&(v.canvas.width=v.options.width||v.canvas.width,v.canvas.height=v.options.height||v.canvas.height),v.mouse=y.mouse,v.engine=y.engine,v.canvas=v.canvas||x(v.options.width,v.options.height),v.context=v.canvas.getContext("2d"),v.textures={},v.bounds=v.bounds||{min:{x:0,y:0},max:{x:v.canvas.width,y:v.canvas.height}},v.controller=s,v.options.showBroadphase=!1,v.options.pixelRatio!==1&&s.setPixelRatio(v,v.options.pixelRatio),o.isElement(v.element)&&v.element.appendChild(v.canvas),v},s.run=function(y){(function M(v){y.frameRequestId=c(M),g(y,v),s.world(y,v),y.context.setTransform(y.options.pixelRatio,0,0,y.options.pixelRatio,0,0),(y.options.showStats||y.options.showDebug)&&s.stats(y,y.context,v),(y.options.showPerformance||y.options.showDebug)&&s.performance(y,y.context,v),y.context.setTransform(1,0,0,1,0,0)})()},s.stop=function(y){p(y.frameRequestId)},s.setPixelRatio=function(y,M){var v=y.options,S=y.canvas;M==="auto"&&(M=_(S)),v.pixelRatio=M,S.setAttribute("data-pixel-ratio",M),S.width=v.width*M,S.height=v.height*M,S.style.width=v.width+"px",S.style.height=v.height+"px"},s.setSize=function(y,M,v){y.options.width=M,y.options.height=v,y.bounds.max.x=y.bounds.min.x+M,y.bounds.max.y=y.bounds.min.y+v,y.options.pixelRatio!==1?s.setPixelRatio(y,y.options.pixelRatio):(y.canvas.width=M,y.canvas.height=v)},s.lookAt=function(y,M,v,S){S=typeof S<"u"?S:!0,M=o.isArray(M)?M:[M],v=v||{x:0,y:0};for(var b={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},w=0;w<M.length;w+=1){var A=M[w],R=A.bounds?A.bounds.min:A.min||A.position||A,D=A.bounds?A.bounds.max:A.max||A.position||A;R&&D&&(R.x<b.min.x&&(b.min.x=R.x),D.x>b.max.x&&(b.max.x=D.x),R.y<b.min.y&&(b.min.y=R.y),D.y>b.max.y&&(b.max.y=D.y))}var L=b.max.x-b.min.x+2*v.x,N=b.max.y-b.min.y+2*v.y,H=y.canvas.height,O=y.canvas.width,k=O/H,G=L/N,Y=1,K=1;G>k?K=G/k:Y=k/G,y.options.hasBounds=!0,y.bounds.min.x=b.min.x,y.bounds.max.x=b.min.x+L*Y,y.bounds.min.y=b.min.y,y.bounds.max.y=b.min.y+N*K,S&&(y.bounds.min.x+=L*.5-L*Y*.5,y.bounds.max.x+=L*.5-L*Y*.5,y.bounds.min.y+=N*.5-N*K*.5,y.bounds.max.y+=N*.5-N*K*.5),y.bounds.min.x-=v.x,y.bounds.max.x-=v.x,y.bounds.min.y-=v.y,y.bounds.max.y-=v.y,y.mouse&&(f.setScale(y.mouse,{x:(y.bounds.max.x-y.bounds.min.x)/y.canvas.width,y:(y.bounds.max.y-y.bounds.min.y)/y.canvas.height}),f.setOffset(y.mouse,y.bounds.min))},s.startViewTransform=function(y){var M=y.bounds.max.x-y.bounds.min.x,v=y.bounds.max.y-y.bounds.min.y,S=M/y.options.width,b=v/y.options.height;y.context.setTransform(y.options.pixelRatio/S,0,0,y.options.pixelRatio/b,0,0),y.context.translate(-y.bounds.min.x,-y.bounds.min.y)},s.endViewTransform=function(y){y.context.setTransform(y.options.pixelRatio,0,0,y.options.pixelRatio,0,0)},s.world=function(y,M){var v=o.now(),S=y.engine,b=S.world,w=y.canvas,A=y.context,R=y.options,D=y.timing,L=l.allBodies(b),N=l.allConstraints(b),H=R.wireframes?R.wireframeBackground:R.background,O=[],k=[],G,Y={timestamp:S.timing.timestamp};if(h.trigger(y,"beforeRender",Y),y.currentBackground!==H&&T(y,H),A.globalCompositeOperation="source-in",A.fillStyle="transparent",A.fillRect(0,0,w.width,w.height),A.globalCompositeOperation="source-over",R.hasBounds){for(G=0;G<L.length;G++){var K=L[G];u.overlaps(K.bounds,y.bounds)&&O.push(K)}for(G=0;G<N.length;G++){var he=N[G],Te=he.bodyA,J=he.bodyB,ae=he.pointA,se=he.pointB;Te&&(ae=d.add(Te.position,he.pointA)),J&&(se=d.add(J.position,he.pointB)),!(!ae||!se)&&(u.contains(y.bounds,ae)||u.contains(y.bounds,se))&&k.push(he)}s.startViewTransform(y),y.mouse&&(f.setScale(y.mouse,{x:(y.bounds.max.x-y.bounds.min.x)/y.options.width,y:(y.bounds.max.y-y.bounds.min.y)/y.options.height}),f.setOffset(y.mouse,y.bounds.min))}else k=N,O=L,y.options.pixelRatio!==1&&y.context.setTransform(y.options.pixelRatio,0,0,y.options.pixelRatio,0,0);!R.wireframes||S.enableSleeping&&R.showSleeping?s.bodies(y,O,A):(R.showConvexHulls&&s.bodyConvexHulls(y,O,A),s.bodyWireframes(y,O,A)),R.showBounds&&s.bodyBounds(y,O,A),(R.showAxes||R.showAngleIndicator)&&s.bodyAxes(y,O,A),R.showPositions&&s.bodyPositions(y,O,A),R.showVelocity&&s.bodyVelocity(y,O,A),R.showIds&&s.bodyIds(y,O,A),R.showSeparations&&s.separations(y,S.pairs.list,A),R.showCollisions&&s.collisions(y,S.pairs.list,A),R.showVertexNumbers&&s.vertexNumbers(y,O,A),R.showMousePosition&&s.mousePosition(y,y.mouse,A),s.constraints(k,A),R.hasBounds&&s.endViewTransform(y),h.trigger(y,"afterRender",Y),D.lastElapsed=o.now()-v},s.stats=function(y,M,v){for(var S=y.engine,b=S.world,w=l.allBodies(b),A=0,R=55,D=44,L=0,N=0,H=0;H<w.length;H+=1)A+=w[H].parts.length;var O={Part:A,Body:w.length,Cons:l.allConstraints(b).length,Comp:l.allComposites(b).length,Pair:S.pairs.list.length};M.fillStyle="#0e0f19",M.fillRect(L,N,R*5.5,D),M.font="12px Arial",M.textBaseline="top",M.textAlign="right";for(var k in O){var G=O[k];M.fillStyle="#aaa",M.fillText(k,L+R,N+8),M.fillStyle="#eee",M.fillText(G,L+R,N+26),L+=R}},s.performance=function(y,M){var v=y.engine,S=y.timing,b=S.deltaHistory,w=S.elapsedHistory,A=S.timestampElapsedHistory,R=S.engineDeltaHistory,D=S.engineUpdatesHistory,L=S.engineElapsedHistory,N=v.timing.lastUpdatesPerFrame,H=v.timing.lastDelta,O=m(b),k=m(w),G=m(R),Y=m(D),K=m(L),he=m(A),Te=he/O||0,J=Math.round(O/H),ae=1e3/O||0,se=4,Ce=12,le=60,Ue=34,it=10,Ie=69;M.fillStyle="#0e0f19",M.fillRect(0,50,Ce*5+le*6+22,Ue),s.status(M,it,Ie,le,se,b.length,Math.round(ae)+" fps",ae/s._goodFps,function(Be){return b[Be]/O-1}),s.status(M,it+Ce+le,Ie,le,se,R.length,H.toFixed(2)+" dt",s._goodDelta/H,function(Be){return R[Be]/G-1}),s.status(M,it+(Ce+le)*2,Ie,le,se,D.length,N+" upf",Math.pow(o.clamp(Y/J||1,0,1),4),function(Be){return D[Be]/Y-1}),s.status(M,it+(Ce+le)*3,Ie,le,se,L.length,K.toFixed(2)+" ut",1-N*K/s._goodFps,function(Be){return L[Be]/K-1}),s.status(M,it+(Ce+le)*4,Ie,le,se,w.length,k.toFixed(2)+" rt",1-k/s._goodFps,function(Be){return w[Be]/k-1}),s.status(M,it+(Ce+le)*5,Ie,le,se,A.length,Te.toFixed(2)+" x",Te*Te*Te,function(Be){return(A[Be]/b[Be]/Te||0)-1})},s.status=function(y,M,v,S,b,w,A,R,D){y.strokeStyle="#888",y.fillStyle="#444",y.lineWidth=1,y.fillRect(M,v+7,S,1),y.beginPath(),y.moveTo(M,v+7-b*o.clamp(.4*D(0),-2,2));for(var L=0;L<S;L+=1)y.lineTo(M+L,v+7-(L<w?b*o.clamp(.4*D(L),-2,2):0));y.stroke(),y.fillStyle="hsl("+o.clamp(25+95*R,0,120)+",100%,60%)",y.fillRect(M,v-7,4,4),y.font="12px Arial",y.textBaseline="middle",y.textAlign="right",y.fillStyle="#eee",y.fillText(A,M+S,v-5)},s.constraints=function(y,M){for(var v=M,S=0;S<y.length;S++){var b=y[S];if(!(!b.render.visible||!b.pointA||!b.pointB)){var w=b.bodyA,A=b.bodyB,R,D;if(w?R=d.add(w.position,b.pointA):R=b.pointA,b.render.type==="pin")v.beginPath(),v.arc(R.x,R.y,3,0,2*Math.PI),v.closePath();else{if(A?D=d.add(A.position,b.pointB):D=b.pointB,v.beginPath(),v.moveTo(R.x,R.y),b.render.type==="spring")for(var L=d.sub(D,R),N=d.perp(d.normalise(L)),H=Math.ceil(o.clamp(b.length/5,12,20)),O,k=1;k<H;k+=1)O=k%2===0?1:-1,v.lineTo(R.x+L.x*(k/H)+N.x*O*4,R.y+L.y*(k/H)+N.y*O*4);v.lineTo(D.x,D.y)}b.render.lineWidth&&(v.lineWidth=b.render.lineWidth,v.strokeStyle=b.render.strokeStyle,v.stroke()),b.render.anchors&&(v.fillStyle=b.render.strokeStyle,v.beginPath(),v.arc(R.x,R.y,3,0,2*Math.PI),v.arc(D.x,D.y,3,0,2*Math.PI),v.closePath(),v.fill())}}},s.bodies=function(y,M,v){var S=v;y.engine;var b=y.options,w=b.showInternalEdges||!b.wireframes,A,R,D,L;for(D=0;D<M.length;D++)if(A=M[D],!!A.render.visible){for(L=A.parts.length>1?1:0;L<A.parts.length;L++)if(R=A.parts[L],!!R.render.visible){if(b.showSleeping&&A.isSleeping?S.globalAlpha=.5*R.render.opacity:R.render.opacity!==1&&(S.globalAlpha=R.render.opacity),R.render.sprite&&R.render.sprite.texture&&!b.wireframes){var N=R.render.sprite,H=E(y,N.texture);S.translate(R.position.x,R.position.y),S.rotate(R.angle),S.drawImage(H,H.width*-N.xOffset*N.xScale,H.height*-N.yOffset*N.yScale,H.width*N.xScale,H.height*N.yScale),S.rotate(-R.angle),S.translate(-R.position.x,-R.position.y)}else{if(R.circleRadius)S.beginPath(),S.arc(R.position.x,R.position.y,R.circleRadius,0,2*Math.PI);else{S.beginPath(),S.moveTo(R.vertices[0].x,R.vertices[0].y);for(var O=1;O<R.vertices.length;O++)!R.vertices[O-1].isInternal||w?S.lineTo(R.vertices[O].x,R.vertices[O].y):S.moveTo(R.vertices[O].x,R.vertices[O].y),R.vertices[O].isInternal&&!w&&S.moveTo(R.vertices[(O+1)%R.vertices.length].x,R.vertices[(O+1)%R.vertices.length].y);S.lineTo(R.vertices[0].x,R.vertices[0].y),S.closePath()}b.wireframes?(S.lineWidth=1,S.strokeStyle=y.options.wireframeStrokeStyle,S.stroke()):(S.fillStyle=R.render.fillStyle,R.render.lineWidth&&(S.lineWidth=R.render.lineWidth,S.strokeStyle=R.render.strokeStyle,S.stroke()),S.fill())}S.globalAlpha=1}}},s.bodyWireframes=function(y,M,v){var S=v,b=y.options.showInternalEdges,w,A,R,D,L;for(S.beginPath(),R=0;R<M.length;R++)if(w=M[R],!!w.render.visible)for(L=w.parts.length>1?1:0;L<w.parts.length;L++){for(A=w.parts[L],S.moveTo(A.vertices[0].x,A.vertices[0].y),D=1;D<A.vertices.length;D++)!A.vertices[D-1].isInternal||b?S.lineTo(A.vertices[D].x,A.vertices[D].y):S.moveTo(A.vertices[D].x,A.vertices[D].y),A.vertices[D].isInternal&&!b&&S.moveTo(A.vertices[(D+1)%A.vertices.length].x,A.vertices[(D+1)%A.vertices.length].y);S.lineTo(A.vertices[0].x,A.vertices[0].y)}S.lineWidth=1,S.strokeStyle=y.options.wireframeStrokeStyle,S.stroke()},s.bodyConvexHulls=function(y,M,v){var S=v,b,w,A;for(S.beginPath(),w=0;w<M.length;w++)if(b=M[w],!(!b.render.visible||b.parts.length===1)){for(S.moveTo(b.vertices[0].x,b.vertices[0].y),A=1;A<b.vertices.length;A++)S.lineTo(b.vertices[A].x,b.vertices[A].y);S.lineTo(b.vertices[0].x,b.vertices[0].y)}S.lineWidth=1,S.strokeStyle="rgba(255,255,255,0.2)",S.stroke()},s.vertexNumbers=function(y,M,v){var S=v,b,w,A;for(b=0;b<M.length;b++){var R=M[b].parts;for(A=R.length>1?1:0;A<R.length;A++){var D=R[A];for(w=0;w<D.vertices.length;w++)S.fillStyle="rgba(255,255,255,0.2)",S.fillText(b+"_"+w,D.position.x+(D.vertices[w].x-D.position.x)*.8,D.position.y+(D.vertices[w].y-D.position.y)*.8)}}},s.mousePosition=function(y,M,v){var S=v;S.fillStyle="rgba(255,255,255,0.8)",S.fillText(M.position.x+"  "+M.position.y,M.position.x+5,M.position.y-5)},s.bodyBounds=function(y,M,v){var S=v;y.engine;var b=y.options;S.beginPath();for(var w=0;w<M.length;w++){var A=M[w];if(A.render.visible)for(var R=M[w].parts,D=R.length>1?1:0;D<R.length;D++){var L=R[D];S.rect(L.bounds.min.x,L.bounds.min.y,L.bounds.max.x-L.bounds.min.x,L.bounds.max.y-L.bounds.min.y)}}b.wireframes?S.strokeStyle="rgba(255,255,255,0.08)":S.strokeStyle="rgba(0,0,0,0.1)",S.lineWidth=1,S.stroke()},s.bodyAxes=function(y,M,v){var S=v;y.engine;var b=y.options,w,A,R,D;for(S.beginPath(),A=0;A<M.length;A++){var L=M[A],N=L.parts;if(L.render.visible)if(b.showAxes)for(R=N.length>1?1:0;R<N.length;R++)for(w=N[R],D=0;D<w.axes.length;D++){var H=w.axes[D];S.moveTo(w.position.x,w.position.y),S.lineTo(w.position.x+H.x*20,w.position.y+H.y*20)}else for(R=N.length>1?1:0;R<N.length;R++)for(w=N[R],D=0;D<w.axes.length;D++)S.moveTo(w.position.x,w.position.y),S.lineTo((w.vertices[0].x+w.vertices[w.vertices.length-1].x)/2,(w.vertices[0].y+w.vertices[w.vertices.length-1].y)/2)}b.wireframes?(S.strokeStyle="indianred",S.lineWidth=1):(S.strokeStyle="rgba(255, 255, 255, 0.4)",S.globalCompositeOperation="overlay",S.lineWidth=2),S.stroke(),S.globalCompositeOperation="source-over"},s.bodyPositions=function(y,M,v){var S=v;y.engine;var b=y.options,w,A,R,D;for(S.beginPath(),R=0;R<M.length;R++)if(w=M[R],!!w.render.visible)for(D=0;D<w.parts.length;D++)A=w.parts[D],S.arc(A.position.x,A.position.y,3,0,2*Math.PI,!1),S.closePath();for(b.wireframes?S.fillStyle="indianred":S.fillStyle="rgba(0,0,0,0.5)",S.fill(),S.beginPath(),R=0;R<M.length;R++)w=M[R],w.render.visible&&(S.arc(w.positionPrev.x,w.positionPrev.y,2,0,2*Math.PI,!1),S.closePath());S.fillStyle="rgba(255,165,0,0.8)",S.fill()},s.bodyVelocity=function(y,M,v){var S=v;S.beginPath();for(var b=0;b<M.length;b++){var w=M[b];if(w.render.visible){var A=a.getVelocity(w);S.moveTo(w.position.x,w.position.y),S.lineTo(w.position.x+A.x,w.position.y+A.y)}}S.lineWidth=3,S.strokeStyle="cornflowerblue",S.stroke()},s.bodyIds=function(y,M,v){var S=v,b,w;for(b=0;b<M.length;b++)if(M[b].render.visible){var A=M[b].parts;for(w=A.length>1?1:0;w<A.length;w++){var R=A[w];S.font="12px Arial",S.fillStyle="rgba(255,255,255,0.5)",S.fillText(R.id,R.position.x+10,R.position.y-10)}}},s.collisions=function(y,M,v){var S=v,b=y.options,w,A,R,D;for(S.beginPath(),R=0;R<M.length;R++)if(w=M[R],!!w.isActive)for(A=w.collision,D=0;D<w.contactCount;D++){var L=w.contacts[D],N=L.vertex;S.rect(N.x-1.5,N.y-1.5,3.5,3.5)}for(b.wireframes?S.fillStyle="rgba(255,255,255,0.7)":S.fillStyle="orange",S.fill(),S.beginPath(),R=0;R<M.length;R++)if(w=M[R],!!w.isActive&&(A=w.collision,w.contactCount>0)){var H=w.contacts[0].vertex.x,O=w.contacts[0].vertex.y;w.contactCount===2&&(H=(w.contacts[0].vertex.x+w.contacts[1].vertex.x)/2,O=(w.contacts[0].vertex.y+w.contacts[1].vertex.y)/2),A.bodyB===A.supports[0].body||A.bodyA.isStatic===!0?S.moveTo(H-A.normal.x*8,O-A.normal.y*8):S.moveTo(H+A.normal.x*8,O+A.normal.y*8),S.lineTo(H,O)}b.wireframes?S.strokeStyle="rgba(255,165,0,0.7)":S.strokeStyle="orange",S.lineWidth=1,S.stroke()},s.separations=function(y,M,v){var S=v,b=y.options,w,A,R,D,L;for(S.beginPath(),L=0;L<M.length;L++)if(w=M[L],!!w.isActive){A=w.collision,R=A.bodyA,D=A.bodyB;var N=1;!D.isStatic&&!R.isStatic&&(N=.5),D.isStatic&&(N=0),S.moveTo(D.position.x,D.position.y),S.lineTo(D.position.x-A.penetration.x*N,D.position.y-A.penetration.y*N),N=1,!D.isStatic&&!R.isStatic&&(N=.5),R.isStatic&&(N=0),S.moveTo(R.position.x,R.position.y),S.lineTo(R.position.x+A.penetration.x*N,R.position.y+A.penetration.y*N)}b.wireframes?S.strokeStyle="rgba(255,165,0,0.5)":S.strokeStyle="orange",S.stroke()},s.inspector=function(y,M){y.engine;var v=y.selected,S=y.render,b=S.options,w;if(b.hasBounds){var A=S.bounds.max.x-S.bounds.min.x,R=S.bounds.max.y-S.bounds.min.y,D=A/S.options.width,L=R/S.options.height;M.scale(1/D,1/L),M.translate(-S.bounds.min.x,-S.bounds.min.y)}for(var N=0;N<v.length;N++){var H=v[N].data;switch(M.translate(.5,.5),M.lineWidth=1,M.strokeStyle="rgba(255,165,0,0.9)",M.setLineDash([1,2]),H.type){case"body":w=H.bounds,M.beginPath(),M.rect(Math.floor(w.min.x-3),Math.floor(w.min.y-3),Math.floor(w.max.x-w.min.x+6),Math.floor(w.max.y-w.min.y+6)),M.closePath(),M.stroke();break;case"constraint":var O=H.pointA;H.bodyA&&(O=H.pointB),M.beginPath(),M.arc(O.x,O.y,10,0,2*Math.PI),M.closePath(),M.stroke();break}M.setLineDash([]),M.translate(-.5,-.5)}y.selectStart!==null&&(M.translate(.5,.5),M.lineWidth=1,M.strokeStyle="rgba(255,165,0,0.6)",M.fillStyle="rgba(255,165,0,0.1)",w=y.selectBounds,M.beginPath(),M.rect(Math.floor(w.min.x),Math.floor(w.min.y),Math.floor(w.max.x-w.min.x),Math.floor(w.max.y-w.min.y)),M.closePath(),M.stroke(),M.fill(),M.translate(-.5,-.5)),b.hasBounds&&M.setTransform(1,0,0,1,0,0)};var g=function(y,M){var v=y.engine,S=y.timing,b=S.historySize,w=v.timing.timestamp;S.delta=M-S.lastTime||s._goodDelta,S.lastTime=M,S.timestampElapsed=w-S.lastTimestamp||0,S.lastTimestamp=w,S.deltaHistory.unshift(S.delta),S.deltaHistory.length=Math.min(S.deltaHistory.length,b),S.engineDeltaHistory.unshift(v.timing.lastDelta),S.engineDeltaHistory.length=Math.min(S.engineDeltaHistory.length,b),S.timestampElapsedHistory.unshift(S.timestampElapsed),S.timestampElapsedHistory.length=Math.min(S.timestampElapsedHistory.length,b),S.engineUpdatesHistory.unshift(v.timing.lastUpdatesPerFrame),S.engineUpdatesHistory.length=Math.min(S.engineUpdatesHistory.length,b),S.engineElapsedHistory.unshift(v.timing.lastElapsed),S.engineElapsedHistory.length=Math.min(S.engineElapsedHistory.length,b),S.elapsedHistory.unshift(S.lastElapsed),S.elapsedHistory.length=Math.min(S.elapsedHistory.length,b)},m=function(y){for(var M=0,v=0;v<y.length;v+=1)M+=y[v];return M/y.length||0},x=function(y,M){var v=document.createElement("canvas");return v.width=y,v.height=M,v.oncontextmenu=function(){return!1},v.onselectstart=function(){return!1},v},_=function(y){var M=y.getContext("2d"),v=window.devicePixelRatio||1,S=M.webkitBackingStorePixelRatio||M.mozBackingStorePixelRatio||M.msBackingStorePixelRatio||M.oBackingStorePixelRatio||M.backingStorePixelRatio||1;return v/S},E=function(y,M){var v=y.textures[M];return v||(v=y.textures[M]=new Image,v.src=M,v)},T=function(y,M){var v=M;/(jpg|gif|png)$/.test(M)&&(v="url("+M+")"),y.canvas.style.background=v,y.canvas.style.backgroundSize="contain",y.currentBackground=M}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(5),o=i(17),l=i(0);(function(){s._maxFrameDelta=1e3/15,s._frameDeltaFallback=1e3/60,s._timeBufferMargin=1.5,s._elapsedNextEstimate=1,s._smoothingLowerBound=.1,s._smoothingUpperBound=.9,s.create=function(h){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},f=l.extend(d,h);return f.fps=0,f},s.run=function(h,d){return h.timeBuffer=s._frameDeltaFallback,(function f(c){h.frameRequestId=s._onNextFrame(h,f),c&&h.enabled&&s.tick(h,d,c)})(),h},s.tick=function(h,d,f){var c=l.now(),p=h.delta,g=0,m=f-h.timeLastTick;if((!m||!h.timeLastTick||m>Math.max(s._maxFrameDelta,h.maxFrameTime))&&(m=h.frameDelta||s._frameDeltaFallback),h.frameDeltaSmoothing){h.frameDeltaHistory.push(m),h.frameDeltaHistory=h.frameDeltaHistory.slice(-h.frameDeltaHistorySize);var x=h.frameDeltaHistory.slice(0).sort(),_=h.frameDeltaHistory.slice(x.length*s._smoothingLowerBound,x.length*s._smoothingUpperBound),E=u(_);m=E||m}h.frameDeltaSnapping&&(m=1e3/Math.round(1e3/m)),h.frameDelta=m,h.timeLastTick=f,h.timeBuffer+=h.frameDelta,h.timeBuffer=l.clamp(h.timeBuffer,0,h.frameDelta+p*s._timeBufferMargin),h.lastUpdatesDeferred=0;var T=h.maxUpdates||Math.ceil(h.maxFrameTime/p),y={timestamp:d.timing.timestamp};a.trigger(h,"beforeTick",y),a.trigger(h,"tick",y);for(var M=l.now();p>0&&h.timeBuffer>=p*s._timeBufferMargin;){a.trigger(h,"beforeUpdate",y),o.update(d,p),a.trigger(h,"afterUpdate",y),h.timeBuffer-=p,g+=1;var v=l.now()-c,S=l.now()-M,b=v+s._elapsedNextEstimate*S/g;if(g>=T||b>h.maxFrameTime){h.lastUpdatesDeferred=Math.round(Math.max(0,h.timeBuffer/p-s._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=g,a.trigger(h,"afterTick",y),h.frameDeltaHistory.length>=100&&(h.lastUpdatesDeferred&&Math.round(h.frameDelta/p)>T?l.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):h.lastUpdatesDeferred&&l.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof h.isFixed<"u"&&l.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(h.deltaMin||h.deltaMax)&&l.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),h.fps!==0&&l.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},s.stop=function(h){s._cancelNextFrame(h)},s._onNextFrame=function(h,d){if(typeof window<"u"&&window.requestAnimationFrame)h.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return h.frameRequestId},s._cancelNextFrame=function(h){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(h.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(h){for(var d=0,f=h.length,c=0;c<f;c+=1)d+=h[c];return d/f||0}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(8),o=i(0),l=o.deprecated;(function(){s.collides=function(u,h){return a.collides(u,h)},l(s,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,n,i){var s={};t.exports=s,i(1);var a=i(0);(function(){s.pathToVertices=function(o,l){typeof window<"u"&&!("SVGPathSeg"in window)&&a.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,h,d,f,c,p,g,m,x,_,E=[],T,y,M=0,v=0,S=0;l=l||15;var b=function(A,R,D){var L=D%2===1&&D>1;if(!x||A!=x.x||R!=x.y){x&&L?(T=x.x,y=x.y):(T=0,y=0);var N={x:T+A,y:y+R};(L||!x)&&(x=N),E.push(N),v=T+A,S=y+R}},w=function(A){var R=A.pathSegTypeAsLetter.toUpperCase();if(R!=="Z"){switch(R){case"M":case"L":case"T":case"C":case"S":case"Q":v=A.x,S=A.y;break;case"H":v=A.x;break;case"V":S=A.y;break}b(v,S,A.pathSegType)}};for(s._svgPathToAbsolute(o),d=o.getTotalLength(),p=[],u=0;u<o.pathSegList.numberOfItems;u+=1)p.push(o.pathSegList.getItem(u));for(g=p.concat();M<d;){if(_=o.getPathSegAtLength(M),c=p[_],c!=m){for(;g.length&&g[0]!=c;)w(g.shift());m=c}switch(c.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":f=o.getPointAtLength(M),b(f.x,f.y,0);break}M+=l}for(u=0,h=g.length;u<h;++u)w(g[u]);return E},s._svgPathToAbsolute=function(o){for(var l,u,h,d,f,c,p=o.pathSegList,g=0,m=0,x=p.numberOfItems,_=0;_<x;++_){var E=p.getItem(_),T=E.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(T))"x"in E&&(g=E.x),"y"in E&&(m=E.y);else switch("x1"in E&&(h=g+E.x1),"x2"in E&&(f=g+E.x2),"y1"in E&&(d=m+E.y1),"y2"in E&&(c=m+E.y2),"x"in E&&(g+=E.x),"y"in E&&(m+=E.y),T){case"m":p.replaceItem(o.createSVGPathSegMovetoAbs(g,m),_);break;case"l":p.replaceItem(o.createSVGPathSegLinetoAbs(g,m),_);break;case"h":p.replaceItem(o.createSVGPathSegLinetoHorizontalAbs(g),_);break;case"v":p.replaceItem(o.createSVGPathSegLinetoVerticalAbs(m),_);break;case"c":p.replaceItem(o.createSVGPathSegCurvetoCubicAbs(g,m,h,d,f,c),_);break;case"s":p.replaceItem(o.createSVGPathSegCurvetoCubicSmoothAbs(g,m,f,c),_);break;case"q":p.replaceItem(o.createSVGPathSegCurvetoQuadraticAbs(g,m,h,d),_);break;case"t":p.replaceItem(o.createSVGPathSegCurvetoQuadraticSmoothAbs(g,m),_);break;case"a":p.replaceItem(o.createSVGPathSegArcAbs(g,m,E.r1,E.r2,E.angle,E.largeArcFlag,E.sweepFlag),_);break;case"z":case"Z":g=l,m=u;break}(T=="M"||T=="m")&&(l=g,u=m)}}})()}),(function(t,n,i){var s={};t.exports=s;var a=i(6);i(0),(function(){s.create=a.create,s.add=a.add,s.remove=a.remove,s.clear=a.clear,s.addComposite=a.addComposite,s.addBody=a.addBody,s.addConstraint=a.addConstraint})()})])})})(hr)),hr.exports}var Hh=zh();const ke=Oh(Hh),jo=22,vr=[{x:84,y:512,h:.34},{x:70,y:462,h:1.05},{x:70,y:440,h:1.38},{x:96,y:392,h:1.48},{x:112,y:340,h:1.52},{x:98,y:288,h:1.54},{x:76,y:246,h:1.56},{x:96,y:214,h:1.58},{x:146,y:200,h:1.6},{x:200,y:194,h:1.6},{x:249,y:192,h:1.6},{x:298,y:194,h:1.6},{x:352,y:200,h:1.6},{x:402,y:214,h:1.58},{x:422,y:246,h:1.56},{x:400,y:288,h:1.54},{x:386,y:340,h:1.52},{x:402,y:392,h:1.48},{x:428,y:440,h:1.38},{x:440,y:498,h:1.2},{x:438,y:556,h:.95},{x:428,y:612,h:.62},{x:420,y:664,h:.3},{x:404,y:708,h:.08},{x:372,y:744,h:0}],Ls=vr[0],Gh=[{id:"quantum_ramp",side:"left",label:"QUANTUM TUNNEL",mouth:{x:Ls.x,y:Ls.y},mouthRadius:40,exit:{x:372,y:744},exitVelocity:{x:-1.2,y:6.5},points:vr},{id:"superposition_loop",side:"right",label:"SUPERPOSITION TUNNEL",mouth:{x:420,y:664},mouthRadius:30,exit:{x:Ls.x+6,y:Ls.y+26},exitVelocity:{x:.8,y:5.5},points:vr.slice(0,23).reverse()}],kh=[],Is=1,cs=304,Vh=292,en=2,Yt=.2,el=.2,tl=.0075,zr=4,Ds=8,yi=16,Ns=32,ur=[{idx:0,x:48,y:380,radius:15},{idx:1,x:56,y:470,radius:15},{idx:2,x:58,y:568,radius:15}];class fo{constructor(e,t){q(this,"engine");q(this,"world");q(this,"theme");q(this,"callbacks");q(this,"balls",[]);q(this,"nextBallId",1);q(this,"leftFlipperBody");q(this,"rightFlipperBody");q(this,"leftFlipperAngle");q(this,"rightFlipperAngle");q(this,"leftFlipperPressed",!1);q(this,"rightFlipperPressed",!1);q(this,"leftFlipperAngVel",0);q(this,"rightFlipperAngVel",0);q(this,"plungerCharging",!1);q(this,"plungerPower",0);q(this,"baseGravityY",1.2);q(this,"zeroGUntil",0);q(this,"simTime",0);q(this,"zoneCooldowns",new Map);q(this,"targetCooldowns",new Map);q(this,"bumperCooldowns",new Map);q(this,"slingshotPolygons",[]);q(this,"inlaneRails",[]);q(this,"enemies",[]);q(this,"enemyCooldowns",new Map);q(this,"slingshotKicks",0);q(this,"slingshotBackTouches",0);q(this,"rampSampleCache",new Map);q(this,"flipperUnsticks",0);this.theme=e,this.callbacks=t,this.engine=ke.Engine.create({gravity:{x:0,y:this.baseGravityY,scale:.001},enableSleeping:!1,positionIterations:10,velocityIterations:8,constraintIterations:4}),this.world=this.engine.world,this.leftFlipperAngle=Qt.left.restDeg*Math.PI/180,this.rightFlipperAngle=Qt.right.restDeg*Math.PI/180,this.buildCabinetWalls(),this.buildInlanesAndSlingshots(),this.buildThemeRails(),this.buildBumpers(),this.buildTargets(),this.buildEnemies(),this.buildFlippers(),this.wireCollisions()}wallOpts(e,t=Yt){return{isStatic:!0,label:e,friction:0,frictionStatic:0,restitution:t,collisionFilter:{category:Is,mask:en}}}addSegmentWall(e,t,n,i,s,a,o=Yt){const l=n-e,u=i-t,h=Math.hypot(l,u),d=Math.atan2(u,l),f=ke.Bodies.rectangle((e+n)/2,(t+i)/2,h,s,{...this.wallOpts(a,o),angle:d});return ke.Composite.add(this.world,f),f}buildCabinetWalls(){const{leftWallX:e,dividerX:t,rightWallX:n,archCenterX:i,archCenterY:s,archRx:a,archRy:o}=wt,l=36,u=[];for(let f=0;f<=l;f++){const c=Math.PI+Math.PI*f/l;u.push({x:i+Math.cos(c)*a,y:s+Math.sin(c)*o})}for(let f=0;f<u.length-1;f++)this.addSegmentWall(u[f].x,u[f].y,u[f+1].x,u[f+1].y,14,"wall_arch",Yt);this.addSegmentWall(e,s,e,740,14,"wall_left",Yt),this.addSegmentWall(n,s,n,854,14,"wall_right",Yt),this.addSegmentWall(t,846,n,846,16,"wall_shooter_floor",Yt),this.addSegmentWall(t,cs,t,848,12,"wall_divider",Yt);const h=Math.hypot(t-456,cs-222)+4,d=ke.Bodies.rectangle((t+456)/2,(cs+222)/2,h,7,{angle:Math.atan2(222-cs,456-t),isStatic:!0,label:"oneway_gate",friction:0,frictionStatic:0,restitution:Yt,collisionFilter:{category:zr,mask:en}});ke.Composite.add(this.world,d),this.addSegmentWall(e,738,158,838,14,"wall_apron_left",Yt),this.addSegmentWall(t,738,340,838,14,"wall_apron_right",Yt)}buildInlanesAndSlingshots(){const e=[{x:58,y:630},{x:58,y:698},{x:152,y:768},{x:160,y:781}],t=[{x:440,y:630},{x:440,y:698},{x:346,y:768},{x:338,y:781}];this.inlaneRails.push({side:"left",points:e},{side:"right",points:t});for(const s of this.inlaneRails){for(let l=0;l<s.points.length-1;l++)this.addSegmentWall(s.points[l].x,s.points[l].y,s.points[l+1].x,s.points[l+1].y,8,"inlane_"+s.side,Yt);const a=s.points[0],o=s.side==="left"?1:-1;this.addSegmentWall(a.x-4*o,a.y-3,a.x+5*o,a.y+4,7,"inlane_cap_"+s.side,Yt)}const n=[{x:122,y:626},{x:122,y:700},{x:170,y:722}],i=[{x:376,y:626},{x:376,y:700},{x:328,y:722}];this.slingshotPolygons.push({side:"left",vertices:n},{side:"right",vertices:i});for(const s of this.slingshotPolygons){const a=(s.vertices[0].x+s.vertices[1].x+s.vertices[2].x)/3,o=(s.vertices[0].y+s.vertices[1].y+s.vertices[2].y)/3,l=ke.Bodies.fromVertices(a,o,[s.vertices],{isStatic:!0,label:"slingshot_"+s.side,friction:0,frictionStatic:0,restitution:1.15,collisionFilter:{category:yi,mask:en}});ke.Composite.add(this.world,l)}}buildThemeRails(){for(const e of this.theme.rails)if(e.physics!==!1){for(let t=0;t<e.points.length-1;t++)this.addSegmentWall(e.points[t].x,e.points[t].y,e.points[t+1].x,e.points[t+1].y,e.thickness,"rail_"+e.id,Yt);if(e.points.length>=2){const t=e.points[0],n=t.x<wt.centerX?1:-1;this.addSegmentWall(t.x-4*n,t.y-4,t.x+6*n,t.y+4,7,"rail_cap_"+e.id,Yt)}}}buildBumpers(){this.theme.bumpers.forEach((e,t)=>{const n=ke.Bodies.circle(e.x,e.y,e.radius,{isStatic:!0,label:"bumper:"+e.id+":"+t,friction:0,frictionStatic:0,restitution:1.12,collisionFilter:{category:yi,mask:en}});ke.Composite.add(this.world,n)})}buildTargets(){for(const e of this.theme.targets){const t=ke.Bodies.rectangle(e.x,e.y,e.width,e.height,{isStatic:!0,angle:e.angleDeg*Math.PI/180,label:"target:"+e.id,friction:0,frictionStatic:0,restitution:.3,collisionFilter:{category:Ns,mask:en}});ke.Composite.add(this.world,t)}}buildEnemies(){if(this.theme.id==="chillblazer")for(const e of ur){const t=ke.Bodies.circle(e.x,e.y,e.radius,{isStatic:!0,label:"enemy:"+e.idx,restitution:1.15,friction:0,collisionFilter:{category:yi,mask:en}});ke.Composite.add(this.world,t),this.enemies.push({idx:e.idx,x:e.x,y:e.y,radius:e.radius,alive:!0,body:t})}}destroyAllEnemies(){const e=[];for(const t of this.enemies)t.alive&&(t.alive=!1,t.body.collisionFilter.mask=0,e.push({idx:t.idx,x:t.x,y:t.y}));return e}destroyEnemy(e){const t=this.enemies[e];return!t||!t.alive?null:(t.alive=!1,t.body.collisionFilter.mask=0,{idx:t.idx,x:t.x,y:t.y})}respawnAllEnemies(){for(const e of this.enemies)e.alive=!0,e.body.collisionFilter.mask=en}getAliveEnemyCount(){let e=0;for(const t of this.enemies)t.alive&&e++;return e}buildFlippers(){const e=(t,n)=>{const i=t.restDeg*Math.PI/180,s=t.length*.5,a=t.pivotX+Math.cos(i)*s,o=t.pivotY+Math.sin(i)*s,l=ke.Bodies.rectangle(a,o,t.length,t.thickness,{isStatic:!0,chamfer:{radius:t.thickness*.48},angle:i,label:"flipper_"+n,friction:0,frictionStatic:0,restitution:Yt,collisionFilter:{category:Ds,mask:en}});return ke.Composite.add(this.world,l),l};this.leftFlipperBody=e(Qt.left,"left"),this.rightFlipperBody=e(Qt.right,"right")}isInnerSlingshotFaceHit(e,t,n,i){const s=e.collision.normal;let a=s.x,o=s.y;const l=t.position.x-n.position.x,u=t.position.y-n.position.y;a*l+o*u<0&&(a=-a,o=-o);const d=(i==="left"?a>.45:a<-.45)&&o<.2;return d?this.slingshotKicks++:this.slingshotBackTouches++,d}wireCollisions(){ke.Events.on(this.engine,"collisionStart",e=>{for(const t of e.pairs){const{bodyA:n,bodyB:i}=t,s=n.label.startsWith("ball:")?n:i.label.startsWith("ball:")?i:null;if(!s)continue;const a=s===n?i:n;if(a.label.startsWith("bumper:")){const o=a.label.split(":"),l=o[1],u=parseInt(o[2],10),h=this.bumperCooldowns.get(l)??-1;if(this.simTime-h>.055){this.bumperCooldowns.set(l,this.simTime);const d=this.theme.bumpers[u];if(d){let f=s.position.x-a.position.x,c=s.position.y-a.position.y;const p=Math.hypot(f,c)||1;f/=p,c/=p,c<-.75&&Math.abs(f)<.35&&(f=f>=0?.55:-.55,c=-.5);const g=13.8;ke.Body.setVelocity(s,{x:f*g+(Math.random()-.5)*1.1,y:c*g+.8}),this.callbacks.onBumperHit(d.id,u,d.x,d.y,d.color,d.score)}}}if(a.label.startsWith("enemy:")){const o=parseInt(a.label.split(":")[1],10),l=this.enemies[o],u=this.enemyCooldowns.get(o)??-1;if(l&&l.alive&&this.simTime-u>.08){this.enemyCooldowns.set(o,this.simTime);let h=s.position.x-a.position.x,d=s.position.y-a.position.y;const f=Math.hypot(h,d)||1;h/=f,d/=f;const c=12.2;ke.Body.setVelocity(s,{x:h*c+(Math.random()-.5)*1.2,y:d*c+.6}),this.callbacks.onEnemyHit?.(o,l.x,l.y)}}if(a.label==="slingshot_left"||a.label==="slingshot_right"){const o=a.label==="slingshot_left"?"left":"right",l=o==="left"?1:-1;if(!this.isInnerSlingshotFaceHit(t,s,a,o))continue;ke.Body.setVelocity(s,{x:l*(11.5+Math.random()*1.5),y:-9.5-Math.random()*1.5}),this.callbacks.onSlingshotHit(o,s.position.x,s.position.y)}if(a.label.startsWith("target:")){const o=parseInt(a.label.split(":")[1],10),l=this.targetCooldowns.get(o)??-1;if(this.simTime-l>.14){this.targetCooldowns.set(o,this.simTime);const u=this.theme.targets.find(h=>h.id===o);u&&this.callbacks.onTargetHit(o,u.x,u.y,u.color)}}if(a.label==="flipper_left"||a.label==="flipper_right"){const o=a.label==="flipper_left",l=o?this.leftFlipperAngVel:this.rightFlipperAngVel;if(o?l<-.02:l>.02){const h=o?Qt.left:Qt.right,d=Math.hypot(s.position.x-h.pivotX,s.position.y-h.pivotY),f=Math.max(.45,Math.min(1.18,d/h.length)),c=(s.position.x-h.pivotX)/h.length*9.5;ke.Body.setVelocity(s,{x:s.velocity.x*.45+c+(o?2:-2),y:-(17.5+8.5*f)})}}}})}spawnBallInShooter(){const e=this.nextBallId++,t=ke.Bodies.circle(wt.shooterCenterX,wt.shooterRestY,Bi,{label:"ball:"+e,friction:0,frictionStatic:0,frictionAir:8e-4,restitution:el,density:tl,collisionFilter:{category:en,mask:Is|en|Ds|yi|Ns}});ke.Composite.add(this.world,t);const n={id:e,body:t,inPlayfield:!1,trail:[],lastCheckX:t.position.x,lastCheckY:t.position.y,stuckTimer:0,capturedUntil:0,captureX:0,captureY:0,ride:null,rideCooldownUntil:0,gold:!1,green:!1,height:0,savedMask:0,zoneIgnoreUntil:0,ejectVy:0,ejectVx:0};return this.balls.push(n),n}spawnBallInPlayfield(e,t,n=0,i=0,s=!1,a=!1){const o=this.nextBallId++,l=ke.Bodies.circle(e,t,Bi,{label:"ball:"+o,friction:0,frictionStatic:0,frictionAir:8e-4,restitution:el,density:tl,collisionFilter:{category:en,mask:Is|en|zr|Ds|yi|Ns}});ke.Body.setVelocity(l,{x:n,y:i}),ke.Composite.add(this.world,l);const u={id:o,body:l,inPlayfield:!0,trail:[{x:e,y:t}],lastCheckX:e,lastCheckY:t,stuckTimer:0,capturedUntil:0,captureX:0,captureY:0,ride:null,rideCooldownUntil:0,gold:!1,green:!1,height:0,savedMask:0,zoneIgnoreUntil:0,ejectVy:0,ejectVx:0};return u.gold=s,u.green=a,this.balls.push(u),u}clearAllBalls(){for(const e of this.balls)ke.Composite.remove(this.world,e.body);this.balls=[]}hasBallInShooter(){return this.balls.some(e=>!e.inPlayfield&&e.body.position.x>wt.dividerX+2)}releasePlunger(){const e=this.balls.find(i=>!i.inPlayfield&&i.body.position.x>wt.dividerX+2&&i.body.position.y>700),t=Math.max(.45,this.plungerPower);if(this.plungerCharging=!1,this.plungerPower=0,!e)return!1;const n=24.5+t*6;return ke.Body.setVelocity(e.body,{x:-.35+(Math.random()-.5)*.45,y:-n}),this.callbacks.onLaunch(t),!0}nudgeTable(e=0){for(const t of this.balls)t.inPlayfield&&ke.Body.setVelocity(t.body,{x:t.body.velocity.x+(e!==0?e*3.4:(Math.random()-.5)*4.5),y:t.body.velocity.y-2.6})}captureBallForGravityEject(e,t,n,i=.4){e.capturedUntil=this.simTime+i,e.captureX=t,e.captureY=n;const s=this.theme.bumpers.filter(h=>h.y<n-60),a=s.length?s[Math.floor(Math.random()*s.length)]:{x:t,y:n-140},l=Math.max(40,n-a.y)/(23.5*60*.72);let u=(a.x-t)/Math.max(.12,l)/60+(Math.random()-.5)*1.2;u=Math.max(-6,Math.min(6,u)),e.ejectVx=u,e.ejectVy=-23.5,e.zoneIgnoreUntil=this.simTime+i+.6,ke.Body.setPosition(e.body,{x:t,y:n}),ke.Body.setVelocity(e.body,{x:0,y:0})}activateZeroG(e){this.zeroGUntil=Math.max(this.zeroGUntil,this.simTime+e)}isZeroGActive(){return this.simTime<this.zeroGUntil}captureBallInWormhole(e,t,n,i=.65){e.capturedUntil=this.simTime+i,e.captureX=t,e.captureY=n,ke.Body.setPosition(e.body,{x:t,y:n}),ke.Body.setVelocity(e.body,{x:0,y:0})}updateFlipperBody(e,t,n,i,s){const a=t.restDeg*Math.PI/180,o=t.activeDeg*Math.PI/180,l=i?o:a,u=i?24:15,h=l-n,d=u*s,f=Math.abs(h)<=d?h:Math.sign(h)*d,c=n+f,p=t.length*.5,g=t.pivotX+Math.cos(c)*p,m=t.pivotY+Math.sin(c)*p;return ke.Body.setPosition(e,{x:g,y:m}),ke.Body.setAngle(e,c),{nextAngle:c,angVel:f}}static buildRampSamples(e){const t=e.points,n=[],i=(o,l,u,h,d)=>.5*(2*l+(-o+u)*d+(2*o-5*l+4*u-h)*d*d+(-o+3*l-3*u+h)*d*d*d);for(let o=0;o<t.length-1;o++){const l=t[Math.max(0,o-1)],u=t[o],h=t[o+1],d=t[Math.min(t.length-1,o+2)],f=10;for(let c=0;c<f;c++){const p=c/f;n.push({x:i(l.x,u.x,h.x,d.x,p),y:i(l.y,u.y,h.y,d.y,p),h:Math.max(0,i(l.h,u.h,h.h,d.h,p)),d:0})}}const s=t[t.length-1];n.push({x:s.x,y:s.y,h:s.h,d:0});let a=0;for(let o=1;o<n.length;o++)a+=Math.hypot(n[o].x-n[o-1].x,n[o].y-n[o-1].y),n[o].d=a;return{samples:n,total:a}}startRampRide(e,t){let n=this.rampSampleCache.get(t.id);n||(n=fo.buildRampSamples(t),this.rampSampleCache.set(t.id,n));const i=Math.min(330,Math.max(230,Math.abs(e.body.velocity.y)*60*.62));e.savedMask=e.body.collisionFilter.mask??65535,e.body.collisionFilter.mask=0,e.ride={ramp:t,dist:0,speed:i,samples:n.samples,total:n.total};const s=n.samples[0];ke.Body.setPosition(e.body,{x:s.x,y:s.y}),ke.Body.setVelocity(e.body,{x:0,y:0}),e.trail=[],this.callbacks.onRampRide?.(t,e)}advanceRampRide(e,t){const n=e.ride;if(n.dist+=n.speed*t,n.dist>=n.total){e.ride=null,e.height=0,e.body.collisionFilter.mask=e.savedMask,e.rideCooldownUntil=this.simTime+1.2,this.callbacks.onRampComplete?.(n.ramp,e),ke.Body.setPosition(e.body,{x:n.ramp.exit.x,y:n.ramp.exit.y}),ke.Body.setVelocity(e.body,n.ramp.exitVelocity),e.stuckTimer=0,e.lastCheckX=n.ramp.exit.x,e.lastCheckY=n.ramp.exit.y;return}const i=n.samples;let s=1;for(;s<i.length-1&&i[s].d<n.dist;)s++;const a=i[s-1],o=i[s],l=o.d>a.d?(n.dist-a.d)/(o.d-a.d):0,u=a.x+(o.x-a.x)*l,h=a.y+(o.y-a.y)*l;e.height=a.h+(o.h-a.h)*l,ke.Body.setPosition(e.body,{x:u,y:h}),ke.Body.setVelocity(e.body,{x:0,y:0})}stepFixed(e){this.plungerCharging&&(this.plungerPower=Math.min(1,this.plungerPower+e*1.15));const t=this.simTime<this.zeroGUntil;this.engine.gravity.y=t?this.baseGravityY*.58:this.baseGravityY;const n=2,i=e/n,s=i*1e3;for(let o=0;o<n;o++){this.simTime+=i;const l=this.updateFlipperBody(this.leftFlipperBody,Qt.left,this.leftFlipperAngle,this.leftFlipperPressed,i);this.leftFlipperAngle=l.nextAngle,this.leftFlipperAngVel=l.angVel;const u=this.updateFlipperBody(this.rightFlipperBody,Qt.right,this.rightFlipperAngle,this.rightFlipperPressed,i);this.rightFlipperAngle=u.nextAngle,this.rightFlipperAngVel=u.angVel;for(const h of this.balls)if(!h.ride&&h.capturedUntil>0)if(this.simTime<h.capturedUntil){const d=this.simTime*18;ke.Body.setPosition(h.body,{x:h.captureX+Math.cos(d)*4,y:h.captureY+Math.sin(d)*4}),ke.Body.setVelocity(h.body,{x:0,y:0})}else h.capturedUntil=0,h.ejectVy!==0?(ke.Body.setVelocity(h.body,{x:h.ejectVx,y:h.ejectVy}),h.ejectVy=0,h.ejectVx=0):ke.Body.setVelocity(h.body,{x:-13.5,y:4.5}),h.stuckTimer=0,h.lastCheckX=h.body.position.x,h.lastCheckY=h.body.position.y;ke.Engine.update(this.engine,s);for(const h of this.balls){if(h.ride){this.advanceRampRide(h,i);continue}const d=this.theme.id==="quantum"?Gh:this.theme.id==="chillblazer"?kh:null;if(d&&h.inPlayfield&&h.capturedUntil===0&&this.simTime>h.rideCooldownUntil){const f=h.body.velocity;if(f.y<-5&&Math.abs(f.y)>Math.abs(f.x)*.55){for(const c of d)if(Math.hypot(h.body.position.x-c.mouth.x,h.body.position.y-c.mouth.y)<c.mouthRadius){this.startRampRide(h,c);break}}}}for(const h of this.balls){if(h.ride)continue;const d=h.body.position,f=h.body.velocity,c=Math.hypot(f.x,f.y);if(c>Ko){const p=Ko/c;ke.Body.setVelocity(h.body,{x:f.x*p,y:f.y*p})}if(!h.inPlayfield&&d.x>wt.dividerX-2&&d.y<Vh&&h.body.velocity.y<2){const p=Math.max(11,Math.hypot(h.body.velocity.x,h.body.velocity.y));ke.Body.setVelocity(h.body,{x:-p*.8,y:-p*.6})}if(!h.inPlayfield&&d.x<wt.dividerX-Bi-12&&(h.inPlayfield=!0,h.body.collisionFilter.mask=Is|en|zr|Ds|yi|Ns),h.inPlayfield&&h.capturedUntil===0){for(const p of this.theme.zones)if(Math.hypot(d.x-p.x,d.y-p.y)<p.radius+Bi*.5&&this.simTime>=h.zoneIgnoreUntil){const m=p.id+":"+h.id,x=this.zoneCooldowns.get(m)??-10;this.simTime-x>1.05&&(this.zoneCooldowns.set(m,this.simTime),this.callbacks.onZoneTrigger(p,h))}}}}const a=[];for(const o of this.balls){const l=o.body.position,u=o.trail[o.trail.length-1];if(!u||Math.hypot(l.x-u.x,l.y-u.y)>2.2?(o.trail.push({x:l.x,y:l.y,h:o.height}),o.trail.length>26&&o.trail.shift()):o.trail.length>1&&o.trail.shift(),!o.ride){if(o.inPlayfield&&o.capturedUntil===0&&(o.stuckTimer+=e,o.stuckTimer>=.85)){const h=Math.hypot(l.x-o.lastCheckX,l.y-o.lastCheckY);o.lastCheckX=l.x,o.lastCheckY=l.y,o.stuckTimer=0;const d=this.leftFlipperPressed&&this.nearFlipper(l,Qt.left,this.leftFlipperAngle)||this.rightFlipperPressed&&this.nearFlipper(l,Qt.right,this.rightFlipperAngle);if(h<13&&!d){(this.nearFlipper(l,Qt.left,this.leftFlipperAngle)||this.nearFlipper(l,Qt.right,this.rightFlipperAngle))&&this.flipperUnsticks++;const c=l.x<wt.centerX?1:-1;ke.Body.setVelocity(o.body,{x:c*(4.8+Math.random()*2.2),y:5.5+Math.random()*2})}}l.y>wt.drainY&&l.x<wt.dividerX&&a.push(o)}}for(const o of a)ke.Composite.remove(this.world,o.body),this.balls=this.balls.filter(l=>l.id!==o.id),this.callbacks.onBallDrained(o.id,this.balls.length)}nearFlipper(e,t,n){const i=t.pivotX,s=t.pivotY,a=i+Math.cos(n)*t.length,o=s+Math.sin(n)*t.length,l=a-i,u=o-s,h=Math.max(0,Math.min(1,((e.x-i)*l+(e.y-s)*u)/(l*l+u*u)));return Math.hypot(e.x-(i+l*h),e.y-(s+u*h))<t.thickness*.5+Bi+8}getRestitutionInfo(){return ke.Composite.allBodies(this.world).map(e=>({label:e.label,restitution:e.restitution}))}dispose(){ke.Events.off(this.engine,"collisionStart"),ke.World.clear(this.world,!1),ke.Engine.clear(this.engine)}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const po="187",Wh=0,nl=1,Xh=2,fr=1,qh=2,hs=3,ui=0,$t=1,Ft=2,Hi=0,ds=1,hi=2,il=3,sl=4,Yh=5,zi=100,Zh=101,Jh=102,Kh=103,$h=104,Qh=200,jh=201,eu=202,tu=203,cc=204,hc=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,_a=0,Sa=1,Ma=2,vs=3,Ta=4,Ea=5,wa=6,ba=7,mo=0,uu=1,fu=2,On=0,uc=1,fc=2,dc=3,Lr=4,pc=5,mc=6,gc=7,xc=300,Wi=301,ys=302,Hr=303,Gr=304,Aa=1e3,Un=1001,Ca=1002,zt=1003,du=1004,Us=1005,jt=1006,kr=1007,Qn=1008,on=1009,vc=1010,yc=1011,_s=1012,go=1013,wn=1014,mn=1015,bn=1016,xo=1017,vo=1018,Xi=1020,_c=35902,Sc=35899,Mc=1021,Tc=1022,Tn=1023,ti=1026,jn=1027,yo=1028,_o=1029,fi=1030,So=1031,Mo=1033,dr=33776,pr=33777,mr=33778,gr=33779,Ra=35840,Pa=35841,La=35842,Ia=35843,Da=36196,Na=37492,Ua=37496,Fa=37488,Oa=37489,yr=37490,Ba=37491,za=37808,Ha=37809,Ga=37810,ka=37811,Va=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Za=37817,Ja=37818,Ka=37819,$a=37820,Qa=37821,ja=36492,eo=36494,to=36495,no=36283,io=36284,_r=36285,so=36286,pu=3200,Sr=0,mu=1,Kn="",Rt="srgb",Mr="srgb-linear",Tr="linear",pt="srgb",Vr=7680,gu=519,xu=512,vu=513,yu=514,Ec=515,_u=516,Su=517,wc=518,bc=519,Ac=35044,rl="300 es",gn=2e3,Ss=2001;function Mu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Tu(){const r=Er("canvas");return r.style.display="block",r}const al={};function wr(...r){const e="THREE."+r.shift();console.log(e,...r)}function Cc(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=Cc(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ht(...r){r=Cc(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Gi(...r){const e=r.join(" ");e in al||(al[e]=!0,We(...r))}function Eu(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const wu={[_a]:_a,[Ma]:wa,[Ta]:Ta,[vs]:Ea,[Sa]:Sa,[wa]:Ma,[ba]:ba,[Ea]:vs};class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wr=Math.PI/180,ro=180/Math.PI;function ni(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[r&255]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function tt(r,e,t){return Math.max(e,Math.min(t,r))}function bu(r,e){return(r%e+e)%e}function Xr(r,e,t){return(1-t)*r+t*e}function Au(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ir(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rc(r,e){if(e.constructor===Float32Array)return r;const t=Ir(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Pc(r,e){if(e.constructor===Float32Array)return r;const t=Ir(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const Uo=class Uo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uo.prototype.isVector2=!0;let oe=Uo;class Ki{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],u=n[i+1],h=n[i+2],d=n[i+3],f=s[a+0],c=s[a+1],p=s[a+2],g=s[a+3];if(d!==g||l!==f||u!==c||h!==p){let m=l*f+u*c+h*p+d*g;m<0&&(f=-f,c=-c,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){const _=Math.acos(m),E=Math.sin(_);x=Math.sin(x*_)/E,o=Math.sin(o*_)/E,l=l*x+f*o,u=u*x+c*o,h=h*x+p*o,d=d*x+g*o}else{l=l*x+f*o,u=u*x+c*o,h=h*x+p*o,d=d*x+g*o;const _=1/Math.sqrt(l*l+u*u+h*h+d*d);l*=_,u*=_,h*=_,d*=_}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],u=n[i+2],h=n[i+3],d=s[a],f=s[a+1],c=s[a+2],p=s[a+3];return e[t]=o*p+h*d+l*c-u*f,e[t+1]=l*p+h*f+u*d-o*c,e[t+2]=u*p+h*c+o*f-l*d,e[t+3]=h*p-o*d-l*f-u*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(i/2),d=o(s/2),f=l(n/2),c=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*d+u*c*p,this._y=u*c*d-f*h*p,this._z=u*h*p+f*c*d,this._w=u*h*d-f*c*p;break;case"YXZ":this._x=f*h*d+u*c*p,this._y=u*c*d-f*h*p,this._z=u*h*p-f*c*d,this._w=u*h*d+f*c*p;break;case"ZXY":this._x=f*h*d-u*c*p,this._y=u*c*d+f*h*p,this._z=u*h*p+f*c*d,this._w=u*h*d-f*c*p;break;case"ZYX":this._x=f*h*d-u*c*p,this._y=u*c*d+f*h*p,this._z=u*h*p-f*c*d,this._w=u*h*d+f*c*p;break;case"YZX":this._x=f*h*d+u*c*p,this._y=u*c*d+f*h*p,this._z=u*h*p-f*c*d,this._w=u*h*d-f*c*p;break;case"XZY":this._x=f*h*d-u*c*p,this._y=u*c*d-f*h*p,this._z=u*h*p+f*c*d,this._w=u*h*d+f*c*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(h-l)*c,this._y=(s-u)*c,this._z=(a-i)*c}else if(n>o&&n>d){const c=2*Math.sqrt(1+n-o-d);this._w=(h-l)/c,this._x=.25*c,this._y=(i+a)/c,this._z=(s+u)/c}else if(o>d){const c=2*Math.sqrt(1+o-n-d);this._w=(s-u)/c,this._x=(i+a)/c,this._y=.25*c,this._z=(l+h)/c}else{const c=2*Math.sqrt(1+d-n-o);this._w=(a-i)/c,this._x=(s+u)/c,this._y=(l+h)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+i*u-s*l,this._y=i*h+a*l+s*o-n*u,this._z=s*h+a*u+n*l-i*o,this._w=a*h-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fo=class Fo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*u+a*d-o*h,this.y=n+l*h+o*u-s*d,this.z=i+l*d+s*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qr.copy(this).projectOnVector(e),this.sub(qr)}reflect(e){return this.sub(qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fo.prototype.isVector3=!0;let F=Fo;const qr=new F,ol=new Ki,Oo=class Oo{constructor(e,t,n,i,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,u)}set(e,t,n,i,s,a,o,l,u){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],d=n[7],f=n[2],c=n[5],p=n[8],g=i[0],m=i[3],x=i[6],_=i[1],E=i[4],T=i[7],y=i[2],M=i[5],v=i[8];return s[0]=a*g+o*_+l*y,s[3]=a*m+o*E+l*M,s[6]=a*x+o*T+l*v,s[1]=u*g+h*_+d*y,s[4]=u*m+h*E+d*M,s[7]=u*x+h*T+d*v,s[2]=f*g+c*_+p*y,s[5]=f*m+c*E+p*M,s[8]=f*x+c*T+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*s*h+n*o*l+i*s*u-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],d=h*a-o*u,f=o*l-h*s,c=u*s-a*l,p=t*d+n*f+i*c;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return e[0]=d*g,e[1]=(i*u-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=f*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=c*g,e[7]=(n*l-u*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-i*u,i*l,-i*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yr.makeScale(e,t)),this}rotate(e){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yr.makeRotation(-e)),this}translate(e,t){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oo.prototype.isMatrix3=!0;let qe=Oo;const Yr=new qe,ll=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){const r={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pt&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Mr]:{primaries:e,whitePoint:n,transfer:Tr,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),r}const ot=Cu();function Bn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ki(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let _i;class Ru{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_i===void 0&&(_i=Er("canvas")),_i.width=e.width,_i.height=e.height;const i=_i.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Er("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Bn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Pu=0;class To{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Zr(i[a].image)):s.push(Zr(i[a]))}else s=Zr(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Zr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ru.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Lu=0;const Jr=new F;class Xt extends gi{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=Un,i=Un,s=jt,a=Qn,o=Tn,l=on,u=Xt.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ni(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jr).x}get height(){return this.source.getSize(Jr).y}get depth(){return this.source.getSize(Jr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Aa:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Aa:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=xc;Xt.DEFAULT_ANISOTROPY=1;const Bo=class Bo{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,u=l[0],h=l[4],d=l[8],f=l[1],c=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(u+c+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,T=(c+1)/2,y=(x+1)/2,M=(h+f)/4,v=(d+g)/4,S=(p+m)/4;return E>T&&E>y?E<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(E),i=M/n,s=v/n):T>y?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=M/i,s=S/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=v/s,i=S/s),this.set(n,i,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-g)/_,this.z=(f-h)/_,this.w=Math.acos((u+c+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bo.prototype.isVector4=!0;let Tt=Bo;class Iu extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Xt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new To(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends Iu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lc extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Du extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Rr=class Rr{constructor(e,t,n,i,s,a,o,l,u,h,d,f,c,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,u,h,d,f,c,p,g,m)}set(e,t,n,i,s,a,o,l,u,h,d,f,c,p,g,m){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=u,x[6]=h,x[10]=d,x[14]=f,x[3]=c,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Si.setFromMatrixColumn(e,0).length(),s=1/Si.setFromMatrixColumn(e,1).length(),a=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*h,c=a*d,p=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=u,t[1]=c+p*u,t[5]=f-g*u,t[9]=-o*l,t[2]=g-f*u,t[6]=p+c*u,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,c=l*d,p=u*h,g=u*d;t[0]=f+g*o,t[4]=p*o-c,t[8]=a*u,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=c*o-p,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,c=l*d,p=u*h,g=u*d;t[0]=f-g*o,t[4]=-a*d,t[8]=p+c*o,t[1]=c+p*o,t[5]=a*h,t[9]=g-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,c=a*d,p=o*h,g=o*d;t[0]=l*h,t[4]=p*u-c,t[8]=f*u+g,t[1]=l*d,t[5]=g*u+f,t[9]=c*u-p,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,c=a*u,p=o*l,g=o*u;t[0]=l*h,t[4]=g-f*d,t[8]=p*d+c,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=c*d+p,t[10]=f-g*d}else if(e.order==="XZY"){const f=a*l,c=a*u,p=o*l,g=o*u;t[0]=l*h,t[4]=-d,t[8]=u*h,t[1]=f*d+g,t[5]=a*h,t[9]=c*d-p,t[2]=p*d-c,t[6]=o*h,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nu,e,Uu)}lookAt(e,t,n){const i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),kn.crossVectors(n,tn),kn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),kn.crossVectors(n,tn)),kn.normalize(),Fs.crossVectors(tn,kn),i[0]=kn.x,i[4]=Fs.x,i[8]=tn.x,i[1]=kn.y,i[5]=Fs.y,i[9]=tn.y,i[2]=kn.z,i[6]=Fs.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],d=n[5],f=n[9],c=n[13],p=n[2],g=n[6],m=n[10],x=n[14],_=n[3],E=n[7],T=n[11],y=n[15],M=i[0],v=i[4],S=i[8],b=i[12],w=i[1],A=i[5],R=i[9],D=i[13],L=i[2],N=i[6],H=i[10],O=i[14],k=i[3],G=i[7],Y=i[11],K=i[15];return s[0]=a*M+o*w+l*L+u*k,s[4]=a*v+o*A+l*N+u*G,s[8]=a*S+o*R+l*H+u*Y,s[12]=a*b+o*D+l*O+u*K,s[1]=h*M+d*w+f*L+c*k,s[5]=h*v+d*A+f*N+c*G,s[9]=h*S+d*R+f*H+c*Y,s[13]=h*b+d*D+f*O+c*K,s[2]=p*M+g*w+m*L+x*k,s[6]=p*v+g*A+m*N+x*G,s[10]=p*S+g*R+m*H+x*Y,s[14]=p*b+g*D+m*O+x*K,s[3]=_*M+E*w+T*L+y*k,s[7]=_*v+E*A+T*N+y*G,s[11]=_*S+E*R+T*H+y*Y,s[15]=_*b+E*D+T*O+y*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],d=e[6],f=e[10],c=e[14],p=e[3],g=e[7],m=e[11],x=e[15],_=l*c-u*f,E=o*c-u*d,T=o*f-l*d,y=a*c-u*h,M=a*f-l*h,v=a*d-o*h;return t*(g*_-m*E+x*T)-n*(p*_-m*y+x*M)+i*(p*E-g*y+x*v)-s*(p*T-g*M+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],h=e[10];return t*(a*h-o*u)-n*(s*h-o*l)+i*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],d=e[9],f=e[10],c=e[11],p=e[12],g=e[13],m=e[14],x=e[15],_=t*o-n*a,E=t*l-i*a,T=t*u-s*a,y=n*l-i*o,M=n*u-s*o,v=i*u-s*l,S=h*g-d*p,b=h*m-f*p,w=h*x-c*p,A=d*m-f*g,R=d*x-c*g,D=f*x-c*m,L=_*D-E*R+T*A+y*w-M*b+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/L;return e[0]=(o*D-l*R+u*A)*N,e[1]=(i*R-n*D-s*A)*N,e[2]=(g*v-m*M+x*y)*N,e[3]=(f*M-d*v-c*y)*N,e[4]=(l*w-a*D-u*b)*N,e[5]=(t*D-i*w+s*b)*N,e[6]=(m*T-p*v-x*E)*N,e[7]=(h*v-f*T+c*E)*N,e[8]=(a*R-o*w+u*S)*N,e[9]=(n*w-t*R-s*S)*N,e[10]=(p*M-g*T+x*_)*N,e[11]=(d*T-h*M-c*_)*N,e[12]=(o*b-a*A-l*S)*N,e[13]=(t*A-n*b+i*S)*N,e[14]=(g*E-p*y-m*_)*N,e[15]=(h*y-d*E+f*_)*N,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,u=s*a,h=s*o;return this.set(u*a+n,u*o-i*l,u*l+i*o,0,u*o+i*l,h*o+n,h*l-i*a,0,u*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,h=a+a,d=o+o,f=s*u,c=s*h,p=s*d,g=a*h,m=a*d,x=o*d,_=l*u,E=l*h,T=l*d,y=n.x,M=n.y,v=n.z;return i[0]=(1-(g+x))*y,i[1]=(c+T)*y,i[2]=(p-E)*y,i[3]=0,i[4]=(c-T)*M,i[5]=(1-(f+x))*M,i[6]=(m+_)*M,i[7]=0,i[8]=(p+E)*v,i[9]=(m-_)*v,i[10]=(1-(f+g))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Si.set(i[0],i[1],i[2]).length();const o=Si.set(i[4],i[5],i[6]).length(),l=Si.set(i[8],i[9],i[10]).length();s<0&&(a=-a),fn.copy(this);const u=1/a,h=1/o,d=1/l;return fn.elements[0]*=u,fn.elements[1]*=u,fn.elements[2]*=u,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=gn,l=!1){const u=this.elements,h=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),c=(n+i)/(n-i);let p,g;if(l)p=s/(a-s),g=a*s/(a-s);else if(o===gn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Ss)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=d,u[9]=c,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=gn,l=!1){const u=this.elements,h=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),c=-(n+i)/(n-i);let p,g;if(l)p=1/(a-s),g=a/(a-s);else if(o===gn)p=-2/(a-s),g=-(a+s)/(a-s);else if(o===Ss)p=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=d,u[9]=0,u[13]=c,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Rr.prototype.isMatrix4=!0;let mt=Rr;const Si=new F,fn=new mt,Nu=new F(0,0,0),Uu=new F(1,1,1),kn=new F,Fs=new F,tn=new F,hl=new mt,ul=new Ki;class zn{constructor(e=0,t=0,n=0,i=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],u=i[5],h=i[9],d=i[2],f=i[6],c=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,c),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,c),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,c),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fu=0;const fl=new F,Mi=new Ki,Rn=new mt,Os=new F,ji=new F,Ou=new F,Bu=new Ki,dl=new F(1,0,0),pl=new F(0,1,0),ml=new F(0,0,1),gl={type:"added"},zu={type:"removed"},Ti={type:"childadded",child:null},Kr={type:"childremoved",child:null};class Pt extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new F,t=new zn,n=new Ki,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new qe}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.premultiply(Mi),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return fl.copy(e).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Os.copy(e):Os.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ji,Os,this.up):Rn.lookAt(Os,ji,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),Mi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zu),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,Ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Bu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),c=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),c.length>0&&(n.animations=c),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const u in o){const h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Pt.DEFAULT_UP=new F(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rn extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hu={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),x=this._getHandJoint(u,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}const h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],f=h.position.distanceTo(d.position),c=.02,p=.005;u.inputState.pinching&&f>c+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=c-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Qr(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=bu(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Qr(a,s,e+1/3),this.g=Qr(a,s,e),this.b=Qr(a,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Rt){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){const n=Dc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return ot.workingToColorSpace(Vt.copy(this),e),Math.round(tt(Vt.r*255,0,255))*65536+Math.round(tt(Vt.g*255,0,255))*256+Math.round(tt(Vt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,i=Vt.g,s=Vt.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,u;const h=(o+a)/2;if(o===a)l=0,u=0;else{const d=a-o;switch(u=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Rt){ot.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,i=Vt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Bs);const n=Xr(Vn.h,Bs.h,t),i=Xr(Vn.s,Bs.s,t),s=Xr(Vn.l,Bs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Xe;Xe.NAMES=Dc;class Dr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new Dr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Eo extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const dn=new F,Pn=new F,jr=new F,Ln=new F,Ei=new F,wi=new F,xl=new F,ea=new F,ta=new F,na=new F,ia=new Tt,sa=new Tt,ra=new Tt;class hn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){dn.subVectors(i,t),Pn.subVectors(n,t),jr.subVectors(e,t);const a=dn.dot(dn),o=dn.dot(Pn),l=dn.dot(jr),u=Pn.dot(Pn),h=Pn.dot(jr),d=a*u-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,c=(u*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-c-p,p,c)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return ia.setScalar(0),sa.setScalar(0),ra.setScalar(0),ia.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ia,s.x),a.addScaledVector(sa,s.y),a.addScaledVector(ra,s.z),a}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Pn.subVectors(e,t),dn.cross(Pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Ei.subVectors(i,n),wi.subVectors(s,n),ea.subVectors(e,n);const l=Ei.dot(ea),u=wi.dot(ea);if(l<=0&&u<=0)return t.copy(n);ta.subVectors(e,i);const h=Ei.dot(ta),d=wi.dot(ta);if(h>=0&&d<=h)return t.copy(i);const f=l*d-h*u;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ei,a);na.subVectors(e,s);const c=Ei.dot(na),p=wi.dot(na);if(p>=0&&c<=p)return t.copy(s);const g=c*u-l*p;if(g<=0&&u>=0&&p<=0)return o=u/(u-p),t.copy(n).addScaledVector(wi,o);const m=h*p-c*d;if(m<=0&&d-h>=0&&c-p>=0)return xl.subVectors(s,i),o=(d-h)/(d-h+(c-p)),t.copy(i).addScaledVector(xl,o);const x=1/(m+g+f);return a=g*x,o=f*x,t.copy(n).addScaledVector(Ei,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class xi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(s,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Hs.subVectors(this.max,es),bi.subVectors(e.a,es),Ai.subVectors(e.b,es),Ci.subVectors(e.c,es),Wn.subVectors(Ai,bi),Xn.subVectors(Ci,Ai),ai.subVectors(bi,Ci);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return!aa(t,bi,Ai,Ci,Hs)||(t=[1,0,0,0,1,0,0,0,1],!aa(t,bi,Ai,Ci,Hs))?!1:(Gs.crossVectors(Wn,Xn),t=[Gs.x,Gs.y,Gs.z],aa(t,bi,Ai,Ci,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const In=[new F,new F,new F,new F,new F,new F,new F,new F],pn=new F,zs=new xi,bi=new F,Ai=new F,Ci=new F,Wn=new F,Xn=new F,ai=new F,es=new F,Hs=new F,Gs=new F,oi=new F;function aa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){oi.fromArray(r,s);const o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),l=e.dot(oi),u=t.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}const At=new F,ks=new oe;let Gu=0;class xn extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?Ir(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ks.fromBufferAttribute(this,t),ks.applyMatrix3(e),this.setXY(t,ks.x,ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pc(e,this.array)}}class Nc extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Uc extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ku=new xi,ts=new F,oa=new F;class As{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ku.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);const t=ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(oa)),this.expandByPoint(ts.copy(e.center).sub(oa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vu=0;const ln=new mt,la=new Pt,Ri=new F,nn=new xi,ns=new xi,Ut=new F;class Ot extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mu(e)?Uc:Nc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return la.lookAt(e),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(nn.min,ns.min),nn.expandByPoint(Ut),Ut.addVectors(nn.max,ns.max),nn.expandByPoint(Ut)):(nn.expandByPoint(ns.min),nn.expandByPoint(ns.max))}nn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Ut.fromBufferAttribute(o,u),l&&(Ri.fromBufferAttribute(e,u),Ut.add(Ri)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(n.count);for(let b=0;b<n.count;b++)o[b]=new F,l[b]=new F;const h=new F,d=new F,f=new F,c=new oe,p=new oe,g=new oe,m=new F,x=new F;function _(b,w,A){u[b]=u[w]=u[A]=1,h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,A),c.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,A),d.sub(h),f.sub(h),p.sub(c),g.sub(c);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(R),o[b].add(m),o[w].add(m),o[A].add(m),l[b].add(x),l[w].add(x),l[A].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let b=0,w=E.length;b<w;++b){const A=E[b],R=A.start,D=A.count;for(let L=R,N=R+D;L<N;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const T=new F,y=new F,M=new F,v=new F;function S(b){M.fromBufferAttribute(i,b),v.copy(M);const w=o[b];T.copy(w),T.sub(M.multiplyScalar(M.dot(w))).normalize(),y.crossVectors(v,w);const R=y.dot(l[b])<0?-1:1;a.setXYZW(b,T.x,T.y,T.z,R)}for(let b=0,w=n.count;b<w;++b)u[b]&&S(b);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,c=n.count;f<c;f++)n.setXYZ(f,0,0,0);const i=new F,s=new F,a=new F,o=new F,l=new F,u=new F,h=new F,d=new F;if(e)for(let f=0,c=e.count;f<c;f+=3){const p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),u.fromBufferAttribute(n,m),o.add(h),l.add(h),u.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,c=t.count;f<c;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const u=o.array,h=o.itemSize,d=o.normalized,f=new u.constructor(l.length*h);let c=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?c=l[g]*o.data.stride+o.offset:c=l[g]*h;for(let x=0;x<h;x++)f[p++]=u[c++]}return new xn(f,h,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],u=e(l,n);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let h=0,d=u.length;h<d;h++){const f=u[h],c=e(f,n);l.push(c)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const u=n[l];e.data.attributes[l]=u.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let d=0,f=u.length;d<f;d++){const c=u[d];h.push(c.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const u in i){const h=i[u];this.setAttribute(u,h.clone(t))}const s=e.morphAttributes;for(const u in s){const h=[],d=s[u];for(let f=0,c=d.length;f<c;f++)h.push(d[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,h=a.length;u<h;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function vl(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ni()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const Zt=new F;class br{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ir(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new br(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pc(e,this.data.array)}}const ca=new F,Xu=new F,qu=new qe;class Jn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ca.subVectors(n,t).cross(Xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(ca),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qu.getNormalMatrix(e),i=this.coplanarPoint(ca).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Yu=0;class vi extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=ds,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fc extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Pi;const is=new F,Li=new F,Ii=new F,Di=new oe,ss=new oe,Oc=new mt,Vs=new F,rs=new F,Ws=new F,yl=new oe,ha=new oe,_l=new oe;class Zu extends Pt{constructor(e=new Fc){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wu(t,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new br(n,3,0,!1)),Pi.setAttribute("uv",new br(n,2,3,!1))}this.geometry=Pi,this.material=e,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Li.setFromMatrixScale(this.matrixWorld),Oc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ii.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Li.multiplyScalar(-Ii.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Xs(Vs.set(-.5,-.5,0),Ii,a,Li,i,s),Xs(rs.set(.5,-.5,0),Ii,a,Li,i,s),Xs(Ws.set(.5,.5,0),Ii,a,Li,i,s),yl.set(0,0),ha.set(1,0),_l.set(1,1);let o=e.ray.intersectTriangle(Vs,rs,Ws,!1,is);if(o===null&&(Xs(rs.set(-.5,.5,0),Ii,a,Li,i,s),ha.set(0,1),o=e.ray.intersectTriangle(Vs,Ws,rs,!1,is),o===null))return;const l=e.ray.origin.distanceTo(is);l<e.near||l>e.far||t.push({distance:l,point:is.clone(),uv:hn.getInterpolation(is,Vs,rs,Ws,yl,ha,_l,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Xs(r,e,t,n,i,s){Di.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ss.x=s*Di.x-i*Di.y,ss.y=i*Di.x+s*Di.y):ss.copy(Di),r.copy(e),r.x+=ss.x,r.y+=ss.y,r.applyMatrix4(Oc)}const Dn=new F,ua=new F,qs=new F,Ys=new F;class Ju{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ua.copy(e).add(t).multiplyScalar(.5),qs.copy(t).sub(e).normalize(),Ys.copy(this.origin).sub(ua);const s=e.distanceTo(t)*.5,a=-this.direction.dot(qs),o=Ys.dot(this.direction),l=-Ys.dot(qs),u=Ys.lengthSq(),h=Math.abs(1-a*a);let d,f,c,p;if(h>0)if(d=a*l-o,f=a*o-l,p=s*h,d>=0)if(f>=-p)if(f<=p){const g=1/h;d*=g,f*=g,c=d*(d+a*f+2*o)+f*(a*d+f+2*l)+u}else f=s,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*l)+u;else f=-s,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*l)+u;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),c=-d*d+f*(f+2*l)+u):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),c=f*(f+2*l)+u):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),c=-d*d+f*(f+2*l)+u);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ua).addScaledVector(qs,f),c}intersectSphere(e,t){if(e.radius<0)return null;Dn.subVectors(e.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,i=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,i=(e.min.x-f.x)*u),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,i,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,c=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,x=n.x-a.x,_=n.y-a.y,E=n.z-a.z,T=Math.abs(l),y=Math.abs(u),M=Math.abs(h);let v,S,b,w,A,R,D,L,N,H,O,k;if(T>=y&&T>=M?(b=l,R=d,N=p,k=x,l>=0?(v=u,S=h,w=f,A=c,D=g,L=m,H=_,O=E):(v=h,S=u,w=c,A=f,D=m,L=g,H=E,O=_)):y>=M?(b=u,R=f,N=g,k=_,u>=0?(v=h,S=l,w=c,A=d,D=m,L=p,H=E,O=x):(v=l,S=h,w=d,A=c,D=p,L=m,H=x,O=E)):(b=h,R=c,N=m,k=E,h>=0?(v=l,S=u,w=d,A=f,D=p,L=g,H=x,O=_):(v=u,S=l,w=f,A=d,D=g,L=p,H=_,O=x)),b===0)return null;const G=v/b,Y=S/b,K=1/b,he=w-G*R,Te=A-Y*R,J=D-G*N,ae=L-Y*N,se=H-G*k,Ce=O-Y*k,le=se*ae-Ce*J,Ue=he*Ce-Te*se,it=J*Te-ae*he;if(i){if(le<0||Ue<0||it<0)return null}else if((le<0||Ue<0||it<0)&&(le>0||Ue>0||it>0))return null;const Ie=le+Ue+it;if(Ie===0)return null;const Be=K*(le*R+Ue*N+it*k);return(Ie>0?Be<0:Be>0)?null:this.at(Be/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sl=new mt,li=new Ju,Zs=new As,Ml=new F,Js=new F,Ks=new F,$s=new F,fa=new F,Qs=new F,Tl=new F,js=new F;class ie extends Pt{constructor(e=new Ot,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Qs.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const h=o[l],d=s[l];h!==0&&(fa.fromBufferAttribute(d,e),a?Qs.addScaledVector(fa,h):Qs.addScaledVector(fa.sub(t),h))}t.add(Qs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(Zs.containsPoint(li.origin)===!1&&(li.intersectSphere(Zs,Ml)===null||li.origin.distanceToSquared(Ml)>(e.far-e.near)**2))&&(Sl.copy(s).invert(),li.copy(e.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,c=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){const m=f[p],x=a[m.materialIndex],_=Math.max(m.start,c.start),E=Math.min(o.count,Math.min(m.start+m.count,c.start+c.count));for(let T=_,y=E;T<y;T+=3){const M=o.getX(T),v=o.getX(T+1),S=o.getX(T+2);i=er(this,x,e,n,u,h,d,M,v,S),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,c.start),g=Math.min(o.count,c.start+c.count);for(let m=p,x=g;m<x;m+=3){const _=o.getX(m),E=o.getX(m+1),T=o.getX(m+2);i=er(this,a,e,n,u,h,d,_,E,T),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){const m=f[p],x=a[m.materialIndex],_=Math.max(m.start,c.start),E=Math.min(l.count,Math.min(m.start+m.count,c.start+c.count));for(let T=_,y=E;T<y;T+=3){const M=T,v=T+1,S=T+2;i=er(this,x,e,n,u,h,d,M,v,S),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,c.start),g=Math.min(l.count,c.start+c.count);for(let m=p,x=g;m<x;m+=3){const _=m,E=m+1,T=m+2;i=er(this,a,e,n,u,h,d,_,E,T),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Ku(r,e,t,n,i,s,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===ui,o),l===null)return null;js.copy(o),js.applyMatrix4(r.matrixWorld);const u=t.ray.origin.distanceTo(js);return u<t.near||u>t.far?null:{distance:u,point:js.clone(),object:r}}function er(r,e,t,n,i,s,a,o,l,u){r.getVertexPosition(o,Js),r.getVertexPosition(l,Ks),r.getVertexPosition(u,$s);const h=Ku(r,e,t,n,Js,Ks,$s,Tl);if(h){const d=new F;hn.getBarycoord(Tl,Js,Ks,$s,d),i&&(h.uv=hn.getInterpolatedAttribute(i,o,l,u,d,new oe)),s&&(h.uv1=hn.getInterpolatedAttribute(s,o,l,u,d,new oe)),a&&(h.normal=hn.getInterpolatedAttribute(a,o,l,u,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new F,materialIndex:0};hn.getNormal(Js,Ks,$s,f.normal),h.face=f,h.barycoord=d}return h}class Bc extends Xt{constructor(e=null,t=1,n=1,i,s,a,o,l,u=zt,h=zt,d,f){super(null,a,o,l,u,h,i,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class El extends xn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ni=new mt,wl=new mt,tr=[],bl=new xi,$u=new mt,as=new ie,os=new As;class Qu extends ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new El(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$u)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),bl.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(bl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),os.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),e.ray.intersectsSphere(os)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ni),wl.multiplyMatrices(n,Ni),as.matrixWorld=wl,as.raycast(e,tr);for(let a=0,o=tr.length;a<o;a++){const l=tr[a];l.instanceId=s,l.object=this,t.push(l)}tr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new El(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bc(new Float32Array(i*this.count),i,this.count,yo,mn));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ci=new As,ju=new oe(.5,.5),nr=new F;class Ms{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,s=new Jn,a=new Jn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],h=s[4],d=s[5],f=s[6],c=s[7],p=s[8],g=s[9],m=s[10],x=s[11],_=s[12],E=s[13],T=s[14],y=s[15];if(i[0].setComponents(u-a,c-h,x-p,y-_).normalize(),i[1].setComponents(u+a,c+h,x+p,y+_).normalize(),i[2].setComponents(u+o,c+d,x+g,y+E).normalize(),i[3].setComponents(u-o,c-d,x-g,y-E).normalize(),n)i[4].setComponents(l,f,m,T).normalize(),i[5].setComponents(u-l,c-f,x-m,y-T).normalize();else if(i[4].setComponents(u-l,c-f,x-m,y-T).normalize(),t===gn)i[5].setComponents(u+l,c+f,x+m,y+T).normalize();else if(t===Ss)i[5].setComponents(l,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);const t=ju.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(nr.x=i.normal.x>0?e.max.x:e.min.x,nr.y=i.normal.y>0?e.max.y:e.min.y,nr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Al=new mt;class wo{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const s=t[i];Al.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ms),n[i].setFromProjectionMatrix(Al,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ms),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new wo().copy(this)}}class zc extends Xt{constructor(e=[],t=Wi,n,i,s,a,o,l,u,h){super(e,t,n,i,s,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class di extends Xt{constructor(e,t,n,i,s,a,o,l,u){super(e,t,n,i,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi extends Xt{constructor(e,t,n=wn,i,s,a,o=zt,l=zt,u,h=ti,d=1){if(h!==ti&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,i,s,a,o,l,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Hc extends qi{constructor(e,t=wn,n=Wi,i,s,a=zt,o=zt,l,u=ti){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gc extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _t extends Ot{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],h=[],d=[];let f=0,c=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function p(g,m,x,_,E,T,y,M,v,S,b){const w=T/v,A=y/S,R=T/2,D=y/2,L=M/2,N=v+1,H=S+1;let O=0,k=0;const G=new F;for(let Y=0;Y<H;Y++){const K=Y*A-D;for(let he=0;he<N;he++){const Te=he*w-R;G[g]=Te*_,G[m]=K*E,G[x]=L,u.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[x]=M>0?1:-1,h.push(G.x,G.y,G.z),d.push(he/v),d.push(1-Y/S),O+=1}}for(let Y=0;Y<S;Y++)for(let K=0;K<v;K++){const he=f+K+N*Y,Te=f+K+N*(Y+1),J=f+(K+1)+N*(Y+1),ae=f+(K+1)+N*Y;l.push(he,Te,ae),l.push(Te,J,ae),k+=6}o.addGroup(c,k,b),c+=k,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bo extends Ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],l=[],u=new F,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const c=n+d/t*i;u.x=e*Math.cos(c),u.y=e*Math.sin(c),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class yt extends Ot{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],f=[],c=[];let p=0;const g=[],m=n/2;let x=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(c,2));function _(){const T=new F,y=new F;let M=0;const v=(t-e)/n;for(let S=0;S<=s;S++){const b=[],w=S/s,A=w*(t-e)+e;for(let R=0;R<=i;R++){const D=R/i,L=D*l+o,N=Math.sin(L),H=Math.cos(L);y.x=A*N,y.y=-w*n+m,y.z=A*H,d.push(y.x,y.y,y.z),T.set(N,v,H).normalize(),f.push(T.x,T.y,T.z),c.push(D,1-w),b.push(p++)}g.push(b)}for(let S=0;S<i;S++)for(let b=0;b<s;b++){const w=g[b][S],A=g[b+1][S],R=g[b+1][S+1],D=g[b][S+1];(e>0||b!==0)&&(h.push(w,A,D),M+=3),(t>0||b!==s-1)&&(h.push(A,R,D),M+=3)}u.addGroup(x,M,0),x+=M}function E(T){const y=p,M=new oe,v=new F;let S=0;const b=T===!0?e:t,w=T===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,m*w,0),f.push(0,w,0),c.push(.5,.5),p++;const A=p;for(let R=0;R<=i;R++){const L=R/i*l+o,N=Math.cos(L),H=Math.sin(L);v.x=b*H,v.y=m*w,v.z=b*N,d.push(v.x,v.y,v.z),f.push(0,w,0),M.x=N*.5+.5,M.y=H*.5*w+.5,c.push(M.x,M.y),p++}for(let R=0;R<i;R++){const D=y+R,L=A+R;T===!0?h.push(L,L+1,D):h.push(L+1,L,D),S+=3}u.addGroup(x,S,T===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ps extends yt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ps(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nr extends Ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),u(n),h(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new F,T=new F,y=new F;for(let M=0;M<t.length;M+=3)c(t[M+0],E),c(t[M+1],T),c(t[M+2],y),l(E,T,y,_)}function l(_,E,T,y){const M=y+1,v=[];for(let S=0;S<=M;S++){v[S]=[];const b=_.clone().lerp(T,S/M),w=E.clone().lerp(T,S/M),A=M-S;for(let R=0;R<=A;R++)R===0&&S===M?v[S][R]=b:v[S][R]=b.clone().lerp(w,R/A)}for(let S=0;S<M;S++)for(let b=0;b<2*(M-S)-1;b++){const w=Math.floor(b/2);b%2===0?(f(v[S][w+1]),f(v[S+1][w]),f(v[S][w])):(f(v[S][w+1]),f(v[S+1][w+1]),f(v[S+1][w]))}}function u(_){const E=new F;for(let T=0;T<s.length;T+=3)E.x=s[T+0],E.y=s[T+1],E.z=s[T+2],E.normalize().multiplyScalar(_),s[T+0]=E.x,s[T+1]=E.y,s[T+2]=E.z}function h(){const _=new F;for(let E=0;E<s.length;E+=3){_.x=s[E+0],_.y=s[E+1],_.z=s[E+2];const T=m(_)/2/Math.PI+.5,y=x(_)/Math.PI+.5;a.push(T,1-y)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){const E=a[_+0],T=a[_+2],y=a[_+4],M=Math.max(E,T,y),v=Math.min(E,T,y);M>.9&&v<.1&&(E<.2&&(a[_+0]+=1),T<.2&&(a[_+2]+=1),y<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function c(_,E){const T=_*3;E.x=e[T+0],E.y=e[T+1],E.z=e[T+2]}function p(){const _=new F,E=new F,T=new F,y=new F,M=new oe,v=new oe,S=new oe;for(let b=0,w=0;b<s.length;b+=9,w+=6){_.set(s[b+0],s[b+1],s[b+2]),E.set(s[b+3],s[b+4],s[b+5]),T.set(s[b+6],s[b+7],s[b+8]),M.set(a[w+0],a[w+1]),v.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),y.copy(_).add(E).add(T).divideScalar(3);const A=m(y);g(M,w+0,_,A),g(v,w+2,E,A),g(S,w+4,T,A)}}function g(_,E,T,y){y<0&&_.x===1&&(a[E]=_.x-1),T.x===0&&T.z===0&&(a[E]=y/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.vertices,e.indices,e.radius,e.detail)}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,u;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),u=n[i]-a,u<0)o=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],f=n[i+1]-h,c=(a-h)/f;return(i+c)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new oe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,i=[],s=[],a=[],o=new F,l=new mt;for(let c=0;c<=e;c++){const p=c/e;i[c]=this.getTangentAt(p,new F)}s[0]=new F,a[0]=new F;let u=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=u&&(u=h,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),f<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let c=1;c<=e;c++){if(s[c]=s[c-1].clone(),a[c]=a[c-1].clone(),o.crossVectors(i[c-1],i[c]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(tt(i[c-1].dot(i[c]),-1,1));s[c].applyMatrix4(l.makeRotationAxis(o,p))}a[c].crossVectors(i[c],s[c])}if(t===!0){let c=Math.acos(tt(s[0].dot(s[e]),-1,1));c/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(c=-c);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],c*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ao extends An{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,c=u-this.aY;l=f*h-c*d+this.aX,u=f*d+c*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ef extends Ao{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Co(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,u){i(a,o,u*(o-s),u*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,u,h,d){let f=(a-s)/u-(o-s)/(u+h)+(o-a)/h,c=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,c*=h,i(a,o,f,c)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const Cl=new F,Rl=new F,da=new Co,pa=new Co,ma=new Co;class Zn extends An{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,h;this.closed||o>0?u=i[(o-1)%s]:(Rl.subVectors(i[0],i[1]).add(i[0]),u=Rl);const d=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Cl.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Cl),this.curveType==="centripetal"||this.curveType==="chordal"){const c=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(d),c),g=Math.pow(d.distanceToSquared(f),c),m=Math.pow(f.distanceToSquared(h),c);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),da.initNonuniformCatmullRom(u.x,d.x,f.x,h.x,p,g,m),pa.initNonuniformCatmullRom(u.y,d.y,f.y,h.y,p,g,m),ma.initNonuniformCatmullRom(u.z,d.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(da.initCatmullRom(u.x,d.x,f.x,h.x,this.tension),pa.initCatmullRom(u.y,d.y,f.y,h.y,this.tension),ma.initCatmullRom(u.z,d.z,f.z,h.z,this.tension));return n.set(da.calc(l),pa.calc(l),ma.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pl(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function tf(r,e){const t=1-r;return t*t*e}function nf(r,e){return 2*(1-r)*r*e}function sf(r,e){return r*r*e}function ms(r,e,t,n){return tf(r,e)+nf(r,t)+sf(r,n)}function rf(r,e){const t=1-r;return t*t*t*e}function af(r,e){const t=1-r;return 3*t*t*r*e}function of(r,e){return 3*(1-r)*r*r*e}function lf(r,e){return r*r*r*e}function gs(r,e,t,n,i){return rf(r,e)+af(r,t)+of(r,n)+lf(r,i)}class kc extends An{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(gs(e,i.x,s.x,a.x,o.x),gs(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cf extends An{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(gs(e,i.x,s.x,a.x,o.x),gs(e,i.y,s.y,a.y,o.y),gs(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vc extends An{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hf extends An{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wc extends An{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ms(e,i.x,s.x,a.x),ms(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xc extends An{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ms(e,i.x,s.x,a.x),ms(e,i.y,s.y,a.y),ms(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],u=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Pl(o,l.x,u.x,h.x,d.x),Pl(o,l.y,u.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new oe().fromArray(i))}return this}}var Ar=Object.freeze({__proto__:null,ArcCurve:ef,CatmullRomCurve3:Zn,CubicBezierCurve:kc,CubicBezierCurve3:cf,EllipseCurve:Ao,LineCurve:Vc,LineCurve3:hf,QuadraticBezierCurve:Wc,QuadraticBezierCurve3:Xc,SplineCurve:qc});class uf extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ar[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){const h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ar[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ll extends uf{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vc(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Wc(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new kc(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){const u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){const u=new Ao(e,t,n,i,s,a,o,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xs extends Ll{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Ll().fromJSON(i))}return this}}function ff(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Yc(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,u;if(n&&(s=xf(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,d=l;for(let f=t;f<i;f+=t){const c=r[f],p=r[f+1];c<o&&(o=c),p<l&&(l=p),c>h&&(h=c),p>d&&(d=p)}u=Math.max(h-o,d-l),u=u!==0?32767/u:0}return Ts(s,a,t,o,l,u,0),a}function Yc(r,e,t,n,i){let s;if(i===Cf(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Il(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Il(a/n|0,r[a],r[a+1],s);return s&&Yi(s,s.next)&&(ws(s),s=s.next),s}function pi(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Yi(t,t.next)||Et(t.prev,t,t.next)===0)){if(ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ts(r,e,t,n,i,s,a){if(!r)return;!a&&s&&Mf(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,u=r.next;if(s?pf(r,n,i,s):df(r)){e.push(l.i,r.i,u.i),ws(r),r=u.next,o=u.next;continue}if(r=u,r===o){a?a===1?(r=mf(pi(r),e),Ts(r,e,t,n,i,s,2)):a===2&&gf(r,e,t,n,i,s):Ts(pi(r),e,t,n,i,s,1);break}}}function df(r){const e=r.prev,t=r,n=r.next;if(Et(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=Math.min(i,s,a),d=Math.min(o,l,u),f=Math.max(i,s,a),c=Math.max(o,l,u);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=c&&us(i,o,s,l,a,u,p.x,p.y)&&Et(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pf(r,e,t,n){const i=r.prev,s=r,a=r.next;if(Et(i,s,a)>=0)return!1;const o=i.x,l=s.x,u=a.x,h=i.y,d=s.y,f=a.y,c=Math.min(o,l,u),p=Math.min(h,d,f),g=Math.max(o,l,u),m=Math.max(h,d,f),x=ao(c,p,e,t,n),_=ao(g,m,e,t,n);let E=r.prevZ,T=r.nextZ;for(;E&&E.z>=x&&T&&T.z<=_;){if(E.x>=c&&E.x<=g&&E.y>=p&&E.y<=m&&E!==i&&E!==a&&us(o,h,l,d,u,f,E.x,E.y)&&Et(E.prev,E,E.next)>=0||(E=E.prevZ,T.x>=c&&T.x<=g&&T.y>=p&&T.y<=m&&T!==i&&T!==a&&us(o,h,l,d,u,f,T.x,T.y)&&Et(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;E&&E.z>=x;){if(E.x>=c&&E.x<=g&&E.y>=p&&E.y<=m&&E!==i&&E!==a&&us(o,h,l,d,u,f,E.x,E.y)&&Et(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;T&&T.z<=_;){if(T.x>=c&&T.x<=g&&T.y>=p&&T.y<=m&&T!==i&&T!==a&&us(o,h,l,d,u,f,T.x,T.y)&&Et(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function mf(r,e){let t=r;do{const n=t.prev,i=t.next.next;!Yi(n,i)&&Jc(n,t,t.next,i)&&Es(n,i)&&Es(i,n)&&(e.push(n.i,t.i,i.i),ws(t),ws(t.next),t=r=i),t=t.next}while(t!==r);return pi(t)}function gf(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wf(a,o)){let l=Kc(a,o);a=pi(a,a.next),l=pi(l,l.next),Ts(a,e,t,n,i,s,0),Ts(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function xf(r,e,t,n){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,u=Yc(r,o,l,n,!1);u===u.next&&(u.steiner=!0),i.push(Ef(u))}i.sort(vf);for(let s=0;s<i.length;s++)t=yf(i[s],t);return t}function vf(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function yf(r,e){const t=_f(r,e);if(!t)return e;const n=Kc(t,r);return pi(n,n.next),pi(t,t.next)}function _f(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,a;if(Yi(r,t))return t;do{if(Yi(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,u=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zc(i<u?n:s,i,l,u,i<u?s:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);Es(t,r)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Sf(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Sf(r,e){return Et(r.prev,r,e.prev)<0&&Et(e.next,r,r.next)<0}function Mf(r,e,t,n){let i=r;do i.z===0&&(i.z=ao(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Tf(i)}function Tf(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function ao(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Ef(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Zc(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function us(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Zc(r,e,t,n,i,s,a,o)}function wf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!bf(r,e)&&(Es(r,e)&&Es(e,r)&&Af(r,e)&&(Et(r.prev,r,e.prev)||Et(r,e.prev,e))||Yi(r,e)&&Et(r.prev,r,r.next)>0&&Et(e.prev,e,e.next)>0)}function Et(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Yi(r,e){return r.x===e.x&&r.y===e.y}function Jc(r,e,t,n){const i=sr(Et(r,e,t)),s=sr(Et(r,e,n)),a=sr(Et(t,n,r)),o=sr(Et(t,n,e));return!!(i!==s&&a!==o||i===0&&ir(r,t,e)||s===0&&ir(r,n,e)||a===0&&ir(t,r,n)||o===0&&ir(t,e,n))}function ir(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function sr(r){return r>0?1:r<0?-1:0}function bf(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Jc(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Es(r,e){return Et(r.prev,r,r.next)<0?Et(r,e,r.next)>=0&&Et(r,r.prev,e)>=0:Et(r,e,r.prev)<0||Et(r,r.next,e)<0}function Af(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Kc(r,e){const t=oo(r.i,r.x,r.y),n=oo(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Il(r,e,t,n){const i=oo(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ws(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function oo(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cf(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class Rf{static triangulate(e,t,n=2){return ff(e,t,n)}}class Fn{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Fn.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Dl(e),Nl(n,e);let a=e.length;t.forEach(Dl);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Nl(n,t[l]);const o=Rf.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Dl(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Nl(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Ro extends Ot{constructor(e=new xs([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];a(u)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(s,2)),this.computeVertexNormals();function a(o){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,c=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:c-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Pf;let E,T=!1,y,M,v,S;if(x){E=x.getSpacedPoints(h),T=!0,f=!1;const ne=x.isCatmullRomCurve3?x.closed:!1;y=x.computeFrenetFrames(h,ne),M=new F,v=new F,S=new F}f||(m=0,c=0,p=0,g=0);const b=o.extractPoints(u);let w=b.shape;const A=b.holes;if(!Fn.isClockWise(w)){w=w.reverse();for(let ne=0,de=A.length;ne<de;ne++){const fe=A[ne];Fn.isClockWise(fe)&&(A[ne]=fe.reverse())}}function D(ne){const fe=10000000000000001e-36;let Ae=ne[0];for(let ge=1;ge<=ne.length;ge++){const Ge=ge%ne.length,De=ne[Ge],Je=De.x-Ae.x,et=De.y-Ae.y,at=Je*Je+et*et,z=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Ae.x),Math.abs(Ae.y)),St=fe*z*z;if(at<=St){ne.splice(Ge,1),ge--;continue}Ae=De}}D(w),A.forEach(D);const L=A.length,N=w;for(let ne=0;ne<L;ne++){const de=A[ne];w=w.concat(de)}function H(ne,de,fe){return de||ht("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(de,fe)}const O=w.length;function k(ne,de,fe){let Ae,ge,Ge;const De=ne.x-de.x,Je=ne.y-de.y,et=fe.x-ne.x,at=fe.y-ne.y,z=De*De+Je*Je,St=De*at-Je*et;if(Math.abs(St)>Number.EPSILON){const Ze=Math.sqrt(z),ft=Math.sqrt(et*et+at*at),xe=de.x-Je/Ze,gt=de.y+De/Ze,Fe=fe.x-at/ft,Ve=fe.y+et/ft,I=((Fe-xe)*at-(Ve-gt)*et)/(De*at-Je*et);Ae=xe+De*I-ne.x,ge=gt+Je*I-ne.y;const C=Ae*Ae+ge*ge;if(C<=2)return new oe(Ae,ge);Ge=Math.sqrt(C/2)}else{let Ze=!1;De>Number.EPSILON?et>Number.EPSILON&&(Ze=!0):De<-Number.EPSILON?et<-Number.EPSILON&&(Ze=!0):Math.sign(Je)===Math.sign(at)&&(Ze=!0),Ze?(Ae=-Je,ge=De,Ge=Math.sqrt(z)):(Ae=De,ge=Je,Ge=Math.sqrt(z/2))}return new oe(Ae/Ge,ge/Ge)}const G=[];for(let ne=0,de=N.length,fe=de-1,Ae=ne+1;ne<de;ne++,fe++,Ae++)fe===de&&(fe=0),Ae===de&&(Ae=0),G[ne]=k(N[ne],N[fe],N[Ae]);const Y=[];let K,he=G.concat();for(let ne=0,de=L;ne<de;ne++){const fe=A[ne];K=[];for(let Ae=0,ge=fe.length,Ge=ge-1,De=Ae+1;Ae<ge;Ae++,Ge++,De++)Ge===ge&&(Ge=0),De===ge&&(De=0),K[Ae]=k(fe[Ae],fe[Ge],fe[De]);Y.push(K),he=he.concat(K)}let Te;if(m===0)Te=Fn.triangulateShape(N,A);else{const ne=[],de=[];for(let fe=0;fe<m;fe++){const Ae=fe/m,ge=c*Math.cos(Ae*Math.PI/2),Ge=p*Math.sin(Ae*Math.PI/2)+g;for(let De=0,Je=N.length;De<Je;De++){const et=H(N[De],G[De],Ge);Ue(et.x,et.y,-ge),Ae===0&&ne.push(et)}for(let De=0,Je=L;De<Je;De++){const et=A[De];K=Y[De];const at=[];for(let z=0,St=et.length;z<St;z++){const Ze=H(et[z],K[z],Ge);Ue(Ze.x,Ze.y,-ge),Ae===0&&at.push(Ze)}Ae===0&&de.push(at)}}Te=Fn.triangulateShape(ne,de)}const J=Te.length,ae=p+g;for(let ne=0;ne<O;ne++){const de=f?H(w[ne],he[ne],ae):w[ne];T?(v.copy(y.normals[0]).multiplyScalar(de.x),M.copy(y.binormals[0]).multiplyScalar(de.y),S.copy(E[0]).add(v).add(M),Ue(S.x,S.y,S.z)):Ue(de.x,de.y,0)}for(let ne=1;ne<=h;ne++)for(let de=0;de<O;de++){const fe=f?H(w[de],he[de],ae):w[de];T?(v.copy(y.normals[ne]).multiplyScalar(fe.x),M.copy(y.binormals[ne]).multiplyScalar(fe.y),S.copy(E[ne]).add(v).add(M),Ue(S.x,S.y,S.z)):Ue(fe.x,fe.y,d/h*ne)}for(let ne=m-1;ne>=0;ne--){const de=ne/m,fe=c*Math.cos(de*Math.PI/2),Ae=p*Math.sin(de*Math.PI/2)+g;for(let ge=0,Ge=N.length;ge<Ge;ge++){const De=H(N[ge],G[ge],Ae);Ue(De.x,De.y,d+fe)}for(let ge=0,Ge=A.length;ge<Ge;ge++){const De=A[ge];K=Y[ge];for(let Je=0,et=De.length;Je<et;Je++){const at=H(De[Je],K[Je],Ae);T?Ue(at.x,at.y+E[h-1].y,E[h-1].x+fe):Ue(at.x,at.y,d+fe)}}}se(),Ce();function se(){const ne=i.length/3;if(f){let de=0,fe=O*de;for(let Ae=0;Ae<J;Ae++){const ge=Te[Ae];it(ge[2]+fe,ge[1]+fe,ge[0]+fe)}de=h+m*2,fe=O*de;for(let Ae=0;Ae<J;Ae++){const ge=Te[Ae];it(ge[0]+fe,ge[1]+fe,ge[2]+fe)}}else{for(let de=0;de<J;de++){const fe=Te[de];it(fe[2],fe[1],fe[0])}for(let de=0;de<J;de++){const fe=Te[de];it(fe[0]+O*h,fe[1]+O*h,fe[2]+O*h)}}n.addGroup(ne,i.length/3-ne,0)}function Ce(){const ne=i.length/3;let de=0;le(N,de),de+=N.length;for(let fe=0,Ae=A.length;fe<Ae;fe++){const ge=A[fe];le(ge,de),de+=ge.length}n.addGroup(ne,i.length/3-ne,1)}function le(ne,de){let fe=ne.length;for(;--fe>=0;){const Ae=fe;let ge=fe-1;ge<0&&(ge=ne.length-1);for(let Ge=0,De=h+m*2;Ge<De;Ge++){const Je=O*Ge,et=O*(Ge+1),at=de+Ae+Je,z=de+ge+Je,St=de+ge+et,Ze=de+Ae+et;Ie(at,z,St,Ze)}}}function Ue(ne,de,fe){l.push(ne),l.push(de),l.push(fe)}function it(ne,de,fe){Be(ne),Be(de),Be(fe);const Ae=i.length/3,ge=_.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);je(ge[0]),je(ge[1]),je(ge[2])}function Ie(ne,de,fe,Ae){Be(ne),Be(de),Be(Ae),Be(de),Be(fe),Be(Ae);const ge=i.length/3,Ge=_.generateSideWallUV(n,i,ge-6,ge-3,ge-2,ge-1);je(Ge[0]),je(Ge[1]),je(Ge[3]),je(Ge[1]),je(Ge[2]),je(Ge[3])}function Be(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function je(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Lf(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ar[i.type]().fromJSON(i)),new Ro(n,e.options)}}const Pf={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[i*3],h=e[i*3+1];return[new oe(s,a),new oe(o,l),new oe(u,h)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[i*3],c=e[i*3+1],p=e[i*3+2],g=e[s*3],m=e[s*3+1],x=e[s*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new oe(a,1-l),new oe(u,1-d),new oe(f,1-p),new oe(g,1-x)]:[new oe(o,1-l),new oe(h,1-d),new oe(c,1-p),new oe(m,1-x)]}};function Lf(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class bs extends Nr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bs(e.radius,e.detail)}}class Po extends Nr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Po(e.radius,e.detail)}}class ei extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),u=o+1,h=l+1,d=e/o,f=t/l,c=[],p=[],g=[],m=[];for(let x=0;x<h;x++){const _=x*f-a;for(let E=0;E<u;E++){const T=E*d-s;p.push(T,-_,0),g.push(0,0,1),m.push(E/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){const E=_+u*x,T=_+u*(x+1),y=_+1+u*(x+1),M=_+1+u*x;c.push(E,T,M),c.push(T,y,M)}this.setIndex(c),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lo extends Ot{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],u=[],h=[];let d=e;const f=(t-e)/i,c=new F,p=new oe;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const x=s+m/n*a;c.x=d*Math.cos(x),c.y=d*Math.sin(x),l.push(c.x,c.y,c.z),u.push(0,0,1),p.x=(c.x/t+1)/2,p.y=(c.y/t+1)/2,h.push(p.x,p.y)}d+=f}for(let g=0;g<i;g++){const m=g*(n+1);for(let x=0;x<n;x++){const _=x+m,E=_,T=_+n+1,y=_+n+2,M=_+1;o.push(E,T,M),o.push(T,y,M)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Cr extends Ot{constructor(e=new xs([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let h=0;h<e.length;h++)u(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(i,3)),this.setAttribute("normal",new lt(s,3)),this.setAttribute("uv",new lt(a,2));function u(h){const d=i.length/3,f=h.extractPoints(t);let c=f.shape;const p=f.holes;Fn.isClockWise(c)===!1&&(c=c.reverse());for(let m=0,x=p.length;m<x;m++){const _=p[m];Fn.isClockWise(_)===!0&&(p[m]=_.reverse())}const g=Fn.triangulateShape(c,p);for(let m=0,x=p.length;m<x;m++){const _=p[m];c=c.concat(_)}for(let m=0,x=c.length;m<x;m++){const _=c[m];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,x=g.length;m<x;m++){const _=g[m],E=_[0]+d,T=_[1]+d,y=_[2]+d;n.push(E,T,y),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return If(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const a=t[e.shapes[i]];n.push(a)}return new Cr(n,e.curveSegments)}}function If(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class cn extends Ot{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let u=0;const h=[],d=new F,f=new F,c=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){const _=[],E=x/n,T=a+E*o,y=e*Math.cos(T),M=Math.sqrt(e*e-y*y);let v=0;x===0&&a===0?v=.5/t:x===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const b=S/t,w=i+b*s;d.x=-M*Math.cos(w),d.y=y,d.z=M*Math.sin(w),p.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(b+v,1-E),_.push(u++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){const E=h[x][_+1],T=h[x][_],y=h[x+1][_],M=h[x+1][_+1];(x!==0||a>0)&&c.push(E,T,M),(x!==n-1||l<Math.PI)&&c.push(T,y,M)}this.setIndex(c),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ct extends Ot{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],u=[],h=[],d=[],f=new F,c=new F,p=new F;for(let g=0;g<=n;g++){const m=a+g/n*o;for(let x=0;x<=i;x++){const _=x/i*s;c.x=(e+t*Math.cos(m))*Math.cos(_),c.y=(e+t*Math.cos(m))*Math.sin(_),c.z=t*Math.sin(m),u.push(c.x,c.y,c.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(c,f).normalize(),h.push(p.x,p.y,p.z),d.push(x/i),d.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){const x=(i+1)*g+m-1,_=(i+1)*(g-1)+m-1,E=(i+1)*(g-1)+m,T=(i+1)*g+m;l.push(x,_,T),l.push(_,E,T)}this.setIndex(l),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Nn extends Ot{constructor(e=new Xc(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,u=new oe;let h=new F;const d=[],f=[],c=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(c,2));function g(){for(let E=0;E<t;E++)m(E);m(s===!1?t:0),_(),x()}function m(E){h=e.getPointAt(E/t,h);const T=a.normals[E],y=a.binormals[E];for(let M=0;M<=i;M++){const v=M/i*Math.PI*2,S=Math.sin(v),b=-Math.cos(v);l.x=b*T.x+S*y.x,l.y=b*T.y+S*y.y,l.z=b*T.z+S*y.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let E=1;E<=t;E++)for(let T=1;T<=i;T++){const y=(i+1)*(E-1)+(T-1),M=(i+1)*E+(T-1),v=(i+1)*E+T,S=(i+1)*(E-1)+T;p.push(y,M,S),p.push(M,v,S)}}function _(){for(let E=0;E<=t;E++)for(let T=0;T<=i;T++)u.x=E/t,u.y=T/i,c.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nn(new Ar[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Zi(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(Ul(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ul(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Jt(r){const e={};for(let t=0;t<r.length;t++){const n=Zi(r[t]);for(const i in n)e[i]=n[i]}return e}function Ul(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Df(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function $c(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Nf={clone:Zi,merge:Jt};var Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Of extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class He extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sr,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ga extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bf extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sr,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zf extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hf extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Io extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Qc extends Io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const xa=new mt,Fl=new F,Ol=new F;class jc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Fl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fl),Ol.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ol),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xa,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rr=new F,ar=new Ki,vn=new F;class eh extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rr,ar,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rr,ar,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qn=new F,Bl=new oe,zl=new oe;class an extends eh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,Bl,zl),t.subVectors(zl,Bl)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/u,i*=a.width/l,n*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Gf extends jc{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}}class $n extends Io{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class th extends eh{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kf extends jc{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nh extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new kf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ui=-90,Fi=1;class lo extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(Ui,Fi,e,t);i.layers=this.layers,this.add(i);const s=new an(Ui,Fi,e,t);s.layers=this.layers,this.add(s);const a=new an(Ui,Fi,e,t);a.layers=this.layers,this.add(a);const o=new an(Ui,Fi,e,t);o.layers=this.layers,this.add(o);const l=new an(Ui,Fi,e,t);l.layers=this.layers,this.add(l);const u=new an(Ui,Fi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,c),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Vf extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Hl(r,e,t,n){const i=Wf(n);switch(t){case Mc:return r*e;case yo:return r*e/i.components*i.byteLength;case _o:return r*e/i.components*i.byteLength;case fi:return r*e*2/i.components*i.byteLength;case So:return r*e*2/i.components*i.byteLength;case Tc:return r*e*3/i.components*i.byteLength;case Tn:return r*e*4/i.components*i.byteLength;case Mo:return r*e*4/i.components*i.byteLength;case dr:case pr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Pa:case Ia:return Math.max(r,16)*Math.max(e,8)/4;case Ra:case La:return Math.max(r,8)*Math.max(e,8)/2;case Da:case Na:case Fa:case Oa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ua:case yr:case Ba:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ja:case eo:case to:return Math.ceil(r/4)*Math.ceil(e/4)*16;case no:case io:return Math.ceil(r/4)*Math.ceil(e/4)*8;case _r:case so:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wf(r){switch(r){case on:case vc:return{byteLength:1,components:1};case _s:case yc:case bn:return{byteLength:2,components:1};case xo:case vo:return{byteLength:2,components:4};case wn:case go:case mn:return{byteLength:4,components:1};case _c:case Sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:po}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=po);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ih(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Xf(r){const e=new WeakMap;function t(o,l){const u=o.array,h=o.usage,d=u.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,u,h),o.onUploadCallback();let c;if(u instanceof Float32Array)c=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)c=r.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?c=r.HALF_FLOAT:c=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)c=r.SHORT;else if(u instanceof Uint32Array)c=r.UNSIGNED_INT;else if(u instanceof Int32Array)c=r.INT;else if(u instanceof Int8Array)c=r.BYTE;else if(u instanceof Uint8Array)c=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)c=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:c,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,u){const h=l.array,d=l.updateRanges;if(r.bindBuffer(u,o),d.length===0)r.bufferSubData(u,0,h);else{d.sort((c,p)=>c.start-p.start);let f=0;for(let c=1;c<d.length;c++){const p=d[f],g=d[c];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,d[f]=g)}d.length=f+1;for(let c=0,p=d.length;c<p;c++){const g=d[c];r.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:a}}var qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ed=`#ifdef USE_BATCHING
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
#endif`,td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rd=`#ifdef USE_IRIDESCENCE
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
#endif`,ad=`#ifdef USE_BUMPMAP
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,md=`#define PI 3.141592653589793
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
} // validated`,gd=`vec3 transformedNormal = objectNormal;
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
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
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
#endif`,Vd=`uniform sampler2D dfgLUT;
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
}`,Wd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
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
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform float backgroundBlurriness;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,fm=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,vm=`#define TOON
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
}`,ym=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,Mm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:qf,alphahash_pars_fragment:Yf,alphamap_fragment:Zf,alphamap_pars_fragment:Jf,alphatest_fragment:Kf,alphatest_pars_fragment:$f,aomap_fragment:Qf,aomap_pars_fragment:jf,batching_pars_vertex:ed,batching_vertex:td,begin_vertex:nd,beginnormal_vertex:id,bsdfs:sd,iridescence_fragment:rd,bumpmap_pars_fragment:ad,clipping_planes_fragment:od,clipping_planes_pars_fragment:ld,clipping_planes_pars_vertex:cd,clipping_planes_vertex:hd,color_fragment:ud,color_pars_fragment:fd,color_pars_vertex:dd,color_vertex:pd,common:md,defaultnormal_vertex:gd,displacementmap_pars_vertex:xd,displacementmap_vertex:vd,emissivemap_fragment:yd,emissivemap_pars_fragment:_d,colorspace_fragment:Sd,colorspace_pars_fragment:Md,envmap_fragment:Td,envmap_common_pars_fragment:Ed,envmap_pars_fragment:wd,envmap_pars_vertex:bd,envmap_physical_pars_fragment:Od,envmap_vertex:Ad,fog_vertex:Cd,fog_pars_vertex:Rd,fog_fragment:Pd,fog_pars_fragment:Ld,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Dd,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Ud,lights_pars_begin:Fd,lights_toon_fragment:Bd,lights_toon_pars_fragment:zd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Gd,lights_physical_fragment:kd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:qd,lightprobes_pars_fragment:Yd,logdepthbuf_fragment:Zd,logdepthbuf_pars_fragment:Jd,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:$d,map_fragment:Qd,map_pars_fragment:jd,map_particle_fragment:ep,map_particle_pars_fragment:tp,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:ap,morphtarget_pars_vertex:op,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:hp,normal_pars_fragment:up,normal_pars_vertex:fp,normal_vertex:dp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:xp,iridescence_pars_fragment:vp,opaque_fragment:yp,packing:_p,premultiplied_alpha_fragment:Sp,project_vertex:Mp,dithering_fragment:Tp,dithering_pars_fragment:Ep,roughnessmap_fragment:wp,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Cp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Pp,skinbase_vertex:Lp,skinning_pars_vertex:Ip,skinning_vertex:Dp,skinnormal_vertex:Np,specularmap_fragment:Up,specularmap_pars_fragment:Fp,tonemapping_fragment:Op,tonemapping_pars_fragment:Bp,transmission_fragment:zp,transmission_pars_fragment:Hp,uv_pars_fragment:Gp,uv_pars_vertex:kp,uv_vertex:Vp,worldpos_vertex:Wp,background_vert:Xp,background_frag:qp,backgroundCube_vert:Yp,backgroundCube_frag:Zp,cube_vert:Jp,cube_frag:Kp,depth_vert:$p,depth_frag:Qp,distance_vert:jp,distance_frag:em,equirect_vert:tm,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:am,meshlambert_vert:om,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:fm,meshphong_vert:dm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:xm,meshtoon_frag:vm,points_vert:ym,points_frag:_m,shadow_vert:Sm,shadow_frag:Mm,sprite_vert:Tm,sprite_frag:Em},we={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Mn={basic:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Jt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Jt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Jt([we.points,we.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Jt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Jt([we.common,we.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Jt([we.sprite,we.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Jt([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Jt([we.lights,we.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Mn.physical={uniforms:Jt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const or={r:0,b:0,g:0},wm=new mt,sh=new qe;sh.set(-1,0,0,0,1,0,0,0,1);function bm(r,e,t,n,i,s){const a=new Xe(0);let o=i===!0?0:1,l,u,h=null,d=0,f=null;function c(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){const T=_.backgroundBlurriness>0;E=e.get(E,T)}return E}function p(_){let E=!1;const T=c(_);T===null?m(a,o):T&&T.isColor&&(m(T,1),E=!0);const y=r.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,E){const T=c(E);T&&T.isCubeTexture?(u===void 0&&(u=new ie(new _t(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Zi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=T,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(E.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(sh),u.material.toneMapped=ot.getTransfer(T.colorSpace)!==pt,(h!==T||d!==T.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=r.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ie(new ei(2,2),new mi({name:"BackgroundMaterial",uniforms:Zi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ot.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,f=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,E){_.getRGB(or,$c(r)),t.buffers.color.setClear(or.r,or.g,or.b,E,s)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:g,dispose:x}}function Am(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(A,R,D,L,N){let H=!1;const O=d(A,L,D,R);s!==O&&(s=O,u(s.object)),H=c(A,L,D,N),H&&p(A,L,D,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,T(A,R,D,L),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return r.createVertexArray()}function u(A){return r.bindVertexArray(A)}function h(A){return r.deleteVertexArray(A)}function d(A,R,D,L){const N=L.wireframe===!0;let H=n[R.id];H===void 0&&(H={},n[R.id]=H);const O=A.isInstancedMesh===!0?A.id:0;let k=H[O];k===void 0&&(k={},H[O]=k);let G=k[D.id];G===void 0&&(G={},k[D.id]=G);let Y=G[N];return Y===void 0&&(Y=f(l()),G[N]=Y),Y}function f(A){const R=[],D=[],L=[];for(let N=0;N<t;N++)R[N]=0,D[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:L,object:A,attributes:{},index:null}}function c(A,R,D,L){const N=s.attributes,H=R.attributes;let O=0;const k=D.getAttributes();for(const G in k)if(k[G].location>=0){const K=N[G];let he=H[G];if(he===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(he=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(he=A.instanceColor)),K===void 0||K.attribute!==he||he&&K.data!==he.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function p(A,R,D,L){const N={},H=R.attributes;let O=0;const k=D.getAttributes();for(const G in k)if(k[G].location>=0){let K=H[G];K===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(K=A.instanceColor));const he={};he.attribute=K,K&&K.data&&(he.data=K.data),N[G]=he,O++}s.attributes=N,s.attributesNum=O,s.index=L}function g(){const A=s.newAttributes;for(let R=0,D=A.length;R<D;R++)A[R]=0}function m(A){x(A,0)}function x(A,R){const D=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;D[A]=1,L[A]===0&&(r.enableVertexAttribArray(A),L[A]=1),N[A]!==R&&(r.vertexAttribDivisor(A,R),N[A]=R)}function _(){const A=s.newAttributes,R=s.enabledAttributes;for(let D=0,L=R.length;D<L;D++)R[D]!==A[D]&&(r.disableVertexAttribArray(D),R[D]=0)}function E(A,R,D,L,N,H,O){O===!0?r.vertexAttribIPointer(A,R,D,N,H):r.vertexAttribPointer(A,R,D,L,N,H)}function T(A,R,D,L){g();const N=L.attributes,H=D.getAttributes(),O=R.defaultAttributeValues;for(const k in H){const G=H[k];if(G.location>=0){let Y=N[k];if(Y===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){const K=Y.normalized,he=Y.itemSize,Te=e.get(Y);if(Te===void 0)continue;const J=Te.buffer,ae=Te.type,se=Te.bytesPerElement,Ce=ae===r.INT||ae===r.UNSIGNED_INT||Y.gpuType===go;if(Y.isInterleavedBufferAttribute){const le=Y.data,Ue=le.isInterleavedBuffer===!0?le.stride:le.itemSize,it=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ie=0;Ie<G.locationSize;Ie++)x(G.location+Ie,le.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)m(G.location+Ie);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Ie=0;Ie<G.locationSize;Ie++)E(G.location+Ie,he/G.locationSize,ae,K,Ue*se,(it+he/G.locationSize*Ie)*se,Ce)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)x(G.location+le,Y.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<G.locationSize;le++)m(G.location+le);r.bindBuffer(r.ARRAY_BUFFER,J);for(let le=0;le<G.locationSize;le++)E(G.location+le,he/G.locationSize,ae,K,he*se,he/G.locationSize*le*se,Ce)}}else if(O!==void 0){const K=O[k];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(G.location,K);break;case 3:r.vertexAttrib3fv(G.location,K);break;case 4:r.vertexAttrib4fv(G.location,K);break;default:r.vertexAttrib1fv(G.location,K)}}}}_()}function y(){b();for(const A in n){const R=n[A];for(const D in R){const L=R[D];for(const N in L){const H=L[N];for(const O in H)h(H[O].object),delete H[O];delete L[N]}}delete n[A]}}function M(A){if(n[A.id]===void 0)return;const R=n[A.id];for(const D in R){const L=R[D];for(const N in L){const H=L[N];for(const O in H)h(H[O].object),delete H[O];delete L[N]}}delete n[A.id]}function v(A){for(const R in n){const D=n[R];for(const L in D){const N=D[L];if(N[A.id]===void 0)continue;const H=N[A.id];for(const O in H)h(H[O].object),delete H[O];delete N[A.id]}}}function S(A){for(const R in n){const D=n[R],L=A.isInstancedMesh===!0?A.id:0,N=D[L];if(N!==void 0){for(const H in N){const O=N[H];for(const k in O)h(O[k].object),delete O[k];delete N[H]}delete D[L],Object.keys(D).length===0&&delete n[R]}}}function b(){w(),a=!0,s!==i&&(s=i,u(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:b,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Cm(r,e,t){let n;function i(l){n=l}function s(l,u){r.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(r.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let c=0;c<h;c++)f+=u[c];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Rm(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Tn&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==on&&v!==mn&&!S&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const h=l(u);h!==u&&(We("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const c=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),T=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:c,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:T,maxSamples:y,samples:M}}function Pm(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Jn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const c=d.length!==0||f||n!==0||i;return i=f,n=d.length,c},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,c){const p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,x=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?h(null):u();else{const _=s?0:n,E=_*4;let T=x.clippingState||null;l.value=T,T=h(p,f,E,c);for(let y=0;y!==E;++y)T[y]=t[y];x.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,c,p){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,p!==!0||m===null){const x=c+g*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,T=c;E!==g;++E,T+=4)a.copy(d[E]).applyMatrix4(_,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}class Do extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new zc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _t(5,5,5),s=new mi({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Hi});s.uniforms.tEquirect.value=t;const a=new ie(i,s),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=jt),new lo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const Gl=256,Lm=3,Im=20,rh=256,ah=16,Dm=3,Nm=new F,Um=new Xe;class Ji{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lo(1,10,null),this._boxMesh=new ie(new _t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=Nm}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,c=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Um));const m=new lo(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=c,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gl,Au(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===ys?this._setSize(e.image.length===0?Gl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=kl(e,!1,!1),n=Math.log2(e)-Lm;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wi||e.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fm(),this._integrationMaterial=Om());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ah);for(let a=0;a<=n;a++){const o=Ji.lodToRoughness(a,n);if(a>n-Dm)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(rh*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bm());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function kl(r,e,t){return new Do(r,{minFilter:Qn,generateMipmaps:e,type:bn,colorSpace:Mr,depthBuffer:t})}function Cs(r,e,t){return new mi({name:r,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:$t,blending:Hi,depthTest:!1,depthWrite:!1})}function Fm(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rh}u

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
	`)}function Om(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ah}},`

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
	`)}function Bm(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Im}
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
	`)}function Vl(){return Cs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wl(){return Cs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zm(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,c=!1){return f==null?null:c?a(f):s(f)}function s(f){if(f&&f.isTexture){const c=f.mapping;if(c===Hr||c===Gr)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const g=new Do(p.height);return g.fromEquirectangularTexture(r,f),e.set(f,g),f.addEventListener("dispose",u),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const c=f.mapping,p=c===Hr||c===Gr,g=c===Wi||c===ys;if(p||g){let m=t.get(f);const x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ji(r)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const _=f.image;return p&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new Ji(r)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,c){return c===Hr?f.mapping=Wi:c===Gr&&(f.mapping=ys),f}function l(f){let c=0;const p=6;for(let g=0;g<p;g++)f[g]!==void 0&&c++;return c===p}function u(f){const c=f.target;c.removeEventListener("dispose",u);const p=e.get(c);p!==void 0&&(e.delete(c),p.dispose())}function h(f){const c=f.target;c.removeEventListener("dispose",h);const p=t.get(c);p!==void 0&&(t.delete(c),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Hm(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Gi("WebGLRenderer: "+n+" extension not supported."),i}}}function Gm(r,e,t,n){const i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const g=s.get(p);g&&(e.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function u(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(p){const g=p.attributes;for(const m in g)e.update(g[m],r.ARRAY_BUFFER)}function d(p){const g=p.index,m=p.attributes.position;let x=0;if(m===void 0)return;const _=g!==null?g.array.length:m.array.length/3-1,E=m.count>=65535?Uc:Nc,T=new E(Math.ceil(_/3)*6,1),y=T.array;if(g!==null){const v=g.array;x=g.version;for(let S=0,b=0;S<_;S+=3){const w=v[S+0],A=v[S+1],R=v[S+2];y[b++]=w,y[b++]=A,y[b++]=A,y[b++]=R,y[b++]=R,y[b++]=w}}else{x=m.version;for(let v=0,S=0;v<_;v+=3){const b=v+0,w=v+1,A=v+2;y[S++]=b,y[S++]=w,y[S++]=w,y[S++]=A,y[S++]=A,y[S++]=b}}T.version=x;const M=s.get(p);M&&e.remove(M),s.set(p,T)}function f(p){const g=s.get(p);if(g){const m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return s.get(p)}function c(){for(const p in i){const g=i[p].deref();g!==void 0&&l(g)}}return{get:u,update:h,getWireframeAttribute:f,dispose:c}}function km(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function u(d,f,c){c!==0&&(r.drawElementsInstanced(n,f,s,d*a,c),t.update(f,n,c))}function h(d,f,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,c);let g=0;for(let m=0;m<c;m++)g+=f[m];t.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function Vm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Wm(r,e,t){const n=new WeakMap,i=new Tt;function s(a,o,l){const u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let b=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const c=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let E=0;c===!0&&(E=1),p===!0&&(E=2),g===!0&&(E=3);let T=o.attributes.position.count*E,y=1;T>e.maxTextureSize&&(y=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const M=new Float32Array(T*y*4*d),v=new Lc(M,T,y,d);v.type=mn,v.needsUpdate=!0;const S=E*4;for(let w=0;w<d;w++){const A=m[w],R=x[w],D=_[w],L=T*y*4*w;for(let N=0;N<A.count;N++){const H=N*S;c===!0&&(i.fromBufferAttribute(A,N),M[L+H+0]=i.x,M[L+H+1]=i.y,M[L+H+2]=i.z,M[L+H+3]=0),p===!0&&(i.fromBufferAttribute(R,N),M[L+H+4]=i.x,M[L+H+5]=i.y,M[L+H+6]=i.z,M[L+H+7]=0),g===!0&&(i.fromBufferAttribute(D,N),M[L+H+8]=i.x,M[L+H+9]=i.y,M[L+H+10]=i.z,M[L+H+11]=D.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new oe(T,y)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let c=0;for(let g=0;g<u.length;g++)c+=u[g];const p=o.morphTargetsRelative?1:1-c;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",u)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Xm(r,e,t,n,i){let s=new WeakMap;function a(u){const h=i.render.frame,d=u.geometry,f=e.get(u,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==h&&(t.update(u.instanceMatrix,r.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,r.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const c=u.skeleton;s.get(c)!==h&&(c.update(),s.set(c,h))}return f}function o(){s=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const qm={[uc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[dc]:"CINEON_TONE_MAPPING",[Lr]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[pc]:"CUSTOM_TONE_MAPPING"};function Ym(r,e,t,n,i,s){const a=new En(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const h=new Ot;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));const d=new Of({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ie(h,d),c=new th(-1,1,1,-1,0,1);let p=null,g=null,m=!1,x,_=null,E=[],T=!1;this.setSize=function(y,M){a.setSize(y,M),o!==null&&o.setSize(y,M),l!==null&&l.setSize(y,M);for(let v=0;v<E.length;v++){const S=E[v];S.setSize&&S.setSize(y,M)}},this.setEffects=function(y){E=y,T=E.length>0&&E[0].isRenderPass===!0;const M=a.width,v=a.height;E.length>0&&o===null&&(o=new En(M,v,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new En(M,v,{type:bn,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&E.some(b=>b.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&u===null&&(u=new qi(M,v),s===!0&&(u.format=jn,u.type=Xi)),a.dispose(),a.depthTexture=S?u:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let b=0;b<E.length;b++){const w=E[b];w.setSize&&w.setSize(M,v),S&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(u)}},this.begin=function(y,M){if(m||y.toneMapping===On&&E.length===0)return!1;if(_=M,M!==null){const v=M.width,S=M.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return T===!1&&y.setRenderTarget(a),x=y.toneMapping,y.toneMapping=On,!0},this.hasRenderPass=function(){return T},this.end=function(y,M){y.toneMapping=x,m=!0;let v=a,S=o;for(let b=0;b<E.length;b++){const w=E[b];w.enabled!==!1&&(w.render(y,S,v,M),w.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==y.outputColorSpace||g!==y.toneMapping){p=y.outputColorSpace,g=y.toneMapping,d.defines={},ot.getTransfer(p)===pt&&(d.defines.SRGB_TRANSFER="");const b=qm[g];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,y.setRenderTarget(_),y.render(f,c),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const oh=new Xt,lh=new qi(1,1),ch=new Hc(1),hh=new Lc,uh=new Du,fh=new zc,Xl=[],ql=[],Yl=new Float32Array(16),Zl=new Float32Array(9),Jl=new Float32Array(4);function $i(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Xl[i];if(s===void 0&&(s=new Float32Array(i),Xl[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Lt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ur(r,e){let t=ql[e];t===void 0&&(t=new Int32Array(e),ql[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Zm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Jm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function Km(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function $m(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function Qm(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Jl.set(n),r.uniformMatrix2fv(this.addr,!1,Jl),It(t,n)}}function jm(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Zl.set(n),r.uniformMatrix3fv(this.addr,!1,Zl),It(t,n)}}function e0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Yl.set(n),r.uniformMatrix4fv(this.addr,!1,Yl),It(t,n)}}function t0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function n0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function i0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function s0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function r0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function a0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function o0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function l0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function Fr(r){return r.version===0&&(r.compareFunction=bc,r.needsUpdate=!0),r}function c0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Fr(lh):s=oh,t.setTexture2D(e||s,i)}function h0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||uh,i)}function u0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Fr(ch):s=fh,t.setTextureCube(e||s,i)}function f0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hh,i)}function d0(r){switch(r){case 5126:return Zm;case 35664:return Jm;case 35665:return Km;case 35666:return $m;case 35674:return Qm;case 35675:return jm;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return a0;case 36295:return o0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return f0}}function p0(r,e){r.uniform1fv(this.addr,e)}function m0(r,e){const t=$i(e,this.size,2);r.uniform2fv(this.addr,t)}function g0(r,e){const t=$i(e,this.size,3);r.uniform3fv(this.addr,t)}function x0(r,e){const t=$i(e,this.size,4);r.uniform4fv(this.addr,t)}function v0(r,e){const t=$i(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function y0(r,e){const t=$i(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function _0(r,e){const t=$i(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function S0(r,e){r.uniform1iv(this.addr,e)}function M0(r,e){r.uniform2iv(this.addr,e)}function T0(r,e){r.uniform3iv(this.addr,e)}function E0(r,e){r.uniform4iv(this.addr,e)}function w0(r,e){r.uniform1uiv(this.addr,e)}function b0(r,e){r.uniform2uiv(this.addr,e)}function A0(r,e){r.uniform3uiv(this.addr,e)}function C0(r,e){r.uniform4uiv(this.addr,e)}function R0(r,e,t){const n=this.cache,i=e.length,s=Ur(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Fr(lh):a=oh;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function P0(r,e,t){const n=this.cache,i=e.length,s=Ur(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||uh,s[a])}function L0(r,e,t){const n=this.cache,i=e.length,s=Ur(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Fr(ch):a=fh;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function I0(r,e,t){const n=this.cache,i=e.length,s=Ur(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||hh,s[a])}function D0(r){switch(r){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return x0;case 35674:return v0;case 35675:return y0;case 35676:return _0;case 5124:case 35670:return S0;case 35667:case 35671:return M0;case 35668:case 35672:return T0;case 35669:case 35673:return E0;case 5125:return w0;case 36294:return b0;case 36295:return A0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return I0}}class N0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}}class U0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D0(t.type)}}class F0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function Kl(r,e){r.seq.push(e),r.map[e.id]=e}function O0(r,e,t){const n=r.name,i=n.length;for(va.lastIndex=0;;){const s=va.exec(n),a=va.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===i){Kl(t,u===void 0?new N0(o,r,e):new U0(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new F0(o),Kl(t,d)),t=d}}}class xr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);O0(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function $l(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const B0=37297;let z0=0;function H0(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ql=new qe;function G0(r){ot._getMatrix(Ql,ot.workingColorSpace,r);const e=`mat3( ${Ql.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case Tr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function jl(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+H0(r.getShaderSource(e),o)}else return s}function k0(r,e){const t=G0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const V0={[uc]:"Linear",[fc]:"Reinhard",[dc]:"Cineon",[Lr]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[pc]:"Custom"};function W0(r,e){const t=V0[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lr=new F;function X0(){ot.getLuminanceCoefficients(lr);const r=lr.x.toFixed(4),e=lr.y.toFixed(4),t=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function Y0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z0(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function fs(r){return r!==""}function ec(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(r){return r.replace(J0,K0)}function K0(r,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return co(t)}const $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(r){return r.replace($0,Q0)}function Q0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ic(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const j0={[fr]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function eg(r){return j0[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tg={[ys]:"ENVMAP_MODE_REFRACTION"};function ng(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":tg[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ig={[mo]:"ENVMAP_BLENDING_MULTIPLY",[uu]:"ENVMAP_BLENDING_MIX",[fu]:"ENVMAP_BLENDING_ADD"};function sg(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":ig[r.combine]||"ENVMAP_BLENDING_NONE"}function rg(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=eg(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ng(t),d=sg(t),f=q0(t),c=Y0(s),p=i.createProgram();let g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(fs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(fs).join(`
`),m.length>0&&(m+=`
`)):(g=[ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),m=[ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Qe.tonemapping_pars_fragment:"",t.toneMapping!==On?W0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,k0("linearToOutputTexel",t.outputColorSpace),X0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),a=co(a),a=ec(a,t),a=tc(a,t),o=co(o),o=ec(o,t),o=tc(o,t),a=nc(a),o=nc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=x+g+a,E=x+m+o,T=$l(i,i.VERTEX_SHADER,_),y=$l(i,i.FRAGMENT_SHADER,E);i.attachShader(p,T),i.attachShader(p,y),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(w){if(r.debug.checkShaderErrors){const A=i.getProgramInfoLog(p)||"",R=i.getShaderInfoLog(T)||"",D=i.getShaderInfoLog(y)||"",L=A.trim(),N=R.trim(),H=D.trim();let O=!0,k=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,T,y);else{const G=jl(i,T,"vertex"),Y=jl(i,y,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+G+`
`+Y)}else L!==""?We("WebGLProgram: Program Info Log:",L):(N===""||H==="")&&(k=!1);k&&(w.diagnostics={runnable:O,programLog:L,vertexShader:{log:N,prefix:g},fragmentShader:{log:H,prefix:m}})}i.deleteShader(T),i.deleteShader(y),v=new xr(i,p),S=Z0(i,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(p,B0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z0++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=y,this}let ag=0;class og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new lg(e),t.set(e,n)),n}}class lg{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}}function cg(r){return r===fi||r===yr||r===_r}function hg(r,e,t,n,i,s){const a=new Ic,o=new og,l=new Set,u=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,b,w,A,R){const D=w.fog,L=A.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||N,H),k=f[v.type];let G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,K=Y!==void 0?Y.length:0;let he=0;L.morphAttributes.position!==void 0&&(he=1),L.morphAttributes.normal!==void 0&&(he=2),L.morphAttributes.color!==void 0&&(he=3);let Te,J,ae,se;if(k){const Ee=Mn[k];Te=Ee.vertexShader,J=Ee.fragmentShader}else{Te=v.vertexShader,J=v.fragmentShader;const Ee=o.getVertexShaderStage(v),dt=o.getFragmentShaderStage(v);o.update(v,Ee,dt),ae=Ee.id,se=dt.id}const Ce=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),Ue=A.isInstancedMesh===!0,it=A.isBatchedMesh===!0,Ie=!!v.map,Be=!!v.matcap,je=!!O,ne=je&&O.isPMREMTexture===!0,de=!!v.aoMap,fe=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,ge=!!v.normalMap,Ge=!!v.displacementMap,De=!!v.emissiveMap,Je=!!v.metalnessMap,et=!!v.roughnessMap,at=v.anisotropy>0,z=v.clearcoat>0,St=v.diffuseRoughness>0,Ze=v.dispersion>0,ft=v.retroreflectivity>0,xe=v.iridescence>0,gt=v.sheen>0,Fe=v.transmission>0,Ve=at&&!!v.anisotropyMap,I=z&&!!v.clearcoatMap,C=z&&!!v.clearcoatNormalMap,W=z&&!!v.clearcoatRoughnessMap,re=St&&!!v.diffuseRoughnessMap,te=xe&&!!v.iridescenceMap,pe=xe&&!!v.iridescenceThicknessMap,Se=gt&&!!v.sheenColorMap,Q=gt&&!!v.sheenRoughnessMap,j=!!v.specularMap,ve=!!v.specularColorMap,U=!!v.specularIntensityMap,ee=Fe&&!!v.transmissionMap,$=Fe&&!!v.thicknessMap,ye=!!v.gradientMap,ue=!!v.alphaMap,me=v.alphaTest>0,Oe=!!v.alphaHash,$e=!!v.extensions;let ce=On;v.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ce=r.toneMapping);const ze=ne?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ke={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Te,fragmentShader:J,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:it,batchingColor:it&&A._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&A.instanceColor!==null,instancingMorph:Ue&&A.morphTexture!==null,outputColorSpace:Ce===null?r.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ie,matcap:Be,envMap:je,envMapMode:je&&O.mapping,envMapPMREM:ne,envMapMaxLod:ne?ze.length-1:null,envMapSize:ne?ze[0].width:null,aoMap:de,lightMap:fe,bumpMap:Ae,normalMap:ge,displacementMap:Ge,emissiveMap:De,normalMapObjectSpace:ge&&v.normalMapType===mu,normalMapTangentSpace:ge&&v.normalMapType===Sr,packedNormalMap:ge&&v.normalMapType===Sr&&cg(v.normalMap.format),metalnessMap:Je,roughnessMap:et,anisotropy:at,anisotropyMap:Ve,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:C,clearcoatRoughnessMap:W,diffuseRoughness:St,diffuseRoughnessMap:re,dispersion:Ze,retroreflection:ft,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:pe,sheen:gt,sheenColorMap:Se,sheenRoughnessMap:Q,specularMap:j,specularColorMap:ve,specularIntensityMap:U,transmission:Fe,transmissionMap:ee,thicknessMap:$,gradientMap:ye,opaque:v.transparent===!1&&v.blending===ds&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:me,alphaHash:Oe,combine:v.combine,mapUv:Ie&&c(v.map.channel),aoMapUv:de&&c(v.aoMap.channel),lightMapUv:fe&&c(v.lightMap.channel),bumpMapUv:Ae&&c(v.bumpMap.channel),normalMapUv:ge&&c(v.normalMap.channel),displacementMapUv:Ge&&c(v.displacementMap.channel),emissiveMapUv:De&&c(v.emissiveMap.channel),metalnessMapUv:Je&&c(v.metalnessMap.channel),roughnessMapUv:et&&c(v.roughnessMap.channel),anisotropyMapUv:Ve&&c(v.anisotropyMap.channel),clearcoatMapUv:I&&c(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&c(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&c(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&c(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&c(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&c(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&c(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&c(v.sheenRoughnessMap.channel),specularMapUv:j&&c(v.specularMap.channel),specularColorMapUv:ve&&c(v.specularColorMap.channel),specularIntensityMapUv:U&&c(v.specularIntensityMap.channel),transmissionMapUv:ee&&c(v.transmissionMap.channel),thicknessMapUv:$&&c(v.thicknessMap.channel),alphaMapUv:ue&&c(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ge||at),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(Ie||ue),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&ge===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&b.length>0,shadowMapType:r.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ie&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===pt,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===pt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ft,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$e&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&v.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function g(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const b in v.defines)S.push(b),S.push(v.defines[b]);return v.isRawShaderMaterial===!1&&(m(S,v),x(S,v),S.push(r.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function x(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const S=f[v.type];let b;if(S){const w=Mn[S];b=Nf.clone(w.uniforms)}else b=v.uniforms;return b}function E(v,S){let b=h.get(S);return b!==void 0?++b.usedTimes:(b=new rg(r,S,v,i),u.push(b),h.set(S,b)),b}function T(v){if(--v.usedTimes===0){const S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function y(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:y,programs:u,dispose:M}}function ug(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function fg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function sc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function rc(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let c=0;return f.isInstancedMesh&&(c+=2),f.isSkinnedMesh&&(c+=1),c}function o(f,c,p,g,m,x){let _=r[e];return _===void 0?(_={id:f.id,object:f,geometry:c,material:p,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:x},r[e]=_):(_.id=f.id,_.object=f,_.geometry=c,_.material=p,_.materialVariant=a(f),_.groupOrder=g,_.renderOrder=f.renderOrder,_.z=m,_.group=x),e++,_}function l(f,c,p,g,m,x,_){_.reversedDepth===!0&&(m=-m);const E=o(f,c,p,g,m,x);p.transmission>0?n.push(E):p.transparent===!0?i.push(E):t.push(E)}function u(f,c,p,g,m,x){const _=o(f,c,p,g,m,x);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function h(f,c){t.length>1&&t.sort(f||fg),n.length>1&&n.sort(c||sc),i.length>1&&i.sort(c||sc)}function d(){for(let f=e,c=r.length;f<c;f++){const p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:d,sort:h}}function dg(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new rc,r.set(n,[a])):i>=s.length?(a=new rc,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function pg(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Xe};break;case"SpotLight":t={position:new F,direction:new F,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new F,halfWidth:new F,halfHeight:new F};break}return r[e.id]=t,t}}}function mg(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let gg=0;function xg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function vg(r){const e=new pg,t=mg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new F);const i=new F,s=new mt,a=new mt;function o(u){let h=0,d=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let c=0,p=0,g=0,m=0,x=0,_=0,E=0,T=0,y=0,M=0,v=0,S=0,b=0,w=0;u.sort(xg);for(let R=0,D=u.length;R<D;R++){const L=u[R],N=L.color,H=L.intensity,O=L.distance;let k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===fi?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*H,d+=N.g*H,f+=N.b*H;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],H);w++}else if(L.isSunLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,K=t.get(L);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=k;const he=Y.getViewportCount();for(let Te=0;Te<he;Te++)n.sunShadowMatrix[g+Te]=Y.getMatrix(Te),n.sunShadowCascade[g+Te]=Y._cascadeData[Te];g+=he,p++}n.sun[c]=G,c++}else if(L.isDirectionalLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,K=t.get(L);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=L.shadow.matrix,y++}n.directional[m]=G,m++}else if(L.isSpotLight){const G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(N).multiplyScalar(H),G.distance=O,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[_]=G;const Y=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,Y.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[_]=Y.matrix,L.castShadow){const K=t.get(L);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=k,v++}_++}else if(L.isRectAreaLight){const G=e.get(L);G.color.copy(N).multiplyScalar(H),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=G,E++}else if(L.isPointLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const Y=L.shadow,K=t.get(L);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=L.shadow.matrix,M++}n.point[x]=G,x++}else if(L.isHemisphereLight){const G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(H),G.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[T]=G,T++}}E>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const A=n.hash;(A.sunLength!==c||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==_||A.rectAreaLength!==E||A.hemiLength!==T||A.numSunShadows!==p||A.numDirectionalShadows!==y||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==w)&&(n.sun.length=c,n.directional.length=m,n.spot.length=_,n.rectArea.length=E,n.point.length=x,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,A.sunLength=c,A.directionalLength=m,A.pointLength=x,A.spotLength=_,A.rectAreaLength=E,A.hemiLength=T,A.numSunShadows=p,A.numDirectionalShadows=y,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=w,n.version=gg++)}function l(u,h){let d=0,f=0,c=0,p=0,g=0,m=0;const x=h.matrixWorldInverse;for(let _=0,E=u.length;_<E;_++){const T=u[_];if(T.isSunLight){const y=n.sun[d];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(x),d++}else if(T.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),f++}else if(T.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),p++}else if(T.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),a.identity(),s.copy(T.matrixWorld),s.premultiply(x),a.extractRotation(s),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const y=n.point[c];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),c++}else if(T.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function ac(r){const e=new vg(r),t=[],n=[],i=[];function s(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function u(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function yg(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new ac(r),e.set(i,[o])):s>=a.length?(o=new ac(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`,Mg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Tg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],oc=new mt,ls=new F,ya=new F;function Eg(r,e,t){let n=new Ms;const i=new oe,s=new oe,a=new Tt,o=new zf,l=new Hf,u={},h=t.maxTextureSize,d={[ui]:$t,[$t]:ui,[Ft]:Ft},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:_g,fragmentShader:Sg}),c=f.clone();c.defines.HORIZONTAL_PASS=1;const p=new Ot;p.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ie(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let x=this.type;this.render=function(M,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===qh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);const b=r.getRenderTarget(),w=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),R=r.state;R.setBlending(Hi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=x!==this.type;D&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=M.length;L<N;L++){const H=M[L],O=H.shadow;if(O===void 0){We("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const k=O.getFrameExtents();i.multiply(k),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/k.x),i.x=s.x*k.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/k.y),i.y=s.y*k.y,O.mapSize.y=s.y));const G=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===hs){if(H.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new En(i.x,i.y,{format:fi,type:bn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new qi(i.x,i.y,mn),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=ti,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=zt,O.map.depthTexture.magFilter=zt}else H.isPointLight?(O.map=new Do(i.x),O.map.depthTexture=new Hc(i.x,wn)):(O.map=new En(i.x,i.y),O.map.depthTexture=new qi(i.x,i.y,wn)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=ti,this.type===fr?(O.map.depthTexture.compareFunction=G?wc:Ec,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=zt,O.map.depthTexture.magFilter=zt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);const Y=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,S);const K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let he=0;he<Y;he++){const Te=O.getCamera(he);if(H.isPointLight){const J=O.camera,ae=O.matrix,se=H.distance||J.far;se!==J.far&&(J.far=se,J.updateProjectionMatrix()),ls.setFromMatrixPosition(H.matrixWorld),J.position.copy(ls),ya.copy(J.position),ya.add(Mg[he]),J.up.copy(Tg[he]),J.lookAt(ya),J.updateMatrixWorld(),ae.makeTranslation(-ls.x,-ls.y,-ls.z),oc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(oc,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,he),r.clear();else{he===0&&(r.setRenderTarget(O.map),r.clear());const J=O.getViewport(he);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),R.viewport(a)}n=O.getFrustum(he),T(v,S,Te,H,K,this.type)}O.isPointLightShadow!==!0&&this.type===hs&&_(O,S),O.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(b,w,A)};function _(M,v){const S=e.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,c.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,c.needsUpdate=!0),M.mapPass===null?M.mapPass=new En(i.x,i.y,{format:fi,type:bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(v,null,S,f,g,null),c.uniforms.shadow_pass.value=M.mapPass.texture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(v,null,S,c,g,null)}function E(M,v,S,b){let w=null;const A=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)w=A;else if(w=S.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const R=w.uuid,D=v.uuid;let L=u[R];L===void 0&&(L={},u[R]=L);let N=L[D];N===void 0&&(N=w.clone(),L[D]=N,v.addEventListener("dispose",y)),w=N}if(w.visible=v.visible,w.wireframe=v.wireframe,b===hs?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:d[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const R=r.properties.get(w);R.light=S}return w}function T(M,v,S,b,w,A){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===hs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const L=e.update(M),N=M.material;if(Array.isArray(N)){const H=L.groups;for(let O=0,k=H.length;O<k;O++){const G=H[O],Y=N[G.materialIndex];if(Y&&Y.visible){const K=E(M,Y,b,A);M.onBeforeShadow(r,M,v,S,L,K,G),r.renderBufferDirect(S,null,L,K,M,G),M.onAfterShadow(r,M,v,S,L,K,G)}}}else if(N.visible){const H=E(M,N,b,A);M.onBeforeShadow(r,M,v,S,L,H,null),r.renderBufferDirect(S,null,L,H,M,null),M.onAfterShadow(r,M,v,S,L,H,null)}}const D=M.children;for(let L=0,N=D.length;L<N;L++)T(D[L],v,S,b,w,A)}function y(M){M.target.removeEventListener("dispose",y);for(const S in u){const b=u[S],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function wg(r,e){function t(){let U=!1;const ee=new Tt;let $=null;const ye=new Tt(0,0,0,0);return{setMask:function(ue){$!==ue&&!U&&(r.colorMask(ue,ue,ue,ue),$=ue)},setLocked:function(ue){U=ue},setClear:function(ue,me,Oe,$e,ce){ce===!0&&(ue*=$e,me*=$e,Oe*=$e),ee.set(ue,me,Oe,$e),ye.equals(ee)===!1&&(r.clearColor(ue,me,Oe,$e),ye.copy(ee))},reset:function(){U=!1,$=null,ye.set(-1,0,0,0)}}}function n(){let U=!1,ee=!1,$=null,ye=null,ue=null;return{setReversed:function(me){if(ee!==me){const Oe=e.get("EXT_clip_control");me?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ee=me;const $e=ue;ue=null,this.setClear($e)}},getReversed:function(){return ee},setTest:function(me){me?le(r.DEPTH_TEST):Ue(r.DEPTH_TEST)},setMask:function(me){$!==me&&!U&&(r.depthMask(me),$=me)},setFunc:function(me){if(ee&&(me=wu[me]),ye!==me){switch(me){case _a:r.depthFunc(r.NEVER);break;case Sa:r.depthFunc(r.ALWAYS);break;case Ma:r.depthFunc(r.LESS);break;case vs:r.depthFunc(r.LEQUAL);break;case Ta:r.depthFunc(r.EQUAL);break;case Ea:r.depthFunc(r.GEQUAL);break;case wa:r.depthFunc(r.GREATER);break;case ba:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ye=me}},setLocked:function(me){U=me},setClear:function(me){ue!==me&&(ue=me,ee&&(me=1-me),r.clearDepth(me))},reset:function(){U=!1,$=null,ye=null,ue=null,ee=!1}}}function i(){let U=!1,ee=null,$=null,ye=null,ue=null,me=null,Oe=null,$e=null,ce=null;return{setTest:function(ze){U||(ze?le(r.STENCIL_TEST):Ue(r.STENCIL_TEST))},setMask:function(ze){ee!==ze&&!U&&(r.stencilMask(ze),ee=ze)},setFunc:function(ze,Ke,Ee){($!==ze||ye!==Ke||ue!==Ee)&&(r.stencilFunc(ze,Ke,Ee),$=ze,ye=Ke,ue=Ee)},setOp:function(ze,Ke,Ee){(me!==ze||Oe!==Ke||$e!==Ee)&&(r.stencilOp(ze,Ke,Ee),me=ze,Oe=Ke,$e=Ee)},setLocked:function(ze){U=ze},setClear:function(ze){ce!==ze&&(r.clearStencil(ze),ce=ze)},reset:function(){U=!1,ee=null,$=null,ye=null,ue=null,me=null,Oe=null,$e=null,ce=null}}}const s=new t,a=new n,o=new i;let l={};const u=new WeakMap;let h={},d={},f={},c=new WeakMap,p=[],g=null,m=!1,x=null,_=null,E=null,T=null,y=null,M=null,v=null,S=new Xe(0,0,0),b=0,w=!1,A=null,R=null,D=null,L=null,N=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,k=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=k>=2);let Y=null,K={};const he=r.getParameter(r.SCISSOR_BOX),Te=r.getParameter(r.VIEWPORT),J=new Tt().fromArray(he),ae=new Tt().fromArray(Te);function se(U,ee,$,ye){const ue=new Uint8Array(4),me=r.createTexture();r.bindTexture(U,me),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Oe=0;Oe<$;Oe++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,ye,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(ee+Oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return me}const Ce={};Ce[r.TEXTURE_2D]=se(r.TEXTURE_2D,r.TEXTURE_2D,1),Ce[r.TEXTURE_CUBE_MAP]=se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[r.TEXTURE_2D_ARRAY]=se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ce[r.TEXTURE_3D]=se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(r.DEPTH_TEST),a.setFunc(vs),Ae(!1),ge(nl),le(r.CULL_FACE),de(Hi);function le(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Ue(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function it(U,ee){return f[U]!==ee?(r.bindFramebuffer(U,ee),f[U]=ee,U===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ee),U===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ie(U,ee){let $=p,ye=!1;if(U){$=c.get(ee),$===void 0&&($=[],c.set(ee,$));const ue=U.textures;if($.length!==ue.length||$[0]!==r.COLOR_ATTACHMENT0){for(let me=0,Oe=ue.length;me<Oe;me++)$[me]=r.COLOR_ATTACHMENT0+me;$.length=ue.length,ye=!0}}else $[0]!==r.BACK&&($[0]=r.BACK,ye=!0);ye&&r.drawBuffers($)}function Be(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const je={[zi]:r.FUNC_ADD,[Zh]:r.FUNC_SUBTRACT,[Jh]:r.FUNC_REVERSE_SUBTRACT};je[Kh]=r.MIN,je[$h]=r.MAX;const ne={[Qh]:r.ZERO,[jh]:r.ONE,[eu]:r.SRC_COLOR,[cc]:r.SRC_ALPHA,[au]:r.SRC_ALPHA_SATURATE,[su]:r.DST_COLOR,[nu]:r.DST_ALPHA,[tu]:r.ONE_MINUS_SRC_COLOR,[hc]:r.ONE_MINUS_SRC_ALPHA,[ru]:r.ONE_MINUS_DST_COLOR,[iu]:r.ONE_MINUS_DST_ALPHA,[ou]:r.CONSTANT_COLOR,[lu]:r.ONE_MINUS_CONSTANT_COLOR,[cu]:r.CONSTANT_ALPHA,[hu]:r.ONE_MINUS_CONSTANT_ALPHA};function de(U,ee,$,ye,ue,me,Oe,$e,ce,ze){if(U===Hi){m===!0&&(Ue(r.BLEND),m=!1);return}if(m===!1&&(le(r.BLEND),m=!0),U!==Yh){if(U!==x||ze!==w){if((_!==zi||y!==zi)&&(r.blendEquation(r.FUNC_ADD),_=zi,y=zi),ze)switch(U){case ds:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hi:r.blendFunc(r.ONE,r.ONE);break;case il:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ht("WebGLState: Invalid blending: ",U);break}else switch(U){case ds:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case il:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",U);break}E=null,T=null,M=null,v=null,S.set(0,0,0),b=0,x=U,w=ze}return}ue=ue||ee,me=me||$,Oe=Oe||ye,(ee!==_||ue!==y)&&(r.blendEquationSeparate(je[ee],je[ue]),_=ee,y=ue),($!==E||ye!==T||me!==M||Oe!==v)&&(r.blendFuncSeparate(ne[$],ne[ye],ne[me],ne[Oe]),E=$,T=ye,M=me,v=Oe),($e.equals(S)===!1||ce!==b)&&(r.blendColor($e.r,$e.g,$e.b,ce),S.copy($e),b=ce),x=U,w=!1}function fe(U,ee){U.side===Ft?Ue(r.CULL_FACE):le(r.CULL_FACE);let $=U.side===$t;ee&&($=!$),Ae($),U.blending===ds&&U.transparent===!1?de(Hi):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const ye=U.stencilWrite;o.setTest(ye),ye&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),De(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):Ue(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(U){A!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),A=U)}function ge(U){U!==Wh?(le(r.CULL_FACE),U!==R&&(U===nl?r.cullFace(r.BACK):U===Xh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ue(r.CULL_FACE),R=U}function Ge(U){U!==D&&(O&&r.lineWidth(U),D=U)}function De(U,ee,$){U?(le(r.POLYGON_OFFSET_FILL),(L!==ee||N!==$)&&(L=ee,N=$,a.getReversed()&&(ee=-ee,$=-$),r.polygonOffset(ee,$))):Ue(r.POLYGON_OFFSET_FILL)}function Je(U){U?le(r.SCISSOR_TEST):Ue(r.SCISSOR_TEST)}function et(U){U===void 0&&(U=r.TEXTURE0+H-1),Y!==U&&(r.activeTexture(U),Y=U)}function at(U,ee,$){$===void 0&&(Y===null?$=r.TEXTURE0+H-1:$=Y);let ye=K[$];ye===void 0&&(ye={type:void 0,texture:void 0},K[$]=ye),(ye.type!==U||ye.texture!==ee)&&(Y!==$&&(r.activeTexture($),Y=$),r.bindTexture(U,ee||Ce[U]),ye.type=U,ye.texture=ee)}function z(){const U=K[Y];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function St(){try{r.compressedTexImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Ze(){try{r.compressedTexImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function ft(){try{r.texSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function xe(){try{r.texSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function gt(){try{r.compressedTexSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Fe(){try{r.compressedTexSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function Ve(){try{r.texStorage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function I(){try{r.texStorage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function C(){try{r.texImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function W(){try{r.texImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function re(U){return d[U]!==void 0?d[U]:r.getParameter(U)}function te(U,ee){d[U]!==ee&&(r.pixelStorei(U,ee),d[U]=ee)}function pe(U){J.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function Se(U){ae.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),ae.copy(U))}function Q(U,ee){let $=u.get(ee);$===void 0&&($=new WeakMap,u.set(ee,$));let ye=$.get(U);ye===void 0&&(ye=r.getUniformBlockIndex(ee,U.name),r.uniformBlockBinding(ee,ye,ye),$.set(U,ye))}function j(U,ee,$){const ue=u.get(ee).get(U);l[ue]!==$&&(r.bindBufferBase(r.UNIFORM_BUFFER,ue,$),l[ue]=$)}function ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,K={},f={},l={},c=new WeakMap,p=[],g=null,m=!1,x=null,_=null,E=null,T=null,y=null,M=null,v=null,S=new Xe(0,0,0),b=0,w=!1,A=null,R=null,D=null,L=null,N=null,J.set(0,0,r.canvas.width,r.canvas.height),ae.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:Ue,bindFramebuffer:it,drawBuffers:Ie,useProgram:Be,setBlending:de,setMaterial:fe,setFlipSided:Ae,setCullFace:ge,setLineWidth:Ge,setPolygonOffset:De,setScissorTest:Je,activeTexture:et,bindTexture:at,unbindTexture:z,compressedTexImage2D:St,compressedTexImage3D:Ze,texImage2D:C,texImage3D:W,pixelStorei:te,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Ve,texStorage3D:I,texSubImage2D:ft,texSubImage3D:xe,compressedTexSubImage2D:gt,compressedTexSubImage3D:Fe,scissor:pe,viewport:Se,reset:ve}}function bg(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new oe,h=new WeakMap,d=new Set;let f;const c=new WeakMap,p=new Set,g=new FinalizationRegistry(I=>p.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,C){return m?new OffscreenCanvas(I,C):Er("canvas")}function _(I,C,W){let re=1;const te=Ve(I);if((te.width>W||te.height>W)&&(re=W/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pe=Math.floor(re*te.width),Se=Math.floor(re*te.height);f===void 0&&(f=x(pe,Se));const Q=C?x(pe,Se):f;return Q.width=pe,Q.height=Se,Q.getContext("2d").drawImage(I,0,0,pe,Se),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+pe+"x"+Se+")."),Q}else return"data"in I&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function E(I){return I.generateMipmaps}function T(I){r.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(I,C,W,re,te,pe=!1){if(I!==null){if(r[I]!==void 0)return r[I];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Se;re&&(Se=e.get("EXT_texture_norm16"),Se||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=C;if(C===r.RED&&(W===r.FLOAT&&(Q=r.R32F),W===r.HALF_FLOAT&&(Q=r.R16F),W===r.UNSIGNED_BYTE&&(Q=r.R8),W===r.UNSIGNED_SHORT&&Se&&(Q=Se.R16_EXT),W===r.SHORT&&Se&&(Q=Se.R16_SNORM_EXT)),C===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.R8UI),W===r.UNSIGNED_SHORT&&(Q=r.R16UI),W===r.UNSIGNED_INT&&(Q=r.R32UI),W===r.BYTE&&(Q=r.R8I),W===r.SHORT&&(Q=r.R16I),W===r.INT&&(Q=r.R32I)),C===r.RG&&(W===r.FLOAT&&(Q=r.RG32F),W===r.HALF_FLOAT&&(Q=r.RG16F),W===r.UNSIGNED_BYTE&&(Q=r.RG8),W===r.UNSIGNED_SHORT&&Se&&(Q=Se.RG16_EXT),W===r.SHORT&&Se&&(Q=Se.RG16_SNORM_EXT)),C===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RG8UI),W===r.UNSIGNED_SHORT&&(Q=r.RG16UI),W===r.UNSIGNED_INT&&(Q=r.RG32UI),W===r.BYTE&&(Q=r.RG8I),W===r.SHORT&&(Q=r.RG16I),W===r.INT&&(Q=r.RG32I)),C===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),W===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),W===r.UNSIGNED_INT&&(Q=r.RGB32UI),W===r.BYTE&&(Q=r.RGB8I),W===r.SHORT&&(Q=r.RGB16I),W===r.INT&&(Q=r.RGB32I)),C===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),W===r.UNSIGNED_INT&&(Q=r.RGBA32UI),W===r.BYTE&&(Q=r.RGBA8I),W===r.SHORT&&(Q=r.RGBA16I),W===r.INT&&(Q=r.RGBA32I)),C===r.RGB&&(W===r.UNSIGNED_SHORT&&Se&&(Q=Se.RGB16_EXT),W===r.SHORT&&Se&&(Q=Se.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),C===r.RGBA){const j=pe?Tr:ot.getTransfer(te);W===r.FLOAT&&(Q=r.RGBA32F),W===r.HALF_FLOAT&&(Q=r.RGBA16F),W===r.UNSIGNED_BYTE&&(Q=j===pt?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&Se&&(Q=Se.RGBA16_EXT),W===r.SHORT&&Se&&(Q=Se.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(I,C){let W;return I?C===null||C===wn||C===Xi?W=r.DEPTH24_STENCIL8:C===mn?W=r.DEPTH32F_STENCIL8:C===_s&&(W=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===wn||C===Xi?W=r.DEPTH_COMPONENT24:C===mn?W=r.DEPTH_COMPONENT32F:C===_s&&(W=r.DEPTH_COMPONENT16),W}function S(I,C){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==zt&&I.minFilter!==jt?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function b(I){const C=new WeakRef(I);n.get(I).__ref=C,p.add(C),g.register(I,C,C)}function w(I){const C=n.get(I).__ref;C!==void 0&&(p.delete(C),g.unregister(C))}function A(I){D(I.target)}function R(I){L(I.target)}function D(I){I.removeEventListener("dispose",A),w(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function L(I){I.removeEventListener("dispose",R),w(I),k(I)}function N(){for(const I of p){const C=I.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):D(C))}p.clear(),d.clear()}function H(I){const C=n.get(I);if(C.__webglInit===void 0)return;const W=I.source,re=c.get(W);if(re){const te=re[C.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(I),Object.keys(re).length===0&&c.delete(W)}n.remove(I)}function O(I){const C=n.get(I);r.deleteTexture(C.__webglTexture);const W=I.source,re=c.get(W);delete re[C.__cacheKey],a.memory.textures--}function k(I){const C=n.get(I);C.__depthDisposeCallback&&C.__depthDisposeCallback();const W=I.depthTexture;if(W&&W.renderTarget===I&&D(W),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let pe=0;pe<C.__webglFramebuffer[te].length;pe++)r.deleteFramebuffer(C.__webglFramebuffer[te][pe]);else r.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)r.deleteFramebuffer(C.__webglFramebuffer[te]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const re=I.textures;for(let te=0,pe=re.length;te<pe;te++){const Se=n.get(re[te]);Se.__webglTexture&&(r.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(re[te])}n.remove(I)}let G=0;function Y(){G=0}function K(){return G}function he(I){G=I}function Te(){const I=G;return I>=i.maxTextures&&We("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,I}function J(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.mipmapsAutoUpdate),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function ae(I,C){const W=n.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){const re=I.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(W,I,C);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+C)}function se(I,C){const W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){fe(W,I,C);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+C)}function Ce(I,C){const W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){fe(W,I,C);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+C)}function le(I,C){const W=n.get(I);if(I.version>0&&W.__version!==I.version){Ae(W,I,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+C)}const Ue={[Aa]:r.REPEAT,[Un]:r.CLAMP_TO_EDGE,[Ca]:r.MIRRORED_REPEAT},it={[zt]:r.NEAREST,[du]:r.NEAREST_MIPMAP_NEAREST,[Us]:r.NEAREST_MIPMAP_LINEAR,[jt]:r.LINEAR,[kr]:r.LINEAR_MIPMAP_NEAREST,[Qn]:r.LINEAR_MIPMAP_LINEAR},Ie={[xu]:r.NEVER,[bc]:r.ALWAYS,[vu]:r.LESS,[Ec]:r.LEQUAL,[yu]:r.EQUAL,[wc]:r.GEQUAL,[_u]:r.GREATER,[Su]:r.NOTEQUAL};function Be(I,C){if(C.type===mn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===jt||C.magFilter===kr||C.magFilter===Us||C.magFilter===Qn||C.minFilter===jt||C.minFilter===kr||C.minFilter===Us||C.minFilter===Qn)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Ue[C.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Ue[C.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Ue[C.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,it[C.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,it[C.minFilter]),C.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ie[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===zt||C.minFilter!==Us&&C.minFilter!==Qn||C.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function je(I,C){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",A),b(C));const re=C.source;let te=c.get(re);te===void 0&&(te={},c.set(re,te));const pe=J(C);if(pe!==I.__cacheKey){te[pe]===void 0&&(te[pe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[pe].usedTimes++;const Se=te[I.__cacheKey];Se!==void 0&&(te[I.__cacheKey].usedTimes--,Se.usedTimes===0&&O(C)),I.__cacheKey=pe,I.__webglTexture=te[pe].texture}return W}function ne(I,C,W){return Math.floor(Math.floor(I/W)/C)}function de(I,C,W,re){const pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,W,re,C.data);else{pe.sort((U,ee)=>U.start-ee.start);let Se=0;for(let U=1;U<pe.length;U++){const ee=pe[Se],$=pe[U],ye=ee.start+ee.count,ue=ne($.start,C.width,4),me=ne(ee.start,C.width,4);$.start<=ye+1&&ue===me&&ne($.start+$.count-1,C.width,4)===ue?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++Se,pe[Se]=$)}pe.length=Se+1;const Q=t.getParameter(r.UNPACK_ROW_LENGTH),j=t.getParameter(r.UNPACK_SKIP_PIXELS),ve=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,C.width);for(let U=0,ee=pe.length;U<ee;U++){const $=pe[U],ye=Math.floor($.start/4),ue=Math.ceil($.count/4),me=ye%C.width,Oe=Math.floor(ye/C.width),$e=ue,ce=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,me),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,me,Oe,$e,ce,W,re,C.data)}I.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,j),t.pixelStorei(r.UNPACK_SKIP_ROWS,ve)}}function fe(I,C,W){let re=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=r.TEXTURE_3D);const te=je(I,C),pe=C.source;t.bindTexture(re,I.__webglTexture,r.TEXTURE0+W);const Se=n.get(pe);if(pe.version!==Se.__version||te===!0){if(t.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const ce=ot.getPrimaries(ot.workingColorSpace),ze=C.colorSpace===Kn?null:ot.getPrimaries(C.colorSpace),Ke=C.colorSpace===Kn||ce===ze?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment);let j=_(C.image,!1,i.maxTextureSize);j=Fe(C,j);const ve=s.convert(C.format,C.colorSpace),U=s.convert(C.type);let ee=M(C.internalFormat,ve,U,C.normalized,C.colorSpace,C.isVideoTexture);Be(re,C);let $;const ye=C.mipmaps,ue=C.isVideoTexture!==!0,me=Se.__version===void 0||te===!0,Oe=pe.dataReady,$e=S(C,j);if(C.isDepthTexture)ee=v(C.format===jn,C.type),me&&(ue?t.texStorage2D(r.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,ee,j.width,j.height,0,ve,U,null));else if(C.isDataTexture)if(ye.length>0){ue&&me&&t.texStorage2D(r.TEXTURE_2D,$e,ee,ye[0].width,ye[0].height);for(let ce=0,ze=ye.length;ce<ze;ce++)$=ye[ce],ue?Oe&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,$.width,$.height,ve,U,$.data):t.texImage2D(r.TEXTURE_2D,ce,ee,$.width,$.height,0,ve,U,$.data);C.generateMipmaps=!1}else ue?(me&&t.texStorage2D(r.TEXTURE_2D,$e,ee,j.width,j.height),Oe&&de(C,j,ve,U)):t.texImage2D(r.TEXTURE_2D,0,ee,j.width,j.height,0,ve,U,j.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ue&&me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,ee,ye[0].width,ye[0].height,j.depth);for(let ce=0,ze=ye.length;ce<ze;ce++)if($=ye[ce],C.format!==Tn)if(ve!==null)if(ue){if(Oe)if(C.layerUpdates.size>0){const Ke=Hl($.width,$.height,C.format,C.type);for(const Ee of C.layerUpdates){const dt=$.data.subarray(Ee*Ke/$.data.BYTES_PER_ELEMENT,(Ee+1)*Ke/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,Ee,$.width,$.height,1,ve,dt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,$.width,$.height,j.depth,ve,$.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,ee,$.width,$.height,j.depth,0,$.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,$.width,$.height,j.depth,ve,U,$.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,ee,$.width,$.height,j.depth,0,ve,U,$.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ue&&me&&t.texStorage2D(r.TEXTURE_2D,$e,ee,ye[0].width,ye[0].height);for(let ce=0,ze=ye.length;ce<ze;ce++)$=ye[ce],C.format!==Tn?ve!==null?ue?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,$.width,$.height,ve,$.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,ee,$.width,$.height,0,$.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Oe&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,$.width,$.height,ve,U,$.data):t.texImage2D(r.TEXTURE_2D,ce,ee,$.width,$.height,0,ve,U,$.data)}else if(C.isDataArrayTexture)if(ue){if(me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,ee,j.width,j.height,j.depth),Oe)if(C.layerUpdates.size>0){const ce=Hl(j.width,j.height,C.format,C.type);for(const ze of C.layerUpdates){const Ke=j.data.subarray(ze*ce/j.data.BYTES_PER_ELEMENT,(ze+1)*ce/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ze,j.width,j.height,1,ve,U,Ke)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ve,U,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,ve,U,j.data);else if(C.isData3DTexture)ue?(me&&t.texStorage3D(r.TEXTURE_3D,$e,ee,j.width,j.height,j.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ve,U,j.data)):t.texImage3D(r.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,ve,U,j.data);else if(C.isFramebufferTexture){if(me)if(ue)t.texStorage2D(r.TEXTURE_2D,$e,ee,j.width,j.height);else{let ce=j.width,ze=j.height;for(let Ke=0;Ke<$e;Ke++)t.texImage2D(r.TEXTURE_2D,Ke,ee,ce,ze,0,ve,U,null),ce>>=1,ze>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in r){const ce=r.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),j.parentNode!==ce){ce.appendChild(j),d.add(C),ce.onpaint=ze=>{const Ke=ze.changedElements;for(const Ee of d)Ke.includes(Ee.image)&&(Ee.needsUpdate=!0)},ce.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,j);else{const Ke=r.RGBA,Ee=r.RGBA,dt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ke,Ee,dt,j)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ye.length>0){if(ue&&me){const ce=Ve(ye[0]);t.texStorage2D(r.TEXTURE_2D,$e,ee,ce.width,ce.height)}for(let ce=0,ze=ye.length;ce<ze;ce++)$=ye[ce],ue?Oe&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,ve,U,$):t.texImage2D(r.TEXTURE_2D,ce,ee,ve,U,$);C.generateMipmaps=!1}else if(ue){if(me){const ce=Ve(j);t.texStorage2D(r.TEXTURE_2D,$e,ee,ce.width,ce.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ve,U,j)}else t.texImage2D(r.TEXTURE_2D,0,ee,ve,U,j);E(C)&&C.mipmapsAutoUpdate===!0&&T(re),Se.__version=pe.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Ae(I,C,W){if(C.image.length!==6)return;const re=je(I,C),te=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+W);const pe=n.get(te);if(te.version!==pe.__version||re===!0){t.activeTexture(r.TEXTURE0+W);const Se=ot.getPrimaries(ot.workingColorSpace),Q=C.colorSpace===Kn?null:ot.getPrimaries(C.colorSpace),j=C.colorSpace===Kn||Se===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ve=C.isCompressedTexture||C.image[0].isCompressedTexture,U=C.image[0]&&C.image[0].isDataTexture,ee=[];for(let Ee=0;Ee<6;Ee++)!ve&&!U?ee[Ee]=_(C.image[Ee],!0,i.maxCubemapSize):ee[Ee]=U?C.image[Ee].image:C.image[Ee],ee[Ee]=Fe(C,ee[Ee]);const $=ee[0],ye=s.convert(C.format,C.colorSpace),ue=s.convert(C.type);let me=M(C.internalFormat,ye,ue,C.normalized,C.colorSpace);const Oe=C.isVideoTexture!==!0,$e=pe.__version===void 0||re===!0,ce=te.dataReady;let ze=S(C,$);Be(r.TEXTURE_CUBE_MAP,C);let Ke;if(C.isDepthTexture){if(me=v(C.format===jn,C.type),$e)if(Oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,$.width,$.height,0,ye,ue,null)}else if(ve){Oe&&$e&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,me,$.width,$.height);for(let Ee=0;Ee<6;Ee++){Ke=ee[Ee].mipmaps;for(let dt=0;dt<Ke.length;dt++){const Dt=Ke[dt];C.format!==Tn?ye!==null?Oe?ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,dt,0,0,Dt.width,Dt.height,ye,Dt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,dt,me,Dt.width,Dt.height,0,Dt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,dt,0,0,Dt.width,Dt.height,ye,ue,Dt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,dt,me,Dt.width,Dt.height,0,ye,ue,Dt.data)}}}else{if(Ke=C.mipmaps,Oe&&$e){Ke.length>0&&ze++;const Ee=Ve(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(U){Oe?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ee[Ee].width,ee[Ee].height,ye,ue,ee[Ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,ee[Ee].width,ee[Ee].height,0,ye,ue,ee[Ee].data);for(let dt=0;dt<Ke.length;dt++){const Hn=Ke[dt].image[Ee].image;Oe?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,dt+1,0,0,Hn.width,Hn.height,ye,ue,Hn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,dt+1,me,Hn.width,Hn.height,0,ye,ue,Hn.data)}}else{Oe?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ye,ue,ee[Ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,ye,ue,ee[Ee]);for(let dt=0;dt<Ke.length;dt++){const Dt=Ke[dt];Oe?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,dt+1,0,0,ye,ue,Dt.image[Ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,dt+1,me,ye,ue,Dt.image[Ee])}}}E(C)&&C.mipmapsAutoUpdate===!0&&T(r.TEXTURE_CUBE_MAP),pe.__version=te.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function ge(I,C,W,re,te,pe){const Se=s.convert(W.format,W.colorSpace),Q=s.convert(W.type),j=M(W.internalFormat,Se,Q,W.normalized,W.colorSpace),ve=n.get(C),U=n.get(W);if(U.__renderTarget=C,!ve.__hasExternalTextures){const ee=Math.max(1,C.width>>pe),$=Math.max(1,C.height>>pe);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,pe,j,ee,$,C.depth,0,Se,Q,null):t.texImage2D(te,pe,j,ee,$,0,Se,Q,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),xe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,te,U.__webglTexture,0,ft(C)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,te,U.__webglTexture,pe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ge(I,C,W){if(r.bindRenderbuffer(r.RENDERBUFFER,I),C.depthBuffer){const re=C.depthTexture,te=re&&re.isDepthTexture?re.type:null,pe=v(C.stencilBuffer,te),Se=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xe(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft(C),pe,C.width,C.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft(C),pe,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,pe,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,I)}else{const re=C.textures;for(let te=0;te<re.length;te++){const pe=re[te],Se=s.convert(pe.format,pe.colorSpace),Q=s.convert(pe.type),j=M(pe.internalFormat,Se,Q,pe.normalized,pe.colorSpace);xe(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft(C),j,C.width,C.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft(C),j,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,j,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function De(I,C,W){const re=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(C.depthTexture);te.__renderTarget=C;const pe=re?C.depthTexture.image[0]:C.depthTexture.image;(!te.__webglTexture||pe.width!==C.width||pe.height!==C.height)&&(pe.width=C.width,pe.height=C.height,C.depthTexture.needsUpdate=!0),re?le(C.depthTexture,0):ae(C.depthTexture,0);const Se=te.__webglTexture,Q=ft(C),j=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,ve=C.depthTexture.format===jn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(C.depthTexture.format===ti)xe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,j,Se,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,ve,j,Se,0);else if(C.depthTexture.format===jn)xe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,j,Se,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,ve,j,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(I){const C=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const re=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),re){const te=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),C.__depthDisposeCallback=te}C.__boundDepthTexture=re}if(I.depthTexture&&!C.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)De(C.__webglFramebuffer[re],I,re);else I.texture.mipmaps.length>0?De(C.__webglFramebuffer[0],I,0):De(C.__webglFramebuffer,I,0);else if(W){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]===void 0)C.__webglDepthbuffer[re]=r.createRenderbuffer(),Ge(C.__webglDepthbuffer[re],I,!1);else{const te=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,pe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),Ge(C.__webglDepthbuffer,I,!1);else{const te=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,pe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function et(I,C,W){const re=n.get(I);C!==void 0&&ge(re.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&Je(I)}function at(I){const C=I.texture,W=n.get(I),re=n.get(C);I.addEventListener("dispose",R),b(I);const te=I.textures,pe=I.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=C.version,a.memory.textures++),pe){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<C.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=r.createFramebuffer()}else W.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(C.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<C.mipmaps.length;Q++)W.__webglFramebuffer[Q]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Se)for(let Q=0,j=te.length;Q<j;Q++){const ve=n.get(te[Q]);ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture(),a.memory.textures++)}if(I.samples>0&&xe(I)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){const j=te[Q];W.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);const ve=s.convert(j.format,j.colorSpace),U=s.convert(j.type),ee=M(j.internalFormat,ve,U,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),$=ft(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,ee,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Ge(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pe){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),Be(r.TEXTURE_CUBE_MAP,C);for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)ge(W.__webglFramebuffer[Q][j],I,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else ge(W.__webglFramebuffer[Q],I,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);E(C)?T(r.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let Q=0,j=te.length;Q<j;Q++){const ve=te[Q],U=n.get(ve);let ee=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,U.__webglTexture),Be(ee,ve),ge(W.__webglFramebuffer,I,ve,r.COLOR_ATTACHMENT0+Q,ee,0),E(ve)&&T(ee)}t.unbindTexture()}else{let Q=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),Be(Q,C),C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)ge(W.__webglFramebuffer[j],I,C,r.COLOR_ATTACHMENT0,Q,j);else ge(W.__webglFramebuffer,I,C,r.COLOR_ATTACHMENT0,Q,0);E(C)?T(Q):C.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Je(I)}function z(I){const C=I.textures;for(let W=0,re=C.length;W<re;W++){const te=C[W];if(E(te)&&te.mipmapsAutoUpdate===!0){const pe=y(I),Se=n.get(te).__webglTexture;t.bindTexture(pe,Se),T(pe),t.unbindTexture()}}}const St=[];function Ze(I){if(I.samples>0){if(xe(I)===!1){const C=I.textures,W=I.width,re=I.height;let te=r.COLOR_BUFFER_BIT;const pe=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=n.get(I),Q=C.length>1;if(Q)for(let ve=0;ve<C.length;ve++)t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ve=0;ve<C.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);const U=n.get(C[ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,U,0)}r.blitFramebuffer(0,0,W,re,0,0,W,re,te,r.NEAREST),l===!0&&(St.length=0,St.push(r.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&St.push(pe),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let ve=0;ve<C.length;ve++){t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);const U=n.get(C[ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,U,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const C=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function ft(I){return Math.min(i.maxSamples,I.samples)}function xe(I){const C=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function gt(I){const C=a.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function Fe(I,C){const W=I.colorSpace,re=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Mr&&W!==Kn&&(ot.getTransfer(W)===pt?(re!==Tn||te!==on)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",W)),C}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=Te,this.resetTextureUnits=Y,this.getTextureUnits=K,this.setTextureUnits=he,this.setTexture2D=ae,this.setTexture2DArray=se,this.setTexture3D=Ce,this.setTextureCube=le,this.rebindTextures=et,this.setupRenderTarget=at,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=xe,this.dispose=N}function Ag(r,e){function t(n,i=Kn){let s;const a=ot.getTransfer(i);if(n===on)return r.UNSIGNED_BYTE;if(n===xo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===vc)return r.BYTE;if(n===yc)return r.SHORT;if(n===_s)return r.UNSIGNED_SHORT;if(n===go)return r.INT;if(n===wn)return r.UNSIGNED_INT;if(n===mn)return r.FLOAT;if(n===bn)return r.HALF_FLOAT;if(n===Mc)return r.ALPHA;if(n===Tc)return r.RGB;if(n===Tn)return r.RGBA;if(n===ti)return r.DEPTH_COMPONENT;if(n===jn)return r.DEPTH_STENCIL;if(n===yo)return r.RED;if(n===_o)return r.RED_INTEGER;if(n===fi)return r.RG;if(n===So)return r.RG_INTEGER;if(n===Mo)return r.RGBA_INTEGER;if(n===dr||n===pr||n===mr||n===gr)if(a===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Pa||n===La||n===Ia)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ra)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===yr||n===Ba)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Da||n===Na)return a===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return s.COMPRESSED_R11_EAC;if(n===Oa)return s.COMPRESSED_SIGNED_R11_EAC;if(n===yr)return s.COMPRESSED_RG11_EAC;if(n===Ba)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===za||n===Ha||n===Ga||n===ka||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===Ka||n===$a||n===Qa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===za)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===eo||n===to)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ja)return a===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===_r||n===so)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===no)return s.COMPRESSED_RED_RGTC1_EXT;if(n===io)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_r)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`;class Pg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Gc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mi({vertexShader:Cg,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends gi{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,u=null,h=null,d=null,f=null,c=null,p=null;const g=typeof XRWebGLBinding<"u",m=new Pg,x={},_=t.getContextAttributes();let E=null,T=null;const y=[],M=[],v=new oe;let S=null,b=null;const w=new an;w.viewport=new Tt;const A=new an;A.viewport=new Tt;const R=[w,A],D=new Vf;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ae=y[J];return ae===void 0&&(ae=new $r,y[J]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(J){let ae=y[J];return ae===void 0&&(ae=new $r,y[J]=ae),ae.getGripSpace()},this.getHand=function(J){let ae=y[J];return ae===void 0&&(ae=new $r,y[J]=ae),ae.getHandSpace()};function H(J){const ae=M.indexOf(J.inputSource);if(ae===-1)return;const se=y[ae];se!==void 0&&(se.update(J.inputSource,J.frame,u||a),se.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",k);for(let J=0;J<y.length;J++){const ae=M[J];ae!==null&&(M[J]=null,y[J].disconnect(ae))}L=null,N=null,m.reset();for(const J in x)delete x[J];if(e.setRenderTarget(E),c=null,f=null,d=null,i=null,T=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),b!==null){const J=b.camera;J.fov=b.fov,J.zoom=b.zoom,J.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return f!==null?f:c},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",O),i.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Ce=null,le=null;_.depth&&(le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=_.stencil?jn:ti,Ce=_.stencil?Xi:wn);const Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Ue),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new En(f.textureWidth,f.textureHeight,{format:Tn,type:on,depthTexture:new qi(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};c=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),T=new En(c.framebufferWidth,c.framebufferHeight,{format:Tn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await i.requestReferenceSpace(o),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(J){for(let ae=0;ae<J.removed.length;ae++){const se=J.removed[ae],Ce=M.indexOf(se);Ce>=0&&(M[Ce]=null,y[Ce].disconnect(se))}for(let ae=0;ae<J.added.length;ae++){const se=J.added[ae];let Ce=M.indexOf(se);if(Ce===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=M.length){M.push(se),Ce=Ue;break}else if(M[Ue]===null){M[Ue]=se,Ce=Ue;break}if(Ce===-1)break}const le=y[Ce];le&&le.connect(se)}}function G(J,ae){ae===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ae.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ae=J.near,se=J.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(se=m.depthFar)),D.near=A.near=w.near=ae,D.far=A.far=w.far=se,(L!==D.near||N!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,N=D.far),D.layers.mask=J.layers.mask|6,w.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;const Ce=J.parent,le=D.cameras;G(D,Ce);for(let Ue=0;Ue<le.length;Ue++)G(le[Ue],Ce);D.projectionMatrix.copy(w.projectionMatrix),D.projectionMatrixInverse.copy(w.projectionMatrixInverse),b===null&&J.isPerspectiveCamera&&(b={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,D,Ce)};function Y(J,ae,se){se===null?J.matrix.copy(ae.matrixWorld):(J.matrix.copy(se.matrixWorld),J.matrix.invert(),J.matrix.multiply(ae.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ro*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&c===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return x[J]};let K=null;function he(J,ae){if(h=ae.getViewerPose(u||a),p=ae,h!==null){const se=h.views;c!==null&&(e.setRenderTargetFramebuffer(T,c.framebuffer),e.setRenderTarget(T));let Ce=!1;se.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let Ie=0;Ie<se.length;Ie++){const Be=se[Ie];let je=null;if(c!==null)je=c.getViewport(Be);else{const de=d.getViewSubImage(f,Be);je=de.viewport,Ie===0&&(e.setRenderTargetTextures(T,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(T))}let ne=R[Ie];ne===void 0&&(ne=new an,ne.layers.enable(Ie),ne.viewport=new Tt,R[Ie]=ne),ne.matrix.fromArray(Be.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Be.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(je.x,je.y,je.width,je.height),Ie===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(ne)}const le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();const Ie=d.getDepthInformation(se[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,i.renderState)}if(le&&le.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let Ie=0;Ie<se.length;Ie++){const Be=se[Ie].camera;if(Be){let je=x[Be];je||(je=new Gc,x[Be]=je);const ne=d.getCameraImage(Be);je.sourceTexture=ne}}}}for(let se=0;se<y.length;se++){const Ce=M[se],le=y[se];Ce!==null&&le!==void 0&&le.update(Ce,ae,u||a)}K&&K(J,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}const Te=new ih;Te.setAnimationLoop(he),this.setAnimationLoop=function(J){K=J},this.dispose=function(){}}}const Ig=new mt,dh=new qe;dh.set(-1,0,0,0,1,0,0,0,1);function Dg(r,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,$c(r)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,_,E,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&c(m,x,T)):x.isMeshMatcapMaterial?(s(m,x),p(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),g(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,_,E):x.isSpriteMaterial?u(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===$t&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===$t&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);const _=e.get(x),E=_.envMap,T=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dh),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=E*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function c(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===$t&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){const _=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ng(r,e,t,n){let i={},s={};function a(_,E){const T=E.program;n.uniformBlockBinding(_,T,i[_.id])}function o(_,E){let T=i[_.id];T===void 0&&(p(_),T=l(_),i[_.id]=T,_.addEventListener("dispose",m));const y=E.program;n.updateUBOMapping(_,y);const M=e.render.frame;s[_.id]!==M&&(u(_),s[_.id]=M)}function l(_){const E=r.createBuffer(),T=_.__size,y=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,T,y),r.bindBuffer(r.UNIFORM_BUFFER,null),E}function u(_){const E=i[_.id],T=_.uniforms,y=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let M=0,v=T.length;M<v;M++){const S=T[M];if(Array.isArray(S))for(let b=0,w=S.length;b<w;b++)h(S[b],M,b,y);else h(S,M,0,y)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,E,T,y){if(f(_,E,T,y)===!0){const M=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let b=0;b<v.length;b++){const w=v[b],A=g(w,!0);d(w,_.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,_.__data)}}function d(_,E,T){typeof _=="number"||typeof _=="boolean"?E[T]=_:_.isMatrix3?(E[T]=_.elements[0],E[T+1]=_.elements[1],E[T+2]=_.elements[2],E[T+3]=0,E[T+4]=_.elements[3],E[T+5]=_.elements[4],E[T+6]=_.elements[5],E[T+7]=0,E[T+8]=_.elements[6],E[T+9]=_.elements[7],E[T+10]=_.elements[8],E[T+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-T),T):_.toArray(E,T)}function f(_,E,T,y){const M=_.value,v=E+"_"+T;if(Array.isArray(M)){y[v]===void 0&&(y[v]=[]);const S=y[v];let b=!1;for(let w=0;w<M.length;w++)c(M[w],S,w)===!0&&(b=!0);return b}return c(M,y,v)}function c(_,E,T){if(E[T]===void 0)return typeof _=="number"||typeof _=="boolean"?E[T]=_:ArrayBuffer.isView(_)?E[T]=_.slice():E[T]=_.clone(),!0;{const y=E[T];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return E[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function p(_){const E=_.uniforms;let T=0;const y=16;for(let v=0,S=E.length;v<S;v++){const b=Array.isArray(E[v])?E[v]:[E[v]];for(let w=0,A=b.length;w<A;w++){const R=b[w],D=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(E[v])||Array.isArray(R.value);let N=T;for(let O=0,k=D.length;O<k;O++){const G=D[O],Y=g(G,L),K=T%y,he=K%Y.boundary,Te=K+he;T+=he,Te!==0&&y-Te<Y.storage&&(T+=y-Te),O===0&&(N=T),T+=Y.storage}const H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((T-N)/Float32Array.BYTES_PER_ELEMENT),R.__offset=N}}const M=T%y;return M>0&&(T+=y-M),_.__size=T,_.__cache={},this}function g(_,E){const T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(_){const E=_.target;E.removeEventListener("dispose",m),r.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function x(){for(const _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:a,update:o,dispose:x}}const Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yn=null;function Fg(){return yn===null&&(yn=new Bc(Ug,16,16,fi,bn),yn.name="DFG_LUT",yn.minFilter=jt,yn.magFilter=jt,yn.wrapS=Un,yn.wrapT=Un,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}class ph{constructor(e={}){const{canvas:t=Tu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:c=on}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=c,m=new Set([Mo,So,_o]),x=new Set([on,wn,_s,Xi,xo,vo]),_=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let y=null,M=null;const v=[],S=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let A=!1,R=null,D=null,L=null,N=null;this._outputColorSpace=Rt;let H=0,O=0,k=null,G=-1,Y=null;const K=new Tt,he=new Tt;let Te=null;const J=new Xe(0);let ae=0,se=t.width,Ce=t.height,le=1,Ue=null,it=null;const Ie=new Tt(0,0,se,Ce),Be=new Tt(0,0,se,Ce);let je=!1;const ne=new Ms,de=new wo;let fe=!1,Ae=!1;const ge=new mt,Ge=new F,De=new Tt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function at(){return k===null?le:1}let z=n;function St(P,B){return t.getContext(P,B)}let Ze,ft,xe,gt,Fe,Ve,I,C,W,re,te,pe,Se,Q,j,ve,U,ee,$,ye,ue,me,Oe;try{const P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${po}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),z===null){const B="webgl2";if(z=St(B,P),z===null)throw St(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(P){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ht("WebGLRenderer: "+P.message),P}function $e(){Ze=new Hm(z),Ze.init(),ue=new Ag(z,Ze),ft=new Rm(z,Ze,e,ue),xe=new wg(z,Ze),ft.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),D=z.createFramebuffer(),L=z.createFramebuffer(),N=z.createFramebuffer(),gt=new Vm(z),Fe=new ug,Ve=new bg(z,Ze,xe,Fe,ft,ue,gt),I=new zm(w),C=new Xf(z),me=new Am(z,C),W=new Gm(z,C,gt,me),re=new Xm(z,W,C,me,gt),ee=new Wm(z,ft,Ve),j=new Pm(Fe),te=new hg(w,I,Ze,ft,me,j),pe=new Dg(w,Fe),Se=new dg,Q=new yg(Ze),U=new bm(w,I,xe,re,p,l),ve=new Eg(w,re,ft),Oe=new Ng(z,gt,ft,xe),$=new Cm(z,Ze,gt),ye=new km(z,Ze,gt),gt.programs=te.programs,w.capabilities=ft,w.extensions=Ze,w.properties=Fe,w.renderLists=Se,w.shadowMap=ve,w.state=xe,w.info=gt}g!==on&&(b=new Ym(g,t.width,t.height,o,i,s));const ce=new Lg(w,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const P=Ze.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ze.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(P){P!==void 0&&(le=P,this.setSize(se,Ce,!1))},this.getSize=function(P){return P.set(se,Ce)},this.setSize=function(P,B,Z=!0){if(ce.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}se=P,Ce=B,t.width=Math.floor(P*le),t.height=Math.floor(B*le),Z===!0&&(t.style.width=P+"px",t.style.height=B+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(se*le,Ce*le).floor()},this.setDrawingBufferSize=function(P,B,Z){se=P,Ce=B,le=Z,t.width=Math.floor(P*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,P,B)},this.setEffects=function(P){if(g===on){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let B=0;B<P.length;B++)if(P[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(K)},this.getViewport=function(P){return P.copy(Ie)},this.setViewport=function(P,B,Z,V){P.isVector4?Ie.set(P.x,P.y,P.z,P.w):Ie.set(P,B,Z,V),xe.viewport(K.copy(Ie).multiplyScalar(at()).round())},this.getScissor=function(P){return P.copy(Be)},this.setScissor=function(P,B,Z,V){P.isVector4?Be.set(P.x,P.y,P.z,P.w):Be.set(P,B,Z,V),xe.scissor(he.copy(Be).multiplyScalar(at()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(P){xe.setScissorTest(je=P)},this.setOpaqueSort=function(P){Ue=P},this.setTransparentSort=function(P){it=P},this.getClearColor=function(P){return P.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(P=!0,B=!0,Z=!0){let V=0;if(P){let X=!1;if(k!==null){const Me=k.texture.format;X=m.has(Me)}if(X){const Me=k.texture.type,Re=x.has(Me),_e=U.getClearColor(),be=U.getClearAlpha(),Ne=_e.r,Ye=_e.g,st=_e.b;Re?(_[0]=Ne,_[1]=Ye,_[2]=st,_[3]=be,z.clearBufferuiv(z.COLOR,0,_)):(E[0]=Ne,E[1]=Ye,E[2]=st,E[3]=be,z.clearBufferiv(z.COLOR,0,E))}else V|=z.COLOR_BUFFER_BIT}B&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),U.dispose(),Se.dispose(),Q.dispose(),Ve.dispose(),Fe.dispose(),I.dispose(),re.dispose(),W.dispose(),me.dispose(),Oe.dispose(),te.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ho),ce.removeEventListener("sessionend",Go),ii.stop()};function ze(P){P.preventDefault(),wr("WebGLRenderer: Context Lost."),A=!0}function Ke(){wr("WebGLRenderer: Context Restored."),A=!1;const P=gt.autoReset,B=ve.enabled,Z=ve.autoUpdate,V=ve.needsUpdate,X=ve.type;$e(),gt.autoReset=P,ve.enabled=B,ve.autoUpdate=Z,ve.needsUpdate=V,ve.type=X}function Ee(P){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function dt(P){const B=P.target;B.removeEventListener("dispose",dt),Dt(B)}function Dt(P){Hn(P),Fe.remove(P)}function Hn(P){const B=Fe.get(P).programs;B!==void 0&&(B.forEach(function(Z){te.releaseProgram(Z)}),P.isShaderMaterial&&te.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,Z,V,X,Me){B===null&&(B=Je);const Re=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=Mh(P,B,Z,V,X);xe.setMaterial(V,Re);let be=Z.index,Ne=1;if(V.wireframe===!0){if(be=W.getWireframeAttribute(Z),be===void 0)return;Ne=2}const Ye=Z.drawRange,st=Z.attributes.position;let Pe=Ye.start*Ne,rt=(Ye.start+Ye.count)*Ne;Me!==null&&(Pe=Math.max(Pe,Me.start*Ne),rt=Math.min(rt,(Me.start+Me.count)*Ne)),be!==null?(Pe=Math.max(Pe,0),rt=Math.min(rt,be.count)):st!=null&&(Pe=Math.max(Pe,0),rt=Math.min(rt,st.count));const bt=rt-Pe;if(bt<0||bt===1/0)return;me.setup(X,V,_e,Z,be);let vt,xt=$;if(be!==null&&(vt=C.get(be),xt=ye,xt.setIndex(vt)),X.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*at()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(X.isLine){let Ht=V.linewidth;Ht===void 0&&(Ht=1),xe.setLineWidth(Ht*at()),X.isLineSegments?xt.setMode(z.LINES):X.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else X.isPoints?xt.setMode(z.POINTS):X.isSprite&&xt.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ht=X._multiDrawStarts,Le=X._multiDrawCounts,qt=X._multiDrawCount,ut=be?C.get(be).bytesPerElement:1,si=Fe.get(V).currentProgram.getUniforms();for(let Gt=0;Gt<qt;Gt++)si.setValue(z,"_gl_DrawID",Gt),xt.render(Ht[Gt]/ut,Le[Gt])}else if(X.isInstancedMesh)xt.renderInstances(Pe,bt,X.count);else if(Z.isInstancedBufferGeometry){const Ht=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,Ht);xt.renderInstances(Pe,bt,Le)}else xt.render(Pe,bt)};function zo(P,B,Z,V){R!==null&&P.isNodeMaterial&&R.setObject(V,P),fe===!0&&j.setState(P,Z,!1),P.transparent===!0&&P.side===Ft&&P.forceSinglePass===!1?(P.side=$t,P.needsUpdate=!0,Qi(P,B,V),P.side=ui,P.needsUpdate=!0,Qi(P,B,V),P.side=Ft):Qi(P,B,V)}this.compile=function(P,B,Z=null){Z===null&&(Z=P),R!==null&&R.renderStart(P,B,Z),M=Q.get(Z),M.init(B),S.push(M),Z.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),P!==Z&&P.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),Ae=this.localClippingEnabled,fe=j.init(this.clippingPlanes,Ae),fe===!0&&j.setGlobalState(this.clippingPlanes,B),R!==null&&ve.render(M.state.shadowsArray,Z,B);const V=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Me=X.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){const _e=Me[Re];zo(_e,Z,B,X),V.add(_e)}else zo(Me,Z,B,X),V.add(Me)}),M=S.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(P,B,Z=null){const V=this.compile(P,B,Z);return new Promise(X=>{function Me(){if(V.forEach(function(Re){const be=Fe.get(Re).currentProgram;(be===void 0||be.isReady())&&V.delete(Re)}),V.size===0){X(P);return}setTimeout(Me,10)}Ze.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Or=null;function _h(P){Or&&Or(P)}function Ho(){ii.stop()}function Go(){ii.start()}const ii=new ih;ii.setAnimationLoop(_h),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(P){Or=P,ce.setAnimationLoop(P),P===null?ii.stop():ii.start()},ce.addEventListener("sessionstart",Ho),ce.addEventListener("sessionend",Go),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(P,B);const Z=ce.enabled===!0&&ce.isPresenting===!0,V=b!==null&&(k===null||Z)&&b.begin(w,k);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,B,k),M=Q.get(P,S.length),M.init(B),M.state.textureUnits=Ve.getTextureUnits(),S.push(M),ge.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?de.setFromArrayCamera(B):ne.setFromProjectionMatrix(ge,gn,B.reversedDepth),Ae=this.localClippingEnabled,fe=j.init(this.clippingPlanes,Ae),y=Se.get(P,v.length),y.init(),v.push(y),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Re=w.xr.getDepthSensingMesh();Re!==null&&Br(Re,B,-1/0,w.sortObjects)}Br(P,B,0,w.sortObjects),y.finish(),R!==null&&R.updateLights(M.state.lightsArray),w.sortObjects===!0&&y.sort(Ue,it),et=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,et&&U.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),fe===!0&&j.beginShadows();const X=M.state.shadowsArray;if(ve.render(X,P,B),fe===!0&&j.endShadows(),(V&&b.hasRenderPass())===!1){const Re=y.opaque,_e=y.transmissive;if(M.setupLights(),B.isArrayCamera){const be=B.cameras;if(_e.length>0)for(let Ne=0,Ye=be.length;Ne<Ye;Ne++){const st=be[Ne];Vo(Re,_e,P,st)}et&&U.render(P);for(let Ne=0,Ye=be.length;Ne<Ye;Ne++){const st=be[Ne];ko(y,P,st,st.viewport)}}else _e.length>0&&Vo(Re,_e,P,B),et&&U.render(P),ko(y,P,B)}k!==null&&O===0&&(Ve.updateMultisampleRenderTarget(k),Ve.updateRenderTargetMipmap(k)),V&&b.end(w),P.isScene===!0&&P.onAfterRender(w,P,B),me.resetDefaultState(),G=-1,Y=null,S.pop(),S.length>0?(M=S[S.length-1],Ve.setTextureUnits(M.state.textureUnits),fe===!0&&j.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?y=v[v.length-1]:y=null,R!==null&&R.renderEnd()};function Br(P,B,Z,V){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){const Re=B.isArrayCamera?de:ne;if(!P.frustumCulled||P.intersectsFrustum(Re)){V&&De.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ge);const _e=re.update(P),be=P.material;be.visible&&y.push(P,_e,be,Z,De.z,null,B)}}else if(P.isMesh||P.isLine||P.isPoints){const Re=B.isArrayCamera?de:ne;if(!P.frustumCulled||P.intersectsFrustum(Re)){const _e=re.update(P),be=P.material;if(V&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),De.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),De.copy(_e.boundingSphere.center)),De.applyMatrix4(P.matrixWorld).applyMatrix4(ge)),Array.isArray(be)){const Ne=_e.groups;for(let Ye=0,st=Ne.length;Ye<st;Ye++){const Pe=Ne[Ye],rt=be[Pe.materialIndex];rt&&rt.visible&&y.push(P,_e,rt,Z,De.z,Pe,B)}}else be.visible&&y.push(P,_e,be,Z,De.z,null,B)}}}const Me=P.children;for(let Re=0,_e=Me.length;Re<_e;Re++)Br(Me[Re],B,Z,V)}function ko(P,B,Z,V){const{opaque:X,transmissive:Me,transparent:Re}=P;M.setupLightsView(Z),fe===!0&&j.setGlobalState(w.clippingPlanes,Z),V&&xe.viewport(K.copy(V)),X.length>0&&Rs(X,B,Z),Me.length>0&&Rs(Me,B,Z),Re.length>0&&Rs(Re,B,Z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Vo(P,B,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){const Pe=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:Pe?bn:on,minFilter:Qn,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const Me=M.state.transmissionRenderTarget[V.id],Re=V.viewport||K;Me.setSize(Re.z*w.transmissionResolutionScale,Re.w*w.transmissionResolutionScale);const _e=w.getRenderTarget(),be=w.getActiveCubeFace(),Ne=w.getActiveMipmapLevel();w.setRenderTarget(Me),w.getClearColor(J),ae=w.getClearAlpha(),ae<1&&w.setClearColor(16777215,.5),w.clear(),et&&U.render(Z);const Ye=w.toneMapping;w.toneMapping=On;const st=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),fe===!0&&j.setGlobalState(w.clippingPlanes,V),Rs(P,Z,V),Ve.updateMultisampleRenderTarget(Me),Ve.updateRenderTargetMipmap(Me),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let rt=0,bt=B.length;rt<bt;rt++){const vt=B[rt],{object:xt,geometry:Ht,material:Le,group:qt}=vt;if(Le.side===Ft&&xt.layers.test(V.layers)){const ut=Le.side;Le.side=$t,Le.needsUpdate=!0,Wo(xt,Z,V,Ht,Le,qt),Le.side=ut,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ve.updateMultisampleRenderTarget(Me),Ve.updateRenderTargetMipmap(Me))}w.setRenderTarget(_e,be,Ne),w.setClearColor(J,ae),st!==void 0&&(V.viewport=st),w.toneMapping=Ye}function Rs(P,B,Z){const V=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Me=P.length;X<Me;X++){const Re=P[X],{object:_e,geometry:be,group:Ne}=Re;let Ye=Re.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),_e.layers.test(Z.layers)&&Wo(_e,B,Z,be,Ye,Ne)}}function Wo(P,B,Z,V,X,Me){R!==null&&X.isNodeMaterial&&R.setObject(P,X),P.onBeforeRender(w,B,Z,V,X,Me),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(w,B,Z,V,P,Me),X.transparent===!0&&X.side===Ft&&X.forceSinglePass===!1?(X.side=$t,X.needsUpdate=!0,w.renderBufferDirect(Z,B,V,X,P,Me),X.side=ui,X.needsUpdate=!0,w.renderBufferDirect(Z,B,V,X,P,Me),X.side=Ft):w.renderBufferDirect(Z,B,V,X,P,Me),P.onAfterRender(w,B,Z,V,X,Me)}function Xo(P){let B=0;for(const Z of P)Z.texture!==null&&B++;return B}function Qi(P,B,Z){B.isScene!==!0&&(B=Je);const V=Fe.get(P),X=M.state.lights,Me=M.state.shadowsArray,Re=X.state.version,_e=te.getParameters(P,X.state,Me,B,Z,M.state.lightProbeGridArray),be=te.getProgramCacheKey(_e);let Ne=V.programs;V.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;const Ye=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;V.envMap=I.get(P.envMap||V.environment,Ye),V.envMapRotation=V.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,Ne===void 0&&(P.addEventListener("dispose",dt),Ne=new Map,V.programs=Ne,V.programVariants=new Map);let st=Ne.get(be);if(st!==void 0){if(V.currentProgram===st&&V.lightsStateVersion===Re)return Yo(P,_e),st}else _e.uniforms=te.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,Z,_e),P.onBeforeCompile(_e,w),st=te.acquireProgram(_e,be),Ne.set(be,st),V.uniforms=_e.uniforms;const Pe=V.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Pe.clippingPlanes=j.uniform),Yo(P,_e),V.needsLights=Eh(P),V.lightsStateVersion=Re,V.needsLights&&(Pe.ambientLightColor.value=X.state.ambient,Pe.lightProbe.value=X.state.probe,Pe.sunLights.value=X.state.sun,Pe.sunLightShadows.value=X.state.sunShadow,Pe.directionalLights.value=X.state.directional,Pe.directionalLightShadows.value=X.state.directionalShadow,Pe.spotLights.value=X.state.spot,Pe.spotLightShadows.value=X.state.spotShadow,Pe.rectAreaLights.value=X.state.rectArea,Pe.ltc_1.value=X.state.rectAreaLTC1,Pe.ltc_2.value=X.state.rectAreaLTC2,Pe.pointLights.value=X.state.point,Pe.pointLightShadows.value=X.state.pointShadow,Pe.hemisphereLights.value=X.state.hemi,Pe.sunShadowMatrix.value=X.state.sunShadowMatrix,Pe.sunShadowCascade.value=X.state.sunShadowCascade,Pe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pe.spotLightMatrix.value=X.state.spotLightMatrix,Pe.spotLightMap.value=X.state.spotLightMap,Pe.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Xo(M.state.lightProbeGridArray),V.currentProgram=st,V.uniformsList=null,st}function Sh(P,B,Z,V,X){const Me=Fe.get(P),Re=Me.currentProgram.id+","+V+","+X;let _e=Me.programVariants.get(Re);return _e===void 0?(_e=Qi(P,B,Z),Me.programVariants.set(Re,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=V,Me.toneMapping=X),_e}function qo(P){if(P.uniformsList===null){const B=P.currentProgram.getUniforms();P.uniformsList=xr.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function Yo(P,B){const Z=Fe.get(P);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Mh(P,B,Z,V,X){B.isScene!==!0&&(B=Je),Ve.resetTextureUnits();const Me=B.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,_e=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ot.workingColorSpace,be=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ne=I.get(V.envMap||Re,be),Ye=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,st=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,bt=!!Z.morphAttributes.color;let vt=On;V.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=w.toneMapping);const xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ht=xt!==void 0?xt.length:0,Le=Fe.get(V),qt=M.state.lights;if(fe===!0&&(Ae===!0||P!==Y)){const Mt=P===Y&&V.id===G;j.setState(V,P,Mt)}let ut=!1,si=!1;V.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==qt.state.version||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==Ne||V.fog===!0&&Le.fog!==Me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==j.numPlanes||Le.numIntersection!==j.numIntersection)||Le.vertexAlphas!==Ye||Le.vertexTangents!==st||Le.morphTargets!==Pe||Le.morphNormals!==rt||Le.morphColors!==bt||Le.morphTargetsCount!==Ht||Le.numLightProbeGrids!==Xo(M.state.lightProbeGridArray)?ut=!0:(Le.outputColorSpace!==_e||Le.toneMapping!==vt)&&(si=!0):(ut=!0,Le.__version=V.version);let Gt=Le.currentProgram;(ut===!0||si===!0)&&(Gt=si===!0?Sh(V,B,X,_e,vt):Qi(V,B,X),R&&V.isNodeMaterial&&R.onUpdateProgram(V,Gt,Le));let Ps=!1,Gn=!1,ri=!1;const ct=Gt.getUniforms(),Bt=Le.uniforms;if(xe.useProgram(Gt.program)&&(Ps=!0,Gn=!0,ri=!0),V.id!==G&&(G=V.id,Gn=!0),Ps||Y!==P){xe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ct.setValue(z,"projectionMatrix",P.projectionMatrix),ct.setValue(z,"viewMatrix",P.matrixWorldInverse);const Nt=ct.map.cameraPosition;Nt!==void 0&&Nt.setValue(z,Ge.setFromMatrixPosition(P.matrixWorld)),ft.logarithmicDepthBuffer&&ct.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ct.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),Y!==P&&(Y=P,Gn=!0,ri=!0)}if(Le.needsLights&&(qt.state.sunShadowMap.length>0&&ct.setValue(z,"sunShadowMap",qt.state.sunShadowMap,Ve),qt.state.directionalShadowMap.length>0&&ct.setValue(z,"directionalShadowMap",qt.state.directionalShadowMap,Ve),qt.state.spotShadowMap.length>0&&ct.setValue(z,"spotShadowMap",qt.state.spotShadowMap,Ve),qt.state.pointShadowMap.length>0&&ct.setValue(z,"pointShadowMap",qt.state.pointShadowMap,Ve)),X.isSkinnedMesh){ct.setOptional(z,X,"bindMatrix"),ct.setOptional(z,X,"bindMatrixInverse");const Mt=X.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ct.setValue(z,"boneTexture",Mt.boneTexture,Ve))}X.isBatchedMesh&&(ct.setOptional(z,X,"batchingTexture"),ct.setValue(z,"batchingTexture",X._matricesTexture,Ve),ct.setOptional(z,X,"batchingIdTexture"),ct.setValue(z,"batchingIdTexture",X._indirectTexture,Ve),ct.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ct.setValue(z,"batchingColorTexture",X._colorsTexture,Ve));const un=Z.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&ee.update(X,Z,Gt),(Gn||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,ct.setValue(z,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(Bt.envMapIntensity.value=B.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Fg()),Gn){if(ct.setValue(z,"toneMappingExposure",w.toneMappingExposure),Le.needsLights&&Th(Bt,ri),Me&&V.fog===!0&&pe.refreshFogUniforms(Bt,Me),pe.refreshMaterialUniforms(Bt,V,le,Ce,M.state.transmissionRenderTarget[P.id]),Le.needsLights&&Le.numLightProbeGrids>0){const Mt=T;let Nt=0;for(const Cn of M.state.lightProbeGridArray)Cn.texture!==null&&(Mt.textures[Nt]=Cn.texture,Mt.min[Nt]=Cn.boundingBox.min,Mt.max[Nt]=Cn.boundingBox.max,Mt.resolution[Nt]=Cn.resolution,Nt++);for(const Cn in Mt)Mt[Cn].length=Nt;Bt.probesSH.value=Mt.textures,Bt.probesMin.value=Mt.min,Bt.probesMax.value=Mt.max,Bt.probesResolution.value=Mt.resolution}xr.upload(z,qo(Le),Bt,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(xr.upload(z,qo(Le),Bt,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ct.setValue(z,"center",X.center),ct.setValue(z,"modelViewMatrix",X.modelViewMatrix),ct.setValue(z,"normalMatrix",X.normalMatrix),ct.setValue(z,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const Mt=V.uniformsGroups;for(let Nt=0,Cn=Mt.length;Nt<Cn;Nt++){const Jo=Mt[Nt];Oe.update(Jo,Gt),Oe.bind(Jo,Gt)}}return Gt}function Th(P,B){P.ambientLightColor.needsUpdate=B,P.lightProbe.needsUpdate=B,P.sunLights.needsUpdate=B,P.sunLightShadows.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function Eh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(P,B,Z){const V=Fe.get(P);V.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(P.texture).__webglTexture=B,Fe.get(P.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,B){const Z=Fe.get(P);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,Z=0){k=P,H=B,O=Z;let V=null,X=!1,Me=!1;if(P){const _e=Fe.get(P);if(_e.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),K.copy(P.viewport),he.copy(P.scissor),Te=P.scissorTest,xe.viewport(K),xe.scissor(he),xe.setScissorTest(Te),G=-1;return}else if(_e.__webglFramebuffer===void 0)Ve.setupRenderTarget(P);else if(_e.__hasExternalTextures)Ve.rebindTextures(P,Fe.get(P.texture).__webglTexture,Fe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ye=P.depthTexture;if(_e.__boundDepthTexture!==Ye){if(Ye!==null&&Fe.has(Ye)&&(P.width!==Ye.image.width||P.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(P)}}const be=P.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Me=!0);const Ne=Fe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?V=Ne[B][Z]:V=Ne[B],X=!0):P.samples>0&&Ve.useMultisampledRTT(P)===!1?V=Fe.get(P).__webglMultisampledFramebuffer:Array.isArray(Ne)?V=Ne[Z]:V=Ne,K.copy(P.viewport),he.copy(P.scissor),Te=P.scissorTest}else K.copy(Ie).multiplyScalar(le).floor(),he.copy(Be).multiplyScalar(le).floor(),Te=je;if(Z!==0&&(V=D),xe.bindFramebuffer(z.FRAMEBUFFER,V)&&xe.drawBuffers(P,V),xe.viewport(K),xe.scissor(he),xe.setScissorTest(Te),X){const _e=Fe.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,Z)}else if(Me){const _e=B;for(let be=0;be<P.textures.length;be++){const Ne=Fe.get(P.textures[be]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+be,Ne.__webglTexture,Z,_e)}}else if(P!==null&&Z!==0){const _e=Fe.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,Z)}G=-1};function Zo(P){const B=Fe.get(P);return(B.__readFormat!==P.format||B.__readType!==P.type)&&(B.__readFormat=P.format,B.__readType=P.type,B.__formatReadable=ft.textureFormatReadable(P.format),B.__typeReadable=ft.textureTypeReadable(P.type)),B}this.readRenderTargetPixels=function(P,B,Z,V,X,Me,Re,_e=0){if(!(P&&P.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Fe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re],Array.isArray(be)&&(be=be[0])),be){xe.bindFramebuffer(z.FRAMEBUFFER,be);try{const Ne=P.textures[_e],Ye=Ne.format,st=Ne.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);const Pe=Zo(Ne);if(Pe.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-V&&Z>=0&&Z<=P.height-X&&z.readPixels(B,Z,V,X,ue.convert(Ye),ue.convert(st),Me)}finally{const Ne=k!==null?Fe.get(k).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(P,B,Z,V,X,Me,Re,_e=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Fe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re],Array.isArray(be)&&(be=be[0])),be)if(B>=0&&B<=P.width-V&&Z>=0&&Z<=P.height-X){xe.bindFramebuffer(z.FRAMEBUFFER,be);const Ne=P.textures[_e],Ye=Ne.format,st=Ne.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);const Pe=Zo(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.bufferData(z.PIXEL_PACK_BUFFER,Me.byteLength,z.STREAM_READ),z.readPixels(B,Z,V,X,ue.convert(Ye),ue.convert(st),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const bt=k!==null?Fe.get(k).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,bt);const vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Eu(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(rt),z.deleteSync(vt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,B=null,Z=0){const V=Math.pow(2,-Z),X=Math.floor(P.image.width*V),Me=Math.floor(P.image.height*V),Re=B!==null?B.x:0,_e=B!==null?B.y:0;Ve.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Re,_e,X,Me),xe.unbindTexture()},this.copyTextureToTexture=function(P,B,Z=null,V=null,X=0,Me=0){let Re,_e,be,Ne,Ye,st,Pe,rt,bt;const vt=P.isCompressedTexture?P.mipmaps[Me]:P.image;if(Z!==null)Re=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,Ye=Z.min.y,st=Z.isBox3?Z.min.z:0;else{const ct=Math.pow(2,-X);Re=Math.floor(vt.width*ct),_e=Math.floor(vt.height*ct),P.isDataArrayTexture?be=vt.depth:P.isData3DTexture?be=Math.floor(vt.depth*ct):be=1,Ne=0,Ye=0,st=0}V!==null?(Pe=V.x,rt=V.y,bt=V.z):(Pe=0,rt=0,bt=0);const xt=ue.convert(B.format),Ht=ue.convert(B.type);let Le;B.isData3DTexture?(Ve.setTexture3D(B,0),Le=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ve.setTexture2DArray(B,0),Le=z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(B,0),Le=z.TEXTURE_2D),xe.activeTexture(z.TEXTURE0),xe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),xe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xe.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const qt=xe.getParameter(z.UNPACK_ROW_LENGTH),ut=xe.getParameter(z.UNPACK_IMAGE_HEIGHT),si=xe.getParameter(z.UNPACK_SKIP_PIXELS),Gt=xe.getParameter(z.UNPACK_SKIP_ROWS),Ps=xe.getParameter(z.UNPACK_SKIP_IMAGES);xe.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ne),xe.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,st);const Gn=P.isDataArrayTexture||P.isData3DTexture,ri=B.isDataArrayTexture||B.isData3DTexture;if(P.isDepthTexture){const ct=Fe.get(P),Bt=Fe.get(B),un=Fe.get(ct.__renderTarget),Mt=Fe.get(Bt.__renderTarget);xe.bindFramebuffer(z.READ_FRAMEBUFFER,un.__webglFramebuffer),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Nt=0;Nt<be;Nt++)Gn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(P).__webglTexture,X,st+Nt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(B).__webglTexture,Me,bt+Nt)),z.blitFramebuffer(Ne,Ye,Ne+Re,Ye+_e,Pe,rt,Pe+Re,rt+_e,z.DEPTH_BUFFER_BIT,z.NEAREST);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Fe.has(P)){const ct=Fe.get(P),Bt=Fe.get(B);xe.bindFramebuffer(z.READ_FRAMEBUFFER,L),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let un=0;un<be;un++)Gn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ct.__webglTexture,X,st+un):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ct.__webglTexture,X),ri?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.__webglTexture,Me,bt+un):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Bt.__webglTexture,Me),X!==0?z.blitFramebuffer(Ne,Ye,Ne+Re,Ye+_e,Pe,rt,Pe+Re,rt+_e,z.COLOR_BUFFER_BIT,z.NEAREST):ri?z.copyTexSubImage3D(Le,Me,Pe,rt,bt+un,Ne,Ye,Re,_e):z.copyTexSubImage2D(Le,Me,Pe,rt,Ne,Ye,Re,_e);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ri?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Le,Me,Pe,rt,bt,Re,_e,be,xt,Ht,vt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,Me,Pe,rt,bt,Re,_e,be,xt,vt.data):z.texSubImage3D(Le,Me,Pe,rt,bt,Re,_e,be,xt,Ht,vt):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Me,Pe,rt,Re,_e,xt,Ht,vt.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Me,Pe,rt,vt.width,vt.height,xt,vt.data):z.texSubImage2D(z.TEXTURE_2D,Me,Pe,rt,Re,_e,xt,Ht,vt);xe.pixelStorei(z.UNPACK_ROW_LENGTH,qt),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ut),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,si),xe.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,Ps),Me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),xe.unbindTexture()},this.initRenderTarget=function(P){Fe.get(P).__webglFramebuffer===void 0&&Ve.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ve.setTextureCube(P,0):P.isData3DTexture?Ve.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ve.setTexture2DArray(P,0):Ve.setTexture2D(P,0),xe.unbindTexture()},this.resetState=function(){H=0,O=0,k=null,xe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}class mh extends Eo{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new _t;e.deleteAttribute("uv");const t=new He({side:$t}),n=new He,i=new $n(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new ie(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Qu(e,n,6),o=new Pt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new ie(e,Oi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const u=new ie(e,Oi(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const h=new ie(e,Oi(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new ie(e,Oi(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const f=new ie(e,Oi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const c=new ie(e,Oi(100));c.position.set(0,20,0),c.scale.set(1,.1,1),this.add(c)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Oi(r){return new Bf({color:0,emissive:16777215,emissiveIntensity:r})}const Og=""+new URL("chillblazer-ref-DfpMKseO.jpg",import.meta.url).href,No=186,gh=884,xh=gh-No;function _n(r,e){return r/Pr*e}function Sn(r,e){return(r-No)/xh*e}function Bg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(125, 211, 252, 0.55)"),n.addColorStop(.28,"rgba(56, 189, 248, 0.34)"),n.addColorStop(.62,"rgba(37, 99, 235, 0.14)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new di(e);return i.colorSpace=Rt,i}function Vi(r,e,t,n,i,s,a=18){r.save(),r.translate(e,t),r.shadowColor=s,r.shadowBlur=a,r.fillStyle=i,r.strokeStyle=s,r.lineWidth=Math.max(1.5,n*.03),r.lineJoin="round";const o=[[0,1,.17],[-.48,.84,.15],[.48,.84,.15],[-.96,.64,.13],[.96,.64,.13],[-1.44,.38,.1],[1.44,.38,.1]];for(const[l,u,h]of o){r.save(),r.rotate(l);const d=n*u,f=n*h;r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(-f,-d*.42,0,-d),r.quadraticCurveTo(f,-d*.42,0,0),r.closePath(),r.fill(),r.stroke(),r.beginPath(),r.moveTo(0,-d*.08),r.lineTo(0,-d*.86),r.lineWidth=Math.max(1,n*.015),r.strokeStyle="rgba(220, 255, 230, 0.65)",r.stroke(),r.restore()}r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(n*.03,n*.2,-n*.02,n*.36),r.lineWidth=Math.max(2,n*.045),r.strokeStyle=s,r.stroke(),r.restore()}function zg(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256),Vi(t,256*.5,256*.64,92,"rgba(34, 255, 102, 0.88)","#7dff9e",22);const n=new di(e);return n.colorSpace=Rt,n}function Hg(r="CHILLBLAZER"){const n=document.createElement("canvas");n.width=1024,n.height=160;const i=n.getContext("2d");i.fillStyle="#0a0502",i.fillRect(0,0,1024,160),i.fillStyle="rgba(255, 110, 15, 0.10)";const s=10;for(let h=10;h<154;h+=s)for(let d=10;d<1018;d+=s)i.beginPath(),i.arc(d,h,2.4,0,Math.PI*2),i.fill();const a=document.createElement("canvas");a.width=1024,a.height=160;const o=a.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,1024,160),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font="900 104px Orbitron, monospace, sans-serif",o.fillText(r,1024/2,160/2+4);const l=o.getImageData(0,0,1024,160).data;i.save(),i.shadowColor="#ff6a00",i.shadowBlur=12;for(let h=10;h<154;h+=s)for(let d=10;d<1018;d+=s){const f=(h*1024+d)*4;l[f]>90&&(i.fillStyle="#ff941a",i.beginPath(),i.arc(d,h,4.1,0,Math.PI*2),i.fill(),i.fillStyle="#ffd699",i.beginPath(),i.arc(d,h,1.5,0,Math.PI*2),i.fill())}i.restore(),i.strokeStyle="rgba(255, 128, 24, 0.55)",i.lineWidth=4,i.strokeRect(4,4,1016,152);const u=new di(n);return u.colorSpace=Rt,u.anisotropy=4,u}function Gg(r){const n=document.createElement("canvas");n.width=1024,n.height=384;const i=n.getContext("2d");if(r.id==="chillblazer"){const l=new di(n);l.colorSpace=Rt,l.anisotropy=4;const u=d=>{const f=i.createLinearGradient(0,0,1024,384);f.addColorStop(0,"#120426"),f.addColorStop(.5,"#081c18"),f.addColorStop(1,"#180630"),i.fillStyle=f,i.fillRect(0,0,1024,384);const c=i.createRadialGradient(1024*.2,384*.5,10,1024*.2,384*.5,280);c.addColorStop(0,"rgba(168, 85, 247, 0.55)"),c.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=c,i.fillRect(0,0,1024,384);const p=i.createRadialGradient(1024*.8,384*.5,10,1024*.8,384*.5,280);p.addColorStop(0,"rgba(34, 211, 238, 0.42)"),p.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=p,i.fillRect(0,0,1024,384);const g=i.createRadialGradient(1024*.5,384*.54,16,1024*.5,384*.54,340);if(g.addColorStop(0,"rgba(34, 255, 102, 0.48)"),g.addColorStop(.55,"rgba(168, 85, 247, 0.22)"),g.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=g,i.fillRect(0,0,1024,384),Vi(i,136,384*.66,98,"rgba(34, 255, 102, 0.58)","#22ff66",18),Vi(i,888,384*.66,98,"rgba(34, 255, 102, 0.58)","#22ff66",18),d&&d.naturalWidth>0){const T=d.naturalWidth*.86,y=d.naturalHeight*.54,M=d.naturalWidth*.07,v=d.naturalHeight*.28,S=460,b=310,w=(1024-S)*.5,A=66;i.save(),i.beginPath(),i.roundRect(w,A,S,b,26),i.clip(),i.drawImage(d,M,v,T,y,w,A,S,b);const R=i.createRadialGradient(1024*.5,A+b*.5,S*.24,1024*.5,A+b*.5,S*.62);R.addColorStop(0,"rgba(0,0,0,0)"),R.addColorStop(1,"rgba(8, 4, 20, 0.72)"),i.fillStyle=R,i.fillRect(w,A,S,b),i.restore(),i.save(),i.strokeStyle="#22ff66",i.shadowColor="#22ff66",i.shadowBlur=18,i.lineWidth=4,i.beginPath(),i.roundRect(w,A,S,b,26),i.stroke(),i.restore()}i.strokeStyle="#f5c542",i.lineWidth=5,i.strokeRect(14,14,996,356),i.strokeStyle="#22ff66",i.globalAlpha=.75,i.lineWidth=2.5,i.strokeRect(24,24,976,336),i.globalAlpha=1;const m="CHILLBLAZER";i.save(),i.font="900 76px Orbitron, system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle";const x=980,_=.66,E=-Math.PI/2;for(let T=0;T<m.length;T++){const y=T/(m.length-1)-.5,M=E+y*_;i.save(),i.translate(1024*.5+Math.cos(M)*x,82+x+Math.sin(M)*x),i.rotate(M+Math.PI/2),i.shadowColor="#22ff66",i.shadowBlur=24,i.lineWidth=8,i.strokeStyle="#04140a",i.strokeText(m[T],0,0);const v=i.createLinearGradient(0,-34,0,34);v.addColorStop(0,"#d9ff66"),v.addColorStop(.5,"#39ff14"),v.addColorStop(1,"#00c853"),i.fillStyle=v,i.fillText(m[T],0,0),i.restore()}i.restore(),l.needsUpdate=!0};u();const h=new Image;return h.crossOrigin="anonymous",h.onload=()=>u(h),h.src=Og,l}const s=i.createLinearGradient(0,0,0,384);s.addColorStop(0,"#050712"),s.addColorStop(.5,r.id==="quantum"?"#0b0e18":r.id==="neon-gravity"?"#100820":"#0e0820"),s.addColorStop(1,"#04050c"),i.fillStyle=s,i.fillRect(0,0,1024,384);const a=i.createRadialGradient(1024*.5,384*.56,18,1024*.5,384*.56,360);r.id==="plasma"?(a.addColorStop(0,"rgba(192, 132, 252, 0.45)"),a.addColorStop(.45,"rgba(56, 189, 248, 0.18)"),a.addColorStop(1,"rgba(0, 0, 0, 0)")):r.id==="neon-gravity"?(a.addColorStop(0,"rgba(236, 72, 153, 0.45)"),a.addColorStop(.45,"rgba(34, 211, 238, 0.18)"),a.addColorStop(1,"rgba(0, 0, 0, 0)")):(a.addColorStop(0,"rgba(245, 197, 66, 0.42)"),a.addColorStop(.45,"rgba(0, 240, 255, 0.18)"),a.addColorStop(1,"rgba(0, 0, 0, 0)")),i.fillStyle=a,i.fillRect(0,0,1024,384),i.strokeStyle=r.primaryHex,i.lineWidth=4,i.strokeRect(18,18,988,348),i.strokeStyle=r.secondaryHex,i.globalAlpha=.55,i.lineWidth=2,i.strokeRect(30,30,964,324);for(let l=0;l<18;l++){const u=56+l*10,h=968-l*10,d=40+l*37%140;i.fillStyle=l%2===0?r.primaryHex:r.secondaryHex,i.globalAlpha=.18,i.fillRect(u,384/2-d/2,4,d),i.fillRect(h,384/2-d/2,4,d)}i.globalAlpha=1,i.save(),i.translate(1024/2,384*.58),i.strokeStyle=r.secondaryHex,i.globalAlpha=.32,i.lineWidth=2;for(let l=64;l<=136;l+=24)i.beginPath(),i.arc(0,0,l,0,Math.PI*2),i.stroke();i.restore(),i.textAlign="center",i.textBaseline="middle",i.shadowColor=r.primaryHex,i.shadowBlur=28,i.fillStyle="#ffffff",i.font="900 84px Orbitron, system-ui, sans-serif",i.fillText(r.name,1024/2,384*.42),i.shadowColor=r.secondaryHex,i.shadowBlur=14,i.fillStyle=r.secondaryHex,i.font="700 26px Orbitron, system-ui, sans-serif",i.fillText(r.subtitle,1024/2,384*.68),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,0.72)",i.font="600 18px Orbitron, system-ui, sans-serif",i.fillText(">>  "+r.badgeText+"  <<",1024/2,384*.84);const o=new di(n);return o.colorSpace=Rt,o.anisotropy=4,o}function kg(r){const n=document.createElement("canvas");n.width=1024,n.height=1408;const i=n.getContext("2d"),s=document.createElement("canvas");s.width=1024,s.height=1408;const a=s.getContext("2d");i.fillStyle=r.deckBg,i.fillRect(0,0,1024,1408),a.fillStyle="#000000",a.fillRect(0,0,1024,1408);const o=i.createRadialGradient(1024*.46,1408*.56,30,1024*.46,1408*.56,1408*.6);if(r.id==="plasma"?(o.addColorStop(0,"rgba(109, 40, 217, 0.24)"),o.addColorStop(.55,"rgba(14, 165, 233, 0.08)"),o.addColorStop(1,"rgba(5, 6, 14, 0.96)")):r.id==="neon-gravity"?(o.addColorStop(0,"rgba(236, 72, 153, 0.22)"),o.addColorStop(.55,"rgba(34, 211, 238, 0.10)"),o.addColorStop(1,"rgba(4, 5, 12, 0.96)")):r.id==="chillblazer"?(o.addColorStop(0,"rgba(34, 255, 102, 0.24)"),o.addColorStop(.38,"rgba(168, 85, 247, 0.22)"),o.addColorStop(.72,"rgba(34, 211, 238, 0.14)"),o.addColorStop(1,"rgba(6, 4, 18, 0.98)")):(o.addColorStop(0,"rgba(245, 197, 66, 0.18)"),o.addColorStop(.5,"rgba(0, 240, 255, 0.10)"),o.addColorStop(1,"rgba(4, 6, 12, 0.98)")),i.fillStyle=o,i.fillRect(0,0,1024,1408),r.id==="plasma"){i.fillStyle="rgba(255,255,255,0.032)";for(let p=0;p<1408;p+=16)for(let g=0;g<1024;g+=16)(g+p)/16%2===0&&i.fillRect(g,p,8,8)}else if(r.id==="neon-gravity"){i.strokeStyle="rgba(34, 211, 238, 0.09)",i.lineWidth=1.5;for(let p=0;p<1024;p+=48)i.beginPath(),i.moveTo(p,0),i.lineTo(p,1408),i.stroke();for(let p=0;p<1408;p+=48)i.beginPath(),i.moveTo(0,p),i.lineTo(1024,p),i.stroke()}else if(r.id==="chillblazer"){for(let g=0;g<280;g++){const m=g*211.7%1024,x=g*389.3%1408,_=g%3+.9,E=["rgba(34,255,102,0.55)","rgba(168,85,247,0.55)","rgba(34,211,238,0.5)","rgba(245,197,66,0.55)"];i.fillStyle=E[g%E.length],i.beginPath(),i.arc(m,x,_,0,Math.PI*2),i.fill()}const p=["rgba(168, 85, 247, 0.20)","rgba(34, 211, 238, 0.16)","rgba(236, 72, 153, 0.15)","rgba(34, 255, 102, 0.16)"];for(let g=0;g<4;g++){i.save(),i.strokeStyle=p[g],i.lineWidth=42-g*6,i.lineCap="round",i.beginPath();for(let m=0;m<=24;m++){const x=m/24,_=1024*(.15+.7*(.5+.42*Math.sin(x*Math.PI*2.4+g*1.3))),E=1408*(.08+x*.84);m===0?i.moveTo(_,E):i.lineTo(_,E)}i.stroke(),i.restore()}}else{for(let p=0;p<240;p++){const g=p*197.3%1024,m=p*353.7%1408,x=p%3+.8;i.fillStyle=p%3===0?"rgba(245, 197, 66, 0.55)":"rgba(0, 240, 255, 0.45)",i.beginPath(),i.arc(g,m,x,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(245, 197, 66, 0.16)",i.lineWidth=2;for(let p=120;p<=440;p+=80)i.beginPath(),i.arc(_n(249,1024),Sn(520,1408),p,0,Math.PI*2),i.stroke()}const l=(p,g,m,x=.72)=>{for(const[_,E]of[[i,.9],[a,x]])_.save(),_.strokeStyle=g,_.globalAlpha=E,_.lineWidth=m,_.lineCap="round",_.lineJoin="round",_.shadowColor=g,_.shadowBlur=m*2.4,_.beginPath(),p.forEach((T,y)=>{const M=_n(T.x,1024),v=Sn(T.y,1408);y===0?_.moveTo(M,v):_.lineTo(M,v)}),_.stroke(),_.restore()};if(r.id==="plasma"){l([{x:136,y:270},{x:158,y:420},{x:196,y:540},{x:186,y:740}],"#38bdf8",8,.65),l([{x:362,y:270},{x:340,y:420},{x:302,y:540},{x:312,y:740}],"#a855f7",8,.65);for(let p=0;p<5;p++){const g=_n(64,1024),m=Sn(346+p*26,1408);for(const x of[i,a])x.save(),x.strokeStyle="#c084fc",x.lineWidth=5,x.globalAlpha=.72,x.beginPath(),x.ellipse(g,m,34,15,0,0,Math.PI*2),x.stroke(),x.restore()}}else if(r.id==="neon-gravity")l([{x:86,y:290},{x:182,y:410},{x:249,y:534},{x:174,y:734}],"#22d3ee",9,.75),l([{x:412,y:290},{x:316,y:410},{x:249,y:534},{x:324,y:734}],"#ec4899",9,.75);else if(r.id==="chillblazer"){l([{x:24,y:356},{x:40,y:396},{x:40,y:560},{x:56,y:624},{x:158,y:760}],"#a855f7",8,.72),l([{x:446,y:378},{x:446,y:576},{x:344,y:760}],"#22d3ee",7,.62),l([{x:406,y:536},{x:300,y:524},{x:190,y:512}],"#22ff66",4,.42);for(const[x,_]of[[48,380],[56,470],[58,568]]){const E=_n(x,1024),T=Sn(_,1408);for(const[y,M]of[[i,.85],[a,.7]])y.save(),y.globalAlpha=M,y.strokeStyle="#ff4500",y.lineWidth=4,y.beginPath(),y.arc(E,T,34,0,Math.PI*2),y.stroke(),y.restore()}const p=_n(249,1024),g=Sn(598,1408);for(const[x,_]of[[i,.92],[a,.82]])x.save(),x.globalAlpha=_,Vi(x,p,g,136,"rgba(34, 255, 102, 0.52)","#22ff66",24),x.restore();for(const[x,_,E]of[[150,628,38],[348,628,38],[249,224,42]]){const T=_n(x,1024),y=Sn(_,1408);Vi(i,T,y,E,"rgba(34, 255, 102, 0.48)","#39ff14",12),Vi(a,T,y,E,"rgba(34, 255, 102, 0.42)","#39ff14",12)}const m=(x,_,E)=>{const T=_n(x,1024),y=Sn(_,1408);for(const[M,v]of[[i,.95],[a,.82]])M.save(),M.translate(T,y),M.rotate(E),M.globalAlpha=v,M.fillStyle="#f5c542",M.strokeStyle="#fff3b0",M.lineWidth=3,M.shadowColor="#f5c542",M.shadowBlur=14,M.beginPath(),M.moveTo(0,-24),M.lineTo(18,10),M.lineTo(7,10),M.lineTo(7,22),M.lineTo(-7,22),M.lineTo(-7,10),M.lineTo(-18,10),M.closePath(),M.fill(),M.stroke(),M.restore()};m(148,366,-.52),m(372,608,.34),m(249,668,0)}else l([{x:120,y:262},{x:84,y:312},{x:132,y:374},{x:88,y:446},{x:112,y:518},{x:180,y:736}],"#00f0ff",8,.7),l([{x:378,y:262},{x:414,y:312},{x:366,y:374},{x:410,y:446},{x:386,y:518},{x:318,y:736}],"#f5c542",8,.65);for(const p of r.zones){const g=_n(p.x,1024),m=Sn(p.y,1408),x=p.radius/Pr*1024*1.35,_="#"+p.color.toString(16).padStart(6,"0");for(const[T,y]of[[i,.92],[a,.72]]){T.save(),T.globalAlpha=y;const M=T.createRadialGradient(g,m,4,g,m,x);M.addColorStop(0,_),M.addColorStop(.5,_+"44"),M.addColorStop(1,"rgba(0,0,0,0)"),T.fillStyle=M,T.beginPath(),T.arc(g,m,x,0,Math.PI*2),T.fill(),T.strokeStyle=_,T.lineWidth=4,T.beginPath(),T.arc(g,m,x*.78,0,Math.PI*2),T.stroke(),T.beginPath(),T.arc(g,m,x*.46,0,Math.PI*2),T.stroke(),T.restore()}i.save(),i.font="800 20px Orbitron, system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle";const E=i.measureText(p.label).width+24;i.fillStyle="rgba(5, 8, 18, 0.85)",i.strokeStyle=_,i.lineWidth=2.5,i.beginPath(),i.roundRect(g-E/2,m+x*.82-14,E,28,8),i.fill(),i.stroke(),i.fillStyle="#f8fafc",i.fillText(p.label,g,m+x*.82),i.restore()}const u=_n(wt.shooterCenterX,1024);for(let p=340;p<=740;p+=56){const g=Sn(p,1408);for(const m of[i,a])m.save(),m.strokeStyle=r.secondaryHex,m.globalAlpha=.42,m.lineWidth=4,m.beginPath(),m.moveTo(u-14,g+10),m.lineTo(u,g-6),m.lineTo(u+14,g+10),m.stroke(),m.restore()}const h=_n(wt.centerX,1024),d=Sn(842,1408);i.save(),i.textAlign="center",i.font="800 24px Orbitron, system-ui, sans-serif",i.fillStyle=r.primaryHex,i.fillText(r.name,h,d),i.restore();const f=new di(n);f.colorSpace=Rt,f.anisotropy=4;const c=new di(s);return c.colorSpace=Rt,c.anisotropy=4,{colorMap:f,emissiveMap:c,backglassMap:Gg(r),haloMap:Bg()}}const sn=.02,vh=Pr*.5,ho=(No+gh)*.5,Yn=Bi*sn;function nt(r,e,t=0){return new F((r-vh)*sn,t,(e-ho)*sn)}class Vg{constructor(e,t,n){q(this,"renderer");q(this,"scene");q(this,"camera");q(this,"container");q(this,"theme");q(this,"physics");q(this,"pmremGenerator");q(this,"envRenderTarget");q(this,"haloMap");q(this,"ballVisuals",new Map);q(this,"bumperVisuals",new Map);q(this,"targetVisuals",new Map);q(this,"slingshotMats",{});q(this,"slingshotPulse",{left:0,right:0});q(this,"leftFlipperGroup");q(this,"rightFlipperGroup");q(this,"plungerSpringMesh");q(this,"plungerRodMesh");q(this,"animatedSpinners",[]);q(this,"zeroGAuraMesh",null);q(this,"dmdMat",null);q(this,"bongLiquidMat",null);q(this,"bongBubbles",[]);q(this,"bongPulse",0);q(this,"cannonBeamMesh",null);q(this,"cannonBeamCoreMesh",null);q(this,"cannonFlash",0);q(this,"cannonFlashCount",0);q(this,"cannonGroup",null);q(this,"cannonSightMesh",null);q(this,"cannonSweepYaw",0);q(this,"cannonLockYaw",null);q(this,"cannonLockTimer",0);q(this,"cannonBeamLen",1);q(this,"lastCannonTarget",null);q(this,"enemyVisuals",[]);q(this,"sparks",[]);q(this,"sparkGeo",new cn(.055,6,6));q(this,"cameraMode","3d");q(this,"currentCamPos",new F(0,14.5,11.8));q(this,"currentCamLook",new F(0,-.3,.4));q(this,"shakeIntensity",0);q(this,"elapsed",0);q(this,"disposed",!1);this.container=e,this.theme=t,this.physics=n,this.renderer=new ph({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||393,e.clientHeight||851),this.renderer.toneMapping=Lr,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=!1,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new Eo,this.scene.background=new Xe(263436),this.scene.fog=new Dr(263436,.016);const i=(e.clientWidth||393)/(e.clientHeight||851);this.camera=new an(42,i,.1,80),this.pmremGenerator=new Ji(this.renderer),this.envRenderTarget=this.pmremGenerator.fromScene(new mh,.04),this.scene.environment=this.envRenderTarget.texture;const s=kg(t);this.haloMap=s.haloMap,this.setupLights(),this.buildCabinetAndDeck(s.colorMap,s.emissiveMap,s.backglassMap),this.buildInlanesAndSlingshots(),this.buildThemeRails(),this.buildBumpers(),this.buildTargets(),this.buildFlippers(),this.buildPlunger(),this.buildCenterpieces(),this.snapCameraImmediate()}setupLights(){const e=new Qc(14412542,592664,.72);this.scene.add(e);const t=new nh(16777215,1.35);t.position.set(4.5,16,7.5),this.scene.add(t);const n=new $n(this.theme.primaryColor,2.2,22,1.6);n.position.set(-4.6,3.8,-3.5),this.scene.add(n);const i=new $n(this.theme.secondaryColor,2.2,22,1.6);i.position.set(4.6,3.8,2),this.scene.add(i);const s=new $n(this.theme.primaryColor,1.8,16,1.8);s.position.set(0,4.6,-7.2),this.scene.add(s)}buildCabinetAndDeck(e,t,n){const i=Pr*sn,s=xh*sn,a=new ei(i,s),o=new He({map:e,emissive:new Xe(16777215),emissiveMap:t,emissiveIntensity:.75,roughness:.34,metalness:.38}),l=new ie(a,o);l.rotation.x=-Math.PI/2,l.position.set(0,0,0),this.scene.add(l);const u=new _t(i+1,1.6,s+1.1),h=new He({color:this.theme.cabinetColor,metalness:.75,roughness:.32}),d=new ie(u,h);d.position.set(0,-.84,0),this.scene.add(d);const f=new He({color:this.theme.id==="quantum"?1446930:1119524,metalness:.85,roughness:.25}),c=new He({color:this.theme.trimColor,emissive:this.theme.trimColor,emissiveIntensity:this.theme.id==="quantum"?.35:.75,metalness:this.theme.trimMetalness,roughness:.2}),p=new He({color:this.theme.secondaryColor,emissive:this.theme.secondaryColor,emissiveIntensity:.85,metalness:.4,roughness:.2});for(const k of[-1,1]){const G=k*(i*.5+.28),Y=new ie(new _t(.56,1.15,s+.9),f);Y.position.set(G,.38,0),this.scene.add(Y);const K=new ie(new _t(.62,.12,s+.96),c);K.position.set(G,.98,0),this.scene.add(K);const he=new ie(new _t(.08,.14,s-.5),k===-1?p:c);he.position.set(k*(i*.5-.04),.48,0),this.scene.add(he)}const g=new ie(new _t(i+1,1.12,.56),f);g.position.set(0,.35,s*.5+.28),this.scene.add(g);const m=new ie(new _t(i+1.04,.12,.62),c);m.position.set(0,.92,s*.5+.28),this.scene.add(m);const{archCenterX:x,archCenterY:_,archRx:E,archRy:T,dividerX:y}=wt,M=[];for(let k=0;k<=36;k++){const G=Math.PI+Math.PI*k/36,Y=x+Math.cos(G)*E,K=_+Math.sin(G)*T;M.push(nt(Y,K,.26))}const v=new Zn(M),S=new ie(new Nn(v,44,.14,10,!1),c);this.scene.add(S);const b=nt(y,cs,.22),w=nt(y,848,.22),A=b.distanceTo(w),R=new ie(new _t(.18,.42,A),new He({color:3359061,metalness:.9,roughness:.2,emissive:this.theme.secondaryColor,emissiveIntensity:.18}));R.position.set(b.x,.21,(b.z+w.z)*.5),this.scene.add(R);const D=new rn;D.position.set(0,this.theme.id==="chillblazer"?2.65:2.35,-s*.5-.55),D.rotation.x=.22;const L=new ie(new _t(i+1,3.85,.55),f);D.add(L);const N=new ie(new _t(i+1.06,3.92,.42),c);N.position.z=-.02,D.add(N);const H=new ie(new ei(i+.55,3.45),new Wt({map:n}));if(H.position.z=.29,D.add(H),this.theme.id==="chillblazer"){const k=new ie(new _t(i*.78,.74,.24),new He({color:722694,metalness:.85,roughness:.25}));k.position.set(0,-2.18,.34),D.add(k);const G=Hg("CHILLBLAZER");this.dmdMat=new Wt({map:G});const Y=new ie(new ei(i*.73,.56),this.dmdMat);Y.position.set(0,-2.18,.48),D.add(Y)}this.scene.add(D);const O=(k,G,Y,K,he)=>{const Te=nt(k,G,.2),J=nt(Y,K,.2),ae=Te.distanceTo(J),se=Math.atan2(K-G,Y-k),Ce=new ie(new _t(ae,.36,.18),new He({color:1976635,metalness:.85,roughness:.22,emissive:he,emissiveIntensity:.25}));Ce.position.set((Te.x+J.x)*.5,.18,(Te.z+J.z)*.5),Ce.rotation.y=-se,this.scene.add(Ce)};O(wt.leftWallX,738,158,838,this.theme.secondaryColor),O(wt.dividerX,738,340,838,this.theme.primaryColor)}buildInlanesAndSlingshots(){const e=new He({color:14870768,metalness:.95,roughness:.12});for(const t of this.physics.inlaneRails){const n=t.points.map(a=>nt(a.x,a.y,.24)),i=new Zn(n),s=new ie(new Nn(i,18,.085,8,!1),new He({color:13358561,metalness:.92,roughness:.16,emissive:t.side==="left"?this.theme.secondaryColor:this.theme.primaryColor,emissiveIntensity:.35}));this.scene.add(s);for(const a of n){const o=new ie(new yt(.1,.12,.34,12),e);o.position.set(a.x,.17,a.z),this.scene.add(o)}}for(const t of this.physics.slingshotPolygons){const n=new xs,i=nt(t.vertices[0].x,t.vertices[0].y,0);n.moveTo(i.x,-i.z);for(let p=1;p<t.vertices.length;p++){const g=nt(t.vertices[p].x,t.vertices[p].y,0);n.lineTo(g.x,-g.z)}n.closePath();const s=new Ro(n,{depth:.34,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});s.rotateX(-Math.PI/2);const a=this.theme.id==="chillblazer",o=a?2293606:t.side==="left"?this.theme.secondaryColor:this.theme.primaryColor,l=a?16106818:o,u=new He({color:a?730134:1448750,metalness:.72,roughness:.24,emissive:o,emissiveIntensity:.52});this.slingshotMats[t.side]=u;const h=new ie(s,u);h.position.y=.02,this.scene.add(h);const d=[...t.vertices,t.vertices[0]].map(p=>nt(p.x,p.y,.22)),f=new Zn(d),c=new ie(new Nn(f,20,.048,6,!1),new Wt({color:l}));if(this.scene.add(c),a){const p=(t.vertices[0].x+t.vertices[1].x+t.vertices[2].x)/3,g=(t.vertices[0].y+t.vertices[1].y+t.vertices[2].y)/3,m=zg(),x=new ie(new ei(.66,.66),new Wt({map:m,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.rotation.z=t.side==="left"?-.28:.28,x.position.copy(nt(p,g,.43)),this.scene.add(x)}}}buildThemeRails(){const e=new He({color:15857145,metalness:.96,roughness:.1});this.theme.id==="quantum"&&this.buildQuantumRamps();for(const t of this.theme.rails){if((this.theme.id==="quantum"||this.theme.id==="chillblazer")&&t.elevated)continue;const n=t.elevated?.58:.26,i=t.points.map(l=>nt(l.x,l.y,n)),s=new Zn(i),a=new He({color:t.color,emissive:t.color,emissiveIntensity:t.elevated?.72:.45,metalness:.75,roughness:.18,transparent:!!t.elevated,opacity:t.elevated?.72:1}),o=new ie(new Nn(s,Math.max(16,t.points.length*10),t.elevated?.11:.09,10,!1),a);this.scene.add(o);for(const l of[0,i.length-1]){const u=i[l],h=new ie(new yt(.08,.1,n,10),e);h.position.set(u.x,n*.5,u.z),this.scene.add(h)}}}buildQuantumRamps(){const e=new He({color:16106818,emissive:16106818,emissiveIntensity:.3,metalness:.92,roughness:.22}),t=new He({color:61695,emissive:61695,emissiveIntensity:.9,metalness:.35,roughness:.18}),n=new ga({color:12580607,emissive:55551,emissiveIntensity:.12,transparent:!0,opacity:.2,metalness:.05,roughness:.05,side:Ft,depthWrite:!1}),i=vr,s=i.map(c=>nt(c.x,c.y,c.h+Yn)),a=new Zn(s,!1,"catmullrom",.5),o=260,l=.36;this.scene.add(new ie(new Nn(a,o,l,18,!1),n));const u=a.getSpacedPoints(o),h=c=>{const p=u[Math.max(0,c-1)],g=u[Math.min(u.length-1,c+1)],m=g.x-p.x,x=g.z-p.z,_=Math.hypot(m,x)||1;return{x:-x/_,z:m/_}};for(const c of[-1,1]){const p=u.map((g,m)=>{const x=h(m);return new F(g.x+x.x*(l+.015)*c,g.y,g.z+x.z*(l+.015)*c)});this.scene.add(new ie(new Nn(new Zn(p),o,.035,8,!1),t))}const d=a.computeFrenetFrames(o,!1);for(let c=4;c<o-2;c+=11){const p=u[c],g=new ie(new Ct(l+.03,.028,8,28),e),m=d.tangents[c];if(g.quaternion.setFromUnitVectors(new F(0,0,1),m.clone().normalize()),g.position.copy(p),this.scene.add(g),(c-4)%33===0&&p.y>.45){const x=p.y-l*.8,_=new ie(new yt(.04,.065,x,10),e);_.position.set(p.x,x*.5,p.z),this.scene.add(_);const E=new ie(new yt(.1,.11,.05,12),e);E.position.set(p.x,.025,p.z),this.scene.add(E)}}for(const c of[0,jo]){const p=i[c],g=nt(p.x,p.y,p.h+Yn),m=new ie(new Ct(l+.05,.04,8,28),e),x=c===0?a.getTangent(0):a.getTangent(jo/(i.length-1));m.quaternion.setFromUnitVectors(new F(0,0,1),x.clone().normalize()),m.position.copy(g),this.scene.add(m)}{const c=a.getTangent(0).clone().normalize(),p=s[0].clone(),g=new ga({color:14220287,emissive:58879,emissiveIntensity:.35,transparent:!0,opacity:.3,side:Ft,depthWrite:!1,roughness:.05}),m=.62,x=new ie(new yt(l+.02,l+.34,m,24,1,!0),g);x.quaternion.setFromUnitVectors(new F(0,1,0),c),x.position.copy(p).addScaledVector(c,-m*.5+.02),this.scene.add(x);const _=new ie(new Ct(l+.35,.06,8,36),e);_.quaternion.setFromUnitVectors(new F(0,0,1),c),_.position.copy(p).addScaledVector(c,-m+.02),this.scene.add(_);const E=new ie(new Ct(l+.44,.028,6,36),t);E.quaternion.copy(_.quaternion),E.position.copy(_.position),this.scene.add(E);for(const T of[-1,1]){const y=new F(-c.z,0,c.x).normalize(),M=_.position.clone().addScaledVector(y,T*(l+.34)),v=Math.max(.1,M.y),S=new ie(new yt(.035,.055,v,8),e);S.position.set(M.x,v*.5,M.z),this.scene.add(S)}}const f=new Wt({color:61695,transparent:!0,opacity:.8,side:Ft});{const c=i[0].x+10,p=new ie(new bo(.95,32),new Wt({color:61695,transparent:!0,opacity:.22,side:Ft}));p.rotation.x=-Math.PI/2;const g=nt(c,i[0].y+34,.015);p.position.set(g.x,.015,g.z),this.scene.add(p);for(let m=0;m<3;m++){const x=nt(c+14+m*12,i[0].y+62+m*40,.02),_=new xs;_.moveTo(0,-.17),_.lineTo(.16,.1),_.lineTo(.05,.1),_.lineTo(.05,.2),_.lineTo(-.05,.2),_.lineTo(-.05,.1),_.lineTo(-.16,.1),_.closePath();const E=new ie(new Cr(_),new Wt({color:16106818,transparent:!0,opacity:.9,side:Ft}));E.rotation.x=-Math.PI/2,E.rotation.z=.28,E.position.set(x.x,.02,x.z),this.scene.add(E)}}for(const c of[420])for(let p=0;p<2;p++){const g=nt(c,700+p*30,.02),m=new xs;m.moveTo(0,-.13),m.lineTo(.12,.08),m.lineTo(.04,.08),m.lineTo(.04,.16),m.lineTo(-.04,.16),m.lineTo(-.04,.08),m.lineTo(-.12,.08),m.closePath();const x=new ie(new Cr(m),f);x.rotation.x=-Math.PI/2,x.position.set(g.x,.02,g.z),this.scene.add(x)}}buildBumpers(){const e=new He({color:14870768,metalness:.95,roughness:.12});for(const t of this.theme.bumpers){const n=t.radius*sn,i=nt(t.x,t.y,0),s=new rn;s.position.copy(i);const a=t.shape==="hex"?6:24,o=new ie(new yt(n*1.06,n*1.15,.16,a),e);o.position.y=.08,s.add(o);const l=new He({color:t.color,emissive:t.color,emissiveIntensity:.85,metalness:.4,roughness:.2}),u=new ie(new Ct(n*.95,.06,10,a),l);u.rotation.x=Math.PI/2,u.position.y=.26,s.add(u);const h=new He({color:t.shape==="orb"?t.color:1449010,emissive:t.accent,emissiveIntensity:t.shape==="orb"?.65:.55,metalness:t.shape==="orb"?.92:.65,roughness:.18});if(t.shape==="orb"){const d=new ie(new cn(n*.84,20,20),h);d.position.y=.46,s.add(d);const f=new ie(new Ct(n*1.08,.025,8,28),l);f.position.y=.46,f.rotation.x=.9,s.add(f),this.animatedSpinners.push({obj:f,sx:.4,sy:1.8,sz:.6})}else if(t.shape==="cone"){const d=new He({color:16106818,emissive:14260754,emissiveIntensity:.45,metalness:.92,roughness:.16}),f=new ie(new ps(n*.86,.54,16),d);f.position.y=.5,s.add(f);const c=new ie(new cn(n*.22,12,12),l);c.position.y=.78,s.add(c)}else{const d=new ie(new yt(n*.88,n*.96,.26,a),h);d.position.y=.36,s.add(d);const f=new ie(new cn(n*.45,14,14),l);f.position.y=.5,f.scale.y=.55,s.add(f)}if(this.theme.id==="neon-gravity"&&t.label){const d=new yt(n*1.25,n*1.25,.08,6,1,!0),f=new Wt({color:t.color,wireframe:!0,transparent:!0,opacity:.72}),c=new ie(d,f);c.position.y=1.35,c.rotation.x=Math.PI/2,s.add(c),this.animatedSpinners.push({obj:c,sx:0,sy:0,sz:1.2,baseY:1.35,bob:.12})}this.scene.add(s),this.bumperVisuals.set(t.id,{group:s,capMat:h,ringMat:l,pulse:0,baseY:0})}}buildTargets(){for(const e of this.theme.targets){const t=new _t(e.width*sn,.32,e.height*sn*1.15),n=new He({color:e.color,emissive:e.color,emissiveIntensity:.55,metalness:.5,roughness:.22}),i=new ie(t,n),s=nt(e.x,e.y,.16);if(i.position.copy(s),i.rotation.y=-(e.angleDeg*Math.PI)/180,this.theme.id==="chillblazer"){const a=new ie(new ps(.11,.22,10),new He({color:16106818,emissive:16498468,emissiveIntensity:.5,metalness:.92,roughness:.18}));a.position.y=.26,i.add(a)}this.scene.add(i),this.targetVisuals.set(e.id,{mesh:i,mat:n,hit:!1,flash:0})}}buildFlippers(){const e=(i,s)=>{const a=new rn,o=nt(i.pivotX,i.pivotY,.22);a.position.copy(o);const l=i.length*sn,u=i.thickness*sn,h=new He({color:this.theme.id==="quantum"?16106818:1976635,metalness:.88,roughness:.18,emissive:s,emissiveIntensity:.28}),d=new ie(new _t(l,.26,u*.9),h);d.position.x=l*.5,a.add(d);const f=new He({color:s,emissive:s,emissiveIntensity:.82,roughness:.25,metalness:.2}),c=new ie(new _t(l+.04,.14,u*1.06),f);c.position.x=l*.5,a.add(c);const p=new He({color:16317180,metalness:.96,roughness:.1}),g=new ie(new yt(u*.62,u*.68,.34,16),p);a.add(g);const m=new ie(new yt(u*.42,u*.46,.28,14),f);return m.position.x=l,a.add(m),this.scene.add(a),a},t=this.theme.id==="chillblazer"?2293606:this.theme.secondaryColor,n=this.theme.id==="chillblazer"?2293606:this.theme.primaryColor;this.leftFlipperGroup=e(Qt.left,t),this.rightFlipperGroup=e(Qt.right,n)}buildPlunger(){const e=(wt.shooterCenterX-vh)*sn,t=(wt.shooterRestY+34-ho)*sn,n=[],i=7,s=70;for(let u=0;u<=s;u++){const h=u/s,d=h*i*Math.PI*2;n.push(new F(Math.cos(d)*.13,Math.sin(d)*.13,h*1.15))}const a=new Nn(new Zn(n),64,.025,6,!1),o=new He({color:14870768,metalness:.95,roughness:.14});this.plungerSpringMesh=new ie(a,o),this.plungerSpringMesh.position.set(e,.22,t-.15),this.scene.add(this.plungerSpringMesh);const l=new He({color:this.theme.secondaryColor,emissive:this.theme.secondaryColor,emissiveIntensity:.65,metalness:.7,roughness:.2});this.plungerRodMesh=new ie(new yt(.16,.16,.22,16),l),this.plungerRodMesh.rotation.x=Math.PI/2,this.plungerRodMesh.position.set(e,.22,t-.18),this.scene.add(this.plungerRodMesh)}buildCenterpieces(){if(this.theme.id==="plasma"){const e=nt(249,250,.85),t=new rn;t.position.copy(e);const n=new ie(new bs(.32,1),new He({color:12616956,emissive:11032055,emissiveIntensity:.8,wireframe:!0})),i=new ie(new Ct(.55,.04,10,32),new He({color:3718648,emissive:3718648,emissiveIntensity:.8}));t.add(n,i),this.scene.add(t),this.animatedSpinners.push({obj:n,sx:.8,sy:1.5,sz:.4}),this.animatedSpinners.push({obj:i,sx:1.2,sy:.5,sz:.9});const s=new ie(new Ct(.42,.045,10,28),new He({color:12616956,emissive:11032055,emissiveIntensity:.85}));s.position.copy(nt(428,508,.08)),s.rotation.x=Math.PI/2,this.scene.add(s),this.animatedSpinners.push({obj:s,sx:0,sy:0,sz:2.2})}else if(this.theme.id==="neon-gravity"){const e=new rn;e.position.copy(nt(249,416,.55));const t=new ie(new Ct(.62,.035,10,32),new He({color:15485081,emissive:15485081,emissiveIntensity:.8})),n=new ie(new Ct(.45,.035,10,28),new He({color:2282478,emissive:2282478,emissiveIntensity:.8}));e.add(t,n),this.scene.add(e),this.animatedSpinners.push({obj:t,sx:1.3,sy:.9,sz:.4}),this.animatedSpinners.push({obj:n,sx:-.7,sy:1.6,sz:.8});const i=new ie(new Lo(.55,.78,32),new Wt({color:2282478,transparent:!0,opacity:.25,side:Ft}));i.rotation.x=-Math.PI/2,i.position.copy(nt(249,534,.04)),this.scene.add(i),this.zeroGAuraMesh=i}else if(this.theme.id==="chillblazer"){const e=new rn;e.position.copy(nt(112,294,.04));const t=new ga({color:8843180,emissive:2293606,emissiveIntensity:.28,transparent:!0,opacity:.36,metalness:.08,roughness:.06,side:Ft,depthWrite:!1});this.bongLiquidMat=new He({color:2293606,emissive:3800852,emissiveIntensity:1.05,roughness:.15,metalness:.2,transparent:!0,opacity:.85});const n=new ie(new cn(.46,22,18),t);n.scale.set(1,.86,1),n.position.y=.42,e.add(n);const i=new ie(new cn(.36,18,16),this.bongLiquidMat);i.scale.set(1,.72,1),i.position.y=.32,e.add(i);const s=new ie(new yt(.17,.21,1.12,20,1,!0),t);s.position.y=1.24,e.add(s);const a=new He({color:3800852,emissive:2293606,emissiveIntensity:.9,metalness:.3,roughness:.2}),o=new ie(new Ct(.19,.045,10,22),a);o.rotation.x=Math.PI/2,o.position.y=1.8,e.add(o);const l=new ie(new yt(.055,.055,.56,12),t);l.position.set(.36,.62,.14),l.rotation.z=-.78,e.add(l);const u=new ie(new ps(.13,.18,14),new He({color:16106818,emissive:14260754,emissiveIntensity:.45,metalness:.92,roughness:.18}));u.rotation.z=Math.PI-.78,u.position.set(.56,.82,.14),e.add(u);const h=new Wt({color:12255177,transparent:!0,opacity:.9});for(let k=0;k<8;k++){const G=new ie(new cn(.042+k%3*.014,10,10),h);e.add(G),this.bongBubbles.push({mesh:G,phase:k*.9,speed:.85+k%4*.25,r:.05+k%3*.035})}const d=new ie(new Ct(.58,.042,10,28),a);d.rotation.x=Math.PI/2,d.position.y=.05,e.add(d),this.animatedSpinners.push({obj:d,sx:0,sy:0,sz:1.5});const f=new $n(2293606,2,5.2,1.8);f.position.set(0,1,0),e.add(f),this.scene.add(e);const c=nt(412,536,.44),p=nt(108,506,.42),g=new rn;g.position.copy(c),this.cannonGroup=g,new F().subVectors(p,c).length(),g.lookAt(p);const x=new He({color:13358561,metalness:.94,roughness:.18}),_=new He({color:3359061,metalness:.88,roughness:.26}),E=new He({color:16106818,emissive:14260754,emissiveIntensity:.32,metalness:.92,roughness:.2}),T=new He({color:2293606,emissive:3800852,emissiveIntensity:1.15}),y=new ie(new yt(.24,.3,.36,16),E);y.position.set(0,-.22,0),g.add(y);const M=new ie(new yt(.22,.26,.42,18),_);M.rotation.x=Math.PI/2,M.position.z=-.18,g.add(M);const v=new ie(new yt(.15,.2,.68,18),x);v.rotation.x=Math.PI/2,v.position.z=.28,g.add(v);for(const k of[.1,.32,.54]){const G=new ie(new Ct(.185,.028,8,20),T);G.position.z=k,g.add(G)}const S=new ie(new yt(.2,.14,.16,18),E);S.rotation.x=Math.PI/2,S.position.z=.66,g.add(S);const b=1;this.cannonBeamLen=b;const w=new yt(.16,.1,b,14,1,!0);w.rotateX(Math.PI/2);const A=new Wt({color:2293606,transparent:!0,opacity:0,blending:hi,depthWrite:!1,side:Ft});this.cannonBeamMesh=new ie(w,A),this.cannonBeamMesh.position.z=.66+b*.5,g.add(this.cannonBeamMesh);const R=new yt(.06,.04,b,10,1,!0);R.rotateX(Math.PI/2);const D=new Wt({color:15400944,transparent:!0,opacity:0,blending:hi,depthWrite:!1});this.cannonBeamCoreMesh=new ie(R,D),this.cannonBeamCoreMesh.position.z=.66+b*.5,g.add(this.cannonBeamCoreMesh),this.scene.add(g);const L=new yt(.018,.018,1,6,1,!0);L.rotateX(Math.PI/2),this.cannonSightMesh=new ie(L,new Wt({color:3800852,transparent:!0,opacity:.32,blending:hi,depthWrite:!1})),g.add(this.cannonSightMesh);const N=new ie(new Ct(.62,.04,10,32),new He({color:2293606,emissive:3800852,emissiveIntensity:.78}));N.position.copy(nt(249,576,.05)),N.rotation.x=Math.PI/2,this.scene.add(N),this.animatedSpinners.push({obj:N,sx:0,sy:0,sz:1.3});const H=new He({color:16729344,emissive:16722432,emissiveIntensity:1.5}),O=new He({color:16106818,emissive:16726784,emissiveIntensity:.72,metalness:.85,roughness:.2});for(const k of ur){const G=new rn,Y=.42;G.position.copy(nt(k.x,k.y,Y));const K=new He({color:3018853,emissive:9647082,emissiveIntensity:.65,metalness:.78,roughness:.22}),he=new ie(new Po(.3,0),K);G.add(he);for(const J of[-.1,.1]){const ae=new ie(new cn(.062,10,10),H);ae.position.set(J,.06,.24),G.add(ae)}const Te=new ie(new Ct(.38,.032,8,18),O);Te.rotation.x=Math.PI/2.2,G.add(Te),this.scene.add(G),this.enemyVisuals.push({group:G,coreMat:K,ring:Te,alive:!0,hitFlash:0,spawnScale:1,baseY:Y,phase:k.idx*1.4})}}else{const e=new ie(new bs(.54,1),new He({color:16106818,emissive:16106818,emissiveIntensity:.55,metalness:.92,roughness:.18,wireframe:!0}));e.position.copy(nt(249,242,.95)),this.scene.add(e),this.animatedSpinners.push({obj:e,sx:.35,sy:.9,sz:.25,baseY:.95,bob:.08});const t=new ie(new Ct(.54,.04,10,32),new He({color:61695,emissive:61695,emissiveIntensity:.75}));t.position.copy(nt(249,442,.07)),t.rotation.x=Math.PI/2,this.scene.add(t),this.animatedSpinners.push({obj:t,sx:0,sy:0,sz:1.6});const n=new ie(new Ct(.66,.05,10,32),new He({color:16106818,emissive:16106818,emissiveIntensity:.65,metalness:.9,roughness:.2}));n.position.copy(nt(249,588,.07)),n.rotation.x=Math.PI/2,this.scene.add(n),this.animatedSpinners.push({obj:n,sx:0,sy:0,sz:-1.8})}}createBallVisual(e=!1,t=!1){const n=t?7077781:e?16106818:12770815,i=t?2293606:e?14260754:2460159,s=t?3800852:e?16172115:6333946,a=t?2293606:e?16106818:3718648,o=new ie(new cn(Yn,28,28),new He({color:n,metalness:t?.88:e?.92:.94,roughness:t?.14:e?.16:.1,emissive:new Xe(i),emissiveIntensity:t?.46:e?.42:.38}));this.scene.add(o);const l=new Fc({map:this.haloMap,color:s,transparent:!0,opacity:t?.32:e?.3:.28,blending:hi,depthWrite:!1}),u=new Zu(l);u.scale.set(Yn*4.4,Yn*4.4,1),this.scene.add(u);const h=new $n(a,1.05,3.1,2);this.scene.add(h);const d=26,f=d*2,c=new Float32Array(f*3),p=new Float32Array(f*3),g=[];for(let E=0;E<d-1;E++){const T=E*2,y=T+1,M=T+2,v=T+3;g.push(T,y,M,y,v,M)}const m=new Ot;m.setAttribute("position",new xn(c,3)),m.setAttribute("color",new xn(p,3)),m.setIndex(g),m.setDrawRange(0,0);const x=new Wt({vertexColors:!0,transparent:!0,opacity:.4,blending:hi,depthWrite:!1,side:Ft}),_=new ie(m,x);return _.frustumCulled=!1,this.scene.add(_),{mesh:o,halo:u,light:h,trailMesh:_,trailGeo:m,gold:e,green:t}}updateBallTrail(e,t){const n=Math.min(t.length,26);if(n<2){e.trailGeo.setDrawRange(0,0);return}const i=e.trailGeo.getAttribute("position"),s=e.trailGeo.getAttribute("color"),a=Yn*.72;for(let o=0;o<n;o++){const l=t[o],u=t[Math.max(0,o-1)],h=t[Math.min(n-1,o+1)];let d=h.x-u.x,f=h.y-u.y;const c=Math.hypot(d,f)||1;d/=c,f/=c;const p=-f,g=d,m=o/(n-1),x=Yn*.78*Math.pow(m,.75),_=a+(l.h||0),E=nt(l.x,l.y,_),T=o*2;i.setXYZ(T,E.x+p*x,_,E.z+g*x),i.setXYZ(T+1,E.x-p*x,_,E.z-g*x);const y=Math.pow(m,1.45);let M=(.12+.14*m)*y,v=(.38+.38*m)*y,S=(.85+.15*m)*y;e.green?(M=(.12+.16*m)*y,v=(.82+.18*m)*y,S=(.28+.22*m)*y):e.gold&&(M=(.85+.15*m)*y,v=(.58+.2*m)*y,S=(.12+.12*m)*y),s.setXYZ(T,M,v,S),s.setXYZ(T+1,M,v,S)}i.needsUpdate=!0,s.needsUpdate=!0,e.trailGeo.setDrawRange(0,(n-1)*6)}triggerBumperPulse(e,t,n,i){const s=this.bumperVisuals.get(e);s&&(s.pulse=1),this.spawnSparks(t,n,i,10),this.addCameraShake(.08)}triggerSlingshotPulse(e,t,n){this.slingshotPulse[e]=1;const i=e==="left"?this.theme.secondaryColor:this.theme.primaryColor;this.spawnSparks(t,n,i,8),this.addCameraShake(.06)}triggerTargetHit(e,t,n,i){const s=this.targetVisuals.get(e);s&&(s.hit=!0,s.flash=1,s.mesh.position.y=.07),this.spawnSparks(t,n,i,7)}resetTargets(){for(const e of this.targetVisuals.values())e.hit=!1,e.flash=.6,e.mesh.position.y=.16}spawnSparks(e,t,n,i=12){const s=nt(e,t,.28),a=new Wt({color:n});for(let o=0;o<i;o++){const l=Math.random()*Math.PI*2,u=1.8+Math.random()*3.8,h=new ie(this.sparkGeo,a);h.position.copy(s),this.scene.add(h),this.sparks.push({mesh:h,vx:Math.cos(l)*u,vy:1.6+Math.random()*2.8,vz:Math.sin(l)*u,life:0,maxLife:.26+Math.random()*.22})}}triggerBongPulse(){this.bongPulse=1,this.spawnSparks(112,294,2293606,22)}cannonYawTo(e,t){if(!this.cannonGroup)return 0;const n=nt(e,t,.42);return Math.atan2(n.x-this.cannonGroup.position.x,n.z-this.cannonGroup.position.z)}cannonDistTo(e,t){if(!this.cannonGroup)return 1;const n=nt(e,t,.42);return Math.hypot(n.x-this.cannonGroup.position.x,n.z-this.cannonGroup.position.z)}pickCannonTarget(e){if(e.length===0)return null;const t=this.cannonGroup?this.cannonGroup.rotation.y:0;let n=e[0],i=1/0;for(const s of e){const a=Math.abs(this.cannonYawTo(s.x,s.y)-t);a<i&&(i=a,n=s)}return n.idx}fireCannonAt(e){if(this.cannonFlash=1,this.cannonFlashCount++,this.addCameraShake(.16),this.lastCannonTarget=e?e.idx:null,!e||!this.cannonGroup)return;this.cannonLockYaw=this.cannonYawTo(e.x,e.y),this.cannonLockTimer=.75,this.cannonGroup.rotation.set(0,this.cannonLockYaw,0);const t=Math.max(.5,this.cannonDistTo(e.x,e.y)-.62);for(const i of[this.cannonBeamMesh,this.cannonBeamCoreMesh])i&&(i.scale.z=t/this.cannonBeamLen,i.position.z=.66+t*.5);this.spawnSparks(e.x,e.y,2293606,26),this.spawnSparks(e.x,e.y,16106818,16);const n=this.enemyVisuals[e.idx];n&&(n.alive=!1,n.group.visible=!1,n.spawnScale=.01)}celebrateWaveClear(){this.addCameraShake(.26);for(const e of ur)this.spawnSparks(e.x,e.y,16106818,20),this.spawnSparks(e.x+30,e.y,2293606,16)}getCannonInfo(){const e=this.cannonGroup;return{angle:e?Number(e.rotation.y.toFixed(4)):0,target:this.lastCannonTarget,locked:this.cannonLockTimer>0,x:e?Math.round(e.position.x/.02+270):0,y:e?Math.round(e.position.z/.02+535):0}}triggerCosmicCannon(){this.cannonFlash=1,this.cannonFlashCount++,this.addCameraShake(.16),this.spawnSparks(314,497,2293606,18),this.spawnSparks(249,490,16106818,16)}getCannonFlashCount(){return this.cannonFlashCount}triggerEnemyHit(e,t,n){const i=this.enemyVisuals[e];i&&(i.hitFlash=1),this.spawnSparks(t,n,16729344,18),this.addCameraShake(.09)}destroyEnemiesWithLaser(e){for(const t of e){const n=this.enemyVisuals[t.idx];n&&(n.alive=!1,n.group.visible=!1,n.spawnScale=.01),this.spawnSparks(t.x,t.y,2293606,22),this.spawnSparks(t.x,t.y,16106818,14)}}respawnEnemies(){for(const e of this.enemyVisuals)e.alive=!0,e.group.visible=!0,e.spawnScale=.1,e.hitFlash=.7}addCameraShake(e){this.shakeIntensity=Math.min(.24,this.shakeIntensity+e)}setCameraMode(e){this.cameraMode=e}getCameraMode(){return this.cameraMode}getTargetCamera(){const e=this.container.clientWidth||393,t=this.container.clientHeight||851,i=e/t<.78;return this.cameraMode==="high"?i?{pos:new F(0,31.5,8.6),look:new F(0,.4,-.9)}:{pos:new F(0,19.6,5.9),look:new F(0,.4,-.8)}:i?{pos:new F(0,26.4,19.4),look:new F(0,.6,-1.1)}:{pos:new F(0,15.8,12.7),look:new F(0,.5,-1.1)}}snapCameraImmediate(){const e=this.getTargetCamera();this.currentCamPos.copy(e.pos),this.currentCamLook.copy(e.look),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentCamLook)}resize(){if(this.disposed)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}render(e,t){if(this.disposed)return;this.elapsed+=e,this.leftFlipperGroup.rotation.y=-this.physics.leftFlipperAngle,this.rightFlipperGroup.rotation.y=-this.physics.rightFlipperAngle;const n=this.physics.plungerPower;this.plungerSpringMesh.scale.z=1-n*.55;const i=(wt.shooterRestY+34-ho)*sn-.18;this.plungerRodMesh.position.z=i+n*.58;const s=new Set;for(const h of t){s.add(h.id);let d=this.ballVisuals.get(h.id);d||(d=this.createBallVisual(!!h.gold,!!h.green),this.ballVisuals.set(h.id,d));const f=nt(h.body.position.x,h.body.position.y,Yn+(h.height||0));d.mesh.position.copy(f),d.halo.position.set(f.x,f.y+.04,f.z),d.light.position.set(f.x,f.y+.35,f.z),d.mesh.rotation.x+=h.body.velocity.y*e*.55,d.mesh.rotation.z-=h.body.velocity.x*e*.55,this.updateBallTrail(d,h.trail)}for(const[h,d]of this.ballVisuals.entries())s.has(h)||(this.scene.remove(d.mesh,d.halo,d.light,d.trailMesh),d.mesh.geometry.dispose(),d.mesh.material.dispose(),d.halo.material.dispose(),d.trailGeo.dispose(),d.trailMesh.material.dispose(),this.ballVisuals.delete(h));for(const h of this.bumperVisuals.values())if(h.pulse>0){h.pulse=Math.max(0,h.pulse-e*5.2);const d=1+h.pulse*.22;h.group.scale.set(d,1+h.pulse*.35,d),h.ringMat.emissiveIntensity=.85+h.pulse*1.4,h.capMat.emissiveIntensity=.55+h.pulse*1.1}else h.group.scale.set(1,1,1);for(const h of["left","right"])if(this.slingshotPulse[h]>0){this.slingshotPulse[h]=Math.max(0,this.slingshotPulse[h]-e*5.5);const d=this.slingshotMats[h];d&&(d.emissiveIntensity=.52+this.slingshotPulse[h]*1.5)}for(const h of this.targetVisuals.values())h.flash>0&&(h.flash=Math.max(0,h.flash-e*3.5),h.mat.emissiveIntensity=(h.hit?.95:.55)+h.flash*1.2);for(const h of this.animatedSpinners)h.obj.rotation.x+=h.sx*e,h.obj.rotation.y+=h.sy*e,h.obj.rotation.z+=h.sz*e,h.baseY!==void 0&&h.bob&&(h.obj.position.y=h.baseY+Math.sin(this.elapsed*2.6)*h.bob);if(this.zeroGAuraMesh){const h=this.physics.isZeroGActive(),d=this.zeroGAuraMesh.material;d.opacity=h?.52+Math.sin(this.elapsed*8)*.16:.18+Math.sin(this.elapsed*2.5)*.06;const f=h?1.18+Math.sin(this.elapsed*6)*.08:1;this.zeroGAuraMesh.scale.set(f,f,1)}if(this.dmdMat){const h=.88+.12*Math.sin(this.elapsed*4.2);this.dmdMat.color.setRGB(h,h*.96,h*.92)}if(this.bongBubbles.length>0){this.bongPulse>0&&(this.bongPulse=Math.max(0,this.bongPulse-e*1.8)),this.bongLiquidMat&&(this.bongLiquidMat.emissiveIntensity=1+Math.sin(this.elapsed*3.2)*.2+this.bongPulse*1.4);const h=1+this.bongPulse*2.2;for(const d of this.bongBubbles){const f=(this.elapsed*d.speed*h+d.phase)%1.45/1.45;d.mesh.position.set(Math.cos(this.elapsed*2.4+d.phase)*d.r,.22+f*1.38,Math.sin(this.elapsed*2.1+d.phase)*d.r);const c=.65+Math.sin(f*Math.PI)*.55;d.mesh.scale.setScalar(c)}}if(this.cannonGroup){if(this.cannonLockTimer>0&&this.cannonLockYaw!==null)this.cannonLockTimer=Math.max(0,this.cannonLockTimer-e),this.cannonGroup.rotation.set(0,this.cannonLockYaw,0),this.cannonLockTimer===0&&(this.cannonSweepYaw=this.cannonLockYaw);else{const h=ur.map(x=>this.cannonYawTo(x.x,x.y)),d=Math.min(...h)-.06,f=Math.max(...h)+.06,c=(d+f)*.5,p=(f-d)*.5,g=c+p*Math.sin(this.elapsed*1.35),m=Math.min(1,e*3);this.cannonSweepYaw+=(g-this.cannonSweepYaw)*m,this.cannonGroup.rotation.set(0,this.cannonSweepYaw,0)}if(this.cannonSightMesh){const h=Math.sin(this.cannonGroup.rotation.y),d=nt(30,0,0).x,f=h<-.05?Math.min(9,(d-this.cannonGroup.position.x)/h):6;this.cannonSightMesh.scale.z=Math.max(.5,f-.66),this.cannonSightMesh.position.z=.66+this.cannonSightMesh.scale.z*.5,this.cannonSightMesh.material.opacity=.22+.12*Math.sin(this.elapsed*5)}}if(this.cannonBeamMesh&&this.cannonBeamCoreMesh)if(this.cannonFlash>0){this.cannonFlash=Math.max(0,this.cannonFlash-e*1.65);const h=this.cannonBeamMesh.material,d=this.cannonBeamCoreMesh.material;h.opacity=this.cannonFlash*.78,d.opacity=this.cannonFlash*.95;const f=.75+this.cannonFlash*.65;this.cannonBeamMesh.scale.set(f,f,1)}else this.cannonBeamMesh.material.opacity=0,this.cannonBeamCoreMesh.material.opacity=0;if(this.enemyVisuals.length>0)for(const h of this.enemyVisuals){if(!h.alive)continue;h.spawnScale<1&&(h.spawnScale=Math.min(1,h.spawnScale+e*3.8)),h.hitFlash>0&&(h.hitFlash=Math.max(0,h.hitFlash-e*4.5));const d=h.spawnScale*(1+h.hitFlash*.25);h.group.scale.setScalar(d),h.group.position.y=h.baseY+Math.sin(this.elapsed*3.4+h.phase)*.06,h.group.rotation.y=Math.sin(this.elapsed*1.6+h.phase)*.35,h.ring.rotation.z+=e*3.2,h.coreMat.emissiveIntensity=.65+h.hitFlash*1.5}for(let h=this.sparks.length-1;h>=0;h--){const d=this.sparks[h];if(d.life+=e,d.life>=d.maxLife){this.scene.remove(d.mesh),this.sparks.splice(h,1);continue}d.vy-=9.5*e,d.mesh.position.x+=d.vx*e,d.mesh.position.y=Math.max(.05,d.mesh.position.y+d.vy*e),d.mesh.position.z+=d.vz*e;const f=1-d.life/d.maxLife;d.mesh.scale.setScalar(f)}const a=this.getTargetCamera(),o=Math.min(1,e*6.5);this.currentCamPos.lerp(a.pos,o),this.currentCamLook.lerp(a.look,o);let l=0,u=0;this.shakeIntensity>.002?(l=(Math.random()-.5)*this.shakeIntensity,u=(Math.random()-.5)*this.shakeIntensity,this.shakeIntensity*=Math.pow(.04,e)):this.shakeIntensity=0,this.camera.position.set(this.currentCamPos.x+l,this.currentCamPos.y+u,this.currentCamPos.z),this.camera.lookAt(this.currentCamLook),this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0;for(const e of this.sparks)this.scene.remove(e.mesh);this.sparks=[],this.sparkGeo.dispose(),this.scene.traverse(e=>{if(e instanceof ie){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n&&typeof n.dispose=="function"&&n.dispose()}}),this.haloMap.dispose(),this.envRenderTarget.dispose(),this.pmremGenerator.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}class Wg{constructor(e,t,n){q(this,"theme");q(this,"physics");q(this,"view");q(this,"audio");q(this,"onHudUpdate");q(this,"score",0);q(this,"bestScore",0);q(this,"ballNumber",1);q(this,"totalBalls",3);q(this,"multiplier",1);q(this,"ballSaveRemaining",0);q(this,"targetsHitSet",new Set);q(this,"energyPct",20);q(this,"eventText","PULL PLUNGER TO LAUNCH");q(this,"eventTimer",0);q(this,"gameOver",!1);q(this,"multiballCooldown",0);q(this,"enemyRespawnTimer",0);q(this,"rafId",0);q(this,"lastFrameMs",0);q(this,"accumulator",0);q(this,"disposed",!1);q(this,"rampLevels",{left:1,right:1});q(this,"loop",e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(.001,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;const n=1/60;for(this.accumulator+=t;this.accumulator>=n;)this.physics.stepFixed(n),this.accumulator-=n;if(this.ballSaveRemaining>0&&!this.physics.hasBallInShooter()){const i=Math.ceil(this.ballSaveRemaining);this.ballSaveRemaining=Math.max(0,this.ballSaveRemaining-t),Math.ceil(this.ballSaveRemaining)!==i&&this.emitHud()}this.multiballCooldown>0&&(this.multiballCooldown=Math.max(0,this.multiballCooldown-t)),this.tickEnemyRespawn(t),this.eventTimer>0&&(this.eventTimer-=t,this.eventTimer<=0&&!this.gameOver&&(this.eventText=this.physics.hasBallInShooter()?"HOLD LAUNCH TO SHOOT":this.theme.badgeText,this.emitHud())),this.view.render(t,this.physics.balls)});this.theme=Kt[t],this.onHudUpdate=n,this.bestScore=uo(t),this.audio=this.theme.createAudio(),this.physics=new fo(this.theme,{onBumperHit:(i,s,a,o,l,u)=>this.handleBumperHit(i,s,a,o,l,u),onSlingshotHit:(i,s,a)=>this.handleSlingshotHit(i,s,a),onTargetHit:(i,s,a,o)=>this.handleTargetHit(i,s,a,o),onZoneTrigger:(i,s)=>this.handleZoneTrigger(i,s),onBallDrained:(i,s)=>this.handleBallDrained(s),onLaunch:i=>this.handleLaunch(i),onRampRide:i=>this.handleRampRide(i.side,i.label),onRampComplete:i=>this.handleRampComplete(i.label),onEnemyHit:(i,s,a)=>this.handleEnemyHit(i,s,a)}),this.view=new Vg(e,this.theme,this.physics),this.startNewGame(),this.exposeDebugHook(),this.lastFrameMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}exposeDebugHook(){window.__PINBALL_3D__={tableId:this.theme.id,getState:()=>({tableId:this.theme.id,score:this.score,bestScore:this.bestScore,ballNumber:this.ballNumber,multiplier:this.multiplier,cameraMode:this.view.getCameraMode(),ballCount:this.physics.balls.length,enemiesAlive:this.physics.getAliveEnemyCount(),balls:this.physics.balls.map(e=>({id:e.id,x:e.body.position.x,y:e.body.position.y,vx:e.body.velocity.x,vy:e.body.velocity.y,inPlayfield:e.inPlayfield,trailLen:e.trail.length,riding:!!e.ride,gold:!!e.gold,green:!!e.green,height:Number(e.height.toFixed(3))}))}),launchNow:(e=.85)=>{this.physics.plungerPower=e,this.physics.releasePlunger()},flipLeft:e=>this.setLeftFlipper(e),flipRight:e=>this.setRightFlipper(e),toggleCamera:()=>this.toggleCameraMode(),testDropBall:(e,t)=>{this.physics.clearAllBalls(),this.ballSaveRemaining=0,this.gameOver=!1,this.physics.spawnBallInPlayfield(e,t,.25,.4)},triggerMultiballTest:()=>this.triggerMultiball(),shootRampTest:e=>{this.physics.clearAllBalls(),this.ballSaveRemaining=30,this.gameOver=!1;const t=this.theme.id==="chillblazer"?96:e==="left"?78:420;this.physics.spawnBallInPlayfield(t,720,0,-17)},restitutionInfo:()=>this.physics.getRestitutionInfo(),slingStats:()=>({kicks:this.physics.slingshotKicks,backTouches:this.physics.slingshotBackTouches}),dropBallVel:(e,t,n,i)=>{this.physics.clearAllBalls(),this.ballSaveRemaining=30,this.gameOver=!1,this.physics.spawnBallInPlayfield(e,t,n,i)},flippers:(e,t)=>{this.physics.leftFlipperPressed=e,this.physics.rightFlipperPressed=t},cannonFlashes:()=>this.view.getCannonFlashCount(),fireLaserTest:()=>this.fireCosmicLaser(),cannonInfo:()=>this.view.getCannonInfo(),enemies:()=>this.physics.enemies.map(e=>({idx:e.idx,x:e.x,y:e.y,alive:e.alive})),stepSim:e=>{const t=.016666666666666666;for(let n=0;n<e;n++)this.physics.stepFixed(t),this.tickEnemyRespawn(t)}}}startNewGame(){this.score=0,this.ballNumber=1,this.multiplier=1,this.targetsHitSet.clear(),this.view.resetTargets(),this.energyPct=20,this.gameOver=!1,this.ballSaveRemaining=0,this.enemyRespawnTimer=0,this.physics.respawnAllEnemies(),this.view.respawnEnemies(),this.physics.clearAllBalls(),this.physics.spawnBallInShooter(),this.setEvent("BALL 1 READY · HOLD LAUNCH"),this.emitHud()}addScore(e){const t=Math.floor(e*this.multiplier);this.score+=t,this.score>this.bestScore&&(this.bestScore=Fh(this.theme.id,this.score))}setEvent(e,t=2.4){this.eventText=e,this.eventTimer=t}handleLaunch(e){this.audio.unlock(),this.audio.plungerLaunch(e),this.ballSaveRemaining=this.theme.ballSaveSeconds,this.setEvent("LAUNCH! BALL SAVE "+this.theme.ballSaveSeconds+"S"),this.emitHud()}handleBumperHit(e,t,n,i,s,a){this.audio.bumperHit(t),this.view.triggerBumperPulse(e,n,i,s),this.addScore(a),this.energyPct=Math.min(100,this.energyPct+6),this.emitHud()}handleSlingshotHit(e,t,n){this.audio.slingshotHit(),this.view.triggerSlingshotPulse(e,t,n),this.addScore(this.theme.scoreScale*8),this.emitHud()}handleTargetHit(e,t,n,i){this.targetsHitSet.add(e),this.audio.targetHit(this.targetsHitSet.size),this.view.triggerTargetHit(e,t,n,i),this.addScore(this.theme.scoreScale*15),this.energyPct=Math.min(100,this.energyPct+8),this.targetsHitSet.size>=this.theme.targets.length?(this.targetsHitSet.clear(),this.view.resetTargets(),this.multiplier=Math.min(8,this.multiplier+1),this.addScore(this.theme.scoreScale*100),this.setEvent("ALL TARGETS! "+this.multiplier+"X MULTIBALL!",3.2),this.triggerMultiball()):this.theme.id==="chillblazer"&&this.targetsHitSet.size%3===0?this.fireCosmicLaser():this.setEvent("TARGET "+this.targetsHitSet.size+"/"+this.theme.targets.length),this.emitHud()}handleEnemyHit(e,t,n){this.audio.enemyHit?.(e),this.view.triggerEnemyHit(e,t,n),this.addScore(this.theme.scoreScale*15),this.energyPct=Math.min(100,this.energyPct+8),this.setEvent("ENEMY DRONE HIT! +15M",1.5),this.emitHud()}fireCosmicLaser(){if(this.theme.id!=="chillblazer")return;if(this.enemyRespawnTimer>0){this.view.fireCannonAt(null),this.emitHud();return}const e=this.view.pickCannonTarget(this.physics.enemies.filter(s=>s.alive));if(e===null){this.view.fireCannonAt(null);return}const t=this.physics.destroyEnemy(e);this.audio.laserZapEnemies?.(1),t&&this.view.fireCannonAt(t),this.addScore(this.theme.scoreScale*50);const n=this.physics.getAliveEnemyCount(),i=3-n;n===0?(this.addScore(this.theme.scoreScale*150),this.enemyRespawnTimer=2.5,this.view.celebrateWaveClear(),this.setEvent("ALL 3 DESTROYED! +150M WAVE CLEAR!",2.6)):this.setEvent("LASER HIT! "+i+"/3 WALL ENEMY DESTROYED! +50M",2.2),this.emitHud()}tickEnemyRespawn(e){this.enemyRespawnTimer>0&&(this.enemyRespawnTimer-=e,this.enemyRespawnTimer<=0&&(this.enemyRespawnTimer=0,this.physics.respawnAllEnemies(),this.view.respawnEnemies(),this.gameOver||(this.setEvent("NEW ENEMY WAVE! CHARGE LASER!",2),this.emitHud())))}handleRampRide(e,t){const n=this.rampLevels[e];this.rampLevels[e]=Math.min(9,n+1),this.audio.zoneHit("ramp"),this.addScore(this.theme.scoreScale*25*n),this.energyPct=Math.min(100,this.energyPct+10),this.view.addCameraShake(.05),this.setEvent(t+" LEVEL "+n+"!",2.2),this.emitHud()}handleRampComplete(e){this.theme.id==="quantum"?(this.setEvent(e+" RUN COMPLETE! GOLD MULTIBALL!",3),this.triggerMultiball(),this.emitHud()):this.theme.id==="chillblazer"&&(this.multiplier=Math.min(8,this.multiplier+1),this.addScore(this.theme.scoreScale*80),this.view.triggerCosmicCannon(),this.setEvent(e+" COMPLETE! COSMIC CANNON!",2.8),this.emitHud())}handleZoneTrigger(e,t){this.audio.zoneHit(e.kind),this.view.spawnSparks(e.x,e.y,e.color,16),this.view.addCameraShake(.1),this.addScore(e.score),this.energyPct=Math.min(100,this.energyPct+18),e.kind==="wormhole"?(this.multiplier=Math.min(8,this.multiplier+1),this.physics.captureBallInWormhole(t,e.x,e.y,.6),this.setEvent("WORMHOLE LOCK! "+this.multiplier+"X BOOST")):e.kind==="core"&&this.theme.id==="neon-gravity"?(this.physics.captureBallForGravityEject(t,e.x,e.y,.4),this.audio.slingshotHit(),this.view.spawnSparks(e.x,e.y,e.color,28),this.setEvent("GRAVITY EJECT!",2.2)):e.kind==="zerog"?(this.physics.activateZeroG(7.5),this.setEvent("ZERO-G FIELD ACTIVE!")):e.kind==="gate"&&this.theme.id==="quantum"?(this.multiplier=Math.min(8,this.multiplier+1),this.setEvent("ENTANGLED GATE "+this.multiplier+"X! GOLD MULTIBALL!",3),this.triggerMultiball()):e.kind==="gate"?(this.multiplier=Math.min(8,this.multiplier+1),this.setEvent("ENTANGLED GATE "+this.multiplier+"X!")):e.id==="cb_cannon_trigger"?this.fireCosmicLaser():e.kind==="bong"?(this.view.triggerBongPulse(),this.fireCosmicLaser(),this.setEvent("COSMIC KUSH MULTIBALL!",3.2),this.triggerMultiball()):e.kind==="collapse"?(this.setEvent("COLLAPSE WELL GOLD MULTIBALL!",3),this.triggerMultiball()):e.kind==="core"&&this.energyPct>=75&&this.multiballCooldown<=0?(this.energyPct=20,this.setEvent(e.label+" MULTIBALL!",3.2),this.triggerMultiball()):this.setEvent(e.label+"!"),this.emitHud()}triggerMultiball(){const e=this.theme.id==="quantum"||this.theme.id==="chillblazer"?4:3;if(this.physics.balls.length>=e)return;this.multiballCooldown=10,this.audio.multiball(),this.view.addCameraShake(.18),this.view.spawnSparks(wt.centerX,460,this.theme.primaryColor,26),this.theme.id==="chillblazer"&&this.view.triggerCosmicCannon();const t=Math.min(e-1,e-this.physics.balls.length),n=this.theme.id==="quantum",i=this.theme.id==="chillblazer",s=[-6.5,6.5,0];for(let a=0;a<t;a++)this.physics.spawnBallInPlayfield(wt.centerX+(a===0?-18:a===1?18:0),440+(a===2?-40:0),s[a],a===2?-12:-9.5,n,i)}handleBallDrained(e){if(e>0){this.emitHud();return}if(this.ballSaveRemaining>0){this.audio.ballSave(),this.setEvent("BALL SAVED! RE-LAUNCH",2.6),this.physics.spawnBallInShooter(),this.emitHud();return}this.audio.drain(),this.ballNumber<this.totalBalls?(this.ballNumber++,this.multiplier=1,this.physics.spawnBallInShooter(),this.setEvent("BALL "+this.ballNumber+" READY · HOLD LAUNCH",2.8)):(this.gameOver=!0,this.setEvent("GAME OVER · TAP REPLAY",10)),this.emitHud()}setLeftFlipper(e){this.audio.unlock(),e&&!this.physics.leftFlipperPressed?this.audio.flipperUp():!e&&this.physics.leftFlipperPressed&&this.audio.flipperDown(),this.physics.leftFlipperPressed=e}setRightFlipper(e){this.audio.unlock(),e&&!this.physics.rightFlipperPressed?this.audio.flipperUp():!e&&this.physics.rightFlipperPressed&&this.audio.flipperDown(),this.physics.rightFlipperPressed=e}startPlunger(){if(this.audio.unlock(),this.gameOver){this.startNewGame();return}this.physics.hasBallInShooter()?this.physics.plungerCharging=!0:this.nudge()}endPlunger(){this.physics.plungerCharging&&this.physics.releasePlunger()}nudge(e=0){this.audio.unlock(),this.audio.nudge(),this.physics.nudgeTable(e),this.view.addCameraShake(.11),this.setEvent("TABLE NUDGE!",1.1),this.emitHud()}toggleCameraMode(){const e=this.view.getCameraMode()==="3d"?"high":"3d";return this.view.setCameraMode(e),this.emitHud(),e}toggleMute(){const e=this.audio.toggleMute();return this.emitHud(),e}resize(){this.view.resize()}emitHud(){this.onHudUpdate({tableId:this.theme.id,score:this.score,bestScore:this.bestScore,ballNumber:this.ballNumber,totalBalls:this.totalBalls,multiplier:this.multiplier,activeBalls:this.physics.balls.length,ballInShooter:this.physics.hasBallInShooter(),ballSaveRemaining:Math.ceil(this.ballSaveRemaining),targetsHit:this.targetsHitSet.size,targetsTotal:this.theme.targets.length,energyPct:Math.round(this.energyPct),zeroGActive:this.physics.isZeroGActive(),eventText:this.eventText,gameOver:this.gameOver,cameraMode:this.view.getCameraMode(),muted:this.audio.isMuted()})}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.audio.dispose?.(),this.physics.dispose(),this.view.dispose()}}class Xg{constructor(e){q(this,"renderer");q(this,"scene");q(this,"camera");q(this,"container");q(this,"pmrem");q(this,"envRT");q(this,"cabinetGroup",new rn);q(this,"trimMat");q(this,"secondaryMat");q(this,"coreMesh");q(this,"ringMesh");q(this,"rimLight1");q(this,"rimLight2");q(this,"orbBall");q(this,"targetPrimary",new Xe(Kt.plasma.primaryColor));q(this,"targetSecondary",new Xe(Kt.plasma.secondaryColor));q(this,"rafId",0);q(this,"lastMs",0);q(this,"elapsed",0);q(this,"disposed",!1);q(this,"loop",e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const n=Math.min(1,t*4.5);this.trimMat.color.lerp(this.targetPrimary,n),this.trimMat.emissive.lerp(this.targetPrimary,n),this.secondaryMat.color.lerp(this.targetSecondary,n),this.secondaryMat.emissive.lerp(this.targetSecondary,n),this.rimLight1.color.lerp(this.targetPrimary,n),this.rimLight2.color.lerp(this.targetSecondary,n),this.coreMesh.material.emissive.lerp(this.targetPrimary,n),this.cabinetGroup.rotation.y=Math.sin(this.elapsed*.45)*.55,this.coreMesh.rotation.y+=t*1.1,this.coreMesh.rotation.x+=t*.5,this.ringMesh.rotation.z+=t*.9;const i=this.elapsed*1.9;this.orbBall.position.set(Math.cos(i)*1.05,.52,.45+Math.sin(i)*1.05),this.renderer.render(this.scene,this.camera)});this.container=e,this.renderer=new ph({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||393,e.clientHeight||851),this.renderer.toneMapping=Lr,this.renderer.toneMappingExposure=1.15,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new Eo,this.scene.background=new Xe(263436),this.scene.fog=new Dr(263436,.04);const t=(e.clientWidth||393)/(e.clientHeight||851);this.camera=new an(42,t,.1,60),this.camera.position.set(0,4.4,8.6),this.camera.lookAt(0,.2,0),this.pmrem=new Ji(this.renderer),this.envRT=this.pmrem.fromScene(new mh,.04),this.scene.environment=this.envRT.texture,this.buildShowcase(),this.lastMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}buildShowcase(){const e=new Qc(14412542,592664,.65);this.scene.add(e);const t=new nh(16777215,1.2);t.position.set(4,9,6),this.scene.add(t),this.rimLight1=new $n(Kt.plasma.primaryColor,3,18),this.rimLight1.position.set(-4,3,2),this.scene.add(this.rimLight1),this.rimLight2=new $n(Kt.plasma.secondaryColor,3,18),this.rimLight2.position.set(4,3,-2),this.scene.add(this.rimLight2),this.trimMat=new He({color:Kt.plasma.primaryColor,emissive:Kt.plasma.primaryColor,emissiveIntensity:.72,metalness:.88,roughness:.2}),this.secondaryMat=new He({color:Kt.plasma.secondaryColor,emissive:Kt.plasma.secondaryColor,emissiveIntensity:.75,metalness:.6,roughness:.2});const n=new He({color:724506,metalness:.82,roughness:.28}),i=new ie(new _t(3.4,.65,5.4),n);this.cabinetGroup.add(i);for(const l of[-1,1]){const u=new ie(new _t(.18,.26,5.46),l<0?this.secondaryMat:this.trimMat);u.position.set(l*1.72,.36,0),this.cabinetGroup.add(u)}const s=new ie(new _t(3.45,2.2,.45),n);s.position.set(0,1.35,-2.55),this.cabinetGroup.add(s);const a=new ie(new _t(3.55,2.28,.35),this.trimMat);a.position.set(0,1.35,-2.58),this.cabinetGroup.add(a);const o=[[-.75,-.75],[.75,-.75],[0,.1]];for(const[l,u]of o){const h=new ie(new yt(.28,.32,.26,16),this.secondaryMat);h.position.set(l,.46,u),this.cabinetGroup.add(h)}this.coreMesh=new ie(new bs(.55,1),new He({color:16777215,emissive:Kt.plasma.primaryColor,emissiveIntensity:.7,wireframe:!0})),this.coreMesh.position.set(0,1.35,-.2),this.cabinetGroup.add(this.coreMesh),this.ringMesh=new ie(new Ct(1.05,.045,10,36),this.secondaryMat),this.ringMesh.position.set(0,.42,.5),this.ringMesh.rotation.x=Math.PI/2,this.cabinetGroup.add(this.ringMesh),this.orbBall=new ie(new cn(.18,22,22),new He({color:12770815,metalness:.94,roughness:.1,emissive:2460159,emissiveIntensity:.38})),this.cabinetGroup.add(this.orbBall);for(const l of[-1,1]){const u=new ie(new _t(.95,.16,.2),this.trimMat);u.position.set(l*.58,.42,1.85),u.rotation.y=l*-.45,this.cabinetGroup.add(u)}this.cabinetGroup.rotation.x=.16,this.cabinetGroup.position.y=.35,this.scene.add(this.cabinetGroup)}setPreviewTable(e){const t=Kt[e];this.targetPrimary.setHex(t.primaryColor),this.targetSecondary.setHex(t.secondaryColor)}resize(){if(this.disposed)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.scene.traverse(e=>{if(e instanceof ie){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n?.dispose?.()}}),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}function cr(r){return Math.floor(r).toLocaleString("en-US")}function lc(){const r=window.location.hash.replace(/^#/,"").trim().toLowerCase(),e=new URLSearchParams(window.location.search).get("table")?.trim().toLowerCase()??"",t=r||e;return t==="plasma"||t==="neon-gravity"||t==="quantum"||t==="chillblazer"?t:null}class qg{constructor(e){q(this,"root");q(this,"hubShowcase",null);q(this,"activeTable",null);q(this,"activeTableId",null);q(this,"fullscreenTried",!1);q(this,"actionPointerActive",!1);q(this,"actionReleaseCleanup",null);q(this,"leftPointers",new Set);q(this,"rightPointers",new Set);q(this,"scoreEl",null);q(this,"bestEl",null);q(this,"ballEl",null);q(this,"multEl",null);q(this,"tickerEl",null);q(this,"camBtn",null);q(this,"sfxBtn",null);q(this,"actionBtn",null);q(this,"gameOverOverlay",null);q(this,"gameOverScoreEl",null);q(this,"handleResize",()=>{this.hubShowcase?.resize(),this.activeTable?.resize()});q(this,"handleHashChange",()=>{const e=lc();e&&e!==this.activeTableId?this.openTable(e,!1):!e&&this.activeTableId!==null&&this.openHub(!1)});q(this,"handleKeyDown",e=>{if(!this.activeTable||e.repeat)return;const t=e.key.toLowerCase();t==="z"||t==="arrowleft"||t==="a"?(e.preventDefault(),this.activeTable.setLeftFlipper(!0)):t==="/"||t==="arrowright"||t==="d"?(e.preventDefault(),this.activeTable.setRightFlipper(!0)):t===" "||t==="arrowdown"?(e.preventDefault(),this.activeTable.startPlunger()):t==="shift"||t==="w"||t==="arrowup"?(e.preventDefault(),this.activeTable.nudge()):t==="c"?this.activeTable.toggleCameraMode():t==="m"&&this.activeTable.toggleMute()});q(this,"handleKeyUp",e=>{if(!this.activeTable)return;const t=e.key.toLowerCase();t==="z"||t==="arrowleft"||t==="a"?this.activeTable.setLeftFlipper(!1):t==="/"||t==="arrowright"||t==="d"?this.activeTable.setRightFlipper(!1):(t===" "||t==="arrowdown")&&this.activeTable.endPlunger()});this.root=e,window.addEventListener("resize",this.handleResize),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("hashchange",this.handleHashChange);const t=lc();t?this.openTable(t,!1):this.openHub(!1)}tryAutoFullscreen(){if(!this.fullscreenTried){this.fullscreenTried=!0;try{const e=document.documentElement;!document.fullscreenElement&&e.requestFullscreen&&e.requestFullscreen().catch(()=>{})}catch{}}}toggleFullscreen(){try{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}}teardownCurrent(){this.actionReleaseCleanup?.(),this.actionReleaseCleanup=null,this.actionPointerActive=!1,this.leftPointers.clear(),this.rightPointers.clear(),this.hubShowcase&&(this.hubShowcase.dispose(),this.hubShowcase=null),this.activeTable&&(this.activeTable.dispose(),this.activeTable=null),this.activeTableId=null,this.scoreEl=null,this.bestEl=null,this.ballEl=null,this.multEl=null,this.tickerEl=null,this.camBtn=null,this.sfxBtn=null,this.actionBtn=null,this.gameOverOverlay=null,this.gameOverScoreEl=null,this.root.innerHTML=""}openHub(e=!0){this.teardownCurrent(),e&&window.location.hash&&history.replaceState(null,"",window.location.pathname+window.location.search);const t=document.createElement("div");t.className="hub-screen";const n=document.createElement("div");n.className="hub-canvas-layer",t.appendChild(n);const i=document.createElement("div");i.className="hub-ui";const s=document.createElement("header");s.className="hub-header",s.innerHTML='<div class="hub-badge">3D WEBGL ARCADE · THREE.JS</div><h1 class="hub-title">PINBALL ARCADE</h1><p class="hub-sub">Choose your 3D cabinet — tap any table to play</p>',i.appendChild(s);const a=document.createElement("div");a.className="hub-cards";for(const o of Uh){const l=Kt[o],u=uo(o),h=document.createElement("div");h.className="table-card",h.dataset.table=o,h.style.setProperty("--primary",l.primaryHex),h.style.setProperty("--secondary",l.secondaryHex),h.innerHTML='<div class="card-top"><span class="card-pill">'+l.badgeText+'</span><span class="card-best">BEST <strong>'+cr(u)+'</strong></span></div><h2 class="card-title">'+l.name+'</h2><p class="card-tagline">'+l.tagline+'</p><div class="card-footer"><span class="card-sub">'+l.subtitle+'</span><button class="play-btn" type="button">PLAY 3D ▶</button></div>',h.addEventListener("pointerenter",()=>this.hubShowcase?.setPreviewTable(o)),h.addEventListener("click",()=>{this.tryAutoFullscreen(),this.openTable(o,!0)}),a.appendChild(h)}i.appendChild(a),t.appendChild(i),this.root.appendChild(t),this.hubShowcase=new Xg(n)}openTable(e,t=!0){if(this.teardownCurrent(),this.activeTableId=e,t){const c="#"+e;window.location.hash!==c&&history.replaceState(null,"",c)}const n=Kt[e],i=document.createElement("div");i.className="game-screen",i.style.setProperty("--primary",n.primaryHex),i.style.setProperty("--secondary",n.secondaryHex);const s=document.createElement("div");s.className="stage-3d",i.appendChild(s);const a=document.createElement("div");a.className="touch-layer",a.addEventListener("pointerdown",c=>{c.preventDefault(),this.tryAutoFullscreen();const p=a.getBoundingClientRect();c.clientX-p.left<p.width*.5?(this.leftPointers.add(c.pointerId),this.activeTable?.setLeftFlipper(!0)):(this.rightPointers.add(c.pointerId),this.activeTable?.setRightFlipper(!0));try{a.setPointerCapture(c.pointerId)}catch{}});const o=c=>{this.leftPointers.delete(c.pointerId)&&this.leftPointers.size===0&&this.activeTable?.setLeftFlipper(!1),this.rightPointers.delete(c.pointerId)&&this.rightPointers.size===0&&this.activeTable?.setRightFlipper(!1)};a.addEventListener("pointerup",o),a.addEventListener("pointercancel",o),i.appendChild(a);const l=document.createElement("div");l.className="hud-bar",l.innerHTML='<div class="hud-row hud-row-top"><button class="hud-btn hud-back" type="button" id="btn-tables">◀ TABLES</button><div class="hud-title-wrap"><span class="hud-table-name">'+n.name+'</span><span class="hud-ticker" id="hud-ticker">READY</span></div><div class="hud-actions"><button class="hud-btn" type="button" id="btn-cam">CAM 3D</button><button class="hud-btn" type="button" id="btn-fs" title="Fullscreen">⛶</button><button class="hud-btn" type="button" id="btn-sfx">SFX</button></div></div><div class="hud-row hud-row-stats"><div class="stat-pill"><span class="stat-lbl">SCORE</span><strong id="hud-score">0</strong></div><div class="stat-pill"><span class="stat-lbl">BEST</span><strong id="hud-best">0</strong></div><div class="stat-pill stat-mini"><span class="stat-lbl">BALL</span><strong id="hud-ball">1/3</strong></div><div class="stat-pill stat-mini"><span class="stat-lbl">MULT</span><strong id="hud-mult">1X</strong></div></div>',i.appendChild(l);const u=document.createElement("div");u.className="bottom-bar",u.innerHTML='<div class="flip-hint">◀ L FLIP</div><button class="action-btn" type="button" id="btn-action">HOLD TO LAUNCH</button><div class="flip-hint">R FLIP ▶</div>',i.appendChild(u);const h=document.createElement("div");h.className="gameover-overlay hidden",h.innerHTML='<div class="gameover-card"><div class="gameover-badge">SESSION COMPLETE</div><h2>GAME OVER</h2><div class="gameover-score" id="gameover-score">0</div><div class="gameover-btns"><button class="play-btn" type="button" id="btn-replay">PLAY AGAIN</button><button class="hud-btn" type="button" id="btn-over-tables">◀ ALL TABLES</button></div></div>',i.appendChild(h),this.root.appendChild(i),this.scoreEl=i.querySelector("#hud-score"),this.bestEl=i.querySelector("#hud-best"),this.ballEl=i.querySelector("#hud-ball"),this.multEl=i.querySelector("#hud-mult"),this.tickerEl=i.querySelector("#hud-ticker"),this.camBtn=i.querySelector("#btn-cam"),this.sfxBtn=i.querySelector("#btn-sfx"),this.actionBtn=i.querySelector("#btn-action"),this.gameOverOverlay=h,this.gameOverScoreEl=i.querySelector("#gameover-score"),i.querySelector("#btn-tables")?.addEventListener("click",c=>{c.stopPropagation(),this.openHub(!0)}),this.camBtn?.addEventListener("click",c=>{c.stopPropagation(),this.activeTable?.toggleCameraMode()}),i.querySelector("#btn-fs")?.addEventListener("click",c=>{c.stopPropagation(),this.toggleFullscreen()}),this.sfxBtn?.addEventListener("click",c=>{c.stopPropagation(),this.activeTable?.toggleMute()}),this.actionBtn?.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.tryAutoFullscreen(),this.activeTable?.startPlunger(),this.actionPointerActive=!0,this.actionBtn?.classList.add("pressed")});const d=c=>{c.preventDefault(),c.stopPropagation(),this.activeTable?.endPlunger(),this.actionBtn?.classList.remove("pressed")};this.actionBtn?.addEventListener("pointerup",d),this.actionBtn?.addEventListener("pointercancel",d);const f=()=>{this.actionPointerActive&&(this.actionPointerActive=!1,this.activeTable?.endPlunger(),this.actionBtn?.classList.remove("pressed"))};window.addEventListener("pointerup",f),window.addEventListener("pointercancel",f),this.actionReleaseCleanup=()=>{window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",f)},i.querySelector("#btn-replay")?.addEventListener("click",()=>{this.activeTable?.startNewGame()}),i.querySelector("#btn-over-tables")?.addEventListener("click",()=>{this.openHub(!0)}),this.activeTable=new Wg(s,e,c=>this.renderHud(c))}renderHud(e){if(this.scoreEl&&(this.scoreEl.textContent=cr(e.score)),this.bestEl&&(this.bestEl.textContent=cr(e.bestScore)),this.ballEl&&(this.ballEl.textContent=e.ballNumber+"/"+e.totalBalls),this.multEl&&(this.multEl.textContent=e.multiplier+"X"),this.tickerEl){const t=e.ballSaveRemaining>0&&!e.ballInShooter?" · SAVE "+e.ballSaveRemaining+"S":"";this.tickerEl.textContent=e.eventText+t}this.camBtn&&(this.camBtn.textContent=e.cameraMode==="3d"?"CAM 3D":"CAM HIGH"),this.sfxBtn&&(this.sfxBtn.textContent=e.muted?"MUTE":"SFX",this.sfxBtn.classList.toggle("muted",e.muted)),this.actionBtn&&(this.actionBtn.textContent=e.gameOver?"PLAY AGAIN":e.ballInShooter?"HOLD TO LAUNCH":"NUDGE",this.actionBtn.classList.toggle("launch-ready",e.ballInShooter)),this.gameOverOverlay&&this.gameOverScoreEl&&(this.gameOverOverlay.classList.toggle("hidden",!e.gameOver),this.gameOverScoreEl.textContent=cr(e.score))}}const yh=document.getElementById("app");if(!yh)throw new Error("Missing #app mount element");const Yg=new qg(yh);window.__ARCADE_APP__=Yg;
