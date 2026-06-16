import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  Settings,
  Users,
  ChevronRight,
  ChevronLeft,
  Factory,
  ShoppingCart,
  FileText,
  ChevronDown,
  LogOut,
  Box,
} from 'lucide-react';
import { useState } from 'react';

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

interface SidebarProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

interface MenuItem {
  id: PageType;
  label: string;
  icon: React.ReactNode;
  children?: { id: PageType; label: string }[];
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: <Package size={20} />,
    children: [
      { id: 'raw-materials', label: 'Raw Materials' },
      { id: 'process-inventory', label: 'Process Inventory' },
      { id: 'final-products', label: 'Final Products' },
    ],
  } as any,
  { id: 'production-entry', label: 'Production Entry', icon: <Factory size={20} /> },
  {
    id: 'purchases',
    label: 'Purchases',
    icon: <ShoppingCart size={20} />,
    children: [
      { id: 'purchase-entry', label: 'Purchase Entry' },
      { id: 'suppliers', label: 'Suppliers' },
    ],
  } as any,
  {
    id: 'reports',
    label: 'Reports',
    icon: <FileText size={20} />,
    children: [
      { id: 'material-usage', label: 'Material Usage' },
      { id: 'production-report', label: 'Production' },
      { id: 'stock-report', label: 'Stock' },
      { id: 'analytics', label: 'Analytics' },
    ],
  } as any,
  { id: 'users', label: 'Users & Roles', icon: <Users size={20} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
];

export function Sidebar({ currentPage, onPageChange, isCollapsed, onToggleCollapse }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['inventory', 'purchases', 'reports']);

  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) =>
      prev.includes(menuId) ? prev.filter((id) => id !== menuId) : [...prev, menuId]
    );
  };

  const isActive = (id: string) => {
    if (id === currentPage) return true;
    const menu = menuItems.find((m) => m.id === id);
    return menu?.children?.some((child) => child.id === currentPage) ?? false;
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-4 top-4 bottom-4 z-50 bg-white rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden flex flex-col"
    >
      {/* Logo */}
      <div className="p-6 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Box className="text-white" size={20} />
              </div>
              <div>
                <h1 className="font-bold text-[#1F2937] text-lg">ManuTrack</h1>
                <p className="text-xs text-[#6B7280]">Inventory System</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {isCollapsed && (
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 mx-auto">
            <Box className="text-white" size={20} />
          </div>
        )}
        {!isCollapsed && (
          <button
            onClick={onToggleCollapse}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft size={18} className="text-[#6B7280]" />
          </button>
        )}
      </div>

      {isCollapsed && (
        <button
          onClick={onToggleCollapse}
          className="mx-auto mb-4 p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronRight size={18} className="text-[#6B7280]" />
        </button>
      )}

      {/* Menu */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              {item.children ? (
                <div>
                  <button
                    onClick={() => !isCollapsed && toggleMenu(item.id)}
                    className={`w-full sidebar-item ${isActive(item.id) ? 'text-[#4F6EF7]' : ''}`}
                  >
                    <span className="sidebar-icon">{item.icon}</span>
                    {!isCollapsed && (
                      <>
                        <span className="flex-1 text-left font-medium text-sm">{item.label}</span>
                        <motion.span
                          animate={{ rotate: expandedMenus.includes(item.id) ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown size={16} />
                        </motion.span>
                      </>
                    )}
                  </button>
                  <AnimatePresence>
                    {!isCollapsed && expandedMenus.includes(item.id) && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden ml-4 mt-1 space-y-1"
                      >
                        {item.children.map((child) => (
                          <li key={child.id}>
                            <button
                              onClick={() => onPageChange(child.id as PageType)}
                              className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm transition-all duration-300 ${
                                currentPage === child.id
                                  ? 'bg-[#4F6EF7]/10 text-[#4F6EF7] font-medium'
                                  : 'text-[#6B7280] hover:bg-gray-50 hover:text-[#1F2937]'
                              }`}
                            >
                              <div
                                className={`w-1.5 h-1.5 rounded-full ${
                                  currentPage === child.id ? 'bg-[#4F6EF7]' : 'bg-gray-300'
                                }`}
                              />
                              {child.label}
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => onPageChange(item.id as PageType)}
                  className={`w-full sidebar-item ${currentPage === item.id ? 'active' : ''}`}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  {!isCollapsed && (
                    <span className="font-medium text-sm">{item.label}</span>
                  )}
                </button>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-100">
        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-semibold text-gray-600">AD</span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 text-left">
              <p className="font-medium text-sm text-[#1F2937]">Admin User</p>
              <p className="text-xs text-[#6B7280]">Production Manager</p>
            </div>
          )}
          {!isCollapsed && <LogOut size={16} className="text-[#6B7280]" />}
        </button>
      </div>
    </motion.aside>
  );
}
