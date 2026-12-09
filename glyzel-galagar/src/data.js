// Content as config. Add or edit a project here; layout code reads it as-is.
//
// Images are never cropped. Each gallery item says how to frame it:
//   web     — desktop screenshot in a browser frame, full width
//   mobile  — phone screenshot in a phone frame, full height
//   diagram — figure on a white panel (ERDs, hardware wiring)
// `cover` is what the project card shows: { kind: "web", src } or
// { kind: "mobile", srcs: [..] } (2–3 phones side by side).
//
// createdAt / updatedAt come from the GitHub repository (UTC ISO strings);
// pages show them in Philippine time.

export const PROFILE = {
  name: "Glyzel Galagar",
  role: "Full-Stack Developer & AI Engineer",
  location: "Cebu, Philippines",
  email: "glyzelgalagar27@gmail.com",
  github: "https://github.com/galazel",
  linkedin: "https://www.linkedin.com/in/glyzel-galagar",
  resume: "/Glyzel_Galagar_Resume.pdf",
};

const gh = (repo) => `https://github.com/galazel/${repo}`;
const img = (slug, file) => `/projects/${slug}/${file}`;

const ALL_PROJECTS = [
  {
    slug: "rebyu",
    status: "finished",
    title: "REBYU",
    category: "Capstone project · Web platform · AI",
    tagline: "Adaptive certification-review platform for TOPCIT, IT Passport and the FE Exam.",
    description: [
      "REBYU is an adaptive certification-review platform. Learners study a structured curriculum, sit assessments that are graded per question type, and get a study plan and a priority order built from what a Bayesian model believes they actually know.",
      "It serves four roles. Learners review and earn certificates; platform admins generate certifications with AI and manage the question bank and challenge arenas; institution owners buy seats and track their school; department heads manage sections and check in on learners at risk.",
    ],
    problem: "Students reviewing for IT certifications such as TOPCIT, IT Passport and the FE Exam rarely have a structured, local reviewer. Studying is unguided: they reread whole topics, can't tell which ones they have actually mastered, and schools have no clear view of how their learners are doing before the exam.",
    solution: "REBYU organises each certification into a learning path of categories, modules and lessons, then measures mastery from answered questions with Bayesian Knowledge Tracing. Every lesson gets a priority from critical to strong, retakes are rebuilt around the learner's weakest areas, and a dated study plan schedules active recall, Pomodoro and spaced repetition up to the exam date.",
    features: [
      "AI certification generation: upload source documents and the server builds the curriculum, lessons and quizzes with live progress, and can add more modules later",
      "Learning paths: each certification holds major categories, modules and lessons",
      "Block-based lessons (headings, lists, images, video, tabs, accordions, flip cards) built in a three-pane editor",
      "Assessments: diagnostic, lesson quiz, unit exams and mock exam, with attempts snapshotted so a paper can't change mid-attempt",
      "Per-type grading: multiple choice, short answer, rubric-graded descriptive, programming run against test cases in Judge0, and diagrams compared with a reference",
      "Adaptive retakes weighted toward the learner's weakest lessons and difficulty levels",
      "Bayesian Knowledge Tracing service: mastery per lesson and a priority tag that drives recommendations",
      "Study plans across certifications with Active Recall, Pomodoro and SM-2 spaced repetition on a calendar",
      "Challenge arenas: CodeStrike (programming), Blueprint Arena (diagrams) and World Cup",
      "Certificates of completion with certificate numbers, printable as PDF, plus badges and achievements",
      "Four roles: learner, platform admin, institution owner and department head, each with its own dashboard",
      "Institutions: certificate seats, licenses and renewals, departments and sections, learner invitations and analytics",
    ],
    role: "Lead developer: architecture, backend, adaptive service and front end",
    createdAt: "2026-06-22T13:42:55Z",
    updatedAt: "2026-12-03T18:05:24Z",
    tech: ["React", "Spring Boot", "Java", "FastAPI", "LangGraph", "LangChain", "PostgreSQL", "Qdrant", "AWS", "Redis", "RabbitMQ", "Docker", "Judge0", "TanStack Query", "Tailwind CSS", "Python", "Supabase", "Railway"],
    live: "https://www.rebyu.online/",
    repo: gh("rebyu"),
    cover: { kind: "web", src: img("rebyu", "learner-dashboard.jpg") },
    gallery: [
      { role: "Learner", kind: "web", src: img("rebyu", "learner-dashboard.jpg"), title: "Progress dashboard", caption: "Today's plan, chance of passing, study streak and exam countdown." },
      { role: "Learner", kind: "web", src: img("rebyu", "learner-learning.jpg"), title: "My learning", caption: "Enrolled certifications with progress, badges and achievements." },
      { role: "Learner", kind: "web", src: img("rebyu", "learner-lesson.jpg"), title: "Lesson", caption: "Curriculum outline on the left, one section at a time on the right." },
      { role: "Learner", kind: "web", src: img("rebyu", "learner-plan.jpg"), title: "Study calendar", caption: "The study plan scheduled day by day across certifications up to the exam date." },
      { role: "Learner", kind: "web", src: img("rebyu", "learner-mindmap.jpg"), title: "Mind map", caption: "A lesson turned into an interactive mind map." },
      { role: "Learner", kind: "web", src: img("rebyu", "learner-codestrike.jpg"), title: "CodeStrike arena", caption: "Programming problems in timed stages, judged on correctness." },
      { role: "Learner", kind: "web", src: img("rebyu", "learner-certificate.jpg"), title: "Certificate of completion", caption: "Issued with a certificate number when the review is complete, printable as PDF." },
      { role: "Platform admin", kind: "web", src: img("rebyu", "admin-dashboard.jpg"), title: "Admin overview", caption: "Active users, learners per certification and revenue." },
      { role: "Platform admin", kind: "web", src: img("rebyu", "admin-generating.jpg"), title: "AI certification generation", caption: "Source documents → curriculum → lessons and quizzes, built on the server with live progress." },
      { role: "Platform admin", kind: "web", src: img("rebyu", "admin-add-with-ai.jpg"), title: "Add to a certification with AI", caption: "Generate new modules or lessons and append them without touching existing content." },
      { role: "Platform admin", kind: "web", src: img("rebyu", "admin-certification.jpg"), title: "Certification outline", caption: "Major categories, modules and lessons of a generated certification." },
      { role: "Platform admin", kind: "web", src: img("rebyu", "admin-question-bank.jpg"), title: "Question bank", caption: "Every question by lesson, type, difficulty and status." },
      { role: "Platform admin", kind: "web", src: img("rebyu", "admin-blueprint.jpg"), title: "Blueprint Arena setup", caption: "Diagram problems configured per certification and lesson." },
      { role: "Institution owner", kind: "web", src: img("rebyu", "inst-dashboard.jpg"), title: "Institution dashboard", caption: "Seats used, average progress and pass rates across departments." },
      { role: "Institution owner", kind: "web", src: img("rebyu", "inst-programs.jpg"), title: "Certifications and seats", caption: "Access window and seat usage for each certification." },
      { role: "Department head", kind: "web", src: img("rebyu", "head-dashboard.jpg"), title: "Department dashboard", caption: "Completion, pass rate and learners who need a check-in." },
      { role: "Department head", kind: "web", src: img("rebyu", "head-certifications.jpg"), title: "Department certifications", caption: "Seats and assigned learners per certification." },
    ],
  },
  {
    slug: "interbyu",
    status: "finished",
    title: "Interbyu",
    category: "Web app · AI",
    tagline: "Job-application and interview simulator: AI resume screening, then a live voice interview.",
    description: [
      "Interbyu simulates the whole hiring process. Applicants pick a real job posting, upload a resume that an AI recruiter screens against the role, and, if they pass, join a voice interview that asks follow-up questions built from their own experience.",
      "Every answer is scored and the applicant gets structured feedback on strengths, weaknesses and missing skills, so they can practise before applying for real.",
    ],
    problem: "Fresh graduates and career shifters often go into their first interviews with no practice and no idea how a recruiter reads their resume. Mock interviews with real people are hard to arrange, and generic question lists don't match the job or the applicant's own experience.",
    solution: "Interbyu recreates the real process end to end. An AI recruiter screens the resume against an actual job posting and explains the result, then a voice interviewer asks questions grounded in that resume and the role, with follow-ups, and scores every answer with concrete feedback.",
    features: [
      "Job board with filters for date, experience level, employment type and country",
      "AI resume screening (ATS-style): match score, matched skills, strengths, weaknesses and suggestions",
      "Live voice interview over WebRTC: the interviewer speaks, listens and asks follow-ups",
      "Easy, Standard and Hard difficulty, with attempt history",
      "LangGraph agents with schema-validated outputs; RAG over resume embeddings in Qdrant",
      "Device check for camera and microphone before joining",
    ],
    role: "Solo project: design, front end, backend and AI agents",
    createdAt: "2026-07-25T20:50:55Z",
    updatedAt: "2026-08-19T22:31:54Z",
    tech: ["React", "Python", "FastAPI", "LangGraph", "LangChain", "Groq", "Qdrant", "PostgreSQL", "AWS", "TypeScript", "Tailwind CSS", "WebRTC", "Vercel"],
    live: "https://interbyu.vercel.app/",
    repo: gh("interbyu"),
    cover: { kind: "web", src: img("interbyu", "jobs.png") },
    gallery: [
      { kind: "web", src: img("interbyu", "jobs.png"), title: "Job board", caption: "Search postings and open one to practise for it." },
      { kind: "web", src: img("interbyu", "shot-2.png"), title: "Step 1: screen your resume", caption: "Upload a PDF or DOCX; the interview is built from it." },
      { kind: "web", src: img("interbyu", "shot-3.png"), title: "Screening result", caption: "Match score with a written assessment of fit." },
      { kind: "web", src: img("interbyu", "shot-4.png"), title: "Strengths and weaknesses", caption: "Matched skills, strengths and gaps, then on to the interview." },
      { kind: "web", src: img("interbyu", "shot-5.png"), title: "Step 2: take the interview", caption: "Pick a difficulty and see previous attempts." },
    ],
  },
  {
    slug: "gabai",
    status: "ongoing",
    title: "GABAI",
    category: "Mobile app + hardware · Team",
    tagline: "AI assistive smart glasses for visually impaired people, with a companion app for their guardians.",
    description: [
      "GABAI is a pair of AI-powered smart glasses that help blind and visually impaired people move around more independently. A camera on the frame detects obstacles and objects, and the glasses describe them out loud; the wearer talks to the assistant through a built-in microphone.",
      "The Android companion app lets guardians pair the glasses by QR code, follow the people they look after, plan trips and watch them live on a map, and get emergency SOS alerts with GPS location.",
    ],
    problem: "People who are blind or visually impaired depend on canes, guide dogs or other people to get around, and they can still miss obstacles at head height or things they cannot feel. Their families have no easy way to know where they are or whether they need help.",
    solution: "GABAI puts a camera, microphone and speakers on a pair of glasses so an AI can spot obstacles and describe the surroundings out loud on request. A companion app keeps guardians connected: they pair the glasses, follow planned trips live and receive SOS alerts with location.",
    features: [
      "Android app in Kotlin and Jetpack Compose with Google sign-in",
      "QR pairing of the glasses using CameraX",
      "Guardian dashboard: people, devices online and alert history",
      "Planned trips with live progress on a map",
      "Child profile with device status, battery and emergency SOS",
      "FastAPI auth service (JWT, bcrypt) on PostgreSQL via SQLAlchemy",
      "Hardware: XIAO ESP32-S3 Sense (camera and mic), amplifier and speaker, Li-Po battery, pogo-pin charging case with solar backup",
    ],
    role: "Team research project (UCLM): mobile app and backend",
    createdAt: "2026-12-06T14:53:38Z",
    updatedAt: "2026-12-08T16:23:45Z",
    tech: ["Kotlin", "Jetpack Compose", "Python", "FastAPI", "LangChain", "OpenRouter", "Google Maps SDK", "Retrofit", "SQLAlchemy", "PostgreSQL", "Android", "CameraX", "ESP32-S3"],
    repo: gh("gabai"),
    cover: { kind: "mobile", srcs: [img("gabai", "home.webp"), img("gabai", "profile.webp"), img("gabai", "trip.webp")] },
    gallery: [
      { kind: "mobile", src: img("gabai", "home.webp"), title: "Guardian home", caption: "Safety overview of the people you look after." },
      { kind: "mobile", src: img("gabai", "profile.webp"), title: "Child profile", caption: "Device status, battery, alerts, planned trips and SOS." },
      { kind: "mobile", src: img("gabai", "trip.webp"), title: "Create a planned trip", caption: "Name the trip and search for the destination." },
      { kind: "mobile-wide", src: img("gabai", "scan.png"), title: "Pair the glasses", caption: "Scan the QR code on the frame to pair automatically." },
      { kind: "diagram", src: img("gabai", "hardware.png"), title: "Glasses wiring", caption: "ESP32-S3 Sense board, audio amplifier, speaker, battery and controls." },
      { kind: "diagram", src: img("gabai", "charging.png"), title: "Charging case", caption: "USB-C charging with a solar backup layer." },
    ],
  },
  {
    slug: "e-boto",
    status: "finished",
    title: "eBoto",
    category: "Desktop app",
    tagline: "University election system: candidates, ballots, live results and winners.",
    description: [
      "eBoto runs university-wide student elections on the desktop. Administrators create elections, departments, positions and candidates; students register, vote once per election, and everyone can follow live results until the winners are declared.",
    ],
    problem: "Student elections run on paper ballots or shared spreadsheets are slow to count, easy to dispute and open to double voting. Results come out days later and there is no clean record of who won each position.",
    solution: "eBoto moves the whole election into one desktop system backed by SQL Server. Each student account can vote only once per election, enforced by the database and the app, results tally automatically as votes come in, and voters get a summary of their ballot they can export.",
    features: [
      "Admin dashboard for ongoing and ended elections",
      "Candidate, position and department management",
      "Ballot casting with one vote per student enforced in the schema and in validation",
      "Live results and automatic winner tallying",
      "Vote summary with QR code and PDF export",
      "Passwords hashed with PBKDF2 (SHA-256)",
    ],
    role: "Developer: database design and application",
    createdAt: "2025-11-02T22:17:06Z",
    updatedAt: "2025-12-29T15:09:48Z",
    tech: ["C#", ".NET Framework", "Windows Forms", "Entity Framework", "SQL Server"],
    repo: gh("eBoto_election_system"),
    cover: { kind: "web", src: img("eboto", "admin-ongoing.png") },
    gallery: [
      { role: "Voter", kind: "web", src: img("eboto", "voter-dashboard.png"), title: "Voter dashboard", caption: "The voter's profile and the active election for their department, with a Vote Now button." },
      { role: "Voter", kind: "web", src: img("eboto", "vote-now.png"), title: "Casting a ballot", caption: "One candidate per position, with a running summary before confirming." },
      { role: "Administrator", kind: "web", src: img("eboto", "admin-dashboard.png"), title: "Admin dashboard", caption: "Totals for voters, elections and votes, plus the voter and ballot records." },
      { role: "Administrator", kind: "web", src: img("eboto", "create-election.png"), title: "Create an election", caption: "Name, description, department and its candidates." },
      { role: "Administrator", kind: "web", src: img("eboto", "admin-ongoing.png"), title: "Ongoing elections", caption: "Live tally per position while voting is open." },
      { role: "Administrator", kind: "web", src: img("eboto", "admin-results.png"), title: "Official results", caption: "Winners of each position once an election ends, exportable as a PDF." },
    ],
  },
  {
    slug: "infrastrack",
    status: "finished",
    title: "INFRASTRACK",
    category: "Web app · AI · Microservices",
    tagline: "AI construction-progress assistant: homeowners ask about their build and get answers from the contractor's own updates.",
    description: [
      "INFRASTRACK connects homeowners with the contractor building their house. Contractors post daily progress updates with site photos and reports; homeowners link to the project with a code and simply ask an AI assistant how the build is going, what stage it is at or to show the latest photos.",
      "The backend is a set of Spring Boot microservices (accounts, projects, conversations and AI) behind a Spring Cloud gateway with Eureka service discovery. The AI service uses LangChain4j with pgvector to answer from the project's own records.",
    ],
    problem: "Homeowners building a house rarely know where the project stands. They have to call or message the contractor for every update, and progress reports, plans and photos are scattered across chats and files.",
    solution: "Every update the contractor posts, with its photos and attached reports, is stored and indexed per project. The homeowner gets a chat assistant that answers in plain language from those records (stages completed, what's next, the latest site photos), so nobody has to chase anyone for a status update.",
    features: [
      "Contractor workspace: create projects, share a client code, and post dated progress updates with photos and reports",
      "Progress tracking per project, with stages and overall completion",
      "Homeowner AI assistant that answers from the project's updates, reports and blueprints, and shows site photos",
      "Retrieval-augmented answers with LangChain4j, OpenAI models and pgvector embeddings",
      "Document parsing of PDF and Office reports (Apache PDFBox and POI)",
      "Microservices: account, project, conversation and AI services behind a Spring Cloud Gateway with Eureka discovery",
      "Sign-in with AWS Cognito; files stored in Amazon S3",
    ],
    role: "Full-stack developer: microservices, AI service and front end",
    createdAt: "2026-03-25T11:35:47Z",
    updatedAt: "2026-04-16T21:33:06Z",
    tech: ["React", "Spring Boot", "LangChain4j", "pgvector", "PostgreSQL", "AWS", "Spring Security", "Hibernate", "TanStack Query", "Tailwind CSS", "Spring Cloud", "Java", "TypeScript", "OpenAI", "Docker", "Vercel"],
    live: "https://1-2-infrastrack.vercel.app/",
    repo: gh("infrastrack"),
    cover: { kind: "web", src: img("infrastrack", "landing.png") },
    gallery: [
      { kind: "web", src: img("infrastrack", "landing.png"), title: "Landing page", caption: "Ask anything, see the work, no chasing." },
      { kind: "web", src: img("infrastrack", "assistant.png"), title: "AI assistant", caption: "The homeowner asks about the build; answers come from the contractor's updates and photos." },
      { kind: "web", src: img("infrastrack", "project.png"), title: "Contractor project page", caption: "Client code, overall progress and dated updates with photos and reports." },
    ],
  },
  {
    slug: "artstream",
    status: "finished",
    title: "ArtStream",
    category: "Desktop app · Java",
    tagline: "Commission system where clients send art requests to artists by style.",
    description: [
      "ArtStream is a JavaFX desktop application that connects clients with artists. Clients browse artists by style (portrait, charcoal, digital and landscape) and send commission requests; artists review incoming requests from their own dashboard and accept or decline them.",
      "It was our first Java programming project, built with JavaFX and FXML for the interface and Hibernate over MySQL for persistence.",
    ],
    problem: "Art commissions are usually arranged through scattered direct messages, so clients struggle to find an artist for the style they want and artists lose track of who asked for what.",
    solution: "ArtStream gives both sides one place: clients pick a style, browse artists and submit a commission; artists see every request on a dashboard with its status (pending or accepted).",
    features: [
      "Separate registration and login for clients and artists",
      "Browse artists by style: portrait, charcoal, digital art and landscape",
      "Commission request forms per style",
      "Artist dashboard to review, accept or decline requests",
      "Client dashboard showing each request's status",
      "Data stored in MySQL through Hibernate ORM",
    ],
    role: "Developer (team project)",
    createdAt: "2025-05-23T07:33:29Z",
    updatedAt: "2025-05-30T05:04:51Z",
    tech: ["Java", "JavaFX", "Hibernate", "MySQL", "Maven"],
    repo: gh("Revised-Artstream-Project"),
    cover: { kind: "web", src: img("artstream", "artists.png") },
    gallery: [
      { kind: "web", src: img("artstream", "artists.png"), title: "Browse artists by style", caption: "Clients choose digital, portrait, landscape or charcoal artists." },
      { kind: "web", src: img("artstream", "commission-form.png"), title: "Commission request", caption: "Name, contact, description, materials and the date the piece is needed." },
      { kind: "web", src: img("artstream", "artist-dashboard.png"), title: "Artist dashboard", caption: "Pending commissions and the number of clients the artist has." },
    ],
  },
  {
    slug: "ethereal-vision",
    status: "finished",
    title: "Ethereal Vision",
    category: "Website · Front end",
    tagline: "Our first website: an online gallery and shop for original artwork.",
    description: [
      "Ethereal Vision is a multi-page website for an art shop, built with only HTML, CSS and JavaScript. Visitors browse artwork by category (hot, popular, full body and portrait), see each piece's size and price, read about the artists and leave feedback through a customer survey.",
    ],
    problem: "Independent artists need a simple place to show their work and its prices, and a way to hear back from customers.",
    solution: "A static, multi-page site with a gallery split by category, artist profiles and a customer-satisfaction survey with client-side validation. No framework, just HTML, CSS and JavaScript.",
    features: [
      "Landing page with an artwork collage and call to action",
      "Product gallery by category with size and price for each piece",
      "About and artist profile pages",
      "Customer-satisfaction survey with form validation in JavaScript",
      "Log-in page with client-side checks",
    ],
    role: "Front-end developer (team project)",
    createdAt: "2024-02-20T23:12:28Z",
    updatedAt: "2025-09-09T18:01:07Z",
    tech: ["HTML", "CSS", "JavaScript"],
    repo: gh("ethereal-vision"),
    cover: { kind: "web", src: img("ethereal-vision", "home.jpg") },
    gallery: [
      { kind: "web", src: img("ethereal-vision", "home.jpg"), title: "Home", caption: "Welcome page with an artwork collage." },
      { kind: "web", src: img("ethereal-vision", "popular.jpg"), title: "Popular artworks", caption: "The most-loved pieces, each with its size and price." },
      { kind: "web", src: img("ethereal-vision", "hot.jpg"), title: "Hot category", caption: "Bestselling character art, browsable by category tabs." },
      { kind: "web", src: img("ethereal-vision", "portrait.jpg"), title: "Portraits", caption: "Character portraits with year, dimensions and price." },
      { kind: "web", src: img("ethereal-vision", "fullbody.jpg"), title: "Full-body art", caption: "Full-body character pieces in the same gallery layout." },
      { kind: "web", src: img("ethereal-vision", "about.jpg"), title: "About us", caption: "The studio's story over full-bleed artwork." },
    ],
  },
];

