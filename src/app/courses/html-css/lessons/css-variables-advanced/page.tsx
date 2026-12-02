
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useEffect, useState } from "react";

const examples = [
  {
    name: "CSS Variables",
    code: `:root {
  --primary: #D66A45;
  --dark: #242424;
  --surface: #FAF9F6;
}

.title {
  color: var(--primary);
}`,
  },
  {
    name: "Reusable Colors",
    code: `:root {
  --brand-color: #D66A45;
}

.button {
  background: var(--brand-color);
}

.link {
  color: var(--brand-color);
}`,
  },
  {
    name: "Box Shadow",
    code: `.card {
  background: white;
  border-radius: 20px;
  box-shadow:
    0 12px 35px rgba(0, 0, 0, 0.08);
}`,
  },
  {
    name: "Advanced Styling",
    code: `.card {
  border: 1px solid #E9E5DF;
  border-radius: 24px;
  padding: 28px;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}`,
  },
];

export default function CSSVariablesAdvanced() {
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
          <p className="mb-4 text-xs font-bold tracking-[.2em] text-[#D66A45]">{t("HTML & CSS · LESSON 09")}</p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{t("CSS Variables")}<span className="text-[#D66A45]">{t("& Advanced Styling.")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777]">{t("Create reusable design values, elegant cards, smooth effects, and consistent styles for professional websites.")}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Beginner")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Written lesson")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("15 minutes")}</span>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_280px]">
          <article className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold">{t("01. What are CSS Variables?")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("CSS variables are reusable values that you define once and use in many places. They make it easier to maintain colors, spacing, and other design settings.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <p className="text-xs font-bold text-[#999]">{t("DESIGN VARIABLES")}</p>

                <div className="mt-5 space-y-4">
                  {[
                    ["--primary", "#D66A45", "#D66A45"],
                    ["--dark", "#242424", "#242424"],
                    ["--surface", "#FAF9F6", "#FAF9F6"],
                  ].map(([name, value, color]) => (
                    <div key={name} className="flex items-center gap-4">
                      <div
                        className="h-10 w-10 rounded-lg border border-black/5"
                        style={{ backgroundColor: color }}
                      />
                      <div>
                        <code className="text-sm font-semibold text-[#D66A45]">
                          {name}
                        </code>
                        <p className="mt-1 text-xs text-[#999]">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("02. The :root Selector")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("The :root selector is commonly used to store global CSS variables. Values defined there can be reused throughout the stylesheet.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <pre className="overflow-x-auto rounded-xl bg-[#242424] p-5 text-sm leading-7 text-[#E9D8C5]">
{`:root {
  --brand: #D66A45;
  --spacing: 20px;
  --radius: 16px;
}`}
                </pre>

                <p className="mt-4 text-sm leading-7 text-[#777]">{t("Keep your shared design values in one place. If a color changes, update the variable once.")}</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("03. Using var()")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("The var() function reads the value of a CSS variable. This helps reuse the same color or spacing in different elements.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <div className="rounded-xl bg-[#FAF9F6] p-6">
                  <h3 className="text-xl font-bold text-[#D66A45]">{t("Reusable Brand Color")}</h3>

                  <button className="mt-4 rounded-full bg-[#D66A45] px-6 py-3 text-sm font-semibold text-white">{t("Brand Button")}</button>
                </div>

                <p className="mt-4 text-xs text-[#999]">
                  color: var(--brand);
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("04. Advanced Card Styling")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("Combine border, radius, shadow, and transition properties to create polished cards for courses and learning sections.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-8">
                <div className="rounded-2xl border border-[#E9E5DF] bg-[#FAF9F6] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-2">
                  <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("DESIGN SYSTEM")}</p>

                  <h3 className="mt-3 text-2xl font-bold">{t("Premium Course Card")}</h3>

                  <p className="mt-3 text-sm leading-7 text-[#777]">{t("Clean spacing, subtle shadow, and a warm color palette.")}</p>

                  <div className="mt-5 h-1.5 w-20 rounded-full bg-[#D66A45]" />
                </div>

                <p className="mt-5 text-center text-xs text-[#999]">{t("Hover over the card to see the effect.")}</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("05. Watch CSS Code Being Written")}</h2>

              <p className="mt-3 leading-7 text-[#777]">
                {t("Choose an example and watch the CSS code appear automatically.")}
              </p>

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

                <div className="min-h-[260px] p-6">
                  <p className="mb-4 text-xs text-white/40">{t("style.css")}</p>

                  <pre className="whitespace-pre-wrap font-mono text-sm leading-7 text-[#E9D8C5]">
                    {typed}
                    <span className="typing-cursor" />
                  </pre>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("06. Live Style Preview")}</h2>

              <p className="mt-3 leading-7 text-[#777]">{t("See how a consistent design system can make a page feel professional.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#242424] p-6 text-white transition hover:-translate-y-1">
                    <p className="text-xs text-[#D66A45]">{t("01 · LEARN")}</p>
                    <h3 className="mt-3 text-xl font-bold">{t("Design Basics")}</h3>
                    <p className="mt-2 text-sm text-white/60">{t("Create a consistent visual language.")}</p>
                  </div>

                  <div className="rounded-2xl border border-[#E9E5DF] bg-[#FAF9F6] p-6 transition hover:-translate-y-1">
                    <p className="text-xs text-[#D66A45]">{t("02 · BUILD")}</p>
                    <h3 className="mt-3 text-xl font-bold">{t("Reusable Styles")}</h3>
                    <p className="mt-2 text-sm text-[#777]">{t("Maintain colors and spacing with variables.")}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-[#242424] p-8 text-white">
              <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("LESSON RECAP")}</p>

              <h2 className="mt-3 text-2xl font-bold">{t("What you learned.")}</h2>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/70">
                <li>{t("✓ What CSS variables are")}</li>
                <li>{t("✓ How :root stores shared values")}</li>
                <li>{t("✓ How to use var()")}</li>
                <li>{t("✓ How to create reusable design colors")}</li>
                <li>{t("✓ How to style premium cards")}</li>
              </ul>
            </section>

            <div className="flex flex-wrap justify-between gap-4 border-t border-[#E9E5DF] pt-8">
              <a
                href="/courses/html-css"
                className="text-sm text-[#777] hover:text-[#D66A45]"
              >{t("← Course overview")}</a>

              <a
                href="/courses/html-css"
                className="rounded-full bg-[#D66A45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B95736]"
              >{t("Next lesson →")}</a>
            </div>
          </article>

          <aside className="h-fit rounded-2xl border border-[#E9E5DF] bg-white p-6 md:sticky md:top-8">
            <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("ON THIS LESSON")}</p>

            <div className="mt-5 space-y-4 text-sm text-[#777]">
              <p>{t("01. CSS Variables")}</p>
              <p>{t("02. :root Selector")}</p>
              <p>{t("03. var() Function")}</p>
              <p>{t("04. Advanced Styling")}</p>
              <p>{t("05. Code Animation")}</p>
              <p>{t("06. Live Preview")}</p>
              <p>{t("07. Lesson Recap")}</p>
            </div>

            <div className="mt-8 border-t border-[#E9E5DF] pt-5">
              <p className="text-xs text-[#999]">{t("YOUR PROGRESS")}</p>

              <p className="mt-2 font-bold">{t("Lesson 09 of 31")}</p>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#EEEAE4]">
                <div className="h-full w-[29%] rounded-full bg-[#D66A45]" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-[#E9E5DF] px-6 py-8 text-center text-xs text-[#999]">{t("© 2026 JavaQuizPro Academy. Learn. Practice. Build.")}</footer>
    </main>
  );
}
