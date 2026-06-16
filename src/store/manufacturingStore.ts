import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export type ItemType = 'raw' | 'process' | 'final';
export type UnitType = 'pcs' | 'kg' | 'meter' | 'sheet' | 'box';

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  unit: UnitType;
  quantity: number;
  usedQuantity: number;
  perUnitCost: number;
  totalCost: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  address: string;
}

export interface Purchase {
  id: string;
  itemId: string;
  itemName: string;
  quantity: number;
  unit: UnitType;
  totalCost: number;
  perUnitCost: number;
  supplierId?: string;
  supplierName?: string;
  purchaseDate: Date;
}

export interface ProductionInput {
  itemId: string;
  itemName: string;
  itemType: ItemType;
  quantity: number;
  perUnitCost: number;
  totalCost: number;
  availableStock: number;
}

export interface ProcessCost {
  labor: number;
  machine: number;
  cutting: number;
  finishing: number;
  total: number;
}

export interface ProductionStep {
  id: string;
  inputs: ProductionInput[];
  outputItemId: string;
  outputItemName: string;
  outputQuantity: number;
  outputType: ItemType;
  processCost: ProcessCost;
  totalBatchCost: number;
  perUnitCost: number;
  producedBy: string;
  productionDate: Date;
  notes?: string;
}

export interface Activity {
  id: string;
  type: 'production' | 'purchase' | 'stock_alert';
  title: string;
  description: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

interface ManufacturingState {
  // Data
  rawMaterials: Item[];
  processItems: Item[];
  finalProducts: Item[];
  suppliers: Supplier[];
  purchases: Purchase[];
  productionSteps: ProductionStep[];
  activities: Activity[];

  // Actions - Items
  addItem: (item: Omit<Item, 'id' | 'createdAt' | 'updatedAt' | 'usedQuantity'>) => void;
  updateItem: (id: string, updates: Partial<Item>) => void;
  deleteItem: (id: string, type: ItemType) => void;
  useItemQuantity: (id: string, type: ItemType, quantity: number) => void;
  addItemQuantity: (id: string, type: ItemType, quantity: number, cost: number) => void;

  // Actions - Suppliers
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  updateSupplier: (id: string, updates: Partial<Supplier>) => void;
  deleteSupplier: (id: string) => void;

  // Actions - Purchases
  addPurchase: (purchase: Omit<Purchase, 'id' | 'perUnitCost'>) => void;
  deletePurchase: (id: string) => void;

  // Actions - Production
  addProductionStep: (step: Omit<ProductionStep, 'id' | 'productionDate'>) => void;
  deleteProductionStep: (id: string) => void;

  // Actions - Activities
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void;

