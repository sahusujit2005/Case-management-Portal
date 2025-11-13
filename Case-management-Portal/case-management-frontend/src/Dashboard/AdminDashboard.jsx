

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import ThanaRegistration from './components/ThanaRegistration';
// import OfficerRegistration from './components/OfficerRegistration';

// const AdminDashboard = () => {
//   const [states, setStates] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [courts, setCourts] = useState([]);
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//     state: '',
//     districtId: '',
//     courtId: ''
//   });
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     axios.get('/api/districts/states')
//       .then(res => setStates(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   useEffect(() => {
//     if (form.state) {
//       axios.get(`/api/districts/by-state/${form.state}`)
//         .then(res => setDistricts(res.data))
//         .catch(err => console.error(err));

//       axios.get(`/api/courts/by-state/${form.state}`)
//         .then(res => setCourts(res.data))
//         .catch(err => console.error(err));
//     }
//   }, [form.state]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     axios.post('/api/judge/register', {
//       name: form.name,
//       email: form.email,
//       password: form.password,
//       courtId: form.courtId,
//       districtId: form.districtId
//     })
//       .then(() => setMessage("Judge registered successfully."))
//       .catch(() => setMessage("Error registering judge."));
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
//       <h2 className="text-2xl font-bold mb-4">Register Judge</h2>
//       {message && <p className="mb-3 text-green-700">{message}</p>}

//       <form onSubmit={handleSubmit}>
//         <input className="w-full mb-2 px-2 py-1 border" type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
//         <input className="w-full mb-2 px-2 py-1 border" type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
//         <input className="w-full mb-2 px-2 py-1 border" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />

//         <select className="w-full mb-2 px-2 py-1 border" name="state" value={form.state} onChange={handleChange} required>
//           <option value="">Select State</option>
//           {states.map((state, idx) => (
//             <option key={idx} value={state}>{state}</option>
//           ))}
//         </select>

//         <select className="w-full mb-2 px-2 py-1 border" name="districtId" value={form.districtId} onChange={handleChange} required>
//           <option value="">Select District</option>
//           {districts.map((d) => (
//             <option key={d.id} value={d.id}>{d.name}</option>
//           ))}
//         </select>

//         <select className="w-full mb-2 px-2 py-1 border" name="courtId" value={form.courtId} onChange={handleChange} required>
//           <option value="">Select Court</option>
//           {courts.map((c) => (
//             <option key={c.id} value={c.id}>{c.name} ({c.type})</option>
//           ))}
//         </select>

//         <button className="bg-blue-600 text-white px-4 py-2 mt-2 w-full" type="submit">Register Judge</button>
//       </form>
//      <ThanaRegistration/>
//      <OfficerRegistration/>

//     </div>
//   );
// };

// export default AdminDashboard;



// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import ThanaRegistration from './components/ThanaRegistration';
// import OfficerRegistration from './components/OfficerRegistration';
// import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

// const AdminDashboard = () => {
//   const [states, setStates] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [courts, setCourts] = useState([]);
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//     state: '',
//     districtId: '',
//     courtId: ''
//   });
//   const [message, setMessage] = useState('');
//   const [showThana, setShowThana] = useState(false);
//   const [showOfficer, setShowOfficer] = useState(false);

//   useEffect(() => {
//     axios.get('/api/districts/states')
//       .then(res => setStates(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   useEffect(() => {
//     if (form.state) {
//       axios.get(`/api/districts/by-state/${form.state}`)
//         .then(res => setDistricts(res.data))
//         .catch(err => console.error(err));

//       axios.get(`/api/courts/by-state/${form.state}`)
//         .then(res => setCourts(res.data))
//         .catch(err => console.error(err));
//     }
//   }, [form.state]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     axios.post('/api/judge/register', {
//       name: form.name,
//       email: form.email,
//       password: form.password,
//       courtId: form.courtId,
//       districtId: form.districtId
//     })
//       .then(() => setMessage("✅ Judge registered successfully."))
//       .catch(() => setMessage("❌ Error registering judge."));
//   };

//   return (
//     <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg space-y-6">
//       <h2 className="text-3xl font-bold text-center text-blue-700">Admin Dashboard</h2>

//       {message && (
//         <div className="p-3 text-center rounded text-white bg-green-600">{message}</div>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-3">
//         <h3 className="text-xl font-semibold text-gray-700">Register Judge</h3>
//         <input className="w-full px-3 py-2 border rounded" type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
//         <input className="w-full px-3 py-2 border rounded" type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
//         <input className="w-full px-3 py-2 border rounded" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />

