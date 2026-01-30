const express = require('express');
const app = express();
const PORT = process.env.PORT || 9091;

app.use(express.json());

// Demo student data
const studentData = {
  studentId: "STU-2024-0892",
  name: "Sarah Mitchell",
  email: "sarah.mitchell@university.edu",
  year: "Junior",
  major: "Computer Science",
  concentration: "Software Engineering",
  gpa: 3.45,
  creditsCompleted: 68,
  creditsRequired: 120,
  completedCourses: [
    { code: "CS101", name: "Introduction to Programming", credits: 3, grade: "A", semester: "Fall 2022" },
    { code: "CS102", name: "Data Structures", credits: 3, grade: "B+", semester: "Spring 2023" },
    { code: "CS201", name: "Algorithms", credits: 3, grade: "A-", semester: "Fall 2023" },
    { code: "CS210", name: "Computer Architecture", credits: 3, grade: "B", semester: "Fall 2023" },
    { code: "CS220", name: "Database Systems", credits: 3, grade: "A", semester: "Spring 2024" },
    { code: "MATH101", name: "Calculus I", credits: 4, grade: "B+", semester: "Fall 2022" },
    { code: "MATH102", name: "Calculus II", credits: 4, grade: "B", semester: "Spring 2023" },
    { code: "MATH201", name: "Linear Algebra", credits: 3, grade: "A-", semester: "Fall 2023" },
    { code: "STAT301", name: "Probability & Statistics", credits: 3, grade: "B+", semester: "Spring 2024" },
    { code: "ENG101", name: "English Composition", credits: 3, grade: "A", semester: "Fall 2022" },
    { code: "PHYS101", name: "Physics I", credits: 4, grade: "B", semester: "Spring 2023" }
  ]
};

// Available courses for next semester
const availableCourses = [
  { code: "CS301", name: "Software Engineering", credits: 3, days: ["Monday", "Wednesday"], time: "09:00-10:15", instructor: "Dr. Johnson", seats: 12, prerequisites: ["CS201"] },
  { code: "CS310", name: "Operating Systems", credits: 3, days: ["Tuesday", "Thursday"], time: "10:30-11:45", instructor: "Dr. Patel", seats: 8, prerequisites: ["CS210"] },
  { code: "CS320", name: "Computer Networks", credits: 3, days: ["Monday", "Wednesday"], time: "14:00-15:15", instructor: "Dr. Chen", seats: 15, prerequisites: ["CS210"] },
  { code: "CS330", name: "Web Development", credits: 3, days: ["Tuesday", "Thursday"], time: "09:00-10:15", instructor: "Prof. Adams", seats: 20, prerequisites: ["CS102"] },
  { code: "CS340", name: "Machine Learning", credits: 3, days: ["Monday", "Wednesday", "Friday"], time: "11:00-11:50", instructor: "Dr. Kumar", seats: 5, prerequisites: ["CS201", "STAT301"] },
  { code: "CS350", name: "Software Testing & QA", credits: 3, days: ["Tuesday", "Thursday"], time: "14:00-15:15", instructor: "Prof. Williams", seats: 18, prerequisites: ["CS201"] },
  { code: "CS401", name: "Senior Capstone Project", credits: 4, days: ["Friday"], time: "13:00-16:00", instructor: "Dr. Johnson", seats: 10, prerequisites: ["CS301"] },
  { code: "CS360", name: "Mobile App Development", credits: 3, days: ["Monday", "Wednesday"], time: "15:30-16:45", instructor: "Prof. Garcia", seats: 14, prerequisites: ["CS102"] },
  { code: "CS370", name: "Cloud Computing", credits: 3, days: ["Tuesday", "Thursday"], time: "15:30-16:45", instructor: "Dr. Lee", seats: 12, prerequisites: ["CS220", "CS320"] },
  { code: "MATH301", name: "Discrete Mathematics", credits: 3, days: ["Monday", "Wednesday", "Friday"], time: "10:00-10:50", instructor: "Dr. Thompson", seats: 25, prerequisites: ["MATH102"] },
  { code: "GEN401", name: "Technical Writing", credits: 3, days: ["Tuesday", "Thursday"], time: "13:00-14:15", instructor: "Prof. Brown", seats: 22, prerequisites: [] },
  { code: "GEN350", name: "Ethics in Technology", credits: 3, days: ["Friday"], time: "09:00-11:45", instructor: "Dr. Martinez", seats: 30, prerequisites: [] }
];

