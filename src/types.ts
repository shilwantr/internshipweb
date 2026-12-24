export type AppPage =
  | 'home'
  | 'guidance'
  | 'projects'
  | 'internships'
  | 'mentors'
  | 'studio'
  | 'practice'
  | 'pricing'
  | 'contact'
  | 'terms'
  | 'refunds'
  | 'internship-certificates'
  | 'internship-guidance'
  | 'mock-interviews'
  | 'resume-review'
  | 'project-guidance'
  | 'courses'
  | 'articles';

export type AcademicYear = '1st Year' | '2nd Year' | '3rd Year' | '4th Year';

export type ProjectDomain = 'Web' | 'AI' | 'Core' | 'Design';

export type ProjectDifficulty = 'Beginner' | 'Intermediate' | 'Capstone';

export interface ProjectBlueprint {
  id: string;
  title: string;
  tagline: string;
  year: AcademicYear;
  domain: ProjectDomain;
  difficulty: ProjectDifficulty;
  duration: string;
  techStack: string[];
  squadCount: number;
  milestones: string[];
  mentorTip: string;
  outcome: string;
}

export type InternshipRole = 'Frontend' | 'Full-Stack' | 'AI / ML' | 'Design' | 'Systems';

export interface InternshipListing {
  id: string;
  role: string;
  company: string;
  companyType: string;
  category: InternshipRole;
  location: string;
  remote: boolean;
  stipend: string;
  deadline: string;
  yearEligibility: string;
  resumeTip: string;
  prepChecklist: string[];
}

export interface RoadmapTask {
  id: string;
  title: string;
  detail: string;
  category: 'Skills' | 'Project' | 'Career' | 'Community';
}

export interface YearRoadmap {
  year: AcademicYear;
  headline: string;
  subtitle: string;
  tasks: RoadmapTask[];
}

export type MentorTopic =
  | 'Resume Review'
  | 'Semester Roadmap'
  | 'Mock Interview'
  | 'Project Architecture';

export interface MentorProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  alumniNote: string;
  bio: string;
  specialties: MentorTopic[];
  availableSlots: string[];
  avatarVariant: 'glasses' | 'headphones' | 'bun' | 'cap';
}

export interface MentorBooking {
  id: string;
  mentorId: string;
  mentorName: string;
  topic: MentorTopic;
  slot: string;
  studentName: string;
  studentEmail: string;
  question: string;
  createdAt: string;
}

export interface CohortProfile {
  name: string;
  email: string;
  year: AcademicYear;
  track: string;
  joinedAt: string;
}

export interface UserProfile {
  uid: string;
  userId: string;
  name: string;
  mobile: string;
  email: string | null;
  photoURL: string | null;
  authProvider: 'mobile' | 'google';
  referralCode: string;
  referredByCode: string | null;
  referredByUid: string | null;
  referralCount: number;
  paidReferralCount?: number;
  seatStatus?: 'none' | 'initiated' | 'pending_verification' | 'completed';
  lastPaymentId?: string | null;
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  uid: string;
  userId: string;
  userName: string;
  mobile: string;
  email: string | null;
  referredByCode: string | null;
  referredByUid: string | null;
  paymentLink: string;
  cashfreeRefId?: string | null;
  status: 'initiated' | 'pending_verification' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface CampusQuote {
  id: string;
  quote: string;
  highlight: string;
  author: string;
  detail: string;
  outcome: string;
  avatarVariant: 'glasses' | 'bun' | 'tuft' | 'cap';
  accent: 'red' | 'blue';
}
