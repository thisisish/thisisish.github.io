/* ============================================================
   Security Knowledge Hub — shared framework (core.js)
   A track page defines window.SITE = {brandIcon, brandTitle, brandSub,
     heroTags[], heroTitleHTML, heroLead, stats[{n,l}],
     areas[{id,label}], modules[...], glossary{}, widgets{} } then loads this.
   Module shape: {id,area,title,diff,tags[],tools[],body(html),
     quiz{q,opts[{t,c,e}]}, revise[]}
============================================================ */
(function(){
const S = window.SITE || {};
const NS='http://www.w3.org/2000/svg';
// expose svg helper for widgets
window.el=function(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;};
window.T=function(word,label){return '<span class="term" data-term="'+word.toLowerCase()+'">'+(label||word)+'</span>';};

const GLOSSARY = Object.assign({}, S.glossary||{});
const diffLabel={beg:'Beginner',int:'Intermediate',adv:'Advanced'};

function render(){
  // brand
  const bt=document.getElementById('brandTitle'); if(bt)bt.textContent=S.brandTitle||'Security Hub';
  const bs=document.getElementById('brandSub'); if(bs)bs.textContent=S.brandSub||'';
  const bi=document.getElementById('brandIcon'); if(bi&&S.brandIcon)bi.textContent=S.brandIcon;
  const tt=document.getElementById('topTitle'); if(tt)tt.textContent=(S.brandIcon||'')+' '+(S.brandTitle||'');
  // hero
  const ht=document.getElementById('heroTags'); if(ht)ht.innerHTML=(S.heroTags||[]).map(t=>'<span class="pill '+(t.k||'')+'">'+t.t+'</span>').join('');
  const hh=document.getElementById('heroTitle'); if(hh)hh.innerHTML=S.heroTitleHTML||'';
  const hl=document.getElementById('heroLead'); if(hl)hl.innerHTML=S.heroLead||'';
  const hs=document.getElementById('heroStats'); if(hs)hs.innerHTML=(S.stats||[]).map(s=>'<div><b>'+s.n+'</b>'+s.l+'</div>').join('');
  // nav + content
  const navEl=document.getElementById('nav'), contentEl=document.getElementById('content');
  (S.areas||[]).forEach(a=>{
    const mods=(S.modules||[]).filter(m=>m.area===a.id); if(!mods.length)return;
    const grp=document.createElement('div');grp.className='grp';grp.innerHTML='<span>'+a.label+'</span><span class="ln"></span>';navEl.appendChild(grp);
    mods.forEach(m=>{const link=document.createElement('a');link.href='#'+m.id;link.dataset.mid=m.id;
      link.innerHTML='<span class="d '+m.diff+'"></span>'+m.title;navEl.appendChild(link);});
  });
  (S.modules||[]).forEach((m,i)=>{
    const area=(S.areas||[]).find(a=>a.id===m.area)||{id:'',label:''};
    const prev=i>0?S.modules[i-1].area:null;
    const sec=document.createElement('section');sec.id=m.id;sec.className='reveal';
    sec.dataset.search=(m.title+' '+(m.tags||[]).join(' ')+' '+m.body).toLowerCase();
    let head=''; if(m.area!==prev)head='<div class="areahead"><span class="big">AREA '+area.id+'</span><h2>'+area.label+'</h2></div>';
    const lvl='<span class="lvl '+m.diff+'"><i></i><i></i><i></i> '+diffLabel[m.diff]+'</span>';
    const tools=(!m.tools||m.tools[0]==='—')?'':'<div class="toolrow">'+m.tools.map(t=>'<span class="badge g">'+t+'</span>').join('')+'</div>';
    sec.innerHTML=head+'<h3><span class="mtag">'+m.id+'</span>'+m.title+' '+lvl+'</h3>'+m.body+tools+quizHTML(m)+
      (m.revise?'<div class="revise"><h4>⚡ Quick revision</h4><ul>'+m.revise.map(r=>'<li>'+r+'</li>').join('')+'</ul></div>':'');
    contentEl.appendChild(sec);
  });
}
function quizHTML(m){
  if(!m.quiz)return'';
  const opts=m.quiz.opts.map(o=>'<button class="opt" data-c="'+(o.c?1:0)+'" data-exp="'+encodeURIComponent(o.e)+'">'+o.t+'</button>').join('');
  return '<div class="quiz"><div class="q">🧠 Knowledge check — '+m.quiz.q+'</div>'+opts+'<div class="exp"></div></div>';
}

/* interactions */
function wire(){
  document.addEventListener('click',e=>{
    const opt=e.target.closest('.quiz .opt');
    if(opt){const quiz=opt.closest('.quiz');if(quiz.dataset.done)return;quiz.dataset.done=1;
      const exp=quiz.querySelector('.exp');
      quiz.querySelectorAll('.opt').forEach(o=>{if(o.dataset.c==='1')o.classList.add('correct');});
      if(opt.dataset.c==='1')exp.innerHTML='✅ '+decodeURIComponent(opt.dataset.exp);
      else{opt.classList.add('wrong');exp.innerHTML='❌ '+decodeURIComponent(opt.dataset.exp);}
      exp.classList.add('show');}
    const term=e.target.closest('.term'); if(term)showPop(term,e);
    if(!e.target.closest('#pop')&&!e.target.closest('.term')){const p=document.getElementById('pop');if(p)p.style.display='none';}
  });
  const pop=document.getElementById('pop'),popbody=document.getElementById('popbody');
  window.showPop=function(elm,e){
    const key=elm.dataset.term;const def=GLOSSARY[key]||'No definition found — use the research link.';
    popbody.innerHTML='<h5>'+elm.textContent+'</h5><div>'+def+'</div>'+
      '<a href="https://www.google.com/search?q='+encodeURIComponent(elm.textContent+' explained')+'" target="_blank" rel="noopener">🔎 Research “'+elm.textContent+'” deeper →</a>';
    pop.style.display='block';let x=e.clientX+14,y=e.clientY+14;const r=pop.getBoundingClientRect();
    if(x+r.width>innerWidth)x=innerWidth-r.width-12; if(y+r.height>innerHeight)y=e.clientY-r.height-12;
    pop.style.left=x+'px';pop.style.top=y+'px';
  };
  // search
  function doSearch(q){q=q.trim().toLowerCase();const nores=document.getElementById('nores');let any=false;
    document.querySelectorAll('section').forEach(s=>{const hit=!q||(s.dataset.search||'').includes(q);s.classList.toggle('hidden',!hit);if(hit)any=true;});
    if(nores)nores.style.display=any?'none':'block';
    document.querySelectorAll('#nav a').forEach(a=>{const sec=document.getElementById(a.dataset.mid);a.style.display=(!sec||sec.classList.contains('hidden'))?'none':'flex';});}
  ['search','searchM'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('input',e=>doSearch(e.target.value));});
  // reveal
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)en.target.classList.add('in')}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(s=>io.observe(s));
  // scrollspy + progress + backtop
  const navLinks=[...document.querySelectorAll('#nav a')];
  const spy=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){navLinks.forEach(l=>l.classList.remove('active'));
    const a=navLinks.find(l=>l.dataset.mid===en.target.id);if(a)a.classList.add('active');}}),{rootMargin:'-15% 0px -75% 0px'});
  document.querySelectorAll('section').forEach(s=>spy.observe(s));
  const prog=document.getElementById('prog'),backtop=document.getElementById('backtop');
  addEventListener('scroll',()=>{const h=document.documentElement;const sc=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;
    if(prog)prog.style.width=sc+'%';if(backtop)backtop.style.display=h.scrollTop>600?'block':'none';});
  if(backtop)backtop.onclick=()=>scrollTo({top:0,behavior:'smooth'});
}

