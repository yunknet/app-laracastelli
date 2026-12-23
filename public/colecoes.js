import {foodPhotos} from './fotos.js';
import {gallery,demonstration,homeCount,gymCount,homeGallery} from './demonstracoes.js';
import {extraGroups, movements} from './fontes.js';
import { exerciseLibrary } from './treinos.js';

const dishes = [
  ['almond-pancakes','Panquecas de amêndoa e banana','Café da manhã',15,'2 porções','1 banana madura|2 ovos|4 colheres de sopa de farinha de amêndoas|1 colher de chá de óleo','Amasse a banana e misture os ovos e a farinha.|Unte a frigideira e faça quatro discos pequenos em fogo baixo.|Vire quando firmarem e cozinhe até o centro ficar completamente cozido.','Ovos e amêndoas'],
  ['cottage-fruit','Cottage com frutas frescas','Lanche',5,'1 porção','½ xícara de queijo cottage|½ xícara de frutas picadas|1 pitada de canela','Lave e corte as frutas.|Distribua sobre o cottage e finalize com canela.','Leite'],
  ['tuna-salad','Salada de atum com limão','Almoço e jantar',10,'2 porções','1 lata de atum escorrido|1 pepino|1 tomate|2 xícaras de folhas|½ limão|1 colher de sopa de azeite','Higienize os vegetais e pique o pepino e o tomate.|Desfaça o atum com um garfo e misture aos vegetais.|Tempere com limão e azeite na hora de servir.','Peixe'],
  ['turkey-quinoa','Quinoa com peru e legumes','Almoço e jantar',20,'2 porções','1 xícara de quinoa cozida|200 g de peito de peru assado em cubos|1 abobrinha|1 cenoura|1 colher de sopa de azeite','Corte a abobrinha e a cenoura em cubos pequenos.|Refogue a cenoura no azeite por 5 minutos. Acrescente a abobrinha e cozinhe até amaciar.|Junte a quinoa e o peru já cozidos e aqueça bem.','Confira os rótulos dos ingredientes'],
  ['apple-raisin-oat-muffins','Bolinhos de maçã, aveia e passas','Lanche',35,'6 bolinhos','1 maçã ralada|1 ovo|1 xícara de aveia em flocos finos|½ xícara de leite|2 colheres de sopa de passas|1 colher de chá de fermento químico','Preaqueça o forno a 180 °C. Misture a maçã, o ovo e o leite.|Adicione a aveia e as passas. Incorpore o fermento por último.|Divida em seis formas de silicone e asse por 20 a 25 minutos, até o palito sair limpo.','Ovo, leite e aveia'],
  ['apple-crisp-ii','Maçã assada com crosta de aveia','Sobremesa',30,'2 porções','2 maçãs|4 colheres de sopa de aveia|1 colher de sopa de manteiga|Canela a gosto','Corte as maçãs sem sementes e coloque em uma travessa pequena.|Misture a aveia com a manteiga e a canela até formar uma farofa.|Cubra as frutas e asse a 180 °C por cerca de 25 minutos, até amaciarem.','Leite e aveia'],
  ['ambrosia-fruit-salad','Salada de frutas com coco e iogurte','Sobremesa',10,'2 porções','1 laranja|1 banana|½ xícara de abacaxi picado|½ xícara de iogurte natural|1 colher de sopa de coco ralado','Descasque e pique as frutas, retirando as sementes.|Misture delicadamente com o iogurte e finalize com o coco. Sirva fresca.','Leite e coco'],
  ['ai-macro-bowl','Tigela de arroz, frango e legumes','Almoço e jantar',15,'2 porções','1 xícara de arroz cozido|1 xícara de frango cozido desfiado|1 xícara de brócolis|1 cenoura ralada|1 colher de sopa de azeite','Cozinhe o brócolis no vapor até ficar macio.|Aqueça bem o arroz e o frango já cozidos.|Divida em duas tigelas. Acrescente os legumes e regue com azeite.','Confira os rótulos dos ingredientes']
];
export const meals = dishes.map(([slug,title,category,minutes,yieldText,ingredients,steps,allergens])=>({
  id:'cozinha-'+slug,kind:'recipe',title,category,minutes,photo:slug,
  description:yieldText+' • '+allergens,ingredients:ingredients.split('|'),steps:steps.split('|')
}));
export function mealImage(recipe,detail=false) {
  const photo=foodPhotos.get(recipe.title==='Salada Refrescante com Frango Desfiado e Grão-de-bico'?'r3':recipe.id);
  if(photo){
    const {slug,label,author,source,license,link}=photo;
    const image=`<img class="lc-meal" loading="lazy" src="/assets/cozinha/${slug}.webp" alt="${label}">`;
    if(!detail)return image;
    return `<figure class="meal-photo">${image}<figcaption>${label} · <a href="${source}" target="_blank" rel="noopener noreferrer">Foto de ${author}</a> · <a href="${link}" target="_blank" rel="noopener noreferrer">${license}</a> · WebP redimensionado</figcaption></figure>`;
  }
  const slug=meals.find(m=>m.id===recipe.id)?.photo || ({
    'Bowl Proteico de Iogurte com Frutas':'greek-yogurt-berries',
    'Omelete Cremoso com Legumes e Queijo Branco':'veggie-omelette'
  })[recipe.title];
  return typeof slug==='string' ? `<img class="lc-meal" loading="lazy" src="/assets/cozinha/${slug}.webp" alt="">` : '';
}

