
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useEffect, useState } from "react";

const examples = [
  {
    name: "Basic Grid",
    code: `.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}`,
  },
  {
    name: "Three Columns",
    code: `.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}`,
  },
  {
    name: "Responsive Grid",
    code: `.grid-container {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}`,
  },
  {
    name: "Media Query",
    code: `@media (max-width: 600px) {
  .grid-container {
    grid-template-columns: 1fr;
  }
}`,
  },
];

export default function CSSGridResponsive() {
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
    }, 32);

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
          animation: blink .8s infinite;
        }

        @keyframes blink {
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
          <p className="mb-4 text-xs font-bold tracking-[.2em] text-[#D66A45]">{t("HTML & CSS · LESSON 07")}</p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{t("CSS Grid")}<span className="text-[#D66A45]">{t("& Responsive Design.")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777]">{t("Build organized layouts with CSS Grid and make your website look beautiful on mobile, tablet, and desktop screens.")}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Beginner")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Written lesson")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("15 minutes")}</span>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_280px]">
          <article className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold">{t("01. What is CSS Grid?")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("CSS Grid is a layout system that lets you arrange elements into rows and columns. It is useful for building galleries, dashboards, course cards, and complete website layouts.")}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("02. Create Your First Grid")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("To create a grid, set display to grid on the container. Then define the columns and the space between items.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <div className="grid grid-cols-2 gap-4">
                  {["HTML", "CSS", "JavaScript", "Python"].map((item, i) => (
                    <div
                      key={t(item)}
                      className="rounded-xl bg-[#242424] p-5 text-center text-white transition duration-300 hover:-translate-y-1"
                    >
                      <p className="text-xs text-[#D66A45]">0{i + 1}</p>
                      <h3 className="mt-2 font-bold">{t(item)}</h3>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-center text-xs text-[#999]">
                  display: grid · grid-template-columns: 1fr 1fr
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("03. Important Grid Properties")}</h2>

              <div className="mt-5 space-y-4">
                {[
                  [
                    "display: grid",
                    "Turns an element into a grid container.",
                  ],
                  [
                    "grid-template-columns",
                    "Defines how many columns the grid has.",
                  ],
                  [
                    "grid-template-rows",
                    "Defines the height and arrangement of rows.",
                  ],
                  [
                    "gap",
                    "Adds space between grid items.",
                  ],
                  [
                    "fr",
                    "Represents a fraction of available space.",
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
              <h2 className="text-2xl font-bold">{t("04. What is Responsive Design?")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("Responsive design makes a website adapt to different screen sizes. A layout that has three columns on a desktop can become one column on a mobile phone.")}</p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E9E5DF] bg-white p-5">
                  <p className="text-xs font-bold text-[#D66A45]">{t("DESKTOP")}</p>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="h-14 rounded-lg bg-[#242424]" />
                    <div className="h-14 rounded-lg bg-[#D66A45]" />
                    <div className="h-14 rounded-lg bg-[#242424]" />
                  </div>

                  <p className="mt-3 text-xs text-[#777]">{t("Three columns")}</p>
                </div>

                <div className="rounded-2xl border border-[#E9E5DF] bg-white p-5">
                  <p className="text-xs font-bold text-[#D66A45]">{t("MOBILE")}</p>

                  <div className="mt-4 space-y-2">
                    <div className="h-8 rounded-lg bg-[#242424]" />
                    <div className="h-8 rounded-lg bg-[#D66A45]" />
                    <div className="h-8 rounded-lg bg-[#242424]" />
                  </div>

                  <p className="mt-3 text-xs text-[#777]">{t("One column")}</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("05. Watch CSS Code Being Written")}</h2>

              <p className="mt-3 leading-7 text-[#777]">{t("Select an example and watch the CSS code appear automatically.")}</p>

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

                <div className="min-h-[230px] p-6">
                  <p className="mb-4 text-xs text-white/40">{t("style.css")}</p>

                  <pre className="whitespace-pre-wrap font-mono text-sm leading-7 text-[#E9D8C5]">
                    {typed}
                    <span className="typing-cursor" />
                  </pre>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("06. Live Responsive Grid")}</h2>

              <p className="mt-3 leading-7 text-[#777]">{t("Resize your browser window to see the cards adapt.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {["Learn", "Practice", "Create"].map((item, i) => (
                    <div
                      key={t(item)}
                      className="rounded-xl bg-[#242424] p-6 text-white transition duration-300 hover:-translate-y-2"
                    >
                      <p className="text-xs text-[#D66A45]">0{i + 1}</p>
                      <h3 className="mt-3 text-lg font-bold">{t(item)}</h3>
                      <p className="mt-2 text-sm text-white/60">{t("Build your skills step by step.")}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-[#242424] p-8 text-white">
              <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("LESSON RECAP")}</p>

              <h2 className="mt-3 text-2xl font-bold">{t("What you learned.")}</h2>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/70">
                <li>{t("✓ What CSS Grid is")}</li>
                <li>{t("✓ How to create rows and columns")}</li>
                <li>{t("✓ Important Grid properties")}</li>
                <li>{t("✓ What responsive design means")}</li>
                <li>{t("✓ How to use media queries")}</li>
              </ul>
            </section>

            <div className="flex flex-wrap justify-between gap-4 border-t border-[#E9E5DF] pt-8">
              <a
                href="/courses/html-css"
                className="text-sm text-[#777] hover:text-[#D66A45]"
              >{t("← Course overview")}</a>

              <a
               href="/courses/html-css/lessons/css-transitions-animations"
                className="rounded-full bg-[#D66A45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B95736]"
              >{t("Next lesson →")}</a>
            </div>
          </article>

          <aside className="h-fit rounded-2xl border border-[#E9E5DF] bg-white p-6 md:sticky md:top-8">
            <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("ON THIS LESSON")}</p>

            <div className="mt-5 space-y-4 text-sm text-[#777]">
              <p>{t("01. CSS Grid")}</p>
              <p>{t("02. Grid Layout")}</p>
              <p>{t("03. Grid Properties")}</p>
              <p>{t("04. Responsive Design")}</p>
              <p>{t("05. Code Animation")}</p>
              <p>{t("06. Live Preview")}</p>
              <p>{t("07. Lesson Recap")}</p>
            </div>

            <div className="mt-8 border-t border-[#E9E5DF] pt-5">
              <p className="text-xs text-[#999]">{t("YOUR PROGRESS")}</p>

              <p className="mt-2 font-bold">{t("Lesson 07 of 31")}</p>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#EEEAE4]">
                <div className="h-full w-[22%] rounded-full bg-[#D66A45]" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-[#E9E5DF] px-6 py-8 text-center text-xs text-[#999]">{t("© 2026 JavaQuizPro Academy. Learn. Practice. Build.")}</footer>
    </main>
  );
}