/* hero particle canvas */
function heroCanvas(){
  const c=document.getElementById('heroCanvas');if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;
  function size(){c.width=c.offsetWidth;c.height=c.offsetHeight;}size();addEventListener('resize',size);
  const N=46,pts=[];for(let i=0;i<N;i++)pts.push({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0006,vy:(Math.random()-.5)*.0006});
  function loop(){ctx.clearRect(0,0,c.width,c.height);
    for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>1)p.vx*=-1;if(p.y<0||p.y>1)p.vy*=-1;}
    for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=pts[i],b=pts[j];const dx=(a.x-b.x)*c.width,dy=(a.y-b.y)*c.height;const d=Math.hypot(dx,dy);
      if(d<120){ctx.strokeStyle='rgba(79,224,189,'+(.12*(1-d/120))+')';ctx.beginPath();ctx.moveTo(a.x*c.width,a.y*c.height);ctx.lineTo(b.x*c.width,b.y*c.height);ctx.stroke();}}
    for(const p of pts){ctx.fillStyle='rgba(90,160,255,.6)';ctx.beginPath();ctx.arc(p.x*c.width,p.y*c.height,1.6,0,7);ctx.fill();}
    requestAnimationFrame(loop);}
  loop();
}

function init(){
  render(); wire(); heroCanvas();
  const W=S.widgets||{};
  Object.keys(W).forEach(k=>{try{W[k]();}catch(err){console.error('widget '+k,err);}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
})();
