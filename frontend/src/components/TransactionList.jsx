import React, { useState } from 'react';
import { Trash2, AlertCircle, Calendar, Tag, FileText } from 'lucide-react';

const TransactionList = ({ transactions = [], onDeleteTransaction }) => {
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatAmount = (amount, type) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);

    return type === 'Income' ? `+${formatted}` : `-${formatted}`;
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-slate-50 text-slate-400 mb-3 border border-slate-100">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-800">No transactions found</h3>
        <p className="mt-1 text-sm text-slate-400">
          Start by adding a new transaction or resetting your active filters.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
        <h3 className="font-bold text-slate-800">Transaction History</h3>
      </div>

      <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
        {transactions.map((tx) => {
          const isIncome = tx.type === 'Income';
          const isConfirming = deleteConfirmId === tx._id;

          return (
            <div key={tx._id} className="p-4 sm:p-6 hover:bg-slate-50/30 transition duration-150 flex items-center justify-between">
              <div className="flex-1 min-w-0 pr-4">
                {/* Header: Category & Amount */}
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      isIncome 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                        : 'bg-rose-50 text-rose-700 border-rose-100'
                    }`}>
                      {tx.category}
                    </span>
                  </div>
                  <span className={`font-bold text-sm sm:text-base ${isIncome ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {formatAmount(tx.amount, tx.type)}
                  </span>
                </div>

                {/* Details line */}
                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{formatDate(tx.date)}</span>
                  </div>
                  {tx.note && (
                    <div className="flex items-center space-x-1 max-w-[200px] sm:max-w-[300px]">
                      <FileText className="h-3.5 w-3.5 flex-shrink-0" />
                      <span className="truncate" title={tx.note}>{tx.note}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Column */}
              <div className="flex-shrink-0 flex items-center pl-2">
                {isConfirming ? (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onDeleteTransaction(tx._id)}
                      className="text-xs bg-rose-600 text-white font-semibold px-2.5 py-1.5 rounded-lg hover:bg-rose-700 transition"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="text-xs bg-slate-100 text-slate-500 font-semibold px-2.5 py-1.5 rounded-lg hover:bg-slate-200 transition"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirmId(tx._id)}
                    className="text-slate-400 hover:text-rose-600 p-2 hover:bg-rose-50 rounded-xl transition duration-150"
                    title="Delete Transaction"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TransactionList;
