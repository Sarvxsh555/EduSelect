import Link from "next/link";
import { ArrowRight, BookOpenCheck, CalendarDays, FileText, GraduationCap, HelpCircle, Map } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const resources = [
  {
    title: "College Shortlist Checklist",
    description: "A practical framework for comparing academics, placements, fees, location, and campus fit.",
    icon: FileText,
  },
  {
    title: "Admissions Timeline",
    description: "Track application windows, entrance exams, counseling rounds, and document deadlines.",
    icon: CalendarDays,
  },
  {
    title: "Program Fit Guide",
    description: "Understand how to evaluate engineering, management, science, commerce, and design paths.",
    icon: GraduationCap,
  },
  {
    title: "Campus Visit Notes",
    description: "Questions to ask students, faculty, and placement teams before making a final decision.",
    icon: Map,
  },
];

export default function ResourcesPage() {
  return (
    <section className="bg-slate-50 py-14">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">Resources</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Clear guides for confident college decisions.
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Use these student-focused resources to structure your research, ask better questions,
            and compare colleges with less noise.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {resources.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-slate-950">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              <Link href="/colleges" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-slate-950">
                Explore colleges
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>

        <Card className="mt-10 flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-950">Need a starting point?</h2>
              <p className="mt-1 text-sm text-slate-600">Begin with top ranked colleges and save the ones that match your goals.</p>
            </div>
          </div>
          <Button asChild>
            <Link href="/colleges">
              Browse colleges
              <BookOpenCheck className="h-4 w-4" />
            </Link>
          </Button>
        </Card>
      </div>
    </section>
  );
}
