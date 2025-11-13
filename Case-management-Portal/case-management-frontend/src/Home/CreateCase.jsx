

// // import React, { useState, useEffect } from 'react'
// // import axios from 'axios'
// // import {
// //   DocumentTextIcon,
// //   CalendarIcon,
// //   UserCircleIcon,
// //   MapPinIcon,
// //   ArrowUpTrayIcon,
// //   InformationCircleIcon,
// //   XCircleIcon,
// //   ChevronDownIcon
// // } from '@heroicons/react/24/outline'

// // // Section wrapper
// // const Section = ({ title, icon, children }) => (
// //   <fieldset className="pt-6 border-t border-gray-200 space-y-4">
// //     <legend className="flex items-center gap-2 text-xl font-semibold text-gray-900">
// //       {icon}
// //       {title}
// //     </legend>
// //     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
// //   </fieldset>
// // )

// // // Labeled input
// // const InputField = ({
// //   label,
// //   name,
// //   value,
// //   onChange,
// //   type = 'text',
// //   required = true,
// //   placeholder = ''
// // }) => (
// //   <div>
// //     <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
// //       {label}{required && <span className="text-red-500">*</span>}
// //     </label>
// //     <input
// //       id={name}
// //       name={name}
// //       type={type}
// //       value={value}
// //       onChange={onChange}
// //       required={required}
// //       placeholder={placeholder}
// //       className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
// //     />
// //   </div>
// // )

// // const CreateCase = () => {
// //   const [formData, setFormData] = useState({
// //     title: '',
// //     description: '',
// //     incidentDate: '',
// //     victimName: '',
// //     victimAddress: '',
// //     victimPhone: '',
// //     victimEmail: '',
// //     accusedName: '',
// //     accusedDetails: '',
// //     accusedAddress: '',
// //     accusedPhone: '',
// //     accusedEmail: '',
// //     status: 'OPEN',
// //     judgmentSummary: '',
// //     incidentLocation: {
// //       state: '',
// //       district: '',
// //       panchayat: '',
// //       village: '',
// //       latitude: null,
// //       longitude: null
// //     },
// //     caseType: ''
// //   })
// //   const [files, setFiles] = useState([])

// //   // silent geolocation on mount
// //   useEffect(() => {
// //     if (!navigator.geolocation) return
// //     navigator.geolocation.getCurrentPosition(
// //       ({ coords }) => {
// //         setFormData(fd => ({
// //           ...fd,
// //           incidentLocation: {
// //             ...fd.incidentLocation,
// //             latitude: coords.latitude,
// //             longitude: coords.longitude
// //           }
// //         }))
// //       },
// //       () => console.warn('Geolocation denied/unavailable')
// //     )
// //   }, [])

// //   // const statusOptions = [
// //   //   { v: 'OPEN', l: 'Open' },
// //   //   { v: 'IN_PROGRESS', l: 'In Progress' },
// //   //   { v: 'RESOLVED', l: 'Resolved' },
// //   //   { v: 'CLOSED', l: 'Closed' },
// //   //   { v: 'ON_HOLD', l: 'On Hold' },
// //   //   { v: 'WITHDRAWN', l: 'Withdrawn' }
// //   // ];
  
 
// //   const caseTypeOptions = [
// //     { v: 'CRIMINAL', l: 'Criminal' },
// //     { v: 'CIVIL', l: 'Civil' },
// //     { v: 'FAMILY', l: 'Family' },
// //     { v: 'CORPORATE', l: 'Corporate' },
// //     { v: 'PROPERTY', l: 'Property' },
// //     { v: 'DIVORCE', l: 'Divorce' },
// //     { v: 'DOMESTIC_VIOLENCE', l: 'Domestic Violence' },
// //     { v: 'MURDER', l: 'Murder' },
// //     { v: 'THEFT', l: 'Theft' },
// //     { v: 'CONSTITUTIONAL', l: 'Constitutional' },
// //     { v: 'TERRORISM', l: 'Terrorism' }
// //   ];
  

