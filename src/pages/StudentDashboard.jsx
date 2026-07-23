import React, { useState, useEffect } from 'react';
import { weeklyMenu, days, mealIcons, mealLabels } from '../data/menuData.js';
import { Calendar, UtensilsCrossed, Clock, CheckCircle, XCircle, Coffee, Sun, Moon, Cookie, QrCode, Sparkles, ArrowRight, ShieldCheck, Utensils } from 'lucide-react';

export default function StudentDashboard({
  userName = 'Student',
  userId = 'BVRIT-21BCE7890',
  bookings = [],
  onAddBooking,
  onNavigate
}) {
  const [selectedDay, setSelectedDay] = useState(new Date().getDay());
  const [selectedMeal, setSelectedMeal] = useState('lunch');
  const [dietaryPref, setDietaryPref] = useState('Standard Veg');
  const [activeTicketId, setActiveTicketId] = useState(null);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const firstName = userName.split(' ')[0];
  const userInitial = userName.charAt(0).toUpperCase();
  const currentDayName = days[selectedDay];
  const currentMenu = weeklyMenu && currentDayName ? weeklyMenu[currentDayName] : {};

  // Check if student has an existing booking for the selected day
  const existingBooking = bookings.find(
    (b) => b.studentId === userId && b.day === currentDayName
  );

  const currentStatus = existingBooking ? existingBooking.status : null;
  const displayTicketId = existingBooking ? existingBooking.id : activeTicketId;
  const activeDishes = existingBooking?.dishes || currentMenu?.[selectedMeal] || [];

  const handleMealAction = (status) => {
    if (onAddBooking) {
      const mealTypeCapitalized = selectedMeal.charAt(0).toUpperCase() + selectedMeal.slice(1);
      const dishesToSave = currentMenu?.[selectedMeal] || [];
      const ticketId = onAddBooking({
        studentName: userName,
        studentId: userId,
        day: currentDayName,
        mealType: mealTypeCapitalized,
        dishes: dishesToSave,
        dietaryPreference: dietaryPref,
        status,
      });
      setActiveTicketId(ticketId);
    }
  };

  const renderIcon = (meal) => {
    switch (meal) {
      case 'breakfast': return <Coffee className="w-5 h-5" />;
      case 'lunch': return <Sun className="w-5 h-5" />;
      case 'snacks': return <Cookie className="w-5 h-5" />;
      case 'dinner': return <Moon className="w-5 h-5" />;
      default: return <UtensilsCrossed className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 lg:p-10 font-sans max-w-7xl mx-auto">
      {/* Header & Profile */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 pt-2 lg:pt-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">
            {greeting}, {firstName}!
          </h1>
          <p className="text-slate-400 mt-1 flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            Book your meal below to generate your Mess Entry QR Pass.
          </p>
        </div>
        <div className="flex items-center gap-4 glass bg-slate-900/50 p-3 rounded-full border border-slate-800 shadow-md">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-emerald-600 flex items-center justify-center text-slate-950 font-bold text-lg">
            {userInitial}
          </div>
          <div className="pr-4">
            <p className="font-semibold text-sm">{userName}</p>
            <p className="text-xs text-emerald-400 font-mono">{userId}</p>
          </div>
        </div>
      </header>

      {/* Day Selector */}
      <div className="mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <div className="flex gap-2 min-w-max">
          {days?.map((day, index) => (
            <button
              key={day}
              onClick={() => {
                setSelectedDay(index);
              }}
              className={`px-5 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 text-sm ${
                selectedDay === index
                  ? 'bg-primary-500 text-slate-950 shadow-lg shadow-primary-500/20 scale-105 font-bold'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Calendar className={`w-4 h-4 ${selectedDay === index ? 'text-slate-950' : 'text-slate-500'}`} />
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Today's Menu Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass bg-slate-900/80 rounded-3xl p-6 md:p-8 border border-slate-800 backdrop-blur-xl shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <UtensilsCrossed className="text-primary-500" />
                {currentDayName || 'Today'}'s Schedule & Menu
              </h2>
              
              {currentStatus && (
                <div className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 text-sm animate-fade-in-up ${
                  currentStatus === 'Booked' 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 glow-green'
                    : currentStatus === 'Verified'
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                }`}>
                  {currentStatus === 'Booked' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                  {currentStatus === 'Verified' && <ShieldCheck className="w-4 h-4 text-blue-400" />}
                  {currentStatus === 'Skipped' && <XCircle className="w-4 h-4 text-orange-400" />}
                  Status: {currentStatus === 'Booked' ? 'Meal Booked ✅' : currentStatus === 'Verified' ? 'QR Verified / Served 🎉' : 'Skipped ⏭️'}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['breakfast', 'lunch', 'snacks', 'dinner'].map((meal) => (
                <div 
                  key={meal} 
                  onClick={() => setSelectedMeal(meal)}
                  className={`cursor-pointer rounded-2xl p-6 border transition-all group ${
                    selectedMeal === meal
                      ? 'bg-slate-900/90 border-primary-500/60 ring-2 ring-primary-500/20 shadow-lg'
                      : 'bg-slate-950/50 border-slate-800/50 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl transition-colors ${
                        selectedMeal === meal 
                          ? 'bg-primary-500 text-slate-950' 
                          : 'bg-slate-800 text-primary-400'
                      }`}>
                        {renderIcon(meal)}
                      </div>
                      <h3 className="text-lg font-semibold text-slate-200 capitalize">
                        {mealLabels ? mealLabels[meal] : meal}
                      </h3>
                    </div>
                    {selectedMeal === meal && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-primary-500/20 text-primary-400 px-2.5 py-1 rounded-full border border-primary-500/30">
                        Selected
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentMenu?.[meal]?.map((item, i) => (
                      <span key={i} className="px-3 py-1.5 bg-slate-800/80 text-slate-300 rounded-lg text-xs border border-slate-700/50">
                        {item}
                      </span>
                    )) || <span className="text-slate-500 text-xs italic">No items specified</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Dietary Preference Option */}
            <div className="mt-6 pt-4 border-t border-slate-800/50">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Food Preference / Special Option:
              </label>
              <div className="flex flex-wrap gap-3">
                {['Standard Veg', 'Non-Veg Option', 'Jain Veg', 'Diet Special'].map((pref) => (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setDietaryPref(pref)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      dietaryPref === pref
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Area: Book vs Skip Meal */}
            <div className="mt-6 pt-6 border-t border-slate-800/50">
              <p className="text-xs text-slate-400 mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-primary-400" />
                Select a meal above and confirm your attendance to generate your entry QR code:
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => handleMealAction('Booked')}
                  id="book-meal-btn"
                  className={`flex-1 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-200 active:scale-[0.98] ${
                    currentStatus === 'Booked' || currentStatus === 'Verified'
                      ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 glow-green'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                  }`}
                >
                  <CheckCircle className="w-6 h-6" />
                  {currentStatus === 'Booked' ? '✅ Meal Booked (Pass Generated)' : currentStatus === 'Verified' ? '🎉 QR Verified & Served' : `Book ${selectedMeal.toUpperCase()} Meal`}
                </button>
                <button
                  onClick={() => handleMealAction('Skipped')}
                  id="skip-meal-btn"
                  className={`flex-1 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-200 active:scale-[0.98] ${
                    currentStatus === 'Skipped'
                      ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  }`}
                >
                  <XCircle className="w-6 h-6" />
                  {currentStatus === 'Skipped' ? '⏭️ Meal Skipped' : 'Skip Meal'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Generated QR Pass Side Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-4 border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-primary-400" />
                <h3 className="font-bold text-white text-base">Entry QR Ticket</h3>
              </div>
              <span className="text-xs bg-slate-800 text-slate-400 font-mono px-2.5 py-1 rounded-full border border-slate-700">
                {displayTicketId || 'PASS-PENDING'}
              </span>
            </div>

            {currentStatus === 'Booked' || currentStatus === 'Verified' ? (
              <div className="flex flex-col items-center text-center py-2 animate-fade-in-up">
                {/* Visual QR Code Box */}
                <div className="p-4 bg-white rounded-2xl shadow-xl border-4 border-emerald-500/40 mb-4 group relative">
                  <div className="w-44 h-44 grid grid-cols-6 gap-1.5 p-1 bg-white">
                    {/* Corner Markers */}
                    <div className="col-span-2 row-span-2 bg-slate-900 rounded-md p-1.5 flex items-center justify-center">
                      <div className="w-full h-full bg-white rounded-xs p-1">
                        <div className="w-full h-full bg-slate-900 rounded-xs"></div>
                      </div>
                    </div>
                    <div className="col-span-2 bg-slate-900 rounded-xs"></div>
                    <div className="col-span-2 row-span-2 bg-slate-900 rounded-md p-1.5 flex items-center justify-center">
                      <div className="w-full h-full bg-white rounded-xs p-1">
                        <div className="w-full h-full bg-slate-900 rounded-xs"></div>
                      </div>
                    </div>
                    <div className="bg-slate-900 rounded-xs"></div>
                    <div className="bg-slate-900 rounded-xs"></div>
                    <div className="col-span-2 row-span-2 bg-slate-900 rounded-md p-1.5 flex items-center justify-center">
                      <div className="w-full h-full bg-white rounded-xs p-1">
                        <div className="w-full h-full bg-slate-900 rounded-xs"></div>
                      </div>
                    </div>
                    <div className="bg-slate-900 rounded-xs"></div>
                    <div className="bg-slate-900 rounded-xs"></div>
                    <div className="col-span-2 bg-slate-900 rounded-xs"></div>
                    <div className="bg-slate-900 rounded-xs"></div>
                    <div className="bg-emerald-600 rounded-xs"></div>
                    <div className="col-span-3 bg-slate-900 rounded-xs"></div>
                    <div className="col-span-3 bg-slate-900 rounded-xs"></div>
                  </div>
                </div>

                <div className="space-y-1 mb-4 w-full">
                  <p className="text-lg font-bold text-white">{userName}</p>
                  <p className="text-xs text-slate-400 font-mono">{userId}</p>
                  <p className="text-xs text-emerald-400 font-semibold mt-1">
                    Meal: {selectedMeal.toUpperCase()} • {currentDayName} ({dietaryPref})
                  </p>

                  {/* Included Dish Pills on Pass */}
                  <div className="mt-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-left">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <Utensils className="w-3 h-3 text-primary-400" />
                      Booked Dishes Included:
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {activeDishes.map((dish, i) => (
                        <span key={i} className="text-[10px] bg-slate-800 text-emerald-300 px-2 py-0.5 rounded border border-slate-700">
                          {dish}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {currentStatus === 'Verified' ? (
                  <div className="w-full bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-xl p-3 text-xs font-bold flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                    Verified by Mess Admin ✅
                  </div>
                ) : (
                  <div className="w-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-xl p-3 text-xs flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    Ready to show Mess Admin for entry!
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center text-center py-8 text-slate-400 space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/80 flex items-center justify-center text-slate-500 mb-1">
                  <QrCode className="w-8 h-8" />
                </div>
                <p className="font-semibold text-slate-300 text-sm">No Active Pass</p>
                <p className="text-xs text-slate-500 max-w-[220px]">
                  Click <strong>"Book Meal"</strong> on the left to generate your QR ticket for Mess Admin verification.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