  // Getters
  getAllItems: () => Item[];
  getItemById: (id: string, type: ItemType) => Item | undefined;
  getLowStockItems: (threshold?: number) => Item[];
  getTotalInventoryValue: () => number;
}

export const useManufacturingStore = create<ManufacturingState>()(
  persist(
    (set, get) => ({
      // Initial Data
      rawMaterials: [
        { id: 'rm-1', name: 'MDF Sheet', type: 'raw', unit: 'sheet', quantity: 100, usedQuantity: 18, perUnitCost: 50, totalCost: 5000, createdAt: new Date('2024-01-01'), updatedAt: new Date() },
        { id: 'rm-2', name: 'Diamond Stone', type: 'raw', unit: 'kg', quantity: 50, usedQuantity: 12, perUnitCost: 200, totalCost: 10000, createdAt: new Date('2024-01-01'), updatedAt: new Date() },
        { id: 'rm-3', name: 'Adhesive Tape', type: 'raw', unit: 'meter', quantity: 200, usedQuantity: 45, perUnitCost: 5, totalCost: 1000, createdAt: new Date('2024-01-01'), updatedAt: new Date() },
        { id: 'rm-4', name: 'Wooden Frame', type: 'raw', unit: 'pcs', quantity: 75, usedQuantity: 20, perUnitCost: 80, totalCost: 6000, createdAt: new Date('2024-01-01'), updatedAt: new Date() },
      ],
      processItems: [
        { id: 'pi-1', name: 'Raw Sathiya', type: 'process', unit: 'pcs', quantity: 45, usedQuantity: 15, perUnitCost: 150, totalCost: 6750, createdAt: new Date('2024-01-05'), updatedAt: new Date() },
        { id: 'pi-2', name: 'Diamond Sathiya', type: 'process', unit: 'pcs', quantity: 30, usedQuantity: 8, perUnitCost: 280, totalCost: 8400, createdAt: new Date('2024-01-08'), updatedAt: new Date() },
      ],
      finalProducts: [
        { id: 'fp-1', name: 'Packed Sathiya', type: 'final', unit: 'pcs', quantity: 25, usedQuantity: 0, perUnitCost: 350, totalCost: 8750, createdAt: new Date('2024-01-10'), updatedAt: new Date() },
        { id: 'fp-2', name: 'Premium Frame', type: 'final', unit: 'pcs', quantity: 15, usedQuantity: 0, perUnitCost: 420, totalCost: 6300, createdAt: new Date('2024-01-12'), updatedAt: new Date() },
      ],
      suppliers: [
        { id: 'sup-1', name: 'Shree Materials Ltd', contact: '+91 98765 43210', email: 'contact@shreematerials.com', address: 'Mumbai, Maharashtra' },
        { id: 'sup-2', name: 'Diamond Traders', contact: '+91 98765 43211', email: 'sales@diamondtraders.com', address: 'Surat, Gujarat' },
      ],
      purchases: [
        { id: 'pur-1', itemId: 'rm-1', itemName: 'MDF Sheet', quantity: 100, unit: 'sheet', totalCost: 5000, perUnitCost: 50, supplierId: 'sup-1', supplierName: 'Shree Materials Ltd', purchaseDate: new Date('2024-01-01') },
        { id: 'pur-2', itemId: 'rm-2', itemName: 'Diamond Stone', quantity: 50, unit: 'kg', totalCost: 10000, perUnitCost: 200, supplierId: 'sup-2', supplierName: 'Diamond Traders', purchaseDate: new Date('2024-01-02') },
      ],
      productionSteps: [
        {
          id: 'prod-1',
          inputs: [{ itemId: 'rm-1', itemName: 'MDF Sheet', itemType: 'raw', quantity: 20, perUnitCost: 50, totalCost: 1000, availableStock: 82 }],
          outputItemId: 'pi-1',
          outputItemName: 'Raw Sathiya',
          outputQuantity: 20,
          outputType: 'process',
          processCost: { labor: 300, machine: 200, cutting: 300, finishing: 200, total: 1000 },
          totalBatchCost: 2000,
          perUnitCost: 100,
          producedBy: 'Admin',
          productionDate: new Date('2024-01-05T09:20:00'),
        },
        {
          id: 'prod-2',
          inputs: [
            { itemId: 'pi-1', itemName: 'Raw Sathiya', itemType: 'process', quantity: 15, perUnitCost: 150, totalCost: 2250, availableStock: 45 },
            { itemId: 'rm-2', itemName: 'Diamond Stone', itemType: 'raw', quantity: 5, perUnitCost: 200, totalCost: 1000, availableStock: 38 },
          ],
          outputItemId: 'pi-2',
          outputItemName: 'Diamond Sathiya',
          outputQuantity: 15,
          outputType: 'process',
          processCost: { labor: 400, machine: 300, cutting: 150, finishing: 200, total: 1050 },
          totalBatchCost: 4300,
          perUnitCost: 286.67,
          producedBy: 'Admin',
          productionDate: new Date('2024-01-08T10:45:00'),
        },
        {
          id: 'prod-3',
          inputs: [{ itemId: 'pi-2', itemName: 'Diamond Sathiya', itemType: 'process', quantity: 10, perUnitCost: 280, totalCost: 2800, availableStock: 30 }],
          outputItemId: 'fp-1',
          outputItemName: 'Packed Sathiya',
          outputQuantity: 10,
          outputType: 'final',
          processCost: { labor: 200, machine: 100, cutting: 0, finishing: 300, total: 600 },
          totalBatchCost: 3400,
          perUnitCost: 340,
          producedBy: 'Admin',
          productionDate: new Date('2024-01-10T12:30:00'),
        },
      ],
      activities: [
        { id: 'act-1', type: 'production', title: 'Production Completed', description: 'MDF Sheet → Raw Sathiya (20 pcs)', timestamp: new Date('2024-01-05T09:20:00') },
        { id: 'act-2', type: 'production', title: 'Production Completed', description: 'Raw Sathiya → Diamond Sathiya (15 pcs)', timestamp: new Date('2024-01-08T10:45:00') },
        { id: 'act-3', type: 'production', title: 'Production Completed', description: 'Diamond Sathiya → Packed Sathiya (10 pcs)', timestamp: new Date('2024-01-10T12:30:00') },
        { id: 'act-4', type: 'purchase', title: 'Purchase Added', description: '100 MDF Sheets from Shree Materials', timestamp: new Date('2024-01-01T10:00:00') },
      ],

      // Actions - Items
      addItem: (item) => {
        const newItem: Item = {
          ...item,
          id: `${item.type === 'raw' ? 'rm' : item.type === 'process' ? 'pi' : 'fp'}-${Date.now()}`,
          usedQuantity: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          [item.type === 'raw' ? 'rawMaterials' : item.type === 'process' ? 'processItems' : 'finalProducts']:
            [...state[item.type === 'raw' ? 'rawMaterials' : item.type === 'process' ? 'processItems' : 'finalProducts'], newItem],
        }));
      },

      updateItem: (id, updates) => {
        const updateInArray = (items: Item[]) =>
          items.map((item) => (item.id === id ? { ...item, ...updates, updatedAt: new Date() } : item));
        set((state) => ({
          rawMaterials: updateInArray(state.rawMaterials),
          processItems: updateInArray(state.processItems),
          finalProducts: updateInArray(state.finalProducts),
        }));
      },

      deleteItem: (id, type) => {
        const key = type === 'raw' ? 'rawMaterials' : type === 'process' ? 'processItems' : 'finalProducts';
        set((state) => ({
          [key]: state[key].filter((item) => item.id !== id),
        }));
      },

      useItemQuantity: (id, type, quantity) => {
        const key = type === 'raw' ? 'rawMaterials' : type === 'process' ? 'processItems' : 'finalProducts';
        set((state) => ({
          [key]: state[key].map((item) =>
            item.id === id
              ? { ...item, usedQuantity: item.usedQuantity + quantity, updatedAt: new Date() }
              : item
          ),
        }));
      },

      addItemQuantity: (id, type, quantity, cost) => {
        const key = type === 'raw' ? 'rawMaterials' : type === 'process' ? 'processItems' : 'finalProducts';
        set((state) => ({
          [key]: state[key].map((item) => {
            if (item.id !== id) return item;
            const newQuantity = item.quantity + quantity;
            const newTotalCost = item.totalCost + cost;
            return {
              ...item,
              quantity: newQuantity,
              totalCost: newTotalCost,
              perUnitCost: newTotalCost / (newQuantity - item.usedQuantity),
              updatedAt: new Date(),
            };
          }),
        }));
      },

      // Actions - Suppliers
      addSupplier: (supplier) => {
        const newSupplier: Supplier = { ...supplier, id: `sup-${Date.now()}` };
        set((state) => ({ suppliers: [...state.suppliers, newSupplier] }));
      },

      updateSupplier: (id, updates) => {
        set((state) => ({
          suppliers: state.suppliers.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }));
      },

      deleteSupplier: (id) => {
        set((state) => ({ suppliers: state.suppliers.filter((s) => s.id !== id) }));
      },

      // Actions - Purchases
      addPurchase: (purchase) => {
        const perUnitCost = purchase.totalCost / purchase.quantity;
        const newPurchase: Purchase = { ...purchase, id: `pur-${Date.now()}`, perUnitCost };
        set((state) => ({ purchases: [...state.purchases, newPurchase] }));
        // Also update item quantity
        const store = get();
        const item = store.getItemById(purchase.itemId, 'raw');
        if (item) {
          store.addItemQuantity(purchase.itemId, 'raw', purchase.quantity, purchase.totalCost);
        }
        // Add activity
        store.addActivity({
          type: 'purchase',
          title: 'Purchase Added',
          description: `${purchase.quantity} ${purchase.itemName} from ${purchase.supplierName || 'Unknown'}`,
        });
      },

      deletePurchase: (id) => {
        set((state) => ({ purchases: state.purchases.filter((p) => p.id !== id) }));
      },

      // Actions - Production
      addProductionStep: (step) => {
        const newStep: ProductionStep = { ...step, id: `prod-${Date.now()}`, productionDate: new Date() };
        set((state) => ({ productionSteps: [...state.productionSteps, newStep] }));

        // Update input items (mark as used)
        const store = get();
        step.inputs.forEach((input) => {
          store.useItemQuantity(input.itemId, input.itemType, input.quantity);
        });

        // Add or update output item
        const existingItem = store.getItemById(step.outputItemId, step.outputType);
        if (existingItem) {
          store.updateItem(step.outputItemId, {
            quantity: existingItem.quantity + step.outputQuantity,
            perUnitCost: step.perUnitCost,
            totalCost: (existingItem.quantity + step.outputQuantity) * step.perUnitCost,
          });
        } else {
          store.addItem({
            name: step.outputItemName,
            type: step.outputType,
            unit: 'pcs',
            quantity: step.outputQuantity,
            perUnitCost: step.perUnitCost,
            totalCost: step.totalBatchCost,
          });
        }

        // Add activity
        store.addActivity({
          type: 'production',
          title: 'Production Completed',
          description: `${step.inputs.map((i) => i.itemName).join(', ')} → ${step.outputItemName} (${step.outputQuantity} pcs)`,
        });
      },

      deleteProductionStep: (id) => {
        set((state) => ({ productionSteps: state.productionSteps.filter((p) => p.id !== id) }));
      },

      // Actions - Activities
      addActivity: (activity) => {
        const newActivity: Activity = { ...activity, id: `act-${Date.now()}`, timestamp: new Date() };
        set((state) => ({ activities: [newActivity, ...state.activities].slice(0, 50) }));
      },

      // Getters
      getAllItems: () => {
        const state = get();
        return [...state.rawMaterials, ...state.processItems, ...state.finalProducts];
      },

      getItemById: (id, type) => {
        const state = get();
        const items = type === 'raw' ? state.rawMaterials : type === 'process' ? state.processItems : state.finalProducts;
        return items.find((item) => item.id === id);
      },

      getLowStockItems: (threshold = 10) => {
        const state = get();
        return [...state.rawMaterials, ...state.processItems, ...state.finalProducts].filter(
          (item) => item.quantity - item.usedQuantity < threshold
        );
      },

      getTotalInventoryValue: () => {
        const state = get();
        const calculateValue = (items: Item[]) =>
          items.reduce((sum, item) => sum + (item.quantity - item.usedQuantity) * item.perUnitCost, 0);
        return calculateValue(state.rawMaterials) + calculateValue(state.processItems) + calculateValue(state.finalProducts);
      },
    }),
    {
      name: 'manufacturing-store',
    }
  )
);
