const load=name=>fetch(new URL('../data/'+name+'.json',import.meta.url)).then(r=>{if(!r.ok)throw new Error('数据加载失败：'+name);return r.json();});
let cache;function all(){return cache??=Promise.all([load('gifts'),load('taxonomy'),load('gift-extra')]).catch(e=>{cache=undefined;throw e;});}
export async function getGifts(){const [g]=await all();return structuredClone(g);}
export async function getTaxonomy(){const [,t]=await all();return structuredClone(t);}
export async function getGiftById(id){return (await getGifts()).find(g=>g.id===id)??null;}
export async function getGiftExtra(id){const [,,x]=await all();return structuredClone(x[id]??{});}
export async function getGiftView(id){const g=await getGiftById(id);if(!g)return null;const x=await getGiftExtra(id);return {...g,imagePath:x.imagePath??null,reason:x.reason??null,caution:x.caution??null};}
export function budgetMatches(g,min,max=null){return typeof g.price_min==='number'&&typeof g.price_max==='number'&&g.price_max>=min&&(max===null||g.price_min<max);}