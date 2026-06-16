import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingCart,
  Plus,
  Check,
} from 'lucide-react';
import { useManufacturingStore, UnitType } from '../store/manufacturingStore';
import { format } from 'date-fns';

export function PurchaseEntry() {
  const { suppliers, purchases, addPurchase, rawMaterials, addItem } = useManufacturingStore();
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    itemName: '',
    quantity: 1,
    unit: 'pcs' as UnitType,
    totalCost: 0,
    supplierId: '',
    purchaseDate: format(new Date(), 'yyyy-MM-dd'),
    isNewItem: false,
  });

  const handleSubmit = () => {
    if (!formData.itemName.trim() || formData.totalCost <= 0) return;

    const supplier = suppliers.find((s) => s.id === formData.supplierId);

    // Check if item exists, if not create it
    let itemId = rawMaterials.find((i) => i.name.toLowerCase() === formData.itemName.toLowerCase())?.id;

    if (!itemId && formData.isNewItem) {
      const newItem = {
        name: formData.itemName,
        type: 'raw' as const,
        unit: formData.unit,
        quantity: formData.quantity,
        perUnitCost: formData.totalCost / formData.quantity,
        totalCost: formData.totalCost,
      };
      addItem(newItem);
      // Get the newly created item's ID
      itemId = rawMaterials.find((i) => i.name === formData.itemName)?.id || `rm-${Date.now()}`;
    }

    addPurchase({
      itemId: itemId || `rm-${Date.now()}`,
      itemName: formData.itemName,
      quantity: formData.quantity,
      unit: formData.unit,
      totalCost: formData.totalCost,
      supplierId: formData.supplierId || undefined,
      supplierName: supplier?.name,
      purchaseDate: new Date(formData.purchaseDate),
    });

    // Reset form
    setFormData({
      itemName: '',
      quantity: 1,
      unit: 'pcs',
      totalCost: 0,
      supplierId: '',
      purchaseDate: format(new Date(), 'yyyy-MM-dd'),
      isNewItem: false,
    });
    setShowAddModal(false);
  };

  const perUnitCost = formData.quantity > 0 ? formData.totalCost / formData.quantity : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937]">Purchase Entry</h2>
          <p className="text-[#6B7280] mt-1">Record new inventory purchases</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddModal(true)}
          className="btn-premium flex items-center gap-2"
        >
          <Plus size={18} />
          Record Purchase
        </motion.button>
      </div>

      {/* Recent Purchases */}
      <div className="card-float p-6">
        <h3 className="text-lg font-semibold text-[#1F2937] mb-4">Recent Purchases</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-[#6B7280] border-b border-gray-100">
                <th className="pb-3 font-medium">Item</th>
                <th className="pb-3 font-medium">Quantity</th>
                <th className="pb-3 font-medium">Total Cost</th>
                <th className="pb-3 font-medium">Per Unit</th>
                <th className="pb-3 font-medium">Supplier</th>
                <th className="pb-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {purchases.slice().reverse().map((purchase) => (
                <tr key={purchase.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-4 font-medium text-[#1F2937]">{purchase.itemName}</td>
                  <td className="py-4 text-[#6B7280]">
                    {purchase.quantity} {purchase.unit}
                  </td>
                  <td className="py-4 font-medium text-[#4F6EF7]">₹{purchase.totalCost.toLocaleString()}</td>
                  <td className="py-4 text-[#6B7280]">₹{purchase.perUnitCost.toFixed(2)}</td>
                  <td className="py-4 text-[#6B7280]">{purchase.supplierName || '-'}</td>
                  <td className="py-4 text-[#6B7280]">{format(new Date(purchase.purchaseDate), 'MMM dd, yyyy')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Purchase Modal */}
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
            className="bg-white rounded-2xl p-6 w-full max-w-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                <ShoppingCart className="text-[#2F9E44]" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1F2937]">Record Purchase</h3>
                <p className="text-sm text-[#6B7280]">Add new inventory purchase</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Item Name */}
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Item Name</label>
                <input
                  type="text"
                  value={formData.itemName}
                  onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                  placeholder="Enter item name..."
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                />
                <label className="flex items-center gap-2 mt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isNewItem}
                    onChange={(e) => setFormData({ ...formData, isNewItem: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300 text-[#4F6EF7] focus:ring-[#4F6EF7]"
                  />
                  <span className="text-sm text-[#6B7280]">This is a new item</span>
                </label>
              </div>

              {/* Quantity and Unit */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#1F2937]">Quantity</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: parseFloat(e.target.value) || 0 })}
                    className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                    min={1}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#1F2937]">Unit</label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value as UnitType })}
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

              {/* Total Cost */}
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Total Purchase Cost (₹)</label>
                <input
                  type="number"
                  value={formData.totalCost}
                  onChange={(e) => setFormData({ ...formData, totalCost: parseFloat(e.target.value) || 0 })}
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                  min={0}
                />
                {perUnitCost > 0 && (
                  <p className="text-sm text-[#6B7280] mt-1">
                    Per unit cost: <span className="font-medium text-[#4F6EF7]">₹{perUnitCost.toFixed(2)}</span>
                  </p>
                )}
              </div>

              {/* Supplier */}
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Supplier</label>
                <select
                  value={formData.supplierId}
                  onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                >
                  <option value="">Select supplier...</option>
                  {suppliers.map((supplier) => (
                    <option key={supplier.id} value={supplier.id}>
                      {supplier.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="text-sm font-medium text-[#1F2937]">Purchase Date</label>
                <input
                  type="date"
                  value={formData.purchaseDate}
                  onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                  className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                />
              </div>

              {/* Actions */}
              <div className="pt-4 flex gap-3">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 border border-gray-200 rounded-xl text-[#6B7280] hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!formData.itemName.trim() || formData.totalCost <= 0}
                  className="flex-1 py-3 gradient-primary text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Check size={18} />
                  Record Purchase
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
