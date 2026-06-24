export type RwaRole = "institution" | "investor";

export type ContractName =
  | "RWAComplianceRegistry"
  | "RWATokenFactory"
  | "RWAFractionalToken"
  | "RWADistributionHub"
  | "RWAPrimaryMarket"
  | "RWASecondaryMarket"
  | "MockUSDC";

export type ContractAddressBook = Record<ContractName, `0x${string}`>;

export const roleEnum = {
  none: 0,
  investor: 1,
  trustCompany: 2,
} as const;

export const chainConfig = {
  chainName: "Sepolia",
  stablecoinSymbol: "MockUSDC",
  rwaDecimals: 18,
  usdcDecimals: 6,
};

export const contractAddresses: ContractAddressBook = {
  RWAComplianceRegistry: "0x0000000000000000000000000000000000000000",
  RWATokenFactory: "0x0000000000000000000000000000000000000000",
  RWAFractionalToken: "0x0000000000000000000000000000000000000000",
  RWADistributionHub: "0x0000000000000000000000000000000000000000",
  RWAPrimaryMarket: "0x0000000000000000000000000000000000000000",
  RWASecondaryMarket: "0x0000000000000000000000000000000000000000",
  MockUSDC: "0x0000000000000000000000000000000000000000",
};

export const humanReadableAbi = {
  RWAComplianceRegistry: [
    "function register(uint8 role)",
    "function registerFor(address account, uint8 role)",
    "function setRole(address account, uint8 role)",
    "function setKYCStatus(address account, bool status)",
    "function batchSetKYCStatus(address[] accounts, bool status)",
    "function isEligible(address account) view returns (bool)",
    "function isEligibleInvestor(address account) view returns (bool)",
    "function isEligibleTrustCompany(address account) view returns (bool)",
    "function roles(address account) view returns (uint8)",
    "function isKYCVerified(address account) view returns (bool)",
  ],
  RWATokenFactory: [
    "function createAsset(string name, string symbol, uint256 initialSupply) returns (address tokenAddress, address hubAddress)",
    "function claimInitialSupply(address tokenAddress)",
    "function updateConfiguration(address complianceRegistry, address stablecoin)",
    "function tokenIssuer(address tokenAddress) view returns (address)",
    "function complianceRegistry() view returns (address)",
    "function stablecoin() view returns (address)",
    "event AssetDeployed(address indexed trustCompany, address tokenAddress, address hubAddress, string name, string symbol, uint256 initialSupply)",
  ],
  RWAFractionalToken: [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address account) view returns (uint256)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function approve(address spender, uint256 amount) returns (bool)",
    "function transfer(address to, uint256 amount) returns (bool)",
    "function transferFrom(address from, address to, uint256 amount) returns (bool)",
    "function distributionHub() view returns (address)",
    "function complianceRegistry() view returns (address)",
  ],
  RWADistributionHub: [
    "function depositDividend(uint256 amount)",
    "function claimDividend()",
    "function initiateTerminalLiquidation(uint256 totalAuctionProceeds)",
    "function liquidateAndBurn()",
    "function isLiquidated() view returns (bool)",
    "function accumulatedRewardPerShare() view returns (uint256)",
    "function accumulatedDividends(address user) view returns (uint256)",
    "function rewardDebt(address user) view returns (uint256)",
    "function terminalAuctionProceeds() view returns (uint256)",
    "function rwaTokenTotalSupply() view returns (uint256)",
    "event DividendDeposited(address indexed sender, uint256 amount)",
    "event DividendClaimed(address indexed user, uint256 amount)",
    "event LiquidationInitiated(uint256 totalAuctionProceeds, uint256 snapshotTotalSupply)",
    "event Liquidated(address indexed user, uint256 tokenAmount, uint256 payoutAmount)",
  ],
  RWAPrimaryMarket: [
    "function startSubscription(uint256 pricePerToken, uint256 cap, uint256 startTime, uint256 endTime)",
    "function buyInPrimary(uint256 rwaAmount)",
    "function withdrawRaisedUSDC()",
    "function reclaimUnsoldTokens()",
    "function burnUnsoldTokens()",
    "function trustCompany() view returns (address)",
    "function pricePerToken() view returns (uint256)",
    "function cap() view returns (uint256)",
    "function startTime() view returns (uint256)",
    "function endTime() view returns (uint256)",
    "function totalSold() view returns (uint256)",
    "function totalRaised() view returns (uint256)",
    "function isStarted() view returns (bool)",
  ],
  RWASecondaryMarket: [
    "function listOrder(uint256 amount, uint256 priceInUSDC) returns (uint256)",
    "function cancelOrder(uint256 orderId)",
    "function fillOrder(uint256 orderId)",
    "function nextOrderId() view returns (uint256)",
    "function orders(uint256 orderId) view returns (address seller, uint256 amount, uint256 priceInUSDC, bool active)",
    "event OrderListed(uint256 indexed orderId, address indexed seller, uint256 amount, uint256 priceInUSDC)",
    "event OrderFilled(uint256 indexed orderId, address indexed buyer, address indexed seller, uint256 amount, uint256 priceInUSDC)",
    "event OrderCancelled(uint256 indexed orderId, address indexed seller)",
  ],
  MockUSDC: [
    "function mint(address to, uint256 amount)",
    "function decimals() view returns (uint8)",
    "function balanceOf(address account) view returns (uint256)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function approve(address spender, uint256 amount) returns (bool)",
    "function transfer(address to, uint256 amount) returns (bool)",
    "function transferFrom(address from, address to, uint256 amount) returns (bool)",
  ],
} as const satisfies Record<ContractName, readonly string[]>;

export const contractDescriptions: Record<ContractName, string> = {
  RWAComplianceRegistry: "角色注册、KYC 白名单和合规查询。",
  RWATokenFactory: "信托公司一键部署 RWA 份额代币和分红清算中心。",
  RWAFractionalToken: "RWA 碎片化 ERC20 份额，转账前校验 KYC 并通知分红中心。",
  RWADistributionHub: "租金分红、影子增量算法、终局清算和代币销毁。",
  RWAPrimaryMarket: "一级发行认购、募集 USDC、回收或销毁未售代币。",
  RWASecondaryMarket: "二级市场 OTC 挂单、撤单和 DVP 原子化成交。",
  MockUSDC: "测试用稳定币，6 位精度，方便演示资金流。",
};
