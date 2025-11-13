

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const Register = () => {
//   const [userData, setUserData] = useState({
//     email: '',
//     name: '',
//     password: '',
//     role: 'ROLE_USER',
//   });
//   const [errorMessage, setErrorMessage] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setUserData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMessage('');
//     try {
//       await axios.post('http://localhost:8080/api/register', userData);
//       navigate('/login');
//     } catch (err) {
//       setErrorMessage(err.response?.data?.message || 'Registration failed! Please try again.');
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 px-4 py-10">
//       <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-10 transition-all duration-300 hover:shadow-indigo-500/40">
//         <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
//            Create Your Account
//         </h2>

//         {errorMessage && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg text-sm mb-6 text-center animate-pulse">
//             {errorMessage}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label htmlFor="name" className="block mb-1 font-semibold text-gray-700">
//               Full Name
//             </label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={userData.name}
//               onChange={handleChange}
//               placeholder="John Doe"
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-gray-800 bg-gray-50 hover:shadow-md"
//               required
//             />
//           </div>

//           <div>
//             <label htmlFor="email" className="block mb-1 font-semibold text-gray-700">
//               Email Address
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={userData.email}
//               onChange={handleChange}
//               placeholder="you@example.com"
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-gray-800 bg-gray-50 hover:shadow-md"
//               required
//             />
//           </div>

//           <div>
//             <label htmlFor="password" className="block mb-1 font-semibold text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={userData.password}
//               onChange={handleChange}
//               placeholder="••••••••"
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-gray-800 bg-gray-50 hover:shadow-md"
//               required
//             />
//           </div>

//           <input type="hidden" name="role" value={userData.role} />

//           <button
//             type="submit"
//             className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg tracking-wide hover:scale-[1.02] transition-transform duration-300 shadow-lg hover:shadow-indigo-400"
//           >
//             Register Now
//           </button>
//         </form>

//         <p className="mt-6 text-center text-sm text-gray-600">
//           Already have an account?{' '}
//           <a
//             href="/login"
//             className="text-indigo-600 hover:underline font-medium transition-colors"
//           >
//             Login here
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;


import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const Register = () => {
  const [userData, setUserData] = useState({
    email: '',
    name: '',
    password: '',
    role: 'ROLE_USER',
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setIsSubmitting(true);
    
    try {
      await axios.post('http://localhost:8080/api/register', userData);
      setSuccessMessage('Registration successful! Redirecting to login...');
      
      // Show success message before redirecting
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Registration failed! Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 px-4 py-10">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-10 relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 bg-purple-300 w-32 h-32 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
        <div className="absolute -bottom-20 -left-20 bg-pink-300 w-40 h-40 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000" />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl font-extrabold text-center text-gray-800 mb-8 tracking-tight"
          >
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Join Our Plateform
            </span>
          </motion.h2>

          {errorMessage && (
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm mb-6 text-center transition-all duration-300"
            >
              {errorMessage}
            </motion.div>
          )}

          {successMessage && (
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg text-sm mb-6 text-center transition-all duration-300"
            >
              {successMessage}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div variants={itemVariants}>
              <label htmlFor="name" className="block mb-2 font-medium text-gray-700">
                <FiUser className="inline mr-2" />
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={userData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800 bg-gray-50 transition-all hover:border-purple-400"
                  required
                />
                <FiUser className="absolute left-3 top-3.5 text-gray-400" />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label htmlFor="email" className="block mb-2 font-medium text-gray-700">
                <FiMail className="inline mr-2" />
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={userData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800 bg-gray-50 transition-all hover:border-purple-400"
                  required
                />
                <FiMail className="absolute left-3 top-3.5 text-gray-400" />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label htmlFor="password" className="block mb-2 font-medium text-gray-700">
                <FiLock className="inline mr-2" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={userData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800 bg-gray-50 transition-all hover:border-purple-400"
                  required
                />
                <FiLock className="absolute left-3 top-3.5 text-gray-400" />
                <button
                  type="button"
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-purple-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Password must be at least 8 characters long
              </p>
            </motion.div>

            <input type="hidden" name="role" value={userData.role} />

            <motion.div variants={itemVariants}>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold text-lg tracking-wide shadow-lg hover:shadow-pink-400 transition-all duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02]'}`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : 'Register Now'}
              </button>
            </motion.div>
          </form>

          <motion.p 
            variants={itemVariants}
            className="mt-6 text-center text-sm text-gray-600"
          >
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-purple-600 hover:text-purple-800 font-medium transition-colors"
            >
              Login here
            </Link>
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="mt-6 text-center text-xs text-gray-500"
          >
            By registering, you agree to our Terms of Service and Privacy Policy
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Register;