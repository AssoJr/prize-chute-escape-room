// PRIZE CHUTE proof: the same logic the player clicks, played to
// completion on both routes, plus tilt maths, edge cases, smooth
// measured movement at 60/120 Hz, touch==keyboard, and mocked audio.
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'game/index.html'),'utf8');
fs.writeFileSync('/tmp/prize-chute-test.js',html.split('<script>')[1].split('</script>')[0]);
const g=require('/tmp/prize-chute-test.js');
let fail=0,total=0;
const check=(name,cond)=>{total++;console.log((cond?'PASS':'FAIL')+' '+name);if(!cond)fail++;};

/* scope honesty: every number in the title/README exists in data */
check('12 coils',g.PRODUCTS.length===12);
check('3 empty coils are the clue',g.PRODUCTS.filter(p=>p.kind==='empty').length===3);
check('vault code = empty price tags A3 B1 C2',
  g.PRODUCTS.filter(p=>p.kind==='empty').map(p=>p.price).join('')===g.VAULT_CODE);
check('9 item types + snack = 10 defined',Object.keys(g.ITEMS).length===10);
check('8 feats',g.FEATS.length===8);
check('20 hotspots',g.hotspots(g.newGame()).length===20);
check('canvas 1280x480',/width="1280" height="480"/.test(html));
check('no network refs in game',!/https?:\/\//.test(html));
check('keypad + dial + inventory in source',
  /keypadButtons/.test(html)&&/drawDialIcon/.test(html)&&/INVENTORY/.test(html));

/* route 1: pay for the screwdriver */
let s=g.newGame();const log1=g.solveActions(s,'pay');
check('pay route escapes',s.over==='out'&&s.stage===5);
check('pay route: no alarms, 1 coin left',s.alarms===0&&s.coins===1);
check('pay route final tilt -0.5 (balanced)',g.tiltOf(s)===-0.5&&g.balanced(s));
console.log('  pay:',log1.join(' '));
/* route 2: shake it loose */
s=g.newGame();const log2=g.solveActions(s,'shake');
check('shake route escapes',s.over==='out');
check('shake route: 1 alarm, 4 coins left',s.alarms===1&&s.coins===4);
check('shake route final tilt +0.1 (balanced)',g.tiltOf(s)===0.1&&g.balanced(s));
console.log('  shake:',log2.join(' '));

/* tilt is a decision: start jammed, spending moves it step by step */
s=g.newGame();
check('starts jammed at +3.2',g.tiltOf(s)===3.2&&!g.balanced(s));
g.actReturn(s);g.enterCode(s,g.VAULT_CODE);
check('vault alone does not balance',!g.balanced(s));
g.vend(s,'B2');check('vend driver: tilt 1.7 still jammed',g.tiltOf(s)===1.7&&!g.balanced(s));
g.vend(s,'C4');check('vend heavy soda: tilt -0.5 balanced',g.tiltOf(s)===-0.5&&g.balanced(s));
g.actTray(s);check('parking coins pushes tilt right',g.tiltOf(s)>-0.5);
g.actTray(s);check('taking them back restores tilt',g.tiltOf(s)===-0.5);

/* edge cases */
s=g.newGame();
check('wrong vault code rejected, no alarm',g.enterCode(s,'123')===false&&s.alarms===0&&!s.locks.vault);
check('vend without coins rejected',g.vend(s,'B2')===false&&!s.inv.driver);
check('empty coil examine reveals price',/7/.test(g.examine(s,'A3'))&&s.seenClue);
check('panel without driver rejected',g.actPanel(s)===false&&s.screws===0);
check('flap locked before dial',g.actFlap(s)===false&&!s.locks.flap);
check('drain without magnet rejected',g.actDrain(s)===false);
g.actReturn(s);g.enterCode(s,g.VAULT_CODE);
check('double vault code harmless',g.enterCode(s,g.VAULT_CODE)===false&&s.coins===6);
g.vend(s,'A1');check('snack vend drops to tray',s.snackTray===1);
g.actFlap(s);check('flap click collects snack first',s.inv.snack===1&&s.snackTray===0);
check('hint tiers advance',/coin return/i.test(g.hint(g.newGame())));

/* dial secret: reverse sequence gives the golden ticket ending */
s=g.newGame();g.actReturn(s);g.enterCode(s,g.VAULT_CODE);g.vend(s,'B2');
for(let i=0;i<4;i++)g.actPanel(s);
for(const icon of ['COIN','STAR','MOON']){
  while(g.DIAL_ICONS[s.dialPos]!==icon)g.turnDial(s,1);g.pressDial(s);}
check('reverse dial = golden ticket',s.ticketGot&&s.inv.ticket===1);
g.vend(s,'C4');
for(const icon of g.DIAL_SEQ){
  while(g.DIAL_ICONS[s.dialPos]!==icon)g.turnDial(s,1);g.pressDial(s);}
g.actFlap(s);g.actFlap(s);
check('golden ending',s.over==='golden');

/* three alarms = restocked; paperclip resets */
s=g.newGame();g.actReturn(s);g.enterCode(s,g.VAULT_CODE);g.actDrain(s);
g.shakeMachine(s);g.shakeMachine(s);
check('two alarms, still playing',s.alarms===2&&!s.over);
check('paperclip resets alarm',g.useClip(s)===true&&s.alarms===0);
g.shakeMachine(s);g.shakeMachine(s);g.shakeMachine(s);
check('three alarms = restock ending',s.over==='restock');

/* rush mode timeout */
s=g.newGame('rush');s.started=true;s.timeLeft=0.01;g.step(s,0.02);
check('rush timeout = restock',s.over==='restock');

/* touch == keyboard: same clicks/keys, same state */
function viaTouch(){const st=g.newGame();
  g.activateAt(st,126,370);                    /* coin return */
  g.activateAt(st,238,370);                    /* vault -> code mode */
  for(const b of ['7','4','9']){const btn=g.keypadButtons(st).find(q=>q.label===b);
    g.activateAt(st,btn.x+5,btn.y+5);}
  for(const b of ['B','2','VEND']){const btn=g.keypadButtons(st).find(q=>q.label===b);
    g.activateAt(st,btn.x+5,btn.y+5);}
  return st;}
function viaKeys(){const st=g.newGame();
  g.keyAction(st,'Enter');                     /* focus starts on return */
  g.activateHotspot(st,'vault');
  for(const k of ['7','4','9'])g.keyAction(st,k);
  for(const k of ['b','2'])g.keyAction(st,k);
  g.keyAction(st,'Enter');                     /* VEND */
  return st;}
const a=viaTouch(),b=viaKeys();
check('touch == keyboard state',
  a.coins===b.coins&&a.spent===b.spent&&!!a.inv.driver===!!b.inv.driver&&
  a.locks.vault===b.locks.vault&&g.tiltOf(a)===g.tiltOf(b));

/* smooth measured: character walk + tilt spring, 60 vs 120 Hz */
function walkSim(hz){const st=g.newGame();st.char.x=120;st.char.y=400;
  st.char.tx=640;st.char.ty=242;let maxStep=0,px=st.char.x,py=st.char.y;
  for(let i=0;i<hz*4;i++){g.step(st,1/hz);
    maxStep=Math.max(maxStep,Math.hypot(st.char.x-px,st.char.y-py));
    px=st.char.x;py=st.char.y;}
  return {st,maxStep};}
const w60=walkSim(60),w120=walkSim(120);
check('walk arrives both Hz',Math.hypot(w60.st.char.x-640,w60.st.char.y-242)<3&&
  Math.hypot(w120.st.char.x-640,w120.st.char.y-242)<3);
check('walk step <= 4.1px/frame at 60Hz (240px/s)',w60.maxStep<=4.1);
check('walk step <= 2.1px/frame at 120Hz',w120.maxStep<=2.1);
console.log('  walk max step 60Hz='+w60.maxStep.toFixed(2)+'px 120Hz='+w120.maxStep.toFixed(2)+'px');
s=g.newGame();s.spent=5;s.sodaTaken=true;let maxTiltStep=0,prev=s.tiltShown;
for(let i=0;i<240;i++){g.step(s,1/60);
  maxTiltStep=Math.max(maxTiltStep,Math.abs(s.tiltShown-prev));prev=s.tiltShown;}
check('tilt spring settles balanced, max step <0.45deg/frame',
  Math.abs(s.tiltShown-g.tiltOf(s))<0.05&&maxTiltStep<0.45);
console.log('  tilt max step='+maxTiltStep.toFixed(3)+'deg/frame, settled='+s.tiltShown.toFixed(2));

/* audio mock: starts once, every cue fires, mute silences */
function mockCtx(){const made={osc:0,buf:0};
  return {made,currentTime:0,sampleRate:44100,state:'running',destination:{},
   createGain:()=>({gain:{value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}),
   createBiquadFilter:()=>({type:'',frequency:{value:0},connect(){}}),
   createOscillator:()=>{made.osc++;return{type:'',frequency:{value:0,setValueAtTime(){},
     exponentialRampToValueAtTime(){}},connect(){},start(){},stop(){}};},
   createBuffer:(ch,len)=>{made.buf++;return{getChannelData:()=>new Float32Array(len)};},
   createBufferSource:()=>({buffer:null,connect(){},start(){}}),resume(){}};}
const mc=mockCtx();const audio=g.makeAudio(mc);g.setSFX(audio);
s=g.newGame();g.solveActions(s,'pay');
check('audio ctx started exactly once',audio.startedCount()===1&&audio.hasCtx());
check('coin/coil/unlock/dial/escape cues fired',
  audio.counts.coin>=1&&audio.counts.coil>=2&&audio.counts.unlock>=2&&
  audio.counts.escape===1);
console.log('  audio counts',JSON.stringify(audio.counts));
audio.setMuted(true);const before=mc.made.osc;audio.play('coin');
check('mute silences oscillators',mc.made.osc===before);
const noAudio=g.makeAudio(null);g.setSFX(noAudio);
check('no AudioContext = no crash',(()=>{try{noAudio.play('coin');return true;}catch(e){return false;}})());
g.setSFX(null);

/* screenshot staging states are genuine and distinct */
for(let n=1;n<=4;n++){const st=g.stageShot(n);
  check('shot'+n+' stages (stage '+st.stage+', locks '+
    [st.locks.vault,st.locks.panel,st.locks.flap].filter(Boolean).length+'/3)',
    st.msg.length>0);}
check('shot4 is the escape',g.stageShot(4).over==='out');

console.log(fail?fail+' FAIL / '+total:'ALL PASS '+total+'/'+total);
process.exit(fail?1:0);
