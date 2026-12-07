import {initShell,showToast} from './common.js';
import {bindWishlistButtons} from './wishlist-modal.js';
initShell();bindWishlistButtons();
const name=document.body.dataset.page;
import('./pages/'+name+'.js').then(m=>m.init()).catch(e=>{console.error(e);showToast(e.message);});