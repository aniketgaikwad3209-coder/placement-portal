# 🚀 Placement Portal

A lightweight, modern placement portal that connects students with companies for internships and jobs. Built to solve the visibility gap between students from all cities and companies looking for talent.

## ✨ Features

### For Students
- **Profile Creation**: Upload resume, showcase skills, education, and experience
- **Job Discovery**: Browse through hundreds of jobs and internships
- **Smart Filtering**: Find opportunities by location, type, and industry
- **Easy Application**: One-click application with cover letter support

### For Companies
- **Job Posting**: Create detailed job listings with requirements
- **Candidate Search**: Advanced filtering by skills, education, and experience
- **Application Management**: View and manage all applications
- **Dashboard Analytics**: Track job performance and application metrics

### Core Features
- **Geographic Inclusivity**: Connect students from tier-2/3 cities with global companies
- **Skill-Based Matching**: Advanced algorithms to match candidates with opportunities
- **Modern UI/UX**: Beautiful, responsive design that works on all devices
- **Real-time Updates**: Instant notifications and status updates

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: React.js, React Router
- **Styling**: CSS3 with modern design system
- **File Upload**: Multer for resume handling
- **Icons**: React Icons
- **HTTP Client**: Axios

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd placement-portal
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Start the development servers**

   **Terminal 1 - Backend:**
   ```bash
   npm run dev
   ```

   **Terminal 2 - Frontend:**
   ```bash
   npm run client
   ```

5. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
placement-portal/
├── server.js                 # Express server entry point
├── package.json             # Backend dependencies
├── uploads/                 # Resume upload directory
├── client/                  # React frontend
│   ├── public/             # Static files
│   ├── src/                # Source code
│   │   ├── components/     # React components
│   │   ├── App.js          # Main app component
│   │   ├── index.js        # Entry point
│   │   └── index.css       # Global styles
│   └── package.json        # Frontend dependencies
└── README.md               # This file
```

## 🔧 API Endpoints

### Students
- `POST /api/students/register` - Student registration with resume upload
- `GET /api/students` - Get all students

### Companies
- `POST /api/companies/register` - Company registration
- `GET /api/companies` - Get all companies
- `GET /api/companies/:id/applications` - Get company applications

### Jobs
- `POST /api/jobs` - Post new job
- `GET /api/jobs` - Get all jobs
- `POST /api/jobs/:id/apply` - Apply for a job

### Search
- `GET /api/search/candidates` - Search candidates with filters

## 🎯 Usage Examples

### Student Registration
1. Navigate to `/student/register`
2. Fill in personal details, education, skills
3. Upload resume (PDF, DOC, DOCX)
4. Submit and get automatically logged in

### Company Job Posting
1. Register as a company at `/company/register`
2. Go to dashboard and click "Post New Job"
3. Fill job details, requirements, and location
4. Post job and start receiving applications

### Candidate Search
1. As a company, go to "Find Candidates"
2. Use filters: skills, education, experience
3. View candidate profiles and contact information
4. Download resumes and reach out to potential hires

## 🎨 Customization

### Styling
- Modify `client/src/index.css` for global styles
- Update `client/src/App.css` for component-specific styles
- Use CSS custom properties for consistent theming

### Components
- All React components are in `client/src/components/`
- Each component is self-contained with its own logic
- Easy to modify or extend functionality

### Backend
- Server logic in `server.js`
- Add new routes and middleware as needed
- Currently uses in-memory storage (can be extended to database)

## 🚀 Deployment

### Production Build
```bash
# Build frontend
cd client
npm run build
cd ..

# Start production server
npm start
```

### Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
NODE_ENV=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📱 Mobile Responsiveness

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🔒 Security Features

- File upload validation
- Input sanitization
- CORS configuration
- Secure file handling

## 🎉 Hackathon Ready!

This project is perfect for hackathons because it:
- Solves a real-world problem
- Has a complete, working MVP
- Is easy to demo and present
- Can be extended with additional features
- Has a professional, polished UI

## 🚀 Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- Authentication system (JWT, OAuth)
- Real-time notifications
- Advanced analytics dashboard
- Mobile app (React Native)
- AI-powered job matching
- Video interviews integration
- Payment processing for premium features

## 📞 Support

For hackathon support or questions:
- Check the code comments
- Review the component structure
- Test the API endpoints
- Customize the UI to match your theme

---

**Good luck with your hackathon! 🎉**

This placement portal demonstrates modern web development practices and provides a solid foundation for building real-world applications.
