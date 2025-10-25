import React, { useState, useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { Security, TradeType, PortfolioItem, Trade } from '../types';
import { StarIcon } from './icons';
import { SECURITIES } from '../constants';

interface PortfolioProps {
  onTrade: (security: Security, type: TradeType) => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ onTrade }) => {
  const [activeSubTab, setActiveSubTab] = useState('holdings');
  const [searchTerm, setSearchTerm] = useState('');
  const { state, dispatch } = useContext(AppContext);

  const securityMap = useMemo(() => {
    const map = new Map<string, Security>();
    SECURITIES.forEach(sec => map.set(sec.id, sec));
    return map;
  }, []);

  const handleToggleFavorite = (securityId: string) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: securityId });
  };

  const filteredSecurities = useMemo(() => {
    if (!searchTerm) return [];
    return SECURITIES.filter(sec =>
      sec.ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sec.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const renderHoldings = () => (
    <div className="space-y-4">
      {state.portfolio.length > 0 ? state.portfolio.map(item => {
        const security = securityMap.get(item.securityId);
        if (!security) return null;
        const currentValue = item.quantity * security.price;
        const investedValue = item.quantity * item.averagePrice;
        const pnl = currentValue - investedValue;
        const pnlPercent = (pnl / investedValue) * 100;
        return (
          <div key={item.securityId} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center transition hover:bg-gray-700/50">
            <div>
              <h3 className="font-bold text-lg text-white">{security.ticker} <span className="text-xs font-normal text-gray-400">{security.name}</span></h3>
              <p className="text-sm text-gray-400">Qty: {item.quantity} · Avg: ₹{item.averagePrice.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className={`font-semibold ${pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {pnl >= 0 ? '+' : ''}₹{pnl.toFixed(2)} ({pnlPercent.toFixed(2)}%)
              </p>
              <p className="text-sm text-gray-300">LTP: ₹{security.price.toFixed(2)}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => onTrade(security, TradeType.BUY)} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition">Buy</button>
              <button onClick={() => onTrade(security, TradeType.SELL)} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition">Sell</button>
            </div>
          </div>
        );
      }) : <p className="text-gray-400 text-center py-8">You have no active positions.</p>}
    </div>
  );

  const renderList = (securityIds: string[]) => (
    <div className="space-y-2">
      {securityIds.length > 0 ? securityIds.map(id => {
        const security = securityMap.get(id);
        if (!security) return null;
        return (
          <div key={id} className="bg-gray-800 p-3 rounded-lg flex justify-between items-center transition hover:bg-gray-700/50">
            <div>
              <h3 className="font-bold text-md text-white">{security.ticker}</h3>
              <p className="text-xs text-gray-400">{security.name}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-white">₹{security.price.toFixed(2)}</p>
              <p className={`text-sm ${security.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {security.change.toFixed(2)} ({security.changePercent.toFixed(2)}%)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => handleToggleFavorite(id)} className="p-2 rounded-full hover:bg-gray-700 transition">
                <StarIcon className={`w-5 h-5 ${state.favorites.includes(id) ? 'text-yellow-400 fill-current' : 'text-gray-500'}`} />
              </button>
              <button onClick={() => onTrade(security, TradeType.BUY)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded text-sm transition">Trade</button>
            </div>
          </div>
        );
      }) : <p className="text-gray-400 text-center py-8">This list is empty.</p>}
    </div>
  );

  const recentlyTradedIds = useMemo(() => {
    return [...new Set(state.tradeHistory.map(t => t.securityId))].slice(0, 10);
  }, [state.tradeHistory]);

  return (
    <div>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search for stocks, derivatives, crypto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
        {searchTerm && (
          <div className="bg-gray-800 rounded-lg mt-2 max-h-60 overflow-y-auto">
            {filteredSecurities.length > 0 ? filteredSecurities.map(security => (
              <div key={security.id} className="p-3 hover:bg-gray-700 cursor-pointer flex justify-between items-center" onClick={() => onTrade(security, TradeType.BUY)}>
                <div>
                  <span className="font-bold">{security.ticker}</span>
                  <span className="text-sm text-gray-400 ml-2">{security.name}</span>
                </div>
                <span className="text-xs bg-indigo-500 text-white px-2 py-1 rounded-full">{security.type}</span>
              </div>
            )) : <p className="p-3 text-gray-400">No results found.</p>}
          </div>
        )}
      </div>

      <div className="flex space-x-4 border-b border-gray-700 mb-4">
        <button onClick={() => setActiveSubTab('holdings')} className={`py-2 px-4 ${activeSubTab === 'holdings' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-gray-400'}`}>Holdings</button>
        <button onClick={() => setActiveSubTab('favorites')} className={`py-2 px-4 ${activeSubTab === 'favorites' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-gray-400'}`}>Favorites</button>
        <button onClick={() => setActiveSubTab('recent')} className={`py-2 px-4 ${activeSubTab === 'recent' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-gray-400'}`}>Recently Traded</button>
      </div>

      {activeSubTab === 'holdings' && renderHoldings()}
      {activeSubTab === 'favorites' && renderList(state.favorites)}
      {activeSubTab === 'recent' && renderList(recentlyTradedIds)}
    </div>
  );
};

export default Portfolio;
