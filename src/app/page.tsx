import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, BookOpenCheck, Building2, CheckCircle2, GraduationCap, Quote, Search, ShieldCheck, Star, TrendingUp, Users } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CollegeCard } from "@/components/college/college-card";
import { HeroSearch } from "@/components/shared/hero-search";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatsCard } from "@/components/shared/stats-card";
import { getFeaturedColleges } from "@/services/college-service";
import { trendingPrograms } from "@/data/colleges";

export const dynamic = "force-dynamic";

const categories = [
  ["Engineering", "2,500+ colleges", Building2, "bg-emerald-50 text-emerald-700"],
  ["Medical", "1,200+ colleges", BookOpenCheck, "bg-amber-50 text-amber-700"],
  ["Management", "1,800+ colleges", BarChart3, "bg-blue-50 text-blue-700"],
  ["Arts & Humanities", "950+ colleges", GraduationCap, "bg-rose-50 text-rose-700"],
  ["Science", "1,100+ colleges", Search, "bg-cyan-50 text-cyan-700"],
] as const;

export default async function HomePage() {
  const featuredColleges = await getFeaturedColleges().catch((error) => {
    console.error("Could not load featured colleges", error);
    return [];
  });
  const heroCollege = featuredColleges[0];

  if (!heroCollege) {
    return <DatabaseSetupState />;
  }

  return (
    <>
      <section className="border-b border-slate-200 bg-[linear-gradient(180deg,#fff_0%,#f8fafc_100%)] px-4 py-16 sm:py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_0.92fr]">
          <div>
            <Badge className="border-emerald-100 bg-emerald-50 text-emerald-700">
              <GraduationCap className="mr-1.5 h-3.5 w-3.5" />
              Your journey to success begins here
            </Badge>
            <h1 className="font-display mt-7 max-w-4xl text-5xl font-bold leading-[1.04] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Find the right college. Shape your <span className="text-emerald-700">future.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Discover, compare, and select colleges that match your goals with clear insights on
              placements, fees, rankings, and campus life.
            </p>

            <HeroSearch />

            <div className="mt-8 flex flex-wrap gap-3">
              {["Trusted Data", "Smart Compare", "Personalized", "Up-to-date"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-12 hidden h-72 w-72 rounded-full border border-emerald-200 lg:block" />
            <div className="relative ml-auto max-w-xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                <Image src={heroCollege.image} alt={heroCollege.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 560px" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
              </div>
            </div>
            <StatFloat className="-left-2 bottom-20" icon={TrendingUp} label="Placement Rate" value="98%" />
            <StatFloat className="right-0 top-10" icon={Building2} label="Top Colleges" value="1,200+" />
            <StatFloat className="bottom-4 right-8" icon={Star} label="Student Reviews" value="50K+" />
          </div>
        </div>
      </section>

      <AnimatedSection className="bg-white py-12">
        <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard icon={Building2} label="Curated colleges" value="1,200+" detail="Across India" />
          <StatsCard icon={Users} label="Student decisions" value="85K+" detail="Guided with data" />
          <StatsCard icon={BarChart3} label="Comparisons" value="320K+" detail="Side-by-side reviews" />
          <StatsCard icon={Star} label="Average rating" value="4.8" detail="Verified signals" />
        </div>
      </AnimatedSection>

      <AnimatedSection className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Explore by category" title="Start with the path you care about" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {categories.map(([title, subtitle, Icon, tone]) => (
              <Link key={title} href={`/colleges?query=${encodeURIComponent(title)}`} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950">{title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-page py-20">
        <SectionHeading
          eyebrow="Featured colleges"
          title={<>A considered shortlist for ambitious students</>}
          description="A balanced set of institutions with strong academics, placements, and student outcomes."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredColleges.map((college, index) => (
            <CollegeCard key={college.id} college={college} index={index} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="secondary">
            <Link href="/colleges">
              View all colleges
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </AnimatedSection>

      <AnimatedSection className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why EduSelect"
            title={<>A calmer way to make a high-stakes decision</>}
            description="Structured research, useful comparisons, and a student workspace without the noise of a generic directory."
          />
          <div className="grid gap-4 md:grid-cols-3">
            <Feature icon={Search} title="Focused discovery" body="Search by college, city, course, fees, rating, and placement signals." />
            <Feature icon={BarChart3} title="Clear comparisons" body="See ranking, ROI, fees, and outcomes in a consistent decision table." />
            <Feature icon={ShieldCheck} title="Decision confidence" body="Save your shortlist and come back to practical next steps." />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-page py-20">
        <SectionHeading eyebrow="Trending programs" title="Programs students are tracking now" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {trendingPrograms.map((program) => (
            <Card key={program} className="flex items-center justify-between p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
              <div>
                <p className="font-semibold text-slate-950">{program}</p>
                <p className="mt-1 text-sm text-slate-500">Explore colleges and career outcomes</p>
              </div>
              <ArrowRight className="h-4 w-4 text-blue-600" />
            </Card>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-page pb-20">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Aarav Sharma", "CS aspirant", "The compare workflow made shortlisting engineering colleges much easier."],
            ["Priya Reddy", "MBA applicant", "I could quickly see which colleges were worth the higher fees."],
            ["Rohan Mehta", "Parent", "Clean data, good filters, and a dashboard that actually helps."],
          ].map(([name, role, text]) => (
            <Card key={name} className="p-6">
              <Quote className="h-6 w-6 text-blue-600" />
              <p className="mt-4 text-sm leading-6 text-slate-700">&ldquo;{text}&rdquo;</p>
              <p className="mt-5 font-semibold text-slate-950">{name}</p>
              <p className="text-sm text-slate-500">{role}</p>
            </Card>
          ))}
        </div>
      </AnimatedSection>
    </>
  );
}

function StatFloat({ className, icon: Icon, label, value }: { className: string; icon: typeof Star; label: string; value: string }) {
  return (
    <div className={`absolute hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.12)] backdrop-blur lg:flex ${className}`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-sm font-medium text-slate-500">{label}</span>
        <span className="font-display text-2xl font-bold text-slate-950">{value}</span>
      </span>
    </div>
  );
}

function Feature({ icon: Icon, title, body }: { icon: typeof Search; title: string; body: string }) {
  return (
    <Card className="p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </Card>
  );
}

function DatabaseSetupState() {
  return (
    <section className="bg-slate-50 px-4 py-16">
      <div className="container-page">
        <Card className="mx-auto max-w-2xl p-8">
          <Badge className="border-amber-100 bg-amber-50 text-amber-700">Database setup needed</Badge>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950">Connect PostgreSQL to finish EduSelect setup</h1>
          <p className="mt-3 leading-7 text-slate-600">
            Prisma is ready, but the local database is not available yet. Update `DATABASE_URL` in `.env.local`, then run the migration and seed commands.
          </p>
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-sm text-slate-100">
            <p>npm run prisma:migrate</p>
            <p>npm run prisma:seed</p>
            <p>npm run dev</p>
          </div>
          <Button asChild className="mt-6">
            <Link href="/colleges">Open college finder</Link>
          </Button>
        </Card>
      </div>
    </section>
  );
}
