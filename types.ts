
export enum AcademicLevel {
  QUALIFIER = 'Qualifier Level',
  FOUNDATION = 'Foundation Level',
  DIPLOMA_YEAR_1 = 'Diploma 1st Year',
  DIPLOMA_YEAR_2 = 'Diploma 2nd Year',
  DEGREE = 'Degree Level'
}

export enum ResourceType {
  NOTES = 'Notes',
  PYQ = 'PYQ',
  MINDMAP = 'Mindmap',
  ASSIGNMENT = 'Assignment',
  OTHERS = 'Others'
}

export interface Resource {
  id: string;
  title: string;
  courseId: string;
  type: ResourceType;
  author: string;
  authorEmail?: string;
  uploadDate: string;
  downloadUrl: string;
  description?: string;
  approved: boolean;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  level: AcademicLevel;
  term: number;
}

export interface User {
  id: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
  name: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type View = 'HOME' | 'COURSE_DETAILS' | 'ADMIN_DASHBOARD' | 'CONTRIBUTE' | 'REQUESTS' | 'MY_CONTRIBUTIONS';