// Featured projects in the order they appear on the site. Edit this list to reorder.
// Any project not listed here is added after these, newest first.
const ORDER = ["gabai", "rebyu", "interbyu", "infrastrack", "e-boto", "artstream", "ethereal-vision"];
const rank = (p) => { const i = ORDER.indexOf(p.slug); return i === -1 ? ORDER.length : i; };
// status: "ongoing" | "finished"
export const PROJECTS = [...ALL_PROJECTS].sort((a, b) => rank(a) - rank(b) || b.createdAt.localeCompare(a.createdAt));

// Smaller projects, listed under the featured cards and linked to GitHub.
// Each shows as "finished" unless it sets status: "ongoing".
export const OTHER_PROJECTS = [
  { title: "OH-OH-PEACE", year: "2026", tagline: "Coding practice platform focused only on OOP concepts.", tech: ["React", "Spring Boot", "AWS"], repo: gh("oh-oh-peace") },
  { title: "ChatMate", year: "2026", tagline: "Contractor bot assistant for following a house build.", tech: ["React", "Spring Boot"], repo: gh("chatmate") },
  { title: "Spring Boot Roadmap", year: "2025", tagline: "Hands-on backend projects: REST APIs, AWS S3/EC2/RDS, Keycloak.", tech: ["Spring Boot", "Java", "AWS"], repo: gh("spring-boot-roadmap") },
  { title: "CanCan", year: "2025", tagline: "First full-stack e-commerce application.", tech: ["React", "Spring Boot"], repo: gh("cencen") },
  { title: "Pizzeria", year: "2025", tagline: "Responsive front-end built with React and Tailwind CSS.", tech: ["React", "Tailwind CSS"], repo: gh("pizzeria") },
];

