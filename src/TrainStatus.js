import React, { useState } from "react";

function TrainStatus() {
  const [trainNo, setTrainNo] = useState("");
  const [data, setData] = useState(null);

  const fetchStatus = async () => {
    try {
      const res = await fetch(
        `http://localhost/train-api/train-status.php?train_no=${trainNo}`
      );
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error("Error fetching train status:", error);
    }
  };

  return (
    <div className="train-status-container">
      <input
        type="text"
        placeholder="Enter Train Number"
        value={trainNo}
        onChange={(e) => setTrainNo(e.target.value)}
      />
      <button onClick={fetchStatus}>Check Status</button>

      {data && (
        <div className="result">
          <p><strong>Train No:</strong> {data.train_no}</p>
          <p><strong>Name:</strong> {data.train_name}</p>
          <p><strong>Status:</strong> {data.status}</p>
          <p><strong>Last Update:</strong> {data.last_update}</p>
        </div>
      )}
    </div>
  );
}

export default TrainStatus;
