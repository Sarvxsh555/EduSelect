import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const colleges = [
  { id: "iit-madras", name: "Indian Institute of Technology Madras", city: "Chennai", state: "Tamil Nadu", rating: 4.9, fees: 240000, averagePackage: 22.0, highestPackage: 198.0, placementRate: 96, image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80", establishedYear: 1959, type: "Public", description: "IIT Madras is known for deep engineering research, strong industry collaboration, and one of India's most active campus innovation ecosystems." },
  { id: "iit-bombay", name: "Indian Institute of Technology Bombay", city: "Mumbai", state: "Maharashtra", rating: 4.9, fees: 240000, averagePackage: 24.5, highestPackage: 210.0, placementRate: 98, image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80", establishedYear: 1958, type: "Public", description: "IIT Bombay combines rigorous academics, a powerful alumni network, and strong entrepreneurship outcomes across engineering and technology programs." },
  { id: "iit-delhi", name: "Indian Institute of Technology Delhi", city: "New Delhi", state: "Delhi", rating: 4.8, fees: 230000, averagePackage: 22.8, highestPackage: 195.0, placementRate: 97, image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&q=80", establishedYear: 1961, type: "Public", description: "IIT Delhi benefits from strong industry access in the capital region and is highly regarded for engineering, design, and applied research." },
  { id: "bits-pilani", name: "Birla Institute of Technology and Science Pilani", city: "Pilani", state: "Rajasthan", rating: 4.7, fees: 450000, averagePackage: 18.2, highestPackage: 145.0, placementRate: 94, image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80", establishedYear: 1964, type: "Deemed", description: "BITS Pilani is respected for academic flexibility, practice school exposure, and strong peer-driven outcomes across engineering and sciences." },
  { id: "vit-vellore", name: "Vellore Institute of Technology", city: "Vellore", state: "Tamil Nadu", rating: 4.5, fees: 200000, averagePackage: 9.5, highestPackage: 75.0, placementRate: 90, image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=1200&q=80", establishedYear: 1984, type: "Deemed", description: "VIT Vellore offers a broad program catalog, modern infrastructure, and large-scale placement opportunities for engineering aspirants." },
  { id: "srm-university", name: "SRM Institute of Science and Technology", city: "Chennai", state: "Tamil Nadu", rating: 4.3, fees: 275000, averagePackage: 7.8, highestPackage: 52.0, placementRate: 86, image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=1200&q=80", establishedYear: 1985, type: "Deemed", description: "SRM IST is a large multidisciplinary university with strong engineering enrollment, international partnerships, and active campus life." },
  { id: "nit-trichy", name: "National Institute of Technology Tiruchirappalli", city: "Tiruchirappalli", state: "Tamil Nadu", rating: 4.6, fees: 160000, averagePackage: 14.8, highestPackage: 92.0, placementRate: 92, image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=1200&q=80", establishedYear: 1964, type: "Public", description: "NIT Trichy is one of India's strongest NITs, offering excellent return on investment, academics, and consistent placement outcomes." },
  { id: "mahe-manipal", name: "Manipal Academy of Higher Education", city: "Manipal", state: "Karnataka", rating: 4.4, fees: 380000, averagePackage: 8.2, highestPackage: 60.0, placementRate: 88, image: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=1200&q=80", establishedYear: 1953, type: "Deemed", description: "MAHE Manipal is known for its university-town experience, multidisciplinary programs, practical learning, and strong campus facilities." },
  { id: "amity-university", name: "Amity University Noida", city: "Noida", state: "Uttar Pradesh", rating: 4.1, fees: 320000, averagePackage: 6.5, highestPackage: 45.0, placementRate: 82, image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1200&q=80", establishedYear: 2005, type: "Private", description: "Amity University Noida offers a wide range of professional programs with modern infrastructure and strong exposure to internships and industry events." },
  { id: "christ-university", name: "Christ University", city: "Bengaluru", state: "Karnataka", rating: 4.4, fees: 180000, averagePackage: 7.2, highestPackage: 32.0, placementRate: 84, image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&q=80", establishedYear: 1969, type: "Deemed", description: "Christ University is known for commerce, management, humanities, and professional programs with disciplined academics and strong urban exposure." },
  { id: "psg-tech", name: "PSG College of Technology", city: "Coimbatore", state: "Tamil Nadu", rating: 4.5, fees: 95000, averagePackage: 8.5, highestPackage: 42.0, placementRate: 89, image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=1200&q=80", establishedYear: 1951, type: "Private", description: "PSG Tech is a respected engineering college in Coimbatore with strong industry relationships, practical training, and reliable placements." },
  { id: "anna-university", name: "Anna University", city: "Chennai", state: "Tamil Nadu", rating: 4.4, fees: 55000, averagePackage: 7.0, highestPackage: 36.0, placementRate: 84, image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80", establishedYear: 1978, type: "Public", description: "Anna University is a major public technical university with strong engineering heritage, affordable fees, and broad academic reach." },
  { id: "rv-college", name: "R.V. College of Engineering", city: "Bengaluru", state: "Karnataka", rating: 4.5, fees: 250000, averagePackage: 10.8, highestPackage: 62.0, placementRate: 91, image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80", establishedYear: 1963, type: "Private", description: "RV College of Engineering has strong Bengaluru industry access, solid engineering outcomes, and an active technical student culture." },
  { id: "jain-university", name: "Jain University", city: "Bengaluru", state: "Karnataka", rating: 4.0, fees: 210000, averagePackage: 6.8, highestPackage: 30.0, placementRate: 80, image: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=1200&q=80", establishedYear: 1990, type: "Deemed", description: "Jain University offers career-oriented programs across management, commerce, technology, and design with strong city-based exposure." },
  { id: "delhi-university", name: "University of Delhi", city: "New Delhi", state: "Delhi", rating: 4.6, fees: 35000, averagePackage: 8.0, highestPackage: 45.0, placementRate: 78, image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1200&q=80", establishedYear: 1922, type: "Public", description: "Delhi University is one of India's most influential public universities, especially strong in commerce, humanities, sciences, and campus diversity." },
];

async function main() {
  for (const college of colleges) {
    await prisma.college.upsert({
      where: { id: college.id },
      update: college,
      create: college,
    });
  }

  console.log(`Seeded ${colleges.length} colleges`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
