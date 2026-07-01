import { NextResponse } from "next/server";
import { createUpload, getCourse } from "@/lib/eduriea-demo";

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");
  const courseId = String(formData.get("courseId") ?? "CHM101");
  const topic = String(formData.get("topic") ?? "");
  const course = getCourse(courseId);
  const title =
    file instanceof File && file.name
      ? file.name
      : `${course.code} uploaded lecture notes`;

  const upload = createUpload(course.id, title, topic || course.topic);

  return NextResponse.json({
    document_id: upload.id,
    status: upload.status,
    document: upload,
  });
}
