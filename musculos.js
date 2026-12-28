// Figuras anatómicas propias. MEDIOS: añade aquí tus GIF con licencia, p. ej. {banca:'d-banca.gif'}
const MEDIOS={};
const HOMBRO='M62 36Q75 35 78 49L70 53Q68 43 62 40Z',BRAZO='M70 54L78 50Q83 62 82 73L74 75Q69 64 70 54Z',ANTE='M74 77L82 75Q88 90 90 105L85 106Q77 92 74 77Z';
const FRENTE=[['',"M50 34L57 33 62 38 50 40Z"],['Hombros',HOMBRO],['Pecho','M50.5 41L62 40Q70 45 69 54Q61 62 50.5 57Z'],['Bíceps',BRAZO],['Antebrazos',ANTE],
 ['Abdominales','M50.5 59L59 60 59 69 50.5 69ZM50.5 70H59V80H50.5ZM50.5 81H59L57 93 50.5 97Z'],['Core','M61 61L68 56 65 90 59 93Z'],
 ['Cuádriceps','M51 101L64 93Q73 116 64 143L55 144Q50 123 51 101Z'],['Gemelos','M55 150L64 149Q69 165 61 188L57 188Z']];
const DORSO=[['Espalda','M50.5 29L57 35 65 39 50.5 59ZM51 62L68 45Q70 64 59 81L51 87Z'],['Hombros',HOMBRO],['Tríceps',BRAZO],['Antebrazos',ANTE],['Core','M51 89L59 83 63 93 51 95Z'],
 ['Glúteos','M50.5 97L63 94Q71 105 64 115Q55 119 50.5 112Z'],['Isquiotibiales','M51 118L65 117Q67 131 62 145L54 145Z'],['Gemelos','M54 150Q67 146 65 163L60 188H56Q51 163 54 150Z']];
const norm=m=>Object.fromEntries([['hombro','Hombros'],['trapecio','Espalda'],['espalda','Espalda'],['flexores','Cuádriceps']].concat([...FRENTE,...DORSO].filter(x=>x[0]).map(x=>[x[0].toLowerCase(),x[0]])))[m.trim().toLowerCase().replace(' alta','').split(' de ')[0]];
const DE_ESPALDA=['Espalda','Tríceps','Glúteos','Isquiotibiales','Gemelos'];
function cuerpoSVG(prim,sec=[],atras,caja){
 const media=(atras?DORSO:FRENTE).map(([m,d])=>`<path d="${d}" fill="${prim.includes(m)?'#ff453a':sec.includes(m)?'#ff9f8f':'#6c6c72'}"/>`).join('');
 return `<svg viewBox="${caja||'8 6 84 188'}" aria-hidden="true"><ellipse cx="50" cy="21" rx="9" ry="11" fill="#8e8e93"/><path fill="#8e8e93" d="M45 30H55L69 36 79 46 92 108 84 110 71 77 67 58 66 94 73 114 66 145 68 160 61 195H54L51 150 50 110 49 150 46 195H39L32 160 34 145 27 114 34 94 33 58 29 77 16 110 8 108 21 46 31 36Z"/><g stroke="#161618" stroke-width=".9">${media}<g transform="matrix(-1 0 0 1 100 0)">${media}</g></g></svg>`}
const cajaDe=m=>['Cuádriceps','Isquiotibiales','Gemelos','Glúteos'].includes(m)?'18 88 64 104':'14 12 72 90';
const figM=m=>cuerpoSVG([m],[],DE_ESPALDA.includes(m),cajaDe(m));
function foto(id,c=''){
 if(MEDIOS[id])return `<div class="foto ${c}"><img src="${MEDIOS[id]}" alt="${nombre(id)}"></div>`;
 let[,m,,s]=EJERCICIOS[id];const p=m==='Cardio'?['Cuádriceps','Gemelos']:[m],sec=(s||'').split(',').map(norm),atras=DE_ESPALDA.includes(m);
 if(c==='hero')return `<div class="foto hero">${cuerpoSVG(p,sec)}${cuerpoSVG(p,sec,true)}</div>`;
 return `<div class="foto ${c}">${cuerpoSVG(p,sec,atras,m==='Cardio'?'':cajaDe(m))}</div>`}
