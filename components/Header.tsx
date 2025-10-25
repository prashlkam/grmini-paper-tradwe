import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { TrendingUpIcon, RefreshCwIcon } from './icons';

interface HeaderProps {
    onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenSettings }) => {
  const { state } = useContext(AppContext);
  const { user, balance, portfolio } = state;
  
  const portfolioValue = portfolio.reduce((acc, item) => {
    // In a real app, you'd fetch current prices. Here we use constant prices.
    const security = (window as any).SECURITIES_CACHE.find(s => s.id === item.securityId);
    return acc + (security ? security.price * item.quantity : 0);
  }, 0);

  const totalValue = balance + portfolioValue;

  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-20 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="p-2 bg-indigo-500 rounded-lg">
              <TrendingUpIcon className="h-6 w-6 text-white" />
            </div>
            <span className="ml-3 text-xl font-bold text-white">Gemini Paper Trader</span>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-right">
                <p className="text-sm text-gray-400">Total Value</p>
                <p className="font-semibold text-lg text-white">₹{totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
            <div className="text-right">
                <p className="text-sm text-gray-400">Available Funds</p>
                <p className="font-semibold text-lg text-green-400">₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
             <div className="flex items-center space-x-4">
                 <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-white">
                     {user?.name.charAt(0).toUpperCase()}
                 </div>
                 <span className="text-white font-medium">{user?.name}</span>
             </div>
             <button onClick={onOpenSettings} className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition">
                <RefreshCwIcon className="h-5 w-5"/>
             </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
