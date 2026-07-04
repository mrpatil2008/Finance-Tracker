import React, { useState, useEffect } from 'react';
import { PlusCircle } from 'lucide-react';

const incomeCategories = ['Salary', 'Freelance', 'Investments', 'Other Income'];
const expenseCategories = [
  'Food & Dining',
  'Rent & Housing',
  'Utilities',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Education',
  'Travel',
  'Other Expense'
];

const TransactionForm = ({ onAddTransaction }) => {
  const [type, setType] = useState('Expense');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [validationError, setValidationError] = useState('');

  // Automatically reset category when transaction type toggles
  useEffect(() => {
    setCategory('');
    setValidationError('');
  }, [type]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!category) {
      setValidationError('Please select a category');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      setValidationError('Please enter a valid amount greater than 0');
      return;
    }
    if (!date) {
      setValidationError('Please select a valid date');
      return;
    }

    const success = await onAddTransaction({
      type,
      category,
      amount: parseFloat(amount),
      date,
      note: note.trim()
    });

    if (success) {
      // Reset form
      setAmount('');
      setNote('');
      setValidationError('');
    }
  };

  const categories = type === 'Income' ? incomeCategories : expenseCategories;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center space-x-2">
        <PlusCircle className="h-5 w-5 text-emerald-500" />
        <span>Add Transaction</span>
      </h3>

      {validationError && (
        <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-700 p-3 rounded-r-xl text-sm mb-4">
          {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type Toggle Tabs */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Type
          </label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setType('Expense')}
              className={`flex-1 text-sm font-semibold py-2.5 rounded-lg transition duration-200 ${
                type === 'Expense'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => setType('Income')}
              className={`flex-1 text-sm font-semibold py-2.5 rounded-lg transition duration-200 ${
                type === 'Income'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Income
            </button>
          </div>
        </div>

        {/* Category Select */}
        <div>
          <label htmlFor="category-select" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Category
          </label>
          <select
            id="category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-150 text-slate-700"
          >
            <option value="" disabled>Select category...</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Amount Input */}
        <div>
          <label htmlFor="amount-input" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Amount ($)
          </label>
          <input
            id="amount-input"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-150 text-slate-700"
          />
        </div>

        {/* Date Input */}
        <div>
          <label htmlFor="date-input" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Date
          </label>
          <input
            id="date-input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-150 text-slate-700"
          />
        </div>

        {/* Note Input */}
        <div>
          <label htmlFor="note-input" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Note (Optional)
          </label>
          <textarea
            id="note-input"
            rows="2"
            placeholder="Add description..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-150 text-slate-700 resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-slate-800 text-white font-semibold py-3 rounded-xl hover:bg-slate-900 active:scale-[0.99] transition duration-150 shadow-sm"
        >
          Add {type}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
