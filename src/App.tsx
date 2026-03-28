/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  FileText, 
  Settings, 
  Plus, 
  Search, 
  Bell, 
  Heart, 
  Calculator, 
  Droplets, 
  Brain, 
  ArrowRight, 
  Eye, 
  Mail, 
  Phone, 
  ChevronRight,
  History,
  Stethoscope,
  Syringe,
  Bandage,
  LogOut,
  User,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  ResponsiveContainer, 
  Cell,
  XAxis,
  Tooltip
} from 'recharts';
import { cn } from './lib/utils';

// --- Types ---

type Screen = 'login' | 'dashboard' | 'profile';

interface HeartRateData {
  time: string;
  value: number;
}

// --- Mock Data ---

const heartRateHistory: HeartRateData[] = [
  { time: '10:00', value: 62 },
  { time: '10:05', value: 68 },
  { time: '10:10', value: 65 },
  { time: '10:15', value: 75 },
  { time: '10:20', value: 72 },
  { time: '10:25', value: 80 },
  { time: '10:30', value: 72 },
];

// --- Components ---

const Sidebar = ({ activeScreen, onNavigate }: { activeScreen: Screen, onNavigate: (s: Screen) => void }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'modules', label: 'Health Modules', icon: Activity },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-screen w-72 bg-slate-50 border-r border-slate-200 fixed left-0 top-0 z-40 p-6 space-y-8">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
          <Activity size={24} />
        </div>
        <div>
          <h1 className="font-headline font-extrabold text-cyan-800 tracking-tighter text-xl">Clinical Vitality</h1>
          <p className="text-[10px] font-body uppercase tracking-widest text-slate-400">The Living Sanctuary</p>
        </div>
      </div>
      
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as Screen)}
            className={cn(
              "w-full flex items-center space-x-3 px-4 py-3 font-semibold tracking-wide transition-all duration-300 rounded-xl",
              activeScreen === item.id 
                ? "bg-white text-cyan-700 shadow-sm" 
                : "text-slate-500 hover:translate-x-1 hover:text-cyan-600"
            )}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-6 border-t border-slate-200">
        <button className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-white rounded-full font-headline font-bold text-sm flex items-center justify-center space-x-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20">
          <Plus size={18} />
          <span>New Health Check</span>
        </button>
      </div>
    </aside>
  );
};

