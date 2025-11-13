

import React, { useState, useEffect } from "react";
import { 
  DocumentArrowUpIcon, 
  DocumentTextIcon, 
  XMarkIcon,
  PhotoIcon,
  DocumentIcon,
  DocumentArrowDownIcon
} from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

const DocumentManager = () => {
  const [caseId, setCaseId] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [documentName, setDocumentName] = useState("");
  const [documentType, setDocumentType] = useState("AFFIDAVIT");
  const [loading, setLoading] = useState(false);
  const [uploadedDocuments, setUploadedDocuments] = useState([]);
  const [activeTab, setActiveTab] = useState("upload");

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:8080/api/doc", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const documents = await res.json();
          setUploadedDocuments(documents);
        }
      } catch (error) {
        console.error("Error fetching documents:", error);
      }
    };

    fetchDocuments();
  }, []);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    if (file.type.startsWith("image/")) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreview(null);
    }
  }, [file]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  };

  const getFileIcon = (fileType) => {
    if (!fileType) return <DocumentIcon className="h-10 w-10 text-blue-500" />;
    
    if (fileType.startsWith("image/")) {
      return <PhotoIcon className="h-10 w-10 text-blue-500" />;
    }
    if (fileType.includes("pdf")) {
      return <DocumentTextIcon className="h-10 w-10 text-red-500" />;
    }
    if (fileType.includes("word") || fileType.includes("msword")) {
      return <DocumentTextIcon className="h-10 w-10 text-blue-600" />;
    }
    return <DocumentIcon className="h-10 w-10 text-gray-500" />;
  };

  const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      alert("You must be logged in to upload documents.");
      return;
    }

    const formData = new FormData();
    formData.append("caseId", caseId);
    formData.append("userId", userId);
    formData.append("file", file);
    formData.append("documentName", documentName);
    formData.append("documentType", documentType);

    try {
      setLoading(true);
      const res = await fetch("http://localhost:8080/api/doc/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        const result = await res.json();
        alert("✅ Document uploaded successfully!");
        setCaseId("");
        setFile(null);
        setPreview(null);
        setDocumentName("");
        setDocumentType("AFFIDAVIT");
        
        // Refresh documents list
        const docsRes = await fetch("http://localhost:8080/api/doc", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (docsRes.ok) {
          const documents = await docsRes.json();
          setUploadedDocuments(documents);
        }
        setActiveTab("documents");
      } else {
        const error = await res.text();
        alert("❌ Upload failed: " + error);
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("An error occurred while uploading.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/80 backdrop-blur-md border border-blue-100 shadow-xl rounded-2xl overflow-hidden w-full max-w-4xl mx-auto"
      >
        <div className="flex border-b border-gray-200">
          <button
            className={`flex-1 py-4 px-6 font-medium text-center transition ${activeTab === "upload" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("upload")}
          >
            Upload Document
          </button>
          <button
            className={`flex-1 py-4 px-6 font-medium text-center transition ${activeTab === "documents" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("documents")}
          >
            My Documents ({uploadedDocuments.length})
          </button>
        </div>

        <div className="p-6">
          {activeTab === "upload" ? (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <DocumentArrowUpIcon className="h-8 w-8 text-blue-600" />
                <h2 className="text-2xl font-semibold text-gray-800">
                  Upload Legal Document
                </h2>
              </div>

              <form onSubmit={handleUpload} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Case ID
                    </label>
                    <input
                      type="number"
                      value={caseId}
                      onChange={(e) => setCaseId(e.target.value)}
                      required
                      placeholder="Enter case ID"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Document Type
                    </label>
                    <select
                      value={documentType}
                      onChange={(e) => setDocumentType(e.target.value)}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    >
                      <option value="AFFIDAVIT">Affidavit</option>
                      <option value="EVIDENCE">Evidence</option>
                      <option value="COURT_ORDER">Court Order</option>
                      <option value="MEDICAL_REPORT">Medical Report</option>
                      <option value="IDENTITY_PROOF">Identity Proof</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Document Name
                  </label>
                  <input
                    type="text"
                    value={documentName}
                    onChange={(e) => setDocumentName(e.target.value)}
                    required
                    placeholder="e.g. Land Affidavit"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Choose File
                  </label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                    <div className="space-y-1 text-center">
                      {preview ? (
                        <div className="relative">
                          <img
                            src={preview}
                            alt="Preview"
                            className="mx-auto h-32 object-contain"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setFile(null);
                              setPreview(null);
                            }}
                            className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
                          >
                            <XMarkIcon className="h-4 w-4" />
                          </button>
                        </div>
                      ) : file ? (
                        <div className="flex flex-col items-center justify-center">
                          {getFileIcon(file.type)}
                          <p className="mt-2 text-sm text-gray-600">{file.name}</p>
                          <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center">
                          <DocumentArrowUpIcon className="mx-auto h-12 w-12 text-gray-400" />
                          <div className="flex text-sm text-gray-600">
                            <label
                              htmlFor="file-upload"
                              className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none"
                            >
                              <span>Upload a file</span>
                              <input
                                id="file-upload"
                                name="file-upload"
                                type="file"
                                onChange={handleFileChange}
                                required
                                className="sr-only"
                              />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                          </div>
                          <p className="text-xs text-gray-500">
                            PNG, JPG, PDF up to 10MB
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-70"
                >
                  {loading ? (
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  ) : (
                    <>
                      <DocumentArrowUpIcon className="h-5 w-5" />
                      Upload Document
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <DocumentTextIcon className="h-8 w-8 text-blue-600" />
                <h2 className="text-2xl font-semibold text-gray-800">
                  My Documents
                </h2>
              </div>

              {uploadedDocuments.length === 0 ? (
                <div className="text-center py-10">
                  <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-lg font-medium text-gray-900">
                    No documents uploaded yet
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Upload your first document to get started.
                  </p>
                  <button
                    onClick={() => setActiveTab("upload")}
                    className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                  >
                    Upload Document
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {uploadedDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition"
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          {doc.fileType?.startsWith("image/") ? (
                            <div className="h-16 w-16 rounded-md overflow-hidden">
                              <img
                                src={`http://localhost:8080${doc.filePath}`}
                                alt={doc.documentName}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="h-16 w-16 rounded-md bg-gray-100 flex items-center justify-center">
                              {getFileIcon(doc.fileType)}
                            </div>
                          )}
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-medium text-gray-900">
                              {doc.documentName}
                            </h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {doc.type}
                            </span>
                          </div>
                          <p className="text-sm text-gray-500 mt-1">
                            Uploaded on {new Date(doc.uploadedAt).toLocaleDateString()} • Case ID: {doc.caseEntity?.id || 'N/A'}
                          </p>
                          <div className="mt-2 flex items-center text-sm text-gray-500">
                            <span>
                              {doc.uploadedBy?.name || 'Unknown'} • {formatFileSize(doc.fileSize || 0)}
                            </span>
                          </div>
                          {doc.filePath && (
                            <div className="mt-3">
                              <a
                                href={`http://localhost:8080${doc.filePath}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500"
                              >
                                <DocumentArrowDownIcon className="h-4 w-4 mr-1" />
                                Download Document
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default DocumentManager;