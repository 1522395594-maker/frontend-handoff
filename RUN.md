# 静态 UI 怎么跑出来

这个文件夹是纯 HTML + CSS 静态稿，不需要 React、不需要安装依赖、不需要连接后端。

## 方法 1：直接打开

在 Finder 里打开：

```text
frontend-handoff/static-ui/index.html
```

双击 `index.html` 即可预览。

## 方法 2：用本地服务器打开

在项目根目录执行：

```bash
python3 -m http.server 8080
```

然后浏览器访问：

```text
http://127.0.0.1:8080/frontend-handoff/static-ui/index.html
```

如果项目正在用 Vite 跑，也可以直接访问：

```text
http://127.0.0.1:5173/static-ui/index.html
```

## 当前包含的界面

- 用户端投资工作台：资产总览、一级买入、二级交易、领取分红、接收退出资产。
- 机构端管理工作台：资产上链、一级发行、二级交易管理、发放分红、资产退出分红。

页面顶部可以切换“机构端 / 用户端”。

## 前端怎么接

前端同学可以直接复制：

- `index.html` 的结构，拆成 React 组件。
- `styles.css` 的颜色、布局、卡片、表格、按钮样式。
- `../rwaUiSpec.ts` 的页面、表单、表格和状态规范。
- `../rwaFrontendMap.ts` 的合约函数映射。
