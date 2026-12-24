import {$,esc} from '../common.js';
import {getGifts,getTaxonomy} from '../data.js';
import {url,params} from '../routes.js';
import {readQuery,filterPanel,formQuery,searchBox,filterGifts,updateFilterCounts,bindFilters} from '../discovery.js';

export async function init(){
    const [gifts,t]=await Promise.all([getGifts(),getTaxonomy()]);
    const q=readQuery(params(),t);
    const parents=['实物礼物','数字权益','体验服务'];
    const group=parent=>`
      <section class="discover-category-group">
        <h3>${esc(parent)}</h3>
        <div class="discover-category-grid">
          ${t.categories.filter(c=>c.parent===parent).map(c=>`
            <button class="discover-category" type="button" data-category="${esc(c.code)}">
              <div class="discover-category-image"><img alt="" loading="lazy"></div>
              <div><strong>${esc(c.name)}</strong><span data-count></span></div>
              <span aria-hidden="true">→</span>
            </button>`).join('')}
        </div>
      </section>`;
    $('#page-content').innerHTML=`
      <div class="discover-page-heading">
        <nav class="discover-crumb" aria-label="当前位置"><a href="index.html">首页</a> / <span aria-current="page">挑礼物</span></nav>
        <h1>挑礼物</h1>
      </div>
      <form id="discovery-form" class="discover-layout">
        <section class="discover-panel browse-query" data-block="1.0-C03">${searchBox(q.q)}</section>
        ${filterPanel(t,q)}
        <div class="discover-main">
          <section class="discover-panel" data-block="1.0-C01">
            <div class="discover-section-head">
              <h2>分类浏览</h2><a class="discover-text-link" id="browse-matches"></a>
            </div>
            <p id="browse-empty" hidden>没有匹配的礼物。试试减少条件，或<a class="discover-text-link" href="browse.html">清除筛选</a>。</p>
            ${parents.map(group).join('')}
          </section>
        </div>
      </form>`;
    const form=$('#discovery-form');
    bindFilters(form);
    function preview(){
        const query=formQuery(form,t);
        const matched=filterGifts(gifts,query,t);
        updateFilterCounts(form,matched.length);
        const link=$('#browse-matches');
        link.href=url('search',query);
        link.textContent=matched.length?'查看匹配的 '+matched.length+' 件 →':'查看调整建议 →';
        $('#browse-empty').hidden=matched.length>0;
        for(const card of form.querySelectorAll('[data-category]')){
            const inCategory=g=>g.code===card.dataset.category;
            const items=matched.filter(inCategory);
            const image=$('img',card);
            const cover=items.find(g=>g.imagePath)??gifts.find(g=>inCategory(g)&&g.imagePath);
            image.hidden=!cover;
            if(cover && image.getAttribute('src')!==cover.imagePath)image.src=cover.imagePath;
            $('[data-count]',card).textContent=items.length?items.length+' 件礼物':'暂无匹配';
            card.disabled=!items.length;
        }
    }
    form.addEventListener('change',preview);
    form.addEventListener('input',e=>{if(e.target.name==='q')preview();});
    form.onsubmit=e=>{e.preventDefault();location.href=url('search',formQuery(form,t));};
    form.onclick=e=>{
        const card=e.target.closest('[data-category]');
        if(card&&!card.disabled)location.href=url('search',{...formQuery(form,t),category:card.dataset.category});
    };
    preview();
}
