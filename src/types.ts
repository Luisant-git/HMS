export type AppointmentStatus = 'BOOKED' | 'COMPLETED' | 'SKIPPED' | 'MISSED';

export interface Patient {
  id: string;
  name: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  slotTime: string;
  tokenNo: number;
  status: AppointmentStatus;
  problem: string;
  description?: string;
  bp?: string;
  spo2?: string;
  temperature?: string;
}

export interface Prescription {
  tabletName: string;
  morning: boolean;
  afternoon: boolean;
  evening: boolean;
  night: boolean;
  diet?: string;
}

export interface Consultation {
  id: string;
  appointmentId: string;
  remarks: string;
  diagnosis: string;
  prescriptions: Prescription[];
  nextVisitDate?: string;
  bp?: string;
  spo2?: string;
  temperature?: string;
}

export interface FollowUp {
  id: string;
  patientId: string;
  doctorId: string;
  nextVisitDate: string;
  status: 'PENDING' | 'COMPLETED' | 'MISSED';
}
