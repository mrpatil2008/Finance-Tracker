import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Wallet, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center space-x-2">
              <div className="bg-gradient-to-tr from-emerald-500 to-green-600 p-2 rounded-xl shadow-md text-white">
                <Wallet className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Finance<span className="text-emerald-500">Flow</span>
              </span>
            </div>
          </div>

          {/* User Controls */}
          {user && (
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                <UserIcon className="h-4 w-4 text-slate-400" />
                <span className="text-sm font-medium">Hello, {user.name}</span>
              </div>
              
              <button
                onClick={logout}
                className="flex items-center space-x-2 text-slate-600 hover:text-rose-600 hover:bg-rose-50 px-3.5 py-2 rounded-xl text-sm font-medium transition duration-200 ease-in-out border border-transparent hover:border-rose-100"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
