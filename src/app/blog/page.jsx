import Link from 'next/link';
import { posts } from '../../data/posts';

export default function BlogList() {
  return (
    <div>
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
          Artikel Terbaru
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Jelajahi berbagai artikel menarik tentang Next.js, React, dan pengembangan web modern
        </p>
      </header>

      {/* Daftar Artikel */}
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <article 
            key={post.id} 
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
          >
            {/* Konten */}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition">
                {post.title}
              </h2>
              
              <p className="text-gray-600 mb-4 line-clamp-2">
                {post.content}
              </p>
              
              {/* Meta Info */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>{post.author}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>
                    {new Date(post.date).toLocaleDateString('id-ID', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
              
              {/* Tombol Baca */}
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800 hover:underline transition"
              >
                Baca Selengkapnya →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Empty State (opsional) */}
      {posts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Belum ada artikel</p>
        </div>
      )}
    </div>
  );
}