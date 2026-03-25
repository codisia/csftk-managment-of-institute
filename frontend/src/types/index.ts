export interface User {
  id: string;
  email: string;
  role: 'admin' | 'student' | 'teacher';
  profile: {
    firstName: string;
    lastName: string;
    avatar?: string;
  };
}

export interface Student {
  id: string;
  userId: string;
  studentId: string;
  credits: number;
  average: number;
  status: 'active' | 'inactive';
  pfeEligible: boolean;
  pfeStatus: 'eligible' | 'conditional' | 'not_eligible';
}

export interface Teacher {
  id: string;
  userId: string;
  teacherId: string;
  department: string;
  specializations: string[];
}

export interface PFEProject {
  id: string;
  studentId: string;
  title: string;
  description: string;
  supervisorId?: string;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  submittedAt?: Date;
}

export interface PreRegistration {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}

export interface News {
  id: string;
  title: string;
  content: string;
  author: string;
  publishedAt: Date;
  category: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  type: 'academic' | 'social' | 'sports';
}