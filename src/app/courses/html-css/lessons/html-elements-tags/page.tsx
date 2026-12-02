
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import LessonQuiz from "@/components/LessonQuiz";

import { useEffect, useState } from "react";
import Link from "next/link";

const exampleCode = `<h1>My First Heading</h1>
<p>My first paragraph.</p>

<a href="https://example.com">
  Visit Website
</a>

<img src="photo.jpg" alt="A beautiful photo">`;

export default function HTMLElementsTags() {
  const { t } = useLanguage();
  const [code, setCode] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const write = () => {
      if (index <= exampleCode.length) {
        setCode(exampleCode.slice(0, index));
        index++;
        timer = setTimeout(write, 35);
      } else {
        setTyping(false);
        timer = setTimeout(() => {
          index = 0;
          setCode("");
          setTyping(true);
          write();
        }, 2500);
      }
    };

    write();
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#242424]">

      <nav className="border-b border-[#EAE7E0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">{t("JavaQuizPro")}<span className="text-[#D66A45]">.</span>
            <span className="ml-1 text-sm font-normal text-[#77736D]">{t("Academy")}</span>
          </Link>

          <Link href="/courses/html-css" className="text-sm text-[#77736D] hover:text-[#D66A45]">{t("← Back to course")}</Link>
        </div>
      </nav>

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-16">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("COURSE 01 / WEB DEVELOPMENT / LESSON 02")}</p>

        <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-7xl">{t("HTML Elements & Tags")}<span className="text-[#D66A45]">.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-[#77736D]">{t("Every webpage is built with HTML elements. Learn how tags work and how to use them to create meaningful content.")}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("Beginner friendly")}</span>
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("Written lesson")}</span>
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("10 min read")}</span>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 pb-24 lg:grid-cols-[230px_1fr]">

        <aside className="h-fit lg:sticky lg:top-8">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A19A90]">{t("IN THIS LESSON")}</p>

          <div className="space-y-4 border-l border-[#E5E0D7] pl-5 text-sm">
            <a href="#elements" className="block text-[#D66A45]">{t("01. HTML Elements")}</a>
            <a href="#tags" className="block text-[#77736D] hover:text-[#D66A45]">{t("02. Opening & Closing Tags")}</a>
            <a href="#common-tags" className="block text-[#77736D] hover:text-[#D66A45]">{t("03. Common HTML Tags")}</a>
            <a href="#attributes" className="block text-[#77736D] hover:text-[#D66A45]">{t("04. HTML Attributes")}</a>
            <a href="#example" className="block text-[#77736D] hover:text-[#D66A45]">{t("05. Code Example")}</a>
          </div>
        </aside>

        <article className="max-w-3xl">

          <section id="elements" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("01 — THE BASICS")}</p>

            <h2 className="mb-6 text-3xl font-semibold">{t("What is an HTML Element?")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("An HTML element is a building block of a webpage. It usually consists of an opening tag, content and a closing tag.")}</p>

            <div className="rounded-2xl bg-[#292824] p-6 text-[#E9DCCB]">
              <pre className="overflow-x-auto font-mono text-sm leading-8">
                <code>
                  <span className="text-[#D9A77A]">&lt;h1&gt;</span>{t("My First Heading")}<span className="text-[#D9A77A]">&lt;/h1&gt;</span>
                </code>
              </pre>
            </div>

            <p className="mt-6 text-base leading-8 text-[#68645E]">{t("Here, the complete heading — including its opening tag, text and closing tag — is one HTML element.")}</p>
          </section>

          <section id="tags" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("02 — UNDERSTANDING TAGS")}</p>

            <h2 className="mb-6 text-3xl font-semibold">{t("Opening and Closing Tags")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("Most HTML elements use two tags. The opening tag starts the element, and the closing tag ends it.")}</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
                <p className="mb-3 text-xs uppercase tracking-widest text-[#A19A90]">{t("OPENING TAG")}</p>
                <code className="text-xl font-semibold text-[#D66A45]">&lt;p&gt;</code>
                <p className="mt-3 text-sm text-[#77736D]">{t("Starts a paragraph.")}</p>
              </div>

              <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
                <p className="mb-3 text-xs uppercase tracking-widest text-[#A19A90]">{t("CLOSING TAG")}</p>
                <code className="text-xl font-semibold text-[#D66A45]">&lt;/p&gt;</code>
                <p className="mt-3 text-sm text-[#77736D]">{t("Ends a paragraph.")}</p>
              </div>
            </div>

            <p className="mt-6 text-base leading-8 text-[#68645E]">{t("Notice the forward slash")}<code className="rounded bg-[#EEE9E0] px-2 py-1">/</code>{t("in the closing tag. It indicates the end of the element.")}</p>
          </section>

          <section id="common-tags" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("03 — THE ESSENTIALS")}</p>

            <h2 className="mb-6 text-3xl font-semibold">{t("Common HTML Tags")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("HTML provides many tags for different kinds of content. Here are some of the most useful ones.")}</p>

            <div className="overflow-hidden rounded-2xl border border-[#E9E3D9] bg-white">
              {[
                ["<h1>", "Main heading"],
                ["<h2>", "Second-level heading"],
                ["<p>", "Paragraph"],
                ["<a>", "Link"],
                ["<img>", "Image"],
                ["<ul>", "Unordered list"],
                ["<li>", "List item"],
                ["<button>", "Button"]
              ].map(([tag, description]) => (
                <div key={tag} className="flex items-center justify-between gap-4 border-b border-[#EEEAE3] px-5 py-4 last:border-0">
                  <code className="font-semibold text-[#D66A45]">{tag}</code>
                  <span className="text-sm text-[#77736D]">{t(description)}</span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-7 text-[#77736D]">{t("Note: Some elements, such as img, do not use a separate closing tag.")}</p>
          </section>

          <section id="attributes" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("04 — ADDING INFORMATION")}</p>

            <h2 className="mb-6 text-3xl font-semibold">{t("HTML Attributes")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("Attributes provide extra information about an HTML element. They are written inside the opening tag.")}</p>

            <div className="rounded-2xl bg-[#292824] p-6 text-[#E9DCCB]">
              <pre className="overflow-x-auto font-mono text-sm leading-8">
                <code>
                  <span className="text-[#D9A77A]">&lt;a</span>
                  {" "}
                  <span className="text-[#B9C98B]">href</span>
                  =
                  <span className="text-[#D9A77A]">"https://example.com"</span>
                  <span className="text-[#D9A77A]">&gt;</span>
                  {"\n  "}
                  Visit Website
                  {"\n"}
                  <span className="text-[#D9A77A]">&lt;/a&gt;</span>
                </code>
              </pre>
            </div>

            <p className="mt-6 text-base leading-8 text-[#68645E]">{t("In this example, href is an attribute. It tells the browser where the link should take the visitor.")}</p>
          </section>

          <section id="example" className="mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("05 — LET'S PRACTICE")}</p>

            <h2 className="mb-6 text-3xl font-semibold">{t("See HTML in action.")}</h2>

            <p className="mb-7 text-base leading-8 text-[#68645E]">{t("Watch how a simple HTML example is written. Notice the different elements and attributes.")}</p>

            <div className="overflow-hidden rounded-2xl bg-[#292824] text-[#F9F6EF] shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A78F]">{t("HTML ELEMENTS EXAMPLE")}</p>
                  <p className="mt-1 text-xs text-[#AAA49A]">elements.html</p>
                </div>

                <span className="flex items-center gap-2 text-[10px] text-[#C6A78F]">
                  <span className={`h-2 w-2 rounded-full ${typing ? "animate-pulse bg-[#D66A45]" : "bg-[#8CBA91]"}`} />
                  {typing ? t("TYPING...") : "COMPLETED"}
                </span>
              </div>

              <div className="flex min-h-[290px] overflow-hidden px-5 py-6 sm:px-7">
                <div className="mr-5 select-none text-right font-mono text-sm leading-8 text-[#77736D]">
                  {code.split("\n").map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>

                <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words font-mono text-sm leading-8 text-[#E9DCCB]">
                  <code>{code}</code>
                  <span className="typing-cursor ml-1 inline-block h-4 w-[2px] translate-y-[3px] bg-[#D66A45]" />
                </pre>
              </div>

              <div className="flex justify-between border-t border-white/10 px-6 py-3 text-[10px] text-[#AAA49A]">
                <span>HTML</span>
                <span>UTF-8</span>
              </div>
            </div>
          </section>

          <section className="mb-16 rounded-2xl border border-[#E9E3D9] bg-white p-7">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("LESSON RECAP")}</p>
            <h2 className="mb-5 text-2xl font-semibold">{t("What you learned.")}</h2>

            <ul className="space-y-3 text-sm leading-7 text-[#68645E]">
              <li>{t("✓ HTML elements build webpage content.")}</li>
              <li>{t("✓ Opening and closing tags define elements.")}</li>
              <li>{t("✓ Different tags have different purposes.")}</li>
              <li>{t("✓ Attributes provide extra information.")}</li>
              <li>{t("✓ Some HTML elements do not need closing tags.")}</li>
            </ul>
          </section>

          <Link
            href="/courses/html-css"
            className="group block rounded-2xl bg-[#292824] p-8 text-white transition duration-300 hover:-translate-y-1 hover:bg-[#37342E]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A78F]">{t("NEXT LESSON")}</p>
            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold">{t("HTML Forms & Tables")}</h3>
                <p className="mt-2 text-sm text-[#C2BDB4]">{t("Build forms and organize information.")}</p>
              </div>
              <span className="text-3xl transition group-hover:translate-x-2">→</span>
            </div>
          </Link>

        </article>
      </div>

      <footer className="border-t border-[#EAE7E0]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 text-sm text-[#888178] sm:flex-row">
          <p>{t("© 2026 JavaQuizPro Academy.")}</p>
          <p>{t("Learn. Practice. Build.")}</p>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes typingBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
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


      <LessonQuiz />
    </main>
  );
}
