import { motion, Variants } from 'framer-motion';
import {
  Package,
  Factory,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Boxes,
  Layers,
  CheckCircle,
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
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { format } from 'date-fns';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
};

// Animated counter component
function AnimatedCounter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-2xl font-bold text-[#1F2937]"
    >
      {prefix}{value.toLocaleString()}{suffix}
    </motion.span>
  );
}

export function Dashboard() {
  const { rawMaterials, processItems, finalProducts, productionSteps, getLowStockItems, getTotalInventoryValue } = useManufacturingStore();

  const todaySteps = productionSteps.filter(
    (step) => new Date(step.productionDate).toDateString() === new Date().toDateString()
  ).length;

  const lowStockItems = getLowStockItems(15);
  const totalInventoryValue = getTotalInventoryValue();

  // Calculate inventory values
  const rawMaterialsValue = rawMaterials.reduce((sum, item) => sum + (item.quantity - item.usedQuantity) * item.perUnitCost, 0);
  const processItemsValue = processItems.reduce((sum, item) => sum + (item.quantity - item.usedQuantity) * item.perUnitCost, 0);
  const finalProductsValue = finalProducts.reduce((sum, item) => sum + (item.quantity - item.usedQuantity) * item.perUnitCost, 0);

  // Chart data
  const inventoryData = [
    { name: 'Raw Materials', value: rawMaterialsValue, color: '#4F6EF7' },
    { name: 'Process Items', value: processItemsValue, color: '#7B93FF' },
    { name: 'Final Products', value: finalProductsValue, color: '#2F9E44' },
  ];

  const productionTrendData = [
    { day: 'Mon', production: 12, cost: 4500 },
    { day: 'Tue', production: 18, cost: 6800 },
    { day: 'Wed', production: 15, cost: 5200 },
    { day: 'Thu', production: 22, cost: 8500 },
    { day: 'Fri', production: 25, cost: 9200 },
    { day: 'Sat', production: 20, cost: 7500 },
    { day: 'Sun', production: 10, cost: 3800 },
  ];

  const materialUsageData = [
    { name: 'MDF Sheet', used: 45, remaining: 55 },
    { name: 'Diamond', used: 12, remaining: 38 },
    { name: 'Tape', used: 45, remaining: 155 },
    { name: 'Frames', used: 20, remaining: 55 },
  ];

  const statsCards = [
    {
      title: 'Total Raw Materials',
      value: rawMaterials.length,
      subValue: rawMaterials.reduce((sum, item) => sum + (item.quantity - item.usedQuantity), 0) + ' units',
      icon: Package,
      color: 'bg-blue-50 text-[#4F6EF7]',
      trend: '+12%',
      trendUp: true,
    },
    {
      title: 'Process Inventory Value',
      value: processItemsValue,
      prefix: '₹',
      subValue: processItems.length + ' items',
      icon: Layers,
      color: 'bg-purple-50 text-purple-600',
      trend: '+8%',
      trendUp: true,
    },
    {
      title: 'Final Products',
      value: finalProducts.length,
      subValue: finalProducts.reduce((sum, item) => sum + (item.quantity - item.usedQuantity), 0) + ' ready',
      icon: Boxes,
      color: 'bg-green-50 text-[#2F9E44]',
      trend: '+15%',
      trendUp: true,
    },
    {
      title: "Today's Production",
      value: todaySteps,
      subValue: 'steps completed',
      icon: Factory,
      color: 'bg-orange-50 text-[#F08C00]',
      trend: '+5%',
      trendUp: true,
    },
    {
      title: 'Low Stock Alerts',
      value: lowStockItems.length,
      subValue: 'items need attention',
      icon: AlertTriangle,
      color: 'bg-red-50 text-[#E03131]',
      trend: '-2',
      trendUp: false,
      alert: lowStockItems.length > 0,
    },
    {
      title: 'Total Inventory Value',
      value: totalInventoryValue,
      prefix: '₹',
      subValue: 'across all categories',
      icon: TrendingUp,
      color: 'bg-indigo-50 text-indigo-600',
      trend: '+23%',
      trendUp: true,
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 space-y-6"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statsCards.map((card) => (
          <motion.div
            key={card.title}
            variants={itemVariants}
            whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
            className="card-float p-5 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center`}>
                <card.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${card.trendUp ? 'text-[#2F9E44]' : 'text-[#E03131]'}`}>
                {card.trendUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {card.trend}
              </div>
            </div>
            <AnimatedCounter value={card.value} prefix={card.prefix} />
            <p className="text-sm font-medium text-[#1F2937] mt-1">{card.title}</p>
            <p className="text-xs text-[#6B7280] mt-1">{card.subValue}</p>
            {card.alert && (
              <div className="mt-3 flex items-center gap-2 px-2 py-1 bg-red-50 rounded-lg">
                <div className="w-2 h-2 bg-[#E03131] rounded-full animate-pulse" />
                <span className="text-xs text-[#E03131] font-medium">Action needed</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Production Activity Timeline */}
        <motion.div variants={itemVariants} className="lg:col-span-2 card-float p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-[#1F2937]">Production Activity Timeline</h3>
              <p className="text-sm text-[#6B7280]">Recent production steps and transformations</p>
            </div>
            <button className="text-sm text-[#4F6EF7] font-medium hover:underline">View All</button>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#4F6EF7] via-[#7B93FF] to-gray-200" />

            {/* Timeline Items */}
            <div className="space-y-6">
              {productionSteps.slice(-5).reverse().map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-16"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 top-1 w-4 h-4 rounded-full bg-white border-4 border-[#4F6EF7] shadow-md" />

                  {/* Content Card */}
                  <div className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-[#4F6EF7] bg-[#4F6EF7]/10 px-2 py-0.5 rounded-full">
                            {format(new Date(step.productionDate), 'hh:mm a')}
                          </span>
                          <span className="text-xs text-[#6B7280]">
                            {format(new Date(step.productionDate), 'MMM dd, yyyy')}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center gap-2 flex-wrap">
                          {step.inputs.map((input, idx) => (
                            <span key={input.itemId} className="flex items-center gap-1">
                              <span className="text-sm font-medium text-[#1F2937]">{input.itemName}</span>
                              <span className="text-xs text-[#6B7280]">({input.quantity})</span>
                              {idx < step.inputs.length - 1 && (
                                <span className="text-[#6B7280] mx-1">+</span>
                              )}
                            </span>
                          ))}
                          <ArrowDownRight size={16} className="text-[#4F6EF7] rotate-[-45deg]" />
                          <span className="font-semibold text-[#1F2937]">{step.outputItemName}</span>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                            {step.outputQuantity} pcs
                          </span>
                        </div>
                        <div className="mt-2 flex items-center gap-4 text-xs text-[#6B7280]">
                          <span>Batch Cost: ₹{step.totalBatchCost.toLocaleString()}</span>
                          <span>Per Unit: ₹{step.perUnitCost.toFixed(2)}</span>
                        </div>
                      </div>
                      <CheckCircle size={20} className="text-[#2F9E44]" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Inventory Distribution */}
          <motion.div variants={itemVariants} className="card-float p-6">
            <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Inventory Distribution</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={inventoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {inventoryData.map((entry) => (
                      <Cell key={`cell-${entry.name}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Value']}
                    contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {inventoryData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[#6B7280]">{item.name}</span>
                  </div>
                  <span className="font-medium text-[#1F2937]">₹{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Low Stock Alerts */}
          <motion.div variants={itemVariants} className="card-float p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#1F2937]">Low Stock Alerts</h3>
              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-medium">
                {lowStockItems.length} items
              </span>
            </div>
            <div className="space-y-3">
              {lowStockItems.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
                  <div>
                    <p className="font-medium text-sm text-[#1F2937]">{item.name}</p>
                    <p className="text-xs text-[#6B7280]">
                      {item.quantity - item.usedQuantity} {item.unit} remaining
                    </p>
                  </div>
                  <div className="w-16 h-1.5 bg-red-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 rounded-full"
                      style={{ width: `${Math.min(((item.quantity - item.usedQuantity) / item.quantity) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
              {lowStockItems.length === 0 && (
                <div className="text-center py-4 text-[#6B7280]">
                  <CheckCircle size={32} className="mx-auto mb-2 text-[#2F9E44]" />
                  <p className="text-sm">All stock levels are healthy</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Production Trend */}
        <motion.div variants={itemVariants} className="card-float p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-[#1F2937]">Production Trend</h3>
              <p className="text-sm text-[#6B7280]">Weekly production output and costs</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionTrendData}>
                <defs>
                  <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F6EF7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4F6EF7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
                />
                <Area
                  type="monotone"
                  dataKey="production"
                  stroke="#4F6EF7"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorProduction)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Material Usage */}
        <motion.div variants={itemVariants} className="card-float p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-[#1F2937]">Material Usage</h3>
              <p className="text-sm text-[#6B7280]">Usage vs Remaining stock</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={materialUsageData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" horizontal={true} vertical={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} width={80} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="used" stackId="a" fill="#E03131" radius={[0, 4, 4, 0]} />
                <Bar dataKey="remaining" stackId="a" fill="#2F9E44" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
