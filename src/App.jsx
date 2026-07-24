import { useState, useEffect } from 'react'
import {
  Home,
  LayoutDashboard,
  QrCode,
  UserPlus,
  Shield,
  Brain,
  Menu,
  X,
  Leaf,
  ChevronRight,
  ChevronLeft,
  LogOut,
} from 'lucide-react'

import LandingPage from './pages/LandingPage.jsx'
import StudentDashboard from './pages/StudentDashboard.jsx'
import QRAttendance from './pages/QRAttendance.jsx'
import GuestBooking from './pages/GuestBooking.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import AIAnalytics from './pages/AIAnalytics.jsx'

const initialBookings = [
  { 
    id: 'MM-8941', 
    studentName: 'Aditi Sharma', 
    studentId: 'BVRIT-21BCE7890', 
    day: 'Thursday', 
    mealType: 'Lunch', 
    dishes: ['Rice', 'Totakura Pappu', 'Meal maker Curry', 'Gobi-65', 'Coconut Chutney', 'Sambar', 'Papad', 'Curd'],
    dietaryPreference: 'Standard Veg',
    status: 'Booked', 
    bookedAt: '08:30 AM', 
    verifiedAt: null 
  },
  { 
    id: 'MM-8940', 
    studentName: 'Vikram Reddy', 
    studentId: 'BVRIT-21BCE1042', 
    day: 'Thursday', 
    mealType: 'Lunch', 
    dishes: ['Rice', 'Totakura Pappu', 'Meal maker Curry', 'Gobi-65', 'Sambar', 'Papad', 'Curd'],
    dietaryPreference: 'Standard Veg',
    status: 'Booked', 
    bookedAt: '08:45 AM', 
    verifiedAt: null 
  },
  { 
    id: 'MM-8939', 
    studentName: 'Priya Verma', 
    studentId: 'BVRIT-21BCE3301', 
    day: 'Thursday', 
    mealType: 'Lunch', 
    dishes: ['Rice', 'Totakura Pappu', 'Meal maker Curry', 'Gobi-65', 'Coconut Chutney', 'Sambar'],
    dietaryPreference: 'Standard Veg',
    status: 'Verified', 
    bookedAt: '08:15 AM', 
    verifiedAt: '12:45 PM' 
  },
  { 
    id: 'MM-8938', 
    studentName: 'Karthik Rao', 
    studentId: 'BVRIT-21BCE5599', 
    day: 'Thursday', 
    mealType: 'Lunch', 
    dishes: [],
    dietaryPreference: 'Skipped',
    status: 'Skipped', 
    bookedAt: '09:00 AM', 
    verifiedAt: null 
  },
  { 
    id: 'MM-8937', 
    studentName: 'Sneha Patel', 
    studentId: 'BVRIT-21BCE8812', 
    day: 'Thursday', 
    mealType: 'Lunch', 
    dishes: ['Rice', 'Totakura Pappu', 'Meal maker Curry', 'Sambar', 'Curd'],
    dietaryPreference: 'Standard Veg',
    status: 'Verified', 
    bookedAt: '07:50 AM', 
    verifiedAt: '01:10 PM' 
  },
]

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarPinned, setSidebarPinned] = useState(false)
  const [loggedInUser, setLoggedInUser] = useState(null)
  
  // Centralized real-time Bookings State with safety fallback
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('messmind_bookings') : null
      return saved ? JSON.parse(saved) : initialBookings
    } catch (err) {
      return initialBookings
    }
  })

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('messmind_bookings', JSON.stringify(bookings))
      }
    } catch (err) {
      // Safe fallback
    }
  }, [bookings])

  const handleNavigate = (page) => {
    setCurrentPage(page)
    setSidebarOpen(false)
  }

  const handleLogin = (userData) => {
    setLoggedInUser(userData)
    setSidebarOpen(false)
    if (userData.role === 'Mess Admin') {
      setCurrentPage('admin')
    } else {
      setCurrentPage('dashboard')
    }
  }

  const handleLogout = () => {
    setLoggedInUser(null)
    setCurrentPage('home')
    setSidebarOpen(false)
    setSidebarPinned(false)
  }

  // Create or Update a student meal booking with dish items
  const addBooking = ({ studentName, studentId, day, mealType, dishes = [], dietaryPreference = 'Standard', status }) => {
    const existingIndex = bookings.findIndex(
      (b) => b.studentId === studentId && b.day === day && b.mealType === mealType
    )

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const ticketId = `MM-${Math.floor(1000 + Math.random() * 9000)}`

    if (existingIndex >= 0) {
      const updated = [...bookings]
      updated[existingIndex] = {
        ...updated[existingIndex],
        dishes,
        dietaryPreference,
        status,
        bookedAt: now,
      }
      setBookings(updated)
      return updated[existingIndex].id
    } else {
      const newBooking = {
        id: ticketId,
        studentName,
        studentId,
        day,
        mealType,
        dishes,
        dietaryPreference,
        status,
        bookedAt: now,
        verifiedAt: null,
      }
      setBookings([newBooking, ...bookings])
      return ticketId
    }
  }

  // Admin verifies a student's QR / Ticket ID
  const verifyBooking = (ticketIdOrStudentId) => {
    const trimmed = ticketIdOrStudentId.trim().toUpperCase()
    const targetIndex = bookings.findIndex(
      (b) => b.id.toUpperCase() === trimmed || b.studentId.toUpperCase() === trimmed
    )

    if (targetIndex >= 0) {
      const updated = [...bookings]
      const current = updated[targetIndex]
      if (current.status === 'Verified') {
        return { success: false, booking: current, message: `Ticket ${current.id} (${current.studentName}) was ALREADY verified at ${current.verifiedAt}!` }
      }
      if (current.status === 'Skipped') {
        return { success: false, booking: current, message: `Student ${current.studentName} marked this meal as SKIPPED.` }
      }
      
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      updated[targetIndex] = {
        ...current,
        status: 'Verified',
        verifiedAt: timeStr,
      }
      setBookings(updated)
      return { success: true, booking: updated[targetIndex], message: `Verified ${current.studentName} (${current.id}) successfully!` }
    } else {
      // If not found in mock list, generate on-the-fly verification for demo
      const demoTicket = {
        id: trimmed.startsWith('MM-') ? trimmed : `MM-${Math.floor(1000 + Math.random() * 9000)}`,
        studentName: 'Verified Student',
        studentId: trimmed.startsWith('BVRIT-') ? trimmed : 'BVRIT-21BCE9999',
        day: 'Today',
        mealType: 'Meal Pass',
        dishes: ['Rice', 'Special Thali Curry', 'Sambar', 'Curd', 'Papad'],
        dietaryPreference: 'Standard Veg',
        status: 'Verified',
        bookedAt: 'Just Now',
        verifiedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setBookings([demoTicket, ...bookings])
      return { success: true, booking: demoTicket, message: `Scanned & Verified Ticket ${demoTicket.id} successfully!` }
    }
  }

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
    { id: 'qr', label: 'QR Attendance', icon: QrCode },
    { id: 'guest', label: 'Guest Booking', icon: UserPlus },
    { id: 'admin', label: 'Admin Dashboard', icon: Shield },
    { id: 'analytics', label: 'AI Analytics', icon: Brain },
  ]

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={handleNavigate} onLogin={handleLogin} />
      case 'dashboard':
        return (
          <StudentDashboard
            userName={loggedInUser?.name || 'Student'}
            userId={loggedInUser?.id || 'BVRIT-21BCE7890'}
            bookings={bookings}
            onAddBooking={addBooking}
            onNavigate={handleNavigate}
          />
        )
      case 'qr':
        return (
          <QRAttendance
            userName={loggedInUser?.name || 'Student'}
            userId={loggedInUser?.id || 'BVRIT-21BCE7890'}
            bookings={bookings}
          />
        )
      case 'guest':
        return <GuestBooking />
      case 'admin':
        return (
          <AdminDashboard
            bookings={bookings}
            onVerifyBooking={verifyBooking}
            userName={loggedInUser?.name || 'Mess Admin'}
          />
        )
      case 'analytics':
        return <AIAnalytics />
      default:
        return <LandingPage onNavigate={handleNavigate} onLogin={handleLogin} />
    }
  }

  // Landing page gets full screen with no sidebar
  if (currentPage === 'home' || !loggedInUser) {
    return (
      <div className="min-h-screen bg-slate-950">
        <LandingPage onNavigate={handleNavigate} onLogin={handleLogin} />
      </div>
    )
  }

  const userInitial = loggedInUser?.name?.charAt(0)?.toUpperCase() || 'U'

  // Sidebar nav content (shared between desktop and mobile)
  const renderNavItems = () => (
    navItems.map((item) => {
      const Icon = item.icon
      const isActive = currentPage === item.id
      return (
        <button
          key={item.id}
          onClick={() => handleNavigate(item.id)}
          id={`sidebar-${item.id}`}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 group w-full ${
            isActive
              ? 'bg-primary-500/15 text-primary-400 border border-primary-500/20 shadow-lg shadow-primary-500/5'
              : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
          }`}
        >
          <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
          <span className="font-medium text-sm">{item.label}</span>
          {isActive && (
            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-400" />
          )}
        </button>
      )
    })
  )

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Desktop: Floating toggle button */}
      <button
        onClick={() => {
          if (sidebarPinned) {
            setSidebarPinned(false)
          } else {
            setSidebarPinned(true)
          }
        }}
        className="hidden lg:flex fixed top-5 left-5 z-50 p-3 rounded-xl glass text-slate-300 hover:text-primary-400 transition-all duration-300 hover:scale-105 items-center gap-2"
        aria-label="Toggle sidebar"
        id="desktop-sidebar-toggle"
      >
        {sidebarPinned ? <ChevronLeft className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Desktop Sidebar */}
      {sidebarPinned && (
        <div className="hidden lg:block fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSidebarPinned(false)}
          />
          <aside className="absolute left-0 top-0 w-72 h-full bg-slate-900/95 backdrop-blur-xl border-r border-slate-700/50 flex flex-col z-50 animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
            <div className="p-6 border-b border-slate-800/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg glow-green">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    MESSMIND
                  </h1>
                  <p className="text-[10px] text-primary-400/70 font-medium tracking-widest uppercase">
                    {loggedInUser?.role || 'AI Powered'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSidebarPinned(false)}
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 p-4 flex flex-col gap-1">
              {renderNavItems()}
            </nav>

            <div className="p-4 border-t border-slate-800/60">
              <div className="glass rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                    {userInitial}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{loggedInUser?.name}</p>
                    <p className="text-xs text-slate-500">{loggedInUser?.role || 'Student'}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors text-sm font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 h-16 bg-slate-900/90 backdrop-blur-xl border-b border-slate-700/50 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 transition-colors"
            id="mobile-nav-toggle"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-primary-400" />
            <span className="font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>MESSMIND</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
            {userInitial}
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="absolute left-0 top-0 w-72 max-w-[85vw] h-full bg-slate-900/95 backdrop-blur-xl border-r border-slate-700/50 p-4 flex flex-col">
            <div className="flex items-center gap-3 p-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center glow-green">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>MESSMIND</h1>
                <p className="text-[10px] text-primary-400/70 font-medium tracking-widest uppercase">{loggedInUser?.role || 'Student'}</p>
              </div>
            </div>
            <nav className="flex-1 flex flex-col gap-1">
              {renderNavItems()}
            </nav>
            <div className="pt-4 border-t border-slate-800/60">
              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                  {userInitial}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{loggedInUser?.name}</p>
                  <p className="text-xs text-slate-500">{loggedInUser?.role || 'Student'}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors text-sm font-medium mt-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main content area */}
      <main className="min-h-screen">
        <div className="pt-16 lg:pt-0">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}
