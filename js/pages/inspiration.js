import {$,esc,showToast} from '../common.js';
import {getPosts,toggleLike,getLocalUser} from '../posts.js';
import {params,url} from '../routes.js';
import {facets,getPostFacets,tagPicker,selectedTags,updatePicker,tagsHtml,formatDate,breadcrumb,emptyState} from '../interaction-ui.js';
import {filterPosts} from '../post-query.js';
export async function init(){
    const p=params(),root=$('#page-content'),vocab=await getPostFacets();let mine=p.get('tab')==='mine',sort='hot',limit=4;
    root.className='ix-page';
    root.innerHTML=breadcrumb([['投稿灵感']])+'<div class="ix-layout"><aside class="ix-side"><div><h2 class="ix-section-title">投稿与浏览</h2><p class="ix-sub">选择查看内容</p></div><nav class="ix-nav" aria-label="投稿局部导航"><a class="ix-nav-item" href="submit.html">我要投稿 <span>↗</span></a><button class="ix-nav-item" id="public-tab">浏览大家的投稿</button><button class="ix-nav-item" id="mine-tab">我的投稿</button></nav><hr class="ix-divider"><h2 class="ix-section-title">标签筛选</h2><form id="post-filters" class="ix-stack">'+facets.map(([k,label])=>tagPicker(k,label,vocab[k])).join('')+'<button type="reset" class="btn btn-secondary">清除筛选</button></form></aside><div class="ix-stack"><section class="ix-hero"><div class="ix-kicker">Share an idea</div><h1 class="ix-title">分享你的礼物灵感</h1><p>推荐一件值得分享的礼物，让其他人获得送礼灵感。</p><a class="btn btn-primary" href="submit.html">我要投稿｜填写投稿表单</a></section>'+(p.get('posted')==='1'?'<div class="ix-status" role="status">投稿成功，感谢分享。可在“我的投稿”查看记录。</div>':'')+'<section class="ix-panel ix-stack"><div class="ix-heading"><div><h2 id="wall-title" class="ix-section-title"></h2><p id="wall-count" class="ix-sub" aria-live="polite"></p></div><div class="ix-sort" aria-label="投稿排序"><button data-sort="hot">热度</button><button data-sort="latest">最新</button></div></div><p class="ix-sub">投稿与点赞保存在当前浏览器。</p><div class="ix-post-grid" id="post-list"></div><div class="ix-actions"><button class="btn btn-secondary" id="more-posts" hidden>查看更多</button></div></section></div></div>';
    const f=$('#post-filters'),list=$('#post-list'),more=$('#more-posts'),uid=getLocalUser();
    function update(){
        const posts=filterPosts(getPosts({mine}),selectedTags(f),sort);$('#wall-title').textContent=mine?'我的投稿':'大家的投稿';$('#wall-count').textContent=posts.length+' 条灵感';
        for(const [sel,on] of [['#public-tab',!mine],['#mine-tab',mine]]){const b=$(sel);b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);}
        root.querySelectorAll('[data-sort]').forEach(b=>{const on=b.dataset.sort===sort;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
        list.innerHTML=posts.length?posts.slice(0,limit).map(post=>{
            const pic=/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(post.imageData??'')?'<img src="'+esc(post.imageData)+'" alt="'+esc(post.name)+'" loading="lazy" decoding="async">':'<span>暂无图片</span>';
            const liked=post.likedBy.includes(uid),reason=post.reason??'';
            return '<article class="ix-post"><div class="ix-post-photo">'+pic+'</div><div class="ix-post-body"><h3>'+esc(post.name)+'</h3><strong class="ix-sub">'+esc(post.price||'未填写参考价格')+'</strong>'+tagsHtml([...(post.recipient??[]),...(post.occasion??[]),...(post.tags??[]),...(post.attributes??[])])+'<p>'+esc(reason.length>150?reason.slice(0,150)+'…':reason)+'</p>'+(reason.length>150?'<details><summary class="ix-sub">查看完整推荐理由</summary><p>'+esc(reason)+'</p></details>':'')+'</div><div class="ix-post-foot"><span>'+esc(post.author)+' · '+esc(formatDate(post.createdAt))+'</span><button class="btn btn-secondary ix-like" data-like="'+esc(post.id)+'" aria-pressed="'+liked+'">'+(liked?'♥ 已点赞':'♡ 点赞')+' '+post.likedBy.length+'</button></div></article>';
        }).join(''):'<div class="ix-full">'+emptyState(mine?'还没有符合条件的个人投稿':'暂无符合条件的投稿','试试清除标签，或分享一件值得推荐的礼物。','submit.html','我要投稿')+'</div>';more.hidden=posts.length<=limit;
    }
    function switchTab(value){mine=value;limit=4;history.replaceState(null,'',url('inspiration',{tab:mine?'mine':null}));update();}
    $('#public-tab').onclick=()=>switchTab(false);$('#mine-tab').onclick=()=>switchTab(true);
    f.onchange=e=>{const d=e.target.closest('[data-picker]');if(d)updatePicker(d);limit=4;update();};
    f.onreset=()=>{queueMicrotask(()=>{f.querySelectorAll('[data-picker]').forEach(updatePicker);limit=4;update();});};
    root.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{sort=b.dataset.sort;limit=4;update();});
    more.onclick=()=>{limit+=4;update();};list.onclick=e=>{const b=e.target.closest('[data-like]');if(b)try{toggleLike(b.dataset.like);update();}catch(e){showToast(e.message);}};
    if(p.has('posted'))history.replaceState(null,'',url('inspiration',{tab:mine?'mine':null}));update();
}
