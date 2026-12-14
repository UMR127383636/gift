import {$,esc,renderGiftCard} from '../common.js?v=20261214-search-v8';
import {getGifts,getTaxonomy} from '../data.js';
import {params,url} from '../routes.js';
import {readQuery,filterPanel,formQuery,searchBox,chips,filterGifts,sortGifts,partialBudget,updateFilterCounts,budgetLabel} from '../discovery.js?v=20261214-search-v8';
import {expansions,searchSuggestions} from '../search-terms.js';

function matchNote(g,q,t,b){
    const values=['recipient','occasion','tags'].flatMap(k=>(q[k]??[]).filter(x=>(g[k]??[]).includes(x)));
    if(q.category)values.push(t.categories.find(x=>x.code===q.category)?.name??'');
    if(b)values.push(budgetLabel(b));
    if(q.q)values.push('关键词：'+q.q);
    return [...new Set(values.filter(Boolean))].join(' · ');
}
const sortOptions=[['','默认顺序'],['price','价格下限从低到高'],['practicality','实用标签优先']];
function sortMarkup(value){
    const title=sortOptions.find(([v])=>v===value)?.[1]??sortOptions[0][1];
    return '<div class="search-sort" data-block="1.2-C02"><span id="sort-label">排序</span><details class="search-sort-menu"><summary aria-labelledby="sort-label sort-current"><span id="sort-current">'+esc(title)+'</span><span class="search-sort-arrow" aria-hidden="true"></span></summary><div class="search-sort-options" role="group" aria-labelledby="sort-label">'+sortOptions.map(([v,l])=>'<button type="button" data-sort-value="'+esc(v)+'" aria-pressed="'+(v===value)+'"><span>'+esc(l)+'</span><span class="sort-check" aria-hidden="true">✓</span></button>').join('')+'</div></details><input type="hidden" name="sort" value="'+esc(value)+'"></div>';
}

export async function init(){
    const [all,t]=await Promise.all([getGifts(),getTaxonomy()]),initial=readQuery(params(),t),root=$('#page-content');
    root.innerHTML='<div class="discover-page-heading"><nav class="discover-crumb" aria-label="当前位置"><a href="index.html">首页</a> / <a href="browse.html">挑礼物</a> / <span aria-current="page">搜索与筛选结果</span></nav><p class="discover-kicker">YOUR SEARCH</p><h1>搜索与筛选结果</h1></div><form class="discover-layout search-layout" id="discovery-form"><section class="discover-panel search-query-panel"><h2>搜索礼物</h2>'+searchBox(initial.q)+'</section>'+filterPanel(t,initial,{category:true})+'<div class="discover-main search-results-main"><section class="search-results-section" data-block="1.2-C01"><div class="discover-result-head"><div><h2 aria-live="polite">匹配礼物 <span id="match-count">0</span> 件</h2><p>根据当前关键词与筛选条件展示</p></div>'+sortMarkup(initial.sort)+'</div><div class="discover-selected search-selected" id="selected-conditions"></div><p class="discover-sort-note" id="sort-note" hidden></p><p class="discover-sort-note" id="vocab-note" hidden></p><div id="result-cards"></div></section></div></form>';
    const form=$('#discovery-form'),results=$('#result-cards');
    function render(q,{record=false,animate=false}={}){
        const matched=filterGifts(all,q,t),sorted=sortGifts(matched,q.sort),selected=chips(t,q),b=t.budgets.find(x=>x.id===q.budget),back=url('search',q);
        if(record&&back!==location.pathname.split('/').pop()+location.search)history.pushState(null,'',back);
        $('#selected-conditions').innerHTML='<strong>已选条件</strong><div>'+(selected||'<span class="muted">全部礼物 · 暂无筛选条件</span>')+'</div>'+(selected?'<a class="discover-text-link search-clear-all" href="search.html">清除全部</a>':'');
        $('#match-count').textContent=matched.length;
        const terms=[...new Set(q.q.split(/\s+/).flatMap(expansions))].filter(x=>x.toLowerCase()!==q.q.toLowerCase());
        const vocab=$('#vocab-note');vocab.hidden=!terms.length;vocab.textContent=terms.length?'已同时匹配词表中的相关优选术语：'+terms.join('、'):'';
        const relaxed=[['仅搜索关键词',{q:q.q,sort:q.sort}],['取消关键词',{...q,q:''}],['不限预算',{...q,budget:''}],['查看全部礼物',{}]].filter(([label,next])=>url('search',next)!==back&&filterGifts(all,next,t).length>0);
        const suggested=searchSuggestions(q.q,all,t).filter(x=>x.value!==q.q&&filterGifts(all,{q:x.value},t).length>0).slice(0,4);
        const alternatives='<div class="search-alternatives">'+relaxed.map(([label,next])=>'<a class="btn btn-secondary" href="'+esc(url('search',next))+'">'+label+'</a>').join('')+suggested.map(x=>'<a class="btn btn-secondary" href="'+esc(url('search',{q:x.value}))+'">'+esc(x.value)+'</a>').join('')+'</div>';
        const note=$('#sort-note');note.hidden=q.sort!=='practicality';note.textContent=q.sort==='practicality'?'已将标注“实用”的礼物优先展示；其他礼物按原有顺序排列。':'';
        results.innerHTML=sorted.length?'<div class="grid discover-results">'+sorted.map(g=>renderGiftCard(g,{returnTo:back,budgetNote:partialBudget(g,b)?'部分款式符合预算':'',matchNote:matchNote(g,q,t,b)})).join('')+'</div>':'<section class="discover-panel discover-empty"><span aria-hidden="true">⌕</span><h2>没有符合当前条件的礼物</h2><p>可以减少筛选条件、放宽预算区间，或先回首页看看灵感推荐。</p>'+alternatives+'<div><a class="discover-text-link" href="index.html">返回首页寻找灵感</a></div></section>';
        updateFilterCounts(form,matched.length);
        if(animate&&results.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)results.animate([{opacity:.65,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'});
    }
    function apply(){render(formQuery(form,t),{record:true,animate:true});}
    const sortMenu=form.querySelector('.search-sort-menu'),sortTrigger=sortMenu.querySelector('summary'),sortInput=form.elements.namedItem('sort');
    sortMenu.addEventListener('click',e=>{
        const option=e.target.closest('button[data-sort-value]');
        if(!option)return;
        const value=option.dataset.sortValue;
        if(!sortOptions.some(([v])=>v===value))return;
        sortInput.value=value;
        $('#sort-current').textContent=sortOptions.find(([v])=>v===value)[1];
        sortMenu.querySelectorAll('button[data-sort-value]').forEach(b=>b.setAttribute('aria-pressed',String(b===option)));
        sortMenu.open=false;sortTrigger.focus();apply();
    });
    document.addEventListener('click',e=>{if(sortMenu.open&&!sortMenu.contains(e.target))sortMenu.open=false;});
    sortMenu.addEventListener('keydown',e=>{if(e.key==='Escape'&&sortMenu.open){e.preventDefault();sortMenu.open=false;sortTrigger.focus();}});
    sortMenu.addEventListener('focusout',e=>{if(e.relatedTarget&&!sortMenu.contains(e.relatedTarget))sortMenu.open=false;});
    form.onsubmit=e=>{e.preventDefault();apply();};
    form.onchange=e=>{if(e.target.name==='sort'||e.target.closest('.discover-filter'))apply();};
    // 历史导航恢复筛选条件；结果更新不重新加载页面。
    window.onpopstate=()=>{location.reload();};
    render(initial);
}
