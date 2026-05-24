import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { getRecommendedColleges } from "@/services/college-service";

export async function requireAppUser() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    return null;
  }

  const email = clerkUser.primaryEmailAddress?.emailAddress;

  if (!email) {
    throw new Error("Your Clerk account needs a primary email address.");
  }

  return prisma.user.upsert({
    where: { id: clerkUser.id },
    update: { email },
    create: { id: clerkUser.id, email },
  });
}

export async function getSavedCollegesForUser(userId: string) {
  return prisma.savedCollege.findMany({
    where: { userId },
    include: { college: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getSavedCollegeIds(userId: string) {
  const saved = await prisma.savedCollege.findMany({
    where: { userId },
    select: { collegeId: true },
  });

  return saved.map((item) => item.collegeId);
}

export async function getSavedDashboardData(userId: string) {
  const saved = await getSavedCollegesForUser(userId);
  const savedIds = saved.map((item) => item.collegeId);
  const recommendations = await getRecommendedColleges(savedIds);

  return { saved, savedIds, recommendations };
}
