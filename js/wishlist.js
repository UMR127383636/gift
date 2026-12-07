import {read,write,newId} from './storage.js';
import {getGiftById} from './data.js';
export const LIMIT=4;
export function getLists(){return read('lists',[]);}
export function getList(id){return getLists().find(x=>x.id===id)??null;}
function save(list){write('lists',getLists().map(x=>x.id===list.id?list:x));return list;}
export function createList(recipient,name){recipient=String(recipient??'').trim();name=String(name??'').trim();if(!recipient||!name)throw new Error('收礼人与清单名不能为空');const all=getLists();if(all.some(x=>x.recipient===recipient&&x.name===name))throw new Error('同一收礼人下清单名不可重复');const list={id:newId('L'),recipient,name,giftIds:[],selectedIds:[]};write('lists',[...all,list]);return list;}
export function renameList(id,name){const l=getList(id);if(!l)throw new Error('清单不存在');name=String(name??'').trim();if(!name||getLists().some(x=>x.id!==id&&x.recipient===l.recipient&&x.name===name))throw new Error('清单名为空或重复');return save({...l,name});}
export async function addToWishlist(listId,giftId){if(!await getGiftById(giftId))return {ok:false,code:'UNKNOWN_GIFT'};const l=getList(listId);if(!l)return {ok:false,code:'UNKNOWN_LIST'};if(l.giftIds.includes(giftId))return {ok:false,code:'DUPLICATE'};if(l.giftIds.length>=LIMIT)return {ok:false,code:'FULL'};save({...l,giftIds:[...l.giftIds,giftId]});return {ok:true,code:'OK'};}
export function removeGift(listId,giftId){const l=getList(listId);if(!l)throw new Error('清单不存在');return save({...l,giftIds:l.giftIds.filter(x=>x!==giftId),selectedIds:l.selectedIds.filter(x=>x!==giftId)});}
export function setSelected(listId,ids){const l=getList(listId);if(!l)throw new Error('清单不存在');return save({...l,selectedIds:[...new Set(ids)].filter(x=>l.giftIds.includes(x))});}
export function canCompare(listId){const l=getList(listId);return !!l&&l.selectedIds.length>=2&&l.selectedIds.length<=LIMIT;}