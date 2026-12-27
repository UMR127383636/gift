// 热度同时考虑获赞与发布时间。
export function hotScore(post,now=Date.now()){const age=Math.max(0,(now-Date.parse(post.createdAt))/86400000);return (1+post.likedBy.length)/(1+(Number.isFinite(age)?age:0));}
export function filterPosts(posts,filters,sort='hot',now=Date.now()){return posts.filter(p=>Object.entries(filters).every(([k,v])=>!v.length||v.some(x=>(p[k]??[]).includes(x)))).sort((a,b)=>(sort==='hot'?hotScore(b,now)-hotScore(a,now):0)||b.createdAt.localeCompare(a.createdAt)||a.id.localeCompare(b.id));}

// 灵感浏览：将现有四类标签合并为单选主题，不改变原始投稿数据。
const topicKeys=['recipient','occasion','tags','attributes'];
export const MAIN_TOPICS=Object.freeze(['生日','节日','实用','创意','纪念','手作']);
export function postTopics(post){return [...new Set(topicKeys.flatMap(k=>Array.isArray(post[k])?post[k]:[]).filter(x=>typeof x==='string'&&x.trim()))];}
const topicPriority=['生日','创意','实用','纪念','手作','摄影','节日','定制','居家生活','健身'];
export function popularTopics(posts){
    const counts=new Map();for(const p of posts)for(const topic of postTopics(p))counts.set(topic,(counts.get(topic)??0)+1);
    const rank=t=>{const i=topicPriority.indexOf(t);return i<0?topicPriority.length:i;};
    return [...counts].sort((a,b)=>rank(a[0])-rank(b[0])||b[1]-a[1]||a[0].localeCompare(b[0],'zh-CN')).map(([topic,count])=>({topic,count}));
}
export function filterTopicPosts(posts,topic='',sort='hot',now=Date.now()){
    return filterPosts(topic?posts.filter(p=>postTopics(p).includes(topic)):posts,{},sort,now);
}
// 仅在礼物名称唯一匹配时提供详情链接；不将未收录投稿猜测为其他礼物。
const canonicalName=s=>String(s??'').normalize('NFKC').replace(/\s+/g,'').toLowerCase();
export function linkedGift(post,gifts){
    const key=canonicalName(post?.name);if(!key)return null;
    const matches=gifts.filter(g=>canonicalName(g.name)===key);
    return matches.length===1?matches[0]:null;
}
