export const users = {
  student: {
    id: 1,
    name: "Alex Johnson",
    email: "alex.johnson@school.edu",
    role: "student",
    avatar: "/placeholder.svg?height=100&width=100&text=AJ",
    rollNo: "2024001",
    class: "10th Grade",
    section: "A",
    phone: "+1 234-567-8900",
    dob: "2008-05-15",
    gender: "Male",
    address: "123 Main St, City",
    parent: {
      name: "Robert Johnson",
      phone: "+1 234-567-8901",
      email: "robert.johnson@email.com",
      relation: "Father"
    }
  },
  teacher: {
    id: 2,
    name: "Sarah Williams",
    email: "sarah.williams@school.edu",
    role: "teacher",
    avatar: "/placeholder.svg?height=100&width=100&text=SW",
    designation: "Senior Mathematics Teacher",
    department: "Mathematics",
    experience: "8 years",
    subjects: ["Mathematics", "Statistics"],
    classes: ["10th Grade A", "11th Grade B", "12th Grade A"],
    phone: "+1 234-567-8902",
    qualification: "M.Sc Mathematics",
    joiningDate: "2016-06-15",
    address: "456 Oak Avenue, City",
    salary: "$5,500",
    employeeId: "EMP001"
  },
  principal: {
    id: 3,
    name: "Dr. Michael Brown",
    email: "michael.brown@school.edu",
    role: "principal",
    avatar: "/placeholder.svg?height=100&width=100&text=MB",
    qualification: "Ph.D in Education",
    experience: "15 years",
    phone: "+1 234-567-8903",
    address: "789 Pine Street, City",
    joiningDate: "2009-04-01",
    employeeId: "PRIN001"
  },
  admin: {
    id: 4,
    name: "Jennifer Davis",
    email: "jennifer.davis@school.edu",
    role: "admin",
    avatar: "/placeholder.svg?height=100&width=100&text=JD",
    designation: "System Administrator",
    phone: "+1 234-567-8904",
    address: "321 Elm Street, City",
    joiningDate: "2020-01-15",
    employeeId: "ADM001"
  }
};

export const subjects = [
  { id: 1, name: "Mathematics", teacher: "Sarah Williams", code: "MATH101", students: 35 },
  { id: 2, name: "Physics", teacher: "John Smith", code: "PHY101", students: 32 },
  { id: 3, name: "Chemistry", teacher: "Emily Davis", code: "CHEM101", students: 30 },
  { id: 4, name: "Biology", teacher: "Mark Wilson", code: "BIO101", students: 28 },
  { id: 5, name: "English", teacher: "Lisa Anderson", code: "ENG101", students: 35 },
  { id: 6, name: "History", teacher: "David Miller", code: "HIST101", students: 25 }
];

