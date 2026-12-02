
"use client";

import { useLanguage } from "@/components/LanguageProvider";
import HomeLearningProgress from "@/components/HomeLearningProgress";

const courses = [
  {
    number: "01",
    title: "HTML & CSS",
    description: {
      en: "Build beautiful websites from the ground up.",
      bn: "শুরু থেকে সুন্দর website তৈরি করতে শেখো।",
    },
    level: { en: "Beginner", bn: "শুরুর পর্যায়" },
    lessons: { en: "31 lessons", bn: "৩১টি lesson" },
    href: "/courses/html-css",
  },
  {
    number: "02",
    title: "JavaScript",
    description: {
      en: "Bring your websites to life with code.",
      bn: "Code দিয়ে website-কে interactive করে তোলো।",
    },
    level: { en: "Beginner", bn: "শুরুর পর্যায়" },
    lessons: { en: "Coming soon", bn: "শীঘ্রই আসছে" },
    href: "#courses",
  },
  {
    number: "03",
    title: "Java",
    description: {
      en: "Learn programming with a powerful language.",
      bn: "একটি শক্তিশালী programming language দিয়ে শেখো।",
    },
    level: { en: "Beginner", bn: "শুরুর পর্যায়" },
    lessons: { en: "Coming soon", bn: "শীঘ্রই আসছে" },
    href: "#courses",
  },
  {
    number: "04",
    title: "Python",
    description: {
      en: "Start building real-world programming skills.",
      bn: "বাস্তব programming দক্ষতা তৈরি শুরু করো।",
    },
    level: { en: "Beginner", bn: "শুরুর পর্যায়" },
    lessons: { en: "Coming soon", bn: "শীঘ্রই আসছে" },
    href: "#courses",
  },
  {
    number: "05",
    title: "SQL & Databases",
    description: {
      en: "Understand how data is stored and managed.",
      bn: "Data কীভাবে সংরক্ষণ ও পরিচালনা করা হয় শেখো।",
    },
    level: { en: "Beginner", bn: "শুরুর পর্যায়" },
    lessons: { en: "Coming soon", bn: "শীঘ্রই আসছে" },
    href: "#courses",
  },
  {
    number: "06",
    title: "Git & GitHub",
    description: {
      en: "Learn to manage and share your code.",
      bn: "নিজের code পরিচালনা ও share করতে শেখো।",
    },
    level: { en: "Beginner", bn: "শুরুর পর্যায়" },
    lessons: { en: "Coming soon", bn: "শীঘ্রই আসছে" },
    href: "#courses",
  },
];

function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CourseCard({
  course,
  language,
}: {
  course: (typeof courses)[number];
  language: "en" | "bn";
}) {
  return (
    <a
      href={course.href}
      className="course-card group rounded-[1.5rem] border border-[#E5E1D8] bg-[#FAF9F6] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#D66A45]/50 hover:shadow-xl"
    >
      <div className="mb-12 flex items-center justify-between">
        <span className="text-sm font-medium text-[#D66A45]">
          {course.number}
        </span>

        <span className="text-[#77746E] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D66A45]">
          <Arrow />
        </span>
      </div>

      <h3 className="text-2xl font-semibold tracking-tight">
        {course.title}
      </h3>

      <p className="mt-3 min-h-12 text-sm leading-6 text-[#77746E]">
        {course.description[language]}
      </p>

      <div className="mt-8 flex items-center gap-3 border-t border-[#EAE6DE] pt-5 text-[11px] uppercase tracking-wider text-[#77746E]">
        <span>{course.level[language]}</span>
        <span>·</span>
        <span>{course.lessons[language]}</span>
      </div>
    </a>
  );
}

