import Image from "next/image";
import Link from "next/link";

export default function Header() {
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
            <h1 className="text-lg font-bold text-gray-900">
              Contractor Ranking and Recommendation 
            </h1>
            <p className="text-sm text-gray-600">
              A website encouraging contractors to execute at their best
            </p>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="flex items-center gap-8">
          <Link 
            href="/recommendation" 
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            AI Recommendation
          </Link>
          <Link 
            href="/contractors" 
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Contractors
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
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Our Projects
              <svg 
                className="h-4 w-4 transition-transform group-hover:rotate-180" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {/* Dropdown menu can be added here if needed */}
          </div>
        </nav>
      </div>
    </header>
  );
}
