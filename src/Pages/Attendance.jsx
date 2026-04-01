import React from 'react';
import Navbar from '../components/Navbar';

export default function Attendance() {
  const today = new Date().toISOString().split('T')[0]; // 2026-03-25

  const todayAttendance = [
    { id: 'SU0204', name: 'OOPS(C++)',                     status: 'present' },
    { id: 'SU0203', name: 'NoSQL Database(MongoDB/Redis)', status: 'present' },
    { id: 'SU0202', name: 'NodeJS',                        status: 'present' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e0e0e0] font-sans">
      <Navbar />

      <main className="max-w-[960px] mx-auto px-4 py-6">

        {/* Overview Card */}
        <div className="bg-[#141414] border border-[#222] rounded-xl px-6 py-5">
          <h2 className="text-[17px] font-bold text-white mb-5">Overview</h2>

          {/* Inner box */}
          <div className="bg-[#0f0f0f] border border-[#1e1e1e] rounded-xl px-5 py-5">
            <p className="text-base font-bold text-white">Today's Attendance</p>
            <p className="text-[13px] text-gray-500 mt-0.5">Date: {today}</p>

            <div className="flex flex-col gap-2.5 mt-5">
              {todayAttendance.map((subject) => (
                <div
                  key={subject.id}
                  className="flex justify-between items-center bg-[#141414] border border-[#1e1e1e] rounded-lg px-4 py-3.5"
                >
                  <span className="text-sm text-[#d0d0d0] font-medium">
                    {subject.id} – {subject.name}
                  </span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-md border ${
                    subject.status === 'present'
                      ? 'text-green-400 bg-[#052e16] border-[#166534]'
                      : 'text-red-400 bg-[#2d0a0a] border-[#7f1d1d]'
                  }`}>
                    {subject.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
