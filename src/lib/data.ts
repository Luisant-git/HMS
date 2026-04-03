import { Patient, Doctor, Appointment, Consultation, FollowUp } from '../types';

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
const in3Days = new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0];
const in7Days = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];

export const DUMMY_DOCTORS: Doctor[] = [
  { id: 'd1', name: 'Dr. Sarah Smith', specialization: 'Cardiologist' },
  { id: 'd2', name: 'Dr. James Wilson', specialization: 'Dermatologist' },
  { id: 'd3', name: 'Dr. Emily Chen', specialization: 'Pediatrician' },
  { id: 'd4', name: 'Dr. Michael Brown', specialization: 'General Physician' },
];

export const DUMMY_PATIENTS: Patient[] = [
  { id: 'p1', name: 'Ravi Kumar', phone: '9876543210', age: 45, gender: 'Male' },
  { id: 'p2', name: 'Priya Sharma', phone: '9123456780', age: 32, gender: 'Female' },
  { id: 'p3', name: 'Arjun Mehta', phone: '9988776655', age: 28, gender: 'Male' },
  { id: 'p4', name: 'Sunita Patel', phone: '9001122334', age: 55, gender: 'Female' },
  { id: 'p5', name: 'Kiran Das', phone: '9765432100', age: 10, gender: 'Male' },
  { id: 'p6', name: 'Meena Joshi', phone: '9654321098', age: 38, gender: 'Female' },
  { id: 'p7', name: 'Deepak Nair', phone: '9543210987', age: 62, gender: 'Male' },
  { id: 'p8', name: 'Anjali Singh', phone: '9432109876', age: 24, gender: 'Female' },
];

export const DUMMY_APPOINTMENTS: Appointment[] = [
  { id: 'a1', patientId: 'p1', doctorId: 'd1', date: today, slotTime: '09:00 AM', tokenNo: 1, status: 'COMPLETED', problem: 'Chest Pain', bp: '140/90', spo2: '96', temperature: '37.2' },
  { id: 'a2', patientId: 'p2', doctorId: 'd1', date: today, slotTime: '09:10 AM', tokenNo: 2, status: 'COMPLETED', problem: 'Palpitations', bp: '120/80', spo2: '98', temperature: '36.8' },
  { id: 'a3', patientId: 'p3', doctorId: 'd2', date: today, slotTime: '09:00 AM', tokenNo: 1, status: 'BOOKED', problem: 'Skin Rash', bp: '118/76', spo2: '99', temperature: '37.0' },
  { id: 'a4', patientId: 'p4', doctorId: 'd4', date: today, slotTime: '10:00 AM', tokenNo: 1, status: 'BOOKED', problem: 'Diabetes Follow-up', bp: '130/85', spo2: '97', temperature: '37.1' },
  { id: 'a5', patientId: 'p5', doctorId: 'd3', date: today, slotTime: '11:00 AM', tokenNo: 1, status: 'BOOKED', problem: 'Fever & Cold', bp: '100/65', spo2: '97', temperature: '38.5' },
  { id: 'a6', patientId: 'p6', doctorId: 'd4', date: today, slotTime: '11:30 AM', tokenNo: 2, status: 'BOOKED', problem: 'Headache', bp: '122/78', spo2: '98', temperature: '37.3' },
  { id: 'a7', patientId: 'p7', doctorId: 'd1', date: today, slotTime: '02:00 PM', tokenNo: 3, status: 'BOOKED', problem: 'Shortness of Breath', bp: '150/95', spo2: '94', temperature: '37.0' },
  { id: 'a8', patientId: 'p8', doctorId: 'd2', date: today, slotTime: '03:00 PM', tokenNo: 2, status: 'BOOKED', problem: 'Acne Treatment', bp: '110/70', spo2: '99', temperature: '36.6' },
  { id: 'a9', patientId: 'p1', doctorId: 'd1', date: yesterday, slotTime: '09:00 AM', tokenNo: 1, status: 'COMPLETED', problem: 'Routine Checkup', bp: '138/88', spo2: '96', temperature: '37.0' },
  { id: 'a10', patientId: 'p2', doctorId: 'd4', date: yesterday, slotTime: '10:00 AM', tokenNo: 1, status: 'COMPLETED', problem: 'Back Pain', bp: '118/75', spo2: '98', temperature: '36.9' },
];

export const DUMMY_CONSULTATIONS: Consultation[] = [
  {
    id: 'c1', appointmentId: 'a1', diagnosis: 'Hypertension Stage 1', remarks: 'Patient reports frequent chest tightness. ECG normal.',
    prescriptions: [
      { tabletName: 'Amlodipine 5mg', morning: true, afternoon: false, evening: false, night: false, diet: 'After food' },
      { tabletName: 'Aspirin 75mg', morning: false, afternoon: false, evening: false, night: true, diet: 'After food' },
    ],
    nextVisitDate: in7Days,
  },
  {
    id: 'c2', appointmentId: 'a2', diagnosis: 'Anxiety-induced Palpitations', remarks: 'No structural heart disease. Advised stress management.',
    prescriptions: [
      { tabletName: 'Propranolol 10mg', morning: true, afternoon: false, evening: false, night: true, diet: 'Before food' },
    ],
    nextVisitDate: in3Days,
  },
  {
    id: 'c9', appointmentId: 'a9', diagnosis: 'Stable Hypertension', remarks: 'BP well controlled. Continue current medication.',
    prescriptions: [
      { tabletName: 'Amlodipine 5mg', morning: true, afternoon: false, evening: false, night: false, diet: 'After food' },
    ],
    nextVisitDate: in7Days,
  },
  {
    id: 'c10', appointmentId: 'a10', diagnosis: 'Lumbar Muscle Strain', remarks: 'Advised physiotherapy and rest.',
    prescriptions: [
      { tabletName: 'Ibuprofen 400mg', morning: true, afternoon: true, evening: false, night: false, diet: 'After food' },
      { tabletName: 'Muscle Relaxant', morning: false, afternoon: false, evening: false, night: true, diet: 'After food' },
    ],
  },
];

export const DUMMY_FOLLOW_UPS: FollowUp[] = [
  { id: 'f1', patientId: 'p1', doctorId: 'd1', nextVisitDate: in7Days, status: 'PENDING' },
  { id: 'f2', patientId: 'p2', doctorId: 'd1', nextVisitDate: in3Days, status: 'PENDING' },
  { id: 'f3', patientId: 'p4', doctorId: 'd4', nextVisitDate: tomorrow, status: 'PENDING' },
  { id: 'f4', patientId: 'p7', doctorId: 'd1', nextVisitDate: in3Days, status: 'PENDING' },
  { id: 'f5', patientId: 'p5', doctorId: 'd3', nextVisitDate: in7Days, status: 'PENDING' },
];
