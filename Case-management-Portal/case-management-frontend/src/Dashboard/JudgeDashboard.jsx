

// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import {
//   DocumentTextIcon,
//   CalendarIcon,
//   UserCircleIcon,
//   MapPinIcon,
//   FolderIcon,
//   CheckCircleIcon,
//   XCircleIcon,
//   ClockIcon,
//   ExclamationTriangleIcon,
//   ChevronDownIcon,
//   ScaleIcon,
//   EnvelopeIcon,
//   PhoneIcon,
//   HomeIcon,
//   IdentificationIcon,
//   BriefcaseIcon,
// } from '@heroicons/react/24/outline';
// import { motion, AnimatePresence } from 'framer-motion';
// import IssueArrestOrder from './components/IssueArrestOrder';

// const statusStyles = {
//   OPEN: {
//     bg: 'bg-yellow-50',
//     text: 'text-yellow-700',
//     border: 'border-yellow-200',
//     icon: <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />,
//   },
//   IN_PROGRESS: {
//     bg: 'bg-blue-50',
//     text: 'text-blue-700',
//     border: 'border-blue-200',
//     icon: <ClockIcon className="h-5 w-5 text-blue-500" />,
//   },
//   RESOLVED: {
//     bg: 'bg-green-50',
//     text: 'text-green-700',
//     border: 'border-green-200',
//     icon: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
//   },
//   CLOSED: {
//     bg: 'bg-gray-100',
//     text: 'text-gray-700',
//     border: 'border-gray-200',
//     icon: <XCircleIcon className="h-5 w-5 text-gray-500" />,
//   },
//   ON_HOLD: {
//     bg: 'bg-orange-50',
//     text: 'text-orange-700',
//     border: 'border-orange-200',
//     icon: <ClockIcon className="h-5 w-5 text-orange-500" />,
//   },
//   WITHDRAWN: {
//     bg: 'bg-red-50',
//     text: 'text-red-700',
//     border: 'border-red-200',
//     icon: <XCircleIcon className="h-5 w-5 text-red-500" />,
//   },
//   DEFAULT: {
//     bg: 'bg-gray-50',
//     text: 'text-gray-700',
//     border: 'border-gray-200',
//     icon: <ExclamationTriangleIcon className="h-5 w-5 text-gray-500" />,
//   }
// };

// const CaseCardSkeleton = () => (
//   <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
//     <div className="p-6 space-y-6">
//       <div className="flex justify-between items-start">
//         <div className="space-y-2">
//           <div className="h-6 bg-gray-200 rounded w-3/4" />
//           <div className="h-4 bg-gray-100 rounded w-1/2" />
//         </div>
//         <div className="h-8 bg-gray-200 rounded-full w-24" />
//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {[...Array(3)].map((_, i) => (
//           <div key={i} className="space-y-3">
//             <div className="h-4 bg-gray-200 rounded w-1/3" />
//             <div className="h-4 bg-gray-100 rounded w-3/4" />
//             <div className="h-4 bg-gray-100 rounded w-1/2" />
//           </div>
//         ))}
//       </div>
//       <div className="border-t pt-6">
//         <div className="h-4 bg-gray-200 rounded w-1/4" />
//         <div className="mt-2 space-y-2">
//           <div className="h-4 bg-gray-100 rounded w-2/3" />
//           <div className="h-4 bg-gray-100 rounded w-1/2" />
//         </div>
//       </div>
//     </div>
//   </div>
// );

// const StatusDropdown = ({ caseItem, handleStatusChange, isOpen }) => (
//   <AnimatePresence>
//     {isOpen && (
//       <motion.div
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: -10 }}
//         className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
//       >
//         <div className="py-1">
//           {Object.entries(statusStyles).filter(([status]) => status !== 'DEFAULT').map(([status, style]) => (
//             <button
//               key={status}
//               onClick={() => handleStatusChange(caseItem.id, status)}
//               className={`flex w-full items-center px-4 py-2.5 text-sm space-x-2 ${style.bg} ${style.text} hover:bg-opacity-75 transition-colors`}
//             >
//               {style.icon}
//               <span>{status.replace('_', ' ')}</span>
//             </button>
//           ))}
//         </div>
//       </motion.div>
//     )}
//   </AnimatePresence>
// );

// const DetailRow = ({ icon, label, value, className = '' }) => (
//   <div className={`flex items-start ${className}`}>
//     <div className="flex-shrink-0 mt-1 mr-2 text-gray-500">
//       {icon}
//     </div>
//     <div className="flex-1 min-w-0">
//       <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
//       <p className="text-sm font-medium text-gray-900 break-words">
//         {value || <span className="text-gray-400">Not specified</span>}
//       </p>
//     </div>
//   </div>
// );

// const CaseCard = ({
//   caseItem,
//   handleStatusChange,
//   editingStatusForCaseId,
//   setEditingStatusForCaseId,
//   handleScheduleHearing,
//   handleCancelHearing,
//   handleSubmitJudgment,
// }) => {
//   const [showHearingForm, setShowHearingForm] = useState(false);
//   const [newHearingDateTime, setNewHearingDateTime] = useState('');
//   const [newHearingLocation, setNewHearingLocation] = useState('');
//   const [newHearingType, setNewHearingType] = useState('PHYSICAL');
//   const [documentUrls, setDocumentUrls] = useState({});
//   const [showJudgmentForm, setShowJudgmentForm] = useState(false);
//   const [judgmentText, setJudgmentText] = useState('');
//   const [judgmentError, setJudgmentError] = useState(null);
//   const [activeTab, setActiveTab] = useState('overview');

//   const statusInfo = statusStyles[caseItem.status] || statusStyles.DEFAULT;

//   const submitJudgment = async () => {
//     try {
//       await handleSubmitJudgment(caseItem.id, judgmentText);
//       setShowJudgmentForm(false);
//       setJudgmentText('');
//       setJudgmentError(null);
//     } catch (error) {
//       setJudgmentError('Failed to submit judgment. Please try again.');
//     }
//   };

