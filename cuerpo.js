const MEDIDAS={peso:['Peso','kg'],pecho:['Pecho','cm'],cintura:['Cintura','cm'],brazo:['Brazo','cm'],muslo:['Muslo','cm']};
const serieDe=k=>(D.cuerpo||[]).filter(x=>x[k]).map(x=>+x[k]);
function grafico(v){
 if(v.length<2)return '<p class="gris">Registra dos días para ver tu evolución.</p>';
 const u=v.slice(-20),a=Math.min(...u),r=Math.max(...u)-a||1;
 return `<svg class="graf" viewBox="0 0 300 100" role="img" aria-label="Evolución"><polyline points="${u.map((n,i)=>`${6+i*288/(u.length-1)},${92-(n-a)/r*84}`).join(' ')}"/></svg>`}
function cuerpo(){
 const p=serieDe('peso');
 return `<h1>Cuerpo</h1><div class="t"><span class="gris">Peso corporal</span><div class="num grande">${p.at(-1)??'–'} <small>kg</small></div>${grafico(p)}</div>
 <div class="rejilla">${Object.entries(MEDIDAS).slice(1).map(([k,[n,u]])=>{const v=serieDe(k),d=v.length>1?+(v.at(-1)-v.at(-2)).toFixed(1):0;return `<div class="t"><span class="gris">${n}</span><div class="num">${v.at(-1)??'–'} <small>${u}</small></div><span class="gris">${d?(d>0?'+':'')+d+' '+u:'Sin cambios'}</span></div>`}).join('')}</div>
 <h2>Registrar hoy</h2><div class="t">${Object.entries(MEDIDAS).map(([k,[n,u]])=>`<label class="campo"><span>${n} (${u})</span><input id="m-${k}" inputmode="decimal"></label>`).join('')}<button class="pri" data-a="medir">Guardar medidas</button></div>`}
function medir(){
 const x={t:Date.now()};for(const k in MEDIDAS){const n=parseFloat(document.getElementById('m-'+k).value.replace(',','.'));if(n>0)x[k]=n}
 if(Object.keys(x).length<2)return alert('Escribe al menos una medida.');
 (D.cuerpo=D.cuerpo||[]).push(x)}
