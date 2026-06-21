// Dashboard.jsx - Simplified version (just dashboard content)
import React, { useState, useEffect } from 'react';
import { Activity, Phone, MessageSquare, Settings as SettingsIcon, Users, Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';

const Dashboard = () => {
  const [activeCall, setActiveCall] = useState(null);
  const [transcriptCount, setTranscriptCount] = useState(0);
  const [stats, setStats] = useState({
    totalCalls: 0,
    avgDuration: '0:00',
    successRate: '0%'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch call status
      const callResponse = await api.get('/call/status');
      setActiveCall(callResponse.data.active ? callResponse.data : null);
      
      // Fetch transcript count
      const transcriptResponse = await api.get('/transcripts/count');
      setTranscriptCount(transcriptResponse.data.count || 0);
      
      // Fetch stats
      const statsResponse = await api.get('/stats');
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Use mock data for development
      if (process.env.NODE_ENV === 'development') {
        setActiveCall(null);
        setTranscriptCount(12);
        setStats({
          totalCalls: 156,
          avgDuration: '4:32',
          successRate: '87%'
        });
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Overview of your AI voice agent performance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Active Calls</p>
              <p className="text-3xl font-bold mt-2">{activeCall ? 1 : 0}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <Link to="/calls" className="text-blue-600 text-sm hover:underline">
              Manage calls →
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Transcripts</p>
              <p className="text-3xl font-bold mt-2">{transcriptCount}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <MessageSquare className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <Link to="/transcripts" className="text-blue-600 text-sm hover:underline">
              View all →
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Calls</p>
              <p className="text-3xl font-bold mt-2">{stats.totalCalls}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            All time
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Success Rate</p>
              <p className="text-3xl font-bold mt-2">{stats.successRate}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Avg. duration: {stats.avgDuration}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow border p-6">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/calls"
            className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium">Start New Call</h3>
                <p className="text-sm text-gray-500">Initiate outbound call</p>
              </div>
            </div>
          </Link>

          <Link
            to="/transcripts"
            className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <MessageSquare className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium">Analyze Transcripts</h3>
                <p className="text-sm text-gray-500">Review conversations</p>
              </div>
            </div>
          </Link>

          <Link
            to="/settings"
            className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <SettingsIcon className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium">Configure Agent</h3>
                <p className="text-sm text-gray-500">Update settings</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow border p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Recent Activity</h2>
          <Link to="/transcripts" className="text-blue-600 text-sm hover:underline">
            View all activity →
          </Link>
        </div>
        
        {activeCall ? (
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <p className="font-medium">Call in progress</p>
                  <p className="text-sm text-gray-600">
                    {activeCall.phone_number || 'Unknown number'} • Started 2 minutes ago
                  </p>
                </div>
              </div>
              <Link
                to="/calls"
                className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                Manage
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No recent activity</p>
            <p className="text-sm mt-1">Start a call to see activity here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;