//   const fetchDocumentData = async (docId) => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       console.error('Authentication token not found.');
//       return null;
//     }
//     try {
//       const response = await axios.get(
//         `http://localhost:8080/api/documents/${docId}`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//           responseType: 'blob',
//         }
//       );
//       const blob = new Blob([response.data], {
//         type: response.headers['content-type'],
//       });
//       return URL.createObjectURL(blob);
//     } catch (error) {
//       console.error('Error fetching document:', error);
//       return null;
//     }
//   };

//   useEffect(() => {
//     const loadDocumentUrls = async () => {
//       const urls = {};
//       if (caseItem.attachedDocuments && Array.isArray(caseItem.attachedDocuments)) {
//         for (const doc of caseItem.attachedDocuments) {
//           if (doc?.id) {
//             const url = await fetchDocumentData(doc.id);
//             if (url) {
//               urls[doc.id] = url;
//             }
//           }
//         }
//       }
//       setDocumentUrls(urls);
//     };
//     loadDocumentUrls();
//   }, [caseItem.attachedDocuments]);

//   const scheduleHearing = async () => {
//     try {
//       await handleScheduleHearing(
//         caseItem.id,
//         newHearingDateTime,
//         newHearingLocation,
//         newHearingType
//       );
//       setShowHearingForm(false);
//       setNewHearingDateTime('');
//       setNewHearingLocation('');
//       setNewHearingType('PHYSICAL');
//     } catch (error) {
//       console.error('Error scheduling hearing:', error);
//     }
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'Not specified';
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
//     >
//       {/* Case Header */}
//       <div className="bg-gray-50 px-6 py-4 border-b">
//         <div className="flex justify-between items-start">
//           <div>
//             <h2 className="text-xl font-semibold flex items-center gap-2 text-gray-800">
//               <DocumentTextIcon className="h-6 w-6 text-blue-600" />
//               {caseItem.title || 'Untitled Case'}
//             </h2>
//             <p className="text-sm text-gray-500 mt-1">
//               Case ID: {caseItem.id} • {caseItem.caseType || 'Unknown Case Type'} • Filed {formatDate(caseItem.filedDate)}
//             </p>
//           </div>

//           <div className="relative status-container">
//             <button
//               onClick={() => setEditingStatusForCaseId(caseItem.id)}
//               className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border} border transition-colors hover:bg-opacity-75`}
//             >
//               {statusInfo.icon}
//               <span className="mx-2">{(caseItem.status || 'DEFAULT').replace('_', ' ')}</span>
//               <ChevronDownIcon className="h-4 w-4" />
//             </button>
//             <StatusDropdown
//               caseItem={caseItem}
//               handleStatusChange={handleStatusChange}
//               isOpen={editingStatusForCaseId === caseItem.id}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Navigation Tabs */}
//       <div className="border-b border-gray-200">
//         <nav className="flex -mb-px">
//           <button
//             onClick={() => setActiveTab('overview')}
//             className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'overview' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Overview
//           </button>
//           <button
//             onClick={() => setActiveTab('parties')}
//             className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'parties' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Parties
//           </button>
//           <button
//             onClick={() => setActiveTab('documents')}
//             className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'documents' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Documents
//           </button>
//           <button
//             onClick={() => setActiveTab('hearings')}
//             className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'hearings' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Hearings
//           </button>
//           <button
//             onClick={() => setActiveTab('judgment')}
//             className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'judgment' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Judgment
//           </button>

//           <button
//             onClick={() => setActiveTab('arrestOrder')}
//             className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'arrestOrder' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Arrest Order
//           </button>
//         </nav>
//       </div>

//       <div className="p-6">
//         {activeTab === 'overview' && (
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                   <BriefcaseIcon className="h-5 w-5 text-blue-500" />
//                   Case Details
//                 </h3>
//                 <div className="space-y-4">
//                   <DetailRow
//                     icon={<IdentificationIcon className="h-4 w-4" />}
//                     label="Case Type"
//                     value={caseItem.caseType}
//                   />
//                   <DetailRow
//                     icon={<MapPinIcon className="h-4 w-4" />}
//                     label="Location Summary"
//                     value={caseItem.locationSummary}
//                   />
//                   <DetailRow
//                     icon={<CalendarIcon className="h-4 w-4" />}
//                     label="Incident Date"
//                     value={formatDate(caseItem.incidentDate)}
//                   />
//                   <DetailRow
//                     icon={<CalendarIcon className="h-4 w-4" />}
//                     label="Filed Date"
//                     value={formatDate(caseItem.filedDate)}
//                   />
//                 </div>
//               </div>

//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                   <UserCircleIcon className="h-5 w-5 text-green-500" />
//                   Filed By
//                 </h3>
//                 <div className="space-y-4">
//                   <DetailRow
//                     icon={<EnvelopeIcon className="h-4 w-4" />}
//                     label="Email"
//                     value={caseItem.filedByEmail}
//                   />
//                   <DetailRow
//                     icon={<IdentificationIcon className="h-4 w-4" />}
//                     label="Username"
//                     value={caseItem.filedByUsername}
//                   />
//                   <DetailRow
//                     icon={<MapPinIcon className="h-4 w-4" />}
//                     label="Assigned Court"
//                     value={caseItem.assignedCourtName}
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                 <DocumentTextIcon className="h-5 w-5 text-purple-500" />
//                 Description
//               </h3>
//               <p className="text-gray-700 whitespace-pre-line">
//                 {caseItem.description || 'No description provided'}
//               </p>
//             </div>
//           </div>
//         )}

//         {activeTab === 'parties' && (
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                 <UserCircleIcon className="h-5 w-5 text-red-500" />
//                 Victim Details
//               </h3>
//               <div className="space-y-4">
//                 <DetailRow
//                   icon={<IdentificationIcon className="h-4 w-4" />}
//                   label="Name"
//                   value={caseItem.victimName}
//                 />
//                 <DetailRow
//                   icon={<HomeIcon className="h-4 w-4" />}
//                   label="Address"
//                   value={caseItem.victimAddress}
//                 />
//                 <DetailRow
//                   icon={<PhoneIcon className="h-4 w-4" />}
//                   label="Phone"
//                   value={caseItem.victimPhone}
//                 />
//                 <DetailRow
//                   icon={<EnvelopeIcon className="h-4 w-4" />}
//                   label="Email"
//                   value={caseItem.victimEmail}
//                 />
//               </div>
//             </div>

