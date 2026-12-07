import {$,esc} from './common.js';
import {getTaxonomy} from './data.js';
export const facets=[['recipient','收礼对象'],['occasion','适用场合'],['tags','兴趣爱好'],['attributes','通用属性']];
const attributes=['实用','定制','便携','创意','纪念','氛围感'];
export async function getPostFacets(){const t=await getTaxonomy();return {recipient:t.recipient,occasion:t.occasion,tags:t.tags.filter(x=>!attributes.includes(x)),attributes};}
export function tagPicker(key,label,options){return '<div class="ix-field"><span class="ix-label">'+esc(label)+'</span><details class="ix-select" data-picker="'+esc(key)+'"><summary>选择标签</summary><div class="ix-options">'+options.map(x=>'<label><input type="checkbox" name="'+esc(key)+'" value="'+esc(x)+'">'+esc(x)+'</label>').join('')+'</div></details><div class="ix-picker-preview" aria-live="polite"></div></div>';}
export function selectedTags(root){return Object.fromEntries(facets.map(([k])=>[k,[...root.querySelectorAll('input[name="'+k+'"]:checked')].map(x=>x.value)]));}
export function updatePicker(el){const values=[...el.querySelectorAll('input:checked')].map(x=>x.value);el.querySelector('summary').textContent=values.length?'已选 '+values.length+' 项':'选择标签';el.parentElement.querySelector('.ix-picker-preview').innerHTML=values.map(x=>'<span>'+esc(x)+'</span>').join('');}
export function tagsHtml(values){return '<div class="ix-tags">'+[...new Set(values.filter(Boolean))].map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>';}
export function listTitle(list){
    if(!list)return '';
    const name=list.name.trim(),recipient=list.recipient.trim();
    return name.startsWith(recipient+' · ')||name.startsWith(recipient+'·')||name===recipient?name:recipient+' · '+name;
}
export function giftTags(g){return [...(g.tags??[]),...(g.custom==='是'?['可定制']:g.custom==='部分款式'?['部分款式可定制']:[])];}
export function priceLabel(g){return g.id==='G050'?'参考价129元（示例款式）；区间 '+(g.price_note??'10–250元'):(g.price_note??'暂无参考价格');}
export function thumb(g){const p=g?.imagePath;return '<div class="ix-thumb">'+(typeof p==='string'&&/^assets\/images\/[\w.-]+$/.test(p)?'<img src="'+esc(p)+'" alt="'+esc(g.name)+'" loading="lazy" decoding="async">':'<span>暂无图片</span>')+'</div>';}
export function breadcrumb(items){return '<nav class="ix-crumb" aria-label="当前位置"><a href="index.html">首页</a>'+items.map(([name,href])=>'<span aria-hidden="true">/</span>'+(href?'<a href="'+esc(href)+'">'+esc(name)+'</a>':'<span aria-current="page">'+esc(name)+'</span>')).join('')+'</nav>';}
export function emptyState(title,desc,href,label){return '<div class="ix-empty"><span class="ix-empty-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H8a3 3 0 1 1 3-3zM12 8h4a3 3 0 1 0-3-3z"/></svg></span><h3>'+esc(title)+'</h3><p class="ix-sub">'+esc(desc)+'</p>'+(href?'<a class="btn btn-primary" href="'+esc(href)+'">'+esc(label)+'</a>':'')+'</div>';}
export function dialog(title,body){
    if(!document.querySelector('link[data-interaction-style]')){const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('../css/interaction.css',import.meta.url).href;link.dataset.interactionStyle='1';document.head.append(link);}
    const d=document.createElement('dialog');d.className='ix-dialog';d.setAttribute('aria-label',title);
    d.innerHTML='<div class="ix-stack"><div class="ix-dialog-heading"><h2>'+esc(title)+'</h2><button type="button" class="ix-dialog-close" data-close aria-label="关闭弹窗">×</button></div>'+body+'</div>';document.body.append(d);
    d.addEventListener('close',()=>d.remove(),{once:true});d.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>d.close());d.showModal();return d;
}
export function setError(el,message){el.textContent=message??'';const field=el.closest('.ix-field');const input=field?.querySelector('input,textarea');if(input){input.setAttribute('aria-invalid',String(Boolean(message)));if(el.id)input.setAttribute('aria-describedby',el.id);}}
export function formatDate(iso){const d=new Date(iso);return Number.isNaN(d.valueOf())?'':d.toLocaleDateString('zh-CN');}
