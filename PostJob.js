import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBriefcase, FaSpinner, FaPlus } from 'react-icons/fa';
import axios from 'axios';

const PostJob = ({ currentUser }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requirements: '',
    type: 'full-time',
    location: '',
    salary: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const jobData = {
        ...formData,
        companyId: currentUser.id,
        requirements: formData.requirements.split(',').map(req => req.trim()).filter(req => req)
      };

      await axios.post('/api/jobs', jobData);
      alert('Job posted successfully!');
      navigate('/company/dashboard');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to post job. Please try again.');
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
                <FaBriefcase />
              </div>
              <h1 className="text-2xl font-bold">Post a New Job</h1>
              <p className="text-gray-600">Create a job listing to attract talented candidates</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Job Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="form-input"
                required
                placeholder="e.g., Software Engineer, Marketing Intern"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="form-input form-textarea"
                required
                rows="5"
                placeholder="Describe the role, responsibilities, and what makes this position exciting..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Requirements</label>
              <input
                type="text"
                name="requirements"
                value={formData.requirements}
                onChange={handleInputChange}
                className="form-input"
                placeholder="e.g., JavaScript, React, 2+ years experience"
              />
              <small className="text-gray-500">Separate requirements with commas</small>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Job Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                >
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="internship">Internship</option>
                  <option value="contract">Contract</option>
                  <option value="freelance">Freelance</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="e.g., New York, Remote, London"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Salary Range</label>
              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleInputChange}
                className="form-input"
                placeholder="e.g., $50,000 - $70,000, Competitive, Negotiable"
              />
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
                    Posting Job...
                  </>
                ) : (
                  <>
                    <FaPlus />
                    Post Job
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={() => navigate('/company/dashboard')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">
              Need help? Contact our support team or check out our{' '}
              <button 
                onClick={() => navigate('/jobs')}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                job posting guidelines
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