//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                 <UserCircleIcon className="h-5 w-5 text-purple-500" />
//                 Accused Details
//               </h3>
//               <div className="space-y-4">
//                 <DetailRow
//                   icon={<IdentificationIcon className="h-4 w-4" />}
//                   label="Name"
//                   value={caseItem.accusedName}
//                 />
//                 <DetailRow
//                   icon={<HomeIcon className="h-4 w-4" />}
//                   label="Address"
//                   value={caseItem.accusedAddress}
//                 />
//                 <DetailRow
//                   icon={<PhoneIcon className="h-4 w-4" />}
//                   label="Phone"
//                   value={caseItem.accusedPhone}
//                 />
//                 <DetailRow
//                   icon={<EnvelopeIcon className="h-4 w-4" />}
//                   label="Email"
//                   value={caseItem.accusedEmail}
//                 />
//               </div>
//             </div>
//           </div>
//         )}

//         {activeTab === 'documents' && (
//           <div className="space-y-6">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                 <FolderIcon className="h-5 w-5 text-teal-500" />
//                 Attached Documents
//               </h3>
//               <div className="mt-3 grid grid-cols-1 gap-2">
//                 {caseItem.attachedDocuments?.length > 0 ? (
//                   caseItem.attachedDocuments.map((doc) => {
//                     const isImage = doc.fileType?.startsWith('image/');
//                     const fileExtension = doc.fileType?.split('/')[1]?.toUpperCase() || 'FILE';
//                     const documentUrl = documentUrls[doc.id];

//                     return (
//                       <div
//                         key={doc.id}
//                         className="flex items-center p-2.5 rounded-lg border hover:bg-gray-50 transition-colors"
//                       >
//                         {documentUrl ? (
//                           isImage ? (
//                             <img
//                               src={documentUrl}
//                               alt="Document thumbnail"
//                               className="w-12 h-12 object-cover mr-3 rounded border"
//                               onError={(e) => {
//                                 e.target.onerror = null;
//                                 e.target.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
//                               }}
//                             />
//                           ) : (
//                             <div className="w-12 h-12 mr-3 flex items-center justify-center bg-gray-100 rounded">
//                               <span className="text-xs font-medium text-gray-500">
//                                 {fileExtension}
//                               </span>
//                             </div>
//                           )
//                         ) : (
//                           <div className="w-12 h-12 mr-3 flex items-center justify-center bg-gray-100 rounded">
//                             <span className="text-xs font-medium text-gray-500">
//                               LOADING
//                             </span>
//                           </div>
//                         )}
//                         <div className="flex-1 min-w-0">
//                           <p className="text-sm font-medium text-gray-700 truncate">
//                             {doc.fileName || 'Untitled document'}
//                           </p>
//                           <p className="text-xs text-gray-500">
//                             {doc.fileSize ? `${Math.round(doc.fileSize / 1024)} KB` : 'Unknown size'} •
//                             {doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleDateString() : 'Unknown date'}
//                           </p>
//                         </div>
//                         {documentUrl && (
//                           <a
//                             href={documentUrl}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="ml-2 text-blue-600 hover:text-blue-800"
//                           >
//                             View
//                           </a>
//                         )}
//                       </div>
//                     );
//                   })
//                 ) : (
//                   <div className="text-center py-4 text-gray-500">
//                     No documents available for this case
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}

//         {activeTab === 'hearings' && (
//           <div className="space-y-6">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                 <CalendarIcon className="h-5 w-5 text-purple-500" />
//                 Scheduled Hearings
//               </h3>

//               <div className="mt-3 space-y-3">
//                 {caseItem.hearings?.length > 0 ? (
//                   caseItem.hearings.map((hearing) => (
//                     <div key={hearing.id} className="p-3 rounded-lg border">
//                       <div className="flex justify-between items-start">
//                         <div>
//                           <p className="text-sm font-medium text-gray-700">
//                             {hearing.hearingDate ? new Date(hearing.hearingDate).toLocaleString() : 'Date not set'}
//                           </p>
//                           <p className="text-xs text-gray-500">
//                             {hearing.location || 'Location not specified'} • {hearing.hearingType || 'Type not specified'}
//                           </p>
//                         </div>
//                         <div className="flex gap-2">
//                           <button
//                             onClick={() => {
//                               setShowHearingForm(true);
//                               setNewHearingDateTime(
//                                 hearing.hearingDate ? 
//                                   new Date(hearing.hearingDate).toISOString().slice(0, 16) : 
//                                   ''
//                               );
//                               setNewHearingLocation(hearing.location || '');
//                               setNewHearingType(hearing.hearingType || 'PHYSICAL');
//                             }}
//                             className="text-blue-600 hover:text-blue-800 text-sm"
//                           >
//                             Edit
//                           </button>
//                           <button
//                             onClick={() => handleCancelHearing(hearing.id)}
//                             className="text-red-600 hover:text-red-800 text-sm"
//                           >
//                             Cancel
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <div className="text-center py-4 text-gray-500">
//                     No hearings scheduled for this case
//                   </div>
//                 )}
//               </div>

//               <button
//                 onClick={() => setShowHearingForm(true)}
//                 className="mt-4 w-full text-center px-4 py-2 border border-dashed rounded-lg hover:border-gray-400 text-gray-500"
//               >
//                 + Schedule New Hearing
//               </button>

