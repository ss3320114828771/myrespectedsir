import React from 'react';

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-[#0f172a] text-white overflow-hidden relative">
      {/* Background Animated Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        {/* Page Header */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-emerald-400 to-yellow-400 bg-clip-text text-transparent">
            About Our Respected Teacher
          </h1>
          <div className="h-1.5 w-32 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full"></div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>
            <div className="relative bg-slate-900 rounded-2xl overflow-hidden border border-white/10">
              <img 
                src="/n1.jpeg" 
                alt="Sir Muhammad Asif Langrah" 
                className="w-full h-auto grayscale hover:grayscale-0 transition duration-700 transform hover:scale-105"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-yellow-400">Sir Muhammad Asif Langrah</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Sir Asif is more than an instructor; he is a beacon of light in the field of education. 
              With years of experience and a passion for student success, he has dedicated his life 
              to simplifying complex concepts and mentoring the next generation of leaders.
            </p>
            
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3 text-emerald-400">His Mission</h3>
              <p className="text-gray-400 italic">
                "To empower students not just with academic knowledge, but with the character and 
                critical thinking skills required to excel in the modern world."
              </p>
            </div>
          </div>
        </div>

        {/* Importance of Teachers Section */}
        <section className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">The Role of a Teacher in Society</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1 */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-blue-900/40 to-transparent border border-blue-500/30 hover:border-blue-500 transition">
              <div className="text-4xl mb-4">🎓</div>
              <h4 className="text-xl font-bold mb-2">Architects of Future</h4>
              <p className="text-sm text-gray-400">Teachers build the foundation of every professional, from doctors to engineers.</p>
            </div>

            {/* Box 2 */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-emerald-900/40 to-transparent border border-emerald-500/30 hover:border-emerald-500 transition">
              <div className="text-4xl mb-4">🌟</div>
              <h4 className="text-xl font-bold mb-2">Moral Compass</h4>
              <p className="text-sm text-gray-400">Beyond books, they instill values, ethics, and social responsibility in students.</p>
            </div>

            {/* Box 3 */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-purple-900/40 to-transparent border border-purple-500/30 hover:border-purple-500 transition">
              <div className="text-4xl mb-4">🔥</div>
              <h4 className="text-xl font-bold mb-2">Igniting Minds</h4>
              <p className="text-sm text-gray-400">A teacher’s impact is eternal; they spark curiosity that lasts a lifetime.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AboutPage;