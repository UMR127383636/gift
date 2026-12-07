# 礼想集 · 两人协作开发框架

初始版本：固定页面结构、数据格式、公共组件和 JavaScript 接口。CSS 为临时样式，暂不确定最终视觉设计。

- A：首页、挑礼物、搜索结果、礼物详情；维护公共组件、礼物数据及公共 CSS。
- B：收礼反馈、投稿灵感、投稿表单、候选清单、候选对比；维护用户交互及本地存储。
- 共同维护 routes.js、app.js 和 docs/接口说明.md，变更接口先沟通。

## 启动
在根目录运行 `python -m http.server 8000`，打开 http://localhost:8000/ 。不需要安装依赖；不要双击 HTML。
运行 `node --test tests/contracts.test.js` 测试公共接口（Node.js 18+）。

## 数据与开发状态
此仓库目前公开，先上传代码骨架，data/gifts.json 及 taxonomy.json 为占位数据，完整组内数据从原有本地开发包导入。页面仅为联调示例，非最终网站。投稿、反馈、点赞和候选清单使用 localStorage，仅本浏览器可见，并非真实多人共享服务。

建议分支 feature/discovery（A）和 feature/interaction（B）。样式集中于 css/theme.css 和 css/common.css，各页面 CSS 仅调整本页布局。