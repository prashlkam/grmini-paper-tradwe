import React, { useState, useContext, useMemo } from 'react';
import { Security, TradeType } from '../types';
import { AppContext } from '../context/AppContext';
import { XIcon } from './icons';

interface TradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  security: Security;
  tradeType: TradeType;
  onExecute: (quantity: number) => void;
}

const TradeModal: React.FC<TradeModalProps> = ({ isOpen, onClose, security, tradeType, onExecute }) => {
  const [currentTradeType, setCurrentTradeType] = useState<TradeType>(tradeType);
  const [quantity, setQuantity] = useState(1);
  const { state } = useContext(AppContext);
  
  const totalAmount = quantity * security.price;
  
  const holding = useMemo(() => 
    state.portfolio.find(p => p.securityId === security.id),
  [state.portfolio, security.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExecute(quantity);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-md p-6 relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition">
            <XIcon className="w-6 h-6" />
        </button>
        
        <h2 className="text-2xl font-bold text-white mb-2">{security.ticker}</h2>
        <p className="text-gray-400 mb-4">{security.name}</p>

        <div className="flex border border-gray-700 rounded-lg p-1 mb-6">
          <button 
            onClick={() => setCurrentTradeType(TradeType.BUY)}
            className={`w-1/2 py-2 text-sm font-semibold rounded-md transition ${currentTradeType === TradeType.BUY ? 'bg-green-600 text-white' : 'text-gray-300'}`}
          >
            BUY
          </button>
          <button 
            onClick={() => setCurrentTradeType(TradeType.SELL)}
            className={`w-1/2 py-2 text-sm font-semibold rounded-md transition ${currentTradeType === TradeType.SELL ? 'bg-red-600 text-white' : 'text-gray-300'}`}
          >
            SELL
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-300 mb-1">Quantity</label>
            <input
              type="number"
              id="quantity"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full p-2 bg-gray-900 border border-gray-700 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Market Price</span>
            <span className="text-white font-medium">₹{security.price.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Total Amount</span>
            <span className="text-white font-bold text-lg">₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
          </div>
           <div className="text-xs text-gray-500 text-center pt-2">
                {currentTradeType === 'BUY' ? `Available Funds: ₹${state.balance.toFixed(2)}` : `Holdings: ${holding?.quantity || 0} units`}
            </div>

          <button 
            type="submit"
            className={`w-full py-3 font-bold rounded-lg transition text-white ${currentTradeType === TradeType.BUY ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
          >
            Execute {currentTradeType}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TradeModal;
