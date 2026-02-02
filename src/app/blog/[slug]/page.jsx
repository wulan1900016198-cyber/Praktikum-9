import { posts } from '../../../data/posts';

export default function BlogDetail({ params }) {
  // 1. Ambil slug dari URL
  const { slug } = params;

  // 2. Cari data yang sesuai dengan slug
  const post = posts.find((p) => p.slug === slug);

  // 3. Handle jika data tidak ditemukan (404 sederhana)
  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-red-500">404</h1>
          <p className="text-xl text-gray-600 mt-4">Artikel tidak ditemukan!</p>
          <a 
            href="/blog" 
            className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            ← Kembali ke Daftar Blog
          </a>
        </div>
      </div>
    );
  }

  // Format tanggal
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      weekday: 'long'
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  return (
    <article className="max-w-4xl mx-auto mt-8 bg-white rounded-xl shadow-lg p-8">
      {/* Header Artikel */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
        
        {/* Info Author & Date */}
        <div className="flex items-center gap-6 text-gray-600 bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="font-medium">{post.author}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{formatDate(post.date)}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <span className="capitalize">{post.slug.replace(/-/g, ' ')}</span>
          </div>
        </div>
      </header>

      {/* Garis pemisah */}
      <hr className="border-gray-200 mb-8" />

      {/* Konten Artikel */}
      <div className="prose prose-lg lg:prose-xl max-w-none text-gray-700 leading-relaxed">
        <p className="text-lg">{post.content}</p>
      </div>

      {/* Footer Artikel */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <a 
          href="/blog" 
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium hover:underline transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Kembali ke Daftar Artikel
        </a>
      </div>
    </article>
  );
}