export type CollegeType = "Public" | "Private" | "Deemed";

export type College = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  type: CollegeType;
  image: string;
  gallery: string[];
  ranking: number;
  rating: number;
  reviews: number;
  yearlyFees: number;
  placementRate: number;
  averagePackage: number;
  highestPackage: number;
  established: number;
  students: number;
  courses: string[];
  facilities: string[];
  tags: string[];
  description: string;
  highlights: string[];
};

export type CollegeFilters = {
  query?: string;
  city?: string;
  type?: CollegeType | "All";
  maxFees?: number;
  minRating?: number;
  sortBy?: "ranking" | "rating" | "fees" | "placement";
};
