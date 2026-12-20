"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useMemo, useRef, type KeyboardEvent, type ReactNode } from "react";

interface SearchablePost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category?: string;
}

// Static links (e.g. the self-contained /arbor/ planner) use a plain <a> for a
// full-page navigation and are never prefetched by the Next.js router.
function NavItem({
  href,
  isStatic,
  children,
  ...rest
}: {
  href: string;
  isStatic?: boolean;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  if (isStatic) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

export default function Navigation({ allPosts }: { allPosts: SearchablePost[] }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const trimmedQuery = searchQuery.trim();

  const searchResults = useMemo(() => {
    if (trimmedQuery === "") return [];
    const query = trimmedQuery.toLowerCase();
    return allPosts
      .filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query)
      )
      .slice(0, 5); // Limit to 5 results
  }, [trimmedQuery, allPosts]);

  const openSearch = () => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(true);
  };

  const handleSearchKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && isSearchOpen) {
      e.stopPropagation();
      setIsSearchOpen(false);
      if (e.target !== inputRef.current) inputRef.current?.focus();
    } else if (
      e.key === "ArrowDown" &&
      e.target === inputRef.current &&
      searchResults.length > 0
    ) {
      e.preventDefault();
      if (isSearchOpen) {
        resultsRef.current?.querySelector("a")?.focus();
      } else {
        openSearch();
      }
    }
  };

  const navLinks: { href: string; label: string; static?: boolean }[] = [
    { href: "/", label: "Home" },
    { href: "/writing", label: "Writing" },
    { href: "/projects", label: "Projects" },
    { href: "/arbor/", label: "Arbor", static: true },
    { href: "/pottery", label: "Pottery" },
    { href: "/bookshelf", label: "Bookshelf" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className="border-b border-zinc-200 dark:border-zinc-800 relative"
      onKeyDown={(e) => {
        if (e.key === "Escape" && isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 relative">
          {/* Logo/Name */}
          <Link href="/" className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            MW
          </Link>

          {/* Right-aligned Navigation and Icons */}
          <div className="flex items-center space-x-6 md:space-x-3 lg:space-x-6">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
              {navLinks.map((link) => (
                <NavItem
                  key={link.href}
                  href={link.href}
                  isStatic={link.static}
                  className={`text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-zinc-900 dark:text-zinc-100"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  {link.label}
                </NavItem>
              ))}
            </div>

            {/* Desktop GitHub Link */}
            <Link
              href="https://github.com/wongm6216"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              aria-label="GitHub"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Search */}
            <div
              className="sm:relative"
              onKeyDown={handleSearchKeyDown}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setIsSearchOpen(false);
                }
              }}
            >
            <input
              type="text"
              placeholder="Search writing..."
              aria-label="Search writing"
              autoComplete="off"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                openSearch();
              }}
              onClick={openSearch}
              ref={inputRef}
              className="px-3 py-1.5 text-sm border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:focus:ring-zinc-400 w-32 sm:w-40 md:w-28 lg:w-40"
            />
            {isSearchOpen && trimmedQuery !== "" && (
              <div ref={resultsRef} onMouseDown={(e) => e.preventDefault()} className="absolute left-0 right-0 top-full sm:left-auto sm:right-0 sm:top-auto sm:w-80 mt-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md shadow-lg z-50 max-h-96 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <div role="status" className="px-4 py-3 text-sm text-zinc-600 dark:text-zinc-400">
                    No matching writing
                  </div>
                ) : searchResults.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/writing/${post.slug}`}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="block px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 border-b border-zinc-100 dark:border-zinc-800 last:border-b-0"
                  >
                    <div className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                      {post.title}
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">
                      {post.excerpt}
                    </div>
                  </Link>
                ))}
              </div>
            )}
            </div>

            {/* Mobile Menu Button */}
            <button
              ref={toggleRef}
              onClick={() => {
                setIsSearchOpen(false);
                setIsMobileMenuOpen((open) => !open);
              }}
              className="md:hidden text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden bg-white border-t border-zinc-200 shadow-lg overflow-y-auto transition-[max-height,opacity] duration-300 ease-in-out ${
            isMobileMenuOpen
              ? "max-h-[min(500px,calc(100dvh-4rem))] opacity-100"
              : "max-h-0 opacity-0 pointer-events-none invisible"
          }`}
        >
            <div className="px-4 pt-4 pb-6 space-y-4">
              {navLinks.map((link) => (
                <NavItem
                  key={link.href}
                  href={link.href}
                  isStatic={link.static}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block text-base font-medium py-2 transition-colors ${
                    pathname === link.href
                      ? "text-zinc-900 border-l-2 border-zinc-900 pl-3 -ml-4"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 rounded px-2 -mx-2"
                  }`}
                >
                  {link.label}
                </NavItem>
              ))}
              <div className="pt-2 border-t border-zinc-200">
                <Link
                  href="https://github.com/wongm6216"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-2 text-base font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 rounded px-2 py-2 -mx-2 transition-colors"
                  aria-label="GitHub"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>GitHub</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
    </nav>
  );
}
