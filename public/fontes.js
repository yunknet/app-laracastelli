import {movements,international} from './acervo.js';

const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const licence='<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>';
const source=(item,label)=>`<a href="${safe(item.source)}" target="_blank" rel="noopener noreferrer">${label} ↗</a> · ${safe(item.author)}`;
export function recipeCredit(id){
 const item=international.find(r=>r.id===id);
 return item?`<p class="lc-credit">${source(item,'Wikibooks')} · <a href="https://github.com/Rippy1911/open-recipe-corpus" target="_blank" rel="noopener noreferrer">Open Recipe Corpus</a> · Tradução e adaptação para português · ${licence}</p>`:'';
}
export function extraGroups(){
 return `<h2>Mais movimentos para explorar</h2><p>Consulte a execução antes de treinar. As opções abaixo são para consulta e não alteram sua ficha.</p>`+
 [...new Set(movements.map(m=>m.group))].map(group=>{
 const list=movements.filter(m=>m.group===group).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
 return `<details class="card lc-group"><summary>${safe(group)} · ${list.length}</summary>${list.map(m=>
 `<details class="lc-move" data-term="${safe(group+' '+m.name+' '+m.body)}"><summary>${safe(m.name)}</summary><p style="white-space:pre-line">${safe(m.body)}</p><p class="lc-credit">${source(m,'wger')} · Formatação adaptada · ${licence}</p></details>`).join('')}</details>`;
 }).join('');
}
export {movements,international};
