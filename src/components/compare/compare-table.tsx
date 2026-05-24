"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Plus, X } from "lucide-react";
import { useAppState } from "@/app/providers";
import { Card } from "@/components/ui/card";
import { formatLakhs } from "@/lib/utils";
import type { College } from "@/types/college";

const rows = [
  { label: "Ranking", value: (college: College) => college.ranking, display: (college: College) => `#${college.ranking}`, better: "low" },
  { label: "Rating", value: (college: College) => college.rating, display: (college: College) => college.rating.toString(), better: "high" },
  { label: "Fees per year", value: (college: College) => college.yearlyFees, display: (college: College) => formatLakhs(college.yearlyFees), better: "low" },
  { label: "Placement", value: (college: College) => college.placementRate, display: (college: College) => `${college.placementRate}%`, better: "high" },
  { label: "Average package", value: (college: College) => college.averagePackage, display: (college: College) => `${college.averagePackage} LPA`, better: "high" },
  { label: "Highest package", value: (college: College) => college.highestPackage, display: (college: College) => `${college.highestPackage} LPA`, better: "high" },
  { label: "Location", display: (college: College) => `${college.city}, ${college.state}` },
  { label: "Type", display: (college: College) => college.type },
  { label: "Established", display: (college: College) => college.established.toString() },
] as const;

export function CompareTable({ colleges }: { colleges: College[] }) {
  const { toggleCompareCollege } = useAppState();
  const slots = [colleges[0] ?? null, colleges[1] ?? null, colleges[2] ?? null];

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[820px]">
        <Card className="sticky top-24 z-20 mb-3 p-4">
          <div className="grid grid-cols-[180px_repeat(3,1fr)] gap-4">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Comparing</div>
            {slots.map((college, index) =>
              college ? (
                <div key={college.id} className="flex items-center gap-3">
                  <Image src={college.image} alt={college.name} width={44} height={44} className="h-11 w-11 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-950">{college.shortName}</p>
                    <p className="truncate text-xs text-slate-500">{college.city}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCompareCollege(college.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    aria-label={`Remove ${college.shortName}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <Link
                  key={index}
                  href="/colleges"
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 text-xs text-slate-500 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  <Plus className="h-4 w-4" />
                  Add college
                </Link>
              ),
            )}
          </div>
        </Card>

        <Card className="overflow-hidden">
          {rows.map((row) => {
            const bestValue = "value" in row && row.better
              ? getBestValue(colleges, row.value, row.better)
              : null;

            return (
              <div
                key={row.label}
                className="grid grid-cols-[180px_repeat(3,1fr)] gap-4 border-b border-slate-200 p-4 last:border-b-0"
              >
                <p className="text-sm font-medium text-slate-500">{row.label}</p>
                {slots.map((college, index) => {
                  const isBest = college && "value" in row && bestValue === row.value(college);

                  return (
                    <p key={college?.id ?? index} className={isBest ? "text-sm font-semibold text-blue-700" : "text-sm font-semibold text-slate-950"}>
                      {isBest ? <Check className="mr-1 inline h-4 w-4" /> : null}
                      {college ? row.display(college) : "-"}
                    </p>
                  );
                })}
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}

function getBestValue(
  colleges: College[],
  getValue: (college: College) => number,
  better: "high" | "low",
) {
  if (colleges.length < 2) return null;
  const values = colleges.map(getValue);
  return better === "high" ? Math.max(...values) : Math.min(...values);
}
