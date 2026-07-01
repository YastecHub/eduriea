export type CourseId = "CHM101" | "GST101" | "CSC101";

export type SourceType = "reference" | "user_upload";

export type Citation = {
  chunk_id: string;
  content: string;
  document_title: string;
  page_ref: string;
  source_type: SourceType;
};

export type Course = {
  id: CourseId;
  code: string;
  title: string;
  department: string;
  accent: string;
  topic: string;
  reference: Citation[];
  uploadTemplate: Citation[];
  summary: string;
  quiz: Array<{
    id: string;
    question: string;
    type: "mcq" | "short";
    options?: string[];
    correct_answer: string;
    explanation: string;
    cited_chunk_ids: string[];
  }>;
};

export type UploadedDocument = {
  id: string;
  courseId: CourseId;
  title: string;
  topic: string;
  status: "ready";
  created_at: string;
  citations: Citation[];
};

export type QuizRecord = {
  id: string;
  courseId: CourseId;
  topic: string;
  questions: Course["quiz"];
};

type DemoState = {
  uploads: UploadedDocument[];
  quizzes: QuizRecord[];
};

const globalState = globalThis as typeof globalThis & {
  __edurieaDemoState?: DemoState;
};

export const demoState: DemoState =
  globalState.__edurieaDemoState ??
  (globalState.__edurieaDemoState = {
    uploads: [],
    quizzes: [],
  });

