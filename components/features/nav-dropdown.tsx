"use client";

import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { ChevronDown, PlusCircle, History, LogOut } from "lucide-react";
import Link from "next/link";

export default function NavDropdown() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const userRole = session?.user?.role;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/70 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/70 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-end">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="group flex items-center gap-3 px-3 py-1.5 rounded-2xl bg-zinc-100/80 border border-zinc-200 hover:border-zinc-300 dark:bg-zinc-900/50 dark:border-zinc-800 dark:hover:border-zinc-700 transition-all text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-xs font-bold shadow-lg shadow-blue-500/20 dark:shadow-blue-900/20">
                {session?.user?.username?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-semibold leading-none">{session?.user?.username}</p>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium uppercase mt-0.5 tracking-wider">
                  {userRole?.split(".").pop()}
                </p>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
              <div className="absolute right-0 mt-3 w-60 origin-top-right rounded-2xl bg-white border border-zinc-200 shadow-xl py-2 backdrop-blur-xl dark:bg-zinc-900 dark:border-zinc-800 dark:shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800/50 mb-1">
                  <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                    Signed in as
                  </p>
                  <p className="text-sm text-zinc-900 dark:text-white truncate font-medium">
                    {session?.user?.email}
                  </p>
                </div>

                <div className="px-2 space-y-1">
                  {userRole === "UserRole.ADMIN" && (
                    <Link
                      href="/admin"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-3 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-xl transition-colors"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Add New Movie
                    </Link>
                  )}

                  <Link
                    href="/watched"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors"
                  >
                    <History className="w-4 h-4" />
                    My Watchlist
                  </Link>
                </div>

                <div className="h-px bg-zinc-100 dark:bg-zinc-800/50 my-2 mx-2" />

                <div className="px-2">
                  <button
                    type="button"
                    onClick={() => signOut({ redirect: true, callbackUrl: "/auth/login" })}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}