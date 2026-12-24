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
    const from=url('compare',{list:id,pending:p.get('pending')});
    const rows=[
        ['适用对象',g=>g.recipient],['适用场合',g=>g.occasion],['兴趣与属性',giftTags],
        ['推荐理由',g=>g.reason],['避雷提醒',g=>g.caution]
    ];
    // 逐项比较多值标签，保留原顺序，不将共有标签标为差异。
    function row([name,get]){
        const values=gifts.map(get);
        const cells=values.map(value=>{
            if(!value?.length)return '<td class="ix-missing">暂无已确认内容</td>';
            if(!Array.isArray(value))return `<td>${esc(value)}</td>`;
            const labels=value.map(tag=>{
                const shared=values.every(tags=>tags?.includes(tag));
                return shared?`<span>${esc(tag)}</span>`:`<mark>${esc(tag)}</mark>`;
            });
            return `<td><div class="compare-labels">${labels.join('')}</div></td>`;
        });
        return `<tr><th scope="row">${name}</th>${cells.join('')}</tr>`;
    }
    root.innerHTML=heading+`
      <div class="ix-heading">
        <div><h1 class="ix-title">候选对比</h1><p class="ix-sub">${esc(listTitle(l))} · ${gifts.length} 件礼物</p></div>
        <a class="btn btn-secondary" href="${esc(back)}">返回候选清单</a>
      </div>
      <section class="ix-stack">
        <div class="ix-heading">
          <p class="compare-key">粉色标出各款礼物之间有差异的标签</p>
          <p class="ix-sub" id="compare-scroll-hint" hidden>左右滑动可查看其他礼物</p>
        </div>
        <div class="table-wrap ix-table-scroll" tabindex="0" role="region" aria-label="礼物对比表，可横向滚动">
          <table class="ix-table" style="--ix-count:${gifts.length}">
            <colgroup><col class="ix-project-col">${gifts.map(()=>'<col>').join('')}</colgroup>
            <thead>
              <tr class="ix-compare-photos">
                <th class="ix-project-head" scope="col">对比项目</th>
                ${gifts.map(g=>`<th scope="col"><a aria-label="${esc(g.name)}" href="${esc(url('detail',{id:g.id,from}))}">${thumb(g)}${esc(g.name)}</a></th>`).join('')}
              </tr>
            </thead>
            <tbody>
              <tr class="ix-compare-prices"><th scope="row">参考价格</th>${gifts.map(g=>`<td>${esc(priceLabel(g))}</td>`).join('')}</tr>
              ${rows.map(row).join('')}
            </tbody>
          </table>
        </div>
      </section>
      <div><a class="btn btn-secondary" href="${esc(back)}">返回清单调整勾选</a></div>`;
    const wrap=root.querySelector('.ix-table-scroll'),hint=$('#compare-scroll-hint');
    const measure=()=>{hint.hidden=wrap.scrollWidth<=wrap.clientWidth+1;};
    measure();if('ResizeObserver' in window)new ResizeObserver(measure).observe(wrap);
}