// //   const handleChange = e => {
// //     const { name, value } = e.target
// //     if (name in formData.incidentLocation) {
// //       setFormData(prev => ({
// //         ...prev,
// //         incidentLocation: { ...prev.incidentLocation, [name]: value }
// //       }))
// //     } else {
// //       setFormData(prev => ({ ...prev, [name]: value }))
// //     }
// //   }

// //   const handleFileChange = e => setFiles(Array.from(e.target.files))
// //   const removeFile = idx => setFiles(prev => prev.filter((_, i) => i !== idx))

// //   const getCourtName = data => {
// //     if (data.caseType === 'CRIMINAL') return 'Criminal Court'
// //     if (data.caseType === 'CIVIL')     return 'Civil Court'
// //     return 'District Court'
// //   }

// //   const handleSubmit = async e => {
// //     e.preventDefault()
// //     const courtName = getCourtName(formData)

// //     const payload = {
// //       ...formData,
// //       courtName,
// //       incidentLocation: {
// //         ...formData.incidentLocation,
// //         latitude: formData.incidentLocation.latitude,
// //         longitude: formData.incidentLocation.longitude
// //       }
// //     }

// //     const multipart = new FormData()
// //     files.forEach(f => multipart.append('files', f))
// //     multipart.append('data', new Blob([JSON.stringify(payload)], { type: 'application/json' }))

// //     try {
// //       const token = localStorage.getItem('token')
// //       await axios.post('/api/cases', multipart, {
// //         headers: {
// //           'Content-Type': 'multipart/form-data',
// //           Authorization: `Bearer ${token}`
// //         }
// //       })
// //       alert('Case submitted!')
// //       // reset
// //       setFormData({
// //         title: '', description: '', incidentDate: '',
// //         victimName: '', victimAddress: '', victimPhone: '', victimEmail: '',
// //         accusedName: '', accusedDetails: '', accusedAddress: '', accusedPhone: '', accusedEmail: '',
// //         status: 'OPEN', judgmentSummary: '',
// //         incidentLocation: { state: '', district: '', panchayat: '', village: '', latitude: null, longitude: null },
// //         caseType: ''
// //       })
// //       setFiles([])
// //     } catch (err) {
// //       console.error(err)
// //       alert('Failed: ' + (err.response?.data?.message || err.message))
// //     }
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// //       <div className="max-w-3xl mx-auto">
// //         <form onSubmit={handleSubmit} className="space-y-10 bg-white p-8 rounded-2xl shadow-lg">

// //           {/* Header */}
// //           <div className="border-b pb-6">
// //             <h2 className="text-3xl font-extrabold flex items-center gap-2">
// //               <DocumentTextIcon className="h-8 w-8 text-blue-600" />
// //               Register New Case
// //             </h2>
// //             <p className="mt-2 text-sm text-gray-500 flex items-center gap-1">
// //               <InformationCircleIcon className="h-4 w-4 text-blue-400" />
// //               Fields marked <span className="text-red-500">*</span> are required.
// //             </p>
// //           </div>

// //           {/* Case Info */}
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //             <InputField
// //               label="Case Title"
// //               name="title"
// //               value={formData.title}
// //               onChange={handleChange}
// //               placeholder="e.g. Zameen vivaad"
// //             />

// //             {/* Incident Date w/ clickable icon */}
// //             <div className="relative">
// //               <label htmlFor="incidentDate" className="block text-sm font-medium text-gray-700 mb-1">
// //                 Incident Date <span className="text-red-500">*</span>
// //               </label>
// //               <input
// //                 id="incidentDate"
// //                 type="date"
// //                 name="incidentDate"
// //                 value={formData.incidentDate}
// //                 onChange={handleChange}
// //                 required
// //                 className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
// //               />
// //               <CalendarIcon className="pointer-events-none absolute right-3 top-9 h-5 w-5 text-gray-400" />
// //             </div>
// //           </div>

// //           {/* Description */}
// //           <div>
// //             <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
// //               Description <span className="text-red-500">*</span>
// //             </label>
// //             <textarea
// //               id="description"
// //               name="description"
// //               value={formData.description}
// //               onChange={handleChange}
// //               rows={4}
// //               required
// //               placeholder="Detailed incident description"
// //               className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
// //             />
// //           </div>

