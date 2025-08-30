import React, { useState, useEffect } from 'react';
import { Heart, TrendingUp, Award, Target } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export function DonationCenter() {
  const { profile } = useAuth();
  const [donationAmount, setDonationAmount] = useState('');
  const [donationPurpose, setDonationPurpose] = useState('');
  const [totalRaised, setTotalRaised] = useState(0);
  const [recentDonations, setRecentDonations] = useState<any[]>([]);

  useEffect(() => {
    fetchDonationStats();
  }, []);

  const fetchDonationStats = async () => {
    try {
      // Fetch total donations
      const { data: donations, error } = await supabase
        .from('donations')
        .select('amount')
        .eq('status', 'completed');

      if (error) throw error;

      const total = donations?.reduce((sum, donation) => sum + Number(donation.amount), 0) || 0;
      setTotalRaised(total);

      // Mock recent donations for demo
      setRecentDonations([
        { donor: 'Anonymous', amount: 500, purpose: 'General Fund' },
        { donor: 'John Smith', amount: 250, purpose: 'Scholarship Fund' },
        { donor: 'Mary Johnson', amount: 1000, purpose: 'Infrastructure' },
      ]);
    } catch (error) {
      console.error('Error fetching donation stats:', error);
    }
  };

  const handleDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      const { error } = await supabase
        .from('donations')
        .insert({
          donor_id: profile.id,
          amount: parseFloat(donationAmount),
          purpose: donationPurpose,
          status: 'completed', // For demo purposes
        });

      if (error) throw error;
      
      alert('Thank you for your donation!');
      setDonationAmount('');
      setDonationPurpose('');
      fetchDonationStats();
    } catch (error) {
      console.error('Error processing donation:', error);
      alert('Error processing donation');
    }
  };

  const predefinedAmounts = [25, 50, 100, 250, 500, 1000];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Give Back</h1>
        <p className="text-gray-600">Support your alma mater and help future generations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">Total Raised This Year</p>
              <p className="text-3xl font-bold">${totalRaised.toLocaleString()}</p>
              <p className="text-red-100 text-sm">+15% from last year</p>
            </div>
            <Heart size={32} className="text-red-200" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Campaigns</p>
              <p className="text-3xl font-bold text-gray-900">3</p>
              <p className="text-emerald-600 text-sm">2 fully funded</p>
            </div>
            <Target size={32} className="text-emerald-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Alumni Donors</p>
              <p className="text-3xl font-bold text-gray-900">486</p>
              <p className="text-blue-600 text-sm">25% participation</p>
            </div>
            <Award size={32} className="text-blue-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donation Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Make a Donation</h2>
          
          <form onSubmit={handleDonation} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Amount
              </label>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {predefinedAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setDonationAmount(amount.toString())}
                    className={`py-2 px-4 rounded-lg border text-sm font-medium transition-colors ${
                      donationAmount === amount.toString()
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="Custom amount"
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Donation Purpose
              </label>
              <select
                value={donationPurpose}
                onChange={(e) => setDonationPurpose(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select purpose</option>
                <option value="General Fund">General Fund</option>
                <option value="Scholarship Fund">Scholarship Fund</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Research">Research</option>
                <option value="Athletics">Athletics</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={!donationAmount || !donationPurpose}
              className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Donate Now
            </button>
          </form>
        </div>

        {/* Recent Donations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Donations</h2>
          
          <div className="space-y-4">
            {recentDonations.map((donation, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{donation.donor}</p>
                  <p className="text-sm text-gray-600">{donation.purpose}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-emerald-600">${donation.amount}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Current Campaign</h3>
            <p className="text-sm text-blue-700 mb-3">New Student Center</p>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <div className="flex justify-between text-xs text-blue-700 mt-2">
              <span>$750,000 raised</span>
              <span>$1,000,000 goal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}