
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useEffect, useState } from "react";

const examples = [
  {
    name: "Transition",
    code: `.button {
  background: #D66A45;
  transition: all 0.3s ease;
}

.button:hover {
  transform: translateY(-4px);
}`,
  },
  {
    name: "Scale Effect",
    code: `.card {
  transition: transform 0.3s ease;
}

.card:hover {
  transform: scale(1.05);
}`,
  },
  {
    name: "Keyframes",
    code: `@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

.box {
  animation: float 2s ease-in-out infinite;
}`,
  },
  {
    name: "Fade In",
    code: `@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.title {
  animation: fadeIn 1s ease;
}`,
  },
];

export default function CSSTransitionsAnimations() {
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

        @keyframes floatDemo {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        @keyframes pulseDemo {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.08); opacity: .75; }
        }

        @keyframes spinDemo {
          to { transform: rotate(360deg); }
        }

        @keyframes fadeDemo {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .float-demo {
          animation: floatDemo 2.5s ease-in-out infinite;
        }

        .pulse-demo {
          animation: pulseDemo 2s ease-in-out infinite;
        }

        .spin-demo {
          animation: spinDemo 5s linear infinite;
        }

        .fade-demo {
          animation: fadeDemo 2s ease-in-out infinite alternate;
        }

        @media (prefers-reduced-motion: reduce) {
          .float-demo, .pulse-demo, .spin-demo, .fade-demo {
            animation: none;
          }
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
          <p className="mb-4 text-xs font-bold tracking-[.2em] text-[#D66A45]">{t("HTML & CSS · LESSON 08")}</p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{t("CSS Transitions")}<span className="text-[#D66A45]">{t("& Animations.")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777]">{t("Bring your website to life with smooth hover effects, movement, fading, and beautiful CSS animations.")}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Beginner")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("Written lesson")}</span>
            <span className="rounded-full bg-[#EFECE6] px-4 py-2">{t("15 minutes")}</span>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_280px]">
          <article className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold">{t("01. What is a CSS Transition?")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("A transition makes a change happen smoothly over time. For example, a button can slowly change its color or move when someone places the mouse over it.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-8">
                <p className="mb-5 text-xs font-bold text-[#999]">{t("HOVER OVER THE BUTTON")}</p>

                <button className="rounded-full bg-[#D66A45] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-2 hover:bg-[#242424] hover:shadow-xl">{t("Smooth Transition")}</button>

                <p className="mt-5 text-xs text-[#999]">
                  transition: all 0.3s ease;
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("02. What is CSS Animation?")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("CSS animation can move, rotate, fade, or change an element automatically. It can repeat without requiring the user to hover or click.")}</p>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  ["Float", "float-demo"],
                  ["Pulse", "pulse-demo"],
                  ["Rotate", "spin-demo"],
                  ["Fade", "fade-demo"],
                ].map(([name, animation]) => (
                  <div
                    key={name}
                    className="rounded-2xl border border-[#E9E5DF] bg-white p-5 text-center"
                  >
                    <div className="flex h-20 items-center justify-center">
                      <div
                        className={`h-12 w-12 rounded-xl bg-[#D66A45] ${animation}`}
                      />
                    </div>

                    <p className="mt-3 text-sm font-semibold">{name}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("03. Keyframes")}</h2>

              <p className="mt-4 leading-8 text-[#666]">{t("The @keyframes rule defines the steps of an animation. You can describe what happens at the beginning, middle, and end of the animation.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#999]">0%</p>
                    <div className="mt-2 h-2 w-12 rounded-full bg-[#242424]" />
                  </div>

                  <div className="text-xs text-[#D66A45]">→</div>

                  <div>
                    <p className="text-xs text-[#999]">50%</p>
                    <div className="mt-2 h-2 w-12 rounded-full bg-[#D66A45]" />
                  </div>

                  <div className="text-xs text-[#D66A45]">→</div>

                  <div>
                    <p className="text-xs text-[#999]">100%</p>
                    <div className="mt-2 h-2 w-12 rounded-full bg-[#242424]" />
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#777]">{t("An animation can move from its starting state, change in the middle, and return to its final state.")}</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("04. Watch CSS Code Being Written")}</h2>

              <p className="mt-3 leading-7 text-[#777]">{t("Choose an example and watch the code appear automatically.")}</p>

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

            <section>
              <h2 className="text-2xl font-bold">{t("05. Animation Playground")}</h2>

              <p className="mt-3 leading-7 text-[#777]">{t("These examples demonstrate different CSS animation effects.")}</p>

              <div className="mt-6 rounded-2xl border border-[#E9E5DF] bg-white p-8">
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                  <div className="text-center">
                    <div className="float-demo mx-auto h-12 w-12 rounded-xl bg-[#D66A45]" />
                    <p className="mt-5 text-xs font-semibold">{t("Float")}</p>
                  </div>

                  <div className="text-center">
                    <div className="pulse-demo mx-auto h-12 w-12 rounded-full bg-[#242424]" />
                    <p className="mt-5 text-xs font-semibold">{t("Pulse")}</p>
                  </div>

                  <div className="text-center">
                    <div className="spin-demo mx-auto h-12 w-12 rounded-xl border-4 border-[#D66A45] border-t-transparent" />
                    <p className="mt-5 text-xs font-semibold">{t("Rotate")}</p>
                  </div>

                  <div className="text-center">
                    <div className="fade-demo mx-auto h-12 w-12 rounded-xl bg-[#242424]" />
                    <p className="mt-5 text-xs font-semibold">{t("Fade")}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-[#242424] p-8 text-white">
              <p className="text-xs font-bold tracking-widest text-[#D66A45]">{t("LESSON RECAP")}</p>

              <h2 className="mt-3 text-2xl font-bold">{t("What you learned.")}</h2>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/70">
                <li>{t("✓ What CSS transitions do")}</li>
                <li>{t("✓ How hover effects work")}</li>
                <li>{t("✓ What CSS animations are")}</li>
                <li>{t("✓ How @keyframes works")}</li>
                <li>{t("✓ How to create movement and fading")}</li>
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
              <p>{t("01. CSS Transitions")}</p>
              <p>{t("02. CSS Animations")}</p>
              <p>{t("03. Keyframes")}</p>
              <p>{t("04. Code Animation")}</p>
              <p>{t("05. Animation Playground")}</p>
              <p>{t("06. Lesson Recap")}</p>
            </div>

            <div className="mt-8 border-t border-[#E9E5DF] pt-5">
              <p className="text-xs text-[#999]">{t("YOUR PROGRESS")}</p>

              <p className="mt-2 font-bold">{t("Lesson 08 of 31")}</p>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#EEEAE4]">
                <div className="h-full w-[25%] rounded-full bg-[#D66A45]" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-[#E9E5DF] px-6 py-8 text-center text-xs text-[#999]">{t("© 2026 JavaQuizPro Academy. Learn. Practice. Build.")}</footer>
    </main>
  );
}
