


import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';

const Profile = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    gender: '',
    address: { village: '', city: '', district: '', state: '', pincode: '' },
  });
  const [profilePic, setProfilePic] = useState(null);
  const [previewPic, setPreviewPic] = useState('https://randomuser.me/api/portraits/men/1.jpg');
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!token) {
          window.location.href = '/login';
          return;
        }

        const res = await fetch('http://localhost:8080/api/profile/me', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
          return;
        }

        const data = await res.json();
        
        setUserInfo(data);
        setFormData({
          fullName: data.fullName || '',
          phone: data.phone || '',
          gender: data.gender || '',
          address: data.address || {
            village: '', city: '', district: '', state: '', pincode: ''
          }
        });

        // Handle image URL
        if (data.imageUrl) {
          // Directly use the API endpoint for images
          setPreviewPic(`http://localhost:8080${data.imageUrl}`);
        }
      } catch (err) {
        console.error(err);
        alert('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name.startsWith('address.') ? 'address' : name]: 
        name.startsWith('address.') 
          ? { ...prev.address, [name.split('.')[1]]: value }
          : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePic(file);
      setPreviewPic(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Update profile data
      const updateRes = await fetch(`http://localhost:8080/api/profile/${userInfo.id}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!updateRes.ok) throw new Error('Failed to update profile');

      // Upload image if changed
      if (profilePic) {
        const formDataImg = new FormData();
        formDataImg.append('file', profilePic);

        const uploadRes = await fetch(
          `http://localhost:8080/api/profile/${userInfo.id}/upload-image`, 
          {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: formDataImg,
          }
        );

        if (!uploadRes.ok) throw new Error('Image upload failed');
        
        // Refresh profile data to get new image URL
        const newProfileRes = await fetch('http://localhost:8080/api/profile/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const newData = await newProfileRes.json();
        setPreviewPic(`http://localhost:8080${newData.imageUrl}`);
      }

      alert('Profile updated successfully');
    } catch (err) {
      console.error(err);
      alert('Error updating profile. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-64 bg-white shadow-md fixed h-screen">
        <Sidebar userInfo={userInfo} />
      </div>

      <div className="ml-64 flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Edit Profile</h1>
        
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            {/* Profile Picture Section */}
            <div className="flex flex-col items-center">
              <img
                src={previewPic}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-indigo-100 mb-4"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://randomuser.me/api/portraits/men/1.jpg';
                }}
              />
              <label className="cursor-pointer bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                Change Photo
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Personal Info Section */}
            <div className="flex-1 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                >
                  <option value="">Select Gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Address Section */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['village', 'city', 'district', 'state', 'pincode'].map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 capitalize">{field}</label>
                  <input
                    type="text"
                    name={`address.${field}`}
                    value={formData.address[field] || ''}
                    onChange={(e) => handleInputChange({
                      target: {
                        name: `address.${field}`,
                        value: e.target.value
                      }
                    })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;