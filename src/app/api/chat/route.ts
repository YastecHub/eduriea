import { NextResponse } from "next/server";
import { buildAnswer, getCourse } from "@/lib/eduriea-demo";

export async function POST(request: Request) {
  const body = await request.json();
  const course = getCourse(body.courseId ?? body.topic ?? "CHM101");
  const message = String(body.message ?? "");
  const result = buildAnswer(course.id, message);

  return NextResponse.json({
    chat_id: body.chat_id ?? `chat-${course.id.toLowerCase()}`,
    answer: result.answer,
    citations: result.citations,
    confidence: result.confidence,
  });
}
