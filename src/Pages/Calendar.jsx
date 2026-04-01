import React from 'react';
import Navbar from '../components/Navbar';

export default function Calendar() {
  const legend = [
    { label: "Assignment", color: "bg-blue-500" },
    { label: "result announcement", color: "bg-purple-500" },
    { label: "Festival celebration", color: "bg-orange-500" },
    { label: "Placement drives", color: "bg-green-500" },
    { label: "Emergency situations", color: "bg-red-500" },
    { label: "holiday", color: "bg-pink-500" },
    { label: "orientation", color: "bg-cyan-500" },
    { label: "Hackathon participation", color: "bg-teal-500" },
    { label: "Company work (official tasks or visits)", color: "bg-indigo-500" },
    { label: "Travel-related reasons", color: "bg-sky-500" },
    { label: "exam", color: "bg-rose-500" },
    { label: "convocation", color: "bg-fuchsia-500" },
    { label: "College events (seminars, workshops...)", color: "bg-blue-400" },
    { label: "Interviews", color: "bg-emerald-500" },
    { label: "Duty leave", color: "bg-violet-500" },
    { label: "class test", color: "bg-amber-500" },
    { label: "Personal reasons", color: "bg-orange-400" },
    { label: "Sick leave / medical reasons", color: "bg-red-600" },
    { label: "Family functions", color: "bg-pink-400" },
    { label: "Others", color: "bg-gray-500" },
  ];

  const daysInMonth = 30;
  const startDay = 3; // Wednesday (0: Sun, 1: Mon, 2: Tue, 3: Wed)
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e0e0e0] font-sans pb-12">
      <Navbar />

      <main className="max-w-[1240px] mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Calendar</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT: Calendar Grid Container */}
          <div className="lg:col-span-2 bg-[#141414] border border-[#222] rounded-2xl p-6">
            
            {/* Calendar Header */}
            <div className="flex justify-between items-center mb-8">
              <div className="flex gap-2">
                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1a1a1a] border border-[#333] hover:border-gray-500 transition-colors cursor-pointer text-gray-400">←</button>
                <button className="px-4 h-8 flex items-center justify-center rounded-lg bg-[#1a1a1a] border border-[#333] hover:border-gray-500 transition-colors cursor-pointer text-sm font-bold text-white">Today</button>
              </div>
              <h2 className="text-lg font-bold text-white">April 2026</h2>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1a1a1a] border border-[#333] hover:border-gray-500 transition-colors cursor-pointer text-gray-400">→</button>
            </div>

            {/* Legend Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3 mb-10">
              {legend.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${item.color} shrink-0`} />
                  <span className="text-[11px] text-gray-500 truncate">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 border-t border-l border-[#1f1f1f]">
              {weekDays.map(day => (
                <div key={day} className="py-3 text-center text-xs font-bold text-gray-500 border-r border-b border-[#1f1f1f] bg-[#0f0f0f]">
                  {day}
                </div>
              ))}
              
              {/* Empty cells before month start */}
              {Array.from({ length: startDay }).map((_, i) => (
                <div key={`empty-${i}`} className="h-24 border-r border-b border-[#1f1f1f]" />
              ))}

              {/* Days */}
              {days.map(day => (
                <div 
                  key={day} 
                  className={`h-24 p-2 border-r border-b border-[#1f1f1f] relative transition-colors hover:bg-[#1a1a1a] cursor-pointer ${day === 1 ? 'z-10' : ''}`}
                >
                  {day === 1 && (
                    <div className="absolute inset-[1px] border-2 border-blue-500 rounded-lg pointer-events-none" />
                  )}
                  <span className={`text-sm font-bold ${day === 1 ? 'text-white' : 'text-gray-400'}`}>
                    {day}
                  </span>
                </div>
              ))}

              {/* Empty cells after month end */}
              {Array.from({ length: (7 - (daysInMonth + startDay) % 7) % 7 }).map((_, i) => (
                <div key={`empty-end-${i}`} className="h-24 border-r border-b border-[#1f1f1f]" />
              ))}
            </div>
          </div>

          {/* RIGHT: Selected Day Details */}
          <div className="bg-[#141414] border border-[#222] rounded-2xl p-6 h-fit shrink-0">
            <h3 className="text-lg font-bold text-white mb-8">4/1/2026</h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm font-bold text-white mb-2">Events</p>
                <p className="text-sm text-gray-600">No events.</p>
              </div>

              <div>
                <p className="text-sm font-bold text-white mb-2">Leaves</p>
                <p className="text-sm text-gray-600">No leaves.</p>
              </div>

              <div>
                <p className="text-sm font-bold text-white mb-2">Attendance</p>
                <p className="text-xs text-gray-400 mb-2">Subject entries:</p>
                <div className="space-y-2">
                   <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <p className="text-sm text-gray-300">Maths 2 — present</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <p className="text-sm text-gray-300">NodeJS — present</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm font-bold text-white mb-2">Assignments</p>
                <p className="text-sm text-gray-600">None due.</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
