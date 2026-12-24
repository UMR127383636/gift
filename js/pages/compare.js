import {$,esc} from '../common.js';
import {getList,canCompare} from '../wishlist.js';
import {getGiftView} from '../data.js';
import {params,url} from '../routes.js';
import {breadcrumb,emptyState,thumb,giftTags,priceLabel,listTitle} from '../interaction-ui.js';
export async function init(){
    const p=params(),id=p.get('list'),l=getList(id),root=$('#page-content'),back=url('wishlist',{list:id,pending:p.get('pending')});
    root.className='ix-page';const heading=breadcrumb([['候选清单','wishlist.html'],...(l?[[listTitle(l),back]]:[]),['候选对比']]);
    if(!canCompare(id)){root.innerHTML=heading+'<section class="ix-panel">'+emptyState('请选择2–4件礼物','返回清单调整勾选，候选记录会保留。',back,'返回候选清单')+'</section>';return;}
    const gifts=await Promise.all(l.giftIds.filter(x=>l.selectedIds.includes(x)).map(getGiftView));
    if(gifts.some(g=>!g)){root.innerHTML=heading+'<section class="ix-panel">'+emptyState('有礼物记录缺失','请返回清单检查记录。',back,'返回候选清单')+'</section>';return;}
    const rows=[['参考价格',g=>priceLabel(g)],['适用对象',g=>g.recipient?.join('、')],['适用场合',g=>g.occasion?.join('、')],['兴趣与属性',g=>giftTags(g).join(' / ')],['推荐理由',g=>g.reason],['避雷提醒',g=>g.caution]];
    root.innerHTML=heading+'<div><div class="ix-kicker">Compare</div><h1 class="ix-title">候选对比</h1><p class="ix-sub">'+esc(listTitle(l))+' · 正在比较 '+gifts.length+' 件礼物</p></div><section class="ix-panel ix-stack"><div class="ix-heading"><h2 class="ix-section-title">并排比较</h2><p class="ix-sub" id="compare-scroll-hint" hidden>向右滚动可查看全部礼物 →</p></div><div class="table-wrap ix-table-scroll" tabindex="0" role="region" aria-label="礼物对比表，可横向滚动"><table class="ix-table" style="--ix-count:'+gifts.length+'"><colgroup><col class="ix-project-col">'+gifts.map(()=>'<col>').join('')+'</colgroup><thead><tr class="ix-compare-photos"><th class="ix-project-head" scope="col" rowspan="3">对比项目</th>'+gifts.map(g=>'<td>'+thumb(g)+'</td>').join('')+'</tr><tr class="ix-compare-names">'+gifts.map(g=>'<th scope="col"><a href="'+esc(url('detail',{id:g.id,from:url('compare',{list:id,pending:p.get('pending')})}))+'">'+esc(g.name)+'</a></th>').join('')+'</tr><tr class="ix-compare-prices">'+gifts.map(g=>'<td>'+esc(priceLabel(g))+'</td>').join('')+'</tr></thead><tbody>'+rows.map(([name,get])=>'<tr><th scope="row">'+name+'</th>'+gifts.map(g=>'<td'+(!get(g)?' class="ix-missing"':'')+'>'+esc(get(g)||'暂无已确认内容')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section><section class="ix-panel ix-heading"><a class="btn btn-secondary" href="'+esc(back)+'">返回候选清单</a><p class="ix-sub">想更换对比礼物？返回清单调整勾选，候选记录会保留。</p></section>';
    const wrap=root.querySelector('.ix-table-scroll'),hint=$('#compare-scroll-hint');
    const measure=()=>{hint.hidden=wrap.scrollWidth<=wrap.clientWidth+1;};
    measure();if('ResizeObserver' in window)new ResizeObserver(measure).observe(wrap);
}
