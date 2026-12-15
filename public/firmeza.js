import {demonstration} from './demonstracoes.js';
import {exerciseLibrary as library} from './treinos.js';
import {dateKey,weekDays} from './data.js';

const regions = [
 ['Braços','triceps-frances rosca-martelo','triceps-corda rosca-direta','Tríceps e bíceps ajudam em tarefas como empurrar uma porta e carregar sacolas.'],
 ['Costas','remada-elastico puxada-elastico','remada-baixa puxada-frontal','Use uma resistência que permita aproximar as escápulas sem levantar os ombros.'],
 ['Peito e ombros','flexao-inclinada desenvolvimento-halteres','supino-maquina desenvolvimento-maquina','Escolha um apoio estável. Na flexão inclinada, uma superfície mais alta costuma facilitar o movimento.'],
 ['Abdômen','dead-bug prancha','pallof prancha-lateral','Priorize o controle do tronco e a respiração. Encerre a série quando perder a posição.'],
 ['Glúteos','elevacao-pelvica-chao abducao-elastico','elevacao-pelvica cadeira-abdutora','Na ponte, procure sentir os glúteos trabalhando sem arquear a lombar no alto.'],
 ['Pernas','agachamento-goblet afundo-tras','leg-press cadeira-extensora','Sentar e levantar com controle é um exemplo de como a força das pernas aparece no dia a dia.']
];
const lessons=[
 ['Flacidez ou perda de força?','A pele pode ficar mais solta depois de uma perda de peso. Já a perda de força pode aparecer ao levantar da cadeira ou carregar compras. As duas mudanças podem coexistir. Treinar fortalece os músculos, mas não elimina necessariamente a pele em excesso.','Compare uma tarefa da semana com a mesma tarefa no mês passado. Se a pele apresentar feridas ou irritação persistente, procure avaliação.'],
 ['Estou recomeçando','Depois de uma pausa, o treino antigo pode parecer mais difícil. Comece revendo a execução de um exercício conhecido e escolha uma variação confortável da ficha.','Escolha uma região no mapa e leia o passo a passo antes de começar. Não tente compensar as aulas perdidas.'],
 ['Força durante o emagrecimento','A manutenção muscular depende de vários fatores. Inclua treino de força na sua rotina conforme sua orientação e combine com uma alimentação suficiente e variada.','Se o apetite diminuiu com o tratamento, converse com a nutricionista sobre porções e horários. Evite ajustar a medicação por conta própria.'],
 ['Como escolher a carga','Uma carga adequada permite fazer o movimento com controle, sem precisar tomar impulso. Se a técnica mudar, faça uma pausa e reveja a resistência com sua treinadora.','Registre a carga e as repetições da série no mapa. Compare apenas o mesmo exercício e equipamento.'],
 ['Quando o dia está corrido','Uma sessão curta pode ajudar a manter a rotina. Se você já está habituada a caminhar, escolha um trajeto plano e um ritmo em que consiga conversar.','Experimente uma caminhada breve, se estiver bem. Se houver dor ou mal-estar, pare. Um dia de descanso também faz parte do plano.'],
 ['Treino e ciclo menstrual','A disposição pode variar ao longo do mês. Observe como está se sentindo hoje e converse sobre adaptações se o desconforto atrapalhar a sua rotina.','Em dias de menor disposição, escolha uma versão mais leve já prevista na ficha. Dor intensa ou recorrente merece avaliação.'],
 ['Depois de atingir seu objetivo','A rotina pode continuar fazendo sentido quando o peso deixa de ser a principal meta. Escolha uma habilidade que gostaria de manter ou desenvolver.','Compare a facilidade para subir escadas ou se levantar do sofá. Planeje com a equipe os próximos passos do treino e do tratamento.'],
 ['Na academia pela primeira vez','Antes de começar, peça ajuda para regular o banco e os apoios da máquina. Confira como entrar, sair e interromper o movimento.','Se o aparelho estiver ocupado, abra as alternativas da mesma região e confirme a troca com a instrutora.']
];
const days=[
 ['Escolha seu foco','Conheça uma região do mapa e veja quais materiais estão disponíveis.','firmeza','Explorar o mapa'],
 ['Treine com atenção','Se hoje for dia de treino, observe o controle da primeira série. Se for descanso, releia a ficha.','ficha','Minha ficha'],
 ['Planeje uma refeição','Escolha uma ideia que caiba na sua rotina e confira os ingredientes.','food','Abrir a cozinha'],
 ['Hora de recuperar','Reserve um momento para descansar e identificar como se sente depois das atividades.','fase','Minha fase'],
 ['Aprenda um movimento','Veja a diferença entre as versões em casa e na academia.','exercicios','Consultar exercícios'],
 ['Reconheça sua força','Observe uma tarefa cotidiana que ficou mais confortável ou registre uma série da sua ficha.','firmeza','Ver minha força'],
 ['Prepare a próxima semana','Escolha quando vai treinar e deixe os materiais separados.','training','Ver treinos']
];
export const routines = Object.fromEntries(regions.flatMap(([,home,gym])=>[home,gym].flatMap(list=>list.split(' ').map(id=>[id,library[id]]))));
const validEntry=e=>e&&Number.isFinite(e.kg)&&e.kg>=0&&e.kg<=500&&Number.isInteger(e.reps)&&e.reps>0&&e.reps<=500&&/^\d{4}-\d{2}-\d{2}$/.test(e.date);
function history(profile,id){
 const rows=profile.laraStrength?.[id];
 return Array.isArray(rows)?rows.filter(validEntry).slice(-12):[];
}
export function recordSet(profile,id,kg,reps){
 if(!Object.hasOwn(routines,id)||!validEntry({kg,reps,date:dateKey()}))throw Error('Confira a carga e as repetições.');
 return {...profile,laraStrength:{...profile.laraStrength,[id]:[...history(profile,id),{date:dateKey(),kg,reps}].slice(-12)}};
}
export function toggleDay(profile,index){
 const week=weekDays();
 if(!week[index]||week[index].key>dateKey())throw Error('Esta etapa ainda não chegou.');
 const dates=new Set(week.map(d=>d.key).filter(k=>profile.laraWeek?.includes?.(k)));
 const key=week[index].key;
 if(dates.has(key))dates.delete(key);else dates.add(key);
 return {...profile,laraWeek:[...dates]};
}
function exercise(id,profile){
 const e=routines[id],rows=history(profile,id);
 return `<details class="lc-move"><summary>${e.name}</summary>${demonstration(id)}<p>${e.equipment}</p><ol>${e.howTo.map(s=>`<li>${s}</li>`).join('')}</ol><p>${e.tip}</p>
 ${id.startsWith('prancha')?'':`<h3>Minhas séries</h3><p>Use 0 kg para movimentos sem carga externa. Aqui aparecem as últimas 12 séries.</p>
 ${rows.slice().reverse().map(r=>`<div>${r.date.split('-').reverse().join('/')} · ${r.kg.toLocaleString('pt-BR')} kg × ${r.reps} rep.</div>`).join('')}
 <form data-strength="${id}"><label>Carga (kg)<input name="kg" type="number" min="0" max="500" step="0.01" required inputmode="decimal"></label><label>Repetições<input name="reps" type="number" min="1" max="500" required inputmode="numeric"></label><button class="btn">Registrar série</button></form>`}
 </details>`;
}
function figure(){
 return `<svg viewBox="0 0 200 310" aria-hidden="true" class="lc-body">
 <circle cx="100" cy="27" r="19" fill="#173b2f"/><path fill="#173b2f" d="M82 19Q58 14 65 51Q73 44 80 26"/>
 <path fill="#52806c" d="M91 42L89 52Q64 55 61 67L43 144Q42 158 53 154L75 89Q88 115 73 136Q61 157 72 192L82 237L84 286L74 299H96L100 176L104 299H126L116 286L118 237L128 192Q139 157 127 136Q112 115 125 89L147 154Q158 158 157 144L139 67Q136 55 111 52L109 42Z"/>
 <path fill="#173b2f" d="M72 60L86 53Q100 76 114 53L128 60L121 94H79ZM76 130Q100 138 124 130Q139 154 130 183L103 180L100 166L97 180L70 183Q61 154 76 130"/>
 ${[[58,106],[123,64],[95,80],[100,112],[118,152],[86,208]].map(([x,y],i)=>`<a href="#firmeza?regiao=${i}" aria-label="${regions[i][0]}"><circle cx="${x}" cy="${y}" r="10" fill="#cbe678"/><text x="${x}" y="${y+4}" font-size="11" text-anchor="middle">${i+1}</text></a>`).join('')}</svg>`;
}
export function focusView(state){
 const q=new URLSearchParams(location.hash.split('?')[1]),i=Number(q.get('regiao')),index=Number.isInteger(i)&&regions[i]?i:0;
 const [title,home,gym,note]=regions[index],week=weekDays(),marked=week.filter(d=>state.profile.laraWeek?.includes?.(d.key)).length;
 const total=new Set(state.completed.map(c=>c.date)).size;
 return `<section class="lc lc-focus"><a href="#home">← Início</a><h1>Firmeza e força</h1>
 <p>Escolha uma região para aprender os movimentos. Use sua ficha para definir séries, intervalos e adaptações.</p>
 <div class="lc-map">${figure()}<div>${regions.map(([name],n)=>`<a href="#firmeza?regiao=${n}" ${n===index?'aria-current="true"':''}>${n+1} · ${name}</a>`).join('')}</div></div>
 <h2>${title}</h2><p>${note}</p>
 ${[home,gym].map((list,n)=>`<article class="card"><h3>${n?'Na academia':'Em casa'}</h3>${list.split(' ').map(id=>exercise(id,state.profile)).join('')}</article>`).join('')}
 <a href="#ficha" class="btn light">Minha ficha ↗</a>
 <h2>Uma semana para mim</h2><p>${marked} de 7 etapas nesta semana · ${total} dias de treino registrados no total</p><progress max="7" value="${marked}"></progress>
 ${marked===7?'<p>Semana completa! Você reservou um momento para si em cada etapa.</p>':''}
 ${week.map(({key},n)=>{const [name,body,route,label]=days[n],done=state.profile.laraWeek?.includes?.(key);return `<details class="card" ${key===dateKey()?'open':''}><summary>${done?'✓ ':''}${key.slice(5).split('-').reverse().join('/')} · ${name}</summary><p>${body}</p><a href="#${route}">${label} ↗</a> <button class="btn light" data-day="${n}" ${key>dateKey()?'disabled':''}>${done?'Desfazer':key>dateKey()?'Em breve':'Concluir etapa'}</button></details>`}).join('')}
 <h2>Conversas com a Lara</h2>${lessons.map(([name,body,action])=>`<details class="card"><summary>${name}</summary><p>${body}</p><p><b>Na prática</b> · ${action}</p></details>`).join('')}
 <p>Para saber mais · <a href="https://my.clevelandclinic.org/cosmetic-plastic-surgery/procedures/arm-lift" target="_blank" rel="noopener">Pele e musculatura</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12612741/" target="_blank" rel="noopener">Nutrição e GLP-1</a></p></section>`;
}
