import {$,esc,renderGiftCard} from '../common.js';
import {getGifts,getTaxonomy} from '../data.js';
import {url} from '../routes.js';
import {searchBox} from '../discovery.js';
export async function init(){
    const [g,t]=await Promise.all([getGifts(),getTaxonomy()]);
    const quick=[['recipient','按送礼对象',['朋友','同学','恋人/伴侣','家人/亲戚','老师/长辈','同事','室友']],['occasion','按送礼场合',['生日','纪念日','节日','毕业','乔迁','感谢']],['tags','按 TA 的兴趣',['摄影','咖啡','阅读','音乐','运动','旅行','手作','宠物','美食体验','手游','护肤','数码']]];
    const featured=['G050','G054','G056','G052'].map(id=>g.find(x=>x.id===id)).filter(Boolean);
    $('#page-content').innerHTML='<section class="discover-home-hero" data-block="0.0-C03"><div class="discover-hero-copy"><p class="discover-kicker">THE ART OF GIVING · 礼想集</p><h1>把心意，<br><em>挑对。</em></h1><p>告诉我们送礼对象、场合、预算和 TA 的兴趣，礼想集帮你筛选灵感、暂存候选、并排比较。</p><form action="search.html">'+searchBox()+'</form></div><div class="discover-hero-art" aria-hidden="true"><div class="discover-art-circle"></div>'+featured.slice(0,3).map((x,i)=>'<div class="discover-art-image art-'+i+'"><img src="'+esc(x.imagePath)+'" alt=""></div>').join('')+'<span>THOUGHTFULLY<br>CHOSEN</span></div></section><section class="discover-section" data-block="0.0-C01"><div class="discover-section-head"><div><p class="discover-kicker">FIND YOUR DIRECTION</p><h2>快捷筛选</h2></div><p>从一个条件开始，发现合适的礼物。</p></div><div class="discover-quick">'+quick.map(([k,label,values])=>'<section><h3>'+label+'</h3><div class="discover-quick-tags">'+values.filter(x=>t[k].includes(x)).map(v=>'<a href="'+esc(url('search',{[k]:v}))+'">'+esc(v)+'</a>').join('')+'</div></section>').join('')+'</div></section><section class="section discover-section" data-block="0.0-C02"><div class="discover-section-head"><div><p class="discover-kicker">CURATED INSPIRATION</p><h2>小众灵感推荐</h2></div><a class="discover-text-link" href="browse.html">全部小众礼物 →</a></div><div class="grid">'+featured.map(x=>renderGiftCard(x,{returnTo:'index.html'})).join('')+'</div></section>';
}
