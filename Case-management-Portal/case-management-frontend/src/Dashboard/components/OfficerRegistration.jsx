

// // OfficerRegistration.jsx
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const OfficerRegistration = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     rank: 'CONSTABLE',
//     thanaId: '',
//     chowkiId: ''
//   });

//   const [thanas, setThanas] = useState([]);
//   const [chowkis, setChowkis] = useState([]);
//   const [message, setMessage] = useState('');
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     // Fetch all thanas
//     console.log('Fetching thanas...');
//     axios.get('http://localhost:8080/api/thana')
//       .then(response => {
//         console.log('Thanas fetched:', response.data);
//         setThanas(response.data);
//       })
//       .catch(error => {
//         console.error('Error fetching thanas:', error);
//         setMessage('Error fetching thanas. Please try again later.');
//       });
//   }, []);

//   useEffect(() => {
//     // Fetch chowkis for selected thana
//     if (formData.thanaId) {
//       console.log('Fetching chowkis for thana ID:', formData.thanaId);
//       axios.get(`/api/chowki/thana/${formData.thanaId}`)
//         .then(response => {
//           console.log('Chowkis fetched:', response.data);
//           setChowkis(response.data);
//         })
//         .catch(error => {
//           console.error('Error fetching chowkis:', error);
//           setMessage('Error fetching chowkis.');
//         });
//     } else {
//       setChowkis([]);
//     }
//   }, [formData.thanaId]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
    
//     try {
//       // First register the user
//       const userResponse = await axios.post('/api/register', {
//         name: formData.name,
//         email: formData.email,
//         password: formData.password,
//         role: 'ROLE_OFFICER'
//       });

//       // Then create the officer profile
//       const officerResponse = await axios.post('/api/register-officer', {
//         userId: userResponse.data.id,
//         rank: formData.rank,
//         thanaId: formData.thanaId,
//         chowkiId: formData.chowkiId || null
//       });

//       setMessage(`Officer registered successfully with ID: ${officerResponse.data.id}`);
//       setFormData({
//         name: '',
//         email: '',
//         password: '',
//         rank: 'CONSTABLE',
//         thanaId: '',
//         chowkiId: ''
//       });
//     } catch (error) {
//       console.error('Error registering officer:', error);
//       setMessage('Error registering officer: ' + (error.response?.data?.message || error.message));
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Register New Officer</h2>
      
//       {message && (
//         <div className={`mb-4 p-3 rounded ${message.includes('successfully') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//           {message}
//         </div>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700">Full Name*</label>
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">Email*</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">Password*</label>
//           <input
//             type="password"
//             name="password"
//             value={formData.password}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">Rank*</label>
//           <select
//             name="rank"
//             value={formData.rank}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             required
//           >
//             <option value="INSPECTOR">Inspector</option>
//             <option value="SUB_INSPECTOR">Sub Inspector</option>
//             <option value="HEAD_CONSTABLE">Head Constable</option>
//             <option value="CONSTABLE">Constable</option>
//             <option value="ASSISTANT_INSPECTOR">Assistant Inspector</option>
//           </select>
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">Thana*</label>
//           <select
//             name="thanaId"
//             value={formData.thanaId}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             required
//           >
//             <option value="">Select Thana</option>
//             {thanas.map(thana => (
//               <option key={thana.id} value={thana.id}>
//                 {thana.name} ({thana.district}, {thana.state})
//               </option>
//             ))}
//           </select>
//         </div>

//         {formData.thanaId && (
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Chowki (Optional)</label>
//             <select
//               name="chowkiId"
//               value={formData.chowkiId}
//               onChange={handleChange}
//               className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             >
//               <option value="">Not assigned to any chowki</option>
//               {chowkis.map(chowki => (
//                 <option key={chowki.id} value={chowki.id}>
//                   {chowki.name} ({chowki.village})
//                 </option>
//               ))}
//             </select>
//           </div>
//         )}

//         <div>
//           <button
//             type="submit"
//             disabled={isLoading}
//             className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
//           >
//             {isLoading ? 'Registering...' : 'Register Officer'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default OfficerRegistration;



