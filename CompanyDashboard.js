import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaUserGraduate, FaChartLine, FaEye, FaSpinner } from 'react-icons/fa';
import axios from 'axios';

const CompanyDashboard = ({ currentUser }) => {
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    activeJobs: 0,
    recentApplications: 0
  });
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch company's jobs
      const jobsResponse = await axios.get('/api/jobs');
      const companyJobs = jobsResponse.data.filter(job => job.companyId === currentUser.id);
      setJobs(companyJobs);

      // Fetch applications for company's jobs
      const applicationsResponse = await axios.get(`/api/companies/${currentUser.id}/applications`);
      setApplications(applicationsResponse.data);

      // Calculate stats
      setStats({
        totalJobs: companyJobs.length,
        totalApplications: applicationsResponse.data.length,
        activeJobs: companyJobs.filter(job => job.active).length,
        recentApplications: applicationsResponse.data.filter(app => 
          new Date(app.appliedAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        ).length
      });
    } catch (error) {
      setError('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container text-center p-8">
        <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
        <p>Loading dashboard...</p>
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
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {currentUser.name}!</h1>
        <p className="text-gray-600">Here's what's happening with your company on our platform</p>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <FaBriefcase className="text-3xl text-blue-600 mx-auto mb-2" />
          <h3>{stats.totalJobs}</h3>
          <p className="text-gray-600">Total Jobs Posted</p>
        </div>
        
        <div className="stat-card">
          <FaUserGraduate className="text-3xl text-green-600 mx-auto mb-2" />
          <h3>{stats.totalApplications}</h3>
          <p className="text-gray-600">Total Applications</p>
        </div>
        
        <div className="stat-card">
          <FaChartLine className="text-3xl text-purple-600 mx-auto mb-2" />
          <h3>{stats.activeJobs}</h3>
          <p className="text-gray-600">Active Jobs</p>
        </div>
        
        <div className="stat-card">
          <FaEye className="text-3xl text-orange-600 mx-auto mb-2" />
          <h3>{stats.recentApplications}</h3>
          <p className="text-gray-600">New Applications (7 days)</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex gap-4 flex-wrap">
          <Link to="/post-job" className="btn btn-primary">
            <FaBriefcase />
            Post New Job
          </Link>
          <Link to="/search-candidates" className="btn btn-secondary">
            <FaUserGraduate />
            Find Candidates
          </Link>
        </div>
      </div>

      {/* Recent Jobs */}
      <div className="card mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your Recent Jobs</h2>
          <Link to="/jobs" className="text-blue-600 hover:text-blue-800 text-sm">
            View All Jobs
          </Link>
        </div>
        
        {jobs.length === 0 ? (
          <div className="text-center p-6">
            <FaBriefcase className="text-3xl text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">No jobs posted yet</p>
            <Link to="/post-job" className="btn btn-primary mt-4">
              Post Your First Job
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {jobs.slice(0, 3).map(job => (
              <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{job.title}</h3>
                    <p className="text-gray-600 text-sm">{job.location} • {job.type}</p>
                  </div>
                  <span className={`badge ${job.active ? 'badge-success' : 'badge-warning'}`}>
                    {job.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-gray-700 mt-2 line-clamp-2">{job.description}</p>
                <div className="flex gap-2 mt-3">
                  <span className="text-sm text-gray-500">
                    Posted: {new Date(job.createdAt).toLocaleDateString()}
                  </span>
                  {job.requirements && job.requirements.length > 0 && (
                    <span className="text-sm text-gray-500">
                      • {job.requirements.length} requirements
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Applications */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Applications</h2>
          <span className="text-sm text-gray-500">
            {applications.length} total applications
          </span>
        </div>
        
        {applications.length === 0 ? (
          <div className="text-center p-6">
            <FaUserGraduate className="text-3xl text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">No applications received yet</p>
            <p className="text-sm text-gray-500 mt-1">Applications will appear here once students apply to your jobs</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {applications.slice(0, 5).map(application => (
              <div key={application.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{application.student?.name || 'Student Name'}</h3>
                    <p className="text-gray-600 text-sm">
                      Applied for: {application.job?.title || 'Job Title'}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {application.student?.education} • {application.student?.experience} years exp
                    </p>
                  </div>
                  <span className={`badge ${
                    application.status === 'pending' ? 'badge-warning' : 
                    application.status === 'accepted' ? 'badge-success' : 'badge-primary'
                  }`}>
                    {application.status}
                  </span>
                </div>
                
                {application.coverLetter && (
                  <p className="text-gray-700 mt-2 text-sm line-clamp-2">
                    "{application.coverLetter}"
                  </p>
                )}
                
                <div className="flex gap-2 mt-3">
                  <span className="text-sm text-gray-500">
                    Applied: {new Date(application.appliedAt).toLocaleDateString()}
                  </span>
                  {application.student?.skills && (
                    <span className="text-sm text-gray-500">
                      • Skills: {application.student.skills.slice(0, 3).join(', ')}
                      {application.student.skills.length > 3 && '...'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDashboard;
