import { roleEnum, type ContractName, type RwaRole } from "./rwaContracts";

export type FrontendModuleId =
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

export type ContractAction = {
  id: string;
  label: string;
  contract: ContractName;
  functionName: string;
  permission: RwaRole | "owner" | "any";
  requiresApproval?: {
    token: ContractName;
    spender: ContractName;
    amountField: string;
  };
  params: Array<{
    name: string;
    type: string;
    uiLabel: string;
    placeholder?: string;
  }>;
  successEvent?: string;
  frontendNote: string;
};

export type FrontendModule = {
  id: FrontendModuleId;
  role: RwaRole;
  menuLabel: string;
  pageTitle: string;
  pageHint: string;
  actions: ContractAction[];
};

export const roleMenus: Record<RwaRole, Array<{ id: FrontendModuleId; label: string }>> = {
  institution: [
    { id: "institution.dashboard", label: "业务总览" },
    { id: "institution.login", label: "登录注册" },
    { id: "institution.kyc", label: "KYC 审核" },
    { id: "institution.assetOnchain", label: "资产上链" },
    { id: "institution.primaryIssue", label: "一级发行" },
    { id: "institution.secondaryManage", label: "二级交易管理" },
    { id: "institution.dividend", label: "发放分红" },
    { id: "institution.exit", label: "资产退出分红" },
  ],
  investor: [
    { id: "investor.dashboard", label: "资产总览" },
    { id: "investor.login", label: "登录注册" },
    { id: "investor.primaryBuy", label: "一级买入" },
    { id: "investor.secondaryTrade", label: "二级交易" },
    { id: "investor.claimDividend", label: "领取分红" },
    { id: "investor.receiveExit", label: "接收退出资产" },
  ],
};

