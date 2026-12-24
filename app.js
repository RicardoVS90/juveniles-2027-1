/* =====================================================================
   Juveniles · «Antes y después» · motor de la web
   El contenido de cada lección está en datos/lecciones-*.js
   y los versículos (RV 1960, como en el folleto) en datos/versos.js
   ===================================================================== */
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle = a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const L_ = ()=>App.L;
const BOOKS = {GEN:"Génesis",EXO:"Éxodo",LEV:"Levítico",DEU:"Deuteronomio",JOS:"Josué",JDG:"Jueces","2SA":"2 Samuel","1KI":"1 Reyes","2KI":"2 Reyes","2CH":"2 Crónicas",JOB:"Job",PSA:"Salmo",PRO:"Proverbios",ISA:"Isaías",JER:"Jeremías",EZK:"Ezequiel",AMO:"Amós",MIC:"Miqueas",MAT:"Mateo",MRK:"Marcos",LUK:"Lucas",JHN:"Juan",ACT:"Hechos",ROM:"Romanos","1CO":"1 Corintios","2CO":"2 Corintios",GAL:"Gálatas",EPH:"Efesios",PHP:"Filipenses",COL:"Colosenses","2TI":"2 Timoteo",HEB:"Hebreos",JAS:"Santiago","1PE":"1 Pedro","2PE":"2 Pedro","1JN":"1 Juan",JUD:"Judas",REV:"Apocalipsis"};
function refLabel(k){ if(VERSOS[k]) return VERSOS[k].r; const p=k.split("."); return (BOOKS[p[0]]||p[0])+" "+p[1]+(p[2]?":"+p[2]:""); }
function V(k,label){ return `<button class="vref" data-v="${k}">${esc(label||refLabel(k))}</button>`; }
function bibleUrl(k){ const p=k.split("."); let v=p.slice(0,3).join("."); if(p[2]&&p[2].includes("-")&&p[3]) v=p[0]+"."+p[1]; return `https://www.bible.com/bible/149/${v}.RVR1960`; }
/* Reemplaza [[CLAVE|texto]] por botones de versículo dentro de los textos */
function rich(s){ return String(s).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,k,l)=>V(k.trim(),l&&l.trim())); }

/* ---------------- estado ---------------- */
const Store = {
  k:"juveniles-2027-1-v1",
  s:{xp:0,done:{},notes:{},seen:{},last:0},
  load(){ try{ const d=JSON.parse(localStorage.getItem(this.k)); if(d) this.s=Object.assign(this.s,d);}catch(e){} },
  save(){ try{ localStorage.setItem(this.k,JSON.stringify(this.s)); }catch(e){} }
};
Store.load();
function award(id,pts,msg){
  if(Store.s.done[id]) return false;
  Store.s.done[id]=1; Store.s.xp+=pts; Store.save(); paintXP();
  toast(`+${pts} XP · ${msg||"¡Bien!"}`);
  if(App.L) App.markDone();
  return true;
}
function paintXP(){ $("#xpn").textContent=Store.s.xp; $("#xpb").style.width=Math.min(100,Store.s.xp/40)+"%"; }
let tT; function toast(t){ const el=$("#toast"); el.textContent=t; el.classList.add("show"); clearTimeout(tT); tT=setTimeout(()=>el.classList.remove("show"),1900); }
const lessonKeys = n=>["op"+n,"quiz"+n,"game"+n,"week"+n,"sum"+n];
function lessonProgress(n){ return lessonKeys(n).filter(k=>Store.s.done[k]).length; }

/* ---------------- Lumi ---------------- */
const Lumi = {
  t:null,
  say(html,ms=6500,mood){ $("#bubt").innerHTML=html; $("#bub").classList.add("show"); clearTimeout(this.t); if(ms) this.t=setTimeout(()=>this.hide(),ms); this.mood(mood); },
  hide(){ $("#bub").classList.remove("show"); },
  mood(m){ const b=$("#lumiBod"), mo=$("#lumiMouth"); b.classList.remove("jump","sad"); void b.offsetWidth;
    if(m==="happy"){ b.classList.add("jump"); mo.setAttribute("d","M48 78 Q60 94 72 78"); }
    else if(m==="sad"){ b.classList.add("sad"); mo.setAttribute("d","M50 86 Q60 80 70 86"); setTimeout(()=>mo.setAttribute("d","M50 80 Q60 90 70 80"),1400); }
    else mo.setAttribute("d","M50 80 Q60 90 70 80"); },
  cheers:["¡Eso! Vas muy bien 🔥","¡Genial! Se nota que leíste 📖","¡Correcto! Seguimos ✨","¡Así se hace! Sumaste puntos 🙌","¡Bien ahí! 🚀"],
  oops:["Casi… ¡probá de nuevo! Tocá 💡 si necesitás pista.","No pasa nada, equivocarse es parte de aprender 💪","Uy, esa no. Leé el versículo y volvé a intentar 📖"],
  cheer(){ this.say(this.cheers[Math.floor(Math.random()*this.cheers.length)],3000,"happy"); },
  oop(){ this.say(this.oops[Math.floor(Math.random()*this.oops.length)],3600,"sad"); },
  tips:["Tocá cualquier <b>📖 versículo</b> para leerlo en la Reina-Valera 1960.","Tu progreso se guarda en este dispositivo. ¡Podés volver cuando quieras!","Los juegos están al final de cada lección: usan todo lo que vas a leer 😉","¿Te trabaste? En los juegos tenés <b>💡 Pista</b> y <b>👁 Mostrar respuesta</b>.","Un día por vez: «Tu semana» tiene una actividad para cada día 📅"],
  tap(){ const t=(App.L&&App.L.lumi)?[...this.tips,...App.L.lumi]:this.tips; this.say(t[Math.floor(Math.random()*t.length)],7000,"happy"); },
  help(){ const h={
      inicio:"Elegí una lección de la lista. Las que tienen ✔ ya las completaste.",
      portada:"Bajá sección por sección, en orden. El Texto clave está al comienzo de «La historia» y los juegos al final.",
      sabias:"Leé el dato: prepara el tema de la lección.",
      opinas:"No hay respuestas incorrectas: respondé con sinceridad y después mirá lo que comenta Lumi.",
      historia:"Recorré las escenas. Tocá los 📖 para leer los versículos y abrí el pasaje completo si querés leerlo entero.",
      explica:"Escribí tus respuestas (se guardan solas). Si te trabás, tocá «Pista de Lumi».",
      impacto:"Tocá cada tarjeta para leer el versículo completo. ¿Cuál te habla más hoy?",
      luz:"Leé la cita de Elena G. de White y las frases de otros autores.",
      aplica:"Un día por vez: abrí el día, leé, escribí y marcalo como hecho ✔.",
      juegos:"Usá 💡 Pista si te trabás, o 👁 Mostrar respuesta para verla unos segundos.",
      resumen:"Lo esencial de la lección en pocas líneas. Ideal para repasar antes de la Escuela Sabática."
    }; this.say("<b>Ayuda:</b> "+(h[App.current]||h.portada),9000); }
};

