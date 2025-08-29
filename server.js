const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'client/build')));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// In-memory data storage (for demo purposes)
let students = [];
let companies = [];
let jobs = [];
let applications = [];

// Routes

// Get all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// Register a new student
app.post('/api/students/register', upload.single('resume'), (req, res) => {
  try {
    const { name, email, phone, education, skills, experience } = req.body;
    const resumePath = req.file ? req.file.path : null;
    
    const student = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      education,
      skills: skills.split(',').map(skill => skill.trim()),
      experience: parseInt(experience) || 0,
      resumePath,
      createdAt: new Date()
    };
    
    students.push(student);
    res.status(201).json({ message: 'Student registered successfully', student });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Get all companies
app.get('/api/companies', (req, res) => {
  res.json(companies);
});

// Register a new company
app.post('/api/companies/register', (req, res) => {
  try {
    const { name, email, industry, description } = req.body;
    
    const company = {
      id: Date.now().toString(),
      name,
      email,
      industry,
      description,
      createdAt: new Date()
    };
    
    companies.push(company);
    res.status(201).json({ message: 'Company registered successfully', company });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Get all jobs
app.get('/api/jobs', (req, res) => {
  res.json(jobs);
});

// Post a new job
app.post('/api/jobs', (req, res) => {
  try {
    const { companyId, title, description, requirements, type, location, salary } = req.body;
    
    const job = {
      id: Date.now().toString(),
      companyId,
      title,
      description,
      requirements: requirements.split(',').map(req => req.trim()),
      type, // internship or full-time
      location,
      salary,
      createdAt: new Date(),
      active: true
    };
    
    jobs.push(job);
    res.status(201).json({ message: 'Job posted successfully', job });
  } catch (error) {
    res.status(500).json({ error: 'Job posting failed' });
  }
});

// Apply for a job
app.post('/api/jobs/:jobId/apply', (req, res) => {
  try {
    const { jobId } = req.params;
    const { studentId, coverLetter } = req.body;
    
    const application = {
      id: Date.now().toString(),
      jobId,
      studentId,
      coverLetter,
      status: 'pending',
      appliedAt: new Date()
    };
    
    applications.push(application);
    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error) {
    res.status(500).json({ error: 'Application failed' });
  }
});

// Search candidates (for recruiters)
app.get('/api/search/candidates', (req, res) => {
  try {
    const { skills, education, minExperience, maxExperience } = req.query;
    
    let filteredStudents = students;
    
    if (skills) {
      const requiredSkills = skills.split(',').map(skill => skill.trim().toLowerCase());
      filteredStudents = filteredStudents.filter(student => 
        requiredSkills.some(skill => 
          student.skills.some(studentSkill => 
            studentSkill.toLowerCase().includes(skill)
          )
        )
      );
    }
    
    if (education) {
      filteredStudents = filteredStudents.filter(student => 
        student.education.toLowerCase().includes(education.toLowerCase())
      );
    }
    
    if (minExperience) {
      filteredStudents = filteredStudents.filter(student => 
        student.experience >= parseInt(minExperience)
      );
    }
    
    if (maxExperience) {
      filteredStudents = filteredStudents.filter(student => 
        student.experience <= parseInt(maxExperience)
      );
    }
    
    res.json(filteredStudents);
  } catch (error) {
    res.status(500).json({ error: 'Search failed' });
  }
});

// Get applications for a company
app.get('/api/companies/:companyId/applications', (req, res) => {
  try {
    const { companyId } = req.params;
    const companyJobs = jobs.filter(job => job.companyId === companyId);
    const jobIds = companyJobs.map(job => job.id);
    const companyApplications = applications.filter(app => jobIds.includes(app.jobId));
    
    const applicationsWithDetails = companyApplications.map(app => {
      const job = jobs.find(j => j.id === app.jobId);
      const student = students.find(s => s.id === app.studentId);
      return {
        ...app,
        job,
        student
      };
    });
    
    res.json(applicationsWithDetails);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// Catch all handler: send back React's index.html file
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

// Create uploads directory if it doesn't exist
const fs = require('fs');
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

app.listen(PORT, () => {
  console.log(`🚀 Placement Portal Server running on port ${PORT}`);
  console.log(`📱 Frontend will be available at http://localhost:3000`);
});
