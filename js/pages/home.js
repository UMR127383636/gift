import {$,esc,renderGiftCard} from '../common.js';
import {getGifts,getTaxonomy} from '../data.js';
import {url} from '../routes.js';
import {searchBox,budgetLabel} from '../discovery.js?v=20261214-search-v8';
import {getRecentIds,clearRecent} from '../recent.js';
const quickDecor={"recipient":["<svg class=\"quick-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6M21 20v-2a6 6 0 0 0-4-5.6\"/></svg>","为谁挑选"],"occasion":["<svg class=\"quick-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 3v4M17 3v4M3 10h18M8 15h2M14 15h2\"/></svg>","为什么时刻"],"tags":["<svg class=\"quick-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 2 14.6 9.4 22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z\"/></svg>","从喜好出发"]};
function quickRow([key,label,values],t,index){
    const [icon,description]=quickDecor[key];
    return '<section class="quick-row quick-'+key+'"><div class="quick-heading"><span class="quick-symbol">'+icon+'</span><div><span class="quick-index">0'+(index+1)+' / '+description+'</span><h3>'+esc(label)+'</h3></div></div><div class="discover-quick-tags">'+values.filter(x=>t[key].includes(x)).map(v=>'<a href="'+esc(url('search',{[key]:v}))+'"><span>'+esc(v)+'</span><span class="quick-arrow" aria-hidden="true">↗</span></a>').join('')+'</div></section>';
}
export async function init(){
    const [g,t]=await Promise.all([getGifts(),getTaxonomy()]);
    const quick=[['recipient','按送礼对象',['朋友','同学','恋人/伴侣','家人/亲戚','老师/长辈','同事','室友']],['occasion','按送礼场合',['生日','纪念日','节日','毕业','乔迁','感谢']],['tags','按 TA 的兴趣',['摄影','咖啡','阅读','音乐','运动','旅行','手作','宠物','美食体验','手游','护肤','数码']]];
    const recent=getRecentIds().map(id=>g.find(x=>x.id===id)).filter(Boolean);
    const featured=['G050','G054','G056','G052'].map(id=>g.find(x=>x.id===id)).filter(Boolean);
    const photos=['G003','G028','G048'].map(id=>g.find(x=>x.id===id)).filter(x=>x?.imagePath);
    $('#page-content').innerHTML=`
      <section class="gift-cover" data-block="0.0-C03">
        <div class="cover-copy">
          <p class="cover-label">礼想集 &nbsp; / &nbsp; 送礼灵感指南</p>
          <h1>为 TA 挑一份<br><em>刚刚好的礼物</em></h1>
          <p>从对方的喜好出发，按场合和预算慢慢挑。</p>
          <form action="search.html">${searchBox()}</form>
          <div class="cover-links">
            <a href="browse.html">开始挑礼物 <span aria-hidden="true">→</span></a>
            <a href="inspiration.html">逛逛灵感 <span aria-hidden="true">→</span></a>
            <a href="wishlist.html">候选清单 <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="keepsakes" aria-hidden="true">
          ${photos.map(x=>`<div><img src="${esc(x.imagePath)}" alt="" decoding="async"></div>`).join('')}
          <svg viewBox="0 0 500 340" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
            <path d="M23 78Q4 54 1 57M42 63L36 33M63 55L70 39M458 120q42-9 38 12t-29 6q-10-17 23-15"/>
            <path d="M273 67C190 9 204 100 273 67C339 9 350 95 273 67Q252 86 251 104M273 67Q282 93 307 100" stroke-width="5"/>
            <path d="M78 289C34 234 8 304 92 326C130 244 78 257 78 289Z"/>
          </svg>
        </div>
      </section>
      <section class="discover-section" data-block="0.0-C01">
        <div class="discover-section-head"><h2>快捷筛选</h2><p>选一个条件，查看匹配的礼物</p></div>
        <div class="discover-quick">${quick.map((row,i)=>quickRow(row,t,i)).join('')}</div>
        <div class="home-budget">
          <h3>按预算挑选</h3>
          <div class="home-budget-options">
            ${t.budgets.map(budget => `
              <a href="${esc(url('search', {budget: budget.id}))}">
                ${esc(budgetLabel(budget))}
              </a>
            `).join('')}
          </div>
        </div>
      </section>
      <section class="section discover-section" data-block="0.0-C02">
        <div class="discover-section-head"><h2>小众灵感推荐</h2><a class="discover-text-link" href="browse.html">浏览全部分类 →</a></div>
        <div class="grid">${featured.map(x=>renderGiftCard(x,{returnTo:'index.html'})).join('')}</div>
        ${recent.length?'<div class="recent-gifts" id="recent-gifts"><div class="discover-section-head"><h2>最近浏览</h2><button type="button" class="btn-text" id="clear-recent">清除记录</button></div><div class="grid">'+recent.map(x=>renderGiftCard(x,{returnTo:'index.html'})).join('')+'</div></div>':''}
      </section>`;
    $('#clear-recent')?.addEventListener('click',()=>{if(clearRecent())$('#recent-gifts')?.remove();});
}
