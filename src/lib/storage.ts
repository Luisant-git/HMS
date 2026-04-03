import { Patient, Doctor, Appointment, Consultation, FollowUp } from '../types';

const STORAGE_KEYS = {
  PATIENTS: 'hms_patients',
  DOCTORS: 'hms_doctors',
  APPOINTMENTS: 'hms_appointments',
  CONSULTATIONS: 'hms_consultations',
  FOLLOW_UPS: 'hms_follow_ups',
};

export const getStorageData = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const setStorageData = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initial Doctors if none exist
const DEFAULT_DOCTORS: Doctor[] = [
  { id: 'd1', name: 'Dr. Sarah Smith', specialization: 'Cardiologist' },
  { id: 'd2', name: 'Dr. James Wilson', specialization: 'Dermatologist' },
  { id: 'd3', name: 'Dr. Emily Chen', specialization: 'Pediatrician' },
  { id: 'd4', name: 'Dr. Michael Brown', specialization: 'General Physician' },
];

export const initializeData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.DOCTORS)) {
    setStorageData(STORAGE_KEYS.DOCTORS, DEFAULT_DOCTORS);
  }
};

export const useHMSData = () => {
  const patients = getStorageData<Patient[]>(STORAGE_KEYS.PATIENTS, []);
  const doctors = getStorageData<Doctor[]>(STORAGE_KEYS.DOCTORS, DEFAULT_DOCTORS);
  const appointments = getStorageData<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, []);
  const consultations = getStorageData<Consultation[]>(STORAGE_KEYS.CONSULTATIONS, []);
  const followUps = getStorageData<FollowUp[]>(STORAGE_KEYS.FOLLOW_UPS, []);

  return {
    patients,
    doctors,
    appointments,
    consultations,
    followUps,
    savePatients: (data: Patient[]) => setStorageData(STORAGE_KEYS.PATIENTS, data),
    saveAppointments: (data: Appointment[]) => setStorageData(STORAGE_KEYS.APPOINTMENTS, data),
    saveConsultations: (data: Consultation[]) => setStorageData(STORAGE_KEYS.CONSULTATIONS, data),
    saveFollowUps: (data: FollowUp[]) => setStorageData(STORAGE_KEYS.FOLLOW_UPS, data),
  };
};
