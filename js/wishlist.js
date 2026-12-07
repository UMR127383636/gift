import {read,write,newId} from './storage.js';
import {getGiftById} from './data.js';
export const LIMIT=4;
export function getLists(){return read('lists',[]);}
export function getList(id){return getLists().find(x=>x.id===id)??null;}
function save(list){write('lists',getLists().map(x=>x.id===list.id?list:x));return list;}
function checkName(recipient,name,id){
    recipient=String(recipient??'').trim();name=String(name??'').trim();
    if(!recipient||!name)throw new Error('请填写收礼人和清单名称。');
    if(getLists().some(x=>x.id!==id&&x.recipient===recipient&&x.name===name))throw new Error('同一收礼人下的清单名称不能重复。');
    return {recipient,name};
}
export function createList(recipient,name){const list={id:newId('L'),...checkName(recipient,name),giftIds:[],selectedIds:[]};write('lists',[...getLists(),list]);return list;}
export function renameList(id,name,recipient){const l=getList(id);if(!l)throw new Error('清单不存在');return save({...l,...checkName(recipient??l.recipient,name,id)});}
export async function addToWishlist(listId,giftId){
    if(!await getGiftById(giftId))return {ok:false,code:'UNKNOWN_GIFT'};
    const l=getList(listId);if(!l)return {ok:false,code:'UNKNOWN_LIST'};
    if(l.giftIds.includes(giftId))return {ok:false,code:'DUPLICATE'};
    if(l.giftIds.length>=LIMIT)return {ok:false,code:'FULL'};
    save({...l,giftIds:[...l.giftIds,giftId]});return {ok:true,code:'OK'};
}
export function removeGift(listId,giftId){const l=getList(listId);if(!l)throw new Error('清单不存在');return save({...l,giftIds:l.giftIds.filter(x=>x!==giftId),selectedIds:l.selectedIds.filter(x=>x!==giftId)});}
export function setSelected(listId,ids){const l=getList(listId);if(!l)throw new Error('清单不存在');return save({...l,selectedIds:[...new Set(ids)].filter(x=>l.giftIds.includes(x))});}
export function canCompare(listId){const l=getList(listId);return !!l&&l.selectedIds.length>=2&&l.selectedIds.length<=LIMIT;}
// 撤销恢复原位置和勾选状态，重新检查容量。
export async function restoreGift(listId,giftId,index,selected){
    if(!await getGiftById(giftId))return {ok:false,code:'UNKNOWN_GIFT'};
    const l=getList(listId);if(!l)return {ok:false,code:'UNKNOWN_LIST'};
    if(l.giftIds.includes(giftId))return {ok:false,code:'DUPLICATE'};
    if(l.giftIds.length>=LIMIT)return {ok:false,code:'FULL'};
    const ids=[...l.giftIds];ids.splice(Math.max(0,Math.min(index,ids.length)),0,giftId);
    save({...l,giftIds:ids,selectedIds:selected?[...l.selectedIds,giftId]:l.selectedIds});return {ok:true,code:'OK'};
}
export const wishlistMessage=code=>({DUPLICATE:'这件礼物已在清单中。',FULL:'每份清单最多4件，请先移除一件。',UNKNOWN_LIST:'未找到该清单。',UNKNOWN_GIFT:'未找到该礼物。'})[code]??'操作未完成。';