// //           {/* Victim Details */}
// //           <Section title="Victim Details" icon={<UserCircleIcon className="h-6 w-6 text-red-500" />}>
// //             <InputField label="Name" name="victimName" value={formData.victimName} onChange={handleChange} placeholder="Full name" />
// //             <InputField label="Address" name="victimAddress" value={formData.victimAddress} onChange={handleChange} placeholder="Address" />
// //             <InputField label="Phone" name="victimPhone" value={formData.victimPhone} onChange={handleChange} type="tel" placeholder="10-digit mobile" />
// //             <InputField label="Email" name="victimEmail" value={formData.victimEmail} onChange={handleChange} type="email" placeholder="xyz@example.com" />
// //           </Section>

// //           {/* Accused Details */}
// //           <Section title="Accused Details" icon={<UserCircleIcon className="h-6 w-6 text-purple-500" />}>
// //             <InputField label="Name" name="accusedName" value={formData.accusedName} onChange={handleChange} placeholder="Full name" />
// //             <div className="md:col-span-2">
// //               <label htmlFor="accusedDetails" className="block text-sm font-medium text-gray-700 mb-1">
// //                 Details <span className="text-red-500">*</span>
// //               </label>
// //               <textarea
// //                 id="accusedDetails"
// //                 name="accusedDetails"
// //                 value={formData.accusedDetails}
// //                 onChange={handleChange}
// //                 rows={2}
// //                 required
// //                 placeholder="Details about the accused"
// //                 className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
// //               />
// //             </div>
// //             <InputField label="Address" name="accusedAddress" value={formData.accusedAddress} onChange={handleChange} placeholder="Address" />
// //             <InputField label="Phone" name="accusedPhone" value={formData.accusedPhone} onChange={handleChange} type="tel" placeholder="10-digit mobile" />
// //             <InputField label="Email" name="accusedEmail" value={formData.accusedEmail} onChange={handleChange} type="email" placeholder="abc@example.com" />
// //           </Section>

// //            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //             <div className="relative">
// //               <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
// //                 Status <span className="text-red-500">*</span>
// //               </label>
// //               <select
// //                 id="status"
// //                 name="status"
// //                 value={formData.status}
// //                 onChange={handleChange}
// //                 required
// //                 className="w-full appearance-none rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
// //               >
// //                 {statusOptions.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
// //               </select>
// //               <ChevronDownIcon className="pointer-events-none absolute right-3 top-9 h-5 w-5 text-gray-400" />
// //             </div>  */}
            

// //             <div className="relative">
// //               <label htmlFor="caseType" className="block text-sm font-medium text-gray-700 mb-1">
// //                 Case Type <span className="text-red-500">*</span>
// //               </label>
// //               <select
// //                 id="caseType"
// //                 name="caseType"
// //                 value={formData.caseType}
// //                 onChange={handleChange}
// //                 required
// //                 className="w-full appearance-none rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
// //               >
// //                 <option value="">Select a type</option>
// //                 {caseTypeOptions.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
// //               </select>
// //               <ChevronDownIcon className="pointer-events-none absolute right-3 top-9 h-5 w-5 text-gray-400" />
// //             </div>

// //             <div className="md:col-span-2">
// //               <label htmlFor="judgmentSummary" className="block text-sm font-medium text-gray-700 mb-1">
// //                 Judgment Summary <span className="text-red-500">*</span>
// //               </label>
// //               <textarea
// //                 id="judgmentSummary"
// //                 name="judgmentSummary"
// //                 value={formData.judgmentSummary}
// //                 onChange={handleChange}
// //                 rows={3}
// //                 required
// //                 placeholder="Court’s judgment summary"
// //                 className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
// //               />
// //             </div>
// //           {/* </div> */}

// //           {/* Incident Location */}
// //           <Section title="Incident Location" icon={<MapPinIcon className="h-6 w-6 text-green-500" />}>
// //             <InputField label="State" name="state" value={formData.incidentLocation.state} onChange={handleChange} placeholder="e.g. Himachal Pradesh" />
// //             <InputField label="District" name="district" value={formData.incidentLocation.district} onChange={handleChange} placeholder="e.g. Shimla" />
// //             <InputField label="Panchayat" name="panchayat" value={formData.incidentLocation.panchayat} onChange={handleChange} placeholder="Panchayat name" />
// //             <InputField label="Village" name="village" value={formData.incidentLocation.village} onChange={handleChange} placeholder="Village name" />
// //           </Section>

