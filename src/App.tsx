/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  CalendarPlus, 
  Stethoscope, 
  Users, 
  History, 
  Bell, 
  Search,
  CheckCircle2,
  Clock,
  UserPlus,
  ChevronRight,
  MoreVertical,
  Plus,
  Trash2,
  Calendar as CalendarIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Patient, 
  Doctor, 
  Appointment, 
  Consultation, 
  Prescription, 
  FollowUp,
  AppointmentStatus 
} from './types';
import { useHMSData, initializeData } from './lib/storage';

type Tab = 'dashboard' | 'booking' | 'doctor' | 'history';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { 
    patients, doctors, appointments, consultations, followUps,
    savePatients, saveAppointments, saveConsultations, saveFollowUps 
  } = useHMSData();

  useEffect(() => {
    initializeData();
  }, []);

  // Close sidebar on tab change on mobile
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard 
          appointments={appointments} 
          patients={patients} 
          doctors={doctors}
          followUps={followUps}
        />;
      case 'booking':
        return <BookingForm 
          doctors={doctors} 
          patients={patients}
          appointments={appointments}
          onBook={(newPatient, newAppointment) => {
            if (!patients.find(p => p.id === newPatient.id)) {
              savePatients([...patients, newPatient]);
            }
            saveAppointments([...appointments, newAppointment]);
            setActiveTab('dashboard');
          }}
        />;
      case 'doctor':
        return <DoctorPanel 
          doctors={doctors}
          appointments={appointments}
          patients={patients}
          onConsultationComplete={(appointmentId, consultation, nextVisitDate) => {
            const updatedAppointments = appointments.map(app => 
              app.id === appointmentId ? { ...app, status: 'COMPLETED' as AppointmentStatus } : app
            );
            saveAppointments(updatedAppointments);
            saveConsultations([...consultations, consultation]);
            
            if (nextVisitDate) {
              const appointment = appointments.find(a => a.id === appointmentId);
              if (appointment) {
                const newFollowUp: FollowUp = {
                  id: Math.random().toString(36).substr(2, 9),
                  patientId: appointment.patientId,
                  doctorId: appointment.doctorId,
                  nextVisitDate,
                  status: 'PENDING'
                };
                saveFollowUps([...followUps, newFollowUp]);
              }
            }
          }}
        />;
      case 'history':
        return <PatientHistory 
          patients={patients}
          appointments={appointments}
          consultations={consultations}
          doctors={doctors}
        />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 flex flex-col z-50 transition-transform duration-300 lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Stethoscope size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">MediFlow</h1>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-600 lg:hidden"
          >
            <Plus className="rotate-45" size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 py-4">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <SidebarItem 
            icon={<CalendarPlus size={20} />} 
            label="Book Appointment" 
            active={activeTab === 'booking'} 
            onClick={() => setActiveTab('booking')} 
          />
          <SidebarItem 
            icon={<Stethoscope size={20} />} 
            label="Doctor Panel" 
            active={activeTab === 'doctor'} 
            onClick={() => setActiveTab('doctor')} 
          />
          <SidebarItem 
            icon={<History size={20} />} 
            label="Patient History" 
            active={activeTab === 'history'} 
            onClick={() => setActiveTab('history')} 
          />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div>
              <p className="text-xs font-semibold">Admin Panel</p>
              <p className="text-[10px] text-slate-500">Hospital Staff</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <header className="h-16 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden"
            >
              <MoreVertical size={20} />
            </button>
            <h2 className="text-lg font-semibold capitalize">{activeTab.replace('-', ' ')}</h2>
          </div>
          <div className="flex items-center gap-2 lg:gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
              <Bell size={20} />
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-1 lg:mx-2"></div>
            <div className="flex items-center gap-2">
              <span className="text-xs lg:text-sm font-medium text-slate-600 hidden sm:inline">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
              <span className="text-xs font-medium text-slate-600 sm:hidden">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
        active 
          ? 'bg-blue-50 text-blue-600 shadow-sm' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