//               {showHearingForm && (
//                 <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
//                   <h3 className="text-lg font-medium mb-4">Schedule New Hearing</h3>
//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
//                       <input
//                         type="datetime-local"
//                         value={newHearingDateTime}
//                         onChange={(e) => setNewHearingDateTime(e.target.value)}
//                         className="w-full p-2 border rounded"
//                         required
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
//                       <input
//                         type="text"
//                         placeholder="Location"
//                         value={newHearingLocation}
//                         onChange={(e) => setNewHearingLocation(e.target.value)}
//                         className="w-full p-2 border rounded"
//                         required
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Hearing Type</label>
//                       <select
//                         value={newHearingType}
//                         onChange={(e) => setNewHearingType(e.target.value)}
//                         className="w-full p-2 border rounded"
//                       >
//                         <option value="PHYSICAL">Physical Hearing</option>
//                         <option value="VIDEO_CONFERENCE">Video Conference</option>
//                       </select>
//                     </div>
//                   </div>

//                   <div className="flex gap-2 justify-end mt-4">
//                     <button
//                       onClick={() => setShowHearingForm(false)}
//                       className="px-4 py-2 text-gray-600 hover:text-gray-800"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       onClick={scheduleHearing}
//                       className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//                       disabled={!newHearingDateTime || !newHearingLocation}
//                     >
//                       Schedule
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {activeTab === 'judgment' && (
//           <div className="space-y-6">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                 <ScaleIcon className="h-5 w-5 text-indigo-500" />
//                 Judgment Summary
//               </h3>
              
//               {caseItem.judgmentSummary ? (
//                 <div className="prose prose-sm max-w-none">
//                   <p className="text-gray-700 whitespace-pre-line">
//                     {caseItem.judgmentSummary}
//                   </p>
//                 </div>
//               ) : (
//                 <p className="text-gray-500">No judgment summary available</p>
//               )}
//             </div>

//             <div className="bg-gray-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
//                 <ScaleIcon className="h-5 w-5 text-indigo-500" />
//                 Deliver Judgment
//               </h3>

//               {caseItem.judgment ? (
//                 <div className="mt-3 p-3 bg-white rounded-lg border">
//                   <h4 className="text-sm font-medium text-gray-700">Decision</h4>
//                   <p className="mt-1 text-sm text-gray-600 whitespace-pre-line">
//                     {caseItem.judgment.decisionText || 'No judgment text provided'}
//                   </p>
//                   <p className="mt-2 text-xs text-gray-500">
//                     Delivered on{' '}
//                     {caseItem.judgment.judgmentDate ? 
//                       new Date(caseItem.judgment.judgmentDate).toLocaleDateString() : 
//                       'Unknown date'}
//                   </p>
//                 </div>
//               ) : (
//                 <>
//                   {!showJudgmentForm ? (
//                     <button
//                       onClick={() => setShowJudgmentForm(true)}
//                       className="mt-3 w-full text-center px-4 py-2 border border-dashed rounded-lg hover:border-gray-400 text-gray-500"
//                     >
//                       + Deliver Judgment
//                     </button>
//                   ) : (
//                     <div className="mt-3 p-4 bg-white rounded-lg border">
//                       <h3 className="text-lg font-medium mb-4">Deliver Judgment</h3>
//                       <textarea
//                         value={judgmentText}
//                         onChange={(e) => setJudgmentText(e.target.value)}
//                         className="w-full p-2 border rounded mb-4 h-32"
//                         placeholder="Enter your judgment decision..."
//                         required
//                       />
//                       {judgmentError && (
//                         <div className="text-red-600 text-sm mt-2">
//                           {judgmentError}
//                         </div>
//                       )}
//                       <div className="flex gap-2 justify-end">
//                         <button
//                           onClick={() => setShowJudgmentForm(false)}
//                           className="px-4 py-2 text-gray-600 hover:text-gray-800"
//                         >
//                           Cancel
//                         </button>
//                         <button
//                           onClick={submitJudgment}
//                           className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
//                           disabled={!judgmentText.trim()}
//                         >
//                           Submit Judgment
//                         </button>
//                       </div>
//                   </div>
//                   )}              
//                 </>
//               )}
//             </div>
//           </div>
//         )}
//         {activeTab === 'arrestOrder' && (
//   <div className="space-y-6">
//     <IssueArrestOrder caseId={caseItem.id} />
//   </div>
// )}
//       </div>
//     </motion.div>
//   );
// };

// const JudgeDashboard = () => {
//   const [cases, setCases] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [editingStatusForCaseId, setEditingStatusForCaseId] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('ALL');

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (editingStatusForCaseId && !event.target.closest('.status-container')) {
//         setEditingStatusForCaseId(null);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [editingStatusForCaseId]);

//   const fetchAssignedCases = async () => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       setError('Authentication required. Please login again.');
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await axios.get('http://localhost:8080/api/cases', {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const casesWithDetails = await Promise.all(
//         response.data.map(async (caseItem) => {
//           try {
//             const [docsResponse, hearingsResponse, judgmentResponse] = await Promise.all([
//               axios.get(
//                 `http://localhost:8080/api/documents/case/${caseItem.id}`,
//                 {
//                   headers: { Authorization: `Bearer ${token}` },
//                 }
//               ).catch(() => ({ data: [] })),
              
//               axios.get(
//                 `http://localhost:8080/api/hearings/case/${caseItem.id}`,
//                 {
//                   headers: { Authorization: `Bearer ${token}` },
//                 }
//               ).catch(() => ({ data: [] })),
              
//               axios.get(
//                 `http://localhost:8080/api/judgments/case/${caseItem.id}`,
//                 {
//                   headers: { Authorization: `Bearer ${token}` },
//                 }
//               ).catch(() => ({ data: [] })),
//             ]);

//             return {
//               ...caseItem,
//               attachedDocuments: docsResponse.data || [],
//               hearings: hearingsResponse.data || [],
//               judgment: judgmentResponse.data?.[0] || null,
//             };
//           } catch (error) {
//             console.error('Error fetching case details:', error);
//             return {
//               ...caseItem,
//               attachedDocuments: [],
//               hearings: [],
//               judgment: null,
//             };
//           }
//         })
//       );

//       setCases(casesWithDetails);
//     } catch (err) {
//       console.error('Error fetching cases:', err);
//       setError(
//         err.response?.data?.message ||
//         'Failed to load cases. Please try again later.'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (caseId, newStatus) => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       setError('Session expired. Please login again.');
//       return;
//     }

//     try {
//       await axios.patch(
//         `http://localhost:8080/api/cases/${caseId}/status`,
//         { status: newStatus },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setCases(cases.map(c => c.id === caseId ? { ...c, status: newStatus } : c));
//       setEditingStatusForCaseId(null);
//     } catch (err) {
//       console.error('Error updating case status:', err);
//       setError(
//         err.response?.data?.message ||
//         'Failed to update case status. Please try again.'
//       );
//     }
//   };

//   const handleScheduleHearing = async (caseId, dateTime, location, type) => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       setError('Session expired. Please login again.');
//       return;
//     }

//     try {
//       await axios.post(
//         'http://localhost:8080/api/hearings',
//         {
//           caseId,
//           hearingDate: dateTime,
//           location,
//           hearingType: type,
//         },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       await fetchAssignedCases();
//     } catch (error) {
//       console.error('Error scheduling hearing:', error);
//       setError('Failed to schedule hearing. Please try again.');
//     }
//   };

//   const handleCancelHearing = async (hearingId) => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       setError('Session expired. Please login again.');
//       return;
//     }

//     try {
//       await axios.delete(`http://localhost:8080/api/hearings/${hearingId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       await fetchAssignedCases();
//     } catch (error) {
//       console.error('Error cancelling hearing:', error);
//       setError('Failed to cancel hearing. Please try again.');
//     }
//   };

//   const handleSubmitJudgment = async (caseId, decisionText) => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       setError('Session expired. Please login again.');
//       return;
//     }

//     try {
//       await axios.post(
//         'http://localhost:8080/api/judgments',
//         {
//           caseId: Number(caseId),
//           decisionText: decisionText,
//         },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       await fetchAssignedCases();
//     } catch (err) {
//       console.error('Error submitting judgment:', err);
//       setError(
//         err.response?.data?.message ||
//         'Failed to submit judgment. Please try again.'
//       );
//       throw err;
//     }
//   };

//   useEffect(() => {
//     fetchAssignedCases();
//   }, []);

//   const filteredCases = cases.filter(caseItem => {
//     const matchesSearch = caseItem.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                          caseItem.id?.toString().includes(searchTerm) ||
//                          caseItem.victimName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          caseItem.accusedName?.toLowerCase().includes(searchTerm.toLowerCase());
    
//     const matchesStatus = statusFilter === 'ALL' || caseItem.status === statusFilter;
    
//     return matchesSearch && matchesStatus;
//   });

//   if (loading) {
//     return (
//       <div className="grid grid-cols-1 gap-6 p-6">
//         {[...Array(3)].map((_, i) => (
//           <CaseCardSkeleton key={i} />
//         ))}
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-md">
//         {error}
//         <button 
//           onClick={() => {
//             setError(null);
//             fetchAssignedCases();
//           }}
//           className="mt-2 px-4 py-2 bg-red-100 hover:bg-red-200 rounded"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

  
//   return (
//     <div className="grid grid-cols-1 gap-6 p-6">
//       <h1 className="text-2xl font-semibold text-gray-900">
//         My Assigned Cases
//       </h1>
//       <AnimatePresence>
//         {cases.length > 0 ? (
//           cases.map((caseItem) => (
//             <CaseCard
//               key={caseItem.id}
//               caseItem={caseItem}
//               handleStatusChange={handleStatusChange}
//               editingStatusForCaseId={editingStatusForCaseId}
//               setEditingStatusForCaseId={setEditingStatusForCaseId}
//               handleScheduleHearing={handleScheduleHearing}
//               handleCancelHearing={handleCancelHearing}
//               handleSubmitJudgment={handleSubmitJudgment}
//             />
//           ))
//         ) : (
//           <div className="p-4 bg-gray-100 border border-gray-300 text-gray-600 rounded-md">
//             No cases assigned to you.
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default JudgeDashboard;



import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  DocumentTextIcon,
  CalendarIcon,
  UserCircleIcon,
  MapPinIcon,
  FolderIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  ChevronDownIcon,
  ScaleIcon,
  EnvelopeIcon,
  PhoneIcon,
  HomeIcon,
  IdentificationIcon,
  BriefcaseIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

const statusStyles = {
  OPEN: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    border: 'border-yellow-200',
    icon: <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />,
  },
  IN_PROGRESS: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    icon: <ClockIcon className="h-5 w-5 text-blue-500" />,
  },
  RESOLVED: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
    icon: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
  },
  CLOSED: {
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    border: 'border-gray-200',
    icon: <XCircleIcon className="h-5 w-5 text-gray-500" />,
  },
  CHARGESHEET_FILED: {
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    border: 'border-purple-200',
    icon: <DocumentTextIcon className="h-5 w-5 text-purple-500" />,
  },
  UNDER_INVESTIGATION: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
    icon: <ShieldCheckIcon className="h-5 w-5 text-orange-500" />,
  },
  DEFAULT: {
    bg: 'bg-gray-50',
    text: 'text-gray-700',
    border: 'border-gray-200',
    icon: <ExclamationTriangleIcon className="h-5 w-5 text-gray-500" />,
  }
};

const CaseCardSkeleton = () => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <div className="h-6 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-100 rounded w-1/2" />
        </div>
        <div className="h-8 bg-gray-200 rounded-full w-24" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-1/3" />
            <div className="h-4 bg-gray-100 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded w-1/2" />
          </div>
        ))}
      </div>
      <div className="border-t pt-6">
        <div className="h-4 bg-gray-200 rounded w-1/4" />
        <div className="mt-2 space-y-2">
          <div className="h-4 bg-gray-100 rounded w-2/3" />
          <div className="h-4 bg-gray-100 rounded w-1/2" />
        </div>
      </div>
    </div>
  </div>
);

