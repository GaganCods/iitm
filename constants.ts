
import { AcademicLevel, Course, ResourceType, Resource } from './types';

export const COURSES: Course[] = [
  // Qualifier Level
  { id: 'ct1', name: 'CT', code: 'CT', level: AcademicLevel.QUALIFIER, term: 0 },
  { id: 'math1', name: 'Maths 1', code: 'MDS1', level: AcademicLevel.QUALIFIER, term: 0 },
  { id: 'stats1', name: 'Statistics 1', code: 'SDS1', level: AcademicLevel.QUALIFIER, term: 0 },
  { id: 'eng1', name: 'English 1', code: 'ENG1', level: AcademicLevel.QUALIFIER, term: 0 },

  // Foundation Level
  { id: 'python', name: 'Python', code: 'PY', level: AcademicLevel.FOUNDATION, term: 1 },
  { id: 'math2', name: 'Maths 2', code: 'MDS2', level: AcademicLevel.FOUNDATION, term: 1 },
  { id: 'stats2', name: 'Statistics 2', code: 'SDS2', level: AcademicLevel.FOUNDATION, term: 2 },
  { id: 'eng2', name: 'English 2', code: 'ENG2', level: AcademicLevel.FOUNDATION, term: 2 },

  // Diploma Year 1 (Programming)
  { id: 'dbms', name: 'Database Management Systems', code: 'DBMS', level: AcademicLevel.DIPLOMA_YEAR_1, term: 3 },
  { id: 'appdev1', name: 'Application Development I', code: 'MAD1', level: AcademicLevel.DIPLOMA_YEAR_1, term: 3 },
  { id: 'java', name: 'Programming in Java', code: 'JAVA', level: AcademicLevel.DIPLOMA_YEAR_1, term: 4 },

  // Diploma Year 2 (Data Science)
  { id: 'mlf', name: 'Machine Learning Foundations', code: 'MLF', level: AcademicLevel.DIPLOMA_YEAR_2, term: 5 },
  { id: 'mlp', name: 'Machine Learning Practice', code: 'MLP', level: AcademicLevel.DIPLOMA_YEAR_2, term: 5 },
  { id: 'ba', name: 'Business Analytics', code: 'BA', level: AcademicLevel.DIPLOMA_YEAR_2, term: 6 },

  // Degree Level
  { id: 'dl', name: 'Deep Learning', code: 'DL', level: AcademicLevel.DEGREE, term: 7 },
  { id: 'ai', name: 'Artificial Intelligence', code: 'AI', level: AcademicLevel.DEGREE, term: 8 },
  { id: 'strat', name: 'Strategies for Professional Growth', code: 'SPG', level: AcademicLevel.DEGREE, term: 8 },
];

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 'r1',
    title: 'Qualifier CT Complete Guide',
    courseId: 'ct1',
    type: ResourceType.NOTES,
    author: 'Pranav (Admin)',
    uploadDate: '2024-03-15',
    downloadUrl: '#',
    description: 'Everything you need to clear the CT qualifier exam.',
    approved: true
  },
  {
    id: 'r2',
    title: 'Maths 1 Quiz 1 PYQ (Jan 2024)',
    courseId: 'math1',
    type: ResourceType.PYQ,
    author: 'Rahul S.',
    uploadDate: '2024-03-20',
    downloadUrl: '#',
    description: 'Actual question paper from Jan 2024 session.',
    approved: true
  },
  {
    id: 'r3',
    title: 'MAD1 Project Mindmap',
    courseId: 'appdev1',
    type: ResourceType.MINDMAP,
    author: 'Priya K.',
    uploadDate: '2024-03-25',
    downloadUrl: '#',
    description: 'Visual architecture for the MAD1 project.',
    approved: true
  }
];
