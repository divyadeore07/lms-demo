import React, { useState } from 'react';
import { PlusCircle, Bell, Link2, Video, ExternalLink } from 'lucide-react';
import BatchAttendancePanel from './BatchAttendancePanel';

export { GuestLecturerDashboard, AdminDashboard } from './AdminGuestPortals';

const INITIAL_BATCH_STUDENTS = [
  { id: 1, name: 'Aarav Sharma', batch: 'MPSC', watchedMins: 43, totalMins: 45, score: 86, present: true },
  { id: 2, name: 'Sneha Patil', batch: 'UPSC', watchedMins: 41, totalMins: 45, score: 90, present: true },
  { id: 3, name: 'Rohan Jadhav', batch: 'AI Training', watchedMins: 28, totalMins: 45, score: 74, present: false },
  { id: 4, name: 'Priya Deshmukh', batch: 'MPSC', watchedMins: 45, totalMins: 45, score: 92, present: true },
  { id: 5, name: 'Vikram Kulkarni', batch: 'Digital Library', watchedMins: 36, totalMins: 40, score: 81, present: true },
];

export function TeacherDashboard({ darkMode = false, lectures, setLectures, alerts, setAlerts, userName }) {
  const [contentType, setContentType] = useState('VIDEO');
  const [title, setTitle] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [durationMins, setDurationMins] = useState(45);
  const [category, setCategory] = useState('UPSC / MPSC');
  const [isPaid, setIsPaid] = useState(false);
  const [price, setPrice] = useState(499);
  const [alertText, setAlertText] = useState('');
  const [students, setStudents] = useState(INITIAL_BATCH_STUDENTS);

  const [sharedLinks, setSharedLinks] = useState([
    { id: 101, title: 'MPSC Rajyaseva 2026 Official Syllabus & Booklist', url: 'https://mpsc.gov.in', track: 'MPSC' },
    { id: 102, title: 'NCERT Class 11 Indian Constitution Reference Notes', url: 'https://ncert.nic.in', track: 'UPSC' },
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

  const mutedText = darkMode ? 'text-stone-400' : 'text-stone-500';

  const handlePublishContent = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (contentType === 'VIDEO') {
      setLectures((prev) => [
        ...prev,
        {
          id: Date.now(),
          category,
          title,
          instructor: userName,
          duration: `${durationMins} mins`,
          videoUrl: resourceUrl || 'https://example.com/lecture-stream',
          progress: 0,
          isPaid,
          price: isPaid ? Number(price) : 0,
        },
      ]);
      alert('Video lecture published to Student Portal with the 90% watch-time rule!');
    } else {
      setSharedLinks((prev) => [
        { id: Date.now(), title, url: resourceUrl || 'https://ncert.nic.in', track: category },
        ...prev,
      ]);
      alert('Reference link published to Student Digital Library!');
    }
    setTitle('');
    setResourceUrl('');
  };

  const handleAddAlert = (e) => {
    e.preventDefault();
    if (!alertText.trim()) return;
    setAlerts((prev) => [
      { id: Date.now(), title: alertText, time: 'Scheduled Just Now', host: userName },
      ...prev,
    ]);
    setAlertText('');
  };

  const presentCount = students.filter((s) => s.present).length;

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-4 gap-4">
        <div className={`p-4 rounded-2xl border ${surface}`}>
          <p className={`text-xs font-medium ${mutedText}`}>Faculty Profile</p>
          <p className="text-lg font-bold mt-1 truncate">{userName}</p>
          <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mt-1">UPSC / MPSC & AI Faculty</p>
        </div>
        <div className={`p-4 rounded-2xl border ${surface}`}>
          <p className={`text-xs font-medium ${mutedText}`}>Published Modules</p>
          <p className="text-2xl font-bold mt-1">{lectures.length} Videos</p>
          <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mt-1">{sharedLinks.length} Reference Links</p>
        </div>
        <div className={`p-4 rounded-2xl border ${surface}`}>
          <p className={`text-xs font-medium ${mutedText}`}>Live Attendance</p>
          <p className="text-2xl font-bold mt-1">{Math.round((presentCount / students.length) * 100)}%</p>
          <p className={`text-[11px] mt-1 ${mutedText}`}>{presentCount} of {students.length} Present</p>
        </div>
        <div className={`p-4 rounded-2xl border ${surface}`}>
          <p className={`text-xs font-medium ${mutedText}`}>90% Watch Compliance</p>
          <p className="text-2xl font-bold mt-1">
            {students.filter((s) => (s.watchedMins / s.totalMins) * 100 >= 90).length} / {students.length}
          </p>
          <p className="text-[11px] font-semibold text-amber-600 mt-1">Verified Watch-Time</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <form onSubmit={handlePublishContent} className={`lg:col-span-7 p-5 rounded-2xl border space-y-4 ${surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-base">
              <PlusCircle className="w-5 h-5 text-emerald-700" />
              <span>Upload Lecture Video or Study Link</span>
            </div>

            <div className={`flex p-1 rounded-xl border text-xs font-semibold ${subtleBox}`}>
              <button
                type="button"
                onClick={() => setContentType('VIDEO')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition cursor-pointer ${
                  contentType === 'VIDEO' ? 'bg-emerald-700 text-white' : ''
                }`}
              >
                <Video className="w-3.5 h-3.5" /> Video Lecture
              </button>
              <button
                type="button"
                onClick={() => setContentType('LINK')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition cursor-pointer ${
                  contentType === 'LINK' ? 'bg-emerald-700 text-white' : ''
                }`}
              >
                <Link2 className="w-3.5 h-3.5" /> Resource Link
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1 opacity-80">
                {contentType === 'VIDEO' ? 'Lecture Title' : 'Link / PDF Title'}
              </label>
              <input
                type="text"
                required
                placeholder={contentType === 'VIDEO' ? 'e.g. MPSC Geography: Rivers' : 'e.g. Laxmikanth Polity Notes'}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none ${inputStyle}`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1 opacity-80">
                {contentType === 'VIDEO' ? 'Video URL / Stream Link' : 'External URL / Drive Link'}
              </label>
              <input
                type="url"
                required
                placeholder="https://..."
                value={resourceUrl}
                onChange={(e) => setResourceUrl(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none ${inputStyle}`}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1 opacity-80">Batch / Track</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-xs font-medium ${inputStyle}`}
              >
                <option value="UPSC / MPSC">UPSC / MPSC</option>
                <option value="MPSC">MPSC Rajyaseva</option>
                <option value="UPSC">UPSC Civil Services</option>
                <option value="Digital Library">Digital Library</option>
                <option value="AI Training">AI Training</option>
              </select>
            </div>

            {contentType === 'VIDEO' && (
              <>
                <div>
                  <label className="block text-xs font-semibold mb-1 opacity-80">Duration (Mins)</label>
                  <input
                    type="number"
                    min="5"
                    max="240"
                    value={durationMins}
                    onChange={(e) => setDurationMins(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border text-xs ${inputStyle}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 opacity-80">Access Mode</label>
                  <select
                    value={isPaid ? 'paid' : 'free'}
                    onChange={(e) => setIsPaid(e.target.value === 'paid')}
                    className={`w-full px-3 py-2 rounded-xl border text-xs font-medium ${inputStyle}`}
                  >
                    <option value="free">Free (90% Seq Gate)</option>
                    <option value="paid">Paid Lecture (₹{price})</option>
                  </select>
                </div>
              </>
            )}
          </div>

          {contentType === 'VIDEO' && isPaid && (
            <div>
              <label className="block text-xs font-semibold mb-1 opacity-80">Lecture Fee (₹ INR)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-xs ${inputStyle}`}
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-semibold py-2.5 rounded-xl text-xs transition cursor-pointer"
          >
            {contentType === 'VIDEO' ? 'Publish Video Lecture to Portal' : 'Publish Resource Link to Library'}
          </button>
        </form>

        <div className="lg:col-span-5 space-y-4">
          <form onSubmit={handleAddAlert} className={`p-5 rounded-2xl border space-y-3 ${surface}`}>
            <div className="flex items-center gap-2 font-bold text-sm">
              <Bell className="w-4 h-4 text-amber-600" />
              <span>Schedule Live Class Alert</span>
            </div>
            <input
              type="text"
              required
              placeholder="e.g. Live Polity Revision tomorrow at 6:00 PM"
              value={alertText}
              onChange={(e) => setAlertText(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none ${inputStyle}`}
            />
            <button
              type="submit"
              className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-4 py-2 rounded-xl text-xs transition cursor-pointer"
            >
              Broadcast Alert
            </button>
          </form>

          <div className={`p-5 rounded-2xl border space-y-2.5 ${surface}`}>
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Link2 className="w-4 h-4 text-emerald-700" />
              <span>Published Study Links ({sharedLinks.length})</span>
            </h3>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {sharedLinks.map((item) => (
                <div key={item.id} className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs ${subtleBox}`}>
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{item.title}</p>
                    <span className={`text-[10px] ${mutedText}`}>{item.track}</span>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-700 dark:text-emerald-400 hover:underline shrink-0 flex items-center gap-1 font-semibold"
                  >
                    Open <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <BatchAttendancePanel
        darkMode={darkMode}
        students={students}
        setStudents={setStudents}
        surface={surface}
        subtleBox={subtleBox}
        inputStyle={inputStyle}
        mutedText={mutedText}
      />
    </div>
  );
}