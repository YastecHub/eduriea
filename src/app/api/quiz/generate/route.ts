import { NextResponse } from "next/server";
import { createQuiz, getCourse } from "@/lib/eduriea-demo";

export async function POST(request: Request) {
  const body = await request.json();
  const course = getCourse(body.courseId ?? "CHM101");
  const quiz = createQuiz(course.id);

  return NextResponse.json({
    quiz_id: quiz.id,
    topic: quiz.topic,
    questions: quiz.questions.map((question) => ({
      id: question.id,
      question: question.question,
      type: question.type,
      options: question.options ?? null,
    })),
  });
}
