import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { College, CollegeFilters, CollegeType } from "@/types/college";

type DbCollege = Prisma.CollegeGetPayload<Record<string, never>>;

const rankingOrder = [
  "iit-madras",
  "iit-bombay",
  "iit-delhi",
  "bits-pilani",
  "vit-vellore",
  "srm-university",
  "nit-trichy",
  "mahe-manipal",
  "amity-university",
  "christ-university",
  "psg-tech",
  "anna-university",
  "rv-college",
  "jain-university",
  "delhi-university",
];

const defaultImage = "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80";

export type CollegeQueryResult = {
  colleges: College[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export async function getAllColleges(): Promise<College[]> {
  const colleges = await prisma.college.findMany({ orderBy: [{ rating: "desc" }, { name: "asc" }] });
  return colleges.map(toCollegeViewModel);
}

export async function getFeaturedColleges(): Promise<College[]> {
  const colleges = await prisma.college.findMany({
    orderBy: [{ rating: "desc" }, { averagePackage: "desc" }],
    take: 6,
  });

  return colleges.map(toCollegeViewModel);
}

export async function getCollegeById(id: string): Promise<College | null> {
  const college = await prisma.college.findUnique({ where: { id } });
  return college ? toCollegeViewModel(college) : null;
}

export async function getCollegesByIds(ids: string[]): Promise<College[]> {
  if (ids.length === 0) return [];

  const colleges = await prisma.college.findMany({ where: { id: { in: ids } } });
  const byId = new Map(colleges.map((college) => [college.id, toCollegeViewModel(college)]));

  return ids.map((id) => byId.get(id)).filter((college): college is College => Boolean(college));
}

export async function getRecommendedColleges(savedIds: string[] = []): Promise<College[]> {
  const colleges = await prisma.college.findMany({
    where: { id: { notIn: savedIds } },
    orderBy: [{ rating: "desc" }, { averagePackage: "desc" }],
    take: 3,
  });

  return colleges.map(toCollegeViewModel);
}

export async function filterColleges(
  filters: CollegeFilters & { page?: number; pageSize?: number },
): Promise<CollegeQueryResult> {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(24, Math.max(1, filters.pageSize ?? 6));
  const where = buildWhere(filters);
  const orderBy = buildOrderBy(filters.sortBy ?? "ranking");

  const [total, colleges] = await prisma.$transaction([
    prisma.college.count({ where }),
    prisma.college.findMany({
      where,
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    colleges: colleges.map(toCollegeViewModel),
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

function buildWhere(filters: CollegeFilters): Prisma.CollegeWhereInput {
  const query = filters.query?.trim();
  const where: Prisma.CollegeWhereInput = {};

  if (query) {
    where.OR = [
      { name: { contains: query, mode: "insensitive" } },
      { city: { contains: query, mode: "insensitive" } },
      { state: { contains: query, mode: "insensitive" } },
      { type: { contains: query, mode: "insensitive" } },
      { description: { contains: query, mode: "insensitive" } },
    ];
  }

  if (filters.city && filters.city !== "All") {
    where.city = filters.city;
  }

  if (filters.type && filters.type !== "All") {
    where.type = filters.type;
  }

  if (filters.maxFees) {
    where.fees = { lte: Math.round(filters.maxFees * 100000) };
  }

  if (filters.minRating) {
    where.rating = { gte: filters.minRating };
  }

  return where;
}

function buildOrderBy(sortBy: NonNullable<CollegeFilters["sortBy"]>): Prisma.CollegeOrderByWithRelationInput[] {
  if (sortBy === "rating") return [{ rating: "desc" }, { name: "asc" }];
  if (sortBy === "fees") return [{ fees: "asc" }, { rating: "desc" }];
  if (sortBy === "placement") return [{ placementRate: "desc" }, { rating: "desc" }];
  return [{ rating: "desc" }, { averagePackage: "desc" }, { name: "asc" }];
}

export function toCollegeViewModel(college: DbCollege): College {
  const shortName = getShortName(college.name);
  const ranking = rankingOrder.indexOf(college.id) + 1 || 99;
  const image = college.image ?? defaultImage;
  const type = normalizeType(college.type);
  const placementRate = Math.round(college.placementRate ?? 0);

  return {
    id: college.id,
    name: college.name,
    shortName,
    city: college.city,
    state: college.state ?? "India",
    type,
    image,
    gallery: [image, "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=900&q=80", "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=900&q=80"],
    ranking,
    rating: college.rating,
    reviews: 900 + ranking * 137,
    yearlyFees: Number((college.fees / 100000).toFixed(1)),
    placementRate,
    averagePackage: college.averagePackage ?? 0,
    highestPackage: college.highestPackage ?? 0,
    established: college.establishedYear ?? 2000,
    students: Math.max(1800, 14000 - ranking * 520),
    courses: getCourses(type),
    facilities: ["Library", "Labs", "Hostels", "Sports", "Career Cell"],
    tags: [type, placementRate >= 90 ? "Strong placements" : "Career focused", college.state ?? "India"],
    description: college.description ?? `${college.name} offers strong academics, useful campus facilities, and career-oriented programs.`,
    highlights: getHighlights(type, placementRate),
  };
}

function getShortName(name: string) {
  const known: Record<string, string> = {
    "Indian Institute of Technology Madras": "IIT Madras",
    "Indian Institute of Technology Bombay": "IIT Bombay",
    "Indian Institute of Technology Delhi": "IIT Delhi",
    "Birla Institute of Technology and Science Pilani": "BITS Pilani",
    "Vellore Institute of Technology": "VIT Vellore",
    "SRM Institute of Science and Technology": "SRM University",
    "National Institute of Technology Tiruchirappalli": "NIT Trichy",
    "Manipal Academy of Higher Education": "MAHE Manipal",
    "R.V. College of Engineering": "RV College",
  };

  return known[name] ?? name;
}

function normalizeType(type: string | null): CollegeType {
  if (type === "Private" || type === "Deemed") return type;
  return "Public";
}

function getCourses(type: CollegeType) {
  if (type === "Public") return ["Computer Science", "Electronics", "Mechanical", "Civil", "Data Science"];
  if (type === "Private") return ["Computer Science", "Business Analytics", "Electronics", "Management", "Design"];
  return ["Engineering", "Management", "Data Science", "Commerce", "Research Programs"];
}

function getHighlights(type: CollegeType, placementRate: number) {
  return [
    placementRate >= 90 ? "Consistent placement outcomes" : "Career-focused learning",
    type === "Public" ? "Strong academic reputation" : "Modern campus experience",
    "Active student and alumni network",
  ];
}
