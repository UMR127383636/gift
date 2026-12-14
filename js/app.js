import {initShell,showToast} from './common.js';
import {bindWishlistButtons} from './wishlist-modal.js?v=20261214-flow-v5';
import {initStarterData} from './starter-data.js';
import {rememberGift} from './recent.js';
try{initStarterData();}catch(e){console.warn('初始内容加载失败',e);}
initShell();bindWishlistButtons();
const name=document.body.dataset.page;
import('./pages/'+name+'.js'+(name==='inspiration'?'?v=20261214-inspiration-v7':name==='detail'?'?v=20261214-inspiration-v6':['search','wishlist','compare','home'].includes(name)?'?v=20261214-flow-v5':'')).then(async m=>{await m.init();if(name==='detail'&&document.querySelector('.discover-product'))rememberGift(new URLSearchParams(location.search).get('id'));}).catch(e=>{console.error(e);showToast(e.message);});