// Degree requirements
const degreeRequirements = {
  "Computer Science": {
    totalCredits: 120,
    coreRequirements: [
      { code: "CS101", name: "Introduction to Programming", credits: 3, required: true },
      { code: "CS102", name: "Data Structures", credits: 3, required: true },
      { code: "CS201", name: "Algorithms", credits: 3, required: true },
      { code: "CS210", name: "Computer Architecture", credits: 3, required: true },
      { code: "CS220", name: "Database Systems", credits: 3, required: true },
      { code: "CS301", name: "Software Engineering", credits: 3, required: true },
      { code: "CS310", name: "Operating Systems", credits: 3, required: true },
      { code: "CS320", name: "Computer Networks", credits: 3, required: true },
      { code: "CS401", name: "Senior Capstone Project", credits: 4, required: true }
    ],
    mathRequirements: [
      { code: "MATH101", name: "Calculus I", credits: 4, required: true },
      { code: "MATH102", name: "Calculus II", credits: 4, required: true },
      { code: "MATH201", name: "Linear Algebra", credits: 3, required: true },
      { code: "MATH301", name: "Discrete Mathematics", credits: 3, required: true },
      { code: "STAT301", name: "Probability & Statistics", credits: 3, required: true }
    ],
    electiveCreditsRequired: 12,
    generalEducationCredits: 30,
    concentrations: {
      "Software Engineering": {
        requiredCourses: [
          { code: "CS301", name: "Software Engineering", credits: 3 },
          { code: "CS350", name: "Software Testing & QA", credits: 3 },
          { code: "CS330", name: "Web Development", credits: 3 }
        ],
        electiveCourses: [
          { code: "CS360", name: "Mobile App Development", credits: 3 },
          { code: "CS370", name: "Cloud Computing", credits: 3 }
        ],
        electivesRequired: 2
      },
      "Data Science": {
        requiredCourses: [
          { code: "CS340", name: "Machine Learning", credits: 3 },
          { code: "CS220", name: "Database Systems", credits: 3 },
          { code: "STAT301", name: "Probability & Statistics", credits: 3 }
        ],
        electiveCourses: [
          { code: "CS345", name: "Deep Learning", credits: 3 },
          { code: "CS355", name: "Data Visualization", credits: 3 }
        ],
        electivesRequired: 2
      },
      "Cybersecurity": {
        requiredCourses: [
          { code: "CS320", name: "Computer Networks", credits: 3 },
          { code: "CS310", name: "Operating Systems", credits: 3 },
          { code: "CS380", name: "Network Security", credits: 3 }
        ],
        electiveCourses: [
          { code: "CS385", name: "Ethical Hacking", credits: 3 },
          { code: "CS390", name: "Digital Forensics", credits: 3 }
        ],
        electivesRequired: 2
      }
    }
  }
};

// API Endpoints

// GET - Student Information
app.get('/ws/rest/studentScheduler/studentData', (req, res) => {
  console.log('GET /ws/rest/studentScheduler/studentData');
  res.json(studentData);
});

// GET - Available Courses
app.get('/ws/rest/studentScheduler/availableCourses', (req, res) => {
  console.log('GET /ws/rest/studentScheduler/availableCourses');
  res.json({ 
    semester: "Spring 2025",
    courses: availableCourses 
  });
});

// POST - Degree Requirements
app.post('/ws/rest/studentScheduler/degreeRequirements', (req, res) => {
  console.log('POST /ws/rest/studentScheduler/degreeRequirements', req.body);
  const concentration = req.body?.Concentration || "Software Engineering";
  const major = "Computer Science";
  
  const requirements = degreeRequirements[major];
  const concentrationReqs = requirements.concentrations[concentration] || requirements.concentrations["Software Engineering"];
  
  res.json({
    major: major,
    concentration: concentration,
    totalCreditsRequired: requirements.totalCredits,
    coreRequirements: requirements.coreRequirements,
    mathRequirements: requirements.mathRequirements,
    concentrationRequirements: concentrationReqs,
    electiveCreditsRequired: requirements.electiveCreditsRequired,
    generalEducationCredits: requirements.generalEducationCredits
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Student Scheduler Mock API running on port ${PORT}`);
  console.log(`Endpoints:`);
  console.log(`  GET  /ws/rest/studentScheduler/studentData`);
  console.log(`  GET  /ws/rest/studentScheduler/availableCourses`);
  console.log(`  POST /ws/rest/studentScheduler/degreeRequirements`);
});
