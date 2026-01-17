"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface RankingItemProps {
  id: number;
  rank: number;
  contractor: string;
  bbs: number;
  execution_index: number;
  financial_integrity: number;
  transparency: number;
  stats: {
    projects_tracked: number;
    total_portfolio_value: number;
  };
}

export default function RankingItem({
  id,
  rank,
  contractor,
  bbs,
  execution_index,
  financial_integrity,
  transparency,
  stats,
}: RankingItemProps) {
  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Link href={`/contractor/${id}`}>
      <motion.div
        className="group relative flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-blue-300 cursor-pointer sm:flex-row sm:gap-4 sm:p-6"
        whileHover={{ scale: 1.01, y: -2 }}
        transition={{ duration: 0.2 }}
      >
      {/* Rank Badge */}
      <div className="flex items-start gap-3 sm:flex-col sm:items-center">
        <motion.div
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white sm:h-14 sm:w-14 sm:text-2xl"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 200, 
            damping: 15,
            delay: 0.1 
          }}
        >
          {rank}
        </motion.div>
        
        {/* Mobile: Contractor Name next to badge */}
        <div className="flex-1 sm:hidden">
          <h3 className="text-base font-semibold text-gray-900 leading-tight">
            {contractor}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-3">
        {/* Desktop: Header */}
        <div className="hidden sm:block">
          <h3 className="text-lg font-semibold text-gray-900">
            {contractor}
          </h3>
        </div>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5">
            <svg
              className="h-3.5 w-3.5 text-gray-400 sm:h-4 sm:w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span className="text-gray-600">
              {stats.projects_tracked} Project{stats.projects_tracked !== 1 && 's'}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg
              className="h-3.5 w-3.5 text-gray-400 sm:h-4 sm:w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="font-medium text-gray-900">
              {formatCurrency(stats.total_portfolio_value)}
            </span>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-2 gap-2 pt-2 sm:grid-cols-4 sm:gap-3">
          <div className="rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 p-2.5 sm:p-3">
            <div className="text-[10px] font-medium text-blue-600 sm:text-xs">Overall Score</div>
            <div className="text-lg font-bold text-blue-700 sm:text-xl">
              {bbs.toFixed(1)}
            </div>
          </div>
          <div className="rounded-lg bg-indigo-50 p-2.5 sm:p-3">
            <div className="text-[10px] font-medium text-indigo-600 sm:text-xs">Execution Index</div>
            <div className="text-lg font-bold text-indigo-700 sm:text-xl">
              {execution_index.toFixed(1)}
            </div>
          </div>
          <div className="rounded-lg bg-green-50 p-2.5 sm:p-3">
            <div className="text-[10px] font-medium text-green-600 sm:text-xs">Financial Reliability</div>
            <div className="text-lg font-bold text-green-700 sm:text-xl">
              {financial_integrity.toFixed(1)}
            </div>
          </div>
          <div className="rounded-lg bg-purple-50 p-2.5 sm:p-3">
            <div className="text-[10px] font-medium text-purple-600 sm:text-xs">Transparency & Activity</div>
            <div className="text-lg font-bold text-purple-700 sm:text-xl">
              {transparency.toFixed(1)}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
    </Link>
  );
}