# 礼想集 · 静态礼物推荐网站

首页提供搜索、快捷筛选与灵感推荐。可从挑礼物页面按条件查找，查看详情后按收礼人加入候选并对比。

- A：首页、挑礼物、搜索结果、礼物详情；维护公共组件、礼物数据及公共 CSS。
- B：收礼反馈、投稿灵感、投稿表单、候选清单、候选对比；维护用户交互及本地存储。
- 共同维护 routes.js、app.js 和 docs/接口说明.md，变更接口先沟通。

## 启动
在根目录运行 `python -m http.server 8000`，打开 http://localhost:8000/ 。不需要安装依赖；不要双击 HTML。
运行 `node --test tests/*.test.js` 测试公共接口（Node.js 18+）。

## 数据与开发状态
data/gifts.json 已导入作业二的59条礼物及全部25个元数据字段，taxonomy.json 已导入分类及受控词表。原有来源、图片和分类核验状态保持不变；补充字段和图片路径见 data/gift-extra.json，59 张图片位于 assets/images。投稿、反馈、点赞和候选清单使用 localStorage，仅本浏览器可见，并非真实多人共享服务。

建议分支 feature/discovery（A）和 feature/interaction（B）。样式集中于 css/theme.css 和 css/common.css，各页面 CSS 仅调整本页布局。