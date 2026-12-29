const paths = {
  apps: "M3,3H10V10H3Z M14,3H21V10H14Z M3,14H10V21H3Z M14,14H21V21H14Z",
  bowl: "M4,10Q4,6 8,7Q11,1 14,6Q19,5 20,10 M4,10H20L22,19H2Z M10,15H14",
  calendar: "M6,4H18Q21,4 21,7V18Q21,21 18,21H6Q3,21 3,18V7Q3,4 6,4Z M3,9H21 M8,2V6 M16,2V6 M7,13H7.5 M12,13H12.5 M17,13H17.5 M7,17H7.5 M12,17H12.5",
  check: "M5,12L10,17L19,7",
  gear: "M9.5,2H14.5L15.5,4.5L17.2,5.5L20,5L22,9L20,11V13L22,15L20,19L17.2,18.5L15.5,19.5L14.5,22H9.5L8.5,19.5L6.8,18.5L4,19L2,15L4,13V11L2,9L4,5L6.8,5.5L8.5,4.5Z M8.5,12a3.5,3.5 0,1 0,7 0a3.5,3.5 0,1 0,-7 0",
  home: "M3,9.5L10.5,3Q12,1.8 13.5,3L21,9.5V19Q21,21 19,21H15V15Q12,12 9,15V21H5Q3,21 3,19Z",
  mail: "M5,5H19Q22,5 22,8V16Q22,19 19,19H5Q2,19 2,16V8Q2,5 5,5Z M3,7L12,13L21,7",
  next: "M9,6L15,12L9,18",
  phone: "M9,3H15Q17,3 17,5V19Q17,21 15,21H9Q7,21 7,19V5Q7,3 9,3Z M11,18H13 M3.5,7V17 M20.5,7V17 M1,10V14 M23,10V14",
  shield: "M12,2Q17,5 21,5V12Q20,19 12,22Q4,19 3,12V5Q7,5 12,2Z M8.5,12L11,14.5L16,9.5",
  speaker: "M3,9H7L12,4V20L7,15H3Z M16,8Q20,12 16,16 M19,5Q26,12 19,19",
  sun: "M7,12a5,5 0,1 0,10 0a5,5 0,1 0,-10 0 M12,2V4 M12,20V22 M2,12H4 M20,12H22 M5,5L6.5,6.5 M17.5,17.5L19,19 M5,19L6.5,17.5 M17.5,6.5L19,5",
  timer: "M3,13a9,9 0,1 0,18 0a9,9 0,1 0,-18 0 M12,13V8 M12,13L16,15 M9,1H15",
};
const $ = id => document.getElementById(id);
const all = selector => Array.from(document.querySelectorAll(selector));
for (const el of all('[data-icon]')) {
  const name=el.dataset.icon;
  el.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name==='timer'?2:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
const breeds=['比格犬','边境牧羊犬','美国短毛猫'];
const apps=['抖音','快手','抖音极速版','快手极速版','哔哩哔哩','小红书'];
const pad=n=>String(n).padStart(2,'0');
function date(offset=0) {
  const d=new Date();
  d.setDate(d.getDate()+offset);
  return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
}
function duration(seconds) {
  return (seconds>=3600?Math.floor(seconds/3600)+':':'')+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60);
}
const storeKey='healthy-scroll:1.0.2';
let state={pet:1,daily:30,threshold:3,sound:true,vibration:true,enabled:false,apps:[0],days:{}};
try {
  const saved=JSON.parse(localStorage.getItem(storeKey));
  if(saved) state=saved;
  else [40,23,43,26,46,29].forEach((n,i)=>state.days[date(i-6)]=n*60);
} catch {}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{}}
function food(day=date()) {
  if(state.streak>=3)return 0;
  return Math.max(0,100-Math.floor(Math.max(0,(state.days[day]||0)-state.daily*60)*100/(state.daily*60)));
}
function rollover(){
  const today=date();
  if(state.today===today)return;
  if(state.today&&today>state.today&&state.streak<3){
    state.streak=food(state.today)<20?state.streak+1:0;
    if(state.today<date(-1)&&state.streak<3)state.streak=0;
  }
  state.today=today;
  state.streak??=0;
  save();
}
rollover();
setInterval(()=>{
  if(date()!==state.today){
    rollover();
    session=0;alerted=false;lastExit=0;
    stopCapsule();
    if(current==='history')chart();
  }
},1000);
let current='home',weeks=0;
function show(page) {
  current=page;
  for (const b of all('nav button')){
    const selected=b.dataset.page===page;
    if(selected)b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
    $(b.dataset.page).hidden=!selected;
  }
  $(page).scrollTop=0;
  if(page==='home') draw();
  if(page==='history'){weeks=0;partners();chart()}
  if(page==='settings') settings();
}
for(const b of all('nav button')) b.onclick=()=>{if(current!==b.dataset.page)show(b.dataset.page)};

