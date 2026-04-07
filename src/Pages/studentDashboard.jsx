import React from 'react';
import Navbar from '../components/Navbar';

export default function StudentDashboard() {
  const user = {
    name: "SHEE ANSHU SWAPANKUMAR",
    email: "anshushee@gmail.com",
    mobile: "7113204979",
    dob: "N/A",
    university: "SUxCG 702",
    uid: "108578",
    avatar: "https://res.cloudinary.com/dhnczdpqj/image/upload/v1773738246/3504a569-8920-401c-a6f6-7c7350973141_xfuttq.png"
  };

  const attendance = {
    present: 155,
    total: 212,
    bonus: 3,
    target: 75,
    startDate: "1/29/2026",
    endDate: "6/30/2026",
  };

  const percentage = Math.round((attendance.present / attendance.total) * 100);
  const barColor = 'bg-[#fbbf24]'; // Specifically matching the yellow in the screenshot

  const subjects = [
    { id: "SU11",   name: "GIT & GITHUB" },
    { id: "SU12",   name: "C Language" },
    { id: "SU13",   name: "HTML/CSS/JS" },
    { id: "SU14",   name: "UI/UX FIGMA" },
    { id: "SU15",   name: "MATHS" },
    { id: "SU16",   name: "JavaScript" },
    { id: "SU0207", name: "Industry Readiness 01" },
    { id: "SU0208", name: "Industry Readiness 02" },
    { id: "SU0201", name: "ReactJS" },
    { id: "SU0202", name: "NodeJS" },
    { id: "SU0203", name: "NoSQL Database(Mon..." },
    { id: "SU0204", name: "OOPS(C++)" },
    { id: "SU0205", name: "Maths 2" },
    { id: "SU0206", name: "EVS" },
    { id: "SU0209", name: "Industry Readiness 03" },
    { id: "SU0210", name: "Industry Readiness 04" },
  ];

  const mentor = { name: "Reena", batch: "SUxCG 702" };

  return (
    <div className="min-h-screen bg-[#080808] text-[#e0e0e0] font-sans">
      <Navbar />

      <main className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col gap-4">

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-5 h-28 flex flex-col justify-between">
            <p className="text-xs text-gray-500 font-medium">University</p>
            <p className="text-2xl font-bold text-white mb-2">{user.university}</p>
          </div>
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-5 h-28 flex flex-col justify-between">
            <p className="text-xs text-gray-500 font-medium tracking-wide">UID</p>
            <p className="text-2xl font-bold text-white mb-2">{user.uid}</p>
          </div>
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-5 h-28 flex flex-col justify-between">
            <p className="text-xs text-gray-500 font-medium tracking-wide">Subjects</p>
            <p className="text-2xl font-bold text-white mb-2">{subjects.length}</p>
          </div>
        </div>

        {/* ── ATTENDANCE BAR ── */}
        <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-6 py-6">
          <div className="flex justify-between items-center mb-5">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-white">Semester 2 Attendance</span>
              <span className="bg-[#1e1b4b] text-[#818cf8] text-[10px] uppercase font-bold px-2 py-1 rounded border border-[#312e81]">+{attendance.bonus} Bonus</span>
              <span className="bg-[#2e1065] text-[#a78bfa] text-[10px] uppercase font-bold px-2 py-1 rounded border border-[#4c1d95]">{attendance.target} %</span>
            </div>
            <span className="text-xs font-bold text-gray-500">{percentage}%</span>
          </div>
          <div className="w-full h-2.5 bg-[#1a1a1a] rounded-full overflow-hidden mb-3">
            <div className={`h-full ${barColor} rounded-full`} style={{ width: `${percentage}%` }} />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-500 font-medium">Present {attendance.present} / {attendance.total} marked sessions</span>
            <span className="text-[11px] text-gray-500 font-medium">{attendance.startDate} - {attendance.endDate}</span>
          </div>
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr' }}>

          {/* LEFT: Profile Card */}
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6 h-full self-start min-h-[300px]">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-[#222]">
                <img 
                  src={user.avatar} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-bold text-white leading-tight">{user.name}</p>
                <p className="text-[11px] text-gray-500 mt-1">{user.email}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Mobile</span>
                <span className="text-xs text-gray-300 font-semibold">{user.mobile}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">DOB</span>
                <span className="text-xs text-gray-300 font-semibold">{user.dob}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-xs text-gray-500">University</span>
                <span className="text-xs text-white font-bold">{user.university}</span>
              </div>
            </div>
          </div>


          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-sm font-bold text-white tracking-wide">Subjects</h2>
              <button className="text-[11px] text-gray-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer">View attendance</button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {subjects.map((sub) => (
                <div key={sub.id} className="bg-[#0a0a0a] border border-[#222] rounded-lg px-4 py-3 cursor-pointer hover:border-[#444] transition-all group">
                  <span className="text-[11px] text-gray-400 group-hover:text-white font-medium">{sub.id} - {sub.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── BOTTOM GRID ── */}
        <div className="grid grid-cols-2 gap-4">
          {/* MENTORS */}
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6">
            <h2 className="text-sm font-bold text-white mb-6 tracking-wide">Mentors</h2>
            <div className="flex items-center gap-4 bg-[#0a0a0a] border border-[#222] rounded-xl px-5 py-4 w-fit hover:border-[#444] transition-all cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-lg shadow-teal-900/20">
                R
              </div>
              <div>
                <p className="text-sm font-bold text-white">{mentor.name}</p>
                <p className="text-[11px] text-gray-500 mt-1">{mentor.batch}</p>
              </div>
            </div>
          </div>

          {/* ASSIGNMENTS */}
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-white tracking-wide">Assignments</h2>
                <span className="text-[10px] text-gray-500 font-bold bg-[#1a1a1a] px-2 py-0.5 rounded border border-[#222]">(0/0 - 0%)</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-gray-500 font-medium tracking-tight">Pending: 0</span>
                <button className="text-[11px] text-indigo-400 hover:text-indigo-300 font-bold bg-transparent border-none cursor-pointer">View all</button>
              </div>
            </div>
            <div className="bg-[#0a0a0a] border border-[#222] border-dashed rounded-xl py-8 flex flex-col items-center justify-center gap-2">
              <p className="text-xs text-gray-400 font-medium">No pending assignments. Great job!</p>
            </div>
          </div>
        </div>

        {/* ── EVENTS & QUICK ACTIONS ── */}
        <div className="grid grid-cols-2 gap-4">
          {/* UPCOMING EVENTS */}
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-sm font-bold text-white tracking-wide">Upcoming Events</h2>
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-gray-500 font-medium">0 shown</span>
                <button className="text-[11px] text-indigo-400 hover:text-indigo-300 font-bold bg-transparent border-none cursor-pointer">View all</button>
              </div>
            </div>
            <div className="bg-[#0a0a0a] border border-[#222] border-dashed rounded-xl py-8 flex flex-col items-center justify-center">
              <p className="text-xs text-gray-400 font-medium">No upcoming events.</p>
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6">
            <h2 className="text-sm font-bold text-white mb-6 tracking-wide">Quick Actions</h2>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-4 cursor-pointer hover:border-[#444] transition-all flex flex-col gap-2 group">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Need help?</p>
                <p className="text-[11px] font-bold text-gray-300 group-hover:text-white">Contact <span className="text-indigo-400">mentor</span></p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-4 cursor-pointer hover:border-[#444] transition-all flex flex-col gap-2 group">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Timetable</p>
                <p className="text-[11px] font-bold text-gray-300 group-hover:text-white">Check classes</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-4 cursor-pointer hover:border-[#444] transition-all flex flex-col gap-2 group">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Chat</p>
                <p className="text-[11px] font-bold text-gray-300 group-hover:text-white">View Groups</p>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}