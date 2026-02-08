import React from 'react';

const socialLinks = [
  {
    name: "WhatsApp",
    icon: "💬",
    handle: "Contact Sir Directly",
    color: "from-green-500 to-emerald-600",
    shadow: "shadow-green-500/20",
    link: "https://wa.me/yournumber"
  },
  {
    name: "YouTube",
    icon: "📺",
    handle: "Educational Lectures",
    color: "from-red-600 to-rose-700",
    shadow: "shadow-red-500/20",
    link: "https://youtube.com/@sirasif"
  },
  {
    name: "GitHub",
    icon: "💻",
    handle: "Project Repositories",
    color: "from-gray-700 to-slate-900",
    shadow: "shadow-slate-500/20",
    link: "https://github.com/sirasif"
  },
  {
    name: "Facebook",
    icon: "👥",
    handle: "Community Updates",
    color: "from-blue-600 to-indigo-700",
    shadow: "shadow-blue-500/20",
    link: "https://facebook.com/sirasif"
  },
  {
    name: "Twitter / X",
    icon: "🐦",
    handle: "Quick Tips & News",
    color: "from-sky-400 to-blue-500",
    shadow: "shadow-sky-400/20",
    link: "https://twitter.com/sirasif"
  },
  {
    name: "Suggestions",
    icon: "💡",
    handle: "Student Feedback",
    color: "from-amber-400 to-orange-500",
    shadow: "shadow-orange-500/20",
    link: "/contact"
  }
];

const SocialPage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white py-20 px-6 relative">
      {/* Advanced Animated Mesh Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/30 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/30 blur-[120px] animate-pulse delay-700"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter italic bg-gradient-to-r from-white via-slate-400 to-slate-600 bg-clip-text text-transparent">
            CONNECT WITH SIR ASIF
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Stay updated with the latest educational resources and professional insights across all platforms.
          </p>
        </div>

        {/* Multicolored Boxed Separated Buttons (Bento Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block p-[2px] rounded-3xl transition-transform duration-500 hover:-translate-y-2"
            >
              {/* Animated Gradient Border */}
              <div className={`absolute inset-0 bg-gradient-to-r ${social.color} rounded-3xl opacity-50 group-hover:opacity-100 blur-sm transition-opacity`}></div>
              
              {/* Card Body */}
              <div className="relative bg-slate-950 rounded-[22px] p-8 h-full flex flex-col items-center text-center">
                <div className={`text-5xl mb-4 transform group-hover:scale-125 transition-transform duration-500`}>
                  {social.icon}
                </div>
                <h2 className="text-2xl font-bold mb-1 tracking-tight">{social.name}</h2>
                <p className="text-slate-500 text-sm mb-6">{social.handle}</p>
                
                <div className={`mt-auto px-6 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-bold uppercase tracking-widest group-hover:bg-white group-hover:text-black transition-colors`}>
                  Follow Now
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Customer Suggestion Box */}
        <div className="mt-20 p-10 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent text-center">
          <h3 className="text-2xl font-bold mb-4">Have a suggestion for the platform?</h3>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">
            Your feedback helps us improve the learning experience for everyone.
          </p>
          <button className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-slate-200 transition">
            Submit Feedback
          </button>
        </div>
      </div>
    </main>
  );
};

export default SocialPage;