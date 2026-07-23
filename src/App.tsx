import { useState, useEffect, useRef } from 'react'

// ── Icons ────────────────────────────────────────────────────────────────────

function PhoneIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
    </svg>
  )
}

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function CalendarIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function ChevronRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

function StarIcon({ className = '', filled = true }: { className?: string; filled?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function MapPinIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function ClockIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function MailIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

function ShieldIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function XRayIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 8l-2 8M15 8l2 8M9 8h6M9 16h6M12 8v8" />
    </svg>
  )
}

function ScanIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 7 4 4 7 4" />
      <polyline points="20 7 20 4 17 4" />
      <polyline points="4 17 4 20 7 20" />
      <polyline points="20 17 20 20 17 20" />
      <line x1="4" y1="12" x2="20" y2="12" />
    </svg>
  )
}

function CubeIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  )
}

function CameraIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  )
}

function SparkleIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 7.2H22l-6.2 4.5 2.4 7.3L12 17l-6.2 4 2.4-7.3L2 9.2h7.6z" />
    </svg>
  )
}

function UserGroupIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  )
}

function MessageIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  )
}

function FileTextIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  )
}

function BellIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  )
}

function CreditCardIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  )
}

function ToothIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 4c-3 0-6 2-6 6 0 2 1 4 1 7 0 4 2 8 4 8s2-3 2-5 1-3 5-3 5 1 5 3 0 5 2 5 4-4 4-8c0-3 1-5 1-7 0-4-3-6-6-6-2 0-4 1-6 1S12 4 10 4z" />
    </svg>
  )
}

// ── Logo ─────────────────────────────────────────────────────────────────────

function LumaLogo({ dark = false }: { dark?: boolean }) {
  const textColor = dark ? '#F7FBFE' : '#17324D'
  const accentColor = '#2979B8'
  const aquaColor = '#54C9D5'
  return (
    <div className="flex items-center gap-2.5">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        {/* Tooth silhouette */}
        <path
          d="M12 7c-2.5 0-5 1.8-5 5.2 0 1.8.8 3.4.8 5.8 0 3.5 1.5 6.8 3 6.8s1.8-2.5 1.8-4.2c0-1.8.9-2.5 4.4-2.5s4.4.7 4.4 2.5S20.2 24.8 21.2 24.8c1.5 0 3-3.3 3-6.8 0-2.4.8-4 .8-5.8 0-3.4-2.5-5.2-5-5.2-1.8 0-3.4.8-5 .8S13.8 7 12 7z"
          fill={accentColor}
          fillOpacity="0.12"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Smile arc */}
        <path
          d="M13 17c1 2 2.5 3 5 3s4-1 5-3"
          stroke={aquaColor}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Sparkle dot */}
        <circle cx="27" cy="8" r="2" fill={aquaColor} />
        <circle cx="27" cy="8" r="1" fill="#fff" />
      </svg>
      <div className="leading-none">
        <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '17px', color: textColor, letterSpacing: '-0.3px' }}>
          LUMA
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '9px', color: dark ? 'rgba(247,251,254,0.6)' : '#2979B8', letterSpacing: '2.5px', marginTop: '1px' }}>
          DENTAL STUDIO
        </div>
      </div>
    </div>
  )
}

// ── Navigation ────────────────────────────────────────────────────────────────

