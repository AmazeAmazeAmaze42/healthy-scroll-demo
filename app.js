const $ = id => document.getElementById(id);
const icons = {
  home:'M3 10L12 2l9 8v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z',
  chart:'M4 20v-7m8 7V4m8 16V9',
  gear:'M9.5 2H14.5L15.5 4.5L17.2 5.5L20 5L22 9L20 11V13L22 15L20 19L17.2 18.5L15.5 19.5L14.5 22H9.5L8.5 19.5L6.8 18.5L4 19L2 15L4 13V11L2 9L4 5L6.8 5.5L8.5 4.5Z M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0',
  bowl:'M4 10Q4 6 8 7Q11 1 14 6Q19 5 20 10M4 10H20L22 19H2ZM10 15H14',
  help:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M9 9a3 3 0 1 1 5 2.3Q12 12.5 12 14M12 17h.01',
  clock:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 6v6l4 2',
  reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
  pause:'M8 5v14m8-14v14',
  moon:'M21 13a9 9 0 1 1-10-10A8 8 0 0 0 21 13Z',
  sun:'M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  swap:'M3 8h17l-4-4m5 12H4l4 4',
  edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',
  close:'M5 5l14 14M19 5L5 19'
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${['pause','chart'].includes(name)?3:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const breeds = ['比格犬','边境牧羊犬','美国短毛猫'];
const dialog = document.querySelector('dialog');
const nav = document.querySelectorAll('nav button');
const scene = document.querySelector('.scene');
const segments = Array.from({length:10},()=> $('meter').appendChild(document.createElement('span')));
const pad = n => String(n).padStart(2,'0');
let used = 28*60, elapsed = 0, daily = 30, threshold = 3;
let timer = null, alerted = false, pet = 1, night = false;

function room(food) {
  const variant = pet===0 ? 0 : pet===2 ? 1 : food<20 ? 2 : -1;
  const file = variant>=0 ? 'family' : night ? 'night' : 'day';
  const path = 'images/'+file+'.webp';
  if ($('picture').getAttribute('src')!==path) $('picture').src = path;
  scene.classList.toggle('variant',variant>=0);
  scene.classList.toggle('dark',night);
  scene.style.setProperty('--x',(-0.6-variant*101.25)+'%');
  $('picture').alt = (night?'夜晚':'白天')+'的小屋，'+breeds[pet]+(food<20?'，余粮不足':'');
  $('breed').textContent = breeds[pet];
}
function render() {
  const budget = daily*60;
  const food = Math.max(0,100-Math.floor(Math.max(0,used-budget)*100/budget));
  $('mins').textContent = pad(Math.floor(used/60));
  $("mins").parentElement.classList.toggle("long",used>=6000);
  $('secs').textContent = pad(used%60);
  $('clock').textContent = pad(Math.floor(elapsed/60))+':'+pad(elapsed%60);
  $('limit').textContent = daily+' 分钟';
  $('percent').textContent = food+'%';
  $('meter').setAttribute('aria-valuenow',food);
  $('meter').style.setProperty('--bar',food<20?'#d18739':'#36b37a');
  segments.forEach((s,i)=>s.style.setProperty('--fill',Math.min(100,Math.max(0,food*10-i*100))+'%'));
  $('hint').textContent = food===0?'今天的余粮已耗尽，放下手机休息一下吧。':
    food<20?'余粮不足 20%，该陪伙伴休息了。':
    used>budget?'已超过每日健康时长，继续刷屏会消耗余粮。':
    '超过 '+daily+' 分钟后，伙伴的余粮会逐渐减少。';
  $('speed').textContent = '每秒模拟 1 分钟 · 连续刷屏 '+threshold+' 分钟后提醒';
  room(food);
}
function controls() {
  $('capsule').hidden = !timer;
  $('start').innerHTML = timer ? icon('pause')+'暂停模拟' : icon('play')+(elapsed?'继续模拟':'模拟刷屏');
}
function pause() {
  clearInterval(timer);
  timer = null;
  controls();
}
function rest() {
  pause();
  elapsed = 0;
  alerted = false;
  controls();
  render();
}
function run() {
  if (timer) return pause();
  const base = performance.now();
  const start = elapsed;
  timer = setInterval(()=>{
    const next = start + Math.floor((performance.now()-base)*.06);
    const target = alerted ? next : Math.min(next,Math.max(start,threshold*60));
    used += target-elapsed;
    elapsed = target;
    render();
    if (!alerted && elapsed>=threshold*60) {
      alerted = true;
      pause();
      show('该休息一下啦','已经连续刷屏 '+Math.floor(elapsed/60)+' 分钟了。放下手机，陪伙伴歇一会儿吧。',[
        ['继续模拟',run],['结束本次',rest]
      ]);
    }
  },100);
  controls();
}
$('start').onclick = run;
document.addEventListener('visibilitychange',()=>{if(document.hidden) pause()});
function show(title,text,actions=[['知道了']]) {
  pause();
  $('title').textContent = title;
  $('content').textContent = text;
  $('options').replaceChildren();
  actions.forEach(([label,callback],i)=>{
    const button = document.createElement('button');
    button.textContent = label;
    if (i===actions.length-1) button.className='primary';
    button.onclick = ()=>{dialog.close(); callback?.()};
    $('options').append(button);
  });
  dialog.showModal();
}
$('close').onclick = ()=>dialog.close();
$('help').onclick = ()=>show('如何体验健康刷屏',
  '今天已模拟刷屏 28 分钟。点击「模拟刷屏」，每秒增加 1 分钟。默认连续刷屏 3 分钟时，伙伴会提醒你休息。\n\n点击伙伴名字切换宠物，点击日月图标切换场景。统计页可查看近七天的示例记录。\n\n网页仅演示安卓应用的主要功能，不监测其他应用。刷新页面即可恢复初始状态。');
$('rule').onclick = ()=>show('余粮怎么算？',
  '每日健康时长内，伙伴的余粮保持 100%。超出后按比例减少。\n\n按当前设置，刷到 '+(daily*1.5)+' 分钟时还剩一半，到 '+(daily*2)+' 分钟时耗尽。');
$('reset').onclick = ()=>show('重置计时？','今日刷屏时长将恢复为示例值 28 分钟，保留伙伴和提醒设置。',[
  ['取消'],['重置',()=>{used=28*60; rest()}]
]);
$('choose').onclick = ()=>{
  show('选择伙伴','',[]);
  breeds.forEach((name,i)=>{
    const b = document.createElement('button');
    b.className = 'pet'+(pet===i?' selected':'');
    b.setAttribute('aria-pressed',String(pet===i));
    b.innerHTML = '<span style="--offset:'+[-27,-140,-249][i]+'px"></span>'+name;
    b.onclick = ()=>{pet=i; render(); dialog.close()};
    $('options').append(b);
  });
};
$('light').onclick = ()=>{
  night = !night;
  $('light').innerHTML = icon(night?'sun':'moon');
  $('light').setAttribute('aria-label',night?'切换到白天':'切换到夜晚');
  render();
};
function stats() {
  const week = [21,36,25,18,43,32,Math.floor(used/60)];
  const max = Math.max(...week);
  $('chart').replaceChildren();
  week.forEach((n,i)=>{
    const day = new Date();
    day.setDate(day.getDate()+i-6);
    const col = document.createElement('div');
    const label = i===6?'今天':(day.getMonth()+1)+'/'+day.getDate();
    col.innerHTML = n+'<span style="height:'+Math.max(2,150*n/max)+'px"></span>'+label;
    $('chart').append(col);
  });
  $('average').textContent = Math.round(week.reduce((a,b)=>a+b,0)/7)+' 分钟';
  $('within').textContent = (week.slice(0,6).filter(n=>n<=daily).length+Number(used<=daily*60))+' 天';
}
function tab(id) {
  pause();
  nav.forEach(b=>{
    const active=b.dataset.target===id;
    $(b.dataset.target).hidden=!active;
    if(active) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  if(id==='history') stats();
  if(id==='settings'){
    $('daily').value=daily;
    $('threshold').value=threshold;
  }
}
nav.forEach(b=>b.onclick=()=>tab(b.dataset.target));
$('edit').onclick = ()=>{tab('settings');$('daily').focus()};
$('preferences').onsubmit = e=>{
  e.preventDefault();
  daily=Number($('daily').value);
  threshold=Number($('threshold').value);
  rest();
  tab('today');
};
render();
