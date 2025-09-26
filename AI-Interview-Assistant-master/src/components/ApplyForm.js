import React, { useState } from 'react';
import axios from 'axios';
import '../App.css';
import { useNavigate } from 'react-router-dom';

function ApplyForm() {
  const [formData, setFormData] = useState({
    position: '',
    experience: '',
    successEnvironment: '',
    reasonForRole: '',
    additionalInfo: '',
    cv: null,
    yearsExperience: '',
  });
  const [showQuestions, setShowQuestions] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [answers, setAnswers] = useState(Array(10).fill(''));
  const [score, setScore] = useState(0);

  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAnswerChange = (index, value) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index] = value;
    setAnswers(updatedAnswers);
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      cv: e.target.files[0],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setShowQuestions(true);
    setSelectedPosition(formData.position);
    setFormSubmitted(true);
  };

  const handleQuestionSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost/submit-answer.php', {
        position: selectedPosition,
        answers: answers,
      });
      console.log(response.data);

      const calculatedScore = response.data.score;
      alert(`Congratulations! Your score is ${calculatedScore}. You are now eligible for the Behavioral Screening Test.`);


      navigate('/behavioral-test'); 
    } catch (error) {
      console.error('There was an error!', error);
    }
  };
  const getPositionQuestions = (position) => {
    switch (position) {
      case 'Full Stack Developer':
        return [
          'What frameworks are you comfortable working with for full-stack development?',
          'How do you handle both front-end and back-end development in a project?',
          'Describe a challenging full-stack development project you worked on.',
          'Which database technologies have you used?',
          'What is your experience with RESTful APIs?',
          'How do you ensure cross-browser compatibility?',
          'How do you stay updated with the latest full-stack development trends?',
          'What version control systems are you familiar with?',
          'Explain a situation where you had to troubleshoot a front-end issue.',
          'What testing frameworks do you use for full-stack applications?',
        ];
      case 'Backend Developer':
        return [
          'What are the most important principles in backend development?',
          'How do you manage databases in backend development?',
          'Can you explain your experience with cloud services like AWS or Azure?',
          'Describe an instance where you had to optimize backend performance.',
          'What is your experience with microservices architecture?',
          'Explain how you handle authentication and security in backend applications.',
          'What is your experience with RESTful and GraphQL APIs?',
          'What languages and frameworks are you proficient in for backend development?',
          'How do you handle logging and error tracking in backend services?',
          'What is your approach to handling concurrent requests in a backend system?',
        ];
      case 'DevOps':
        return [
          'What tools do you use for continuous integration and continuous deployment (CI/CD)?',
          'Describe your experience with cloud infrastructure, such as AWS, Azure, or GCP.',
          'How do you monitor and maintain the health of a production environment?',
          'What automation tools are you familiar with?',
          'Explain your experience with containerization (e.g., Docker) and orchestration (e.g., Kubernetes).',
          'How do you handle version control for infrastructure code?',
          'What is your approach to disaster recovery and high availability?',
          'How do you ensure the security of the deployed systems?',
          'Describe a time you had to troubleshoot a production issue.',
          'What is your experience with infrastructure as code (e.g., Terraform, CloudFormation)?',
        ];
      case 'Product Manager':
        return [
          'What strategies do you use to prioritize product features?',
          'How do you gather user feedback for product development?',
          'Describe a challenging product launch you have managed.',
          'How do you handle conflicts between stakeholders and teams?',
          'What is your approach to defining product roadmaps?',
          'How do you measure product success?',
          'What tools do you use for product management and tracking?',
          'How do you ensure a product meets market demands?',
          'Describe your experience with agile methodologies.',
          'How do you handle product pivots and changes in direction?',
        ];
      case 'Cybersecurity':
        return [
          'What are the most common security threats you encounter?',
          'How do you stay updated with the latest security vulnerabilities?',
          'Describe your experience with firewall configuration and management.',
          'How do you handle incident response and mitigation?',
          'What encryption methods do you recommend for data security?',
          'How do you ensure compliance with security standards and regulations?',
          'What tools do you use for penetration testing and vulnerability scanning?',
          'Explain your approach to identity and access management (IAM).',
          'How do you protect against social engineering attacks?',
          'Describe a time you successfully thwarted a security breach.',
        ];
      case 'AI Developer':
        return [
          'What machine learning frameworks are you familiar with?',
          'How do you handle large datasets for training AI models?',
          'What is your experience with deep learning and neural networks?',
          'How do you evaluate the performance of an AI model?',
          'What is your approach to model interpretability?',
          'How do you ensure the ethical use of AI?',
          'What tools do you use for data preprocessing and feature engineering?',
          'How do you handle overfitting and underfitting in AI models?',
          'Describe a challenging AI project you worked on.',
          'How do you stay updated with the latest trends in AI development?',
        ];
      default:
        return [];
    }
  };

  return (
    <section className="apply-form">
      <div className="form-content">
        <h1 className="form-title">
          {formSubmitted ? 'Start Your Test' : 'Apply for a Position'}
        </h1>

        {!formSubmitted ? (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Position:</label>
              <select
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
              >
                <option value="">Select Position</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="DevOps">DevOps</option>
                <option value="Product Manager">Product Manager</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="AI Developer">AI Developer</option>
              </select>
            </div>

            <div className="form-group">
              <label>Do you have at least 3 years of experience for the position you are applying?</label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
              >
                <option value="">Select Option</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div className="form-group">
              <label>How many years of working experience do you have?</label>
              <input
                type="number"
                name="yearsExperience"
                value={formData.yearsExperience}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Describe the working environment or culture, and the management style in which you have experienced the most success:</label>
              <textarea
                name="successEnvironment"
                value={formData.successEnvironment}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Why do you want the role?</label>
              <textarea
                name="reasonForRole"
                value={formData.reasonForRole}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>List any other information that you feel is relevant to this role:</label>
              <textarea
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Upload Your CV:</label>
              <input
                type="file"
                name="cv"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="form-group">
              <button type="submit">Submit Application</button>
            </div>
          </form>
        ) : (
          <div className="position-questions">
            <h2>Answer these questions for the {selectedPosition} position:</h2>
            <form onSubmit={handleQuestionSubmit}>
              {getPositionQuestions(selectedPosition).map((question, index) => (
                <div key={index} className="form-group">
                  <label>{question}</label>
                  <textarea
                    value={answers[index]}
                    onChange={(e) => handleAnswerChange(index, e.target.value)}
                    style={{ width: '100%', height: '80px' }}
                    required
                  />
                </div>
              ))}
              <div className="form-group">
                <button type="submit">Submit Answers</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

export default ApplyForm;