export const SKILLS = [
  { group: "AI & LLM engineering", items: ["LangChain", "LangGraph", "LangChain4j", "Qdrant", "pgvector", "Groq", "OpenRouter"] },
  { group: "Backend", items: ["Java", "Spring Boot", "Spring Security", "Hibernate", "FastAPI", "Python", "RabbitMQ"] },
  { group: "Web", items: ["React", "TanStack Query", "React Router", "Tailwind CSS", "JavaScript", "HTML", "CSS"] },
  { group: "Mobile", items: ["Kotlin", "Jetpack Compose", "Android", "Retrofit"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Supabase"] },
  { group: "Cloud & DevOps", items: ["AWS", "Docker", "Vercel", "Railway", "Linux", "Git"] },
  { group: "Tools", items: ["IntelliJ IDEA", "Maven", "Postman", "Swagger", "Claude Code"] },
];

export const EDUCATION = [
  { title: "BS Information Technology", org: "University of Cebu Lapu-Lapu and Mandaue", date: "2023 – 2027", tag: "OWWA EDSP Scholar" },
  { title: "Senior High School, STEM strand", org: "University of Cebu Lapu-Lapu and Mandaue", date: "2022 – 2023" },
];

export const AWARDS = [
  { title: "2nd Place, General Information Technology Quiz", org: "11th ICT Congress 2025, SM Seaside Cebu", date: "Apr 2025" },
  { title: "Champion, General Information Technology Quiz", org: "UCLM CCS Days 2025, Mandaue City", date: "Feb 2025" },
  { title: "OWWA EDSP Scholar", org: "Overseas Workers Welfare Administration, Education for Development Scholarship Program", date: "Jul 2023 – Present" },
];

const TZ = "Asia/Manila";
export function formatDate(iso) {
  return new Intl.DateTimeFormat("en-US", { timeZone: TZ, month: "long", day: "numeric", year: "numeric" }).format(new Date(iso));
}
export function formatDateTime(iso) {
  return new Intl.DateTimeFormat("en-US", { timeZone: TZ, month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(iso)) + " PHT";
}
export const yearOf = (iso) => new Date(iso).getUTCFullYear();
