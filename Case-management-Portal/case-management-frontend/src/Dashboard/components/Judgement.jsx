

// import { useEffect, useState } from "react";
// import axios from "axios";

// const Judgment = () => {
//     const [judgments, setJudgments] = useState([]);
//     const [error, setError] = useState(null);
//     const [appealMessage, setAppealMessage] = useState("");
//     const [userId, setUserId] = useState(null);
//     const [appealReasons, setAppealReasons] = useState({});

//     useEffect(() => {
//         const token = localStorage.getItem("token");
//         const storedUserId = localStorage.getItem("userId"); // Make sure to store userId during login
//         if (!token || !storedUserId) {
//             setError("Authentication info missing. Please log in.");
//             return;
//         }
//         setUserId(storedUserId);

//         axios.get("http://localhost:8080/api/judgments/user", {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//             },
//         })
//             .then((response) => {
//                 setJudgments(response.data);
//             })
//             .catch((err) => {
//                 setError("Could not fetch judgments. Please try again.");
//             });
//     }, []);

//     const handleAppealSubmit = (e, judgmentId) => {
//         e.preventDefault();
//         const token = localStorage.getItem("token");
//         if (!token || !userId) {
//             setAppealMessage("Cannot file appeal. Missing credentials.");
//             return;
//         }

//         const reason = appealReasons[judgmentId];

//         if (!reason) {
//             setAppealMessage("Appeal reason is required.");
//             return;
//         }

//         axios.post(
//             "http://localhost:8080/api/appeals/file",
//             null,
//             {
//                 params: {
//                     judgmentId: judgmentId,
//                     applicantId: userId,
//                     reason: reason,
//                 },
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }
//         )
//             .then(() => {
//                 setAppealMessage("Appeal filed successfully.");
//                 setAppealReasons({
//                     ...appealReasons,
//                     [judgmentId]: "", // Reset the reason after successful appeal
//                 });
//             })
//             .catch((err) => {
//                 setAppealMessage(err.response?.data || "Failed to file appeal.");
//             });
//     };

//     const handleInputChange = (e, judgmentId) => {
//         const { value } = e.target;
//         setAppealReasons({
//             ...appealReasons,
//             [judgmentId]: value,
//         });
//     };

//     return (
//         <div style={{ padding: "20px" }}>
//             <h2>Your Judgments</h2>
//             {error && <p style={{ color: "red" }}>{error}</p>}
//             {judgments.length === 0 ? (
//                 <p>No judgments available for your cases.</p>
//             ) : (
//                 <ul style={{ listStyle: "none", padding: 0 }}>
//                     {judgments.map((judgment) => (
//                         <li key={judgment?.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px", borderRadius: "8px" }}>
//                             <p><strong>Judgment ID:</strong> {judgment?.id}</p>
//                             <p><strong>Case ID:</strong> {judgment?.caseId}</p> {/* Use caseId directly */}
//                             <p><strong>Decision:</strong> {judgment?.decision}</p>
//                             <p><strong>Date:</strong> {judgment?.judgmentDate ? new Date(judgment.judgmentDate).toLocaleString() : 'N/A'}</p>
                            
//                             <form onSubmit={(e) => handleAppealSubmit(e, judgment?.id)}>
//                                 <div>
//                                     <label>Reason for Appeal</label>
//                                     <textarea
//                                         name="reason"
//                                         value={appealReasons[judgment?.id] || ""}
//                                         onChange={(e) => handleInputChange(e, judgment?.id)}
//                                         required
//                                         style={{ width: "100%", padding: "8px", height: "80px" }}
//                                     />
//                                 </div>
//                                 <button type="submit" style={{ padding: "10px 20px" }}>File Appeal</button>
//                             </form>
//                         </li>
//                     ))}
//                 </ul>
//             )}

//             {appealMessage && <p>{appealMessage}</p>}
//         </div>
//     );
// };

// export default Judgment;



import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  DocumentTextIcon,
  CalendarIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ScaleIcon
} from '@heroicons/react/24/outline'
import { motion, AnimatePresence } from 'framer-motion'

