import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createList,renameList,getList,addToWishlist,removeGift,restoreGift,setSelected,canCompare} from '../js/wishlist.js';
import {submitFeedback,getFeedbacks,getFeedbackSummary} from '../js/feedback.js';
import {submitPost,getPosts,toggleLike} from '../js/posts.js';
import {filterPosts,hotScore,postTopics,popularTopics,filterTopicPosts,linkedGift,MAIN_TOPICS} from '../js/post-query.js';
const memory=new Map();
globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};
globalThis.fetch=async u=>({ok:true,json:async()=>JSON.parse(await readFile(u,'utf8'))});
test('收藏和对比不限4件、去重、撤销及勾选',async()=>{
    const l=createList('测试对象','生日');assert.throws(()=>createList('测试对象','生日'));assert.equal(renameList(l.id,'毕业').name,'毕业');
    const ids=Array.from({length:59},(_,i)=>'G'+String(i+1).padStart(3,'0'));
    for(const id of ids)assert.equal((await addToWishlist(l.id,id)).ok,true);
    assert.equal(getList(l.id).giftIds.length,59);assert.equal((await addToWishlist(l.id,'G001')).code,'DUPLICATE');assert.equal((await addToWishlist(l.id,'G999')).code,'UNKNOWN_GIFT');
    setSelected(l.id,['G001','G999']);assert.equal(canCompare(l.id),false);
    for(const n of [2,4,5,59]){setSelected(l.id,ids.slice(0,n));assert.equal(canCompare(l.id),true);assert.equal(getList(l.id).selectedIds.length,n);}
    removeGift(l.id,'G002');assert.equal(getList(l.id).selectedIds.length,58);
    assert.equal((await restoreGift(l.id,'G002',1,true)).ok,true);assert.deepEqual(getList(l.id).giftIds,ids);assert.equal(getList(l.id).selectedIds.length,59);
    setSelected(l.id,[]);assert.equal(canCompare(l.id),false);
});
test('评分校验、关联与汇总',async()=>{
    const scores={practicality:4,thoughtfulness:5,value:3};assert.equal(getFeedbackSummary('G050'),null);
    await assert.rejects(submitFeedback({giftId:'G050',scores,text:'字'.repeat(301),publicConsent:true}));await assert.rejects(submitFeedback({giftId:'G050',scores,publicConsent:false}));await assert.rejects(submitFeedback({giftId:'G050',scores:{...scores,value:0},publicConsent:true}));
    await submitFeedback({giftId:'G050',scores,text:'测试记录',publicConsent:true});assert.equal(getFeedbacks('G050').length,1);assert.equal(getFeedbacks('G001').length,0);assert.deepEqual(getFeedbackSummary('G050'),{count:1,...scores});
});
test('投稿、筛选、点赞与热度',()=>{
    assert.throws(()=>submitPost({name:' ',author:'测试',reason:'测试'}));const p=submitPost({name:'测试',author:'测试',reason:'测试',recipient:['朋友'],occasion:['生日'],tags:['摄影'],attributes:['定制']});assert.equal(getPosts({mine:true}).some(x=>x.id===p.id),true);
    assert.deepEqual(toggleLike(p.id),{liked:true,count:1});assert.deepEqual(toggleLike(p.id),{liked:false,count:0});assert.equal(filterPosts(getPosts(),{recipient:['朋友','同学'],tags:['摄影']}).length,1);assert.equal(filterPosts(getPosts(),{recipient:['朋友'],tags:['阅读']}).length,0);
    const now=Date.parse('2026-12-07T00:00:00Z');assert.ok(hotScore({likedBy:[],createdAt:'2026-12-07T00:00:00Z'},now)>hotScore({likedBy:['U'],createdAt:'2026-12-01T00:00:00Z'},now));
});

test('灵感主题合并、单标签筛选及唯一礼物关联',()=>{
    const a={id:'a',name:'陶艺DIY手作体验',recipient:['朋友'],occasion:['生日'],tags:['手作','生日'],attributes:[],likedBy:[],createdAt:'2026-12-14T00:00:00Z'};
    const b={id:'b',name:'新礼物',recipient:['同学'],occasion:['生日'],tags:['摄影'],attributes:[],likedBy:[],createdAt:'2026-12-13T00:00:00Z'};
    assert.deepEqual(postTopics(a),['朋友','生日','手作']);assert.equal(popularTopics([a,b]).find(x=>x.topic==='生日').count,2);
    assert.deepEqual(filterTopicPosts([a,b],'手作').map(x=>x.id),['a']);assert.equal(filterTopicPosts([a,b],'').length,2);assert.equal(filterTopicPosts([a,b],'不存在').length,0);
    const gifts=[{id:'G049',name:'陶艺DIY手作体验'},{id:'G050',name:'定制照片书（纪念相册）'}];
    assert.equal(linkedGift(a,gifts).id,'G049');assert.equal(linkedGift(b,gifts),null);assert.equal(linkedGift(a,[...gifts,{id:'other',name:a.name}]),null);
});

test('固定主题入口保持简洁',()=>{assert.deepEqual(MAIN_TOPICS,['生日','节日','实用','创意','纪念','手作']);assert.equal(filterTopicPosts([], '创意').length,0);});
