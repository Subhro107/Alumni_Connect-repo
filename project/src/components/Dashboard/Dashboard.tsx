import React, { useEffect, useState } from 'react';
import { 
  Users, 
  Calendar, 
  Heart, 
  TrendingUp,
  MessageSquare,
  UserCheck,
  Briefcase,
  Bell
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { DashboardCard } from './DashboardCard';

interface DashboardStats {
  totalAlumni: number;
  upcomingEvents: number;
  totalDonations: number;
  activeMentorships: number;
  newMessages: number;
  jobPostings: number;
}

export function Dashboard() {
  const { profile } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalAlumni: 0,
    upcomingEvents: 0,
    totalDonations: 0,
    activeMentorships: 0,
    newMessages: 0,
    jobPostings: 0,
  });
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch various statistics
      const [
        { count: alumniCount },
        { count: eventsCount },
        { count: donationsCount },
        { count: mentorshipsCount },
        { count: messagesCount },
        { count: jobsCount }
      ] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'alumni'),
        supabase.from('events').select('*', { count: 'exact', head: true }).gte('start_date', new Date().toISOString()),
        supabase.from('donations').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
        supabase.from('mentorship_requests').select('*', { count: 'exact', head: true }).eq('status', 'active'),
        supabase.from('messages').select('*', { count: 'exact', head: true }).eq('recipient_id', profile?.id).eq('is_read', false),
        supabase.from('job_postings').select('*', { count: 'exact', head: true }).gte('expires_at', new Date().toISOString()),
      ]);

      setStats({
        totalAlumni: alumniCount || 0,
        upcomingEvents: eventsCount || 0,
        totalDonations: donationsCount || 0,
        activeMentorships: mentorshipsCount || 0,
        newMessages: messagesCount || 0,
        jobPostings: jobsCount || 0,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const getDashboardCards = () => {
    const commonCards = [
      {
        title: 'Total Alumni',
        value: stats.totalAlumni,
        description: 'Registered in the platform',
        icon: Users,
        color: 'blue' as const,
      },
      {
        title: 'Upcoming Events',
        value: stats.upcomingEvents,
        description: 'This month',
        icon: Calendar,
        color: 'emerald' as const,
      },
      {
        title: 'New Messages',
        value: stats.newMessages,
        description: 'Unread messages',
        icon: MessageSquare,
        color: 'amber' as const,
      },
      {
        title: 'Job Opportunities',
        value: stats.jobPostings,
        description: 'Active postings',
        icon: Briefcase,
        color: 'emerald' as const,
      },
    ];

    if (profile?.role === 'admin') {
      return [
        ...commonCards,
        {
          title: 'Total Donations',
          value: `$${stats.totalDonations * 1000}`, // Mock calculation
          description: 'This year',
          icon: Heart,
          color: 'red' as const,
        },
        {
          title: 'Active Mentorships',
          value: stats.activeMentorships,
          description: 'Current matches',
          icon: UserCheck,
          color: 'blue' as const,
        },
      ];
    }

    return commonCards;
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {profile?.first_name}!
        </h1>
        <p className="text-gray-600">
          Here's what's happening in your alumni network
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {getDashboardCards().map((card, index) => (
          <DashboardCard key={index} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Bell className="mr-2" size={20} />
            Recent Activity
          </h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-gray-900">New alumni registration</p>
                <p className="text-xs text-gray-500">Sarah Johnson (Class of 2020) joined</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-gray-900">Upcoming event reminder</p>
                <p className="text-xs text-gray-500">Annual Alumni Gala - 2 weeks away</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-gray-900">New mentorship match</p>
                <p className="text-xs text-gray-500">You've been matched with a student</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-4 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <Users className="text-blue-600 mb-2" size={20} />
              <p className="text-sm font-medium text-gray-900">Find Alumni</p>
            </button>
            <button className="p-4 text-left bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors">
              <Calendar className="text-emerald-600 mb-2" size={20} />
              <p className="text-sm font-medium text-gray-900">View Events</p>
            </button>
            <button className="p-4 text-left bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors">
              <MessageSquare className="text-amber-600 mb-2" size={20} />
              <p className="text-sm font-medium text-gray-900">Messages</p>
            </button>
            <button className="p-4 text-left bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
              <Heart className="text-red-600 mb-2" size={20} />
              <p className="text-sm font-medium text-gray-900">Donate</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}