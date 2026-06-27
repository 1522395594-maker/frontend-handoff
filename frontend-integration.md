# RWA 前端接入说明

这份文档不是让你重写后端。后端已经由 Solidity 合约完成，前端需要做的是：连接钱包、读取合约状态、把按钮映射到对应合约函数。

## 1. 后端是什么

当前后端不是 HTTP API，而是一组智能合约：

| 合约 | 前端理解 |
|---|---|
| `RWAComplianceRegistry` | 注册角色、KYC 白名单、判断用户/机构是否合规 |
| `RWATokenFactory` | 信托机构创建资产，一键部署 RWA Token + DistributionHub |
| `RWAFractionalToken` | RWA 份额代币，转账时校验 KYC，并通知分红中心 |
| `RWAPrimaryMarket` | 一级市场认购 |
| `RWASecondaryMarket` | 二级 OTC 挂单、撤单、成交 |
| `RWADistributionHub` | 分红、终局清算、销毁代币 |
| `MockUSDC` | 测试用稳定币，6 位精度 |

## 2. 前端需要的文件

我已经准备了这些文件：

| 文件 | 用途 |
|---|---|
| `frontend-handoff/rwaContracts.ts` | 合约地址占位、ABI、角色枚举、精度配置 |
| `frontend-handoff/rwaFrontendMap.ts` | 页面菜单、按钮、合约函数、前置 approve 映射 |
| `frontend-handoff/rwaMockData.ts` | 前端展示用资产、持仓、订单 mock 数据 |
| `frontend-handoff/rwaUiSpec.ts` | 页面结构、组件拆分、表单字段、状态清单 |
| `frontend-handoff/ui-implementation-spec.md` | 给前端的人类可读 UI 实现说明 |

## 3. 唯一需要后端/部署方补充的东西

前端真正接链前，只需要补充部署后的合约地址：

```ts
export const contractAddresses = {
  RWAComplianceRegistry: "0x...",
  RWATokenFactory: "0x...",
  RWAFractionalToken: "0x...",
  RWADistributionHub: "0x...",
  RWAPrimaryMarket: "0x...",
  RWASecondaryMarket: "0x...",
  MockUSDC: "0x...",
};
```

注意：每一个 RWA 资产通常会有自己的 `RWAFractionalToken` 和 `RWADistributionHub`。如果项目里有多个资产，前端资产列表需要记录每个资产自己的：

- `tokenAddress`
- `hubAddress`
- `primaryMarketAddress`
- `secondaryMarketAddress`

## 4. 机构端页面对应关系

| 页面 | 主要按钮 | 合约函数 |
|---|---|---|
| 登录注册 | 申请机构身份 | `RWAComplianceRegistry.register(2)` |
| KYC 审核 | 审核投资者 | `setKYCStatus(account, true)` |
| 资产上链 | 创建资产 | `RWATokenFactory.createAsset(name, symbol, initialSupply)` |
| 一级发行 | 授权发行额度 | `RWAFractionalToken.approve(primaryMarket, cap)` |
| 一级发行 | 开启认购 | `RWAPrimaryMarket.startSubscription(price, cap, startTime, endTime)` |
| 发放分红 | 授权 USDC | `MockUSDC.approve(hub, amount)` |
| 发放分红 | 注入分红 | `RWADistributionHub.depositDividend(amount)` |
| 资产退出分红 | 授权清算款 | `MockUSDC.approve(hub, totalAuctionProceeds)` |
| 资产退出分红 | 启动清算 | `initiateTerminalLiquidation(totalAuctionProceeds)` |

## 5. 用户端页面对应关系

| 页面 | 主要按钮 | 合约函数 |
|---|---|---|
| 登录注册 | 申请投资者身份 | `RWAComplianceRegistry.register(1)` |
| 一级买入 | 授权 USDC | `MockUSDC.approve(primaryMarket, usdcCost)` |
| 一级买入 | 认购份额 | `RWAPrimaryMarket.buyInPrimary(rwaAmount)` |
| 二级交易 | 授权 RWA | `RWAFractionalToken.approve(secondaryMarket, amount)` |
| 二级交易 | 挂牌卖出 | `RWASecondaryMarket.listOrder(amount, priceInUSDC)` |
| 二级交易 | 授权 USDC | `MockUSDC.approve(secondaryMarket, priceInUSDC)` |
| 二级交易 | 买入挂单 | `RWASecondaryMarket.fillOrder(orderId)` |
| 领取分红 | 领取收益 | `RWADistributionHub.claimDividend()` |
| 接收退出资产 | 清算赎回 | `RWADistributionHub.liquidateAndBurn()` |

## 6. 精度规则

这个项目最容易出错的是金额精度：

| 数据 | 精度 |
|---|---|
| RWA 份额代币 | 18 位 |
| USDC / MockUSDC | 6 位 |

示例：

- 前端展示 `1 USDC`
- 传入合约应为 `1000000`

- 前端展示 `3000 RWA`
- 传入合约应为 `3000 * 10^18`

## 7. 建议前端状态

前端每个账号登录后先查询：

- `roles(address)`
- `isKYCVerified(address)`
- `isEligibleInvestor(address)`
- `isEligibleTrustCompany(address)`
- `MockUSDC.balanceOf(address)`
- `RWAFractionalToken.balanceOf(address)`
- `RWAFractionalToken.allowance(owner, spender)`
- `MockUSDC.allowance(owner, spender)`
- `RWAPrimaryMarket.totalSold()`
- `RWAPrimaryMarket.totalRaised()`
- `RWADistributionHub.isLiquidated()`
- `RWADistributionHub.accumulatedDividends(user)`

## 8. UI 权限规则

不要把所有功能放到一个菜单里。

- 信托机构端只显示：登录注册、KYC 审核、资产上链、一级发行、二级交易管理、发放分红、资产退出分红。
- 用户端只显示：资产总览、登录注册、一级买入、二级交易、领取分红、接收退出资产。

这是产品逻辑，不只是 UI 风格。