function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = ['Treatments', 'Cosmetic', 'Emergency', 'Smart Care', 'About', 'Contact']

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md nav-shadow' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <LumaLogo />

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#2979B8')}
                onMouseLeave={e => (e.currentTarget.style.color = '#334A5E')}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+27110001234"
              className="flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg transition-colors"
              style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#2979B8')}
              onMouseLeave={e => (e.currentTarget.style.color = '#334A5E')}
            >
              <PhoneIcon className="w-3.5 h-3.5" />
              011 000 1234
            </a>
            <a
              href="#portal"
              className="text-sm font-medium px-3 py-2 rounded-lg transition-colors"
              style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}
            >
              Patient Login
            </a>
            <a
              href="#book"
              className="text-sm font-semibold px-5 py-2.5 rounded-xl text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-px"
              style={{ background: '#2979B8', fontFamily: 'Manrope, sans-serif' }}
            >
              Book an Appointment
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <div className="w-5 space-y-1.5">
              <span className={`block h-0.5 bg-brand-navy transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ background: '#17324D' }} />
              <span className={`block h-0.5 transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} style={{ background: '#17324D' }} />
              <span className={`block h-0.5 bg-brand-navy transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: '#17324D' }} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden py-4 border-t" style={{ borderColor: '#DCEFFC' }}>
            <div className="flex flex-col gap-1">
              {navLinks.map(link => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  className="px-4 py-3 text-sm font-medium rounded-lg"
                  style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link}
                </a>
              ))}
              <div className="pt-3 flex flex-col gap-2 px-4">
                <a
                  href="tel:+27110001234"
                  className="flex items-center gap-2 text-sm font-medium"
                  style={{ color: '#2979B8' }}
                >
                  <PhoneIcon className="w-4 h-4" />
                  011 000 1234 — Emergency Line
                </a>
                <a
                  href="#book"
                  className="text-center text-sm font-semibold px-5 py-3 rounded-xl text-white"
                  style={{ background: '#2979B8' }}
                  onClick={() => setMobileOpen(false)}
                >
                  Book an Appointment
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden gradient-hero">
      {/* Subtle geometric background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full opacity-40" style={{ background: 'radial-gradient(circle, #DCEFFC 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-30" style={{ background: 'radial-gradient(circle, #54C9D5 0%, transparent 70%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
              style={{ background: '#DCEFFC', color: '#2979B8', fontFamily: 'Inter, sans-serif', letterSpacing: '0.5px' }}
            >
              <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: '#54C9D5' }} />
              NOW ACCEPTING NEW PATIENTS
            </div>

            <h1
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
              style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D', letterSpacing: '-0.5px' }}
            >
              Modern dentistry designed around{' '}
              <span className="text-gradient">your comfort.</span>
            </h1>

            <p className="text-lg leading-relaxed mb-8" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif', maxWidth: '520px' }}>
              Personalised dental care, advanced technology and convenient digital services — all from a professional team you can trust.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href="#book"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-px"
                style={{ background: '#2979B8', fontFamily: 'Manrope, sans-serif', fontSize: '15px' }}
              >
                <CalendarIcon className="w-4 h-4" />
                Book an Appointment
              </a>
              <a
                href="https://wa.me/27110001234"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all duration-200 hover:-translate-y-px"
                style={{ background: '#25D366', color: '#fff', fontFamily: 'Manrope, sans-serif', fontSize: '15px' }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-2 gap-3">
              {[
                'Experienced dental professionals',
                'Modern diagnostic technology',
                'Transparent treatment plans',
                'Secure patient information',
              ].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#DCEFFC' }}>
                    <CheckIcon className="w-3 h-3" style={{ color: '#2979B8' }} />
                  </div>
                  <span className="text-sm" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image + floating card */}
          <div className="relative">
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ background: '#DCEFFC', aspectRatio: '4/4.5' }}
            >
              <img
                src="https://images.unsplash.com/photo-1629909615952-c8da4e9b4583?w=700&h=800&fit=crop&auto=format"
                alt="Dentist consulting with a patient in a bright, modern treatment room"
                className="w-full h-full object-cover"
                onError={e => {
                  const img = e.currentTarget
                  img.src = 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=700&h=800&fit=crop&auto=format'
                }}
              />
              {/* Overlay tint */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(23,50,77,0.15) 100%)' }} />
            </div>

            {/* Floating appointment card */}
            <div
              className="absolute -left-6 lg:-left-10 bottom-16 card-shadow-md rounded-2xl p-4 float-card"
              style={{ background: '#fff', maxWidth: '220px', border: '1px solid rgba(41,121,184,0.1)' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#DCEFFC' }}>
                  <CheckIcon className="w-3.5 h-3.5" style={{ color: '#2979B8' }} />
                </div>
                <span className="text-xs font-semibold" style={{ color: '#159A8C', fontFamily: 'Manrope, sans-serif' }}>Appointment confirmed</span>
              </div>
              <div className="text-xs font-bold mb-0.5" style={{ color: '#17324D', fontFamily: 'Manrope, sans-serif' }}>Tuesday, 10:30</div>
              <div className="text-xs mb-1" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>General dental examination</div>
              <div className="flex items-center gap-1.5 mb-3">
                <div className="w-5 h-5 rounded-full overflow-hidden" style={{ background: '#DCEFFC' }}>
                  <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=40&h=40&fit=crop&auto=format" alt="Dr Maya Naidoo" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs font-medium" style={{ color: '#2979B8', fontFamily: 'Inter, sans-serif' }}>Dr Maya Naidoo</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <button className="w-full text-xs font-medium py-1.5 rounded-lg transition-colors" style={{ background: '#2979B8', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
                  Add to calendar
                </button>
                <button className="w-full text-xs font-medium py-1.5 rounded-lg border transition-colors" style={{ color: '#2979B8', borderColor: '#DCEFFC', fontFamily: 'Inter, sans-serif' }}>
                  Reschedule
                </button>
              </div>
            </div>

            {/* Rating badge */}
            <div
              className="absolute -right-4 top-12 card-shadow rounded-xl px-3 py-2 flex items-center gap-2"
              style={{ background: '#fff', border: '1px solid rgba(41,121,184,0.1)' }}
            >
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map(i => (
                  <StarIcon key={i} className="w-3 h-3 text-amber-400" />
                ))}
              </div>
              <div>
                <div className="text-xs font-bold" style={{ color: '#17324D', fontFamily: 'Manrope, sans-serif' }}>4.9 / 5</div>
                <div className="text-xs" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>237 reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Booking Panel ─────────────────────────────────────────────────────────────

function BookingPanel() {
  const [form, setForm] = useState({
    treatment: '',
    dentist: '',
    date: '',
    time: '',
    patient: '',
  })

  return (
    <section id="book-quick" className="py-10 gradient-booking">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: 'rgba(247,251,254,0.7)', fontFamily: 'Inter, sans-serif' }}>
              Treatment
            </label>
            <select
              value={form.treatment}
              onChange={e => setForm(f => ({ ...f, treatment: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none border-0 focus:ring-2 focus:ring-white/30"
              style={{ background: 'rgba(255,255,255,0.12)', color: form.treatment ? '#fff' : 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}
            >
              <option value="">Select treatment</option>
              <option value="checkup">General check-up</option>
              <option value="hygiene">Dental hygiene</option>
              <option value="whitening">Teeth whitening</option>
              <option value="implants">Dental implants</option>
              <option value="emergency">Emergency care</option>
              <option value="aligners">Clear aligners</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: 'rgba(247,251,254,0.7)', fontFamily: 'Inter, sans-serif' }}>
              Dentist
            </label>
            <select
              value={form.dentist}
              onChange={e => setForm(f => ({ ...f, dentist: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none border-0"
              style={{ background: 'rgba(255,255,255,0.12)', color: form.dentist ? '#fff' : 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}
            >
              <option value="">No preference</option>
              <option value="maya">Dr Maya Naidoo</option>
              <option value="james">Dr James Okafor</option>
              <option value="priya">Dr Priya Sharma</option>
            </select>
          </div>

          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: 'rgba(247,251,254,0.7)', fontFamily: 'Inter, sans-serif' }}>
              Preferred Date
            </label>
            <input
              type="date"
              value={form.date}
              onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none border-0"
              style={{ background: 'rgba(255,255,255,0.12)', color: form.date ? '#fff' : 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', colorScheme: 'dark' }}
            />
          </div>

          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: 'rgba(247,251,254,0.7)', fontFamily: 'Inter, sans-serif' }}>
              Time
            </label>
            <select
              value={form.time}
              onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none border-0"
              style={{ background: 'rgba(255,255,255,0.12)', color: form.time ? '#fff' : 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}
            >
              <option value="">Any time</option>
              <option value="morning">Morning (8:00 – 12:00)</option>
              <option value="afternoon">Afternoon (12:00 – 17:00)</option>
            </select>
          </div>

          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: 'rgba(247,251,254,0.7)', fontFamily: 'Inter, sans-serif' }}>
              Patient Type
            </label>
            <select
              value={form.patient}
              onChange={e => setForm(f => ({ ...f, patient: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none border-0"
              style={{ background: 'rgba(255,255,255,0.12)', color: form.patient ? '#fff' : 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}
            >
              <option value="">Select</option>
              <option value="new">New patient</option>
              <option value="existing">Existing patient</option>
            </select>
          </div>

          <button
            className="px-8 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-px hover:shadow-lg whitespace-nowrap"
            style={{ background: '#fff', color: '#2979B8', fontFamily: 'Manrope, sans-serif' }}
          >
            Find an Appointment →
          </button>
        </div>
      </div>
    </section>
  )
}

// ── Treatments ────────────────────────────────────────────────────────────────

const TREATMENTS = [
  {
    icon: <ToothIcon className="w-6 h-6" />,
    title: 'General Check-ups',
    desc: 'Comprehensive oral health assessment to catch issues early and keep your smile in excellent condition.',
    duration: '45 min',
  },
  {
    icon: <SparkleIcon className="w-6 h-6" />,
    title: 'Dental Hygiene & Cleaning',
    desc: 'Professional scaling, polishing and personalised guidance to remove plaque and prevent gum disease.',
    duration: '60 min',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5c1 2 6 2 7 0" />
        <path d="M9 9h.01M15 9h.01" />
      </svg>
    ),
    title: 'Teeth Whitening',
    desc: 'Safe, clinician-supervised whitening treatments that deliver consistent, natural-looking results.',
    duration: '90 min',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L8 8H3l4 5-2 7 7-4 7 4-2-7 4-5h-5z" />
      </svg>
    ),
    title: 'Cosmetic Bonding',
    desc: 'Tooth-coloured resin to correct chips, gaps and discolouration — results in a single appointment.',
    duration: '60–90 min',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="6" r="3" />
        <path d="M12 9v6M9 18h6a2 2 0 002-2v-1H7v1a2 2 0 002 2z" />
        <line x1="12" y1="15" x2="12" y2="18" />
      </svg>
    ),
    title: 'Dental Implants',
    desc: 'Permanent, natural-looking tooth replacements that restore full function and confidence.',
    duration: 'Multi-stage',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9V5a2 2 0 012-2h12a2 2 0 012 2v4" />
        <path d="M2 9h20v10a2 2 0 01-2 2H4a2 2 0 01-2-2V9z" />
        <path d="M12 9v12" />
      </svg>
    ),
    title: 'Crowns & Bridges',
    desc: 'Durable, custom-fitted restorations to protect damaged teeth and bridge gaps with precision.',
    duration: '2 visits',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c0 0-5 4-5 9a5 5 0 0010 0c0-5-5-9-5-9z" />
        <line x1="12" y1="15" x2="12" y2="22" />
      </svg>
    ),
    title: 'Root Canal Treatment',
    desc: 'Gentle, effective treatment to relieve pain and save a tooth that is severely infected or damaged.',
    duration: '60–90 min',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h3l3 12 4-8 3 5 2-9h3" />
      </svg>
    ),
    title: 'Clear Aligners',
    desc: 'Discreet, comfortable orthodontic treatment using a series of custom clear trays.',
    duration: '6–18 months',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M19 8l2 2 4-4" />
      </svg>
    ),
    title: "Children's Dentistry",
    desc: 'Gentle, nurturing care designed to build positive dental habits and lifelong confidence.',
    duration: '30–45 min',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: 'Emergency Dentistry',
    desc: 'Same-day emergency appointments for acute pain, trauma, lost fillings and urgent dental concerns.',
    duration: 'Same day',
  },
]

function Treatments() {
  return (
    <section id="treatments" className="py-20 lg:py-28" style={{ background: '#F7FBFE' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5" style={{ background: '#DCEFFC', color: '#2979B8', letterSpacing: '0.5px' }}>
            OUR SERVICES
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D', letterSpacing: '-0.3px' }}>
            Comprehensive care for every smile
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
            From routine check-ups to complex restorations — our qualified team delivers expert care at every stage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {TREATMENTS.map((t, i) => (
            <TreatmentCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TreatmentCard({ icon, title, desc, duration }: { icon: React.ReactNode; title: string; desc: string; duration: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col"
      style={{
        background: hovered ? '#fff' : '#fff',
        borderColor: hovered ? '#2979B8' : 'rgba(41,121,184,0.12)',
        boxShadow: hovered ? '0 8px 32px -8px rgba(41,121,184,0.2)' : '0 2px 8px -2px rgba(23,50,77,0.06)',
        transform: hovered ? 'translateY(-4px)' : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300"
        style={{ background: hovered ? '#2979B8' : '#DCEFFC', color: hovered ? '#fff' : '#2979B8' }}
      >
        {icon}
      </div>
      <h3 className="font-bold text-sm mb-2" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D' }}>{title}</h3>
      <p className="text-xs leading-relaxed flex-1" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>{desc}</p>
      <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: '1px solid rgba(41,121,184,0.1)' }}>
        <span className="text-xs font-medium" style={{ color: '#54C9D5', fontFamily: 'Inter, sans-serif' }}>⏱ {duration}</span>
        <button className="text-xs font-semibold flex items-center gap-0.5 transition-colors" style={{ color: hovered ? '#2979B8' : '#334A5E', fontFamily: 'Inter, sans-serif' }}>
          View <ChevronRightIcon className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}

// ── Smart Care ────────────────────────────────────────────────────────────────

const SMART_FEATURES = [
  { icon: <WhatsAppIcon className="w-5 h-5" />, title: 'WhatsApp Booking', desc: 'Request, confirm or reschedule appointments directly through WhatsApp — no app needed.' },
  { icon: <BellIcon className="w-5 h-5" />, title: 'Automated Reminders', desc: 'Helpful WhatsApp and SMS reminders reduce missed appointments and keep you on track.' },
  { icon: <FileTextIcon className="w-5 h-5" />, title: 'Digital Patient Forms', desc: 'Complete medical history and consent forms securely before you arrive — saving time in the chair.' },
  { icon: <SparkleIcon className="w-5 h-5" />, title: 'Smart Treatment Plans', desc: 'View your recommended treatments, estimated costs and appointment stages in one clear interface.' },
  { icon: <CheckIcon className="w-5 h-5" />, title: 'Online Quote Approval', desc: 'Securely review and approve treatment estimates from your phone at your own pace.' },
  { icon: <BellIcon className="w-5 h-5" />, title: 'Recall Automation', desc: 'Personalised reminders when check-ups, cleanings or follow-up treatments are due.' },
  { icon: <MessageIcon className="w-5 h-5" />, title: 'Emergency Triage', desc: 'Describe your symptoms and determine the appropriate urgency level before calling.' },
  { icon: <FileTextIcon className="w-5 h-5" />, title: 'Post-treatment Care', desc: 'Receive dentist-approved aftercare instructions automatically following your procedure.' },
  { icon: <UserGroupIcon className="w-5 h-5" />, title: 'Family Management', desc: 'Manage appointments for all family members from a single, convenient account.' },
  { icon: <CreditCardIcon className="w-5 h-5" />, title: 'Easy Online Payment', desc: 'Pay deposits or approved invoices securely online — no queues at reception.' },
  { icon: <ScanIcon className="w-5 h-5" />, title: 'Digital Smile Preview', desc: 'A guided visual preview for suitable cosmetic treatments before you commit.' },
  { icon: <ShieldIcon className="w-5 h-5" />, title: 'Secure Patient Portal', desc: 'Access appointments, invoices, treatment plans and documents anytime, anywhere.' },
]

function SmartCare() {
  return (
    <section id="smart-care" className="py-20 lg:py-28 gradient-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6" style={{ background: 'rgba(84,201,213,0.15)', color: '#54C9D5', letterSpacing: '0.5px' }}>
              SMART PATIENT CARE
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Manrope, sans-serif', color: '#F7FBFE', letterSpacing: '-0.3px' }}>
              Dental care that works around your life.
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: 'rgba(247,251,254,0.75)', fontFamily: 'Inter, sans-serif' }}>
              Our suite of digital tools makes every stage of your care simpler — from booking to recovery — without replacing the expertise of your dental team.
            </p>
            <div
              className="p-4 rounded-xl text-sm leading-relaxed"
              style={{ background: 'rgba(84,201,213,0.1)', borderLeft: '3px solid #54C9D5', color: 'rgba(247,251,254,0.7)', fontFamily: 'Inter, sans-serif' }}
            >
              <strong style={{ color: '#54C9D5' }}>Important: </strong>
              Our digital tools support qualified dental professionals and are designed to improve your experience. They do not replace professional diagnosis or clinical assessment.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SMART_FEATURES.map((f, i) => (
              <div
                key={i}
                className="p-4 rounded-xl flex gap-3 transition-all duration-200 hover:bg-white/10 cursor-default"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(84,201,213,0.15)', color: '#54C9D5' }}>
                  {f.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold mb-1" style={{ color: '#F7FBFE', fontFamily: 'Manrope, sans-serif' }}>{f.title}</div>
                  <div className="text-xs leading-relaxed" style={{ color: 'rgba(247,251,254,0.6)', fontFamily: 'Inter, sans-serif' }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── WhatsApp Demo ─────────────────────────────────────────────────────────────

function WhatsAppDemo() {
  const messages = [
    { from: 'patient', text: 'Hi, I have tooth pain and would like the earliest available appointment.' },
    { from: 'bot', text: "I'm sorry you're uncomfortable. I can help you request an appointment. Is the pain mild, moderate or severe?" },
    { from: 'patient', text: 'Moderate.' },
    { from: 'bot', text: 'The earliest available emergency assessment is today at 15:30. Would you like me to reserve it?' },
  ]

  return (
    <section className="py-20 lg:py-28" style={{ background: '#F7FBFE' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6" style={{ background: 'rgba(37,211,102,0.1)', color: '#25D366', letterSpacing: '0.5px' }}>
              <WhatsAppIcon className="w-3 h-3" />
              WHATSAPP BOOKING
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D', letterSpacing: '-0.3px' }}>
              Book an appointment in minutes — right from WhatsApp.
            </h2>
            <p className="text-lg leading-relaxed mb-6" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
              Our automated booking assistant can help you find and reserve an appointment without waiting on hold. Available 24/7, even when the practice is closed.
            </p>
            <div
              className="p-4 rounded-xl text-sm mb-8"
              style={{ background: 'rgba(255,200,0,0.08)', border: '1px solid rgba(255,200,0,0.2)', color: '#7A5800', fontFamily: 'Inter, sans-serif' }}
            >
              <strong>Emergency warning: </strong> If you are experiencing severe facial swelling, difficulty breathing, facial trauma, or uncontrolled bleeding, please call emergency services immediately or go to your nearest hospital.
            </div>
            <a
              href="https://wa.me/27110001234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-px"
              style={{ background: '#25D366', fontFamily: 'Manrope, sans-serif', fontSize: '15px' }}
            >
              <WhatsAppIcon className="w-5 h-5" />
              Open WhatsApp
            </a>
          </div>

          {/* Phone mockup */}
          <div className="flex justify-center">
            <div
              className="relative w-[300px] rounded-[40px] overflow-hidden card-shadow-md"
              style={{ background: '#111', border: '10px solid #1a1a1a', padding: '0' }}
            >
              {/* Status bar */}
              <div className="flex items-center justify-between px-4 pt-3 pb-2" style={{ background: '#075E54' }}>
                <span className="text-xs text-white/80">9:41</span>
                <div className="flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-white/60" />
                  <div className="w-1 h-1 rounded-full bg-white/60" />
                  <div className="w-1 h-1 rounded-full bg-white/60" />
                </div>
              </div>

              {/* WhatsApp header */}
              <div className="flex items-center gap-3 px-4 py-3" style={{ background: '#075E54' }}>
                <div className="w-9 h-9 rounded-full overflow-hidden" style={{ background: '#25D366' }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <WhatsAppIcon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Luma Dental Studio</div>
                  <div className="text-xs text-white/60">Automated Booking Assistant</div>
                </div>
              </div>

              {/* Messages */}
              <div className="p-3 space-y-3" style={{ background: '#ECE5DD', minHeight: '320px' }}>
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.from === 'patient' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`px-3 py-2 max-w-[80%] text-xs leading-relaxed ${m.from === 'patient' ? 'whatsapp-bubble-out' : 'whatsapp-bubble-in'}`}
                      style={{ color: '#111' }}
                    >
                      {m.text}
                      <div className="text-right mt-1" style={{ color: '#999', fontSize: '9px' }}>
                        {i % 2 === 0 ? '15:04' : '15:05'} {m.from === 'patient' && '✓✓'}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Quick reply buttons */}
                <div className="flex flex-col gap-2 pt-1">
                  {['Reserve appointment', 'View another time', 'Call the practice'].map(btn => (
                    <button
                      key={btn}
                      className="w-full text-xs py-2 px-3 rounded-xl font-medium text-center transition-opacity hover:opacity-80"
                      style={{ background: '#fff', color: '#075E54', border: '1px solid rgba(7,94,84,0.2)', fontFamily: 'Inter, sans-serif' }}
                    >
                      {btn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input bar */}
              <div className="flex items-center gap-2 px-3 py-2" style={{ background: '#F0F0F0' }}>
                <div className="flex-1 rounded-full px-3 py-2 text-xs" style={{ background: '#fff', color: '#999' }}>
                  Type a message...
                </div>
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#25D366' }}>
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Patient Journey ───────────────────────────────────────────────────────────

const JOURNEY_STEPS = [
  { num: '01', title: 'Book Online or WhatsApp', desc: 'Choose a time that suits you via our website, patient portal, or WhatsApp — any time of day.' },
  { num: '02', title: 'Complete Your Digital Form', desc: 'Fill in your medical history and consent forms securely before your appointment — no paperwork on arrival.' },
  { num: '03', title: 'Meet Your Dental Professional', desc: 'Your dedicated dentist or hygienist reviews your information and conducts a thorough examination.' },
  { num: '04', title: 'Review Your Treatment Plan', desc: 'Receive a clear, itemised plan with treatment options, timelines, and costs — all in your own time.' },
  { num: '05', title: 'Convenient Follow-up Care', desc: 'Aftercare instructions, recall reminders and easy rebooking delivered automatically so nothing is missed.' },
]

function PatientJourney() {
  return (
    <section className="py-20 lg:py-28" style={{ background: '#17324D' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5" style={{ background: 'rgba(84,201,213,0.15)', color: '#54C9D5', letterSpacing: '0.5px' }}>
            YOUR EXPERIENCE
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', color: '#F7FBFE', letterSpacing: '-0.3px' }}>
            Simple from start to finish.
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(247,251,254,0.7)', fontFamily: 'Inter, sans-serif' }}>
            We have designed every touchpoint to feel clear, calm, and effortless.
          </p>
        </div>

        {/* Desktop: horizontal */}
        <div className="hidden lg:flex items-start gap-0">
          {JOURNEY_STEPS.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center text-center relative">
              {/* Connector line */}
              {i < JOURNEY_STEPS.length - 1 && (
                <div className="absolute top-6 left-1/2 w-full h-px" style={{ background: 'rgba(84,201,213,0.25)' }} />
              )}
              <div
                className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center mb-5 text-sm font-bold"
                style={{ background: '#2979B8', color: '#fff', fontFamily: 'Manrope, sans-serif', border: '3px solid #17324D', boxShadow: '0 0 0 1px #2979B8' }}
              >
                {step.num}
              </div>
              <div className="px-4">
                <div className="text-sm font-bold mb-2" style={{ color: '#F7FBFE', fontFamily: 'Manrope, sans-serif' }}>{step.title}</div>
                <div className="text-xs leading-relaxed" style={{ color: 'rgba(247,251,254,0.6)', fontFamily: 'Inter, sans-serif' }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: stacked */}
        <div className="lg:hidden flex flex-col gap-6">
          {JOURNEY_STEPS.map((step, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                style={{ background: '#2979B8', color: '#fff', fontFamily: 'Manrope, sans-serif' }}
              >
                {step.num}
              </div>
              <div className="pt-1">
                <div className="text-sm font-bold mb-1" style={{ color: '#F7FBFE', fontFamily: 'Manrope, sans-serif' }}>{step.title}</div>
                <div className="text-sm leading-relaxed" style={{ color: 'rgba(247,251,254,0.6)', fontFamily: 'Inter, sans-serif' }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Team ──────────────────────────────────────────────────────────────────────

const TEAM = [
  {
    name: 'Dr Maya Naidoo',
    title: 'Principal Dentist',
    quals: 'BDS (Wits), MFDS RCS (Eng)',
    reg: 'HPCSA Reg: 0012345',
    focus: 'Cosmetic & Restorative Dentistry',
    languages: 'English, Zulu, Hindi',
    bio: "With over 14 years in practice, Dr Naidoo combines clinical precision with a warm, reassuring approach. She is passionate about helping patients feel confident in their smiles.",
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&auto=format',
  },
  {
    name: 'Dr James Okafor',
    title: 'Implantologist & Surgeon',
    quals: 'BDS (UCT), MSc Implantology (QMUL)',
    reg: 'HPCSA Reg: 0023456',
    focus: 'Implants, Oral Surgery & Bone Grafting',
    languages: 'English, Igbo',
    bio: "Dr Okafor specialises in dental implants and complex oral surgery. His meticulous technique and calm manner put even anxious patients at ease throughout their treatment.",
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&auto=format',
  },
  {
    name: 'Dr Priya Sharma',
    title: 'Orthodontist',
    quals: 'BDS (Pret), MOrth RCS (Edin)',
    reg: 'HPCSA Reg: 0034567',
    focus: 'Clear Aligners & Fixed Orthodontics',
    languages: 'English, Afrikaans, Hindi',
    bio: "Dr Sharma believes every patient deserves a smile they are proud of. She combines the latest aligner technology with a thorough, personalised treatment approach.",
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop&auto=format',
  },
  {
    name: 'Thandeka Dlamini',
    title: 'Dental Hygienist',
    quals: 'NDip Dental Therapy (DUT)',
    reg: 'HPCSA Reg: 0045678',
    focus: 'Periodontal Health & Prevention',
    languages: 'English, Zulu, Xhosa',
    bio: "Thandeka is dedicated to helping patients maintain excellent gum health. Her thorough yet gentle approach makes hygiene visits informative and comfortable.",
    img: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=500&fit=crop&auto=format',
  },
]

function Team() {
  return (
    <section id="about" className="py-20 lg:py-28" style={{ background: '#F7FBFE' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5" style={{ background: '#DCEFFC', color: '#2979B8', letterSpacing: '0.5px' }}>
            OUR TEAM
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D', letterSpacing: '-0.3px' }}>
            Meet the professionals behind your care.
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
            Our experienced, registered team is dedicated to exceptional care and ongoing professional development.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, i) => (
            <TeamCard key={i} {...member} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamCard({ name, title, quals, reg, focus, languages, bio, img }: typeof TEAM[0]) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      className="rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
      style={{ border: '1px solid rgba(41,121,184,0.12)', background: '#fff', boxShadow: '0 2px 12px -4px rgba(23,50,77,0.08)' }}
      onClick={() => setFlipped(v => !v)}
    >
      {!flipped ? (
        <>
          <div className="relative overflow-hidden" style={{ height: '220px', background: '#DCEFFC' }}>
            <img src={img} alt={name} className="w-full h-full object-cover object-top" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(23,50,77,0.4) 0%, transparent 60%)' }} />
          </div>
          <div className="p-5">
            <div className="text-sm font-bold mb-0.5" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D' }}>{name}</div>
            <div className="text-xs font-medium mb-2" style={{ color: '#2979B8', fontFamily: 'Inter, sans-serif' }}>{title}</div>
            <div className="text-xs mb-3" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>{quals}</div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: '#54C9D5', fontFamily: 'Inter, sans-serif' }}>
              <span>🌐</span> {languages}
            </div>
            <button className="mt-4 w-full text-xs font-semibold py-2 rounded-lg transition-colors" style={{ background: '#DCEFFC', color: '#2979B8', fontFamily: 'Manrope, sans-serif' }}>
              View Profile →
            </button>
          </div>
        </>
      ) : (
        <div className="p-5 h-full flex flex-col">
          <div className="text-sm font-bold mb-1" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D' }}>{name}</div>
          <div className="text-xs font-medium mb-3" style={{ color: '#2979B8', fontFamily: 'Inter, sans-serif' }}>{title}</div>
          <div className="space-y-2 text-xs flex-1" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
            <div><strong style={{ color: '#17324D' }}>Qualifications:</strong> {quals}</div>
            <div><strong style={{ color: '#17324D' }}>Registration:</strong> {reg}</div>
            <div><strong style={{ color: '#17324D' }}>Focus areas:</strong> {focus}</div>
            <div><strong style={{ color: '#17324D' }}>Languages:</strong> {languages}</div>
            <p className="leading-relaxed pt-1">{bio}</p>
          </div>
          <button className="mt-4 w-full text-xs font-semibold py-2 rounded-lg" style={{ background: '#DCEFFC', color: '#2979B8', fontFamily: 'Manrope, sans-serif' }}>
            ← Back
          </button>
        </div>
      )}
    </div>
  )
}

// ── Technology ────────────────────────────────────────────────────────────────

const TECH_ITEMS = [
  {
    icon: <XRayIcon className="w-7 h-7" />,
    title: 'Digital X-rays',
    benefit: 'Up to 80% less radiation than traditional X-rays. Clearer images displayed instantly for immediate discussion.',
  },
  {
    icon: <ScanIcon className="w-7 h-7" />,
    title: 'Intraoral Scanning',
    benefit: 'Precise digital impressions with no uncomfortable putty. A faster, more comfortable experience for you.',
  },
  {
    icon: <CubeIcon className="w-7 h-7" />,
    title: '3D Treatment Planning',
    benefit: 'Virtual treatment simulations so you can understand exactly what to expect before any procedure begins.',
  },
  {
    icon: <CameraIcon className="w-7 h-7" />,
    title: 'Intraoral Cameras',
    benefit: 'High-resolution images of your teeth and gums displayed in real time — see what your dentist sees.',
  },
  {
    icon: <ShieldIcon className="w-7 h-7" />,
    title: 'Infection Control',
    benefit: 'Hospital-grade sterilisation protocols and single-use materials for your complete safety and peace of mind.',
  },
  {
    icon: <ScanIcon className="w-7 h-7" />,
    title: 'Digital Impressions',
    benefit: 'Accurate digital models replace traditional moulds, improving the fit of restorations and aligners.',
  },
]

function Technology() {
  return (
    <section className="py-20 lg:py-28" style={{ background: '#F7FBFE' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6" style={{ background: '#DCEFFC', color: '#2979B8', letterSpacing: '0.5px' }}>
              DENTAL TECHNOLOGY
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D', letterSpacing: '-0.3px' }}>
              State-of-the-art tools. Real patient benefits.
            </h2>
            <p className="text-lg leading-relaxed mb-10" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
              We invest in modern technology not for the sake of it, but because it makes your treatment more comfortable, more accurate, and easier to understand.
            </p>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ height: '280px', background: '#DCEFFC' }}
            >
              <img
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=700&h=400&fit=crop&auto=format"
                alt="Modern dental technology equipment in a clean clinical environment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TECH_ITEMS.map((item, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl transition-all duration-200 hover:-translate-y-1"
                style={{ background: '#fff', border: '1px solid rgba(41,121,184,0.12)', boxShadow: '0 2px 8px -2px rgba(23,50,77,0.06)' }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: '#DCEFFC', color: '#2979B8' }}>
                  {item.icon}
                </div>
                <div className="text-sm font-bold mb-2" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D' }}>{item.title}</div>
                <div className="text-xs leading-relaxed" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>{item.benefit}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Before/After ──────────────────────────────────────────────────────────────

const CASES = [
  {
    category: 'Whitening',
    treatment: 'Professional teeth whitening — 2 sessions',
    before: 'https://images.unsplash.com/photo-1629909615184-6a0858a79c61?w=400&h=300&fit=crop&auto=format',
    after: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop&auto=format',
  },
  {
    category: 'Veneers',
    treatment: 'Porcelain veneers — upper 6 teeth',
    before: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=300&fit=crop&auto=format',
    after: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop&auto=format',
  },
  {
    category: 'Aligners',
    treatment: 'Clear aligner treatment — 14 months',
    before: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&h=300&fit=crop&auto=format',
    after: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=300&fit=crop&auto=format',
  },
]

function BeforeAfterSlider({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50)
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const p = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100))
    setPos(p)
  }

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-xl select-none before-after-slider"
      style={{ height: '220px' }}
      onMouseMove={e => handleMove(e.clientX)}
      onTouchMove={e => handleMove(e.touches[0].clientX)}
    >
      <img src={after} alt="After treatment" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt="Before treatment" className="absolute inset-0 w-full h-full object-cover" />
      </div>
      {/* Divider */}
      <div className="absolute top-0 bottom-0" style={{ left: `${pos}%`, transform: 'translateX(-50%)', width: '2px', background: '#fff' }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="#2979B8" strokeWidth="2"><path d="M8 7l-4 5 4 5M16 7l4 5-4 5" /></svg>
        </div>
      </div>
      <div className="absolute top-3 left-3 px-2 py-1 rounded text-xs font-semibold" style={{ background: 'rgba(23,50,77,0.7)', color: '#fff', fontFamily: 'Inter, sans-serif' }}>Before</div>
      <div className="absolute top-3 right-3 px-2 py-1 rounded text-xs font-semibold" style={{ background: 'rgba(41,121,184,0.8)', color: '#fff', fontFamily: 'Inter, sans-serif' }}>After</div>
    </div>
  )
}

function BeforeAfter() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filters = ['All', 'Whitening', 'Veneers', 'Aligners']
  const filtered = activeFilter === 'All' ? CASES : CASES.filter(c => c.category === activeFilter)

  return (
    <section className="py-20 lg:py-28" style={{ background: '#EBF5FD' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5" style={{ background: '#DCEFFC', color: '#2979B8', letterSpacing: '0.5px' }}>
            SMILE GALLERY
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D', letterSpacing: '-0.3px' }}>
            Real results, real patients.
          </h2>
          <p className="text-sm max-w-lg mx-auto" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
            Individual results may vary. All cases shown with patient consent. Drag the slider to compare before and after.
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 justify-center mb-8 flex-wrap">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: activeFilter === f ? '#2979B8' : '#fff',
                color: activeFilter === f ? '#fff' : '#334A5E',
                border: `1px solid ${activeFilter === f ? '#2979B8' : 'rgba(41,121,184,0.2)'}`,
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c, i) => (
            <div key={i} className="rounded-2xl overflow-hidden" style={{ background: '#fff', border: '1px solid rgba(41,121,184,0.12)', boxShadow: '0 2px 12px -4px rgba(23,50,77,0.08)' }}>
              <BeforeAfterSlider before={c.before} after={c.after} />
              <div className="p-4">
                <div className="text-xs font-semibold mb-1" style={{ color: '#2979B8', fontFamily: 'Manrope, sans-serif' }}>{c.category}</div>
                <div className="text-sm" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>{c.treatment}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Testimonials ──────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    name: 'Nomvula K.',
    review: 'Luma Dental Studio completely changed how I feel about going to the dentist. Dr Naidoo was patient, thorough and explained everything clearly. The WhatsApp booking is so convenient.',
    rating: 5,
    treatment: 'Cosmetic Bonding',
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&auto=format',
  },
  {
    name: 'Riaan van der Merwe',
    review: 'After years of dental anxiety, I finally found a practice where I felt genuinely looked after. Dr Okafor performed my implant and the whole process was explained at every stage. Exceptional.',
    rating: 5,
    treatment: 'Dental Implant',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format',
  },
  {
    name: 'Amara Singh',
    review: 'The digital forms and smart treatment plan are brilliant. I reviewed everything at home before my appointment and arrived feeling completely prepared. The whole team is warm and professional.',
    rating: 5,
    treatment: 'Clear Aligners',
    img: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=80&h=80&fit=crop&auto=format',
  },
]

function Testimonials() {
  return (
    <section className="py-20 lg:py-28" style={{ background: '#F7FBFE' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5" style={{ background: '#DCEFFC', color: '#2979B8', letterSpacing: '0.5px' }}>
            PATIENT REVIEWS
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D', letterSpacing: '-0.3px' }}>
            What our patients say.
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-14">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl flex flex-col gap-4"
              style={{ background: '#fff', border: '1px solid rgba(41,121,184,0.12)', boxShadow: '0 2px 12px -4px rgba(23,50,77,0.08)' }}
            >
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map(s => (
                  <StarIcon key={s} className="w-4 h-4 text-amber-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed flex-1" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>"{t.review}"</p>
              <div className="flex items-center gap-3 pt-3" style={{ borderTop: '1px solid rgba(41,121,184,0.1)' }}>
                <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" style={{ background: '#DCEFFC' }} />
                <div>
                  <div className="text-sm font-semibold" style={{ color: '#17324D', fontFamily: 'Manrope, sans-serif' }}>{t.name}</div>
                  <div className="text-xs" style={{ color: '#2979B8', fontFamily: 'Inter, sans-serif' }}>{t.treatment}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: <ShieldIcon className="w-5 h-5" />, label: 'HPCSA Registered', sub: 'All practitioners registered with the Health Professions Council of South Africa' },
            { icon: <StarIcon className="w-5 h-5" />, label: '4.9 / 5 on Google', sub: 'Based on 237 verified patient reviews' },
            { icon: <CheckIcon className="w-5 h-5" />, label: 'Medical Aid Friendly', sub: 'Discovery, Momentum, Bonitas and more' },
            { icon: <ShieldIcon className="w-5 h-5" />, label: 'POPIA Compliant', sub: 'Your personal and health data is securely stored and protected' },
          ].map((b, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-4 rounded-xl"
              style={{ background: '#DCEFFC', border: '1px solid rgba(41,121,184,0.15)' }}
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#2979B8', color: '#fff' }}>
                {b.icon}
              </div>
              <div>
                <div className="text-sm font-semibold mb-0.5" style={{ color: '#17324D', fontFamily: 'Manrope, sans-serif' }}>{b.label}</div>
                <div className="text-xs leading-relaxed" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Booking Form ──────────────────────────────────────────────────────────────

function BookingForm() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', patientType: '', concern: '',
    dentist: '', date: '', time: '', payment: '', contact: '', notes: '', consent: false,
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.consent) return
    setStatus('loading')
    setTimeout(() => setStatus('success'), 1800)
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '12px',
    border: '1.5px solid rgba(41,121,184,0.2)',
    background: '#F7FBFE',
    color: '#17324D',
    fontSize: '14px',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: '#334A5E',
    marginBottom: '6px',
    fontFamily: 'Inter, sans-serif',
  }

  if (status === 'success') {
    return (
      <section id="book" className="py-20 lg:py-28" style={{ background: '#EBF5FD' }}>
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: '#159A8C' }}>
            <CheckIcon className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D' }}>Appointment request received!</h2>
          <p className="text-base leading-relaxed" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
            Thank you, {form.name.split(' ')[0]}. A member of our patient care team will confirm your appointment within one business day. You will receive a confirmation via {form.contact || 'email'}.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="book" className="py-20 lg:py-28" style={{ background: '#EBF5FD' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5" style={{ background: '#DCEFFC', color: '#2979B8', letterSpacing: '0.5px' }}>
            BOOK AN APPOINTMENT
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', color: '#17324D', letterSpacing: '-0.3px' }}>
            Request your appointment.
          </h2>
          <p className="text-base" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
            Submitting this form requests an appointment. Your booking is not confirmed until our team responds.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl" style={{ background: '#fff', border: '1px solid rgba(41,121,184,0.12)', boxShadow: '0 4px 24px -8px rgba(23,50,77,0.1)' }}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input required style={inputStyle} placeholder="Nomvula Khumalo" value={form.name} onChange={e => set('name', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Mobile / WhatsApp *</label>
                  <input required style={inputStyle} placeholder="+27 82 000 1234" value={form.phone} onChange={e => set('phone', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input required type="email" style={inputStyle} placeholder="nomvula@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Patient Type *</label>
                  <select required style={inputStyle} value={form.patientType} onChange={e => set('patientType', e.target.value)}>
                    <option value="">Select</option>
                    <option>New patient</option>
                    <option>Existing patient</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label style={labelStyle}>Treatment or Concern *</label>
                  <select required style={inputStyle} value={form.concern} onChange={e => set('concern', e.target.value)}>
                    <option value="">Select a treatment or describe your concern</option>
                    <option>General check-up</option>
                    <option>Dental hygiene & cleaning</option>
                    <option>Teeth whitening</option>
                    <option>Dental implants</option>
                    <option>Clear aligners</option>
                    <option>Emergency — pain or trauma</option>
                    <option>Crowns or bridges</option>
                    <option>Root canal</option>
                    <option>Children's dentistry</option>
                    <option>Other / not sure</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Preferred Dentist</label>
                  <select style={inputStyle} value={form.dentist} onChange={e => set('dentist', e.target.value)}>
                    <option value="">No preference</option>
                    <option>Dr Maya Naidoo</option>
                    <option>Dr James Okafor</option>
                    <option>Dr Priya Sharma</option>
                    <option>Thandeka Dlamini (Hygienist)</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Preferred Date</label>
                  <input type="date" style={inputStyle} value={form.date} onChange={e => set('date', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Preferred Time</label>
                  <select style={inputStyle} value={form.time} onChange={e => set('time', e.target.value)}>
                    <option value="">Any time</option>
                    <option>Morning (8:00 – 12:00)</option>
                    <option>Afternoon (12:00 – 17:00)</option>
                    <option>Late afternoon (16:00 – 18:00)</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Payment Method</label>
                  <select style={inputStyle} value={form.payment} onChange={e => set('payment', e.target.value)}>
                    <option value="">Select</option>
                    <option>Medical aid</option>
                    <option>Private / self-pay</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Preferred Contact Method</label>
                  <select style={inputStyle} value={form.contact} onChange={e => set('contact', e.target.value)}>
                    <option value="">Select</option>
                    <option>WhatsApp</option>
                    <option>Email</option>
                    <option>Phone call</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label style={labelStyle}>Additional Information</label>
                  <textarea
                    style={{ ...inputStyle, height: '90px', resize: 'none' }}
                    placeholder="Any other details you'd like us to know before your appointment..."
                    value={form.notes}
                    onChange={e => set('notes', e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2 flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={form.consent}
                    onChange={e => set('consent', e.target.checked)}
                    className="mt-0.5"
                    style={{ width: '16px', height: '16px', accentColor: '#2979B8' }}
                  />
                  <label htmlFor="consent" className="text-xs leading-relaxed cursor-pointer" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
                    I agree to Luma Dental Studio collecting and processing my personal information in accordance with the{' '}
                    <a href="#" style={{ color: '#2979B8' }}>Privacy Policy</a> and{' '}
                    <a href="#" style={{ color: '#2979B8' }}>POPIA notice</a>. I understand this form requests an appointment which is not confirmed until I receive a response from the practice.
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-6 w-full py-4 rounded-xl font-bold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-60"
                style={{ background: '#2979B8', fontFamily: 'Manrope, sans-serif', fontSize: '15px' }}
              >
                {status === 'loading' ? 'Submitting…' : 'Request My Appointment →'}
              </button>
            </form>
          </div>

          {/* Sidebar info */}
          <div className="flex flex-col gap-5">
            {/* WhatsApp card */}
            <div className="p-5 rounded-2xl" style={{ background: '#fff', border: '1px solid rgba(41,121,184,0.12)' }}>
              <div className="flex items-center gap-2 mb-3">
                <WhatsAppIcon className="w-5 h-5" style={{ color: '#25D366' }} />
                <span className="text-sm font-semibold" style={{ color: '#17324D', fontFamily: 'Manrope, sans-serif' }}>Chat on WhatsApp</span>
              </div>
              <p className="text-xs leading-relaxed mb-4" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
                Need help choosing an appointment? Chat with our patient care team — we typically respond within 2 hours during business hours.
              </p>
              <a
                href="https://wa.me/27110001234"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: '#25D366', fontFamily: 'Manrope, sans-serif' }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                Open WhatsApp
              </a>
            </div>

            {/* Address & hours */}
            <div className="p-5 rounded-2xl" style={{ background: '#fff', border: '1px solid rgba(41,121,184,0.12)' }}>
              <div className="text-sm font-bold mb-4" style={{ color: '#17324D', fontFamily: 'Manrope, sans-serif' }}>Find Us</div>
              <div className="space-y-3 text-xs" style={{ color: '#334A5E', fontFamily: 'Inter, sans-serif' }}>
                <div className="flex gap-2">
                  <MapPinIcon className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#2979B8' }} />
                  <span>14 Sandton Drive, Sandton, Johannesburg, 2196</span>
                </div>
                <div className="flex gap-2">
                  <PhoneIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#2979B8' }} />
                  <span>011 000 1234 (emergency line available after hours)</span>
                </div>
                <div className="flex gap-2">
                  <MailIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#2979B8' }} />
                  <span>hello@lumadental.co.za</span>
                </div>
                <div className="flex gap-2">
                  <ClockIcon className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#2979B8' }} />
                  <div>
                    <div>Mon – Fri: 8:00 – 17:30</div>
                    <div>Saturday: 8:00 – 13:00</div>
                    <div>Sunday: Emergencies only</div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div
                className="mt-4 rounded-xl flex items-center justify-center text-xs"
                style={{ height: '120px', background: '#DCEFFC', color: '#2979B8', fontFamily: 'Inter, sans-serif', border: '1px solid rgba(41,121,184,0.15)' }}
              >
                <div className="text-center">
                  <MapPinIcon className="w-6 h-6 mx-auto mb-1" />
                  <div className="font-medium">View on Google Maps</div>
                </div>
              </div>
            </div>

            {/* Parking */}
            <div className="p-4 rounded-xl text-xs leading-relaxed" style={{ background: '#DCEFFC', color: '#17324D', fontFamily: 'Inter, sans-serif' }}>
              <strong>Parking & Accessibility:</strong> Free parking available in the Sandton Drive basement. Wheelchair-accessible entrance via the ground-floor lift lobby.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{ background: '#17324D' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <LumaLogo dark />
            <p className="mt-5 text-sm leading-relaxed" style={{ color: 'rgba(247,251,254,0.6)', fontFamily: 'Inter, sans-serif', maxWidth: '280px' }}>
              Advanced care. A healthier, more confident smile. Professional dental care powered by modern technology.
            </p>
            {/* Socials */}
            <div className="flex gap-3 mt-5">
              {['F', 'ig', 'in', 'X'].map(s => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold transition-colors hover:bg-white/20"
                  style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(247,251,254,0.7)', fontFamily: 'Inter, sans-serif' }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Treatments */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'rgba(247,251,254,0.4)', fontFamily: 'Manrope, sans-serif', letterSpacing: '1.5px' }}>
              Treatments
            </div>
            <ul className="space-y-2">
              {['General Check-ups', 'Teeth Whitening', 'Dental Implants', 'Clear Aligners', 'Cosmetic Bonding', 'Emergency Care'].map(t => (
                <li key={t}>
                  <a href="#treatments" className="text-sm transition-colors hover:text-white" style={{ color: 'rgba(247,251,254,0.6)', fontFamily: 'Inter, sans-serif' }}>{t}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Info */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'rgba(247,251,254,0.4)', fontFamily: 'Manrope, sans-serif', letterSpacing: '1.5px' }}>
              Patient Info
            </div>
            <ul className="space-y-2">
              {['New Patient Forms', 'Patient Portal', 'Emergency Guidance', 'Medical Aid Info', 'Payment Options', 'Aftercare Instructions'].map(t => (
                <li key={t}>
                  <a href="#" className="text-sm transition-colors hover:text-white" style={{ color: 'rgba(247,251,254,0.6)', fontFamily: 'Inter, sans-serif' }}>{t}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'rgba(247,251,254,0.4)', fontFamily: 'Manrope, sans-serif', letterSpacing: '1.5px' }}>
              Legal
            </div>
            <ul className="space-y-2">
              {['Privacy Policy', 'POPIA Notice', 'Medical Disclaimer', 'Terms of Use', 'Cookie Policy'].map(t => (
                <li key={t}>
                  <a href="#" className="text-sm transition-colors hover:text-white" style={{ color: 'rgba(247,251,254,0.6)', fontFamily: 'Inter, sans-serif' }}>{t}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <div className="text-xs mb-1" style={{ color: 'rgba(247,251,254,0.4)', fontFamily: 'Inter, sans-serif' }}>
              © 2025 Luma Dental Studio. All rights reserved.
            </div>
            <div className="text-xs" style={{ color: 'rgba(247,251,254,0.3)', fontFamily: 'Inter, sans-serif' }}>
              HPCSA Registration Placeholders | Professional liability insured | POPIA compliant
            </div>
          </div>
          <div className="text-xs leading-relaxed max-w-sm text-right" style={{ color: 'rgba(247,251,254,0.3)', fontFamily: 'Inter, sans-serif' }}>
            This website provides general information only and does not constitute professional dental advice, diagnosis or treatment. Always consult a qualified dental professional.
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── Emergency Banner ──────────────────────────────────────────────────────────

function EmergencyBanner() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null
  return (
    <div className="relative py-2 px-6 text-center text-xs font-medium" style={{ background: '#2979B8', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      <PhoneIcon className="inline w-3 h-3 mr-1.5" />
      Dental emergency? Call our emergency line: <a href="tel:+27110001234" className="font-bold underline ml-1">011 000 1234</a>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity"
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div style={{ background: '#F7FBFE' }}>
      <EmergencyBanner />
      <Navigation />
      <Hero />
      <BookingPanel />
      <Treatments />
      <SmartCare />
      <WhatsAppDemo />
      <PatientJourney />
      <Team />
      <Technology />
      <BeforeAfter />
      <Testimonials />
      <BookingForm />
      <Footer />
    </div>
  )
}