export const timetable = [
  { day: "Monday", periods: [
    { time: "9:00-10:00", subject: "Mathematics", teacher: "Sarah Williams", room: "101", class: "10th Grade A" },
    { time: "10:00-11:00", subject: "Physics", teacher: "John Smith", room: "201", class: "10th Grade A" },
    { time: "11:30-12:30", subject: "Chemistry", teacher: "Emily Davis", room: "301", class: "10th Grade A" },
    { time: "12:30-1:30", subject: "English", teacher: "Lisa Anderson", room: "102", class: "10th Grade A" },
    { time: "2:30-3:30", subject: "Biology", teacher: "Mark Wilson", room: "302", class: "10th Grade A" }
  ]},
  { day: "Tuesday", periods: [
    { time: "9:00-10:00", subject: "English", teacher: "Lisa Anderson", room: "102", class: "10th Grade A" },
    { time: "10:00-11:00", subject: "Mathematics", teacher: "Sarah Williams", room: "101", class: "10th Grade A" },
    { time: "11:30-12:30", subject: "History", teacher: "David Miller", room: "103", class: "10th Grade A" },
    { time: "12:30-1:30", subject: "Physics", teacher: "John Smith", room: "201", class: "10th Grade A" },
    { time: "2:30-3:30", subject: "Chemistry", teacher: "Emily Davis", room: "301", class: "10th Grade A" }
  ]},
  { day: "Wednesday", periods: [
    { time: "9:00-10:00", subject: "Biology", teacher: "Mark Wilson", room: "302", class: "10th Grade A" },
    { time: "10:00-11:00", subject: "Chemistry", teacher: "Emily Davis", room: "301", class: "10th Grade A" },
    { time: "11:30-12:30", subject: "Mathematics", teacher: "Sarah Williams", room: "101", class: "10th Grade A" },
    { time: "12:30-1:30", subject: "Physics", teacher: "John Smith", room: "201", class: "10th Grade A" },
    { time: "2:30-3:30", subject: "English", teacher: "Lisa Anderson", room: "102", class: "10th Grade A" }
  ]},
  { day: "Thursday", periods: [
    { time: "9:00-10:00", subject: "History", teacher: "David Miller", room: "103", class: "10th Grade A" },
    { time: "10:00-11:00", subject: "English", teacher: "Lisa Anderson", room: "102", class: "10th Grade A" },
    { time: "11:30-12:30", subject: "Physics", teacher: "John Smith", room: "201", class: "10th Grade A" },
    { time: "12:30-1:30", subject: "Mathematics", teacher: "Sarah Williams", room: "101", class: "10th Grade A" },
    { time: "2:30-3:30", subject: "Chemistry", teacher: "Emily Davis", room: "301", class: "10th Grade A" }
  ]},
  { day: "Friday", periods: [
    { time: "9:00-10:00", subject: "Mathematics", teacher: "Sarah Williams", room: "101", class: "10th Grade A" },
    { time: "10:00-11:00", subject: "Biology", teacher: "Mark Wilson", room: "302", class: "10th Grade A" },
    { time: "11:30-12:30", subject: "English", teacher: "Lisa Anderson", room: "102", class: "10th Grade A" },
    { time: "12:30-1:30", subject: "History", teacher: "David Miller", room: "103", class: "10th Grade A" },
    { time: "2:30-3:30", subject: "Physics", teacher: "John Smith", room: "201", class: "10th Grade A" }
  ]}
];

export const assignments = [
  {
    id: 1,
    subject: "Mathematics",
    title: "Quadratic Equations Practice",
    description: "Solve the given quadratic equations using different methods",
    dueDate: "2024-01-20",
    status: "pending",
    marks: null,
    submittedDate: null,
    class: "10th Grade A",
    totalSubmissions: 12,
    totalStudents: 35
  },
  {
    id: 2,
    subject: "Physics",
    title: "Newton's Laws Lab Report",
    description: "Write a detailed lab report on Newton's three laws of motion",
    dueDate: "2024-01-15",
    status: "submitted",
    marks: 85,
    submittedDate: "2024-01-14",
    class: "10th Grade A",
    totalSubmissions: 28,
    totalStudents: 35
  },
  {
    id: 3,
    subject: "Chemistry",
    title: "Periodic Table Analysis",
    description: "Analyze trends in the periodic table",
    dueDate: "2024-01-25",
    status: "pending",
    marks: null,
    submittedDate: null,
    class: "10th Grade A",
    totalSubmissions: 5,
    totalStudents: 35
  }
];

export const announcements = [
  {
    id: 1,
    title: "Mid-term Examinations Schedule",
    content: "Mid-term examinations will begin from February 1st, 2024. Please check your individual timetables.",
    date: "2024-01-10",
    type: "exam",
    priority: "high",
    author: "Principal",
    targetAudience: "all"
  },
  {
    id: 2,
    title: "Science Fair 2024",
    content: "Annual Science Fair will be held on March 15th, 2024. Students can start preparing their projects.",
    date: "2024-01-08",
    type: "event",
    priority: "medium",
    author: "Science Department",
    targetAudience: "students"
  },
  {
    id: 3,
    title: "Winter Break Notice",
    content: "School will remain closed from December 25th to January 5th for winter break.",
    date: "2024-01-05",
    type: "holiday",
    priority: "low",
    author: "Administration",
    targetAudience: "all"
  },
  {
    id: 4,
    title: "Staff Meeting - Monthly Review",
    content: "All teaching staff are requested to attend the monthly review meeting on January 30th at 3:00 PM.",
    date: "2024-01-25",
    type: "meeting",
    priority: "high",
    author: "Principal",
    targetAudience: "teachers"
  }
];

