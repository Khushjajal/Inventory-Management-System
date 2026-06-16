import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Shield,
  Clock,
} from 'lucide-react';
import { useState } from 'react';

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastActive: string;
  avatar?: string;
}

const users: UserData[] = [
  { id: '1', name: 'Admin User', email: 'admin@manutrack.com', role: 'Administrator', status: 'active', lastActive: 'Just now' },
  { id: '2', name: 'John Smith', email: 'john@manutrack.com', role: 'Production Manager', status: 'active', lastActive: '2 hours ago' },
  { id: '3', name: 'Sarah Johnson', email: 'sarah@manutrack.com', role: 'Inventory Manager', status: 'active', lastActive: '5 hours ago' },
  { id: '4', name: 'Mike Wilson', email: 'mike@manutrack.com', role: 'Operator', status: 'inactive', lastActive: '2 days ago' },
  { id: '5', name: 'Emily Davis', email: 'emily@manutrack.com', role: 'Operator', status: 'active', lastActive: '1 day ago' },
];

const roles = [
  { name: 'Administrator', count: 1, color: 'bg-purple-100 text-purple-700' },
  { name: 'Production Manager', count: 1, color: 'bg-blue-100 text-blue-700' },
  { name: 'Inventory Manager', count: 1, color: 'bg-green-100 text-green-700' },
  { name: 'Operator', count: 2, color: 'bg-orange-100 text-orange-700' },
];

export function Users() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937]">Users & Roles</h2>
          <p className="text-[#6B7280] mt-1">Manage team members and permissions</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-premium flex items-center gap-2"
        >
          <Plus size={18} />
          Invite User
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Total Users</p>
          <p className="text-2xl font-bold text-[#1F2937] mt-1">{users.length}</p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Active Users</p>
          <p className="text-2xl font-bold text-[#2F9E44] mt-1">{users.filter((u) => u.status === 'active').length}</p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Roles</p>
          <p className="text-2xl font-bold text-[#4F6EF7] mt-1">{roles.length}</p>
        </div>
        <div className="card-float p-4">
          <p className="text-sm text-[#6B7280]">Pending Invites</p>
          <p className="text-2xl font-bold text-[#F08C00] mt-1">2</p>
        </div>
      </div>

      {/* Roles */}
      <div className="card-float p-5 mb-6">
        <h3 className="font-semibold text-[#1F2937] mb-4">Role Distribution</h3>
        <div className="flex flex-wrap gap-3">
          {roles.map((role) => (
            <div key={role.name} className={`flex items-center gap-2 px-4 py-2 rounded-xl ${role.color}`}>
              <Shield size={16} />
              <span className="font-medium text-sm">{role.name}</span>
              <span className="bg-white/50 px-2 py-0.5 rounded-full text-xs">{role.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-[#4F6EF7] focus:ring-2 focus:ring-[#4F6EF7]/20 outline-none"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="card-float overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-[#6B7280] border-b border-gray-100 bg-gray-50">
                <th className="py-4 px-6 font-medium">User</th>
                <th className="py-4 px-6 font-medium">Role</th>
                <th className="py-4 px-6 font-medium">Status</th>
                <th className="py-4 px-6 font-medium">Last Active</th>
                <th className="py-4 px-6 font-medium"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <span className="text-sm font-semibold text-gray-600">
                          {user.name.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-[#1F2937]">{user.name}</p>
                        <p className="text-xs text-[#6B7280]">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.role === 'Administrator'
                        ? 'bg-purple-100 text-purple-700'
                        : user.role === 'Production Manager'
                        ? 'bg-blue-100 text-blue-700'
                        : user.role === 'Inventory Manager'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      {user.status === 'active' ? (
                        <>
                          <div className="w-2 h-2 bg-[#2F9E44] rounded-full" />
                          <span className="text-[#2F9E44]">Active</span>
                        </>
                      ) : (
                        <>
                          <div className="w-2 h-2 bg-gray-400 rounded-full" />
                          <span className="text-gray-500">Inactive</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-[#6B7280]">
                      <Clock size={14} />
                      {user.lastActive}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                        <Edit2 size={14} className="text-[#6B7280]" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-red-50 transition-colors">
                        <Trash2 size={14} className="text-[#E03131]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
