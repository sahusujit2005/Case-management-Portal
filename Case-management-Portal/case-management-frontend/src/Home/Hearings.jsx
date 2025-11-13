

import React, { useState, useEffect } from "react";
import axios from "axios";

const Hearing = () => {
  const [hearings, setHearings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCaseDetails = async (caseId, token) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/cases/${caseId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      console.error(`Failed to fetch case ${caseId}:`, err);
      return null;
    }
  };

  useEffect(() => {
    const fetchHearings = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No token found");

        const res = await axios.get("http://localhost:8080/api/hearings/user", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const hearingsData = await Promise.all(
          res.data.map(async (hearing) => {
            const caseDetails = await fetchCaseDetails(hearing.caseId, token);
            return { ...hearing, caseDetails };
          })
        );

        setHearings(hearingsData);
      } catch (err) {
        console.error("Error fetching hearings:", err);
        setError("Failed to load hearings.");
      } finally {
        setLoading(false);
      }
    };

    fetchHearings();
  }, []);

  if (loading) return <p className="text-center mt-6">Loading hearings...</p>;
  if (error) return <p className="text-center text-red-500 mt-6">{error}</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
        Scheduled Hearings
      </h2>
      {hearings.length === 0 ? (
        <p className="text-center text-gray-500">No hearings scheduled.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hearings.map((hearing) => (
            <div
              key={hearing.id}
              className="bg-white rounded-xl shadow-md p-5 border border-gray-200"
            >
              <h3 className="text-lg font-bold text-indigo-800 mb-1 flex items-center gap-2">
                🧾 {hearing.caseDetails?.title || "Untitled Case"}
              </h3>

              <p className="text-xs text-gray-500 mb-2">
                Case ID: <span className="font-mono">{hearing.caseDetails?.id}</span>
              </p>

              <p className="text-sm italic text-gray-600 mb-2">
                {hearing.caseDetails?.description?.slice(0, 60) || "No description provided."}
              </p>

              <div className="text-sm text-gray-700 space-y-2">
                <p>
                  <span className="font-semibold">📌 Type:</span>{" "}
                  <span className="inline-block bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">
                    {hearing.hearingType}
                  </span>
                </p>

                <p>
                  <span className="font-semibold">🗓️ Date & Time:</span>{" "}
                  {new Date(hearing.hearingDate).toLocaleString()}
                </p>

                <p>
                  <span className="font-semibold">📍 Location:</span>{" "}
                  {hearing.location || "Not specified"}
                </p>

                <p>
                  <span className="font-semibold">🏛️ Court:</span>{" "}
                  {hearing.caseDetails?.assignedCourtName || "N/A"}
                </p>

                <p>
                  <span className="font-semibold">📂 Status:</span>{" "}
                  <span className="inline-block bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs">
                    {hearing.caseDetails?.status || "Unknown"}
                  </span>
                </p>

                <div className="border-t pt-2 text-xs text-gray-500">
                  👤 Filed by: {hearing.caseDetails?.filedByEmail}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Hearing;
