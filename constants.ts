import { Security, SecurityType } from './types';

export const INITIAL_BALANCE = 1000000;

export const SECURITIES: Security[] = [
  // Stocks
  { id: '1', ticker: 'RELIANCE', name: 'Reliance Industries', type: SecurityType.STOCK, price: 2850.55, change: 12.30, changePercent: 0.43 },
  { id: '2', ticker: 'TCS', name: 'Tata Consultancy Services', type: SecurityType.STOCK, price: 3805.10, change: -25.75, changePercent: -0.67 },
  { id: '3', ticker: 'HDFCBANK', name: 'HDFC Bank', type: SecurityType.STOCK, price: 1680.70, change: 5.15, changePercent: 0.31 },
  { id: '4', ticker: 'INFY', name: 'Infosys', type: SecurityType.STOCK, price: 1550.25, change: -10.90, changePercent: -0.70 },
  { id: '5', ticker: 'ICICIBANK', name: 'ICICI Bank', type: SecurityType.STOCK, price: 1155.80, change: 8.40, changePercent: 0.73 },

  // Derivatives
  { id: '6', ticker: 'NIFTY 22000 CE', name: 'NIFTY 22000 Call Option', type: SecurityType.DERIVATIVE, price: 150.25, change: 15.50, changePercent: 11.51 },
  { id: '7', ticker: 'BANKNIFTY 48000 PE', name: 'BANKNIFTY 48000 Put Option', type: SecurityType.DERIVATIVE, price: 210.80, change: -20.10, changePercent: -8.70 },
  { id: '8', ticker: 'RELIANCE FUT', name: 'Reliance Industries Future', type: SecurityType.DERIVATIVE, price: 2860.00, change: 11.80, changePercent: 0.41 },

  // Mutual Funds
  { id: '9', ticker: 'NIFTYBEES', name: 'Nippon India ETF Nifty 50 BeES', type: SecurityType.MUTUAL_FUND, price: 245.50, change: 1.20, changePercent: 0.49 },
  { id: '10', ticker: 'PARAGPARIQ', name: 'Parag Parikh Flexi Cap Fund', type: SecurityType.MUTUAL_FUND, price: 75.30, change: 0.45, changePercent: 0.60 },

  // Crypto
  { id: '11', ticker: 'BTC-INR', name: 'Bitcoin', type: SecurityType.CRYPTO, price: 5800000.00, change: 150000.00, changePercent: 2.65 },
  { id: '12', ticker: 'ETH-INR', name: 'Ethereum', type: SecurityType.CRYPTO, price: 315000.00, change: -5000.00, changePercent: -1.56 },
  { id: '13', ticker: 'DOGE-INR', name: 'Dogecoin', type: SecurityType.CRYPTO, price: 13.50, change: 0.75, changePercent: 5.88 },
];
