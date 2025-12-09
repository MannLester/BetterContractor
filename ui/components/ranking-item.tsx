"use client";

import { motion } from "framer-motion";

interface RankingItemProps {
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

  // Get tier badge based on BBS score
  const getTierBadge = (score: number) => {
    if (score >= 90) return { label: "Platinum", color: "bg-purple-100 text-purple-800" };
    if (score >= 80) return { label: "Gold", color: "bg-yellow-100 text-yellow-800" };
    if (score >= 70) return { label: "Silver", color: "bg-gray-100 text-gray-800" };
    return { label: "Red Flag", color: "bg-red-100 text-red-800" };
  };

  const tier = getTierBadge(bbs);

  return (
    <motion.div
      className="group relative flex gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"
      whileHover={{ scale: 1.01, y: -2 }}
      transition={{ duration: 0.2 }}
    >
      {/* Rank Badge */}
      <div className="flex-shrink-0">
        <motion.div
          className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white"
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
      </div>

      {/* Content */}
      <div className="flex-1 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="mb-1 flex items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${tier.color}`}
              >
                {tier.label}
              </span>
              <span className="text-xs font-semibold text-blue-600">
                BBS: {bbs.toFixed(1)}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              {contractor}
            </h3>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <div className="flex items-center gap-1.5">
            <svg
              className="h-4 w-4 text-gray-400"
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
              className="h-4 w-4 text-gray-400"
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
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="rounded-lg bg-blue-50 p-3">
            <div className="text-xs font-medium text-blue-600">Execution</div>
            <div className="text-xl font-bold text-blue-700">
              {execution_index.toFixed(1)}
            </div>
          </div>
          <div className="rounded-lg bg-green-50 p-3">
            <div className="text-xs font-medium text-green-600">Reliability</div>
            <div className="text-xl font-bold text-green-700">
              {financial_integrity.toFixed(1)}
            </div>
          </div>
          <div className="rounded-lg bg-purple-50 p-3">
            <div className="text-xs font-medium text-purple-600">Transparency</div>
            <div className="text-xl font-bold text-purple-700">
              {transparency.toFixed(1)}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
