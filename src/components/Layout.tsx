import { Link, useLocation } from 'react-router-dom';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="h-full w-full overflow-y-auto overflow-x-hidden bg-canvas text-primary font-sans antialiased selection:bg-action selection:text-white">
      {/* Navbar */}
      <nav
        className={`w-full bg-canvas/95 backdrop-blur-sm sticky top-0 z-50 border-b border-black/5 ${isHome ? 'py-6 mb-8' : 'py-4 mb-4'}`}
      >
        <div className="max-w-4xl mx-auto px-6 flex items-center gap-4">
          {!isHome && (
            <Link
              to="/"
              className="p-2 -ml-2 rounded-lg hover:bg-subtle text-secondary hover:text-action transition-colors cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </Link>
          )}

          <div className="flex items-center gap-3">
            {isHome && (
              <div className="text-action">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
              </div>
            )}
            <h1
              className={`${isHome ? 'text-2xl' : 'text-xl'} font-semibold tracking-tight text-primary`}
            >
              Training Erik
            </h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 pb-12">{children}</main>
    </div>
  );
}