const StatusDropdown = ({ caseItem, handleStatusChange, isOpen }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        
        className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
      >
        <div className="py-1">
          {Object.entries(statusStyles)
            .filter(([status]) => status !== 'DEFAULT')
            .map(([status, style]) => (
              <button
                key={status}
                onClick={() => handleStatusChange(caseItem.id, status)}
                className={`flex w-full items-center px-4 py-2.5 text-sm space-x-2 ${style.bg} ${style.text} hover:bg-opacity-75 transition-colors`}
              >
                {style.icon}
                <span>{status.replace('_', ' ')}</span>
              </button>
            ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

const DetailRow = ({ icon, label, value, className = '' }) => (
  <div className={`flex items-start ${className}`}>
    <div className="flex-shrink-0 mt-1 mr-2 text-gray-500">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>

      <p className="text-sm font-medium text-gray-900 break-words">
        {value || <span className="text-gray-400">Not specified</span>}
      </p>
    </div>
  </div>
);

const CaseCard = ({
  caseItem,
  handleStatusChange,
  editingStatusForCaseId,
  setEditingStatusForCaseId,
  handleScheduleHearing,
  handleCancelHearing,
  handleSubmitJudgment,
}) => {
  const [showHearingForm, setShowHearingForm] = useState(false);
  const [newHearingDateTime, setNewHearingDateTime] = useState('');
  const [newHearingLocation, setNewHearingLocation] = useState('');
  const [newHearingType, setNewHearingType] = useState('PHYSICAL');
  const [showJudgmentForm, setShowJudgmentForm] = useState(false);
  const [judgmentText, setJudgmentText] = useState('');
  const [judgmentError, setJudgmentError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const statusInfo = statusStyles[caseItem.status] || statusStyles.DEFAULT;

  const submitJudgment = async () => {
    try {
      await handleSubmitJudgment(caseItem.id, judgmentText);
      setShowJudgmentForm(false);
      setJudgmentText('');
      setJudgmentError(null);
    } catch (error) {
      setJudgmentError('Failed to submit judgment. Please try again.');
    }
  };

  const scheduleHearing = async () => {
    try {
      await handleScheduleHearing(
        caseItem.id,
        newHearingDateTime,
        newHearingLocation,
        newHearingType
      );
      setShowHearingForm(false);
      setNewHearingDateTime('');
      setNewHearingLocation('');
      setNewHearingType('PHYSICAL');
    } catch (error) {
      console.error('Error scheduling hearing:', error);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
    >
      {/* Case Header */}
      <h1 className="text-2xl font-bold text-gray-900">Judge Dashboard</h1>

      <div className="bg-gray-50 px-6 py-4 border-b">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2 text-gray-800">
              <DocumentTextIcon className="h-6 w-6 text-blue-600" />
              {caseItem.title || 'Untitled Case'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Case ID: {caseItem.id} • {caseItem.caseType || 'Unknown Case Type'} • Filed {formatDate(caseItem.filedDate)}
            </p>
          </div>

          <div className="relative status-container">
            <button
              onClick={() => setEditingStatusForCaseId(caseItem.id)}
              className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border} border transition-colors hover:bg-opacity-75`}
            >
              {statusInfo.icon}
              <span className="mx-2">{(caseItem.status || 'DEFAULT').replace('_', ' ')}</span>
              <ChevronDownIcon className="h-4 w-4" />
            </button>
            <StatusDropdown
              caseItem={caseItem}
              handleStatusChange={handleStatusChange}
              isOpen={editingStatusForCaseId === caseItem.id}
            />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'overview' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('parties')}
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'parties' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Parties
          </button>
          <button
            onClick={() => setActiveTab('investigation')}
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'investigation' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Investigation
          </button>
          <button
            onClick={() => setActiveTab('hearings')}
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'hearings' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Hearings
          </button>
          <button
            onClick={() => setActiveTab('judgment')}
            className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'judgment' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Judgment
          </button>
        </nav>
      </div>

      <div className="p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                  <BriefcaseIcon className="h-5 w-5 text-blue-500" />
                  Case Details
                </h3>
                <div className="space-y-4">
                  <DetailRow
                    icon={<IdentificationIcon className="h-4 w-4" />}
                    label="Case Type"
                    value={caseItem.caseType}
                  />
                  <DetailRow
                    icon={<MapPinIcon className="h-4 w-4" />}
                    label="Location"
                    value={`${caseItem.locationSummary?.village || ''}, ${caseItem.locationSummary?.district || ''}, ${caseItem.locationSummary?.state || ''}`}
                  />
                  <DetailRow
                    icon={<CalendarIcon className="h-4 w-4" />}
                    label="Incident Date"
                    value={formatDate(caseItem.incidentDate)}
                  />
                  <DetailRow
                    icon={<CalendarIcon className="h-4 w-4" />}
                    label="Filed Date"
                    value={formatDate(caseItem.filedDate)}
                  />
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                  <UserCircleIcon className="h-5 w-5 text-green-500" />
                  Filed By
                </h3>
                <div className="space-y-4">
                  <DetailRow
                    icon={<EnvelopeIcon className="h-4 w-4" />}
                    label="Email"
                    value={caseItem.filedByEmail}
                  />
                  <DetailRow
                    icon={<IdentificationIcon className="h-4 w-4" />}
                    label="Username"
                    value={caseItem.filedByUsername}
                  />
                  <DetailRow
                    icon={<MapPinIcon className="h-4 w-4" />}
                    label="Assigned Court"
                    value={caseItem.courtInfo?.name}
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <DocumentTextIcon className="h-5 w-5 text-purple-500" />
                Description
              </h3>
              <p className="text-gray-700 whitespace-pre-line">
                {caseItem.description || 'No description provided'}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'parties' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <UserCircleIcon className="h-5 w-5 text-red-500" />
                Victim Details
              </h3>
              <div className="space-y-4">
                <DetailRow
                  icon={<IdentificationIcon className="h-4 w-4" />}
                  label="Name"
                  value={caseItem.victimName}
                />
                <DetailRow
                  icon={<HomeIcon className="h-4 w-4" />}
                  label="Address"
                  value={caseItem.victimAddress}
                />
                <DetailRow
                  icon={<PhoneIcon className="h-4 w-4" />}
                  label="Phone"
                  value={caseItem.victimPhone}
                />
                <DetailRow
                  icon={<EnvelopeIcon className="h-4 w-4" />}
                  label="Email"
                  value={caseItem.victimEmail}
                />
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <UserCircleIcon className="h-5 w-5 text-purple-500" />
                Accused Details
              </h3>
              <div className="space-y-4">
                <DetailRow
                  icon={<IdentificationIcon className="h-4 w-4" />}
                  label="Name"
                  value={caseItem.accusedName}
                />
                <DetailRow
                  icon={<HomeIcon className="h-4 w-4" />}
                  label="Address"
                  value={caseItem.accusedAddress}
                />
                <DetailRow
                  icon={<PhoneIcon className="h-4 w-4" />}
                  label="Phone"
                  value={caseItem.accusedPhone}
                />
                <DetailRow
                  icon={<EnvelopeIcon className="h-4 w-4" />}
                  label="Email"
                  value={caseItem.accusedEmail}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'investigation' && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <ShieldCheckIcon className="h-5 w-5 text-indigo-500" />
                Investigation Details
              </h3>
              <div className="space-y-4">
                <DetailRow
                  icon={<IdentificationIcon className="h-4 w-4" />}
                  label="Investigation Status"
                  value={caseItem.investigationStatus?.replace('_', ' ') || 'Not specified'}
                />
                <DetailRow
                  icon={<DocumentTextIcon className="h-4 w-4" />}
                  label="IPC Sections"
                  value={caseItem.ipcSections || 'Not specified'}
                />
                <DetailRow
                  icon={<CalendarIcon className="h-4 w-4" />}
                  label="Chargesheet Date"
                  value={caseItem.chargesheetDate ? formatDate(caseItem.chargesheetDate) : 'Not filed'}
                />
                <DetailRow
                  icon={<UserCircleIcon className="h-4 w-4" />}
                  label="Investigator Notes"
                  value={caseItem.officerNote || 'No notes provided'}
                />
                <DetailRow
                  icon={<UserCircleIcon className="h-4 w-4" />}
                  label="Suspect Statement"
                  value={caseItem.suspectStatement || 'No statement recorded'}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hearings' && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-purple-500" />
                Scheduled Hearings
              </h3>

              <div className="mt-3 space-y-3">
                {caseItem.hearings?.length > 0 ? (
                  caseItem.hearings.map((hearing) => (
                    <div key={hearing.id} className="p-3 rounded-lg border">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            {hearing.hearingDate ? new Date(hearing.hearingDate).toLocaleString() : 'Date not set'}
                          </p>
                          <p className="text-xs text-gray-500">
                            {hearing.location || 'Location not specified'} • {hearing.hearingType || 'Type not specified'}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setShowHearingForm(true);
                              setNewHearingDateTime(
                                hearing.hearingDate ? 
                                  new Date(hearing.hearingDate).toISOString().slice(0, 16) : 
                                  ''
                              );
                              setNewHearingLocation(hearing.location || '');
                              setNewHearingType(hearing.hearingType || 'PHYSICAL');
                            }}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleCancelHearing(hearing.id)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    No hearings scheduled for this case
                  </div>
                )}
              </div>

              <button
                onClick={() => setShowHearingForm(true)}
                className="mt-4 w-full text-center px-4 py-2 border border-dashed rounded-lg hover:border-gray-400 text-gray-500"
              >
                + Schedule New Hearing
              </button>

              {showHearingForm && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                  <h3 className="text-lg font-medium mb-4">Schedule New Hearing</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
                      <input
                        type="datetime-local"
                        value={newHearingDateTime}
                        onChange={(e) => setNewHearingDateTime(e.target.value)}
                        className="w-full p-2 border rounded"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                      <input
                        type="text"
                        placeholder="Location"
                        value={newHearingLocation}
                        onChange={(e) => setNewHearingLocation(e.target.value)}
                        className="w-full p-2 border rounded"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Hearing Type</label>
                      <select
                        value={newHearingType}
                        onChange={(e) => setNewHearingType(e.target.value)}
                        className="w-full p-2 border rounded"
                      >
                        <option value="PHYSICAL">Physical Hearing</option>
                        <option value="VIDEO_CONFERENCE">Video Conference</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end mt-4">
                    <button
                      onClick={() => setShowHearingForm(false)}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={scheduleHearing}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                      disabled={!newHearingDateTime || !newHearingLocation}
                    >
                      Schedule
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'judgment' && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <ScaleIcon className="h-5 w-5 text-indigo-500" />
                Judgment Summary
              </h3>
              
              {caseItem.judgmentSummary ? (
                <div className="prose prose-sm max-w-none">
                  <p className="text-gray-700 whitespace-pre-line">
                    {caseItem.judgmentSummary}
                  </p>
                </div>
              ) : (
                <p className="text-gray-500">No judgment summary available</p>
              )}
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <ScaleIcon className="h-5 w-5 text-indigo-500" />
                Deliver Judgment
              </h3>

              {caseItem.judgment ? (
                <div className="mt-3 p-3 bg-white rounded-lg border">
                  <h4 className="text-sm font-medium text-gray-700">Decision</h4>
                  <p className="mt-1 text-sm text-gray-600 whitespace-pre-line">
                    {caseItem.judgment.decisionText || 'No judgment text provided'}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    Delivered on{' '}
                    {caseItem.judgment.judgmentDate ? 
                      new Date(caseItem.judgment.judgmentDate).toLocaleDateString() : 
                      'Unknown date'}
                  </p>
                </div>
              ) : (
                <>
                  {!showJudgmentForm ? (
                    <button
                      onClick={() => setShowJudgmentForm(true)}
                      className="mt-3 w-full text-center px-4 py-2 border border-dashed rounded-lg hover:border-gray-400 text-gray-500"
                    >
                      + Deliver Judgment
                    </button>
                  ) : (
                    <div className="mt-3 p-4 bg-white rounded-lg border">
                      <h3 className="text-lg font-medium mb-4">Deliver Judgment</h3>
                      <textarea
                        value={judgmentText}
                        onChange={(e) => setJudgmentText(e.target.value)}
                        className="w-full p-2 border rounded mb-4 h-32"
                        placeholder="Enter your judgment decision..."
                        required
                      />
                      {judgmentError && (
                        <div className="text-red-600 text-sm mt-2">
                          {judgmentError}
                        </div>
                      )}
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setShowJudgmentForm(false)}
                          className="px-4 py-2 text-gray-600 hover:text-gray-800"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={submitJudgment}
                          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                          disabled={!judgmentText.trim()}
                        >
                          Submit Judgment
                        </button>
                      </div>
                    </div>
                  )}              
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const JudgeDashboard = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingStatusForCaseId, setEditingStatusForCaseId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (editingStatusForCaseId && !event.target.closest('.status-container')) {
        setEditingStatusForCaseId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [editingStatusForCaseId]);

  const fetchAssignedCases = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Authentication required. Please login again.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const judgeId = localStorage.getItem('userId');
      const response = await axios.get(`http://localhost:8080/api/investigations/judge/${judgeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const casesWithDetails = await Promise.all(
        response.data.map(async (investigation) => {
          const caseItem = investigation.caseInfo;
          try {
            const [hearingsResponse, judgmentResponse] = await Promise.all([
              axios.get(
                `http://localhost:8080/api/hearings/case/${caseItem.id}`,
                {
                  headers: { Authorization: `Bearer ${token}` },
                }
              ).catch(() => ({ data: [] })),
              
              axios.get(
                `http://localhost:8080/api/judgments/case/${caseItem.id}`,
                {
                  headers: { Authorization: `Bearer ${token}` },
                }
              ).catch(() => ({ data: [] })),
            ]);

            return {
              ...caseItem,
              courtInfo: investigation.courtInfo,
              hearings: hearingsResponse.data || [],
              judgment: judgmentResponse.data?.[0] || null,
              chargesheetDate: investigation.chargesheetDate,
              officerNote: investigation.officerNote,
              suspectStatement: investigation.suspectStatement,
              ipcSections: investigation.ipcSections,
              investigationStatus: investigation.caseInfo.investigationStatus,
            };
          } catch (error) {
            console.error('Error fetching case details:', error);
            return {
              ...caseItem,
              courtInfo: investigation.courtInfo,
              hearings: [],
              judgment: null,
              chargesheetDate: investigation.chargesheetDate,
              officerNote: investigation.officerNote,
              suspectStatement: investigation.suspectStatement,
              ipcSections: investigation.ipcSections,
              investigationStatus: investigation.caseInfo.investigationStatus,
            };
          }
        })
      );

      setCases(casesWithDetails);
    } catch (err) {
      console.error('Error fetching cases:', err);
      setError(
        err.response?.data?.message ||
        'Failed to load cases. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (caseId, newStatus) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Session expired. Please login again.');
      return;
    }

    try {
      await axios.patch(
        `http://localhost:8080/api/cases/${caseId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCases(cases.map(c => c.id === caseId ? { ...c, status: newStatus } : c));
      setEditingStatusForCaseId(null);
    } catch (err) {
      console.error('Error updating case status:', err);
      setError(
        err.response?.data?.message ||
        'Failed to update case status. Please try again.'
      );
    }
  };

  const handleScheduleHearing = async (caseId, dateTime, location, type) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Session expired. Please login again.');
      return;
    }

    try {
      await axios.post(
        'http://localhost:8080/api/hearings',
        {
          caseId,
          hearingDate: dateTime,
          location,
          hearingType: type,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await fetchAssignedCases();
    } catch (error) {
      console.error('Error scheduling hearing:', error);
      setError('Failed to schedule hearing. Please try again.');
    }
  };

  const handleCancelHearing = async (hearingId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Session expired. Please login again.');
      return;
    }

    try {
      await axios.delete(`http://localhost:8080/api/hearings/${hearingId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchAssignedCases();
    } catch (error) {
      console.error('Error cancelling hearing:', error);
      setError('Failed to cancel hearing. Please try again.');
    }
  };

  const handleSubmitJudgment = async (caseId, decisionText) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Session expired. Please login again.');
      return;
    }

    try {
      await axios.post(
        'http://localhost:8080/api/judgments',
        {
          caseId: Number(caseId),
          decisionText: decisionText,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await fetchAssignedCases();
    } catch (err) {
      console.error('Error submitting judgment:', err);
      setError(
        err.response?.data?.message ||
        'Failed to submit judgment. Please try again.'
      );
      throw err;
    }
  };

  useEffect(() => {
    fetchAssignedCases();
  }, []);

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = caseItem.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseItem.id?.toString().includes(searchTerm) ||
      caseItem.victimName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseItem.accusedName?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || caseItem.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 p-6">
        {[...Array(3)].map((_, i) => (
          <CaseCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-md">
        {error}
        <button
          onClick={() => {
            setError(null);
            fetchAssignedCases();
          }}
          className="mt-2 px-4 py-2 bg-red-100 hover:bg-red-200 rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">
          My Assigned Cases
        </h1>
  
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          {/* Search input */}
          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search cases..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
  
          {/* Status filter */}
          <div className="flex items-center space-x-2">
            <label htmlFor="status-filter" className="text-sm font-medium text-gray-700">
              Filter by status:
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option value="ALL">All Statuses</option>
              {Object.keys(statusStyles)
                .filter(status => status !== 'DEFAULT')
                .map(status => (
                  <option key={status} value={status}>
                    {status.replace('_', ' ')}
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>
  
      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence>
          {cases.length > 0 ? (
            cases.map((caseItem) => (
              <CaseCard
                key={caseItem.id}
                caseItem={caseItem}
                handleStatusChange={handleStatusChange}
                editingStatusForCaseId={editingStatusForCaseId}
                setEditingStatusForCaseId={setEditingStatusForCaseId}
                handleScheduleHearing={handleScheduleHearing}
                handleCancelHearing={handleCancelHearing}
                handleSubmitJudgment={handleSubmitJudgment}
              />
            ))
          ) : (
            <div className="p-4 bg-gray-100 border border-gray-300 text-gray-600 rounded-md">
              No cases assigned to you.
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}  
export default JudgeDashboard