export const attendance = {
  monthly: [
    { date: "2024-01-01", status: "present" },
    { date: "2024-01-02", status: "present" },
    { date: "2024-01-03", status: "absent", reason: "Sick leave" },
    { date: "2024-01-04", status: "present" },
    { date: "2024-01-05", status: "present" },
    { date: "2024-01-08", status: "present" },
    { date: "2024-01-09", status: "present" },
    { date: "2024-01-10", status: "late" },
    { date: "2024-01-11", status: "present" },
    { date: "2024-01-12", status: "present" }
  ],
  percentage: {
    overall: 92,
    subjects: {
      "Mathematics": 95,
      "Physics": 88,
      "Chemistry": 90,
      "Biology": 94,
      "English": 96,
      "History": 89
    }
  }
};

export const examResults = [
  {
    exam: "First Term",
    subjects: [
      { name: "Mathematics", marks: 85, total: 100, grade: "A" },
      { name: "Physics", marks: 78, total: 100, grade: "B+" },
      { name: "Chemistry", marks: 92, total: 100, grade: "A+" },
      { name: "Biology", marks: 88, total: 100, grade: "A" },
      { name: "English", marks: 90, total: 100, grade: "A" },
      { name: "History", marks: 82, total: 100, grade: "B+" }
    ],
    overall: { percentage: 85.8, grade: "A", rank: 5 }
  }
];

export const teachers = [
  {
    id: 1,
    name: "Sarah Williams",
    email: "sarah.williams@school.edu",
    avatar: "/placeholder.svg?height=100&width=100&text=SW",
    designation: "Senior Mathematics Teacher",
    department: "Mathematics",
    experience: "8 years",
    subjects: ["Mathematics", "Statistics"],
    classes: ["10th Grade A", "11th Grade B", "12th Grade A"],
    phone: "+1 234-567-8902",
    qualification: "M.Sc Mathematics",
    joiningDate: "2016-06-15",
    salary: "$5,500",
    status: "active",
    performance: 95
  },
  {
    id: 2,
    name: "John Smith",
    email: "john.smith@school.edu",
    avatar: "/placeholder.svg?height=100&width=100&text=JS",
    designation: "Physics Teacher",
    department: "Science",
    experience: "6 years",
    subjects: ["Physics"],
    classes: ["10th Grade A", "11th Grade A"],
    phone: "+1 234-567-8903",
    qualification: "M.Sc Physics",
    joiningDate: "2018-08-20",
    salary: "$4,800",
    status: "active",
    performance: 88
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily.davis@school.edu",
    avatar: "/placeholder.svg?height=100&width=100&text=ED",
    designation: "Chemistry Teacher",
    department: "Science",
    experience: "5 years",
    subjects: ["Chemistry"],
    classes: ["10th Grade A", "11th Grade B"],
    phone: "+1 234-567-8904",
    qualification: "M.Sc Chemistry",
    joiningDate: "2019-07-10",
    salary: "$4,500",
    status: "active",
    performance: 92
  },
  {
    id: 4,
    name: "Mark Wilson",
    email: "mark.wilson@school.edu",
    avatar: "/placeholder.svg?height=100&width=100&text=MW",
    designation: "Biology Teacher",
    department: "Science",
    experience: "7 years",
    subjects: ["Biology"],
    classes: ["10th Grade A", "12th Grade A"],
    phone: "+1 234-567-8905",
    qualification: "M.Sc Biology",
    joiningDate: "2017-09-05",
    salary: "$5,000",
    status: "active",
    performance: 90
  }
];

