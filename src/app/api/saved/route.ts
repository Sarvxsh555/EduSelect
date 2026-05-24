import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSavedCollegeIds, requireAppUser } from "@/services/saved-colleges";

export async function GET() {
  const user = await requireAppUser();

  if (!user) {
    return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  }

  const savedCollegeIds = await getSavedCollegeIds(user.id);
  const saved = await prisma.savedCollege.findMany({
    where: { userId: user.id },
    include: { college: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ savedCollegeIds, saved });
}

export async function POST(request: Request) {
  const user = await requireAppUser();

  if (!user) {
    return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const collegeId = typeof body?.collegeId === "string" ? body.collegeId : "";

  if (!collegeId) {
    return NextResponse.json({ message: "collegeId is required" }, { status: 400 });
  }

  const college = await prisma.college.findUnique({ where: { id: collegeId }, select: { id: true } });

  if (!college) {
    return NextResponse.json({ message: "College not found" }, { status: 404 });
  }

  try {
    await prisma.savedCollege.create({ data: { userId: user.id, collegeId } });
  } catch (error) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002")) {
      throw error;
    }
  }

  const savedCollegeIds = await getSavedCollegeIds(user.id);

  return NextResponse.json({ savedCollegeIds }, { status: 201 });
}
