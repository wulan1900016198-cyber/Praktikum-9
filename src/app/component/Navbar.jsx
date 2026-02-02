'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  // Fungsi untuk cek apakah link aktif
  const isActive = (path) => {
    if (path === '/') return pathname === path;
    return pathname.startsWith(path);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-white text-2xl font-bold hover:opacity-90 transition"
          >
            📝 Blogku
          </Link>

          {/* Menu */}
          <div className="flex items-center gap-2">
            <NavLink href="/" isActive={isActive('/')}>
              Home
            </NavLink>
            <NavLink href="/blog" isActive={isActive('/blog')}>
              Blog
            </NavLink>
            <NavLink href="/about" isActive={isActive('/about')}>
              About
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Komponen Link yang bisa di-reuse
function NavLink({ href, isActive, children }) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
        isActive
          ? 'bg-white text-blue-600 shadow-md scale-105'
          : 'text-white hover:bg-blue-500/30'
      }`}
    >
      {children}
    </Link>
  );
}