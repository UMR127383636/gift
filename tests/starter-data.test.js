import test from 'node:test';
import assert from 'node:assert/strict';
import {initStarterData} from '../js/starter-data.js';
import {read,write} from '../js/storage.js';
import {getPosts,toggleLike} from '../js/posts.js';
import {getLists,removeGift,canCompare} from '../js/wishlist.js';
const memory=new Map();globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};
test('初始内容可交互且仅初始化一次',()=>{
    memory.clear();initStarterData();assert.equal(getPosts().length,4);assert.equal(getPosts({mine:true}).length,0);assert.equal(getLists().length,2);assert.equal(canCompare('START-L1'),true);
    assert.deepEqual(toggleLike('EDITOR-P1'),{liked:true,count:1});removeGift('START-L1','G050');initStarterData();assert.equal(getPosts().length,4);assert.equal(getLists().length,2);assert.equal(canCompare('START-L1'),false);assert.equal(getPosts().find(p=>p.id==='EDITOR-P1').likedBy.length,1);
});
test('不覆盖已有用户清单和投稿',()=>{memory.clear();write('lists',[{id:'L-existing',recipient:'同学',name:'自建',giftIds:[],selectedIds:[]}]);write('posts',[{id:'P-existing',authorId:'U-test',likedBy:[]}]);write('user','U-test');initStarterData();assert.equal(getPosts().length,5);assert.equal(getPosts({mine:true}).length,1);assert.equal(getLists().length,1);assert.equal(getLists()[0].id,'L-existing');});
