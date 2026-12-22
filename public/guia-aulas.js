import {demoContent} from './data.js';
import {exerciseLibrary as library,templates} from './treinos.js';
import {demonstration} from './demonstracoes.js';
import {images} from './lift-references.js';
import {fichas} from './fichas-equipe.js';

const refs={
  'face-pull-elastico':'band-face-pull','puxada-elastico':'band-kneeling-pulldown',
  'remada-elastico':'band-seated-row','elevacao-pelvica-chao':'dumbbell-glute-bridge',
  'elevacao-pelvica-unilateral':'dumbbell-single-leg-glute-bridge',
  'cardio-casa':'knee-raise',panturrilha:'band-calf-raise',
  'triceps-corda':'band-pushdown','coice-polia':'band-standing-hip-extension',
  quadril:'standing-hip-circle', livre:'squat', prancha:'front-plank',
  'remada-unilateral':'dumbbell-one-arm-bent-over-row', lateral:'bent-knee-side-plank',
  bulgaro:'dumbbell-bulgarian-split-squat', combinado:'dumbbell-thruster',
  militar:'plank-walk-up', 'dead-bug':'dead-bug', vacuum:'standing-abdominal-vacuum',
  mobilidade:'90-to-90-stretch', gato:'cat-pose','abducao-elastico':'side-lying-clam',
  ponte:'heel-glute-bridge', perdigueiro:'resistance-band-bird-dog',
  'coice-quatro-apoios':'basic-to-cross-donkey-kick','afundo-tras':'bottle-weighted-rear-lunge',
  lateralDinamica:'side-bridge-with-bent-leg','prancha-lateral':'side-plank-ii',
  'ponte-unilateral':'dumbbell-single-leg-glute-bridge','elevacao-lateral':'bottle-weighted-lateral-raise',
  'desenvolvimento-halteres':'bottle-weighted-shoulder-press','agachamento-sumo':'bottle-weighted-sumo-squat',
  alta:'bottle-weighted-upright-row','supino-chao':'bottle-weighted-lying-chest-press',
  'remada-curvada':'bottle-weighted-bent-over-row','agachamento-goblet':'squat',
  equilibrio:'kettlebell-single-leg-deadlift',rotacao:'bottle-weighted-russian-twist',
  'afundo-halteres':'bottle-weighted-forward-lunge',estendidas:'lying-single-leg-raise',
  marcha:'knee-raise',polichinelo:'jack-step'
};
const notes={
  'remada-elastico':'A figura mostra a remada sentada com faixa nos pés. A ficha usa um ponto de fixação à frente.',
  'triceps-corda':'A figura mostra a direção do movimento com elástico. Na academia, use a corda da polia.',
  'coice-polia':'A figura usa uma faixa. Na polia, use a tornozeleira e apoie as mãos.',
  'elevacao-pelvica-unilateral':'Versão no chão. A carga na imagem é opcional.',
  'cardio-casa':'Exemplo da elevação do joelho. Marche alternando os lados, sem segurar a perna.',
  panturrilha:'A imagem mostra a elevação no chão com faixa. Use o apoio indicado na ficha.',
  ponte:'A figura mostra o apoio nos calcanhares. Você pode manter os pés inteiros no chão.',
  'ponte-unilateral':'A figura inclui um peso opcional. Comece sem carga.',
  'agachamento-goblet':'A figura mostra a base sem carga. No goblet, segure um só junto ao peito.',
  'abducao-elastico':'Variação deitada, com os pés unidos. Posicione a faixa acima dos joelhos.',
  perdigueiro:'O elástico da figura é opcional.',
  militar:'A figura usa um degrau. Na aula, alterne mãos e antebraços no solo.',
  lateral:'A figura usa a mão como apoio. Na versão abaixo, apoie o antebraço.',
  'prancha-lateral':'A figura mostra o braço estendido. Use o antebraço na versão da ficha.',
  'coice-quatro-apoios':'Faça apenas a elevação, sem cruzar as pernas.',
  equilibrio:'A figura mostra uma variação com peso. Treine o equilíbrio sem carga primeiro.',
  estendidas:'A figura mostra uma perna de cada vez, uma opção para começar.',
  marcha:'Eleve os joelhos alternadamente, sem precisar segurá-los.',
  polichinelo:'Mantenha um pé no chão e abra os braços ao dar o passo.',
  vacuum:'A figura mostra a postura em pé. Siga a posição indicada no seu nível.',
  bulgaro:'Os halteres são opcionais. Se sua ficha pede apoio no chão, mantenha o pé de trás no chão.'
};
const guides={
  frances:['Halter leve e banco firme','Sente-se e segure o peso acima da cabeça com uma mão. Se a sua opção for bilateral, use as duas mãos.','Dobre o cotovelo devagar, levando o peso atrás da cabeça.','Estenda o braço para voltar. Na versão unilateral, troque de lado.','Mantenha o tronco estável e não force o ombro.'],
  quadril:['Sem equipamento','Fique em pé, com os pés na largura do quadril e os joelhos soltos. Apoie as mãos na cintura.','Faça círculos pequenos com o quadril, passando pela frente, pelo lado e por trás.','Inverta o sentido e mantenha a respiração solta.','Use uma amplitude confortável, sem forçar a lombar.'],
  livre:['Cadeira firme, se precisar','Afaste os pés na largura dos ombros e estenda os braços à frente.','Leve o quadril para trás como se fosse sentar. Dobre os joelhos na direção dos pés.','Empurre o chão com os pés inteiros para voltar.','Use uma cadeira sem rodas, encostada na parede.'],
  ponte:['Colchonete','Deite de costas, dobre os joelhos e apoie os pés no chão.','Eleve o quadril até alinhar ombros, quadril e joelhos. Contraia os glúteos.','Sustente pelo tempo da ficha e desça devagar.','Evite arquear a lombar ao subir.'],
  deitada:['Colchonete','Deite de lado, com a cabeça apoiada e a perna de baixo dobrada.','Eleve a perna de cima estendida, com o pé apontado para a frente.','Desça devagar e repita do outro lado.','Mantenha os quadris empilhados, sem girar o tronco.'],
  polichinelo:['Sem equipamento','Comece com os braços ao lado do corpo.','Dê um passo lateral enquanto eleva os braços em uma altura confortável.','Volte ao centro, baixe os braços e alterne o lado.','Mantenha um pé no chão durante todo o movimento.'],
  lateral:['Colchonete','Deite de lado com os joelhos dobrados e o antebraço no chão.','Eleve o quadril até alinhar ombro, quadril e joelhos.','Sustente, respire e troque de lado.','Mantenha o cotovelo abaixo do ombro.'],
  combinado:['Halteres leves','Comece com os pesos junto aos ombros e os pés afastados.','Agache com os calcanhares apoiados. Levante-se e empurre os pesos para cima.','Volte os pesos aos ombros antes de agachar novamente.','Comece praticando cada movimento em separado.'],
  equilibrio:['Parede para apoio','Apoie o peso em uma perna, sem travar o joelho.','Incline o tronco a partir do quadril enquanto leva a outra perna para trás.','Retorne devagar, apoiando a mão na parede se necessário. Alterne as pernas.','Mantenha o quadril alinhado, sem abrir para o lado.'],
  militar:['Colchonete','Comece em prancha nos antebraços, com os joelhos apoiados se precisar.','Apoie uma mão de cada vez até estender os braços.','Volte aos antebraços e alterne o braço que inicia.','Mantenha o quadril estável.'],
  perdigueiro:['Colchonete','Em quatro apoios, posicione as mãos abaixo dos ombros e os joelhos abaixo do quadril.','Estenda um braço à frente e a perna oposta para trás.','Volte devagar e troque os lados.','Evite girar a pelve ou elevar demais a perna.'],
  lateralDinamica:['Colchonete','Apoie o antebraço de lado, com o cotovelo sob o ombro e os joelhos dobrados.','Eleve o quadril até alinhar o corpo.','Desça com controle e repita dos dois lados.','Não deixe o ombro subir em direção à orelha.'],
  banco:['Banco firme e estável','Apoie a parte superior das costas na borda do banco e mantenha os dois pés no chão.','Empurre o chão e eleve o quadril até alinhar o tronco com as coxas.','Contraia os glúteos no alto e desça devagar.','Se o apoio deslizar, faça a ponte no chão.'],
  arnold:['Halteres leves','Comece com os pesos diante dos ombros, palmas voltadas para você.','Ao elevar os braços, gire as palmas para a frente.','Desça invertendo o giro.','Respeite a amplitude confortável dos ombros.'],
  alta:['Halteres leves','Segure os pesos diante das coxas com as palmas voltadas para o corpo.','Eleve os cotovelos para os lados trazendo os pesos perto do tronco.','Desça lentamente.','Pare antes de sentir desconforto nos ombros.'],
  sprawl:['Superfície firme','Agache e apoie as mãos no chão ou em uma bancada estável.','Leve um pé de cada vez para trás até ficar em prancha.','Traga os pés de volta um por vez e levante sem saltar.','Evite deixar o quadril cair.'],
  vacuum:['Colchonete','Deitada com os joelhos dobrados, relaxe os ombros.','Solte o ar e recolha o abdômen suavemente.','Relaxe e retome a respiração normal.','Não force a retenção de ar. Interrompa se sentir tontura.'],
  estendidas:['Colchonete','Deite de costas e deixe os braços ao lado do corpo.','Eleve as pernas sem impulso e desça só até onde consegue manter a lombar apoiada.','Alterne as pernas ou dobre os joelhos para facilitar.','Evite arquear as costas.'],
  rotacao:['Colchonete','Sente-se com os joelhos flexionados e os pés apoiados.','Incline o tronco um pouco para trás e una as mãos à frente.','Gire o peito de um lado para o outro, passando pelo centro.','Faça giros curtos, sem impulso.'],
  gato:['Colchonete','Em quatro apoios, alinhe os punhos com os ombros.','Solte o ar ao arredondar as costas.','Inspire voltando à posição neutra e abra levemente o peito.','Não force o pescoço.'],
  mobilidade:['Colchonete','Sente-se com uma perna dobrada à frente e a outra ao lado.','Aproxime os dois joelhos de um ângulo reto, apoiando as mãos no chão.','Incline o tronco levemente à frente e depois troque os lados.','Não empurre os joelhos contra o chão.'],
  escalador:['Bancada firme','Apoie as mãos na bancada e dê passos para trás até alinhar o corpo.','Traga um joelho em direção ao peito.','Volte e alterne com o outro joelho.','Mantenha o apoio estável.'],
  salto:['Sem equipamento','Agache levando o quadril para trás.','Ao subir, eleve os calcanhares ou faça um pequeno salto conforme sua ficha.','Aterrisse suavemente flexionando os joelhos.','Comece pela opção sem salto.'],
  marcha:['Sem equipamento','Fique em pé com os ombros relaxados.','Eleve um joelho e mova o braço oposto para a frente.','Alterne os lados em ritmo confortável.','Use um apoio firme se precisar de equilíbrio.']
};
const lessons={
  w1:'quadril livre flexao-inclinada ponte prancha',
  w2:'afundo-tras ponte deitada',
  w3:'polichinelo remada-unilateral abdominal-infra',
  w4:'desenvolvimento-halteres triceps-banco lateral',
  w2_1:'bulgaro ponte-unilateral agachamento-sumo',
  w2_2:'remada-curvada frances elevacao-lateral',
  w2_3:'combinado equilibrio militar',
  w2_4:'dead-bug perdigueiro lateralDinamica',
  w3_1:'banco afundo-halteres stiff-halteres',
  w3_2:'arnold triceps-banco alta',
  w3_3:'sprawl vacuum lateralDinamica',
  w3_4:'estendidas rotacao ponte',
  b1:'gato mobilidade', b2:'escalador salto', b3:'marcha marcha'
};
const normalized=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const byName=new Map();
for(const w of demoContent.filter(w=>lessons[w.id])){
  const keys=lessons[w.id].split(' ');
  w.exercises.forEach((e,i)=>byName.set(normalized(e.name),keys[i]));
}
for(const rows of Object.values(fichas))for(const [key,name] of rows){
  if(!byName.has(normalized(name)))byName.set(normalized(name),key);
}
export function visual(key){
  const slug=refs[key];
  if(!slug)return demonstration(key);
  const note=notes[key] || (slug.startsWith('bottle-')?'A imagem usa garrafas como alternativa aos halteres.':'');
  return `<figure class="guia-fig"><a href="${images[slug]}" target="_blank" rel="noreferrer noopener" aria-label="Ampliar demonstração">
    <img width="1200" height="630" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${images[slug]}" alt="Demonstração de ${library[key]?.name||'movimento'}"></a>
    <figcaption>${note} <a href="https://liftmanual.com/${slug}/" target="_blank" rel="noreferrer noopener">Ver no Lift Manual ↗</a></figcaption></figure>`;
}
function explain(key,open=false){
  const custom=guides[key];
  const {equipment,howTo,tip}=custom?{equipment:custom[0],howTo:custom.slice(1,4),tip:custom[4]}:library[key];
  return `<details class="guia-mov" ${open?'open':''}><summary>Como fazer${refs[key]?' · Ver imagem':''}</summary>
    ${visual(key)}<p><b>Material</b> · ${equipment}</p>
    <ol>${howTo.map(step=>`<li>${step}</li>`).join('')}</ol><p class="guia-tip">${tip}</p></details>`;
}
export function lessonHelp(name){
  const key=byName.get(normalized(name));
  return key?explain(key,key==='quadril'):'';
}
const levels=['Iniciante','Intermediário','Avançado'];
const schedule={2:[0,1],3:[0,1,2],4:[3,4,5,6],5:[3,4,5,6,7]};
const options=(values,current)=>values.map((v,i)=>`<option value="${i}" ${i===current?'selected':''}>${v}</option>`).join('');
export function teamSheet(month,profile){
  const level=Math.max(0,levels.indexOf(profile.level));
  const freq=Math.min(5,Math.max(2,Number(profile.frequency)||4));
  const m=[1,2,3].includes(Number(month))?Number(month):1;
  return `<details class="guia-equipe" data-month="${m}"><summary>Fichas da equipe · Mês ${m}</summary>
    <p>Programa de 12 semanas. Escolha a ficha que corresponde à sua rotina. Use esta opção em lugar da aula do dia, sem somar os dois treinos.</p>
    <div class="guia-filtros">
    <label>Local<select name="local">${options(['Casa','Academia'],0)}</select></label>
    <label>Nível<select name="nivel">${options(levels,level)}</select></label>
    <label>Frequência<select name="dias">${options([2,3,4,5].map(x=>x+' dias por semana'),freq-2)}</select></label>
    <label>Treino<select name="treino"></select></label></div>
    <div class="guia-lista"></div></details>`;
}
export function teamRows(month,level,model,progress){
  return `<p>Termine as séries de força com margem para mais ${['3 repetições','2 repetições','1 ou 2 repetições'][month-1]} bem feitas. Na semana ${month*4}, faça a semana leve com metade das séries.</p>`+
    fichas[model].map(([key,title,...levels],i)=>{
      const row=levels[level];
      const id=progress && ['equipe',progress.date,month,model,key].join(':');
      const check=id?`<input type="checkbox" data-exercise="${id}" ${progress.checks[id]?'checked':''}>`:'';
      return `<article><label class="guia-check">${check}<strong>${i+1}. ${title}</strong></label><p>${row[month-1]}</p><small>Descanso · ${row[3]}</small>${explain(key)}</article>`;
    }).join('');
}
export function bindSheets(progress){
function update(panel,reset){
  const [local,level,days,training]=panel.querySelectorAll('select');
  const models=schedule[Number(days.value)+2].map(i=>templates[i+(local.value==='0'?8:0)]);
  if(reset)training.innerHTML=options(models.map(t=>t.title.split(' •')[0]),0);
  const model=models[Number(training.value)];
  panel.querySelector('.guia-lista').innerHTML=`<h3>${model.title}</h3>`+teamRows(Number(panel.dataset.month),Number(level.value),model.key,progress());
}

  document.addEventListener('toggle',({target})=>{
    if(target.matches?.('.guia-equipe')&&target.open&&!target.querySelector('.guia-lista').childElementCount)update(target,true);
  },true);
  document.addEventListener('change',({target})=>{
    const panel=target.closest('.guia-equipe');
    if(panel&&target.matches('select'))update(panel,target.name==='local'||target.name==='dias');
  });
  document.addEventListener('error',({target})=>{
    if(target.matches?.('.guia-fig img'))target.parentElement.hidden=true;
  },true);
}
