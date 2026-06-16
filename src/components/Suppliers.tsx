import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Plus,
  Search,
  Phone,
  Mail,
  MapPin,
  MoreVertical,
  Edit2,
  Trash2,
  Filter,
} from 'lucide-react';
import { useManufacturingStore } from '../store/manufacturingStore';

export function Suppliers() {
  const { suppliers, addSupplier, deleteSupplier } = useManufacturingStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSupplier, setNewSupplier] = useState({ name: '', contact: '', email: '', address: '' });

  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddSupplier = () => {
    if (!newSupplier.name.trim()) return;
    addSupplier(newSupplier);
    setNewSupplier({ name: '', contact: '', email: '', address: '' });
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
          <h2 className="text-2xl font-bold text-[#1F2937]">Suppliers</h2>
          <p className="text-[#6B7280] mt-1">Manage your supplier contacts</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddModal(true)}
          className="btn-premium flex items-center gap-2"
        >
          <Plus size={18} />
          Add Supplier
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Suppliers</p>
          <p className="text-2xl font-bold text-[#1F2937] mt-1">{suppliers.length}</p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Active Orders</p>
          <p className="text-2xl font-bold text-[#4F6EF7] mt-1">5</p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Purchases</p>
          <p className="text-2xl font-bold text-green-600 mt-1">₹45,000</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
          <input
            type="text"
            placeholder="Search suppliers..."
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

      {/* Suppliers Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredSuppliers.map((supplier) => (
          <motion.div
            key={supplier.id}
            variants={itemVariants}
            whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
            className="card-float p-5"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center">
                <Building2 className="text-[#4F6EF7]" size={28} />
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
                    onClick={() => deleteSupplier(supplier.id)}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#E03131] hover:bg-red-50 last:rounded-b-xl"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </div>

            <h3 className="font-semibold text-[#1F2937] text-lg mb-4">{supplier.name}</h3>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                  <Phone size={14} className="text-[#6B7280]" />
                </div>
                <span className="text-[#1F2937]">{supplier.contact}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                  <Mail size={14} className="text-[#6B7280]" />
                </div>
                <span className="text-[#1F2937] truncate">{supplier.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-[#6B7280]" />
                </div>
                <span className="text-[#6B7280] truncate">{supplier.address}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#6B7280]">Total Orders</span>
                <span className="font-semibold text-[#1F2937]">12</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Add Supplier Modal */}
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
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Building2 className="text-[#4F6EF7]" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1F2937]">Add Supplier</h3>
                <p className="text-sm text-[#6B7280]">Create new supplier contact</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Supplier Name</label>
                <input
                  type="text"
                  value={newSupplier.name}
                  onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
                  placeholder="Enter supplier name..."
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Contact Number</label>
                <input
                  type="text"
                  value={newSupplier.contact}
                  onChange={(e) => setNewSupplier({ ...newSupplier, contact: e.target.value })}
                  placeholder="Enter contact number..."
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Email Address</label>
                <input
                  type="email"
                  value={newSupplier.email}
                  onChange={(e) => setNewSupplier({ ...newSupplier, email: e.target.value })}
                  placeholder="Enter email address..."
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Address</label>
                <textarea
                  value={newSupplier.address}
                  onChange={(e) => setNewSupplier({ ...newSupplier, address: e.target.value })}
                  placeholder="Enter address..."
                  rows={3}
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none resize-none"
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
                  onClick={handleAddSupplier}
                  disabled={!newSupplier.name.trim()}
                  className="flex-1 py-3 gradient-primary text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Supplier
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
