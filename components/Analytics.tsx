import React, { useMemo, useContext, useState, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AppContext } from '../context/AppContext';
import { generateRecommendations } from '../services/geminiService';
import { BotIcon } from './icons';
import { SECURITIES } from '../constants';
import { Security } from '../types';

const securityMap = new Map<string, Security>();
SECURITIES.forEach(sec => securityMap.set(sec.id, sec));

const Analytics: React.FC = () => {
    const { state } = useContext(AppContext);
    const [aiRecommendations, setAiRecommendations] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const securityPnl = useMemo(() => {
        const pnlMap: { [key: string]: { realizedPnl: number, ticker: string } } = {};
        
        state.tradeHistory.forEach(trade => {
            const security = securityMap.get(trade.securityId);
            if (!security) return;

            if (!pnlMap[trade.securityId]) {
                pnlMap[trade.securityId] = { realizedPnl: 0, ticker: security.ticker };
            }

            if (trade.type === 'SELL') {
                // Simplified PnL calculation - for a real app, this would be more complex (FIFO etc)
                const buyTrades = state.tradeHistory.filter(t => t.securityId === trade.securityId && t.type === 'BUY');
                const avgBuyPrice = buyTrades.reduce((acc, t) => acc + t.price, 0) / buyTrades.length || 0;
                
                if (avgBuyPrice > 0) {
                     pnlMap[trade.securityId].realizedPnl += (trade.price - avgBuyPrice) * trade.quantity;
                }
            }
        });

        return Object.values(pnlMap).filter(p => p.realizedPnl !== 0);
    }, [state.tradeHistory]);
    
    const overallPnl = useMemo(() => {
      const realized = securityPnl.reduce((sum, item) => sum + item.realizedPnl, 0);
      
      const unrealized = state.portfolio.reduce((sum, holding) => {
        const security = securityMap.get(holding.securityId);
        if (!security) return sum;
        return sum + (security.price * holding.quantity - holding.averagePrice * holding.quantity);
      }, 0);
      
      return { realized, unrealized, total: realized + unrealized };
    }, [securityPnl, state.portfolio]);


    const handleGetRecommendations = useCallback(async () => {
        setIsLoading(true);
        setAiRecommendations('');
        const result = await generateRecommendations(state.portfolio, state.tradeHistory);
        setAiRecommendations(result);
        setIsLoading(false);
    }, [state.portfolio, state.tradeHistory]);
    
    const formattedAiResponse = useMemo(() => {
        if (!aiRecommendations) return null;
        return aiRecommendations.split('\n').map((line, index) => {
            if (line.startsWith('* **') || line.startsWith('**') || /^\d+\./.test(line)) {
                return <p key={index} className="font-bold my-2">{line.replace(/\*/g, '')}</p>;
            }
            return <p key={index}>{line}</p>;
        });
    }, [aiRecommendations]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4">Performance Overview</h2>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <p className="text-gray-400 text-sm">Realized P/L</p>
                            <p className={`text-lg font-semibold ${overallPnl.realized >= 0 ? 'text-green-400' : 'text-red-400'}`}>₹{overallPnl.realized.toFixed(2)}</p>
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm">Unrealized P/L</p>
                            <p className={`text-lg font-semibold ${overallPnl.unrealized >= 0 ? 'text-green-400' : 'text-red-400'}`}>₹{overallPnl.unrealized.toFixed(2)}</p>
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm">Total P/L</p>
                            <p className={`text-lg font-bold ${overallPnl.total >= 0 ? 'text-green-400' : 'text-red-400'}`}>₹{overallPnl.total.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4">Realized Profit & Loss by Security</h2>
                    {securityPnl.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={securityPnl} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                                <XAxis dataKey="ticker" stroke="#A0AEC0" />
                                <YAxis stroke="#A0AEC0" />
                                <Tooltip contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }} />
                                <Legend />
                                <Bar dataKey="realizedPnl" name="P/L (₹)" fill="#4299E1" />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : <p className="text-gray-400 text-center py-8">No trading history to display analytics.</p>}
                </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg lg:col-span-1 flex flex-col">
                <h2 className="text-xl font-bold mb-4 flex items-center"><BotIcon className="w-6 h-6 mr-2 text-indigo-400"/> AI Trading Recommendations</h2>
                <div className="flex-grow overflow-y-auto pr-2 space-y-4 bg-gray-900/50 p-4 rounded-md min-h-[300px]">
                    {isLoading && <div className="text-center"><p className="text-indigo-400 animate-pulse">Gemini is analyzing your trades...</p></div>}
                    {aiRecommendations && <div className="text-gray-300 text-sm leading-relaxed">{formattedAiResponse}</div>}
                    {!isLoading && !aiRecommendations && <p className="text-gray-500 text-center mt-10">Click the button below to get personalized trading ideas based on your activity.</p>}
                </div>
                <button 
                    onClick={handleGetRecommendations} 
                    disabled={isLoading}
                    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded transition-colors flex items-center justify-center"
                >
                    {isLoading ? 'Generating...' : 'Get Recommendations'}
                </button>
            </div>
        </div>
    );
};

export default Analytics;
