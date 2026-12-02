
"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const questions = [
  {
    question: {
      en: "What does HTML stand for?",
      bn: "HTML-এর পূর্ণরূপ কী?",
    },
    options: [
      { en: "Hyper Text Markup Language", bn: "Hyper Text Markup Language" },
      { en: "High Text Machine Language", bn: "High Text Machine Language" },
      { en: "Hyper Tool Multi Language", bn: "Hyper Tool Multi Language" },
      { en: "Home Text Markup Language", bn: "Home Text Markup Language" },
    ],
    answer: 0,
    explanation: {
      en: "HTML stands for Hyper Text Markup Language. It structures web pages.",
      bn: "HTML-এর পূর্ণরূপ Hyper Text Markup Language। এটি Web Page-এর কাঠামো তৈরি করে।",
    },
  },
  {
    question: {
      en: "Which tag creates the largest heading?",
      bn: "সবচেয়ে বড় Heading তৈরি করতে কোন Tag ব্যবহার হয়?",
    },
    options: [
      { en: "<h6>", bn: "<h6>" },
      { en: "<heading>", bn: "<heading>" },
      { en: "<h1>", bn: "<h1>" },
      { en: "<head>", bn: "<head>" },
    ],
    answer: 2,
    explanation: {
      en: "The <h1> tag represents the highest-level heading.",
      bn: "<h1> Tag সবচেয়ে গুরুত্বপূর্ণ এবং বড় Heading নির্দেশ করে।",
    },
  },
  {
    question: {
      en: "Which tag creates a paragraph?",
      bn: "Paragraph তৈরি করতে কোন Tag ব্যবহার হয়?",
    },
    options: [
      { en: "<p>", bn: "<p>" },
      { en: "<para>", bn: "<para>" },
      { en: "<text>", bn: "<text>" },
      { en: "<paragraph>", bn: "<paragraph>" },
    ],
    answer: 0,
    explanation: {
      en: "The <p> tag defines a paragraph in HTML.",
      bn: "HTML-এ <p> Tag দিয়ে Paragraph তৈরি করা হয়।",
    },
  },
  {
    question: {
      en: "Which tag creates a hyperlink?",
      bn: "Hyperlink তৈরি করতে কোন Tag ব্যবহার হয়?",
    },
    options: [
      { en: "<link>", bn: "<link>" },
      { en: "<a>", bn: "<a>" },
      { en: "<href>", bn: "<href>" },
      { en: "<url>", bn: "<url>" },
    ],
    answer: 1,
    explanation: {
      en: "The <a> tag creates a hyperlink using the href attribute.",
      bn: "<a> Tag-এর href Attribute ব্যবহার করে Hyperlink তৈরি করা হয়।",
    },
  },
  {
    question: {
      en: "Which tag displays an image?",
      bn: "Image দেখানোর জন্য কোন Tag ব্যবহার হয়?",
    },
    options: [
      { en: "<picture>", bn: "<picture>" },
      { en: "<image>", bn: "<image>" },
      { en: "<img>", bn: "<img>" },
      { en: "<src>", bn: "<src>" },
    ],
    answer: 2,
    explanation: {
      en: "The <img> tag displays an image using the src attribute.",
      bn: "<img> Tag-এর src Attribute দিয়ে Image দেখানো হয়।",
    },
  },
];

