import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { TrendingUpIcon } from './icons';

const Registration: React.FC = () => {
  const [name, setName] = useState('');
  const { dispatch } = useContext(AppContext);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch({ type: 'REGISTER', payload: { name: name.trim() } });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-gray-800 rounded-xl shadow-lg">
        <div className="flex flex-col items-center">
          <div className="p-3 bg-indigo-500 rounded-full">
            <TrendingUpIcon className="w-8 h-8 text-white"/>
          </div>
          <h2 className="mt-4 text-3xl font-bold text-center text-white">
            Welcome to Gemini Paper Trader
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Enter your name to start your trading journey.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="name" className="sr-only">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-700 bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
            >
              Start Trading
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
