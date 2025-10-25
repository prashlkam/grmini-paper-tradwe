import React, { createContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, User, Trade, PortfolioItem } from '../types';
import { INITIAL_BALANCE } from '../constants';

type Action =
  | { type: 'REGISTER'; payload: User }
  | { type: 'ADD_TRADE'; payload: Trade }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'RESET_BALANCE' }
  | { type: 'SET_STATE'; payload: AppState };

const initialState: AppState = {
  isAuthenticated: false,
  user: null,
  balance: INITIAL_BALANCE,
  portfolio: [],
  favorites: [],
  tradeHistory: [],
};

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'REGISTER':
      return { ...state, isAuthenticated: true, user: action.payload };
    case 'ADD_TRADE': {
        const trade = action.payload;
        const cost = trade.price * trade.quantity;
        let newBalance = state.balance;
        let newPortfolio = [...state.portfolio];

        if (trade.type === 'BUY') {
            if (state.balance < cost) {
                alert("Insufficient funds!");
                return state;
            }
            newBalance -= cost;
            const existingItemIndex = newPortfolio.findIndex(p => p.securityId === trade.securityId);
            if (existingItemIndex > -1) {
                const existingItem = newPortfolio[existingItemIndex];
                const totalQuantity = existingItem.quantity + trade.quantity;
                const totalCost = (existingItem.averagePrice * existingItem.quantity) + cost;
                existingItem.averagePrice = totalCost / totalQuantity;
                existingItem.quantity = totalQuantity;
            } else {
                newPortfolio.push({ securityId: trade.securityId, quantity: trade.quantity, averagePrice: trade.price });
            }
        } else { // SELL
            const existingItemIndex = newPortfolio.findIndex(p => p.securityId === trade.securityId);
            if (existingItemIndex === -1 || newPortfolio[existingItemIndex].quantity < trade.quantity) {
                alert("Not enough holdings to sell!");
                return state;
            }
            newBalance += cost;
            const existingItem = newPortfolio[existingItemIndex];
            existingItem.quantity -= trade.quantity;
            if (existingItem.quantity === 0) {
                newPortfolio = newPortfolio.filter(p => p.securityId !== trade.securityId);
            }
        }
        return { ...state, balance: newBalance, portfolio: newPortfolio, tradeHistory: [trade, ...state.tradeHistory]};
    }
    case 'TOGGLE_FAVORITE': {
      const securityId = action.payload;
      const isFavorite = state.favorites.includes(securityId);
      const newFavorites = isFavorite
        ? state.favorites.filter(id => id !== securityId)
        : [...state.favorites, securityId];
      return { ...state, favorites: newFavorites };
    }
    case 'RESET_BALANCE':
      return { ...state, balance: INITIAL_BALANCE, portfolio: [], tradeHistory: [] };
    case 'SET_STATE':
        return action.payload;
    default:
      return state;
  }
};

export const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const AppProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    try {
      const localData = localStorage.getItem('paperTraderState');
      if (localData) {
        dispatch({ type: 'SET_STATE', payload: JSON.parse(localData) });
      }
    } catch (error) {
      console.error("Could not load state from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('paperTraderState', JSON.stringify(state));
    } catch (error) {
      console.error("Could not save state to localStorage", error);
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
