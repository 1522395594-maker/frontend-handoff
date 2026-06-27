# RWA 前端交付包

这个文件夹里的内容可以直接交给前端同学，用来实现 RWA 平台 UI 和后续合约接入。

## 先看这里

1. `static-ui/index.html`  
   纯 HTML 页面，直接打开就能看 UI。

2. `static-ui/styles.css`  
   纯 CSS 样式，对应当前暗色交易工作台视觉。

3. `static-ui/RUN.md`  
   说明静态 UI 怎么跑出来。

4. `ui-implementation-spec.md`  
   UI 给前端的补充说明：页面、组件、表单、状态、演示数据。

5. `frontend-integration.md`  
   说明前端如何理解 Solidity 合约后端，以及页面按钮对应哪些合约函数。

## 文件说明

| 文件 | 用途 |
|---|---|
| `static-ui/index.html` | 可直接预览的用户端投资工作台静态 UI |
| `static-ui/styles.css` | 静态 UI 的完整样式 |
| `static-ui/rwa-asset.png` | 静态 UI 使用的资产图片 |
| `static-ui/RUN.md` | 本地预览方法 |
| `rwaUiSpec.ts` | 页面、组件、表单、表格、状态的结构化规范 |
| `rwaMockData.ts` | 资产、持仓、订单等演示数据 |
| `rwaFrontendMap.ts` | 机构端/用户端菜单与合约函数映射 |
| `rwaContracts.ts` | ABI、地址占位、角色枚举、精度配置 |
| `frontend-integration.md` | 合约后端与前端页面的接入说明 |
| `ui-implementation-spec.md` | UI 交付清单和实现建议 |
| `.env.example` | 合约地址和链配置示例 |

## 怎么预览静态 UI

直接双击：

```text
frontend-handoff/static-ui/index.html
```

如果 Vite 项目正在运行，也可以访问：

```text
http://127.0.0.1:5173/static-ui/index.html
```

## 前端实现建议

前端可以先把 `static-ui/index.html` 拆成 React 组件，再把 `styles.css` 中的颜色、布局、按钮、表格、卡片样式迁移过去。

合约接入时，优先看：

- `rwaFrontendMap.ts`
- `rwaContracts.ts`
- `frontend-integration.md`

页面结构和状态逻辑，优先看：

- `rwaUiSpec.ts`
- `ui-implementation-spec.md`
