import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bookmark, Calendar, MapPin, Star, Users } from "lucide-react";
import { CollegeDetailTabs } from "@/components/college/college-detail-tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatsCard } from "@/components/shared/stats-card";
import { formatLakhs, formatNumber } from "@/lib/utils";
import { getCollegeById } from "@/services/college-service";

export const dynamic = "force-dynamic";

export default async function CollegeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const college = await getCollegeById(id);
  if (!college) notFound();

  return (
    <section className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="container-page py-8">
          <Button asChild variant="ghost" className="mb-6 w-fit">
            <Link href="/colleges">
              <ArrowLeft className="h-4 w-4" />
              Back to colleges
            </Link>
          </Button>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_430px]">
            <div>
              <Badge className="mb-4 border-blue-100 bg-blue-50 text-blue-700">Rank #{college.ranking}</Badge>
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">{college.name}</h1>
              <p className="mt-4 flex flex-wrap items-center gap-4 text-slate-600">
                <span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{college.city}, {college.state}</span>
                <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-amber-500 text-amber-500" />{college.rating} from {formatNumber(college.reviews)} reviews</span>
              </p>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">{college.description}</p>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-[0_18px_50px_rgba(15,23,42,0.10)]">
              <Image src={college.image} alt={college.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 430px" />
            </div>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <StatsCard icon={Calendar} label="Established" value={college.established.toString()} />
            <StatsCard icon={Users} label="Students" value={formatNumber(college.students)} />
            <StatsCard icon={Bookmark} label="Yearly fees" value={formatLakhs(college.yearlyFees)} />
          </div>
          <CollegeDetailTabs college={college} />
        </div>

        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <Card className="p-5">
            <h2 className="text-lg font-semibold text-slate-950">Quick facts</h2>
            <div className="mt-5 space-y-4 text-sm">
              <Fact label="Type" value={college.type} />
              <Fact label="Placement" value={`${college.placementRate}%`} />
              <Fact label="Avg package" value={`${college.averagePackage} LPA`} />
              <Fact label="Highest package" value={`${college.highestPackage} LPA`} />
              <Fact label="Courses" value={`${college.courses.length} programs`} />
            </div>
            <Button asChild className="mt-6 w-full">
              <Link href="/compare">Compare colleges</Link>
            </Button>
          </Card>
        </aside>
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 pb-3 last:border-0">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-950">{value}</span>
    </div>
  );
}