const groups = {
  'Glúteos':'elevacao-pelvica elevacao-pelvica-chao elevacao-pelvica-unilateral ponte-unilateral cadeira-abdutora abducao-elastico coice-polia coice-quatro-apoios',
  'Pernas':'agachamento-goblet agachamento-sumo leg-press bulgaro afundo-tras afundo-halteres stiff-halteres mesa-flexora cadeira-extensora panturrilha panturrilha-degrau',
  'Costas':'puxada-frontal puxada-triangulo puxada-elastico remada-baixa remada-unilateral remada-curvada remada-elastico face-pull face-pull-elastico',
  'Peito e ombros':'supino-maquina supino-inclinado-halteres supino-chao flexao-inclinada crucifixo-maquina desenvolvimento-maquina desenvolvimento-halteres elevacao-lateral',
  'Braços':'rosca-direta rosca-martelo triceps-corda triceps-frances triceps-banco',
  'Abdômen':'prancha prancha-lateral dead-bug pallof abdominal-infra abdominal-polia',
  'Cardio':'cardio-bike cardio-casa'
};
const clips=['Rotação de tronco com carga','Agachamento lateral com salto no step','Deslocamento lateral com halteres no step','Afundo e inclinação de tronco no step'];
export function trainingNav(current){
  const tabs=[['training','Vídeos'],['aulas','Aulas mensais'],['exercicios','Exercícios']];
  return `<header class="training-head"><h1>Treinos</h1><a href="#ficha">Ficha mensal ↗</a></header>
    <nav class="training-tabs" aria-label="Conteúdo de treinos">${tabs.map(([route,name])=>`<a href="#${route}" ${current===route?'aria-current="page"':''}>${name}</a>`).join('')}</nav>`;
}
export function movementView(onlyExercises=false){
  if(!onlyExercises)return `${trainingNav('training')}<section class="lc film-library">
    <h2>Vídeos de exercícios</h2>
    <div class="film-filters" role="group" aria-label="Filtrar vídeos">
      <button data-films="all" aria-pressed="true">Todos (${homeCount+gymCount+clips.length})</button>
      <button data-films="home" aria-pressed="false">Em casa (${homeCount})</button>
      <button data-films="gym" aria-pressed="false">Academia (${gymCount})</button>
      <button data-films="step" aria-pressed="false">Step e halteres (${clips.length})</button>
    </div>
    ${homeGallery()}
    <section data-films-group="gym"><h2>Academia</h2><div class="lc-grid">${gallery()}</div></section>
    <div data-films-group="step"><h2>Step e halteres</h2><p>As demonstrações com saltos e carga são avançadas. Siga as adaptações da sua ficha.</p>
    <div class="lc-grid">${clips.map((title,i)=>`<article class="card lc-demo"><h3>${title}</h3><video aria-label="${title}" controls muted playsinline preload="none" poster="/assets/treino-poster-${i+1}.jpg" src="/assets/demonstracoes/step-${i+1}.mp4"></video></article>`).join('')}</div></div>
    <a class="btn light" href="#firmeza">Firmeza e força ↗</a></section>`;
  return `${trainingNav('exercicios')}<section class="lc">
    <h2>Exercícios por região</h2><input type="search" id="lc-search" placeholder="Buscar por exercício ou material" aria-label="Buscar por exercício ou material">
    <p id="lc-count" aria-live="polite">${Object.keys(exerciseLibrary).length+movements.length} exercícios</p>
    ${Object.entries(groups).map(([group,ids])=>`<details class="card lc-group"><summary>${group} · ${ids.split(' ').length}</summary>${ids.split(' ').map(id=>{
      const e=exerciseLibrary[id];
      return `<details class="lc-move" data-term="${group} ${e.name} ${e.equipment}"><summary>${e.name}</summary>${demonstration(id)}<p>${e.equipment}</p><ol>${e.howTo.map(s=>`<li>${s}</li>`).join('')}</ol><p><b>Atenção</b> · ${e.tip}</p></details>`;
    }).join('')}</details>`).join('')}${extraGroups()}</section>`;
}
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
document.addEventListener('input',({target})=>{
  if(target.id!=='lc-search')return;
  const query=normalize(target.value);
  let found=0;
  for(const group of document.querySelectorAll('.lc-group')){
    let matches=0;
    for(const item of group.querySelectorAll('.lc-move')){
      item.hidden=!normalize(item.dataset.term).includes(query);
      if(!item.hidden)matches++;
    }
    group.hidden=!matches;
    group.open=Boolean(query&&matches);
    found+=matches;
  }
  document.querySelector('#lc-count').textContent=found?found+' exercício(s)':'Nenhum resultado. Tente outro movimento ou material.';
});
document.addEventListener('toggle',({target})=>{
  if(target.matches('.lc details')&&!target.open)target.querySelector('video')?.pause();
},true);
export const explore=`<section class="lc-links" aria-label="Explore o método">
<a href="#training">Assistir aos vídeos <span>${homeCount+gymCount+clips.length} demonstrações ↗</span></a>
<a href="#firmeza">Firmeza e força <span>Mapa, séries e desafio da semana ↗</span></a>
<a href="#food">Cozinha da Lara <span>Escolha sua próxima refeição ↗</span></a>
<a href="#fase">Minha fase <span>Cuidados durante e após o emagrecimento ↗</span></a></section>`;
export function phaseView(){
 const topics=[
 ['Estou usando a caneta','Quando o apetite diminui','Se uma refeição grande parece difícil, converse com sua nutricionista sobre dividir a alimentação em porções menores ao longo do dia. Uma opção simples é combinar iogurte e fruta. Observe como você se sente e mantenha água por perto.','Cozinha da Lara','food'],
 ['Estou pensando em encerrar o tratamento','Prepare a próxima consulta','Anote como estão sua fome, disposição, alimentação e tolerância ao treino. Pergunte à equipe que acompanha você como será o acompanhamento após a mudança. Combine qualquer ajuste de dose ou interrupção com quem prescreveu o medicamento.','Ver minha ficha','ficha'],
 ['Já encerrei o tratamento','Retome uma rotina possível','Escolha os dias que cabem na sua semana, separe uma refeição prática e reveja os movimentos da ficha. Se ficou um tempo parada, converse com sua treinadora sobre a carga de retorno.','Rever movimentos','exercicios'],
 ['Quero preservar minha força','Acompanhe o que ficou mais fácil','Observe tarefas do dia a dia, como subir escadas ou carregar compras. O treino de força e a alimentação adequada se complementam. Peça orientação para adaptar o treino e as refeições à sua realidade.','Explorar treinos','training']
 ];
 return `<section class="lc"><a href="#home">← Início</a><h1>Meu corpo em transformação</h1><p>Escolha a fase que faz sentido para você hoje. Não precisa registrar nenhuma informação de saúde.</p>
 ${topics.map(([title,sub,body,label,url])=>`<details class="card"><summary>${title}</summary><h3>${sub}</h3><p>${body}</p><a href="#${url}" class="btn light">${label} ↗</a></details>`).join('')}
 <p>Se estiver com mal-estar, interrompa o treino e procure orientação da sua equipe de saúde. Este guia é educativo e não substitui uma avaliação individual.</p>
 <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12612741/" target="_blank" rel="noopener">Referência sobre alimentação e tratamento com GLP-1 ↗</a></section>`;
}


