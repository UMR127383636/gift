import {read,write} from './storage.js';
export function getRecentIds(){try{const ids=read('recent-gifts',[]);return Array.isArray(ids)?[...new Set(ids.filter(x=>typeof x==='string'&&/^G\d{3}$/.test(x)))].slice(0,4):[];}catch{return [];}}
export function rememberGift(id){if(typeof id!=='string'||!/^G\d{3}$/.test(id))return;try{write('recent-gifts',[id,...getRecentIds().filter(x=>x!==id)].slice(0,4));}catch(e){console.warn('浏览记录未保存',e);}}
export function clearRecent(){try{write('recent-gifts',[]);return true;}catch{return false;}}