export const courses: Course[] = [
  {
    id: "CHM101",
    code: "CHM 101",
    title: "General Chemistry",
    department: "Science and health students",
    accent: "teal",
    topic: "Atomic structure and bonding",
    summary:
      "Grounded chemistry help for first-year students working through atoms, orbitals, bonding, and exam-style reasoning.",
    reference: [
      {
        chunk_id: "chm-ref-1",
        document_title: "CHM 101 Curated Reference Pack",
        page_ref: "p. 3",
        source_type: "reference",
        content:
          "Atomic structure explains matter in terms of protons, neutrons, and electrons. The atomic number is the number of protons, while mass number is the sum of protons and neutrons.",
      },
      {
        chunk_id: "chm-ref-2",
        document_title: "CHM 101 Curated Reference Pack",
        page_ref: "p. 7",
        source_type: "reference",
        content:
          "Chemical bonding occurs because atoms reach lower energy states through electron transfer or sharing. Ionic bonds involve transfer; covalent bonds involve sharing.",
      },
      {
        chunk_id: "chm-ref-3",
        document_title: "UNILAG-style CHM 101 Past Questions",
        page_ref: "Q12",
        source_type: "reference",
        content:
          "A common exam distinction is that isotopes have the same atomic number but different mass numbers because they contain different numbers of neutrons.",
      },
    ],
    uploadTemplate: [
      {
        chunk_id: "chm-upload-1",
        document_title: "Uploaded CHM 101 Lecture Slides",
        page_ref: "Slide 4",
        source_type: "user_upload",
        content:
          "Lecturer emphasis: when comparing isotopes, keep proton number constant and explain the difference using neutron number, not electron number.",
      },
      {
        chunk_id: "chm-upload-2",
        document_title: "Uploaded CHM 101 Lecture Slides",
        page_ref: "Slide 9",
        source_type: "user_upload",
        content:
          "For bonding questions, state the bond type first, then connect it to electron transfer or sharing and the stability of the outer shell.",
      },
    ],
    quiz: [
      {
        id: "chm-q1",
        type: "mcq",
        question: "Which statement best describes isotopes?",
        options: [
          "Atoms with the same atomic number but different mass numbers",
          "Atoms with different proton numbers and the same mass number",
          "Ions formed by gaining electrons",
          "Molecules joined by covalent bonds",
        ],
        correct_answer: "Atoms with the same atomic number but different mass numbers",
        explanation:
          "Isotopes keep the same proton number, so they are the same element, but differ in neutron number and therefore mass number.",
        cited_chunk_ids: ["chm-ref-3", "chm-upload-1"],
      },
      {
        id: "chm-q2",
        type: "mcq",
        question: "What is the main difference between ionic and covalent bonding?",
        options: [
          "Ionic bonding transfers electrons; covalent bonding shares electrons",
          "Ionic bonding shares electrons; covalent bonding transfers protons",
          "Both require neutron exchange",
          "Both occur only between noble gases",
        ],
        correct_answer: "Ionic bonding transfers electrons; covalent bonding shares electrons",
        explanation:
          "The reference source defines ionic bonds by electron transfer and covalent bonds by electron sharing.",
        cited_chunk_ids: ["chm-ref-2", "chm-upload-2"],
      },
      {
        id: "chm-q3",
        type: "short",
        question: "In one sentence, why do atoms form chemical bonds?",
        correct_answer: "Atoms form bonds to reach lower energy, more stable electron arrangements.",
        explanation:
          "The important idea is stability: atoms bond when transfer or sharing of electrons produces a lower-energy arrangement.",
        cited_chunk_ids: ["chm-ref-2"],
      },
    ],
  },
  {
    id: "GST101",
    code: "GST 101",
    title: "Use of English and Communication",
    department: "All first-year students",
    accent: "amber",
    topic: "Academic reading and argument",
    summary:
      "A broad university course track for summaries, comprehension, argument structure, and source-backed academic writing.",
    reference: [
      {
        chunk_id: "gst-ref-1",
        document_title: "GST 101 Academic Communication Notes",
        page_ref: "p. 2",
        source_type: "reference",
        content:
          "A strong academic paragraph usually contains a topic sentence, supporting evidence, explanation, and a closing link back to the main argument.",
      },
      {
        chunk_id: "gst-ref-2",
        document_title: "GST 101 Academic Communication Notes",
        page_ref: "p. 6",
        source_type: "reference",
        content:
          "Skimming helps a reader identify the main idea quickly, while scanning helps locate a specific detail such as a date, name, figure, or keyword.",
      },
      {
        chunk_id: "gst-ref-3",
        document_title: "GST 101 Practice Pack",
        page_ref: "Q5",
        source_type: "reference",
        content:
          "In comprehension questions, students should support answers with evidence from the passage rather than relying on personal opinion.",
      },
    ],
    uploadTemplate: [
      {
        chunk_id: "gst-upload-1",
        document_title: "Uploaded GST 101 Tutorial Notes",
        page_ref: "Slide 2",
        source_type: "user_upload",
        content:
          "Tutor instruction: every argumentative answer should make a claim, give evidence, and explain how the evidence proves the claim.",
      },
      {
        chunk_id: "gst-upload-2",
        document_title: "Uploaded GST 101 Tutorial Notes",
        page_ref: "Slide 6",
        source_type: "user_upload",
        content:
          "For exam passages, underline the question keyword before returning to the passage to find direct support.",
      },
    ],
    quiz: [
      {
        id: "gst-q1",
        type: "mcq",
        question: "What is the purpose of a topic sentence?",
        options: [
          "To state the paragraph's main point",
          "To list every source in the essay",
          "To replace supporting evidence",
          "To end the essay abruptly",
        ],
        correct_answer: "To state the paragraph's main point",
        explanation:
          "A topic sentence signals the paragraph's controlling idea before evidence and explanation develop it.",
        cited_chunk_ids: ["gst-ref-1"],
      },
      {
        id: "gst-q2",
        type: "mcq",
        question: "When should a student use scanning?",
        options: [
          "When looking for a specific detail",
          "When trying to memorize a whole textbook",
          "When avoiding the passage completely",
          "When writing without evidence",
        ],
        correct_answer: "When looking for a specific detail",
        explanation:
          "Scanning is the reading strategy for finding exact details like names, dates, figures, or keywords.",
        cited_chunk_ids: ["gst-ref-2", "gst-upload-2"],
      },
      {
        id: "gst-q3",
        type: "short",
        question: "What three things should an argumentative answer contain?",
        correct_answer: "A claim, evidence, and an explanation linking the evidence to the claim.",
        explanation:
          "The uploaded tutorial notes frame argument as claim plus evidence plus explanation.",
        cited_chunk_ids: ["gst-upload-1"],
      },
    ],
  },
  {
    id: "CSC101",
    code: "CSC 101",
    title: "Introduction to Computer Science",
    department: "Computing and digital literacy",
    accent: "indigo",
    topic: "Algorithms and problem solving",
    summary:
      "Introductory computer science support for algorithms, pseudocode, debugging, and beginner programming logic.",
    reference: [
      {
        chunk_id: "csc-ref-1",
        document_title: "CSC 101 Computing Foundations",
        page_ref: "p. 4",
        source_type: "reference",
        content:
          "An algorithm is a finite sequence of clear, ordered steps for solving a problem or performing a computation.",
      },
      {
        chunk_id: "csc-ref-2",
        document_title: "CSC 101 Computing Foundations",
        page_ref: "p. 9",
        source_type: "reference",
        content:
          "Pseudocode expresses program logic in human-readable steps without requiring the exact syntax of a programming language.",
      },
      {
        chunk_id: "csc-ref-3",
        document_title: "CSC 101 Practice Pack",
        page_ref: "Q8",
        source_type: "reference",
        content:
          "A loop is used when an instruction or block of instructions must be repeated until a condition changes or a counter reaches a limit.",
      },
    ],
    uploadTemplate: [
      {
        chunk_id: "csc-upload-1",
        document_title: "Uploaded CSC 101 Lab Notes",
        page_ref: "Slide 3",
        source_type: "user_upload",
        content:
          "Lab instruction: before writing code, define the input, processing steps, output, and stopping condition.",
      },
      {
        chunk_id: "csc-upload-2",
        document_title: "Uploaded CSC 101 Lab Notes",
        page_ref: "Slide 8",
        source_type: "user_upload",
        content:
          "For loops are best for known repetition counts, while while loops are best when repetition depends on a condition.",
      },
    ],
    quiz: [
      {
        id: "csc-q1",
        type: "mcq",
        question: "Which option best defines an algorithm?",
        options: [
          "A finite sequence of clear steps for solving a problem",
          "A computer brand",
          "A random list of variables",
          "A drawing with no order",
        ],
        correct_answer: "A finite sequence of clear steps for solving a problem",
        explanation:
          "The reference definition stresses that an algorithm is finite, ordered, and problem-directed.",
        cited_chunk_ids: ["csc-ref-1"],
      },
      {
        id: "csc-q2",
        type: "mcq",
        question: "Why is pseudocode useful?",
        options: [
          "It describes logic without strict language syntax",
          "It runs faster than compiled code",
          "It replaces all testing",
          "It is only used for hardware repair",
        ],
        correct_answer: "It describes logic without strict language syntax",
        explanation:
          "Pseudocode helps students plan program logic in readable steps before choosing exact syntax.",
        cited_chunk_ids: ["csc-ref-2"],
      },
      {
        id: "csc-q3",
        type: "short",
        question: "When should a programmer use a loop?",
        correct_answer: "When a set of instructions must be repeated until a condition or count is met.",
        explanation:
          "The course reference links loops to repeated instructions controlled by a counter or condition.",
        cited_chunk_ids: ["csc-ref-3", "csc-upload-2"],
      },
    ],
  },
];

