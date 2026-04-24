import { useState } from 'react';
import logo from '../imports/ChatGPT-Image-Apr-24,-2026,-01_48_24-wwwPM.png';
import backgroundVideo from '../imports/background-video.mp4';

export default function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="h-screen bg-black text-white relative" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={backgroundVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay for Mobile */}
      <div className="absolute inset-0 bg-black/40 sm:bg-transparent"></div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 hidden sm:flex items-center px-4 sm:px-8 md:px-12 py-4 sm:py-6 z-10">
        <div className="flex items-center gap-2 sm:gap-3">
          <img src={logo} alt="Logo" className="h-8 sm:h-10 md:h-12 w-auto" />
          <span className="text-base sm:text-lg md:text-xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>GGDS</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex flex-col sm:flex-row justify-between sm:justify-start sm:items-center px-4 sm:px-8 md:px-12 pt-16 pb-6 sm:py-0 relative z-10">
        <div className="max-w-2xl w-full flex-1 flex flex-col sm:block">
          <h1 className="mb-3 sm:mb-6 uppercase" style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(32px, 8vw, 56px)',
            lineHeight: '1.05',
            letterSpacing: '-0.01em',
            fontWeight: '600'
          }}>
            <span className="inline sm:whitespace-nowrap">Guardian Group</span><br />
            <span className="inline sm:whitespace-nowrap">Defense Services</span>
          </h1>

          {/* Desktop Description and Button */}
          <p className="hidden sm:block text-base mb-8 max-w-md leading-relaxed">
            A high-level expert witness firm connecting legal teams
            with certified medical professionals. We streamline case
            support, deliver precise insights, and ensure seamless
            integration into complex litigation processes.
          </p>

          <button
            onClick={() => setShowForm(true)}
            className="hidden sm:inline-block bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium hover:bg-gray-200 transition-all text-sm sm:text-base"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            DISCUSS YOUR CASE
          </button>

          {/* Mobile Bottom Content */}
          <div className="sm:hidden flex-1 flex flex-col justify-end items-center text-center">
            <p className="text-base mb-6 px-4 leading-snug max-w-sm">
              A high-level expert witness firm connecting legal teams
              with certified medical professionals. We streamline case
              support, deliver precise insights, and ensure seamless
              integration into complex litigation processes.
            </p>

            <button
              onClick={() => setShowForm(true)}
              className="w-full max-w-sm bg-white text-black px-6 py-4 rounded-full font-medium hover:bg-gray-200 transition-all text-sm mb-6"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              DISCUSS YOUR CASE
            </button>
          </div>
        </div>
      </section>

      {/* Liaison Connection Form Modal */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-500 ${
          showForm ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        style={{
          backdropFilter: showForm ? 'blur(10px)' : 'blur(0px)',
          backgroundColor: showForm ? 'rgba(30, 35, 40, 0.95)' : 'transparent'
        }}
      >
        <div
          className="absolute inset-0"
          onClick={() => setShowForm(false)}
        ></div>

        <div
          className={`relative backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-3xl p-8 sm:p-8 w-full max-w-lg mx-4 sm:mx-4 shadow-2xl transition-all duration-500 max-h-[90vh] overflow-y-auto ${
            showForm ? 'scale-100 translate-y-0' : 'scale-90 translate-y-8'
          }`}
          style={{ backgroundColor: 'rgba(30, 35, 40, 0.85)' }}
        >
          <button
            onClick={() => setShowForm(false)}
            className="absolute top-4 right-4 sm:top-4 sm:right-4 w-12 h-12 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all flex items-center justify-center text-2xl sm:text-2xl font-light"
          >
            ×
          </button>

          <h2
            className="text-white mb-3 sm:mb-2 pr-12"
            style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(32px, 7vw, 42px)', lineHeight: '1', letterSpacing: '-0.01em' }}
          >
            Discuss Your Case
          </h2>

          <p className="text-white/70 mb-6 sm:mb-6 text-sm sm:text-sm">
            Submit your information and we'll connect you with a dedicated liaison.
          </p>

          <form className="space-y-5 sm:space-y-4">
            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-2 text-sm sm:text-sm">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 sm:px-4 py-3 sm:py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-sm"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-2 text-sm sm:text-sm">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 sm:px-4 py-3 sm:py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-sm"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-2 text-sm sm:text-sm">
                Contact Info
              </label>
              <input
                type="tel"
                placeholder="Enter your contact information"
                className="w-full px-4 sm:px-4 py-3 sm:py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-sm"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-2 text-sm sm:text-sm">
                Description of Project
              </label>
              <textarea
                placeholder="Describe your project..."
                rows={4}
                className="w-full px-4 sm:px-4 py-3 sm:py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/30 resize-none text-sm sm:text-sm"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-white text-black px-6 sm:px-6 py-3 sm:py-3 rounded-full font-medium hover:bg-gray-200 transition-all text-sm sm:text-sm w-full sm:w-auto"
            >
              CONNECT WITH LIAISON
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
