import React from 'react';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-[#020617] pt-16 pb-8 px-6 overflow-hidden">
      {/* Background Glow for Depth */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        
        {/* Brand & Mission Section */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-3xl font-black tracking-tighter bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
            SIR ASIF LANGRAH
          </h2>
          <p className="text-slate-400 max-w-sm leading-relaxed">
            Dedicated to excellence in education and building the leaders of tomorrow. 
            Empowering students through advanced learning and moral guidance.
          </p>
          <div className="flex gap-4">
            {/* Minimal Social Icons */}
            {['FB', 'TW', 'YT', 'GH'].map((icon) => (
              <div key={icon} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-xs font-bold hover:bg-white hover:text-black transition-all cursor-pointer">
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links Section */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
          <ul className="space-y-4 text-slate-400">
            <li><Link href="/" className="hover:text-cyan-400 transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-cyan-400 transition">About Sir Asif</Link></li>
            <li><Link href="/contact" className="hover:text-cyan-400 transition">Directions</Link></li>
            <li><Link href="/social" className="hover:text-cyan-400 transition">Social Media</Link></li>
          </ul>
        </div>

        {/* Contact/Support Section */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Get in Touch</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-center gap-2">
              <span className="text-cyan-500">📍</span> Lahore, Punjab, Pakistan
            </li>
            <li className="flex items-center gap-2">
              <span className="text-cyan-500">📧</span> info@sirasif.edu
            </li>
            <li className="flex items-center gap-2">
              <span className="text-cyan-500">💬</span> WhatsApp Support Available
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-sm">
          © {currentYear} Sir Muhammad Asif Langrah. All Rights Reserved.
        </p>
        <div className="text-slate-500 text-xs flex gap-6">
          <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer transition">Terms of Service</span>
        </div>
      </div>

      {/* Poly-feature Motion Element */}
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-cyan-600/10 rounded-full blur-[100px]"></div>
    </footer>
  );
};

export default Footer;