export function getCourse(courseId: string | null | undefined) {
  return courses.find((course) => course.id === courseId) ?? courses[0];
}

export function getCourseSources(courseId: CourseId) {
  const course = getCourse(courseId);
  const uploads = demoState.uploads
    .filter((upload) => upload.courseId === course.id)
    .flatMap((upload) => upload.citations);

  return [...course.reference, ...uploads];
}

export function createUpload(courseId: CourseId, title: string, topic?: string) {
  const course = getCourse(courseId);
  const id = `upload-${Date.now()}`;
  const citations = course.uploadTemplate.map((citation, index) => ({
    ...citation,
    chunk_id: `${id}-${index + 1}`,
    document_title: title || citation.document_title,
  }));

  const upload: UploadedDocument = {
    id,
    courseId: course.id,
    title: title || `${course.code} lecture upload`,
    topic: topic || course.topic,
    status: "ready",
    created_at: new Date().toISOString(),
    citations,
  };

  demoState.uploads = [
    ...demoState.uploads.filter((item) => item.courseId !== course.id),
    upload,
  ];

  return upload;
}

export function tokenise(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2);
}

export function retrieveSources(courseId: CourseId, query: string, topK = 4) {
  const queryTokens = new Set(tokenise(query));
  const sources = getCourseSources(courseId);

  return sources
    .map((source) => {
      const sourceTokens = tokenise(source.content);
      const overlap = sourceTokens.filter((token) => queryTokens.has(token)).length;
      return { source, score: overlap };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .filter((item, index) => item.score > 0 || index < 2)
    .map((item) => item.source);
}

export function buildAnswer(courseId: CourseId, query: string) {
  const course = getCourse(courseId);
  const queryTokens = tokenise(query);
  const unsupportedSignals = [
    "football",
    "celebrity",
    "stock",
    "crypto",
    "bet",
    "weather",
    "jamb",
    "romance",
    "medicine dosage",
  ];
  const isUnsupported =
    query.trim().length < 6 ||
    unsupportedSignals.some((signal) => query.toLowerCase().includes(signal));
  const citations = retrieveSources(course.id, query);
  const overlap = citations.reduce((total, citation) => {
    const tokens = new Set(tokenise(citation.content));
    return total + queryTokens.filter((token) => tokens.has(token)).length;
  }, 0);

  if (isUnsupported || overlap === 0) {
    return {
      answer:
        "I cannot answer that confidently from the available Eduriea sources for this course. Upload the relevant lecture material or choose a topic covered by the course pack, and I will ground the answer in citations instead of guessing.",
      confidence: "low" as const,
      citations: citations.slice(0, 2),
    };
  }

  const uploadCitation = citations.find((citation) => citation.source_type === "user_upload");
  const referenceCitation = citations.find((citation) => citation.source_type === "reference");
  const sourceLine = uploadCitation
    ? `Your uploaded material adds the lecturer-specific emphasis: ${uploadCitation.content}`
    : `The reference pack gives the core explanation: ${citations[0]?.content}`;

  return {
    answer:
      `${course.code} answer: ${referenceCitation?.content ?? citations[0]?.content} ` +
      `${sourceLine} For an exam answer, state the key term first, explain the mechanism in simple steps, and tie the final sentence back to the question asked.`,
    confidence: "high" as const,
    citations,
  };
}

export function createQuiz(courseId: CourseId) {
  const course = getCourse(courseId);
  const id = `quiz-${Date.now()}`;
  const quiz = {
    id,
    courseId: course.id,
    topic: course.topic,
    questions: course.quiz,
  };
  demoState.quizzes = [quiz, ...demoState.quizzes].slice(0, 12);
  return quiz;
}

export function getCitationById(chunkId: string) {
  const allSources = courses.flatMap((course) => [
    ...course.reference,
    ...course.uploadTemplate,
    ...demoState.uploads.flatMap((upload) => upload.citations),
  ]);

  return allSources.find((source) => source.chunk_id === chunkId);
}