export const students = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex.johnson@school.edu",
    avatar: "/placeholder.svg?height=100&width=100&text=AJ",
    rollNo: "2024001",
    class: "10th Grade",
    section: "A",
    phone: "+1 234-567-8900",
    dob: "2008-05-15",
    gender: "Male",
    address: "123 Main St, City",
    performance: 85.8,
    attendance: 92,
    parent: {
      name: "Robert Johnson",
      phone: "+1 234-567-8901",
      email: "robert.johnson@email.com",
      relation: "Father"
    }
  },
  {
    id: 2,
    name: "Emma Davis",
    email: "emma.davis@school.edu",
    avatar: "/placeholder.svg?height=100&width=100&text=ED",
    rollNo: "2024002",
    class: "10th Grade",
    section: "A",
    phone: "+1 234-567-8904",
    dob: "2008-08-22",
    gender: "Female",
    address: "456 Oak Ave, City",
    performance: 78.5,
    attendance: 88,
    parent: {
      name: "Lisa Davis",
      phone: "+1 234-567-8905",
      email: "lisa.davis@email.com",
      relation: "Mother"
    }
  },
  {
    id: 3,
    name: "Michael Chen",
    email: "michael.chen@school.edu",
    avatar: "/placeholder.svg?height=100&width=100&text=MC",
    rollNo: "2024003",
    class: "10th Grade",
    section: "A",
    phone: "+1 234-567-8906",
    dob: "2008-03-10",
    gender: "Male",
    address: "789 Pine St, City",
    performance: 92.3,
    attendance: 95,
    parent: {
      name: "David Chen",
      phone: "+1 234-567-8907",
      email: "david.chen@email.com",
      relation: "Father"
    }
  }
];

export const classes = [
  { 
    id: 1, 
    name: "10th Grade", 
    section: "A", 
    students: 35, 
    teacher: "Sarah Williams",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English", "History"],
    averagePerformance: 82.5,
    averageAttendance: 89
  },
  { 
    id: 2, 
    name: "10th Grade", 
    section: "B", 
    students: 32, 
    teacher: "John Smith",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English", "History"],
    averagePerformance: 78.2,
    averageAttendance: 85
  },
  { 
    id: 3, 
    name: "11th Grade", 
    section: "A", 
    students: 28, 
    teacher: "Emily Davis",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English"],
    averagePerformance: 85.7,
    averageAttendance: 91
  },
  { 
    id: 4, 
    name: "11th Grade", 
    section: "B", 
    students: 30, 
    teacher: "Mark Wilson",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English"],
    averagePerformance: 80.1,
    averageAttendance: 87
  }
];

export const leaves = [
  {
    id: 1,
    teacherId: 1,
    teacherName: "Sarah Williams",
    startDate: "2024-01-15",
    endDate: "2024-01-17",
    reason: "Medical Leave",
    status: "approved",
    appliedDate: "2024-01-10",
    approvedBy: "Dr. Michael Brown",
    type: "sick",
    days: 3
  },
  {
    id: 2,
    teacherId: 1,
    teacherName: "Sarah Williams",
    startDate: "2024-02-05",
    endDate: "2024-02-05",
    reason: "Personal Work",
    status: "pending",
    appliedDate: "2024-01-28",
    type: "personal",
    days: 1
  },
  {
    id: 3,
    teacherId: 2,
    teacherName: "John Smith",
    startDate: "2024-01-20",
    endDate: "2024-01-22",
    reason: "Family Emergency",
    status: "approved",
    appliedDate: "2024-01-18",
    approvedBy: "Dr. Michael Brown",
    type: "emergency",
    days: 3
  }
];

export const events = [
  {
    id: 1,
    title: "Annual Sports Day",
    date: "2024-02-15",
    type: "sports",
    description: "Annual sports competition for all grades",
    venue: "School Ground",
    organizer: "Sports Department",
    participants: 450,
    status: "upcoming"
  },
  {
    id: 2,
    title: "Science Exhibition",
    date: "2024-03-10",
    type: "academic",
    description: "Students will showcase their science projects",
    venue: "Science Lab",
    organizer: "Science Department",
    participants: 120,
    status: "upcoming"
  },
  {
    id: 3,
    title: "Cultural Fest",
    date: "2024-03-25",
    type: "cultural",
    description: "Annual cultural program with dance and music",
    venue: "Auditorium",
    organizer: "Cultural Committee",
    participants: 200,
    status: "upcoming"
  },
  {
    id: 4,
    title: "Parent-Teacher Meeting",
    date: "2024-02-10",
    type: "meeting",
    description: "Quarterly parent-teacher interaction session",
    venue: "Classrooms",
    organizer: "Academic Department",
    participants: 300,
    status: "upcoming"
  }
];

