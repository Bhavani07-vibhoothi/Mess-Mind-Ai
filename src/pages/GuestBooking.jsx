import React, { useState } from 'react';
import { Users, UtensilsCrossed, CalendarDays, UserPlus, CheckCircle, Hash } from 'lucide-react';

export default function GuestBooking() {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Faculty',
    meal: 'Lunch',
    date: '',
    guests: 1,
    notes: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'success'
  const [bookingId, setBookingId] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validation
    if (!formData.name || !formData.date || formData.guests < 1) return;
    
    // Generate mock ID
    const randomId = Math.floor(100 + Math.random() * 900);
    setBookingId(`#GM-2024-${randomId}`);
    setStatus('success');
  };

  const resetForm = () => {
    setStatus('idle');
    setFormData({
      name: '',
      type: 'Faculty',
      meal: 'Lunch',
      date: '',
      guests: 1,
      notes: ''
    });
  };

  const inputClasses = "w-full bg-gray-950/50 border border-gray-800 text-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all placeholder:text-gray-600";
  const labelClasses = "block text-sm font-medium text-gray-400 mb-2";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4 font-sans text-gray-100">
      <div className="w-full max-w-lg glass bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 shadow-2xl animate-fade-in-up">
        
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-green-500/10 rounded-2xl text-green-500 glow-green">
            <UserPlus className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Guest Booking</h2>
            <p className="text-gray-400 text-sm">Schedule a meal for your guests</p>
          </div>
        </div>

        {status === 'success' ? (
          <div className="py-8 flex flex-col items-center text-center animate-fade-in-up">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 glow-green">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h3>
            <p className="text-gray-400 mb-6">Your guest meal has been successfully scheduled.</p>
            
            <div className="w-full bg-gray-950 rounded-2xl p-6 border border-gray-800 mb-8 flex flex-col gap-4 text-left">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-sm">Booking ID</span>
                <span className="text-green-400 font-mono font-bold flex items-center gap-1"><Hash size={14}/> {bookingId}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-sm">Guest Name</span>
                <span className="text-gray-200 font-medium">{formData.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-sm">Meal</span>
                <span className="text-gray-200 font-medium">{formData.meal} on {formData.date}</span>
              </div>
            </div>

            <button 
              onClick={resetForm}
              className="text-green-500 hover:text-green-400 font-medium transition-colors"
            >
              Book Another Guest
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className={labelClasses}>Guest Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Users className="h-5 w-5 text-gray-500" />
                </div>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`${inputClasses} pl-12`}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClasses}>User Type</label>
                <select 
                  name="type" 
                  value={formData.type}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  <option>Faculty</option>
                  <option>Parent</option>
                  <option>Visitor</option>
                </select>
              </div>
              <div>
                <label className={labelClasses}>Meal Type</label>
                <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UtensilsCrossed className="h-4 w-4 text-gray-500" />
                  </div>
                  <select 
                    name="meal" 
                    value={formData.meal}
                    onChange={handleInputChange}
                    className={`${inputClasses} pl-10`}
                  >
                    <option>Breakfast</option>
                    <option>Lunch</option>
                    <option>Snacks</option>
                    <option>Dinner</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClasses}>Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CalendarDays className="h-4 w-4 text-gray-500" />
                  </div>
                  <input 
                    type="date" 
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className={`${inputClasses} pl-10 [color-scheme:dark]`}
                  />
                </div>
              </div>
              <div>
                <label className={labelClasses}>No. of Guests</label>
                <input 
                  type="number" 
                  name="guests"
                  min="1"
                  max="10"
                  required
                  value={formData.guests}
                  onChange={handleInputChange}
                  className={inputClasses}
                />
              </div>
            </div>

            <div>
              <label className={labelClasses}>Special Requirements (Optional)</label>
              <textarea 
                name="notes"
                rows="2"
                placeholder="Allergies, specific requests..."
                value={formData.notes}
                onChange={handleInputChange}
                className={`${inputClasses} resize-none`}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full mt-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-green-500/25 transition-all active:scale-[0.98]"
            >
              Book Guest Meal
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
