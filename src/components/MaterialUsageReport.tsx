import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Package,
  TrendingDown,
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
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export function MaterialUsageReport() {
  const { rawMaterials } = useManufacturingStore();

  // Calculate usage data
  const usageData = rawMaterials.map((item) => ({
    name: item.name,
    purchased: item.quantity,
    used: item.usedQuantity,
    remaining: item.quantity - item.usedQuantity,
    usagePercent: (item.usedQuantity / item.quantity) * 100,
  }));

  // Cost breakdown
  const costData = rawMaterials.map((item) => ({
    name: item.name,
    value: item.totalCost,
  }));

  const COLORS = ['#4F6EF7', '#7B93FF', '#2F9E44', '#F08C00', '#E03131', '#8B5CF6'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937]">Material Usage Report</h2>
          <p className="text-[#6B7280] mt-1">Track material consumption and efficiency</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Calendar size={18} className="text-[#6B7280]" />
            <span className="text-sm text-[#1F2937]">Last 30 Days</span>
          </button>
          <button className="flex items-center gap-2 btn-premium">
            <Download size={18} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <Package className="text-[#4F6EF7]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Total Materials</p>
              <p className="text-2xl font-bold text-[#1F2937]">{rawMaterials.length}</p>
            </div>
          </div>
        </div>
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
              <TrendingDown className="text-[#F08C00]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Avg Usage Rate</p>
              <p className="text-2xl font-bold text-[#1F2937]">
                {usageData.length > 0
                  ? (usageData.reduce((sum, item) => sum + item.usagePercent, 0) / usageData.length).toFixed(1)
                  : 0}%
              </p>
            </div>
          </div>
        </div>
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <FileText className="text-[#2F9E44]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Total Value Used</p>
              <p className="text-2xl font-bold text-[#1F2937]">
                ₹{rawMaterials.reduce((sum, item) => sum + item.usedQuantity * item.perUnitCost, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Usage Chart */}
        <div className="card-float p-6">
          <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Material Usage Comparison</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 11 }} angle={-45} textAnchor="end" height={80} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="purchased" fill="#4F6EF7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="used" fill="#E03131" radius={[4, 4, 0, 0]} />
                <Bar dataKey="remaining" fill="#2F9E44" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost Distribution */}
        <div className="card-float p-6">
          <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Cost Distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={costData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {costData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `₹${Number(value).toLocaleString()}`}
                  contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="card-float overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-[#1F2937]">Detailed Usage Report</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-[#6B7280] bg-gray-50">
                <th className="py-4 px-6 font-medium">Material</th>
                <th className="py-4 px-6 font-medium">Purchased</th>
                <th className="py-4 px-6 font-medium">Used</th>
                <th className="py-4 px-6 font-medium">Remaining</th>
                <th className="py-4 px-6 font-medium">Usage Rate</th>
                <th className="py-4 px-6 font-medium">Value Used</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {usageData.map((item) => (
                <tr key={item.name} className="border-b border-gray-50 last:border-0">
                  <td className="py-4 px-6 font-medium text-[#1F2937]">{item.name}</td>
                  <td className="py-4 px-6 text-[#6B7280]">{item.purchased}</td>
                  <td className="py-4 px-6 text-[#E03131]">{item.used}</td>
                  <td className="py-4 px-6 text-[#2F9E44]">{item.remaining}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#4F6EF7] rounded-full"
                          style={{ width: `${item.usagePercent}%` }}
                        />
                      </div>
                      <span className="text-sm text-[#6B7280]">{item.usagePercent.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium text-[#4F6EF7]">
                    ₹{rawMaterials.find((r) => r.name === item.name)?.usedQuantity! * rawMaterials.find((r) => r.name === item.name)?.perUnitCost! || 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
