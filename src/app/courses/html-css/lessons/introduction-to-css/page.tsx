
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useEffect, useState } from "react";
import Link from "next/link";

const cssExamples = {
  basic: `h1 {
  color: #D66A45;
  font-size: 42px;
  text-align: center;
}

p {
  color: #77736D;
  font-size: 18px;
}`,
  background: `body {
  background-color: #FAF9F6;
  font-family: Arial, sans-serif;
}

.card {
  background: white;
  padding: 30px;
  border-radius: 18px;
}`,
  selector: `.title {
  color: #D66A45;
}

#main-heading {
  font-size: 36px;
}

button:hover {
  background-color: #BD5735;
}`
};

export default function IntroductionToCSS() {
  const { t } = useLanguage();
  const [activeExample, setActiveExample] = useState<"basic" | "background" | "selector">("basic");
  const [typedCode, setTypedCode] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const currentCode = cssExamples[activeExample];

  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const typeCode = () => {
      if (index <= currentCode.length) {
        setTypedCode(currentCode.slice(0, index));
        index++;
        timer = setTimeout(typeCode, 35);
      } else {
        setIsTyping(false);
        timer = setTimeout(() => {
          index = 0;
          setTypedCode("");
          setIsTyping(true);
          typeCode();
        }, 2500);
      }
    };

    setTypedCode("");
    setIsTyping(true);
    typeCode();

    return () => clearTimeout(timer);
  }, [currentCode]);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#242424]">

      {/* NAVBAR */}
      <nav className="border-b border-[#EAE7E0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold tracking-tight">{t("JavaQuizPro")}<span className="text-[#D66A45]">.</span>
            <span className="ml-1 text-sm font-normal text-[#77736D]">{t("Academy")}</span>
          </Link>

          <Link
            href="/courses/html-css/lessons/css-selectors-colors"
            className="text-sm text-[#77736D] transition hover:text-[#D66A45]"
          >{t("← Back to course")}</Link>
        </div>
      </nav>

      {/* LESSON HEADER */}
      <section className="lesson-fade mx-auto max-w-5xl px-6 pb-16 pt-16">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("COURSE 01 / WEB DEVELOPMENT / LESSON 04")}</p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">{t("Introduction to CSS")}<span className="text-[#D66A45]">.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-[#77736D]">{t("HTML builds the structure. CSS brings it to life. Learn how to style webpages with colors, typography, spacing and beautiful layouts.")}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("Beginner friendly")}</span>
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("Written lesson")}</span>
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("12 min read")}</span>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 pb-24 lg:grid-cols-[230px_1fr]">

        {/* SIDEBAR */}
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A19A90]">{t("IN THIS LESSON")}</p>

          <div className="space-y-4 border-l border-[#E5E0D7] pl-5 text-sm">
            <a href="#what-is-css" className="block text-[#D66A45]">{t("01. What is CSS?")}</a>

            <a href="#why-css" className="block text-[#77736D] hover:text-[#D66A45]">{t("02. Why use CSS?")}</a>

            <a href="#types" className="block text-[#77736D] hover:text-[#D66A45]">{t("03. Types of CSS")}</a>

            <a href="#selectors" className="block text-[#77736D] hover:text-[#D66A45]">{t("04. CSS Selectors")}</a>

            <a href="#properties" className="block text-[#77736D] hover:text-[#D66A45]">{t("05. CSS Properties")}</a>

            <a href="#practice" className="block text-[#77736D] hover:text-[#D66A45]">{t("06. Code Practice")}</a>
          </div>
        </aside>

        {/* ARTICLE */}
        <article className="max-w-3xl">

          {/* SECTION 1 */}
          <section id="what-is-css" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("01 — THE BASICS")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("What is CSS?")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("CSS stands for Cascading Style Sheets. It is the language used to control how HTML elements look on a webpage.")}</p>

            <p className="mb-7 text-base leading-8 text-[#68645E]">{t("With CSS, you can change colors, fonts, spacing, backgrounds, borders and layouts. It transforms a basic HTML document into a beautiful website.")}</p>

            <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A19A90]">{t("UNDERSTAND THE DIFFERENCE")}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F7F3EC] p-5">
                  <p className="text-xs font-semibold text-[#A19A90]">{t("WITHOUT CSS")}</p>
                  <div className="mt-4 rounded-lg bg-white p-4">
                    <h3 className="text-lg font-bold">Hello World</h3>
                    <p className="mt-2 text-sm">{t("Welcome to my website.")}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F7F3EC] p-5">
                  <p className="text-xs font-semibold text-[#A19A90]">{t("WITH CSS")}</p>
                  <div className="mt-4 rounded-xl bg-[#292824] p-4 text-white">
                    <h3 className="text-xl font-bold text-[#E9A17F]">
                      Hello World
                    </h3>
                    <p className="mt-2 text-sm text-[#D2C8BB]">{t("Welcome to my website.")}</p>
                    <div className="mt-4 inline-block rounded-lg bg-[#D66A45] px-4 py-2 text-xs font-semibold">{t("Explore →")}</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2 */}
          <section id="why-css" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("02 — THE PURPOSE")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("Why do we use CSS?")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("CSS gives you control over the visual appearance of a webpage. It helps make websites attractive, consistent and easier to use.")}</p>

            <div className="space-y-4">
              {[
                ["01", "Colors", "Choose text, background and border colors."],
                ["02", "Typography", "Control font sizes, weights and styles."],
                ["03", "Spacing", "Adjust margins and padding."],
                ["04", "Layouts", "Arrange content using Flexbox and Grid."],
                ["05", "Responsive design", "Make websites work on different screens."]
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-5 rounded-xl border border-[#E9E3D9] bg-white p-5 transition hover:-translate-y-1">
                  <span className="text-sm font-bold text-[#D66A45]">{number}</span>
                  <div>
                    <h3 className="font-semibold">{t(title)}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#77736D]">{t(description)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 3 */}
          <section id="types" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("03 — THREE METHODS")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("Types of CSS")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("There are three common ways to add CSS to an HTML document.")}</p>

            <div className="space-y-5">

              <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
                <h3 className="text-xl font-semibold">{t("01. Inline CSS")}</h3>
                <p className="mt-2 text-sm leading-7 text-[#77736D]">{t("Inline CSS is written directly inside an HTML element using the style attribute.")}</p>

                <div className="mt-4 overflow-x-auto rounded-xl bg-[#292824] p-5">
                  <code className="whitespace-nowrap text-sm text-[#E9DCCB]">
                    &lt;h1 style="color: red;"&gt;Hello&lt;/h1&gt;
                  </code>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
                <h3 className="text-xl font-semibold">{t("02. Internal CSS")}</h3>
                <p className="mt-2 text-sm leading-7 text-[#77736D]">{t("Internal CSS is written inside a style element in the HTML document head.")}</p>

                <div className="mt-4 overflow-x-auto rounded-xl bg-[#292824] p-5">
                  <pre className="font-mono text-sm leading-7 text-[#E9DCCB]">
{`<style>
  h1 {
    color: red;
  }
</style>`}
                  </pre>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
                <h3 className="text-xl font-semibold">{t("03. External CSS")}</h3>
                <p className="mt-2 text-sm leading-7 text-[#77736D]">{t("External CSS is stored in a separate .css file and connected to HTML using a link element.")}</p>

                <div className="mt-4 overflow-x-auto rounded-xl bg-[#292824] p-5">
                  <code className="whitespace-nowrap text-sm text-[#E9DCCB]">
                    &lt;link rel="stylesheet" href="style.css"&gt;
                  </code>
                </div>
              </div>

            </div>

            <p className="mt-6 text-sm leading-7 text-[#77736D]">{t("External CSS is especially useful for larger websites because one stylesheet can style multiple pages.")}</p>
          </section>

          {/* SECTION 4 */}
          <section id="selectors" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("04 — TARGET ELEMENTS")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">
              CSS Selectors
            </h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("A CSS selector identifies which HTML elements should receive a particular style.")}</p>

            <div className="space-y-4">
              {[
                ["Element selector", "p", "Selects all paragraph elements."],
                ["Class selector", ".title", "Selects elements with class=\"title\"."],
                ["ID selector", "#header", "Selects the element with id=\"header\"."]
              ].map(([title, selector, description]) => (
                <div key={selector} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E9E3D9] bg-white p-5">
                  <div>
                    <h3 className="font-semibold">{t(title)}</h3>
                    <p className="mt-1 text-sm text-[#77736D]">{t(description)}</p>
                  </div>
                  <code className="rounded-lg bg-[#F7F3EC] px-4 py-2 font-semibold text-[#D66A45]">
                    {selector}
                  </code>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 5 */}
          <section id="properties" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("05 — STYLE YOUR PAGE")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("Common CSS Properties")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("CSS properties control different visual features. Here are some important properties to remember.")}</p>

            <div className="overflow-hidden rounded-2xl border border-[#E9E3D9] bg-white">
              {[
                ["color", "Changes text color"],
                ["background-color", "Changes background color"],
                ["font-size", "Changes text size"],
                ["font-family", "Changes the font"],
                ["margin", "Adds space outside an element"],
                ["padding", "Adds space inside an element"],
                ["border", "Adds an element border"],
                ["border-radius", "Rounds the corners"]
              ].map(([property, description]) => (
                <div key={property} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEEAE3] px-5 py-4 last:border-0">
                  <code className="font-semibold text-[#D66A45]">{property}</code>
                  <span className="text-sm text-[#77736D]">{t(description)}</span>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 6 */}
          <section id="practice" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("06 — LET'S EXPERIMENT")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("Watch CSS being written.")}</h2>

            <p className="mb-7 text-base leading-8 text-[#68645E]">{t("Choose an example and watch the CSS code type itself. Then explore the design preview below.")}</p>

            {/* ANIMATED CODE EDITOR */}
            <div className="overflow-hidden rounded-2xl bg-[#292824] text-[#F9F6EF] shadow-xl">

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A78F]">{t("CSS CODE EDITOR")}</p>
                  <p className="mt-1 text-xs text-[#AAA49A]">{t("style.css")}</p>
                </div>

                <span className="flex items-center gap-2 text-[10px] tracking-wider text-[#C6A78F]">
                  <span className={`h-2 w-2 rounded-full ${isTyping ? "animate-pulse bg-[#D66A45]" : "bg-[#8CBA91]"}`} />
                  {isTyping ? t("TYPING...") : "COMPLETED"}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 border-b border-white/10 px-5 py-3">
                <button
                  onClick={() => setActiveExample("basic")}
                  className={`rounded-lg px-4 py-2 text-xs transition ${
                    activeExample === "basic"
                      ? "bg-[#D66A45] text-white"
                      : "bg-white/5 text-[#C2BDB4] hover:bg-white/10"
                  }`}
                >{t("Basic CSS")}</button>

                <button
                  onClick={() => setActiveExample("background")}
                  className={`rounded-lg px-4 py-2 text-xs transition ${
                    activeExample === "background"
                      ? "bg-[#D66A45] text-white"
                      : "bg-white/5 text-[#C2BDB4] hover:bg-white/10"
                  }`}
                >{t("Background")}</button>

                <button
                  onClick={() => setActiveExample("selector")}
                  className={`rounded-lg px-4 py-2 text-xs transition ${
                    activeExample === "selector"
                      ? "bg-[#D66A45] text-white"
                      : "bg-white/5 text-[#C2BDB4] hover:bg-white/10"
                  }`}
                >{t("Selectors")}</button>
              </div>

              <div className="flex min-h-[310px] overflow-hidden px-4 py-6 sm:px-7">
                <div className="mr-4 select-none text-right font-mono text-sm leading-8 text-[#77736D]">
                  {typedCode.split("\n").map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>

                <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words font-mono text-sm leading-8 text-[#E9DCCB]">
                  <code>{typedCode}</code>
                  <span className="typing-cursor ml-1 inline-block h-4 w-[2px] translate-y-[3px] bg-[#D66A45]" />
                </pre>
              </div>

              <div className="flex justify-between border-t border-white/10 px-6 py-3 text-[10px] text-[#AAA49A]">
                <span>CSS</span>
                <span>UTF-8</span>
              </div>
            </div>

            {/* LIVE DESIGN PREVIEW */}
            <div className="mt-8 rounded-2xl border border-[#E9E3D9] bg-white p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A19A90]">{t("LIVE DESIGN PREVIEW")}</p>
                  <p className="mt-1 text-xs text-[#AAA49A]">{t("Example of CSS styling")}</p>
                </div>
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#8CBA91]" />
              </div>

              <div className="rounded-2xl bg-[#292824] p-7 text-center text-white transition duration-500 hover:-translate-y-1 sm:p-10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D9A78F]">{t("WELCOME TO CSS")}</p>

                <h3 className="mt-4 text-3xl font-bold tracking-tight">{t("Make it beautiful.")}</h3>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#D2C8BB]">{t("Add colors, typography and spacing to transform a simple webpage into something special.")}</p>

                <button
                  type="button"
                  className="mt-7 rounded-xl bg-[#D66A45] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-[#BD5735]"
                >{t("Explore CSS →")}</button>
              </div>
            </div>
          </section>

          {/* RECAP */}
          <section className="lesson-fade mb-16 rounded-2xl border border-[#E9E3D9] bg-white p-7">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("LESSON RECAP")}</p>

            <h2 className="mb-5 text-2xl font-semibold">{t("What you learned.")}</h2>

            <ul className="space-y-3 text-sm leading-7 text-[#68645E]">
              <li>{t("✓ CSS means Cascading Style Sheets.")}</li>
              <li>{t("✓ CSS controls the visual appearance of webpages.")}</li>
              <li>{t("✓ There are Inline, Internal and External CSS methods.")}</li>
              <li>{t("✓ Selectors target HTML elements.")}</li>
              <li>{t("✓ CSS properties control colors, fonts and spacing.")}</li>
            </ul>
          </section>

          {/* NEXT LESSON */}
          <Link
            href="/courses/html-css"
            className="group block rounded-2xl bg-[#292824] p-8 text-white transition duration-300 hover:-translate-y-1 hover:bg-[#37342E]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A78F]">{t("NEXT LESSON")}</p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold">{t("CSS Selectors & Colors")}</h3>

                <p className="mt-2 text-sm text-[#C2BDB4]">{t("Learn to target elements and style them with colors.")}</p>
              </div>

              <span className="text-3xl transition group-hover:translate-x-2">
                →
              </span>
            </div>
          </Link>

        </article>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-[#EAE7E0]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 text-sm text-[#888178] sm:flex-row">
          <p>{t("© 2026 JavaQuizPro Academy.")}</p>
          <p>{t("Learn. Practice. Build.")}</p>
        </div>
      </footer>

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes typingBlink {
          0%, 49% {
            opacity: 1;
          }
          50%, 100% {
            opacity: 0;
          }
        }

        .typing-cursor {
          animation: typingBlink 0.8s step-end infinite;
        }

        @keyframes lessonFade {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .lesson-fade {
          animation: lessonFade 0.8s ease both;
        }

        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          .typing-cursor,
          .lesson-fade {
            animation: none;
          }
        }
      `}</style>

    </main>
  );
}