export const schoolStats = {
  totalStudents: 1250,
  totalTeachers: 85,
  totalClasses: 24,
  totalSubjects: 15,
  averageAttendance: 92,
  passPercentage: 95,
  totalStaff: 120,
  totalRevenue: "$2,450,000",
  totalExpenses: "$2,100,000"
};

export const reports = [
  {
    id: 1,
    title: "Monthly Attendance Report",
    type: "attendance",
    generatedDate: "2024-01-31",
    downloadUrl: "#",
    generatedBy: "System",
    size: "2.4 MB"
  },
  {
    id: 2,
    title: "Academic Performance Report",
    type: "academic",
    generatedDate: "2024-01-30",
    downloadUrl: "#",
    generatedBy: "Principal",
    size: "3.1 MB"
  },
  {
    id: 3,
    title: "Fee Collection Report",
    type: "financial",
    generatedDate: "2024-01-29",
    downloadUrl: "#",
    generatedBy: "Admin",
    size: "1.8 MB"
  },
  {
    id: 4,
    title: "Teacher Performance Report",
    type: "performance",
    generatedDate: "2024-01-28",
    downloadUrl: "#",
    generatedBy: "Principal",
    size: "2.7 MB"
  }
];

export const circulars = [
  {
    id: 1,
    title: "New Academic Session Guidelines",
    content: "Important guidelines for the new academic session starting from April 2024. All staff members are requested to follow the updated curriculum and assessment patterns.",
    date: "2024-01-20",
    issuedBy: "Principal",
    targetAudience: "all",
    priority: "high",
    status: "active"
  },
  {
    id: 2,
    title: "Parent-Teacher Meeting",
    content: "Parent-teacher meeting scheduled for February 10th, 2024. All class teachers should prepare progress reports for their respective students.",
    date: "2024-01-18",
    issuedBy: "Principal",
    targetAudience: "teachers",
    priority: "medium",
    status: "active"
  },
  {
    id: 3,
    title: "Digital Learning Initiative",
    content: "Implementation of new digital learning tools and platforms. Training sessions will be conducted for all teaching staff.",
    date: "2024-01-15",
    issuedBy: "Principal",
    targetAudience: "teachers",
    priority: "high",
    status: "active"
  }
];

export const performanceData = {
  classPerformance: [
    { class: "10th Grade A", average: 82.5, students: 35, improvement: 5.2 },
    { class: "10th Grade B", average: 78.2, students: 32, improvement: 3.1 },
    { class: "11th Grade A", average: 85.7, students: 28, improvement: 7.3 },
    { class: "11th Grade B", average: 80.1, students: 30, improvement: 4.8 }
  ],
  subjectPerformance: [
    { subject: "Mathematics", average: 78.5, passRate: 92 },
    { subject: "Physics", average: 75.2, passRate: 88 },
    { subject: "Chemistry", average: 82.1, passRate: 94 },
    { subject: "Biology", average: 79.8, passRate: 90 },
    { subject: "English", average: 85.3, passRate: 96 },
    { subject: "History", average: 77.6, passRate: 89 }
  ]
};

export const systemUsers = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex.johnson@school.edu",
    role: "student",
    status: "active",
    lastLogin: "2024-01-30",
    class: "10th Grade A"
  },
  {
    id: 2,
    name: "Sarah Williams",
    email: "sarah.williams@school.edu",
    role: "teacher",
    status: "active",
    lastLogin: "2024-01-30",
    department: "Mathematics"
  },
  {
    id: 3,
    name: "Dr. Michael Brown",
    email: "michael.brown@school.edu",
    role: "principal",
    status: "active",
    lastLogin: "2024-01-30",
    department: "Administration"
  },
  {
    id: 4,
    name: "Jennifer Davis",
    email: "jennifer.davis@school.edu",
    role: "admin",
    status: "active",
    lastLogin: "2024-01-30",
    department: "IT"
  }
];

export const financialData = {
  monthlyRevenue: [
    { month: "Jan", amount: 245000, expenses: 210000 },
    { month: "Feb", amount: 238000, expenses: 205000 },
    { month: "Mar", amount: 252000, expenses: 215000 },
    { month: "Apr", amount: 248000, expenses: 212000 }
  ],
  feeCollection: {
    collected: 2100000,
    pending: 350000,
    total: 2450000,
    percentage: 85.7
  }
};
