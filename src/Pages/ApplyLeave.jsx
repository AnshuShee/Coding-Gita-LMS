import React from 'react';
import Navbar from '../components/Navbar';
import { FileText, Calendar, Clock, Check, Plus, User } from 'lucide-react';

export default function ApplyLeave() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e0e0e0] font-sans">
      <Navbar />

      <main className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Apply for Leave</h1>
          <p className="text-sm text-gray-400">Submit your leave application and track your requests</p>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-5 flex flex-col justify-between">
            <p className="text-2xl font-bold text-white mb-2">4</p>
            <p className="text-sm text-gray-500">Total Applications</p>
          </div>
          <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-5 flex flex-col justify-between">
            <p className="text-2xl font-bold text-orange-400 mb-2">0</p>
            <p className="text-sm text-gray-500">Pending Review</p>
          </div>
          <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-5 flex flex-col justify-between">
            <p className="text-2xl font-bold text-green-500 mb-2">4</p>
            <p className="text-sm text-gray-500">Approved</p>
          </div>
          <div className="bg-[#141414] border border-[#222] rounded-xl px-5 py-5 flex flex-col justify-between">
            <p className="text-2xl font-bold text-red-500 mb-2">0</p>
            <p className="text-sm text-gray-500">Rejected</p>
          </div>
        </div>

        {/* Main Content: Form Context and List Context */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* LEFT: Form */}
          <div className="bg-[#141414] border border-[#222] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#1e1e1e] border border-[#333] flex items-center justify-center text-gray-300">
                <Plus size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">New Leave Application</h2>
                <p className="text-xs text-gray-500">Fill out the form to submit your leave request</p>
              </div>
            </div>

            <form className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-300">Leave Category</label>
                <select className="bg-[#1a1a1a] border border-[#333] text-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 appearance-none outline-none">
                  <option>Select category</option>
                  <option>Duty leave</option>
                  <option>Medical leave</option>
                  <option>Casual leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-300">From Date</label>
                  <div className="relative">
                    <input type="text" placeholder="dd-mm-yyyy" className="bg-[#1a1a1a] border border-[#333] text-gray-300 text-sm rounded-lg block w-full p-2.5 outline-none placeholder-gray-500" />
                    <Calendar size={16} className="absolute right-3 top-3 text-gray-500" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-300">To Date</label>
                  <div className="relative">
                    <input type="text" placeholder="dd-mm-yyyy" className="bg-[#1a1a1a] border border-[#333] text-gray-300 text-sm rounded-lg block w-full p-2.5 outline-none placeholder-gray-500" />
                    <Calendar size={16} className="absolute right-3 top-3 text-gray-500" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-300">Leave Time</label>
                  <div className="relative">
                    <input type="text" placeholder="--:--" className="bg-[#1a1a1a] border border-[#333] text-gray-300 text-sm rounded-lg block w-full p-2.5 outline-none placeholder-gray-500" />
                    <Clock size={16} className="absolute right-3 top-3 text-gray-500" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-300">Return Time</label>
                  <div className="relative">
                    <input type="text" placeholder="--:--" className="bg-[#1a1a1a] border border-[#333] text-gray-300 text-sm rounded-lg block w-full p-2.5 outline-none placeholder-gray-500" />
                    <Clock size={16} className="absolute right-3 top-3 text-gray-500" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-300">Additional Remarks (Optional)</label>
                <textarea 
                  rows="3" 
                  placeholder="Any additional information for your mentor or admin" 
                  className="bg-[#1a1a1a] border border-[#333] text-gray-300 text-sm rounded-lg block w-full p-2.5 outline-none placeholder-gray-500 resize-none"
                ></textarea>
              </div>
              
              <button type="button" className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">
                Submit Application
              </button>
            </form>
          </div>

          {/* RIGHT: List */}
          <div className="bg-[#141414] border border-[#222] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#1e1e1e] border border-[#333] flex items-center justify-center text-gray-300">
                <User size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">My Leave Requests</h2>
                <p className="text-xs text-gray-500">Track the status of your applications</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              
              {/* Item 1 */}
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-3">
                     <div className="mt-1"><FileText className="text-gray-400" size={18} /></div>
                     <div>
                       <div className="text-white font-semibold text-sm mb-0.5">Duty leave</div>
                       <div className="text-xs text-gray-500">Applied on 3/27/2026</div>
                     </div>
                  </div>
                  <div className="px-2 py-1 bg-[#102a1b] text-green-500 text-xs rounded font-medium flex items-center gap-1 border border-[#173d27]">
                    <Check size={14} /> approved
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-gray-400 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-500" /> 3/28/2026 - 3/29/2026
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-gray-500" /> 08:00 - 07:00
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-500" /> 2 days
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={14} className="text-gray-500" /> 0 credits
                  </div>
                </div>
                
                <div className="bg-[#222] rounded-lg p-3">
                   <div className="text-xs text-gray-500 mb-1">Remark:</div>
                   <div className="text-sm text-gray-300">Leave for District Football Match</div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-3">
                     <div className="mt-1"><FileText className="text-gray-400" size={18} /></div>
                     <div>
                       <div className="text-white font-semibold text-sm mb-0.5">Hackathon participation</div>
                       <div className="text-xs text-gray-500">Applied on 1/7/2026</div>
                     </div>
                  </div>
                  <div className="px-2 py-1 bg-[#102a1b] text-green-500 text-xs rounded font-medium flex items-center gap-1 border border-[#173d27]">
                    <Check size={14} /> approved
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-gray-400 mb-0">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-500" /> 1/9/2026 - 1/9/2026
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-gray-500" /> 1 days
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
