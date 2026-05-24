"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GitCompare, Plus } from "lucide-react";
import { useAppState } from "@/app/providers";
import { CompareTable } from "@/components/compare/compare-table";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { College } from "@/types/college";

export default function ComparePage() {
  const { compareCollegeIds, clearCompare, toggleCompareCollege } = useAppState();
  const [colleges, setColleges] = useState<College[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadColleges() {
      const response = await fetch("/api/colleges?pageSize=24");
      const data = await response.json();
      setColleges(data.colleges ?? []);
      setIsLoading(false);
    }

    loadColleges();
  }, []);

  const selectedColleges = compareCollegeIds
    .map((id) => colleges.find((college) => college.id === id))
    .filter((college): college is College => Boolean(college))
    .slice(0, 3);

  const suggestions = colleges.filter((college) => !compareCollegeIds.includes(college.id)).slice(0, 4);

  return (
    <section className="bg-slate-50 py-12">
      <div className="container-page">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
              <GitCompare className="h-4 w-4" />
              Compare
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">Compare colleges side-by-side</h1>
            <p className="mt-2 text-slate-600">Add up to 3 colleges. Stronger values are highlighted automatically.</p>
          </div>
          {selectedColleges.length > 0 ? (
            <Button variant="secondary" onClick={clearCompare}>
              Clear comparison
            </Button>
          ) : null}
        </div>

        {isLoading ? (
          <Card className="h-80 animate-pulse bg-slate-100" />
        ) : selectedColleges.length === 0 ? (
          <EmptyState
            title="Start your comparison"
            description="Select colleges from the listing page and compare rankings, fees, placements, packages, and more."
            action={
              <Button asChild>
                <Link href="/colleges">Browse colleges</Link>
              </Button>
            }
          />
        ) : (
          <CompareTable colleges={selectedColleges} />
        )}

        {selectedColleges.length < 3 ? (
          <div className="mt-12">
            <div className="mb-4 flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-600" />
              <h2 className="text-lg font-semibold text-slate-950">Add another college</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {suggestions.map((college) => (
                <Card key={college.id} className="p-4">
                  <p className="font-semibold text-slate-950">{college.shortName}</p>
                  <p className="mt-1 text-sm text-slate-500">{college.city}</p>
                  <Button className="mt-4 w-full" variant="secondary" onClick={() => toggleCompareCollege(college.id)}>
                    Add to compare
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
