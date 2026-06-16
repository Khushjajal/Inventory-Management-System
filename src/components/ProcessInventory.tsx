import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  MoreVertical,
  Edit2,
  Trash2,
  ArrowRight,
  Filter,
  Factory,
  TrendingUp,
} from 'lucide-react';
import { useManufacturingStore } from '../store/manufacturingStore';

export function ProcessInventory() {
  const { processItems, productionSteps, deleteItem } = useManufacturingStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = processItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get production history for an item
  const getProductionHistory = (itemId: string) => {
    return productionSteps.filter(
      (step) => step.outputItemId === itemId || step.inputs.some((input) => input.itemId === itemId)
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937]">Process Inventory</h2>
          <p className="text-[#6B7280] mt-1">
            Track intermediate products and their cumulative costs
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Process Items</p>
          <p className="text-2xl font-bold text-[#1F2937] mt-1">{processItems.length}</p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Value</p>
          <p className="text-2xl font-bold text-purple-600 mt-1">
            ₹{processItems.reduce((sum, item) => sum + (item.quantity - item.usedQuantity) * item.perUnitCost, 0).toLocaleString()}
          </p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Avg Cost Per Item</p>
          <p className="text-2xl font-bold text-[#4F6EF7] mt-1">
            ₹{processItems.length > 0
              ? (processItems.reduce((sum, item) => sum + item.perUnitCost, 0) / processItems.length).toFixed(0)
              : 0}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
          <input
            type="text"
            placeholder="Search process items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
          <Filter size={18} className="text-[#6B7280]" />
          <span className="text-sm text-[#1F2937]">Filter</span>
        </button>
      </div>

      {/* Items Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        {filteredItems.map((item) => {
          const available = item.quantity - item.usedQuantity;
          const history = getProductionHistory(item.id);

          return (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
              className="card-float p-5"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                    <Factory className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1F2937]">{item.name}</h3>
                    <p className="text-sm text-[#6B7280]">Process Item</p>
                  </div>
                </div>
                <div className="relative group">
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <MoreVertical size={16} className="text-[#6B7280]" />
                  </button>
                  <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                    <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#1F2937] hover:bg-gray-50 first:rounded-t-xl">
                      <Edit2 size={14} />
                      Edit
                    </button>
                    <button
                      onClick={() => deleteItem(item.id, 'process')}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#E03131] hover:bg-red-50 last:rounded-b-xl"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Stock Info */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-[#6B7280]">Produced</p>
                  <p className="text-lg font-semibold text-[#1F2937]">{item.quantity}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-[#6B7280]">Used</p>
                  <p className="text-lg font-semibold text-[#E03131]">{item.usedQuantity}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-[#6B7280]">Available</p>
                  <p className="text-lg font-semibold text-[#2F9E44]">{available}</p>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="bg-purple-50 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} className="text-purple-600" />
                    <span className="text-sm font-medium text-purple-800">Cumulative Cost</span>
                  </div>
                  <span className="text-xl font-bold text-purple-700">₹{item.perUnitCost.toFixed(2)}</span>
                </div>
                <p className="text-xs text-purple-600 mt-1">
                  Per unit cost includes all previous production steps
                </p>
              </div>

              {/* Production History */}
              {history.length > 0 && (
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-medium text-[#1F2937] mb-2">Recent Production</p>
                  <div className="space-y-2">
                    {history.slice(0, 2).map((step) => (
                      <div key={step.id} className="flex items-center gap-2 text-sm">
                        <ArrowRight size={14} className="text-[#4F6EF7]" />
                        <span className="text-[#6B7280]">
                          {step.inputs.map((i) => i.itemName).join(' + ')} → {step.outputItemName}
                        </span>
                        <span className="text-xs text-[#9CA3AF]">
                          {new Date(step.productionDate).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
