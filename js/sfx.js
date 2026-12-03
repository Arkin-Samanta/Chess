/* Simply Chess · UI click sound. Synthesised with Web Audio (no audio files).
   Separate from the game's own move / capture / check / game-end sounds, which are untouched.
   Plays only after a real user gesture, only when "Sound effects" AND "UI click sounds" are on. */
(()=>{'use strict';
if(typeof cu==='undefined')return;
if(cu.us===undefined)cu.us=1;
let ctx=null,last=0;
const SEL='button,.btn,select,.tg,label.tr,[data-nav]';
function tick(c){
 const t=c.currentTime,g=c.createGain(),f=c.createBiquadFilter(),a=c.createOscillator(),b=c.createOscillator();
 a.type='sine';a.frequency.setValueAtTime(1180,t);a.frequency.exponentialRampToValueAtTime(760,t+.05);
 b.type='triangle';b.frequency.setValueAtTime(2360,t);b.frequency.exponentialRampToValueAtTime(1500,t+.03);
 f.type='lowpass';f.frequency.value=4200;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.09);
 a.connect(f);b.connect(f);f.connect(g);g.connect(c.destination);
 a.start(t);b.start(t);a.stop(t+.1);b.stop(t+.1)}
function click(){
 if(!cu.us||!cu.sn)return;
 const n=performance.now();if(n-last<70)return;last=n;      // one sound per click
 try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();tick(ctx)}catch(e){}}
document.addEventListener('pointerdown',e=>{const t=e.target;if(t&&t.closest&&t.closest(SEL)&&!t.closest('.board'))click()},true);
window.UISfx={click};
})();
