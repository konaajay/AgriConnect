import React, { useEffect, useState } from "react";
import ExpertService from "../../services/ExpertService";

export default function QueryHistory({ user }) {
  const [queries, setQueries] = useState([]);

  useEffect(() => {
    if (user) {
      ExpertService.getUserQueries(user.id).then((res) => setQueries(res.data));
    }
  }, [user]);

  if (!user) return <p>Please log in to see your queries.</p>;

  return (
    <div>
      <h2>Your Queries</h2>
      {queries.length === 0 ? (
        <p>No queries yet.</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Response</th>
            </tr>
          </thead>
          <tbody>
            {queries.map((q) => (
              <tr key={q.id}>
                <td>{q.title}</td>
                <td>{q.description}</td>
                <td>{q.status}</td>
                <td>{q.response ? q.response.response : "Pending"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
