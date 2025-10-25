export enum SecurityType {
  STOCK = 'Stock',
  DERIVATIVE = 'Derivative',
  MUTUAL_FUND = 'Mutual Fund',
  CRYPTO = 'Crypto',
}

export interface Security {
  id: string;
  ticker: string;
  name: string;
  type: SecurityType;
  price: number;
  change: number;
  changePercent: number;
}

export interface PortfolioItem {
  securityId: string;
  quantity: number;
  averagePrice: number;
}

export enum TradeType {
    BUY = 'BUY',
    SELL = 'SELL',
}

export interface Trade {
  id: string;
  securityId: string;
  type: TradeType;
  quantity: number;
  price: number;
  timestamp: number;
}

export interface User {
  name: string;
}

export interface AppState {
  isAuthenticated: boolean;
  user: User | null;
  balance: number;
  portfolio: PortfolioItem[];
  favorites: string[]; // array of security IDs
  tradeHistory: Trade[];
}
