import React, { useEffect, useState } from "react";
import ExpertService from "../services/ExpertService";
import { useAuth } from "../context/AuthContext";
import "./ExpertDashboard.css";

export default function ExpertDashboard() {
  const { user } = useAuth(); // logged-in expert
  const [queries, setQueries] = useState([]);
  const [responses, setResponses] = useState({}); // per-query response state

  // Fetch pending queries on mount
  useEffect(() => {
    ExpertService.getAllQueries() // can replace with getPendingQueries() if backend supports
      .then((res) => setQueries(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Handle typing response per query
  const handleResponseChange = (queryId, value) => {
    setResponses((prev) => ({ ...prev, [queryId]: value }));
  };

  // Submit response for a query
  const handleRespond = (queryId) => {
    const responseText = responses[queryId];
    if (!responseText) return alert("Enter a response");

    const dto = { queryId, response: responseText };

    ExpertService.respondToQuery(user.id, dto)
      .then(() => {
        alert("Response submitted!");
        // Remove answered query from dashboard
        setQueries((prev) => prev.filter((q) => q.id !== queryId));
        setResponses((prev) => {
          const newState = { ...prev };
          delete newState[queryId];
          return newState;
        });
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to submit response");
      });
  };

  return (
    <div className="expert-dashboard">
      <h2>Expert Dashboard</h2>
      {queries.length === 0 && <p>No pending queries.</p>}

      {queries.map((q) => (
        <div key={q.id} className="query-card">
          <h4>{q.title}</h4>
          <p>{q.description}</p>

          <p>
            <b>Farmer:</b> {q.user ? `${q.user.firstName} ${q.user.lastName}` : q.guestName || "Guest"}
          </p>

          {q.images && q.images.length > 0 && (
            <div className="query-images">
              {q.images.map((img, idx) => (
                <img
                  key={idx}
                  src={`http://localhost:3130/uploads/project/queries/${img}`}
                  alt={`Query ${q.id} - ${idx}`}
                />
              ))}
            </div>
          )}

          <textarea
            placeholder="Type your response here..."
            value={responses[q.id] || ""}
            onChange={(e) => handleResponseChange(q.id, e.target.value)}
          />
          <button onClick={() => handleRespond(q.id)}>Submit Response</button>
        </div>
      ))}
    </div>
  );
}
