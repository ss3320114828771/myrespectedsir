export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white flex flex-col items-center px-4">
      
      {/* Top Spiritual Header */}
      <div className="text-center py-10 animate-pulse">
        <h1 className="text-4xl md:text-6xl font-arabic mb-2">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</h1>
        <p className="text-xl md:text-2xl text-yellow-300">إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ</p>
      </div>

      {/* Hero Section */}
      <div className="max-w-4xl w-full text-center mt-10">
        <div className="relative inline-block group">
           <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-yellow-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
           <img src="/n1.jpeg" alt="Sir Asif" className="relative rounded-full w-48 h-48 object-cover border-4 border-white shadow-2xl mx-auto" />
        </div>
        
        <h2 className="text-5xl font-extrabold mt-8 tracking-tight">
          Sir Muhammad Asif Langrah
        </h2>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          A visionary educator dedicated to shaping the minds of tomorrow and building a brighter future through knowledge.
        </p>
      </div>

      {/* Multicolored Advanced Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 w-full max-w-2xl">
        <button className="p-1 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:scale-105 transition-transform">
          <div className="bg-slate-900 rounded-lg px-6 py-4 flex items-center justify-center">
             View Portfolio
          </div>
        </button>
        <button className="p-1 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition-transform">
          <div className="bg-slate-900 rounded-lg px-6 py-4 flex items-center justify-center">
             Contact Sir
          </div>
        </button>
      </div>
    </main>
  );
}