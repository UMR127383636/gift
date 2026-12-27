import {$,esc} from '../common.js';
import {getGifts,getTaxonomy} from '../data.js';
import {url,params} from '../routes.js';
import {readQuery,filterPanel,formQuery,searchBox,filterGifts,updateFilterCounts} from '../discovery.js?v=20261214-search-v8';
export async function init(){
    const [g,t]=await Promise.all([getGifts(),getTaxonomy()]),q=readQuery(params(),t),root=$('#page-content');
    const parents=['实物礼物','数字权益','体验服务'];
    root.innerHTML='<div class="discover-page-heading"><p class="discover-kicker">DISCOVER BY CATEGORY</p><h1>挑礼物</h1><p>按对象、场合、预算与兴趣，逐步缩小选择范围。</p></div><form id="discovery-form" class="discover-layout">'+filterPanel(t,q)+'<div class="discover-main"><section data-block="1.0-C03" class="discover-panel"><h2>关键词搜索</h2>'+searchBox(q.q)+'</section><section data-block="1.0-C01" class="discover-panel"><div class="discover-section-head"><h2>分类浏览</h2><a class="discover-text-link" href="search.html">查看全部 '+g.length+' 件 →</a></div>'+parents.map((parent,i)=>'<section class="discover-category-group"><h3><span>0'+(i+1)+'</span> '+parent+'</h3><div class="discover-category-grid">'+t.categories.filter(c=>c.parent===parent).map(c=>{const items=g.filter(x=>x.code===c.code),cover=items.find(x=>x.imagePath);return '<button class="discover-category" type="button" data-category="'+esc(c.code)+'"><div class="discover-category-image">'+(cover?'<img src="'+esc(cover.imagePath)+'" alt="" loading="lazy" decoding="async">':'')+'</div><div><strong>'+esc(c.name)+'</strong><span>'+items.length+' 件礼物</span></div><span aria-hidden="true">↗</span></button>';}).join('')+'</div></section>').join('')+'</section></div></form>';
    const form=$('#discovery-form');
    const preview=()=>updateFilterCounts(form,filterGifts(g,formQuery(form,t),t).length);
    form.addEventListener('change',preview);form.addEventListener('input',e=>{if(e.target.name==='q')preview();});preview();
    form.onsubmit=e=>{e.preventDefault();location.href=url('search',formQuery(form,t));};
    form.onclick=e=>{const b=e.target.closest('[data-category]');if(b)location.href=url('search',{...formQuery(form,t),category:b.dataset.category});};
}