const Judgment = () => {
  const [judgments, setJudgments] = useState([])
  const [error, setError] = useState(null)
  const [appealMessage, setAppealMessage] = useState('')
  const [userId, setUserId] = useState(null)
  const [appealReasons, setAppealReasons] = useState({})
  const [loading, setLoading] = useState(true)

  // ... (keep all your existing state and effect hooks unchanged) ...

  useEffect(() => {
    const token = localStorage.getItem('token')
    const storedUserId = localStorage.getItem('userId')
    if (!token || !storedUserId) {
      setError('Authentication info missing. Please log in.')
      setLoading(false)
      return
    }
    setUserId(storedUserId)

    axios.get('http://localhost:8080/api/judgments/user', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        setJudgments(response.data)
      })
      .catch((err) => {
        setError('Could not fetch judgments. Please try again.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  const calculateRemainingDays = (judgmentDate) => {
    if (!judgmentDate) return 'N/A'
    const today = new Date()
    const appealDate = new Date(judgmentDate)
    appealDate.setDate(appealDate.getDate() + 30)
    const diff = appealDate - today
    const remainingDays = Math.ceil(diff / (1000 * 3600 * 24))
    return remainingDays
  }
  const handleAppealSubmit = (e, judgmentId) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    if (!token || !userId) {
      setAppealMessage('Cannot file appeal. Missing credentials.')
      return
    }

    const reason = appealReasons[judgmentId]

    if (!reason) {
      setAppealMessage('Appeal reason is required.')
      return
    }

    axios.post(
      'http://localhost:8080/api/appeals/file',
      null,
      {
        params: {
          judgmentId: judgmentId,
          applicantId: userId,
          reason: reason,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then(() => {
        setAppealMessage('Appeal filed successfully.')
        setAppealReasons({
          ...appealReasons,
          [judgmentId]: '',
        })
      })
      .catch((err) => {
        setAppealMessage(err.response?.data || 'Failed to file appeal.')
      })
  }

  const handleInputChange = (e, judgmentId) => {
    const { value } = e.target
    setAppealReasons({
      ...appealReasons,
      [judgmentId]: value,
    })
  }
  const getDayDisplay = (days) => {
    if (days === 'N/A') {
      return <span className="text-gray-400">N/A</span>
    }
    if (days < 0) {
      return (
        <div className="flex items-center text-red-500">
          <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
          <span>Appeal Expired</span>
        </div>
      )
    } else if (days === 0) {
      return (
        <div className="flex items-center text-amber-500">
          <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
          <span>Last Day</span>
        </div>
      )
    }
    return (
      <div className="flex items-center text-emerald-500">
        <CheckCircleIcon className="w-4 h-4 mr-1" />
        <span>{days} Days Remaining</span>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-full mb-4">
            <ScaleIcon className="w-7 h-7 text-blue-600" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Case Judgments</h1>
          <p className="text-gray-500 mt-2">Review and manage your legal judgments</p>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded"
            >
              <div className="flex">
                <ExclamationTriangleIcon className="h-5 w-5 text-red-500 mr-3" />
                <div>
                  <p className="font-medium text-red-800">Error</p>
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Judgments List */}
        {judgments.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-lg shadow-sm p-8 text-center"
          >
            <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-700">No judgments found</h3>
            <p className="text-gray-500 mt-1">You don't have any judgments yet</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {judgments.map((judgment) => (
              <motion.div
                key={judgment?.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                className="bg-white rounded-lg shadow overflow-hidden border border-gray-100"
              >
                <div className="p-5 border-b border-gray-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">Judgment #{judgment?.id}</h3>
                      <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-full">
                        Case #{judgment?.caseId}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Decision</p>
                      <p className="font-medium">{judgment?.decision}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">Judgment Date</p>
                      <div className="flex items-center text-gray-700">
                        <CalendarIcon className="w-4 h-4 mr-2 text-gray-400" />
                        {judgment?.judgmentDate ? new Date(judgment.judgmentDate).toLocaleDateString() : 'N/A'}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">Appeal Status</p>
                      {getDayDisplay(calculateRemainingDays(judgment?.judgmentDate))}
                    </div>
                  </div>

                  {calculateRemainingDays(judgment?.judgmentDate) >= 0 && (
                    <form onSubmit={(e) => handleAppealSubmit(e, judgment?.id)} className="mt-6">
                      <div className="mb-4">
                        <label htmlFor={`reason-${judgment?.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                          Appeal Reason
                        </label>
                        <textarea
                          id={`reason-${judgment?.id}`}
                          value={appealReasons[judgment?.id] || ''}
                          onChange={(e) => handleInputChange(e, judgment?.id)}
                          required
                          placeholder="Enter your reason for appeal..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          rows={3}
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                      >
                        File Appeal
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Appeal Message */}
        <AnimatePresence>
          {appealMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className={`mt-6 p-4 rounded-md border-l-4 ${
                appealMessage.includes('successfully') 
                  ? 'bg-green-50 border-green-500' 
                  : 'bg-red-50 border-red-500'
              }`}
            >
              <div className="flex items-start">
                {appealMessage.includes('successfully') ? (
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3" />
                ) : (
                  <ExclamationTriangleIcon className="h-5 w-5 text-red-500 mr-3" />
                )}
                <div>
                  <p className="font-medium">
                    {appealMessage.includes('successfully') ? 'Success' : 'Error'}
                  </p>
                  <p className="text-sm">
                    {appealMessage}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Judgment

// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import {
//   Container,
//   Typography,
//   Card,
//   CardContent,
//   TextField,
//   Button,
//   Box,
//   List,
//   ListItem,
//   Chip,
//   Alert,
//   CircularProgress,
//   Divider,
//   ThemeProvider,
//   createTheme,
//   Paper,
//   Grid,
//   Avatar,
//   Badge,
//   IconButton,
//   Tooltip
// } from '@mui/material';
// import { styled } from '@mui/system';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import {
//   Gavel as GavelIcon,
//   Description as DescriptionIcon,
//   CalendarToday as CalendarIcon,
//   Fingerprint as FingerprintIcon,
//   CheckCircle as SuccessIcon,
//   Error as ErrorIcon,
//   Warning as WarningIcon,
//   Send as SendIcon // Replacing AppealIcon with SendIcon
// } from '@mui/icons-material';

// // Premium Theme (unchanged)
// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#3f51b5',
//       contrastText: '#fff'
//     },
//     secondary: {
//       main: '#f50057',
//       contrastText: '#fff'
//     },
//     background: {
//       default: '#f8f9fa',
//       paper: '#ffffff'
//     },
//     success: {
//       main: '#4caf50',
//       light: '#81c784',
//       contrastText: '#fff'
//     },
//     error: {
//       main: '#f44336',
//       light: '#ff7961',
//       contrastText: '#fff'
//     },
//     warning: {
//       main: '#ff9800',
//       light: '#ffb74d',
//       contrastText: '#000'
//     }
//   },
//   typography: {
//     fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
//     h4: {
//       fontWeight: 600,
//       letterSpacing: '-0.5px'
//     },
//     h6: {
//       fontWeight: 500
//     }
//   },
//   shape: {
//     borderRadius: 12
//   },
//   shadows: [
//     'none',
//     '0 2px 8px rgba(0,0,0,0.05)',
//     '0 4px 12px rgba(0,0,0,0.1)',
//     '0 6px 18px rgba(0,0,0,0.15)'
//   ]
// });

// // Custom Components (unchanged)
// const StatusBadge = styled(Badge)(({ theme, status }) => ({
//   '& .MuiBadge-badge': {
//     backgroundColor: 
//       status === 'GUILTY' ? theme.palette.error.main :
//       status === 'NOT_GUILTY' ? theme.palette.success.main :
//       theme.palette.warning.main,
//     color: theme.palette.getContrastText(
//       status === 'GUILTY' ? theme.palette.error.main :
//       status === 'NOT_GUILTY' ? theme.palette.success.main :
//       theme.palette.warning.main
//     ),
//     boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
//     '&::after': {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       width: '100%',
//       height: '100%',
//       borderRadius: '50%',
//       animation: 'ripple 1.2s infinite ease-in-out',
//       border: '1px solid currentColor',
//       content: '""',
//     },
//   },
//   '@keyframes ripple': {
//     '0%': {
//       transform: 'scale(.8)',
//       opacity: 1,
//     },
//     '100%': {
//       transform: 'scale(2.4)',
//       opacity: 0,
//     },
//   },
// }));

// const JudgmentCard = styled(Card)(({ theme }) => ({
//   transition: 'all 0.3s ease',
//   borderLeft: `4px solid ${theme.palette.primary.main}`,
//   '&:hover': {
//     transform: 'translateY(-5px)',
//     boxShadow: theme.shadows[3]
//   }
// }));

// const AppealButton = styled(Button)(({ theme }) => ({
//   background: 'linear-gradient(45deg, #3f51b5 30%, #2196f3 90%)',
//   color: 'white',
//   fontWeight: 600,
//   letterSpacing: '0.5px',
//   padding: '10px 24px',
//   '&:hover': {
//     transform: 'translateY(-1px)',
//     boxShadow: '0 4px 12px rgba(63, 81, 181, 0.3)'
//   }
// }));

// const Judgment = () => {
//   const [judgments, setJudgments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [appealMessage, setAppealMessage] = useState({ text: '', severity: 'success' });
//   const [userId, setUserId] = useState(null);
//   const [appealReasons, setAppealReasons] = useState({});

//   useEffect(() => {
//     const fetchData = async () => {
//       const token = localStorage.getItem('token');
//       const storedUserId = localStorage.getItem('userId');
      
//       if (!token || !storedUserId) {
//         setError('Authentication required. Please log in.');
//         setLoading(false);
//         return;
//       }
      
//       setUserId(storedUserId);

//       try {
//         const response = await axios.get('http://localhost:8080/api/judgments/user', {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setJudgments(response.data);
//       } catch (err) {
//         setError(err.response?.data?.message || 'Failed to fetch judgments');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleAppealSubmit = async (e, judgmentId) => {
//     e.preventDefault();
//     const token = localStorage.getItem('token');
    
//     if (!token || !userId) {
//       setAppealMessage({ text: 'Authentication required', severity: 'error' });
//       return;
//     }

//     const reason = appealReasons[judgmentId];
//     if (!reason || reason.trim().length < 20) {
//       setAppealMessage({ text: 'Please provide a detailed reason (min 20 characters)', severity: 'error' });
//       return;
//     }

//     setAppealMessage({ text: 'Submitting appeal...', severity: 'info' });

//     try {
//       await axios.post(
//         'http://localhost:8080/api/appeals/file',
//         null,
//         {
//           params: {
//             judgmentId,
//             applicantId: userId,
//             reason
//           },
//           headers: { Authorization: `Bearer ${token}` }
//         }
//       );
      
//       setAppealMessage({ text: 'Appeal submitted successfully!', severity: 'success' });
//       setAppealReasons(prev => ({ ...prev, [judgmentId]: '' }));
      
//       // Refresh judgments
//       const response = await axios.get('http://localhost:8080/api/judgments/user', {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setJudgments(response.data);
//     } catch (err) {
//       setAppealMessage({ 
//         text: err.response?.data?.message || 'Appeal submission failed', 
//         severity: 'error' 
//       });
//     }
//   };

//   const handleInputChange = (e, judgmentId) => {
//     setAppealReasons(prev => ({ ...prev, [judgmentId]: e.target.value }));
//   };

//   const getStatusIcon = (decision) => {
//     switch (decision) {
//       case 'GUILTY': return <ErrorIcon color="error" />;
//       case 'NOT_GUILTY': return <SuccessIcon color="success" />;
//       default: return <WarningIcon color="warning" />;
//     }
//   };

//   return (
//     <ThemeProvider theme={theme}>
//       <LocalizationProvider dateAdapter={AdapterDateFns}>
//         <Container maxWidth="lg" sx={{ py: 4 }}>
//           <Paper elevation={0} sx={{ p: 3, mb: 4, background: theme.palette.background.default }}>
//             <Box display="flex" alignItems="center" mb={2}>
//               <GavelIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
//               <Box>
//                 <Typography variant="h4" component="h1" gutterBottom>
//                   Case Judgments Portal
//                 </Typography>
//                 <Typography variant="body1" color="text.secondary">
//                   Review your case outcomes and submit appeals when necessary
//                 </Typography>
//               </Box>
//             </Box>
            
//             {error && (
//               <Alert severity="error" sx={{ mb: 3 }}>
//                 {error}
//               </Alert>
//             )}

//             {appealMessage.text && (
//               <Alert 
//                 severity={appealMessage.severity}
//                 iconMapping={{
//                   success: <SuccessIcon fontSize="inherit" />,
//                   error: <ErrorIcon fontSize="inherit" />,
//                   info: <CircularProgress size={20} />
//                 }}
//                 sx={{ mb: 3 }}
//               >
//                 {appealMessage.text}
//               </Alert>
//             )}
//           </Paper>

//           {loading ? (
//             <Box display="flex" justifyContent="center" my={8}>
//               <CircularProgress size={60} thickness={4} />
//             </Box>
//           ) : judgments.length === 0 ? (
//             <Paper sx={{ p: 4, textAlign: 'center' }}>
//               <DescriptionIcon color="disabled" sx={{ fontSize: 60, mb: 2 }} />
//               <Typography variant="h6" gutterBottom>
//                 No Judgments Found
//               </Typography>
//               <Typography color="text.secondary">
//                 You don't have any case judgments yet. Please check back later.
//               </Typography>
//             </Paper>
//           ) : (
//             <Grid container spacing={3}>
//               {judgments.map((judgment) => (
//                 <Grid item xs={12} key={judgment.id}>
//                   <JudgmentCard>
//                     <CardContent>
//                       <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                         <Box display="flex" alignItems="center">
//                           <StatusBadge
//                             overlap="circular"
//                             anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//                             variant="dot"
//                             status={judgment.decision}
//                           >
//                             <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
//                               {judgment.caseId?.toString().slice(-2)}
//                             </Avatar>
//                           </StatusBadge>
//                           <Box ml={2}>
//                             <Typography variant="h6" fontWeight={600}>
//                               Case #{judgment.caseId}
//                             </Typography>
//                             <Typography variant="body2" color="text.secondary">
//                               Judgment ID: {judgment.id}
//                             </Typography>
//                           </Box>
//                         </Box>
//                         <Chip
//                           label={judgment.decision?.replace('_', ' ') || 'PENDING'}
//                           icon={getStatusIcon(judgment.decision)}
//                           sx={{
//                             fontWeight: 600,
//                             backgroundColor: 
//                               judgment.decision === 'GUILTY' ? 'error.light' :
//                               judgment.decision === 'NOT_GUILTY' ? 'success.light' :
//                               'warning.light',
//                             color: 
//                               judgment.decision === 'GUILTY' ? 'error.contrastText' :
//                               judgment.decision === 'NOT_GUILTY' ? 'success.contrastText' :
//                               'warning.contrastText'
//                           }}
//                         />
//                       </Box>

//                       <Divider sx={{ my: 2 }} />

//                       <Grid container spacing={2} mb={3}>
//                         <Grid item xs={12} md={6}>
//                           <Box display="flex" alignItems="center">
//                             <CalendarIcon color="action" sx={{ mr: 1 }} />
//                             <Typography variant="body2">
//                               <strong>Judgment Date:</strong> {judgment.judgmentDate ? 
//                                 new Date(judgment.judgmentDate).toLocaleDateString('en-US', {
//                                   year: 'numeric',
//                                   month: 'long',
//                                   day: 'numeric',
//                                   hour: '2-digit',
//                                   minute: '2-digit'
//                                 }) : 'Not available'}
//                             </Typography>
//                           </Box>
//                         </Grid>
//                         <Grid item xs={12} md={6}>
//                           <Box display="flex" alignItems="center">
//                             <FingerprintIcon color="action" sx={{ mr: 1 }} />
//                             <Typography variant="body2">
//                               <strong>Case Reference:</strong> {judgment.caseReference || 'N/A'}
//                             </Typography>
//                           </Box>
//                         </Grid>
//                       </Grid>

//                       <Box component="form" onSubmit={(e) => handleAppealSubmit(e, judgment.id)}>
//                         <TextField
//                           fullWidth
//                           multiline
//                           rows={4}
//                           variant="outlined"
//                           label="Appeal Submission"
//                           placeholder="Provide detailed reasons for your appeal (minimum 20 characters)"
//                           value={appealReasons[judgment.id] || ''}
//                           onChange={(e) => handleInputChange(e, judgment.id)}
//                           InputProps={{
//                             startAdornment: (
//                               <Tooltip title="Appeal Details">
//                                 <SendIcon color="action" sx={{ mr: 1 }} />
//                               </Tooltip>
//                             )
//                           }}
//                           sx={{ mb: 2 }}
//                         />
//                         <Box display="flex" justifyContent="flex-end">
//                           <AppealButton
//                             type="submit"
//                             variant="contained"
//                             startIcon={<SendIcon />}
//                             disabled={!appealReasons[judgment.id] || appealReasons[judgment.id].length < 20}
//                           >
//                             Submit Appeal
//                           </AppealButton>
//                         </Box>
//                       </Box>
//                     </CardContent>
//                   </JudgmentCard>
//                 </Grid>
//               ))}
//             </Grid>
//           )}
//         </Container>
//       </LocalizationProvider>
//     </ThemeProvider>
//   );
// };

// export default Judgment;