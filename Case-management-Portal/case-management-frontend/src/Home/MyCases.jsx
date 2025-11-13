


import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { FolderIcon } from '@heroicons/react/24/outline';
import Skeleton from 'react-loading-skeleton'; // Optional, for skeleton loading

const MyCases = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [documentUrls, setDocumentUrls] = useState({});

  const fetchDocumentData = useCallback(async (docId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Authentication token not found.');
      return null;
    }
    try {
      const response = await axios.get(`http://localhost:8080/api/documents/${docId}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob',
      });
      const blob = new Blob([response.data], { type: response.headers['content-type'] });
      return URL.createObjectURL(blob);
    } catch (error) {
      console.error('Error fetching document:', error);
      return null;
    }
  }, []);

  // Fetch cases with documents
  useEffect(() => {
    const fetchCases = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('No token found');
        }

        const response = await axios.get('http://localhost:8080/api/cases/by-user', {
          headers: { Authorization: `Bearer ${token}` }
        });

        const casesWithDetails = await Promise.all(
          response.data.map(async (caseItem) => {
            try {
              const docsResponse = await axios.get(`http://localhost:8080/api/documents/case/${caseItem.id}`, {
                headers: { Authorization: `Bearer ${token}` }
              });

              return {
                ...caseItem,
                documents: docsResponse.data,
              };
            } catch (error) {
              console.error('Error fetching case details:', error);
              return {
                ...caseItem,
                documents: [],
              };
            }
          })
        );

        setCases(casesWithDetails);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load cases. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, []);

  // Fetch document URLs only when necessary
  useEffect(() => {
    const loadDocumentUrls = async () => {
      const urls = {};
      for (const caseItem of cases) {
        if (caseItem.documents) {
          for (const doc of caseItem.documents) {
            if (doc && doc.id && !urls[doc.id]) {
              const url = await fetchDocumentData(doc.id);
              if (url) {
                urls[doc.id] = url;
              }
            }
          }
        }
      }
      setDocumentUrls(urls);
    };
    if (!loading && cases.length > 0) {
      loadDocumentUrls();
    }
  }, [cases, fetchDocumentData, loading]);

  const getDocumentContent = (doc) => {
    if (!doc || !doc.id) {
      return <span>⚠️ Document has no ID</span>;
    }
    const documentUrl = documentUrls[doc.id];
    const isImage = doc.fileType?.startsWith('image/');
    const fileExtension = doc.fileType?.split('/')[1]?.toUpperCase() || 'FILE';

    if (isImage) {
      return documentUrl ? (
        <img
          src={documentUrl}
          alt={doc.fileName}
          className="w-12 h-12 object-cover mr-3 rounded border"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
          }}
        />
      ) : (
        <div className="w-12 h-12 mr-3 flex items-center justify-center bg-gray-100 rounded">
          <span className="text-xs font-medium text-gray-500">{fileExtension}</span>
        </div>
      );
    } else {
      return (
        <div className="w-12 h-12 mr-3 flex items-center justify-center bg-gray-100 rounded">
          <span className="text-xs font-medium text-gray-500">{fileExtension}</span>
        </div>
      );
    }
  };

  if (loading) return <p className="text-center text-lg mt-6">Loading cases...</p>;
  if (error) return <p className="text-center text-red-500 mt-6">{error}</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center">My Cases</h2>
      {cases.length === 0 ? (
        <p className="text-center">No cases found.</p>
      ) : (
        <div className="grid gap-6">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-indigo-700 mb-2">
                Case Title: {caseItem.title}
              </h3>
              <p className="mb-4 text-sm text-gray-600 italic">
                Case Type: {caseItem.caseType} | Status: {caseItem.status}
              </p>

              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Description</h4>
                  <p>{caseItem.description}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Location</h4>
                  <p>{caseItem.locationSummary}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Filed Date</h4>
                  <p>{caseItem.filedDate}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Incident Date</h4>
                  <p>{caseItem.incidentDate}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Assigned Court</h4>
                  <p>{caseItem.assignedCourtName}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Case Status</h4>
                  <p>{caseItem.status}</p>
                </div>
              </div>

              <div className="mt-6 border-t pt-4 grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-indigo-600 mb-1">Victim Info</h4>
                  <p>
                    <strong>Name:</strong> {caseItem.victimName}
                  </p>
                  <p>
                    <strong>Email:</strong> {caseItem.victimEmail}
                  </p>
                  <p>
                    <strong>Phone:</strong> {caseItem.victimPhone}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-red-600 mb-1">Accused Info</h4>
                  <p>
                    <strong>Name:</strong> {caseItem.accusedName}
                  </p>
                  <p>
                    <strong>Email:</strong> {caseItem.accusedEmail}
                  </p>
                  <p>
                    <strong>Phone:</strong> {caseItem.accusedPhone}
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t pt-4 text-sm">
                <h4 className="font-semibold text-gray-700 mb-1">Filed By</h4>
                <p>
                  <strong>User Email:</strong> {caseItem.filedByEmail}
                </p>
              </div>

              {caseItem.documents && caseItem.documents.length > 0 && (
                <div className="border-t pt-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <FolderIcon className="h-5 w-5 text-teal-500" />
                    Case Documents
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {caseItem.documents.map((doc) => {
                      return (
                        <div
                          key={doc.id}
                          className="flex items-center p-2.5 rounded-lg border hover:bg-gray-50 transition-colors"
                        >
                          {getDocumentContent(doc)}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-700 truncate">{doc.fileName}</p>
                            <p className="text-xs text-gray-500">
                              {Math.round(doc.fileSize / 1024)} KB •
                              {doc.fileType?.split('/')[1]?.toUpperCase() || 'File'}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCases;
