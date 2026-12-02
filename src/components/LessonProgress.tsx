
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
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

export default function LessonProgress() {
  const pathname = usePathname();
  const { language } = useLanguage();

  const [completed, setCompleted] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  const currentLesson = pathname.split("/").filter(Boolean).pop() || "";
  const isLesson = lessons.includes(currentLesson);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("javaquizpro-completed-lessons");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompleted(parsed.filter((item) => lessons.includes(item)));
        }
      }
    } catch {
      setCompleted([]);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "javaquizpro-completed-lessons",
        JSON.stringify(completed)
      );
    }
  }, [completed, loaded]);

  if (!isLesson || !loaded) return null;

  const currentIndex = lessons.indexOf(currentLesson);
  const isCompleted = completed.includes(currentLesson);
  const progress = Math.round((completed.length / lessons.length) * 100);

  function toggleComplete() {
    setCompleted((previous) =>
      previous.includes(currentLesson)
        ? previous.filter((item) => item !== currentLesson)
        : [...previous, currentLesson]
    );
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pt-6">
      <div className="rounded-2xl border border-[#E9E5DE] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D66A45]">
              {language === "bn" ? "তোমার শেখার অগ্রগতি" : "YOUR LEARNING PROGRESS"}
            </p>

            <p className="mt-2 text-sm font-semibold text-[#242424]">
              {language === "bn"
                ? `${completed.length} / ${lessons.length} টি Lesson সম্পন্ন`
                : `${completed.length} of ${lessons.length} lessons completed`}
            </p>
          </div>

          <span className="text-2xl font-bold text-[#D66A45]">
            {progress}%
          </span>
        </div>

        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#F0ECE6]">
          <div
            className="h-full rounded-full bg-[#D66A45] transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#827A71]">
            {language === "bn"
              ? `বর্তমান Lesson: ${currentIndex + 1} / ${lessons.length}`
              : `Current lesson: ${currentIndex + 1} / ${lessons.length}`}
          </span>

          <button
            onClick={toggleComplete}
            className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              isCompleted
                ? "border border-[#D66A45] bg-white text-[#D66A45] hover:bg-[#FAF9F6]"
                : "bg-[#D66A45] text-white hover:bg-[#B95736]"
            }`}
          >
            {isCompleted
              ? language === "bn"
                ? "✓ সম্পন্ন হয়েছে"
                : "✓ Completed"
              : language === "bn"
                ? "✓ Lesson সম্পন্ন করো"
                : "✓ Mark as completed"}
          </button>
        </div>
      </div>
    </section>
  );
}
