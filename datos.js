// id|nombre|músculo|equipo|secundarios
const EJERCICIOS={};
`banca|Press de banca|Pecho|Barra|Tríceps, hombros
inclinado|Press inclinado|Pecho|Mancuernas|Hombros, tríceps
aperturas|Cruce de poleas|Pecho|Poleas|Hombros
fondos|Fondos|Pecho|Peso corporal|Tríceps
pecm|Press en máquina|Pecho|Máquinas|Tríceps
jalon|Jalón al pecho|Espalda|Poleas|Bíceps
remo|Remo con barra|Espalda|Barra|Bíceps
dominadas|Dominadas|Espalda|Peso corporal|Bíceps
remom|Remo a una mano|Espalda|Mancuernas|Bíceps
militar|Press militar|Hombros|Barra|Tríceps
lateral|Elevaciones laterales|Hombros|Mancuernas|Trapecio
facepull|Face pull|Hombros|Poleas|Espalda alta
curl|Curl con barra|Bíceps|Barra|Antebrazos
martillo|Curl martillo|Bíceps|Mancuernas|Antebrazos
polea|Extensión en polea|Tríceps|Poleas|
frances|Press francés|Tríceps|Barra|
muneca|Curl de muñeca|Antebrazos|Mancuernas|
sentadilla|Sentadilla|Cuádriceps|Barra|Glúteos
prensa|Prensa de piernas|Cuádriceps|Máquinas|Glúteos
extension|Extensión de cuádriceps|Cuádriceps|Máquinas|
bulgara|Sentadilla búlgara|Cuádriceps|Mancuernas|Glúteos
rumano|Peso muerto rumano|Isquiotibiales|Barra|Glúteos
femoral|Curl femoral|Isquiotibiales|Máquinas|
thrust|Hip thrust|Glúteos|Barra|Isquiotibiales
abductor|Abducción con banda|Glúteos|Bandas elásticas|
gemelo|Elevación de talones|Gemelos|Máquinas|
crunch|Crunch en polea|Abdominales|Poleas|
piernas|Elevación de piernas|Abdominales|Peso corporal|Flexores de cadera
plancha|Plancha (reps en segundos)|Core|Peso corporal|Abdominales
pallof|Press Pallof|Core|Bandas elásticas|Abdominales
cinta|Cinta de correr|Cardio|Máquinas|
bici|Bicicleta|Cardio|Máquinas|
eliptica|Elíptica|Cardio|Máquinas|
remoc|Remo ergómetro|Cardio|Máquinas|`.split('\n').forEach(l=>{const[id,n,m,q,s]=l.split('|');EJERCICIOS[id]=[n,m,q,s]});
const rutina=(id,nombre,ids)=>({id,nombre,ej:ids.map(e=>({id:e,desc:90,series:3}))});
const RUTINAS=[rutina('e','Empuje',['banca','inclinado','militar','lateral','polea']),
 rutina('t','Tirón',['jalon','remo','curl']),rutina('p','Pierna',['sentadilla','rumano','prensa','gemelo'])];
