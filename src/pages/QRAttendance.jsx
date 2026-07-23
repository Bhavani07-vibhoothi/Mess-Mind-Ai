import React, { useState, useEffect } from 'react';
import { QrCode, Camera, CheckCircle2, Clock, User, ScanLine, RotateCcw, ShieldCheck } from 'lucide-react';

export default function QRAttendance({
  userName = 'Student',
  userId = 'BVRIT-21BCE7890',
  bookings = []
}) {
  const [scanState, setScanState] = useState('idle'); // 'idle' | 'scanning' | 'verified'
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Find active booking for this student
  const activeBooking = bookings.find((b) => b.studentId === userId && b.status !== 'Skipped');
  const ticketId = activeBooking ? activeBooking.id : 'MM-8941';

  const getMealTime = (hour) => {
    if (hour >= 6 && hour < 10) return 'Breakfast';
    if (hour >= 11 && hour < 15) return 'Lunch';
    if (hour >= 16 && hour < 18) return 'Snacks';
    return 'Dinner';
  };

  const handleStartScan = () => {
    setScanState('scanning');
    setTimeout(() => {
      setScanState('verified');
    }, 1800);
  };

  const currentMeal = getMealTime(currentTime.getHours());

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex flex-col items-center justify-center font-sans max-w-4xl mx-auto">
      
      {/* Title */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center justify-center gap-3">
          <QrCode className="text-emerald-400 w-8 h-8" />
          Mess Entry QR Pass
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Show this QR code at the canteen entrance or scan to verify entry
        </p>
      </div>

      {/* Main Ticket Card */}
      <div className="w-full max-w-md glass bg-slate-900/90 rounded-3xl p-6 md:p-8 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col items-center animate-fade-in-up">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Live Date & Time Header */}
        <div className="w-full flex items-center justify-between border-b border-slate-800 pb-4 mb-6 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 font-semibold text-slate-300">
            <Clock className="w-4 h-4 text-emerald-400" />
            {currentTime.toLocaleTimeString()}
          </div>
          <div className="font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30 font-bold">
            {currentMeal} Meal
          </div>
        </div>

        {scanState === 'verified' ? (
          /* Verification Success Popup State */
          <div className="w-full flex flex-col items-center text-center py-6 animate-fade-in-up">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mb-4 glow-green">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">Attendance Verified! ✅</h2>
            <p className="text-emerald-400 font-semibold text-sm mb-4">Meal Served & Entry Approved</p>

            <div className="w-full bg-slate-950/80 rounded-2xl p-4 border border-slate-800 text-left space-y-2 text-xs mb-6">
              <div className="flex justify-between">
                <span className="text-slate-400">Student Name:</span>
                <span className="text-white font-semibold">{userName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Roll / ID:</span>
                <span className="text-emerald-400 font-mono font-bold">{userId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Ticket ID:</span>
                <span className="text-white font-mono">{ticketId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Verified Time:</span>
                <span className="text-slate-300">{currentTime.toLocaleTimeString()}</span>
              </div>
            </div>

            <button
              onClick={() => setScanState('idle')}
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold flex items-center gap-2 border border-slate-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Scanner
            </button>
          </div>
        ) : (
          /* Normal QR Code Screen */
          <div className="w-full flex flex-col items-center">
            {/* Visual QR Container */}
            <div className={`p-5 bg-white rounded-3xl shadow-2xl border-4 transition-all duration-300 relative ${
              scanState === 'scanning' ? 'border-emerald-400 scale-105 glow-green animate-pulse' : 'border-slate-800'
            }`}>
              <div className="w-52 h-52 grid grid-cols-6 gap-2 p-1 bg-white">
                {/* Visual QR elements */}
                <div className="col-span-2 row-span-2 bg-slate-950 rounded-lg p-2 flex items-center justify-center">
                  <div className="w-full h-full bg-white rounded-xs p-1.5">
                    <div className="w-full h-full bg-slate-950 rounded-xs"></div>
                  </div>
                </div>
                <div className="col-span-2 bg-slate-950 rounded-xs"></div>
                <div className="col-span-2 row-span-2 bg-slate-950 rounded-lg p-2 flex items-center justify-center">
                  <div className="w-full h-full bg-white rounded-xs p-1.5">
                    <div className="w-full h-full bg-slate-950 rounded-xs"></div>
                  </div>
                </div>
                <div className="bg-slate-950 rounded-xs"></div>
                <div className="bg-emerald-600 rounded-xs"></div>
                <div className="col-span-2 row-span-2 bg-slate-950 rounded-lg p-2 flex items-center justify-center">
                  <div className="w-full h-full bg-white rounded-xs p-1.5">
                    <div className="w-full h-full bg-slate-950 rounded-xs"></div>
                  </div>
                </div>
                <div className="bg-slate-950 rounded-xs"></div>
                <div className="bg-slate-950 rounded-xs"></div>
                <div className="col-span-2 bg-slate-950 rounded-xs"></div>
                <div className="bg-slate-950 rounded-xs"></div>
                <div className="bg-emerald-600 rounded-xs"></div>
                <div className="col-span-3 bg-slate-950 rounded-xs"></div>
                <div className="col-span-3 bg-slate-950 rounded-xs"></div>
              </div>

              {scanState === 'scanning' && (
                <div className="absolute inset-0 bg-emerald-500/20 rounded-3xl flex items-center justify-center backdrop-blur-[2px]">
                  <ScanLine className="w-12 h-12 text-emerald-400 animate-bounce" />
                </div>
              )}
            </div>

            {/* Ticket Details */}
            <div className="mt-6 text-center space-y-1">
              <span className="text-xs font-mono font-bold bg-slate-800 text-emerald-400 px-3 py-1 rounded-full border border-slate-700">
                Ticket #{ticketId}
              </span>
              <h3 className="text-xl font-bold text-white pt-2">{userName}</h3>
              <p className="text-xs text-slate-400 font-mono">{userId}</p>
            </div>

            {/* Verification Button */}
            <button
              onClick={handleStartScan}
              disabled={scanState === 'scanning'}
              className="w-full mt-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 disabled:opacity-50"
            >
              <Camera className="w-5 h-5" />
              {scanState === 'scanning' ? 'Verifying with Mess Admin...' : 'Simulate QR Verification'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
