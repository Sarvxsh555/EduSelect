import { NextResponse } from "next/server";
import { filterColleges } from "@/services/college-service";
import type { CollegeFilters, CollegeType } from "@/types/college";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const filters: CollegeFilters = {
    query: searchParams.get("query") ?? undefined,
    city: searchParams.get("city") ?? undefined,
    type: (searchParams.get("type") as CollegeType | "All" | null) ?? undefined,
    maxFees: Number(searchParams.get("maxFees")) || undefined,
    minRating: Number(searchParams.get("minRating")) || undefined,
    sortBy: (searchParams.get("sortBy") as CollegeFilters["sortBy"]) ?? undefined,
  };

  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 6;
  const result = await filterColleges({ ...filters, page, pageSize }).catch((error) => {
    console.error("Could not load colleges", error);
    return null;
  });

  if (!result) {
    return NextResponse.json(
      { message: "Database is not ready. Check DATABASE_URL, run migrations, and seed colleges." },
      { status: 503 },
    );
  }

  return NextResponse.json(result);
}
