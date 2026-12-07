import {budgetMatches} from './data.js';
import {esc} from './common.js';
import {url} from './routes.js';
export const budgetLabel=b=>b.max===null?'500元及以上':b.min===0?'50元以下':b.min+'–'+b.max+'元';
export const groups=[['recipient','收礼对象'],['occasion','适用场合'],['budget','预算区间'],['tags','兴趣标签'],['category','礼物分类']];
const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().trim();
export function readQuery(p,t){
    const allowed={recipient:t.recipient,occasion:t.occasion,tags:t.tags,budget:t.budgets.map(b=>b.id),category:t.categories.map(c=>c.code)};
    const q={q:(p.get('q')??'').trim(),sort:['price','practicality'].includes(p.get('sort'))?p.get('sort'):''};
    for(const k of ['recipient','occasion','tags'])q[k]=[...new Set(p.getAll(k).filter(v=>allowed[k].includes(v)))];
    for(const k of ['budget','category'])q[k]=allowed[k].includes(p.get(k))?p.get(k):'';
    return q;
}
export function filterGifts(gifts,q,t){
    const b=t.budgets.find(x=>x.id===q.budget),words=normalize(q.q).split(/\s+/).filter(Boolean);
    return gifts.filter(g=>{
        const hay=normalize([g.name,g.description,g.reason,...(g.tags??[]),g.custom==='是'?'可定制':''].filter(Boolean).join(' '));
        return words.every(w=>hay.includes(w))&&(!q.category||g.code===q.category)&&['recipient','occasion','tags'].every(k=>!q[k]?.length||q[k].some(v=>(g[k]??[]).includes(v)))&&(!b||budgetMatches(g,b.min,b.max));
    });
}
export const validScore=v=>typeof v==='number'&&Number.isFinite(v)&&v>=1&&v<=5;
export function sortGifts(gifts,sort,scores={}){
    const price=g=>typeof g.price_min==='number'&&Number.isFinite(g.price_min)?g.price_min:Infinity;
    return [...gifts].sort((a,b)=>sort==='price'?(price(a)-price(b)||0):sort==='practicality'?((validScore(scores[b.id])?scores[b.id]:-1)-(validScore(scores[a.id])?scores[a.id]:-1)):0);
}
export function partialBudget(g,b){return !!b&&budgetMatches(g,b.min,b.max)&&(g.price_min<b.min||(b.max!==null&&g.price_max>=b.max));}
export function relatedGifts(g,all){return all.filter(x=>x.id!==g.id).map(x=>({x,score:(x.code===g.code?3:0)+(x.tags??[]).filter(v=>(g.tags??[]).includes(v)).length})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,2).map(x=>x.x);}
export function filterPanel(t,q,{category=false,selectedMarkup=""}={}){
    const opts={recipient:t.recipient.map(v=>[v,v]),occasion:t.occasion.map(v=>[v,v]),tags:t.tags.map(v=>[v,v]),budget:t.budgets.map(v=>[v.id,budgetLabel(v)]),category:t.categories.map(v=>[v.code,v.name])};
    return '<aside class="discover-side" data-block="1.0-C02"><div class="discover-side-heading"><h2>筛选条件</h2><a href="'+(category?'search.html':'browse.html')+'" class="discover-clear">清除筛选</a></div>'+selectedMarkup+groups.filter(([k])=>category||k!=='category').map(([k,label])=>{
        const single=k==='budget'||k==='category',values=single?[q[k]]:q[k],active=values.filter(Boolean).length;
        return '<details class="discover-filter" '+(k==='recipient'||active?'open':'')+'><summary>'+esc(label)+'<span>'+(active?'已选 '+active:'')+'</span></summary><div class="discover-options">'+(single?'<label><input type="radio" name="'+k+'" value="" '+(!q[k]?'checked':'')+'>不限</label>':'')+opts[k].map(([v,l])=>'<label><input type="'+(single?'radio':'checkbox')+'" name="'+k+'" value="'+esc(v)+'" '+(values.includes(v)?'checked':'')+'>'+esc(l)+'</label>').join('')+'</div></details>';
    }).join('')+'<p class="discover-match" aria-live="polite"></p><button type="submit" class="btn btn-primary discover-apply">查看匹配礼物</button></aside>';
}
export function formQuery(form,t){return readQuery(new URLSearchParams(new FormData(form)),t);}
export function chips(t,q){
    const label=(k,v)=>k==='budget'?budgetLabel(t.budgets.find(b=>b.id===v)):k==='category'?t.categories.find(c=>c.code===v)?.name:v;
    const entries=[...(q.q?[['q',q.q]]:[]),...groups.flatMap(([k])=>(Array.isArray(q[k])?q[k]:[q[k]]).filter(Boolean).map(v=>[k,v]))];
    return entries.map(([k,v])=>{const next={...q,[k]:Array.isArray(q[k])?q[k].filter(x=>x!==v):''};return '<a class="discover-chip" href="'+esc(url('search',next))+'" aria-label="移除 '+esc(label(k,v))+'">'+esc(label(k,v))+' <span aria-hidden="true">×</span></a>';}).join('');
}
export function searchBox(q='',id='gift-query'){return '<div class="discover-search"><label class="discover-visually-hidden" for="'+id+'">搜索礼物</label><span aria-hidden="true" class="discover-search-icon">⌕</span><input class="input" id="'+id+'" name="q" value="'+esc(q)+'" placeholder="输入礼物名称、标签或关键词"><button class="btn btn-primary" type="submit">搜索</button></div>';}

export function updateFilterCounts(form,count){
    form.querySelectorAll('.discover-filter').forEach(d=>{
        const n=[...d.querySelectorAll('input:checked')].filter(x=>x.value!=='').length;
        d.querySelector('summary span').textContent=n?'已选 '+n:'';
    });
    const note=form.querySelector('.discover-match');
    if(note)note.textContent='当前匹配 '+count+' 件礼物';
}