export const frontendModules: FrontendModule[] = [
  {
    id: "institution.login",
    role: "institution",
    menuLabel: "登录注册",
    pageTitle: "机构注册与身份状态",
    pageHint: "信托机构调用 register(Role.TrustCompany)，再由合规管理员完成 KYC。",
    actions: [
      {
        id: "institution-register",
        label: "注册为信托机构",
        contract: "RWAComplianceRegistry",
        functionName: "register",
        permission: "any",
        params: [
          {
            name: "role",
            type: "uint8",
            uiLabel: "角色",
            placeholder: String(roleEnum.trustCompany),
          },
        ],
        successEvent: "RoleRegistered",
        frontendNote: "按钮文案可以显示为“申请机构身份”，参数固定传 2。",
      },
    ],
  },
  {
    id: "institution.kyc",
    role: "institution",
    menuLabel: "KYC 审核",
    pageTitle: "投资者 KYC 审核",
    pageHint: "已通过 KYC 的信托机构可以审核普通 Investor。",
    actions: [
      {
        id: "set-investor-kyc",
        label: "审核投资者 KYC",
        contract: "RWAComplianceRegistry",
        functionName: "setKYCStatus",
        permission: "institution",
        params: [
          { name: "account", type: "address", uiLabel: "投资者地址", placeholder: "0x..." },
          { name: "status", type: "bool", uiLabel: "是否通过", placeholder: "true" },
        ],
        successEvent: "KYCStatusUpdated",
        frontendNote: "机构只能审核 Investor，不能审核 TrustCompany。",
      },
    ],
  },
  {
    id: "institution.assetOnchain",
    role: "institution",
    menuLabel: "资产上链",
    pageTitle: "创建 RWA 资产池",
    pageHint: "Factory 会一键部署 RWAFractionalToken 和 RWADistributionHub。",
    actions: [
      {
        id: "create-asset",
        label: "创建资产",
        contract: "RWATokenFactory",
        functionName: "createAsset",
        permission: "institution",
        params: [
          { name: "name", type: "string", uiLabel: "资产名称", placeholder: "星湾长租公寓" },
          { name: "symbol", type: "string", uiLabel: "Token Symbol", placeholder: "RWA-XW1" },
          { name: "initialSupply", type: "uint256", uiLabel: "初始份额", placeholder: "1000000" },
        ],
        successEvent: "AssetDeployed",
        frontendNote: "资产详情、权属文件、估值报告可以先存在前端或后端数据库，链上只传 name/symbol/supply。",
      },
    ],
  },
  {
    id: "institution.primaryIssue",
    role: "institution",
    menuLabel: "一级发行",
    pageTitle: "开启一级认购",
    pageHint: "先 approve RWA 代币给一级市场合约，再 startSubscription。",
    actions: [
      {
        id: "approve-primary-cap",
        label: "授权发行额度",
        contract: "RWAFractionalToken",
        functionName: "approve",
        permission: "institution",
        params: [
          { name: "spender", type: "address", uiLabel: "PrimaryMarket 地址" },
          { name: "amount", type: "uint256", uiLabel: "发行额度" },
        ],
        frontendNote: "这是 startSubscription 前置步骤。",
      },
      {
        id: "start-subscription",
        label: "开启认购",
        contract: "RWAPrimaryMarket",
        functionName: "startSubscription",
        permission: "institution",
        params: [
          { name: "pricePerToken", type: "uint256", uiLabel: "单份价格 USDC(6位)", placeholder: "1000000" },
          { name: "cap", type: "uint256", uiLabel: "硬顶份额(18位)" },
          { name: "startTime", type: "uint256", uiLabel: "开始时间戳" },
          { name: "endTime", type: "uint256", uiLabel: "结束时间戳" },
        ],
        requiresApproval: {
          token: "RWAFractionalToken",
          spender: "RWAPrimaryMarket",
          amountField: "cap",
        },
        successEvent: "SubscriptionStarted",
        frontendNote: "价格是 USDC 6 位精度，份额是 RWA 18 位精度。",
      },
    ],
  },
  {
    id: "institution.dividend",
    role: "institution",
    menuLabel: "发放分红",
    pageTitle: "收益注资分红",
    pageHint: "先 approve MockUSDC 给 Hub，再 depositDividend。",
    actions: [
      {
        id: "deposit-dividend",
        label: "注入分红资金",
        contract: "RWADistributionHub",
        functionName: "depositDividend",
        permission: "institution",
        params: [{ name: "amount", type: "uint256", uiLabel: "USDC 金额(6位)" }],
        requiresApproval: {
          token: "MockUSDC",
          spender: "RWADistributionHub",
          amountField: "amount",
        },
        successEvent: "DividendDeposited",
        frontendNote: "后端会更新 accumulatedRewardPerShare，用户随后 claimDividend。",
      },
    ],
  },
  {
    id: "institution.exit",
    role: "institution",
    menuLabel: "资产退出分红",
    pageTitle: "终局清算",
    pageHint: "启动清算后资产转账锁死，用户只能赎回销毁。",
    actions: [
      {
        id: "initiate-liquidation",
        label: "启动终局清算",
        contract: "RWADistributionHub",
        functionName: "initiateTerminalLiquidation",
        permission: "institution",
        params: [{ name: "totalAuctionProceeds", type: "uint256", uiLabel: "拍卖回款 USDC(6位)" }],
        requiresApproval: {
          token: "MockUSDC",
          spender: "RWADistributionHub",
          amountField: "totalAuctionProceeds",
        },
        successEvent: "LiquidationInitiated",
        frontendNote: "UI 需要强提示：清算启动后该资产不可再转账。",
      },
    ],
  },
  {
    id: "investor.login",
    role: "investor",
    menuLabel: "登录注册",
    pageTitle: "用户注册与 KYC 状态",
    pageHint: "投资者调用 register(Role.Investor)，等待机构或管理员审核。",
    actions: [
      {
        id: "investor-register",
        label: "注册为投资者",
        contract: "RWAComplianceRegistry",
        functionName: "register",
        permission: "any",
        params: [
          {
            name: "role",
            type: "uint8",
            uiLabel: "角色",
            placeholder: String(roleEnum.investor),
          },
        ],
        successEvent: "RoleRegistered",
        frontendNote: "按钮文案可以显示为“申请投资者身份”，参数固定传 1。",
      },
    ],
  },
  {
    id: "investor.primaryBuy",
    role: "investor",
    menuLabel: "一级买入",
    pageTitle: "一级市场认购",
    pageHint: "先 approve MockUSDC 给一级市场合约，再 buyInPrimary。",
    actions: [
      {
        id: "buy-primary",
        label: "一级认购",
        contract: "RWAPrimaryMarket",
        functionName: "buyInPrimary",
        permission: "investor",
        params: [{ name: "rwaAmount", type: "uint256", uiLabel: "认购份额(18位)" }],
        requiresApproval: {
          token: "MockUSDC",
          spender: "RWAPrimaryMarket",
          amountField: "usdcCost",
        },
        successEvent: "TokenPurchased",
        frontendNote: "前端需要用 pricePerToken 计算 usdcCost，并提醒用户先授权 USDC。",
      },
    ],
  },
  {
    id: "investor.secondaryTrade",
    role: "investor",
    menuLabel: "二级交易",
    pageTitle: "二级市场 OTC",
    pageHint: "卖出走 listOrder，买入走 fillOrder。",
    actions: [
      {
        id: "list-order",
        label: "挂牌卖出",
        contract: "RWASecondaryMarket",
        functionName: "listOrder",
        permission: "investor",
        params: [
          { name: "amount", type: "uint256", uiLabel: "卖出份额(18位)" },
          { name: "priceInUSDC", type: "uint256", uiLabel: "总价 USDC(6位)" },
        ],
        requiresApproval: {
          token: "RWAFractionalToken",
          spender: "RWASecondaryMarket",
          amountField: "amount",
        },
        successEvent: "OrderListed",
        frontendNote: "挂单不托管代币，但必须检查 balance 和 allowance。",
      },
      {
        id: "fill-order",
        label: "买入挂单",
        contract: "RWASecondaryMarket",
        functionName: "fillOrder",
        permission: "investor",
        params: [{ name: "orderId", type: "uint256", uiLabel: "订单 ID" }],
        requiresApproval: {
          token: "MockUSDC",
          spender: "RWASecondaryMarket",
          amountField: "priceInUSDC",
        },
        successEvent: "OrderFilled",
        frontendNote: "成交时 USDC 和 RWA 份额在同一笔交易中 DVP 交割。",
      },
    ],
  },
  {
    id: "investor.claimDividend",
    role: "investor",
    menuLabel: "领取分红",
    pageTitle: "领取历史分红",
    pageHint: "用户主动 claimDividend 收割已累积收益。",
    actions: [
      {
        id: "claim-dividend",
        label: "领取分红",
        contract: "RWADistributionHub",
        functionName: "claimDividend",
        permission: "investor",
        params: [],
        successEvent: "DividendClaimed",
        frontendNote: "可领取金额读取 accumulatedDividends(user) 并结合当前余额估算。",
      },
    ],
  },
  {
    id: "investor.receiveExit",
    role: "investor",
    menuLabel: "接收退出资产",
    pageTitle: "清算赎回",
    pageHint: "清算启动后用户调用 liquidateAndBurn 领取清算款。",
    actions: [
      {
        id: "liquidate-and-burn",
        label: "接收清算资金",
        contract: "RWADistributionHub",
        functionName: "liquidateAndBurn",
        permission: "investor",
        params: [],
        successEvent: "Liquidated",
        frontendNote: "会销毁用户全部 RWA 份额，并支付清算款 + 未领取分红。",
      },
    ],
  },
];

export function getModulesByRole(role: RwaRole) {
  return frontendModules.filter((module) => module.role === role);
}

export function getActionsByModule(moduleId: FrontendModuleId) {
  return frontendModules.find((module) => module.id === moduleId)?.actions ?? [];
}
