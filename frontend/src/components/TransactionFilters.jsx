import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';

const categories = [
  'Salary', 'Freelance', 'Investments', 'Other Income', // Income categories
  'Food & Dining', 'Rent & Housing', 'Utilities', 'Transportation', 
  'Shopping', 'Entertainment', 'Healthcare', 'Education', 'Travel', 'Other Expense' // Expense categories
];

const TransactionFilters = ({ filters, setFilters, onClear }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTypeSelect = (type) => {
    setFilters((prev) => ({
      ...prev,
      type: prev.type === type ? '' : type, // Toggle filter
    }));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
        <div className="flex items-center space-x-2 text-slate-800 font-semibold">
          <Filter className="h-5 w-5 text-emerald-500" />
          <span>Filters & Search</span>
        </div>
        <button
          onClick={onClear}
          className="flex items-center space-x-1 text-slate-400 hover:text-emerald-500 text-sm font-medium transition duration-150"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Type Toggle Buttons */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Transaction Type
          </label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => handleTypeSelect('')}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg transition duration-200 ${
                filters.type === ''
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => handleTypeSelect('Income')}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg transition duration-200 ${
                filters.type === 'Income'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Income
            </button>
            <button
              type="button"
              onClick={() => handleTypeSelect('Expense')}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg transition duration-200 ${
                filters.type === 'Expense'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Expense
            </button>
          </div>
        </div>

        {/* Category Dropdown */}
        <div>
          <label htmlFor="category-filter" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Category
          </label>
          <select
            id="category-filter"
            name="category"
            value={filters.category}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-150 text-slate-700"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label htmlFor="startDate-filter" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Start Date
          </label>
          <input
            id="startDate-filter"
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-150 text-slate-700"
          />
        </div>

        {/* End Date */}
        <div>
          <label htmlFor="endDate-filter" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            End Date
          </label>
          <input
            id="endDate-filter"
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-150 text-slate-700"
          />
        </div>
      </div>
    </div>
  );
};

export default TransactionFilters;
