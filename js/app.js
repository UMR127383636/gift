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
async function openPage() {
    const page = await import(`./pages/${name}.js`);
    await page.init();
    if (['home','browse','search'].includes(name)) {
        const [gifts,taxonomy] = await Promise.all([getGifts(),getTaxonomy()]);
        bindSearchAssist(gifts,taxonomy);
    }
    if (name === 'detail' && document.querySelector('.discover-product')) {
        rememberGift(new URLSearchParams(location.search).get('id'));
    }
    restoreNavigationState();
}
openPage().catch(error => {
    console.error(error);
    showToast(error.message);
});
