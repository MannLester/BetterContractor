"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RankingItem from "@/components/ranking-item";
import { supabase } from "@/lib/supabase";

interface ContractorRanking {
  id: number;
  contractor: string;
  execution_index: number;
  financial_integrity: number;
  transparency: number;
  bbs: number;
  ranking: number;
  stats: {
    projects_tracked: number;
    total_portfolio_value: number;
  };
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("ranking-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [contractors, setContractors] = useState<ContractorRanking[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  
  const itemsPerPage = 10;

  // Fetch contractors from Supabase
  useEffect(() => {
    async function fetchContractors() {
      setLoading(true);
      try {
        // Get total count
        const { count } = await supabase
          .from('contractor_rankings')
          .select('*', { count: 'exact', head: true });
        
        setTotalCount(count || 0);

        // Determine sort column and order
        let orderColumn = 'ranking';
        let ascending = true;
        
        switch (sortBy) {
          case 'ranking-asc':
            orderColumn = 'ranking';
            ascending = true;
            break;
          case 'projects-desc':
            orderColumn = 'stats->projects_tracked';
            ascending = false;
            break;
          case 'projects-asc':
            orderColumn = 'stats->projects_tracked';
            ascending = true;
            break;
          case 'budget-desc':
            orderColumn = 'stats->total_portfolio_value';
            ascending = false;
            break;
          case 'budget-asc':
            orderColumn = 'stats->total_portfolio_value';
            ascending = true;
            break;
        }

        // Build query
        let query = supabase
          .from('contractor_rankings')
          .select('*')
          .order(orderColumn, { ascending });

        // Apply search filter
        if (searchQuery) {
          query = query.ilike('contractor', `%${searchQuery}%`);
        }

        // Apply pagination
        const from = (currentPage - 1) * itemsPerPage;
        const to = from + itemsPerPage - 1;
        query = query.range(from, to);

        const { data, error } = await query;

        if (error) throw error;
        setContractors(data || []);
      } catch (error) {
        console.error('Error fetching contractors:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchContractors();
  }, [searchQuery, sortBy, currentPage]);

  const totalPages = Math.ceil(totalCount / itemsPerPage);


  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            Philippines&apos; Contractor Performance Assessment
          </h1>
          <p className="text-lg text-gray-600">
            Assessed by Better Builder Score (BBS) - measuring execution, reliability, and transparency based on public data
          </p>
          <div className="mt-4 rounded-lg bg-yellow-50 border border-yellow-200 p-4">
            <p className="text-sm text-gray-700">
              <strong>Disclaimer:</strong> This assessment is based solely on publicly available government data. 
              It is provided for informational purposes only and does not constitute an endorsement, recommendation, 
              or guarantee of any contractor&apos;s future performance. Users should conduct their own due diligence.
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4 rounded-lg bg-white p-6 shadow-sm">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search contractors..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // Reset to page 1 on search
              }}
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

          {/* Sort */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ranking-asc">Ranking (Best First)</option>
                <option value="projects-desc">Number of Projects (High to Low)</option>
                <option value="projects-asc">Number of Projects (Low to High)</option>
                <option value="budget-desc">Total Budget (High to Low)</option>
                <option value="budget-asc">Total Budget (Low to High)</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <div className="text-sm text-gray-600">
                <span className="font-semibold">{totalCount.toLocaleString()}</span> contractors ranked
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          </div>
        ) : (
          <>
            {/* Results Count */}
            <motion.div
              className="mb-4 text-sm text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              Showing {contractors.length} contractor{contractors.length !== 1 && "s"} 
              {searchQuery && ` matching "${searchQuery}"`}
            </motion.div>

            {/* Ranking List */}
            <AnimatePresence mode="popLayout">
              <motion.div className="space-y-4" layout>
                {contractors.length > 0 ? (
                  contractors.map((contractor, index) => (
                    <motion.div
                      key={contractor.id}
                      layout
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          duration: 0.4,
                          delay: index * 0.05,
                          ease: [0.25, 0.1, 0.25, 1],
                        },
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.95,
                        transition: { duration: 0.2 },
                      }}
                      transition={{
                        layout: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
                      }}
                    >
                      <RankingItem
                        id={contractor.id}
                        rank={contractor.ranking}
                        contractor={contractor.contractor}
                        bbs={contractor.bbs}
                        execution_index={contractor.execution_index}
                        financial_integrity={contractor.financial_integrity}
                        transparency={contractor.transparency}
                        stats={contractor.stats}
                      />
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
                      No contractors found
                    </h3>
                    <p className="mt-2 text-gray-600">
                      Try adjusting your search criteria
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                
                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, i) => {
                    const page = i + 1;
                    // Show first, last, current, and pages around current
                    if (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`rounded-lg px-4 py-2 text-sm font-medium ${
                            currentPage === page
                              ? "bg-blue-600 text-white"
                              : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    } else if (
                      page === currentPage - 2 ||
                      page === currentPage + 2
                    ) {
                      return (
                        <span key={page} className="px-2 text-gray-500">
                          ...
                        </span>
                      );
                    }
                    return null;
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

