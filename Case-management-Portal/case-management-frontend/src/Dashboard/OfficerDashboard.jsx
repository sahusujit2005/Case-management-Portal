

// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { ShieldCheckIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

// export const OfficerDashboard = () => {
//   const [orders, setOrders] = useState([]);
//   const [expandedOrderId, setExpandedOrderId] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const userId = localStorage.getItem("userId");

//     if (!token || !userId) {
//       console.error("User not logged in");
//       return;
//     }

//     axios.get(`/api/arrest-orders/officer/orders?userId=${userId}`, {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//     .then(res => setOrders(res.data))
//     .catch(err => console.error('Error fetching orders:', err));
//   }, []);

//   const toggleExpand = (orderId) => {
//     setExpandedOrderId(prev => (prev === orderId ? null : orderId));
//   };

//   const getStatusBadge = (status) => {
//     const base = "px-2 py-1 text-xs rounded-full font-semibold";
//     switch (status.toLowerCase()) {
//       case "active": return <span className={`${base} bg-green-100 text-green-700`}>Active</span>;
//       case "executed": return <span className={`${base} bg-blue-100 text-blue-700`}>Executed</span>;
//       case "cancelled": return <span className={`${base} bg-red-100 text-red-700`}>Cancelled</span>;
//       default: return <span className={`${base} bg-gray-100 text-gray-700`}>{status}</span>;
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
//         <ShieldCheckIcon className="w-8 h-8 text-blue-600" />
//         Officer Dashboard
//       </h2>

//       {orders.length === 0 ? (
//         <p className="text-gray-600">No arrest orders assigned to your thana.</p>
//       ) : (
//         <div className="space-y-4">
//           {orders.map(order => (
//             <div key={order.id} className="border border-gray-200 rounded-md shadow-sm bg-white">
//               <div
//                 className="cursor-pointer px-5 py-4 bg-gray-50 hover:bg-gray-100 flex justify-between items-center rounded-t-md"
//                 onClick={() => toggleExpand(order.id)}
//               >
//                 <div>
//                   <p className="font-semibold text-gray-800">
//                     Arrest Order #{order.id} – Case #{order.caseDetails.id}
//                   </p>
//                   <p className="text-sm text-gray-500">
//                     Issued by {order.judgeName} on {new Date(order.issuedAt).toLocaleDateString()}
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   {getStatusBadge(order.status)}
//                   {expandedOrderId === order.id ? (
//                     <ChevronUpIcon className="w-5 h-5 text-gray-600" />
//                   ) : (
//                     <ChevronDownIcon className="w-5 h-5 text-gray-600" />
//                   )}
//                 </div>
//               </div>

//               {expandedOrderId === order.id && (
//                 <div className="px-6 py-5 bg-white border-t border-gray-200 text-sm">
//                   <div className="mb-4">
//                     <p><strong>Reason:</strong> {order.reason}</p>
//                   </div>

//                   <hr className="my-3" />

//                   <h3 className="text-md font-semibold mb-2">📂 Case Details</h3>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                     <p><strong>Title:</strong> {order.caseDetails.title}</p>
//                     <p><strong>Type:</strong> {order.caseDetails.caseType}</p>
//                     <p><strong>Status:</strong> {order.caseDetails.status}</p>
//                     <p><strong>Filed Date:</strong> {order.caseDetails.filedDate}</p>
//                     <p><strong>Incident Date:</strong> {order.caseDetails.incidentDate}</p>
//                     <p><strong>Location:</strong> {order.caseDetails.locationSummary}</p>
//                     <p><strong>Assigned Court:</strong> {order.caseDetails.assignedCourtName}</p>
//                     <p><strong>Judgment:</strong> {order.caseDetails.judgmentSummary}</p>
//                     <p><strong>Filed By:</strong> {order.caseDetails.filedByUsername} ({order.caseDetails.filedByEmail})</p>
//                   </div>

//                   <hr className="my-3" />

//                   <h4 className="text-md font-semibold mb-2">👤 Victim Information</h4>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                     <p><strong>Name:</strong> {order.caseDetails.victimName}</p>
//                     <p><strong>Address:</strong> {order.caseDetails.victimAddress}</p>
//                     <p><strong>Phone:</strong> {order.caseDetails.victimPhone}</p>
//                     <p><strong>Email:</strong> {order.caseDetails.victimEmail}</p>
//                   </div>

