import React, { useContext } from 'react';
import { AppContext } from './context/AppContext';
import Registration from './components/Registration';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const { state } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      {state.isAuthenticated ? <Dashboard /> : <Registration />}
    </div>
  );
};

export default App;
