"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, GitCompare, Settings, Sparkles, UserRound } from "lucide-react";
import { useAppState } from "@/app/providers";
import { CollegeCard } from "@/components/college/college-card";
import { EmptyState } from "@/components/shared/empty-state";
import { StatsCard } from "@/components/shared/stats-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import type { College } from "@/types/college";

export default function DashboardPage() {
  const { savedCollegeIds, compareCollegeIds, savedLoading } = useAppState();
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

  const savedColleges = savedCollegeIds
    .map((id) => colleges.find((college) => college.id === id))
    .filter((college): college is College => Boolean(college));
  const compareColleges = compareCollegeIds
    .map((id) => colleges.find((college) => college.id === id))
    .filter((college): college is College => Boolean(college));
  const recommendations = colleges
    .filter((college) => !savedCollegeIds.includes(college.id))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <section className="bg-slate-50 py-12">
      <div className="container-page grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
                <UserRound className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-950">Student workspace</p>
                <p className="text-sm text-slate-500">Plan your shortlist</p>
              </div>
            </div>
            <nav className="mt-6 grid gap-1 text-sm">
              <SideItem icon={Bookmark} label="Saved colleges" count={savedColleges.length} active />
              <SideItem icon={GitCompare} label="Comparisons" count={compareColleges.length} />
              <SideItem icon={Sparkles} label="Recommendations" count={recommendations.length} />
              <SideItem icon={Settings} label="Settings" />
            </nav>
          </Card>
        </aside>

        <div>
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">Dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">Your college shortlist</h1>
            <p className="mt-2 text-slate-600">Saved colleges, active comparisons, and recommended next steps.</p>
          </div>

          <div className="mb-10 grid gap-4 md:grid-cols-3">
            <StatsCard icon={Bookmark} label="Saved colleges" value={savedColleges.length.toString()} />
            <StatsCard icon={GitCompare} label="In comparison" value={compareColleges.length.toString()} />
            <StatsCard icon={Sparkles} label="Recommendations" value={recommendations.length.toString()} />
          </div>

          <DashboardSection title="Saved colleges">
            {isLoading || savedLoading ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <LoadingSkeleton key={index} className="h-[420px] rounded-2xl" />
                ))}
              </div>
            ) : savedColleges.length === 0 ? (
              <EmptyState
                title="No saved colleges yet"
                description="Bookmark colleges from the listing page and they will appear here."
                action={<Button asChild><Link href="/colleges">Browse colleges</Link></Button>}
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {savedColleges.map((college, index) => (
                  <CollegeCard key={college.id} college={college} index={index} />
                ))}
              </div>
            )}
          </DashboardSection>

          {compareColleges.length > 0 ? (
            <DashboardSection title="Recent comparison">
              <Card className="flex flex-wrap items-center gap-3 p-5">
                {compareColleges.map((college) => (
                  <span key={college.id} className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
                    {college.shortName}
                  </span>
                ))}
                <Button asChild variant="secondary" className="ml-auto">
                  <Link href="/compare">Open comparison</Link>
                </Button>
              </Card>
            </DashboardSection>
          ) : null}

          <DashboardSection title="Recommended for you">
            {isLoading ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <LoadingSkeleton key={index} className="h-[420px] rounded-2xl" />
                ))}
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {recommendations.map((college, index) => (
                  <CollegeCard key={college.id} college={college} index={index} />
                ))}
              </div>
            )}
          </DashboardSection>
        </div>
      </div>
    </section>
  );
}

function SideItem({
  icon: Icon,
  label,
  count,
  active,
}: {
  icon: typeof Bookmark;
  label: string;
  count?: number;
  active?: boolean;
}) {
  return (
    <button className={`flex items-center justify-between rounded-xl px-3 py-2 text-left ${active ? "bg-slate-100 text-slate-950" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}>
      <span className="flex items-center gap-2">
        <Icon className="h-4 w-4" />
        {label}
      </span>
      {count ? <span className="rounded-full bg-blue-50 px-2 text-xs text-blue-700">{count}</span> : null}
    </button>
  );
}

function DashboardSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-xl font-semibold text-slate-950">{title}</h2>
      {children}
    </section>
  );
}
