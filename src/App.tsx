/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Calendar, 
  FileText, 
  Github, 
  Home, 
  Mail, 
  Menu, 
  Moon, 
  Rocket, 
  Search, 
  Sun, 
  X,
  ExternalLink,
  Download,
  GraduationCap,
  Clock,
  ArrowRight
} from 'lucide-react';

// --- Types ---
type Page = 'home' | 'notes' | 'assignments' | 'showcase' | 'contact';

interface Announcement {
  id: string;
  title: string;
  date: string;
  content: string;
}

interface Resource {
  id: string;
  name: string;
  type: 'PDF' | 'Link' | 'Doc';
  size?: string;
  category: string;
}

interface Assignment {
  id: string;
  title: string;
  deadline: string;
  status: 'active' | 'completed' | 'urgent';
  points: number;
}

// --- Mock Data ---
const ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'Midterm Project Draft Due', date: 'Oct 24, 2024', content: 'Please submit your initial draft for the React project by Friday.' },
  { id: '2', title: 'New Course Materials Added', date: 'Oct 20, 2024', content: 'Week 8 notes on Advanced State Management are now available in the Notes section.' },
  { id: '3', title: 'Guest Lecture: AI in Web', date: 'Oct 15, 2024', content: 'Join us next week for a session with industry experts on Gemini API.' },
];

const RESOURCES: Resource[] = [
  { id: '1', name: 'React Fundamentals', type: 'PDF', size: '2.4MB', category: 'Basics' },
  { id: '2', name: 'Tailwind CSS Mastery', type: 'Doc', size: '1.1MB', category: 'Styling' },
  { id: '3', name: 'Vite & Build Tools', type: 'Link', category: 'Deployment' },
  { id: '4', name: 'State Management Deep Dive', type: 'PDF', size: '4.8MB', category: 'Advanced' },
  { id: '5', name: 'UI/UX Principles', type: 'PDF', size: '1.9MB', category: 'Design' },
];

const ASSIGNMENTS: Assignment[] = [
  { id: '1', title: 'Portfolio Website', deadline: 'Nov 12', status: 'active', points: 100 },
  { id: '2', title: 'Dynamic Weather App', deadline: 'Oct 28', status: 'urgent', points: 50 },
  { id: '3', title: 'HTML/CSS Basics Quiz', deadline: 'Sep 15', status: 'completed', points: 20 },
];

const PROJECTS = [
  { id: '1', title: 'Cyber-Market 2.0', author: 'Alex Chen', img: 'https://picsum.photos/seed/p1/400/300' },
  { id: '2', title: 'Eco-Tracker', author: 'Sarah Miller', img: 'https://picsum.photos/seed/p2/400/300' },
  { id: '3', title: 'SoundBox Studio', author: 'Liam Wilson', img: 'https://picsum.photos/seed/p3/400/300' },
  { id: '4', title: 'TaskFlow Pro', author: 'Emma Davis', img: 'https://picsum.photos/seed/p4/400/300' },
];

// --- Components ---

