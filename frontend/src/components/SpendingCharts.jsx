import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { PieChart as PieIcon, BarChart2 } from 'lucide-react';

const COLORS = [
  '#f43f5e', // rose
  '#6366f1', // indigo
  '#f59e0b', // amber
  '#10b981', // emerald
  '#3b82f6', // blue
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#14b8a6', // teal
  '#06b6d4', // cyan
  '#64748b', // slate
];

const SpendingCharts = ({ categoryData = [], monthlyData = [] }) => {
  const hasExpenses = categoryData.length > 0;

  // Custom tooltips for nice styling
  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 text-white px-3 py-2 rounded-lg text-xs shadow-md border border-slate-700">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="mt-0.5 text-rose-300">${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 text-white px-3 py-2 rounded-lg text-xs shadow-md border border-slate-700">
          <p className="font-semibold">{payload[0].payload.label}</p>
          <p className="mt-0.5 text-rose-300">Spent: ${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Category Spending Pie Chart */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col h-[350px]">
        <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center space-x-2 border-b border-slate-100 pb-2">
          <PieIcon className="h-4 w-4 text-emerald-500" />
          <span>Category Expenses</span>
        </h4>

        <div className="flex-1 relative min-h-0 flex items-center justify-center">
          {!hasExpenses ? (
            <div className="text-center text-slate-400 text-xs py-10">
              No expense data available. Add expenses to generate category analysis.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
                <Legend 
                  layout="horizontal" 
                  verticalAlign="bottom" 
                  align="center"
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Monthly Spending Trend Bar Chart */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col h-[350px]">
        <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center space-x-2 border-b border-slate-100 pb-2">
          <BarChart2 className="h-4 w-4 text-emerald-500" />
          <span>Monthly Spending Trend</span>
        </h4>

        <div className="flex-1 relative min-h-0 flex items-center justify-center">
          {monthlyData.length === 0 ? (
            <div className="text-center text-slate-400 text-xs py-10">
              No monthly trend data available. Add historical expenses.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="label" 
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomBarTooltip />} cursor={{ fill: '#f8fafc' }} />
                <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={45}>
                  {monthlyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#6366f1" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpendingCharts;
