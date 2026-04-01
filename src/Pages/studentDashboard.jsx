import React from 'react';
import Navbar from '../components/Navbar';

export default function StudentDashboard() {
  const user = {
    name: "Shee Anshu Swapan Kumar",
    email: "anshu.shee.cg@gmail.com",
    mobile: "9879975142",
    dob: "N/A",
    university: "SUxCG 702",
    uid: "108578",
  };

  const attendance = {
    present: 151,
    total: 208,
    bonus: 3,
    target: 75,
    startDate: "29/01/2026",
    endDate: "30/06/2026",
  };

  const percentage = Math.round((attendance.present / attendance.total) * 100);
  const barColor = percentage < attendance.target ? 'bg-yellow-500' : 'bg-green-500';

  const subjects = [
    { id: "SU11",   name: "GIT & GITHUB" },
    { id: "SU12",   name: "C Language" },
    { id: "SU13",   name: "HTML/CSS/JS" },
    { id: "SU14",   name: "UI/UX FIGMA" },
    { id: "SU15",   name: "MATHS" },
    { id: "SU16",   name: "JavaScript" },
    { id: "SU0208", name: "Industry Readiness 02" },
    { id: "SU0207", name: "Industry Readiness 01" },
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
    <div className="min-h-screen bg-[#0a0a0a] text-[#e0e0e0] font-sans">
      <Navbar />

      <main className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col gap-2.5">

        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-3.5">
            <p className="text-sm text-gray-500 mb-1.5 font-medium">University</p>
            <p className="text-2xl font-extrabold text-white">{user.university}</p>
          </div>
          <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-3.5">
            <p className="text-sm text-gray-500 mb-1.5 font-medium">UID</p>
            <p className="text-2xl font-extrabold text-white">{user.uid}</p>
          </div>
          <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-3.5">
            <p className="text-sm text-gray-500 mb-1.5 font-medium">Subjects</p>
            <p className="text-2xl font-extrabold text-white">{subjects.length}</p>
          </div>
        </div>

        {/* ── ATTENDANCE BAR ── */}
        <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-4">
          <div className="flex justify-between items-center mb-2.5">
            <div className="flex items-center gap-2.5">
              <span className="text-base font-bold text-white">Semester 2 Attendance</span>
              <span className="bg-[#1e3a8a] text-[#60a5fa] text-xs font-bold px-2 py-0.5 rounded border border-[#1e40af]">+{attendance.bonus} Bonus</span>
              <span className="bg-[#2e1065] text-[#a78bfa] text-xs font-bold px-2 py-0.5 rounded border border-[#4c1d95]">{attendance.target} %</span>
            </div>
            <span className="text-sm font-bold text-gray-400">{percentage}%</span>
          </div>
          <div className="w-full h-1.5 bg-[#222] rounded-full overflow-hidden">
            <div className={`h-full ${barColor} rounded-full`} style={{ width: `${percentage}%` }} />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-sm text-gray-500">Present {attendance.present} / {attendance.total} marked sessions</span>
            <span className="text-sm text-gray-500">{attendance.startDate} – {attendance.endDate}</span>
          </div>
        </div>

        <div className="grid gap-2.5" style={{ gridTemplateColumns: '2fr 5fr' }}>

          {/* LEFT: Profile Card */}
          <div className="bg-[#141414] border border-[#222] rounded-xl p-4 self-start">
            <div className="flex items-center gap-3.5 mb-3.5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-base font-extrabold text-white shrink-0">
                AS
              </div>
              <div>
                <p className="text-[15px] font-extrabold text-white leading-snug">{user.name}</p>
                <p className="text-sm text-gray-500 mt-1">{user.email}</p>
              </div>
            </div>
            <div className="flex flex-col gap-3.5">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Mobile</span>
                <span className="text-sm text-gray-300 font-semibold">{user.mobile}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">DOB</span>
                <span className="text-sm text-gray-300 font-semibold">{user.dob}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">University</span>
                <span className="text-sm text-white font-extrabold">{user.university}</span>
              </div>
            </div>
          </div>


          <div className="bg-[#141414] border border-[#222] rounded-xl p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[15px] font-bold text-white">Subjects</h2>
              <button className="text-sm text-gray-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer">View attendance</button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {subjects.map((sub) => (
                <div key={sub.id} className="bg-[#0f0f0f] border border-[#222] rounded-lg px-3.5 py-2.5 cursor-pointer hover:border-gray-600 transition-colors">
                  <span className="text-sm text-[#c8c8c8] font-medium">{sub.id} – {sub.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── MENTORS ── */}
        <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-4">
          <h2 className="text-[15px] font-bold text-white mb-3">Mentors</h2>
          <div className="flex items-center gap-3.5 bg-[#0f0f0f] border border-[#222] rounded-xl px-4 py-3 w-fit">
            <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-extrabold text-base shrink-0">
              R
            </div>
            <div>
              <p className="text-[15px] font-bold text-white">{mentor.name}</p>
              <p className="text-sm text-gray-500 mt-0.5">{mentor.batch}</p>
            </div>
          </div>
        </div>

        {/* ── ASSIGNMENTS ── */}
        <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-4">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-bold text-white">Assignments</h2>
              <span className="text-sm text-gray-500">(0/0 - 0%)</span>
            </div>
            <div className="flex items-center gap-3.5">
              <span className="text-sm text-gray-500">Pending: 0</span>
              <button className="text-sm text-blue-500 hover:underline bg-transparent border-none cursor-pointer">View all</button>
            </div>
          </div>
          <p className="text-[15px] text-gray-500">No pending assignments. Great job!</p>
        </div>

        {/* ── UPCOMING EVENTS ── */}
        <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-[15px] font-bold text-white">Upcoming Events</h2>
            <div className="flex items-center gap-3.5">
              <span className="text-sm text-gray-500">0 shown</span>
              <button className="text-sm text-blue-500 hover:underline bg-transparent border-none cursor-pointer">View all</button>
            </div>
          </div>
          <p className="text-[15px] text-gray-500">No upcoming events.</p>
        </div>

        {/* ── QUICK ACTIONS ── */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-[#141414] border border-[#222] rounded-xl px-4 py-3 cursor-pointer hover:border-gray-600 transition-colors">
            <p className="text-xs text-gray-500 mb-1.5">Need help?</p>
            <p className="text-sm font-bold text-white">Contact your <span className="text-blue-400">mentor</span></p>
          </div>
          <div className="bg-[#141414] border border-[#222] rounded-xl px-4 py-3 cursor-pointer hover:border-gray-600 transition-colors">
            <p className="text-xs text-gray-500 mb-1.5">Timetable</p>
            <p className="text-sm font-bold text-white">Check classes <span className="text-xs text-gray-500 font-normal">(coming soon)</span></p>
          </div>
          <div className="bg-[#141414] border border-[#222] rounded-xl px-4 py-3 cursor-pointer hover:border-gray-600 transition-colors">
            <p className="text-xs text-gray-500 mb-1.5">Chat</p>
            <p className="text-sm font-bold text-white">View Chat Groups</p>
          </div>
        </div>

      </main>
    </div>
  );
}