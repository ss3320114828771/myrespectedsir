import React from 'react';

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-[#0f172a] text-white relative overflow-hidden py-20 px-6">
      {/* Dynamic Background Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-blue-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-pink-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-gray-400 text-lg">Have questions for Sir Muhammad Asif Langrah? Reach out below.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form Section */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-cyan-400">Send a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-cyan-500 outline-none transition"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-cyan-500 outline-none transition"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-cyan-500 outline-none transition"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-300 transform hover:-translate-y-1">
                Submit Message
              </button>
            </form>
          </div>

          {/* Contact Info & Directions */}
          <div className="space-y-8">
            {/* Directions Box */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/5">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-red-500">📍</span> Directions
              </h3>
              <p className="text-gray-400 mb-6">
                Visit Sir Muhammad Asif Langrah at the Education Complex. Located in the heart of the city, easily accessible via public transport.
              </p>
              <div className="aspect-video w-full rounded-2xl overflow-hidden grayscale contrast-125 opacity-80 hover:grayscale-0 transition duration-500">
                {/* Embedded Map Placeholder */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.55169436153!2d74.3008323!3d31.4811166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI4JzUyLjAiTiA3NMKwMTgnMDMuMCJF!5e0!3m2!1sen!2s!4v1625500000000!5m2!1sen!2s" 
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* Social Media Advanced Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <a href="#" className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/20 transition">
                <span className="font-bold text-[#25D366]">WhatsApp</span>
              </a>
              <a href="#" className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#FF0000]/10 border border-[#FF0000]/20 hover:bg-[#FF0000]/20 transition">
                <span className="font-bold text-[#FF0000]">YouTube</span>
              </a>
              <a href="#" className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#24292e]/50 border border-white/10 hover:bg-white/10 transition">
                <span className="font-bold text-white">GitHub</span>
              </a>
              <a href="#" className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#1DA1F2]/10 border border-[#1DA1F2]/20 hover:bg-[#1DA1F2]/20 transition">
                <span className="font-bold text-[#1DA1F2]">Twitter</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default ContactPage;