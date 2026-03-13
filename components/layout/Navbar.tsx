'use client';

import Link from 'next/link';

export function Navbar() {

  const handleScrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={[
        'fixed left-5 right-5 top-4 z-50',
        'flex items-center justify-between',
        'px-5 py-2.5',
        'rounded-pill',
        'bg-[rgba(250,247,240,0.82)]',
        'backdrop-blur-[18px]',
        'border border-white/70',
        'shadow-[0_2px_20px_rgba(0,0,0,0.08)]',
        'md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-full md:max-w-[720px]'
      ].join(' ')}
    >
      <Link href="/" className="text-[14px] font-medium tracking-[-0.01em] text-green-deep">
        Farm-Fresh Mangoes
      </Link>

      <div className="hidden items-center space-x-6 md:flex">
        <button onClick={(e) => { e.preventDefault(); document.getElementById('farm-story')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm font-medium text-text-mid transition-colors hover:text-green-deep">
          Farm
        </button>
        <button onClick={(e) => { e.preventDefault(); document.getElementById('varieties')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm font-medium text-text-mid transition-colors hover:text-green-deep">
          Varieties
        </button>
        <button onClick={handleScrollToForm} className="text-sm font-medium text-text-mid transition-colors hover:text-green-deep">
          Order
        </button>
      </div>

      <button
        onClick={handleScrollToForm}
        className="rounded-pill bg-green-deep px-4 py-2 text-sm font-medium text-cream shadow-sm transition-colors hover:bg-green-mid"
      >
        Pre-book now
      </button>
    </nav>
  );
}