export default function Home() {
  const { language } = useLanguage();
  const bn = language === "bn";

  const approachItems = [
    {
      number: "01",
      title: bn ? "মূল বিষয়গুলো বোঝো" : "Understand the basics",
      description: bn
        ? "সহজ ও পরিষ্কার lesson, যা কঠিন বিষয়গুলো বুঝতে সাহায্য করে।"
        : "Clear written lessons that make complex ideas easier to understand.",
    },
    {
      number: "02",
      title: bn ? "শেখা বিষয় অনুশীলন করো" : "Practice what you learn",
      description: bn
        ? "ধাপে ধাপে নিজের জ্ঞান কাজে লাগিয়ে আত্মবিশ্বাস তৈরি করো।"
        : "Build confidence by applying your knowledge step by step.",
    },
    {
      number: "03",
      title: bn ? "সামনে এগিয়ে চলো" : "Keep moving forward",
      description: bn
        ? "একটি সাজানো learning path অনুসরণ করে প্রতিদিন উন্নতি করো।"
        : "Follow a structured learning path and improve every day.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF9F6] text-[#242424]">

      {/* NAVBAR */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-10">
        <a href="/" className="text-xl font-bold tracking-tight">
          JavaQuizPro<span className="text-[#D66A45]">.</span>
          <span className="ml-1 font-normal text-[#77746E]">
            Academy
          </span>
        </a>

        <div className="hidden items-center gap-9 text-sm text-[#66635E] md:flex">
          <a href="#courses" className="transition hover:text-[#D66A45]">
            {bn ? "কোর্স" : "Courses"}
          </a>
          <a href="#approach" className="transition hover:text-[#D66A45]">
            {bn ? "আমাদের পদ্ধতি" : "Our approach"}
          </a>
          <a href="#practice" className="transition hover:text-[#D66A45]">
            {bn ? "অনুশীলন" : "Practice"}
          </a>
        </div>

        <a
          href="#courses"
          className="rounded-full bg-[#242424] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#D66A45]"
        >
          {bn ? "শেখা শুরু করো" : "Start learning"}
          <span className="ml-2">↗</span>
        </a>
      </nav>

      {/* LEARNING PROGRESS */}
      <HomeLearningProgress />

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-24">
        <div className="animate-[fadeUp_1s_ease-out_both]">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#D66A45]">
            {bn ? "CODE শেখার শিল্প" : "THE ART OF LEARNING TO CODE"}
          </p>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            {bn ? (
              <>
                Code শেখো।
                <br />
                <span className="font-serif italic font-normal text-[#D66A45]">
                  নিজের ভবিষ্যৎ গড়ো।
                </span>
              </>
            ) : (
              <>
                Learn to code.
                <br />
                <span className="font-serif italic font-normal text-[#D66A45]">
                  Build your future.
                </span>
              </>
            )}
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#77746E]">
            {bn
              ? "Programming শেখার একটি ভালো উপায়। মৌলিক বিষয় দিয়ে শুরু করো, দক্ষতা অনুশীলন করো এবং অর্থবহ কিছু তৈরি করো।"
              : "A better way to learn programming. Start with the fundamentals, practice your skills, and build something meaningful."}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#courses"
              className="inline-flex items-center gap-3 rounded-full bg-[#242424] px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-[#D66A45]"
            >
              {bn ? "কোর্স দেখো" : "Explore courses"}
              <Arrow />
            </a>

            <a
              href="#approach"
              className="text-sm font-medium text-[#55524D] transition hover:text-[#D66A45]"
            >
              {bn ? "কীভাবে কাজ করে" : "How it works"}
            </a>
          </div>
        </div>

        {/* TODAY'S LESSON */}
        <div className="relative animate-[fadeUp_1.2s_ease-out_both]">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#E8D6C8] opacity-50 blur-3xl" />

          <div className="lesson-float relative overflow-hidden rounded-[2rem] bg-[#292824] p-7 text-[#F9F6EF] shadow-2xl sm:p-10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6A78F]">
                {bn ? "আজকের পাঠ" : "TODAY'S LESSON"}
              </span>
              <span className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] text-[#D8D2C8]">
                LESSON 01
              </span>
            </div>

            <h2 className="lesson-title mt-12 max-w-md text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {bn ? "তোমার প্রথম Code Line।" : "Your first line of code."}
            </h2>

            <p className="lesson-description mt-5 max-w-sm text-sm leading-7 text-[#B8B3A9]">
              {bn
                ? "প্রতিটি expert একেবারে শুরু থেকে শুরু করেছে। তোমার প্রথম পদক্ষেপটি গুরুত্বপূর্ণ করে তোলো।"
                : "Every expert started somewhere. Make your first step count."}
            </p>

            <div className="lesson-code mt-12 rounded-2xl border border-white/10 bg-black/20 p-5">
              <div className="mb-5 flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D66A45]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C6A78F]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#77746E]" />
              </div>

              <p className="font-mono text-sm leading-8">
                <span className="text-[#C6A78F]">01</span>
                <span className="ml-5 text-[#E9B99E]">print</span>
                <span className="text-white">(</span>
                <span className="text-[#D7C7A8]">"Hello, world!"</span>
                <span className="text-white">)</span>
                <span className="typing-cursor ml-1 inline-block h-4 w-[2px] translate-y-[3px] bg-[#D66A45]" />
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <span className="text-xs text-[#AAA49A]">
                {bn ? "ছোট্ট শুরু। বড় একটি যাত্রা।" : "A small beginning. A big journey."}
              </span>
              <span className="text-xl text-[#D66A45]">✳</span>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="overflow-hidden bg-[#F1EFE9] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D66A45]">
                {bn ? "তোমার শেখার পথ" : "YOUR LEARNING PATH"}
              </p>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                {bn ? "কোর্স বেছে নাও।" : "Choose your course."}
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#77746E]">
              {bn
                ? "মৌলিক বিষয় থেকে শুরু করো এবং নিজের গতিতে এগিয়ে চলো। প্রতিটি developer শুরু করে একটি lesson দিয়ে।"
                : "Start from the basics and move forward at your own pace. Every great developer begins with one lesson."}
            </p>
          </div>
        </div>

        <div className="course-slider">
          <div className="course-track">
            {courses.map((course) => (
              <CourseCard
                key={course.number}
                course={course}
                language={language}
              />
            ))}

            {courses.map((course) => (
              <CourseCard
                key={`duplicate-${course.number}`}
                course={course}
                language={language}
              />
            ))}
          </div>
        </div>

        <div className="mx-auto mt-9 flex max-w-7xl items-center justify-center gap-3 px-6">
          <span className="h-px w-10 bg-[#D66A45]/40" />
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#88847C]">
            {bn ? "তোমার সম্ভাবনাগুলো আবিষ্কার করো" : "EXPLORE YOUR POSSIBILITIES"}
          </p>
          <span className="h-px w-10 bg-[#D66A45]/40" />
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D66A45]">
              {bn ? "একটি ভিন্ন পদ্ধতি" : "A DIFFERENT APPROACH"}
            </p>

            <h2 className="max-w-lg text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {bn ? (
                <>
                  নিজের গতিতে শেখো।
                  <span className="font-serif italic font-normal text-[#D66A45]">
                    {" "}উদ্দেশ্য নিয়ে এগিয়ে চলো।
                  </span>
                </>
              ) : (
                <>
                  Learn at your pace.
                  <span className="font-serif italic font-normal text-[#D66A45]">
                    {" "}Grow with purpose.
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="grid gap-9">
            {approachItems.map((item) => (
              <div
                key={item.number}
                className="flex gap-6 border-b border-[#E7E3DA] pb-8"
              >
                <span className="pt-1 text-sm text-[#D66A45]">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-xl font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#77746E]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICE */}
      <section
        id="practice"
        className="bg-[#292824] px-6 py-24 text-[#F9F6EF] lg:px-10"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-center">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A187]">
              {bn ? "কাজের মাধ্যমে শেখো" : "LEARN BY DOING"}
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {bn
                ? "অনুশীলনের মাধ্যমে জ্ঞান দক্ষতায় পরিণত হয়।"
                : "Knowledge becomes skill through practice."}
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#B8B3A9]">
              {bn
                ? "একটি lesson পড়ো, concept বোঝো এবং বাস্তব programming challenge সমাধানের প্রস্তুতি নাও।"
                : "Read a lesson, understand the concept, and prepare yourself to solve real programming challenges."}
            </p>
          </div>

          <a
            href="#courses"
            className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#F9F6EF] px-7 py-4 text-sm font-medium text-[#242424] transition hover:bg-[#D66A45] hover:text-white md:self-center"
          >
            {bn ? "যাত্রা শুরু করো" : "Start your journey"}
            <Arrow />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 border-t border-[#E7E3DA] pt-8 sm:flex-row sm:items-center">
          <a href="/" className="text-lg font-bold tracking-tight">
            JavaQuizPro<span className="text-[#D66A45]">.</span>
            <span className="ml-1 font-normal text-[#77746E]">
              Academy
            </span>
          </a>

          <p className="text-xs text-[#88847C]">
            {bn
              ? "© ২০২৬ JavaQuizPro Academy। প্রতিদিন নতুন কিছু শেখো।"
              : "© 2026 JavaQuizPro Academy. Learn something new every day."}
          </p>
        </div>
      </footer>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes lessonFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @keyframes blinkCursor {
          0%, 45% { opacity: 1; }
          46%, 100% { opacity: 0; }
        }

        @keyframes titleReveal {
          from {
            opacity: 0;
            transform: translateY(18px);
            filter: blur(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes courseMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .lesson-float {
          animation: lessonFloat 6s ease-in-out infinite;
        }

        .lesson-title {
          animation: titleReveal 1s ease-out both;
          animation-delay: 0.3s;
        }

        .lesson-description {
          animation: fadeUp 1s ease-out both;
          animation-delay: 0.6s;
        }

        .lesson-code {
          animation: fadeUp 1s ease-out both;
          animation-delay: 0.9s;
        }

        .typing-cursor {
          animation: blinkCursor 1s steps(1) infinite;
        }

        .course-slider {
          overflow: hidden;
          width: 100%;
        }

        .course-track {
          display: flex;
          width: max-content;
          gap: 20px;
          animation: courseMarquee 35s linear infinite;
          will-change: transform;
        }

        .course-track:hover {
          animation-play-state: paused;
        }

        .course-card {
          display: block;
          width: 340px;
          flex-shrink: 0;
        }

        @media (max-width: 640px) {
          .course-card {
            width: 280px;
          }

          .course-track {
            animation-duration: 30s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lesson-float,
          .lesson-title,
          .lesson-description,
          .lesson-code,
          .typing-cursor,
          .course-track {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}
