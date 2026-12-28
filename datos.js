// Biblioteca inicial (se amplía en la Fase 2)
const EJERCICIOS={
 banca:['Press de banca','Pecho'],inclinado:['Press inclinado con mancuernas','Pecho'],
 jalon:['Jalón al pecho','Espalda'],remo:['Remo con barra','Espalda'],
 militar:['Press militar','Hombros'],lateral:['Elevaciones laterales','Hombros'],
 curl:['Curl con barra','Bíceps'],polea:['Extensión en polea','Tríceps'],
 sentadilla:['Sentadilla','Cuádriceps'],prensa:['Prensa de piernas','Cuádriceps'],
 rumano:['Peso muerto rumano','Isquiotibiales'],thrust:['Hip thrust','Glúteos'],
 gemelo:['Elevación de talones','Gemelos'],crunch:['Crunch en polea','Abdominales']};
const rutina=(id,nombre,ids)=>({id,nombre,ej:ids.map(e=>({id:e,desc:90,series:3}))});
const RUTINAS=[rutina('e','Empuje',['banca','inclinado','militar','lateral','polea']),
 rutina('t','Tirón',['jalon','remo','curl']),rutina('p','Pierna',['sentadilla','rumano','prensa','gemelo'])];