/* ---------------- Versículos ---------------- */
const Verse = {
  open(k){
    const d=VERSOS[k];
    $("#mt").innerHTML=esc(d?d.r:refLabel(k))+'<span class="ver">RV 1960</span>';
    if(d){
      $("#mb").innerHTML='<p class="vt">'+esc(d.t)+'</p>';
      $("#mcopy").style.display="";
      $("#mcopy").onclick=()=>{ const t=`«${d.t}» (${d.r}, RV 1960)`; navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>toast("Copiado 📋")).catch(()=>{}); };
    }else{
      $("#mb").innerHTML='<p class="long">Este pasaje no aparece impreso en el folleto. Abrilo en la Reina-Valera 1960 con el botón de abajo y leelo con calma. 📖</p>';
      $("#mcopy").style.display="none";
    }
    $("#mlink").href=bibleUrl(k);
    $("#modal").classList.add("show");
    Store.s.seen[k]=1; Store.save();
    $$(`.vcard[data-v="${k}"]`).forEach(c=>c.classList.add("seen"));
    const n=Object.keys(Store.s.seen).length;
    if(n===10) award("v10",20,"Lector curioso 📖");
    if(n===40) award("v40",50,"Explorador de la Palabra 🧭");
  },
  close(){ $("#modal").classList.remove("show"); }
};
document.addEventListener("click",e=>{ const b=e.target.closest("[data-v]"); if(b){ e.preventDefault(); Verse.open(b.dataset.v); }});
document.addEventListener("keydown",e=>{ if(e.key==="Escape") Verse.close(); });

/* ---------------- Mostrar respuesta unos segundos ---------------- */
const Peek = { busy:{},
  run(id,show,hide,ms=4000){
    if(this.busy[id]) return; this.busy[id]=1;
    const lesson=App.L&&App.L.n, bar=document.getElementById("pk-"+id); show();
    if(bar){ bar.classList.add("on"); const i=bar.firstElementChild; i.style.transition="none"; i.style.width="100%"; void i.offsetWidth; i.style.transition=`width ${ms}ms linear`; i.style.width="0%"; }
    Lumi.say("👀 Mirá bien… ¡la respuesta desaparece en "+Math.round(ms/1000)+" segundos!",ms);
    setTimeout(()=>{ delete this.busy[id]; if(!App.L||App.L.n!==lesson||!document.body.contains(bar)) return; hide(); bar.classList.remove("on"); },ms);
  }
};
const peekBtn = id => `<button class="btn ghost" onclick="${id}.peek()">👁 Mostrar respuesta</button>`;
const peekBar = id => `<div class="peekbar" id="pk-${id}"><i></i></div>`;

/* ---------------- Render ---------------- */
const SECS = [["portada","🏁","Inicio"],["sabias","💡","¿Lo sabías?"],["opinas","🤔","¿Qué opinas?"],["historia","📜","La historia"],["explica","✍️","Explica"],["impacto","🎯","Impacto"],["luz","🕯️","Más luz"],["aplica","📅","Tu semana"],["juegos","🎮","Juegos"],["resumen","📝","Resumen"]];
function secHead(ic,small,title){ return `<div class="sec-h"><div class="sec-ic">${ic}</div><div><small>${small}</small><h2>${title}</h2></div><span class="done-tag">✔ hecho</span></div>`; }

