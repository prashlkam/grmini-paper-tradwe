import React from 'react';
import { XIcon, RefreshCwIcon } from './icons';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReset: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onReset }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-md p-6 relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition">
            <XIcon className="w-6 h-6" />
        </button>
        
        <div className="flex items-center mb-4">
            <RefreshCwIcon className="w-6 h-6 text-indigo-400 mr-3"/>
            <h2 className="text-2xl font-bold text-white">Reset Trading Account</h2>
        </div>
        
        <p className="text-gray-400 mb-6">
            This action will reset your account to its initial state. Your balance will be set to ₹1,000,000 and all your current holdings and trade history will be cleared. This cannot be undone.
        </p>

        <div className="flex justify-end space-x-4">
            <button
                onClick={onClose}
                className="py-2 px-4 rounded-md text-gray-300 bg-gray-700 hover:bg-gray-600 transition"
            >
                Cancel
            </button>
            <button 
                onClick={onReset}
                className="py-2 px-4 font-bold rounded-md text-white bg-red-600 hover:bg-red-700 transition"
            >
                Reset Account
            </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
