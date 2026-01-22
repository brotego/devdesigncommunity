'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const isAboutPage = pathname === '/about';

  return (
    <header className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-base sm:text-lg font-semibold hover:opacity-80 transition-opacity">
          <span className="text-red-600">S</span>
          <span className="text-gray-600">uperba</span>
          <span className="text-gray-600"> Network</span>
        </Link>
        {!isAboutPage && (
          <Link href="/about" className="text-xs sm:text-sm text-gray-600 hover:text-black transition-colors">
            About
          </Link>
        )}
      </div>
    </header>
  );
}
