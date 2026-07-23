import React, { useState } from 'react';
import { Brain, Leaf, BarChart3, ArrowRight, Sparkles, Utensils, Eye, EyeOff, LogIn, Shield, GraduationCap, CheckCircle } from 'lucide-react';

export default function LandingPage({ onNavigate, onLogin }) {
  const [showLogin, setShowLogin] = useState(false);
  const [loginRole, setLoginRole] = useState('student'); // 'student' | 'admin'
  
  // Student Login Fields
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  
  // Admin Login Fields
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (loginRole === 'student') {
      if (!name.trim()) {
        setError('Please enter your full name');
        return;
      }
      if (!studentId.trim()) {
        setError('Please enter your Student ID');
        return;
      }
      if (!password.trim()) {
        setError('Please enter your password');
        return;
      }
      
      onLogin({
        name: name.trim(),
        id: studentId.trim(),
        role: 'Student',
      });
    } else {
      if (!adminUser.trim()) {
        setError('Please enter Mess Admin username');
        return;
      }
      if (!adminPass.trim()) {
        setError('Please enter Mess Admin password');
        return;
      }

      onLogin({
        name: adminUser.trim() === 'admin' ? 'Mess Super Admin' : adminUser.trim(),
        id: 'ADMIN-101',
        role: 'Mess Admin',
      });
    }
  };

  const fillQuickDemoStudent = () => {
    setName('Rahul Kumar');
    setStudentId('BVRIT-21BCE7890');
    setPassword('1234');
  };

  const fillQuickDemoAdmin = () => {
    setAdminUser('admin');
    setAdminPass('admin123');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden relative font-sans">
      {/* Background Decorative Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-500/20 blur-[120px] animate-float"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-600/10 blur-[150px] animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-[40%] left-[60%] w-[30vw] h-[30vw] rounded-full bg-emerald-400/10 blur-[100px] animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Login Modal Overlay */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setShowLogin(false)} />
          <div className="relative w-full max-w-md glass rounded-3xl border border-slate-700/50 p-6 md:p-8 animate-fade-in-up shadow-2xl">
            {/* Close button */}
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              ✕
            </button>

            {/* Login Header */}
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-600 flex items-center justify-center mx-auto mb-3 glow-green shadow-lg">
                <Utensils className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white" style={{fontFamily: 'Outfit, sans-serif'}}>
                MESSMIND Portal
              </h2>
              <p className="text-slate-400 mt-1 text-sm">Select your login portal to continue</p>
            </div>

            {/* Role Switcher Tabs */}
            <div className="flex bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 mb-5">
              <button
                type="button"
                onClick={() => { setLoginRole('student'); setError(''); }}
                className={`flex-1 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                  loginRole === 'student'
                    ? 'bg-primary-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Student Login
              </button>
              <button
                type="button"
                onClick={() => { setLoginRole('admin'); setError(''); }}
                className={`flex-1 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                  loginRole === 'admin'
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Shield className="w-4 h-4" />
                Mess Admin
              </button>
            </div>

            {/* Demo hint & autofill button */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 mb-5 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                💡 <strong>Demo Portal:</strong> {loginRole === 'student' ? 'Student Meal Booking' : 'Admin QR Verification'}
              </span>
              <button
                type="button"
                onClick={loginRole === 'student' ? fillQuickDemoStudent : fillQuickDemoAdmin}
                className="text-primary-400 hover:underline font-semibold"
              >
                Auto-fill
              </button>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginRole === 'student' ? (
                <>
                  {/* Name Field */}
                  <div>
                    <label htmlFor="login-name" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Student Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Kumar"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all text-sm"
                      id="login-name"
                      autoComplete="off"
                    />
                  </div>

                  {/* Student ID Field */}
                  <div>
                    <label htmlFor="login-student-id" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Student Roll / ID
                    </label>
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="e.g. BVRIT-21BCE7890"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all text-sm"
                      id="login-student-id"
                      autoComplete="off"
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Admin User Field */}
                  <div>
                    <label htmlFor="admin-user" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Mess Admin Username
                    </label>
                    <input
                      type="text"
                      value={adminUser}
                      onChange={(e) => setAdminUser(e.target.value)}
                      placeholder="e.g. admin"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all text-sm"
                      id="admin-user"
                      autoComplete="off"
                    />
                  </div>
                </>
              )}

              {/* Password Field */}
              <div>
                <label htmlFor="login-password" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginRole === 'student' ? password : adminPass}
                    onChange={(e) => loginRole === 'student' ? setPassword(e.target.value) : setAdminPass(e.target.value)}
                    placeholder="Enter password"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all text-sm pr-12"
                    id="login-password"
                    autoComplete="off"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2.5 text-red-400 text-xs flex items-center gap-2">
                  <span>⚠️</span> {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-500 to-emerald-500 hover:from-primary-400 hover:to-emerald-400 text-slate-950 font-bold text-base flex items-center justify-center gap-2 transition-all hover:scale-[1.01] shadow-lg shadow-primary-500/20 active:scale-[0.99] mt-2"
                id="login-submit"
              >
                <LogIn className="w-5 h-5" />
                Sign In as {loginRole === 'student' ? 'Student' : 'Mess Admin'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10 flex flex-col min-h-screen">
        
        {/* Header/Nav Area */}
        <header className="flex justify-between items-center py-6 animate-fade-in-up">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center glow-green border border-emerald-500/30">
              <Utensils className="w-6 h-6 text-emerald-400" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight" style={{fontFamily: 'Outfit, sans-serif'}}>
              MESSMIND <span className="text-emerald-400">AI</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => { setLoginRole('student'); setShowLogin(true); }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-sm font-medium transition-all"
            >
              <GraduationCap className="w-4 h-4 text-primary-400" />
              Student Portal
            </button>
            <button 
              onClick={() => { setLoginRole('admin'); setShowLogin(true); }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-500/20 hover:bg-primary-500/30 border border-primary-500/30 text-primary-300 hover:text-white text-sm font-medium transition-all glow-green"
            >
              <Shield className="w-4 h-4 text-emerald-400" />
              Mess Admin
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <main className="flex-1 flex flex-col items-center justify-center text-center mt-12 mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-emerald-500/30 text-emerald-300 text-sm font-medium mb-8 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <Sparkles className="w-4 h-4" />
            <span>The Future of Canteen Management</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight animate-fade-in-up" style={{fontFamily: 'Outfit, sans-serif', animationDelay: '0.2s'}}>
            <span className="text-white">Smart Meals.</span><br />
            <span className="gradient-text">Zero Waste.</span>
          </h2>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Predict demand, optimize inventory, and eliminate food waste with our enterprise-grade AI solution designed for modern educational institutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <button 
              onClick={() => { setLoginRole('student'); setShowLogin(true); }}
              className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)]"
              id="hero-student-login-btn"
            >
              <GraduationCap className="w-5 h-5" />
              Student Login
            </button>
            <button 
              onClick={() => { setLoginRole('admin'); setShowLogin(true); }}
              className="px-8 py-4 rounded-full glass hover:bg-slate-800 text-white font-bold text-lg flex items-center justify-center gap-2 border border-slate-700 transition-all hover:scale-105"
              id="hero-admin-login-btn"
            >
              <Shield className="w-5 h-5 text-emerald-400" />
              Mess Admin Login
            </button>
          </div>
        </main>

        {/* Feature Cards */}
        <section className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            {
              icon: <Brain className="w-8 h-8 text-emerald-400" />,
              title: "AI-Powered Predictions",
              desc: "Neural networks forecast daily meal counts with 95%+ accuracy based on historical data and academic calendars."
            },
            {
              icon: <Leaf className="w-8 h-8 text-emerald-400" />,
              title: "Zero Waste Tracking",
              desc: "Monitor and minimize food waste in real-time. Track sustainability metrics and reduce carbon footprint."
            },
            {
              icon: <BarChart3 className="w-8 h-8 text-emerald-400" />,
              title: "Smart Analytics",
              desc: "Actionable insights into consumption patterns, inventory optimization, and financial savings."
            }
          ].map((feature, idx) => (
            <div 
              key={idx}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all duration-300 animate-fade-in-up group hover:-translate-y-2"
              style={{animationDelay: `${0.5 + (idx * 0.1)}s`}}
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </section>

        {/* Stats Section */}
        <section className="glass rounded-3xl p-8 md:p-12 border border-emerald-500/20 mb-12 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center justify-center text-center p-4">
              <div className="text-4xl md:text-5xl font-bold text-emerald-400 mb-2" style={{fontFamily: 'Outfit, sans-serif'}}>50%</div>
              <div className="text-slate-400 font-medium tracking-wide uppercase text-sm">Less Waste</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center p-4">
              <div className="text-4xl md:text-5xl font-bold text-emerald-400 mb-2" style={{fontFamily: 'Outfit, sans-serif'}}>₹2L+</div>
              <div className="text-slate-400 font-medium tracking-wide uppercase text-sm">Saved Monthly</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center p-4">
              <div className="text-4xl md:text-5xl font-bold text-emerald-400 mb-2" style={{fontFamily: 'Outfit, sans-serif'}}>500+</div>
              <div className="text-slate-400 font-medium tracking-wide uppercase text-sm">Students Served</div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-6 text-slate-500 text-sm animate-fade-in-up" style={{animationDelay: '0.9s'}}>
          © {new Date().getFullYear()} MESSMIND AI. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
