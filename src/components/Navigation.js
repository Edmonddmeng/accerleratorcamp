'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Details', path: '/details' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Apply', path: '/apply' },
  ];

  return (
    <nav className="border-b border-black/10">
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight hover:opacity-70 transition-opacity">
            Young FoundersLab
          </Link>

          <div className="flex gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`font-sans text-sm tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'text-black font-semibold border-b-2 border-black pb-1'
                      : 'text-black/60 hover:text-black hover:border-b-2 hover:border-black/30 pb-1'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