export default function LessonQuiz() {
  const { language } = useLanguage();
  const bn = language === "bn";

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[current];
  const isCorrect = selected === question.answer;

  function selectAnswer(index: number) {
    if (selected !== null) return;

    setSelected(index);

    if (index === question.answer) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrent((previous) => previous + 1);
    setSelected(null);
  }

  function restartQuiz() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <section className="mx-auto my-16 max-w-4xl px-5">
      <div className="overflow-hidden rounded-[2rem] border border-[#E5E1D8] bg-white shadow-sm">
        <div className="bg-[#292824] p-7 text-white sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D6A187]">
            {bn ? "জ্ঞান যাচাই" : "TEST YOUR KNOWLEDGE"}
          </p>

          <h2 className="mt-3 text-3xl font-semibold">
            {bn ? "Interactive Quiz" : "Quick Knowledge Check"}
          </h2>

          <p className="mt-3 text-sm text-[#B8B3A9]">
            {bn
              ? "তুমি যা শিখেছ, এবার তা পরীক্ষা করো।"
              : "Test what you've learned in this lesson."}
          </p>
        </div>

        <div className="p-6 sm:p-9">
          {!finished ? (
            <>
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#D66A45]">
                  {bn
                    ? `প্রশ্ন ${current + 1} / ${questions.length}`
                    : `QUESTION ${current + 1} / ${questions.length}`}
                </span>

                <span className="text-sm text-[#77746E]">
                  {bn ? `স্কোর: ${score}` : `Score: ${score}`}
                </span>
              </div>

              <div className="mb-8 h-2 overflow-hidden rounded-full bg-[#F0ECE6]">
                <div
                  className="h-full rounded-full bg-[#D66A45] transition-all duration-500"
                  style={{
                    width: `${((current + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              <h3 className="mb-7 text-xl font-semibold leading-relaxed sm:text-2xl">
                {question.question[language]}
              </h3>

              <div className="grid gap-3">
                {question.options.map((option, index) => {
                  const correct = selected !== null && index === question.answer;
                  const wrong = selected === index && !isCorrect;

                  return (
                    <button
                      key={index}
                      onClick={() => selectAnswer(index)}
                      disabled={selected !== null}
                      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition duration-200 ${
                        correct
                          ? "border-green-500 bg-green-50 text-green-800"
                          : wrong
                            ? "border-red-400 bg-red-50 text-red-800"
                            : selected !== null
                              ? "border-[#E5E1D8] bg-white text-[#999]"
                              : "border-[#E5E1D8] bg-white hover:-translate-y-0.5 hover:border-[#D66A45] hover:bg-[#FAF9F6]"
                      }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1EFE9] text-sm font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span className="font-medium">
                        {option[language]}
                      </span>

                      {correct && <span className="ml-auto">✓</span>}
                      {wrong && <span className="ml-auto">✕</span>}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div
                  className={`mt-6 rounded-2xl p-5 ${
                    isCorrect
                      ? "bg-green-50 text-green-800"
                      : "bg-red-50 text-red-800"
                  }`}
                >
                  <p className="font-bold">
                    {isCorrect
                      ? bn
                        ? "সঠিক উত্তর! 🎉"
                        : "Correct answer! 🎉"
                      : bn
                        ? "ভুল উত্তর!"
                        : "Not quite!"}
                  </p>

                  <p className="mt-2 text-sm leading-6">
                    {question.explanation[language]}
                  </p>
                </div>
              )}

              {selected !== null && (
                <button
                  onClick={nextQuestion}
                  className="mt-7 w-full rounded-full bg-[#D66A45] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#B95736]"
                >
                  {current === questions.length - 1
                    ? bn
                      ? "ফলাফল দেখো"
                      : "See results"
                    : bn
                      ? "পরের প্রশ্ন"
                      : "Next question"}
                  <span className="ml-2">→</span>
                </button>
              )}
            </>
          ) : (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F7E9E0] text-4xl">
                {percentage >= 60 ? "🏆" : "💪"}
              </div>

              <h3 className="mt-6 text-3xl font-bold">
                {bn ? "Quiz সম্পন্ন!" : "Quiz completed!"}
              </h3>

              <p className="mt-3 text-[#77746E]">
                {bn
                  ? "তোমার ফলাফল নিচে দেওয়া হলো।"
                  : "Here is how you performed."}
              </p>

              <p className="mt-7 text-6xl font-bold text-[#D66A45]">
                {percentage}%
              </p>

              <p className="mt-3 text-sm text-[#77746E]">
                {bn
                  ? `${questions.length}টির মধ্যে ${score}টি সঠিক`
                  : `${score} correct out of ${questions.length}`}
              </p>

              <button
                onClick={restartQuiz}
                className="mt-9 rounded-full bg-[#242424] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#D66A45]"
              >
                {bn ? "আবার চেষ্টা করো" : "Try again"}
                <span className="ml-2">↻</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
