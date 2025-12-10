"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function DatasetPage() {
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
            Dataset Information
          </h1>
          <p className="text-lg text-gray-600">
            DPWH Infrastructure Transparency Dataset
          </p>
        </div>

        {/* Access Dataset Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 p-8 shadow-sm"
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Access Dataset
              </h2>
              <p className="text-gray-700">
                Access the complete DPWH transparency dataset in Parquet format
              </p>
              <p className="mt-1 text-sm text-gray-600">
                File: <code className="rounded bg-white px-2 py-1">dpwh_transparency_data.parquet</code>
              </p>
            </div>
            <a
              href="https://data.bettergov.ph/datasets/19"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition-all hover:bg-blue-700 hover:shadow-lg"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
              View on Open Data Portal
            </a>
          </div>
        </motion.section>

        {/* Overview */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-lg bg-white p-8 shadow-sm"
        >
          <h2 className="mb-4 text-2xl font-bold text-gray-900">
            Dataset Overview
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            This dataset contains comprehensive information about infrastructure
            projects from the Department of Public Works and Highways (DPWH) of
            the Philippines. The data is sourced from DPWH&apos;s transparency
            initiatives and includes detailed information about public works
            contracts, budgets, progress tracking, and geospatial data.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-blue-50 p-4">
              <div className="mb-2 text-3xl font-bold text-blue-600">246K+</div>
              <div className="text-sm text-gray-700">Total Projects</div>
            </div>
            <div className="rounded-lg bg-green-50 p-4">
              <div className="mb-2 text-3xl font-bold text-green-600">25</div>
              <div className="text-sm text-gray-700">Data Fields</div>
            </div>
            <div className="rounded-lg bg-purple-50 p-4">
              <div className="mb-2 text-3xl font-bold text-purple-600">
                100%
              </div>
              <div className="text-sm text-gray-700">Public Data</div>
            </div>
          </div>
        </motion.section>

        {/* Database Structure */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 rounded-lg bg-white p-8 shadow-sm"
        >
          <h2 className="mb-4 text-2xl font-bold text-gray-900">
            Database Structure
          </h2>
          <p className="mb-6 text-gray-700">
            The dataset contains 25 fields covering project identification,
            financial details, progress tracking, and location data.
          </p>

          <div className="space-y-4">
            {/* Project Identification */}
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-3 font-semibold text-gray-900">
                Project Identification
              </h3>
              <div className="grid gap-2 text-sm md:grid-cols-2">
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">contractId</code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Unique identifier for the contract
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">description</code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Detailed project description
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">category</code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Main project category
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">
                      componentCategories
                    </code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Additional categorizations
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Data */}
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-3 font-semibold text-gray-900">
                Financial Data
              </h3>
              <div className="grid gap-2 text-sm md:grid-cols-2">
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-green-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">budget</code>
                    <span className="ml-2 text-gray-600">(float64)</span>
                    <p className="text-xs text-gray-500">
                      Allocated project budget
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-green-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">amountPaid</code>
                    <span className="ml-2 text-gray-600">(int64)</span>
                    <p className="text-xs text-gray-500">
                      Amount paid to date
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-green-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">
                      sourceOfFunds
                    </code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">Funding source(s)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Tracking */}
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-3 font-semibold text-gray-900">
                Progress Tracking
              </h3>
              <div className="grid gap-2 text-sm md:grid-cols-2">
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-indigo-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">status</code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Current project status
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-indigo-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">progress</code>
                    <span className="ml-2 text-gray-600">(float64)</span>
                    <p className="text-xs text-gray-500">
                      Completion progress (0-100%)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-indigo-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">startDate</code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">Project start date</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-indigo-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">
                      completionDate
                    </code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Scheduled/actual completion
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contractor & Program */}
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-3 font-semibold text-gray-900">
                Contractor & Program Information
              </h3>
              <div className="grid gap-2 text-sm md:grid-cols-2">
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-purple-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">contractor</code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Contracting company name
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-purple-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">programName</code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Associated government program
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-purple-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">infraYear</code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Infrastructure fiscal year
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Data */}
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-3 font-semibold text-gray-900">
                Location Data
              </h3>
              <div className="grid gap-2 text-sm md:grid-cols-2">
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">
                      location_province
                    </code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">Province location</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">
                      location_region
                    </code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Administrative region
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">latitude</code>
                    <span className="ml-2 text-gray-600">(float64)</span>
                    <p className="text-xs text-gray-500">
                      Geographic latitude
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">longitude</code>
                    <span className="ml-2 text-gray-600">(float64)</span>
                    <p className="text-xs text-gray-500">
                      Geographic longitude
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Fields */}
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="mb-3 font-semibold text-gray-900">
                Additional Fields
              </h3>
              <div className="grid gap-2 text-sm md:grid-cols-2">
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-gray-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">reportCount</code>
                    <span className="ml-2 text-gray-600">(int64)</span>
                    <p className="text-xs text-gray-500">
                      Number of progress reports
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-gray-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">isLive</code>
                    <span className="ml-2 text-gray-600">(bool)</span>
                    <p className="text-xs text-gray-500">
                      Has livestream monitoring
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-gray-600"></span>
                  <div>
                    <code className="font-mono text-gray-800">
                      livestreamUrl
                    </code>
                    <span className="ml-2 text-gray-600">(string)</span>
                    <p className="text-xs text-gray-500">
                      Livestream URL if available
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* How We Used the Data */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8 rounded-lg bg-white p-8 shadow-sm"
        >
          <h2 className="mb-4 text-2xl font-bold text-gray-900">
            How We Used the Dataset
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Data Processing Pipeline
              </h3>
              <p className="mb-4 leading-relaxed text-gray-700">
                The dataset underwent a systematic processing pipeline to
                prepare it for contractor performance analysis:
              </p>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      1
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Data Ingestion
                    </h4>
                    <p className="text-sm text-gray-700">
                      Loaded the raw Parquet file containing 246,153 project
                      records from the DPWH Transparency Portal into our
                      processing environment.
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
                    <h4 className="font-semibold text-gray-900">
                      Data Cleaning
                    </h4>
                    <p className="mb-2 text-sm text-gray-700">
                      Applied comprehensive cleaning procedures to ensure data
                      quality:
                    </p>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>
                        • Handled missing values in critical fields (dates,
                        progress, budget)
                      </li>
                      <li>
                        • Standardized date formats to YYYY-MM-DD format
                      </li>
                      <li>
                        • Validated numeric ranges (progress: 0-100%, budget
                        &gt; 0)
                      </li>
                      <li>
                        • Normalized contractor names for consistency
                      </li>
                      <li>
                        • Removed duplicate entries based on contractId
                      </li>
                      <li>
                        • Filtered out invalid or incomplete records
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      3
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Database Migration
                    </h4>
                    <p className="text-sm text-gray-700">
                      Migrated the cleaned dataset to Supabase PostgreSQL
                      database in batches of 1,000 records to prevent timeouts,
                      creating the <code>dpwh_projects</code> table.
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
                    <h4 className="font-semibold text-gray-900">
                      Metric Calculation
                    </h4>
                    <p className="text-sm text-gray-700">
                      Calculated three core metrics for each project: Execution
                      Index (timeline adherence), Financial Reliability (budget
                      risk assessment), and Transparency & Activity (data
                      completeness and reporting frequency).
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      5
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Contractor Aggregation
                    </h4>
                    <p className="text-sm text-gray-700">
                      Grouped all projects by contractor, calculated average
                      scores across their portfolio, and computed the weighted
                      Better Builder Score (BBS) for final rankings.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      6
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Results Storage
                    </h4>
                    <p className="text-sm text-gray-700">
                      Stored final contractor rankings in the{" "}
                      <code>contractor_rankings</code> table with BBS scores,
                      component breakdowns, and portfolio statistics for display
                      in the web interface.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-blue-50 p-4">
              <h4 className="mb-2 font-semibold text-gray-900">
                Key Processing Technologies
              </h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• <strong>Python & Pandas</strong>: Data manipulation and cleaning</li>
                <li>• <strong>Supabase PostgreSQL</strong>: Database storage and querying</li>
                <li>• <strong>PyArrow</strong>: Efficient Parquet file handling</li>
                <li>• <strong>Custom Python Scripts</strong>: Metric calculation and aggregation</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Privacy & Licensing */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-6"
        >
          {/* Privacy */}
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                <svg
                  className="h-5 w-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Personal and Sensitive Information
              </h2>
            </div>
            <p className="leading-relaxed text-gray-700">
              The dataset contains information about government contractors and
              public infrastructure projects. <strong>All information is from public
              government transparency portals.</strong> No personal information about
              private citizens is included.
            </p>
          </div>

          {/* Social Impact */}
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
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
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Social Impact
              </h2>
            </div>
            <p className="leading-relaxed text-gray-700">
              This dataset supports government transparency and accountability by
              making infrastructure project data accessible for analysis and
              monitoring. It enables citizens, researchers, and policymakers to
              evaluate contractor performance and ensure efficient use of public
              funds.
            </p>
          </div>

          {/* Licensing */}
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                <svg
                  className="h-5 w-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Licensing</h2>
            </div>
            <p className="mb-4 leading-relaxed text-gray-700">
              This dataset is licensed under the{" "}
              <strong>CC0 1.0 Universal license</strong>. This means you can
              copy, modify, distribute and perform the work, even for commercial
              purposes, all without asking permission.
            </p>
            <a
              href="https://creativecommons.org/publicdomain/zero/1.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
            >
              Learn more about CC0 1.0
              <svg
                className="ml-1 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>

          {/* Contributions */}
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                <svg
                  className="h-5 w-5 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Contributions & Credits
              </h2>
            </div>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Data Source:</strong> Philippine Department of Public
                Works and Highways (DPWH) Transparency Portal
              </p>
              <p>
                <strong>Dataset Provider:</strong> Thank you to{" "}
                <a
                  href="https://data.bettergov.ph"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800"
                >
                  Open Data Portal by BetterGov.ph
                </a>{" "}
                for providing this dataset and making government data accessible
                for research and analysis.
              </p>
              <p>
                <strong>Special Thanks:</strong> To{" "}
                <a
                  href="https://github.com/csiiiv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800"
                >
                  @csiiiv
                </a>{" "}
                for developing the{" "}
                <code className="rounded bg-gray-100 px-2 py-1 text-sm">
                  dpwh-transparency-data-api-scraper
                </code>{" "}
                tool that enabled systematic data collection from the DPWH
                Transparency API.
              </p>
              <p>
                Dataset compiled and formatted for research and analysis
                purposes to support government accountability and transparency
                initiatives.
              </p>
            </div>
          </div>

          {/* Current Limitation Disclaimer */}
          <div className="rounded-lg border-2 border-yellow-200 bg-yellow-50 p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-200">
                <svg
                  className="h-5 w-5 text-yellow-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Current Limitations
              </h2>
            </div>
            <p className="leading-relaxed text-gray-800">
              <strong>Please note:</strong> This website currently analyzes{" "}
              <strong>DPWH projects only</strong>, as this is the only dataset
              we have access to at this time. As we gain access to additional
              datasets from other government agencies and infrastructure
              programs, we will expand our analysis and update the contractor
              rankings accordingly. We are committed to providing comprehensive
              contractor performance metrics as more data becomes available.
            </p>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
