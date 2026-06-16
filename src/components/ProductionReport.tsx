import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Factory,
  TrendingUp,
  Calendar,
  Package,
} from 'lucide-react';
import { useManufacturingStore } from '../store/manufacturingStore';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { format } from 'date-fns';

export function ProductionReport() {
  const { productionSteps } = useManufacturingStore();

  // Production trend data (mock data for visualization)
  const trendData = [
    { date: 'Jan 1', steps: 5, cost: 3500 },
    { date: 'Jan 2', steps: 8, cost: 5200 },
    { date: 'Jan 3', steps: 12, cost: 7800 },
    { date: 'Jan 4', steps: 6, cost: 4200 },
    { date: 'Jan 5', steps: 10, cost: 6500 },
    { date: 'Jan 6', steps: 15, cost: 9200 },
    { date: 'Jan 7', steps: 9, cost: 5800 },
  ];

  // Calculate totals
  const totalProductions = productionSteps.length;
  const totalCost = productionSteps.reduce((sum, step) => sum + step.totalBatchCost, 0);
  const totalOutput = productionSteps.reduce((sum, step) => sum + step.outputQuantity, 0);

  // Get recent productions
  const recentProductions = [...productionSteps].sort((a, b) => 
    new Date(b.productionDate).getTime() - new Date(a.productionDate).getTime()
  ).slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937]">Production Report</h2>
          <p className="text-[#6B7280] mt-1">Analyze production efficiency and costs</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Calendar size={18} className="text-[#6B7280]" />
            <span className="text-sm text-[#1F2937]">This Week</span>
          </button>
          <button className="flex items-center gap-2 btn-premium">
            <Download size={18} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <Factory className="text-[#4F6EF7]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Total Productions</p>
              <p className="text-2xl font-bold text-[#1F2937]">{totalProductions}</p>
            </div>
          </div>
        </div>
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <Package className="text-[#2F9E44]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Total Output</p>
              <p className="text-2xl font-bold text-[#1F2937]">{totalOutput} pcs</p>
            </div>
          </div>
        </div>
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Total Cost</p>
              <p className="text-2xl font-bold text-[#1F2937]">₹{totalCost.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
              <FileText className="text-[#F08C00]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Avg Cost/Step</p>
              <p className="text-2xl font-bold text-[#1F2937]">
                ₹{totalProductions > 0 ? (totalCost / totalProductions).toFixed(0) : 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Production Trend */}
        <div className="card-float p-6">
          <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Production Trend</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorSteps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F6EF7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4F6EF7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
                />
                <Area
                  type="monotone"
                  dataKey="steps"
                  stroke="#4F6EF7"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorSteps)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost Analysis */}
        <div className="card-float p-6">
          <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Cost Analysis</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
                  formatter={(value) => `₹${Number(value).toLocaleString()}`}
                />
                <Bar dataKey="cost" fill="#7B93FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Productions */}
      <div className="card-float overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-[#1F2937]">Recent Production Steps</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-[#6B7280] bg-gray-50">
                <th className="py-4 px-6 font-medium">Date</th>
                <th className="py-4 px-6 font-medium">Input Materials</th>
                <th className="py-4 px-6 font-medium">Output</th>
                <th className="py-4 px-6 font-medium">Quantity</th>
                <th className="py-4 px-6 font-medium">Total Cost</th>
                <th className="py-4 px-6 font-medium">Per Unit Cost</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {recentProductions.map((step) => (
                <tr key={step.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-4 px-6 text-[#6B7280]">
                    {format(new Date(step.productionDate), 'MMM dd, yyyy')}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-wrap gap-1">
                      {step.inputs.map((input) => (
                        <span key={input.itemId} className="px-2 py-1 bg-gray-100 rounded-lg text-xs">
                          {input.itemName} ({input.quantity})
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium text-[#1F2937]">{step.outputItemName}</td>
                  <td className="py-4 px-6 text-[#6B7280]">{step.outputQuantity} pcs</td>
                  <td className="py-4 px-6 font-medium text-[#4F6EF7]">₹{step.totalBatchCost.toLocaleString()}</td>
                  <td className="py-4 px-6 text-[#6B7280]">₹{step.perUnitCost.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
