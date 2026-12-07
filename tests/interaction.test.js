import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createList,renameList,getList,addToWishlist,removeGift,restoreGift,setSelected,canCompare} from '../js/wishlist.js';
import {submitFeedback,getFeedbacks,getFeedbackSummary} from '../js/feedback.js';
import {submitPost,getPosts,toggleLike} from '../js/posts.js';
import {filterPosts,hotScore} from '../js/post-query.js';
const memory=new Map();
globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};
globalThis.fetch=async u=>({ok:true,json:async()=>JSON.parse(await readFile(u,'utf8'))});
test('清单去重、满额、撤销及勾选',async()=>{
    const l=createList('测试对象','生日');assert.throws(()=>createList('测试对象','生日'));assert.equal(renameList(l.id,'毕业').name,'毕业');
    for(const id of ['G001','G002','G003','G004'])assert.equal((await addToWishlist(l.id,id)).ok,true);
    assert.equal((await addToWishlist(l.id,'G001')).code,'DUPLICATE');assert.equal((await addToWishlist(l.id,'G005')).code,'FULL');
    setSelected(l.id,['G001','G002','G999']);assert.equal(canCompare(l.id),true);removeGift(l.id,'G002');assert.equal(canCompare(l.id),false);
    assert.equal((await restoreGift(l.id,'G002',1,true)).ok,true);assert.deepEqual(getList(l.id).giftIds,['G001','G002','G003','G004']);assert.equal(canCompare(l.id),true);
    removeGift(l.id,'G002');await addToWishlist(l.id,'G005');assert.equal((await restoreGift(l.id,'G002',1,true)).code,'FULL');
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
