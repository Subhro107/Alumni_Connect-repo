import React, { useState, useEffect } from 'react';
import { UserCheck, Users, MessageCircle, Star, Plus } from 'lucide-react';
import { supabase, Profile, MentorshipRequest } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export function MentorshipHub() {
  const { profile } = useAuth();
  const [mentors, setMentors] = useState<Profile[]>([]);
  const [mentorshipRequests, setMentorshipRequests] = useState<MentorshipRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'find' | 'requests' | 'my-mentorships'>('find');

  useEffect(() => {
    fetchMentors();
    fetchMentorshipRequests();
  }, []);

  const fetchMentors = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('is_mentor_available', true)
        .eq('role', 'alumni');

      if (error) throw error;
      setMentors(data || []);
    } catch (error) {
      console.error('Error fetching mentors:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMentorshipRequests = async () => {
    if (!profile) return;

    try {
      const { data, error } = await supabase
        .from('mentorship_requests')
        .select('*')
        .or(`student_id.eq.${profile.id},mentor_id.eq.${profile.id}`);

      if (error) throw error;
      setMentorshipRequests(data || []);
    } catch (error) {
      console.error('Error fetching mentorship requests:', error);
    }
  };

  const requestMentorship = async (mentorId: string) => {
    if (!profile) return;

    try {
      const { error } = await supabase
        .from('mentorship_requests')
        .insert({
          student_id: profile.id,
          mentor_id: mentorId,
          message: 'I would like to request mentorship',
        });

      if (error) throw error;
      alert('Mentorship request sent successfully!');
      fetchMentorshipRequests();
    } catch (error) {
      console.error('Error requesting mentorship:', error);
      alert('Error sending mentorship request');
    }
  };

  const toggleMentorAvailability = async () => {
    if (!profile) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ is_mentor_available: !profile.is_mentor_available })
        .eq('id', profile.id);

      if (error) throw error;
      window.location.reload(); // Simple refresh for this demo
    } catch (error) {
      console.error('Error updating mentor status:', error);
    }
  };

  const tabs = [
    { id: 'find', label: 'Find Mentors', icon: UserCheck },
    { id: 'requests', label: 'My Requests', icon: MessageCircle },
    { id: 'my-mentorships', label: 'My Mentorships', icon: Star },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mentorship Hub</h1>
          <p className="text-gray-600">Connect students with experienced alumni</p>
        </div>

        {profile?.role === 'alumni' && (
          <button
            onClick={toggleMentorAvailability}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              profile.is_mentor_available
                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {profile.is_mentor_available ? 'Available as Mentor' : 'Become a Mentor'}
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'find' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map((mentor) => (
            <div key={mentor.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <span className="text-emerald-600 font-semibold">
                    {mentor.first_name[0]}{mentor.last_name[0]}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {mentor.first_name} {mentor.last_name}
                  </h3>
                  <p className="text-sm text-gray-600">{mentor.profession}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <p><span className="font-medium">Company:</span> {mentor.company}</p>
                <p><span className="font-medium">Class:</span> {mentor.graduation_year}</p>
                <p><span className="font-medium">Department:</span> {mentor.department}</p>
              </div>

              {mentor.bio && (
                <p className="text-sm text-gray-700 mb-4 line-clamp-3">{mentor.bio}</p>
              )}

              <button
                onClick={() => requestMentorship(mentor.id)}
                disabled={profile?.role !== 'student'}
                className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Request Mentorship
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="space-y-4">
          {mentorshipRequests.map((request) => (
            <div key={request.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Mentorship Request</h3>
                  <p className="text-sm text-gray-600">Status: {request.status}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Created: {new Date(request.created_at).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  request.status === 'active' ? 'bg-emerald-100 text-emerald-800' :
                  request.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {request.status}
                </span>
              </div>
            </div>
          ))}
          
          {mentorshipRequests.length === 0 && (
            <div className="text-center py-12">
              <MessageCircle className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No mentorship requests</h3>
              <p className="text-gray-600">Start by requesting mentorship from available alumni</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'my-mentorships' && (
        <div className="text-center py-12">
          <Star className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Active Mentorships</h3>
          <p className="text-gray-600">Your active mentoring relationships will appear here</p>
        </div>
      )}
    </div>
  );
}