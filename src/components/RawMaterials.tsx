import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Package,
  Plus,
  Search,
  MoreVertical,
  Edit2,
  Trash2,
  ArrowDownRight,
  Filter,
} from 'lucide-react';
import { useManufacturingStore } from '../store/manufacturingStore';

export function RawMaterials() {
  const { rawMaterials, deleteItem, addItem } = useManufacturingStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', quantity: 0, unit: 'pcs', perUnitCost: 0 });

  const filteredMaterials = rawMaterials.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddItem = () => {
    if (!newItem.name.trim()) return;
    addItem({
      name: newItem.name,
      type: 'raw',
      unit: newItem.unit as any,
      quantity: newItem.quantity,
      perUnitCost: newItem.perUnitCost,
      totalCost: newItem.quantity * newItem.perUnitCost,
    });
    setNewItem({ name: '', quantity: 0, unit: 'pcs', perUnitCost: 0 });
    setShowAddModal(false);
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
          <h2 className="text-2xl font-bold text-[#1F2937]">Raw Materials</h2>
          <p className="text-[#6B7280] mt-1">
            Manage your raw material inventory
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddModal(true)}
          className="btn-premium flex items-center gap-2"
        >
          <Plus size={18} />
          Add Material
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Materials</p>
          <p className="text-2xl font-bold text-[#1F2937] mt-1">{rawMaterials.length}</p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Stock Value</p>
          <p className="text-2xl font-bold text-[#4F6EF7] mt-1">
            ₹{rawMaterials.reduce((sum, item) => sum + item.totalCost, 0).toLocaleString()}
          </p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Low Stock Items</p>
          <p className="text-2xl font-bold text-[#F08C00] mt-1">
            {rawMaterials.filter((item) => item.quantity - item.usedQuantity < 20).length}
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
          <input
            type="text"
            placeholder="Search materials..."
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

      {/* Materials Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        {filteredMaterials.map((material) => {
          const available = material.quantity - material.usedQuantity;
          const usagePercent = (material.usedQuantity / material.quantity) * 100;
          const isLowStock = available < 20;

          return (
            <motion.div
              key={material.id}
              variants={itemVariants}
              whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
              className="card-float p-5"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Package className="text-[#4F6EF7]" size={24} />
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
                      onClick={() => deleteItem(material.id, 'raw')}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#E03131] hover:bg-red-50 last:rounded-b-xl"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Info */}
              <h3 className="font-semibold text-[#1F2937] mb-1">{material.name}</h3>
              <p className="text-sm text-[#6B7280] mb-4">Unit: {material.unit}</p>

              {/* Stock Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-[#6B7280]">Stock Level</span>
                  <span className={`font-medium ${isLowStock ? 'text-[#F08C00]' : 'text-[#2F9E44]'}`}>
                    {available} {material.unit}
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${100 - usagePercent}%` }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`h-full rounded-full ${isLowStock ? 'bg-[#F08C00]' : 'bg-[#2F9E44]'}`}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-[#6B7280] mt-1">
                  <span>Used: {material.usedQuantity}</span>
                  <span>Total: {material.quantity}</span>
                </div>
              </div>

              {/* Costs */}
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B7280]">Per Unit Cost</span>
                  <span className="font-medium text-[#1F2937]">₹{material.perUnitCost}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6B7280]">Stock Value</span>
                  <span className="font-semibold text-[#4F6EF7]">₹{material.totalCost.toLocaleString()}</span>
                </div>
              </div>

              {isLowStock && (
                <div className="mt-4 flex items-center gap-2 px-3 py-2 bg-orange-50 rounded-lg">
                  <ArrowDownRight size={14} className="text-[#F08C00]" />
                  <span className="text-xs text-[#F08C00] font-medium">Low Stock Alert</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Add Modal */}
      {showAddModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowAddModal(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 w-full max-w-md"
          >
            <h3 className="text-xl font-bold text-[#1F2937] mb-4">Add Raw Material</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Material Name</label>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  placeholder="Enter material name..."
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#1F2937]">Quantity</label>
                  <input
                    type="number"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({ ...newItem, quantity: parseFloat(e.target.value) || 0 })}
                    className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#1F2937]">Unit</label>
                  <select
                    value={newItem.unit}
                    onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                    className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                  >
                    <option value="pcs">Pieces</option>
                    <option value="kg">Kilogram</option>
                    <option value="meter">Meter</option>
                    <option value="sheet">Sheet</option>
                    <option value="box">Box</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Per Unit Cost (₹)</label>
                <input
                  type="number"
                  value={newItem.perUnitCost}
                  onChange={(e) => setNewItem({ ...newItem, perUnitCost: parseFloat(e.target.value) || 0 })}
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 border border-gray-200 rounded-xl text-[#6B7280] hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddItem}
                  className="flex-1 py-3 gradient-primary text-white rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  Add Material
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