const App = {
  L:null, current:"inicio",
  init(){
    $("#lsel").innerHTML=`<option value="">Todas las lecciones</option>`+LECCIONES.map(l=>`<option value="${l.n}">L${l.n} · ${esc(l.titulo)}</option>`).join("");
    paintXP();
    addEventListener("hashchange",()=>this.route());
    const q=new URLSearchParams(location.search).get("leccion");
    if(q && !location.hash) location.hash="#/leccion/"+q;
    this.route();
  },
  route(){ const m=location.hash.match(/^#\/leccion\/(\d+)/); if(m){ const n=+m[1]; if(LECCIONES.find(l=>l.n===n)) return this.render(n); } this.renderHome(); },
  open(n){ location.hash="#/leccion/"+n; },
  home(){ location.hash="#/"; },
  renderHome(){
    this.L=null; this.current="inicio"; $("#lsel").value=""; $("#chips").innerHTML="";
    const months={};
    LECCIONES.forEach(l=>{(months[l.mes]=months[l.mes]||[]).push(l)});
    let h=`<figure class="cover"><img src="img/portada.jpg" alt="Portada del trimestre: Juveniles, «Antes y después»"></figure>
    <div class="home-intro card">
      <h3>De qué tratan las lecciones</h3>
      <p class="mut" style="margin:0 0 8px">Este trimestre recorremos el «antes y después» de la historia de Dios con la humanidad: desde la caída de Lucifer y la creación hasta Jacob y su familia. Son historias reales de personas que se encontraron con Dios y decidieron seguirlo… o alejarse de él.</p>
      <p class="mut" style="margin:0">Cada lección tiene las secciones de la revista: <b>¿Lo sabías?</b>, <b>¿Qué opinas?</b>, <b>Identifícate con la historia</b>, <b>Explica la historia</b>, <b>Puntos de impacto</b>, <b>Más luz</b>, <b>Puntos de vista</b> y <b>Aplícala a tu vida</b>, además de juegos, una trivia y un resumen final.</p>
    </div>`;
    for(const [mes,ls] of Object.entries(months)){
      h+=`<div class="month"><h2>${esc(mes)}</h2><div class="lgrid">${ls.map(l=>{const p=lessonProgress(l.n);return `<button class="lcard" onclick="App.open(${l.n})"><img src="img/l${l.n}.jpg" alt="" loading="lazy"><span class="pg ${p===5?"full":""}">${p===5?"✔ completa":p+"/5"}</span><div class="b"><small>Lección ${l.n}</small><b>${esc(l.titulo)}</b><span>${esc(l.tema)}</span></div></button>`}).join("")}</div></div>`;
    }
    h+=`<section id="logros">${secHead("🏆","Tu progreso","Logros")}<div class="badges" id="badges"></div></section>`;
    h+=this.footer();
    $("#app").innerHTML=h; Badges.render(); window.scrollTo({top:0,behavior:"instant"});
    clearTimeout(this.gT); this.gT=setTimeout(()=>Lumi.say("¡Hola! Soy <b>Lumi</b> 🏮. Elegí una lección para empezar. Este trimestre: <b>Antes y después</b>.",6500,"happy"),400);
  },
  footer(){ return `<footer>Lecciones interactivas de Escuela Sabática para <b>Juveniles</b> · I trimestre 2027 · «Antes y después».<br>Textos bíblicos: Reina-Valera 1960 © Sociedades Bíblicas Unidas, tal como aparecen en la lección. Citas de Elena G. de White: <i>Patriarcas y profetas</i>, <i>El camino a Cristo</i>.<br>Desarrollo: <b>Rickelisoft</b> · Lambaré, Paraguay · <a href="mailto:rickelisoft@gmail.com">rickelisoft@gmail.com</a></footer>`; },
  render(n){
    const L=this.L=LECCIONES.find(l=>l.n===n); Store.s.last=n; Store.save();
    $("#lsel").value=String(n);
    $("#chips").innerHTML=SECS.map(([id,ic,t])=>`<a href="#/leccion/${n}" data-s="${id}" onclick="event.preventDefault();document.getElementById('${id}').scrollIntoView()">${ic} ${t}</a>`).join("");
    let h="";
    h+=`<section id="portada" class="hero">
      <div class="kicker"><b>Lección ${L.n}</b> ${esc(L.mes)}</div>
      <h1>${esc(L.titulo)}</h1>
      <p class="lead">${esc(L.tema)}</p>
      <div class="meta"><span class="pill">📖 El relato bíblico: <b>${L.relato.map(r=>V(r[0],r[1])).join(" ")}</b></span><span class="pill">📚 Comentario: <b>${esc(L.comentario)}</b></span></div>
      <figure class="illus"><img src="img/l${L.n}.jpg" alt="${esc(L.imgAlt||"Ilustración de la lección")}"><figcaption>Ilustración de la revista · Lección ${L.n}</figcaption></figure>
      <p class="note" style="margin-top:14px">🧭 Recorré la lección en orden: los <b>juegos están al final</b> y usan todo lo que vas a leer.</p>
    </section>`;
    h+=`<section id="sabias">${secHead("💡","Para empezar","¿Lo sabías?")}<div class="card fact">${rich(L.sabias)}</div></section>`;
    h+=`<section id="opinas">${secHead("🤔","Ahora vos","¿Qué opinas?")}<div class="game" id="g-op">${Opinas.html(L)}</div></section>`;
    h+=`<section id="historia">${secHead("📜","Identifícate con la historia","La historia")}
      <div class="card key" style="margin-bottom:14px"><div class="kicker" style="margin-bottom:10px">Texto clave</div><p>«${esc(VERSOS[L.clave].t)}»</p>${V(L.clave)}</div>
      <div class="scenes">${L.escenas.map((s,i)=>`<div class="scene"><div class="n">${s[0]}</div><div><h4>${i+1}. ${esc(s[1])}</h4><p>${rich(s[2])}</p>${s[3]?V(s[3]):""}</div></div>`).join("")}</div>
      ${L.notaHistoria?`<div class="card" style="margin-top:12px">${rich(L.notaHistoria)}</div>`:""}
      <div class="card" style="margin-top:12px"><b>📖 Leé el pasaje completo (RV 1960):</b><div class="row" style="margin-top:8px">${L.pasaje.map(p=>`<a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.bible.com/bible/149/${p[0]}.RVR1960">${esc(p[1])} ↗</a>`).join("")}</div></div>
    </section>`;
    h+=`<section id="explica">${secHead("✍️","Explica la historia","Pensá y respondé")}
      ${L.explica.map((q,i)=>{const id=`e${L.n}-${i}`;return `<div class="q"><div class="qt">${i+1}. ${rich(q[0])}</div><textarea data-note="${id}" placeholder="Escribí tu respuesta…">${esc(Store.s.notes[id]||"")}</textarea><div class="row" style="margin-top:8px"><button class="btn sm ghost" onclick="this.closest('.q').querySelector('.hint').classList.toggle('show')">💡 Pista de Lumi</button><span class="saved" id="sv-${id}">Guardado ✓</span></div><div class="hint">🏮 ${rich(q[1])}</div></div>`}).join("")}
    </section>`;
    h+=`<section id="impacto">${secHead("🎯","Puntos de impacto","Versículos que pegan fuerte")}<div class="vgrid">${L.impacto.map(([k,t])=>`<button class="vcard ${Store.s.seen[k]?"seen":""}" data-v="${k}"><b>${esc(refLabel(k))}</b><span>${esc(t)}</span></button>`).join("")}</div></section>`;
    h+=`<section id="luz">${secHead("🕯️","Más luz y puntos de vista","Lo que otros dijeron")}<div class="card egw"><div class="kicker" style="margin-bottom:8px">Más luz</div><p class="quote">«${esc(L.luz.t)}»<cite>— Elena G. de White, ${esc(L.luz.c)}</cite></p></div>${L.vista.map(q=>`<div class="card"><p class="quote">«${esc(q[0])}»<cite>— ${esc(q[1])}</cite></p></div>`).join("")}</section>`;
    h+=`<section id="aplica">${secHead("📅","Aplícala a tu vida","Tu semana con Dios")}<div class="days">${L.dias.map((d,i)=>{const id=`d${L.n}-${i}`;return `<details class="day ${Store.s.done[id]?"done":""}" id="${id}"><summary><span class="d">${d[0]}</span><span>${esc(d[1])}</span><span class="ck">✓</span></summary><div class="body">${rich(d[2])}<textarea data-note="n-${id}" placeholder="Escribí acá…">${esc(Store.s.notes["n-"+id]||"")}</textarea><div class="row" style="margin-top:8px"><button class="btn sm" onclick="Days.done('${id}')">Marcar como hecho ✔</button><span class="saved" id="sv-n-${id}">Guardado ✓</span></div></div></details>`}).join("")}</div>
      <div class="card" style="margin-top:12px;display:flex;gap:14px;align-items:center"><div style="font-size:34px">📚</div><div><b>Plan de lectura para esta semana</b><br><span class="mut">${esc(L.comentario)}. Siguiendo este plan podrás leer al menos un libro cada año de la serie El conflicto de los siglos.</span></div></div>
    </section>`;
    h+=`<section id="juegos">${secHead("🎮","Repaso final","Juegos y desafíos")}<p class="note">Ya leíste toda la lección: ahora ponela a prueba. Si te trabás, usá 💡 Pista o 👁 Mostrar respuesta.</p>${Game.html(L)}<div class="game" id="g-quiz"><div class="game-h"><span class="tag">Trivia</span><h3>Desafío de ${L.quiz.length} preguntas</h3></div><div id="quiz"></div></div></section>`;
    const R=L.resumen;
    h+=`<section id="resumen">${secHead("📝","Para llevar","Resumen de la lección")}
      <div class="card sum-big"><div class="kicker">La gran idea</div><p>${esc(R.gran)}</p></div>
      <div class="sum-list">${R.puntos.map(([e,t,d,k],i)=>`<div class="sum-item"><div class="e">${e}</div><div><b>${i+1}. ${esc(t)}</b><p>${esc(d)}</p>${k?V(k):""}</div></div>`).join("")}</div>
      <div class="card" style="margin-top:12px"><h3>📌 Para memorizar</h3><p style="font-family:Georgia,serif;font-size:18px;margin:0 0 8px">«${esc(VERSOS[R.memo].t)}»</p>${V(R.memo)}</div>
      <div class="card" style="margin-top:12px"><h3>💭 Pregunta para llevar</h3><p style="margin:0 0 12px">${esc(R.pregunta)}</p><button class="btn" onclick="Resumen.done()">✔ Lo entendí</button></div>
    </section>`;
    const prev=LECCIONES.find(l=>l.n===n-1), next=LECCIONES.find(l=>l.n===n+1);
    h+=`<nav class="foot-nav" aria-label="Cambiar de lección"><button ${prev?`onclick="App.open(${prev.n})"`:"disabled"}><small>← Lección ${prev?prev.n:""}</small>${prev?esc(prev.titulo):"—"}</button><button ${next?`onclick="App.open(${next.n})"`:"disabled"}><small>Lección ${next?next.n:""} →</small>${next?esc(next.titulo):"—"}</button><button class="all" onclick="App.home()">🏠 Todas las lecciones</button></nav>`;
    h+=this.footer();
    $("#app").innerHTML=h;
    $$("textarea[data-note]").forEach(t=>t.addEventListener("input",Notes.on));
    Opinas.init(L); Game.init(L); Quiz.init(L); this.spy(); this.markDone();
    window.scrollTo({top:0,behavior:"instant"});
    clearTimeout(this.gT); this.gT=setTimeout(()=>Lumi.say(L.hola||`¡Vamos con la <b>lección ${L.n}</b>! Tocá los 📖 para leer los versículos.`,6500,"happy"),400);
  },
  markDone(){ const L=this.L; if(!L) return; const d=Store.s.done, n=L.n;
    const map={opinas:"op"+n,juegos:"quiz"+n,aplica:"week"+n,resumen:"sum"+n};
    for(const [s,k] of Object.entries(map)){ const el=$("#"+s); if(el) el.classList.toggle("done",!!d[k]); } },
  spy(){ if(this.obs) this.obs.disconnect();
    this.obs=new IntersectionObserver(es=>{es.forEach(e=>{ if(e.isIntersecting){ this.current=e.target.id; $$("#chips a").forEach(a=>{const on=a.dataset.s===e.target.id;a.classList.toggle("on",on); if(on){ const ch=$("#chips"); ch.scrollTo({left:a.offsetLeft-ch.clientWidth/2+a.offsetWidth/2,behavior:"smooth"}); }}); }});},{rootMargin:"-45% 0px -50% 0px"});
    $$("main section").forEach(s=>this.obs.observe(s)); }
};

/* notas */
const Notes = { t:{}, on(e){ const id=e.target.dataset.note; Store.s.notes[id]=e.target.value; clearTimeout(Notes.t[id]); Notes.t[id]=setTimeout(()=>{ Store.save(); const s=document.getElementById("sv-"+id); if(s){s.classList.add("on");setTimeout(()=>s.classList.remove("on"),1200);} const n=Object.values(Store.s.notes).filter(v=>v&&v.trim().length>15).length; if(n>=3) award("writer",25,"Pensador profundo ✍️"); if(n>=30) award("writer30",60,"Escritor del trimestre 🖊️"); },600); } };
const Days = { done(id){ const d=document.getElementById(id); d.classList.add("done"); d.open=false; award(id,10,"Día completado"); const L=App.L, all=L.dias.every((_,i)=>Store.s.done[`d${L.n}-${i}`]); if(all){ award("week"+L.n,50,"¡Semana completa! 🏅"); confetti(); } else Lumi.cheer(); } };
const Resumen = { done(){ const n=App.L.n; award("sum"+n,20,"Lección resumida 📝"); Lumi.say(n===13?"¡Terminaste el trimestre! 🎉 Dios sigue escribiendo tu «antes y después».":"¡Bien! Ya tenés lo esencial. Cuando quieras, seguí con la <b>lección "+(n+1)+"</b> 👉",7000,"happy"); } };

/* =================== ¿Qué opinas? =================== */
const Opinas = {
  html(L){ const o=L.opinas; let h=`<p style="margin-top:0">${rich(o.intro)}</p>`;
    if(o.tipo==="rank") h+=`<ol class="order" id="opRank"></ol><div class="row"><button class="btn" onclick="Opinas.finish()">Listo, ver lo que piensa Lumi</button></div>`;
    else if(o.tipo==="poll"||o.tipo==="rate") h+=o.items.map((it,i)=>`<div class="poll" id="pl${i}"><div class="st">${String.fromCharCode(97+i)}. ${rich(it[0])}</div><div class="ch">${o.opciones.map(c=>`<button onclick="Opinas.pick(${i},this)">${esc(c)}</button>`).join("")}</div>${it[1]?`<div class="fb">🏮 ${rich(it[1])}</div>`:""}</div>`).join("")+(o.tipo==="rate"?`<div class="row" style="margin-top:12px"><button class="btn" onclick="Opinas.finish()">Ver lo que piensa Lumi</button></div>`:"");
    else if(o.tipo==="pick") h+=`<div class="picks">${o.items.map((it,i)=>`<button class="pk" data-i="${i}" onclick="this.classList.toggle('on')"><span>${String.fromCharCode(97+i)}. ${esc(it[0])}<span class="fbx">${it[1]?"🙋 ":"✅ "}${esc(it[2])}</span></span></button>`).join("")}</div><div class="row"><button class="btn" onclick="Opinas.checkPick()">Ver respuesta</button></div>`;
    else if(o.tipo==="fill") h+=`<div class="fills">${o.items.map((it,i)=>`<div class="fill" id="fl${i}"><select data-i="${i}"><option value="">— elegí —</option>${shuffle(o.items.map(x=>x[0])).map(x=>`<option>${esc(x)}</option>`).join("")}</select><span>${esc(it[1])}</span></div>`).join("")}</div><div class="row"><button class="btn" onclick="Opinas.checkFill()">Comprobar</button><button class="btn ghost" onclick="Opinas.peekFill()">👁 Mostrar respuesta</button></div>${peekBar("Opf")}`;
    else if(o.tipo==="words") h+=`<div class="wchips">${o.items.map(w=>`<button class="wchip" onclick="Opinas.word(this)">${esc(w)}</button>`).join("")}</div>${(o.extra||[]).map((x,i)=>`<div class="q" style="margin-top:10px"><div class="qt">${esc(x)}</div><textarea data-note="op${L.n}-x${i}" placeholder="Escribí acá…">${esc(Store.s.notes[`op${L.n}-x${i}`]||"")}</textarea></div>`).join("")}<div class="row" style="margin-top:12px"><button class="btn" onclick="Opinas.finish()">Listo, ver lo que piensa Lumi</button></div>`;
    else if(o.tipo==="list") h+=`${o.campos.map((x,i)=>`<div class="q" style="margin-top:10px"><div class="qt">${rich(x)}</div><textarea data-note="op${L.n}-x${i}" placeholder="Escribí acá…">${esc(Store.s.notes[`op${L.n}-x${i}`]||"")}</textarea></div>`).join("")}${(o.items||[]).map((it,i)=>`<div class="poll" id="pl${i}"><div class="st">${rich(it[0])}</div><div class="ch">${o.opciones.map(c=>`<button onclick="Opinas.pick(${i},this)">${esc(c)}</button>`).join("")}</div>${it[1]?`<div class="fb">🏮 ${rich(it[1])}</div>`:""}</div>`).join("")}<div class="row" style="margin-top:12px"><button class="btn" onclick="Opinas.finish()">Listo, ver lo que piensa Lumi</button></div>`;
    h+=`<div class="hint" id="opFb">🏮 ${rich(o.fb||"")}</div>`;
    if(o.preguntas) h+=`<div class="card" style="margin-top:12px;background:var(--bg2)"><b>Para pensar:</b><ul style="margin:8px 0 0;padding-left:20px;color:var(--mut)">${o.preguntas.map(p=>`<li>${rich(p)}</li>`).join("")}</ul></div>`;
    return h; },
  init(L){ const o=L.opinas; this.picked={};
    if(o.tipo==="rank"){ this.cur=o.items.map((_,i)=>i); this.paintRank(); } },
  paintRank(){ const o=App.L.opinas; $("#opRank").innerHTML=this.cur.map((ix,p)=>`<li><span class="num">${p+1}</span><span class="t">${esc(o.items[ix])}</span><span class="ar"><button aria-label="Subir" onclick="Opinas.mv(${p},-1)">▲</button><button aria-label="Bajar" onclick="Opinas.mv(${p},1)">▼</button></span></li>`).join("")+`<li style="border-style:dashed;justify-content:space-between;font-size:13px;color:var(--dim)"><span>▲ ${esc(o.top||"1 = arriba")}</span><span>${esc(o.bottom||"")} ▼</span></li>`; },
  mv(p,d){ const q=p+d; if(q<0||q>=this.cur.length) return; [this.cur[p],this.cur[q]]=[this.cur[q],this.cur[p]]; this.paintRank(); },
  pick(i,b){ const p=$("#pl"+i); $$("button",p).forEach(x=>x.classList.remove("on")); b.classList.add("on"); const f=$(".fb",p); if(f) f.classList.add("show"); this.picked[i]=1;
    const o=App.L.opinas; if(o.tipo==="poll" && Object.keys(this.picked).length===o.items.length) this.finish(); },
  word(b){ const o=App.L.opinas; if(!b.classList.contains("on") && $$(".wchip.on").length>=(o.max||3)){ Lumi.say(`Elegí solo <b>${o.max||3}</b> palabras 😉`,2500); return; } b.classList.toggle("on"); },
  finish(){ $("#opFb").classList.add("show"); award("op"+App.L.n,15,"Opinaste con sinceridad 🤔"); Lumi.say("¡Gracias por responder con sinceridad! Leé el comentario de abajo 👇",4500,"happy"); },
  checkPick(){ const o=App.L.opinas; $$(".pk").forEach(b=>{ const it=o.items[+b.dataset.i], sel=b.classList.contains("on"); b.classList.add("rev"); b.classList.toggle("ok",sel===it[1]); b.classList.toggle("no",sel!==it[1]); }); this.finish(); },
  checkFill(){ const o=App.L.opinas; let ok=0; $$(".fill select").forEach(s=>{ const i=+s.dataset.i, good=s.value===o.items[i][0]; s.parentElement.classList.toggle("ok",good); s.parentElement.classList.toggle("no",!good); if(good) ok++; });
    if(ok===o.items.length){ this.finish(); confetti(); } else Lumi.say(`Tenés <b>${ok} de ${o.items.length}</b>. Revisá los rojos 😉`,4000,ok>2?"happy":"sad"); },
  peekFill(){ const o=App.L.opinas, sels=$$(".fill select"), save=sels.map(s=>s.value); Peek.run("Opf",()=>sels.forEach(s=>{ s.value=o.items[+s.dataset.i][0]; s.parentElement.classList.add("ok"); }),()=>sels.forEach((s,k)=>{ s.value=save[k]; s.parentElement.classList.remove("ok","no"); }),4000); }
};

/* =================== Juegos =================== */
const Game = {
  html(L){ const g=L.juego; if(!g) return "";
    if(g.tipo==="order") return `<div class="game" id="g-order"><div class="game-h"><span class="tag">Ordenar</span><h3>${esc(g.titulo)}</h3></div><p class="note" style="margin:4px 0">Poné los hechos en orden con ▲▼. Tocá el 📖 si dudás.</p><ol class="order" id="ord"></ol><div class="row"><button class="btn" onclick="Order.check()">Comprobar</button><button class="btn ghost" onclick="Order.hint()">💡 Pista</button>${peekBtn("Order")}<button class="btn ghost" onclick="Order.init()">↺</button></div>${peekBar("Order")}</div>`;
    if(g.tipo==="tf") return `<div class="game" id="g-tf"><div class="game-h"><span class="tag">Relámpago</span><h3>¿Verdadero o falso?</h3></div><div class="qz-top"><span id="tfc"></span><span id="tfs"></span></div><div class="tf-card" id="tfq"></div><div class="tf-btns"><button class="tf-v" onclick="TF.ans(true)">✔ Verdadero</button><button class="tf-f" onclick="TF.ans(false)">✘ Falso</button></div><div class="row" style="margin-top:10px">${peekBtn("TF")}</div>${peekBar("TF")}<div class="qz-exp" id="tfe"></div></div>`;
    if(g.tipo==="wb") return `<div class="game" id="g-wb"><div class="game-h"><span class="tag">Armar</span><h3>Armá el versículo</h3></div><p class="note" style="margin:4px 0">Tocá las piezas en orden para armar ${esc(refLabel(g.ref))} (RV 1960). Tocá una pieza de arriba para devolverla.</p><div class="wb-line" id="wbl"></div><div class="wb-pool" id="wbp"></div><div class="row"><button class="btn" onclick="WB.check()">Comprobar</button><button class="btn ghost" onclick="WB.hint()">💡 Pista</button>${peekBtn("WB")}<button class="btn ghost" onclick="WB.init()">↺</button></div>${peekBar("WB")}</div>`+(g.timeline?Timeline.html():"");
    return ""; },
  init(L){ const g=L.juego; if(!g) return; if(g.tipo==="order") Order.init(); if(g.tipo==="tf") TF.init(); if(g.tipo==="wb"){ WB.init(); if(g.timeline) Timeline.init(); } }
};
const Order = {
  cur:[], items:()=>App.L.juego.items,
  init(){ const it=this.items(); this.cur=shuffle(it.map((_,i)=>i)); if(this.cur.every((v,i)=>v===i)) this.cur.reverse(); this.paint(); },
  paint(cls){ const it=this.items(); $("#ord").innerHTML=this.cur.map((ix,p)=>`<li class="${cls?cls[p]:""}"><span class="num">${p+1}</span><span class="t">${esc(it[ix][0])} ${it[ix][1]?V(it[ix][1]," "):""}</span><span class="ar"><button aria-label="Subir" onclick="Order.mv(${p},-1)">▲</button><button aria-label="Bajar" onclick="Order.mv(${p},1)">▼</button></span></li>`).join(""); },
  mv(p,d){ const q=p+d; if(q<0||q>=this.cur.length) return; [this.cur[p],this.cur[q]]=[this.cur[q],this.cur[p]]; this.paint(); },
  check(){ const r=this.cur.map((v,i)=>v===i?"ok":"no"); this.paint(r); const good=r.filter(x=>x==="ok").length;
    if(good===r.length){ award("game"+App.L.n,40,"¡Orden perfecto! ⏳"); confetti(); Lumi.say("¡Perfecto! 🎉 Así ocurrió la historia.",5000,"happy"); }
    else Lumi.say(`Tenés <b>${good} de ${r.length}</b> en su lugar. Los verdes están bien; ajustá los rojos.`,5000,good>3?"happy":"sad"); },
  hint(){ const it=this.items(), i=this.cur.findIndex((v,p)=>v!==p); if(i<0) return; Lumi.say(`💡 En el lugar <b>${i+1}</b> va: «${esc(it[i][0])}».`,7000); },
  peek(){ const save=[...this.cur]; Peek.run("Order",()=>{ this.cur=this.items().map((_,i)=>i); this.paint(this.cur.map(()=>"ok")); $$("#ord button").forEach(b=>b.disabled=true); },()=>{ this.cur=save; this.paint(); },5000); }
};
const TF = { i:0, s:0, lock:false, items:[],
  init(){ this.items=shuffle(App.L.juego.items); this.i=0; this.s=0; this.show(); },
  show(){ const c=$("#tfq"); c.className="tf-card";
    if(this.i>=this.items.length){ c.innerHTML=`¡Terminaste! ${this.s}/${this.items.length} ✨`; $("#tfe").innerHTML=`<button class="btn sm" onclick="TF.init()">Jugar de nuevo</button>`; $("#tfe").classList.add("show"); if(this.s>=this.items.length-1){ award("game"+App.L.n,30,"Ojo de águila 🦅"); confetti(); } return; }
    c.textContent=this.items[this.i][0]; $("#tfc").textContent=`${this.i+1}/${this.items.length}`; $("#tfs").textContent=`✔ ${this.s}`; $("#tfe").classList.remove("show"); this.lock=false; },
  peek(){ if(this.lock||this.i>=this.items.length) return; const c=$("#tfq"), it=this.items[this.i]; Peek.run("TF",()=>{ c.insertAdjacentHTML("beforeend",`<span class="tf-ans" id="tfa">Respuesta: ${it[1]?"✔ Verdadero":"✘ Falso"}</span>`); c.style.display="block"; },()=>{ const a=$("#tfa"); if(a) a.remove(); c.style.display=""; },3000); },
  ans(v){ if(this.lock||this.i>=this.items.length) return; this.lock=true; const it=this.items[this.i], ok=v===it[1]; $("#tfq").classList.add(ok?"ok":"no"); if(ok){this.s++;Lumi.cheer();}else Lumi.oop();
    $("#tfe").innerHTML=rich(it[2])+`<div style="margin-top:10px"><button class="btn sm" onclick="TF.i++;TF.show()">Siguiente →</button></div>`; $("#tfe").classList.add("show"); }
};
const WB = { line:[], pool:[], w:()=>App.L.juego.piezas,
  init(){ this.line=[]; this.pool=shuffle(this.w().map((_,i)=>i)); this.paint(); $("#wbl").className="wb-line"; },
  paint(){ const w=this.w(); $("#wbl").innerHTML=this.line.map((ix,p)=>`<button class="wt" onclick="WB.back(${p})">${esc(w[ix])}</button>`).join("")||'<span class="mut" style="font-size:14px">Tocá las piezas de abajo…</span>';
    $("#wbp").innerHTML=this.pool.map((ix,p)=>`<button class="wt" onclick="WB.take(${p})">${esc(w[ix])}</button>`).join(""); },
  take(p){ this.line.push(this.pool.splice(p,1)[0]); this.paint(); $("#wbl").className="wb-line"; if(!this.pool.length) this.check(); },
  back(p){ this.pool.push(this.line.splice(p,1)[0]); this.paint(); $("#wbl").className="wb-line"; },
  check(){ if(this.pool.length){ Lumi.say("Todavía te quedan piezas 😉",2500); return; } const w=this.w(), ok=this.line.every((v,i)=>w[v]===w[i]); $("#wbl").className="wb-line "+(ok?"ok":"no");
    if(ok){ award("game"+App.L.n,30,"Versículo armado 📖"); confetti(); Lumi.say("¡Perfecto! Ahora intentá decirlo de memoria 😉",6000,"happy"); } else Lumi.oop(); },
  hint(){ const w=this.w(), i=this.line.findIndex((v,p)=>w[v]!==w[p]); const k=i<0?this.line.length:i; if(k>=w.length) return; Lumi.say(`💡 La pieza número <b>${k+1}</b> es: «${esc(w[k])}»`,5000); },
  peek(){ const l=$("#wbl"), p=$("#wbp"); Peek.run("WB",()=>{ l.innerHTML=this.w().map(x=>`<span class="wt">${esc(x)}</span>`).join(""); l.className="wb-line ok"; p.style.visibility="hidden"; },()=>{ p.style.visibility=""; this.paint(); l.className="wb-line"; },5000); }
};
/* Línea de tiempo de los patriarcas (lección 4) */
const Timeline = {
  data:[["Adán",0,930],["Set",130,912],["Enós",235,905],["Cainán",325,910],["Mahalaleel",395,895],["Jared",460,962],["Enoc",622,365],["Matusalén",687,969]],
  max:1700,
  html(){ return `<div class="game" id="g-tl"><div class="game-h"><span class="tag">Explorar</span><h3>Línea de tiempo de los patriarcas</h3></div><p class="note" style="margin:4px 0">Cada barra muestra cuántos años vivió cada uno, contados desde la creación de Adán (con los números de Génesis 5). La línea naranja marca la muerte de Adán.</p><div class="tl" id="tl"></div><div class="tl-axis" style="margin-top:6px"><div></div><div><span>Año 0</span><span>500</span><span>1000</span><span>1500</span></div></div>
    <div class="poll" style="margin-top:14px"><div class="st">¿Cuántos de los descendientes de Adán nombrados en el pasaje (de Set a Matusalén) nacieron mientras Adán todavía vivía?</div><div class="ch" id="tlq">${[3,5,7].map(n=>`<button onclick="Timeline.ans(${n},this)">${n}</button>`).join("")}</div><div class="fb" id="tlfb"></div></div></div>`; },
  init(){ $("#tl").innerHTML=this.data.map(([n,s,v])=>`<div class="tl-row"><span>${n}</span><div class="tl-track"><div class="tl-bar ${n==="Enoc"?"enoc":""}" style="left:${s/this.max*100}%;width:${v/this.max*100}%">${v}</div><div class="tl-adam" style="left:${930/this.max*100}%"></div></div></div>`).join(""); },
  ans(n,b){ $$("#tlq button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); const ok=n===7; $("#tlfb").innerHTML=ok?"✅ ¡Exacto! Los siete (Set, Enós, Cainán, Mahalaleel, Jared, Enoc y Matusalén) nacieron mientras Adán vivía. ¡Pudieron escuchar la historia del Edén de primera mano!":"❌ Mirá las barras: ¿cuáles empiezan antes de la línea naranja? Probá otra vez."; $("#tlfb").classList.add("show"); if(ok){ Lumi.cheer(); award("tl4",20,"Historiador de Génesis 📜"); } else Lumi.oop(); }
};
const Quiz = { i:0, s:0, qs:[],
  init(L){ this.qs=L.quiz; this.i=0; this.s=0; this.show(); },
  show(){ const el=$("#quiz"), q=this.qs[this.i], n=App.L.n;
    if(!q){ const p=Math.round(this.s/this.qs.length*100); el.innerHTML=`<div style="text-align:center;padding:10px 0"><div style="font-size:54px">${p>=80?"🏆":p>=50?"🌟":"💪"}</div><div class="qz-q">${this.s} de ${this.qs.length} correctas</div><p class="mut">${p>=80?"¡Impresionante! Conocés muy bien la lección.":p>=50?"¡Muy bien! Repasá las que fallaste y volvé a intentar.":"¡Buen intento! Repasá la historia y volvé a jugar."}</p><button class="btn" onclick="Quiz.init(App.L)">Jugar de nuevo</button></div>`;
      if(p>=70){ award("quiz"+n,60,"Campeón de la trivia 🏆"); confetti(); } Lumi.say(p>=70?"¡Sos un crack! 🔥":"¡Seguí intentando! Cada vuelta aprendés más 💪",5000,p>=70?"happy":""); return; }
    el.innerHTML=`<div class="progress"><i style="width:${this.i/this.qs.length*100}%"></i></div><div class="qz-top"><span>Pregunta ${this.i+1}/${this.qs.length}</span><span>✔ ${this.s}</span></div><div class="qz-q">${esc(q.q)}</div><div class="opts">${q.o.map((o,j)=>`<button class="opt" onclick="Quiz.ans(${j},this)">${esc(o)}</button>`).join("")}</div><div class="row" style="margin-top:10px"><button class="btn sm ghost" id="qh" onclick="Lumi.say('💡 '+Quiz.qs[Quiz.i].h,6000)">💡 Pista</button><button class="btn sm ghost" id="qp" onclick="Quiz.peek()">👁 Mostrar respuesta</button></div>${peekBar("Quiz")}<div class="qz-exp" id="qe"></div>`; },
  peek(){ const o=$$(".opt")[this.qs[this.i].a]; if(!o||o.disabled) return; Peek.run("Quiz",()=>o.classList.add("reveal"),()=>o.classList.remove("reveal"),3000); },
  ans(j,b){ const q=this.qs[this.i]; $$(".opt").forEach((o,k)=>{o.disabled=true; if(k===q.a) o.classList.add("ok");}); if(j===q.a){this.s++;Lumi.cheer();} else {b.classList.add("no");Lumi.oop();}
    $("#qe").innerHTML=(j===q.a?"✅ ":"❌ ")+rich(q.e)+`<div style="margin-top:10px"><button class="btn sm" onclick="Quiz.i++;Quiz.show()">${this.i+1<this.qs.length?"Siguiente →":"Ver resultado"}</button></div>`; $("#qe").classList.add("show"); $("#qh").remove(); $("#qp").remove(); }
};

/* =================== Logros =================== */
const Badges = {
  list(){ const b=[["📖","Lector curioso","Abriste 10 versículos",["v10"]],["🧭","Explorador","Abriste 40 versículos",["v40"]],["✍️","Pensador","Escribiste 3 respuestas",["writer"]],["🖊️","Escritor","Escribiste 30 respuestas",["writer30"]],["📜","Historiador","Línea de tiempo (L4)",["tl4"]]];
    LECCIONES.forEach(l=>b.push(["🏅",`Lección ${l.n}`,l.titulo,["sum"+l.n]])); return b; },
  render(){ const el=$("#badges"); if(!el) return; const done=LECCIONES.filter(l=>lessonProgress(l.n)===5).length;
    el.innerHTML=this.list().map(b=>`<div class="badge ${b[3].some(i=>Store.s.done[i])?"on":""}"><div class="e">${b[0]}</div><b>${esc(b[1])}</b><span>${esc(b[2])}</span></div>`).join("")+`<div class="badge on" style="grid-column:1/-1"><b style="font-size:16px">${Store.s.xp} XP · ${done} de ${LECCIONES.length} lecciones completas</b><span>Tu progreso se guarda en este dispositivo. <button class="btn sm ghost" style="margin-left:6px" onclick="Badges.reset()">Reiniciar progreso</button></span></div>`; },
  reset(){ if(confirm("¿Seguro que querés borrar tu progreso y respuestas?")){ Store.s={xp:0,done:{},notes:{},seen:{},last:0}; Store.save(); paintXP(); App.renderHome(); } }
};

/* =================== Efectos =================== */
function confetti(){
  const c=$("#confetti"), x=c.getContext("2d"); c.width=innerWidth; c.height=innerHeight;
  const cols=["#f5cf3a","#9ccc3d","#e8833a","#ffffff","#ff8a7a","#7ac7e8"];
  const ps=Array.from({length:140},()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:Math.random()*-13-3,s:Math.random()*7+4,c:cols[Math.floor(Math.random()*cols.length)],r:Math.random()*6,vr:(Math.random()-.5)*.3}));
  let f=0; (function tick(){ x.clearRect(0,0,c.width,c.height); ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore();}); if(++f<130) requestAnimationFrame(tick); else x.clearRect(0,0,c.width,c.height); })();
}

App.init();
