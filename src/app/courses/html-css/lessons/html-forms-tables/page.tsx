
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useEffect, useState } from "react";
import Link from "next/link";

const formCode = `<form>
  <label for="name">Your Name</label>
  <input
    type="text"
    id="name"
    placeholder="Enter your name"
  />

  <label for="email">Your Email</label>
  <input
    type="email"
    id="email"
    placeholder="Enter your email"
  />

  <button type="submit">
    Submit
  </button>
</form>`;

const tableCode = `<table>
  <tr>
    <th>Name</th>
    <th>Course</th>
    <th>Level</th>
  </tr>

  <tr>
    <td>Alex</td>
    <td>HTML</td>
    <td>Beginner</td>
  </tr>

  <tr>
    <td>Sarah</td>
    <td>CSS</td>
    <td>Beginner</td>
  </tr>
</table>`;

export default function HTMLFormsTables() {
  const { t } = useLanguage();
  const [activeCode, setActiveCode] = useState<"form" | "table">("form");
  const [typedCode, setTypedCode] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const currentCode = activeCode === "form" ? formCode : tableCode;

  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const typeCode = () => {
      if (index <= currentCode.length) {
        setTypedCode(currentCode.slice(0, index));
        index++;
        timer = setTimeout(typeCode, 32);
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
            href="/courses/html-css"
            className="text-sm text-[#77736D] transition hover:text-[#D66A45]"
          >{t("← Back to course")}</Link>
        </div>
      </nav>

      {/* HEADER */}
      <section className="lesson-fade mx-auto max-w-5xl px-6 pb-16 pt-16">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("COURSE 01 / WEB DEVELOPMENT / LESSON 03")}</p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">{t("HTML Forms & Tables")}<span className="text-[#D66A45]">.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-[#77736D]">{t("Learn how to collect information from users and organize data using HTML forms and tables.")}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("Beginner friendly")}</span>
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("Written lesson")}</span>
          <span className="rounded-full border border-[#E5E0D7] px-4 py-2 text-xs text-[#77736D]">{t("12 min read")}</span>
        </div>
      </section>

      {/* CONTENT */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 pb-24 lg:grid-cols-[230px_1fr]">

        {/* SIDEBAR */}
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A19A90]">{t("IN THIS LESSON")}</p>

          <div className="space-y-4 border-l border-[#E5E0D7] pl-5 text-sm">
            <a href="#forms" className="block text-[#D66A45] hover:text-[#D66A45]">{t("01. What are Forms?")}</a>

            <a href="#inputs" className="block text-[#77736D] hover:text-[#D66A45]">{t("02. Input Fields")}</a>

            <a href="#labels" className="block text-[#77736D] hover:text-[#D66A45]">{t("03. Labels & Buttons")}</a>

            <a href="#tables" className="block text-[#77736D] hover:text-[#D66A45]">{t("04. HTML Tables")}</a>

            <a href="#practice" className="block text-[#77736D] hover:text-[#D66A45]">{t("05. Code Practice")}</a>
          </div>
        </aside>

        {/* ARTICLE */}
        <article className="max-w-3xl">

          {/* SECTION 1 */}
          <section id="forms" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("01 — COLLECT INFORMATION")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("What are HTML Forms?")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("An HTML form allows visitors to enter information on a website. For example, login pages, registration pages and contact forms use HTML forms.")}</p>

            <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A19A90]">{t("WHERE FORMS ARE USED")}</p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#F7F3EC] p-5">
                  <span className="text-2xl">👤</span>
                  <p className="mt-3 font-semibold">{t("Registration")}</p>
                  <p className="mt-1 text-xs text-[#77736D]">{t("Create an account")}</p>
                </div>

                <div className="rounded-xl bg-[#F7F3EC] p-5">
                  <span className="text-2xl">🔐</span>
                  <p className="mt-3 font-semibold">{t("Login")}</p>
                  <p className="mt-1 text-xs text-[#77736D]">{t("Enter account details")}</p>
                </div>

                <div className="rounded-xl bg-[#F7F3EC] p-5">
                  <span className="text-2xl">✉️</span>
                  <p className="mt-3 font-semibold">{t("Contact")}</p>
                  <p className="mt-1 text-xs text-[#77736D]">{t("Send a message")}</p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2 */}
          <section id="inputs" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("02 — USER INPUT")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("Understanding Input Fields")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("The HTML input element creates a field where users can enter information. The type attribute determines what kind of information the field accepts.")}</p>

            <div className="overflow-hidden rounded-2xl border border-[#E9E3D9] bg-white">
              {[
                ["text", "Enter ordinary text"],
                ["email", "Enter an email address"],
                ["password", "Enter a password"],
                ["number", "Enter a number"],
                ["date", "Choose a date"]
              ].map(([type, description]) => (
                <div
                  key={type}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEEAE3] px-5 py-4 last:border-0"
                >
                  <code className="rounded-md bg-[#F7F3EC] px-3 py-1.5 font-semibold text-[#D66A45]">
                    type="{type}"
                  </code>
                  <span className="text-sm text-[#77736D]">
                    {t(description)}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-base leading-8 text-[#68645E]">{t("You can combine different input types to build a complete registration or contact form.")}</p>
          </section>

          {/* SECTION 3 */}
          <section id="labels" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("03 — BETTER FORMS")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("Labels and Buttons")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("A label describes an input field. A button allows users to perform an action, such as submitting a form.")}</p>

            <div className="rounded-2xl border border-[#E9E3D9] bg-white p-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A19A90]">{t("FORM PREVIEW")}</p>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div>
                  <label htmlFor="demo-name" className="mb-2 block text-sm font-medium">{t("Your Name")}</label>
                  <input
                    id="demo-name"
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#D66A45]"
                  />
                </div>

                <div>
                  <label htmlFor="demo-email" className="mb-2 block text-sm font-medium">{t("Your Email")}</label>
                  <input
                    id="demo-email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#D66A45]"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-[#D66A45] px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#BD5735]"
                >{t("Submit Form →")}</button>
              </form>

              <p className="mt-4 text-xs text-[#999188]">{t("Demo only — this form does not send or store information.")}</p>
            </div>
          </section>

          {/* SECTION 4 */}
          <section id="tables" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("04 — ORGANIZE DATA")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("What are HTML Tables?")}</h2>

            <p className="mb-6 text-base leading-8 text-[#68645E]">{t("HTML tables organize information into rows and columns. They are useful for displaying student lists, prices, schedules and other structured information.")}</p>

            <div className="overflow-hidden rounded-2xl border border-[#E9E3D9] bg-white p-5 sm:p-7">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A19A90]">{t("STUDENT TABLE PREVIEW")}</p>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[400px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E9E3D9] text-[#A19A90]">
                      <th className="px-3 py-4 font-semibold">{t("Name")}</th>
                      <th className="px-3 py-4 font-semibold">{t("Course")}</th>
                      <th className="px-3 py-4 font-semibold">{t("Level")}</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr className="border-b border-[#EEEAE3]">
                      <td className="px-3 py-4 font-medium">Alex</td>
                      <td className="px-3 py-4">HTML</td>
                      <td className="px-3 py-4 text-[#D66A45]">{t("Beginner")}</td>
                    </tr>

                    <tr>
                      <td className="px-3 py-4 font-medium">Sarah</td>
                      <td className="px-3 py-4">CSS</td>
                      <td className="px-3 py-4 text-[#D66A45]">{t("Beginner")}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["<table>", "Creates a table"],
                ["<tr>", "Creates a row"],
                ["<td>", "Creates a data cell"]
              ].map(([tag, description]) => (
                <div key={tag} className="rounded-xl bg-[#F1ECE3] p-5">
                  <code className="font-semibold text-[#D66A45]">{tag}</code>
                  <p className="mt-2 text-sm text-[#77736D]">{t(description)}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-base leading-8 text-[#68645E]">{t("The th element creates a heading cell. The td element creates an ordinary data cell.")}</p>
          </section>

          {/* SECTION 5 */}
          <section id="practice" className="lesson-fade mb-16 scroll-mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("05 — WATCH THE CODE")}</p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight">{t("See the code in action.")}</h2>

            <p className="mb-7 text-base leading-8 text-[#68645E]">{t("Select a code example and watch how HTML forms and tables are written, one character at a time.")}</p>

            {/* CODE EDITOR */}
            <div className="overflow-hidden rounded-2xl bg-[#292824] text-[#F9F6EF] shadow-xl">

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A78F]">{t("HTML CODE EDITOR")}</p>
                  <p className="mt-1 text-xs text-[#AAA49A]">
                    {activeCode === "form" ? "form.html" : "table.html"}
                  </p>
                </div>

                <span className="flex items-center gap-2 text-[10px] tracking-wider text-[#C6A78F]">
                  <span className={`h-2 w-2 rounded-full ${isTyping ? "animate-pulse bg-[#D66A45]" : "bg-[#8CBA91]"}`} />
                  {isTyping ? t("TYPING...") : "COMPLETED"}
                </span>
              </div>

              <div className="flex gap-2 border-b border-white/10 px-5 py-3">
                <button
                  onClick={() => setActiveCode("form")}
                  className={`rounded-lg px-4 py-2 text-xs transition ${
                    activeCode === "form"
                      ? "bg-[#D66A45] text-white"
                      : "bg-white/5 text-[#C2BDB4] hover:bg-white/10"
                  }`}
                >{t("Form Example")}</button>

                <button
                  onClick={() => setActiveCode("table")}
                  className={`rounded-lg px-4 py-2 text-xs transition ${
                    activeCode === "table"
                      ? "bg-[#D66A45] text-white"
                      : "bg-white/5 text-[#C2BDB4] hover:bg-white/10"
                  }`}
                >{t("Table Example")}</button>
              </div>

              <div className="flex min-h-[350px] overflow-hidden px-4 py-6 sm:px-7">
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
                <span>HTML</span>
                <span>UTF-8</span>
              </div>
            </div>
          </section>

          {/* RECAP */}
          <section className="lesson-fade mb-16 rounded-2xl border border-[#E9E3D9] bg-white p-7">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#D66A45]">{t("LESSON RECAP")}</p>

            <h2 className="mb-5 text-2xl font-semibold">{t("What you learned.")}</h2>

            <ul className="space-y-3 text-sm leading-7 text-[#68645E]">
              <li>{t("✓ HTML forms collect information from users.")}</li>
              <li>{t("✓ Input fields accept different kinds of data.")}</li>
              <li>{t("✓ Labels describe input fields.")}</li>
              <li>{t("✓ Buttons allow users to perform actions.")}</li>
              <li>{t("✓ Tables organize information into rows and columns.")}</li>
              <li>{t("✓ The tr, th and td elements build tables.")}</li>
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
                <h3 className="text-2xl font-semibold">{t("Introduction to CSS")}</h3>

                <p className="mt-2 text-sm text-[#C2BDB4]">{t("Give your HTML pages a beautiful design.")}</p>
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
