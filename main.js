(() => {
  const root = document.documentElement;
  const hero = document.getElementById('hero');
  const sign = document.querySelector('.sign');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // keep the sticky stage under the sign
  const setSignH = () => root.style.setProperty('--sign-h', sign.offsetHeight + 'px');
  setSignH(); addEventListener('resize', setSignH);

  // hours and open status in New York time
  const HOURS = {0:[8*60,19*60],1:[480,1185],2:[480,1185],3:[480,1185],4:[480,1185],5:[480,1185],6:[480,1185]};
  const fmt = m => { const h = Math.floor(m/60), mm = m%60, ap = h >= 12 ? 'PM' : 'AM', h12 = ((h+11)%12)+1; return h12 + (mm ? ':' + String(mm).padStart(2,'0') : '') + ' ' + ap; };
  function nyNow(){
    const p = new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    const g = t => p.find(x => x.type === t).value;
    const day = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday'));
    return {day, min: (parseInt(g('hour'),10)%24)*60 + parseInt(g('minute'),10)};
  }
  function status(){
    const {day, min} = nyNow();
    const [o,c] = HOURS[day];
    document.querySelectorAll('.hours tr').forEach(tr => tr.classList.toggle('is-today', +tr.dataset.day === day));
    let open = min >= o && min < c, text, gateText;
    if (open){ text = 'Open now, until ' + fmt(c); gateText = 'Open till ' + fmt(c); }
    else if (min < o){ text = 'Closed now, opens ' + fmt(o) + ' today'; gateText = 'Opens ' + fmt(o); }
    else { const n = HOURS[(day+1)%7][0]; text = 'Closed now, opens ' + fmt(n) + ' tomorrow'; gateText = 'Opens ' + fmt(n); }
    const b = document.querySelector('[data-status-badge]');
    b.textContent = text; b.classList.toggle('is-open', open); b.classList.toggle('is-closed', !open);
    const gt = document.querySelector('[data-status-gate]');
    gt.textContent = gateText; gt.classList.toggle('is-open', open);
  }
  status(); setInterval(status, 60000);

  // the gate: scroll progress through the tall hero rolls it up
  let ticking = false;
  function update(){
    ticking = false;
    if (reduce.matches){ hero.style.setProperty('--p', 1); return; }
    const r = hero.getBoundingClientRect();
    const run = hero.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / (run * 0.7)));
    hero.style.setProperty('--p', p.toFixed(4));
    hero.classList.toggle('is-up', p > 0.98);
  }
  addEventListener('scroll', () => { if (!ticking){ ticking = true; requestAnimationFrame(update); } }, {passive:true});
  addEventListener('resize', update);
  reduce.addEventListener?.('change', update);
  update();

  // button rolls the gate up for people who do not scroll
  document.getElementById('openUp').addEventListener('click', () => {
    const target = hero.offsetTop + (hero.offsetHeight - innerHeight) * 0.72;
    scrollTo({top: target, behavior: reduce.matches ? 'auto' : 'smooth'});
  });
})();
