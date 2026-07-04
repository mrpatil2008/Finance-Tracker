import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import DashboardSummary from '../components/DashboardSummary';
import SpendingCharts from '../components/SpendingCharts';
import TransactionFilters from '../components/TransactionFilters';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import { Loader2, AlertCircle } from 'lucide-react';

const INITIAL_FILTERS = {
  type: '',
  category: '',
  startDate: '',
  endDate: '',
};

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    categoryData: [],
    monthlyData: [],
  });
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all transactions based on active filters
  const fetchTransactions = useCallback(async () => {
    try {
      const params = {};
      if (filters.type) params.type = filters.type;
      if (filters.category) params.category = filters.category;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;

      const response = await api.get('/transactions', { params });
      setTransactions(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching transactions');
    }
  }, [filters]);

  // Fetch summary analytics
  const fetchSummary = useCallback(async () => {
    try {
      const response = await api.get('/transactions/summary');
      setSummary(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching summary data');
    }
  }, []);

  // Primary loader function
  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    setError('');
    await Promise.all([fetchTransactions(), fetchSummary()]);
    setLoading(false);
  }, [fetchTransactions, fetchSummary]);

  // Load initially and when filters modify
  useEffect(() => {
    loadDashboardData();
  }, [filters]);

  // Add transaction handler
  const handleAddTransaction = async (newTx) => {
    try {
      setError('');
      await api.post('/transactions', newTx);
      // Reload lists and charts
      await loadDashboardData();
      return true;
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Failed to add transaction';
      setError(errMsg);
      return false;
    }
  };

  // Delete transaction handler
  const handleDeleteTransaction = async (id) => {
    try {
      setError('');
      await api.delete(`/transactions/${id}`);
      // Reload list and charts
      await loadDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete transaction');
    }
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Notice */}
        {error && (
          <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-700 p-4 rounded-r-xl text-sm mb-6 flex items-start space-x-2">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading Spinner */}
        {loading && transactions.length === 0 ? (
          <div className="flex-1 flex flex-col justify-center items-center py-24">
            <Loader2 className="h-10 w-10 text-emerald-500 animate-spin" />
            <p className="mt-4 text-sm font-medium text-slate-500">Loading your financial dashboard...</p>
          </div>
        ) : (
          <>
            {/* Dashboard Aggregation Summaries */}
            <DashboardSummary
              totalIncome={summary.totalIncome}
              totalExpense={summary.totalExpense}
              balance={summary.balance}
            />

            {/* Graphs / Charts Section */}
            <SpendingCharts
              categoryData={summary.categoryData}
              monthlyData={summary.monthlyData}
            />

            {/* Transaction Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form Input column */}
              <div className="lg:col-span-1">
                <TransactionForm onAddTransaction={handleAddTransaction} />
              </div>

              {/* Filtering and Listing column */}
              <div className="lg:col-span-2 flex flex-col">
                <TransactionFilters
                  filters={filters}
                  setFilters={setFilters}
                  onClear={handleClearFilters}
                />
                <TransactionList
                  transactions={transactions}
                  onDeleteTransaction={handleDeleteTransaction}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
