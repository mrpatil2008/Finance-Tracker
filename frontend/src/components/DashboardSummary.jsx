import React from 'react';
import { ArrowDownLeft, ArrowUpRight, DollarSign, Wallet } from 'lucide-react';

const DashboardSummary = ({ totalIncome = 0, totalExpense = 0, balance = 0 }) => {
  // Format currency helper
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const isPositive = balance >= 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Balance Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition duration-300 relative overflow-hidden group">
        <div className="absolute top-0 right-0 h-24 w-24 bg-emerald-50 rounded-bl-full -mr-6 -mt-6 transition-all duration-500 group-hover:scale-110"></div>
        <div className="flex items-center space-x-4 relative z-10">
          <div className={`p-3 rounded-xl ${isPositive ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
            <Wallet className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Current Balance</p>
            <h3 className={`text-2xl font-bold mt-1 ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
              {formatCurrency(balance)}
            </h3>
          </div>
        </div>
      </div>

      {/* Income Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition duration-300 relative overflow-hidden group">
        <div className="absolute top-0 right-0 h-24 w-24 bg-green-50 rounded-bl-full -mr-6 -mt-6 transition-all duration-500 group-hover:scale-110"></div>
        <div className="flex items-center space-x-4 relative z-10">
          <div className="p-3 rounded-xl bg-green-100 text-green-600">
            <ArrowDownLeft className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Income</p>
            <h3 className="text-2xl font-bold mt-1 text-slate-800">
              {formatCurrency(totalIncome)}
            </h3>
          </div>
        </div>
      </div>

      {/* Expense Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition duration-300 relative overflow-hidden group">
        <div className="absolute top-0 right-0 h-24 w-24 bg-rose-50 rounded-bl-full -mr-6 -mt-6 transition-all duration-500 group-hover:scale-110"></div>
        <div className="flex items-center space-x-4 relative z-10">
          <div className="p-3 rounded-xl bg-rose-100 text-rose-600">
            <ArrowUpRight className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Expenses</p>
            <h3 className="text-2xl font-bold mt-1 text-slate-800">
              {formatCurrency(totalExpense)}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardSummary;