//                   <h4 className="text-md font-semibold mb-2">🧍 Accused Information</h4>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <p><strong>Name:</strong> {order.caseDetails.accusedName}</p>
//                     <p><strong>Address:</strong> {order.caseDetails.accusedAddress}</p>
//                     <p><strong>Phone:</strong> {order.caseDetails.accusedPhone}</p>
//                     <p><strong>Email:</strong> {order.caseDetails.accusedEmail}</p>
//                   </div>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };



// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import {
//   ShieldCheckIcon,
//   DocumentTextIcon,
//   UserIcon,
//   ScaleIcon,
//   CalendarIcon,
//   PhoneIcon,
//   EnvelopeIcon as MailIcon,
//   ChevronDownIcon,
//   ChevronUpIcon,
//   MapPinIcon as LocationMarkerIcon
// } from '@heroicons/react/24/outline';

// export const OfficerDashboard = () => {
//   const [cases, setCases] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [expandedCaseId, setExpandedCaseId] = useState(null);

//   useEffect(() => {
//     const fetchOfficerCases = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) {
//           throw new Error('Authentication token not found');
//         }

//         const response = await axios.get('http://localhost:8080/api/cases/officer/thana-cases', {
//           headers: { Authorization: `Bearer ${token}` }
//         });

//         setCases(response.data);
//       } catch (err) {
//         setError(err.response?.data?.message || 'Failed to fetch cases. Please try again.');
//         console.error('Error fetching officer cases:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOfficerCases();
//   }, []);

//   const toggleExpandCase = (caseId) => {
//     setExpandedCaseId(prevId => prevId === caseId ? null : caseId);
//   };

//   const getStatusBadge = (status) => {
//     const baseClasses = "px-2 py-1 text-xs rounded-full font-semibold";
//     switch (status) {
//       case 'OPEN':
//         return <span className={`${baseClasses} bg-blue-100 text-blue-800`}>Open</span>;
//       case 'IN_PROGRESS':
//         return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>In Progress</span>;
//       case 'RESOLVED':
//         return <span className={`${baseClasses} bg-green-100 text-green-800`}>Resolved</span>;
//       case 'CLOSED':
//         return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>Closed</span>;
//       default:
//         return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{status}</span>;
//     }
//   };

//   const getInvestigationBadge = (status) => {
//     const baseClasses = "px-2 py-1 text-xs rounded-full font-semibold";
//     switch (status) {
//       case 'PENDING':
//         return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>Pending</span>;
//       case 'UNDER_INVESTIGATION':
//         return <span className={`${baseClasses} bg-purple-100 text-purple-800`}>Under Investigation</span>;
//       case 'INVESTIGATION_COMPLETE':
//         return <span className={`${baseClasses} bg-green-100 text-green-800`}>Investigation Complete</span>;
//       case 'SENT_TO_COURT':
//         return <span className={`${baseClasses} bg-blue-100 text-blue-800`}>Sent to Court</span>;
//       default:
//         return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{status}</span>;
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="bg-red-50 border-l-4 border-red-400 p-4">
//         <div className="flex">
//           <div className="flex-shrink-0">
//             <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//             </svg>
//           </div>
//           <div className="ml-3">
//             <p className="text-sm text-red-700">{error}</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex items-center mb-8">
//           <ShieldCheckIcon className="h-10 w-10 text-blue-600 mr-3" />
//           <h1 className="text-3xl font-bold text-gray-900">Officer Dashboard</h1>
//         </div>

