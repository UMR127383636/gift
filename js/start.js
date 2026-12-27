// 直接打开 HTML 时，浏览器会限制本地模块导入和 JSON 请求。
(() => {
    const local = location.protocol === 'file:';
    const script = document.createElement('script');
    if (!local) script.type = 'module';
    script.src = local ? 'js/offline.js' : 'js/app.js?v=20261227';
    script.onerror = () => {
        document.getElementById('page-content').textContent = local
            ? '请先完整解压网站文件夹，再打开其中的 index.html。'
            : '页面资源加载失败，请刷新后重试。';
    };
    document.body.append(script);
})();