// --- Dashboard Module ---
function Dashboard({ appointments, patients, doctors, followUps }: { appointments: Appointment[], patients: Patient[], doctors: Doctor[], followUps: FollowUp[] }) {
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(a => a.date === today);
  
  const stats = {
    total: todayAppointments.length,
    completed: todayAppointments.filter(a => a.status === 'COMPLETED').length,
    pending: todayAppointments.filter(a => a.status === 'BOOKED').length,
    missed: todayAppointments.filter(a => a.status === 'MISSED' || a.status === 'SKIPPED').length,
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard label="Total Bookings" value={stats.total} icon={<Users className="text-blue-600" />} color="blue" />
        <StatCard label="Completed" value={stats.completed} icon={<CheckCircle2 className="text-emerald-600" />} color="emerald" />
        <StatCard label="Pending" value={stats.pending} icon={<Clock className="text-amber-600" />} color="amber" />
        <StatCard label="Missed/Skipped" value={stats.missed} icon={<Bell className="text-rose-600" />} color="rose" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Recent Appointments */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Today's Queue</h3>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">Live Updates</span>
          </div>
          <div className="divide-y divide-slate-50">
            {todayAppointments.length > 0 ? (
              todayAppointments.map(app => {
                const patient = patients.find(p => p.id === app.patientId);
                const doctor = doctors.find(d => d.id === app.doctorId);
                return (
                  <div key={app.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                        {app.tokenNo}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{patient?.name}</p>
                        <p className="text-xs text-slate-500">{doctor?.name} • {app.slotTime}</p>
                      </div>
                    </div>
                    <StatusBadge status={app.status} />
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center text-slate-400">
                <p>No appointments booked for today yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Follow-ups */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">Upcoming Follow-ups</h3>
          </div>
          <div className="p-4 space-y-4">
            {followUps.filter(f => f.status === 'PENDING').slice(0, 5).map(follow => {
              const patient = patients.find(p => p.id === follow.patientId);
              return (
                <div key={follow.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">{patient?.name}</p>
                    <p className="text-[10px] text-slate-500">{patient?.phone}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-[10px] text-slate-500 font-medium whitespace-nowrap">
                      {new Date(follow.nextVisitDate).toLocaleDateString()}
                    </p>
                    <ChevronRight size={16} className="text-slate-300" />
                  </div>
                </div>
              );
            })}
            {followUps.length === 0 && (
              <p className="text-center text-slate-400 text-sm py-8">No pending follow-ups.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }: { label: string, value: number, icon: React.ReactNode, color: string }) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-100',
    emerald: 'bg-emerald-50 border-emerald-100',
    amber: 'bg-amber-50 border-amber-100',
    rose: 'bg-rose-50 border-rose-100',
  };

  return (
    <div className={`p-6 rounded-2xl border bg-white shadow-sm flex items-start justify-between`}>
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
        <p className="text-3xl font-bold text-slate-800">{value}</p>
      </div>
      <div className={`p-3 rounded-xl ${colors[color]}`}>
        {icon}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: AppointmentStatus }) {
  const styles: Record<AppointmentStatus, string> = {
    BOOKED: 'bg-blue-50 text-blue-600',
    COMPLETED: 'bg-emerald-50 text-emerald-600',
    SKIPPED: 'bg-slate-100 text-slate-600',
    MISSED: 'bg-rose-50 text-rose-600',
  };
  return (
    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
}

// --- Booking Module ---
function BookingForm({ doctors, patients, appointments, onBook }: { doctors: Doctor[], patients: Patient[], appointments: Appointment[], onBook: (p: Patient, a: Appointment) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    gender: 'Male' as Patient['gender'],
    doctorId: '',
    date: new Date().toISOString().split('T')[0],
    problem: '',
    description: ''
  });

  const availableSlots = useMemo(() => {
    if (!formData.doctorId || !formData.date) return [];
    
    const slots = [];
    let startTime = 9 * 60; // 9:00 AM in minutes
    const endTime = 17 * 60; // 5:00 PM in minutes
    const interval = 10;

    const bookedSlots = appointments
      .filter(a => a.doctorId === formData.doctorId && a.date === formData.date)
      .map(a => a.slotTime);

    while (startTime < endTime) {
      const hours = Math.floor(startTime / 60);
      const minutes = startTime % 60;
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      const timeStr = `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
      
      if (!bookedSlots.includes(timeStr)) {
        slots.push(timeStr);
      }
      startTime += interval;
    }
    return slots;
  }, [formData.doctorId, formData.date, appointments]);

  const [selectedSlot, setSelectedSlot] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    const patientId = Math.random().toString(36).substr(2, 9);
    const newPatient: Patient = {
      id: patientId,
      name: formData.name,
      phone: formData.phone,
      age: parseInt(formData.age),
      gender: formData.gender
    };

    const todayAppointmentsForDoctor = appointments.filter(
      a => a.doctorId === formData.doctorId && a.date === formData.date
    );
    const tokenNo = todayAppointmentsForDoctor.length + 1;

    const newAppointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      patientId,
      doctorId: formData.doctorId,
      date: formData.date,
      slotTime: selectedSlot,
      tokenNo,
      status: 'BOOKED',
      problem: formData.problem,
      description: formData.description
    };

    onBook(newPatient, newAppointment);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 lg:p-8 border-b border-slate-100">
        <h3 className="text-xl font-bold text-slate-800">New Appointment</h3>
        <p className="text-sm text-slate-500">Fill in the details to schedule a patient visit.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 lg:p-8 space-y-6 lg:space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Patient Name</label>
            <input 
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="Full Name"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Phone Number</label>
            <input 
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="+1 234 567 890"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Age</label>
            <input 
              required
              type="number"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="25"
              value={formData.age}
              onChange={e => setFormData({...formData, age: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Gender</label>
            <select 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={formData.gender}
              onChange={e => setFormData({...formData, gender: e.target.value as Patient['gender']})}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div className="h-[1px] bg-slate-100"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Select Doctor</label>
            <select 
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={formData.doctorId}
              onChange={e => setFormData({...formData, doctorId: e.target.value})}
            >
              <option value="">Choose a doctor</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Date</label>
            <input 
              required
              type="date"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
            />
          </div>
        </div>

        {formData.doctorId && (
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-700">Available Slots (10 min intervals)</label>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
              {availableSlots.map(slot => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2 text-[10px] sm:text-xs font-medium rounded-lg border transition-all ${
                    selectedSlot === slot 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                      : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Problem / Purpose</label>
          <input 
            required
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="e.g. Regular Checkup, Fever, etc."
            value={formData.problem}
            onChange={e => setFormData({...formData, problem: e.target.value})}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Description (Optional)</label>
          <textarea 
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all min-h-[100px]"
            placeholder="Additional notes..."
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
        </div>

        <button 
          type="submit"
          disabled={!selectedSlot}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition-all transform active:scale-[0.98]"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

// --- Doctor Panel Module ---
function DoctorPanel({ doctors, appointments, patients, onConsultationComplete }: { doctors: Doctor[], appointments: Appointment[], patients: Patient[], onConsultationComplete: (id: string, c: Consultation, next?: string) => void }) {
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0]?.id || '');
  const [activeAppointmentId, setActiveAppointmentId] = useState<string | null>(null);
  
  const today = new Date().toISOString().split('T')[0];
  const queue = appointments.filter(a => 
    a.doctorId === selectedDoctorId && 
    a.date === today && 
    a.status !== 'COMPLETED'
  );
  const completedQueue = appointments.filter(a => 
    a.doctorId === selectedDoctorId && 
    a.date === today && 
    a.status === 'COMPLETED'
  );
  const activeAppointment = appointments.find(a => a.id === activeAppointmentId);
  const activePatient = patients.find(p => p.id === activeAppointment?.patientId);

  // Consultation Form State
  const [remarks, setRemarks] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [nextVisitDate, setNextVisitDate] = useState('');
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [newPrescription, setNewPrescription] = useState<Prescription>({
    tabletName: '',
    morning: false,
    afternoon: false,
    evening: false,
    night: false,
    diet: ''
  });

  const handleAddPrescription = () => {
    if (!newPrescription.tabletName) return;
    setPrescriptions([...prescriptions, newPrescription]);
    setNewPrescription({
      tabletName: '',
      morning: false,
      afternoon: false,
      evening: false,
      night: false,
      diet: ''
    });
  };

  const handleComplete = () => {
    if (!activeAppointmentId) return;
    const consultation: Consultation = {
      id: Math.random().toString(36).substr(2, 9),
      appointmentId: activeAppointmentId,
      remarks,
      diagnosis,
      prescriptions,
      nextVisitDate: nextVisitDate || undefined
    };
    onConsultationComplete(activeAppointmentId, consultation, nextVisitDate);
    setActiveAppointmentId(null);
    setRemarks('');
    setDiagnosis('');
    setPrescriptions([]);
    setNextVisitDate('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
      {/* Left: Queue */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-auto lg:h-[calc(100vh-12rem)] max-h-[400px] lg:max-h-none">
        <div className="p-4 lg:p-6 border-b border-slate-100">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Select Doctor</label>
          <select 
            className="w-full p-2 rounded-lg bg-slate-50 border-none text-sm font-semibold outline-none"
            value={selectedDoctorId}
            onChange={e => setSelectedDoctorId(e.target.value)}
          >
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-800 px-2 flex items-center justify-between">
              Waiting Queue
              <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">{queue.length}</span>
            </h4>
            {queue.length > 0 ? (
              queue.map(app => {
                const patient = patients.find(p => p.id === app.patientId);
                const isActive = activeAppointmentId === app.id;
                return (
                  <button
                    key={app.id}
                    onClick={() => setActiveAppointmentId(app.id)}
                    className={`w-full p-4 rounded-xl border text-left transition-all ${
                      isActive 
                        ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                        : 'bg-white border-slate-100 hover:border-blue-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-blue-500' : 'bg-slate-100 text-slate-500'}`}>
                        Token #{app.tokenNo}
                      </span>
                      <span className="text-[10px] opacity-80">{app.slotTime}</span>
                    </div>
                    <p className="font-bold text-sm truncate">{patient?.name}</p>
                    <p className={`text-[10px] truncate ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>{app.problem}</p>
                  </button>
                );
              })
            ) : (
              <p className="text-center text-slate-400 text-sm py-8">No patients waiting.</p>
            )}
          </div>

          {completedQueue.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-slate-50">
              <h4 className="text-sm font-bold text-slate-400 px-2 flex items-center justify-between">
                Completed
                <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{completedQueue.length}</span>
              </h4>
              {completedQueue.map(app => {
                const patient = patients.find(p => p.id === app.patientId);
                return (
                  <div key={app.id} className="p-3 rounded-xl border border-slate-50 bg-slate-50/50 opacity-60">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-slate-400">Token #{app.tokenNo}</span>
                      <CheckCircle2 size={12} className="text-emerald-500" />
                    </div>
                    <p className="font-bold text-xs text-slate-600 truncate">{patient?.name}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right: Consultation Area */}
      <div className="lg:col-span-2 space-y-6">
        {activeAppointment ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-auto lg:h-[calc(100vh-12rem)]">
            <div className="p-4 lg:p-6 border-b border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-base lg:text-lg">
                  {activePatient?.name[0]}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm lg:text-base">{activePatient?.name}</h3>
                  <p className="text-[10px] lg:text-xs text-slate-500">{activePatient?.age} yrs • {activePatient?.gender} • {activePatient?.phone}</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Problem</p>
                <p className="text-xs lg:text-sm font-semibold text-blue-600">{activeAppointment.problem}</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-6 lg:space-y-8">
              {/* Remarks & Diagnosis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Clinical Remarks</label>
                  <textarea 
                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px] text-sm"
                    placeholder="Enter observations..."
                    value={remarks}
                    onChange={e => setRemarks(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Diagnosis</label>
                  <textarea 
                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px] text-sm"
                    placeholder="Enter diagnosis..."
                    value={diagnosis}
                    onChange={e => setDiagnosis(e.target.value)}
                  />
                </div>
              </div>

              {/* Prescription Section */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <Plus size={16} className="text-blue-600" /> Prescription
                </h4>
                
                {/* Prescription List */}
                <div className="space-y-2">
                  {prescriptions.map((p, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex-1">
                        <p className="text-sm font-bold">{p.tabletName}</p>
                        <div className="flex gap-4 mt-1">
                          <TimeTag label="M" active={p.morning} />
                          <TimeTag label="A" active={p.afternoon} />
                          <TimeTag label="E" active={p.evening} />
                          <TimeTag label="N" active={p.night} />
                          {p.diet && <span className="text-[10px] text-slate-400 italic ml-2">Diet: {p.diet}</span>}
                        </div>
                      </div>
                      <button 
                        onClick={() => setPrescriptions(prescriptions.filter((_, i) => i !== idx))}
                        className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add New Prescription */}
                <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      className="px-4 py-2 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Medicine Name"
                      value={newPrescription.tabletName}
                      onChange={e => setNewPrescription({...newPrescription, tabletName: e.target.value})}
                    />
                    <input 
                      className="px-4 py-2 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Diet Instructions (e.g. After food)"
                      value={newPrescription.diet}
                      onChange={e => setNewPrescription({...newPrescription, diet: e.target.value})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-3">
                      <Checkbox label="Morning" checked={newPrescription.morning} onChange={v => setNewPrescription({...newPrescription, morning: v})} />
                      <Checkbox label="Afternoon" checked={newPrescription.afternoon} onChange={v => setNewPrescription({...newPrescription, afternoon: v})} />
                      <Checkbox label="Evening" checked={newPrescription.evening} onChange={v => setNewPrescription({...newPrescription, evening: v})} />
                      <Checkbox label="Night" checked={newPrescription.night} onChange={v => setNewPrescription({...newPrescription, night: v})} />
                    </div>
                    <button 
                      type="button"
                      onClick={handleAddPrescription}
                      className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-lg hover:bg-slate-900 transition-all"
                    >
                      Add Medicine
                    </button>
                  </div>
                </div>
              </div>

              {/* Follow up */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
                  <div className="flex-1 space-y-2">
                    <label className="text-sm font-bold text-slate-700">Next Visit Date (Follow-up)</label>
                    <input 
                      type="date"
                      className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      value={nextVisitDate}
                      onChange={e => setNextVisitDate(e.target.value)}
                    />
                  </div>
                  <div className="flex-1">
                    <button 
                      onClick={handleComplete}
                      className="w-full py-3 lg:py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-100 transition-all"
                    >
                      Complete Consultation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 border-dashed p-12 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
              <UserPlus size={40} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No Active Patient</h3>
            <p className="text-sm text-slate-400 max-w-xs mx-auto mt-2">Select a patient from the queue to start the consultation.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function TimeTag({ label, active }: { label: string, active: boolean }) {
  return (
    <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold ${active ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'}`}>
      {label}
    </span>
  );
}

function Checkbox({ label, checked, onChange }: { label: string, checked: boolean, onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <div 
        onClick={() => onChange(!checked)}
        className={`w-5 h-5 rounded border-2 transition-all flex items-center justify-center ${checked ? 'bg-blue-600 border-blue-600' : 'border-slate-200 group-hover:border-blue-300'}`}
      >
        {checked && <CheckCircle2 size={12} className="text-white" />}
      </div>
      <span className="text-xs font-medium text-slate-600">{label}</span>
    </label>
  );
}

// --- Patient History Module ---
function PatientHistory({ patients, appointments, consultations, doctors }: { patients: Patient[], appointments: Appointment[], consultations: Consultation[], doctors: Doctor[] }) {
  const [search, setSearch] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.phone.includes(search)
  );

  const patientHistory = useMemo(() => {
    if (!selectedPatientId) return [];
    return appointments
      .filter(a => a.patientId === selectedPatientId && a.status === 'COMPLETED')
      .map(app => ({
        ...app,
        consultation: consultations.find(c => c.appointmentId === app.id),
        doctor: doctors.find(d => d.id === app.doctorId)
      }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [selectedPatientId, appointments, consultations, doctors]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
      {/* Patient List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-auto lg:h-[calc(100vh-12rem)] max-h-[300px] lg:max-h-none">
        <div className="p-4 lg:p-6 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border-none text-sm outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search patient..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filteredPatients.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedPatientId(p.id)}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                selectedPatientId === p.id 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                  : 'bg-white border-slate-100 hover:border-blue-200 hover:bg-slate-50'
              }`}
            >
              <p className="font-bold text-sm">{p.name}</p>
              <p className={`text-xs ${selectedPatientId === p.id ? 'text-blue-100' : 'text-slate-500'}`}>{p.phone}</p>
            </button>
          ))}
        </div>
      </div>

      {/* History Details */}
      <div className="lg:col-span-2 space-y-6">
        {selectedPatientId ? (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Medical Timeline</h3>
              <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
                {patientHistory.map((visit, idx) => (
                  <div key={visit.id} className="relative pl-12">
                    <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center z-10">
                      <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    </div>
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">{new Date(visit.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                          <h4 className="font-bold text-slate-800">{visit.doctor?.name}</h4>
                        </div>
                        <span className="text-xs font-medium text-slate-400">{visit.slotTime}</span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Diagnosis</p>
                          <p className="text-sm text-slate-700">{visit.consultation?.diagnosis || 'No diagnosis recorded'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Remarks</p>
                          <p className="text-sm text-slate-700">{visit.consultation?.remarks || 'No remarks recorded'}</p>
                        </div>
                      </div>

                      {visit.consultation?.prescriptions && visit.consultation.prescriptions.length > 0 && (
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Prescribed Medicines</p>
                          <div className="flex flex-wrap gap-2">
                            {visit.consultation.prescriptions.map((p, i) => (
                              <div key={i} className="px-3 py-2 bg-white rounded-lg border border-slate-100 text-xs shadow-sm">
                                <span className="font-bold">{p.tabletName}</span>
                                <span className="mx-2 text-slate-300">|</span>
                                <span className="text-slate-500">
                                  {[p.morning && 'M', p.afternoon && 'A', p.evening && 'E', p.night && 'N'].filter(Boolean).join('-')}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {patientHistory.length === 0 && (
                  <p className="text-center text-slate-400 py-12">No completed visits found for this patient.</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 border-dashed p-12 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
              <History size={40} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Select Patient</h3>
            <p className="text-sm text-slate-400 max-w-xs mx-auto mt-2">Choose a patient from the list to view their full medical history and previous consultations.</p>
          </div>
        )}
      </div>
    </div>
  );
}
