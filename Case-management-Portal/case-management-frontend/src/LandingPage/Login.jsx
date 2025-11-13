


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const Login = () => {
//   const [credentials, setCredentials] = useState({ email: '', password: '' });
//   const [errorMessage, setErrorMessage] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCredentials(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMessage('');

//     try {
//       const response = await axios.post('http://localhost:8080/api/login', credentials);
//       const { token, role, userId } = response.data;

//       if (!token || !role) {
//         throw new Error('Invalid server response');
//       }

//       localStorage.setItem('token', token);
//       localStorage.setItem('userId', userId);
//       localStorage.setItem('role', role);

//       const dashboardPaths = {
//         'ROLE_ADMIN': '/admin-dashboard',
//         'ROLE_JUDGE': '/judge-dashboard',
//         'ROLE_USER': '/home',
//         'ROLE_OFFICER': '/officer-dashboard'

//       };

//       navigate(dashboardPaths[role] || '/home');
//     } catch (err) {
//       console.error('Login error:', err);
//       setErrorMessage(err.response?.data?.message || 'Login failed. Please try again.');
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 px-4 py-12">
//       <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-6">
//           🔐 Secure Login
//         </h2>

//         {errorMessage && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-md text-sm mb-6 text-center animate-pulse">
//             {errorMessage}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div>
//             <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
//               Email Address
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={credentials.email}
//               onChange={handleChange}
//               placeholder="example@domain.com"
//               className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
//               required
//             />
//           </div>

//           <div>
//             <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={credentials.password}
//               onChange={handleChange}
//               placeholder="••••••••"
//               className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold text-lg hover:scale-[1.02] transition-transform duration-300 shadow-md"
//           >
//             Log In
//           </button>
//         </form>

//         <div className="mt-6 text-center text-sm text-gray-600 space-y-2">
//           <p>
//             Don't have an account?{' '}
//             <a href="/register" className="text-blue-600 hover:underline">
//               Register here
//             </a>
//           </p>
//           <p>
//             Forgot your password?{' '}
//             <a href="/forgot-password" className="text-blue-600 hover:underline">
//               Reset password
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;



// import React, { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { motion } from 'framer-motion';
// import { 
//   LockClosedIcon, 
//   EnvelopeIcon, 
//   EyeIcon, 
//   EyeSlashIcon,
//   ArrowRightIcon,
//   ExclamationCircleIcon
// } from '@heroicons/react/24/outline';

// const Login = () => {
//   const [credentials, setCredentials] = useState({ 
//     email: '', 
//     password: '',
//     rememberMe: false
//   });
//   const [errorMessage, setErrorMessage] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setCredentials(prev => ({ 
//       ...prev, 
//       [name]: type === 'checkbox' ? checked : value 
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMessage('');
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:8080/api/login', {
//         email: credentials.email,
//         password: credentials.password
//       });
      
//       const { token, role, userId, username } = response.data;

//       if (!token || !role) {
//         throw new Error('Invalid server response');
//       }

//       // Store credentials if "Remember Me" is checked
//       if (credentials.rememberMe) {
//         localStorage.setItem('token', token);
//         localStorage.setItem('userId', userId);
//         localStorage.setItem('role', role);
//         localStorage.setItem('username', username);
//       } else {
//         sessionStorage.setItem('token', token);
//         sessionStorage.setItem('userId', userId);
//         sessionStorage.setItem('role', role);
//         sessionStorage.setItem('username', username);
//       }

//       // Dashboard paths configuration
//       const dashboardPaths = {
//         'ROLE_ADMIN': '/admin-dashboard',
//         'ROLE_JUDGE': '/judge-dashboard',
//         'ROLE_USER': '/home',
//         'ROLE_OFFICER': '/officer-dashboard'
//       };

//       // Animate before navigation
//       await new Promise(resolve => setTimeout(resolve, 500));
//       navigate(dashboardPaths[role] || '/home');
      
//     } catch (err) {
//       console.error('Login error:', err);
//       setErrorMessage(
//         err.response?.data?.message || 
//         err.message || 
//         'Login failed. Please check your credentials and try again.'
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Animation variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.5
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 px-4 py-12">
//       <motion.div 
//         initial="hidden"
//         animate="visible"
//         variants={containerVariants}
//         className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-10 overflow-hidden border border-white/20"
//       >
//         {/* Decorative elements */}
//         <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-400/10 rounded-full filter blur-xl" />
//         <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-400/10 rounded-full filter blur-xl" />
        
//         {/* Header */}
//         <motion.div 
//           variants={itemVariants}
//           className="flex flex-col items-center mb-8"
//         >
//           <motion.div 
//             whileHover={{ rotate: 10, scale: 1.1 }}
//             className="bg-blue-100 p-4 rounded-full mb-4 shadow-inner"
//           >
//             <LockClosedIcon className="h-8 w-8 text-blue-600" />
//           </motion.div>
//           <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//             Welcome Back
//           </h2>
//           <p className="text-gray-500 mt-2 text-center">
//             Sign in to access your personalized dashboard
//           </p>
//         </motion.div>

//         {/* Error Message */}
//         {errorMessage && (
//           <motion.div 
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-start"
//           >
//             <ExclamationCircleIcon className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
//             <span>{errorMessage}</span>
//           </motion.div>
//         )}

//         {/* Login Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Email Field */}
//           <motion.div variants={itemVariants}>
//             <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">
//               Email Address
//             </label>
//             <div className="relative">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <EnvelopeIcon className="h-5 w-5 text-gray-400" />
//               </div>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={credentials.email}
//                 onChange={handleChange}
//                 placeholder="example@domain.com"
//                 className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50/50 transition-all hover:border-blue-300"
//                 required
//                 autoComplete="username"
//               />
//             </div>
//           </motion.div>

//           {/* Password Field */}
//           <motion.div variants={itemVariants}>
//             <div className="flex justify-between items-center mb-2">
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700">
//                 Password
//               </label>
//               <Link 
//                 to="/forgot-password" 
//                 className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors"
//               >
//                 Forgot password?
//               </Link>
//             </div>
//             <div className="relative">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <LockClosedIcon className="h-5 w-5 text-gray-400" />
//               </div>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 id="password"
//                 name="password"
//                 value={credentials.password}
//                 onChange={handleChange}
//                 placeholder="••••••••"
//                 className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50/50 transition-all hover:border-blue-300"
//                 required
//                 autoComplete="current-password"
//               />
//               <button
//                 type="button"
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? (
//                   <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
//                 ) : (
//                   <EyeIcon className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
//                 )}
//               </button>
//             </div>
//           </motion.div>

//           {/* Remember Me & Forgot Password */}
//           <motion.div variants={itemVariants} className="flex items-center">
//             <input
//               id="rememberMe"
//               name="rememberMe"
//               type="checkbox"
//               checked={credentials.rememberMe}
//               onChange={handleChange}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//             <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
//               Remember me
//             </label>
//           </motion.div>

//           {/* Submit Button */}
//           <motion.div variants={itemVariants}>
//             <motion.button
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               type="submit"
//               disabled={isLoading}
//               className={`w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-semibold text-lg shadow-md hover:shadow-lg flex items-center justify-center transition-all ${isLoading ? 'opacity-80 cursor-not-allowed' : ''}`}
//             >
//               {isLoading ? (
//                 <>
//                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Signing In...
//                 </>
//               ) : (
//                 <>
//                   Continue <ArrowRightIcon className="h-5 w-5 ml-2" />
//                 </>
//               )}
//             </motion.button>
//           </motion.div>
//         </form>

//         {/* Divider */}
//         <motion.div variants={itemVariants} className="relative my-8">
//           <div className="absolute inset-0 flex items-center">
//             <div className="w-full border-t border-gray-300"></div>
//           </div>
//           <div className="relative flex justify-center">
//             <span className="px-2 bg-white text-sm text-gray-500">
//               New to our platform?
//             </span>
//           </div>
//         </motion.div>

//         {/* Register Link */}
//         <motion.div variants={itemVariants}>
//           <Link
//             to="/register"
//             className="w-full flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50/80 transition-all hover:shadow-md"
//           >
//             Create an account
//           </Link>
//         </motion.div>

//         {/* Footer */}
//         <motion.div 
//           variants={itemVariants}
//           className="mt-8 text-center text-xs text-gray-400"
//         >
//           By continuing, you agree to our <a href="#" className="text-blue-500 hover:underline">Terms</a> and <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>.
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { LockClosedIcon, EnvelopeIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8080/api/login', credentials);
      const { token, role, userId } = response.data;

      if (!token || !role) {
        throw new Error('Invalid server response');
      }

      localStorage.setItem('token', token);
      localStorage.setItem('userId', userId);
      localStorage.setItem('role', role);

      const dashboardPaths = {
        'ROLE_ADMIN': '/admin-dashboard',
        'ROLE_JUDGE': '/judge-dashboard',
        'ROLE_USER': '/home',
        'ROLE_OFFICER': '/officer-dashboard'
      };

      navigate(dashboardPaths[role] || '/home');
    } catch (err) {
      console.error('Login error:', err);
      setErrorMessage(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 sm:p-10 overflow-hidden"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-100 p-4 rounded-full mb-4">
            <LockClosedIcon className="h-8 w-8 text-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800">
            Secure Login
          </h2>
          <p className="text-gray-500 mt-2 text-center">
            Access your account to continue
          </p>
        </div>

        {errorMessage && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md text-sm mb-6 flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {errorMessage}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <EnvelopeIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                id="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                placeholder="example@domain.com"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LockClosedIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 transition-all"
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                ) : (
                  <EyeIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                Remember me
              </label>
            </div>
            <a href="/forgot-password" className="text-sm text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold text-lg shadow-md flex items-center justify-center ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              'Log In'
            )}
          </motion.button>
        </form>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Don't have an account?
              </span>
            </div>
          </div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6"
          >
            <a
              href="/register"
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Register new account
            </a>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login; 