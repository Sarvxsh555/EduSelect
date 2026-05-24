"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, GitCompare, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppState } from "@/app/providers";
import { cn, formatLakhs } from "@/lib/utils";
import type { College } from "@/types/college";

export function CollegeCard({ college, index = 0 }: { college: College; index?: number }) {
  const { savedCollegeIds, compareCollegeIds, savingCollegeIds, toggleSavedCollege, toggleCompareCollege } = useAppState();
  const isSaved = savedCollegeIds.includes(college.id);
  const isSaving = savingCollegeIds.includes(college.id);
  const isComparing = compareCollegeIds.includes(college.id);
  const compareLimitReached = compareCollegeIds.length >= 3 && !isComparing;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.035, 0.2), duration: 0.32 }}
    >
      <Card className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.10)]">
        <Link href={`/colleges/${college.id}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
          <Image
            src={college.image}
            alt={college.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute left-4 top-4 flex gap-2">
            <Badge className="border-white/70 bg-white/90 text-slate-700 shadow-sm">
              Rank #{college.ranking}
            </Badge>
          </div>
        </Link>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Link href={`/colleges/${college.id}`} className="text-lg font-semibold text-slate-950 hover:text-blue-700">
                {college.shortName}
              </Link>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                <MapPin className="h-3.5 w-3.5" />
                {college.city}, {college.state}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              {college.rating}
            </div>
          </div>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{college.description}</p>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <MiniMetric label="Fees" value={formatLakhs(college.yearlyFees)} />
            <MiniMetric label="Placement" value={`${college.placementRate}%`} />
            <MiniMetric label="Avg CTC" value={`${college.averagePackage} LPA`} />
          </div>

          <div className="mt-5 flex gap-2">
            <Button asChild variant="secondary" className="flex-1">
              <Link href={`/colleges/${college.id}`}>Details</Link>
            </Button>
            <button
              type="button"
              onClick={() => toggleCompareCollege(college.id)}
              disabled={compareLimitReached}
              className={cn(
                "rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40",
                isComparing && "border-blue-200 bg-blue-50 text-blue-700",
              )}
              aria-label="Toggle compare"
            >
              <GitCompare className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => toggleSavedCollege(college.id)}
              disabled={isSaving}
              className={cn(
                "rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-wait disabled:opacity-60",
                isSaved && "border-emerald-200 bg-emerald-50 text-emerald-700",
              )}
              aria-label="Toggle saved"
            >
              <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
            </button>
          </div>
        </div>
      </Card>
    </motion.article>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 px-2 py-2">
      <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 truncate font-semibold text-slate-800">{value}</p>
    </div>
  );
}
