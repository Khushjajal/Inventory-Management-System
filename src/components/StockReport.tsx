import { motion } from 'framer-motion';
import {
  Package,
  Download,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Calendar,
} from 'lucide-react';
import { useManufacturingStore } from '../store/manufacturingStore';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export function StockReport() {
  const { rawMaterials, processItems, finalProducts, getLowStockItems } = useManufacturingStore();

  const lowStockItems = getLowStockItems(20);

  // Combine all inventory
  const allItems = [...rawMaterials, ...processItems, ...finalProducts];

  // Stock value trend (mock data)
  const stockTrend = [
    { date: 'Week 1', value: 35000 },
    { date: 'Week 2', value: 38000 },
    { date: 'Week 3', value: 36500 },
    { date: 'Week 4', value: 42000 },
    { date: 'Week 5', value: 45000 },
    { date: 'Week 6', value: 43000 },
  ];

  // Calculate totals
  const totalItems = allItems.length;
  const totalStockValue = allItems.reduce((sum, item) => sum + (item.quantity - item.usedQuantity) * item.perUnitCost, 0);
  const totalAvailable = allItems.reduce((sum, item) => sum + (item.quantity - item.usedQuantity), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937]">Stock Report</h2>
          <p className="text-[#6B7280] mt-1">Monitor inventory levels and valuations</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Calendar size={18} className="text-[#6B7280]" />
            <span className="text-sm text-[#1F2937]">This Month</span>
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
              <Package className="text-[#4F6EF7]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Total Items</p>
              <p className="text-2xl font-bold text-[#1F2937]">{totalItems}</p>
            </div>
          </div>
        </div>
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <TrendingUp className="text-[#2F9E44]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Stock Value</p>
              <p className="text-2xl font-bold text-[#1F2937]">₹{totalStockValue.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
              <CheckCircle className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Available Units</p>
              <p className="text-2xl font-bold text-[#1F2937]">{totalAvailable}</p>
            </div>
          </div>
        </div>
        <div className="card-float p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
              <AlertTriangle className="text-[#E03131]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Low Stock</p>
              <p className="text-2xl font-bold text-[#1F2937]">{lowStockItems.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Value Trend */}
      <div className="card-float p-6 mb-6">
        <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Stock Value Trend</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stockTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip
                formatter={(value) => `₹${Number(value).toLocaleString()}`}
                contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#4F6EF7"
                strokeWidth={3}
                dot={{ fill: '#4F6EF7', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Inventory Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Raw Materials */}
        <div className="card-float overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-blue-50">
            <h3 className="font-semibold text-[#1F2937]">Raw Materials</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {rawMaterials.map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#1F2937]">{item.name}</p>
                  <p className="text-sm text-[#6B7280]">
                    {item.quantity - item.usedQuantity} / {item.quantity} {item.unit}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#4F6EF7]">₹{item.perUnitCost}</p>
                  <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full bg-[#4F6EF7] rounded-full"
                      style={{ width: `${((item.quantity - item.usedQuantity) / item.quantity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Items */}
        <div className="card-float overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-purple-50">
            <h3 className="font-semibold text-[#1F2937]">Process Items</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {processItems.map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#1F2937]">{item.name}</p>
                  <p className="text-sm text-[#6B7280]">
                    {item.quantity - item.usedQuantity} / {item.quantity} {item.unit}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-purple-600">₹{item.perUnitCost.toFixed(2)}</p>
                  <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full bg-purple-500 rounded-full"
                      style={{ width: `${((item.quantity - item.usedQuantity) / item.quantity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Products */}
        <div className="card-float overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-green-50">
            <h3 className="font-semibold text-[#1F2937]">Final Products</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {finalProducts.map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#1F2937]">{item.name}</p>
                  <p className="text-sm text-[#6B7280]">
                    {item.quantity - item.usedQuantity} / {item.quantity} {item.unit}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#2F9E44]">₹{item.perUnitCost.toFixed(2)}</p>
                  <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full bg-[#2F9E44] rounded-full"
                      style={{ width: `${((item.quantity - item.usedQuantity) / item.quantity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
