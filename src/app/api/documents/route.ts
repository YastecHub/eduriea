import { NextResponse } from "next/server";
import { courses, demoState } from "@/lib/eduriea-demo";

export async function GET() {
  return NextResponse.json({
    references: courses.map((course) => ({
      id: `${course.id}-reference`,
      courseId: course.id,
      title: `${course.code} curated reference pack`,
      topic: course.topic,
      status: "ready",
      source_type: "reference",
    })),
    uploads: demoState.uploads,
  });
}
