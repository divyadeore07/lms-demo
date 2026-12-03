import React, { useState } from 'react';
import { Users, Clock, UserPlus } from 'lucide-react';

export default function BatchAttendancePanel({
  darkMode,
  students,
  setStudents,
  surface,
  subtleBox,
  inputStyle,
  mutedText,
}) {
  const [batchFilter, setBatchFilter] = useState('ALL');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentBatch, setNewStudentBatch] = useState('MPSC');

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    setStudents((prev) => [
      {
        id: Date.now(),
        name: newStudentName,
        batch: newStudentBatch,
        watchedMins: 0,
        totalMins: 45,
        score: 0,
        present: true,
      },
      ...prev,
    ]);
    setNewStudentName('');
  };

  const toggleAttendance = (id) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, present: !s.present } : s))
    );
  };

  const filteredStudents =
    batchFilter === 'ALL' ? students : students.filter((s) => s.batch === batchFilter);

  return (
    <div className={`p-5 rounded-2xl border space-y-4 ${surface}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-700" />
            <span>Student Batch Management, Attendance & Lecture Watch-Time</span>
          </h3>
          <p className={`text-xs mt-0.5 ${mutedText}`}>
            Filter by UPSC/MPSC/AI track, mark live attendance, and monitor exact minutes spent watching lectures.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['ALL', 'MPSC', 'UPSC', 'AI Training', 'Digital Library'].map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setBatchFilter(track)}
              className={`px-3 py-1 rounded-xl text-xs font-semibold transition cursor-pointer ${
                batchFilter === track
                  ? 'bg-emerald-700 text-white'
                  : darkMode
                    ? 'bg-stone-900 text-stone-300 hover:bg-stone-800'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {track}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleAddStudent} className={`p-3 rounded-xl border flex flex-wrap items-center gap-2 ${subtleBox}`}>
        <UserPlus className="w-4 h-4 text-emerald-700 ml-1 shrink-0" />
        <input
          type="text"
          placeholder="Enroll new student name..."
          value={newStudentName}
          onChange={(e) => setNewStudentName(e.target.value)}
          className={`flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border text-xs focus:outline-none ${inputStyle}`}
        />
        <select
          value={newStudentBatch}
          onChange={(e) => setNewStudentBatch(e.target.value)}
          className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${inputStyle}`}
        >
          <option value="MPSC">MPSC Batch</option>
          <option value="UPSC">UPSC Batch</option>
          <option value="AI Training">AI Training</option>
          <option value="Digital Library">Digital Library</option>
        </select>
        <button
          type="submit"
          className="bg-emerald-700 hover:bg-emerald-600 text-white font-semibold px-3.5 py-1.5 rounded-lg text-xs cursor-pointer"
        >
          Add to Batch
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className={`border-b ${darkMode ? 'border-stone-800 text-stone-400' : 'border-stone-200 text-stone-500'}`}>
              <th className="py-2.5 px-2">Student Name</th>
              <th className="py-2.5 px-2">Track / Exam</th>
              <th className="py-2.5 px-2">Lecture Time Spent</th>
              <th className="py-2.5 px-2">90% Gate Status</th>
              <th className="py-2.5 px-2">Mock Score</th>
              <th className="py-2.5 px-2 text-right">Live Attendance</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${darkMode ? 'divide-stone-800/60' : 'divide-stone-100'}`}>
            {filteredStudents.map((st) => {
              const watchPct = Math.round((st.watchedMins / st.totalMins) * 100);
              const passedGate = watchPct >= 90;
              return (
                <tr key={st.id}>
                  <td className="py-3 px-2 font-semibold">{st.name}</td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-0.5 rounded-md border text-[11px] font-medium ${subtleBox}`}>
                      {st.batch}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span className="font-semibold">{st.watchedMins} / {st.totalMins} mins</span>
                      <span className={`text-[11px] ${mutedText}`}>({watchPct}%)</span>
                    </div>
                    <div className={`w-28 h-1.5 rounded-full mt-1 overflow-hidden ${darkMode ? 'bg-stone-800' : 'bg-stone-200'}`}>
                      <div
                        className={`h-full ${passedGate ? 'bg-emerald-600' : 'bg-amber-500'}`}
                        style={{ width: `${Math.min(100, watchPct)}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    {passedGate ? (
                      <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Verified (≥90%)</span>
                    ) : (
                      <span className="text-amber-600 font-semibold">In Progress</span>
                    )}
                  </td>
                  <td className="py-3 px-2 font-semibold">{st.score}%</td>
                  <td className="py-3 px-2 text-right">
                    <button
                      type="button"
                      onClick={() => toggleAttendance(st.id)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                        st.present
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/15 text-rose-600 border border-rose-500/30'
                      }`}
                    >
                      {st.present ? 'Present' : 'Absent'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}