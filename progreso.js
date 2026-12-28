let dias=30,ejP='';
function progreso(){
 const ws=D.historial.filter(w=>!dias||w.inicio>Date.now()-dias*864e5),mus={};
 ws.forEach(w=>w.ej.forEach(e=>{const m=EJERCICIOS[e.id]?.[1];if(!m||m==='Cardio')return;const x=mus[m]=mus[m]||{kg:0,n:0};
  e.series.forEach(s=>{if(!s.cal){x.n++;x.kg+=(+s.kg||0)*suma(s.reps)}})}));
 const lista=Object.entries(mus).sort((a,b)=>b[1].n-a[1].n),mk=Math.max(1,...lista.map(x=>x[1].kg)),mn=Math.max(1,...lista.map(x=>x[1].n));
 const hechos=[...new Set(D.historial.flatMap(w=>w.ej.map(e=>e.id)))].filter(i=>record(i));
 const id=hechos.includes(ejP)?ejP:hechos[0];
 const fuerza=id?ws.slice().reverse().flatMap(w=>w.ej.filter(e=>e.id===id).map(e=>Math.max(0,...e.series.filter(s=>!s.cal).map(s=>+s.kg||0)))):[];
 return `<h1>Progreso</h1><div class="chips">${[[7,'7 días'],[30,'30 días'],[90,'90 días'],[182,'6 meses'],[365,'1 año'],[0,'Todo']].map(([v,t])=>`<button data-a="periodo" data-v="${v}" class="${v===dias?'sel':''}">${t}</button>`).join('')}</div>
 <div class="rejilla"><div class="t"><span class="gris">Entrenos</span><div class="num naranja">${ws.length}</div></div><div class="t"><span class="gris">Volumen</span><div class="num verde">${Math.round(ws.reduce((a,w)=>a+volumen(w),0))} <small>kg</small></div></div></div>
 <h2>Volumen por músculo</h2><div class="t">${lista.map(([m,x])=>`<div class="mus"><div class="foto mini">${figM(m)}</div><div><b>${m}</b><div class="barra"><i style="width:${x.kg/mk*65}%"></i>${Math.round(x.kg)} kg</div><div class="barra g"><i style="width:${x.n/mn*65}%"></i>${x.n} ${x.n===1?'serie':'series'}</div></div></div>`).join('')||'<p class="gris">Completa un entrenamiento para ver qué músculos trabajas.</p>'}</div>
 <h2>Fuerza por ejercicio</h2><div class="t">${id?`<select data-p="1" aria-label="Ejercicio" style="width:100%">${hechos.map(i=>`<option value="${i}" ${i===id?'selected':''}>${nombre(i)}</option>`).join('')}</select><div class="num">${record(id)} <small>kg de récord</small></div>${grafico(fuerza)}`:'<p class="gris">Aún no hay récords.</p>'}</div>`}
