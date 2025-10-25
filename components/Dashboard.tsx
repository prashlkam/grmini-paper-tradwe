import React, { useState, useMemo, useCallback, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Header from './Header';
import Portfolio from './Portfolio';
import Analytics from './Analytics';
import TradeModal from './TradeModal';
import SettingsModal from './SettingsModal';
import { Security, TradeType } from '../types';
import { SECURITIES } from '../constants';
import { PieChartIcon, TrendingUpIcon } from './icons';

// Create a cache for faster lookups
(window as any).SECURITIES_CACHE = SECURITIES;

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [isTradeModalOpen, setTradeModalOpen] = useState(false);
  const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);
  const [selectedSecurity, setSelectedSecurity] = useState<Security | null>(null);
  const [tradeType, setTradeType] = useState<TradeType>(TradeType.BUY);
  const { dispatch } = useContext(AppContext);

  const handleTradeAction = useCallback((security: Security, type: TradeType) => {
    setSelectedSecurity(security);
    setTradeType(type);
    setTradeModalOpen(true);
  }, []);
  
  const handleExecuteTrade = (quantity: number) => {
    if (selectedSecurity && quantity > 0) {
      dispatch({
        type: 'ADD_TRADE',
        payload: {
          id: new Date().toISOString(),
          securityId: selectedSecurity.id,
          type: tradeType,
          quantity,
          price: selectedSecurity.price,
          timestamp: Date.now(),
        }
      });
      setTradeModalOpen(false);
      setSelectedSecurity(null);
    }
  };

  const handleOpenSettings = useCallback(() => setSettingsModalOpen(true), []);
  const handleCloseSettings = useCallback(() => setSettingsModalOpen(false), []);
  
  const handleReset = () => {
      dispatch({ type: 'RESET_BALANCE' });
      handleCloseSettings();
  };


  const tabContent = useMemo(() => {
    if (activeTab === 'portfolio') {
      return <Portfolio onTrade={handleTradeAction} />;
    }
    if (activeTab === 'analytics') {
      return <Analytics />;
    }
    return null;
  }, [activeTab, handleTradeAction]);

  const navItems = [
    { id: 'portfolio', label: 'Portfolio', icon: <PieChartIcon className="w-5 h-5 mr-2" /> },
    { id: 'analytics', label: 'Analytics & AI', icon: <TrendingUpIcon className="w-5 h-5 mr-2" /> },
  ];

  return (
    <div className="bg-gray-900 min-h-screen">
      <Header onOpenSettings={handleOpenSettings} />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-b border-gray-700 mb-6">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`${
                    activeTab === item.id
                      ? 'border-indigo-500 text-indigo-400'
                      : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          {tabContent}
        </div>
      </main>
      {isTradeModalOpen && selectedSecurity && (
        <TradeModal
          isOpen={isTradeModalOpen}
          onClose={() => setTradeModalOpen(false)}
          security={selectedSecurity}
          tradeType={tradeType}
          onExecute={handleExecuteTrade}
        />
      )}
      {isSettingsModalOpen && (
          <SettingsModal
            isOpen={isSettingsModalOpen}
            onClose={handleCloseSettings}
            onReset={handleReset}
          />
      )}
    </div>
  );
};

export default Dashboard;
