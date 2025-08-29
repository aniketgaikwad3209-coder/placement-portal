import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserGraduate, FaUpload, FaSpinner } from 'react-icons/fa';
import axios from 'axios';

const StudentRegister = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    skills: '',
    experience: ''
  });
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });
      if (resume) {
        formDataToSend.append('resume', resume);
      }

      const response = await axios.post('/api/students/register', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      // Auto-login after successful registration
      onLogin('student', response.data.student);
      navigate('/jobs');
    } catch (error) {
      setError(error.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <div className="card">
          <div className="form-title">
            <div className="text-center mb-4">
              <div className="feature-icon" style={{ margin: '0 auto 20px' }}>
                <FaUserGraduate />
              </div>
              <h1 className="text-2xl font-bold">Student Registration</h1>
              <p className="text-gray-600">Create your profile and get discovered by top companies</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                required
                placeholder="Enter your email address"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Education *</label>
              <select
                name="education"
                value={formData.education}
                onChange={handleInputChange}
                className="form-input"
                required
              >
                <option value="">Select your education level</option>
                <option value="High School">High School</option>
                <option value="Bachelor's Degree">Bachelor's Degree</option>
                <option value="Master's Degree">Master's Degree</option>
                <option value="PhD">PhD</option>
                <option value="Diploma">Diploma</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Skills *</label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                className="form-input"
                required
                placeholder="e.g., JavaScript, Python, React, Data Analysis"
              />
              <small className="text-gray-500">Separate skills with commas</small>
            </div>

            <div className="form-group">
              <label className="form-label">Years of Experience</label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                className="form-input"
                min="0"
                max="50"
                placeholder="0"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Resume/CV</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                  id="resume-upload"
                />
                <label htmlFor="resume-upload" className="cursor-pointer">
                  <FaUpload className="mx-auto text-3xl text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">
                    {resume ? resume.name : 'Click to upload resume (PDF, DOC, DOCX)'}
                  </p>
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Creating Profile...
                  </>
                ) : (
                  <>
                    <FaUserGraduate />
                    Create Profile
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button 
                onClick={() => navigate('/')}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Go back to home
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentRegister;
