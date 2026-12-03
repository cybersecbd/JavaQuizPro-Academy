
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useEffect, useState } from "react";
import Link from "next/link";

const fullCode = `<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>My first webpage.</p>
  </body>
</html>`;

export default function IntroductionToHTML() {
  const { t } = useLanguage();
  const [typedCode, setTypedCode] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const typeCode = () => {
      if (index <= fullCode.length) {
        setTypedCode(fullCode.slice(0, index));
        index++;
        timeout = setTimeout(typeCode, 38);
      } else {
        setIsTyping(false);

        timeout = setTimeout(() => {
          index = 0;
          setTypedCode("");
          setIsTyping(true);
          typeCode();
        }, 2500);
      }
    };

    typeCode();

    return () => clearTimeout(timeout);
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#242424]">

      {/* NAVBAR */}
      <nav className="border-b border-[#EAE7E0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight"
          >{t("JavaQuizPro")}<span className="text-[#D66A45]">.</span>
            <span className="ml-1 text-sm font-normal text-[#77736D]">{t("Academy")}</span>
          </Link>

          <Link
            href="/courses/html-css"
            className="text-sm text-[#77736D] transition hover:text-[#D66A45]"
          >{t("← Back to course")}</Link>
        </div>
      </nav>

      {/* LESSON HEADER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-16">
        <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">
          <span>{t("COURSE 01")}</span>
          <span className="text-[#C7C0B6]">/</span>
          <span>{t("WEB DEVELOPMENT")}</span>
          <span className="text-[#C7C0B6]">/</span>
          <span>{t("LESSON 01")}</span>
        </div>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">{t("Introduction to HTML")}<span className="text-[#D66A45]">.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-[#77736D]">{t("Before building beautiful websites, you need to understand the language behind every webpage. Let&apos;s start with HTML.")}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("Beginner friendly")}</span>
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("Written lesson")}</span>
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("8 min read")}</span>
        </div>
      </section>

      {/* LESSON CONTENT */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 pb-24 lg:grid-cols-[230px_1fr]">

        {/* SIDEBAR */}
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A19A90]">{t("IN THIS LESSON")}</p>

          <div className="space-y-4 border-l border-[#E5E0D7] pl-5 text-sm">
            <a href="#what-is-html" className="block text-[#D66A45]">{t("01. What is HTML?")}</a>

            <a href="#why-html" className="block text-[#77736D] transition hover:text-[#D66A45]">{t("02. Why do we use HTML?")}</a>

            <a href="#how-html-works" className="block text-[#77736D] transition hover:text-[#D66A45]">{t("03. How HTML works")}</a>

            <a href="#first-document" className="block text-[#77736D] transition hover:text-[#D66A45]">{t("04. Your first HTML document")}</a>
          </div>
        </aside>

        {/* MAIN ARTICLE */}
        <article className="max-w-3xl">

          {/* SECTION 1 */}
          <section id="what-is-html" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("01 — THE BASICS")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("What is HTML?")}</h2>

            <p className="mb-5 text-base leading-8 text-[#68645E]">{t("HTML stands for HyperText Markup Language. It is the standard language used to create the structure of webpages.")}</p>

            <p className="mb-7 text-base leading-8 text-[#68645E]">{t("Think of a website like a house. HTML creates the structure of the house — its walls, doors, windows and rooms. CSS makes it look beautiful, while JavaScript adds interactive features.")}</p>

            <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#A19A90]">{t("THINK OF IT THIS WAY")}</p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#F7F3EC] p-4">
                  <p className="text-lg font-semibold">HTML</p>
                  <p className="mt-2 text-sm text-[#77736D]">{t("Structure")}</p>
                </div>

                <div className="rounded-xl bg-[#F7F3EC] p-4">
                  <p className="text-lg font-semibold">CSS</p>
                  <p className="mt-2 text-sm text-[#77736D]">{t("Design")}</p>
                </div>

                <div className="rounded-xl bg-[#F7F3EC] p-4">
                  <p className="text-lg font-semibold">JavaScript</p>
                  <p className="mt-2 text-sm text-[#77736D]">{t("Interaction")}</p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2 */}
          <section id="why-html" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("02 — THE PURPOSE")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("Why do we use HTML?")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("Every website you visit uses HTML to organize its content. It tells the browser what each part of a webpage represents.")}</p>

            <ul className="space-y-4 text-base leading-7 text-[#68645E]">
              <li className="flex gap-3">
                <span className="font-bold text-[#D66A45]">01.</span>{t("Create headings and paragraphs.")}</li>

              <li className="flex gap-3">
                <span className="font-bold text-[#D66A45]">02.</span>{t("Add images, links and buttons.")}</li>

              <li className="flex gap-3">
                <span className="font-bold text-[#D66A45]">03.</span>{t("Organize forms, tables and page sections.")}</li>

              <li className="flex gap-3">
                <span className="font-bold text-[#D66A45]">04.</span>{t("Give browsers a meaningful document structure.")}</li>
            </ul>
          </section>

          {/* SECTION 3 */}
          <section id="how-html-works" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("03 — UNDER THE HOOD")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("How HTML works")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("HTML uses elements. Most elements have an opening tag, some content and a closing tag.")}</p>

            <div className="overflow-hidden rounded-2xl bg-[#292824] p-6 text-[#E9DCCB]">
              <p className="mb-5 text-xs uppercase tracking-[0.16em] text-[#C6A78F]">{t("A SIMPLE HTML ELEMENT")}</p>

              <pre className="overflow-x-auto font-mono text-sm leading-8">
                <code>
                  <span className="text-[#D9A77A]">&lt;h1&gt;</span>
                  <span className="text-white">Hello World</span>
                  <span className="text-[#D9A77A]">&lt;/h1&gt;</span>
                </code>
              </pre>
            </div>

            <p className="mt-6 text-base leading-8 text-[#68645E]">{t("The opening tag tells the browser where an element begins. The closing tag tells it where that element ends.")}</p>
          </section>

          {/* SECTION 4 */}
          <section id="first-document" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("04 — LET&apos;S WRITE CODE")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("Your first HTML document.")}</h2>

            <p className="mb-7 text-base leading-8 text-[#68645E]">{t("Now it is time to write your first complete HTML document. This simple example creates a webpage with a heading and a paragraph.")}</p>

            {/* ANIMATED CODE EDITOR */}
            <div className="my-8 overflow-hidden rounded-2xl bg-[#292824] text-[#F9F6EF] shadow-xl">

              {/* EDITOR TOP BAR */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A78F]">{t("YOUR FIRST HTML FILE")}</p>

                  <p className="mt-1 text-xs text-[#AAA49A]">{t("index.html")}</p>
                </div>

                <div className="flex items-center gap-2 text-[10px] tracking-wider text-[#C6A78F]">
                  <span className={`h-2 w-2 rounded-full ${isTyping ? "animate-pulse bg-[#D66A45]" : "bg-[#8CBA91]"}`} />
                  {isTyping ? t("TYPING...") : "COMPLETED"}
                </div>
              </div>

              {/* CODE AREA */}
              <div className="flex min-h-[340px] overflow-hidden px-5 py-6 sm:px-7">
                <div className="mr-5 select-none text-right font-mono text-sm leading-8 text-[#77736D]">
                  {typedCode.split("\n").map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>

                <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words font-mono text-sm leading-8 text-[#E9DCCB]">
                  <code>{typedCode}</code>
                  <span className="typing-cursor ml-1 inline-block h-4 w-[2px] translate-y-[3px] bg-[#D66A45]" />
                </pre>
              </div>

              {/* EDITOR FOOTER */}
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-3 text-[10px] text-[#AAA49A]">
                <span>HTML</span>
                <span>UTF-8</span>
              </div>
            </div>

            <p className="mt-7 text-base leading-8 text-[#68645E]">{t("This document contains the basic structure of an HTML page. The browser reads these elements and displays the webpage.")}</p>
          </section>

          {/* RECAP */}
          <section className="mb-16 rounded-2xl border border-[#E9E3D9] bg-white p-7">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("LESSON RECAP")}</p>

            <h2 className="mb-5 text-2xl font-semibold">{t("What you learned.")}</h2>

            <ul className="space-y-3 text-sm leading-7 text-[#68645E]">
              <li>{t("✓ HTML means HyperText Markup Language.")}</li>
              <li>{t("✓ HTML creates the structure of webpages.")}</li>
              <li>{t("✓ HTML uses tags to organize content.")}</li>
              <li>{t("✓ A webpage starts with a basic HTML document.")}</li>
            </ul>
          </section>

          {/* NEXT LESSON */}
          <Link
            href="/courses/html-css/lessons/html-elements-tags"
            className="group block rounded-2xl bg-[#292824] p-8 text-white transition duration-300 hover:-translate-y-1 hover:bg-[#37342E]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A78F]">{t("NEXT LESSON")}</p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold">{t("HTML Elements &amp; Tags")}</h3>

                <p className="mt-2 text-sm text-[#C2BDB4]">{t("Learn the building blocks of HTML.")}</p>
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

      {/* ANIMATION CSS */}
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

        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          .typing-cursor {
            animation: none;
          }
        }
      `}</style>

    </main>
  );
}
