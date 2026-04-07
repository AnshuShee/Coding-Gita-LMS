import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { FileText, Calendar, Clock, Check, Plus, User } from 'lucide-react';

export default function ApplyLeave() {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [formData, setFormData] = useState({
    category: 'Select category',
    fromDate: '',
    toDate: '',
    leaveTime: '',
    returnTime: '',
    remarks: ''
  });

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('leaveRequests');
    if (saved) {
      setLeaveRequests(JSON.parse(saved));
    } else {
      const initial = [
        {
          id: 1,
          category: 'Duty leave',
          appliedDate: '3/27/2026',
          fromDate: '3/28/2026',
          toDate: '3/29/2026',
          leaveTime: '08:00',
          returnTime: '07:00',
          duration: '2 days',
          status: 'approved',
          remarks: 'Leave for District Football Match'
        },
        {
          id: 2,
          category: 'Hackathon participation',
          appliedDate: '1/7/2026',
          fromDate: '1/9/2026',
          toDate: '1/9/2026',
          leaveTime: '09:00',
          returnTime: '18:00',
          duration: '1 days',
          status: 'approved',
          remarks: 'Participating in university hackathon'
        }
      ];
      setLeaveRequests(initial);
      localStorage.setItem('leaveRequests', JSON.stringify(initial));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.category === 'Select category' || !formData.fromDate || !formData.toDate) {
      alert("Please fill in the required fields");
      return;
    }

    const newRequest = {
      id: Date.now(),
      ...formData,
      appliedDate: new Date().toLocaleDateString(),
      status: 'pending',
      duration: '1 days' 
    };

    const updated = [newRequest, ...leaveRequests];
    setLeaveRequests(updated);
    localStorage.setItem('leaveRequests', JSON.stringify(updated));
    
    setFormData({
      category: 'Select category',
      fromDate: '',
      toDate: '',
      leaveTime: '',
      returnTime: '',
      remarks: ''
    });
  };

  const stats = {
    total: leaveRequests.length,
    pending: leaveRequests.filter(r => r.status === 'pending').length,
    approved: leaveRequests.filter(r => r.status === 'approved').length,
    rejected: leaveRequests.filter(r => r.status === 'rejected').length,
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e0e0e0] font-sans">
      <Navbar />

      <main className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Apply for Leave</h1>
          <p className="text-sm text-gray-400">Submit your leave application and track your requests</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-5 flex flex-col justify-between h-28">
            <p className="text-2xl font-bold text-white mb-2">{stats.total}</p>
            <p className="text-xs text-gray-500 font-medium tracking-wide">Total Applications</p>
          </div>
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-5 flex flex-col justify-between h-28">
            <p className="text-2xl font-bold text-yellow-500 mb-2">{stats.pending}</p>
            <p className="text-xs text-gray-500 font-medium tracking-wide">Pending Review</p>
          </div>
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-5 flex flex-col justify-between h-28">
            <p className="text-2xl font-bold text-green-500 mb-2">{stats.approved}</p>
            <p className="text-xs text-gray-500 font-medium tracking-wide">Approved</p>
          </div>
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-5 flex flex-col justify-between h-28">
            <p className="text-2xl font-bold text-red-500 mb-2">{stats.rejected}</p>
            <p className="text-xs text-gray-500 font-medium tracking-wide">Rejected</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#222] flex items-center justify-center text-gray-400">
                <Plus size={20} />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">New Leave Application</h2>
                <p className="text-[11px] text-gray-500 mt-0.5">Fill out the form to submit your leave request</p>
              </div>
            </div>

            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Leave Category</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="bg-[#0a0a0a] border border-[#222] text-gray-300 text-sm rounded-lg p-3 outline-none focus:border-[#444] transition-all"
                >
                  <option>Select category</option>
                  <option>Duty leave</option>
                  <option>Medical leave</option>
                  <option>Casual leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">From Date</label>
                  <input 
                    type="date" 
                    name="fromDate"
                    value={formData.fromDate}
                    onChange={handleChange}
                    className="bg-[#0a0a0a] border border-[#222] text-gray-300 text-sm rounded-lg block w-full p-3 outline-none focus:border-[#444] transition-all [color-scheme:dark]" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">To Date</label>
                  <input 
                    type="date" 
                    name="toDate"
                    value={formData.toDate}
                    onChange={handleChange}
                    className="bg-[#0a0a0a] border border-[#222] text-gray-300 text-sm rounded-lg block w-full p-3 outline-none focus:border-[#444] transition-all [color-scheme:dark]" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Leave Time</label>
                  <input 
                    type="time" 
                    name="leaveTime"
                    value={formData.leaveTime}
                    onChange={handleChange}
                    className="bg-[#0a0a0a] border border-[#222] text-gray-300 text-sm rounded-lg block w-full p-3 outline-none focus:border-[#444] transition-all [color-scheme:dark]" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Return Time</label>
                  <input 
                    type="time" 
                    name="returnTime"
                    value={formData.returnTime}
                    onChange={handleChange}
                    className="bg-[#0a0a0a] border border-[#222] text-gray-300 text-sm rounded-lg block w-full p-3 outline-none focus:border-[#444] transition-all [color-scheme:dark]" 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Additional Remarks (Optional)</label>
                <textarea 
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  rows="3" 
                  placeholder="Any additional information..." 
                  className="bg-[#0a0a0a] border border-[#222] text-gray-300 text-sm rounded-lg block w-full p-3 outline-none focus:border-[#444] transition-all resize-none"
                ></textarea>
              </div>
              
              <button type="submit" className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-95">
                Submit Application
              </button>
            </form>
          </div>

          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#222] flex items-center justify-center text-gray-400">
                <User size={20} />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">My Leave Requests</h2>
                <p className="text-[11px] text-gray-500 mt-0.5">Track the status of your applications</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto pr-1 max-h-[600px] custom-scrollbar">
              {leaveRequests.map((request) => (
                <div key={request.id} className="bg-[#0a0a0a] border border-[#222] rounded-xl p-5 hover:border-[#333] transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3">
                       <div className="mt-1"><FileText className="text-gray-400 group-hover:text-white transition-colors" size={18} /></div>
                       <div>
                         <div className="text-white font-bold text-sm mb-1">{request.category}</div>
                         <div className="text-[10px] text-gray-500 font-medium">Applied on {request.appliedDate}</div>
                       </div>
                    </div>
                    <div className={`px-2.5 py-1 text-[10px] font-bold rounded flex items-center gap-1.5 border ${
                      request.status === 'approved' 
                        ? 'bg-[#052e16] text-green-400 border-[#14532d]' 
                        : request.status === 'pending'
                        ? 'bg-[#422006] text-yellow-500 border-[#713f12]'
                        : 'bg-[#450a0a] text-red-400 border-[#7f1d1d]'
                    }`}>
                      <Check size={12} /> {request.status}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-y-3 text-[11px] text-gray-400 mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-gray-500" /> {request.fromDate} - {request.toDate || request.fromDate}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-gray-500" /> {request.leaveTime || '00:00'} - {request.returnTime || '00:00'}
                    </div>
                  </div>
                  
                  {request.remarks && (
                    <div className="bg-[#111111] rounded-lg p-3 border border-[#1f1f1f]">
                       <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Remark:</div>
                       <div className="text-xs text-gray-400 leading-relaxed italic">"{request.remarks}"</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
