import React, { useState } from 'react';
import { Menu, X, Settings } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navLinks = [
  { label: "Dashboard",  path: "/student" },
  { label: "Attendance", path: "/student/attendance" },
  { label: "Calendar",   path: "/student/calendar" },
  { label: "Chat",       path: "/student/chat" },
];

const moreLinks = [
  { label: "Semester Attendance",     path: "/student/semester-attendance" },
  { label: "Feedback",                path: "/student/feedback" },
  { label: "Weekly Subject Feedback", path: "/student/weekly-feedback" },
  { label: "Apply Leave",             path: "/student/apply-leave" },
];

export default function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();
  const isActive  = (path) => location.pathname === path;

  return (
    <nav className="bg-[#080808] border-b border-[#1f1f1f] sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between h-14">

          {/* Left Side: Logo + Links */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#7c3aed] flex items-center justify-center text-[11px] font-extrabold text-white">
                SA
              </div>
              <span className="text-white font-bold text-sm">Student</span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => navigate(link.path)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    isActive(link.path)
                      ? 'bg-[#1f1f1f] text-white'
                      : 'text-gray-400 hover:text-white bg-transparent border-none'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              {/* More dropdown */}
              <div className="relative">
                <button
                  onClick={() => setMoreOpen(!moreOpen)}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-gray-400 hover:text-white bg-transparent border-none cursor-pointer"
                >
                  More <span className="text-xs">▾</span>
                </button>
                {moreOpen && (
                  <div className="absolute top-[110%] left-0 bg-[#111111] border border-[#222] rounded-xl p-1.5 min-w-[200px] z-50 shadow-xl">
                    {moreLinks.map((link) => (
                      <button
                        key={link.label}
                        onClick={() => { navigate(link.path); setMoreOpen(false); }}
                        className="block w-full text-left px-3.5 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#1a1a1a] rounded-lg cursor-pointer bg-transparent border-none"
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Settings + Hamburger (Only mobile) */}
          <div className="flex items-center gap-3">
             <div 
              className="relative py-1"
              onMouseEnter={() => setSettingsOpen(true)}
              onMouseLeave={() => setSettingsOpen(false)}
            >
              <button 
                className="bg-transparent border-none p-1.5 rounded-lg hover:bg-[#1f1f1f] transition-colors cursor-pointer"
              >
                <Settings size={18} className="text-gray-400 hover:text-white" />
              </button>
              
              {settingsOpen && (
                <div className="absolute top-[100%] right-0 bg-[#0f0f0f] border border-[#222] rounded-xl shadow-2xl min-w-[260px] overflow-hidden z-50">
                  {/* Profile Header */}
                  <div className="px-4 py-4 border-b border-[#1f1f1f] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-600 overflow-hidden shrink-0">
                      <img 
                        src="https://res.cloudinary.com/dhnczdpqj/image/upload/v1773738246/3504a569-8920-401c-a6f6-7c7350973141_xfuttq.png" 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white tracking-wide uppercase leading-tight">Shee Anshu Swapank...</p>
                    </div>
                  </div>
                  
                  {/* Menu Links */}
                  <div className="p-1.5 flex flex-col gap-0.5">
                    <button 
                      onClick={() => { navigate('/student/profile'); setSettingsOpen(false); }}
                      className="w-full text-left px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors bg-transparent border-none cursor-pointer font-medium"
                    >
                      View Profile
                    </button>
                    <button 
                      onClick={() => { navigate('/login'); setSettingsOpen(false); }}
                      className="w-full text-left px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors bg-transparent border-none cursor-pointer font-medium"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-400 hover:text-white bg-transparent border-none cursor-pointer flex items-center"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50">
          <div className="bg-[#121212] border-b border-[#1f1f1f] p-4">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-[11px] font-extrabold text-white">AS</div>
                <span className="text-white font-bold text-sm">Anshu Shee</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 bg-transparent border-none cursor-pointer"><X size={22} /></button>
            </div>
            <div className="flex flex-col gap-1">
              {[...navLinks, ...moreLinks].map((link) => (
                <button
                  key={link.label}
                  onClick={() => { navigate(link.path); setIsOpen(false); }}
                  className={`text-left px-4 py-3 rounded-xl text-sm font-medium cursor-pointer bg-transparent border-none ${
                    isActive(link.path) ? 'bg-[#1f1f1f] text-white' : 'text-gray-400'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <hr className="border-[#1f1f1f] my-2" />
              <button className="text-left px-4 py-3 text-sm text-gray-400 bg-transparent border-none cursor-pointer">View Profile</button>
              <button className="text-left px-4 py-3 text-sm text-red-400 bg-transparent border-none cursor-pointer">Logout</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}