const NavItem = ({ active, label, icon: Icon, onClick }: { active: boolean; label: string; icon: any; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
      active 
        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md' 
        : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
    }`}
  >
    <Icon size={18} />
    <span className="text-sm font-medium">{label}</span>
  </button>
);

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const containerVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };

  return (
    <div className="min-h-screen selection:bg-indigo-500/30">
      {/* Navigation - Centered Pill */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-fit">
        <nav className="glass-pill flex items-center gap-1 md:gap-4">
          <NavItem active={activePage === 'home'} label="Dashboard" icon={Home} onClick={() => setActivePage('home')} />
          <NavItem active={activePage === 'notes'} label="Lessons" icon={BookOpen} onClick={() => setActivePage('notes')} />
          <NavItem active={activePage === 'assignments'} label="Work" icon={FileText} onClick={() => setActivePage('assignments')} />
          <NavItem active={activePage === 'showcase'} label="Gallery" icon={Rocket} onClick={() => setActivePage('showcase')} />
          <button 
            onClick={toggleDarkMode}
            className="p-2 md:p-3 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </div>

      {/* Modern Academic Header */}
      <header className="max-w-7xl mx-auto px-4 pt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-black tracking-tight text-indigo-900 dark:text-indigo-400">Digital Media Design 101</h1>
            <span className="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold rounded-md">CLASS OF 24</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Professor Kalpana Selvan • Room 402B • Fall Semester</p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 text-sm font-medium shadow-sm flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-600 dark:text-slate-400">Online: 24 Students</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold border border-indigo-200 dark:border-indigo-800 shadow-sm">
            KS
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-12 pb-32">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.section 
              key="home"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Main Hero Card */}
                <div className="lg:col-span-2 lg:row-span-2 bento-card-indigo group">
                  <div className="relative z-10 space-y-6">
                    <span className="bg-indigo-400/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Upcoming Lecture</span>
                    <h2 className="text-4xl md:text-5xl font-black leading-tight text-balance">
                      Advanced State <span className="italic opacity-80">Orchestration</span>
                    </h2>
                    <p className="text-indigo-100 text-lg max-w-sm font-medium leading-relaxed">
                      Deep dive into atomic state patterns, signal-based reactivity, and concurrent rendering strategies.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                      <button className="bg-white text-indigo-600 px-6 py-3 rounded-2xl font-bold text-sm shadow-xl hover:scale-105 transition-transform">
                        Join Lecture Room
                      </button>
                      <button className="bg-indigo-500/50 text-white px-6 py-3 rounded-2xl font-xl font-bold text-sm border border-indigo-400/30 hover:bg-indigo-500 transition-colors">
                        View Syllabus
                      </button>
                    </div>
                  </div>
                  {/* Decorative element */}
                  <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-white/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-white/20 transition-all duration-700"></div>
                  <div className="absolute top-10 right-10 text-8xl opacity-10 font-black italic scale-150 rotate-12 select-none">08</div>
                </div>

                {/* Announcements Card */}
                <div className="lg:col-span-1 lg:row-span-2 bento-card flex flex-col">
                  <h3 className="font-black text-xl mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-200 uppercase tracking-tighter">
                    Broadcasts
                  </h3>
                  <div className="space-y-4 flex-grow overflow-y-auto pr-1">
                    {ANNOUNCEMENTS.map(ann => (
                      <div key={ann.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-[1.5rem] border border-slate-100 dark:border-slate-800/80 hover:border-indigo-200 transition-all cursor-default">
                        <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase mb-1">{ann.date}</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100 line-clamp-2">{ann.title}</p>
                      </div>
                    ))}
                  </div>
                  <button className="mt-6 text-center text-xs font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600">
                    See All Waves &rarr;
                  </button>
                </div>

                {/* Performance Stats Card */}
                <div className="bento-card">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Attendance Score</p>
                  <p className="text-4xl font-black text-slate-900 dark:text-white">94%</p>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-4">
                    <div className="bg-emerald-500 h-1.5 rounded-full w-[94%] shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                  </div>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-3 font-bold uppercase tracking-tight">Top 10% of class rank</p>
                </div>

                {/* Next Deadline Card */}
                <div className="bento-card-amber">
                  <p className="text-amber-800 dark:text-amber-500 text-[10px] font-black uppercase tracking-widest mb-2">Final Countdown</p>
                  <p className="text-2xl font-black text-amber-900 dark:text-amber-200 leading-[1.1] mb-1">Prototypes Live</p>
                  <p className="text-amber-700 dark:text-amber-400 text-xs font-medium">Oct 18 • 11:59 PM</p>
                  <div className="absolute bottom-4 right-6 text-amber-900/10 dark:text-amber-200/5 -rotate-12">
                    <Clock size={64} />
                  </div>
                </div>

                {/* Resource Hub Card */}
                <div className="bento-card-dark group">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-black italic uppercase tracking-tighter text-indigo-400">Vault</h3>
                    <ExternalLink size={16} className="text-slate-500 group-hover:text-white transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {['Syllabus', 'Lab Assets', 'Lecture 08', 'Tooling'].map(item => (
                      <div key={item} className="bg-white/5 p-3 rounded-2xl text-[10px] font-bold text-center border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer truncate">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Student Showcase Spotlight */}
                <div className="lg:col-span-2 bento-card flex items-center justify-between">
                  <div className="max-w-[60%] space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      <p className="text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest">Student Spotlight</p>
                    </div>
                    <h3 className="text-2xl font-black italic tracking-tighter leading-tight text-slate-900 dark:text-white">Eco-Tracker 2.0</h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">Selected for best implementation of real-time data visualization by Alex Chen.</p>
                  </div>
                  <div className="hidden sm:flex gap-2 rotate-6 scale-90 lg:scale-110 lg:translate-x-4">
                    <div className="w-16 h-24 bg-indigo-500/20 rounded-xl border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden">
                       <img src="https://picsum.photos/seed/s1/100/150" alt="Showcase" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="w-16 h-24 bg-rose-500/20 rounded-xl border-4 border-white dark:border-slate-800 shadow-xl -translate-y-4 overflow-hidden">
                       <img src="https://picsum.photos/seed/s2/100/150" alt="Showcase" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                </div>

                {/* Course Average Card */}
                <div className="bento-card-rose">
                  <div>
                    <p className="text-rose-800 dark:text-rose-400 text-[10px] font-black uppercase tracking-widest mb-1">Your Grade</p>
                    <p className="text-5xl font-black text-rose-900 dark:text-rose-100 tracking-tighter">A-</p>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-rose-700 dark:text-rose-400/80 pt-4 border-t border-rose-200/50 dark:border-rose-900/30">
                    <span>QUIZZES: 98%</span>
                    <span>LABS: 82%</span>
                  </div>
                </div>

              </div>
            </motion.section>
          )}

          {activePage === 'notes' && (
            <motion.section 
              key="notes"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-12"
            >
              <div className="text-center max-w-2xl mx-auto space-y-4">
                <h2 className="heading-lg !text-5xl">Resources</h2>
                <p className="text-slate-500">Access all lecture slides, lab exercises, and reference code here.</p>
              </div>

              <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search for materials..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid lg:grid-cols-12 gap-8">
                <aside className="lg:col-span-3 space-y-6">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Categories</h3>
                  <div className="flex flex-wrap lg:flex-col gap-2">
                    {['All Materials', 'Basics', 'Styling', 'Advanced', 'Design', 'Deployment'].map((cat) => (
                      <button key={cat} className="text-left px-4 py-2 text-sm rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors font-medium text-slate-600 dark:text-slate-400 active:bg-indigo-50 active:text-indigo-600">
                        {cat}
                      </button>
                    ))}
                  </div>
                </aside>

                <div className="lg:col-span-9">
                  <div className="overflow-hidden border border-slate-200 dark:border-slate-800 rounded-3xl">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900 text-slate-500 border-b border-slate-200 dark:border-slate-800">
                          <th className="px-6 py-4 font-bold">Document Name</th>
                          <th className="px-6 py-4 font-bold">Type</th>
                          <th className="px-6 py-4 font-bold">Size</th>
                          <th className="px-6 py-4 font-bold text-right pr-12">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {RESOURCES.map((file) => (
                          <tr key={file.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <td className="px-6 py-5">
                              <div className="flex items-center gap-3">
                                {file.type === 'PDF' && <div className="w-8 h-8 rounded bg-red-100 text-red-600 flex items-center justify-center font-bold text-[10px]">PDF</div>}
                                {file.type === 'Doc' && <div className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-[10px]">DOC</div>}
                                {file.type === 'Link' && <div className="w-8 h-8 rounded bg-green-100 text-green-600 flex items-center justify-center font-bold text-[10px]">LINK</div>}
                                <span className="font-semibold text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 transition-colors">{file.name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-5 text-slate-500">{file.category}</td>
                            <td className="px-6 py-5 text-slate-500 font-mono text-xs">{file.size || '--'}</td>
                            <td className="px-6 py-5 text-right pr-6">
                              <button className="p-2.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-indigo-600">
                                {file.type === 'Link' ? <ExternalLink size={18} /> : <Download size={18} />}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {activePage === 'assignments' && (
            <motion.section 
              key="assignments"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-12"
            >
              <div className="text-center max-w-2xl mx-auto space-y-4">
                <h2 className="heading-lg !text-5xl">Milestones</h2>
                <p className="text-slate-500">Stay on track with your projects and labs. Don't miss the deadlines!</p>
              </div>

              <div className="space-y-6">
                {ASSIGNMENTS.map((item) => (
                  <div 
                    key={item.id} 
                    className="group relative flex flex-col md:flex-row items-start md:items-center justify-between p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition-all duration-500 overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl group-hover:bg-indigo-500/20 transition-all rounded-full -mr-10 -mt-10"></div>
                    
                    <div className="flex gap-6 items-center">
                      <div className={`w-16 h-16 rounded-3xl flex items-center justify-center transition-transform group-hover:rotate-12 ${
                        item.status === 'urgent' ? 'bg-red-50 text-red-600' :
                        item.status === 'completed' ? 'bg-green-50 text-green-600' :
                        'bg-slate-100 text-slate-600 dark:bg-slate-800'
                      }`}>
                        <FileText size={32} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-2xl font-serif font-black">{item.title}</h3>
                          {item.status === 'urgent' && <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full uppercase">Due Soon</span>}
                        </div>
                        <p className="text-slate-500 flex items-center gap-2">
                          <Calendar size={14} /> Deadline: <span className="font-bold">{item.deadline}</span> • <span className="font-mono text-xs">{item.points} pts</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 md:mt-0 flex gap-3">
                      {item.status === 'completed' ? (
                        <span className="px-6 py-3 rounded-2xl bg-green-600 text-white font-bold flex items-center gap-2">
                          Completed
                        </span>
                      ) : (
                        <button className="px-6 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:scale-105 transition-transform flex items-center gap-2">
                          Submit Entry <ArrowRight size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {activePage === 'showcase' && (
            <motion.section 
              key="showcase"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-12"
            >
              <div className="text-center max-w-2xl mx-auto space-y-4">
                <h2 className="heading-lg !text-5xl">Student Gallery</h2>
                <p className="text-slate-500">Inspiring work from our talented class of 2024 developers.</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="group relative rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-500">
                    <img 
                      src={proj.img} 
                      alt={proj.title} 
                      className="w-full aspect-[3/4] object-cover saturate-[.8] group-hover:saturate-100 transition-all"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-6 flex flex-col justify-end">
                      <h4 className="text-xl font-serif font-black text-white">{proj.title}</h4>
                      <p className="text-sm text-slate-300">by {proj.author}</p>
                      <button className="mt-4 w-full py-2 bg-white/20 backdrop-blur-md rounded-xl text-white text-xs font-bold uppercase tracking-widest hover:bg-white/30 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {activePage === 'contact' && (
            <motion.section 
              key="contact"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-4xl mx-auto"
            >
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <h2 className="heading-lg !text-5xl">Get in <span className="italic text-indigo-600">Touch</span></h2>
                  <p className="text-slate-500 leading-relaxed">
                    Have questions about the assignments or need help with code? Reach out to the teaching staff at any time.
                  </p>
                  
                  <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</p>
                        <p className="font-semibold">selvan@academia.edu</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <Github size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Course Repository</p>
                        <p className="font-semibold">github.com/academia-adv-web</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-3xl glass backdrop-blur mt-8">
                    <div className="flex items-center gap-4">
                      <img src="https://picsum.photos/seed/prof/100/100" alt="Prof" className="w-14 h-14 rounded-full" referrerPolicy="no-referrer" />
                      <div>
                        <p className="font-black font-serif">Prof. Kalpana Selvan</p>
                        <p className="text-sm text-slate-500">Senior Web Architect</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 md:p-10 rounded-[2.5rem] bg-indigo-600 text-white shadow-xl shadow-indigo-200 dark:shadow-none">
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest opacity-80">Full Name</label>
                      <input type="text" className="w-full bg-white/10 border-white/20 rounded-xl px-4 py-3 placeholder:text-white/40 focus:ring-white" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest opacity-80">Your Message</label>
                      <textarea rows={4} className="w-full bg-white/10 border-white/20 rounded-xl px-4 py-3 placeholder:text-white/40 focus:ring-white" placeholder="What's your inquiry?"></textarea>
                    </div>
                    <button className="w-full py-4 bg-white text-indigo-600 rounded-xl font-black text-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                      Send Signal <ArrowRight size={20} />
                    </button>
                  </form>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-10 border-t border-slate-200 dark:border-slate-800 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Rocket size={18} className="text-indigo-600" />
          <span className="font-serif font-bold italic">Academia 2024</span>
        </div>
        <p className="text-sm text-slate-400">© 2024 Advanced Web Development Course Core. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-6">
          <button className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600">Syllabus</button>
          <button className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600">Privacy</button>
          <button className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600">Support</button>
        </div>
      </footer>
    </div>
  );
}
