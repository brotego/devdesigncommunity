'use client';

import Link from 'next/link';

interface RoleCardProps {
  title: string;
  slug: string;
  type?: string;
  whatYoullDo?: string[];
  whatWereLookingFor?: string[];
  niceToHave?: string[];
  aiAssisted?: string[];
  tools?: string[];
}

export default function RoleCard({
  title,
  slug,
  type = "PROJECT-BASED",
}: RoleCardProps) {
  return (
    <Link
      href={`/roles/${slug}`}
      className="block group"
    >
      <div className="flex items-center justify-between py-4 border-b border-black group-hover:border-gray-400 transition-colors gap-2 sm:gap-0">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 flex-1 min-w-0">
          <span className="text-sm sm:text-base font-normal uppercase tracking-wide text-black group-hover:text-gray-600 group-hover:underline transition-all">
            {title.toUpperCase()}
          </span>
          <span className="hidden sm:inline text-sm sm:text-base font-normal uppercase tracking-wide text-black group-hover:text-gray-600 transition-colors">
            {type}
          </span>
        </div>
        <svg
          className="w-4 h-4 text-black group-hover:text-gray-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 16l8-8m0 0H12m4 0v4"
          />
        </svg>
      </div>
    </Link>
  );
}

