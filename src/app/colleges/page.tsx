"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, GitCompare, Grid3X3, List, SlidersHorizontal } from "lucide-react";
import { useAppState } from "@/app/providers";
import { CollegeCard } from "@/components/college/college-card";
import { FilterSidebar } from "@/components/college/filter-sidebar";
import { EmptyState } from "@/components/shared/empty-state";
import { SearchBar } from "@/components/shared/search-bar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import type { College, CollegeFilters } from "@/types/college";

type FilterState = Required<Pick<CollegeFilters, "city" | "type" | "maxFees" | "minRating">>;

const defaultFilters: FilterState = {
  city: "All",
  type: "All",
  maxFees: 25,
  minRating: 0,
};

export default function CollegesPage() {
  const { compareCollegeIds } = useAppState();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [sortBy, setSortBy] = useState<NonNullable<CollegeFilters["sortBy"]>>("ranking");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [colleges, setColleges] = useState<College[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const pageSize = 6;

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      sortBy,
      page: page.toString(),
      pageSize: pageSize.toString(),
    });

    if (query.trim()) params.set("query", query.trim());
    if (filters.city !== "All") params.set("city", filters.city);
    if (filters.type !== "All") params.set("type", filters.type);
    if (filters.maxFees) params.set("maxFees", filters.maxFees.toString());
    if (filters.minRating) params.set("minRating", filters.minRating.toString());

    async function loadColleges() {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/colleges?${params.toString()}`, { signal: controller.signal });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message ?? "Could not load colleges.");
        }

        setColleges(data.colleges ?? []);
        setTotal(data.total ?? 0);
        setTotalPages(data.totalPages ?? 1);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "Could not load colleges.");
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadColleges();

    return () => controller.abort();
  }, [filters, page, query, sortBy]);

  function updateFilters(nextFilters: Partial<FilterState>) {
    setFilters((current) => ({ ...current, ...nextFilters }));
    setPage(1);
  }

  function resetFilters() {
    setQuery("");
    setFilters(defaultFilters);
    setSortBy("ranking");
    setPage(1);
  }

  return (
    <section className="bg-slate-50 py-12">
      <div className="container-page">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">College finder</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">Explore colleges</h1>
            <p className="mt-2 text-slate-600">
              {total} colleges found from database-backed records.
            </p>
          </div>
          <Button variant="secondary" className="md:hidden" onClick={() => setShowFilters((value) => !value)}>
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>

        <Card className="mb-6 grid gap-3 p-3 md:grid-cols-[1fr_auto_auto]">
          <SearchBar value={query} onChange={(value) => { setQuery(value); setPage(1); }} />
          <select
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value as NonNullable<CollegeFilters["sortBy"]>);
              setPage(1);
            }}
            className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="ranking">Sort by ranking</option>
            <option value="rating">Sort by rating</option>
            <option value="fees">Sort by fees</option>
            <option value="placement">Sort by placement</option>
          </select>
          <div className="hidden rounded-xl border border-slate-200 bg-slate-50 p-1 md:flex">
            <button className={`rounded-lg p-2 ${view === "grid" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"}`} onClick={() => setView("grid")} aria-label="Grid view">
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button className={`rounded-lg p-2 ${view === "list" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"}`} onClick={() => setView("list")} aria-label="List view">
              <List className="h-4 w-4" />
            </button>
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className={showFilters ? "block" : "hidden lg:block"}>
            <FilterSidebar filters={filters} onChange={updateFilters} onReset={resetFilters} />
          </aside>

          <div>
            {isLoading ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <LoadingSkeleton key={index} className="h-[420px] rounded-2xl" />
                ))}
              </div>
            ) : error ? (
              <EmptyState
                title="Could not load colleges"
                description={error}
                action={<Button onClick={() => setPage(1)}>Try again</Button>}
              />
            ) : colleges.length === 0 ? (
              <EmptyState
                title="No colleges found"
                description="Try a different city, lower the rating, or clear your search."
                action={<Button onClick={resetFilters}>Reset filters</Button>}
              />
            ) : view === "grid" ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {colleges.map((college, index) => (
                  <CollegeCard key={college.id} college={college} index={index} />
                ))}
              </div>
            ) : (
              <div className="grid gap-4">
                {colleges.map((college) => (
                  <Card key={college.id} className="p-5">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center">
                      <div className="flex-1">
                        <p className="text-lg font-semibold text-slate-950">{college.name}</p>
                        <p className="mt-1 text-sm text-slate-500">{college.city}, {college.state}</p>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm text-slate-600">
                        <span>Rank #{college.ranking}</span>
                        <span>{college.placementRate}% placement</span>
                        <span>{college.averagePackage} LPA</span>
                      </div>
                      <Button asChild variant="secondary">
                        <Link href={`/colleges/${college.id}`}>Details</Link>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">Page {page} of {totalPages}</p>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                {compareCollegeIds.length > 0 ? (
                  <Button asChild>
                    <Link href="/compare">
                      <GitCompare className="h-4 w-4" />
                      Compare selected ({compareCollegeIds.length})
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                ) : (
                  <Button disabled title="Select colleges with the compare icon first">
                    <GitCompare className="h-4 w-4" />
                    Compare selected
                  </Button>
                )}
                <div className="flex gap-2">
                  <Button variant="secondary" disabled={page === 1 || isLoading} onClick={() => setPage((current) => current - 1)}>
                    Previous
                  </Button>
                  <Button variant="secondary" disabled={page === totalPages || isLoading} onClick={() => setPage((current) => current + 1)}>
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
