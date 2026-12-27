import {$,esc,renderGiftCard} from '../common.js?v=20261214-search-v8';
import {getGiftView,getGifts,getTaxonomy} from '../data.js';
import {getFeedbackSummary,getFeedbacks} from '../feedback.js';
import {params,url,safeReturn} from '../routes.js';
import {relatedGifts} from '../discovery.js?v=20261214-search-v8';
import {priceLabel,giftTags,formatDate} from '../interaction-ui.js';
function priceDetails(g) {
    const note = g.price_note || '';
    let lines = [];
    if (g.id === 'G050') lines = ['示例款 129 元'];
    else if (note.includes('；')) lines = note.split('；');
    else if (note.includes('（')) lines = [note.slice(note.indexOf('（') + 1).replace(/）$/, '')];
    return lines.map(line => '<span class="detail-price-option">' + esc(line) + '</span>').join('');
}

export async function init(){
    const p=params(),g=await getGiftView(p.get('id')),root=$('#page-content'),back=safeReturn(p.get('from'),'browse.html');
    if(!g){root.innerHTML='<section class="discover-panel discover-empty"><h1>未找到礼物</h1><a class="btn btn-primary" href="browse.html">返回挑礼物</a></section>';return;}
    const [all,t]=await Promise.all([getGifts(),getTaxonomy()]),related=relatedGifts(g,all),s=getFeedbackSummary(g.id),backName=({'search.html':'搜索与筛选结果','wishlist.html':'候选清单','compare.html':'候选对比','index.html':'首页','inspiration.html':'投稿灵感','browse.html':'挑礼物'})[back.split('?')[0]]??'挑礼物',backLabel=backName==='搜索与筛选结果'?'返回搜索结果':'返回'+backName;
    const tagLink=(field,value,label=value)=>'<a class="tag detail-filter-link" href="'+esc(url('search',{[field]:value}))+'">'+esc(label)+'</a>';
    const tags=giftTags(g).map(x=>t.tags.includes(x)?tagLink('tags',x):'<span class="tag">'+esc(x)+'</span>').join('');
    const facetLinks=(field,values)=>values?.length?values.map(x=>t[field].includes(x)?tagLink(field,x):'<span class="tag">'+esc(x)+'</span>').join(''):'暂无';
    const category=t.categories.find(x=>x.code===g.code);
    const categoryLink=category?'<a class="detail-category-link" href="'+esc(url('search',{category:g.code}))+'">'+esc(category.parent+' / '+category.name)+'</a>':esc(g.path);
    const rows=getFeedbacks(g.id).slice().reverse(),labels=[['实用性','practicality'],['心意表达','thoughtfulness'],['性价比','value']];
    const feedbackLink=mode=>esc(url('feedback',{id:g.id,from:back,mode}));
    const feedbackMarkup='<section class="discover-panel detail-feedback" data-block="1.1-C04"><div class="detail-feedback-heading"><h2>收礼反馈</h2><span>'+rows.length+' 条反馈</span></div><div class="discover-rating-summary">'+labels.map(([label,key])=>'<div><span>'+label+'</span><strong>'+(s?s[key].toFixed(1)+' / 5':'暂无评分')+'</strong></div>').join('')+'</div><div class="detail-feedback-list">'+(rows.length?rows.slice(0,2).map(r=>'<article class="detail-feedback-record"><div class="detail-feedback-meta"><strong>收礼体验</strong><time>'+esc(formatDate(r.createdAt))+'</time></div><p class="detail-feedback-scores">'+labels.map(([label,key])=>label+' '+esc(r.scores[key])+'/5').join(' · ')+'</p><p class="detail-feedback-text">'+esc(r.text||'未填写体验描述')+'</p></article>').join(''):'<p class="detail-feedback-empty">暂无收礼体验分享。</p>')+'</div><div class="detail-feedback-links">'+(rows.length>2?'<a href="'+feedbackLink('view')+'">查看全部反馈 →</a>':'')+'<a href="'+feedbackLink('write')+'">分享体验 →</a></div></section>';
    root.innerHTML='<nav class="discover-crumb" aria-label="当前位置"><a href="index.html">首页</a> / '+(backName==='首页'?'礼物推荐':'<a href="'+esc(back)+'">'+esc(backName)+'</a>')+' / <span aria-current="page">礼物详情</span></nav><a class="discover-text-link discover-back" href="'+esc(back)+'">← '+backLabel+'</a><div class="discover-detail"><div class="discover-main"><section data-block="1.1-C01" class="discover-product"><div class="discover-product-image">'+(g.imagePath?'<img src="'+esc(g.imagePath)+'" alt="'+esc(g.name)+'" decoding="async">':'<span>暂无图片</span>')+'</div><div><p class="discover-kicker">'+categoryLink+'</p><h1>'+esc(g.name)+'</h1><p>'+esc(g.description)+'</p></div></section>'+feedbackMarkup+'</div><div class="discover-main"><section class="discover-panel discover-detail-info" data-block="1.1-C02"><p class="discover-kicker">GIFT DETAILS</p><h2>'+esc(g.name)+'</h2><p class="discover-detail-price">'+esc(priceLabel(g))+'</p>'+priceDetails(g)+'<p class="detail-price-hint">价格仅供参考</p><dl><dt>适合对象</dt><dd class="tags">'+facetLinks('recipient',g.recipient)+'</dd><dt>适用场合</dt><dd class="tags">'+facetLinks('occasion',g.occasion)+'</dd><dt>兴趣与属性</dt><dd class="tags">'+tags+'</dd></dl></section><section class="discover-panel discover-detail-info" data-block="1.1-C03"><h2>推荐理由与避雷提醒</h2><h3>推荐理由</h3><p>'+esc(g.reason||'暂无已确认的推荐理由。')+'</p><h3>避雷提醒</h3><p>'+esc(g.caution||'暂无已确认的注意事项。')+'</p></section><section class="discover-panel discover-action" data-block="1.1-C05"><div><h2>加入候选清单</h2><p>按收礼人收藏，数量不限；选择至少2件即可对比。</p></div><button class="btn btn-primary" data-add-gift="'+esc(g.id)+'">＋ 加入候选清单</button></section><section class="discover-panel discover-detail-related" data-block="1.1-C06"><div class="discover-section-head"><div><p class="discover-kicker">YOU MAY ALSO LIKE</p><h2>相关推荐</h2></div></div><div class="grid discover-related">'+related.map(x=>renderGiftCard(x,{returnTo:back})).join('')+'</div></section></div></div>';
}
