import {esc} from './common.js';
import {searchSuggestions} from './search-terms.js';
const KEY='lixiangji:search-history:v1';
export function recentSearches(){try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string').slice(0,6):[];}catch{return [];}}
export function recordSearch(q){q=String(q??'').trim();if(!q)return;try{localStorage.setItem(KEY,JSON.stringify([q,...recentSearches().filter(x=>x!==q)].slice(0,6)));}catch{}}
export function bindSearchAssist(gifts,t){
    const input=document.querySelector('.discover-search input[name=q]');if(!input)return;
    const host=input.closest('.discover-search'),form=input.form,wrap=document.createElement('div');wrap.className='search-assist-wrap';host.after(wrap);
    const panel=document.createElement('div');panel.className='search-assist';panel.hidden=true;wrap.append(panel);input.autocomplete='off';
    input.setAttribute('aria-controls','search-assist-list');input.setAttribute('aria-expanded','false');panel.id='search-assist-list';
    const close=()=>{panel.hidden=true;input.setAttribute('aria-expanded','false');};
    function render(){
        const q=input.value.trim(),suggestions=q?searchSuggestions(q,gifts,t):[],recent=recentSearches();
        const buttons=(a)=>a.map(x=>'<button type="button" data-query="'+esc(x.value)+'"><span>'+esc(x.value)+'</span>'+(x.type?'<small>'+esc(x.type)+'</small>':'')+'</button>').join('');
        panel.innerHTML=q?(suggestions.length?'<p>搜索建议</p>'+buttons(suggestions):'<p>暂无联想词，可直接搜索。</p>'):(recent.length?'<div class="search-assist-head"><p>最近搜索</p><button type="button" data-clear-history>清除</button></div>'+buttons(recent.map(value=>({value}))):'')+'<p>快捷搜索</p>'+buttons(['生日','摄影','手作','实用'].map(value=>({value})));
        panel.hidden=false;input.setAttribute('aria-expanded','true');
    }
    input.addEventListener('focus',render);input.addEventListener('input',render);
    input.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='ArrowDown'&&!panel.hidden){e.preventDefault();panel.querySelector('[data-query]')?.focus();}});
    panel.addEventListener('keydown',e=>{const buttons=[...panel.querySelectorAll('[data-query]')],i=buttons.indexOf(document.activeElement);if(e.key==='Escape'){input.focus();close();}if(buttons.length&&['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();buttons[(i+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();}});
    panel.addEventListener('click',e=>{const b=e.target.closest('[data-query]');if(b){input.value=b.dataset.query;close();recordSearch(input.value);form.requestSubmit();}else if(e.target.closest('[data-clear-history]')){try{localStorage.removeItem(KEY);}catch{}render();}});
    form.addEventListener('submit',()=>{recordSearch(input.value);close();});
    document.addEventListener('pointerdown',e=>{if(!host.contains(e.target)&&!panel.contains(e.target))close();});
    document.addEventListener('focusin',e=>{if(!host.contains(e.target)&&!panel.contains(e.target))close();});
    if(document.body.dataset.page==='search')recordSearch(input.value);
}
