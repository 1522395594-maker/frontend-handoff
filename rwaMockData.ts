export type RwaAssetStatus =
  | "draft"
  | "onchain"
  | "primary"
  | "secondary"
  | "dividend"
  | "liquidating"
  | "closed";

export type RwaAssetView = {
  id: string;
  name: string;
  symbol: string;
  category: string;
  location: string;
  trustCompany: string;
  tokenAddress: `0x${string}`;
  hubAddress: `0x${string}`;
  primaryMarketAddress: `0x${string}`;
  secondaryMarketAddress: `0x${string}`;
  totalSupply: string;
  issueProgress: number;
  pricePerTokenUSDC: string;
  expectedYield: string;
  status: RwaAssetStatus;
  nextAction: string;
};

export type InvestorHoldingView = {
  assetId: string;
  symbol: string;
  shares: string;
  marketValueUSDC: string;
  claimableDividendUSDC: string;
  exitReceivableUSDC: string;
};

export type OtcOrderView = {
  orderId: number;
  assetId: string;
  side: "buy" | "sell";
  seller: `0x${string}`;
  amount: string;
  priceInUSDC: string;
  active: boolean;
};

export const demoAddresses = {
  trustCompany: "0xA91F00000000000000000000000000000000TRST" as `0x${string}`,
  userA: "0x71A2000000000000000000000000000000009F03" as `0x${string}`,
  userB: "0xB82300000000000000000000000000000016CC" as `0x${string}`,
};

export const demoAssets: RwaAssetView[] = [
  {
    id: "xingwan-apartment",
    name: "星湾长租公寓",
    symbol: "RWA-XW1",
    category: "房产租金收益权",
    location: "上海 浦东",
    trustCompany: "华安信托",
    tokenAddress: "0x0000000000000000000000000000000000001001",
    hubAddress: "0x0000000000000000000000000000000000002001",
    primaryMarketAddress: "0x0000000000000000000000000000000000003001",
    secondaryMarketAddress: "0x0000000000000000000000000000000000004001",
    totalSupply: "1,000,000",
    issueProgress: 76,
    pricePerTokenUSDC: "1.00",
    expectedYield: "6.8%",
    status: "primary",
    nextAction: "继续一级认购",
  },
  {
    id: "parking-package",
    name: "城市停车位资产包",
    symbol: "RWA-PK2",
    category: "停车位租赁收益",
    location: "杭州 钱江新城",
    trustCompany: "中海信托",
    tokenAddress: "0x0000000000000000000000000000000000001002",
    hubAddress: "0x0000000000000000000000000000000000002002",
    primaryMarketAddress: "0x0000000000000000000000000000000000003002",
    secondaryMarketAddress: "0x0000000000000000000000000000000000004002",
    totalSupply: "600,000",
    issueProgress: 100,
    pricePerTokenUSDC: "1.04",
    expectedYield: "5.9%",
    status: "secondary",
    nextAction: "监控二级挂单",
  },
  {
    id: "solar-farm",
    name: "西北光伏电站包",
    symbol: "RWA-SL3",
    category: "绿色电费收益",
    location: "甘肃 酒泉",
    trustCompany: "国信信托",
    tokenAddress: "0x0000000000000000000000000000000000001003",
    hubAddress: "0x0000000000000000000000000000000000002003",
    primaryMarketAddress: "0x0000000000000000000000000000000000003003",
    secondaryMarketAddress: "0x0000000000000000000000000000000000004003",
    totalSupply: "800,000",
    issueProgress: 100,
    pricePerTokenUSDC: "1.00",
    expectedYield: "8.1%",
    status: "liquidating",
    nextAction: "等待用户赎回清算",
  },
];

export const demoHoldings: InvestorHoldingView[] = [
  {
    assetId: "xingwan-apartment",
    symbol: "RWA-XW1",
    shares: "12,600",
    marketValueUSDC: "12,978",
    claimableDividendUSDC: "8,420",
    exitReceivableUSDC: "0",
  },
  {
    assetId: "parking-package",
    symbol: "RWA-PK2",
    shares: "4,300",
    marketValueUSDC: "4,472",
    claimableDividendUSDC: "3,180",
    exitReceivableUSDC: "0",
  },
  {
    assetId: "solar-farm",
    symbol: "RWA-SL3",
    shares: "6,100",
    marketValueUSDC: "6,100",
    claimableDividendUSDC: "0",
    exitReceivableUSDC: "48,500",
  },
];

export const demoOrders: OtcOrderView[] = [
  {
    orderId: 0,
    assetId: "parking-package",
    side: "sell",
    seller: demoAddresses.userB,
    amount: "9,800",
    priceInUSDC: "10,153",
    active: true,
  },
  {
    orderId: 1,
    assetId: "xingwan-apartment",
    side: "sell",
    seller: demoAddresses.userA,
    amount: "18,000",
    priceInUSDC: "18,504",
    active: true,
  },
];
