export interface Student {
  id: number;
  fullName: string;
  dob: string;
  pob: string;
  ethnicity: string;
  gender: 'Nam' | 'Nữ';
  priority: number;
  address: string;
}

export interface ParentInfo {
  id: number;
  fatherInfo: string;
  motherInfo: string;
}

export type Tab = 'lop1-2' | 'lop3' | 'lop4-5';
export type SubTab = 'sem1' | 'sem2';