import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OfficerRegistration = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    rank: 'CONSTABLE',
    thanaId: '',
    chowkiId: ''
  });

  const [thanas, setThanas] = useState([]);
  const [chowkis, setChowkis] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Fetch all thanas on component mount
  useEffect(() => {
    const fetchThanas = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/thana');
        setThanas(response.data);
      } catch (error) {
        setMessage({
          text: 'Error fetching thanas. Please try again later.',
          type: 'error'
        });
        console.error('Error fetching thanas:', error);
      }
    };
    fetchThanas();
  }, []);

  // Fetch chowkis when thana is selected
  useEffect(() => {
    const fetchChowkis = async () => {
      if (formData.thanaId) {
        try {
          const response = await axios.get(`http://localhost:8080/api/chowki/thana/${formData.thanaId}`);
          setChowkis(response.data);
        } catch (error) {
          setMessage({
            text: 'Error fetching chowkis for selected thana',
            type: 'error'
          });
          console.error('Error fetching chowkis:', error);
        }
      } else {
        setChowkis([]);
      }
    };
    fetchChowkis();
  }, [formData.thanaId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validate password match in real-time
    if (name === 'confirmPassword' || name === 'password') {
      if (formData.password && formData.confirmPassword && 
          formData.password !== formData.confirmPassword) {
        setPasswordError('Passwords do not match');
      } else {
        setPasswordError('');
      }
    }
  };

  const validateForm = () => {
    // Check required fields
    if (!formData.name || !formData.email || !formData.password || 
        !formData.confirmPassword || !formData.rank || !formData.thanaId) {
      setMessage({
        text: 'Please fill all required fields',
        type: 'error'
      });
      return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setMessage({
        text: 'Please enter a valid email address',
        type: 'error'
      });
      return false;
    }

    // Validate password length
    if (formData.password.length < 6) {
      setMessage({
        text: 'Password must be at least 6 characters long',
        type: 'error'
      });
      return false;
    }

    // Check password match
    if (formData.password !== formData.confirmPassword) {
      setMessage({
        text: 'Passwords do not match',
        type: 'error'
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      const officerData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        rank: formData.rank,
        thanaId: formData.thanaId,
        chowkiId: formData.chowkiId || null
      };

      const response = await axios.post(
        'http://localhost:8080/api/register-officer', 
        officerData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      setMessage({
        text: `Officer registered successfully with ID: ${response.data.id}`,
        type: 'success'
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        rank: 'CONSTABLE',
        thanaId: '',
        chowkiId: ''
      });
    } catch (error) {
      let errorMessage = 'Error registering officer';
      
      if (error.response) {
        if (error.response.data) {
          errorMessage = error.response.data.message || 
                         error.response.data.error || 
                         error.response.statusText;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      setMessage({
        text: errorMessage,
        type: 'error'
      });
      console.error('Registration error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Register New Officer</h2>
      
      {message.text && (
        <div className={`mb-4 p-3 rounded ${
          message.type === 'success' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Full Name*
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email*
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password* (min 6 characters)
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
            minLength="6"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Confirm Password*
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`mt-1 block w-full border ${
              passwordError ? 'border-red-500' : 'border-gray-300'
            } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            required
          />
          {passwordError && (
            <p className="mt-1 text-sm text-red-600">{passwordError}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Rank*
          </label>
          <select
            name="rank"
            value={formData.rank}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          >
            <option value="INSPECTOR">Inspector</option>
            <option value="SUB_INSPECTOR">Sub Inspector</option>
            <option value="HEAD_CONSTABLE">Head Constable</option>
            <option value="CONSTABLE">Constable</option>
            <option value="ASSISTANT_INSPECTOR">Assistant Inspector</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Thana*
          </label>
          <select
            name="thanaId"
            value={formData.thanaId}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          >
            <option value="">Select Thana</option>
            {thanas.map(thana => (
              <option key={thana.id} value={thana.id}>
                {thana.name} ({thana.district}, {thana.state})
              </option>
            ))}
          </select>
        </div>

        {formData.thanaId && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Chowki (Optional)
            </label>
            <select
              name="chowkiId"
              value={formData.chowkiId}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Not assigned to any chowki</option>
              {chowkis.map(chowki => (
                <option key={chowki.id} value={chowki.id}>
                  {chowki.name} ({chowki.village})
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              isLoading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Registering...
              </>
            ) : (
              'Register Officer'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default OfficerRegistration;