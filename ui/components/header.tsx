"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo and Title Section */}
        <div className="flex items-center gap-3">
          <Image
            src="/assets/logo/logo-no-text.png"
            alt="BetterGov.ph Logo"
            width={48}
            height={48}
            className="h-12 w-12"
          />
          <div className="flex flex-col">
            <h1 className="text-base font-bold text-gray-900 sm:text-lg">
              Metric-Based Contractor Assessment System
            </h1>
            <p className="hidden text-sm text-gray-600 sm:block">
              An independent data-driven assessment of contractor performance
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link 
            href="/" 
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Rankings
          </Link>
          <Link 
            href="/projects" 
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Projects
          </Link>
          <Link 
            href="/dataset" 
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Dataset
          </Link>
          <Link 
            href="/metric" 
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Metric
          </Link>
          <Link 
            href="/about" 
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            About
          </Link>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center justify-center rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <nav className="container mx-auto flex flex-col px-6 py-4">
            <Link 
              href="/" 
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Rankings
            </Link>
            <Link 
              href="/projects" 
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Projects
            </Link>
            <Link 
              href="/dataset" 
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Dataset
            </Link>
            <Link 
              href="/metric" 
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Metric
            </Link>
            <Link 
              href="/about" 
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              About
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
