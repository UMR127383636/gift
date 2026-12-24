import {$,esc,renderGiftCard} from '../common.js';
import {getGifts,getTaxonomy,getGiftExtra} from '../data.js';
import {params,url} from '../routes.js';
import {readQuery,filterPanel,formQuery,searchBox,chips,filterGifts,sortGifts,partialBudget,validScore,updateFilterCounts} from '../discovery.js';

export async function init(){
    const [all,t]=await Promise.all([getGifts(),getTaxonomy()]),initial=readQuery(params(),t),root=$('#page-content');
    const scores=Object.fromEntries(await Promise.all(all.map(async g=>[g.id,(await getGiftExtra(g.id)).practicalityScore])));
    root.innerHTML='<div class="discover-page-heading"><nav class="discover-crumb" aria-label="当前位置"><a href="index.html">首页</a> / <a href="browse.html">挑礼物</a> / <span aria-current="page">搜索与筛选结果</span></nav><p class="discover-kicker">YOUR SEARCH</p><h1>搜索与筛选结果</h1></div><form class="discover-layout search-layout" id="discovery-form"><section class="discover-panel search-query-panel"><h2>搜索礼物</h2>'+searchBox(initial.q)+'</section>'+filterPanel(t,initial,{category:true})+'<div class="discover-main search-results-main"><section class="search-results-section" data-block="1.2-C01"><div class="discover-result-head"><div><h2 aria-live="polite">匹配礼物 <span id="match-count">0</span> 件</h2><p>根据当前关键词与筛选条件展示</p></div><label data-block="1.2-C02">排序 <select name="sort" class="input"><option value="" '+(!initial.sort?'selected':'')+'>默认顺序</option><option value="price" '+(initial.sort==='price'?'selected':'')+'>价格下限从低到高</option><option value="practicality" '+(initial.sort==='practicality'?'selected':'')+'>实用性优先</option></select></label></div><div class="discover-selected search-selected" id="selected-conditions"></div><p class="discover-sort-note" id="sort-note" hidden></p><div id="result-cards"></div></section></div></form>';
    const form=$('#discovery-form'),results=$('#result-cards');
    function render(q,{record=false,animate=false}={}){
        const matched=filterGifts(all,q,t),sorted=sortGifts(matched,q.sort,scores),hasScores=matched.some(g=>validScore(scores[g.id])),selected=chips(t,q),b=t.budgets.find(x=>x.id===q.budget),back=url('search',q);
        if(record&&back!==location.pathname.split('/').pop()+location.search)history.pushState(null,'',back);
        $('#selected-conditions').innerHTML='<strong>已选条件</strong><div>'+(selected||'<span class="muted">全部礼物 · 暂无筛选条件</span>')+'</div>'+(selected?'<a class="discover-text-link search-clear-all" href="search.html">清除全部</a>':'');
        $('#match-count').textContent=matched.length;
        const note=$('#sort-note');note.hidden=q.sort!=='practicality';note.textContent=q.sort==='practicality'?(hasScores?'已录入实用性评分优先，未评分礼物列后。':'暂无已确认的独立实用性评分，保留原顺序。'):'';
        results.innerHTML=sorted.length?'<div class="grid discover-results">'+sorted.map(g=>renderGiftCard(g,{returnTo:back,budgetNote:partialBudget(g,b)?'部分款式符合预算':''})).join('')+'</div>':'<section class="discover-panel discover-empty"><span aria-hidden="true">⌕</span><h2>没有符合当前条件的礼物</h2><p>可以减少筛选条件、放宽预算区间，或先回首页看看灵感推荐。</p><div><a class="btn btn-primary" href="'+esc(url('browse',q))+'">放宽筛选条件</a> <a class="btn btn-secondary" href="index.html">返回首页灵感</a></div></section>';
        updateFilterCounts(form,matched.length);
        if(animate&&results.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)results.animate([{opacity:.65,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'});
    }
    function apply(){render(formQuery(form,t),{record:true,animate:true});}
    form.onsubmit=e=>{e.preventDefault();apply();};
    form.onchange=e=>{if(e.target.name==='sort'||e.target.closest('.discover-filter'))apply();};
    // 历史导航恢复筛选条件；结果更新不重新加载页面。
    window.onpopstate=()=>{location.reload();};
    render(initial);
}
