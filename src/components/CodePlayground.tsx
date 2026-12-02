
"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const starterHTML = `<section class="card">
  <p class="eyebrow">MY FIRST WEBSITE</p>
  <h1>Hello, World!</h1>
  <p>I am learning HTML and CSS.</p>
  <button>Explore more</button>
</section>`;

const starterCSS = `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 30px;
  font-family: Arial, sans-serif;
  background: #FAF9F6;
}

.card {
  max-width: 420px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 20px;
  border: 1px solid #E9E5DF;
  box-shadow: 0 15px 40px #24242412;
}

.eyebrow {
  color: #D66A45;
  font-size: 12px;
  letter-spacing: 2px;
}

h1 {
  color: #242424;
  font-size: 36px;
}

button {
  background: #D66A45;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 30px;
  cursor: pointer;
}`;

export default function CodePlayground() {
  const { t } = useLanguage();
  const [html, setHtml] = useState(starterHTML);
  const [css, setCss] = useState(starterCSS);
  const [activeTab, setActiveTab] = useState<"html" | "css">("html");
  const [showPreview, setShowPreview] = useState(true);

  const previewCode = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>${css}</style>
      </head>
      <body>
        ${html}
      </body>
    </html>
  `;

  function resetCode() {
    setHtml(starterHTML);
    setCss(starterCSS);
    setActiveTab("html");
  }

  return (
    <section className="my-12 overflow-hidden rounded-3xl border border-[#E9E5DF] bg-white shadow-[0_20px_60px_rgba(36,36,36,0.06)]">
      {/* Editor Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9E5DF] px-5 py-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#D66A45]">{t("INTERACTIVE PLAYGROUND")}</p>
          <h2 className="mt-1 text-lg font-bold text-[#242424]">{t("Write. Run. Explore.")}</h2>
        </div>

        <button
          onClick={resetCode}
          className="rounded-full border border-[#E9E5DF] px-4 py-2 text-xs font-semibold text-[#777] transition hover:border-[#D66A45] hover:text-[#D66A45]"
        >{t("Reset code ↺")}</button>
      </div>

      {/* Editor and Preview */}
      <div className="grid md:grid-cols-2">
        {/* Code Editor */}
        <div className="min-w-0 border-b border-[#E9E5DF] md:border-b-0 md:border-r">
          <div className="flex items-center justify-between bg-[#242424] px-4 py-3">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("html")}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  activeTab === "html"
                    ? "bg-[#D66A45] text-white"
                    : "text-white/60 hover:bg-white/10"
                }`}
              >
                HTML
              </button>

              <button
                onClick={() => setActiveTab("css")}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  activeTab === "css"
                    ? "bg-[#D66A45] text-white"
                    : "text-white/60 hover:bg-white/10"
                }`}
              >
                CSS
              </button>
            </div>

            <span className="text-xs text-white/40">
              {activeTab === "html" ? "index.html" : "style.css"}
            </span>
          </div>

          <div className="relative bg-[#202020]">
            <div className="pointer-events-none absolute left-4 top-4 text-xs text-white/25">{t("EDIT YOUR CODE")}</div>

            <textarea
              value={activeTab === "html" ? html : css}
              onChange={(event) =>
                activeTab === "html"
                  ? setHtml(event.target.value)
                  : setCss(event.target.value)
              }
              spellCheck={false}
              aria-label={`${t("Edit")} ${activeTab.toUpperCase()} ${t("code")}`}
              className="block min-h-[420px] w-full resize-y bg-transparent px-5 pb-6 pt-12 font-mono text-sm leading-7 text-[#E9D8C5] outline-none selection:bg-[#D66A45]/40"
            />
          </div>

          <div className="flex items-center justify-between bg-[#242424] px-5 py-3">
            <p className="text-xs text-white/40">
              {activeTab === "html" ? t("HTML document") : t("CSS stylesheet")}
            </p>

            <button
              onClick={() => setShowPreview(true)}
              className="rounded-full bg-[#D66A45] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#B95736]"
            >{t("Run Preview ↗")}</button>
          </div>
        </div>

        {/* Live Preview */}
        <div className="min-w-0 bg-[#F0EDE7]">
          <div className="flex items-center justify-between border-b border-[#E1DDD5] px-4 py-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#6D9B76]" />
              <p className="text-xs font-bold tracking-widest text-[#777]">{t("LIVE PREVIEW")}</p>
            </div>

            <button
              onClick={() => setShowPreview(!showPreview)}
              className="text-xs text-[#777] transition hover:text-[#D66A45]"
            >
              {showPreview ? t("Hide") : t("Show")}
            </button>
          </div>

          {showPreview ? (
            <iframe
              title="HTML and CSS live preview"
              srcDoc={previewCode}
              sandbox=""
              className="block h-[420px] w-full bg-white"
            />
          ) : (
            <div className="flex h-[420px] items-center justify-center p-8 text-center">
              <div>
                <p className="text-lg font-bold text-[#242424]">{t("Preview hidden")}</p>
                <p className="mt-2 text-sm text-[#777]">{t("Click Show to see your website.")}</p>
              </div>
            </div>
          )}

          <div className="border-t border-[#E1DDD5] px-5 py-3">
            <p className="text-xs text-[#777]">{t("Your code runs in a separate preview window.")}</p>
          </div>
        </div>
      </div>

      {/* Editor Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E5DF] px-5 py-4">
        <p className="text-xs leading-5 text-[#999]">{t("✦ Experiment freely. Your changes appear in the preview.")}</p>

        <button
          onClick={resetCode}
          className="text-xs font-semibold text-[#D66A45] hover:underline"
        >{t("Restore example")}</button>
      </div>
    </section>
  );
}
