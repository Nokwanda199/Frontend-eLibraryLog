// src/pages/AddStudentAssistant.jsx
import React, { useState } from "react";
import { UserPlus, Mail } from "lucide-react";
import "../styles/AddStudentAssistant.scss";

function AddStudentAssistant() {
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    studentNumber: "",
    studentEmail: "",
  });

  const [status, setStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Restrict student number to digits only
    if (name === "studentNumber" && !/^\d*$/.test(value)) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, surname, studentNumber, studentEmail } = formData;

    // Required fields check
    if (!name || !surname || !studentNumber || !studentEmail) {
      return setStatus("⚠️ Please fill in all fields.");
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail)) {
      return setStatus("⚠️ Please enter a valid email address.");
    }

    // Student Number validation
    if (studentNumber.length !== 9) {
      return setStatus("⚠️ Student number must contain exactly 9 digits.");
    }

    // Simulate API call
    setTimeout(() => {
      setStatus("✅ Student assistant added successfully!");
      setFormData({
        name: "",
        surname: "",
        studentNumber: "",
        studentEmail: "",
      });
    }, 500);
  };

  return (
    <div className="add-student-assistant-page">
      <h1>Add Student Assistant</h1>
      <p>Register a new student assistant to the system</p>

      <div className="form-container">
        {/* 🧍‍♀️ Personal Details */}
        <h2>Personal Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter name"
                required
              />
            </div>

            <div className="form-group">
              <label>Surname *</label>
              <input
                type="text"
                name="surname"
                value={formData.surname}
                onChange={handleInputChange}
                placeholder="Enter surname"
                required
              />
            </div>
          </div>

          {/* 🎓 Student Information */}
          <h2>Student Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Student Number *</label>
              <input
                type="text"
                name="studentNumber"
                value={formData.studentNumber}
                onChange={handleInputChange}
                placeholder="e.g. 202312345"
                maxLength={9}
                required
              />
            </div>

            <div className="form-group">
              <label>Student Email *</label>
              <div className="input-with-icon">
                <Mail size={16} color="#6b7280" />
                <input
                  type="email"
                  name="studentEmail"
                  value={formData.studentEmail}
                  onChange={handleInputChange}
                  placeholder="student@university.edu"
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            <UserPlus size={18} /> Add Student Assistant
          </button>
        </form>
      </div>

      {status && (
        <p
          className={`status-message ${
            status.startsWith("✅") ? "success" : "error"
          }`}
        >
          {status}
        </p>
      )}
    </div>
  );
}

export default AddStudentAssistant;
