// Mock data for GIV GROUP OF COMPANIES

export const companyInfo = {
  name: "GIV GROUP OF COMPANIES",
  tagline: "Trust is earned, not given",
  email: "Yadneshgawali68@gmail.com",
  phones: ["9004629042", "8383938144", "8108171769"],
  address: "Mumbai, Maharashtra, India",
  footerText: "GIV Consultancy services is powered by VGS consultancy services"
};

export const teamMembers = [
  {
    id: 1,
    name: "Vijay T. Gawali",
    role: "Founder & Managing Director",
    expertise: "Tax Compliance & Business Strategy",
    experience: "15+ years"
  },
  {
    id: 2,
    name: "Yadnesh Gawali",
    role: "Director - Operations",
    expertise: "GST & Company Registration",
    experience: "10+ years"
  },
  {
    id: 3,
    name: "Ajinkya N. Furange",
    role: "Senior Consultant",
    expertise: "Accounting & Bookkeeping",
    experience: "8+ years"
  }
];

export const services = [
  {
    id: 1,
    title: "Accounting & Bookkeeping",
    slug: "accounting-bookkeeping",
    icon: "BookOpen",
    shortDesc: "Comprehensive accounting solutions for your business",
    description: "Professional accounting and bookkeeping services to keep your finances organized and compliant.",
    features: [
      "Daily Transaction Recording",
      "Financial Statement Preparation",
      "Bank Reconciliation",
      "Cash Flow Management",
      "Payroll Processing",
      "Accounts Payable/Receivable Management"
    ]
  },
  {
    id: 2,
    title: "Tax & Compliance Services",
    slug: "tax-compliance",
    icon: "FileText",
    shortDesc: "Stay compliant with all tax regulations",
    description: "Expert tax planning, filing, and compliance services to minimize your tax liability and avoid penalties.",
    features: [
      "Income Tax Return Filing",
      "GST Registration & Returns",
      "TDS Compliance & Returns",
      "Tax Planning & Advisory",
      "Notice & Demand Handling",
      "Tax Audit Services"
    ]
  },
  {
    id: 3,
    title: "Company Registration",
    slug: "company-registration",
    icon: "Building",
    shortDesc: "Register your business with ease",
    description: "Complete assistance in registering your business entity with all necessary compliance.",
    features: [
      "Proprietorship Registration",
      "Partnership Firm Registration",
      "LLP Registration",
      "Private Limited Company",
      "One Person Company (OPC)",
      "Section 8 Company Registration"
    ]
  },
  {
    id: 4,
    title: "GST Services",
    slug: "gst-services",
    icon: "Calculator",
    shortDesc: "Complete GST solutions",
    description: "End-to-end GST services from registration to return filing and compliance.",
    features: [
      "GST Registration",
      "GST Return Filing (GSTR-1, 3B)",
      "GST Annual Return",
      "Input Tax Credit Reconciliation",
      "GST Audit Support",
      "GST Advisory Services"
    ]
  },
  {
    id: 5,
    title: "Licensing & Registrations",
    slug: "licensing-registrations",
    icon: "Award",
    shortDesc: "All business licenses under one roof",
    description: "Get all necessary business licenses and registrations efficiently.",
    features: [
      "MSME/Udyam Registration",
      "IEC (Import Export Code)",
      "FSSAI License",
      "Shop & Establishment License",
      "Professional Tax Registration",
      "Trademark Registration"
    ]
  },
  {
    id: 6,
    title: "Audit Services",
    slug: "audit-services",
    icon: "ClipboardCheck",
    shortDesc: "Comprehensive audit solutions",
    description: "Professional audit services to ensure financial accuracy and compliance.",
    features: [
      "Statutory Audit",
      "Tax Audit",
      "Internal Audit",
      "GST Audit",
      "Stock Audit",
      "Compliance Audit"
    ]
  }
];

export const whyChooseUs = [
  {
    id: 1,
    title: "Expert Team",
    description: "Our team of qualified professionals has decades of combined experience",
    icon: "Users"
  },
  {
    id: 2,
    title: "Trust & Transparency",
    description: "We believe trust is earned through transparent and ethical practices",
    icon: "Shield"
  },
  {
    id: 3,
    title: "Timely Delivery",
    description: "We ensure all compliance deadlines are met without any delay",
    icon: "Clock"
  },
  {
    id: 4,
    title: "Affordable Pricing",
    description: "Quality services at competitive prices for businesses of all sizes",
    icon: "DollarSign"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    company: "Kumar Textiles Pvt Ltd",
    text: "GIV Group has been handling our accounts for 3 years now. Their expertise and timely service is exceptional.",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Sharma",
    company: "Sharma Enterprises",
    text: "Professional team that helped us with GST registration and compliance. Highly recommended!",
    rating: 5
  },
  {
    id: 3,
    name: "Amit Patel",
    company: "Patel Industries",
    text: "Their tax planning advice saved us lakhs in taxes. Very knowledgeable and trustworthy team.",
    rating: 5
  }
];

// Mock inquiry data for contact form
export const mockInquiries = [];

// Mock client data for dashboards
export const mockClients = [
  {
    id: 1,
    name: "Rajesh Kumar",
    company: "Kumar Textiles Pvt Ltd",
    email: "rajesh@kumartextiles.com",
    phone: "9876543210",
    services: ["Accounting", "GST Filing"],
    status: "Active",
    registrationDate: "2024-01-15"
  },
  {
    id: 2,
    name: "Priya Sharma",
    company: "Sharma Enterprises",
    email: "priya@sharmaent.com",
    phone: "9123456789",
    services: ["Company Registration", "Tax Filing"],
    status: "Active",
    registrationDate: "2024-02-20"
  }
];

export const mockServiceRequests = [
  {
    id: 1,
    clientId: 1,
    clientName: "Rajesh Kumar",
    service: "GST Return Filing",
    status: "In Progress",
    requestDate: "2024-03-01",
    dueDate: "2024-03-10",
    assignedTo: "Yadnesh Gawali"
  },
  {
    id: 2,
    clientId: 2,
    clientName: "Priya Sharma",
    service: "Income Tax Return",
    status: "Completed",
    requestDate: "2024-02-25",
    dueDate: "2024-03-05",
    assignedTo: "Vijay T. Gawali"
  }
];

export const mockDocuments = [
  {
    id: 1,
    clientId: 1,
    fileName: "PAN_Card.pdf",
    uploadDate: "2024-03-01",
    type: "Identity Proof",
    size: "245 KB"
  },
  {
    id: 2,
    clientId: 1,
    fileName: "Bank_Statement.pdf",
    uploadDate: "2024-03-02",
    type: "Financial Document",
    size: "1.2 MB"
  }
];

export const mockAnalytics = {
  totalClients: 45,
  activeServices: 87,
  completedThisMonth: 23,
  pendingTasks: 12,
  revenue: {
    thisMonth: 245000,
    lastMonth: 198000,
    growth: 23.7
  },
  serviceDistribution: [
    { name: "Accounting", value: 30 },
    { name: "Tax Services", value: 25 },
    { name: "GST", value: 20 },
    { name: "Registration", value: 15 },
    { name: "Others", value: 10 }
  ]
};
