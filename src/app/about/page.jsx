export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Tentang Kami</h1>
        
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="text-lg mb-6">
            Selamat datang di Blog Next.js! Platform ini dibangun untuk mempelajari konsep-konsep modern dalam pengembangan web menggunakan Next.js App Router.
          </p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4 text-blue-600">Teknologi yang Digunakan</h2>
          <ul className="list-disc list-inside space-y-2 text-lg">
            <li>Next.js 14+ dengan App Router</li>
            <li>React Server Components</li>
            <li>Tailwind CSS untuk styling</li>
            <li>File-based Routing</li>
            <li>Dynamic Routes</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4 text-blue-600">Fitur Utama</h2>
          <ul className="list-disc list-inside space-y-2 text-lg">
            <li>⚡ Navigasi instan dengan prefetching</li>
            <li>🎨 Desain responsif dan modern</li>
            <li>📝 Dynamic blog posts</li>
            <li>🔍 SEO-friendly</li>
          </ul>

          <div className="mt-10 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-lg font-medium text-blue-800">
              Blog ini merupakan hasil pembelajaran tentang Next.js App Router. 
              Setiap artikel dibuat untuk berbagi pengetahuan dan pengalaman dalam 
              mengembangkan aplikasi web modern.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}