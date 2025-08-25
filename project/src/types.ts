export interface Subject {
  name: string;
  credits: number;
  grade: string;
  gradePoints: number;
  weightedScore: number;
}

export interface Semester {
  semesterNumber: number;
  subjects: Subject[];
  gpa: number;
  totalCredits: number;
}

export type MenuOption = 'menu' | 'gpa' | 'cgpa';

export const gradeMapping: { [key: string]: number } = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'U': 0
};
