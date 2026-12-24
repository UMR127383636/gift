
import {url} from './routes.js';
export const $=(s,base=document)=>base.querySelector(s);
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function showToast(message){document.querySelector('.toast')?.remove();const el=document.createElement('div');el.className='toast';el.role='status';el.textContent=message;document.body.append(el);setTimeout(()=>el.remove(),2600);}
const navItems=[["home","首页","<svg class=\"nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"/><path d=\"M9 21v-7h6v7\"/></svg>"],["browse","挑礼物","<svg class=\"nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/><path d=\"M5 12v9h14v-9M12 8v13\"/><path d=\"M12 8H8a3 3 0 1 1 3-3zM12 8h4a3 3 0 1 0-3-3z\"/></svg>"],["inspiration","投稿灵感","<svg class=\"nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0l-1 1H9z\"/></svg>"],["wishlist","候选清单","<svg class=\"nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z\"/><path d=\"M9 9h6M9 12h6\"/></svg>"]];
export function initShell(){
    const {page,nav}=document.body.dataset;
    const from=new URLSearchParams(location.search).get('from')?.split('?')[0];
    const active=['detail','feedback'].includes(page)&&['wishlist.html','compare.html'].includes(from)?'wishlist':nav;
    const header=$('#site-header');header.className='site-header';
    header.innerHTML='<div class="container header-inner"><a class="brand" href="index.html" aria-label="礼想集首页"><span class="brand-mark" aria-hidden="true"><svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8H8a3 3 0 1 1 3-3zM12 8h4a3 3 0 1 0-3-3z"/></svg></span><span class="brand-word">礼想集</span></a><nav class="nav" aria-label="全站导航">'+navItems.map(([p,t,icon])=>'<a href="'+url(p)+'" '+(p===active?'class="active" aria-current="'+(p===page?'page':'location')+'"':'')+'>'+icon+'<span>'+t+'</span></a>').join('')+'</nav></div>';
    const footer=$('#site-footer');footer.className='site-footer';
    footer.innerHTML='<div class="container footer-inner"><span><strong>礼想集</strong> · 发现灵感，分享送礼想法 · © 2026 礼想集</span><a href="#top">返回顶部</a></div>';
}
export function renderGiftCard(g,{returnTo,budgetNote='',scoreNote=''}={}){
    const href=esc(url('detail',{id:g.id,from:returnTo}));
    const pic=typeof g.imagePath==='string'&&/^assets\/images\/[\w.-]+$/.test(g.imagePath)
        ?`<img loading="lazy" decoding="async" src="${esc(g.imagePath)}" alt="${esc(g.name)}">`
        :'<span>暂无图片</span>';
    const price=g.id==='G050'?'参考价129元（示例款式）；区间 '+(g.price_note??'10–250元'):(g.price_note??'暂无参考价格');
    return `<article class="gift-card">
      <a class="gift-image" href="${href}" aria-label="查看${esc(g.name)}">${pic}</a>
      <div class="gift-body">
        <h3><a href="${href}">${esc(g.name)}</a></h3>
        <div class="price">${esc(price)}
          ${budgetNote?`<small class="budget-note">${esc(budgetNote)}</small>`:''}
          ${scoreNote?`<small class="score-note">${esc(scoreNote)}</small>`:''}
        </div>
        <div class="tags">${(g.tags??[]).slice(0,4).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
        <p>${esc(g.reason||g.description)}</p>
        <button type="button" aria-label="加入候选：${esc(g.name)}" class="btn btn-primary" data-add-gift="${esc(g.id)}"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4-7 4Z"/><path d="M9 10h6m-3-3v6"/></svg>加入候选</button>
      </div>
    </article>`;
}