// Match the pigment selection and scene coordinates in Room.java.
function green(ctx,x,y,w,h) {
  const data=ctx.getImageData(x,y,w,h),p=data.data;
  for(let i=0;i<w*h;i++){
    if(y===715 && y+Math.floor(i/w)>775+Math.abs(x+i%w-738)*1.045) continue;
    if(y===338 && y+Math.floor(i/w)>370+Math.abs(286+i%w-372)*1.03) continue;
    const j=i*4,r=p[j],g=p[j+1],b=p[j+2];
    if(r<=b||r<=g)continue;
    const mix=Math.max(0,Math.min(1,(r-b-10)/65));
    p[j]=Math.floor(r+(b-r)*mix*.94);
    p[j+1]=Math.floor(g+(r-g)*mix*.46);
    p[j+2]=Math.floor(b+(g-b)*mix*.62);
  }
  ctx.putImageData(data,x,y);
}
const art={},pending=new Set();
function load(name) {
  if(art[name]||pending.has(name))return;
  pending.add(name);
  const img=new Image();
  img.onload=()=>{
    pending.delete(name);
    if(name==='day'||name==='night'||name==='family'){
      const source=document.createElement('canvas');
      source.width=img.width;source.height=img.height;
      const c=source.getContext('2d',{willReadFrequently:true});
      c.drawImage(img,0,0);
      if(location.protocol!=='file:'){
        if(name==='family'){
          for(let n=0;n<4;n++){
            const x=Math.floor(n*443.5)+2;
            if(n!==1)green(c,x+286,338,153,108);
            green(c,x+15,667,128,52);
          }
        }else{
          green(c,551,715,301,249);
          green(c,25,1360,220,84);
        }
      }
      art[name]=source;
    }else art[name]=img;
    if(current==='home')draw();
    if(name==='pets'){partners();avatar()}
  };
  img.onerror=()=>{pending.delete(name);toast('插画加载失败，请刷新重试')};
  img.src='images/'+name+'.webp';
}
let repaint;
const motion=matchMedia('(prefers-reduced-motion: no-preference)');
function draw(){
  clearTimeout(repaint);
  if(current!=='home'||document.hidden)return;
  const canvas=$('room'),w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const d=new Date(),hour=d.getHours()+d.getMinutes()/60;
  const night=hour<6||hour>=19,remaining=food();
  const variant=state.streak>=3?3:state.pet===0?0:state.pet===2?1:(remaining<20||state.streak)?2:-1;
  const name=variant>=0?'family':night?'night':'day';
  if(!art[name]){load(name);return}
  if(name==='day')load('blink');
  const ratio=Math.max(2,devicePixelRatio);
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  }
  canvas.setAttribute('aria-label',breeds[state.pet]+'，余粮 '+remaining+'%');
  const c=canvas.getContext('2d');
  c.setTransform(ratio,0,0,ratio,0,0);
  c.fillStyle=name==='night'?'#bcc8ed':'#fffcf8';c.fillRect(0,0,w,h);
  const iw=variant<0?852:439,ih=variant<0?1846:885;
  // Android draws behind the bottom system bar. Keep its space in the illustration.
  const unit=parseFloat(getComputedStyle(document.documentElement).fontSize);
  const inset=parseFloat(getComputedStyle(document.querySelector('nav')).paddingBottom);
  const scale=Math.min(w/iw,(h+Math.max(0,48*unit-inset))*.99/ih);
  const dw=iw*scale,dh=ih*scale,left=(w-dw)/2;
  const t=performance.now()%4900;
  c.save();
  c.translate(left,0);c.scale(scale,scale);
  c.drawImage(art[name],variant<0?0:Math.floor(443.5*variant)+2,variant<0?0:1,iw,ih,0,0,iw,ih);
  let delay=15000;
  if(motion.matches&&name==='day'&&art.blink){
    if(t<160||(t>2840&&t<3010)){
      c.save();c.beginPath();c.ellipse(290,688.5,82,63.5,0,0,Math.PI*2);
      c.rect(626,1159,216,167);c.clip();c.drawImage(art.blink,0,0);c.restore();
    }
    delay=(t<160?165:t<2841?2841:t<3010?3011:4901)-t;
  }
  if(motion.matches&&variant>=0&&variant<2){
    if(t<185){
      const lids=variant===0?[[131,329,8,10,-22,'#d39954'],[171,344,9,11,10,'#cf8742']]:
        [[132,373,8,9,35,'#c9b6a1'],[173,386,9,9,28,'#c7b4a4']];
      for(const [x,y,rx,ry,angle,color] of lids){
        c.save();c.translate(x,y);c.rotate(angle*Math.PI/180);
        c.beginPath();c.ellipse(0,0,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();
        c.beginPath();c.ellipse(0,0,rx,ry/2,0,.35,2.79);c.strokeStyle='#23362e';c.lineWidth=1.9;c.stroke();c.restore();
      }
    }
    delay=(t<185?186:4901)-t;
  }
  if(motion.matches&&name==='night'){
    const phase=.5-.5*Math.cos(t*Math.PI/2450);
    c.fillStyle='rgba(254,251,247,'+phase*.176+')';
    c.beginPath();c.ellipse(312,1033.5-phase*3,67,28.5+phase*3,0,0,Math.PI*2);c.fill();
    delay=150;
  }
  if(night&&variant>=0||!night){
    c.fillStyle=night?'#32478465':'rgba(255,221,164,'+Math.floor(Math.abs(12.5-hour)*7)/255+')';
    c.fillRect(0,0,iw,ih);
  }
  c.restore();
  const s=Math.min(w/390,h/770);
  c.save();
  if(variant===3)c.translate((w-s*164)/2,dh*.84);
  else c.translate(Math.min(w-s*174,left+dw*(variant<0 ? .316 : .351)),dh*(variant<0 ? .758 : .77));
  c.scale(s,s);
  function rect(x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
  rect(-1,-16,166,36,18,'#08251418');rect(0,-17,164,34,17,'white');
  for(let i=0;i<5;i++){
    const x=13+18*i,f=Math.min(1,Math.max(0,remaining/20-i));
    rect(x,-4.5,15,9,5,'#def4e8');
    if(f>0)rect(x,-4.5,15*f,9,5,'#169665');
  }
  c.font='500 15px Roboto,Arial,sans-serif';c.fillStyle='#23362e';c.textAlign='center';
  c.fillText(remaining+'%',131,5.2);c.restore();
  repaint=setTimeout(draw,Math.max(16,delay));
}
$('room').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('room').click()}};
$('room').onclick=()=>{
  if(state.streak>=3)modal('让它回家？','连续多天食物不足，宠物已经离世。网页版可以模拟复活，不会扣款。',[
    ['取消'],['测试复活',()=>{state.streak=0;state.days[date()]=0;save();draw()}]
  ]);
  else if(food()<20||state.streak>0)modal('今天的余粮','今日已刷 '+duration(state.days[date()]||0)+'，余粮 '+food()+'%。\n一天结束时余粮不足 20% 会记为营养不足，连续 3 天后宠物会离世。',[['知道了']]);
  else show('history');
};
new ResizeObserver(draw).observe($('room'));
function crop(canvas,box){
  if(!art.pets)return;
  canvas.width=box[2];canvas.height=box[3];
  canvas.getContext('2d').drawImage(art.pets,...box,0,0,box[2],box[3]);
}
const deck=$('deck');
const figures=all('#deck canvas');
const deckButtons=all('#deck button');
const boxes=[[120,130,352,430],[550,15,510,550],[1090,140,330,420]];
let slideFrame,dragPet=null,offset=0;

