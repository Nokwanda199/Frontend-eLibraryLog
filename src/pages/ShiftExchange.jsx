// src/pages/ShiftExchange.jsx
import React, { useState } from "react";
import { ArrowLeftRight, Send, User, Calendar, FileText } from "lucide-react";
import "../styles/ShiftExchange.scss";

function ShiftExchange() {
  const [currentShift, setCurrentShift] = useState("");
  // Remove requestedShift since exchange is to all students, not specific shift
  // const [requestedShift, setRequestedShift] = useState("");
  const [reason, setReason] = useState("");
  const [selectedReason, setSelectedReason] = useState("");
  const [status, setStatus] = useState("");

  const validReasons = [
    "Medical Appointment",
    "Family Commitment",
    "Academic Engagement",
    "Personal Emergency",
    "Other"
  ];

  // We'll mock exchange requests as if they were submitted by students
  const [exchangeRequests, setExchangeRequests] = useState([
    {
      id: 1,
      name: "John Doe",
      status: "Pending",
      myShift: "Monday, 9:00 AM - 12:00 PM",
      reason: "Medical Appointment"
    },
    {
      id: 2,
      name: "Jane Smith",
      status: "Approved",
      myShift: "Tuesday, 1:00 PM - 4:00 PM",
      reason: "Family Commitment"
    }
  ]);

  const handleSendRequest = (e) => {
    e.preventDefault();

    if (!currentShift || (!selectedReason && selectedReason !== "Other")) {
      return setStatus("Please fill in all required fields.");
    }

    let finalReason = selectedReason === "Other" ? reason : selectedReason;

    if (!finalReason) {
      return setStatus("Please provide a reason for your shift request.");
    }

    // Simulate adding new request to the list
    const newRequest = {
      id: exchangeRequests.length + 1,
      name: "You", // or fetch real username if available
      status: "Pending",
      myShift: currentShift,
      reason: finalReason
    };

    setExchangeRequests([...exchangeRequests, newRequest]);

    setStatus("✅ Request sent successfully!");
    setCurrentShift("");
    setSelectedReason("");
    setReason("");
  };

  return (
    <div className="shift-exchange-page">
      <h1>Shift Exchange</h1>
      <p>Request to exchange your shift. Your request will be visible to all students.</p>

      <div className="exchange-container">
        {/* Left Card: New Exchange Request */}
        <div className="new-request-card">
          <h2><ArrowLeftRight size={20} /> New Exchange Request</h2>

          <form onSubmit={handleSendRequest}>
            <div className="form-group">
              <label>My Current Shift</label>
              <select
                value={currentShift}
                onChange={(e) => setCurrentShift(e.target.value)}
                required
              >
                <option value="">Select your shift</option>
                <option value="Monday, 9:00 AM - 12:00 PM">Monday, 9:00 AM - 12:00 PM</option>
                <option value="Tuesday, 1:00 PM - 4:00 PM">Tuesday, 1:00 PM - 4:00 PM</option>
                <option value="Wednesday, 2:00 PM - 5:00 PM">Wednesday, 2:00 PM - 5:00 PM</option>
                <option value="Thursday, 8:00 AM - 11:00 AM">Thursday, 8:00 AM - 11:00 AM</option>
                <option value="Friday, 10:00 AM - 1:00 PM">Friday, 10:00 AM - 1:00 PM</option>
              </select>
            </div>

            {/* Remove requestedShift input */}

            <div className="form-group">
              <label>Reason for Shift Request</label>
              <select
                value={selectedReason}
                onChange={(e) => setSelectedReason(e.target.value)}
                required
              >
                <option value="">Select reason</option>
                {validReasons.map((r, idx) => (
                  <option key={idx} value={r}>{r}</option>
                ))}
              </select>
            </div>

            {selectedReason === "Other" && (
              <div className="form-group">
                <label>Specify Reason</label>
                <textarea
                  placeholder="Type your reason here..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows="3"
                  required
                />
              </div>
            )}

            <button type="submit" className="send-request-btn">
              <Send size={18} /> Send Request
            </button>
          </form>
        </div>

        {/* Right Card: Exchange Requests */}
        <div className="requests-card">
          <h2><User size={20} /> Exchange Requests</h2>

          {exchangeRequests.length === 0 ? (
            <p className="no-requests">No exchange requests yet.</p>
          ) : (
            <div className="requests-list">
              {exchangeRequests.map((req) => (
                <div key={req.id} className={`request-item ${req.status.toLowerCase()}`}>
                  <div className="request-header">
                    <span className="request-name">From: {req.name}</span>
                    <span className={`status-badge ${req.status.toLowerCase()}`}>{req.status}</span>
                  </div>
                  <div className="shift-details">
                    <div className="shift-row">
                      <Calendar size={16} />
                      <span>Shift: {req.myShift}</span>
                    </div>
                    <div className="shift-row">
                      <FileText size={16} />
                      <span>Reason: {req.reason}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {status && <p className={`status ${status.startsWith("✅") ? "success" : "error"}`}>{status}</p>}
    </div>
  );
}

export default ShiftExchange;
