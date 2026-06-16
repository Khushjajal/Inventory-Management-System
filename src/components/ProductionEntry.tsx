import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  X,
  Search,
  Package,
  Layers,
  Calculator,
  Factory,
  Check,
} from 'lucide-react';
import { useManufacturingStore, ItemType, ProductionInput, ProcessCost, Item } from '../store/manufacturingStore';

interface SelectedInput {
  id: string;
  itemId: string;
  itemName: string;
  itemType: ItemType;
  availableStock: number;
  quantity: number;
  perUnitCost: number;
  totalCost: number;
}

export function ProductionEntry() {
  const { rawMaterials, processItems, addProductionStep, addItem } = useManufacturingStore();

  // Input Materials State
  const [selectedInputs, setSelectedInputs] = useState<SelectedInput[]>([]);
  const [showInputSearch, setShowInputSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Output State
  const [outputMode, setOutputMode] = useState<'existing' | 'new'>('existing');
  const [selectedOutput, setSelectedOutput] = useState<Item | null>(null);
  const [newItemName, setNewItemName] = useState('');
  const [outputQuantity, setOutputQuantity] = useState(1);
  const [outputType, setOutputType] = useState<ItemType>('process');

  // Process Costs
  const [processCosts, setProcessCosts] = useState<ProcessCost>({
    labor: 0,
    machine: 0,
    cutting: 0,
    finishing: 0,
    total: 0,
  });

  // Available items for input
  const availableItems = [
    ...rawMaterials.filter((item) => item.quantity - item.usedQuantity > 0).map((item) => ({ ...item, type: 'raw' as ItemType })),
    ...processItems.filter((item) => item.quantity - item.usedQuantity > 0).map((item) => ({ ...item, type: 'process' as ItemType })),
  ];

  // Filter items based on search and exclude already selected
  const filteredItems = availableItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !selectedInputs.some((input) => input.itemId === item.id)
  );

  // Add input item
  const addInputItem = (item: Item & { type: ItemType }) => {
    const available = item.quantity - item.usedQuantity;
    const newInput: SelectedInput = {
      id: `input-${Date.now()}`,
      itemId: item.id,
      itemName: item.name,
      itemType: item.type,
      availableStock: available,
      quantity: 1,
      perUnitCost: item.perUnitCost,
      totalCost: item.perUnitCost,
    };
    setSelectedInputs([...selectedInputs, newInput]);
    setShowInputSearch(false);
    setSearchQuery('');
  };

  // Update input quantity
  const updateInputQuantity = (id: string, quantity: number) => {
    setSelectedInputs(
      selectedInputs.map((input) => {
        if (input.id !== id) return input;
        const validQty = Math.min(Math.max(1, quantity), input.availableStock);
        return {
          ...input,
          quantity: validQty,
          totalCost: validQty * input.perUnitCost,
        };
      })
    );
  };

  // Remove input item
  const removeInputItem = (id: string) => {
    setSelectedInputs(selectedInputs.filter((input) => input.id !== id));
  };

  // Calculate total material cost
  const totalMaterialCost = selectedInputs.reduce((sum, input) => sum + input.totalCost, 0);

  // Calculate process cost total
  const updateProcessCost = (field: keyof Omit<ProcessCost, 'total'>, value: number) => {
    const newCosts = { ...processCosts, [field]: value };
    newCosts.total = newCosts.labor + newCosts.machine + newCosts.cutting + newCosts.finishing;
    setProcessCosts(newCosts);
  };

  // Calculate final costs
  const totalBatchCost = totalMaterialCost + processCosts.total;
  const perUnitCost = outputQuantity > 0 ? totalBatchCost / outputQuantity : 0;

  // Handle production submission
  const handleSubmit = () => {
    if (selectedInputs.length === 0) return;
    if (outputMode === 'new' && !newItemName.trim()) return;
    if (outputMode === 'existing' && !selectedOutput) return;

    const productionInputs: ProductionInput[] = selectedInputs.map((input) => ({
      itemId: input.itemId,
      itemName: input.itemName,
      itemType: input.itemType,
      quantity: input.quantity,
      perUnitCost: input.perUnitCost,
      totalCost: input.totalCost,
      availableStock: input.availableStock,
    }));

    let outputItemId: string;
    let outputItemName: string;

    if (outputMode === 'new') {
      // Create new item first
      const newItem = {
        name: newItemName,
        type: outputType,
        unit: 'pcs' as const,
        quantity: outputQuantity,
        perUnitCost: perUnitCost,
        totalCost: totalBatchCost,
      };
      // Get the ID that will be assigned
      outputItemId = `${outputType === 'raw' ? 'rm' : outputType === 'process' ? 'pi' : 'fp'}-${Date.now() + 1}`;
      outputItemName = newItemName;
      addItem(newItem);
    } else {
      outputItemId = selectedOutput!.id;
      outputItemName = selectedOutput!.name;
    }

    addProductionStep({
      inputs: productionInputs,
      outputItemId,
      outputItemName,
      outputQuantity,
      outputType: outputMode === 'new' ? outputType : selectedOutput!.type,
      processCost: processCosts,
      totalBatchCost,
      perUnitCost,
      producedBy: 'Admin',
      notes: '',
    });

    // Reset form
    setSelectedInputs([]);
    setSelectedOutput(null);
    setNewItemName('');
    setOutputQuantity(1);
    setOutputType('process');
    setProcessCosts({ labor: 0, machine: 0, cutting: 0, finishing: 0, total: 0 });
    setOutputMode('existing');
  };

  const canSubmit = selectedInputs.length > 0 && (outputMode === 'new' ? newItemName.trim() : selectedOutput) && outputQuantity > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 max-w-7xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#1F2937]">New Production Entry</h2>
        <p className="text-[#6B7280] mt-1">Track your manufacturing process step by step</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN - Input Materials */}
        <div className="space-y-4">
          <div className="card-float p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Package className="text-[#4F6EF7]" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#1F2937]">Input Materials</h3>
                <p className="text-xs text-[#6B7280]">Select raw materials and process items</p>
              </div>
            </div>

            {/* Selected Inputs */}
            <div className="space-y-3 mb-4">
              <AnimatePresence>
                {selectedInputs.map((input) => (
                  <motion.div
                    key={input.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-gray-50 rounded-xl p-4 border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          input.itemType === 'raw' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {input.itemType === 'raw' ? 'Raw Material' : 'Process Item'}
                        </span>
                        <h4 className="font-semibold text-[#1F2937] mt-1">{input.itemName}</h4>
                      </div>
                      <button
                        onClick={() => removeInputItem(input.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-[#6B7280] hover:text-red-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-sm text-[#6B7280] mb-3">
                      <span>Available: {input.availableStock} pcs</span>
                      <span>₹{input.perUnitCost}/unit</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateInputQuantity(input.id, input.quantity - 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:border-[#4F6EF7] transition-colors"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={input.quantity}
                        onChange={(e) => updateInputQuantity(input.id, parseInt(e.target.value) || 1)}
                        className="w-16 text-center font-semibold bg-transparent"
                        min={1}
                        max={input.availableStock}
                      />
                      <button
                        onClick={() => updateInputQuantity(input.id, input.quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:border-[#4F6EF7] transition-colors"
                      >
                        +
                      </button>
                      <div className="flex-1 text-right">
                        <span className="font-semibold text-[#4F6EF7]">₹{input.totalCost.toLocaleString()}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Add Input Button */}
            {!showInputSearch ? (
              <button
                onClick={() => setShowInputSearch(true)}
                className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-[#6B7280] hover:border-[#4F6EF7] hover:text-[#4F6EF7] transition-all flex items-center justify-center gap-2"
              >
                <Plus size={18} />
                Add Input Material
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative"
              >
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                  <input
                    type="text"
                    placeholder="Search materials..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                    autoFocus
                  />
                </div>
                <div className="max-h-64 overflow-y-auto space-y-2">
                  {filteredItems.length === 0 ? (
                    <p className="text-center text-[#6B7280] py-4">No materials found</p>
                  ) : (
                    <>
                      <p className="text-xs font-medium text-[#6B7280] px-2">Raw Materials</p>
                      {filteredItems
                        .filter((item) => item.type === 'raw')
                        .map((item) => (
                          <button
                            key={item.id}
                            onClick={() => addInputItem(item)}
                            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors text-left"
                          >
                            <div>
                              <p className="font-medium text-sm text-[#1F2937]">{item.name}</p>
                              <p className="text-xs text-[#6B7280]">
                                {item.quantity - item.usedQuantity} available • ₹{item.perUnitCost}/unit
                              </p>
                            </div>
                            <Plus size={16} className="text-[#4F6EF7]" />
                          </button>
                        ))}
                      <p className="text-xs font-medium text-[#6B7280] px-2 mt-3">Process Items</p>
                      {filteredItems
                        .filter((item) => item.type === 'process')
                        .map((item) => (
                          <button
                            key={item.id}
                            onClick={() => addInputItem(item)}
                            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors text-left"
                          >
                            <div>
                              <p className="font-medium text-sm text-[#1F2937]">{item.name}</p>
                              <p className="text-xs text-[#6B7280]">
                                {item.quantity - item.usedQuantity} available • ₹{item.perUnitCost}/unit
                              </p>
                            </div>
                            <Plus size={16} className="text-[#4F6EF7]" />
                          </button>
                        ))}
                    </>
                  )}
                </div>
                <button
                  onClick={() => setShowInputSearch(false)}
                  className="mt-3 text-sm text-[#6B7280] hover:text-[#1F2937]"
                >
                  Cancel
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* CENTER COLUMN - Cost Summary */}
        <div className="space-y-4">
          <div className="card-float p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                <Calculator className="text-purple-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#1F2937]">Cost Summary</h3>
                <p className="text-xs text-[#6B7280]">Material and process costs</p>
              </div>
            </div>

            {/* Material Costs */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <h4 className="text-sm font-medium text-[#1F2937] mb-3">Material Costs</h4>
              {selectedInputs.length === 0 ? (
                <p className="text-sm text-[#6B7280] text-center py-4">No materials selected</p>
              ) : (
                <div className="space-y-2">
                  {selectedInputs.map((input) => (
                    <div key={input.id} className="flex items-center justify-between text-sm">
                      <span className="text-[#6B7280]">
                        {input.itemName} × {input.quantity}
                      </span>
                      <span className="font-medium text-[#1F2937]">₹{input.totalCost.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-[#1F2937]">Total Material Cost</span>
                      <span className="text-[#4F6EF7]">₹{totalMaterialCost.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Process Costs */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <h4 className="text-sm font-medium text-[#1F2937] mb-3">Process Costs</h4>
              <div className="space-y-3">
                {[
                  { key: 'labor', label: 'Labor Cost' },
                  { key: 'machine', label: 'Machine Cost' },
                  { key: 'cutting', label: 'Cutting Cost' },
                  { key: 'finishing', label: 'Finishing Cost' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">{label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#6B7280]">₹</span>
                      <input
                        type="number"
                        value={processCosts[key as keyof Omit<ProcessCost, 'total'>]}
                        onChange={(e) => updateProcessCost(key as keyof Omit<ProcessCost, 'total'>, parseFloat(e.target.value) || 0)}
                        className="w-24 px-3 py-1.5 text-right bg-white border border-gray-200 rounded-lg focus:border-[#4F6EF7] outline-none text-sm"
                        placeholder="0"
                        min={0}
                      />
                    </div>
                  </div>
                ))}
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="flex items-center justify-between font-semibold">
                    <span className="text-[#1F2937]">Total Process Cost</span>
                    <span className="text-purple-600">₹{processCosts.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Total Batch Cost */}
            <div className="gradient-primary rounded-xl p-4 text-white">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/80">Total Batch Cost</span>
                <span className="text-2xl font-bold">₹{totalBatchCost.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/80">Per Unit Cost</span>
                <span className="text-xl font-semibold">₹{perUnitCost.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Output Item */}
        <div className="space-y-4">
          <div className="card-float p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                <Factory className="text-[#2F9E44]" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#1F2937]">Output Item</h3>
                <p className="text-xs text-[#6B7280]">Define what you are producing</p>
              </div>
            </div>

            {/* Output Mode Toggle */}
            <div className="flex gap-2 p-1 bg-gray-100 rounded-xl mb-4">
              <button
                onClick={() => setOutputMode('existing')}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  outputMode === 'existing'
                    ? 'bg-white text-[#1F2937] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                Existing Item
              </button>
              <button
                onClick={() => setOutputMode('new')}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  outputMode === 'new'
                    ? 'bg-white text-[#1F2937] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                Create New
              </button>
            </div>

            {/* Existing Item Selection */}
            {outputMode === 'existing' && (
              <div className="space-y-3">
                <label className="text-sm font-medium text-[#1F2937]">Select Item</label>
                <select
                  value={selectedOutput?.id || ''}
                  onChange={(e) => {
                    const item = [...processItems, ...rawMaterials, ...useManufacturingStore.getState().finalProducts].find(
                      (i) => i.id === e.target.value
                    );
                    setSelectedOutput(item || null);
                  }}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                >
                  <option value="">Select an item...</option>
                  <optgroup label="Process Items">
                    {processItems.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} (Stock: {item.quantity - item.usedQuantity})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Final Products">
                    {useManufacturingStore.getState().finalProducts.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} (Stock: {item.quantity - item.usedQuantity})
                      </option>
                    ))}
                  </optgroup>
                </select>
                {selectedOutput && (
                  <div className="p-3 bg-blue-50 rounded-xl">
                    <p className="text-sm text-[#1F2937]">
                      Current Stock: <span className="font-semibold">{selectedOutput.quantity - selectedOutput.usedQuantity} {selectedOutput.unit}</span>
                    </p>
                    <p className="text-sm text-[#6B7280] mt-1">
                      Current Cost: ₹{selectedOutput.perUnitCost}/unit
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* New Item Creation */}
            {outputMode === 'new' && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-[#1F2937]">Item Name</label>
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="Enter item name..."
                    className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#1F2937]">Classification</label>
                  <div className="flex gap-2 mt-2">
                    {[
                      { value: 'process', label: 'Process Item', icon: Layers },
                      { value: 'final', label: 'Final Product', icon: Package },
                    ].map(({ value, label, icon: Icon }) => (
                      <button
                        key={value}
                        onClick={() => setOutputType(value as ItemType)}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 transition-all ${
                          outputType === value
                            ? 'border-[#4F6EF7] bg-[#4F6EF7]/5 text-[#4F6EF7]'
                            : 'border-gray-200 hover:border-gray-300 text-[#6B7280]'
                        }`}
                      >
                        <Icon size={16} />
                        <span className="text-sm font-medium">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Output Quantity */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <label className="text-sm font-medium text-[#1F2937]">Produced Quantity</label>
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => setOutputQuantity(Math.max(1, outputQuantity - 1))}
                  className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors font-semibold"
                >
                  -
                </button>
                <input
                  type="number"
                  value={outputQuantity}
                  onChange={(e) => setOutputQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 text-center text-2xl font-bold bg-transparent"
                  min={1}
                />
                <button
                  onClick={() => setOutputQuantity(outputQuantity + 1)}
                  className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors font-semibold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: canSubmit ? 1.02 : 1 }}
            whileTap={{ scale: canSubmit ? 0.98 : 1 }}
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`w-full py-4 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 ${
              canSubmit
                ? 'gradient-primary hover:shadow-lg hover:shadow-blue-500/30'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            <Check size={20} />
            Complete Production Step
          </motion.button>

          {!canSubmit && (
            <p className="text-center text-sm text-[#6B7280]">
              Add input materials and select/create output to continue
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