//         {cases.length === 0 ? (
//           <div className="bg-white rounded-lg shadow p-6 text-center">
//             <p className="text-gray-600">No cases assigned to your Thana currently.</p>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {cases.map((caseItem) => (
//               <div key={caseItem.id} className="bg-white shadow overflow-hidden rounded-lg border border-gray-200">
//                 <div 
//                   className="px-6 py-4 flex justify-between items-center cursor-pointer hover:bg-gray-50"
//                   onClick={() => toggleExpandCase(caseItem.id)}
//                 >
//                   <div>
//                     <h3 className="text-lg font-medium text-gray-900 flex items-center">
//                       <DocumentTextIcon className="h-5 w-5 text-blue-500 mr-2" />
//                       {caseItem.title}
//                     </h3>
//                     <div className="mt-1 flex flex-wrap gap-2">
//                       {getStatusBadge(caseItem.status)}
//                       {getInvestigationBadge(caseItem.investigationStatus)}
//                       <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
//                         {caseItem.caseType}
//                       </span>
//                     </div>
//                   </div>
//                   <div className="ml-4 flex-shrink-0">
//                     {expandedCaseId === caseItem.id ? (
//                       <ChevronUpIcon className="h-5 w-5 text-gray-400" />
//                     ) : (
//                       <ChevronDownIcon className="h-5 w-5 text-gray-400" />
//                     )}
//                   </div>
//                 </div>

//                 {expandedCaseId === caseItem.id && (
//                   <div className="border-t border-gray-200 px-6 py-4">
//                     <div className="grid md:grid-cols-2 gap-6">
//                       <div>
//                         <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
//                           <ScaleIcon className="h-4 w-4 mr-1" />
//                           Case Details
//                         </h4>
//                         <div className="space-y-2 text-sm">
//                           <p className="flex items-start">
//                             <span className="w-32 text-gray-600">Description:</span>
//                             <span className="flex-1">{caseItem.description || 'Not provided'}</span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Filed Date:</span>
//                             <span className="flex-1">{caseItem.filedDate}</span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Incident Date:</span>
//                             <span className="flex-1">{caseItem.incidentDate}</span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Location:</span>
//                             <span className="flex-1 flex items-center">
//                               <LocationMarkerIcon className="h-4 w-4 mr-1 text-red-500" />
//                               {caseItem.locationSummary}
//                             </span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Assigned Court:</span>
//                             <span className="flex-1">{caseItem.assignedCourtName || 'Not assigned'}</span>
//                           </p>
//                         </div>
//                       </div>

//                       <div>
//                         <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
//                           <UserIcon className="h-4 w-4 mr-1" />
//                           Victim Information
//                         </h4>
//                         <div className="space-y-2 text-sm">
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Name:</span>
//                             <span className="flex-1">{caseItem.victimName || 'Not provided'}</span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Address:</span>
//                             <span className="flex-1">{caseItem.victimAddress || 'Not provided'}</span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Phone:</span>
//                             <span className="flex-1 flex items-center">
//                               <PhoneIcon className="h-4 w-4 mr-1 text-green-500" />
//                               {caseItem.victimPhone || 'Not provided'}
//                             </span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Email:</span>
//                             <span className="flex-1 flex items-center">
//                               <MailIcon className="h-4 w-4 mr-1 text-blue-500" />
//                               {caseItem.victimEmail || 'Not provided'}
//                             </span>
//                           </p>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="mt-6">
//                       <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
//                         <UserIcon className="h-4 w-4 mr-1 text-red-500" />
//                         Accused Information
//                       </h4>
//                       <div className="grid md:grid-cols-2 gap-6">
//                         <div className="space-y-2 text-sm">
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Name:</span>
//                             <span className="flex-1">{caseItem.accusedName || 'Not provided'}</span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Details:</span>
//                             <span className="flex-1">{caseItem.accusedDetails || 'Not provided'}</span>
//                           </p>
//                         </div>
//                         <div className="space-y-2 text-sm">
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Address:</span>
//                             <span className="flex-1">{caseItem.accusedAddress || 'Not provided'}</span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Phone:</span>
//                             <span className="flex-1 flex items-center">
//                               <PhoneIcon className="h-4 w-4 mr-1 text-green-500" />
//                               {caseItem.accusedPhone || 'Not provided'}
//                             </span>
//                           </p>
//                           <p className="flex items-center">
//                             <span className="w-32 text-gray-600">Email:</span>
//                             <span className="flex-1 flex items-center">
//                               <MailIcon className="h-4 w-4 mr-1 text-blue-500" />
//                               {caseItem.accusedEmail || 'Not provided'}
//                             </span>
//                           </p>
//                         </div>
//                       </div>
//                     </div>

