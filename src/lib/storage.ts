import { useState } from 'react';
import { Patient, Doctor, Appointment, Consultation, FollowUp } from '../types';
import { DUMMY_DOCTORS, DUMMY_PATIENTS, DUMMY_APPOINTMENTS, DUMMY_CONSULTATIONS, DUMMY_FOLLOW_UPS } from './data';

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

export const initializeData = () => {
  setStorageData(STORAGE_KEYS.DOCTORS, DUMMY_DOCTORS);
  setStorageData(STORAGE_KEYS.PATIENTS, DUMMY_PATIENTS);
  setStorageData(STORAGE_KEYS.APPOINTMENTS, DUMMY_APPOINTMENTS);
  setStorageData(STORAGE_KEYS.CONSULTATIONS, DUMMY_CONSULTATIONS);
  setStorageData(STORAGE_KEYS.FOLLOW_UPS, DUMMY_FOLLOW_UPS);
};

export const useHMSData = () => {
  const [patients, setPatients] = useState<Patient[]>(() => { initializeData(); return getStorageData(STORAGE_KEYS.PATIENTS, DUMMY_PATIENTS); });
  const [doctors] = useState<Doctor[]>(() => getStorageData(STORAGE_KEYS.DOCTORS, DUMMY_DOCTORS));
  const [appointments, setAppointments] = useState<Appointment[]>(() => getStorageData(STORAGE_KEYS.APPOINTMENTS, DUMMY_APPOINTMENTS));
  const [consultations, setConsultations] = useState<Consultation[]>(() => getStorageData(STORAGE_KEYS.CONSULTATIONS, DUMMY_CONSULTATIONS));
  const [followUps, setFollowUps] = useState<FollowUp[]>(() => getStorageData(STORAGE_KEYS.FOLLOW_UPS, DUMMY_FOLLOW_UPS));

  return {
    patients,
    doctors,
    appointments,
    consultations,
    followUps,
    savePatients: (data: Patient[]) => { setStorageData(STORAGE_KEYS.PATIENTS, data); setPatients(data); },
    saveAppointments: (data: Appointment[]) => { setStorageData(STORAGE_KEYS.APPOINTMENTS, data); setAppointments(data); },
    saveConsultations: (data: Consultation[]) => { setStorageData(STORAGE_KEYS.CONSULTATIONS, data); setConsultations(data); },
    saveFollowUps: (data: FollowUp[]) => { setStorageData(STORAGE_KEYS.FOLLOW_UPS, data); setFollowUps(data); },
  };
};
