import {initShell,showToast} from './common.js';
import {bindWishlistButtons} from './wishlist-modal.js?v=20261214-wishlist-v4';
import {initStarterData} from './starter-data.js';
try{initStarterData();}catch(e){console.warn('初始内容加载失败',e);}
initShell();bindWishlistButtons();
const name=document.body.dataset.page;
import('./pages/'+name+'.js'+(name==='search'?'?v=20261213-sort-menu-v3':['wishlist','compare','detail'].includes(name)?'?v=20261214-wishlist-v4':'')).then(m=>m.init()).catch(e=>{console.error(e);showToast(e.message);});