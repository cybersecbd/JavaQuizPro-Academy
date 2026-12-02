
"use client";

import { useLanguage } from "@/components/LanguageProvider";

import { useState } from "react";
import CodePlayground from "@/components/CodePlayground";

const topics = [
  {
    title: "Content",
    description: "এখানে তোমার text বা content থাকে।",
    color: "#F4A261",
  },
  {
    title: "Padding",
    description: "Content এবং border-এর মাঝের ভিতরের space।",
    color: "#E9C46A",
  },
  {
    title: "Border",
    description: "Content ও padding-এর চারপাশের boundary।",
    color: "#2A9D8F",
  },
  {
    title: "Margin",
    description: "একটি box থেকে অন্য box-এর বাইরের space।",
    color: "#D66A45",
  },
];

export default function CssBoxModelLesson() {
  const { t } = useLanguage();
  const [padding, setPadding] = useState(24);
  const [margin, setMargin] = useState(20);
  const [border, setBorder] = useState(6);
  const [showLabels, setShowLabels] = useState(true);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#242424]">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-10">
        <a
          href="/courses/html-css"
          className="text-sm text-[#777] hover:text-[#D66A45]"
        >{t("← HTML & CSS Course")}</a>

        <section className="mt-12 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D66A45]">{t("Lesson 11 · CSS Fundamentals")}</p>

            <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">{t("Understand the")}<br />
              <span className="text-[#D66A45]">{t("CSS Box Model.")}</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-[#68645F]">
              প্রতিটি HTML element একটি box। আজ তুমি শিখবে সেই box-এর
              ভিতরের space, border এবং বাইরের space কীভাবে কাজ করে।
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 text-sm">{t("10 min lesson")}</span>
              <span className="rounded-full bg-white px-4 py-2 text-sm">{t("Interactive practice")}</span>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#E8E2D9] bg-white p-7 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-medium">{t("Box Model Preview")}</span>
              <span className="rounded-full bg-[#F7E7DF] px-3 py-1 text-xs text-[#A94F2D]">{t("Live")}</span>
            </div>

            <div className="flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-[#FAF9F6] p-4">
              <div
                className="flex items-center justify-center"
                style={{
                  background: "#F4D7B5",
                  padding: margin,
                }}
              >
                <div
                  style={{
                    background: "#D7E9D8",
                    border: `${border}px solid #2A9D8F`,
                    padding,
                  }}
                >
                  <div className="rounded-lg bg-white px-5 py-7 text-center shadow-sm">
                    <p className="font-semibold">Content</p>
                    <p className="mt-1 text-xs text-[#777]">{t("Your element")}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <span className="rounded-lg bg-[#F4D7B5] p-3">
                Margin · {margin}px
              </span>
              <span className="rounded-lg bg-[#D7E9D8] p-3">
                Padding · {padding}px
              </span>
              <span className="col-span-2 rounded-lg bg-[#D9EEEA] p-3">
                Border · {border}px
              </span>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D66A45]">{t("The four layers")}</p>
            <h2 className="mt-3 text-3xl font-semibold">{t("Every element has four parts.")}</h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic, index) => (
              <article
                key={t(topic.title)}
                className="rounded-2xl border border-[#E8E2D9] bg-white p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-lg font-semibold"
                  style={{ background: topic.color + "30" }}
                >
                  0{index + 1}
                </div>
                <h3 className="text-xl font-semibold">{t(topic.title)}</h3>
                <p className="mt-3 text-sm leading-6 text-[#777]">
                  {t(topic.description)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-[2rem] bg-[#242424] p-7 text-white md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E9A184]">{t("Try it yourself")}</p>
              <h2 className="mt-4 text-3xl font-semibold">{t("Move the sliders.")}<br />{t("Learn by changing.")}</h2>
              <p className="mt-5 leading-7 text-white/65">
                নিচের controls ব্যবহার করে box-এর padding, margin ও border
                পরিবর্তন করো।
              </p>

              <label className="mt-8 flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={showLabels}
                  onChange={(event) => setShowLabels(event.target.checked)}
                  className="accent-[#D66A45]"
                />{t("Show measurement labels")}</label>
            </div>

            <div className="rounded-2xl bg-white p-6 text-[#242424]">
              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <label>Padding</label>
                    <strong>{padding}px</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="60"
                    value={padding}
                    onChange={(event) => setPadding(Number(event.target.value))}
                    className="w-full accent-[#D66A45]"
                  />
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <label>Margin</label>
                    <strong>{margin}px</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="60"
                    value={margin}
                    onChange={(event) => setMargin(Number(event.target.value))}
                    className="w-full accent-[#D66A45]"
                  />
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <label>Border</label>
                    <strong>{border}px</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={border}
                    onChange={(event) => setBorder(Number(event.target.value))}
                    className="w-full accent-[#D66A45]"
                  />
                </div>
              </div>

              <div className="mt-8 rounded-xl bg-[#FAF9F6] p-4">
                <div
                  style={{
                    background: "#F4D7B5",
                    padding: margin,
                  }}
                >
                  <div
                    style={{
                      background: "#D7E9D8",
                      border: `${border}px solid #2A9D8F`,
                      padding,
                    }}
                  >
                    <div className="bg-white p-5 text-center">
                      <strong>Content</strong>
                    </div>
                  </div>
                </div>
              </div>

              {showLabels && (
                <p className="mt-4 text-center text-xs text-[#777]">{t("Orange = margin · Green = padding · Teal = border")}</p>
              )}

              <button
                onClick={() => {
                  setPadding(24);
                  setMargin(20);
                  setBorder(6);
                }}
                className="mt-5 w-full rounded-xl border border-[#E8E2D9] px-4 py-3 text-sm transition hover:bg-[#FAF9F6]"
              >{t("Reset values")}</button>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D66A45]">{t("Practice")}</p>
          <h2 className="mt-3 text-3xl font-semibold">{t("Write your own CSS.")}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#777]">
            Editor-এ CSS পরিবর্তন করো এবং preview-তে ফলাফল দেখো।
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white">
            <CodePlayground />
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-[#E8E2D9] bg-white p-7">
          <h2 className="text-2xl font-semibold">{t("Lesson recap")}</h2>
          <ul className="mt-5 space-y-3 text-[#68645F]">
            <li>✓ Content হলো element-এর মূল অংশ।</li>
            <li>✓ Padding content-এর ভিতরের space।</li>
            <li>✓ Border box-এর চারপাশের রেখা।</li>
            <li>✓ Margin box-এর বাইরের space।</li>
          </ul>
        </section>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E2D9] pt-8">
          <span className="text-sm text-[#777]">
            JavaQuizPro Academy · HTML & CSS
          </span>
          <a
            href="/courses/html-css/lessons/css-typography-fonts"
            className="rounded-full bg-[#D66A45] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#B95635]"
          >{t("Previous lesson ←")}</a>
        </footer>
      </div>
    </main>
  );
}
