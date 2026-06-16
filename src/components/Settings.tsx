import { motion } from 'framer-motion';
import {
  Bell,
  Shield,
  Database,
  Palette,
  Mail,
  ChevronRight,
  User,
  Globe,
} from 'lucide-react';

interface SettingItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  enabled?: boolean;
}

const generalSettings: SettingItem[] = [
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Manage email and push notifications',
    icon: <Bell size={20} className="text-[#4F6EF7]" />,
    enabled: true,
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Password and two-factor authentication',
    icon: <Shield size={20} className="text-green-600" />,
  },
  {
    id: 'appearance',
    title: 'Appearance',
    description: 'Theme and display preferences',
    icon: <Palette size={20} className="text-purple-600" />,
  },
];

const systemSettings: SettingItem[] = [
  {
    id: 'backup',
    title: 'Data Backup',
    description: 'Automatic backup and restore options',
    icon: <Database size={20} className="text-orange-600" />,
    enabled: true,
  },
  {
    id: 'email',
    title: 'Email Integration',
    description: 'SMTP and email template settings',
    icon: <Mail size={20} className="text-blue-600" />,
  },
  {
    id: 'language',
    title: 'Language & Region',
    description: 'Date format, timezone, and language',
    icon: <Globe size={20} className="text-teal-600" />,
  },
];

export function Settings() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#1F2937]">Settings</h2>
        <p className="text-[#6B7280] mt-1">Manage your application preferences</p>
      </div>

      {/* Profile Section */}
      <div className="card-float p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
            <User size={32} className="text-gray-500" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-[#1F2937]">Admin User</h3>
            <p className="text-[#6B7280]">Production Manager</p>
            <p className="text-sm text-[#4F6EF7] mt-1">admin@manutrack.com</p>
          </div>
          <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-[#1F2937] hover:bg-gray-50 transition-colors">
            Edit Profile
          </button>
        </div>
      </div>

      {/* General Settings */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[#1F2937] mb-4">General</h3>
        <div className="space-y-3">
          {generalSettings.map((setting) => (
            <motion.button
              key={setting.id}
              whileHover={{ x: 4 }}
              className="w-full card-float p-4 flex items-center gap-4 text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center">
                {setting.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-[#1F2937]">{setting.title}</h4>
                <p className="text-sm text-[#6B7280]">{setting.description}</p>
              </div>
              <div className="flex items-center gap-3">
                {setting.enabled !== undefined && (
                  <div className={`w-11 h-6 rounded-full transition-colors ${setting.enabled ? 'bg-[#4F6EF7]' : 'bg-gray-200'}`}>
                    <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${setting.enabled ? 'translate-x-5' : 'translate-x-0.5'} mt-0.5`} />
                  </div>
                )}
                <ChevronRight size={18} className="text-[#9CA3AF]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* System Settings */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[#1F2937] mb-4">System</h3>
        <div className="space-y-3">
          {systemSettings.map((setting) => (
            <motion.button
              key={setting.id}
              whileHover={{ x: 4 }}
              className="w-full card-float p-4 flex items-center gap-4 text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center">
                {setting.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-[#1F2937]">{setting.title}</h4>
                <p className="text-sm text-[#6B7280]">{setting.description}</p>
              </div>
              <div className="flex items-center gap-3">
                {setting.enabled !== undefined && (
                  <div className={`w-11 h-6 rounded-full transition-colors ${setting.enabled ? 'bg-[#4F6EF7]' : 'bg-gray-200'}`}>
                    <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${setting.enabled ? 'translate-x-5' : 'translate-x-0.5'} mt-0.5`} />
                  </div>
                )}
                <ChevronRight size={18} className="text-[#9CA3AF]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card-float p-6 border border-red-100">
        <h3 className="text-lg font-semibold text-[#E03131] mb-4">Danger Zone</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-[#1F2937]">Reset All Data</h4>
              <p className="text-sm text-[#6B7280]">This will permanently delete all inventory data</p>
            </div>
            <button className="px-4 py-2 bg-red-50 text-[#E03131] rounded-xl hover:bg-red-100 transition-colors text-sm font-medium">
              Reset
            </button>
          </div>
          <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
            <div>
              <h4 className="font-medium text-[#1F2937]">Delete Account</h4>
              <p className="text-sm text-[#6B7280]">Permanently delete your account and data</p>
            </div>
            <button className="px-4 py-2 bg-[#E03131] text-white rounded-xl hover:bg-red-700 transition-colors text-sm font-medium">
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Version Info */}
      <div className="mt-6 text-center">
        <p className="text-sm text-[#9CA3AF]">ManuTrack v1.0.0</p>
        <p className="text-xs text-[#9CA3AF] mt-1">Built with React + Tailwind CSS</p>
      </div>
    </motion.div>
  );
}