function paintDeck(shift){
  offset=shift;
  const pitch=deck.clientWidth*.446;
  figures.forEach((el,i)=>{
    const position=i-2+shift;
    const focus=Math.max(0,1-Math.abs(position));
    el.style.transform='translateX('+(position*pitch)+'px) scale('+(120+82*focus)/202+')';
    el.style.opacity=.54+.46*focus;
  });
}
function settle(from){
  cancelAnimationFrame(slideFrame);
  if(!motion.matches||Math.abs(from)<.001){paintDeck(0);return}
  const start=performance.now();
  paintDeck(from);
  function frame(now){
    const t=Math.min(1,Math.max(0,(now-start)/240));
    paintDeck(from*(1-t)**3);
    if(t<1)slideFrame=requestAnimationFrame(frame);
  }
  slideFrame=requestAnimationFrame(frame);
}
function partners(step=0,from=0){
  state.pet=(state.pet+step+3)%3;
  if(step)save();
  figures.forEach((canvas,i)=>{
    const n=(state.pet+i+1)%3;
    crop(canvas,boxes[n]);
    if(i>0&&i<4){
      deckButtons[i-1].setAttribute('aria-label',breeds[n]);
      deckButtons[i-1].setAttribute('aria-pressed',String(i===2));
    }
  });
  all('#dots i').forEach((el,i)=>el.classList.toggle('selected',i===state.pet));
  $('breed').textContent=breeds[state.pet];
  settle(from+step);
}
$('prevPet').onclick=()=>partners(-1);
$('nextPet').onclick=()=>partners(1);
deckButtons.forEach((b,i)=>b.onclick=()=>partners(i-1));
document.onkeydown=e=>{
  if(current!=='history'||dialog.open||dragPet)return;
  if(e.target.closest('#week,#chart')||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    partners(e.key==='ArrowLeft'?-1:1);
  }
};
let suppressTap=false;
deck.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  cancelAnimationFrame(slideFrame);
  suppressTap=false;
  dragPet={id:e.pointerId,x:e.clientX,y:e.clientY,from:offset,time:performance.now()};
  e.target.setPointerCapture(e.pointerId);
};
deck.onpointermove=e=>{
  if(dragPet?.id!==e.pointerId)return;
  const dx=e.clientX-dragPet.x;
  if(!suppressTap&&(Math.abs(dx)<5||Math.abs(dx)<Math.abs(e.clientY-dragPet.y)))return;
  suppressTap=true;
  deck.classList.add('moving');
  paintDeck(Math.max(-1,Math.min(1,dragPet.from+dx/(deck.clientWidth*.446))));
};
function finishDrag(e){
  if(dragPet?.id!==e.pointerId)return;
  const distance=e.clientX-dragPet.x;
  const fast=Math.abs(distance)>14&&performance.now()-dragPet.time<200;
  const commit=e.type==='pointerup'&&suppressTap&&(Math.abs(offset)>.2||fast);
  dragPet=null;
  deck.classList.remove('moving');
  if(commit)partners(distance<0?1:-1,offset);
  else settle(offset);
}
deck.onpointerup=deck.onpointercancel=deck.onlostpointercapture=finishDrag;
deck.addEventListener('click',e=>{
  if(suppressTap&&e.detail){e.stopPropagation();suppressTap=false}
},true);
new ResizeObserver(()=>paintDeck(offset)).observe(deck);
let wheelSum=0,lastWheel=0,wheelLocked=false;
deck.addEventListener('wheel',e=>{
  if(e.ctrlKey||dragPet)return;
  const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
  if(!horizontal&&$('history').scrollHeight>$('history').clientHeight&&!e.shiftKey)return;
  const delta=(horizontal?e.deltaX:e.deltaY)*(e.deltaMode?32:1);
  if(!delta)return;
  e.preventDefault();
  const now=performance.now();
  if(now-lastWheel>145||Math.sign(delta)!==Math.sign(wheelSum)||(!horizontal&&Math.abs(delta)>=80&&now-lastWheel>65)){
    wheelSum=0;wheelLocked=false;
  }
  lastWheel=now;
  wheelSum+=delta;
  if(!wheelLocked&&Math.abs(wheelSum)>=26){
    wheelLocked=true;
    partners(Math.sign(wheelSum));
  }
},{passive:false});
function swipe(el,fn){
  let x,swiped=false;
  el.onpointerdown=e=>{x=e.clientX;swiped=false;e.target.setPointerCapture(e.pointerId)};
  el.onpointerup=e=>{
    const dx=e.clientX-x;
    if(Math.abs(dx)>34*parseFloat(getComputedStyle(document.documentElement).fontSize)){
      swiped=true;fn(dx<0?1:-1);
    }
  };
  el.addEventListener('click',e=>{if(swiped&&e.detail){e.stopPropagation();swiped=false}},true);
}

