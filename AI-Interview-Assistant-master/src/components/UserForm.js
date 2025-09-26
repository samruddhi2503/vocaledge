import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function UserForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    education: '',
    domainOfInterest: '',
    technicalSkills: '',
    softSkills: '',
  });
  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const navigate = useNavigate(); 

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("username", formData.username);
    data.append("email", formData.email);
    data.append("education", formData.education);
    data.append("domainOfInterest", formData.domainOfInterest);
    data.append("technicalSkills", formData.technicalSkills);
    data.append("softSkills", formData.softSkills);

    // First, submit the form data to the backend
    fetch('http://localhost:5000/generate-questions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        technicalSkills: formData.technicalSkills,
        softSkills: formData.softSkills,
        domainOfInterest: formData.domainOfInterest,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        setGeneratedQuestions(data.questions);
      })
      .catch((error) => {
        console.error("Error generating questions:", error);
        alert("There was an error generating the questions. Please try again.");
      });

    // Submit the form data to your existing PHP backend
    fetch('http://localhost/test_db.php', {
      method: 'POST',
      body: data,
    })
      .then((response) => response.text())
      .then(() => {
        alert("Form submitted successfully");
        setFormData({
          username: '',
          email: '',
          education: '',
          domainOfInterest: '',
          technicalSkills: '',
          softSkills: '',
        });
        navigate('/info'); 
      })
      .catch((error) => {
        console.error("Error submitting form:", error);
        alert("There was an error submitting the form. Please try again.");
      });
  };

  return (
    <div className="form-container">
      <h2>User Information Form</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleInputChange}
          required
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
        />

        <label htmlFor="education">Education Background:</label>
        <input
          type="text"
          id="education"
          name="education"
          value={formData.education}
          onChange={handleInputChange}
          required
        />

        <label htmlFor="domainOfInterest">Domain of Interest:</label>
        <input
          type="text"
          id="domainOfInterest"
          name="domainOfInterest"
          value={formData.domainOfInterest}
          onChange={handleInputChange}
          required
        />

        <label htmlFor="technicalSkills">Technical Skills:</label>
        <textarea
          id="technicalSkills"
          name="technicalSkills"
          value={formData.technicalSkills}
          onChange={handleInputChange}
          required
        />

        <label htmlFor="softSkills">Soft Skills:</label>
        <textarea
          id="softSkills"
          name="softSkills"
          value={formData.softSkills}
          onChange={handleInputChange}
          required
        />

        <button type="submit" className="submit-button">Submit</button>
      </form>

      {generatedQuestions.length > 0 && (
        <div>
          <h3>Generated Interview Questions:</h3>
          <ul>
            {generatedQuestions.map((question, index) => (
              <li key={index}>{question}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default UserForm;
