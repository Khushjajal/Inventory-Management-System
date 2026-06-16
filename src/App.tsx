import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { TopNavbar } from './components/TopNavbar';
import { Dashboard } from './components/Dashboard';
import { RawMaterials } from './components/RawMaterials';
import { ProcessInventory } from './components/ProcessInventory';
import { FinalProducts } from './components/FinalProducts';
import { ProductionEntry } from './components/ProductionEntry';
import { PurchaseEntry } from './components/PurchaseEntry';
import { Suppliers } from './components/Suppliers';
import { MaterialUsageReport } from './components/MaterialUsageReport';
import { ProductionReport } from './components/ProductionReport';
import { StockReport } from './components/StockReport';
import { Analytics } from './components/Analytics';
import { Users } from './components/Users';
import { Settings } from './components/Settings';

type PageType =
  | 'dashboard'
  | 'raw-materials'
  | 'process-inventory'
  | 'final-products'
  | 'production-entry'
  | 'purchase-entry'
  | 'suppliers'
  | 'material-usage'
  | 'production-report'
  | 'stock-report'
  | 'analytics'
  | 'users'
  | 'settings';

const pageTitles: Record<PageType, string> = {
  dashboard: 'Dashboard',
  'raw-materials': 'Raw Materials',
  'process-inventory': 'Process Inventory',
  'final-products': 'Final Products',
  'production-entry': 'Production Entry',
  'purchase-entry': 'Purchase Entry',
  suppliers: 'Suppliers',
  'material-usage': 'Material Usage Report',
  'production-report': 'Production Report',
  'stock-report': 'Stock Report',
  analytics: 'Analytics',
  users: 'Users & Roles',
  settings: 'Settings',
};

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'raw-materials':
        return <RawMaterials />;
      case 'process-inventory':
        return <ProcessInventory />;
      case 'final-products':
        return <FinalProducts />;
      case 'production-entry':
        return <ProductionEntry />;
      case 'purchase-entry':
        return <PurchaseEntry />;
      case 'suppliers':
        return <Suppliers />;
      case 'material-usage':
        return <MaterialUsageReport />;
      case 'production-report':
        return <ProductionReport />;
      case 'stock-report':
        return <StockReport />;
      case 'analytics':
        return <Analytics />;
      case 'users':
        return <Users />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FB]">
      {/* Sidebar */}
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${
          sidebarCollapsed ? 'ml-[96px]' : 'ml-[296px]'
        }`}
      >
        {/* Top Navbar */}
        <TopNavbar
          onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          onQuickAdd={() => setShowQuickAdd(true)}
          pageTitle={pageTitles[currentPage]}
        />

        {/* Page Content */}
        <main className="pt-4 pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Quick Add Modal */}
      {showQuickAdd && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowQuickAdd(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 w-full max-w-md"
          >
            <h3 className="text-xl font-bold text-[#1F2937] mb-4">Quick Add</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setShowQuickAdd(false);
                  setCurrentPage('production-entry');
                }}
                className="p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-[#4F6EF7] flex items-center justify-center mb-3">
                  <span className="text-white text-xl">+</span>
                </div>
                <p className="font-medium text-[#1F2937]">Production</p>
                <p className="text-sm text-[#6B7280]">Record new production</p>
              </button>
              <button
                onClick={() => {
                  setShowQuickAdd(false);
                  setCurrentPage('purchase-entry');
                }}
                className="p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-[#2F9E44] flex items-center justify-center mb-3">
                  <span className="text-white text-xl">+</span>
                </div>
                <p className="font-medium text-[#1F2937]">Purchase</p>
                <p className="text-sm text-[#6B7280]">Add inventory purchase</p>
              </button>
              <button
                onClick={() => {
                  setShowQuickAdd(false);
                  setCurrentPage('raw-materials');
                }}
                className="p-4 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center mb-3">
                  <span className="text-white text-xl">+</span>
                </div>
                <p className="font-medium text-[#1F2937]">Material</p>
                <p className="text-sm text-[#6B7280]">Add raw material</p>
              </button>
              <button
                onClick={() => {
                  setShowQuickAdd(false);
                  setCurrentPage('suppliers');
                }}
                className="p-4 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F08C00] flex items-center justify-center mb-3">
                  <span className="text-white text-xl">+</span>
                </div>
                <p className="font-medium text-[#1F2937]">Supplier</p>
                <p className="text-sm text-[#6B7280]">Add new supplier</p>
              </button>
            </div>
            <button
              onClick={() => setShowQuickAdd(false)}
              className="w-full mt-4 py-3 border border-gray-200 rounded-xl text-[#6B7280] hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default App;
