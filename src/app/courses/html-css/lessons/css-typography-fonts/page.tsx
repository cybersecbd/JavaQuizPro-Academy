

"use client";

import { useLanguage } from "@/components/LanguageProvider";


import CodePlayground from "@/components/CodePlayground";



import { useEffect, useState } from "react";

const examples = [
  {
    name: "Font Family",
    code: `body {
  font-family: Arial, sans-serif;
}

h1 {
  font-family: Georgia, serif;
}`,
  },
  {
    name: "Font Size",
    code: `h1 {
  font-size: 48px;
}

p {
  font-size: 18px;
}`,
  },
  {
    name: "Font Weight",
    code: `h1 {
  font-weight: 700;
}

p {
  font-weight: 400;
}`,
  },
  {
    name: "Line Height",
    code: `p {
  line-height: 1.8;
}

h1 {
  line-height: 1.2;
}`,
  },
];

export default function CSSTypographyFonts() {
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
    }, 30);

    return () => clearInterval(timer);
  }, [active]);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#242424]">
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
          50% {
            opacity: 0;
          }
        }
      `}</style>

      {/* Navbar */}
      <header className="border-b border-[#E9E5DF] px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="/" className="text-xl font-bold">
            JavaQuizPro{" "}
            <span className="text-[#D66A45]">{t("Academy.")}</span>
          </a>

          <a
            href="/courses/html-css"
            className="text-sm text-[#777] transition hover:text-[#D66A45]"
          >{t("← Back to course")}</a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">
        {/* Lesson Introduction */}
        <div className="fade-up">
          <p className="mb-4 text-xs font-bold tracking-[.2em] text-[#D66A45]">{t("HTML & CSS · LESSON 10")}</p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            CSS Typography{" "}
            <span className="text-[#D66A45]">{t("& Fonts.")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777]">{t("Learn how to style text, choose fonts, control spacing, and create beautiful readable typography for websites.")}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Beginner")}</span>

            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Written lesson")}</span>

            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("15 minutes")}</span>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_280px]">
          <article className="space-y-12">
            {/* 01 Typography */}
            <section>
              <h2 className="text-2xl font-bold">{t("01. What is Typography?")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("Typography is the way text looks on a website. Good typography makes content easier to read and helps create a clear visual hierarchy.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-7">
                <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("TYPOGRAPHY EXAMPLE")}</p>

                <h3 className="mt-5 text-4xl font-bold tracking-tight">{t("Design with words.")}</h3>

                <p className="mt-4 max-w-md text-base leading-8 text-[#777]">{t("The right font, size, and spacing can make a simple sentence feel clear, elegant, and professional.")}</p>
              </div>
            </section>

            {/* 02 Font Family */}
            <section>
              <h2 className="text-2xl font-bold">{t("02. Font Family")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("The font-family property selects the typeface. You can use common system fonts or load a custom font.")}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E9E5DF] bg-white p-6">
                  <p className="text-xs text-[#999]">{t("SANS-SERIF")}</p>

                  <p className="mt-4 text-2xl font-sans font-bold">{t("Modern & Clean")}</p>

                  <p className="mt-2 text-sm text-[#777]">
                    Arial, Helvetica
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E9E5DF] bg-white p-6">
                  <p className="text-xs text-[#999]">{t("SERIF")}</p>

                  <p className="mt-4 font-serif text-2xl font-bold">{t("Classic & Elegant")}</p>

                  <p className="mt-2 text-sm text-[#777]">
                    Georgia, Times New Roman
                  </p>
                </div>
              </div>
            </section>

            {/* 03 Font Size */}
            <section>
              <h2 className="text-2xl font-bold">{t("03. Font Size & Weight")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("Use font-size to control text size and font-weight to control how thick or bold the letters appear.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <p className="text-xs text-[#999]">{t("FONT SIZE SCALE")}</p>

                <div className="mt-5 space-y-4">
                  <p className="text-3xl font-bold">{t("Heading · 32px")}</p>

                  <p className="text-xl font-semibold">{t("Subheading · 20px")}</p>

                  <p className="text-base">{t("Body text · 16px")}</p>

                  <p className="text-sm text-[#777]">{t("Small text · 14px")}</p>
                </div>
              </div>
            </section>

            {/* 04 Line Height */}
            <section>
              <h2 className="text-2xl font-bold">{t("04. Line Height & Spacing")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("Line-height controls the vertical space between lines. Letter-spacing controls the space between characters.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <p className="text-xs text-[#999]">{t("READABILITY")}</p>

                <p className="mt-5 text-lg leading-8">{t("A comfortable line height makes paragraphs easier to read. Give your text enough room to breathe.")}</p>

                <p className="mt-5 text-xs font-bold tracking-[.2em] text-[#D66A45]">{t("SPACED LETTERS")}</p>
              </div>
            </section>

            {/* 05 Text Alignment */}
            <section>
              <h2 className="text-2xl font-bold">{t("05. Text Alignment & Decoration")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("Text-align changes the horizontal alignment. Text-decoration adds or removes lines from text.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <p className="text-center text-lg font-bold">{t("Center aligned text")}</p>

                <p className="mt-4 text-right text-sm text-[#777]">{t("Right aligned text")}</p>

                <p className="mt-4 underline decoration-[#D66A45] decoration-2 underline-offset-4">{t("Underlined text")}</p>
              </div>
            </section>

            {/* 06 Animated Code */}
            <section>
              <h2 className="text-2xl font-bold">{t("06. Watch CSS Code Being Written")}</h2>

              <p className="mt-3 leading-7 text-[#777]">{t("Select a code example and watch the CSS appear automatically.")}</p>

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

                <div className="min-h-[250px] p-6">
                  <p className="mb-4 text-xs text-white/40">{t("style.css")}</p>

                  <pre className="whitespace-pre-wrap font-mono text-sm leading-7 text-[#E9D8C5]">
                    {typed}
                    <span className="typing-cursor" />
                  </pre>
                </div>
              </div>
            </section>

            {/* 07 Interactive Editor */}
            <section>
              <h2 className="text-2xl font-bold">{t("07. Practice It Yourself")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("Now it is your turn. Write your own HTML and CSS. Change fonts, sizes, colors, and spacing. Your website preview will update as you work.")}</p>

              <CodePlayground />
            </section>

            {/* 08 Live Preview */}
            <section>
              <h2 className="text-2xl font-bold">{t("08. Live Typography Preview")}</h2>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-8">
                <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("YOUR WEBSITE")}</p>

                <h3 className="mt-5 text-4xl font-bold leading-tight tracking-tight">{t("Make every word count.")}</h3>

                <p className="mt-5 max-w-lg text-base leading-8 text-[#777]">{t("Beautiful typography creates a better reading experience. Start with a clear heading and comfortable body text.")}</p>

                <button className="mt-6 rounded-full bg-[#242424] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D66A45]">{t("Explore more")}</button>
              </div>
            </section>

            {/* Lesson Recap */}
            <section className="rounded-2xl bg-[#242424] p-8 text-white">
              <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("LESSON RECAP")}</p>

              <h2 className="mt-3 text-2xl font-bold">{t("What you learned.")}</h2>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/70">
                <li>{t("✓ Font family and font types")}</li>
                <li>{t("✓ Font size and font weight")}</li>
                <li>{t("✓ Line height and letter spacing")}</li>
                <li>{t("✓ Text alignment and decoration")}</li>
                <li>{t("✓ How to improve text readability")}</li>
                <li>{t("✓ How to write and preview your own code")}</li>
              </ul>
            </section>

            {/* Navigation */}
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

          {/* Lesson Sidebar */}
          <aside className="h-fit rounded-2xl border border-[#E9E5DF] bg-white p-6 md:sticky md:top-8">
            <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("ON THIS LESSON")}</p>

            <div className="mt-5 space-y-4 text-sm text-[#777]">
              <p>{t("01. Typography")}</p>
              <p>{t("02. Font Family")}</p>
              <p>{t("03. Size & Weight")}</p>
              <p>{t("04. Line Height")}</p>
              <p>{t("05. Text Alignment")}</p>
              <p>{t("06. Code Animation")}</p>
              <p>{t("07. Practice Editor")}</p>
              <p>{t("08. Live Preview")}</p>
              <p>{t("09. Lesson Recap")}</p>
            </div>

            <div className="mt-8 border-t border-[#E9E5DF] pt-5">
              <p className="text-xs text-[#999]">{t("YOUR PROGRESS")}</p>

              <p className="mt-2 font-bold">{t("Lesson 10 of 31")}</p>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#EEEAE4]">
                <div className="h-full w-[32%] rounded-full bg-[#D66A45]" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E9E5DF] px-6 py-8 text-center text-xs text-[#999]">{t("© 2026 JavaQuizPro Academy. Learn. Practice. Build.")}</footer>
    </main>
  );
}
