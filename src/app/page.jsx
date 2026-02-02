export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-xl">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Selamat Datang di Blog Next.js
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Platform blogging modern dengan performa tinggi menggunakan Next.js App Router
        </p>
        
        <div className="flex gap-4 justify-center">
          <a 
            href="/blog" 
            className="px-8 py-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition transform hover:scale-105"
          >
            Lihat Artikel
          </a>
          <a 
            href="/about" 
            className="px-8 py-4 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition"
          >
            Tentang Kami
          </a>
        </div>
      </div>
    </div>
  );
}