// //           {/* File Upload */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">
// //               Attach Documents <span className="text-red-500">*</span>
// //             </label>
// //             <div className="mt-1 flex flex-col items-center px-6 py-8 border-2 border-dashed border-gray-300 rounded-md">
// //               <ArrowUpTrayIcon className="h-10 w-10 text-gray-400" />
// //               <label className="mt-2 text-blue-600 cursor-pointer hover:underline">
// //                 Select files
// //                 <input type="file" className="sr-only" multiple onChange={handleFileChange} required />
// //               </label>
// //               <p className="mt-2 text-xs text-gray-500">PDF, PNG, JPG (Max 5MB each)</p>
// //             </div>
// //             {files.length > 0 && (
// //               <ul className="mt-4 space-y-2">
// //                 {files.map((f, i) => (
// //                   <li key={i} className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded text-sm text-gray-700">
// //                     {f.name}
// //                     <button type="button" onClick={() => removeFile(i)} className="text-red-500">
// //                       <XCircleIcon className="h-5 w-5" />
// //                     </button>
// //                   </li>
// //                 ))}
// //               </ul>
// //             )}
// //           </div>

// //           {/* Submit */}
// //           <button
// //             type="submit"
// //             className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 transition"
// //           >
// //             Submit Case
// //           </button>

// //         </form>
// //       </div>
// //     </div>
// //   )
// // }

// // export default CreateCase



import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    DocumentTextIcon,
    CalendarIcon,
    MapPinIcon,
    ArrowUpTrayIcon,
    InformationCircleIcon,
    XCircleIcon,
    ChevronDownIcon,
    UserIcon
} from '@heroicons/react/24/outline';

// Section wrapper component
const Section = ({ title, icon, children }) => (
    <fieldset className="pt-6 border-t border-gray-200 space-y-4">
        <legend className="flex items-center gap-2 text-xl font-semibold text-gray-900">
            {icon}
            {title}
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
    </fieldset>
);

// Input field component
const InputField = ({
    label,
    name,
    value,
    onChange,
    type = 'text',
    required = true,
    placeholder = '',
    hidden = false
}) => (
    <div className={hidden ? 'hidden' : ''}>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
            {label}{required && <span className="text-red-500">*</span>}
        </label>
        <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            required={required}
            placeholder={placeholder}
            className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
        />
    </div>
);