function chart(change=0){
  weeks=Math.max(0,weeks+change);
  const days=Array.from({length:7},(_,i)=>date(i-6-weeks*7));
  const values=days.map(d=>(state.days[d]||0)/60);
  const max=Math.max(60,Math.ceil(Math.max(...values)/20)*20);
  $('later').disabled=!weeks;
  $('dates').textContent=days[0].slice(5).replace('-','.')+' – '+days[6].slice(5).replace('-','.');
  let svg='<text x="35" y="15">分钟</text>';
  for(let i=0;i<=4;i++){
    const y=198-i*40;
    svg+=`<text x="36" y="${y+4}">${max*i/4}</text><path d="M59 ${y}H366" stroke="#ebf1ed" stroke-width=".5"/>`;
  }
  if(state.daily<=max)svg+=`<path d="M60 ${198-160*state.daily/max}H366" stroke="#91cdb1" stroke-dasharray="3 4" stroke-width=".7"/>`;
  days.forEach((d,i)=>{
    const x=80+i*44,h=160*values[i]/max,now=i===6&&!weeks;
    const value=values[i]===0?'0':values[i]<1?'&lt;1':Math.round(values[i]);
    svg+=`<g tabindex="0" role="button" aria-label="${d} ${duration(state.days[d]||0)}" fill="${now?'#08764e':'#667970'}">
      <rect x="${x-22}" width="44" height="244" fill="transparent"/>
      <rect x="${x-11}" y="${198-Math.max(3,h)}" width="22" height="${Math.max(3,h)}" rx="6" fill="${now?'#169665':'#a4dfbd'}"/>
      <text x="${x}" y="${188-h}" font-size="13">${value}</text>
      <text x="${x}" y="224">${now?'今天':Number(d.slice(-2))+'日'}</text></g>`;
  });
  $('chart').innerHTML=svg;
  all('#chart g').forEach(g=>{
    g.onclick=()=>toast(g.getAttribute('aria-label'));
    g.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')g.onclick()};
  });
}
$('earlier').onclick=()=>chart(1);
$('later').onclick=()=>chart(-1);
swipe($('chart'),dir=>chart(-dir));