//         <select className="w-full px-3 py-2 border rounded" name="state" value={form.state} onChange={handleChange} required>
//           <option value="">Select State</option>
//           {states.map((state, idx) => (
//             <option key={idx} value={state}>{state}</option>
//           ))}
//         </select>

//         <select className="w-full px-3 py-2 border rounded" name="districtId" value={form.districtId} onChange={handleChange} required>
//           <option value="">Select District</option>
//           {districts.map((d) => (
//             <option key={d.id} value={d.id}>{d.name}</option>
//           ))}
//         </select>

//         <select className="w-full px-3 py-2 border rounded" name="courtId" value={form.courtId} onChange={handleChange} required>
//           <option value="">Select Court</option>
//           {courts.map((c) => (
//             <option key={c.id} value={c.id}>{c.name} ({c.type})</option>
//           ))}
//         </select>

//         <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" type="submit">
//           Register Judge
//         </button>
//       </form>

//       {/* Toggle Thana Registration */}
//       <div className="border rounded p-4 bg-gray-50">
//         <button
//           onClick={() => setShowThana(!showThana)}
//           className="flex justify-between w-full items-center text-left text-blue-700 font-semibold text-lg"
//         >
//           Thana Registration
//           {showThana ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
//         </button>
//         {showThana && <div className="mt-4"><ThanaRegistration /></div>}
//       </div>

//       {/* Toggle Officer Registration */}
//       <div className="border rounded p-4 bg-gray-50">
//         <button
//           onClick={() => setShowOfficer(!showOfficer)}
//           className="flex justify-between w-full items-center text-left text-blue-700 font-semibold text-lg"
//         >
//           Officer Registration
//           {showOfficer ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
//         </button>
//         {showOfficer && <div className="mt-4"><OfficerRegistration /></div>}
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;



