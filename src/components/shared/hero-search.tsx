"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Building2, GraduationCap, MapPin, Search } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const suggestions = [
  { label: "Engineering", icon: GraduationCap },
  { label: "Bangalore", icon: MapPin },
  { label: "IIT", icon: Building2 },
];

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("query", query.trim());
    router.push(`/colleges?${params.toString()}`);
  }

  function searchSuggestion(label: string) {
    const params = new URLSearchParams({ query: label });
    router.push(`/colleges?${params.toString()}`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12, duration: 0.45 }}
      className="mt-9 max-w-2xl"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.10)] sm:flex-row"
      >
        <div className="flex flex-1 items-center gap-3 px-3">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search colleges, courses, exams..."
            className="h-12 w-full bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
          />
        </div>
        <Button type="submit" size="lg">
          Search
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => searchSuggestion(label)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
