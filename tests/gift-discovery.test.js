import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {url,pages} from '../js/routes.js';
import {filterGifts,readQuery,filterPanel,chips,sortGifts} from '../js/discovery.js';
import {recoveryLinks} from '../js/pages/search.js';
import {init as detail} from '../js/pages/detail.js';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const t=JSON.parse(read('data/taxonomy.json'));
const all=JSON.parse(read('data/gifts.json'));
const query=values=>readQuery(new URLSearchParams(url('search',values).split('?')[1]),t);

test('按对象与场合搜索，分面组内取并集、组间取交集',()=>{
    const ids=q=>filterGifts(all,query(q),t).map(g=>g.id);
    assert.ok(ids({q:'朋友 生日'}).includes('G001'));
    const recipients=['朋友','老师/长辈'];
    const expected=all.filter(g=>recipients.some(v=>g.recipient.includes(v))&&g.occasion.includes('毕业'));
    assert.ok(expected.length);
    assert.deepEqual(ids({recipient:recipients,occasion:'毕业'}),expected.map(g=>g.id));
    assert.equal(ids({q:'数码科技'}).includes(all.find(x=>x.code==='P01').id),true);
});

test('每种预算和对象组合的分类件数与结果页一致',()=>{
    for(const {id:budget} of t.budgets){
        for(const recipient of t.recipient){
            const q=query({budget,recipient});
            const matches=filterGifts(all,q,t);
            for(const {code:category} of t.categories){
                const result=filterGifts(all,{...q,category},t);
                assert.deepEqual(result,matches.filter(g=>g.code===category));
            }
        }
    }
});

test('无结果建议只放宽一组条件，保留排序，件数可复算',()=>{
    const q=query({tags:'咖啡',q:'无匹配词',sort:'price'});
    assert.equal(filterGifts(all,q,t).length,0);
    const choices=recoveryLinks(all,q,t);
    assert.equal(choices.length,1);
    const next=readQuery(new URLSearchParams(choices[0].href.split('?')[1]),t);
    assert.deepEqual(next,{...q,q:''});
    assert.ok(choices[0].count>0);
    assert.equal(filterGifts(all,next,t).length,choices[0].count);
});

test('筛选入口与标签词表保持同步，搜索词经过转义',()=>{
    const q=query({tags:'咖啡',q:'<test>'});
    const html=filterPanel(t,q,{category:true});
    assert.equal((html.match(/name="tags"/g)||[]).length,t.tags.length);
    assert.match(html,/aria-controls="gift-filters"/);
    assert.match(html,/id="gift-filters"/);
    assert.doesNotMatch(chips(t,q),/<test>/);
    assert.match(chips(t,q),/&lt;test&gt;/);
});

test('按实用性评分降序，未评分排在后面',()=>{
    const sorted=sortGifts(all.slice(0,3),'practicality',{G002:3.5,G003:5});
    assert.deepEqual(sorted.map(g=>g.id),['G003','G002','G001']);
});

test('从对比表进入详情，能带着原清单和待加入项返回',async()=>{
    const from=url('compare',{list:'L-test',pending:'G005'});
    const root={};
    globalThis.fetch=async file=>({ok:true,json:()=>JSON.parse(readFileSync(file,'utf8'))});
    globalThis.document={querySelector:()=>root};
    globalThis.localStorage={getItem:()=>null};
    globalThis.location={search:'?'+new URLSearchParams({id:'G001',from})};
    await detail();
    assert.match(root.innerHTML,/href="compare.html\?list=L-test&amp;pending=G005">← 返回候选对比/);
    assert.match(root.innerHTML,/href="search.html\?category=P03"/);
    assert.match(root.innerHTML,/href="search.html\?tags=DIY"/);
});

test('九页链接同一入口，离线包与源文件同步',()=>{
    for(const file of Object.values(pages))assert.match(read(file),/<script src="js\/start.js">/);
    execFileSync(process.execPath,['tools/build-offline.mjs','--check'],{cwd:new URL('../',import.meta.url)});
    assert.doesNotMatch(read('js/offline.js'),/\bfetch\(|\bimport\(/);
});
