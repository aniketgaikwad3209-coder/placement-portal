import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserGraduate, FaBuilding, FaSearch, FaHandshake } from 'react-icons/fa';

const Home = ({ onLogin }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Find Your Dream Job or Perfect Candidate</h1>
          <p>
            Connect students from all backgrounds with companies worldwide. 
            Break down geographical barriers and discover opportunities that match your skills.
          </p>
          <div className="hero-buttons">
            <Link to="/student/register" className="btn btn-primary">
              <FaUserGraduate />
              I'm a Student
            </Link>
            <Link to="/company/register" className="btn btn-secondary">
              <FaBuilding />
              I'm a Company
            </Link>
            <Link to="/stored" className="btn btn-secondary">
              View Stored
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
            <p className="text-lg text-gray-600 mb-8">
              We're solving the biggest challenges in student placement and recruitment
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <FaUserGraduate />
              </div>
              <h3 className="text-xl font-semibold mb-4">Student Visibility</h3>
              <p className="text-gray-600">
                Students from all cities can showcase their skills and get discovered by top companies worldwide.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <FaSearch />
              </div>
              <h3 className="text-xl font-semibold mb-4">Smart Matching</h3>
              <p className="text-gray-600">
                Advanced filtering helps recruiters find candidates based on skills, education, and experience.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <FaBuilding />
              </div>
              <h3 className="text-xl font-semibold mb-4">Company Access</h3>
              <p className="text-gray-600">
                Companies can reach talented students beyond tier-1 cities and find the perfect fit.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <FaHandshake />
              </div>
              <h3 className="text-xl font-semibold mb-4">Seamless Process</h3>
              <p className="text-gray-600">
                From application to placement, everything is streamlined for both students and companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">Platform Impact</h2>
          </div>
          
          <div className="stats-grid">
            <div className="stat-item">
              <h3>1000+</h3>
              <p className="text-gray-600">Students Registered</p>
            </div>
            
            <div className="stat-item">
              <h3>500+</h3>
              <p className="text-gray-600">Companies Partnered</p>
            </div>
            
            <div className="stat-item">
              <h3>2000+</h3>
              <p className="text-gray-600">Jobs Posted</p>
            </div>
            
            <div className="stat-item">
              <h3>1500+</h3>
              <p className="text-gray-600">Successful Placements</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="p-8">
        <div className="container">
          <div className="card text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-gray-600 mb-6">
              Join thousands of students and companies already using our platform
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/student/register" className="btn btn-primary">
                <FaUserGraduate />
                Register as Student
              </Link>
              <Link to="/company/register" className="btn btn-secondary">
                <FaBuilding />
                Register as Company
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
