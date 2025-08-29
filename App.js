import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import StudentRegister from './components/StudentRegister';
import CompanyRegister from './components/CompanyRegister';
import JobBoard from './components/JobBoard';
import PostJob from './components/PostJob';
import CandidateSearch from './components/CandidateSearch';
import CompanyDashboard from './components/CompanyDashboard';
import StoredData from './components/StoredData';
import './App.css';

function App() {
  const [userType, setUserType] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (type, user) => {
    setUserType(type);
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setUserType(null);
    setCurrentUser(null);
  };

  return (
    <div className="App">
      <Navbar 
        userType={userType} 
        currentUser={currentUser} 
        onLogout={handleLogout}
      />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onLogin={handleLogin} />} />
          <Route path="/student/register" element={<StudentRegister onLogin={handleLogin} />} />
          <Route path="/company/register" element={<CompanyRegister onLogin={handleLogin} />} />
          <Route path="/jobs" element={<JobBoard userType={userType} currentUser={currentUser} />} />
          <Route 
            path="/post-job" 
            element={
              userType === 'company' ? 
              <PostJob currentUser={currentUser} /> : 
              <Navigate to="/" replace />
            } 
          />
          <Route 
            path="/search-candidates" 
            element={
              userType === 'company' ? 
              <CandidateSearch /> : 
              <Navigate to="/" replace />
            } 
          />
          <Route 
            path="/company/dashboard" 
            element={
              userType === 'company' ? 
              <CompanyDashboard currentUser={currentUser} /> : 
              <Navigate to="/" replace />
            } 
          />
          <Route path="/stored" element={<StoredData />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
