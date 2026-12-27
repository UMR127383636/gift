const load = typeof __GIFT_DATA__ !== 'undefined' ? name => Promise.resolve(__GIFT_DATA__[name]) : name => fetch(new URL('../data/'+name+'.json',import.meta.url),{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('数据加载失败：'+name);return r.json();});
let cache;function all(){return cache??=Promise.all([load('gifts'),load('taxonomy'),load('gift-extra')]).catch(e=>{cache=undefined;throw e;});}
// 统一合并礼物补充信息，供所有页面使用。
export async function getGifts(){const [g,,x]=await all();return structuredClone(g.map(item=>({...item,imagePath:x[item.id]?.imagePath??null,reason:x[item.id]?.reason??null,caution:x[item.id]?.caution??null})));}
export async function getTaxonomy(){const [,t]=await all();return structuredClone(t);}
export async function getGiftById(id){return (await getGifts()).find(g=>g.id===id)??null;}
export async function getGiftExtra(id){const [,,x]=await all();return structuredClone(x[id]??{});}
export async function getGiftView(id){return getGiftById(id);}
export function budgetMatches(g,min,max=null){return typeof g.price_min==='number'&&typeof g.price_max==='number'&&g.price_max>=min&&(max===null||g.price_min<max);}