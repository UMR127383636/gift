import {$,esc,renderGiftCard} from '../common.js';
import {getGiftView,getGifts} from '../data.js';
import {getFeedbackSummary} from '../feedback.js';
import {params,url,safeReturn} from '../routes.js';
import {relatedGifts} from '../discovery.js';
import {priceLabel,giftTags} from '../interaction-ui.js';
export async function init(){
    const p=params(),g=await getGiftView(p.get('id')),root=$('#page-content'),back=safeReturn(p.get('from'),'browse.html');
    if(!g){root.innerHTML='<section class="discover-panel discover-empty"><h1>未找到礼物</h1><a class="btn btn-primary" href="browse.html">返回挑礼物</a></section>';return;}
    const all=await getGifts(),related=relatedGifts(g,all);
    let s;
    try{s=getFeedbackSummary(g.id);}catch(error){console.warn('本地反馈不可用',error);}
    const origin=back.split('?')[0];
    const backLabel={
        'search.html':'返回搜索结果','wishlist.html':'返回候选清单',
        'compare.html':'返回候选对比','index.html':'返回首页'
    }[origin]??'返回挑礼物';
    const crumb=(href,text)=>' / <a href="'+esc(href)+'">'+esc(text)+'</a>';
    let trail=crumb('browse.html','挑礼物');
    if(origin==='search.html')trail+=crumb(back,'搜索结果');
    if(origin==='wishlist.html')trail=crumb(back,'候选清单');
    if(origin==='compare.html'){
        const source=new URLSearchParams(back.split('?')[1]);
        trail=crumb(url('wishlist',{list:source.get('list'),pending:source.get('pending')}),'候选清单')+crumb(back,'候选对比');
    }
    document.title=g.name+' | 礼想集';
    const category=url('search',{category:g.code});
    const tags=giftTags(g).map(x=>g.tags?.includes(x)?'<a class="tag" href="'+esc(url('search',{tags:x}))+'">'+esc(x)+'</a>':'<span class="tag">'+esc(x)+'</span>').join('');
    root.innerHTML='<nav class="discover-crumb" aria-label="当前位置"><a href="index.html">首页</a>'+trail+' / <span aria-current="page">'+esc(g.name)+'</span></nav><a class="discover-text-link discover-back" href="'+esc(back)+'">← '+backLabel+'</a><div class="discover-detail"><div class="discover-main"><section data-block="1.1-C01" class="discover-product"><div class="discover-product-image">'+(g.imagePath?'<img src="'+esc(g.imagePath)+'" alt="'+esc(g.name)+'">':'<span>暂无图片</span>')+'</div><div><a class="discover-text-link category-link" href="'+esc(category)+'">'+esc(g.path)+' →</a><h1>'+esc(g.name)+'</h1><p>'+esc(g.description)+'</p></div></section><section class="discover-panel discover-action" data-block="1.1-C04"><div><h2>想知道实际收礼体验？</h2><p>'+(s?'已有 '+s.count+' 条反馈 · 实用性 '+s.practicality.toFixed(1)+'/5':'暂无评分，欢迎分享你的体验。')+'</p></div><a class="btn btn-secondary" href="'+esc(url('feedback',{id:g.id,from:back}))+'">查看反馈 / 分享体验</a></section></div><div class="discover-main"><section class="discover-panel discover-detail-info" data-block="1.1-C02"><p class="discover-kicker">GIFT DETAILS</p><h2>礼物信息</h2><p class="discover-detail-price">'+esc(priceLabel(g))+'</p><dl><dt>适合对象</dt><dd>'+esc(g.recipient?.join('、')||'暂无')+'</dd><dt>适用场合</dt><dd>'+esc(g.occasion?.join('、')||'暂无')+'</dd><dt>兴趣与属性</dt><dd class="tags">'+tags+'</dd></dl></section><section class="discover-panel discover-detail-info" data-block="1.1-C03"><h2>推荐理由与避雷提醒</h2><h3>推荐理由</h3><p>'+esc(g.reason||'暂无已确认的推荐理由。')+'</p><h3>避雷提醒</h3><p>'+esc(g.caution||'暂无已确认的注意事项。')+'</p></section><section class="discover-panel discover-action" data-block="1.1-C05"><div><h2>加入候选清单</h2><p>按收礼人保存，每单最多4件。</p></div><button class="btn btn-primary" data-add-gift="'+esc(g.id)+'">＋ 加入候选清单</button></section><section class="discover-panel discover-detail-related" data-block="1.1-C06"><div class="discover-section-head"><div><p class="discover-kicker">YOU MAY ALSO LIKE</p><h2>相关推荐</h2></div></div><div class="grid discover-related">'+related.map(x=>renderGiftCard(x,{returnTo:back})).join('')+'</div></section></div></div>';
}
