"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-6 py-8">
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
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            About Better Contractors
          </h1>
        </div>

        {/* Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 rounded-lg bg-white p-8 shadow-sm"
        >
          <p className="mb-4 leading-relaxed text-gray-700">
            Better Contractors is a data-driven initiative dedicated to
            assessing infrastructure performance in the Philippines. By
            analyzing public project data (currently focused on DPWH), we
            calculate the <strong>Better Builder Score</strong>—an objective
            metric that assesses contractors based on execution speed, budget
            reliability, and transparency.
          </p>
          <p className="mb-4 leading-relaxed text-gray-700">
            We believe that public infrastructure should be built on transparency and
            data, not just promises. Our platform bridges the gap between
            complex government datasets and public understanding, providing informational
            assessments based on publicly available data.
          </p>
          <p className="text-lg font-semibold text-gray-900">
            We provide data-driven assessments, not endorsements or recommendations.
          </p>
        </motion.section>

        {/* Our Goals */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-lg bg-white p-8 shadow-sm"
        >
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Our Goals</h2>

          {/* Short-Term Goals */}
          <div className="mb-8">
            <h3 className="mb-4 text-xl font-semibold text-gray-900">
              Short-Term Goals
            </h3>
            <div className="space-y-4">
              {/* Goal 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                    <svg
                      className="h-5 w-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-gray-900">
                    Democratize Data
                  </h4>
                  <p className="text-sm text-gray-700">
                    Transform raw government datasets into an easy-to-read
                    assessment system that allows anyone to review contractor
                    performance based on publicly available data.
                  </p>
                </div>
              </div>

              {/* Goal 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                    <svg
                      className="h-5 w-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-gray-900">
                    Boost Transparency
                  </h4>
                  <p className="text-sm text-gray-700">
                    Provide a clear, data-based view of project statuses,
                    showing which contractors are on schedule and which are experiencing
                    delays, based on publicly available information.
                  </p>
                </div>
              </div>

              {/* Goal 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                    <svg
                      className="h-5 w-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-gray-900">
                    Establish a Baseline
                  </h4>
                  <p className="text-sm text-gray-700">
                    Create the first standardized scoring model (The Better
                    Builder Score) for Philippine infrastructure projects.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Long-Term Goals */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">
              Long-Term Goals
            </h3>
            <div className="space-y-4">
              {/* Goal 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100">
                    <svg
                      className="h-5 w-5 text-yellow-600"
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
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-gray-900">
                    Inform Procurement Decisions
                  </h4>
                  <p className="text-sm text-gray-700">
                    Provide an informational assessment tool for government agencies to
                    review contractor performance history during the bidding
                    process. This is an assessment resource, not a recommendation service.
                  </p>
                </div>
              </div>

              {/* Goal 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100">
                    <svg
                      className="h-5 w-5 text-yellow-600"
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
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-gray-900">
                    Incentivize Excellence
                  </h4>
                  <p className="text-sm text-gray-700">
                    Create a competitive environment where contractors are
                    motivated to avoid underperformance, knowing that their
                    reputation and future eligibility are directly tied to their
                    public score.
                  </p>
                </div>
              </div>

              {/* Goal 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100">
                    <svg
                      className="h-5 w-5 text-yellow-600"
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
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-gray-900">
                    Systemic Reform
                  </h4>
                  <p className="text-sm text-gray-700">
                    Shift the industry focus from &quot;lowest bidder&quot; to
                    &quot;highest performer.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Roadmap & Contributions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 rounded-lg bg-white p-8 shadow-sm"
        >
          <h2 className="mb-4 text-2xl font-bold text-gray-900">
            Roadmap & Contributions
          </h2>
          <p className="mb-6 text-gray-700">
            The system is constantly evolving. Here is how we plan to improve
            the platform with the help of the open-source community:
          </p>

          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="mt-1 h-2 w-2 rounded-full bg-blue-600"></div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Metric Refinement
                </h4>
                <p className="text-sm text-gray-700">
                  Continuously adjusting the Better Builder Score algorithm to
                  account for more variables, ensuring fairness and accuracy.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="mt-1 h-2 w-2 rounded-full bg-blue-600"></div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Dataset Expansion
                </h4>
                <p className="text-sm text-gray-700">
                  Moving beyond DPWH to include data from other agencies like
                  the Department of Transportation (DOTr) and Department of
                  Education (DepEd).
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="mt-1 h-2 w-2 rounded-full bg-blue-600"></div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Community Reporting
                </h4>
                <p className="text-sm text-gray-700">
                  Implementing features that allow citizens to submit
                  &quot;ground truth&quot; photos and reports to verify official
                  progress data.
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
