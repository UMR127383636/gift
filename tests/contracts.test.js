import test from 'node:test';import assert from 'node:assert/strict';
import {budgetMatches} from '../js/data.js';import {url,safeReturn} from '../js/routes.js';import {createList,getLists,canCompare} from '../js/wishlist.js';import {submitPost,toggleLike} from '../js/posts.js';
const memory=new Map();globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};
test('预算区间相交',()=>{assert.equal(budgetMatches({price_min:50,price_max:100},100,200),true);assert.equal(budgetMatches({price_min:200,price_max:300},100,200),false);});
test('页面参数与返回路径',()=>{assert.equal(new URLSearchParams(url('search',{q:'照片书'}).split('?')[1]).get('q'),'照片书');assert.equal(safeReturn('https://example.com'),'browse.html');});
test('清单创建及重名检查',()=>{const l=createList('测试对象','测试清单');assert.equal(getLists()[0].id,l.id);assert.throws(()=>createList('测试对象','测试清单'));assert.equal(canCompare(l.id),false);});
test('投稿校验及点赞切换',()=>{assert.throws(()=>submitPost({name:''}));const p=submitPost({name:'测试礼物',author:'测试作者',reason:'测试接口'});assert.deepEqual(toggleLike(p.id),{liked:true,count:1});assert.deepEqual(toggleLike(p.id),{liked:false,count:0});});
