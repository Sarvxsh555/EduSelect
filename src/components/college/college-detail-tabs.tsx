"use client";

import { useState } from "react";
import { BookOpen, Building2, Camera, GraduationCap, MessageSquare, TrendingUp } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { College } from "@/types/college";

const tabs = [
  { id: "overview", label: "Overview", icon: BookOpen },
  { id: "placements", label: "Placements", icon: TrendingUp },
  { id: "courses", label: "Courses", icon: GraduationCap },
  { id: "facilities", label: "Facilities", icon: Building2 },
  { id: "gallery", label: "Gallery", icon: Camera },
  { id: "reviews", label: "Reviews", icon: MessageSquare },
] as const;

export function CollegeDetailTabs({ college }: { college: College }) {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("overview");

  return (
    <Card className="p-4">
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950",
              activeTab === tab.id && "bg-slate-100 text-slate-950",
            )}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-2 pt-6">
        {activeTab === "overview" ? (
          <div className="space-y-4 text-sm leading-7 text-slate-700">
            <p>{college.description}</p>
            <div className="grid gap-3 md:grid-cols-3">
              {college.highlights.map((highlight) => (
                <div key={highlight} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 font-medium text-slate-950">
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "placements" ? (
          <div className="grid gap-4 md:grid-cols-3">
            <Metric label="Placement rate" value={`${college.placementRate}%`} />
            <Metric label="Average package" value={`${college.averagePackage} LPA`} />
            <Metric label="Highest package" value={`${college.highestPackage} LPA`} />
          </div>
        ) : null}

        {activeTab === "courses" ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {college.courses.map((course) => (
              <div key={course} className="rounded-2xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-950">
                {course}
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === "facilities" ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {college.facilities.map((facility) => (
              <div key={facility} className="rounded-2xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-950">
                {facility}
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === "gallery" ? (
          <div className="grid gap-4 md:grid-cols-3">
            {college.gallery.map((image) => (
              <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
                <Image src={image} alt={college.name} fill className="object-cover" sizes="33vw" />
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === "reviews" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {["Strong academics and serious peer group.", "Placements are well organized and transparent."].map((review) => (
              <div key={review} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                &ldquo;{review}&rdquo;
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-3 text-2xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}
