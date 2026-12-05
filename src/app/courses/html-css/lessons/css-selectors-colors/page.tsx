
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useEffect, useState } from "react";

const examples = [
  {
    name: "Element Selector",
    code: `h1 {
  color: #D66A45;
  font-size: 36px;
}

p {
  color: #555555;
  line-height: 1.8;
}`,
  },
  {
    name: "Class Selector",
    code: `.highlight {
  color: white;
  background: #D66A45;
  padding: 12px;
  border-radius: 8px;
}`,
  },
  {
    name: "ID Selector",
    code: `#main-title {
  color: #242424;
  font-size: 32px;
  text-align: center;
}`,
  },
  {
    name: "CSS Colors",
    code: `body {
  background-color: #FAF9F6;
}

button {
  background-color: tomato;
  color: white;
  border: none;
}`,
  },
];

export default function CSSSelectorsColors() {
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
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp .8s ease both; }
        .cursor {
          display: inline-block;
          width: 8px;
          height: 17px;
          background: #D66A45;
          margin-left: 3px;
          animation: blink .8s infinite;
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>

      <header className="border-b border-[#E9E5DF] px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="/" className="text-xl font-bold tracking-tight">{t("JavaQuizPro")}<span className="text-[#D66A45]">{t("Academy.")}</span>
          </a>
          <a href="/courses/html-css" className="text-sm text-[#777] hover:text-[#D66A45]">{t("← Back to course")}</a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="fade-up">
          <p className="mb-4 text-xs font-bold tracking-[.2em] text-[#D66A45]">{t("HTML & CSS · LESSON 05")}</p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            CSS Selectors <span className="text-[#D66A45]">{t("& Colors.")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777]">{t("Learn how to select HTML elements and give your website beautiful colors using CSS.")}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Beginner")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Written lesson")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("10–15 minutes")}</span>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_280px]">
          <article className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold">{t("01. What are CSS Selectors?")}</h2>
              <p className="mt-4 leading-8 text-[#666]">{t("CSS selectors tell the browser which HTML elements you want to style. You can select headings, paragraphs, buttons, or specific elements using classes and IDs.")}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("02. Types of Selectors")}</h2>
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-[#E9E5DF] bg-white p-5">
                  <h3 className="font-bold">{t("Element Selector")}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#777]">{t("Selects all HTML elements with the same tag name.")}</p>
                  <code className="text-sm text-[#D66A45]">p {"{"} color: red; {"}"}</code>
                </div>

                <div className="rounded-2xl border border-[#E9E5DF] bg-white p-5">
                  <h3 className="font-bold">{t("Class Selector")}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#777]">{t("Selects elements with a particular class. It starts with a dot.")}</p>
                  <code className="text-sm text-[#D66A45]">.highlight {"{"} color: red; {"}"}</code>
                </div>

                <div className="rounded-2xl border border-[#E9E5DF] bg-white p-5">
                  <h3 className="font-bold">{t("ID Selector")}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#777]">{t("Selects one element by its unique ID. It starts with #.")}</p>
                  <code className="text-sm text-[#D66A45]">#title {"{"} color: red; {"}"}</code>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("03. Understanding CSS Colors")}</h2>
              <p className="mt-4 leading-8 text-[#666]">{t("CSS allows you to change text, background, and border colors. You can use color names, HEX values, RGB, and HSL.")}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Tomato", "tomato"],
                  ["Terracotta", "#D66A45"],
                  ["Charcoal", "#242424"],
                  ["Warm White", "#FAF9F6"],
                ].map(([name, color]) => (
                  <div key={name} className="overflow-hidden rounded-xl border border-[#E9E5DF] bg-white">
                    <div className="h-20" style={{ backgroundColor: color }} />
                    <div className="p-3 text-xs font-semibold">{t(name)}</div>
                    <div className="px-3 pb-3 text-[11px] text-[#888]">{color}</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("04. Watch CSS code being written")}</h2>
              <p className="mt-3 leading-7 text-[#777]">{t("Select an example and watch how CSS styles are written automatically.")}</p>

              <div className="mt-6 overflow-hidden rounded-2xl bg-[#202020] shadow-xl">
                <div className="flex flex-wrap gap-2 border-b border-white/10 p-4">
                  {examples.map((item, i) => (
                    <button
                      key={item.name}
                      onClick={() => setActive(i)}
                      className={`rounded-lg px-3 py-2 text-xs transition ${
                        active === i
                          ? "bg-[#D66A45] text-white"
                          : "bg-white/10 text-white/70 hover:bg-white/20"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                <div className="min-h-[230px] p-6">
                  <p className="mb-4 text-xs text-white/40">{t("style.css")}</p>
                  <pre className="whitespace-pre-wrap font-mono text-sm leading-7 text-[#E9D8C5]">
                    {typed}
                    <span className="cursor" />
                  </pre>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("05. Live design preview")}</h2>
              <p className="mt-3 text-[#777]">{t("Here is how CSS selectors and colors can transform a simple element.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-8">
                <div className="rounded-xl bg-[#FAF9F6] p-6 text-center">
                  <h3 className="text-2xl font-bold text-[#D66A45]">{t("Beautiful Design")}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#777]">{t("CSS makes websites attractive, readable, and enjoyable.")}</p>
                  <button className="mt-5 rounded-full bg-[#242424] px-6 py-3 text-sm text-white transition hover:-translate-y-1 hover:bg-[#D66A45]">{t("Explore More")}</button>
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-[#242424] p-8 text-white">
              <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("LESSON RECAP")}</p>
              <h2 className="mt-3 text-2xl font-bold">{t("What you learned.")}</h2>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/70">
                <li>{t("✓ What CSS selectors do")}</li>
                <li>{t("✓ Element, class, and ID selectors")}</li>
                <li>{t("✓ CSS color names and HEX values")}</li>
                <li>{t("✓ How selectors and colors style a webpage")}</li>
              </ul>
            </section>

            <div className="flex flex-wrap justify-between gap-4 border-t border-[#E9E5DF] pt-8">
              <a href="/courses/html-css" className="text-sm text-[#777] hover:text-[#D66A45]">{t("← Course overview")}</a>
              <a href="/courses/html-css/lessons/css-layout-flexbox" className="rounded-full bg-[#D66A45] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B95736]">{t("Next lesson →")}</a>
            </div>
          </article>

          <aside className="h-fit rounded-2xl border border-[#E9E5DF] bg-white p-6 md:sticky md:top-8">
            <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("ON THIS LESSON")}</p>
            <div className="mt-5 space-y-4 text-sm text-[#777]">
              <p>{t("01. CSS Selectors")}</p>
              <p>{t("02. Types of Selectors")}</p>
              <p>{t("03. CSS Colors")}</p>
              <p>{t("04. Code Animation")}</p>
              <p>{t("05. Live Preview")}</p>
              <p>{t("06. Lesson Recap")}</p>
            </div>
            <div className="mt-8 border-t border-[#E9E5DF] pt-5">
              <p className="text-xs text-[#999]">{t("YOUR PROGRESS")}</p>
              <p className="mt-2 font-bold">{t("Lesson 05 of 31")}</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#EEEAE4]">
                <div className="h-full w-[16%] rounded-full bg-[#D66A45]" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-[#E9E5DF] px-6 py-8 text-center text-xs text-[#999]">{t("© 2026 JavaQuizPro Academy. Learn. Practice. Build.")}</footer>
    </main>
  );
}
