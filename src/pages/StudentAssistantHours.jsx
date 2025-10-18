// src/pages/StudentAssistantHours.jsx
import React, { useState, useEffect } from "react";
import "../styles/StudentAssistantHours.scss";

const mockHoursData = [
  {
    id: 1,
    name: "Alice Johnson",
    hours: 156,
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Bob Williams",
    hours: 182,
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Charlie Brown",
    hours: 145,
    avatar: "https://randomuser.me/api/portraits/men/67.jpg",
  },
  {
    id: 4,
    name: "Diana Prince",
    hours: 198,
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 5,
    name: "Eve Adams",
    hours: 170,
    avatar: "https://randomuser.me/api/portraits/women/26.jpg",
  },
];

function StudentAssistantHours() {
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().substring(0, 7)
  );
  const [hoursData, setHoursData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHoursData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Use the mock data here
        setHoursData(mockHoursData);
      } catch (err) {
        console.error(err);
        setError("Failed to load student assistant hours data.");
      } finally {
        setLoading(false);
      }
    };

    fetchHoursData();
  }, [selectedMonth]);

  const formatMonth = (monthStr) => {
    const [year, month] = monthStr.split("-");
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];
    return `${monthNames[parseInt(month, 10) - 1]} ${year}`;
  };

  const handleMonthChange = (e) => {
    setSelectedMonth(e.target.value);
  };

  if (loading) {
    return (
      <div className="student-assistant-hours-page">
        <div className="page-header">
          <h1>Student Assistant Hours</h1>
        </div>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading student assistant hours...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-assistant-hours-page">
        <div className="page-header">
          <h1>Student Assistant Hours</h1>
        </div>
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="student-assistant-hours-page">
      <div className="page-header">
        <h1>Student Assistant Hours</h1>

        <div className="month-selector">
          <label htmlFor="month-select">Select Month:</label>
          <select
            id="month-select"
            value={selectedMonth}
            onChange={handleMonthChange}
          >
            {[...Array(12)].map((_, i) => {
              const date = new Date();
              date.setMonth(date.getMonth() - i);
              const monthStr = date.toISOString().substring(0, 7);
              return (
                <option key={monthStr} value={monthStr}>
                  {formatMonth(monthStr)}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      <div className="hours-container">
        <div className="hours-header">
          <div className="header-item">ASSISTANT</div>
          <div className="header-item">HOURS WORKED</div>
        </div>

        <div className="hours-list">
          {hoursData.map((assistant) => (
            <div key={assistant.id} className="hours-item">
              <div className="assistant-info">
                <img
                  src={assistant.avatar}
                  alt={assistant.name}
                  className="avatar"
                />
                <span className="assistant-name">{assistant.name}</span>
              </div>
              <div className="hours-value">{assistant.hours} hrs</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StudentAssistantHours;
