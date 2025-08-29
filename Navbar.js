import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBriefcase, FaUserGraduate, FaBuilding, FaSignOutAlt } from 'react-icons/fa';

const Navbar = ({ userType, currentUser, onLogout }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          🚀 Placement Portal
        </Link>
        
        <div className="navbar-nav">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Home
          </Link>
          
          <Link 
            to="/jobs" 
            className={`nav-link ${isActive('/jobs') ? 'active' : ''}`}
          >
            <FaBriefcase style={{ marginRight: '8px' }} />
            Jobs
          </Link>
          
          {!userType && (
            <>
              <Link 
                to="/student/register" 
                className={`nav-link ${isActive('/student/register') ? 'active' : ''}`}
              >
                <FaUserGraduate style={{ marginRight: '8px' }} />
                Student
              </Link>
              
              <Link 
                to="/company/register" 
                className={`nav-link ${isActive('/company/register') ? 'active' : ''}`}
              >
                <FaBuilding style={{ marginRight: '8px' }} />
                Company
              </Link>
            </>
          )}
          
          {userType === 'company' && (
            <>
              <Link 
                to="/post-job" 
                className={`nav-link ${isActive('/post-job') ? 'active' : ''}`}
              >
                Post Job
              </Link>
              
              <Link 
                to="/search-candidates" 
                className={`nav-link ${isActive('/search-candidates') ? 'active' : ''}`}
              >
                Find Candidates
              </Link>
              
              <Link 
                to="/company/dashboard" 
                className={`nav-link ${isActive('/company/dashboard') ? 'active' : ''}`}
              >
                Dashboard
              </Link>
            </>
          )}
          
          {userType && currentUser && (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Welcome, {currentUser.name}!
              </span>
              <button 
                onClick={onLogout}
                className="btn btn-secondary"
                style={{ padding: '8px 16px', fontSize: '13px' }}
              >
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
