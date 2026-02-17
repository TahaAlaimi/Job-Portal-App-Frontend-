import  {
    Search, 
    Users,
    FileText,
    MessageSquare,
    BarChart3,
    Shield,
    Clock,
    Award,
    Briefcase,
    Building2,
    LayoutDashboard,
    Plus,
} from"lucide-react";

export const jobSeekerFeatures = [
    {
        icon: Search,
        title: "Smart Job Matching",
        description: "AI-powered algorithm matches you with relevant job opportunities based on your skills and preferences.",
    },
    {
        icon: FileText,
        title: "Resume Builder",
        description: "Create professional resumes with our intuitive builder and templates designed by experts.",
    },
    {
        icon: MessageSquare,
        title: "Direct Communication",
        description: "Connect directly with hiring managers and recruiters through our secure messaging system.",
    },
    {
        icon: Award,
        title: "Skill Assessment",
        description: "Showcase your abilities with verified skill tests and earn badges that employers trust.",
    },
];
export const employerFeatures = [
    {
        icon: Users,
        title: "Talent Pool Action",
        description: "Access our vast database of pre-screened candidates and find the perfect fit for your team.",
    },
    {
        icon: BarChart3,
        title: "Analytics Dashboard",
        description: "Track your hiring performance with detailed analytics and insights on candidate engagement.",
    },
    {
        icon: Shield,
        title: "Verified Candidates",
        description: "All candidates undergo background verification to ensure you're hiring trustworthy professionals.",
    },
    {
        icon: Clock,
        title: "Quick Hiring",
        description: "Streamlined hiring process reduces time-to-hire by 60% with automated screening tools.",
    },
];
// Navigation items configuration 
export const NAVIGATION_MENU = [
    { id: "employer-dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "post-job", name: "Post a Job", icon: Plus },
    { id: "manage-jobs", name: "Manage Jobs", icon: Briefcase },
    { id: "company-profile", name: "Company Profile", icon: Building2 },
];

// Catigories and job types
export const CATEGORIES = [
    { value: "Engineering", Label: "Engineering" },
    { value: "Design", Label: "Design" },
    { value: "Marketing", Label: "Marketing" },
    { value: "Sales", Label: "Sales" },
    { value: " IT & Software", Label: "IT & Software" },
    { value: "Finance", Label: "Finance" },
    { value: "HR", Label: "Human Resources" },
    { value: "Customer Service", Label: "Customer Service" },
    { value: "Product", Label: "Product" },
    { value: "Operations", Label: "Operations" },
    { value : "Other", Label: "Other" },
];

export const JOB_TYPES = [
    { value: "Full-time", label: "Full-time" },
    { value: "Part-time", label: "Part-time" },
    { value: "Contract", label: "Contract" },
    { value: "Remote", label: "Remote" },
    { value: "Internship", label: "Internship" },
];

export const SALARY_RANGES = [
    "Less than $1000",
    "$1000 - $15,000",
    "More than $15,000",
];
