"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectItem from "@/components/project-item";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

interface Project {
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

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("contractId-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  
  // Filter states
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  
  // Available filter options
  const [categories, setCategories] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<string[]>([]);
  const [regions, setRegions] = useState<string[]>([]);

  const itemsPerPage = 10;

  // Fetch filter options from filter_options table
  useEffect(() => {
    async function fetchFilterOptions() {
      try {
        // Fetch all filter options in one query
        const { data: filterData } = await supabase
          .from("filter_options")
          .select("value, filter_group")
          .order("value");

        if (filterData) {
          // Group by filter_group
          const categoriesArr = filterData
            .filter((item) => item.filter_group === "category")
            .map((item) => item.value);
          
          const statusesArr = filterData
            .filter((item) => item.filter_group === "status")
            .map((item) => item.value);
          
          const regionsArr = filterData
            .filter((item) => item.filter_group === "location_region")
            .map((item) => item.value);

          setCategories(categoriesArr);
          setStatuses(statusesArr);
          setRegions(regionsArr);
        }
      } catch (error) {
        console.error("Error fetching filter options:", error);
      }
    }

    fetchFilterOptions();
  }, []);

  // Fetch projects from Supabase
  useEffect(() => {
    async function fetchProjects() {
      setLoading(true);
      try {
        // Determine sort column and order
        let orderColumn = "contractId";
        let ascending = true;

        switch (sortBy) {
          case "contractId-asc":
            orderColumn = "contractId";
            ascending = true;
            break;
          case "contractId-desc":
            orderColumn = "contractId";
            ascending = false;
            break;
          case "budget-desc":
            orderColumn = "budget";
            ascending = false;
            break;
          case "budget-asc":
            orderColumn = "budget";
            ascending = true;
            break;
          case "progress-desc":
            orderColumn = "progress";
            ascending = false;
            break;
          case "progress-asc":
            orderColumn = "progress";
            ascending = true;
            break;
        }

        // Build query for counting
        let countQuery = supabase
          .from("dpwh_projects")
          .select("*", { count: "exact", head: true });

        // Apply same filters to count query
        if (searchQuery) {
          countQuery = countQuery.or(
            `contractor.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`
          );
        }
        if (categoryFilter) {
          countQuery = countQuery.eq("category", categoryFilter);
        }
        if (statusFilter) {
          countQuery = countQuery.eq("status", statusFilter);
        }
        if (regionFilter) {
          countQuery = countQuery.eq("location_region", regionFilter);
        }

        // Get filtered count
        const { count } = await countQuery;
        setTotalCount(count || 0);

        // Build query
        let query = supabase
          .from("dpwh_projects")
          .select("*")
          .order(orderColumn, { ascending });

        // Apply search filter (searches in contractor and description)
        if (searchQuery) {
          query = query.or(
            `contractor.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`
          );
        }

        // Apply category filter
        if (categoryFilter) {
          query = query.eq("category", categoryFilter);
        }

        // Apply status filter
        if (statusFilter) {
          query = query.eq("status", statusFilter);
        }

        // Apply region filter
        if (regionFilter) {
          query = query.eq("location_region", regionFilter);
        }

        // Apply pagination
        const from = (currentPage - 1) * itemsPerPage;
        const to = from + itemsPerPage - 1;
        query = query.range(from, to);

        const { data, error } = await query;

        if (error) throw error;
        setProjects(data || []);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, [searchQuery, sortBy, currentPage, categoryFilter, statusFilter, regionFilter]);

  const totalPages = Math.ceil(totalCount / itemsPerPage);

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
            All Projects
          </h1>
          <p className="text-lg text-gray-600">
            Browse all DPWH infrastructure projects in our database
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by contractor or description..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // Reset to first page on search
              }}
              className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <svg
              className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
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
        </div>

        {/* Filters and Sort */}
        <div className="mb-6 space-y-3">
          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <label htmlFor="category" className="text-xs font-medium text-gray-900 sm:text-sm">
                Category:
              </label>
              <select
                id="category"
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="max-w-[110px] truncate rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:max-w-none sm:px-3 sm:text-sm"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <label htmlFor="status" className="text-xs font-medium text-gray-900 sm:text-sm">
                Status:
              </label>
              <select
                id="status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:px-3 sm:text-sm"
              >
                <option value="">All Statuses</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Region Filter */}
            <div className="flex items-center gap-2">
              <label htmlFor="region" className="text-xs font-medium text-gray-900 sm:text-sm">
                Region:
              </label>
              <select
                id="region"
                value={regionFilter}
                onChange={(e) => {
                  setRegionFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:px-3 sm:text-sm"
              >
                <option value="">All Regions</option>
                {regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sort Row */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-xs font-medium text-gray-900 sm:text-sm">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:px-3 sm:text-sm"
            >
              <option value="contractId-asc">Contract ID (A-Z)</option>
              <option value="contractId-desc">Contract ID (Z-A)</option>
              <option value="budget-desc">Budget (High to Low)</option>
              <option value="budget-asc">Budget (Low to High)</option>
              <option value="progress-desc">Progress (High to Low)</option>
              <option value="progress-asc">Progress (Low to High)</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4 text-sm text-gray-600">
          {loading ? (
            "Loading..."
          ) : (
            <>
              Showing {projects.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} -{" "}
              {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount}{" "}
              projects
            </>
          )}
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-lg bg-white p-12 text-center shadow-sm">
              <svg
                className="mx-auto mb-4 h-12 w-12 text-gray-400"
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
              <p className="text-lg font-medium text-gray-900">
                No projects found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {projects.map((project, index) => (
                <motion.div
                  key={project.contractId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <ProjectItem
                    contractId={project.contractId}
                    description={project.description}
                    contractor={project.contractor}
                    category={project.category}
                    status={project.status}
                    budget={project.budget}
                    amountPaid={project.amountPaid}
                    progress={project.progress}
                    startDate={project.startDate}
                    completionDate={project.completionDate}
                    location_province={project.location_province}
                    location_region={project.location_region}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`h-10 w-10 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === pageNum
                        ? "bg-blue-600 text-white"
                        : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
