"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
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

interface Project {
  contractId: string;
  description: string;
  category: string;
  componentCategories: string;
  status: string;
  budget: number;
  amountPaid: number;
  progress: number;
  contractor: string;
  startDate: string;
  completionDate: string;
  infraYear: string;
  programName: string;
  sourceOfFunds: string;
  isLive: boolean;
  latitude: number;
  longitude: number;
  reportCount: number;
  location_province: string;
  location_region: string;
}

// Critical fields for transparency calculation
const TRANSPARENCY_FIELDS = [
  { key: "description", label: "Description" },
  { key: "category", label: "Category" },
  { key: "budget", label: "Budget" },
  { key: "startDate", label: "Start Date" },
  { key: "completionDate", label: "Completion Date" },
  { key: "sourceOfFunds", label: "Source of Funds" },
  { key: "location_province", label: "Province" },
  { key: "programName", label: "Program Name" },
];

type TabType = "overview" | "projects" | "metrics";

export default function ContractorDetailPage() {
  const params = useParams();
  const contractorId = params.id as string;

  const [contractor, setContractor] = useState<ContractorRanking | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  // Fetch contractor details
  useEffect(() => {
    async function fetchContractor() {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("contractor_rankings")
          .select("*")
          .eq("id", contractorId)
          .single();

        if (error) throw error;
        setContractor(data);

        // Fetch projects for this contractor
        if (data?.contractor) {
          setProjectsLoading(true);
          const { data: projectsData, error: projectsError } = await supabase
            .from("dpwh_projects")
            .select("*")
            .eq("contractor", data.contractor)
            .order("startDate", { ascending: false });

          if (projectsError) throw projectsError;
          setProjects(projectsData || []);
          setProjectsLoading(false);
        }
      } catch (error) {
        console.error("Error fetching contractor:", error);
      } finally {
        setLoading(false);
      }
    }

    if (contractorId) {
      fetchContractor();
    }
  }, [contractorId]);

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
      case "terminated":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Calculate field completeness across all projects
  const getFieldCompleteness = () => {
    const fieldStats: Record<string, { filled: number; total: number }> = {};

    TRANSPARENCY_FIELDS.forEach((field) => {
      fieldStats[field.key] = { filled: 0, total: projects.length };
    });

    projects.forEach((project) => {
      TRANSPARENCY_FIELDS.forEach((field) => {
        const value = project[field.key as keyof Project];
        if (value !== null && value !== undefined && String(value).trim() !== "") {
          fieldStats[field.key].filled++;
        }
      });
    });

    return fieldStats;
  };

  // Calculate execution metrics for each project
  const getExecutionMetrics = () => {
    const metrics: {
      onSchedule: { count: number; budget: number; projects: Project[] };
      behind: { count: number; budget: number; projects: Project[] };
      terminated: { count: number; budget: number; projects: Project[] };
      noData: { count: number; budget: number; projects: Project[] };
    } = {
      onSchedule: { count: 0, budget: 0, projects: [] },
      behind: { count: 0, budget: 0, projects: [] },
      terminated: { count: 0, budget: 0, projects: [] },
      noData: { count: 0, budget: 0, projects: [] },
    };

    const projectScores: { project: Project; score: number; spr: number; timeRatio: number; expectedProgress: number }[] = [];

    projects.forEach((project) => {
      const budget = project.budget || 0;
      const status = project.status?.toLowerCase() || "";

      if (status === "terminated" || status === "rescinded") {
        metrics.terminated.count++;
        metrics.terminated.budget += budget;
        metrics.terminated.projects.push(project);
        projectScores.push({ project, score: 0, spr: 0, timeRatio: 0, expectedProgress: 0 });
        return;
      }

      if (!project.startDate || !project.completionDate) {
        metrics.noData.count++;
        metrics.noData.budget += budget;
        metrics.noData.projects.push(project);
        projectScores.push({ project, score: project.progress || 0, spr: 0, timeRatio: 0, expectedProgress: 0 });
        return;
      }

      const startDate = new Date(project.startDate);
      const endDate = new Date(project.completionDate);
      const currentDate = new Date();

      const totalDuration = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
      const elapsedDays = (currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
      const timeRatio = Math.max(0, Math.min(1, totalDuration > 0 ? elapsedDays / totalDuration : 0));

      const progressDecimal = (project.progress || 0) / 100;
      const spr = timeRatio === 0 ? 1 : progressDecimal / timeRatio;
      const expectedProgress = timeRatio * 100;
      const score = spr >= 1 ? 100 : spr * 100;

      projectScores.push({ project, score, spr, timeRatio, expectedProgress });

      if (spr >= 1) {
        metrics.onSchedule.count++;
        metrics.onSchedule.budget += budget;
        metrics.onSchedule.projects.push(project);
      } else {
        metrics.behind.count++;
        metrics.behind.budget += budget;
        metrics.behind.projects.push(project);
      }
    });

    return { metrics, projectScores };
  };

  // Calculate financial reliability metrics
  const getFinancialMetrics = () => {
    const metrics: {
      healthy: { count: number; budget: number; projects: Project[] };
      delayed: { count: number; budget: number; projects: Project[] };
      terminated: { count: number; budget: number; projects: Project[] };
    } = {
      healthy: { count: 0, budget: 0, projects: [] },
      delayed: { count: 0, budget: 0, projects: [] },
      terminated: { count: 0, budget: 0, projects: [] },
    };

    projects.forEach((project) => {
      const budget = project.budget || 0;
      const status = project.status?.toLowerCase() || "";

      if (status === "terminated" || status === "rescinded") {
        metrics.terminated.count++;
        metrics.terminated.budget += budget;
        metrics.terminated.projects.push(project);
        return;
      }

      // Check if delayed (>10% behind expected progress)
      if (project.startDate && project.completionDate) {
        const startDate = new Date(project.startDate);
        const endDate = new Date(project.completionDate);
        const currentDate = new Date();

        const totalDuration = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
        const elapsedDays = (currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
        const timeRatio = Math.max(0, Math.min(1, totalDuration > 0 ? elapsedDays / totalDuration : 0));

        const expectedProgress = timeRatio * 100;
        const isDelayed = (project.progress || 0) < expectedProgress - 10;

        if (isDelayed) {
          metrics.delayed.count++;
          metrics.delayed.budget += budget;
          metrics.delayed.projects.push(project);
        } else {
          metrics.healthy.count++;
          metrics.healthy.budget += budget;
          metrics.healthy.projects.push(project);
        }
      } else {
        // No date data - assume healthy
        metrics.healthy.count++;
        metrics.healthy.budget += budget;
        metrics.healthy.projects.push(project);
      }
    });

    const totalBudget = metrics.healthy.budget + metrics.delayed.budget + metrics.terminated.budget;
    const atRiskBudget = metrics.delayed.budget + metrics.terminated.budget;

    return { metrics, totalBudget, atRiskBudget };
  };

  // Calculate average report ratio
  const getAverageReportRatio = () => {
    if (projects.length === 0) return 0;

    let totalRatio = 0;
    let validProjects = 0;

    projects.forEach((project) => {
      if (project.startDate && project.completionDate) {
        const start = new Date(project.startDate);
        const end = new Date(project.completionDate);
        const durationDays = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
        const durationMonths = Math.max(1, durationDays / 30);
        const reportCount = project.reportCount || 0;
        const ratio = Math.min(reportCount / durationMonths, 1);
        totalRatio += ratio;
        validProjects++;
      }
    });

    return validProjects > 0 ? totalRatio / validProjects : 0;
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!contractor) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-900">Contractor not found</h1>
        <Link href="/" className="mt-4 text-blue-600 hover:text-blue-800">
          Back to Rankings
        </Link>
      </div>
    );
  }

  const fieldCompleteness = getFieldCompleteness();
  const avgReportRatio = getAverageReportRatio();

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 py-6 sm:px-6 sm:py-8">
        {/* Back Button */}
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

        {/* Contractor Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 rounded-lg bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                {contractor.ranking}
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  {contractor.contractor}
                </h1>
                <p className="text-sm text-gray-600">
                  Rank #{contractor.ranking} of all contractors
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-2 text-center">
                <div className="text-xs font-medium text-blue-600">BBS Score</div>
                <div className="text-2xl font-bold text-blue-700">
                  {contractor.bbs.toFixed(1)}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("overview")}
              className={`whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
                activeTab === "overview"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              Data Overview
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className={`whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
                activeTab === "projects"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              Projects ({projects.length})
            </button>
            <button
              onClick={() => setActiveTab("metrics")}
              className={`whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
                activeTab === "metrics"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              Metric Breakdown
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Data Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Summary Stats */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="text-sm font-medium text-gray-500">Total Projects</div>
                  <div className="mt-1 text-2xl font-bold text-gray-900">
                    {contractor.stats.projects_tracked}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="text-sm font-medium text-gray-500">Portfolio Value</div>
                  <div className="mt-1 text-2xl font-bold text-gray-900">
                    {formatCurrency(contractor.stats.total_portfolio_value)}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="text-sm font-medium text-gray-500">Avg Budget/Project</div>
                  <div className="mt-1 text-2xl font-bold text-gray-900">
                    {formatCurrency(
                      contractor.stats.total_portfolio_value / contractor.stats.projects_tracked
                    )}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="text-sm font-medium text-gray-500">BBS Score</div>
                  <div className="mt-1 text-2xl font-bold text-blue-600">
                    {contractor.bbs.toFixed(1)}/100
                  </div>
                </div>
              </div>

              {/* Score Overview */}
              <div className="rounded-lg bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold text-gray-900">Score Overview</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg bg-indigo-50 p-4">
                    <div className="text-sm font-medium text-indigo-600">Execution Index</div>
                    <div className="mt-1 text-3xl font-bold text-indigo-700">
                      {contractor.execution_index.toFixed(1)}
                    </div>
                    <div className="mt-1 text-xs text-indigo-600">50% weight</div>
                  </div>
                  <div className="rounded-lg bg-green-50 p-4">
                    <div className="text-sm font-medium text-green-600">Financial Reliability</div>
                    <div className="mt-1 text-3xl font-bold text-green-700">
                      {contractor.financial_integrity.toFixed(1)}
                    </div>
                    <div className="mt-1 text-xs text-green-600">30% weight</div>
                  </div>
                  <div className="rounded-lg bg-purple-50 p-4">
                    <div className="text-sm font-medium text-purple-600">Transparency & Activity</div>
                    <div className="mt-1 text-3xl font-bold text-purple-700">
                      {contractor.transparency.toFixed(1)}
                    </div>
                    <div className="mt-1 text-xs text-purple-600">20% weight</div>
                  </div>
                </div>
              </div>

              {/* Project Status Distribution */}
              <div className="rounded-lg bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold text-gray-900">Project Status Distribution</h2>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(
                    projects.reduce((acc, p) => {
                      const status = p.status || "Unknown";
                      acc[status] = (acc[status] || 0) + 1;
                      return acc;
                    }, {} as Record<string, number>)
                  ).map(([status, count]) => (
                    <div
                      key={status}
                      className={`rounded-lg px-4 py-2 ${getStatusColor(status)}`}
                    >
                      <span className="font-medium">{status}</span>
                      <span className="ml-2">({count})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === "projects" && (
            <div className="space-y-4">
              {projectsLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
                </div>
              ) : projects.length > 0 ? (
                projects.map((project, index) => (
                  <motion.div
                    key={project.contractId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6"
                  >
                    <div className="space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="mb-1 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-medium text-gray-500">
                              {project.contractId}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(
                                project.status
                              )}`}
                            >
                              {project.status || "Unknown"}
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
                            {project.description || "No description available"}
                          </h3>
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                          <span className="text-gray-500">Budget:</span>{" "}
                          <span className="font-medium text-gray-900">
                            {formatCurrency(project.budget)}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">Progress:</span>{" "}
                          <span className="font-medium text-gray-900">
                            {project.progress?.toFixed(1) || 0}%
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">Start:</span>{" "}
                          <span className="font-medium text-gray-900">
                            {formatDate(project.startDate)}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">Completion:</span>{" "}
                          <span className="font-medium text-gray-900">
                            {formatDate(project.completionDate)}
                          </span>
                        </div>
                      </div>

                      {/* Location & Category */}
                      <div className="flex flex-wrap gap-2 text-xs">
                        {project.category && (
                          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-700">
                            {project.category}
                          </span>
                        )}
                        {project.location_province && (
                          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-700">
                            📍 {project.location_province}
                          </span>
                        )}
                        {project.location_region && (
                          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-700">
                            {project.location_region}
                          </span>
                        )}
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-2">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                          <div
                            className="h-full rounded-full bg-blue-600 transition-all"
                            style={{ width: `${Math.min(project.progress || 0, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="rounded-lg bg-white p-12 text-center shadow-sm">
                  <p className="text-gray-600">No projects found for this contractor.</p>
                </div>
              )}
            </div>
          )}

          {/* Metric Breakdown Tab */}
          {activeTab === "metrics" && (
            <div className="space-y-6">
              {/* Execution Index Breakdown */}
              {(() => {
                const { metrics: execMetrics, projectScores } = getExecutionMetrics();
                return (
                  <div className="rounded-lg bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100">
                        <svg
                          className="h-5 w-5 text-indigo-600"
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
                        <h2 className="text-lg font-semibold text-gray-900">Execution Index</h2>
                        <p className="text-sm text-gray-500">50% weight in BBS</p>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="text-2xl font-bold text-indigo-600">
                          {contractor.execution_index.toFixed(1)}
                        </div>
                        <div className="text-xs text-gray-500">out of 100</div>
                      </div>
                    </div>

                    {/* Overall Progress Bar */}
                    <div className="mb-4 rounded-lg bg-indigo-50 p-4">
                      <div className="mb-2 text-sm font-medium text-indigo-800">
                        Average Schedule Performance Ratio
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-indigo-200">
                        <div
                          className="h-full rounded-full bg-indigo-600"
                          style={{ width: `${contractor.execution_index}%` }}
                        />
                      </div>
                    </div>

                    {/* Project Status Breakdown */}
                    <div className="mb-4">
                      <h3 className="mb-3 text-sm font-medium text-gray-700">Project Schedule Status</h3>
                      <div className="grid gap-3 sm:grid-cols-4">
                        <div className="rounded-lg border border-green-200 bg-green-50 p-3">
                          <div className="text-2xl font-bold text-green-700">{execMetrics.onSchedule.count}</div>
                          <div className="text-xs text-green-600">On/Ahead Schedule</div>
                          <div className="mt-1 text-xs text-green-700">{formatCurrency(execMetrics.onSchedule.budget)}</div>
                        </div>
                        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-3">
                          <div className="text-2xl font-bold text-yellow-700">{execMetrics.behind.count}</div>
                          <div className="text-xs text-yellow-600">Behind Schedule</div>
                          <div className="mt-1 text-xs text-yellow-700">{formatCurrency(execMetrics.behind.budget)}</div>
                        </div>
                        <div className="rounded-lg border border-red-200 bg-red-50 p-3">
                          <div className="text-2xl font-bold text-red-700">{execMetrics.terminated.count}</div>
                          <div className="text-xs text-red-600">Terminated</div>
                          <div className="mt-1 text-xs text-red-700">{formatCurrency(execMetrics.terminated.budget)}</div>
                        </div>
                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="text-2xl font-bold text-gray-700">{execMetrics.noData.count}</div>
                          <div className="text-xs text-gray-600">No Date Data</div>
                          <div className="mt-1 text-xs text-gray-700">{formatCurrency(execMetrics.noData.budget)}</div>
                        </div>
                      </div>
                    </div>

                    {/* Per-Project SPR Breakdown */}
                    <div>
                      <h3 className="mb-3 text-sm font-medium text-gray-700">Per-Project Schedule Performance</h3>
                      <div className="max-h-64 overflow-y-auto rounded-lg border border-gray-200">
                        <table className="w-full text-sm">
                          <thead className="sticky top-0 bg-gray-50">
                            <tr className="border-b border-gray-200">
                              <th className="px-3 py-2 text-left font-medium text-gray-500">Project</th>
                              <th className="px-3 py-2 text-center font-medium text-gray-500">Progress</th>
                              <th className="px-3 py-2 text-center font-medium text-gray-500">Expected</th>
                              <th className="px-3 py-2 text-center font-medium text-gray-500">SPR</th>
                              <th className="px-3 py-2 text-right font-medium text-gray-500">Score</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {projectScores.slice(0, 20).map(({ project, score, spr, expectedProgress }) => (
                              <tr key={project.contractId} className="hover:bg-gray-50">
                                <td className="px-3 py-2 text-gray-900">
                                  <div className="max-w-[200px] truncate" title={project.description}>
                                    {project.contractId}
                                  </div>
                                </td>
                                <td className="px-3 py-2 text-center text-gray-700">
                                  {(project.progress || 0).toFixed(1)}%
                                </td>
                                <td className="px-3 py-2 text-center text-gray-500">
                                  {expectedProgress > 0 ? `${expectedProgress.toFixed(1)}%` : "N/A"}
                                </td>
                                <td className="px-3 py-2 text-center">
                                  <span className={`rounded px-1.5 py-0.5 text-xs font-medium ${
                                    spr >= 1 ? "bg-green-100 text-green-700" :
                                    spr >= 0.8 ? "bg-yellow-100 text-yellow-700" :
                                    "bg-red-100 text-red-700"
                                  }`}>
                                    {spr > 0 ? spr.toFixed(2) : "N/A"}
                                  </span>
                                </td>
                                <td className="px-3 py-2 text-right font-medium text-indigo-600">
                                  {score.toFixed(1)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {projectScores.length > 20 && (
                          <div className="border-t border-gray-200 bg-gray-50 px-3 py-2 text-center text-xs text-gray-500">
                            Showing 20 of {projectScores.length} projects
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Financial Reliability Breakdown */}
              {(() => {
                const { metrics: finMetrics, totalBudget, atRiskBudget } = getFinancialMetrics();
                const healthyPercent = totalBudget > 0 ? (finMetrics.healthy.budget / totalBudget) * 100 : 100;
                const delayedPercent = totalBudget > 0 ? (finMetrics.delayed.budget / totalBudget) * 100 : 0;
                const terminatedPercent = totalBudget > 0 ? (finMetrics.terminated.budget / totalBudget) * 100 : 0;

                return (
                  <div className="rounded-lg bg-white p-6 shadow-sm">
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
                            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">Financial Reliability</h2>
                        <p className="text-sm text-gray-500">30% weight in BBS</p>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {contractor.financial_integrity.toFixed(1)}
                        </div>
                        <div className="text-xs text-gray-500">out of 100</div>
                      </div>
                    </div>

                    {/* Budget Distribution Bar */}
                    <div className="mb-4 rounded-lg bg-green-50 p-4">
                      <div className="mb-2 text-sm font-medium text-green-800">
                        Portfolio Budget Distribution
                      </div>
                      <div className="mb-2 h-4 w-full overflow-hidden rounded-full bg-gray-200 flex">
                        <div
                          className="h-full bg-green-500"
                          style={{ width: `${healthyPercent}%` }}
                          title={`Healthy: ${formatCurrency(finMetrics.healthy.budget)}`}
                        />
                        <div
                          className="h-full bg-yellow-500"
                          style={{ width: `${delayedPercent}%` }}
                          title={`Delayed: ${formatCurrency(finMetrics.delayed.budget)}`}
                        />
                        <div
                          className="h-full bg-red-500"
                          style={{ width: `${terminatedPercent}%` }}
                          title={`Terminated: ${formatCurrency(finMetrics.terminated.budget)}`}
                        />
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs">
                        <div className="flex items-center gap-1">
                          <span className="h-3 w-3 rounded-full bg-green-500"></span>
                          <span className="text-gray-600">Healthy ({healthyPercent.toFixed(1)}%)</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                          <span className="text-gray-600">Delayed ({delayedPercent.toFixed(1)}%)</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="h-3 w-3 rounded-full bg-red-500"></span>
                          <span className="text-gray-600">Terminated ({terminatedPercent.toFixed(1)}%)</span>
                        </div>
                      </div>
                    </div>

                    {/* Budget Breakdown Cards */}
                    <div className="mb-4">
                      <h3 className="mb-3 text-sm font-medium text-gray-700">Budget Risk Analysis</h3>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                          <div className="flex items-center justify-between">
                            <div className="text-xs font-medium text-green-600">Healthy Budget</div>
                            <div className="text-xs text-green-500">{finMetrics.healthy.count} projects</div>
                          </div>
                          <div className="mt-1 text-xl font-bold text-green-700">
                            {formatCurrency(finMetrics.healthy.budget)}
                          </div>
                          <div className="mt-1 text-xs text-green-600">
                            Not at risk
                          </div>
                        </div>
                        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                          <div className="flex items-center justify-between">
                            <div className="text-xs font-medium text-yellow-600">Delayed Budget</div>
                            <div className="text-xs text-yellow-500">{finMetrics.delayed.count} projects</div>
                          </div>
                          <div className="mt-1 text-xl font-bold text-yellow-700">
                            {formatCurrency(finMetrics.delayed.budget)}
                          </div>
                          <div className="mt-1 text-xs text-yellow-600">
                            &gt;10% behind schedule
                          </div>
                        </div>
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                          <div className="flex items-center justify-between">
                            <div className="text-xs font-medium text-red-600">Terminated Budget</div>
                            <div className="text-xs text-red-500">{finMetrics.terminated.count} projects</div>
                          </div>
                          <div className="mt-1 text-xl font-bold text-red-700">
                            {formatCurrency(finMetrics.terminated.budget)}
                          </div>
                          <div className="mt-1 text-xs text-red-600">
                            Project cancelled
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <div className="text-xs text-gray-500">Total Portfolio Value</div>
                          <div className="text-lg font-bold text-gray-900">{formatCurrency(totalBudget)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">At Risk Budget</div>
                          <div className="text-lg font-bold text-red-600">{formatCurrency(atRiskBudget)}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Transparency & Activity Breakdown */}
              <div className="rounded-lg bg-white p-6 shadow-sm">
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
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Transparency & Activity</h2>
                    <p className="text-sm text-gray-500">20% weight in BBS</p>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-2xl font-bold text-purple-600">
                      {contractor.transparency.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-500">out of 100</div>
                  </div>
                </div>

                {/* Data Completeness Section */}
                <div className="mb-4 rounded-lg bg-purple-50 p-4">
                  <div className="mb-3 text-sm font-medium text-purple-800">
                    Data Completeness (60 points max)
                  </div>
                  <div className="space-y-2">
                    {TRANSPARENCY_FIELDS.map((field) => {
                      const stats = fieldCompleteness[field.key];
                      const percentage = stats ? (stats.filled / stats.total) * 100 : 0;
                      const isMissing = stats && stats.filled < stats.total;

                      return (
                        <div key={field.key} className="flex items-center gap-3">
                          <div className="w-32 text-xs text-gray-700">{field.label}</div>
                          <div className="flex-1">
                            <div className="h-2 w-full overflow-hidden rounded-full bg-purple-200">
                              <div
                                className={`h-full rounded-full ${
                                  percentage === 100 ? "bg-green-500" : "bg-purple-600"
                                }`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                          <div className="w-20 text-right text-xs">
                            {stats ? (
                              <span
                                className={
                                  isMissing ? "font-medium text-red-600" : "text-green-600"
                                }
                              >
                                {stats.filled}/{stats.total}
                              </span>
                            ) : (
                              "0/0"
                            )}
                          </div>
                          {isMissing && (
                            <span className="text-xs text-red-500">⚠</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Activity Metric Section */}
                <div className="rounded-lg bg-purple-50 p-4">
                  <div className="mb-2 text-sm font-medium text-purple-800">
                    Activity Metric (40 points max)
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-xs text-gray-700">Avg Report Ratio</div>
                    <div className="flex-1">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-purple-200">
                        <div
                          className="h-full rounded-full bg-purple-600"
                          style={{ width: `${avgReportRatio * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-gray-700">
                      {(avgReportRatio * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-purple-700">
                    Average reports per month across all projects
                  </div>
                </div>
              </div>

              {/* Missing Fields Summary */}
              {projects.length > 0 && (
                <div className="rounded-lg bg-white p-6 shadow-sm">
                  <h2 className="mb-4 text-lg font-semibold text-gray-900">
                    Missing Data Summary
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="pb-2 text-left font-medium text-gray-500">Field</th>
                          <th className="pb-2 text-center font-medium text-gray-500">Filled</th>
                          <th className="pb-2 text-center font-medium text-gray-500">Missing</th>
                          <th className="pb-2 text-right font-medium text-gray-500">Rate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {TRANSPARENCY_FIELDS.map((field) => {
                          const stats = fieldCompleteness[field.key];
                          const missing = stats ? stats.total - stats.filled : 0;
                          const rate = stats ? (stats.filled / stats.total) * 100 : 0;

                          return (
                            <tr key={field.key}>
                              <td className="py-2 text-gray-900">{field.label}</td>
                              <td className="py-2 text-center text-green-600">
                                {stats?.filled || 0}
                              </td>
                              <td className="py-2 text-center text-red-600">
                                {missing > 0 ? missing : "-"}
                              </td>
                              <td className="py-2 text-right">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                                    rate === 100
                                      ? "bg-green-100 text-green-800"
                                      : rate >= 80
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-red-100 text-red-800"
                                  }`}
                                >
                                  {rate.toFixed(0)}%
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