const CreateCase = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        incidentDate: '',
        incidentLocation: {
            state: '',
            district: '',
            panchayat: '',
            village: '',
            latitude: 0,
            longitude: 0
        },
        caseType: '',
        judgmentSummary: '',
        victimName: '',
        victimAddress: '',
        victimPhone: '',
        victimEmail: '',
        accusedName: '',
        accusedDetails: '',
        accusedAddress: '',
        accusedPhone: '',
        accusedEmail: '',
        status: 'OPEN',
    });
    const [files, setFiles] = useState([]);
    const [caseId, setCaseId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                ({ coords }) => {
                    setFormData(prev => ({
                        ...prev,
                        incidentLocation: {
                            ...prev.incidentLocation,
                            latitude: coords.latitude,
                            longitude: coords.longitude
                        }
                    }));
                },
                () => console.warn('Geolocation access denied or unavailable.')
            );
        }
    }, []);

    const caseTypeOptions = [
        { v: 'CRIMINAL', l: 'Criminal' },
        { v: 'CIVIL', l: 'Civil' },
        { v: 'FAMILY', l: 'Family' },
        { v: 'CORPORATE', l: 'Corporate' },
        { v: 'PROPERTY', l: 'Property' },
        { v: 'DIVORCE', l: 'Divorce' },
        { v: 'DOMESTIC_VIOLENCE', l: 'Domestic Violence' },
        { v: 'MURDER', l: 'Murder' },
        { v: 'THEFT', l: 'Theft' },
        { v: 'CONSTITUTIONAL', l: 'Constitutional' },
        { v: 'TERRORISM', l: 'Terrorism' }
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('incidentLocation.')) {
            const locationKey = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                incidentLocation: { ...prev.incidentLocation, [locationKey]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleFileChange = (e) => {
        setFiles(Array.from(e.target.files));
    };

    const removeFile = (index) => {
        setFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        
        const payload = {
            ...formData,
            caseType: formData.caseType.toUpperCase(),
            incidentLocation: {
                ...formData.incidentLocation,
                latitude: formData.incidentLocation.latitude || 0,
                longitude: formData.incidentLocation.longitude || 0
            },
            filedByUserId: localStorage.getItem('userId') ? parseInt(localStorage.getItem('userId'), 10) : null
        };

        const formDataToSend = new FormData();
        files.forEach(file => formDataToSend.append('files', file));
        formDataToSend.append('data', new Blob([JSON.stringify(payload)], { 
            type: 'application/json' 
        }));

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post('/api/cases', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                }
            });

            setCaseId(response.data.id);
            // Reset form
            setFormData({
                title: '',
                description: '',
                incidentDate: '',
                incidentLocation: { state: '', district: '', panchayat: '', village: '', latitude: 0, longitude: 0 },
                caseType: '',
                judgmentSummary: '',
                victimName: '',
                victimAddress: '',
                victimPhone: '',
                victimEmail: '',
                accusedName: '',
                accusedDetails: '',
                accusedAddress: '',
                accusedPhone: '',
                accusedEmail: '',
                status: 'OPEN',
            });
            setFiles([]);
        } catch (error) {
            console.error('Error creating case:', error);
            setError(`Failed to create case: ${error.response?.data?.message || error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-2xl shadow-lg">
                    <div className="border-b pb-6">
                        <h2 className="text-3xl font-extrabold flex items-center gap-2">
                            <DocumentTextIcon className="h-8 w-8 text-blue-600" />
                            Register New Case
                        </h2>
                        <p className="mt-2 text-sm text-gray-500 flex items-center gap-1">
                            <InformationCircleIcon className="h-4 w-4 text-blue-400" />
                            Fields marked <span className="text-red-500">*</span> are required.
                        </p>
                    </div>

                    {/* Case Details Section */}
                    <Section title="Case Details" icon={<DocumentTextIcon className="h-6 w-6 text-indigo-500" />}>
                        <InputField label="Case Title" name="title" value={formData.title} onChange={handleChange} placeholder="Enter case title" required />
                        <div className="relative">
                            <label htmlFor="incidentDate" className="block text-sm font-medium text-gray-700 mb-1">
                                Incident Date <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="incidentDate"
                                type="date"
                                name="incidentDate"
                                value={formData.incidentDate}
                                onChange={handleChange}
                                required
                                className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                            />
                            <CalendarIcon className="pointer-events-none absolute right-3 top-9 h-5 w-5 text-gray-400" />
                        </div>
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                required
                                placeholder="Provide a detailed description of the incident"
                                className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                        <div className="relative">
                            <label htmlFor="caseType" className="block text-sm font-medium text-gray-700 mb-1">
                                Case Type <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="caseType"
                                name="caseType"
                                value={formData.caseType}
                                onChange={handleChange}
                                required
                                className="w-full appearance-none rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                            >
                                <option value="">Select a case type</option>
                                {caseTypeOptions.map(option => (
                                    <option key={option.v} value={option.v}>{option.l}</option>
                                ))}
                            </select>
                            <ChevronDownIcon className="pointer-events-none absolute right-3 top-9 h-5 w-5 text-gray-400" />
                        </div>
                        <div>
                            <label htmlFor="judgmentSummary" className="block text-sm font-medium text-gray-700 mb-1">
                                Judgment Summary
                            </label>
                            <textarea
                                id="judgmentSummary"
                                name="judgmentSummary"
                                value={formData.judgmentSummary}
                                onChange={handleChange}
                                rows={3}
                                placeholder="Enter any initial judgment summary if available"
                                className="w-full rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                    </Section>

                    {/* Incident Location Section */}
                    <Section title="Incident Location" icon={<MapPinIcon className="h-6 w-6 text-green-500" />}>
                        <InputField label="State" name="incidentLocation.state" value={formData.incidentLocation.state} onChange={handleChange} required />
                        <InputField label="District" name="incidentLocation.district" value={formData.incidentLocation.district} onChange={handleChange} required />
                        <InputField label="Panchayat" name="incidentLocation.panchayat" value={formData.incidentLocation.panchayat} onChange={handleChange} />
                        <InputField label="Village" name="incidentLocation.village" value={formData.incidentLocation.village} onChange={handleChange} />
                        <InputField type="hidden" name="incidentLocation.latitude" value={formData.incidentLocation.latitude} onChange={handleChange} hidden />
                        <InputField type="hidden" name="incidentLocation.longitude" value={formData.incidentLocation.longitude} onChange={handleChange} hidden />
                    </Section>

                    {/* People Involved Section */}
                    <Section title="People Involved" icon={<UserIcon className="h-6 w-6 text-yellow-500" />}>
                        <InputField label="Victim Name" name="victimName" value={formData.victimName} onChange={handleChange} />
                        <InputField label="Victim Address" name="victimAddress" value={formData.victimAddress} onChange={handleChange} />
                        <InputField type="tel" label="Victim Phone" name="victimPhone" value={formData.victimPhone} onChange={handleChange} />
                        <InputField type="email" label="Victim Email" name="victimEmail" value={formData.victimEmail} onChange={handleChange} />
                        <InputField label="Accused Name" name="accusedName" value={formData.accusedName} onChange={handleChange} />
                        <InputField label="Accused Details" name="accusedDetails" value={formData.accusedDetails} onChange={handleChange} />
                        <InputField label="Accused Address" name="accusedAddress" value={formData.accusedAddress} onChange={handleChange} />
                        <InputField type="tel" label="Accused Phone" name="accusedPhone" value={formData.accusedPhone} onChange={handleChange} />
                        <InputField type="email" label="Accused Email" name="accusedEmail" value={formData.accusedEmail} onChange={handleChange} />
                    </Section>

                    {/* File Upload Section */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Attach Documents
                        </label>
                        <div className="mt-1 flex flex-col items-center px-6 py-8 border-2 border-dashed border-gray-300 rounded-md">
                            <ArrowUpTrayIcon className="h-10 w-10 text-gray-400" />
                            <label htmlFor="fileInput" className="mt-2 text-blue-600 cursor-pointer hover:underline">
                                Select files
                            </label>
                            <input id="fileInput" type="file" className="sr-only" multiple onChange={handleFileChange} />
                            <p className="mt-2 text-xs text-gray-500">PDF, PNG, JPG (Max 5MB each)</p>
                        </div>
                        {files.length > 0 && (
                            <ul className="mt-4 space-y-2">
                                {files.map((file, index) => (
                                    <li key={index} className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded text-sm text-gray-700">
                                        <span>{file.name}</span>
                                        <button type="button" onClick={() => removeFile(index)} className="text-red-500">
                                            <XCircleIcon className="h-5 w-5" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Status and Submit Section */}
                    <div className="pt-6 border-t border-gray-200">
                        <div className="relative mb-6">
                            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                                Case Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                required
                                className="w-full appearance-none rounded-md border-gray-300 shadow-sm px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                            >
                                <option value="OPEN">Open</option>
                                <option value="CLOSED">Closed</option>
                                <option value="PENDING">Pending</option>
                                <option value="IN_PROGRESS">In Progress</option>
                            </select>
                            <ChevronDownIcon className="pointer-events-none absolute right-3 top-9 h-5 w-5 text-gray-400" />
                        </div>

                        {caseId && (
                            <div className="bg-green-100 text-green-800 p-3 rounded-md text-center font-medium mb-4">
                                Case submitted successfully with ID: {caseId}
                            </div>
                        )}
                        {error && (
                            <div className="bg-red-100 text-red-800 p-3 rounded-md text-center font-medium mb-4">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 transition"
                            disabled={loading}
                        >
                            {loading ? 'Submitting...' : 'Submit Case'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateCase;