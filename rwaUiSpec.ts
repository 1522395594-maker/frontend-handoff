export type UiRole = "institution" | "investor";

export type UiPageId =
  | "institution.dashboard"
  | "institution.login"
  | "institution.kyc"
  | "institution.assetOnchain"
  | "institution.primaryIssue"
  | "institution.secondaryManage"
  | "institution.dividend"
  | "institution.exit"
  | "investor.dashboard"
  | "investor.login"
  | "investor.primaryBuy"
  | "investor.secondaryTrade"
  | "investor.claimDividend"
  | "investor.receiveExit";

export type UiFieldType =
  | "text"
  | "address"
  | "number"
  | "money"
  | "tokenAmount"
  | "dateTime"
  | "select"
  | "switch"
  | "textarea"
  | "file";

export type UiField = {
  key: string;
  label: string;
  type: UiFieldType;
  required?: boolean;
  placeholder?: string;
  helper?: string;
  options?: string[];
};

export type UiPageSpec = {
  id: UiPageId;
  role: UiRole;
  route: string;
  navLabel: string;
  title: string;
  subtitle: string;
  primaryAction?: string;
  sections: string[];
  emptyState: string;
};

export type UiFormSpec = {
  id: string;
  pageId: UiPageId;
  title: string;
  submitLabel: string;
  chainActionId?: string;
  fields: UiField[];
};

export type UiTableSpec = {
  id: string;
  pageId: UiPageId;
  title: string;
  columns: Array<{
    key: string;
    label: string;
    align?: "left" | "center" | "right";
  }>;
};

export const designTokens = {
  color: {
    page: "#070A12",
    panel: "#101522",
    panelSoft: "#151B2B",
    border: "#263044",
    text: "#F6F8FF",
    muted: "#8E9BB8",
    primary: "#F0B90B",
    blue: "#2F7CFF",
    green: "#15C784",
    red: "#F6465D",
    amber: "#F59E0B",
  },
  radius: {
    panel: 8,
    button: 8,
    input: 8,
  },
  layout: {
    sidebarWidth: 260,
    topbarHeight: 72,
    contentMaxWidth: 1440,
    desktopBreakpoint: 1024,
  },
};

