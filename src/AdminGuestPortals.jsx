import React, { useState } from 'react';
import {
  FileText, Cpu, Megaphone, Activity,
  ShieldCheck, CheckCircle, DollarSign, Users,
  Link2, ExternalLink, UserCheck, Ban
} from 'lucide-react';

// ============================================================================
// 1. DEDICATED GUEST LECTURER DASHBOARD
// ============================================================================
export function GuestLecturerDashboard({ darkMode = false, userName, alerts }) {
  const [topic, setTopic] = useState('');
  const [handoutUrl, setHandoutUrl] = useState('');
  const [sessions, setSessions] = useState([
    {
      id: 1,
      title: 'AI Use Training: Prompt Engineering for Competitive Exams',
      date: 'Dec 4, 2026',
      attendees: 118,
      url: 'https://ncert.nic.in'
    },
    {
      id: 2,
      title: 'Public Awareness: Cyber Security & Deepfake Prevention',
      date: 'Dec 8, 2026',
      attendees: 94,
      url: 'https://cybercrime.gov.in'
    },
  ]);

  const surface = darkMode
    ? 'bg-[#1a1917] border-stone-800 text-stone-100'
    : 'bg-white border-stone-200/90 text-stone-800 shadow-2xs';

  const subtleBox = darkMode
    ? 'bg-[#141312] border-stone-800 text-stone-300'
    : 'bg-[#faf9f6] border-stone-200/80 text-stone-700';

  const inputStyle = darkMode
    ? 'bg-stone-900 border-stone-700 text-stone-100'
    : 'bg-white border-stone-300 text-stone-900';

  const handleAddSession = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setSessions((prev) => [
      {
        id: Date.now(),
        title: topic,
        date: 'Upcoming',
        attendees: 0,
        url: handoutUrl || 'https://ncert.nic.in'
      },
      ...prev,
    ]);
    setTopic('');
    setHandoutUrl('');
  };

  return (
    <div className="space-y-6">
      <div className={`p-5 rounded-2xl border flex items-center justify-between ${surface}`}>
        <div>
          <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            Guest Lecturer Portal
          </span>
          <h2 className="text-lg font-bold mt-0.5">Welcome, {userName}</h2>
          <p className={`text-xs mt-1 ${darkMode ? 'text-stone-400' : 'text-stone-500'}`}>
            Conduct AI Use Training workshops, Citizen Awareness sessions, and share seminar handouts.
          </p>
        </div>
        <Cpu className="w-8 h-8 text-emerald-700 shrink-0" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={handleAddSession} className={`p-5 rounded-2xl border space-y-3 ${surface}`}>
          <h3 className="font-bold text-base flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-amber-600" />
            Propose Guest Workshop & Slide Link
          </h3>
          <div>
            <label className="block text-xs font-semibold mb-1 opacity-80">Seminar / Workshop Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Building Custom AI Study Bots with RAG"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none ${inputStyle}`}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1 opacity-80">Handout / Slide Link (Optional)</label>
            <input
              type="url"
              placeholder="https://..."
              value={handoutUrl}
              onChange={(e) => setHandoutUrl(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none ${inputStyle}`}
            />
          </div>
          <button
            type="submit"
            className="bg-emerald-700 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded-xl text-xs cursor-pointer"
          >
            Add Guest Session
          </button>
        </form>

        <div className={`p-5 rounded-2xl border space-y-3 ${surface}`}>
          <h3 className="font-bold text-base flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-700" />
            Scheduled Guest Lectures ({alerts.length} Active Alerts)
          </h3>
          {sessions.map((s) => (
            <div key={s.id} className={`p-3 rounded-xl border flex justify-between items-center gap-2 text-xs ${subtleBox}`}>
              <div className="min-w-0">
                <p className="font-semibold truncate">{s.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className={darkMode ? 'text-stone-400' : 'text-stone-500'}>{s.date}</span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 font-medium"
                  >
                    <Link2 className="w-3 h-3" /> Handout <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                {s.attendees} Registered
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. DEDICATED ADMIN DASHBOARD (USER CONTROL & LOGIN/REGISTER MONITOR)
// ============================================================================
const INITIAL_USERS = [
  { id: 1, name: 'Prof. Rajesh Kulkarni', role: 'TEACHER', track: 'UPSC / MPSC', status: 'Active' },
  { id: 2, name: 'Dr. Meera Joshi', role: 'GUEST_LECTURER', track: 'AI Training', status: 'Pending' },
  { id: 3, name: 'Aarav Sharma', role: 'STUDENT', track: 'MPSC Rajyaseva', status: 'Active' },
  { id: 4, name: 'Rohan Jadhav', role: 'STUDENT', track: 'AI Training', status: 'Suspended' },
];

export function AdminDashboard({ darkMode = false, accessLogs }) {
  const [users, setUsers] = useState(INITIAL_USERS);

  const surface = darkMode
    ? 'bg-[#1a1917] border-stone-800 text-stone-100'
    : 'bg-white border-stone-200/90 text-stone-800 shadow-2xs';

  const subtleBox = darkMode
    ? 'bg-[#141312] border-stone-800 text-stone-300'
    : 'bg-[#faf9f6] border-stone-200/80 text-stone-700';

  const mutedText = darkMode ? 'text-stone-400' : 'text-stone-500';

  const toggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Registered Users', val: '1,480', icon: Users },
          { label: 'Paid Lecture Revenue', val: '₹5,42,000', icon: DollarSign },
          { label: 'Active Faculty & Guests', val: '12 Verified', icon: CheckCircle },
          { label: 'Security Audit', val: 'Monitored', icon: ShieldCheck },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={`p-4 rounded-2xl border ${surface}`}>
              <div className="flex items-center justify-between">
                <p className={`text-xs font-medium ${mutedText}`}>{stat.label}</p>
                <Icon className="w-4 h-4 text-emerald-700" />
              </div>
              <p className="text-xl font-bold mt-1">{stat.val}</p>
            </div>
          );
        })}
      </div>

      {/* Role & Account Approval Manager */}
      <div className={`p-5 rounded-2xl border ${surface}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 font-bold text-base">
            <UserCheck className="w-5 h-5 text-emerald-700" />
            <span>Role & Account Verification Control</span>
          </div>
          <span className={`text-xs ${mutedText}`}>Approve or suspend portal access</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-stone-800 text-stone-400' : 'border-stone-200 text-stone-500'}`}>
                <th className="py-2.5 px-2">Name</th>
                <th className="py-2.5 px-2">Assigned Role</th>
                <th className="py-2.5 px-2">Department / Track</th>
                <th className="py-2.5 px-2">Account Status</th>
                <th className="py-2.5 px-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${darkMode ? 'divide-stone-800/60' : 'divide-stone-100'}`}>
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-2.5 px-2 font-semibold">{u.name}</td>
                  <td className="py-2.5 px-2">
                    <span className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${subtleBox}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className={`py-2.5 px-2 ${mutedText}`}>{u.track}</td>
                  <td className="py-2.5 px-2">
                    <span className={`font-semibold ${
                      u.status === 'Active'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : u.status === 'Pending'
                          ? 'text-amber-600'
                          : 'text-rose-500'
                    }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-right">
                    <button
                      onClick={() => toggleUserStatus(u.id)}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                        u.status === 'Active'
                          ? 'bg-rose-500/15 text-rose-600 border border-rose-500/30'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {u.status === 'Active' ? (
                        <><Ban className="w-3 h-3" /> Suspend</>
                      ) : (
                        <><CheckCircle className="w-3 h-3" /> Approve</>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Login / Register Track Monitor Table */}
      <div className={`p-5 rounded-2xl border ${surface}`}>
        <div className="flex items-center gap-2 font-bold text-base mb-4">
          <Activity className="w-5 h-5 text-emerald-700" />
          <span>Live Login / Register Track Monitor</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-stone-800 text-stone-400' : 'border-stone-200 text-stone-500'}`}>
                <th className="py-2.5 px-2">User Name</th>
                <th className="py-2.5 px-2">Role</th>
                <th className="py-2.5 px-2">Event</th>
                <th className="py-2.5 px-2">Timestamp</th>
                <th className="py-2.5 px-2">IP / Location</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${darkMode ? 'divide-stone-800/60' : 'divide-stone-100'}`}>
              {accessLogs.map((log) => (
                <tr key={log.id}>
                  <td className="py-2.5 px-2 font-semibold">{log.user}</td>
                  <td className="py-2.5 px-2">
                    <span className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${subtleBox}`}>
                      {log.role}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-emerald-700 dark:text-emerald-400 font-semibold">{log.action}</td>
                  <td className={`py-2.5 px-2 ${mutedText}`}>{log.time}</td>
                  <td className={`py-2.5 px-2 ${mutedText}`}>{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}