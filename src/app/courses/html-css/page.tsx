
"use client";

import { useLanguage } from "@/components/LanguageProvider";

const topics = [
  {
    number: "01",
    title: { en: "Introduction to HTML", bn: "HTML পরিচিতি" },
    detail: {
      en: "Understand HTML and how websites are structured.",
      bn: "HTML কী এবং ওয়েবসাইট কীভাবে তৈরি হয় তা জানো।",
    },
    lessons: { en: "4 lessons", bn: "৪টি লেসন" },
  },
  {
    number: "02",
    title: { en: "HTML Elements & Tags", bn: "HTML Elements ও Tags" },
    detail: {
      en: "Learn headings, paragraphs, links, images and more.",
      bn: "Heading, paragraph, link, image এবং আরও অনেক কিছু শেখো।",
    },
    lessons: { en: "6 lessons", bn: "৬টি লেসন" },
  },
  {
    number: "03",
    title: { en: "HTML Forms & Tables", bn: "HTML Forms ও Tables" },
    detail: {
      en: "Build forms and organize information using tables.",
      bn: "Form তৈরি করো এবং Table দিয়ে তথ্য সাজাও।",
    },
    lessons: { en: "5 lessons", bn: "৫টি লেসন" },
  },
  {
    number: "04",
    title: { en: "Introduction to CSS", bn: "CSS পরিচিতি" },
    detail: {
      en: "Style web pages with colors, fonts and selectors.",
      bn: "Color, font এবং selector দিয়ে ওয়েব পেজ সাজাও।",
    },
    lessons: { en: "5 lessons", bn: "৫টি লেসন" },
  },
  {
    number: "05",
    title: { en: "CSS Layout & Flexbox", bn: "CSS Layout ও Flexbox" },
    detail: {
      en: "Create clean layouts using modern CSS techniques.",
      bn: "আধুনিক CSS ব্যবহার করে সুন্দর layout তৈরি করো।",
    },
    lessons: { en: "6 lessons", bn: "৬টি লেসন" },
  },
  {
    number: "06",
    title: { en: "Responsive Web Design", bn: "Responsive Web Design" },
    detail: {
      en: "Make websites look great on phones and desktops.",
      bn: "মোবাইল ও কম্পিউটারে সুন্দর দেখায় এমন ওয়েবসাইট তৈরি করো।",
    },
    lessons: { en: "5 lessons", bn: "৫টি লেসন" },
  },
];

