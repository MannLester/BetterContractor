"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function MetricPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 py-6 sm:px-6 sm:py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="mb-4 inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
          >
            <svg
              className="mr-2 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Rankings
          </Link>
          <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-4xl">
            Understanding the Metrics
          </h1>
          <p className="text-lg text-gray-600">
            How we evaluate and rank infrastructure contractors
          </p>
        </div>

        {/* Overall Score Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 p-4 shadow-sm sm:p-8"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white">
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
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 sm:text-3xl">
              Better Builder Score (BBS)
            </h2>
          </div>

          <div className="space-y-4">
            <p className="text-lg leading-relaxed text-gray-700">
              The Better Builder Score (BBS) is a composite index ranging from{" "}
              <strong>0 to 100</strong> designed to quantify the overall
              performance of infrastructure contractors in the Philippines. It
              provides government agencies, stakeholders, and the public with a
              data-driven tool to identify reliable contractors who consistently
              deliver quality projects on time, within budget, and with full
              transparency.
            </p>

            <div className="rounded-lg bg-white p-4 sm:p-6">
              <h3 className="mb-3 text-lg font-semibold text-gray-900 sm:text-xl">
                Weighted Formula
              </h3>
              <div className="overflow-x-auto rounded-lg bg-gray-50 p-3 font-mono text-xs sm:p-4 sm:text-sm">
                <p className="whitespace-nowrap text-gray-800">
                  BBS = (0.50 × Execution Index) + (0.30 × Financial
                  Reliability) + (0.20 × Transparency & Activity)
                </p>
              </div>
              <p className="mt-3 text-sm text-gray-600">
                Each component is scored from 0 to 100, and the final BBS is a
                weighted average reflecting the contractor&apos;s overall performance.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Metric Cards */}
        <div className="space-y-6">
          {/* Execution Index */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-lg bg-white p-8 shadow-sm"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100">
                  <svg
                    className="h-6 w-6 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    Execution Index
                  </h2>
                  <span className="text-sm font-medium text-indigo-600">
                    Weight: 50% of BBS
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Why It Matters
                </h3>
                <p className="leading-relaxed text-gray-700">
                  Timely project completion is critical in infrastructure
                  development. Delays can lead to increased costs, public
                  inconvenience, and missed economic opportunities. The
                  Execution Index measures how well contractors adhere to
                  project timelines by comparing their actual progress against
                  the expected progress based on time elapsed. Contractors who
                  stay on schedule demonstrate strong project management,
                  resource allocation, and operational efficiency.
                </p>
              </div>

              <div className="rounded-lg bg-indigo-50 p-4 sm:p-6">
                <h3 className="mb-3 text-base font-semibold text-gray-900 sm:text-lg">
                  Calculation Formula
                </h3>
                <div className="space-y-3">
                  <div className="overflow-x-auto rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      1. Calculate Time Elapsed Ratio
                    </p>
                    <code className="block whitespace-nowrap text-xs text-gray-800 sm:text-sm">
                      time_ratio = (current_date - start_date) / (completion_date - start_date)
                    </code>
                    <p className="mt-2 text-xs text-gray-600">
                      Clamped between 0.0 and 1.0
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      2. Calculate Schedule Performance Ratio (SPR)
                    </p>
                    <code className="block whitespace-nowrap text-xs text-gray-800 sm:text-sm">
                      SPR = (progress / 100) / time_ratio
                    </code>
                  </div>

                  <div className="rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      3. Determine Execution Score
                    </p>
                    <ul className="space-y-1 text-xs text-gray-800 sm:text-sm">
                      <li>• If project is Terminated/Rescinded: <strong>Score = 0</strong></li>
                      <li>• If SPR ≥ 1.0: <strong>Score = 100</strong> (on or ahead of schedule)</li>
                      <li>• Otherwise: <strong>Score = SPR × 100</strong></li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Data Fields Used
                </h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
                    <code className="text-sm">startDate</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
                    <code className="text-sm">completionDate</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
                    <code className="text-sm">progress</code> (0-100%)
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
                    <code className="text-sm">status</code>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Financial Reliability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-lg bg-white p-4 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <svg
                    className="h-6 w-6 text-green-600"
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
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    Financial Reliability
                  </h2>
                  <span className="text-sm font-medium text-green-600">
                    Weight: 30% of BBS
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Why It Matters
                </h3>
                <p className="leading-relaxed text-gray-700">
                  Effective budget management is essential for maximizing public
                  funds and ensuring projects deliver value for money. Financial
                  Reliability measures the percentage of a contractor&apos;s total
                  portfolio that is <strong>not at risk</strong> due to delays
                  or terminations. Contractors with high financial reliability
                  minimize wasted government expenditure on stalled or failed
                  projects, demonstrating fiscal responsibility and the ability
                  to deliver results without overruns or significant delays that
                  put public investments at risk.
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-4 sm:p-6">
                <h3 className="mb-3 text-base font-semibold text-gray-900 sm:text-lg">
                  Calculation Formula
                </h3>
                <div className="space-y-3">
                  <div className="rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      1. Aggregate Contractor-Level Data
                    </p>
                    <ul className="space-y-1 text-xs text-gray-800 sm:text-sm">
                      <li>• Sum <code>total_budget</code> across all contractor projects</li>
                      <li>• Sum <code>risk_budget</code> for delayed or terminated projects</li>
                    </ul>
                  </div>

                  <div className="rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      2. Identify &quot;At Risk&quot; Projects
                    </p>
                    <p className="text-xs text-gray-800 sm:text-sm">
                      A project is considered at risk if:
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-gray-800 sm:text-sm">
                      <li>• Status = <strong>Terminated</strong>, OR</li>
                      <li>• Progress is <strong>&gt;10% behind</strong> expected progress</li>
                    </ul>
                    <p className="mt-2 text-xs text-gray-600">
                      Expected progress = time_ratio × 100
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      3. Calculate Financial Reliability Score
                    </p>
                    <code className="block whitespace-nowrap text-xs text-gray-800 sm:text-sm">
                      reliability_score = (1 - risk_budget / total_budget) × 100
                    </code>
                    <p className="mt-2 text-xs text-gray-600">
                      If total_budget = 0, score defaults to 100 (no risk)
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Data Fields Used
                </h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-green-600"></span>
                    <code className="text-sm">budget</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-green-600"></span>
                    <code className="text-sm">progress</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-green-600"></span>
                    <code className="text-sm">status</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-green-600"></span>
                    <code className="text-sm">startDate & completionDate</code>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Transparency & Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-lg bg-white p-4 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                  <svg
                    className="h-6 w-6 text-purple-600"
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
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    Transparency & Activity
                  </h2>
                  <span className="text-sm font-medium text-purple-600">
                    Weight: 20% of BBS
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Why It Matters
                </h3>
                <p className="leading-relaxed text-gray-700">
                  Transparency builds public trust and enables effective oversight
                  of government infrastructure projects. Contractors who provide
                  complete, accurate project information and maintain regular
                  reporting demonstrate accountability and commitment to good
                  governance. This metric evaluates both the completeness of
                  project documentation and the frequency of progress updates,
                  rewarding contractors who actively engage with monitoring
                  systems and keep stakeholders informed throughout the project
                  lifecycle.
                </p>
              </div>

              <div className="rounded-lg bg-purple-50 p-4 sm:p-6">
                <h3 className="mb-3 text-base font-semibold text-gray-900 sm:text-lg">
                  Calculation Formula
                </h3>
                <div className="space-y-3">
                  <div className="rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      1. Data Completeness (60 points)
                    </p>
                    <p className="mb-2 text-xs text-gray-800 sm:text-sm">
                      Assess 8 critical fields:
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-700 sm:text-xs">
                      <code>• description</code>
                      <code>• category</code>
                      <code>• budget</code>
                      <code>• startDate</code>
                      <code>• completionDate</code>
                      <code>• sourceOfFunds</code>
                      <code>• location_province</code>
                      <code>• programName</code>
                    </div>
                    <div className="mt-2 overflow-x-auto">
                      <code className="block whitespace-nowrap text-xs text-gray-800 sm:text-sm">completeness_score = (filled_count / 8) × 60</code>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      2. Activity Metric (40 points)
                    </p>
                    <div className="space-y-2 text-xs text-gray-800 sm:text-sm">
                      <p className="whitespace-nowrap">
                        <code>duration_months = project_duration_in_days / 30</code>
                      </p>
                      <p className="whitespace-nowrap">
                        <code>report_ratio = reportCount / duration_months</code>
                      </p>
                      <p className="whitespace-nowrap">
                        <code>activity_score = min(report_ratio, 1.0) × 40</code>
                      </p>
                    </div>
                    <p className="mt-2 text-xs text-gray-600">
                      Capped at 40 points if reporting frequency ≥ 1 report/month
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-lg bg-white p-3 sm:p-4">
                    <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">
                      3. Final Transparency Score
                    </p>
                    <code className="block whitespace-nowrap text-xs text-gray-800 sm:text-sm">
                      transparency_score = completeness_score + activity_score
                    </code>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Data Fields Used
                </h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">description</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">category</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">budget</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">startDate</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">completionDate</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">sourceOfFunds</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">location_province</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">programName</code>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                    <code className="text-sm">reportCount</code>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Summary Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 rounded-lg bg-gray-100 p-8"
        >
          <h2 className="mb-4 text-2xl font-bold text-gray-900">
            How Rankings Are Generated
          </h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  1
                </div>
              </div>
              <div>
                <h3 className="font-semibold">Per-Project Calculation</h3>
                <p className="text-sm">
                  Execution and Transparency scores are calculated for each
                  individual project in the database.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  2
                </div>
              </div>
              <div>
                <h3 className="font-semibold">Contractor Aggregation</h3>
                <p className="text-sm">
                  All projects are grouped by contractor. Per-project scores are
                  averaged, and Financial Reliability is calculated at the
                  contractor level across their entire portfolio.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  3
                </div>
              </div>
              <div>
                <h3 className="font-semibold">Weighted BBS Calculation</h3>
                <p className="text-sm">
                  The three component scores are combined using the weighted
                  formula to produce the final Better Builder Score (0-100).
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  4
                </div>
              </div>
              <div>
                <h3 className="font-semibold">Ranking & Display</h3>
                <p className="text-sm">
                  Contractors are sorted by BBS in descending order (highest
                  first) and assigned rankings for public display.
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
