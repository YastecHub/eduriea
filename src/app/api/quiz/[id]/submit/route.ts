import { NextResponse } from "next/server";
import { demoState, getCitationById } from "@/lib/eduriea-demo";

type SubmittedAnswer = {
  question_id: string;
  given: string;
};

function normalise(value: string) {
  return value.trim().toLowerCase();
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const body = await request.json();
  const answers = (body.answers ?? []) as SubmittedAnswer[];
  const quiz = demoState.quizzes.find((item) => item.id === id);

  if (!quiz) {
    return NextResponse.json(
      { error: "Quiz not found. Generate a quiz before submitting." },
      { status: 404 },
    );
  }

  const results = quiz.questions.map((question) => {
    const submitted = answers.find((answer) => answer.question_id === question.id);
    const given = submitted?.given ?? "";
    const correct =
      question.type === "short"
        ? normalise(given)
            .split(/\s+/)
            .some((word) => normalise(question.correct_answer).includes(word) && word.length > 4)
        : normalise(given) === normalise(question.correct_answer);

    return {
      question_id: question.id,
      correct,
      given,
      correct_answer: question.correct_answer,
      explanation: question.explanation,
      citations: question.cited_chunk_ids
        .map((chunkId) => getCitationById(chunkId))
        .filter(Boolean),
    };
  });

  return NextResponse.json({
    score: results.filter((result) => result.correct).length,
    total: results.length,
    results,
  });
}
