"use client";

import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Brain,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Menu,
  Play,
  Send,
  Sparkles,
  Star,
  Trophy,
  UploadCloud,
} from "lucide-react";

type CourseId = "CHM101" | "GST101" | "CSC101";

type Citation = {
  chunk_id: string;
  content: string;
  document_title: string;
  page_ref: string;
  source_type: "reference" | "user_upload";
};

type Course = {
  id: CourseId;
  code: string;
  title: string;
  department: string;
  topic: string;
  accent: "emerald" | "amber" | "blue";
  progress: string;
  summary: string;
};

type ChatTurn = {
  role: "user" | "assistant";
  content: string;
  confidence?: "high" | "low";
  citations?: Citation[];
};

type QuizQuestion = {
  id: string;
  question: string;
  type: "mcq" | "short";
  options: string[] | null;
};

type QuizResult = {
  question_id: string;
  correct: boolean;
  given: string;
  correct_answer: string;
  explanation: string;
  citations: Citation[];
};

const courses: Course[] = [
  {
    id: "CHM101",
    code: "CHM 101",
    title: "General Chemistry",
    department: "Science and health students",
    topic: "Atomic structure and bonding",
    accent: "emerald",
    progress: "72%",
    summary:
      "Explain isotopes, atomic number, mass number, ionic bonding, and covalent bonding with source-backed answers.",
  },
  {
    id: "GST101",
    code: "GST 101",
    title: "Use of English and Communication",
    department: "All first-year students",
    topic: "Academic reading and argument",
    accent: "amber",
    progress: "64%",
    summary:
      "Turn reading, comprehension, claims, evidence, and academic paragraphs into clean exam-ready explanations.",
  },
  {
    id: "CSC101",
    code: "CSC 101",
    title: "Introduction to Computer Science",
    department: "Computing and digital literacy",
    topic: "Algorithms and problem solving",
    accent: "blue",
    progress: "81%",
    summary:
      "Ground beginner programming logic in algorithms, pseudocode, loops, inputs, outputs, and lab-style reasoning.",
  },
];

const samplePrompts: Record<CourseId, string[]> = {
  CHM101: [
    "Explain isotopes the way my lecturer taught it.",
    "What is the difference between ionic and covalent bonding?",
    "Tell me the latest football score.",
  ],
  GST101: [
    "How should I structure an argumentative paragraph?",
    "Explain skimming and scanning for comprehension exams.",
    "Give me crypto trading advice.",
  ],
  CSC101: [
    "Explain algorithms using my lab notes.",
    "When should I use a loop in pseudocode?",
    "What will happen in tomorrow's weather?",
  ],
};

const accent = {
  emerald: {
    text: "text-emerald-700",
    bg: "bg-emerald-600",
    soft: "bg-emerald-50 text-emerald-800 ring-emerald-100",
    border: "border-emerald-200",
    gradient: "from-emerald-500 to-teal-500",
  },
  amber: {
    text: "text-amber-700",
    bg: "bg-amber-500",
    soft: "bg-amber-50 text-amber-900 ring-amber-100",
    border: "border-amber-200",
    gradient: "from-amber-400 to-orange-400",
  },
  blue: {
    text: "text-blue-700",
    bg: "bg-blue-600",
    soft: "bg-blue-50 text-blue-800 ring-blue-100",
    border: "border-blue-200",
    gradient: "from-blue-500 to-indigo-500",
  },
};

const featureTabs = [
  { label: "AI Tutor", icon: Bot, state: "Live" },
  { label: "Past Questions", icon: FileText, state: "Live" },
  { label: "Timetable", icon: CalendarDays, state: "Soon" },
  { label: "Leaderboard", icon: Trophy, state: "Soon" },
  { label: "SkillUp", icon: Brain, state: "Soon" },
];

