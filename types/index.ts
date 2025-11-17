export interface Student {
  _id?: string;
  fullname: string;
  phone: string;
  email: string;
  nationalId?: string | null;
  batchId: string;
  qrCode: string;
  isBlocked: boolean;
  absentCount: number;
  createdAt?: Date;
}

export interface Attendance {
  _id?: string;
  studentId: string;
  date: string; // YYYY-MM-DD format
  status: 'IN' | 'OUT';
  checkInTime?: Date;
  checkOutTime?: Date;
  createdAt?: Date;
}

export interface Course {
  _id?: string;
  name: string;
  description?: string;
  createdAt?: Date;
}

export interface Batch {
  _id?: string;
  name: string;
  courseId: string;
  createdAt?: Date;
}

export interface Warning {
  _id?: string;
  studentId: string;
  date: string;
  type: 'absent_warning' | 'block_notification';
  createdAt?: Date;
}

export interface User {
  _id?: string;
  email: string;
  password: string;
  role: 'admin';
  createdAt?: Date;
}

