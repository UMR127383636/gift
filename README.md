# 礼想集 · 两人协作开发框架

初始版本：固定页面结构、数据格式、公共组件和 JavaScript 接口。CSS 为临时样式，暂不确定最终视觉设计。

- A：首页、挑礼物、搜索结果、礼物详情；维护公共组件、礼物数据及公共 CSS。
- B：收礼反馈、投稿灵感、投稿表单、候选清单、候选对比；维护用户交互及本地存储。
- 共同维护 routes.js、app.js 和 docs/接口说明.md，变更接口先沟通。

## 启动
在根目录运行 `python -m http.server 8000`，打开 http://localhost:8000/ 。不需要安装依赖；不要双击 HTML。
运行 `node --test tests/contracts.test.js` 测试公共接口（Node.js 18+）。

## 数据与开发状态
data/gifts.json 已导入作业二的59条礼物及全部25个元数据字段，taxonomy.json 已导入分类及受控词表。原有来源、图片和分类核验状态保持不变；扩展内容及图片尚未导入。页面仅为联调示例，非最终网站。投稿、反馈、点赞和候选清单使用 localStorage，仅本浏览器可见，并非真实多人共享服务。

建议分支 feature/discovery（A）和 feature/interaction（B）。样式集中于 css/theme.css 和 css/common.css，各页面 CSS 仅调整本页布局。