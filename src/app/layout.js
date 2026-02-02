import './globals.css';
import Link from 'next/link';
import Navbar from './component/Navbar';

export const metadata = {
  title: 'Blog Next.js Saya',
  description: 'Belajar Next.js App Router',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="bg-white mt-16 py-6 border-t border-gray-200">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>© 2026 Blog Next.js. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}