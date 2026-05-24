import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSavedCollegeIds, requireAppUser } from "@/services/saved-colleges";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireAppUser();

  if (!user) {
    return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  }

  const { id: collegeId } = await params;

  await prisma.savedCollege.deleteMany({
    where: {
      userId: user.id,
      collegeId,
    },
  });

  const savedCollegeIds = await getSavedCollegeIds(user.id);

  return NextResponse.json({ savedCollegeIds });
}
