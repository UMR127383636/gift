import {$,esc,showToast} from '../common.js';
import {getLists,getList,removeGift,restoreGift,setSelected,canCompare,addToWishlist,wishlistMessage} from '../wishlist.js?v=20261214-wishlist-v4';
import {editListDialog,openWishlistModal} from '../wishlist-modal.js?v=20261214-flow-v5';
import {getGiftView} from '../data.js';
import {params,url} from '../routes.js';
import {breadcrumb,emptyState,thumb,giftTags,tagsHtml,priceLabel,listTitle} from '../interaction-ui.js';
export async function init(){
    const p=params(),root=$('#page-content');
    let id=getList(p.get('list'))?.id??getLists()[0]?.id??null,pending=p.get('pending'),undo=null,notice=p.get('added')?'已加入候选清单。':'',busy=false,query=p.get('q')??'',order=['price-asc','price-desc','name'].includes(p.get('order'))?p.get('order'):'';
    if(pending&&!await getGiftView(pending)){pending=null;notice='未找到待加入礼物。';}
    function currentUrl(){return url('wishlist',{list:id,pending,q:query,order});}
    function sync(){history.replaceState(null,'',currentUrl());}
    function applyView(){
        const rows=$('#wishlist-rows');if(!rows)return;
        const words=query.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean);
        const items=[...rows.querySelectorAll('[data-gift-row]')];
        items.sort((a,b)=>{
            const ap=a.dataset.price===''?Infinity:Number(a.dataset.price),bp=b.dataset.price===''?Infinity:Number(b.dataset.price);
            if(order==='price-asc'||order==='price-desc'){if(ap===Infinity||bp===Infinity)return ap===bp?Number(a.dataset.index)-Number(b.dataset.index):ap===Infinity?1:-1;return (order==='price-asc'?ap-bp:bp-ap)||Number(a.dataset.index)-Number(b.dataset.index);}
            if(order==='name')return a.dataset.name.localeCompare(b.dataset.name,'zh-CN')||Number(a.dataset.index)-Number(b.dataset.index);
            return Number(a.dataset.index)-Number(b.dataset.index);
        });
        let visible=0;
        for(const row of items){row.hidden=!words.every(w=>row.dataset.search.includes(w));if(!row.hidden)visible++;rows.append(row);
            row.querySelectorAll('a[data-detail-link]').forEach(a=>a.href=url('detail',{id:row.dataset.giftRow,from:currentUrl()}));row.querySelectorAll('a[data-feedback-link]').forEach(a=>a.href=url('feedback',{id:row.dataset.giftRow,from:currentUrl(),mode:'write'}));}
        $('#wishlist-visible').textContent=visible+' / '+items.length+' 件';
        $('#wishlist-no-match').hidden=visible!==0||items.length===0;
    }
    function compareHint(n){return n>=2?'可开始对比，或继续选择更多礼物。':n===1?'请再选择1件礼物，即可开始对比。':'至少勾选2件礼物即可对比，数量不限。';}
    async function render(){
        const lists=getLists(),l=getList(id),gs=l?await Promise.all(l.giftIds.map(getGiftView)):[],count=l?.giftIds.length??0,n=l?.selectedIds.length??0,duplicate=l?.giftIds.includes(pending),pg=pending?await getGiftView(pending):null;
        root.className='ix-page';
        root.innerHTML=breadcrumb([['候选清单',l?'wishlist.html':null],...(l?[[listTitle(l)]]:[])])+'<div><div class="ix-kicker">Wishlist</div><h1 class="ix-title">候选清单</h1><p class="ix-sub">按收礼人整理礼物，再挑选最合适的心意。</p></div><div class="ix-layout"><aside class="ix-side"><h2 class="ix-section-title">清单分组</h2><div class="ix-nav">'+lists.map(x=>'<button class="ix-nav-item '+(x.id===id?'active':'')+'" data-list="'+esc(x.id)+'" aria-pressed="'+(x.id===id)+'"><span><strong>'+esc(listTitle(x))+'</strong></span><span>'+x.giftIds.length+' 件</span></button>').join('')+'</div><button class="btn btn-secondary" id="new-list">＋ 新建收礼人清单</button><p class="ix-sub">为不同收礼人分别整理礼物，收藏及对比数量不限，至少选择2件即可对比。初次使用提供两份预置清单，可自由调整。</p></aside><div class="ix-stack">'+
        (l?'<section class="ix-panel ix-heading ix-collection-heading"><div class="ix-stack"><h2 class="ix-section-title">'+esc(listTitle(l))+'</h2><p class="ix-sub">已收藏 '+count+' 件</p></div><button class="btn btn-secondary" id="rename-list">重命名</button></section>':'<section class="ix-panel"><h2 class="ix-section-title">我的清单</h2><p class="ix-sub">先创建一份收礼人清单。</p></section>')+
        '<section class="ix-panel ix-stack ix-collection-items"><div class="ix-heading"><h2 class="ix-section-title">候选礼物</h2><div class="ix-wishlist-selection"><span class="ix-sub">'+count+' 件</span>'+(count?'<button type="button" class="btn btn-secondary" id="select-all">全选当前结果</button><button type="button" class="btn btn-text" id="select-none">取消全选</button>':'')+'</div></div>'+
        (gs.length?'<div class="ix-wishlist-tools"><label>清单内搜索<input class="input" id="wishlist-query" placeholder="礼物名称、标签或关键词" value="'+esc(query)+'"></label><label>排序<select class="input" id="wishlist-order">'+[['','收藏顺序'],['price-asc','价格下限从低到高'],['price-desc','价格下限从高到低'],['name','按名称']].map(([k,t])=>'<option value="'+k+'" '+(order===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label><p class="ix-sub" id="wishlist-visible" aria-live="polite"></p></div><p class="ix-sub" id="wishlist-no-match" hidden>没有匹配的收藏，请调整关键词。</p><div id="wishlist-rows" class="ix-stack">'+gs.map((g,i)=>{const gid=l.giftIds[i],detail=esc(url('detail',{id:gid,from:currentUrl()})),search=[g?.name,g?.description,...(g?giftTags(g):[])].join(' ').normalize('NFKC').toLowerCase();return '<div class="ix-gift-row" data-gift-row="'+esc(gid)+'" data-index="'+i+'" data-price="'+esc(Number.isFinite(g?.price_min)?g.price_min:'')+'" data-name="'+esc(g?.name??gid)+'" data-search="'+esc(search)+'"><input class="ix-check ix-collection-check" type="checkbox" data-select="'+esc(gid)+'" aria-label="选择'+esc(g?.name??gid)+'" '+(l.selectedIds.includes(gid)?'checked':'')+'>'+(g?'<a class="ix-wishlist-thumb-link" data-detail-link href="'+detail+'" aria-label="查看'+esc(g.name)+'详情">'+thumb(g)+'</a>':thumb(g))+'<div class="ix-gift-main"><a data-detail-link href="'+detail+'">'+esc(g?.name??'礼物记录缺失')+'</a>'+tagsHtml(g?giftTags(g):[])+'</div><div class="ix-gift-end"><strong class="ix-row-price">'+esc(g?priceLabel(g):'暂无参考价格')+'</strong><div class="ix-wishlist-row-actions">'+(g?'<a class="btn btn-secondary ix-view-detail" data-detail-link href="'+detail+'">查看详情</a><a class="btn-text ix-share-experience" data-feedback-link href="'+esc(url('feedback',{id:gid,from:currentUrl(),mode:'write'}))+'">分享体验</a>':'')+'<button type="button" class="btn-text" data-remove="'+esc(gid)+'">移除</button></div></div></div>';}).join('')+'</div><div class="ix-heading"><a class="btn btn-secondary" href="browse.html">＋ 继续挑礼物</a><p class="ix-sub">可随时移除或继续收藏，点击详情可查看和分享收礼体验。</p></div>':emptyState(l?'这份清单还没有礼物':'还没有候选清单',l?'先去挑选，再把喜欢的礼物加入这里。':'新建清单后即可保存礼物。',l?'browse.html':null,'去挑礼物'))+
        (notice?'<div class="ix-status" role="status"><span>'+esc(notice)+'</span>'+(undo?'<button class="btn btn-secondary" id="undo-remove">撤销</button>':'')+'</div>':'')+
        (pg?'<div class="ix-status"><div><strong>'+esc(duplicate?'该礼物已在当前清单中':'待加入：'+pg.name)+'</strong><p class="ix-sub">'+esc(duplicate?'请选择其他清单，或取消本次添加。':'确认后将礼物加入当前清单。')+'</p></div><div class="ix-actions"><button class="btn btn-secondary" id="other-list">选择其他清单</button><button class="btn btn-primary" id="confirm-pending" '+(!l||duplicate?'disabled':'')+'>确认加入此清单</button><button class="btn-text" id="cancel-pending">取消</button></div></div>':'')+
        '</section><section class="ix-panel ix-heading ix-compare-action" id="compare-bar"><div aria-live="polite"><h2 class="ix-section-title">已选 '+n+' 件</h2><p class="ix-sub">'+compareHint(n)+'</p></div><button class="btn btn-primary" id="compare" '+(canCompare(id)?'':'disabled')+'>开始对比（'+n+'）</button></section></div></div>';
        applyView();
    }
    root.onclick=async e=>{
        const b=e.target.closest('button');if(!b||b.disabled||busy)return;
        busy=true;
        try{
            if(b.dataset.list){id=b.dataset.list;undo=null;notice='';query='';order='';sync();await render();}
            else if(b.id==='new-list'||b.id==='rename-list')editListDialog({list:b.id==='rename-list'?getList(id):null,onSave:async l=>{id=l.id;notice=(b.id==='new-list'?'已创建“':'已重命名为“')+listTitle(l)+'”。';undo=null;sync();await render();}});
            else if(b.id==='other-list')await openWishlistModal(pending);
            else if(b.id==='cancel-pending'){pending=null;sync();await render();}
            else if(b.dataset.remove){const l=getList(id),gid=b.dataset.remove,g=await getGiftView(gid);undo={listId:id,gid,index:l.giftIds.indexOf(gid),selected:l.selectedIds.includes(gid),name:g?.name??gid};removeGift(id,gid);notice='已移除“'+undo.name+'”。';await render();}
            else if(b.id==='undo-remove'&&undo){const r=await restoreGift(undo.listId,undo.gid,undo.index,undo.selected);if(r.ok){notice='已恢复“'+undo.name+'”。';undo=null;}else notice=wishlistMessage(r.code);await render();}
            else if(b.id==='confirm-pending'){const r=await addToWishlist(id,pending);if(r.ok){pending=null;undo=null;notice='已加入候选清单。';sync();}else notice=wishlistMessage(r.code);await render();}
            else if(b.id==='select-all'||b.id==='select-none'){setSelected(id,b.id==='select-all'?[...getList(id).selectedIds,...[...root.querySelectorAll('[data-gift-row]:not([hidden])')].map(x=>x.dataset.giftRow)]:[]);await render();}
            else if(b.id==='compare'&&canCompare(id))location.href=url('compare',{list:id,pending,q:query,order});
        }catch(e){showToast(e.message);}finally{busy=false;}
    };
    root.oninput=e=>{if(e.target.id==='wishlist-query'){query=e.target.value;sync();applyView();}};
    root.onchange=e=>{if(e.target.id==='wishlist-order'){order=e.target.value;sync();applyView();return;}if(!e.target.matches('[data-select]'))return;try{const l=setSelected(id,[...root.querySelectorAll('[data-select]:checked')].map(x=>x.dataset.select)),n=l.selectedIds.length,b=$('#compare');b.disabled=!canCompare(id);b.textContent='开始对比（'+n+'）';$('#compare-bar h2').textContent='已选 '+n+' 件';$('#compare-bar p').textContent=compareHint(n);}catch(e){showToast(e.message);}};
    sync();await render();
}
