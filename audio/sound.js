/* The page is a playback desk. All source files are finished stereo mixes. */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const on = (el, types, callback) => types.split(' ').forEach(t => el.addEventListener(t,callback));
const icon = (button, id) => button.querySelector('use').setAttribute('href','#'+id);
const label = (button, text) => button.setAttribute('aria-label',text);
const mark = (button, status) => button.setAttribute('aria-pressed',String(status));
const bounded = (t,min,max) => Math.min(max, Math.max(min,t));
const two = x => String(x).padStart(2,'0');
const clock = x => Math.floor(x/60)+':'+two(Math.floor(x%60));
const stamp = (field, t) => {
  field.value = String(t);
  field.style.setProperty('--progress',100*t/Number(field.max)+'%');
};
const intro=$('#intro'), radio=$('#radio');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let owner='', ac, ticket=0, active=null, pending='', raf=0;
const ctxType=window.AudioContext || window.webkitAudioContext;
const cache=new Map(), loads=new Map();
const offsets={groove:0,take:0,bridge:0};
const bridgeButtons=$$('[data-score]'),brPlay=$('#bridgePlay'),brSeek=$('#bridgeSeek');
let bridgeIndex=0;
const notes={groove:$('#gstatus'),take:$('#tstatus'),bridge:$('#bridgeStatus')};
const styles=$$('[data-style]'), choices=$$('[data-q]'), takes=$$('[data-take]');
const gPlay=$('#groovePlay'),gSeek=$('#grooveSeek'),gStart=$('#grooveZero');
const tPlay=$('#takePlay'),tSeek=$('#takeSeek'),pick=$('#reveal');
const filmGo=$('#filmGo'),filmSound=$('#filmSound'),filmSeek=$('#filmSeek'),full=$('#filmFull');
let selection=5, current=0, revealed=false;
const settings=[
  {file:'case/a1.mp3',name:'Base model',value:'55.2%'},
  {file:'case/a2.mp3',name:'50% LoRA',value:'64.7%'},
  {file:'case/a3.mp3',name:'100% LoRA',value:'74.2%'}
];
let order=[];
function shuffle(){
  const all=['012','021','102','120','201','210'].filter(s=>s!==order.join(''));
  order=Array.from(all[Math.floor(Math.random()*all.length)],Number);
}
const sourceFor = (k,n) => k==='bridge'?['case/motion.mp3','case/house.mp3'][n]:k==='groove'?'sound/r'+two(n+1)+'.mp3':settings[order[n]].file;
const indexOf = k => k==='bridge'?bridgeIndex:k==='groove'?selection:current;
const isOn = k => active?.kind===k;
const running = k => pending===k || isOn(k);
async function fetchSound(url){
  if(window.localAudio?.[url]){
    const raw=atob(window.localAudio[url]);
    return Uint8Array.from(raw,x=>x.charCodeAt(0)).buffer;
  }
  const response=await fetch(url,{cache:'force-cache'});
  if(!response.ok) throw new Error(response.status+' '+url);
  return await response.arrayBuffer();
}
async function obtain(url,kind){
  if (cache.has(url)) {
    const b=cache.get(url);cache.delete(url);cache.set(url,b);return b;
  }
  if(loads.has(url))return loads.get(url);
  const job=fetchSound(url).then(raw=>ac.decodeAudioData(raw)).then(src=>{
    if(src.duration<(kind==='bridge'?19.97:9.98))throw new Error('incomplete preview');
    const sr=src.sampleRate,N=10*sr;
    let buf=src;
    if(kind==='groove'){
      // MP3 has a quarter second of guard audio at either end.
      const k=Math.round(.20*sr)+(src.duration>10.52?Math.round(.025*sr):0);
      if(src.length<k+N)throw new Error('short loop');
      buf=ac.createBuffer(src.numberOfChannels,N,sr);
      for(let c=0;c<src.numberOfChannels;c++){
        const x=src.getChannelData(c),y=buf.getChannelData(c);
        y.set(x.subarray(k,k+N));
        const edge=Math.round(.028*sr);
        for(let j=0;j<edge;j++){
          const a=.5+.5*Math.cos(Math.PI*j/edge);
          y[j]=a*x[k+N+j]+(1-a)*y[j];
        }
      }
    }
    cache.set(url,buf);
    if(cache.size>3)cache.delete(cache.keys().next().value);
    return buf;
  });
  loads.set(url,job);
  try{return await job}finally{loads.delete(url)}
}
function position(k,now=ac?.currentTime||0){
  if(!isOn(k))return offsets[k];
  const t=active.startAt+Math.max(0,now-active.t0);
  return k==='groove'?t%10:Math.min(k==='bridge'?20:10,t);
}
function fade(voice,time,duration){
  if(!voice)return;
  const p=voice.vol.gain;
  if(typeof p.cancelAndHoldAtTime==='function')p.cancelAndHoldAtTime(time);
  else{const value=p.value;p.cancelScheduledValues(time);p.setValueAtTime(value,time)}
  p.linearRampToValueAtTime(0,time+duration);
  voice.node.stop(time+duration+.005);
}
function halt(k,save=true){
  if(!running(k))return;
  if(save)offsets[k]=position(k);
  if(isOn(k)){const v=active;active=null;fade(v,ac.currentTime,.019)}
  ticket++;pending='';
  if(owner===k)owner='';
  refresh();
}
const avClips=$$('.avfilm');
for(const v of avClips)on(v,'play',()=>{if(!v.paused)focusOn(v.id)});
function focusOn(k){
  for(const v of avClips)if(k!==v.id&&!v.paused)v.pause();
  if(k!=='radio'&&!radio.paused)radio.pause();
  if(k!=='intro'&&!intro.paused)intro.pause();
  for(const a of ['groove','take','bridge'])if(a!==k)halt(a);
  owner=k;
}
function startSource(kind,idx,buf,seek){
  const old=active;
  const same=old?.kind===kind;
  const t0=ac.currentTime+.012;
  let startAt=Number.isFinite(seek)?seek:position(kind,t0);
  if((kind==='take'&&startAt>9.965)||(kind==='bridge'&&startAt>19.965))startAt=0;
  const node=ac.createBufferSource(),vol=ac.createGain();
  node.buffer=buf;node.connect(vol).connect(ac.destination);
  node.loop=kind==='groove';
  const ramp=same ? .032 : .009;
  vol.gain.setValueAtTime(0,t0);
  vol.gain.linearRampToValueAtTime(1,t0+ramp);
  if(old)fade(old,t0,ramp);
  const voice={kind,idx,node,vol,startAt,t0};
  active=voice;pending='';offsets[kind]=startAt;
  node.onended=()=>{
    node.disconnect();vol.disconnect();
    if(voice!==active)return;
    active=null;offsets[kind]=kind==='bridge'?20:kind==='take'?10:0;
    if(!pending)owner='';
    refresh();
  };
  node.start(t0,kind==='groove'?(startAt+.05)%10:startAt);
  refresh();animate();
}
async function listen(kind,seek){
  notes[kind].textContent='';
  focusOn(kind);
  const myTurn=++ticket,idx=indexOf(kind);
  pending=kind;refresh();
  try{
    if(!ctxType)throw new Error('no AudioContext');
    if(!ac)ac=new ctxType();
    const ready=ac.state==='running'?Promise.resolve():ac.resume();
    const [buf]=await Promise.all([obtain(sourceFor(kind,idx),kind),ready]);
    if(myTurn!==ticket||owner!==kind)return;
    startSource(kind,idx,buf,seek);
  }catch(e){
    if(myTurn!==ticket)return;
    halt(kind);notes[kind].textContent='Couldn’t load that take. Check your connection and press play to retry.';
  }
}
function seekTo(k,p){
  offsets[k]=p;
  if(running(k)){
    if(k!=='groove'&&p>=(k==='bridge'?19.995:9.995)){halt(k,false);offsets[k]=k==='bridge'?20:10;refresh();return}
    const idx=indexOf(k),buf=cache.get(sourceFor(k,idx));
    if(buf&&ac?.state==='running'){ticket++;startSource(k,idx,buf,p)}
    else listen(k,p);
  }else drawMeters();
}
function change(n){
  if(selection===n)return;
  selection=n;notes.groove.textContent='';
  if(running('groove'))listen('groove');
  else refresh();
}
function choose(n){
  if(n===current&&running('take')){halt('take');return}
  current=n;listen('take');
}
styles.forEach(b=>b.onclick=()=>change(Number(b.dataset.style)*8+(selection%8)));
choices.forEach(b=>b.onclick=()=>{
  const w=1<<(2-Number(b.dataset.q));
  change(Number(b.dataset.v)?selection|w:selection&~w);
});
takes.forEach(b=>b.onclick=()=>choose(Number(b.dataset.take)));
gPlay.onclick=()=>running('groove')?halt('groove'):listen('groove');
tPlay.onclick=()=>running('take')?halt('take'):listen('take');
$('#mix').onclick=()=>change((selection+1+Math.floor(Math.random()*15))%16);
bridgeButtons.forEach((b,i)=>b.onclick=()=>{
  if(i===bridgeIndex&&running('bridge'))return;
  bridgeIndex=i;listen('bridge');
});
brPlay.onclick=()=>running('bridge')?halt('bridge'):listen('bridge');
brSeek.oninput=()=>seekTo('bridge',Number(brSeek.value));
$('#bridgeBack').onclick=()=>{if(running('bridge'))seekTo('bridge',0);else listen('bridge',0)};
gStart.onclick=()=>seekTo('groove',0);
gSeek.oninput=()=>seekTo('groove',Number(gSeek.value));
tSeek.oninput=()=>seekTo('take',Number(tSeek.value));
on(document,'keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.matches('input,textarea,[contenteditable]'))return;
  if(e.key==='Escape'){
    if(active||pending)halt(active?.kind||pending);
    return;
  }
  const at=$('.takes').getBoundingClientRect();
  if(at.top<0||at.bottom>innerHeight||!['a','b','c'].includes(e.key.toLowerCase()))return;
  choose('abc'.indexOf(e.key.toLowerCase()));
});
const result=$('#result');
pick.onclick=()=>{
  if(!isOn('take') && !heard){
    notes.take.textContent='Listen to a take before choosing.';takes[current].focus();return;
  }
  const l='ABC'[current],s=settings[order[current]];
  revealed=true;
  const b=document.createElement('b');
  b.textContent='You picked '+l+' · '+s.name;
  result.replaceChildren(b,document.createTextNode('The numbers show the share of energy in the bass range (30–120 Hz). I’d start at 50%. It adds weight while leaving room for the chords.'));
  result.hidden=false;notes.take.textContent='';
  refresh();
  $('#reset').focus({preventScroll:true});
};
$('#reset').onclick=()=>{
  halt('take');offsets.take=0;current=0;shuffle();heard=false;
  result.hidden=true;result.textContent='';revealed=false;notes.take.textContent='';
  refresh();
};
let heard=false;
const plot=$('#plot'),pen=plot.getContext('2d');
const waves=[[90,86,64,72,44,55,53,46,62,48,67,61,46,29,25,27,37,35,72,78,65,56,28,32,58,51,86,82,64,61,53,69,62,36,23,13,18,59,57,54,54,34,82,67,70,62,55,52,46,42,39,36,60,62,41,29,15,37,89,70,59,60,38,100,74,64,57,55,49,55,50,84,61,70,67,49,30,18,20,59,55,56,65,40,97,82,69,63,59,54,50,53,53,60,64,64,48,40,35,30,14,5,75,69,63,43,24,47,68,56,78,81,73,65,60,70,75,53,44,31,11,6,5,18,14,7,89,100,68,64,58,56,50,49,45,44,67,64,41,31,27,38,71,69,55,35,22,87,67,68,62,56,53,49,50,81,59,76,68,47,30,13,36,60,51,55,58,42],[90,86,64,72,44,55,53,46,62,48,67,61,46,31,28,29,38,35,72,78,65,56,29,32,58,51,86,83,66,63,55,71,63,39,27,16,20,59,57,54,54,34,82,67,69,62,55,53,47,43,40,37,60,62,41,32,23,38,89,71,59,60,38,100,74,64,57,55,49,55,50,84,61,70,66,48,28,19,22,59,55,57,65,40,97,82,69,62,59,54,50,53,53,60,64,64,48,41,38,31,17,9,75,69,64,45,25,48,68,56,78,81,73,65,61,70,75,54,44,32,14,19,20,27,18,16,89,100,68,64,58,56,52,51,46,44,67,64,41,35,34,40,71,69,55,35,23,87,67,68,62,56,54,52,51,81,59,76,69,50,35,20,38,60,51,55,58,42],[95,80,79,64,49,61,49,51,63,50,64,67,52,51,51,49,54,50,74,81,61,57,60,57,54,48,87,83,65,60,41,69,71,57,54,51,49,46,43,43,47,32,96,91,70,59,54,51,45,40,35,21,57,71,59,53,51,60,65,78,57,54,34,93,74,72,61,55,53,57,52,80,60,70,74,62,56,50,48,44,43,47,45,43,100,84,72,66,62,57,53,55,55,56,66,72,61,57,55,53,48,42,83,78,65,62,61,60,86,67,82,97,62,52,44,68,78,59,55,53,50,46,45,42,24,8,91,100,68,66,58,57,51,50,44,36,66,70,56,52,50,57,77,68,55,39,23,91,83,68,63,60,56,51,51,76,61,73,77,50,58,45,57,67,61,42,36,26],[95,80,79,64,49,61,49,51,63,50,64,67,52,52,52,50,55,50,74,81,61,57,60,57,55,48,87,83,67,61,46,71,71,58,55,51,49,46,43,44,47,33,96,91,70,59,54,52,47,42,36,23,57,71,59,54,53,60,66,78,57,54,34,94,74,72,62,55,53,57,52,80,60,70,74,62,56,50,48,45,43,48,46,43,100,84,72,65,62,57,53,55,54,56,66,72,61,58,56,54,48,43,83,79,66,63,61,60,86,67,83,97,63,54,46,69,78,59,55,53,51,48,47,46,27,16,91,100,68,66,58,58,53,52,46,36,66,70,56,54,52,58,77,69,55,40,23,91,83,68,63,59,56,54,51,76,61,73,78,52,59,47,58,67,61,42,36,26],[92,85,66,73,44,55,53,41,53,56,61,73,50,38,23,25,27,35,30,81,72,73,43,26,46,56,65,95,63,65,57,64,70,46,29,18,9,48,57,55,56,42,80,66,69,62,55,52,48,42,39,37,49,72,46,31,15,5,71,85,61,61,45,100,79,68,58,56,46,53,51,57,58,70,73,54,34,25,12,47,58,53,57,51,97,81,72,65,61,55,50,47,60,51,65,74,52,37,33,29,16,6,5,89,59,59,35,23,62,64,57,91,64,63,59,62,79,57,47,41,21,10,5,5,20,11,89,100,68,64,58,56,51,49,45,44,56,68,48,33,28,21,60,72,61,44,24,86,69,71,64,57,53,51,45,58,80,63,76,51,36,19,10,57,56,45,53,57],[92,85,66,73,44,55,53,41,52,56,61,73,50,38,27,28,29,36,31,81,72,73,44,27,46,56,65,94,64,66,59,66,71,49,33,21,13,48,57,55,56,43,80,67,69,62,55,52,50,44,40,37,49,72,46,31,24,16,72,85,61,61,46,100,79,68,58,56,46,53,52,57,57,70,73,55,38,29,19,48,58,53,57,51,97,81,72,65,61,55,50,47,60,51,65,74,52,37,36,31,18,11,7,89,60,60,37,24,62,64,57,91,65,64,60,63,79,57,48,41,22,16,19,23,24,17,89,100,68,64,58,56,52,52,47,45,57,68,48,33,34,27,61,72,62,45,25,86,69,71,64,57,53,53,47,58,81,63,77,54,40,24,16,57,57,45,53,57],[96,80,83,65,50,62,50,47,58,54,55,79,65,59,54,48,47,52,44,85,73,72,61,57,54,50,68,75,82,56,45,61,80,64,58,52,49,47,44,40,40,37,96,93,72,60,55,52,47,41,36,22,47,79,61,55,52,48,73,77,70,52,38,94,79,76,64,56,51,55,55,56,69,70,79,67,56,55,47,45,44,38,53,49,100,84,77,69,64,58,54,50,61,58,65,81,64,58,56,53,48,45,39,93,74,76,65,57,63,60,70,96,73,55,51,55,84,64,54,55,52,47,45,40,29,12,92,100,69,67,59,58,52,50,44,36,53,75,60,54,51,47,76,68,63,45,25,93,85,72,65,61,57,53,48,62,72,66,87,56,60,47,50,63,61,63,30,30],[96,80,83,65,50,62,50,47,57,54,55,79,65,59,55,49,48,52,45,85,73,72,62,57,54,50,68,75,82,58,49,63,81,66,58,53,50,47,44,40,40,38,96,93,72,60,55,52,50,43,37,23,47,79,61,55,54,49,73,77,70,52,39,94,79,76,64,56,51,55,55,56,69,70,79,67,57,55,49,47,45,39,53,49,100,84,76,69,64,58,54,50,61,58,65,81,64,58,56,54,49,46,40,92,75,77,65,57,64,60,70,96,74,56,54,57,84,64,54,55,52,48,48,44,32,17,92,100,69,67,59,58,53,53,47,38,54,75,60,54,54,48,76,68,64,45,25,93,85,72,65,61,57,56,50,63,72,67,87,58,61,48,51,63,62,63,31,31],[95,90,79,73,63,64,54,50,46,40,45,39,35,31,25,26,42,39,60,75,69,80,52,47,84,74,67,63,59,53,47,53,39,24,17,14,28,88,81,73,60,34,96,83,72,72,61,52,49,45,41,38,56,57,48,41,32,25,81,74,68,55,32,83,72,74,64,58,65,69,61,56,50,51,43,29,20,17,37,90,81,75,55,38,96,82,82,62,59,55,51,44,41,38,41,37,32,29,26,26,62,53,62,82,73,85,57,32,21,15,60,80,72,68,61,67,61,48,41,29,19,30,20,14,11,13,100,76,88,75,66,58,52,48,45,41,55,49,36,36,41,36,87,78,63,56,45,100,93,81,73,60,55,51,44,46,40,42,38,33,25,16,21,39,36,63,76,58],[95,90,79,73,63,64,54,50,46,40,45,39,35,35,32,31,44,39,61,77,70,81,53,48,84,74,70,70,67,61,60,63,47,41,30,20,30,88,82,73,61,35,96,83,72,72,61,55,53,47,43,40,56,58,49,44,40,27,81,75,69,55,32,83,72,74,64,59,65,68,61,62,55,53,52,38,29,29,41,90,82,75,54,39,96,82,82,62,59,56,51,45,41,39,41,38,32,34,34,29,63,54,65,85,75,86,59,35,24,17,63,83,73,70,66,72,62,51,42,30,23,39,34,29,22,28,100,76,88,75,66,60,59,51,48,43,58,50,37,41,48,39,89,80,64,55,46,100,93,82,73,60,58,57,47,49,43,45,45,41,36,28,28,42,37,63,76,58],[98,83,79,71,67,66,53,51,42,34,55,81,74,68,62,58,60,56,51,39,24,90,97,82,66,59,57,50,43,31,15,69,84,73,70,63,58,66,59,54,41,30,89,95,83,66,58,54,49,45,39,26,56,91,77,75,70,59,56,49,44,34,26,89,83,73,65,56,66,73,67,56,42,61,88,75,72,67,59,69,65,63,49,38,85,98,68,66,60,56,50,44,38,24,58,83,75,71,66,59,73,64,57,46,29,91,73,70,58,58,57,58,44,32,28,63,88,74,72,66,59,60,52,43,27,14,94,85,85,76,71,58,56,47,45,30,66,86,75,76,72,65,63,52,47,53,46,100,85,78,75,63,55,50,47,45,25,37,86,69,71,58,60,59,55,49,30,16],[98,82,79,71,68,66,53,51,43,34,55,81,74,70,65,60,61,56,53,44,30,90,97,82,67,59,60,60,55,46,43,74,85,76,72,65,59,66,59,54,42,31,89,96,83,66,58,57,53,48,41,28,57,91,77,76,72,59,58,54,45,35,27,89,83,73,65,56,66,73,67,62,48,62,89,77,74,70,62,72,68,63,48,39,85,98,68,66,60,56,51,44,38,25,58,83,75,73,68,60,74,65,62,57,42,92,74,72,59,59,61,64,49,39,41,68,89,75,73,66,60,64,58,49,33,29,94,85,85,76,71,61,62,51,48,32,68,86,76,77,74,66,66,59,49,52,46,100,85,79,75,63,59,57,49,48,29,41,87,72,73,61,62,60,56,50,31,18],[99,88,77,71,61,59,52,51,45,38,43,38,35,30,25,22,16,33,41,78,71,84,58,32,80,71,69,63,56,50,45,54,40,25,17,14,11,10,73,81,75,62,97,81,71,70,60,52,48,43,39,36,54,56,48,40,31,19,12,66,74,68,61,82,70,72,62,57,52,48,65,59,52,52,47,37,25,17,15,13,80,81,74,60,93,80,80,61,59,51,49,46,40,37,41,37,32,28,25,21,14,48,56,80,77,97,59,34,20,15,12,39,78,71,67,72,65,54,47,41,32,16,28,21,15,14,99,74,86,72,64,56,50,46,43,39,54,49,36,33,39,32,17,75,78,70,58,96,92,79,70,58,54,50,43,44,41,42,38,33,25,15,12,10,33,37,79,66],[99,87,77,70,61,59,52,51,45,38,43,38,34,33,32,27,21,33,42,79,73,84,58,34,80,71,69,63,64,60,54,62,53,37,34,32,19,18,73,81,75,62,96,80,71,70,60,52,49,49,42,38,55,56,48,46,42,27,24,69,74,68,61,81,70,72,62,57,52,48,65,60,60,55,53,46,35,28,29,24,80,81,73,59,93,80,79,60,59,51,49,46,40,37,41,37,32,32,33,25,18,49,55,80,77,98,60,34,23,16,14,39,80,72,68,74,69,56,49,42,33,19,35,33,33,22,99,75,85,72,64,56,51,54,51,44,54,49,38,38,47,37,29,78,77,69,58,96,91,79,70,58,54,50,51,48,43,46,45,42,36,28,24,16,33,39,79,65],[98,83,80,71,68,63,54,53,43,33,55,82,75,69,63,57,52,56,57,50,36,91,97,83,66,59,57,50,42,30,13,70,84,74,71,64,58,54,56,59,46,36,90,96,84,67,60,55,50,45,39,25,57,92,77,75,70,58,54,51,45,35,27,90,84,74,66,57,52,53,72,62,48,63,90,77,74,68,59,56,58,65,53,46,89,99,69,67,62,54,51,47,38,24,58,83,76,71,66,57,52,65,63,51,41,94,74,71,58,59,55,46,49,37,31,66,89,75,73,66,58,55,55,46,29,16,94,85,86,76,72,58,56,47,45,29,67,87,76,74,71,63,54,59,47,52,52,98,86,79,75,64,56,51,47,43,28,38,87,70,71,58,59,48,55,52,41,25],[98,83,80,71,68,63,54,53,43,33,55,82,74,69,65,59,53,56,58,55,42,91,98,83,67,60,57,51,54,49,37,75,88,76,74,69,59,55,56,59,47,37,90,96,84,68,60,56,51,51,43,29,58,92,77,78,73,61,57,55,46,36,29,90,83,73,66,57,52,53,72,64,59,65,91,79,76,70,63,59,60,67,54,46,89,99,69,67,62,54,51,48,38,24,59,83,75,73,69,59,53,66,63,53,45,94,74,71,59,59,55,47,56,44,37,70,91,76,74,67,59,56,59,51,42,24,95,86,86,76,72,59,57,56,53,37,67,86,76,76,74,66,58,65,48,51,52,98,87,79,76,64,56,52,55,47,33,44,87,73,74,61,61,49,56,53,42,26]];
let last=-1,lastWave=-1;
function trace(t){
  const cursor=bounded(t/10,0,1),p=Math.round(cursor*plot.width);
  if(last===p && lastWave===selection)return;
  last=p;lastWave=selection;
  const w=plot.width,h=plot.height,s=waves[selection],dx=w/s.length;
  pen.clearRect(0,0,w,h);
  for(let j=0;j<16;j++){
    pen.fillStyle=j%4?'#aadf49':'#64852b';
    pen.fillRect(Math.round(j*w/16),0,j%4?1:2,h);
  }
  pen.fillStyle='#729637';pen.fillRect(0,h/2,w,1);
  for(let j=0;j<s.length;j++){
    let y=Math.max(3,(h-5)*s[j]/100);
    pen.fillStyle=(j*dx < p&&p>1)?'#607e29':'#172511';
    pen.fillRect(j*dx+1,(h-y)*.5,Math.max(1,dx*.71),y);
  }
  if(!motion.matches || !running('groove')){
    pen.fillStyle='#f54e18';pen.fillRect(Math.min(w-3,p),0,4,h);
  }
}
function drawMeters(){
  const g=position('groove'),t=position('take');
  stamp(gSeek,g);stamp(tSeek,t);
  const bridgeAt=position('bridge');
  stamp(brSeek,bridgeAt);brSeek.setAttribute('aria-valuetext',clock(bridgeAt)+' of 0:20');
  $('#cursor').style.left=Math.min(99.65,5*bridgeAt)+'%';
  $('#bridgeTime').textContent=clock(bridgeAt)+' / 0:20';
  if(!motion.matches||!running('groove'))trace(g);
  else trace(0);
  const bar=Math.floor(g/2.5)+1,beat=Math.floor(g/.625)%4+1;
  gSeek.setAttribute('aria-valuetext','Bar '+bar+', beat '+beat);
  tSeek.setAttribute('aria-valuetext',clock(t)+' of 0:10');
  $('#takeTime').textContent=clock(t)+' / 0:10';
  if(isOn('take')&&t>.03)heard=true;
}
function animate(){
  if(raf)return;
  let last=-Infinity;
  const step=(now)=>{
    raf=0;
    if(!active)return;
    if(now-last>=(motion.matches?125:32)){drawMeters();last=now}
    raf=requestAnimationFrame(step);
  };
  raf=requestAnimationFrame(step);
}
function refresh(){
  bridgeButtons.forEach((b,i)=>mark(b,i===bridgeIndex));
  icon(brPlay,running('bridge')?'halt':'go');
  label(brPlay,running('bridge')?'Pause Light to Sound':'Play Light to Sound');
  brPlay.querySelector('span').textContent=pending==='bridge'?'Loading…':isOn('bridge')?'Pause':'Play';
  const style=selection>>3;
  styles.forEach((b,i)=>mark(b,i===style));
  choices.forEach(b=>mark(b,Number(b.dataset.v)===((selection>>(2-Number(b.dataset.q)))&1)));
  $('#setName').textContent=styles[style].textContent;
  $('#takeNum').textContent=two(selection+1)+' / 16';
  icon(gPlay,running('groove')?'halt':'go');
  gPlay.querySelector('span').textContent=pending==='groove'?'Loading…':isOn('groove')?'Pause loop':offsets.groove? 'Resume':'Play loop';
  label(gPlay,running('groove')?'Pause loop':'Play loop');
  takes.forEach((b,i)=>{
    const l='ABC'[i],live=running('take')&&current===i;
    const v=settings[order[i]];
    mark(b,i===current);
    icon(b,live?'halt':'go');
    b.querySelector('em').textContent=revealed?v.name:'Take '+l;
    b.querySelector('small').textContent=revealed?v.value+' bass':live?(pending?'Loading…':'Playing'):'Listen';
    label(b,(live?'Pause':'Play')+' take '+l+(revealed?', '+v.name+', '+v.value+' bass':''));
  });
  icon(tPlay,running('take')?'halt':'go');
  label(tPlay,running('take')?'Pause selected take':'Play selected take');
  pick.textContent='Pick '+'ABC'[current]+' & reveal';
  pick.hidden=revealed;
  drawMeters();
}
function renderFilm(){
  icon(filmGo,intro.ended?'again':intro.paused?'go':'halt');
  label(filmGo,intro.ended?'Replay intro':intro.paused?'Play intro':'Pause intro');
  filmSound.querySelector('span').textContent=intro.muted?'Sound on':'Mute';
  label(filmSound,intro.muted?'Play intro with sound':'Mute intro');
  icon(filmSound,intro.muted?'speaker':'silent');
  stamp(filmSeek,intro.currentTime);
  filmSeek.setAttribute('aria-valuetext',clock(intro.currentTime)+' of 0:25');
  $('#filmTime').textContent=clock(Math.ceil(Math.max(0,25-intro.currentTime)));
}
function playFilm(){
  focusOn('intro');
  if(intro.ended)intro.currentTime=0;
  const p=intro.play();
  if(p)p.catch(()=>{renderFilm()});
}
function toggleFilm(){
  if(intro.paused)playFilm();else intro.pause();
}
intro.controls=false;
document.body.classList.add('ready');
filmGo.onclick=toggleFilm;
intro.onclick=toggleFilm;
filmSeek.oninput=()=>{intro.currentTime=Number(filmSeek.value)};
filmSound.onclick=()=>{
  intro.muted=!intro.muted;
  if(!intro.muted&&intro.paused)playFilm();
  renderFilm();
};
on(intro,'timeupdate durationchange volumechange play pause ended loadedmetadata seeked',renderFilm);
on(intro,'play',()=>{if(!intro.paused)focusOn('intro')});
on(radio,'play',()=>{if(!radio.paused)focusOn('radio')});
const radioGo=$('#radioPlay'),radioSeek=$('#radioSeek');
function updateRadio(){
  label(radioGo,radio.ended?'Replay The Brief':radio.paused?'Play The Brief':'Pause The Brief');
  icon(radioGo,radio.ended?'again':radio.paused?'go':'halt');
  stamp(radioSeek,radio.currentTime);
  radioSeek.setAttribute('aria-valuetext',clock(radio.currentTime)+' of 1:30');
  $('#radioTime').textContent=clock(Math.ceil(Math.max(0,90-radio.currentTime)));
}
function radioFallback(){
  document.querySelector('.radioBar').style.display='none';radio.style.display='block';radio.controls=true;
}
on(radio,'timeupdate play pause ended loadedmetadata seeked',updateRadio);
on(radio,'error',radioFallback);
radioGo.onclick=()=>{
  if(!radio.paused)return radio.pause();
  focusOn('radio');
  if(radio.ended)radio.currentTime=0;
  radio.play().catch(radioFallback);
};
radioSeek.oninput=()=>{
  const dest=Number(radioSeek.value);
  if(!radio.readyState){radio.preload='metadata';radio.load()}
  radio.currentTime=dest;stamp(radioSeek,dest);
};
on(intro,'error',()=>{intro.controls=true;document.body.classList.remove('ready')});
full.onclick=async()=>{
  const area=$('.cinema');
  try{
    if(document.fullscreenElement){await document.exitFullscreen();return}
    if(area.requestFullscreen){await area.requestFullscreen();return}
    if(intro.webkitEnterFullscreen){intro.webkitEnterFullscreen();return}
  }catch{if(intro.webkitEnterFullscreen){intro.webkitEnterFullscreen();return}}
  window.location.assign(intro.currentSrc||intro.src);
};
on(document,'fullscreenchange',()=>label(full,document.fullscreenElement?'Exit full screen':'Full screen'));
$$('[data-stamp]').forEach(b=>b.onclick=()=>{
  focusOn('radio');radio.currentTime=Number(b.dataset.stamp);
  radio.play().catch(()=>{radio.focus()});
});
const leave=()=>{
  intro.pause();radio.pause();avClips.forEach(v=>v.pause());for(const k of ['groove','take','bridge'])halt(k)
};
on(window,'pagehide',leave);
on(document,'visibilitychange',()=>{if(document.hidden)leave()});
if(typeof IntersectionObserver!=='undefined'){
  const watcher=new IntersectionObserver(items=>{
    if(!items[0].isIntersecting && intro.muted && !intro.paused)intro.pause();
  },{threshold:0});
  watcher.observe(intro);
}
on(motion,'change',()=>{if(motion.matches&&intro.muted)intro.pause()});
shuffle();refresh();renderFilm();
const slowLink=navigator.connection?.saveData || /2g|3g/.test(navigator.connection?.effectiveType||'');
if(!motion.matches&&!slowLink&&!document.hidden&&!location.hash){
  const r=intro.play();
  if(r)r.catch(renderFilm);
}
})();