export default function HtmlCssCourse() {
  const { language } = useLanguage();
  const bn = language === "bn";

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#242424]">
      <header className="border-b border-[#E9E5DE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-lg font-bold tracking-tight">
            JavaQuizPro{" "}
            <span className="font-serif font-normal italic text-[#D66A45]">
              Academy
            </span>
          </a>

          <a
            href="/"
            className="text-sm font-medium text-[#716B63] transition hover:text-[#D66A45]"
          >
            {bn ? "← হোম পেজে ফিরে যাও" : "← Back to home"}
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D66A45]">
            {bn ? "কোর্স ০১ · ওয়েব ডেভেলপমেন্ট" : "COURSE 01 · WEB DEVELOPMENT"}
          </div>

          <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-[-0.05em] sm:text-6xl">
            HTML & CSS.
            <span className="block font-serif font-normal italic text-[#D66A45]">
              {bn ? "তোমার প্রথম ওয়েবসাইট তৈরি করো।" : "Build your first website."}
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#716B63]">
            {bn
              ? "ওয়েবসাইট কীভাবে তৈরি ও ডিজাইন করা হয় তা শেখো। HTML দিয়ে শুরু করো, CSS দিয়ে ডিজাইন করো এবং ধাপে ধাপে Responsive ওয়েব পেজ তৈরি করো।"
              : "Learn how websites are built and designed. Start with HTML structure, explore CSS styling and create responsive pages step by step."}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-xs font-medium text-[#716B63]">
            <span className="rounded-full border border-[#E5DED5] px-4 py-2">
              {bn ? "নতুনদের জন্য" : "Beginner friendly"}
            </span>
            <span className="rounded-full border border-[#E5DED5] px-4 py-2">
              {bn ? "৩১টি লেসন" : "31 lessons"}
            </span>
            <span className="rounded-full border border-[#E5DED5] px-4 py-2">
              {bn ? "লিখিত লেসন" : "Written lessons"}
            </span>
          </div>

          <a
            href="#curriculum"
            className="mt-9 inline-flex rounded-full bg-[#D66A45] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B95736]"
          >
            {bn ? "কোর্সের বিষয়গুলো দেখো →" : "Explore curriculum →"}
          </a>
        </div>
      </section>

      <section className="border-y border-[#E9E5DE] bg-[#F2F0EB]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-3">
          <div>
            <div className="font-serif text-3xl italic text-[#D66A45]">01</div>
            <div className="mt-2 font-semibold">
              {bn ? "ভিত্তি তৈরি করো" : "Learn the foundations"}
            </div>
            <p className="mt-2 text-sm leading-6 text-[#716B63]">
              {bn
                ? "ওয়েব ডেভেলপমেন্টের মূল বিষয়গুলো বুঝে নাও।"
                : "Understand the building blocks of web development."}
            </p>
          </div>

          <div>
            <div className="font-serif text-3xl italic text-[#D66A45]">02</div>
            <div className="mt-2 font-semibold">
              {bn ? "প্রতিটি বিষয় অনুশীলন করো" : "Practice every concept"}
            </div>
            <p className="mt-2 text-sm leading-6 text-[#716B63]">
              {bn
                ? "উদাহরণ অনুসরণ করো এবং নিজের কোড পরীক্ষা করো।"
                : "Follow examples and experiment with your own code."}
            </p>
          </div>

          <div>
            <div className="font-serif text-3xl italic text-[#D66A45]">03</div>
            <div className="mt-2 font-semibold">
              {bn ? "বাস্তব ওয়েবসাইট তৈরি করো" : "Create a real website"}
            </div>
            <p className="mt-2 text-sm leading-6 text-[#716B63]">
              {bn
                ? "HTML ও CSS একসঙ্গে ব্যবহার করে প্রথম প্রজেক্ট তৈরি করো।"
                : "Combine HTML and CSS to build your first project."}
            </p>
          </div>
        </div>
      </section>

      <section id="curriculum" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D66A45]">
          {bn ? "কোর্সের পাঠ্যক্রম" : "THE CURRICULUM"}
        </div>

        <h2 className="mt-4 text-4xl font-semibold tracking-tight">
          {bn ? "তোমার শেখার পথ।" : "Your learning roadmap."}
        </h2>

        <p className="mt-4 text-[#716B63]">
          {bn
            ? "প্রতিটি অধ্যায় ধারাবাহিকভাবে অনুসরণ করো এবং ধাপে ধাপে শেখো।"
            : "Follow each chapter in order and build your knowledge step by step."}
        </p>

        <div className="mt-10 divide-y divide-[#E9E5DE] border-y border-[#E9E5DE]">
          {topics.map((topic) => (
            <a
              href="#curriculum"
              key={topic.number}
              className="group flex flex-col gap-4 py-7 transition hover:bg-[#F2F0EB] sm:flex-row sm:items-center sm:px-4"
            >
              <div className="font-serif text-2xl italic text-[#D66A45]">
                {topic.number}
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold transition group-hover:text-[#B95736]">
                  {topic.title[language]}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#716B63]">
                  {topic.detail[language]}
                </p>
              </div>

              <div className="flex items-center justify-between gap-5 text-xs text-[#827A71] sm:justify-end">
                <span>{topic.lessons[language]}</span>
                <span className="text-lg transition group-hover:translate-x-1 group-hover:text-[#D66A45]">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#242424] px-6 py-16 text-[#FAF9F6]">
        <div className="mx-auto max-w-6xl">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E6A083]">
            {bn ? "শুরু করতে প্রস্তুত?" : "READY TO BEGIN?"}
          </div>

          <h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight">
            {bn
              ? "প্রতিটি সুন্দর ওয়েবসাইট শুরু হয় কোডের প্রথম লাইন থেকে।"
              : "Every great website starts with a first line of code."}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#BEB7AB]">
            {bn
              ? "মৌলিক বিষয়গুলো দিয়ে শুরু করো। নিজের গতিতে শেখো। তৈরি করতে থাকো।"
              : "Start with the basics. Learn at your own pace. Keep building."}
          </p>

          <a
            href="#curriculum"
            className="mt-8 inline-flex rounded-full bg-[#D66A45] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B95736]"
          >
            {bn ? "শেখা শুরু করো →" : "Start learning →"}
          </a>
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-xs text-[#827A71]">
        © {new Date().getFullYear()} JavaQuizPro Academy
      </footer>
    </main>
  );
}
