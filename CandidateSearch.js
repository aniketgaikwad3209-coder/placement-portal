import React, { useState, useEffect } from 'react';
import { FaSearch, FaUserGraduate, FaMapMarkerAlt, FaGraduationCap, FaBriefcase, FaSpinner } from 'react-icons/fa';
import axios from 'axios';

const CandidateSearch = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    skills: '',
    education: '',
    minExperience: '',
    maxExperience: ''
  });

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = async () => {
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });

      const response = await axios.get(`/api/search/candidates?${params}`);
      setCandidates(response.data);
    } catch (error) {
      setError('Failed to search candidates');
    } finally {
      setLoading(false);
    }
  };

  const handleContact = (candidate) => {
    alert(`Contact information for ${candidate.name}:\nEmail: ${candidate.email}\nPhone: ${candidate.phone || 'Not provided'}`);
  };

  return (
    <div className="container p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Find Your Perfect Candidate</h1>
        <p className="text-lg text-gray-600">
          Search through our database of talented students and filter by skills, education, and experience
        </p>
      </div>

      {/* Search Filters */}
      <div className="search-filters">
        <h3 className="text-lg font-semibold mb-4">Search Criteria</h3>
        <div className="filters-grid">
          <div className="form-group">
            <label className="form-label">Skills</label>
            <input
              type="text"
              name="skills"
              value={filters.skills}
              onChange={handleFilterChange}
              className="form-input"
              placeholder="e.g., JavaScript, Python, React"
            />
            <small className="text-gray-500">Separate skills with commas</small>
          </div>

          <div className="form-group">
            <label className="form-label">Education Level</label>
            <select
              name="education"
              value={filters.education}
              onChange={handleFilterChange}
              className="form-input"
            >
              <option value="">Any Education Level</option>
              <option value="High School">High School</option>
              <option value="Bachelor's Degree">Bachelor's Degree</option>
              <option value="Master's Degree">Master's Degree</option>
              <option value="PhD">PhD</option>
              <option value="Diploma">Diploma</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Min Experience (Years)</label>
            <input
              type="number"
              name="minExperience"
              value={filters.minExperience}
              onChange={handleFilterChange}
              className="form-input"
              min="0"
              max="50"
              placeholder="0"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Max Experience (Years)</label>
            <input
              type="number"
              name="maxExperience"
              value={filters.maxExperience}
              onChange={handleFilterChange}
              className="form-input"
              min="0"
              max="50"
              placeholder="10"
            />
          </div>
        </div>

        <div className="text-center mt-6">
          <button
            onClick={handleSearch}
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <FaSearch />
                Search Candidates
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">
          {candidates.length} {candidates.length === 1 ? 'Candidate' : 'Candidates'} Found
        </h3>
      </div>

      {error && (
        <div className="text-center p-4">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {candidates.length === 0 && !loading && !error ? (
        <div className="text-center p-8">
          <FaUserGraduate className="text-4xl text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No candidates found matching your criteria</p>
          <p className="text-sm text-gray-500 mt-2">Try adjusting your search filters</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {candidates.map(candidate => (
            <div key={candidate.id} className="job-card">
              <div className="job-header">
                <div>
                  <h3 className="job-title">{candidate.name}</h3>
                  <p className="job-company">
                    <FaUserGraduate className="inline mr-2" />
                    {candidate.education}
                  </p>
                </div>
                <div className="text-right">
                  <span className="badge badge-primary">
                    {candidate.experience} {candidate.experience === 1 ? 'year' : 'years'} exp
                  </span>
                </div>
              </div>

              <div className="job-meta">
                <span className="flex items-center text-sm text-gray-600">
                  <FaGraduationCap className="mr-2" />
                  {candidate.education}
                </span>
                <span className="flex items-center text-sm text-gray-600">
                  <FaBriefcase className="mr-2" />
                  {candidate.experience} {candidate.experience === 1 ? 'year' : 'years'} experience
                </span>
                {candidate.phone && (
                  <span className="flex items-center text-sm text-gray-600">
                    <FaMapMarkerAlt className="mr-2" />
                    Contact: {candidate.phone}
                  </span>
                )}
              </div>

              {candidate.skills && candidate.skills.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill, index) => (
                      <span key={index} className="badge badge-primary">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="job-actions">
                <button
                  onClick={() => handleContact(candidate)}
                  className="btn btn-primary"
                >
                  <FaUserGraduate />
                  Contact Candidate
                </button>
                
                {candidate.resumePath && (
                  <button
                    onClick={() => window.open(`/uploads/${candidate.resumePath}`, '_blank')}
                    className="btn btn-secondary"
                  >
                    View Resume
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

export default CandidateSearch;
