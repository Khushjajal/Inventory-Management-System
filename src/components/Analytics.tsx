import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  Calendar,
} from 'lucide-react';
import { useManufacturingStore } from '../store/manufacturingStore';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
} from 'recharts';

export function Analytics() {
  const { productionSteps, purchases } = useManufacturingStore();

  // Efficiency metrics
  const efficiencyData = [
    { metric: 'Material Utilization', value: 85, target: 90 },
    { metric: 'Production Efficiency', value: 78, target: 85 },
    { metric: 'Cost Control', value: 92, target: 90 },
    { metric: 'On-Time Production', value: 88, target: 95 },
  ];

  // Monthly performance
  const monthlyData = [
    { month: 'Jan', production: 120, cost: 45000, efficiency: 82 },
    { month: 'Feb', production: 145, cost: 52000, efficiency: 85 },
    { month: 'Mar', production: 138, cost: 48000, efficiency: 83 },
    { month: 'Apr', production: 165, cost: 58000, efficiency: 88 },
    { month: 'May', production: 180, cost: 62000, efficiency: 90 },
    { month: 'Jun', production: 195, cost: 68000, efficiency: 92 },
  ];

  // Calculate KPIs
  const totalProductions = productionSteps.length;
  const totalPurchaseValue = purchases.reduce((sum, p) => sum + p.totalCost, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937]">Analytics</h2>
          <p className="text-[#6B7280] mt-1">Production insights and performance metrics</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
          <Calendar size={18} className="text-[#6B7280]" />
          <span className="text-sm text-[#1F2937]">Last 6 Months</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card-float p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <BarChart3 className="text-[#4F6EF7]" size={24} />
            </div>
            <span className="flex items-center gap-1 text-sm text-[#2F9E44]">
              <TrendingUp size={14} />
              +12%
            </span>
          </div>
          <p className="text-sm text-[#6B7280]">Production Volume</p>
          <p className="text-2xl font-bold text-[#1F2937]">{totalProductions} batches</p>
        </div>

        <div className="card-float p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <Target className="text-[#2F9E44]" size={24} />
            </div>
            <span className="flex items-center gap-1 text-sm text-[#2F9E44]">
              <TrendingUp size={14} />
              +8%
            </span>
          </div>
          <p className="text-sm text-[#6B7280]">Efficiency Score</p>
          <p className="text-2xl font-bold text-[#1F2937]">87%</p>
        </div>

        <div className="card-float p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
              <Zap className="text-purple-600" size={24} />
            </div>
            <span className="flex items-center gap-1 text-sm text-[#E03131]">
              <TrendingDown size={14} />
              -3%
            </span>
          </div>
          <p className="text-sm text-[#6B7280]">Cost Per Unit</p>
          <p className="text-2xl font-bold text-[#1F2937]">₹245</p>
        </div>

        <div className="card-float p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
              <BarChart3 className="text-[#F08C00]" size={24} />
            </div>
            <span className="flex items-center gap-1 text-sm text-[#2F9E44]">
              <TrendingUp size={14} />
              +15%
            </span>
          </div>
          <p className="text-sm text-[#6B7280]">Total Investment</p>
          <p className="text-2xl font-bold text-[#1F2937]">₹{totalPurchaseValue.toLocaleString()}</p>
        </div>
      </div>

      {/* Efficiency Chart */}
      <div className="card-float p-6 mb-6">
        <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Performance Metrics</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={efficiencyData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis dataKey="metric" type="category" width={150} axisLine={false} tickLine={false} tick={{ fill: '#1F2937', fontSize: 12 }} />
              <Tooltip
                formatter={(value) => `${value}%`}
                contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="value" fill="#4F6EF7" radius={[0, 4, 4, 0]} barSize={20} />
              <Bar dataKey="target" fill="#E5E7EB" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#4F6EF7]" />
            <span className="text-sm text-[#6B7280]">Actual</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-200" />
            <span className="text-sm text-[#6B7280]">Target</span>
          </div>
        </div>
      </div>

      {/* Monthly Performance */}
      <div className="card-float p-6">
        <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Monthly Performance</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={monthlyData}>
              <defs>
                <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F6EF7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4F6EF7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
              />
              <Bar yAxisId="left" dataKey="production" fill="#4F6EF7" radius={[4, 4, 0, 0]} />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="efficiency"
                stroke="#2F9E44"
                strokeWidth={3}
                dot={{ fill: '#2F9E44', strokeWidth: 2, r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-[#4F6EF7]" />
            <span className="text-sm text-[#6B7280]">Production Volume</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#2F9E44]" />
            <span className="text-sm text-[#6B7280]">Efficiency %</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
