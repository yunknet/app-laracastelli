const videos = new Map([
  [
    "flexora-polia",
    "Flexão de joelhos deitada na polia"
  ],
  [
    "lenhador",
    "Lenhador na polia alta"
  ],
  [
    "puxada-frontal",
    "Puxada frontal na polia"
  ],
  [
    "remada-baixa",
    "Remada baixa com triângulo"
  ],
  [
    "face-pull",
    "Face pull com corda"
  ],
  [
    "triceps-polia",
    "Tríceps na polia"
  ],
  [
    "triceps-acima",
    "Tríceps acima da cabeça com corda"
  ],
  [
    "coice-maquina",
    "Coice na máquina"
  ]
]);
export function demonstration(key,card=false){
  if(!videos.has(key))return '';
  const title=videos.get(key),path='/assets/demonstracoes/'+key;
  const player=`<video aria-label="${title}" controls muted playsinline preload="none" poster="${path}.jpg" src="${path}.mp4"></video>`;
  const credit='<a class="lc-source" href="https://ymove.app/" target="_blank" rel="noopener noreferrer">Exercise video by Your Move</a>';
  return card?`<article class="card lc-demo"><h3>${title}</h3>${player}${credit}</article>`:`<div class="lc-demo">${player}${credit}</div>`;
}
export const gallery=()=>[...videos.keys()].map(k=>demonstration(k,true)).join('');
