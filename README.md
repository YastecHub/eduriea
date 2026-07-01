# Eduriea Hackathon Prototype

Eduriea is a responsive web prototype for the BuildVerse semifinal sprint. It demonstrates the winning path from the plan:

1. Select a Nigerian university course.
2. Add lecture material.
3. Ask a course-specific question.
4. Show a grounded answer with citations.
5. Generate and submit a past-question-style quiz.
6. Ask an unsupported question and show a low-confidence refusal.

## Run Locally

```bash
npm install
npm run dev -- --hostname 127.0.0.1 --port 3000
```

Open `http://127.0.0.1:3000`.

## Demo Path

Use `CHM 101` first:

1. Click `Add lecture material`.
2. Ask `Explain isotopes the way my lecturer taught it.`
3. Point out the uploaded-note citation and curated-reference citation.
4. Click `Generate` in the quiz panel.
5. Answer the quiz and submit it.
6. Ask `Tell me the latest football score.`
7. Point out the low-confidence refusal.

## Implementation Notes

- The app uses Next.js, React, Tailwind CSS, and App Router API routes.
- `src/lib/eduriea-demo.ts` contains the self-contained demo engine: seeded course sources, mock upload personalization, retrieval scoring, answer generation, and quiz records.
- API routes match the planned backend shape:
  - `POST /api/documents/upload`
  - `GET /api/documents`
  - `POST /api/chat`
  - `POST /api/quiz/generate`
  - `POST /api/quiz/:id/submit`
- The current RAG layer is deterministic for demo reliability. Supabase, Qdrant, embeddings, and an LLM can replace the internals later without changing the UI contract.

## Verified

```bash
npm run lint
npm run build
```
