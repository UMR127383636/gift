// 直接打开文件时，使用含本地数据的普通脚本，避开 file: 下的模块和 JSON 请求限制。
const entry = document.createElement('script');
const offline = location.protocol === 'file:';
entry.src = offline ? 'js/offline.js' : 'js/app.js';
if (!offline) entry.type = 'module';
entry.onerror = () => {
    document.querySelector('#page-content').textContent = '页面加载失败，请确认已完整解压网站文件。';
};
document.body.append(entry);
