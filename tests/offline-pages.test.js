import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import {pages} from '../js/routes.js';

const code=readFileSync(new URL('../js/offline.js',import.meta.url),'utf8');
const lists=[{id:'L1',recipient:'朋友',name:'生日',giftIds:['G001','G002'],selectedIds:['G001','G002']}];
const feedbacks=[{giftId:'G002',scores:{practicality:5,thoughtfulness:4,value:4}}];

// 模拟启动时用到的 DOM 接口，检查每个页面的脚本、数据和初始输出。布局仍需浏览器验收。
function fixture(page){
    const nodes=new Map();
    function get(selector){
        if(!nodes.has(selector))nodes.set(selector,{
            querySelector:get,querySelectorAll:()=>[],elements:{namedItem:get},
            innerHTML:'',textContent:'',value:'',classList:{toggle(){}},
            addEventListener(){},setAttribute(){},remove(){},closest:get
        });
        return nodes.get(selector);
    }
    const errors=[];
    return {
        get,errors,
        context:{
            console:{error:e=>errors.push(e),warn:e=>errors.push(e)},
            URLSearchParams,URL,structuredClone,
            document:{
                body:{dataset:{page,nav:'home'},append(){}},
                querySelector:get,addEventListener(){},createElement:get
            },
            location:{protocol:'file:',search:'?id=G001&list=L1&sort=practicality'},
            localStorage:{
                getItem:key=>JSON.stringify(({lists,feedbacks})[key.split(':').pop()])??null,
                setItem(){}
            },
            window:{addEventListener(){}},
            matchMedia:()=>({matches:false,addEventListener(){}}),
            FormData:class{*[Symbol.iterator](){}},
            setTimeout(){}
        }
    };
}

for(const page of Object.keys(pages)){
    test('离线启动 '+pages[page],async()=>{
        const {context,get,errors}=fixture(page);
        runInNewContext(code,context);
        await new Promise(resolve=>setImmediate(resolve));
        assert.deepEqual(errors,[]);
        assert.match(get('#site-header').innerHTML,/全站导航/);
        const html=get('#page-content').innerHTML;
        assert.ok(html.length>0);
        if(page==='home')assert.equal((html.match(/search.html\?budget=/g)||[]).length,5);
        if(page==='browse')assert.equal((html.match(/data-category=/g)||[]).length,10);
        if(page==='compare')assert.match(html,/from=compare.html%3Flist%3DL1/);
        if(page==='search'){
            const results=get('#result-cards').innerHTML;
            assert.match(results,/实用性 5.0\/5/);
            assert.equal(results.match(/data-add-gift="(G\d+)"/)[1],'G002');
        }
    });
}