export default function Home() {
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>("CHM101");
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState(
    "Upload lecture slides to personalize the AI tutor.",
  );
  const [message, setMessage] = useState(samplePrompts.CHM101[0]);
  const [chat, setChat] = useState<ChatTurn[]>([
    {
      role: "assistant",
      content:
        "Pick a course, upload class material, and ask a question. Eduriea will answer from course sources and show citations.",
      confidence: "high",
    },
  ]);
  const [isUploading, setIsUploading] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const [isQuizLoading, setIsQuizLoading] = useState(false);
  const [quizId, setQuizId] = useState<string | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [scoreLine, setScoreLine] = useState("");

  const selectedCourse = useMemo(
    () => courses.find((course) => course.id === selectedCourseId) ?? courses[0],
    [selectedCourseId],
  );
  const selectedAccent = accent[selectedCourse.accent];

  function chooseCourse(courseId: CourseId) {
    const course = courses.find((item) => item.id === courseId) ?? courses[0];
    setSelectedCourseId(courseId);
    setMessage(samplePrompts[courseId][0]);
    setUploadStatus("Upload lecture slides to personalize the AI tutor.");
    setQuizId(null);
    setQuizQuestions([]);
    setQuizResults([]);
    setScoreLine("");
    setAnswers({});
    setChat([
      {
        role: "assistant",
        content: `${course.code} selected. I can use the curated ${course.title} pack now, and your uploaded notes once you add them.`,
        confidence: "high",
      },
    ]);
  }

  async function uploadDocument() {
    setIsUploading(true);
    setUploadStatus("Reading the material and attaching citations...");

    const formData = new FormData();
    formData.append("courseId", selectedCourse.id);
    formData.append("topic", selectedCourse.topic);
    if (file) {
      formData.append("file", file);
    }

    const response = await fetch("/api/documents/upload", {
      method: "POST",
      body: formData,
    });
    const payload = await response.json();
    const title = payload.document?.title ?? `${selectedCourse.code} lecture upload`;

    setUploadStatus(`${title} is ready. Answers now combine your notes with curated references.`);
    setChat((turns) => [
      ...turns,
      {
        role: "assistant",
        content:
          "Lecture material is now queryable. The next answer can cite your uploaded notes alongside the curated course pack.",
        confidence: "high",
      },
    ]);
    setIsUploading(false);
  }

  async function askQuestion(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (!message.trim()) return;

    const currentMessage = message.trim();
    setIsAsking(true);
    setChat((turns) => [...turns, { role: "user", content: currentMessage }]);
    setMessage("");

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseId: selectedCourse.id,
        message: currentMessage,
      }),
    });
    const payload = await response.json();

    setChat((turns) => [
      ...turns,
      {
        role: "assistant",
        content: payload.answer,
        confidence: payload.confidence,
        citations: payload.citations,
      },
    ]);
    setIsAsking(false);
  }

  async function generateQuiz() {
    setIsQuizLoading(true);
    setQuizResults([]);
    setScoreLine("");

    const response = await fetch("/api/quiz/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId: selectedCourse.id }),
    });
    const payload = await response.json();

    setQuizId(payload.quiz_id);
    setQuizQuestions(payload.questions);
    setAnswers({});
    setIsQuizLoading(false);
  }

  async function submitQuiz() {
    if (!quizId) return;
    setIsQuizLoading(true);

    const response = await fetch(`/api/quiz/${quizId}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        answers: quizQuestions.map((question) => ({
          question_id: question.id,
          given: answers[question.id] ?? "",
        })),
      }),
    });
    const payload = await response.json();

    setQuizResults(payload.results);
    setScoreLine(`Score: ${payload.score}/${payload.total}`);
    setIsQuizLoading(false);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-emerald-900/5 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <BookOpen className="h-4 w-4" />
            </span>
            <span className="font-display text-xl font-bold text-emerald-700">
              Eduriea
            </span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {["Features", "How It Works", "For Students", "About", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href="#study"
                  className="text-sm font-medium text-slate-500 transition hover:text-slate-950"
                >
                  {item}
                </a>
              ),
            )}
          </div>
          <a
            href="#study"
            className="hidden items-center gap-2 rounded-md bg-emerald-600 px-6 py-2.5 font-display text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:scale-[1.02] hover:bg-emerald-700 md:inline-flex"
          >
            <Sparkles className="h-4 w-4" />
            Try Demo
          </a>
          <button className="text-slate-700 md:hidden" aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <section id="top" className="relative min-h-screen overflow-hidden pt-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="animate-orb absolute -left-20 -top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="animate-orb absolute right-0 top-40 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="animate-orb absolute bottom-20 left-1/3 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center gap-12 px-4 py-12 sm:px-6 lg:flex-row lg:gap-16 lg:px-8 lg:py-0">
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-600/10 px-4 py-2 text-sm font-medium text-emerald-700">
              <span>🎓</span>
              Built for Nigerian University Students
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Your Entire University Life{" "}
              <span className="text-emerald-600">Lives Here</span>
            </h1>
            <p className="mt-4 font-display text-xl font-bold text-emerald-600 sm:text-2xl">
              Study Smarter. Score Higher.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Eduriea gives you an AI tutor that actually knows your curriculum,
              lecture slides, post-class summaries, past questions, and practice
              flow in one platform built for Nigerian university students.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#study"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-emerald-600 px-10 font-display text-lg font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:scale-[1.02] hover:bg-emerald-700"
              >
                Try the Live Demo
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-emerald-600 bg-white px-10 font-display text-lg font-semibold text-emerald-700 transition hover:scale-[1.02] hover:bg-emerald-50"
              >
                <Play className="h-5 w-5" />
                Watch How It Works
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {["#27c7a8", "#25b7c7", "#5c9ded", "#7b8ce8", "#a78bfa"].map(
                  (color) => (
                    <span
                      key={color}
                      className="h-9 w-9 rounded-full border-2 border-white"
                      style={{ background: color }}
                    />
                  ),
                )}
              </div>
              <div>
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-500">
                  500+ students already on the waitlist
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center">
            <div className="absolute h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl lg:h-96 lg:w-96" />
            <PhonePreview selectedCourse={selectedCourse} />
            <FloatingChip
              className="left-0 top-8 hidden sm:flex"
              icon={<CheckCircle2 className="h-5 w-5 text-emerald-600" />}
              text={`${selectedCourse.code} Summary Ready`}
            />
            <FloatingChip
              className="right-0 top-16 hidden bg-amber-50 sm:flex"
              icon={<Flame className="h-5 w-5 text-amber-500" />}
              text="Study streak: 5 days"
            />
            <FloatingChip
              className="bottom-32 left-0 hidden sm:flex"
              icon={<Bot className="h-5 w-5 text-emerald-600" />}
              text="AI Tutor"
            />
            <FloatingChip
              className="bottom-24 right-4 hidden sm:flex"
              icon={<Clock className="h-5 w-5 text-emerald-600" />}
              text="Next class in 2hrs"
            />
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-emerald-50/70 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 text-sm text-slate-500">
          <span className="font-medium">Trusted by students at</span>
          {["UNILAG", "UNILORIN", "OAU", "UNIBEN", "LASU", "ABU Zaria", "UNN"].map(
            (school, index) => (
              <span key={school} className="flex items-center gap-3">
                <span className="font-display font-bold text-slate-700">{school}</span>
                {index < 6 && <span className="text-emerald-600">·</span>}
              </span>
            ),
          )}
        </div>
      </section>

      <section id="study" className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700">
              Live PRD prototype
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold text-slate-950 sm:text-4xl lg:text-5xl">
              Everything a Nigerian student needs. In one study flow.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Upload lecture material, ask grounded questions, verify citations,
              practise with past-question-style quizzes, and see the guardrail
              refuse unsupported answers.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {courses.map((course) => {
              const active = selectedCourse.id === course.id;
              const courseAccent = accent[course.accent];
              return (
                <button
                  key={course.id}
                  onClick={() => chooseCourse(course.id)}
                  className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                    active
                      ? `${courseAccent.border} ring-4 ring-emerald-100`
                      : "border-slate-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`font-display text-sm font-bold ${courseAccent.text}`}>
                        {course.code}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-slate-950">
                        {course.title}
                      </h3>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${courseAccent.soft}`}>
                      {course.progress}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-slate-500">
                    {course.department}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{course.summary}</p>
                  <div className="mt-5 h-2 rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${courseAccent.gradient}`}
                      style={{ width: course.progress }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[360px_1fr]">
            <aside className="space-y-6">
              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className={`font-display text-sm font-bold ${selectedAccent.text}`}>
                      {selectedCourse.code}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-slate-950">
                      {selectedCourse.topic}
                    </h3>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <UploadCloud className="h-6 w-6" />
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Add a lecture slide or notes file. For the demo, Eduriea
                  attaches lecturer-style citations immediately.
                </p>
                <label className="mt-5 block rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/60 p-4 text-center transition hover:bg-emerald-50">
                  <input
                    type="file"
                    accept=".pdf,.txt,.md,.doc,.docx,.ppt,.pptx"
                    onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                    className="sr-only"
                  />
                  <UploadCloud className="mx-auto h-7 w-7 text-emerald-600" />
                  <span className="mt-2 block text-sm font-semibold text-slate-800">
                    {file?.name ?? "Choose lecture material"}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    PDF, slides, notes, or tutorial handout
                  </span>
                </label>
                <button
                  type="button"
                  onClick={uploadDocument}
                  disabled={isUploading}
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 font-display text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:scale-[1.01] hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isUploading ? "Processing..." : "Add lecture material"}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-3 text-sm leading-6 text-slate-600">{uploadStatus}</p>
              </div>

              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60">
                <p className="font-display text-sm font-bold uppercase tracking-widest text-slate-400">
                  Product modules
                </p>
                <div className="mt-4 grid gap-3">
                  {featureTabs.map(({ label, icon: Icon, state }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"
                    >
                      <span className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                        <Icon className="h-4 w-4 text-emerald-600" />
                        {label}
                      </span>
                      <span
                        className={
                          state === "Live"
                            ? "rounded-full bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-700"
                            : "rounded-full bg-slate-200 px-2 py-1 text-xs font-bold text-slate-500"
                        }
                      >
                        {state}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
              <section className="flex min-h-[760px] flex-col rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60">
                <div className="border-b border-slate-100 p-5">
                  <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                    <div>
                      <p className="font-display text-sm font-bold uppercase tracking-widest text-emerald-600">
                        AI Tutor
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-slate-950">
                        Ask from {selectedCourse.code}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {samplePrompts[selectedCourse.id].map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => setMessage(prompt)}
                          className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
                        >
                          {prompt.length > 34 ? `${prompt.slice(0, 34)}...` : prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-5">
                  {chat.map((turn, index) => (
                    <article
                      key={`${turn.role}-${index}`}
                      className={
                        turn.role === "user"
                          ? "ml-auto max-w-2xl rounded-3xl rounded-tr-md bg-emerald-600 px-5 py-4 text-white shadow-lg shadow-emerald-600/20"
                          : "max-w-3xl rounded-3xl rounded-tl-md bg-white px-5 py-4 text-slate-800 shadow-sm"
                      }
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-display text-xs font-bold uppercase tracking-widest opacity-70">
                          {turn.role === "user" ? "Student" : "Eduriea"}
                        </p>
                        {turn.confidence && (
                          <span
                            className={
                              turn.confidence === "high"
                                ? "rounded-full bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-800"
                                : "rounded-full bg-rose-100 px-2 py-1 text-xs font-bold text-rose-700"
                            }
                          >
                            {turn.confidence} confidence
                          </span>
                        )}
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-7">
                        {turn.content}
                      </p>

                      {turn.citations && turn.citations.length > 0 && (
                        <div className="mt-4 border-t border-slate-100 pt-3">
                          <p className="font-display text-xs font-bold uppercase tracking-widest text-slate-400">
                            Source citations
                          </p>
                          <div className="mt-3 grid gap-2">
                            {turn.citations.map((citation) => (
                              <div
                                key={citation.chunk_id}
                                className="rounded-2xl border border-slate-100 bg-slate-50 p-3"
                              >
                                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                                  <span>{citation.document_title}</span>
                                  <span>{citation.page_ref}</span>
                                  <span
                                    className={
                                      citation.source_type === "user_upload"
                                        ? "text-emerald-700"
                                        : "text-blue-700"
                                    }
                                  >
                                    {citation.source_type === "user_upload"
                                      ? "uploaded notes"
                                      : "curated reference"}
                                  </span>
                                </div>
                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                  {citation.content}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                  {isAsking && (
                    <div className="max-w-3xl rounded-3xl rounded-tl-md bg-white px-5 py-4 text-sm text-slate-500 shadow-sm">
                      Retrieving course sources and writing a cited answer...
                    </div>
                  )}
                </div>

                <form onSubmit={askQuestion} className="border-t border-slate-100 p-5">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Ask about a topic, slide, or past question..."
                      className="h-14 flex-1 rounded-full border border-slate-200 bg-white px-5 text-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                    />
                    <button
                      type="submit"
                      disabled={isAsking || !message.trim()}
                      className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 font-display text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Ask Eduriea
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </section>

              <QuizPanel
                questions={quizQuestions}
                answers={answers}
                results={quizResults}
                scoreLine={scoreLine}
                isLoading={isQuizLoading}
                onGenerate={generateQuiz}
                onSubmit={submitQuiz}
                onAnswer={(questionId, value) =>
                  setAnswers((current) => ({ ...current, [questionId]: value }))
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-emerald-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-sm font-medium text-emerald-700">
                How It Works
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                From upload to studying in under 3 minutes
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                The hackathon demo is built around the PRD’s strongest trust
                promise: grounded answers, visible citations, and honest
                uncertainty when the sources are weak.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["1", "Upload slides", "Add your lecturer's actual material."],
                ["2", "Ask the tutor", "Get a clear answer with citations."],
                ["3", "Practise", "Generate exam-style questions instantly."],
              ].map(([step, title, body]) => (
                <div key={step} className="rounded-3xl bg-white p-6 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 font-display font-bold text-white">
                    {step}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-slate-950 py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <BookOpen className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-bold">Eduriea</span>
            </div>
            <p className="mt-3 text-sm text-white/60">
              Built for Nigerian students, by a Nigerian student.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/50">
            <span>AI Tutor</span>
            <span>Past Questions</span>
            <span>Timetable</span>
            <span>Quiz Battles</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

function PhonePreview({ selectedCourse }: { selectedCourse: Course }) {
  return (
    <Image
      src="/phone-mockup.png"
      alt={`Eduriea dashboard showing ${selectedCourse.code}`}
      width={380}
      height={780}
      priority
      className="animate-float relative z-10 w-[300px] drop-shadow-2xl sm:w-[380px]"
    />
  );
}

function FloatingChip({
  icon,
  text,
  className,
}: {
  icon: React.ReactNode;
  text: string;
  className: string;
}) {
  return (
    <div
      className={`animate-float-chip absolute z-20 items-center gap-2 rounded-xl bg-white p-3 text-sm font-medium text-slate-900 shadow-lg ${className}`}
    >
      {icon}
      <span>{text}</span>
    </div>
  );
}

function QuizPanel({
  questions,
  answers,
  results,
  scoreLine,
  isLoading,
  onGenerate,
  onSubmit,
  onAnswer,
}: {
  questions: QuizQuestion[];
  answers: Record<string, string>;
  results: QuizResult[];
  scoreLine: string;
  isLoading: boolean;
  onGenerate: () => void;
  onSubmit: () => void;
  onAnswer: (questionId: string, value: string) => void;
}) {
  return (
    <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-widest text-emerald-600">
            Active Recall
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-slate-950">
            Past-question practice
          </h3>
        </div>
        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 font-display text-sm font-bold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" />
          Generate
        </button>
      </div>

      <div className="mt-6 space-y-5">
        {questions.length === 0 ? (
          <div className="rounded-3xl bg-emerald-50 p-5">
            <Trophy className="h-7 w-7 text-emerald-600" />
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Generate a short quiz from grounded course sources. Answers stay
              hidden until submission.
            </p>
          </div>
        ) : (
          questions.map((question, index) => (
            <div key={question.id} className="rounded-3xl bg-slate-50 p-4">
              <p className="font-display text-sm font-bold text-slate-950">
                {index + 1}. {question.question}
              </p>
              {question.options ? (
                <div className="mt-3 space-y-2">
                  {question.options.map((option) => (
                    <label
                      key={option}
                      className="flex cursor-pointer items-start gap-2 rounded-2xl bg-white px-3 py-2 text-sm text-slate-700"
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={(event) => onAnswer(question.id, event.target.value)}
                        className="mt-1 accent-emerald-600"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <input
                  value={answers[question.id] ?? ""}
                  onChange={(event) => onAnswer(question.id, event.target.value)}
                  placeholder="Type a short answer"
                  className="mt-3 h-11 w-full rounded-full border border-slate-200 bg-white px-4 text-sm outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                />
              )}
            </div>
          ))
        )}
      </div>

      {questions.length > 0 && (
        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 font-display text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:opacity-60"
        >
          Submit quiz
          <Check className="h-4 w-4" />
        </button>
      )}

      {scoreLine && (
        <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
          <p className="font-display text-lg font-bold">{scoreLine}</p>
          <div className="mt-4 space-y-4">
            {results.map((result, index) => (
              <div key={result.question_id} className="border-t border-white/10 pt-4">
                <p
                  className={
                    result.correct
                      ? "font-display text-sm font-bold text-emerald-300"
                      : "font-display text-sm font-bold text-rose-300"
                  }
                >
                  {index + 1}. {result.correct ? "Correct" : "Review"}
                </p>
                <p className="mt-1 text-sm leading-6 text-white/70">
                  {result.explanation}
                </p>
                <p className="mt-2 text-xs text-white/40">
                  Source: {result.citations[0]?.document_title ?? "Course source"}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
