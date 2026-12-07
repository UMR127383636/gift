import {$,esc} from '../common.js';
import {getGiftView} from '../data.js';
import {getFeedbacks,getFeedbackSummary,submitFeedback,scoreKeys} from '../feedback.js';
import {params,url,safeReturn} from '../routes.js';
import {breadcrumb,priceLabel,formatDate,setError,thumb} from '../interaction-ui.js';
const labels=['实用性','心意表达','性价比'];
const ratingWords=['','很低','较低','一般','较高','很高'];
export async function init(){
    const p=params(),id=p.get('id'),g=await getGiftView(id),root=$('#page-content');root.className='ix-page';
    if(!g){root.innerHTML='<section class="ix-panel"><h2>未找到礼物</h2><a class="btn btn-secondary" href="browse.html">返回挑礼物</a></section>';return;}
    const back=url('detail',{id,from:safeReturn(p.get('from'))});
    function crumbs(success=false){return breadcrumb([['礼物详情',back],['收礼反馈与经验分享',success?url('feedback',{id,from:safeReturn(p.get('from'))}):null],...(success?[['发布成功']]:[])]);}
    function render(){
        const rows=getFeedbacks(id).slice().reverse(),s=getFeedbackSummary(id);
        root.innerHTML=crumbs()+'<div class="ix-heading"><div><div class="ix-kicker">Experience</div><h1 class="ix-title">收礼反馈与经验分享</h1></div><a class="btn btn-secondary" href="'+esc(back)+'">返回礼物详情</a></div><section class="ix-panel ix-gift-context">'+thumb(g)+'<div><p class="ix-kicker">当前礼物</p><h2 class="ix-section-title">'+esc(g.name)+'</h2><p class="ix-sub">'+esc(priceLabel(g))+'</p></div></section><div class="ix-feedback-layout"><section class="ix-panel ix-stack ix-feedback-summary-panel"><h2 class="ix-section-title">收礼体验</h2><p class="ix-sub">'+(s?'已有 '+s.count+' 条反馈':'暂无反馈，期待第一条真实分享。')+'</p><div>'+scoreKeys.map((k,i)=>'<div class="ix-rating-summary"><span>'+labels[i]+'</span><strong>'+esc(s?s[k].toFixed(1)+' / 5':'暂无评分')+'</strong>'+(s?'<div class="ix-rating-track" aria-hidden="true"><span style="width:'+Math.min(100,s[k]/5*100)+'%"></span></div>':'')+'</div>').join('')+'</div><div>'+(rows.length?rows.map(r=>'<article class="ix-feedback-item"><div class="ix-heading"><strong>我的反馈</strong><span class="ix-sub">'+esc(formatDate(r.createdAt))+'</span></div><div class="ix-record-scores">'+scoreKeys.map((k,i)=>'<span>'+labels[i]+' <strong>'+esc(r.scores[k])+'/5</strong></span>').join('')+'</div><p>'+esc(r.text||'未填写体验描述')+'</p></article>').join(''):'<div class="ix-empty"><span class="ix-empty-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 11.5a8 8 0 0 1-8 8H5l1.5-4A8 8 0 1 1 20 11.5z"/><path d="M9 11h6"/></svg></span><p>还没有人分享体验。<br>愿意的话，写下你的第一条反馈。</p></div>')+'</div></section><section class="ix-panel ix-stack ix-feedback-form-panel"><h2 class="ix-section-title">分享一次送礼或收礼体验</h2><form id="feedback-form" class="ix-stack" novalidate>'+scoreKeys.map((k,i)=>'<div class="ix-rating-row"><span class="ix-label" id="label-'+k+'">'+labels[i]+' *</span><div class="ix-ratings" role="radiogroup" aria-labelledby="label-'+k+'">'+[1,2,3,4,5].map(n=>'<label><input type="radio" name="'+k+'" value="'+n+'" aria-label="'+n+'分，'+ratingWords[n]+'"><span aria-hidden="true"><span class="ix-rating-star"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 2.5 2.9 6 6.7 1-4.8 4.7 1.1 6.6-5.9-3.1-5.9 3.1 1.1-6.6-4.8-4.7 6.7-1z"/></svg></span><span class="ix-rating-number">'+n+'</span></span></label>').join('')+'</div><span class="ix-rating-value" id="value-'+k+'" aria-live="polite">请选择评分</span></div><p class="ix-error" id="err-'+k+'" role="alert"></p>').join('')+'<div class="ix-field"><label for="experience">体验描述（选填，最多300字）</label><textarea id="experience" class="input" name="text" placeholder="可以写使用体验、适合的人，以及需要注意的地方。"></textarea><p class="ix-sub" id="char-count">0 / 300</p><p class="ix-error" id="err-text" role="alert"></p></div><label class="ix-checkbox"><input class="ix-check" type="checkbox" name="consent">我愿意公开以上反馈（不填写个人敏感信息）</label><p class="ix-error" id="err-consent" role="alert"></p><p class="ix-sub">请完成三项评分，并勾选公开确认后提交。静态演示中，反馈仅保存于当前浏览器。</p><p class="ix-error" id="err-submit" role="alert"></p><div class="ix-actions"><a class="btn btn-secondary" href="'+esc(back)+'">取消</a><button class="btn btn-primary" type="submit">发布反馈</button></div></form></section></div>';
        const f=$('#feedback-form'),area=$('#experience'),b=$('button[type="submit"]',f);
        // 保留原生单选；累计星形只改变显示。
        function paintRating(group,n){group.querySelectorAll('label').forEach((label,i)=>label.classList.toggle('ix-star-filled',i<n));}
        f.querySelectorAll('.ix-ratings').forEach(group=>{
            const selected=()=>Number(group.querySelector('input:checked')?.value??0);
            paintRating(group,selected());
            group.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const label=e.target.closest('label');if(label&&group.contains(label))paintRating(group,Number(label.querySelector('input').value));});
            group.addEventListener('pointerleave',()=>paintRating(group,selected()));
        });
        area.oninput=()=>{const n=[...area.value].length;$('#char-count').textContent=n+' / 300';$('#char-count').classList.toggle('over',n>300);setError($('#err-text'),n>300?'最多300字。':'');};
        f.onchange=e=>{const k=e.target.name;if(scoreKeys.includes(k)){paintRating(e.target.closest('.ix-ratings'),Number(e.target.value));setError($('#err-'+k),'');$('#value-'+k).textContent='已选 '+e.target.value+' / 5 分 · '+ratingWords[Number(e.target.value)];}else if(k==='consent')setError($('#err-'+k),'');};
        f.onsubmit=async e=>{
            e.preventDefault();if(b.disabled)return;const v=new FormData(f),scores=Object.fromEntries(scoreKeys.map(k=>[k,Number(v.get(k))]));let valid=true;
            scoreKeys.forEach((k,i)=>{const ok=Number.isInteger(scores[k])&&scores[k]>=1&&scores[k]<=5;setError($('#err-'+k),ok?'':'请选择'+labels[i]+'评分。');valid=valid&&ok;});
            const text=v.get('text'),consent=v.has('consent'),textOk=[...text].length<=300;setError($('#err-text'),textOk?'':'最多300字。');setError($('#err-consent'),consent?'':'请勾选公开确认。');if(!valid||!textOk||!consent){const first=scoreKeys.find(k=>!(scores[k]>=1&&scores[k]<=5&&Number.isInteger(scores[k])));if(first)f.querySelector('input[name="'+first+'"]').focus();else if(!textOk)area.focus();else f.querySelector('input[name="consent"]').focus();return;}
            b.disabled=true;b.textContent='正在发布…';setError($('#err-submit'),'');try{success(await submitFeedback({giftId:id,scores,text,publicConsent:consent}));}catch(e){setError($('#err-submit'),e.message);}finally{b.disabled=false;b.textContent='发布反馈';}
        };
    }
    function success(row){
        root.innerHTML=crumbs(true)+'<section class="ix-panel ix-stack ix-success"><span class="ix-success-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12 4 4L19 6"/></svg></span><h1 class="ix-title" tabindex="-1">反馈已发布</h1><p>感谢你分享“'+esc(g.name)+'”的收礼体验。这条反馈已关联当前礼物，可以返回查看。</p><div class="ix-status"><div><strong>已提交</strong><p>'+scoreKeys.map((k,i)=>labels[i]+' '+row.scores[k]+' / 5').join(' · ')+'</p><p style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(row.text||'未填写体验描述')+'</p></div></div><div class="ix-actions"><button class="btn btn-secondary" id="back-feedback">返回反馈页</button><a class="btn btn-primary" href="'+esc(back)+'">返回礼物详情</a></div></section>';
        $('#back-feedback').onclick=()=>{render();window.scrollTo(0,0);};window.scrollTo(0,0);root.querySelector('h1')?.focus({preventScroll:true});
    }
    render();
}
