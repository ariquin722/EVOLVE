let fin=0,audio,bloqueo;
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function nuevo(e){const u=ultimo(e.id);
 return{id:e.id,desc:D.aj.desc,nota:u?.nota||'',tempo:u?.tempo||'',uni:!!u?.uni,series:(u?.series||Array(e.series).fill({})).map(s=>({kg:s.kg??'',reps:s.reps??'',cal:!!s.cal,rp:!!s.rp,ok:false}))}}
function empezar(id){
 if(D.activo)return;
 const r=D.rutinas.find(x=>x.id===id);if(!r.ej.length)return;
 D.activo={nombre:r.nombre,inicio:Date.now(),i:0,ej:r.ej.map(nuevo)};guardar()}
function directo(){
 const a=D.activo,e=a.ej[a.i],u=ultimo(e.id),sig=a.ej[a.i+1],c=esCardio(e.id);let n=0;
 pantallaEncendida();
 return `<div class="fila" style="padding-top:12px"><button class="txt" data-a="salir">Volver</button><b id="total" class="num"></b><button data-a="terminar">Finalizar</button></div>
 <h1>${nombre(e.id)}</h1>${foto(e.id,'hero')}<p class="gris">Ejercicio ${a.i+1} de ${a.ej.length}. ${u?'Última vez: '+resumen(e.id,u.series):'Sin registros previos'}</p>
 <div class="t"><div class="serie gris"><span>Serie</span><span>Anterior</span><span>${c?'km':'kg'}</span><span>${c?'Min':e.uni?'Izq/Der':'Reps'}</span><span></span></div>
 ${e.series.map((s,j)=>{const p=u?.series[j];return `<div class="serie ${s.ok?'hecha':''}"><button data-a="tipo" data-j="${j}" aria-label="Tipo de serie">${s.cal?'C':s.rp?'RP':++n}</button>
 <span class="gris">${p?esc(p.kg||0)+'×'+esc(p.reps||0):'–'}</span>
 <input inputmode="decimal" data-j="${j}" data-c="kg" value="${esc(s.kg)}" aria-label="${c?'Kilómetros':'Peso'}"><input inputmode="${e.uni||s.rp?'text':'numeric'}" data-j="${j}" data-c="reps" value="${esc(s.reps)}" aria-label="${c?'Minutos':'Repeticiones'}">
 <button class="ok" data-a="ok" data-j="${j}" aria-label="Completar">✓</button></div>${j&&!s.ok&&e.series[j-1].ok?`<button class="txt" data-a="copiar" data-j="${j}">Copiar serie anterior</button>`:''}`}).join('')}
 <div class="fila"><button class="txt" data-a="mas">Añadir serie</button><button class="txt" data-a="menos">Quitar última</button></div></div>
 ${c?'':`<p class="gris">Toca el número de serie para marcar calentamiento (C) o rest-pause (RP, escribe 8+3+2).</p>
 <div class="t"><div class="fila"><span>Descanso</span><span><button data-a="desc" data-v="-15">−15</button> <b>${mmss(e.desc)}</b> <button data-a="desc" data-v="15">+15</button></span></div>
 <div class="fila" style="margin-top:8px"><button data-a="uni">Unilateral: ${e.uni?'sí':'no'}</button><input id="tempo" placeholder="Tempo (3-1-1)" value="${esc(e.tempo)}"></div></div>`}
 <input id="nota" placeholder="Notas personales" value="${esc(e.nota)}">
 <button class="txt" data-a="biblio" data-para="activo">Añadir otro ejercicio</button>
 <div class="fila"><button data-a="paso" data-v="-1" ${a.i?'':'disabled'}>Anterior</button><button data-a="paso" data-v="1" ${sig?'':'disabled'}>${sig?'Siguiente: '+nombre(sig.id):'Último ejercicio'}</button></div>`}
function descansar(s){
 fin=Date.now()+s*1000;
 try{audio=audio||new AudioContext();audio.resume()}catch(e){}
 reloj()}
function pitido(){if(!D.aj.sonido)return;try{const o=audio.createOscillator();o.connect(audio.destination);o.frequency.value=880;o.start();o.stop(audio.currentTime+.5)}catch(e){}}
function reloj(){
 const t=document.getElementById('total');
 if(t&&D.activo)t.textContent=mmss(Math.floor((Date.now()-D.activo.inicio)/1000));
 const c=document.getElementById('descanso');
 if(!fin){c.hidden=true;return}
 const q=Math.ceil((fin-Date.now())/1000);
 if(q<=0){fin=0;c.hidden=true;pitido();return}
 if(c.hidden){c.hidden=false;c.innerHTML='<span class="gris">Descanso</span><b class="num" id="q"></b><button data-a="saltar">Saltar</button>'}
 document.getElementById('q').textContent=mmss(q)}
async function pantallaEncendida(){if(!D.aj.pantalla)return;try{if(!bloqueo||bloqueo.released)bloqueo=await navigator.wakeLock.request('screen')}catch(e){}}
function terminar(){
 const a=D.activo;
 const ej=a.ej.map(e=>({id:e.id,nota:e.nota,tempo:e.tempo,uni:e.uni,series:e.series.filter(s=>s.ok)})).filter(e=>e.series.length);
 if(!confirm(ej.length?'¿Guardar y finalizar?':'No hay series completadas. ¿Descartar el entrenamiento?'))return false;
 if(ej.length)D.historial.unshift({nombre:a.nombre,inicio:a.inicio,dur:Math.round((Date.now()-a.inicio)/1000),ej});
 D.activo=null;fin=0;bloqueo?.release();guardar();return true}
