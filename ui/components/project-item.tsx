"use client";

import { motion } from "framer-motion";

interface ProjectItemProps {
  contractId: string;
  description: string;
  contractor: string;
  category: string;
  status: string;
  budget: number;
  amountPaid: number;
  progress: number;
  startDate: string;
  completionDate: string;
  location_province: string;
  location_region: string;
}

export default function ProjectItem({
  contractId,
  description,
  contractor,
  category,
  status,
  budget,
  amountPaid,
  progress,
  startDate,
  completionDate,
  location_province,
  location_region,
}: ProjectItemProps) {
  // Format currency
  const formatCurrency = (amount: number) => {
    if (!amount) return "₱0";
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "ongoing":
        return "bg-blue-100 text-blue-800";
      case "delayed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <motion.div
      className="group relative rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"
      whileHover={{ scale: 1.005, y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="mb-1 flex items-center gap-2">
              <span className="text-xs font-medium text-gray-500">
                {contractId}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(
                  status
                )}`}
              >
                {status || "Unknown"}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
              {description}
            </h3>
          </div>
        </div>

        {/* Contractor & Category */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5">
            <svg
              className="h-3.5 w-3.5 flex-shrink-0 text-gray-400 sm:h-4 sm:w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            <span className="font-medium text-gray-900">{contractor}</span>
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
                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
              />
            </svg>
            <span className="text-gray-600">{category || "N/A"}</span>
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
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-gray-600">
              {location_province || location_region || "N/A"}
            </span>
          </div>
        </div>

        {/* Financial & Progress Info */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {/* Budget */}
          <div className="rounded-lg bg-blue-50 p-3">
            <div className="text-xs text-gray-600">Budget</div>
            <div className="mt-1 text-sm font-semibold text-gray-900">
              {formatCurrency(budget)}
            </div>
          </div>

          {/* Amount Paid */}
          <div className="rounded-lg bg-green-50 p-3">
            <div className="text-xs text-gray-600">Amount Paid</div>
            <div className="mt-1 text-sm font-semibold text-gray-900">
              {formatCurrency(amountPaid)}
            </div>
          </div>

          {/* Progress */}
          <div className="rounded-lg bg-purple-50 p-3">
            <div className="text-xs text-gray-600">Progress</div>
            <div className="mt-1 text-sm font-semibold text-gray-900">
              {progress?.toFixed(1) || 0}%
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-lg bg-gray-50 p-3">
            <div className="text-xs text-gray-600">Timeline</div>
            <div className="mt-1 text-xs font-medium text-gray-900">
              {formatDate(startDate)} - {formatDate(completionDate)}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
