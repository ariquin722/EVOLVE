const fAj=(k,t)=>`<label class="aj"><span>${t}</span><input type="checkbox" switch data-aj="${k}" ${D.aj[k]?'checked':''}></label>`;
const nAj=(k,t,paso,min,max,ver)=>`<div class="aj"><span>${t}</span><span><button data-a="aj" data-k="${k}" data-v="${-paso}" data-min="${min}" data-max="${max}">−</button><b>${ver}</b><button data-a="aj" data-k="${k}" data-v="${paso}" data-min="${min}" data-max="${max}">+</button></span></div>`;
function ajustes(abrir=true){
 const m=document.getElementById('modal');
 if(!abrir){m.className='';return}
 m.innerHTML=`<div class="sheet"><div class="aj cab"><h2>Ajustes</h2><button data-a="cerrar">Listo</button></div>
 <div class="grupo">${nAj('meta','Meta semanal',1,1,7,D.aj.meta+' días')}${nAj('desc','Descanso',15,15,600,mmss(D.aj.desc))}</div>
 <div class="grupo">${fAj('sonido','Sonido al acabar el descanso')}${fAj('haptica','Vibración al completar serie')}${fAj('pantalla','Mantener pantalla encendida')}</div>
 <div class="grupo"><button class="peligro" data-a="borrarTodo">Borrar todos los datos</button></div></div>`;
 m.className=m.className?'on ya':'on'}
document.addEventListener('click',e=>{
 if(e.target.id==='modal')return ajustes(false);
 const b=e.target.closest('[data-a]');if(!b)return;const{a,k,v,min,max}=b.dataset;
 if(a==='ajustes')ajustes();
 if(a==='cerrar')ajustes(false);
 if(a==='aj'){D.aj[k]=Math.max(+min,Math.min(+max,D.aj[k]+ +v));guardar();ajustes();pintar()}
 if(a==='borrarTodo'&&confirm('Se borrarán rutinas, historial y medidas. No se puede deshacer.')){localStorage.removeItem(CLAVE);location.reload()}});
document.addEventListener('change',e=>{const k=e.target.dataset.aj;if(k){D.aj[k]=e.target.checked;guardar()}});
