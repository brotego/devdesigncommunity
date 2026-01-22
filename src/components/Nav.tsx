'use client';

import { useState, useEffect } from 'react';

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className={`flex items-center rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-6 py-3 transition-all duration-700 ease-in-out ${
        isScrolled ? 'justify-start' : 'justify-center'
      }`}>
        <span className="text-lg font-semibold">
          <span className="text-red-600 dark:text-red-500">S</span>
          <span className="text-gray-600 dark:text-gray-400">uperba</span>
          <span className="text-gray-600 dark:text-gray-400"> Network</span>
        </span>
        <div className={`flex items-center gap-6 pl-4 border-l border-zinc-200 dark:border-zinc-800 overflow-hidden transition-all duration-700 ease-in-out ${
          isScrolled ? 'max-w-96 opacity-100 ml-4' : 'max-w-0 opacity-0 ml-0'
        }`}>
          <button
            onClick={() => scrollToSection('hero')}
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-zinc-50 transition-colors whitespace-nowrap"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('open-roles')}
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-zinc-50 transition-colors whitespace-nowrap"
          >
            Open Roles
          </button>
        </div>
      </div>
    </nav>
  );
}

