// 仅在当前标签页恢复从礼物详情、反馈或对比返回的浏览位置。
const KEY='lixiangji:navigation:v1';
const browsePages=new Set(['index.html','browse.html','search.html','wishlist.html','compare.html','inspiration.html']);
const pathName=u=>u.pathname.split('/').pop()||'index.html';
const keyOf=u=>u.pathname+u.search;
function read(){try{const v=JSON.parse(sessionStorage.getItem(KEY)||'{}');return v&&typeof v==='object'?v:{};}catch{return {};}}
function save(){
    const u=new URL(location.href);if(!browsePages.has(pathName(u)))return;
    try{const state=read();state[keyOf(u)]={y:window.scrollY,x:document.querySelector('.ix-table-scroll')?.scrollLeft??0,at:Date.now()};
        sessionStorage.setItem(KEY,JSON.stringify(Object.fromEntries(Object.entries(state).sort((a,b)=>b[1].at-a[1].at).slice(0,30))));}catch{}
}
export function bindNavigationState(){
    document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target==='_blank')return;try{const u=new URL(a.href,location.href);if(u.origin===location.origin&&['detail.html','feedback.html','compare.html'].includes(pathName(u)))save();}catch{}},true);
    window.addEventListener('pagehide',save);
}
export function restoreNavigationState(){
    try{const u=new URL(location.href);if(!browsePages.has(pathName(u))||!document.referrer)return;
        const origin=new URL(document.referrer);if(origin.origin!==u.origin||!['detail.html','feedback.html','compare.html'].includes(pathName(origin)))return;
        const pos=read()[keyOf(u)];if(!pos||!Number.isFinite(pos.y))return;
        requestAnimationFrame(()=>{window.scrollTo({top:pos.y,behavior:'instant'});const table=document.querySelector('.ix-table-scroll');if(table&&Number.isFinite(pos.x))table.scrollLeft=pos.x;});
    }catch{}
}
