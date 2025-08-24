
import React from 'react';
import { User, View } from '../types';

interface HeaderProps {
  user: User | null;
  currentView: View;
  onViewChange: (view: View) => void;
  onLogout: () => void;
  isOnline: boolean;
}

const Header: React.FC<HeaderProps> = ({ user, currentView, onViewChange, onLogout, isOnline }) => {
  return (
    <header className="bg-rwanda-blue shadow-md text-white">
      <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rwanda-yellow" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <h1 className="text-xl md:text-2xl font-bold">Rwanda Voice</h1>
        </div>
        
        {user && (
          <nav className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => onViewChange(View.FEEDBACK_HUB)}
              className={`px-3 py-2 rounded-md text-sm font-medium ${currentView === View.FEEDBACK_HUB ? 'bg-white text-rwanda-blue' : 'hover:bg-rwanda-blue/50'}`}
            >
              Feedback Hub
            </button>
            <button
              onClick={() => onViewChange(View.DASHBOARD)}
              className={`px-3 py-2 rounded-md text-sm font-medium ${currentView === View.DASHBOARD ? 'bg-white text-rwanda-blue' : 'hover:bg-rwanda-blue/50'}`}
            >
              Government Dashboard
            </button>
          </nav>
        )}
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className={`h-3 w-3 rounded-full ${isOnline ? 'bg-green-400' : 'bg-red-500'}`}></span>
            <span className="text-sm hidden sm:block">{isOnline ? 'Online' : 'Offline'}</span>
          </div>
          {user && (
            <div className="flex items-center space-x-2">
              <span className="font-medium hidden md:block">{user.name}</span>
              <button onClick={onLogout} className="p-2 rounded-full hover:bg-white/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
       {user && (
          <nav className="md:hidden bg-rwanda-blue/80 flex justify-around items-center p-2">
            <button
              onClick={() => onViewChange(View.FEEDBACK_HUB)}
              className={`px-3 py-2 rounded-md text-sm font-medium w-full text-center ${currentView === View.FEEDBACK_HUB ? 'bg-white text-rwanda-blue' : ''}`}
            >
              Hub
            </button>
            <button
              onClick={() => onViewChange(View.DASHBOARD)}
              className={`px-3 py-2 rounded-md text-sm font-medium w-full text-center ${currentView === View.DASHBOARD ? 'bg-white text-rwanda-blue' : ''}`}
            >
              Dashboard
            </button>
          </nav>
        )}
    </header>
  );
};

export default Header;
