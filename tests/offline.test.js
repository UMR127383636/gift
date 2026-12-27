import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {pages} from '../js/routes.js';
import {priceRange} from '../js/common.js';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('九个页面按访问方式选择入口',()=>{
    for (const file of Object.values(pages)) {
        const html=read(file);
        assert.match(html,/<script src="js\/start\.js/);
        assert.doesNotMatch(html,/<script type="module"/);
    }
    for (const protocol of ['file:','http:','https:']) {
        let entry;
        const document={createElement:()=>({}),body:{append:s=>{entry=s;}}};
        runInNewContext(read('js/start.js'),{location:{protocol},document});
        const local=protocol==='file:';
        assert.equal(entry.src.split('?')[0],local?'js/offline.js':'js/app.js');
        assert.equal(entry.type,local?undefined:'module');
    }
});

test('离线入口无需网络即可显示首页和快捷分类',async()=>{
    const nodes=new Map();
    const node=key=>{
        if (!nodes.has(key)) nodes.set(key,{innerHTML:'',dataset:{},remove(){},closest:node,form:{addEventListener(){}},setAttribute(){},after(){},append(){},querySelector:node,addEventListener(){},querySelectorAll(){return []}});
        return nodes.get(key);
    };
    const document={createElement:node,body:{append(){},dataset:{page:'home',nav:'home'}},currentScript:{src:'file:///gift/js/offline.js'},
        referrer:'',querySelector:node,querySelectorAll:()=>[],addEventListener(){}};
    const errors=[];
    runInNewContext(read('js/offline.js'),{
        document,window:{addEventListener(){}},location:new URL('file:///gift/index.html'),
        console:{error:e=>errors.push(String(e)),warn:e=>errors.push(String(e))},
        URL,URLSearchParams,structuredClone,localStorage:{getItem:()=>null,setItem(){}},
        setTimeout(){},matchMedia:()=>({matches:false,addEventListener(){}})
    });
    await new Promise(resolve=>setImmediate(resolve));
    assert.deepEqual(errors,[]);
    assert.match(node('#site-header').innerHTML,/候选清单/);
    assert.match(node('#page-content').innerHTML,/快捷筛选/);
    assert.match(node('#page-content').innerHTML,/定制照片书/);
});

test('紧凑视图保留价格区间，不混排示例款和分项说明',()=>{
    const gifts=JSON.parse(read('data/gifts.json'));
    const label=id=>priceRange(gifts.find(g=>g.id===id));
    assert.equal(label('G050'),'10–250 元');
    assert.equal(label('G006'),'250–2000 元');
    assert.equal(priceRange({price_min:200,price_max:200}),'200 元');
    assert.equal(priceRange({}),'暂无参考价格');
    assert.match(read('js/pages/detail.js'),/示例款 129 元/);
});