function filterMeals({target}){
  if(!['lc-meals','lc-ingredient'].includes(target.id))return;
  const category=document.querySelector('#lc-meals').value;
  const query=normalize(document.querySelector('#lc-ingredient').value);
  let count=0;
  for(const card of document.querySelectorAll('[data-meal]')){
    card.hidden=Boolean(category&&category!==card.dataset.meal)||!normalize(card.dataset.ingredients).includes(query);
    if(!card.hidden)count++;
  }
  document.querySelector('#lc-found').textContent=count?count+' receita(s)':'Nenhuma receita encontrada. Tente outro ingrediente ou categoria.';
}
document.addEventListener('change',filterMeals);
document.addEventListener('input',filterMeals);

document.addEventListener('click',event=>{
  const filter=event.target.closest('[data-films]');
  if(!filter)return;
  const library=filter.closest('.film-library');
  for(const button of library.querySelectorAll('[data-films]'))button.setAttribute('aria-pressed',String(button===filter));
  for(const group of library.querySelectorAll('[data-films-group]')){
    group.hidden=filter.dataset.films!=='all'&&filter.dataset.films!==group.dataset.filmsGroup;
    if(group.hidden)group.querySelectorAll('video').forEach(video=>video.pause());
  }
});
document.addEventListener('play',event=>{
  if(event.target.closest('.film-library'))document.querySelectorAll('.film-library video').forEach(video=>{
    if(video!==event.target&&!video.paused)video.pause();
  });
},true);