export const pageSpecs: UiPageSpec[] = [
  {
    id: "institution.dashboard",
    role: "institution",
    route: "/institution",
    navLabel: "业务总览",
    title: "机构业务总览",
    subtitle: "查看资产池、发行进度、二级流转、分红和清算状态。",
    sections: ["关键指标", "资产池列表", "生命周期时间线", "合约状态"],
    emptyState: "暂无资产池，先完成资产上链。",
  },
  {
    id: "institution.login",
    role: "institution",
    route: "/institution/login",
    navLabel: "登录注册",
    title: "机构注册与身份状态",
    subtitle: "连接钱包并申请信托机构身份。",
    primaryAction: "申请机构身份",
    sections: ["钱包信息", "链上身份", "KYC 状态"],
    emptyState: "请先连接机构钱包。",
  },
  {
    id: "institution.kyc",
    role: "institution",
    route: "/institution/kyc",
    navLabel: "KYC 审核",
    title: "投资者 KYC 审核",
    subtitle: "审核投资者钱包地址，使其获得认购和交易资格。",
    primaryAction: "提交审核结果",
    sections: ["待审核名单", "审核表单", "最近审核记录"],
    emptyState: "暂无待审核投资者。",
  },
  {
    id: "institution.assetOnchain",
    role: "institution",
    route: "/institution/assets/new",
    navLabel: "资产上链",
    title: "创建 RWA 资产池",
    subtitle: "提交资产资料并调用工厂合约部署 Token 与分红中心。",
    primaryAction: "创建资产",
    sections: ["资产资料", "Token 设置", "资料附件", "链上预览"],
    emptyState: "还没有创建资产。",
  },
  {
    id: "institution.primaryIssue",
    role: "institution",
    route: "/institution/primary",
    navLabel: "一级发行",
    title: "开启一级认购",
    subtitle: "设定发行价格、额度和认购时间窗口。",
    primaryAction: "开启认购",
    sections: ["发行参数", "授权状态", "认购进度", "投资者名单"],
    emptyState: "请选择一个已上链但未发行的资产。",
  },
  {
    id: "institution.secondaryManage",
    role: "institution",
    route: "/institution/secondary",
    navLabel: "二级交易管理",
    title: "二级交易管理",
    subtitle: "查看挂单、成交、价格偏离和异常账户。",
    sections: ["订单簿", "成交记录", "风控提示"],
    emptyState: "暂无二级市场订单。",
  },
  {
    id: "institution.dividend",
    role: "institution",
    route: "/institution/dividends",
    navLabel: "发放分红",
    title: "收益注资分红",
    subtitle: "将租金或经营收益注入分红合约，由用户自行领取。",
    primaryAction: "注入分红资金",
    sections: ["分红表单", "授权状态", "历史分红"],
    emptyState: "暂无分红记录。",
  },
  {
    id: "institution.exit",
    role: "institution",
    route: "/institution/liquidation",
    navLabel: "资产退出分红",
    title: "终局清算",
    subtitle: "资产拍卖回款后启动清算，用户赎回并销毁 RWA 份额。",
    primaryAction: "启动终局清算",
    sections: ["清算确认", "资金授权", "持有人影响", "清算记录"],
    emptyState: "当前没有进入清算的资产。",
  },
  {
    id: "investor.dashboard",
    role: "investor",
    route: "/investor",
    navLabel: "资产总览",
    title: "我的 RWA 资产",
    subtitle: "查看持仓、可领取收益、待处理交易和清算款。",
    sections: ["资产净值", "我的持仓", "可领取收益", "待处理事项"],
    emptyState: "暂无持仓，可以先去一级市场认购。",
  },
  {
    id: "investor.login",
    role: "investor",
    route: "/investor/login",
    navLabel: "登录注册",
    title: "用户注册与 KYC 状态",
    subtitle: "连接钱包并申请投资者身份，等待机构审核。",
    primaryAction: "申请投资者身份",
    sections: ["钱包信息", "链上身份", "KYC 状态"],
    emptyState: "请先连接用户钱包。",
  },
  {
    id: "investor.primaryBuy",
    role: "investor",
    route: "/investor/primary",
    navLabel: "一级买入",
    title: "一级市场认购",
    subtitle: "在发行期内认购新的 RWA 份额。",
    primaryAction: "认购份额",
    sections: ["发行资产", "认购表单", "授权状态", "购买预览"],
    emptyState: "当前暂无可认购资产。",
  },
  {
    id: "investor.secondaryTrade",
    role: "investor",
    route: "/investor/secondary",
    navLabel: "二级交易",
    title: "二级市场交易",
    subtitle: "买入或卖出已发行的 RWA 份额。",
    primaryAction: "提交订单",
    sections: ["订单簿", "买卖表单", "我的挂单", "成交记录"],
    emptyState: "当前暂无二级市场订单。",
  },
  {
    id: "investor.claimDividend",
    role: "investor",
    route: "/investor/dividends",
    navLabel: "领取分红",
    title: "领取历史分红",
    subtitle: "按持仓份额领取已累积分红。",
    primaryAction: "领取分红",
    sections: ["可领取金额", "分红资产", "历史领取记录"],
    emptyState: "当前没有可领取分红。",
  },
  {
    id: "investor.receiveExit",
    role: "investor",
    route: "/investor/liquidation",
    navLabel: "接收退出资产",
    title: "接收清算资金",
    subtitle: "资产退出时领取拍卖清算款并销毁对应 RWA 份额。",
    primaryAction: "接收清算资金",
    sections: ["清算资产", "预计到账", "销毁份额", "确认风险"],
    emptyState: "当前没有可接收的清算资金。",
  },
];

