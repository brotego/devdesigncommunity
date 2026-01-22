'use client';

import { useEffect, useState } from 'react';

export default function AnimatedHero() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);

  // Split into logical phrases that will appear as lines
  const mainLines = [
    "We're building a small, curated network of designers",
    "and developers who work project-by-project",
    "on real client work."
  ];

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];
    
    mainLines.forEach((_, index) => {
      const timeout = setTimeout(() => {
        setVisibleLines(prev => [...prev, index]);
      }, index * 150); // 150ms delay between each line
      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, []);

  return (
    <>
      <h1 className="w-full mx-auto text-center text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-black dark:text-zinc-50 mb-6 px-4">
        {mainLines.map((line, index) => (
          <span
            key={index}
            className={`block transition-all duration-1000 ease-out ${
              visibleLines.includes(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6'
            }`}
          >
            {line}
          </span>
        ))}
      </h1>
      <p className="text-center text-sm md:text-base text-gray-600 dark:text-gray-400">
        <span
          className={`inline-block transition-all duration-1000 ease-out ${
            visibleLines.length >= mainLines.length
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: `${mainLines.length * 150 + 200}ms` }}
        >
          No busywork. No unpaid "experience."
        </span>
        <br />
        <span
          className={`inline-block transition-all duration-1000 ease-out ${
            visibleLines.length >= mainLines.length
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: `${mainLines.length * 150 + 400}ms` }}
        >
          Just well-scoped projects, clear direction, and high-quality output.
        </span>
      </p>
    </>
  );
}

