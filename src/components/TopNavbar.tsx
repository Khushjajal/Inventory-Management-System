import { motion } from 'framer-motion';
import { Search, Bell, Plus, Menu } from 'lucide-react';
import { useState } from 'react';

interface TopNavbarProps {
  onMenuToggle: () => void;
  onQuickAdd: () => void;
  pageTitle: string;
}

export function TopNavbar({ onMenuToggle, onQuickAdd, pageTitle }: TopNavbarProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifications] = useState([
    { id: 1, title: 'Low Stock Alert', message: 'MDF Sheets running low (12 remaining)', time: '5m ago', type: 'warning' },
    { id: 2, title: 'Production Complete', message: 'Diamond Sathiya batch completed', time: '1h ago', type: 'success' },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-4 z-40 mx-4">
      <div className="glass rounded-2xl px-6 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between gap-6">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <Menu size={20} className="text-[#6B7280]" />
            </button>
            <div>
              <motion.h1
                key={pageTitle}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xl font-semibold text-[#1F2937]"
              >
                {pageTitle}
              </motion.h1>
              <p className="text-sm text-[#6B7280]">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Center - Search */}
          <div className="hidden md:flex flex-1 max-w-xl">
            <motion.div
              animate={{
                boxShadow: searchFocused
                  ? '0 0 0 3px rgba(79, 110, 247, 0.15)'
                  : '0 0 0 0px rgba(79, 110, 247, 0)',
              }}
              className="relative w-full"
            >
              <Search
                size={18}
                className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${
                  searchFocused ? 'text-[#4F6EF7]' : 'text-[#9CA3AF]'
                }`}
              />
              <input
                type="text"
                placeholder="Search inventory, production, suppliers..."
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="w-full pl-12 pr-4 py-3 bg-[#F6F8FB] rounded-xl border border-transparent focus:border-[#4F6EF7] focus:bg-white transition-all duration-300 text-sm text-[#1F2937] placeholder-[#9CA3AF] outline-none"
              />
            </motion.div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-3 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <Bell size={20} className="text-[#6B7280]" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-[#E03131] rounded-full border-2 border-white" />
              </motion.button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-gray-100">
                    <h3 className="font-semibold text-[#1F2937]">Notifications</h3>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.map((notif) => (
                      <button
                        key={notif.id}
                        className="w-full p-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                              notif.type === 'warning' ? 'bg-[#F08C00]' : 'bg-[#2F9E44]'
                            }`}
                          />
                          <div>
                            <p className="font-medium text-sm text-[#1F2937]">{notif.title}</p>
                            <p className="text-xs text-[#6B7280] mt-1">{notif.message}</p>
                            <p className="text-xs text-[#9CA3AF] mt-2">{notif.time}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="p-3 border-t border-gray-100">
                    <button className="w-full text-center text-sm text-[#4F6EF7] font-medium hover:underline">
                      View All Notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Add Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onQuickAdd}
              className="hidden sm:flex items-center gap-2 btn-premium"
            >
              <Plus size={18} />
              <span className="text-sm">Quick Add</span>
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}
