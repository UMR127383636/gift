// 热度同时考虑获赞与发布时间。
export function hotScore(post,now=Date.now()){const age=Math.max(0,(now-Date.parse(post.createdAt))/86400000);return (1+post.likedBy.length)/(1+(Number.isFinite(age)?age:0));}
export function filterPosts(posts,filters,sort='hot',now=Date.now()){return posts.filter(p=>Object.entries(filters).every(([k,v])=>!v.length||v.some(x=>(p[k]??[]).includes(x)))).sort((a,b)=>(sort==='hot'?hotScore(b,now)-hotScore(a,now):0)||b.createdAt.localeCompare(a.createdAt)||a.id.localeCompare(b.id));}