const TopBar = ({ title, userEmail }: { title: string, userEmail: string }) => {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-72 z-30 bg-white/70 backdrop-blur-xl border-b border-slate-200">
      <div className="flex justify-between items-center px-8 py-4 max-w-screen-2xl mx-auto">
        <h2 className="font-headline font-bold text-lg tracking-tight text-cyan-700">{title}</h2>
        
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center bg-surface-container px-4 py-2 rounded-full">
            <Search size={18} className="text-on-surface-variant" />
            <input 
              className="bg-transparent border-none focus:ring-0 text-sm w-48 font-body ml-2" 
              placeholder="Search data..." 
              type="text" 
            />
          </div>
          
          <button className="relative text-slate-500 hover:bg-slate-50 p-2 rounded-full transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
          </button>
          
          <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-on-surface">Dr. Julian Vance</p>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Clinical Admin</p>
            </div>
            <img 
              alt="User profile" 
              className="w-10 h-10 rounded-full border-2 border-primary-fixed object-cover" 
              src="https://picsum.photos/seed/doctor/100/100"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

// --- Screens ---

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="min-h-screen bg-surface flex flex-col lg:flex-row relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00666d 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <main className="flex-1 flex items-center justify-center p-6 z-10 lg:w-2/3">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-4">
              <Activity className="text-primary" size={40} />
              <h1 className="font-headline font-black text-2xl tracking-tighter text-primary">Clinical Vitality</h1>
            </div>
            <h2 className="font-headline text-3xl font-bold text-on-surface tracking-tight">The Living Sanctuary</h2>
            <p className="text-on-surface-variant mt-2 font-medium">Precision healthcare meets human warmth.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-[2rem] p-8 lg:p-10 shadow-xl"
          >
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-on-surface-variant ml-1">Email or Phone Number</label>
                <input 
                  className="w-full px-4 py-4 bg-surface-container-highest border-0 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="Enter your credentials"
                  type="text"
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-semibold text-on-surface-variant">Password</label>
                  <button type="button" className="text-xs font-bold text-primary hover:underline">Forgot Password?</button>
                </div>
                <div className="relative">
                  <input 
                    className="w-full px-4 py-4 bg-surface-container-highest border-0 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="••••••••"
                    type="password"
                  />
                  <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    <Eye size={20} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 px-1">
                <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20" id="remember" />
                <label htmlFor="remember" className="text-sm text-on-surface-variant font-medium cursor-pointer">Remember me</label>
              </div>

              <div className="pt-4 space-y-4">
                <button 
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-full shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>Access Sanctuary</span>
                  <ArrowRight size={20} />
                </button>
                
                <div className="relative flex py-4 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink mx-4 text-on-surface-variant text-xs font-bold tracking-widest uppercase">New to Vitality?</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                <button 
                  type="button"
                  className="w-full py-4 bg-surface-container-high text-on-surface font-bold rounded-full hover:bg-surface-container-highest transition-colors"
                >
                  Create Health Profile
                </button>
              </div>
            </form>
          </motion.div>

          <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-on-surface-variant/60">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <img 
                  key={i}
                  alt="Professional" 
                  className="w-8 h-8 rounded-full border-2 border-surface object-cover" 
                  src={`https://picsum.photos/seed/pro${i}/100/100`}
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <span className="text-xs font-semibold tracking-wide">Trusted by 12,000+ medical professionals</span>
          </div>
        </div>
      </main>

      <aside className="hidden lg:flex w-1/3 bg-primary-container/10 items-center justify-center p-12 relative">
        <div className="relative w-full max-w-lg">
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-secondary-container/20 rounded-full blur-[80px]"></div>
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary-fixed/20 rounded-full blur-[80px]"></div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 glass-card p-4 rounded-[2.5rem] shadow-2xl"
          >
            <img 
              alt="Clinical interface" 
              className="w-full rounded-[2rem] object-cover" 
              src="https://picsum.photos/seed/medical/800/1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </aside>
    </div>
  );
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', text: 'Hello Sarah, I am Dr. Julian Vance. How can I help you with your vitals today?' }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setChatHistory(prev => [...prev, { role: 'user', text: message }]);
    setMessage('');
    
    // Mock response
    setTimeout(() => {
      setChatHistory(prev => [...prev, { role: 'assistant', text: "I've received your message. Let's review your recent heart rate data together." }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-80 md:w-96 glass-card rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[500px]"
          >
            <div className="p-4 bg-primary text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img 
                    src="https://picsum.photos/seed/doctor/100/100" 
                    className="w-10 h-10 rounded-full border-2 border-white/20" 
                    alt="Dr. Vance"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-secondary border-2 border-primary rounded-full"></span>
                </div>
                <div>
                  <p className="text-sm font-bold">Dr. Julian Vance</p>
                  <p className="text-[10px] opacity-80 uppercase font-bold tracking-wider">Clinical Admin</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronRight className="rotate-90" size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {chatHistory.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm",
                    msg.role === 'user' 
                      ? "bg-primary text-white ml-auto rounded-tr-none" 
                      : "bg-white text-on-surface shadow-sm rounded-tl-none border border-slate-100"
                  )}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>

            <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100 flex gap-2">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-surface-container-low border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20"
              />
              <button 
                type="submit"
                className="p-2 bg-primary text-white rounded-xl active:scale-95 transition-transform"
              >
                <ArrowRight size={20} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 active:scale-90",
          isOpen ? "bg-white text-primary rotate-90" : "bg-primary text-white"
        )}
      >
        {isOpen ? <Plus className="rotate-45" size={32} /> : <Activity size={32} />}
      </button>
    </div>
  );
};

