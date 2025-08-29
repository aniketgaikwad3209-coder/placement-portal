import React, { useState, useEffect } from 'react';
import { FaBriefcase, FaMapMarkerAlt, FaClock, FaDollarSign, FaBuilding, FaSpinner } from 'react-icons/fa';
import axios from 'axios';

const JobBoard = ({ userType, currentUser }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    location: '',
    industry: ''
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await axios.get('/api/jobs');
      setJobs(response.data);
    } catch (error) {
      setError('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const filteredJobs = jobs.filter(job => {
    if (filters.type && job.type !== filters.type) return false;
    if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.industry && !job.industry?.toLowerCase().includes(filters.industry.toLowerCase())) return false;
    return true;
  });

  const handleApply = async (jobId) => {
    if (!currentUser) {
      alert('Please register as a student to apply for jobs');
      return;
    }

    try {
      const coverLetter = prompt('Please write a brief cover letter explaining why you\'re interested in this position:');
      if (!coverLetter) return;

      await axios.post(`/api/jobs/${jobId}/apply`, {
        studentId: currentUser.id,
        coverLetter
      });

      alert('Application submitted successfully!');
      fetchJobs(); // Refresh jobs to show updated status
    } catch (error) {
      alert('Failed to submit application. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="container text-center p-8">
        <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
        <p>Loading jobs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container text-center p-8">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="container p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Find Your Next Opportunity</h1>
        <p className="text-lg text-gray-600">Browse through hundreds of jobs and internships from top companies</p>
      </div>

      {/* Filters */}
      <div className="search-filters">
        <h3 className="text-lg font-semibold mb-4">Filter Jobs</h3>
        <div className="filters-grid">
          <div className="form-group">
            <label className="form-label">Job Type</label>
            <select
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              className="form-input"
            >
              <option value="">All Types</option>
              <option value="internship">Internship</option>
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="contract">Contract</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              type="text"
              name="location"
              value={filters.location}
              onChange={handleFilterChange}
              className="form-input"
              placeholder="Enter location"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Industry</label>
            <input
              type="text"
              name="industry"
              value={filters.industry}
              onChange={handleFilterChange}
              className="form-input"
              placeholder="Enter industry"
            />
          </div>
        </div>
      </div>

      {/* Jobs List */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">
          {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Found
        </h3>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="text-center p-8">
          <FaBriefcase className="text-4xl text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No jobs found matching your criteria</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredJobs.map(job => (
            <div key={job.id} className="job-card">
              <div className="job-header">
                <div>
                  <h3 className="job-title">{job.title}</h3>
                  <p className="job-company">
                    <FaBuilding className="inline mr-2" />
                    {job.companyName || 'Company Name'}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`badge ${job.type === 'internship' ? 'badge-primary' : 'badge-success'}`}>
                    {job.type}
                  </span>
                </div>
              </div>

              <div className="job-meta">
                <span className="flex items-center text-sm text-gray-600">
                  <FaMapMarkerAlt className="mr-2" />
                  {job.location}
                </span>
                <span className="flex items-center text-sm text-gray-600">
                  <FaClock className="mr-2" />
                  Posted {new Date(job.createdAt).toLocaleDateString()}
                </span>
                {job.salary && (
                  <span className="flex items-center text-sm text-gray-600">
                    <FaDollarSign className="mr-2" />
                    {job.salary}
                  </span>
                )}
              </div>

              <p className="job-description">{job.description}</p>

              {job.requirements && job.requirements.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Requirements:</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map((req, index) => (
                      <span key={index} className="badge badge-primary">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="job-actions">
                {userType === 'student' && currentUser ? (
                  <button
                    onClick={() => handleApply(job.id)}
                    className="btn btn-primary"
                  >
                    <FaBriefcase />
                    Apply Now
                  </button>
                ) : (
                  <button
                    onClick={() => alert('Please register as a student to apply for jobs')}
                    className="btn btn-secondary"
                  >
                    <FaBriefcase />
                    Register to Apply
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobBoard;