//                     {caseItem.judgmentSummary && (
//                       <div className="mt-6">
//                         <h4 className="text-sm font-medium text-gray-500 mb-2">Judgment Summary</h4>
//                         <p className="text-sm bg-yellow-50 p-3 rounded">{caseItem.judgmentSummary}</p>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  ShieldCheckIcon,
  DocumentTextIcon,
  UserIcon,
  ScaleIcon,
  CalendarIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  PaperClipIcon,
  PhotoIcon,
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
  DocumentCheckIcon,
  PlusIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

export const OfficerDashboard = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedCaseId, setExpandedCaseId] = useState(null);
  const [documentPreviews, setDocumentPreviews] = useState({});
  const [documentErrors, setDocumentErrors] = useState({});
  const [investigations, setInvestigations] = useState([]);
  const [activeTab, setActiveTab] = useState('cases');
  const [showInvestigationForm, setShowInvestigationForm] = useState(false);
  const [newInvestigation, setNewInvestigation] = useState({
    caseId: '',
    investigatorName: '',
    officerNote: '',
    suspectStatement: '',
    ipcSections: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Helper to safely convert to array
  const toArray = (data) => {
    if (Array.isArray(data)) return data;
    if (data && typeof data === 'object') return Object.values(data);
    return [];
  };

  // Validate investigation form
  const validateForm = () => {
    const errors = {};
    if (!newInvestigation.caseId) errors.caseId = 'Case ID is required';
    if (!newInvestigation.investigatorName) errors.investigatorName = 'Investigator name is required';
    if (!newInvestigation.officerNote) errors.officerNote = 'Officer notes are required';
    if (!newInvestigation.ipcSections) errors.ipcSections = 'IPC sections are required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Fetch data based on active tab
  useEffect(() => {
    const fetchOfficerData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('Authentication required');

        setLoading(true);
        setError(null);

        if (activeTab === 'cases') {
          const casesResponse = await axios.get('http://localhost:8080/api/cases/officer/thana-cases', {
            headers: { Authorization: `Bearer ${token}` }
          });

          const casesWithData = await Promise.all(
            casesResponse.data.map(async (caseItem) => {
              try {
                const [docsResponse, investigationsResponse] = await Promise.all([
                  axios.get(`http://localhost:8080/api/documents/case/${caseItem.id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                  }).catch(() => ({ data: [] })),
                  axios.get(`http://localhost:8080/api/investigations/case/${caseItem.id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                  }).catch(() => ({ data: [] }))
                ]);

                return {
                  ...caseItem,
                  documents: toArray(docsResponse.data),
                  investigations: toArray(investigationsResponse.data)
                };
              } catch (err) {
                console.error(`Error fetching case ${caseItem.id} details:`, err);
                return {
                  ...caseItem,
                  documents: [],
                  investigations: []
                };
              }
            })
          );
          setCases(casesWithData);
        } else {
          const investigationsResponse = await axios.get('http://localhost:8080/api/investigations', {
            headers: { Authorization: `Bearer ${token}` }
          }).catch(() => ({ data: [] }));
          setInvestigations(toArray(investigationsResponse.data));
        }
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to fetch data');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOfficerData();
  }, [activeTab]);

  const toggleExpandCase = (caseId) => {
    setExpandedCaseId(prevId => prevId === caseId ? null : caseId);
  };

  const handleDocumentPreview = async (documentId, fileType) => {
    if (documentPreviews[documentId]) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Authentication required');

      setDocumentErrors(prev => ({ ...prev, [documentId]: null }));

      const response = await axios.get(
        `http://localhost:8080/api/documents/${documentId}/download`,
        { 
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob',
          timeout: 10000
        }
      );

      const blob = new Blob([response.data]);
      const url = URL.createObjectURL(blob);

      setDocumentPreviews(prev => ({
        ...prev,
        [documentId]: { url, type: fileType.startsWith('image/') ? 'image' : 'file' }
      }));
    } catch (error) {
      console.error('Document error:', error);
      setDocumentErrors(prev => ({
        ...prev,
        [documentId]: error.message || 'Failed to load document'
      }));
    }
  };

  const submitChargesheet = async (investigationId) => {
    if (!window.confirm('Are you sure you want to submit this chargesheet?')) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Authentication required');

      await axios.post(
        `http://localhost:8080/api/investigations/${investigationId}/submit-chargesheet`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update investigations state
      setInvestigations(prev => 
        toArray(prev).map(inv => 
          inv.id === investigationId 
            ? { ...inv, chargesheetSubmitted: true, chargesheetDate: new Date().toISOString() }
            : inv
        )
      );

      // Update cases state
      setCases(prev => 
        prev.map(c => ({
          ...c,
          investigations: toArray(c.investigations).map(i => 
            i.id === investigationId 
              ? { ...i, chargesheetSubmitted: true, chargesheetDate: new Date().toISOString() }
              : i
          )
        }))
      );

      alert('Chargesheet submitted successfully!');
    } catch (error) {
      console.error('Chargesheet error:', error);
      alert(`Failed to submit: ${error.response?.data?.message || error.message}`);
    }
  };

  const createInvestigation = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Authentication required');

      const response = await axios.post(
        `http://localhost:8080/api/investigations/${newInvestigation.caseId}`,
        {
          investigatorName: newInvestigation.investigatorName,
          officerNote: newInvestigation.officerNote,
          suspectStatement: newInvestigation.suspectStatement,
          ipcSections: newInvestigation.ipcSections
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update states
      setInvestigations(prev => [response.data, ...toArray(prev)]);
      setCases(prev => 
        prev.map(c => 
          c.id === parseInt(newInvestigation.caseId)
            ? { ...c, investigations: [...toArray(c.investigations), response.data] }
            : c
        )
      );

      // Reset form
      setShowInvestigationForm(false);
      setNewInvestigation({
        caseId: '',
        investigatorName: '',
        officerNote: '',
        suspectStatement: '',
        ipcSections: ''
      });
      setFormErrors({});

      alert('Investigation created successfully!');
    } catch (error) {
      console.error('Investigation error:', error);
      alert(`Failed to create: ${error.response?.data?.message || error.message}`);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    } catch (e) {
      console.error('Date error:', e);
      return 'Invalid date';
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes || isNaN(bytes)) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64 space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <p className="text-gray-600">Loading dashboard data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-400 p-4 max-w-7xl mx-auto my-6">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error loading dashboard</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-2 inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-red-600 hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <ShieldCheckIcon className="h-10 w-10 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Police Dashboard</h1>
          </div>
          
          <div className="flex space-x-4">
            <div className="flex border rounded-lg overflow-hidden">
              <button
                className={`px-4 py-2 text-sm font-medium ${activeTab === 'cases' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setActiveTab('cases')}
              >
                My Cases
              </button>
              <button
                className={`px-4 py-2 text-sm font-medium ${activeTab === 'investigations' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setActiveTab('investigations')}
              >
                Investigations
              </button>
            </div>
            {activeTab === 'investigations' && (
              <button
                onClick={() => setShowInvestigationForm(true)}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <PlusIcon className="h-4 w-4 mr-1" />
                New Investigation
              </button>
            )}
          </div>
        </div>

        {showInvestigationForm && (
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Create New Investigation</h2>
            <form onSubmit={createInvestigation}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Case ID {formErrors.caseId && <span className="text-red-500 text-xs">* {formErrors.caseId}</span>}
                  </label>
                  <input
                    type="text"
                    value={newInvestigation.caseId}
                    onChange={(e) => setNewInvestigation({...newInvestigation, caseId: e.target.value})}
                    className={`w-full px-3 py-2 border ${formErrors.caseId ? 'border-red-300' : 'border-gray-300'} rounded-md`}
                    placeholder="Enter Case ID"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Investigator Name {formErrors.investigatorName && <span className="text-red-500 text-xs">* {formErrors.investigatorName}</span>}
                  </label>
                  <input
                    type="text"
                    value={newInvestigation.investigatorName}
                    onChange={(e) => setNewInvestigation({...newInvestigation, investigatorName: e.target.value})}
                    className={`w-full px-3 py-2 border ${formErrors.investigatorName ? 'border-red-300' : 'border-gray-300'} rounded-md`}
                    placeholder="Enter Investigator Name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    IPC Sections {formErrors.ipcSections && <span className="text-red-500 text-xs">* {formErrors.ipcSections}</span>}
                  </label>
                  <input
                    type="text"
                    value={newInvestigation.ipcSections}
                    onChange={(e) => setNewInvestigation({...newInvestigation, ipcSections: e.target.value})}
                    className={`w-full px-3 py-2 border ${formErrors.ipcSections ? 'border-red-300' : 'border-gray-300'} rounded-md`}
                    placeholder="Enter IPC Sections"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Officer Notes {formErrors.officerNote && <span className="text-red-500 text-xs">* {formErrors.officerNote}</span>}
                  </label>
                  <textarea
                    value={newInvestigation.officerNote}
                    onChange={(e) => setNewInvestigation({...newInvestigation, officerNote: e.target.value})}
                    className={`w-full px-3 py-2 border ${formErrors.officerNote ? 'border-red-300' : 'border-gray-300'} rounded-md`}
                    rows={3}
                    placeholder="Enter investigation notes"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Suspect Statement</label>
                  <textarea
                    value={newInvestigation.suspectStatement}
                    onChange={(e) => setNewInvestigation({...newInvestigation, suspectStatement: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    rows={3}
                    placeholder="Enter suspect statement (if available)"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowInvestigationForm(false);
                    setFormErrors({});
                  }}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Create Investigation
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'cases' ? (
          cases.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <DocumentTextIcon className="h-12 w-12 mx-auto text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">No cases assigned</h3>
              <p className="mt-1 text-gray-600">There are currently no cases assigned to your Thana.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cases.map((caseItem) => (
                <div key={caseItem.id} className="bg-white shadow overflow-hidden rounded-lg border border-gray-200">
                  <div 
                    className="px-6 py-4 flex justify-between items-center cursor-pointer hover:bg-gray-50"
                    onClick={() => toggleExpandCase(caseItem.id)}
                  >
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 flex items-center">
                        <DocumentTextIcon className="h-5 w-5 text-blue-500 mr-2" />
                        {caseItem.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap gap-2">
                        <span className={`px-2 py-1 text-xs rounded-full font-semibold ${
                          caseItem.status === 'OPEN' ? 'bg-blue-100 text-blue-800' :
                          caseItem.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' :
                          caseItem.status === 'RESOLVED' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {caseItem.status.replace('_', ' ')}
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full font-semibold ${
                          caseItem.investigationStatus === 'PENDING' ? 'bg-gray-100 text-gray-800' :
                          caseItem.investigationStatus === 'UNDER_INVESTIGATION' ? 'bg-purple-100 text-purple-800' :
                          caseItem.investigationStatus === 'INVESTIGATION_COMPLETE' ? 'bg-green-100 text-green-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {caseItem.investigationStatus.replace('_', ' ')}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                          {caseItem.caseType}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      {expandedCaseId === caseItem.id ? (
                        <ChevronUpIcon className="h-5 w-5 text-gray-400" />
                      ) : (
                        <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                  </div>

                  {expandedCaseId === caseItem.id && (
                    <div className="border-t border-gray-200 px-6 py-4">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                            <ScaleIcon className="h-4 w-4 mr-1" />
                            Case Details
                          </h4>
                          <div className="space-y-2 text-sm">
                            <p className="flex items-start">
                              <span className="w-32 text-gray-600">Description:</span>
                              <span className="flex-1">{caseItem.description || 'Not provided'}</span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Filed Date:</span>
                              <span className="flex-1">{formatDate(caseItem.filedDate)}</span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Incident Date:</span>
                              <span className="flex-1">{formatDate(caseItem.incidentDate)}</span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Location:</span>
                              <span className="flex-1 flex items-center">
                                <MapPinIcon className="h-4 w-4 mr-1 text-red-500" />
                                {caseItem.locationSummary}
                              </span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Assigned Court:</span>
                              <span className="flex-1">{caseItem.assignedCourtName || 'Not assigned'}</span>
                            </p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                            <UserIcon className="h-4 w-4 mr-1" />
                            Victim Information
                          </h4>
                          <div className="space-y-2 text-sm">
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Name:</span>
                              <span className="flex-1">{caseItem.victimName || 'Not provided'}</span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Address:</span>
                              <span className="flex-1">{caseItem.victimAddress || 'Not provided'}</span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Phone:</span>
                              <span className="flex-1 flex items-center">
                                <PhoneIcon className="h-4 w-4 mr-1 text-green-500" />
                                {caseItem.victimPhone || 'Not provided'}
                              </span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Email:</span>
                              <span className="flex-1 flex items-center">
                                <EnvelopeIcon className="h-4 w-4 mr-1 text-blue-500" />
                                {caseItem.victimEmail || 'Not provided'}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                          <UserIcon className="h-4 w-4 mr-1 text-red-500" />
                          Accused Information
                        </h4>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2 text-sm">
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Name:</span>
                              <span className="flex-1">{caseItem.accusedName || 'Not provided'}</span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Details:</span>
                              <span className="flex-1">{caseItem.accusedDetails || 'Not provided'}</span>
                            </p>
                          </div>
                          <div className="space-y-2 text-sm">
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Address:</span>
                              <span className="flex-1">{caseItem.accusedAddress || 'Not provided'}</span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Phone:</span>
                              <span className="flex-1 flex items-center">
                                <PhoneIcon className="h-4 w-4 mr-1 text-green-500" />
                                {caseItem.accusedPhone || 'Not provided'}
                              </span>
                            </p>
                            <p className="flex items-center">
                              <span className="w-32 text-gray-600">Email:</span>
                              <span className="flex-1 flex items-center">
                                <EnvelopeIcon className="h-4 w-4 mr-1 text-blue-500" />
                                {caseItem.accusedEmail || 'Not provided'}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      {caseItem.judgmentSummary && (
                        <div className="mt-6">
                          <h4 className="text-sm font-medium text-gray-500 mb-2">Judgment Summary</h4>
                          <p className="text-sm bg-yellow-50 p-3 rounded">{caseItem.judgmentSummary}</p>
                        </div>
                      )}

                      <div className="mt-6">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-sm font-medium text-gray-500 flex items-center">
                            <MagnifyingGlassIcon className="h-4 w-4 mr-1" />
                            Investigation Details
                          </h4>
                          <button
                            onClick={() => {
                              setNewInvestigation({
                                caseId: caseItem.id.toString(),
                                investigatorName: '',
                                officerNote: '',
                                suspectStatement: '',
                                ipcSections: ''
                              });
                              setShowInvestigationForm(true);
                            }}
                            className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none"
                          >
                            <PlusIcon className="h-3 w-3 mr-1" />
                            Add Investigation
                          </button>
                        </div>

                        {toArray(caseItem.investigations).length > 0 ? (
                          <div className="space-y-4">
                            {toArray(caseItem.investigations).map((investigation) => (
                              <div key={investigation.id} className="border rounded-lg p-4">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <h5 className="font-medium text-gray-700">Investigation #{investigation.id}</h5>
                                    {investigation.investigatorName && (
                                      <p className="text-sm text-gray-600">Investigator: {investigation.investigatorName}</p>
                                    )}
                                    <p className="text-sm text-gray-500 mt-1">
                                      {investigation.chargesheetSubmitted 
                                        ? `Chargesheet submitted on ${formatDate(investigation.chargesheetDate)}`
                                        : 'Chargesheet pending'}
                                    </p>
                                  </div>
                                  {!investigation.chargesheetSubmitted && (
                                    <button
                                      onClick={() => submitChargesheet(investigation.id)}
                                      className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                                    >
                                      <DocumentCheckIcon className="h-3 w-3 mr-1" />
                                      Submit Chargesheet
                                    </button>
                                  )}
                                </div>
                                <div className="mt-3 grid md:grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <p className="text-gray-600">Officer Notes:</p>
                                    <p className="mt-1">{investigation.officerNote || 'Not provided'}</p>
                                  </div>
                                  <div>
                                    <p className="text-gray-600">Suspect Statement:</p>
                                    <p className="mt-1">{investigation.suspectStatement || 'Not provided'}</p>
                                  </div>
                                  <div>
                                    <p className="text-gray-600">IPC Sections:</p>
                                    <p className="mt-1">{investigation.ipcSections || 'Not provided'}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">No investigations yet for this case.</p>
                        )}
                      </div>

                      {toArray(caseItem.documents).length > 0 && (
                        <div className="mt-6">
                          <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                            <PaperClipIcon className="h-4 w-4 mr-1" />
                            Case Documents
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {toArray(caseItem.documents).map((doc) => (
                              <div key={doc.id} className="border rounded-lg p-3 hover:bg-gray-50 transition-colors">
                                <div className="flex items-start">
                                  {doc.fileType?.startsWith('image/') ? (
                                    <PhotoIcon className="h-10 w-10 text-blue-500 mr-3" />
                                  ) : (
                                    <DocumentTextIcon className="h-10 w-10 text-gray-500 mr-3" />
                                  )}
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">{doc.fileName}</p>
                                    <p className="text-xs text-gray-500">
                                      {formatFileSize(doc.fileSize)} • {doc.fileType?.split('/')[1]?.toUpperCase() || 'FILE'}
                                    </p>
                                    <div className="mt-2 flex space-x-2">
                                      <a
                                        href={documentPreviews[doc.id]?.url || '#'}
                                        download={doc.fileName}
                                        className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800"
                                        onClick={(e) => {
                                          if (!documentPreviews[doc.id]) {
                                            e.preventDefault();
                                            handleDocumentPreview(doc.id, doc.fileType);
                                          }
                                        }}
                                      >
                                        <ArrowDownTrayIcon className="h-3 w-3 mr-1" />
                                        Download
                                      </a>
                                    </div>
                                    {documentErrors[doc.id] && (
                                      <p className="mt-1 text-xs text-red-500 flex items-center">
                                        <ExclamationTriangleIcon className="h-3 w-3 mr-1" />
                                        {documentErrors[doc.id]}
                                      </p>
                                    )}
                                  </div>
                                </div>
                                
                                {documentPreviews[doc.id]?.type === 'image' && (
                                  <div className="mt-3">
                                    <img
                                      src={documentPreviews[doc.id].url}
                                      alt={doc.fileName}
                                      className="w-full h-auto rounded border border-gray-200"
                                      onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWVlZWVlIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmb250LXNpemU9IjEwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBhbGlnbm1lbnQtYmFzZWxpbmU9Im1pZGRsZSIgZmlsbD0iIzY2NiI+SW1hZ2UgTm90IEF2YWlsYWJsZTwvdGV4dD48L3N2Zz4=';
                                      }}
                                    />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="bg-white shadow overflow-hidden rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">All Investigations</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowInvestigationForm(true)}
                  className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none"
                >
                  <PlusIcon className="h-3 w-3 mr-1" />
                  New Investigation
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {toArray(investigations).length > 0 ? (
                toArray(investigations).map((investigation) => (
                  <div key={investigation.id} className="px-6 py-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900">
                          Case: {investigation.relatedCase?.title || 'N/A'} (ID: {investigation.relatedCase?.id || 'N/A'})
                        </h4>
                        {investigation.investigatorName && (
                          <p className="text-sm text-gray-600">Investigator: {investigation.investigatorName}</p>
                        )}
                        <p className="text-sm text-gray-500 mt-1">
                          {investigation.chargesheetSubmitted 
                            ? `Chargesheet submitted on ${formatDate(investigation.chargesheetDate)}`
                            : 'Chargesheet pending'}
                        </p>
                      </div>
                      {!investigation.chargesheetSubmitted && (
                        <button
                          onClick={() => submitChargesheet(investigation.id)}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                        >
                          <DocumentCheckIcon className="h-3 w-3 mr-1" />
                          Submit Chargesheet
                        </button>
                      )}
                    </div>
                    <div className="mt-3 grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Officer Notes:</p>
                        <p className="mt-1">{investigation.officerNote || 'Not provided'}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Suspect Statement:</p>
                        <p className="mt-1">{investigation.suspectStatement || 'Not provided'}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">IPC Sections:</p>
                        <p className="mt-1">{investigation.ipcSections || 'Not provided'}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-6 py-8 text-center">
                  <MagnifyingGlassIcon className="h-12 w-12 mx-auto text-gray-400" />
                  <h3 className="mt-2 text-lg font-medium text-gray-900">No investigations found</h3>
                  <p className="mt-1 text-gray-600">Get started by creating a new investigation.</p>
                  <div className="mt-4">
                    <button
                      onClick={() => setShowInvestigationForm(true)}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                    >
                      <PlusIcon className="h-4 w-4 mr-2" />
                      New Investigation
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};