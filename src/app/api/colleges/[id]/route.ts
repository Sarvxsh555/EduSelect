import { NextResponse } from "next/server";
import { getCollegeById } from "@/services/college-service";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const college = await getCollegeById(id).catch((error) => {
    console.error("Could not load college", error);
    return null;
  });

  if (!college) {
    return NextResponse.json({ message: "College not found" }, { status: 404 });
  }

  return NextResponse.json({ college });
}
