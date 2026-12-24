import {$,esc,renderGiftCard} from '../common.js';
import {getGifts,getTaxonomy,getGiftExtra} from '../data.js';
import {getFeedbackSummary} from '../feedback.js';
import {params,url} from '../routes.js';
import {readQuery,filterPanel,formQuery,searchBox,chips,filterGifts,sortGifts,partialBudget,validScore,updateFilterCounts,bindFilters,groups} from '../discovery.js';

// 只展示确实能找回礼物的放宽方式，保留其余条件和排序。
export function recoveryLinks(all,q,t){
    const choices=[];
    for(const [key,label] of [['q','关键词'],...groups]){
        if(!q[key]?.length)continue;
        const next={...q,[key]:Array.isArray(q[key])?[]:''};
        const count=filterGifts(all,next,t).length;
        if(count && count<all.length)choices.push({label,count,href:url('search',next)});
    }
    return choices;
}

function emptyResults(all,q,t){
    const links=recoveryLinks(all,q,t);
    return `<section class="discover-panel discover-empty">
      <h2>没有符合这些条件的礼物</h2>
      <p>${links.length?'放宽一组条件，保留其他选择。':'试试更短的关键词，或移除上方的筛选条件。'}</p>
      <div class="recovery-links">
        ${links.map(x=>`<a class="btn btn-secondary" href="${esc(x.href)}">不限${esc(x.label)} · 查看 ${x.count} 件</a>`).join('')}
        <a class="btn btn-primary" href="search.html">查看全部 ${all.length} 件礼物</a>
      </div>
    </section>`;
}

export async function init(){
    const [all,t]=await Promise.all([getGifts(),getTaxonomy()]),initial=readQuery(params(),t),root=$('#page-content');
    const scores=Object.fromEntries(await Promise.all(all.map(async g=>{
        const extra=await getGiftExtra(g.id);
        return [g.id,extra.practicalityScore];
    })));
    // 即使浏览器禁用了本地存储，用户仍可浏览和筛选目录。
    try{
        for(const gift of all){
            const local=getFeedbackSummary(gift.id);
            if(local)scores[gift.id]=local.practicality;
        }
    }catch(error){
        console.warn('本地反馈不可用',error);
    }
    root.innerHTML=`
      <div class="discover-page-heading">
        <nav class="discover-crumb" aria-label="当前位置">
          <a href="index.html">首页</a> / <a href="browse.html">挑礼物</a> / <span aria-current="page">搜索结果</span>
        </nav>
        <h1>搜索结果</h1>
      </div>
      <form class="discover-layout search-layout" id="discovery-form">
        <section class="discover-panel search-query-panel">
          <h2>搜索礼物</h2>${searchBox(initial.q)}
        </section>
        ${filterPanel(t,initial,{category:true})}
        <div class="discover-main search-results-main">
          <section class="search-results-section" tabindex="-1" aria-label="匹配礼物" data-block="1.2-C01">
            <div class="discover-result-head">
              <h2 aria-live="polite">匹配礼物 <span id="match-count">0</span> 件</h2>
              <label data-block="1.2-C02">排序
                <select name="sort" class="input">
                  <option value="">默认顺序</option>
                  <option value="price" ${initial.sort==='price'?'selected':''}>价格下限从低到高</option>
                  <option value="practicality" ${initial.sort==='practicality'?'selected':''}>实用性优先</option>
                </select>
              </label>
            </div>
            <div class="discover-selected search-selected" id="selected-conditions"></div>
            <p class="discover-sort-note" id="sort-note" hidden></p>
            <div id="result-cards"></div>
          </section>
        </div>
      </form>`;
    const form=$('#discovery-form'),results=$('#result-cards');
    const closeFilters=bindFilters(form);
    function render(q,{record=false,animate=false}={}){
        const matched=filterGifts(all,q,t),sorted=sortGifts(matched,q.sort,scores),hasScores=matched.some(g=>validScore(scores[g.id])),selected=chips(t,q),b=t.budgets.find(x=>x.id===q.budget),back=url('search',q);
        if(record&&location.protocol!=='file:'&&back!==location.pathname.split('/').pop()+location.search)history.pushState(null,'',back);
        const conditions=$('#selected-conditions');
        conditions.hidden=!selected;
        conditions.innerHTML=selected?
            `<strong>已选条件</strong><div>${selected}</div><a class="discover-text-link search-clear-all" href="search.html">清除全部</a>`:'';
        $('#match-count').textContent=matched.length;
        const note=$('#sort-note');
        note.hidden=q.sort!=='practicality'||!matched.length;
        note.textContent=hasScores?'按实用性评分从高到低排列，未评分的礼物排在最后。':'这些礼物还没有实用性评分，暂按默认顺序展示。';
        const cards=sorted.map(g=>{
            const score=scores[g.id];
            return renderGiftCard(g,{
                returnTo:back,
                budgetNote:partialBudget(g,b)?'部分款式符合预算':'',
                scoreNote:q.sort==='practicality'&&validScore(score)?'实用性 '+score.toFixed(1)+'/5':''
            });
        });
        results.innerHTML=cards.length?`<div class="grid discover-results">${cards.join('')}</div>`:emptyResults(all,q,t);
        updateFilterCounts(form,matched.length);
        if(animate&&results.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)results.animate([{opacity:.65,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'});
    }
    function apply(){render(formQuery(form,t),{record:true,animate:true});}
    form.onsubmit=e=>{
        e.preventDefault();
        apply();
        closeFilters();
        const section=$('.search-results-section');
        section.focus({preventScroll:true});
        section.scrollIntoView({block:'start'});
    };
    form.addEventListener('input',e=>{
        if(e.target.name==='q')updateFilterCounts(form,filterGifts(all,formQuery(form,t),t).length);
    });
    form.onchange=e=>{if(e.target.name==='sort'||e.target.matches('.discover-options input'))apply();};
    // 历史导航恢复筛选条件；结果更新不重新加载页面。
    window.addEventListener('popstate',()=>{
        const q=readQuery(params(),t);
        for(const input of form.querySelectorAll('.discover-options input')){
            const val=q[input.name];
            input.checked=Array.isArray(val)?val.includes(input.value):val===input.value;
        }
        form.elements.namedItem('q').value=q.q;
        form.elements.namedItem('sort').value=q.sort;
        const lookup=$('.tag-lookup',form);
        lookup.value='';
        lookup.dispatchEvent(new Event('input'));
        render(q);
    });
    window.addEventListener('pageshow',e=>{if(e.persisted)render(formQuery(form,t));});
    render(initial);
}
