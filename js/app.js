import {initShell,showToast} from './common.js';
import {bindWishlistButtons} from './wishlist-modal.js?v=20261214-flow-v5';
import {initStarterData} from './starter-data.js';
import {rememberGift} from './recent.js';
import {getGifts,getTaxonomy} from './data.js';
import {bindSearchAssist} from './search-assist.js';
import {bindNavigationState,restoreNavigationState} from './navigation-state.js';
try{initStarterData();}catch(e){console.warn('初始内容加载失败',e);}
initShell();bindWishlistButtons();bindNavigationState();
const name=document.body.dataset.page;
import('./pages/'+name+'.js'+(['search','home','browse','detail','feedback','wishlist','compare'].includes(name)?'?v=20261214-search-v8':name==='inspiration'?'?v=20261214-inspiration-v7':'')).then(async m=>{await m.init();if(['home','browse','search'].includes(name)){const [g,t]=await Promise.all([getGifts(),getTaxonomy()]);bindSearchAssist(g,t);}if(name==='detail'&&document.querySelector('.discover-product'))rememberGift(new URLSearchParams(location.search).get('id'));restoreNavigationState();}).catch(e=>{console.error(e);showToast(e.message);});