import {$,esc,renderGiftCard} from '../common.js';
import {getGifts,getTaxonomy} from '../data.js';
import {url} from '../routes.js';
import {searchBox,budgetLabel} from '../discovery.js';
const icons={
    recipient:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0m0-15a3.5 3.5 0 0 1 0 7m2 2a6 6 0 0 1 4 6"/>',
    occasion:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 2 5-4"/>',
    tags:'<path d="M12 21C7 17 2 14 2 8.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 3.5C22 14 17 17 12 21Z"/>',
    budget:'<rect x="2" y="5" width="20" height="15" rx="3"/><path d="M4 5 17 2v3m5 5h-6a2.5 2.5 0 0 0 0 5h6m-5-2.5h.1"/>'
};
function quickRow(key,label,items){
    return `<section class="quick-row quick-${key}">
      <h3><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>${esc(label)}</h3>
      <div class="quick-links">${items.map(([value,text])=>
          `<a href="${esc(url('search',{[key]:value}))}">${esc(text)}</a>`).join('')}</div>
    </section>`;
}
export async function init(){
    const [g,t]=await Promise.all([getGifts(),getTaxonomy()]);
    const quick=[['recipient','按送礼对象',['朋友','同学','恋人/伴侣','家人/亲戚','老师/长辈','同事','室友']],['occasion','按送礼场合',['生日','纪念日','节日','毕业','乔迁','感谢']],['tags','按兴趣标签',['摄影','咖啡','阅读','音乐','运动','旅行','手作','宠物','美食体验','手游','护肤','数码']]];
    const featured=['G050','G054','G056','G052'].map(id=>g.find(x=>x.id===id)).filter(Boolean);
    $('#page-content').innerHTML=`
      <section class="gift-cover" data-block="0.0-C03">
        <div class="cover-copy">
          <h1>为 TA 挑一份<br><em>刚刚好的礼物</em></h1>
          <p>从对方的喜好出发，按场合和预算慢慢挑。</p>
          <form role="search" action="search.html">${searchBox()}</form>
          <div class="cover-links">
            <span>试试搜</span>
            ${['生日','毕业','咖啡','摄影'].map(q=>`<a href="${esc(url('search',{q}))}">${esc(q)}</a>`).join('')}
          </div>
        </div>
      </section>
      <section class="discover-section" data-block="0.0-C01">
        <div class="discover-section-head"><h2>快捷筛选</h2>
          <a class="more-link" href="browse.html"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M3 7h5m5 0h8M3 17h9m5 0h4"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/></svg>组合筛选</a>
        </div>
        <div class="quick-facets">
          ${quick.map(([key,label,values])=>quickRow(key,label,values.filter(x=>t[key].includes(x)).map(v=>[v,v]))).join('')}
          ${quickRow('budget','按预算挑选',t.budgets.map(b=>[b.id,budgetLabel(b)]))}
        </div>
      </section>
      <section class="section discover-section" data-block="0.0-C02">
        <div class="discover-section-head"><h2>小众灵感推荐</h2><a class="more-link" href="browse.html">浏览全部分类</a></div>
        <div class="grid">${featured.map(x=>renderGiftCard(x,{returnTo:'index.html'})).join('')}</div>
      </section>`;
}