const DashboardScreen = () => {
  const [waterLevel, setWaterLevel] = useState(1.5);

  return (
    <div className="p-8 pt-28 max-w-screen-2xl mx-auto w-full relative">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-primary font-bold tracking-widest text-xs uppercase mb-2">Patient Monitoring</p>
          <h3 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight">Active Vitals Overview</h3>
        </div>
        <div className="flex items-center space-x-3">
          <span className="flex items-center space-x-1 text-xs font-bold text-secondary bg-secondary-container px-3 py-1.5 rounded-md">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
            <span>LIVE STREAMING</span>
          </span>
          <button className="px-5 py-2.5 bg-surface-container-highest hover:bg-surface-container-high transition-colors text-on-surface font-bold text-sm rounded-xl flex items-center space-x-2">
            <RefreshCw size={18} />
            <span>Refresh All</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Heart Rate */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-8 glass-card rounded-3xl p-8 shadow-sm relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-8 relative z-10">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-error-container flex items-center justify-center text-error">
                <Heart size={24} className="pulse-glow rounded-full fill-current" />
              </div>
              <div>
                <h4 className="font-headline font-bold text-xl">Heart Rate</h4>
                <p className="text-sm text-on-surface-variant">Real-time monitoring</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-5xl font-headline font-black text-on-surface tracking-tighter">72</span>
              <span className="text-on-surface-variant font-bold text-lg ml-1">BPM</span>
            </div>
          </div>
          
          <div className="h-40 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={heartRateHistory}>
                <Tooltip 
                  cursor={{ fill: 'transparent' }} 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-on-surface text-white px-3 py-1 rounded-lg text-xs font-bold">
                          {payload[0].value} BPM
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {heartRateHistory.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === heartRateHistory.length - 1 ? '#00666d' : '#00666d33'} 
                      className="transition-all duration-500"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-fixed to-transparent opacity-30"></div>
        </motion.div>

        {/* BMI Calculator */}
        <div className="md:col-span-4 bg-white rounded-3xl p-8 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-headline font-bold text-xl">BMI Calculator</h4>
            <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-md">HEALTHY</span>
          </div>
          <div className="space-y-4 flex-1">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Height (cm)</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 font-body font-bold" type="number" defaultValue={182}/>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Weight (kg)</label>
              <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 font-body font-bold" type="number" defaultValue={78}/>
            </div>
            <div className="pt-4 flex items-center justify-between">
              <div className="text-4xl font-headline font-black text-on-surface">23.5</div>
              <button className="p-3 bg-primary text-white rounded-xl active:scale-95 transition-transform">
                <Calculator size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Blood Pressure */}
        <div className="md:col-span-5 glass-card rounded-3xl p-8 shadow-sm">
          <div className="flex justify-between items-start mb-8">
            <div className="w-12 h-12 rounded-2xl bg-tertiary/10 flex items-center justify-center text-tertiary">
              <Activity size={24} />
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Blood Pressure</p>
              <div className="flex items-baseline justify-end space-x-1">
                <span className="text-4xl font-headline font-black text-on-surface">120</span>
                <span className="text-xl font-bold text-on-surface-variant">/80</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>SYSTOLIC</span>
              <span className="text-secondary">NORMAL</span>
            </div>
            <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="h-full bg-primary rounded-full" />
            </div>
            <div className="flex justify-between text-xs font-bold pt-2 mb-1">
              <span>DIASTOLIC</span>
              <span className="text-secondary">OPTIMAL</span>
            </div>
            <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '40%' }} className="h-full bg-tertiary rounded-full" />
            </div>
          </div>
          <button className="w-full mt-6 py-3 border-2 border-slate-100 hover:bg-surface-container-low transition-colors rounded-2xl font-bold text-sm flex items-center justify-center space-x-2">
            <History size={18} />
            <span>View Full History</span>
          </button>
        </div>

        {/* Daily Steps */}
        <div className="md:col-span-4 bg-primary text-white rounded-3xl p-8 shadow-lg flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary-container rounded-full opacity-50"></div>
          <div className="relative z-10">
            <h4 className="font-headline font-bold text-xl mb-1">Daily Steps</h4>
            <p className="text-primary-fixed text-sm font-medium">Goal: 10,000 steps</p>
          </div>
          
          <div className="relative flex justify-center items-center py-4">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle className="text-primary-container/30" cx="64" cy="64" fill="transparent" r="56" stroke="currentColor" strokeWidth="12" />
              <motion.circle 
                initial={{ strokeDashoffset: 351.85 }}
                animate={{ strokeDashoffset: 105.5 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-primary-fixed" 
                cx="64" cy="64" fill="transparent" r="56" stroke="currentColor" strokeDasharray="351.85" strokeLinecap="round" strokeWidth="12" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black">7.2k</span>
              <span className="text-[10px] font-bold opacity-70">72%</span>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center">
            <div className="flex -space-x-2">
              {[1, 2].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-primary bg-slate-200 overflow-hidden">
                  <img className="w-full h-full object-cover" src={`https://picsum.photos/seed/user${i}/50/50`} referrerPolicy="no-referrer" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-primary bg-slate-300 flex items-center justify-center text-[10px] font-bold text-on-surface">+3</div>
            </div>
            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">Top 10% Today</span>
          </div>
        </div>

        {/* Hydration */}
        <div className="md:col-span-3 glass-card rounded-3xl p-8 shadow-sm flex flex-col">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary">
              <Droplets size={20} className="fill-current" />
            </div>
            <h4 className="font-headline font-bold text-lg">Hydration</h4>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <div className="relative w-20 h-32 bg-surface-container rounded-2xl overflow-hidden border-4 border-surface-container">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${(waterLevel / 2.5) * 100}%` }}
                className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-tertiary to-tertiary-fixed transition-all duration-700"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-white/20"></div>
              </motion.div>
            </div>
            <div className="text-center">
              <p className="text-2xl font-headline font-black text-on-surface">{waterLevel.toFixed(1)} / 2.5</p>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">LITERS CONSUMED</p>
            </div>
          </div>
          <button 
            onClick={() => setWaterLevel(prev => Math.min(prev + 0.25, 2.5))}
            className="w-full mt-6 py-3 bg-tertiary text-white rounded-2xl font-bold text-sm flex items-center justify-center space-x-2 active:scale-95 transition-transform"
          >
            <Plus size={18} />
            <span>Add 250ml</span>
          </button>
        </div>

        {/* Mental Wellness */}
        <div className="md:col-span-12 glass-card rounded-3xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-secondary-container flex items-center justify-center text-secondary">
                <Brain size={32} />
              </div>
              <div>
                <h4 className="font-headline font-bold text-2xl">Mental Wellness Check-in</h4>
                <p className="text-on-surface-variant font-medium">How are you feeling at this moment?</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 bg-surface-container-low p-2 rounded-3xl">
              {[
                { label: 'STRESSED', icon: 'mood_bad', color: 'text-error' },
                { label: 'NEUTRAL', icon: 'sentiment_neutral', color: 'text-amber-500' },
                { label: 'EXCELLENT', icon: 'sentiment_very_satisfied', color: 'text-secondary', active: true },
                { label: 'CALM', icon: 'self_improvement', color: 'text-primary' },
              ].map((mood) => (
                <button 
                  key={mood.label}
                  className={cn(
                    "group p-4 rounded-2xl transition-all duration-300 flex flex-col items-center space-y-2",
                    mood.active ? "bg-white shadow-sm border border-secondary/10" : "hover:bg-white"
                  )}
                >
                  <span className={cn("text-3xl transition-colors", mood.active ? mood.color : "text-slate-400 group-hover:" + mood.color)}>
                    {/* Fallback to text for simplicity in this mock */}
                    {mood.label === 'EXCELLENT' ? '😊' : mood.label === 'STRESSED' ? '😫' : mood.label === 'NEUTRAL' ? '😐' : '🧘'}
                  </span>
                  <span className={cn("text-[10px] font-bold", mood.active ? mood.color : "text-slate-500")}>{mood.label}</span>
                </button>
              ))}
            </div>
            <button className="px-8 py-4 bg-on-background text-white rounded-full font-headline font-bold text-sm hover:bg-slate-800 transition-colors active:scale-95">
              Log Daily Reflection
            </button>
          </div>
        </div>
      </div>

      <ChatWidget />
    </div>
  );
};

const ProfileScreen = () => {
  return (
    <div className="mt-20 p-6 space-y-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-4 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[2rem] p-8 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-primary-fixed/20 to-transparent"></div>
            <div className="relative flex flex-col items-center text-center">
              <div className="relative">
                <img 
                  alt="Sarah Jenkins" 
                  className="w-32 h-32 rounded-[2.5rem] object-cover ring-4 ring-white shadow-xl" 
                  src="https://picsum.photos/seed/sarah/300/300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-container text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm pulse-glow">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                  ONLINE
                </div>
              </div>
              <h3 className="mt-6 font-headline font-extrabold text-2xl text-on-surface">Sarah Jenkins</h3>
              <p className="text-on-surface-variant font-medium text-sm">Patient ID: #CV-8829-1</p>
              
              <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                <div className="bg-surface-container-low p-4 rounded-2xl text-left">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Age</p>
                  <p className="font-headline font-bold text-lg text-primary">28 Years</p>
                </div>
                <div className="bg-surface-container-low p-4 rounded-2xl text-left">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Gender</p>
                  <p className="font-headline font-bold text-lg text-primary">Female</p>
                </div>
              </div>
              
              <div className="mt-6 w-full space-y-3">
                <div className="flex items-center gap-3 text-sm text-on-surface-variant p-3 bg-surface-container-low rounded-xl">
                  <Mail size={18} className="text-primary" />
                  s.jenkins@example.com
                </div>
                <div className="flex items-center gap-3 text-sm text-on-surface-variant p-3 bg-surface-container-low rounded-xl">
                  <Phone size={18} className="text-primary" />
                  +1 (555) 234-8891
                </div>
              </div>
            </div>
          </motion.div>

          {/* Live Vitality */}
          <div className="bg-gradient-to-br from-primary to-primary-container rounded-[2rem] p-6 text-white shadow-lg shadow-primary/30 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-primary-fixed text-[10px] font-bold uppercase tracking-[0.2em]">Live Vitality</p>
                <h4 className="font-headline font-bold text-2xl">72 BPM</h4>
              </div>
              <Heart size={32} className="text-primary-fixed opacity-50" />
            </div>
            <div className="h-12 flex items-end gap-1">
              {[6, 8, 4, 10, 7, 9, 5, 11, 8].map((h, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: h * 4 }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse', delay: i * 0.1 }}
                  className="w-1.5 bg-primary-fixed/50 rounded-full" 
                />
              ))}
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[2rem] p-8 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-tertiary/10 rounded-xl text-tertiary">
                  <FileText size={20} />
                </div>
                <h3 className="font-headline font-bold text-xl">Personal Information</h3>
              </div>
              <button className="text-primary font-bold text-sm hover:underline">Edit All Fields</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">Legal First Name</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 text-on-surface font-medium focus:ring-2 focus:ring-primary/20 transition-all" type="text" defaultValue="Sarah"/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">Legal Last Name</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 text-on-surface font-medium focus:ring-2 focus:ring-primary/20 transition-all" type="text" defaultValue="Jenkins"/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">Date of Birth</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 text-on-surface font-medium focus:ring-2 focus:ring-primary/20 transition-all" type="text" defaultValue="March 12, 1995"/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">Blood Type</label>
                <div className="flex gap-3">
                  <span className="bg-primary-fixed/20 text-primary px-4 py-3 rounded-2xl font-bold border border-primary/10">O Positive</span>
                  <button className="bg-surface-container-high p-3 rounded-2xl text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                    <RefreshCw size={18} />
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-8 space-y-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">Residential Address</label>
              <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 text-on-surface font-medium focus:ring-2 focus:ring-primary/20 transition-all" type="text" defaultValue="1244 Wellness Way, Apt 4B, Seattle, WA 98101"/>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border-l-4 border-error/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-error-container rounded-xl text-error">
                  <Activity size={20} />
                </div>
                <h3 className="font-headline font-bold text-lg">Emergency Contact</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="font-bold text-on-surface">Mark Jenkins</p>
                  <p className="text-xs text-on-surface-variant">Relationship: Father</p>
                </div>
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Phone size={14} />
                  +1 (555) 902-1133
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 shadow-sm border-l-4 border-secondary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-secondary-container rounded-xl text-secondary">
                  <Activity size={20} />
                </div>
                <h3 className="font-headline font-bold text-lg">Vitals History</h3>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-headline font-extrabold text-on-surface">98%</p>
                  <p className="text-xs text-on-surface-variant">Sleep Quality</p>
                </div>
                <div className="flex gap-1 items-end">
                  <div className="w-2 h-8 bg-secondary-container rounded-full"></div>
                  <div className="w-2 h-10 bg-secondary rounded-full"></div>
                  <div className="w-2 h-6 bg-secondary-container rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-primary-fixed rounded-xl text-primary">
                <History size={20} />
              </div>
              <h3 className="font-headline font-bold text-xl">Clinical Medical History</h3>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Chronic Asthma', subtitle: 'Diagnosed: 2012 • Active', icon: Stethoscope },
                { title: 'Seasonal Allergy Profile', subtitle: 'Updated: Oct 2023', icon: Syringe },
                { title: 'Knee Arthroscopy', subtitle: 'Procedure: Feb 2018', icon: Bandage },
              ].map((item, i) => (
                <div key={i} className="bg-surface-container-low p-6 rounded-3xl flex items-center justify-between group hover:bg-white hover:shadow-md transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{item.title}</p>
                      <p className="text-xs text-on-surface-variant">{item.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-on-surface-variant group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setScreen('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setScreen('login');
  };

  if (screen === 'login') {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar activeScreen={screen} onNavigate={setScreen} />
      
      <main className="flex-1 lg:ml-72 min-h-screen flex flex-col">
        <TopBar 
          title={screen === 'dashboard' ? 'Health Modules' : 'Patient Profile'} 
          userEmail="rithishveerakumar14@gmail.com" 
        />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex-1"
          >
            {screen === 'dashboard' && <DashboardScreen />}
            {screen === 'profile' && <ProfileScreen />}
          </motion.div>
        </AnimatePresence>

        <footer className="mt-auto py-8 px-8 border-t border-slate-200 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          <div>© 2024 Clinical Vitality Systems</div>
          <div className="flex space-x-6">
            <button className="hover:text-primary transition-colors">Data Privacy</button>
            <button className="hover:text-primary transition-colors">Device Status</button>
            <button className="hover:text-primary transition-colors">API Logs</button>
            <button onClick={handleLogout} className="flex items-center gap-1 hover:text-error transition-colors">
              <LogOut size={12} />
              LOGOUT
            </button>
          </div>
        </footer>
      </main>

      {/* Mobile Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-slate-200 px-6 py-3 flex justify-between items-center z-40">
        <button onClick={() => setScreen('dashboard')} className={cn("flex flex-col items-center space-y-1", screen === 'dashboard' ? "text-primary" : "text-slate-400")}>
          <LayoutDashboard size={20} />
          <span className="text-[10px] font-bold uppercase">Dashboard</span>
        </button>
        <button onClick={() => setScreen('profile')} className={cn("flex flex-col items-center space-y-1", screen === 'profile' ? "text-primary" : "text-slate-400")}>
          <User size={20} />
          <span className="text-[10px] font-bold uppercase">Profile</span>
        </button>
        <div className="w-12 h-12 -mt-10 bg-primary text-white rounded-full shadow-lg flex items-center justify-center">
          <Plus size={24} />
        </div>
        <button className="flex flex-col items-center space-y-1 text-slate-400">
          <FileText size={20} />
          <span className="text-[10px] font-bold uppercase">Reports</span>
        </button>
        <button className="flex flex-col items-center space-y-1 text-slate-400">
          <Settings size={20} />
          <span className="text-[10px] font-bold uppercase">Settings</span>
        </button>
      </nav>
    </div>
  );
}