export const formSpecs: UiFormSpec[] = [
  {
    id: "asset-onchain-form",
    pageId: "institution.assetOnchain",
    title: "资产上链表单",
    submitLabel: "创建资产",
    chainActionId: "create-asset",
    fields: [
      { key: "name", label: "资产名称", type: "text", required: true, placeholder: "星湾长租公寓" },
      { key: "symbol", label: "Token Symbol", type: "text", required: true, placeholder: "RWA-XW1" },
      { key: "initialSupply", label: "初始份额", type: "tokenAmount", required: true, helper: "RWA 代币使用 18 位精度" },
      { key: "assetType", label: "资产类型", type: "select", required: true, options: ["房产租金收益权", "停车位租赁收益", "绿色电费收益"] },
      { key: "location", label: "资产所在地", type: "text", placeholder: "上海 浦东" },
      { key: "valuation", label: "资产估值", type: "money", helper: "展示用字段，链上不直接存储" },
      { key: "custodian", label: "托管机构", type: "text", placeholder: "华安信托" },
      { key: "assetImage", label: "资产图片", type: "file", helper: "用于 UI 展示，后续可上传到对象存储" },
      { key: "legalDocument", label: "权属文件", type: "file" },
    ],
  },
  {
    id: "primary-issue-form",
    pageId: "institution.primaryIssue",
    title: "一级发行参数",
    submitLabel: "开启认购",
    chainActionId: "start-subscription",
    fields: [
      { key: "assetId", label: "发行资产", type: "select", required: true },
      { key: "pricePerToken", label: "单份价格", type: "money", required: true, helper: "USDC 使用 6 位精度" },
      { key: "cap", label: "发行额度", type: "tokenAmount", required: true },
      { key: "startTime", label: "开始时间", type: "dateTime", required: true },
      { key: "endTime", label: "结束时间", type: "dateTime", required: true },
    ],
  },
  {
    id: "kyc-review-form",
    pageId: "institution.kyc",
    title: "KYC 审核",
    submitLabel: "提交审核",
    chainActionId: "set-investor-kyc",
    fields: [
      { key: "account", label: "投资者地址", type: "address", required: true, placeholder: "0x..." },
      { key: "status", label: "审核通过", type: "switch", required: true },
      { key: "note", label: "审核备注", type: "textarea", helper: "展示用字段，链上不存储" },
    ],
  },
  {
    id: "dividend-form",
    pageId: "institution.dividend",
    title: "分红注资",
    submitLabel: "注入分红资金",
    chainActionId: "deposit-dividend",
    fields: [
      { key: "assetId", label: "分红资产", type: "select", required: true },
      { key: "amount", label: "USDC 金额", type: "money", required: true },
      { key: "period", label: "收益周期", type: "text", placeholder: "2026-06 租金收益" },
      { key: "note", label: "备注", type: "textarea" },
    ],
  },
  {
    id: "liquidation-form",
    pageId: "institution.exit",
    title: "终局清算",
    submitLabel: "启动清算",
    chainActionId: "initiate-liquidation",
    fields: [
      { key: "assetId", label: "清算资产", type: "select", required: true },
      { key: "totalAuctionProceeds", label: "拍卖回款", type: "money", required: true },
      { key: "description", label: "清算说明", type: "textarea", required: true },
      { key: "riskConfirmed", label: "确认清算后不可恢复", type: "switch", required: true },
    ],
  },
  {
    id: "primary-buy-form",
    pageId: "investor.primaryBuy",
    title: "一级认购",
    submitLabel: "认购份额",
    chainActionId: "buy-primary",
    fields: [
      { key: "assetId", label: "认购资产", type: "select", required: true },
      { key: "rwaAmount", label: "认购份额", type: "tokenAmount", required: true },
      { key: "estimatedCost", label: "预计成本", type: "money", helper: "由 pricePerToken 自动计算" },
    ],
  },
  {
    id: "secondary-order-form",
    pageId: "investor.secondaryTrade",
    title: "二级交易下单",
    submitLabel: "提交订单",
    fields: [
      { key: "side", label: "方向", type: "select", required: true, options: ["买入", "卖出"] },
      { key: "amount", label: "份额", type: "tokenAmount", required: true },
      { key: "priceInUSDC", label: "总价", type: "money", required: true },
      { key: "orderId", label: "订单 ID", type: "number", helper: "买入已有挂单时需要" },
    ],
  },
];

export const tableSpecs: UiTableSpec[] = [
  {
    id: "asset-table",
    pageId: "institution.dashboard",
    title: "资产池列表",
    columns: [
      { key: "name", label: "资产" },
      { key: "token", label: "Token" },
      { key: "value", label: "估值", align: "right" },
      { key: "issued", label: "发行进度", align: "right" },
      { key: "status", label: "状态", align: "center" },
      { key: "nextAction", label: "下一步" },
    ],
  },
  {
    id: "kyc-table",
    pageId: "institution.kyc",
    title: "待审核名单",
    columns: [
      { key: "wallet", label: "钱包地址" },
      { key: "role", label: "角色" },
      { key: "submittedAt", label: "提交时间" },
      { key: "status", label: "状态", align: "center" },
      { key: "action", label: "操作", align: "right" },
    ],
  },
  {
    id: "order-book-table",
    pageId: "investor.secondaryTrade",
    title: "订单簿",
    columns: [
      { key: "side", label: "方向" },
      { key: "price", label: "价格", align: "right" },
      { key: "amount", label: "份额", align: "right" },
      { key: "owner", label: "挂单方" },
      { key: "action", label: "操作", align: "right" },
    ],
  },
  {
    id: "dividend-history-table",
    pageId: "investor.claimDividend",
    title: "分红记录",
    columns: [
      { key: "asset", label: "资产" },
      { key: "period", label: "周期" },
      { key: "amount", label: "金额", align: "right" },
      { key: "txHash", label: "交易 Hash" },
      { key: "status", label: "状态", align: "center" },
    ],
  },
];

export const uiStateChecklist = [
  "wallet.disconnected",
  "wallet.connected",
  "network.wrong",
  "identity.unregistered",
  "kyc.pending",
  "kyc.approved",
  "balance.insufficient",
  "allowance.insufficient",
  "tx.waitingSignature",
  "tx.pending",
  "tx.success",
  "tx.failed",
  "asset.primaryLive",
  "asset.secondaryLive",
  "asset.liquidating",
  "asset.closed",
];

export const componentChecklist = [
  "RoleSwitcher",
  "SidebarNav",
  "WalletBar",
  "AssetSelector",
  "AssetSummaryPanel",
  "MetricTile",
  "StatusBadge",
  "ContractActionPanel",
  "DataTable",
  "TxStatusDrawer",
  "RiskNotice",
];

export const demoStoryline = [
  "机构连接钱包并注册信托机构身份",
  "机构审核投资者 KYC",
  "机构创建房产 RWA 资产池",
  "机构开启一级发行",
  "用户认购 RWA 份额",
  "用户在二级市场挂单或买入",
  "机构注入租金分红",
  "用户领取分红",
  "机构启动终局清算",
  "用户接收清算资金并销毁份额",
];
