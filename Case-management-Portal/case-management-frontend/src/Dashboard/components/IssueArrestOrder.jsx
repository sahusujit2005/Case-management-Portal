// import React, { useState } from 'react';
// import axios from 'axios';

// const IssueArrestOrder = () => {
//   const [caseId, setCaseId] = useState('');
//   const [reason, setReason] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleIssue = async () => {
//     const judgeId = localStorage.getItem('userId');
//     if (!judgeId) return alert('Judge not logged in');

//     if (!caseId || !reason) {
//       alert('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await axios.post('/api/arrest-orders/issue', null, {
//         params: {
//           caseId,
//           judgeId,
//           reason,
//         },
//       });

//       alert(`✅ Arrest Order Issued (Order ID: ${res.data.id})`);
//       setCaseId('');
//       setReason('');
//     } catch (err) {
//       console.error(err);
//       alert('❌ Failed to issue arrest order');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-xl mx-auto p-6 mt-8 bg-white rounded shadow">
//       <h2 className="text-xl font-semibold mb-4 text-center">Issue Arrest Order</h2>

//       <div className="mb-4">
//         <label className="block text-sm font-medium mb-1">Case ID</label>
//         <input
//           type="text"
//           value={caseId}
//           onChange={(e) => setCaseId(e.target.value)}
//           className="w-full px-3 py-2 border rounded"
//           placeholder="Enter Case ID"
//         />
//       </div>

//       <div className="mb-4">
//         <label className="block text-sm font-medium mb-1">Reason</label>
//         <textarea
//           value={reason}
//           onChange={(e) => setReason(e.target.value)}
//           className="w-full px-3 py-2 border rounded"
//           rows={3}
//           placeholder="Enter reason for issuing arrest order"
//         ></textarea>
//       </div>

//       <button
//         onClick={handleIssue}
//         disabled={loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
//       >
//         {loading ? 'Issuing...' : 'Issue Arrest Order'}
//       </button>
//     </div>
//   );
// };

// export default IssueArrestOrder;



import React, { useState } from 'react';
import axios from 'axios';
import { Gavel, AlertCircle, Loader2, CheckCircle2 } from 'lucide-react';

const IssueArrestOrder = () => {
  const [caseId, setCaseId] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleIssue = async () => {
    const judgeId = localStorage.getItem('userId');
    if (!judgeId) {
      setError('Judge not logged in');
      return;
    }

    if (!caseId || !reason) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('/api/arrest-orders/issue', null, {
        params: {
          caseId,
          judgeId,
          reason,
        },
      });

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      setCaseId('');
      setReason('');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to issue arrest order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-8 bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="flex items-center justify-center mb-6">
        <Gavel className="h-8 w-8 text-red-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-800">Issue Arrest Warrant</h2>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md flex items-start">
          <AlertCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-md flex items-center">
          <CheckCircle2 className="h-5 w-5 mr-2" />
          <span>Arrest warrant issued successfully!</span>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Case ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={caseId}
            onChange={(e) => setCaseId(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter Case ID"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reason for Arrest <span className="text-red-500">*</span>
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            rows={4}
            placeholder="Provide detailed reason for issuing this arrest warrant..."
          ></textarea>
        </div>

        <div className="pt-2">
          <button
            onClick={handleIssue}
            disabled={loading}
            className={`w-full flex justify-center items-center px-6 py-3 rounded-md text-white font-medium ${
              loading ? 'bg-blue-400' : 'bg-red-600 hover:bg-red-700'
            } transition-colors`}
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Gavel className="h-5 w-5 mr-2" />
                Issue Arrest Warrant
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          <span className="font-medium">Note:</span> This action will generate an official arrest warrant. 
          Please verify all information before submission.
        </p>
      </div>
    </div>
  );
};

export default IssueArrestOrder;