const dialog=document.querySelector('dialog');
const message=document.querySelector('output');
let hideMessage;
function toast(text){
  clearTimeout(hideMessage);
  message.textContent=text;message.hidden=false;
  hideMessage=setTimeout(()=>message.hidden=true,2400);
}
function modal(title,text,actions,build){
  $('title').textContent=title;
  const body=$('content');
  body.replaceChildren();
  if(text){
    const p=document.createElement('p');
    p.textContent=text;body.append(p);
  }
  build?.(body);
  $('actions').replaceChildren();
  for(const [label,action] of actions){
    const b=document.createElement('button');
    b.textContent=label;
    b.onclick=()=>{if(action?.()!==false)dialog.close()};
    $('actions').append(b);
  }
  if(!dialog.open)dialog.showModal();
  dialog.focus();
}
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
};
function settings(){
  function value(id,text){$(id).querySelector('span').textContent=text}
  for(const id of ['daily','threshold'])value(id,state[id]+' 分钟');
  for(const id of ['sound','vibration','enabled'])$(id).setAttribute('aria-checked',String(state[id]));
  value('sound',state.sound?'系统默认':'');
  value('apps',state.apps.length===1?apps[state.apps[0]]:state.apps.length+' 个应用');
  value('diagnose',state.enabled?'守护运行中':'检查与修复');
  save();
}
function picker(id){
  const daily=id==='daily',max=daily?1440:180;
  const box=document.createElement('div');
  box.className='picker';
  box.innerHTML='<button aria-label="减少一分钟"></button><input type="number" required min="1" inputmode="numeric" aria-label="分钟"><button aria-label="增加一分钟"></button>';
  const [prev,input,next]=box.children;
  input.max=max;
  function set(n){
    input.value=Math.min(max,Math.max(1,n));
    update();
  }
  function update(){
    const n=Number(input.value);
    prev.disabled=n<=1;next.disabled=n>=max;
    prev.textContent=prev.disabled?'':n-1;
    next.textContent=next.disabled?'':n+1;
  }
  set(state[id]);
  prev.onclick=()=>set(+input.value-1);
  next.onclick=()=>set(+input.value+1);
  input.oninput=update;
  input.onkeydown=e=>{if(e.key==='Enter')$('actions').lastElementChild.click()};
  box.onwheel=e=>{e.preventDefault();set(+input.value+Math.sign(e.deltaY))};
  let y,moved;
  box.onpointerdown=e=>{y=e.clientY;moved=false};
  box.onpointermove=e=>{
    if(e.buttons&&Math.abs(e.clientY-y)>24){set(+input.value+Math.sign(y-e.clientY));y=e.clientY;moved=true}
  };
  box.addEventListener('click',e=>{if(moved&&e.detail)e.stopPropagation()},true);
  modal((daily?'每日健康时长':'单次提醒时长')+'（分钟）',
    daily?'超过后余粮逐渐减少，累计达到设定时长的两倍时耗尽。每日结束余粮低于 20% 记为营养不足，连续 3 天后宠物会离世。':'',
    [['取消'],['保存',()=>{
      if(!input.reportValidity())return false;
      state[id]=Number(input.value);settings();
    }]],body=>body.append(box));
}
for(const id of ['daily','threshold'])$(id).onclick=()=>picker(id);
for(const id of ['sound','vibration'])$(id).onclick=()=>{state[id]=!state[id];settings()};
$('apps').onclick=()=>{
  modal('提醒应用','',[['取消'],['保存',()=>{
    const selected=all('#content input:checked').map(input=>Number(input.value));
    if(!selected.length){$('selectionError').hidden=false;return false}
    state.apps=selected;settings();
  }]],body=>{
    apps.forEach((name,i)=>{
      const label=document.createElement('label');
      const input=document.createElement('input');
      input.type='checkbox';input.value=i;input.checked=state.apps.includes(i);
      label.append(input,name);body.append(label);
    });
    const error=document.createElement('p');
    error.id='selectionError';error.textContent='请至少选择一个应用';error.hidden=true;body.append(error);
  });
};
$('enabled').onclick=()=>{
  if(state.enabled)modal('关闭计时守护？','关闭后停止计时和提醒，保留历史记录。',[
    ['取消'],['确认关闭',()=>{state.enabled=false;stopCapsule();settings()}]
  ]);
  else modal('使用情况访问权限','安卓版需要使用情况访问和悬浮窗权限。网页仅模拟计时守护，不会读取其他应用的使用记录。',[
    ['取消'],['模拟开启',()=>{state.enabled=true;settings()}]
  ]);
};
$('diagnose').onclick=()=>{
  const status=state.enabled?'模拟开启':'未开启';
  const report='使用情况访问　'+status+'\n悬浮窗权限　　'+status+'\n计时守护　　　'+(state.enabled?'运行中':'未运行')+
    '\n提醒应用　　　'+state.apps.map(i=>apps[i]).join('、')+
    '\n\n测试胶囊显示 8 秒，不计入统计。模拟刷屏每秒计入 1 分钟，只在此网页内运行。';
  modal('悬浮窗检测',report,[
    ['模拟刷屏',()=>startCapsule(true)],['取消'],[state.enabled?'测试胶囊':'开启并测试',()=>startCapsule(false)]
  ]);
};
let draft='';
$('feedback').onclick=()=>{
  const text=document.createElement('textarea');
  text.value=draft;text.placeholder='想告诉开发者什么？';text.maxLength=2000;text.rows=3;
  const check=()=>{text.setCustomValidity(text.value.trim()?'':'请输入反馈');return text.reportValidity()};
  modal('联系开发者','网页演示未连接开发者邮箱，提交只会在当前页面保留草稿。',[
    ['分享',()=>{
      if(!check())return false;
      if(navigator.share)navigator.share({text:text.value}).catch(()=>{});
      else navigator.clipboard.writeText(text.value).then(()=>toast('已复制反馈')).catch(()=>toast('请手动复制反馈'));
      return false;
    }],['取消'],['提交',()=>{if(!check())return false;draft=text.value.trim();toast('已保存草稿，未发送')}]
  ],body=>body.append(text));
};

const cap=$('capsule');
let tick,preview,session=0,lastExit=0,position=[.5,.08],drag=null,moved=false;
function avatar(){
  crop(cap.querySelector('canvas'),[[126,670,295,309],[590,602,350,395],[1080,657,310,330]][state.pet]);
}
function place(){
  cap.style.left=position[0]*($('app').clientWidth-cap.offsetWidth)+'px';
  cap.style.top=position[1]*($('app').clientHeight-cap.offsetHeight)+'px';
}
window.addEventListener('resize',place);
let audio,alerted=false;
function remind(){
  if(state.vibration)navigator.vibrate?.([220,180,220,1100,220,180,220]);
  if(!state.sound||!audio)return;
  const tone=audio.createOscillator(),volume=audio.createGain(),t=audio.currentTime;
  tone.frequency.value=720;
  volume.gain.setValueAtTime(0,t);
  volume.gain.linearRampToValueAtTime(.08,t+.02);
  volume.gain.exponentialRampToValueAtTime(.0001,t+.5);
  tone.connect(volume).connect(audio.destination);
  tone.start(t);tone.stop(t+.51);
}
function stopCapsule(){
  if(!cap.hidden&&alerted&&state.vibration)navigator.vibrate?.(0);
  if(!$('demo').hidden)lastExit=Date.now();
  clearTimeout(preview);clearInterval(tick);
  cap.hidden=true;$('demo').hidden=true;drag=null;
  document.querySelector('nav').inert=false;
  $(current).inert=false;
  if(current==='home')draw();
}
function startCapsule(simulate){
  stopCapsule();
  state.enabled=true;settings();
  if(!simulate)position=[.5,.08];
  if(simulate&&state.sound&&window.AudioContext){
    try{audio??=new AudioContext();audio.resume().catch(()=>{})}catch{}
  }
  if(Date.now()-lastExit>=300000){session=0;alerted=false}
  $('demo').hidden=!simulate;
  document.querySelector('nav').inert=simulate;
  $(current).inert=simulate;
  cap.hidden=false;moved=false;
  avatar();place();
  const start=performance.now(),before=session;
  let prev=-1;
  function render(){
    const seconds=simulate?session:0;
    if(seconds===prev)return;
    prev=seconds;
    const alarm=seconds>=state.threshold*60;
    if(alarm&&!alerted){alerted=true;remind()}
    cap.classList.toggle('alarm',alarm);
    $('elapsed').textContent=duration(seconds);
    $('elapsed').style.fontSize=seconds>=3600?'16rem':'22rem';
    $('remaining').textContent=food()+'%';
    $('explain').textContent=alarm?'该休息一下啦，点击胶囊返回':'每秒模拟 1 分钟，点击胶囊返回';
    if(motion.matches&&(seconds%4===0||alarm)&&seconds%15===0)
      cap.firstElementChild.animate([{transform:'none'},{transform:'translateY(-2rem) rotate('+(alarm?14:-8)+'deg)'},{transform:'none'}],420);
    cap.setAttribute('aria-label','已观看 '+duration(seconds)+'，余粮 '+food()+'%，点按返回健康刷屏');
  }
  render();
  if(!simulate){preview=setTimeout(stopCapsule,8000);return}
  tick=setInterval(()=>{
    const next=before+Math.floor((performance.now()-start)*.06);
    const day=date();
    state.days[day]=(state.days[day]||0)+next-session;
    session=next;render();save();
  },100);
}
cap.onpointerdown=e=>{
  drag=[e.clientX-cap.offsetLeft,e.clientY-cap.offsetTop,e.clientX,e.clientY];
  moved=false;cap.setPointerCapture(e.pointerId);
};
cap.onpointermove=e=>{
  if(!drag)return;
  if(Math.hypot(e.clientX-drag[2],e.clientY-drag[3])>6)moved=true;
  if(!moved)return;
  const clamp=v=>Math.max(0,Math.min(1,v));
  position=[clamp((e.clientX-drag[0])/($('app').clientWidth-cap.offsetWidth)),
    clamp((e.clientY-drag[1])/($('app').clientHeight-cap.offsetHeight))];
  place();
};
cap.onpointerup=cap.onpointercancel=()=>drag=null;
cap.onclick=e=>{if(!moved||!e.detail){stopCapsule();show('home')}};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open){
    if(!cap.hidden)stopCapsule();
    else if(current!=='home')show('home');
  }
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)stopCapsule();
  else {rollover();if(current==='home')draw();else if(current==='history')chart()}
});
show('home');
load('pets');
