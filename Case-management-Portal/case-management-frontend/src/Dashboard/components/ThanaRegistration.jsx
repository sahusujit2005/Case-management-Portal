


import React, { useState } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // Change if your backend is hosted elsewhere
  headers: { 'Content-Type': 'application/json' },
});

const ThanaRegistration = () => {
  const [formData, setFormData] = useState({
    name: '', district: '', state: '', officerInCharge: '', phone: '',
    village: '', city: '', pincode: '', fullAddress: '', landmark: ''
  });

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      // 1. Create Location
      const locationData = {
        village: formData.village,
        city: formData.city,
        district: formData.district,
        state: formData.state,
        pincode: formData.pincode,
        fullAddress: formData.fullAddress,
        landmark: formData.landmark
      };

      const locRes = await api.post('/location_for_thana', locationData);

      // 2. Create Thana with location object
      const thanaData = {
        name: formData.name,
        district: formData.district,
        state: formData.state,
        officerInCharge: formData.officerInCharge,
        phone: formData.phone,
        location: locRes.data // pass full location object
      };

      const thanaRes = await api.post('/thana', thanaData);

      setMessage(`✅ Thana created successfully with ID: ${thanaRes.data.id}`);
      setFormData({
        name: '', district: '', state: '', officerInCharge: '', phone: '',
        village: '', city: '', pincode: '', fullAddress: '', landmark: ''
      });
    } catch (err) {
      setMessage('❌ Error: ' + (err.response?.data?.message || err.message));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Register New Thana</h2>

      {message && (
        <div className={`${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} mb-4 p-3 rounded`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        {/* Thana Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Thana Details</h3>
          {['name', 'district', 'state', 'officerInCharge', 'phone'].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium capitalize">
                {field.replace(/([A-Z])/g, ' $1')}
              </label>
              <input
                name={field}
                value={formData[field]}
                onChange={handleChange}
                type={field === 'phone' ? 'tel' : 'text'}
                required
                className="mt-1 block w-full border rounded p-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>

        {/* Location Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Location Details</h3>
          {['village', 'city', 'pincode', 'fullAddress', 'landmark'].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium capitalize">
                {field === 'fullAddress' ? 'Full Address' : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              {field === 'fullAddress' ? (
                <textarea
                  name={field}
                  rows={3}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full border rounded p-2 focus:ring-blue-500"
                />
              ) : (
                <input
                  name={field}
                  type="text"
                  value={formData[field]}
                  onChange={handleChange}
                  required={field !== 'landmark'}
                  className="mt-1 block w-full border rounded p-2 focus:ring-blue-500"
                />
              )}
            </div>
          ))}
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-70"
          >
            {isLoading ? 'Registering...' : 'Register Thana'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ThanaRegistration;
