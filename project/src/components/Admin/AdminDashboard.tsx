import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  DollarSign, 
  Calendar,
  TrendingUp,
  Activity,
  UserPlus,
  Target
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { DashboardCard } from '../Dashboard/DashboardCard';

interface AdminStats {
  totalUsers: number;
  totalDonations: number;
  totalEvents: number;
  newUsersThisMonth: number;
  donationsThisMonth: number;
  upcomingEvents: number;
}

export function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalDonations: 0,
    totalEvents: 0,
    newUsersThisMonth: 0,
    donationsThisMonth: 0,
    upcomingEvents: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const fetchAdminStats = async () => {
    try {
      // Fetch comprehensive admin statistics
      const [
        { count: totalUsers },
        { count: totalEvents },
        { count: upcomingEvents },
      ] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('events').select('*', { count: 'exact', head: true }),
        supabase.from('events').select('*', { count: 'exact', head: true }).gte('start_date', new Date().toISOString()),
      ]);

      // Mock data for demo
      setStats({
        totalUsers: totalUsers || 0,
        totalDonations: 125000,
        totalEvents: totalEvents || 0,
        newUsersThisMonth: 45,
        donationsThisMonth: 12500,
        upcomingEvents: upcomingEvents || 0,
      });
    } catch (error) {
      console.error('Error fetching admin stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const adminCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      description: `+${stats.newUsersThisMonth} this month`,
      icon: Users,
      color: 'blue' as const,
    },
    {
      title: 'Total Donations',
      value: `$${stats.totalDonations.toLocaleString()}`,
      description: `+$${stats.donationsThisMonth.toLocaleString()} this month`,
      icon: DollarSign,
      color: 'emerald' as const,
    },
    {
      title: 'Total Events',
      value: stats.totalEvents,
      description: `${stats.upcomingEvents} upcoming`,
      icon: Calendar,
      color: 'amber' as const,
    },
    {
      title: 'Growth Rate',
      value: '15%',
      description: 'User growth this quarter',
      icon: TrendingUp,
      color: 'red' as const,
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Comprehensive platform analytics and management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {adminCards.map((card, index) => (
          <DashboardCard key={index} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Analytics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Activity className="mr-2" size={20} />
            User Activity
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <UserPlus className="text-blue-600" size={20} />
                <div>
                  <p className="font-medium text-blue-900">New Registrations</p>
                  <p className="text-sm text-blue-700">45 users this month</p>
                </div>
              </div>
              <span className="text-blue-600 font-bold">+23%</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Activity className="text-emerald-600" size={20} />
                <div>
                  <p className="font-medium text-emerald-900">Active Users</p>
                  <p className="text-sm text-emerald-700">284 daily active users</p>
                </div>
              </div>
              <span className="text-emerald-600 font-bold">+8%</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Target className="text-amber-600" size={20} />
                <div>
                  <p className="font-medium text-amber-900">Event Engagement</p>
                  <p className="text-sm text-amber-700">86% RSVP attendance rate</p>
                </div>
              </div>
              <span className="text-amber-600 font-bold">+12%</span>
            </div>
          </div>
        </div>

        {/* Recent Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Platform Activity</h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 border-l-4 border-blue-500 bg-blue-50">
              <div>
                <p className="text-sm font-medium text-gray-900">New Alumni Registration</p>
                <p className="text-xs text-gray-600">Sarah Johnson (Computer Science, 2020)</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 border-l-4 border-emerald-500 bg-emerald-50">
              <div>
                <p className="text-sm font-medium text-gray-900">Large Donation Received</p>
                <p className="text-xs text-gray-600">$5,000 donation for Scholarship Fund</p>
                <p className="text-xs text-gray-500">5 hours ago</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 border-l-4 border-amber-500 bg-amber-50">
              <div>
                <p className="text-sm font-medium text-gray-900">Event Created</p>
                <p className="text-xs text-gray-600">Annual Alumni Gala 2025</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 border-l-4 border-purple-500 bg-purple-50">
              <div>
                <p className="text-sm font-medium text-gray-900">New Forum Topic</p>
                <p className="text-xs text-gray-600">"Career Opportunities in Tech"</p>
                <p className="text-xs text-gray-500">2 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Topic Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Forum Topic</h2>
              
              <form onSubmit={handleCreateTopic} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    required
                    value={newTopic.title}
                    onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    rows={3}
                    value={newTopic.description}
                    onChange={(e) => setNewTopic({ ...newTopic, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}