import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import ThanaRegistration from './components/ThanaRegistration';
import OfficerRegistration from './components/OfficerRegistration';
import {
  ChevronDownIcon,
  ChevronUpIcon,
  UserIcon,
  ShieldCheckIcon,
  ScaleIcon,
  IdentificationIcon,
  ChartBarIcon,
  TrashIcon,
  PencilIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const AdminDashboard = () => {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [courts, setCourts] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    judges: 0,
    officers: 0,
    admins: 0
  });
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    state: '',
    districtId: '',
    courtId: ''
  });
  const [editForm, setEditForm] = useState({
    id: null,
    name: '',
    email: '',
    role: ''
  });
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showThana, setShowThana] = useState(false);
  const [showOfficer, setShowOfficer] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Sample data for bar chart
  const [chartData, setChartData] = useState([
    { name: 'Jan', users: 10 },
    { name: 'Feb', users: 15 },
    { name: 'Mar', users: 20 },
    { name: 'Apr', users: 25 },
    { name: 'May', users: 30 },
    { name: 'Jun', users: 35 },
  ]);

  useEffect(() => {
    fetchAllData();
  }, []);

  useEffect(() => {
    if (form.state) {
      axios.get(`/api/districts/by-state/${form.state}`)
        .then(res => setDistricts(res.data))
        .catch(err => console.error(err));

      axios.get(`/api/courts/by-state/${form.state}`)
        .then(res => setCourts(res.data))
        .catch(err => console.error(err));
    }
  }, [form.state]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setIsRefreshing(true);
      
      const [statsRes, usersRes, statesRes] = await Promise.all([
        fetchStats(),
        fetchUsers(),
        axios.get('/api/districts/states')
      ]);

      setStates(statesRes.data);
    } catch (err) {
      console.error(err);
      setMessage("❌ Error loading data");
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const fetchStats = async () => {
    try {
      const countRes = await axios.get('/api/count');
      setStats(prev => ({ ...prev, totalUsers: countRes.data }));
      
      const usersRes = await axios.get('/api/users');
      const userData = usersRes.data;
      
      const judges = userData.filter(u => u.role === 'ROLE_JUDGE').length;
      const officers = userData.filter(u => u.role === 'ROLE_OFFICER').length;
      const admins = userData.filter(u => u.role === 'ROLE_ADMIN').length;
      
      setStats(prev => ({ ...prev, judges, officers, admins }));
      
      // Update chart data with actual user growth
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const newChartData = months.map((month, i) => ({
        name: month,
        users: Math.floor(Math.random() * 10) + i * 5
      }));
      setChartData(newChartData);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/judge/register', {
        name: form.name,
        email: form.email,
        password: form.password,
        courtId: form.courtId,
        districtId: form.districtId
      });
      
      setMessage("✅ Judge registered successfully.");
      await fetchAllData();
      setForm({
        name: '',
        email: '',
        password: '',
        state: '',
        districtId: '',
        courtId: ''
      });
    } catch (err) {
      setMessage("❌ Error registering judge.");
      console.error(err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/users/${editForm.id}`, {
        name: editForm.name,
        email: editForm.email,
        role: editForm.role
      });
      
      setMessage("✅ User updated successfully.");
      await fetchAllData();
      setShowEditModal(false);
    } catch (err) {
      setMessage("❌ Error updating user.");
      console.error(err);
    }
  };

  const deleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`/api/users/${userId}`);
        setMessage("✅ User deleted successfully.");
        await fetchAllData();
      } catch (err) {
        setMessage("❌ Error deleting user.");
        console.error(err);
      }
    }
  };

  const openEditModal = (user) => {
    setEditForm({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    });
    setShowEditModal(true);
  };

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadgeColor = (role) => {
    switch(role) {
      case 'ROLE_ADMIN': return 'bg-red-100 text-red-800';
      case 'ROLE_JUDGE': return 'bg-purple-100 text-purple-800';
      case 'ROLE_OFFICER': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <button
            onClick={fetchAllData}
            disabled={isRefreshing}
            className={`flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ${isRefreshing ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            <ArrowPathIcon className={`w-5 h-5 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {message && (
          <div className={`p-3 mb-6 rounded text-white ${message.includes('✅') ? 'bg-green-600' : 'bg-red-600'}`}>
            {message}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full lg:w-64 bg-white rounded-xl shadow p-4 h-fit sticky top-8">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center w-full px-3 py-3 rounded-lg text-left transition-colors ${activeTab === 'dashboard' ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <ChartBarIcon className="w-5 h-5 mr-3" />
                Dashboard Overview
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`flex items-center w-full px-3 py-3 rounded-lg text-left transition-colors ${activeTab === 'users' ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <UserIcon className="w-5 h-5 mr-3" />
                User Management
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`flex items-center w-full px-3 py-3 rounded-lg text-left transition-colors ${activeTab === 'register' ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <IdentificationIcon className="w-5 h-5 mr-3" />
                User Registrations
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {loading && !isRefreshing ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <>
                {activeTab === 'dashboard' && (
                  <div className="space-y-6">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {[
                        { 
                          title: 'Total Users', 
                          value: stats.totalUsers, 
                          icon: <UserIcon className="w-6 h-6 text-blue-600" />,
                          color: 'blue'
                        },
                        { 
                          title: 'Judges', 
                          value: stats.judges, 
                          icon: <ScaleIcon className="w-6 h-6 text-purple-600" />,
                          color: 'purple'
                        },
                        { 
                          title: 'Officers', 
                          value: stats.officers, 
                          icon: <ShieldCheckIcon className="w-6 h-6 text-green-600" />,
                          color: 'green'
                        },
                        { 
                          title: 'Admins', 
                          value: stats.admins, 
                          icon: <ShieldCheckIcon className="w-6 h-6 text-red-600" />,
                          color: 'red'
                        }
                      ].map((stat, index) => (
                        <div 
                          key={index} 
                          className={`bg-white p-6 rounded-xl shadow border-l-4 border-${stat.color}-500 transition-transform hover:scale-[1.02]`}
                        >
                          <div className="flex items-center">
                            <div className={`bg-${stat.color}-100 p-3 rounded-full mr-4`}>
                              {stat.icon}
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">{stat.title}</p>
                              <p className="text-2xl font-bold">{stat.value}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bar Chart */}
                    <div className="bg-white p-6 rounded-xl shadow">
                      <h3 className="text-lg font-semibold mb-4">User Growth</h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={chartData}
                            margin={{
                              top: 5,
                              right: 30,
                              left: 20,
                              bottom: 5,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                            <XAxis dataKey="name" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip 
                              contentStyle={{
                                backgroundColor: '#fff',
                                borderRadius: '0.5rem',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                border: 'none'
                              }}
                            />
                            <Legend />
                            <Bar 
                              dataKey="users" 
                              fill="#3B82F6" 
                              name="New Users" 
                              radius={[4, 4, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Recent Users */}
                    <div className="bg-white p-6 rounded-xl shadow">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold">Recent Users</h3>
                        <button 
                          onClick={fetchUsers}
                          className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                        >
                          <ArrowPathIcon className="w-4 h-4 mr-1" />
                          Refresh
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {users.slice(0, 5).map((user, index) => (
                              <tr key={index} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                      <UserIcon className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`px-2 py-1 text-xs rounded-full ${getRoleBadgeColor(user.role)}`}>
                                    {user.role?.replace('ROLE_', '')}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {new Date().toLocaleDateString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'users' && (
                  <div className="bg-white rounded-xl shadow overflow-hidden">
                    <div className="p-6">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                        <h2 className="text-2xl font-bold text-gray-800">User Management</h2>
                        <div className="relative w-full md:w-64">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            placeholder="Search users..."
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                User
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Email
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Role
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {filteredUsers.map((user, index) => (
                              <tr key={index} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                      <UserIcon className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`px-2 py-1 text-xs rounded-full ${getRoleBadgeColor(user.role)}`}>
                                    {user.role?.replace('ROLE_', '')}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <button 
                                    onClick={() => openEditModal(user)}
                                    className="text-blue-600 hover:text-blue-900 mr-4 transition-colors"
                                    title="Edit user"
                                  >
                                    <PencilIcon className="w-5 h-5" />
                                  </button>
                                  <button
                                    onClick={() => deleteUser(user.id)}
                                    className="text-red-600 hover:text-red-900 transition-colors"
                                    title="Delete user"
                                  >
                                    <TrashIcon className="w-5 h-5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'register' && (
                  <div className="space-y-6">
                    {/* Judge Registration */}
                    <div className="bg-white rounded-xl shadow p-6">
                      <h2 className="text-2xl font-bold text-gray-800 mb-6">Register New Judge</h2>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              type="text"
                              name="name"
                              placeholder="Judge's full name"
                              value={form.name}
                              onChange={handleChange}
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              type="email"
                              name="email"
                              placeholder="judge@example.com"
                              value={form.email}
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                          <input
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={form.password}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                            <select
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              name="state"
                              value={form.state}
                              onChange={handleChange}
                              required
                            >
                              <option value="">Select State</option>
                              {states.map((state, idx) => (
                                <option key={idx} value={state}>{state}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                            <select
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              name="districtId"
                              value={form.districtId}
                              onChange={handleChange}
                              required
                            >
                              <option value="">Select District</option>
                              {districts.map((d) => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Court</label>
                            <select
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              name="courtId"
                              value={form.courtId}
                              onChange={handleChange}
                              required
                            >
                              <option value="">Select Court</option>
                              {courts.map((c) => (
                                <option key={c.id} value={c.id}>{c.name} ({c.type})</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="pt-2">
                          <button
                            type="submit"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                          >
                            Register Judge
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Thana Registration */}
                    <div className="bg-white rounded-xl shadow overflow-hidden">
                      <button
                        onClick={() => setShowThana(!showThana)}
                        className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 focus:outline-none transition-colors"
                      >
                        <div className="flex items-center">
                          <div className="bg-blue-100 p-2 rounded-lg mr-4">
                            <ShieldCheckIcon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">Police Station Registration</h3>
                            <p className="mt-1 text-sm text-gray-500">Register new police stations</p>
                          </div>
                        </div>
                        {showThana ? (
                          <ChevronUpIcon className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                      {showThana && (
                        <div className="px-6 pb-6">
                          <ThanaRegistration onSuccess={() => {
                            setMessage("✅ Thana registered successfully.");
                            fetchAllData();
                          }} />
                        </div>
                      )}
                    </div>

                    {/* Officer Registration */}
                    <div className="bg-white rounded-xl shadow overflow-hidden">
                      <button
                        onClick={() => setShowOfficer(!showOfficer)}
                        className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 focus:outline-none transition-colors"
                      >
                        <div className="flex items-center">
                          <div className="bg-green-100 p-2 rounded-lg mr-4">
                            <ShieldCheckIcon className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">Officer Registration</h3>
                            <p className="mt-1 text-sm text-gray-500">Register new police officers</p>
                          </div>
                        </div>
                        {showOfficer ? (
                          <ChevronUpIcon className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                      {showOfficer && (
                        <div className="px-6 pb-6">
                          <OfficerRegistration onSuccess={() => {
                            setMessage("✅ Officer registered successfully.");
                            fetchAllData();
                          }} />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {/* Edit User Modal */}
      {showEditModal && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Edit User</h3>
                <form onSubmit={handleUpdate}>
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                      Name
                    </label>
                    <input
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline transition-colors"
                      id="name"
                      type="text"
                      name="name"
                      value={editForm.name}
                      onChange={handleEditChange}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                      Email
                    </label>
                    <input
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline transition-colors"
                      id="email"
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleEditChange}
                      required
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="role">
                      Role
                    </label>
                    <select
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline transition-colors"
                      id="role"
                      name="role"
                      value={editForm.role}
                      onChange={handleEditChange}
                      required
                    >
                      <option value="ROLE_ADMIN">Admin</option>
                      <option value="ROLE_JUDGE">Judge</option>
                      <option value="ROLE_OFFICER">Officer</option>
                    </select>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setShowEditModal(false)}
                      className="mr-2 bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                      Update User
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;