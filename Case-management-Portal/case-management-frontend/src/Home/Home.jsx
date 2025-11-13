

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Plus, 
  Calendar, 
  FileText, 
  Users, 
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import Sidebar from './Sidebar';
import { NotificationDropdown } from './NotificationDropdown';

export const Home = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [cases, setCases] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [upcomingHearings, setUpcomingHearings] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // Fetch profile
        const profileResponse = await fetch('http://localhost:8080/api/profile/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!profileResponse.ok) throw new Error('Failed to fetch profile');
        const profileData = await profileResponse.json();

        // Fetch cases (replace with actual API call)
        const casesResponse = await fetch('http://localhost:8080/api/cases/by-user', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const casesData = casesResponse.ok ? await casesResponse.json() : [];

        // Fetch stats (replace with actual API call)
        const statsResponse = await fetch('http://localhost:8080/api/dashboard/stats', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const statsData = statsResponse.ok ? await statsResponse.json() : {
          pending: 0,
          completed: 0,
          total: 0,
          upcoming: 0
        };

        // Fetch upcoming hearings (replace with actual API call)
        const hearingsResponse = await fetch('http://localhost:8080/api/hearings/user', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const hearingsData = hearingsResponse.ok ? await hearingsResponse.json() : [];

        setUserInfo({
          name: profileData.fullName,
          email: profileData.email,
          phone: profileData.phone,
          gender: profileData.gender,
          address: profileData.address,
          profilePic: profileData.imageUrl 
            ? profileData.imageUrl.startsWith('http') 
              ? profileData.imageUrl 
              : `http://localhost:8080${profileData.imageUrl}`
            : 'https://randomuser.me/api/portraits/men/1.jpg',
          role: profileData.role // Assuming role is included in profile
        });

        setCases(casesData.slice(0, 3)); // Show only 3 recent cases
        setStats(statsData);
        setUpcomingHearings(hearingsData.slice(0, 3)); // Show only 3 upcoming hearings
        
        // // Mock notifications
        // setNotifications([
        //   'New document uploaded for Case #1245',
        //   'Hearing reminder: Case #1234 tomorrow at 10:30 AM',
        //   'Judge Smith assigned to your case #1256'
        // ]);
        setNotifications([
          {
            id: 1,
            message: 'New document uploaded for Case #1245',
            type: 'document',
            time: '5 minutes ago'
          },
          {
            id: 2,
            message: 'Hearing reminder: Case #1234 tomorrow at 10:30 AM',
            type: 'reminder',
            time: '1 hour ago'
          },
          {
            id: 3,
            message: 'Judge Smith assigned to your case #1256',
            type: 'assignment',
            time: '3 hours ago'
          }
        ]);


      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to load dashboard data');
        if (error.message.includes('401')) {
          localStorage.removeItem('token');
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

 

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md text-center">
          <h2 className="text-xl font-semibold text-red-500 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md h-screen fixed">
        <Sidebar userInfo={userInfo} notifications={notifications} />
      </div>

      {/* Main Content */}
      <div className="ml-64 flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-1">Welcome, {userInfo?.name}</h1>
            <p className="text-gray-600">Here's your case management dashboard</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => navigate('/notifications')}
                className="relative p-3 bg-indigo-600 rounded-full hover:bg-indigo-700"
              >
                <Bell className="w-6 h-6 text-white" />
                {notifications.length > 0 && (
                  <span className="absolute top-0 right-0 text-xs bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </button>
            </div>
            {userInfo?.role === 'ADMIN' && (
              <button 
                onClick={() => navigate('/admin')}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Admin Panel
              </button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Total Cases</p>
                <h3 className="text-2xl font-bold">{stats.total || 0}</h3>
              </div>
              <div className="p-3 rounded-full bg-indigo-100 text-indigo-600">
                <FileText className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Pending Cases</p>
                <h3 className="text-2xl font-bold">{stats.pending || 0}</h3>
              </div>
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Completed Cases</p>
                <h3 className="text-2xl font-bold">{stats.completed || 0}</h3>
              </div>
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <CheckCircle className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Upcoming Hearings</p>
                <h3 className="text-2xl font-bold">{stats.upcoming || 0}</h3>
              </div>
              <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <Calendar className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button 
            onClick={() => navigate('/createcase')}
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition flex items-center justify-between"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-indigo-100 text-indigo-600 mr-4">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">Create New Case</h3>
                <p className="text-sm text-gray-500">File a new legal case</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button 
            onClick={() => navigate('/documents')}
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition flex items-center justify-between"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">Upload Documents</h3>
                <p className="text-sm text-gray-500">Add files to your cases</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button 
            onClick={() => navigate('/calendarview')}
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition flex items-center justify-between"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">View Calendar</h3>
                <p className="text-sm text-gray-500">Check your schedule</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Recent Cases and Upcoming Hearings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Cases */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Recent Cases</h2>
              <button 
                onClick={() => navigate('/cases')}
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
              >
                View All
              </button>
            </div>
            
            {cases.length > 0 ? (
              <div className="space-y-4">
                {cases.map((caseItem) => (
                  <div 
                    key={caseItem.id} 
                    className="border-b border-gray-100 pb-4 last:border-0 last:pb-0 hover:bg-gray-50 p-2 rounded cursor-pointer"
                    onClick={() => navigate(`/cases/${caseItem.id}`)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{caseItem.title || `Case #${caseItem.id}`}</h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {caseItem.description || 'No description available'}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        caseItem.status === 'Pending' 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : caseItem.status === 'Completed' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                      }`}>
                        {caseItem.status}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mt-2">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>Created: {new Date(caseItem.filedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 mx-auto text-gray-400" />
                <p className="mt-2 text-gray-500">No cases found</p>
                <button
                  onClick={() => navigate('/createcase')}
                  className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
                >
                  Create Your First Case
                </button>
              </div>
            )}
          </div>

          {/* Upcoming Hearings */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Upcoming Hearings</h2>
              <button 
                onClick={() => navigate('/hearings')}
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
              >
                View All
              </button>
            </div>
            
            {upcomingHearings.length > 0 ? (
              <div className="space-y-4">
                {upcomingHearings.map((hearing) => (
                  <div 
                    key={hearing.id} 
                    className="border-b border-gray-100 pb-4 last:border-0 last:pb-0 hover:bg-gray-50 p-2 rounded cursor-pointer"
                    onClick={() => navigate(`/cases/${hearing.caseId}`)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">Hearing for Case #{hearing.caseId}</h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {hearing.description || 'No details available'}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        new Date(hearing.hearingDate) < new Date() 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {new Date(hearing.hearingDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mt-2">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{new Date(hearing.hearingDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      <span className="mx-2">•</span>
                      <span>Court {hearing.assignedCourtName|| 'N/A'}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 mx-auto text-gray-400" />
                <p className="mt-2 text-gray-500">No upcoming hearings</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
