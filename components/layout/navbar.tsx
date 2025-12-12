"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export function Navbar() {
  return (
    <header className="w-full border-b border-neutral-900 bg-[#050607]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        {/* Left: brand */}
        <Link
          href="/"
          className="font-semibold tracking-[0.25em] text-xs md:text-sm uppercase"
        >
          <span className="text-[#44ff88]">AIR </span>
          <span className="text-white">FUTURES</span>
        </Link>

        {/* Center: nav links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
          <Link href="/" className="hover:text-[#44ff88] transition-colors">
            Home
          </Link>
          <Link
            href="/articles"
            className="hover:text-[#44ff88] transition-colors"
          >
            Articles
          </Link>
          <Link
            href="/topics"
            className="hover:text-[#44ff88] transition-colors"
          >
            Topics
          </Link>
          <Link
            href="/about"
            className="hover:text-[#44ff88] transition-colors"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="hover:text-[#44ff88] transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right: search + subscribe */}
        <div className="flex items-center gap-3">
          <button
            aria-label="Search"
            className="flex cursor-pointer h-9 w-9 items-center justify-center rounded-full border border-neutral-800 bg-black/40 text-neutral-300 hover:text-[#44ff88] hover:border-[#44ff88] transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
          <Button
            size="sm"
            className=" bg-[#44ff88] cursor-pointer px-5 py-5 text-xs font-semibold uppercase tracking-wide text-black hover:bg-[#36d46f]"
          >
            SUBSCRIBE
          </Button>
        </div>
      </div>
    </header>
  );
}
