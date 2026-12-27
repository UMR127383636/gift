import {$,esc,showToast} from './common.js';
import {getGiftView} from './data.js';
import {getLists,createList,renameList,addToWishlist,wishlistMessage} from './wishlist.js?v=20261214-wishlist-v4';
import {url} from './routes.js';
import {dialog,setError,listTitle,thumb,priceLabel} from './interaction-ui.js';

export function editListDialog({list=null,onSave}={}){
    const d=dialog(list?'重命名清单':'新建收礼人清单','<form class="ix-stack" novalidate><div class="ix-field"><label>收礼人 *</label><input class="input" name="recipient" aria-label="收礼人" required value="'+esc(list?.recipient??'')+'"></div><div class="ix-field"><label>清单名称 *</label><input class="input" name="name" aria-label="清单名称" required value="'+esc(list?.name??'')+'"></div><p class="ix-sub">同一收礼人下的清单名称不能重复。</p><p class="ix-error" role="alert"></p><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>取消</button><button class="btn btn-primary" type="submit">保存清单</button></div></form>');
    const f=$('form',d),error=$('.ix-error',d),b=$('button[type="submit"]',f);
    f.onsubmit=async e=>{e.preventDefault();if(b.disabled)return;b.disabled=true;try{const v=new FormData(f),l=list?renameList(list.id,v.get('name'),v.get('recipient')):createList(v.get('recipient'),v.get('name'));d.close();await onSave?.(l);}catch(e){if(d.open)setError(error,e.message);else showToast(e.message);}finally{b.disabled=false;}};
    return d;
}
export async function openWishlistModal(id){
    const gift=await getGiftView(id);if(!gift){showToast('礼物不存在');return;}
    document.querySelector('#wishlist-modal')?.close();
    const d=dialog('加入候选','<div class="ix-gift-context">'+thumb(gift)+'<div><h3>'+esc(gift.name)+'</h3><p class="ix-sub">'+esc(priceLabel(gift))+'</p></div></div><p class="ix-sub">请选择收礼人清单；已收藏的礼物仍可加入其他收礼人的清单。</p><form class="ix-stack"><div class="ix-stack" id="ix-list-options"></div><button type="button" class="btn btn-secondary" id="ix-new-list">＋ 新建收礼人清单</button><p class="ix-sub">收藏数量不限，同一礼物只需保存一次；选择至少2件即可对比。</p><p class="ix-error" role="alert"></p><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>取消</button><button type="submit" class="btn btn-primary" id="ix-confirm">确认加入</button></div></form>');
    d.id='wishlist-modal';const f=$('form',d),confirm=$('#ix-confirm',d),error=$('.ix-error',d);let first=true;
    $('#ix-list-options',d).innerHTML=getLists().map(l=>{
        const duplicate=l.giftIds.includes(id),checked=!duplicate&&first;if(checked)first=false;
        return '<label class="ix-list-option"><input type="radio" name="list" value="'+esc(l.id)+'" '+(duplicate?'disabled':checked?'checked':'')+'><span><strong>'+esc(listTitle(l))+'</strong><br><span class="ix-sub">'+l.giftIds.length+' 件 · '+(duplicate?'已在清单中':'加入后 '+(l.giftIds.length+1)+' 件')+'</span></span></label>';
    }).join('')||'<p class="ix-sub">尚无清单，请先新建。</p>';
    confirm.disabled=!f.querySelector('input[name="list"]:checked');
    f.onchange=()=>{confirm.disabled=!f.querySelector('input[name="list"]:checked');setError(error,'');};
    async function join(listId){
        const r=await addToWishlist(listId,id);
        if(!r.ok){setError(error,wishlistMessage(r.code));return;}
        d.close();refreshWishlistButtons();
        const l=getLists().find(x=>x.id===listId);
        dialog('已加入候选清单','<div class="ix-gift-context">'+thumb(gift)+'<div><h3>'+esc(gift.name)+'</h3><p class="ix-sub">已保存至 '+esc(listTitle(l))+'</p></div></div><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>继续挑选</button><a class="btn btn-primary" href="'+esc(url('wishlist',{list:listId,added:id}))+'">查看清单</a></div>');
    }
    f.onsubmit=async e=>{e.preventDefault();const listId=new FormData(f).get('list');if(!listId||confirm.disabled)return;confirm.disabled=true;try{await join(listId);}catch(e){setError(error,e.message);}finally{confirm.disabled=false;}};
    $('#ix-new-list',d).onclick=()=>editListDialog({onSave:async l=>{await join(l.id);}});
}
export function refreshWishlistButtons(){
    let lists;try{lists=getLists();}catch(e){console.warn(e);return;}
    const ids=new Set(lists.flatMap(l=>l.giftIds));
    document.querySelectorAll('[data-add-gift]').forEach(b=>{
        if(!b.dataset.originalLabel)b.dataset.originalLabel=b.textContent.trim();
        const saved=ids.has(b.dataset.addGift),label=saved?'已加入候选':b.dataset.originalLabel;
        if(b.textContent.trim()!==label)b.textContent=label;
        b.classList.toggle('is-saved-gift',saved);
        b.title=saved?'已收藏；点击可加入其他清单':'加入候选清单';
        b.setAttribute('aria-label',saved?'已加入候选，可加入其他清单':b.dataset.originalLabel);
    });
}
export function bindWishlistButtons(){
    document.addEventListener('click',e=>{const b=e.target.closest('[data-add-gift]');if(b&&!b.disabled){b.disabled=true;b.setAttribute('aria-busy','true');openWishlistModal(b.dataset.addGift).catch(e=>showToast(e.message)).finally(()=>{b.disabled=false;b.removeAttribute('aria-busy');});}});
    const root=document.querySelector('#page-content');
    if(root&&'MutationObserver' in window)new MutationObserver(refreshWishlistButtons).observe(root,{childList:true,subtree:true});
    window.addEventListener('pageshow',refreshWishlistButtons);window.addEventListener('storage',refreshWishlistButtons);
    refreshWishlistButtons();
}
