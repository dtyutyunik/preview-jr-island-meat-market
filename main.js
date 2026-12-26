const find = selector => document.querySelector(selector);
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York', weekday: 'short', hourCycle: 'h23',
  hour: '2-digit', minute: '2-digit'
});
function updateHours(date = new Date()) {
  const parts = Object.fromEntries(clock.formatToParts(date).map(p => [p.type,p.value]));
  const day = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(parts.weekday);
  const minutes = Number(parts.hour)*60 + Number(parts.minute);
  const open = minutes >= 480 && minutes < (day === 6 ? 1140 : 1185);
  const state = open ? 'Open now' : 'Closed';
  const time = open ? 'until ' + (day === 6 ? '7 PM' : '7:45 PM') : 'opens 8 AM';
  find('#state').textContent = state;
  find('#time').textContent = time;
  find('#status').textContent = state + (open ? ' ' : ', ') + time;
  const pill = find('[data-hero-status]');
  pill.textContent = state + (open ? ' ' : ', ') + time;
  pill.classList.toggle('is-open', open); pill.classList.toggle('is-closed', !open);
  find('[data-mini-status]').textContent = state + (open ? ' ' : ', ') + time;
  document.querySelectorAll('table tr').forEach((row,i) => row.classList.toggle('today',i === day));
}
// The holiday note only shows from December 18 to 25, New York time.
const [month, date] = new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'numeric',day:'numeric'}).format().split('/').map(Number);
find('p.note').hidden = !(month === 12 && date >= 18 && date <= 25);
updateHours();
setInterval(updateHours, 10000);
document.addEventListener('visibilitychange', () => updateHours());

const mobile = matchMedia('(max-width:740px)');
const actions = find('.actions');
function positionActions() {
  (mobile.matches ? document.body : find('.info')).append(actions);
}
positionActions();
mobile.addEventListener('change',positionActions);

const gate = find('.gate');
const front = find('.front');
const motion = matchMedia('(prefers-reduced-motion:reduce)');
const texture = find('canvas');
texture.width = Math.min(innerWidth,1600);
texture.height = 720;
const ctx = texture.getContext('2d');
const grain = ctx.createImageData(texture.width,texture.height);
for(let i=0;i<grain.data.length;i+=4){
  grain.data[i]=grain.data[i+1]=grain.data[i+2]=Math.random()*255;
  grain.data[i+3]=180;
}
ctx.putImageData(grain,0,0);
let travel, auto = 0, started = false;
function render() {
  // The gate opens by itself; scrolling only makes it open sooner.
  const progress = Math.max(auto,Math.min(1,Math.max(0,scrollY / (innerHeight*.5))));
  gate.style.transform = 'translateY(' + (-progress*travel) + 'px)';
  gate.inert = progress >= .99;
}
function measure(){
  document.body.classList.toggle('enabled',!motion.matches);
  travel = gate.offsetHeight+36;
  render();
}
measure();
motion.addEventListener('change',measure);
addEventListener('resize',measure);
addEventListener('scroll',render,{passive:true});
function openGate(){
  if(started) return; started = true;
  const from = performance.now();
  (function step(now){
    const t = Math.min(1,Math.max(0,(now-from)/800));
    auto = t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2;
    render();
    if(t<1) requestAnimationFrame(step);
  })(from);
}
setTimeout(openGate,400);

const mini = find('.minibar');
function toggleMini(){ mini.classList.toggle('show', front.getBoundingClientRect().bottom < 0); }
addEventListener('scroll',toggleMini,{passive:true});
toggleMini();
