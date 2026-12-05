
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useEffect, useState } from "react";

const examples = [
  {
    name: "Flex Container",
    code: `.container {
  display: flex;
  gap: 20px;
}`,
  },
  {
    name: "Justify Content",
    code: `.container {
  display: flex;
  justify-content: center;
  gap: 16px;
}`,
  },
  {
    name: "Align Items",
    code: `.container {
  display: flex;
  align-items: center;
  min-height: 200px;
}`,
  },
  {
    name: "Flex Direction",
    code: `.container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}`,
  },
];

export default function CSSLayoutFlexbox() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let index = 0;
    setTyped("");

    const timer = setInterval(() => {
      index++;
      setTyped(examples[active].code.slice(0, index));

      if (index >= examples[active].code.length) {
        clearInterval(timer);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [active]);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#242424]">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .fade-up {
          animation: fadeUp .8s ease both;
        }

        .typing-cursor {
          display: inline-block;
          width: 8px;
          height: 17px;
          margin-left: 3px;
          background: #D66A45;
          animation: cursorBlink .8s infinite;
        }

        @keyframes cursorBlink {
          50% { opacity: 0; }
        }
      `}</style>

      <header className="border-b border-[#E9E5DF] px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="/" className="text-xl font-bold">{t("JavaQuizPro")}<span className="text-[#D66A45]">{t("Academy.")}</span>
          </a>

          <a
            href="/courses/html-css"
            className="text-sm text-[#777] transition hover:text-[#D66A45]"
          >{t("← Back to course")}</a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="fade-up">
          <p className="mb-4 text-xs font-bold tracking-[.2em] text-[#D66A45]">{t("HTML & CSS · LESSON 06")}</p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{t("CSS Layout")}<span className="text-[#D66A45]">{t("& Flexbox.")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777]">{t("Learn how to arrange elements, create flexible layouts, and build clean modern website sections.")}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Beginner")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Written lesson")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("15 minutes")}</span>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_280px]">
          <article className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold">{t("01. What is CSS Layout?")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("CSS Layout controls how elements appear on a webpage. You can arrange items horizontally, vertically, or inside different sections.")}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("02. What is Flexbox?")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("Flexbox is a CSS layout system that makes it easier to arrange elements in a row or column. It also helps control spacing and alignment.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <p className="text-sm font-semibold">{t("Without Flexbox")}</p>

                <div className="mt-4 space-y-3">
                  <div className="rounded-lg bg-[#EFECE6] p-4 text-sm">{t("Item 1")}</div>
                  <div className="rounded-lg bg-[#EFECE6] p-4 text-sm">{t("Item 2")}</div>
                  <div className="rounded-lg bg-[#EFECE6] p-4 text-sm">{t("Item 3")}</div>
                </div>

                <p className="mt-6 text-sm font-semibold">{t("With Flexbox")}</p>

                <div className="mt-4 flex gap-3">
                  <div className="flex-1 rounded-lg bg-[#D66A45] p-4 text-center text-sm text-white">{t("Item 1")}</div>
                  <div className="flex-1 rounded-lg bg-[#D66A45] p-4 text-center text-sm text-white">{t("Item 2")}</div>
                  <div className="flex-1 rounded-lg bg-[#D66A45] p-4 text-center text-sm text-white">{t("Item 3")}</div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("03. Important Flexbox Properties")}</h2>

              <div className="mt-5 space-y-4">
                {[
                  [
                    "display: flex",
                    "Turns an element into a flex container.",
                  ],
                  [
                    "justify-content",
                    "Controls spacing along the main axis.",
                  ],
                  [
                    "align-items",
                    "Aligns items along the cross axis.",
                  ],
                  [
                    "flex-direction",
                    "Sets the direction of the flex items.",
                  ],
                  [
                    "gap",
                    "Adds space between flex items.",
                  ],
                ].map(([property, description]) => (
                  <div
                    key={property}
                    className="rounded-2xl border border-[#E9E5DF] bg-white p-5"
                  >
                    <code className="font-semibold text-[#D66A45]">
                      {property}
                    </code>

                    <p className="mt-2 text-sm leading-7 text-[#777]">
                      {t(description)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("04. Watch Flexbox Code")}</h2>

              <p className="mt-3 leading-7 text-[#777]">{t("Choose an example and watch the CSS code being written automatically.")}</p>

              <div className="mt-6 overflow-hidden rounded-2xl bg-[#202020] shadow-xl">
                <div className="flex flex-wrap gap-2 border-b border-white/10 p-4">
                  {examples.map((example, i) => (
                    <button
                      key={t(example.name)}
                      onClick={() => setActive(i)}
                      className={`rounded-lg px-3 py-2 text-xs transition ${
                        active === i
                          ? "bg-[#D66A45] text-white"
                          : "bg-white/10 text-white/70 hover:bg-white/20"
                      }`}
                    >
                      {t(example.name)}
                    </button>
                  ))}
                </div>

                <div className="min-h-[220px] p-6">
                  <p className="mb-4 text-xs text-white/40">{t("style.css")}</p>

                  <pre className="whitespace-pre-wrap font-mono text-sm leading-7 text-[#E9D8C5]">
                    {typed}
                    <span className="typing-cursor" />
                  </pre>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("05. Live Flexbox Preview")}</h2>

              <p className="mt-3 leading-7 text-[#777]">{t("This example uses Flexbox to create a flexible row of learning cards.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <div className="flex flex-wrap justify-center gap-4">
                  {["HTML", "CSS", "JavaScript"].map((item, i) => (
                    <div
                      key={t(item)}
                      className="min-w-[110px] flex-1 rounded-xl bg-[#242424] p-5 text-center text-white transition duration-300 hover:-translate-y-2"
                    >
                      <div className="text-xs text-[#D66A45]">
                        0{i + 1}
                      </div>

                      <h3 className="mt-2 font-bold">{t(item)}</h3>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-center text-xs text-[#999]">
                  display: flex · gap: 16px · flex-wrap: wrap
                </p>
              </div>
            </section>

            <section className="rounded-2xl bg-[#242424] p-8 text-white">
              <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("LESSON RECAP")}</p>

              <h2 className="mt-3 text-2xl font-bold">{t("What you learned.")}</h2>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/70">
                <li>{t("✓ What CSS Layout means")}</li>
                <li>{t("✓ How Flexbox works")}</li>
                <li>{t("✓ Main Flexbox properties")}</li>
                <li>{t("✓ How to arrange items in a row")}</li>
                <li>{t("✓ How to create flexible layouts")}</li>
              </ul>
            </section>

            <div className="flex flex-wrap justify-between gap-4 border-t border-[#E9E5DF] pt-8">
              <a
                href="/courses/html-css"
                className="text-sm text-[#777] hover:text-[#D66A45]"
              >{t("← Course overview")}</a>

              <a
               href="/courses/html-css/lessons/css-grid-responsive"
                className="rounded-full bg-[#D66A45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B95736]"
              >{t("Next lesson →")}</a>
            </div>
          </article>

          <aside className="h-fit rounded-2xl border border-[#E9E5DF] bg-white p-6 md:sticky md:top-8">
            <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("ON THIS LESSON")}</p>

            <div className="mt-5 space-y-4 text-sm text-[#777]">
              <p>{t("01. CSS Layout")}</p>
              <p>{t("02. Flexbox")}</p>
              <p>{t("03. Properties")}</p>
              <p>{t("04. Code Animation")}</p>
              <p>{t("05. Live Preview")}</p>
              <p>{t("06. Lesson Recap")}</p>
            </div>

            <div className="mt-8 border-t border-[#E9E5DF] pt-5">
              <p className="text-xs text-[#999]">{t("YOUR PROGRESS")}</p>

              <p className="mt-2 font-bold">{t("Lesson 06 of 31")}</p>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#EEEAE4]">
                <div className="h-full w-[19%] rounded-full bg-[#D66A45]" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-[#E9E5DF] px-6 py-8 text-center text-xs text-[#999]">{t("© 2026 JavaQuizPro Academy. Learn. Practice. Build.")}</footer>
    </main>
  );
}
