"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RankingItem from "@/components/ranking-item";

// Mock data - replace with actual data from Supabase
const mockData = [
  {
    contractId: "21FA0033",
    contractor: "ABC Construction Inc.",
    description: "CLUSTER 16-CONSTRUCTION/ REPLACEMENT/REHABILITATION OF BRIDGES",
    category: "Infrastructure",
    status: "Completed",
    budget: 50000000,
    amountPaid: 50000000,
    progress: 100,
    location_province: "Albay 1st DEO",
    location_region: "Region V",
  },
  {
    contractId: "21FA0034",
    contractor: "XYZ Builders Corp.",
    description: "CONSTRUCTION OF MISSING LINKS/NEW ROADS-TABACO-TIWI ROAD",
    category: "Roads",
    status: "On-Going",
    budget: 75000000,
    amountPaid: 45000000,
    progress: 60,
    location_province: "Albay 1st DEO",
    location_region: "Region V",
  },
  {
    contractId: "21GG0150",
    contractor: "DEF Engineering",
    description: "PREVENTIVE MAINTENANCE OF ROAD: CONCRETE REBLOCKING",
    category: "Maintenance",
    status: "On-Going",
    budget: 25000000,
    amountPaid: 20000000,
    progress: 80,
    location_province: "Iloilo 2nd DEO",
    location_region: "Region VI",
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [regionFilter, setRegionFilter] = useState("all");
  const [sortBy, setSortBy] = useState("budget-desc");

  // Filter and sort data
  const filteredData = mockData
    .filter((item) => {
      const matchesSearch =
        searchQuery === "" ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.contractor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.contractId.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      const matchesRegion =
        regionFilter === "all" || item.location_region === regionFilter;

      return matchesSearch && matchesStatus && matchesRegion;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "budget-desc":
          return b.budget - a.budget;
        case "budget-asc":
          return a.budget - b.budget;
        case "progress-desc":
          return b.progress - a.progress;
        case "progress-asc":
          return a.progress - b.progress;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            Philippines&apos; Contractor Rankings
          </h1>
          <p className="text-lg text-gray-600">
            Explore and see the rankings of contractors based on a curated metric
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4 rounded-lg bg-white p-6 shadow-sm">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search by project, contractor, or contract ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-3 pl-12 pr-4 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <svg
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Filters Row */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="Completed">Completed</option>
                <option value="On-Going">On-Going</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Region
              </label>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Regions</option>
                <option value="Region V">Region V</option>
                <option value="Region VI">Region VI</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="budget-desc">Budget (High to Low)</option>
                <option value="budget-asc">Budget (Low to High)</option>
                <option value="progress-desc">Progress (High to Low)</option>
                <option value="progress-asc">Progress (Low to High)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <motion.div
          className="mb-4 text-sm text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          Showing {filteredData.length} project{filteredData.length !== 1 && "s"}
        </motion.div>

        {/* Ranking List */}
        <AnimatePresence mode="popLayout">
          <motion.div
            className="space-y-4"
            layout
          >
            {filteredData.length > 0 ? (
              filteredData.map((item, index) => (
                <motion.div
                  key={item.contractId}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: {
                      duration: 0.4,
                      delay: index * 0.05,
                      ease: [0.25, 0.1, 0.25, 1]
                    }
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 0.95,
                    transition: { duration: 0.2 }
                  }}
                  transition={{
                    layout: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
                  }}
                >
                  <RankingItem rank={index + 1} {...item} />
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="rounded-lg bg-white p-12 text-center shadow-sm"
              >
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  No projects found
                </h3>
                <p className="mt-2 text-gray-600">
                  Try adjusting your search or filter criteria
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

