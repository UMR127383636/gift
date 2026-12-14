import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {keywordMatches,searchSuggestions,vocabulary} from '../js/search-terms.js';
import {filterGifts} from '../js/discovery.js';
const gifts=JSON.parse(await readFile(new URL('../data/gifts.json',import.meta.url),'utf8'));
const t=JSON.parse(await readFile(new URL('../data/taxonomy.json',import.meta.url),'utf8'));
test('正式词表变体导入及按字段匹配',()=>{
 assert.equal(vocabulary.length,190);assert.equal(vocabulary.reduce((n,r)=>n+r.variants.length,0),294);
 const g={name:'定制照片书',recipient:['朋友'],occasion:['生日'],tags:['摄影'],code:'P03'};
 assert.equal(keywordMatches(g,'相片书 好友 拍照'),true);
 assert.equal(keywordMatches(g,'相片书 冬天'),false);
 assert.equal(keywordMatches(g,'照片书'),true);assert.equal(keywordMatches(g,'生日礼物'),true);
 assert.equal(keywordMatches({name:'绘画体验',tags:[]},'相片书'),false);
});
test('原数据检索及预算/分面组合',()=>{
 assert.ok(filterGifts(gifts,{q:'好友',recipient:['朋友']},t).length>0);
 assert.ok(filterGifts(gifts,{q:'相片书'},t).some(g=>g.name.includes('照片书')));
 assert.equal(filterGifts(gifts,{q:'完全不存在的词abc999'},t).length,0);
 assert.ok(filterGifts(gifts,{q:'拍照',budget:'100'},t).every(g=>g.price_min<200&&g.price_max>=100));
 assert.ok(searchSuggestions('照片',gifts,t).some(x=>x.value.includes('照片')));
});
