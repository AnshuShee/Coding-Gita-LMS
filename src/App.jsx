import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './Pages/Landing';
import Login from './Pages/Login';
import StudentDashboard from './Pages/studentDashboard';
import Attendance from './Pages/Attendance';
import ApplyLeave from './Pages/ApplyLeave';
import Profile from './Pages/Profile';
import Calendar from './Pages/Calendar';
import Chat from './Pages/Chat';

const Placeholder = ({ title }) => (
  <div className="flex h-screen items-center justify-center bg-[#080808] text-white">
    <h1 className="text-3xl font-bold">{title} Page Coming Soon</h1>
  </div>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/student/attendance" element={<Attendance />} />
      <Route path="/student/profile" element={<Profile />} />
      <Route path="/student/calendar" element={<Calendar />} />
      <Route path="/student/chat" element={<Chat />} />
      
      <Route path="/student/semester-attendance" element={<Placeholder title="Semester Attendance" />} />
      <Route path="/student/feedback" element={<Placeholder title="Feedback" />} />
      <Route path="/student/weekly-feedback" element={<Placeholder title="Weekly Feedback" />} />
      <Route path="/student/apply-leave" element={<ApplyLeave />} />
    </Routes>
  );
}

export default App;