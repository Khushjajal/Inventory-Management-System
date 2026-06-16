import { motion } from 'framer-motion';
import {
  Search,
  MoreVertical,
  Edit2,
  Trash2,
  CheckCircle,
  Filter,
  ShoppingBag,
  TrendingUp,
  DollarSign,
} from 'lucide-react';
import { useState } from 'react';
import { useManufacturingStore } from '../store/manufacturingStore';

export function FinalProducts() {
  const { finalProducts, deleteItem } = useManufacturingStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = finalProducts.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <h2 className="text-2xl font-bold text-[#1F2937]">Final Products</h2>
          <p className="text-[#6B7280] mt-1">
            Ready-to-sell finished products
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Products</p>
          <p className="text-2xl font-bold text-[#1F2937] mt-1">{finalProducts.length}</p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Ready for Sale</p>
          <p className="text-2xl font-bold text-[#2F9E44] mt-1">
            {finalProducts.reduce((sum, item) => sum + (item.quantity - item.usedQuantity), 0)}
          </p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Value</p>
          <p className="text-2xl font-bold text-[#4F6EF7] mt-1">
            ₹{finalProducts.reduce((sum, item) => sum + (item.quantity - item.usedQuantity) * item.perUnitCost, 0).toLocaleString()}
          </p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Avg Margin</p>
          <p className="text-2xl font-bold text-green-600 mt-1">35%</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
          <input
            type="text"
            placeholder="Search products..."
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

      {/* Products Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredProducts.map((product) => {
          const available = product.quantity - product.usedQuantity;
          const isReady = available > 0;

          return (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
              className="card-float p-5"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                  <ShoppingBag className="text-[#2F9E44]" size={24} />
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
                      onClick={() => deleteItem(product.id, 'final')}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#E03131] hover:bg-red-50 last:rounded-b-xl"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="mb-4">
                <h3 className="font-semibold text-[#1F2937] text-lg">{product.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    isReady
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {isReady ? 'Ready for Sale' : 'Out of Stock'}
                  </span>
                  {isReady && (
                    <span className="flex items-center gap-1 text-xs text-[#2F9E44]">
                      <CheckCircle size={12} />
                      In Stock
                    </span>
                  )}
                </div>
              </div>

              {/* Stock Info */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-[#6B7280]">Quantity</p>
                  <p className="text-lg font-semibold text-[#1F2937]">{product.quantity} {product.unit}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-[#6B7280]">Available</p>
                  <p className={`text-lg font-semibold ${isReady ? 'text-[#2F9E44]' : 'text-[#E03131]'}`}>
                    {available} {product.unit}
                  </p>
                </div>
              </div>

              {/* Costs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-green-600" />
                    <span className="text-sm font-medium text-green-800">Production Cost</span>
                  </div>
                  <span className="text-lg font-bold text-green-700">₹{product.perUnitCost.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} className="text-[#4F6EF7]" />
                    <span className="text-sm font-medium text-blue-800">Stock Value</span>
                  </div>
                  <span className="text-lg font-bold text-blue-700">₹{(available * product.perUnitCost).toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
