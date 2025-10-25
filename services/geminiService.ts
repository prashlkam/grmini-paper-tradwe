import { GoogleGenAI } from "@google/genai";
import { PortfolioItem, Security, Trade } from '../types';
import { SECURITIES } from '../constants';

export const generateRecommendations = async (portfolio: PortfolioItem[], tradeHistory: Trade[]): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key not found. Please configure your environment variables.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const portfolioDetails = portfolio.map(item => {
        const security = SECURITIES.find(s => s.id === item.securityId);
        return `${item.quantity} units of ${security?.ticker} at an average price of ${item.averagePrice.toFixed(2)}`;
    }).join(', ');

    const tradeHistoryDetails = tradeHistory.slice(0, 5).map(trade => {
        const security = SECURITIES.find(s => s.id === trade.securityId);
        return `${trade.type} ${trade.quantity} units of ${security?.ticker} at ${trade.price.toFixed(2)}`;
    }).join(', ');

    const prompt = `
      You are an expert financial analyst for the Indian market, providing paper trading recommendations.
      Analyze the user's current portfolio and recent trading activity to suggest three potential new trades.
      The suggestions can be in Indian Stocks, Derivatives (Futures & Options), Mutual Funds, or Crypto.
      Provide a brief rationale for each suggestion.

      User's Current Portfolio:
      ${portfolioDetails || 'No active positions.'}

      User's 5 Most Recent Trades:
      ${tradeHistoryDetails || 'No recent trades.'}

      Market Context: Assume current Indian market conditions are moderately bullish with volatility in the tech and banking sectors.

      Provide your response as a clear, concise list of 3 recommendations.
    `;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating recommendations:", error);
    return "There was an error generating recommendations. Please check the console for details.";
  }
};
