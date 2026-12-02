
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const lessons = [
  "introduction-to-html",
  "html-elements-tags",
  "html-forms-tables",
  "introduction-to-css",
  "css-selectors-colors",
  "css-layout-flexbox",
  "css-grid-responsive",
  "css-transitions-animations",
  "css-variables-advanced",
  "css-typography-fonts",
  "css-box-model",
];

const lessonTitles = [
  "Introduction to HTML",
  "HTML Elements & Tags",
  "HTML Forms & Tables",
  "Introduction to CSS",
  "CSS Selectors & Colors",
  "CSS Layout & Flexbox",
  "CSS Grid & Responsive",
  "CSS Transitions & Animations",
  "CSS Variables Advanced",
  "CSS Typography & Fonts",
  "CSS Box Model",
];

export default function HomeLearningProgress() {
  const { language } = useLanguage();
  const bn = language === "bn";

  const [completed, setCompleted] = useState<string[]>([]);
  const [lastLesson, setLastLesson] = useState(lessons[0]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("javaquizpro-completed-lessons");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompleted(parsed.filter((item) => lessons.includes(item)));
        }
      }

      const savedLast = localStorage.getItem("javaquizpro-last-lesson");
      if (savedLast && lessons.includes(savedLast)) {
        setLastLesson(savedLast);
      }
    } catch {
      setCompleted([]);
    }

    setLoaded(true);
  }, []);

  if (!loaded) return null;

  const count = completed.length;
  const percentage = Math.round((count / lessons.length) * 100);
  const lastIndex = lessons.indexOf(lastLesson);

  const continueLesson = completed.includes(lastLesson)
    ? lessons.find((lesson) => !completed.includes(lesson)) || lessons[0]
    : lastLesson;

  const continueIndex = lessons.indexOf(continueLesson);

  return (
    <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-10">
      <div className="overflow-hidden rounded-[2rem] border border-[#E5E1D8] bg-white shadow-sm">
        <div className="grid gap-8 p-7 sm:p-9 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D66A45]">
              {bn ? "তোমার শেখার অগ্রগতি" : "YOUR LEARNING JOURNEY"}
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {bn ? "চালিয়ে যাও, তুমি এগিয়ে যাচ্ছ!" : "Keep going. You're making progress!"}
            </h2>

            <p className="mt-3 text-sm text-[#77746E]">
              {bn
                ? `${count} / ${lessons.length} টি Lesson সম্পন্ন হয়েছে`
                : `${count} of ${lessons.length} lessons completed`}
            </p>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#F0ECE6]">
              <div
                className="h-full rounded-full bg-[#D66A45] transition-all duration-700"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <p className="mt-2 text-right text-xs font-semibold text-[#D66A45]">
              {percentage}%
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 md:min-w-52">
            <div className="text-sm text-[#77746E]">
              {bn ? "চালিয়ে যাওয়ার লেসন" : "CONTINUE LEARNING"}
            </div>

            <div className="font-semibold">
              {lessonTitles[continueIndex]}
            </div>

            <Link
              href={`/courses/html-css/lessons/${continueLesson}`}
              onClick={() =>
                localStorage.setItem("javaquizpro-last-lesson", continueLesson)
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#D66A45] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#B95736]"
            >
              {bn ? "শেখা চালিয়ে যাও" : "Continue learning"}
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
