"use client";

import { SlidersHorizontal, Star } from "lucide-react";
import { cities, collegeTypes } from "@/data/colleges";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { CollegeFilters, CollegeType } from "@/types/college";

export function FilterSidebar({
  filters,
  onChange,
  onReset,
}: {
  filters: Required<Pick<CollegeFilters, "city" | "type" | "maxFees" | "minRating">>;
  onChange: (filters: Partial<CollegeFilters>) => void;
  onReset: () => void;
}) {
  return (
    <Card className="sticky top-24 p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
        <SlidersHorizontal className="h-4 w-4 text-blue-600" />
        Filters
      </div>

      <FilterGroup label="City">
        <div className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => onChange({ city })}
              className={cn(
                "rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600 transition hover:border-blue-200 hover:bg-blue-50",
                filters.city === city && "border-blue-200 bg-blue-50 text-blue-700",
              )}
            >
              {city}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="College type">
        <div className="grid grid-cols-2 gap-2">
          {collegeTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onChange({ type: type as CollegeType | "All" })}
              className={cn(
                "rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-600 transition hover:border-blue-200 hover:bg-blue-50",
                filters.type === type && "border-blue-200 bg-blue-50 text-blue-700",
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label={`Max fees: INR ${filters.maxFees}L`}>
        <input
          type="range"
          min={1}
          max={25}
          step={0.5}
          value={filters.maxFees}
          onChange={(event) => onChange({ maxFees: Number(event.target.value) })}
          className="w-full accent-blue-600"
        />
      </FilterGroup>

      <FilterGroup label="Minimum rating">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
            {filters.minRating}
          </span>
          <span>5.0</span>
        </div>
        <input
          type="range"
          min={0}
          max={5}
          step={0.5}
          value={filters.minRating}
          onChange={(event) => onChange({ minRating: Number(event.target.value) })}
          className="mt-2 w-full accent-blue-600"
        />
      </FilterGroup>

      <Button variant="outline" className="mt-6 w-full" onClick={onReset}>
        Reset filters
      </Button>
    </Card>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      {children}
    </div>
  );
}
