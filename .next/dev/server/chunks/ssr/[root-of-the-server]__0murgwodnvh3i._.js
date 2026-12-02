module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/JavaQuizPro-Academy-final/src/components/LanguageProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$translations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/src/components/translations.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const STORAGE_KEY = "academy-language";
function LanguageProvider({ children }) {
    const [language, setLanguage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("en");
    const [storageReady, setStorageReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Read the saved preference only after hydration to avoid server/client mismatch.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
            if (savedLanguage === "bn" || savedLanguage === "en") {
                setLanguage(savedLanguage);
            }
        } catch  {
        // Keep English as the default when browser storage is unavailable.
        } finally{
            setStorageReady(true);
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        document.documentElement.lang = language;
        if (!storageReady) return;
        try {
            window.localStorage.setItem(STORAGE_KEY, language);
        } catch  {
        // Language switching still works for the current session.
        }
    }, [
        language,
        storageReady
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            language,
            setLanguage,
            t: (text)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$translations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["translateText"])(text, language)
        }), [
        language
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/JavaQuizPro-Academy-final/src/components/LanguageProvider.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
function useLanguage() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used inside LanguageProvider");
    }
    return context;
}
}),
"[project]/JavaQuizPro-Academy-final/src/components/LanguageSwitcher.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LanguageSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/src/components/LanguageProvider.tsx [app-ssr] (ecmascript)");
"use client";
;
;
function LanguageSwitcher() {
    const { language, setLanguage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "group",
        "aria-label": "Select website language",
        className: "fixed right-4 top-4 z-50 flex items-center gap-1 rounded-full border border-[#E8E2D9] bg-white/95 p-1 shadow-sm backdrop-blur",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setLanguage("en"),
                "aria-pressed": language === "en",
                className: `rounded-full px-3 py-2 text-xs font-medium transition sm:px-4 ${language === "en" ? "bg-[#242424] text-white" : "text-[#777] hover:bg-[#FAF9F6]"}`,
                children: "🇬🇧 English"
            }, void 0, false, {
                fileName: "[project]/JavaQuizPro-Academy-final/src/components/LanguageSwitcher.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setLanguage("bn"),
                "aria-pressed": language === "bn",
                className: `rounded-full px-3 py-2 text-xs font-medium transition sm:px-4 ${language === "bn" ? "bg-[#242424] text-white" : "text-[#777] hover:bg-[#FAF9F6]"}`,
                children: "🇧🇩 বাংলা"
            }, void 0, false, {
                fileName: "[project]/JavaQuizPro-Academy-final/src/components/LanguageSwitcher.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/JavaQuizPro-Academy-final/src/components/LanguageSwitcher.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
}),
"[project]/JavaQuizPro-Academy-final/src/components/translations.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "translateText",
    ()=>translateText,
    "translations",
    ()=>translations
]);
const translations = {
    "JavaQuizPro": "JavaQuizPro",
    "Academy": "একাডেমি",
    "Academy.": "একাডেমি।",
    "← Back to course": "← কোর্সে ফিরে যাও",
    "← Course overview": "← কোর্সের মূল পাতায় ফিরে যাও",
    "Course overview": "কোর্স পরিচিতি",
    "Next lesson →": "পরবর্তী লেসন →",
    "Previous lesson ←": "আগের লেসন ←",
    "Beginner": "নতুনদের জন্য",
    "Beginner friendly": "নতুনদের উপযোগী",
    "Written lesson": "লিখিত পাঠ",
    "10 min read": "পড়তে ১০ মিনিট",
    "12 min read": "পড়তে ১২ মিনিট",
    "8 min read": "পড়তে ৮ মিনিট",
    "15 minutes": "১৫ মিনিট",
    "10–15 minutes": "১০–১৫ মিনিট",
    "12 minutes": "১২ মিনিট",
    "IN THIS LESSON": "এই লেসনে যা থাকছে",
    "ON THIS LESSON": "এই লেসনের বিষয়সমূহ",
    "YOUR PROGRESS": "তোমার অগ্রগতি",
    "LESSON RECAP": "লেসনের সারসংক্ষেপ",
    "Lesson recap": "লেসনের সারসংক্ষেপ",
    "What you learned.": "তুমি যা শিখেছ।",
    "NEXT LESSON": "পরবর্তী লেসন",
    "Build your skills step by step.": "ধাপে ধাপে নিজের দক্ষতা বাড়াও।",
    "COURSE 01 / WEB DEVELOPMENT / LESSON 02": "কোর্স ০১ / ওয়েব ডেভেলপমেন্ট / লেসন ০২",
    "COURSE 01 / WEB DEVELOPMENT / LESSON 03": "কোর্স ০১ / ওয়েব ডেভেলপমেন্ট / লেসন ০৩",
    "COURSE 01 / WEB DEVELOPMENT / LESSON 04": "কোর্স ০১ / ওয়েব ডেভেলপমেন্ট / লেসন ০৪",
    "HTML & CSS · LESSON 05": "HTML ও CSS · লেসন ০৫",
    "HTML & CSS · LESSON 06": "HTML ও CSS · লেসন ০৬",
    "HTML & CSS · LESSON 07": "HTML ও CSS · লেসন ০৭",
    "HTML & CSS · LESSON 08": "HTML ও CSS · লেসন ০৮",
    "HTML & CSS · LESSON 09": "HTML ও CSS · লেসন ০৯",
    "HTML & CSS · LESSON 10": "HTML ও CSS · লেসন ১০",
    "COURSE 01": "কোর্স ০১",
    "WEB DEVELOPMENT": "ওয়েব ডেভেলপমেন্ট",
    "LESSON 01": "লেসন ০১",
    "LESSON 02": "লেসন ০২",
    "LESSON 03": "লেসন ০৩",
    "LESSON 04": "লেসন ০৪",
    "HTML & CSS.": "HTML ও CSS।",
    "Build your first website.": "তোমার প্রথম ওয়েবসাইট তৈরি করো।",
    "Introduction to HTML": "HTML পরিচিতি",
    "Introduction to CSS": "CSS পরিচিতি",
    "HTML Elements & Tags": "HTML Elements ও Tags",
    "HTML Forms & Tables": "HTML Forms ও Tables",
    "CSS Selectors & Colors": "CSS Selectors ও Colors",
    "CSS Layout": "CSS Layout",
    "& Flexbox.": "ও Flexbox।",
    "CSS Grid": "CSS Grid",
    "& Responsive Design.": "ও Responsive Design।",
    "CSS Transitions": "CSS Transitions",
    "& Animations.": "ও Animations।",
    "CSS Variables": "CSS Variables",
    "& Advanced Styling.": "ও Advanced Styling।",
    "& Fonts.": "ও Fonts।",
    "Learn the building blocks of HTML.": "HTML-এর মূল ভিত্তিগুলো শেখো।",
    "Every webpage is built with HTML elements. Learn how tags work and how to use them to create meaningful content.": "প্রতিটি ওয়েবপেজ HTML elements দিয়ে তৈরি। Tag কীভাবে কাজ করে এবং অর্থবহ content তৈরিতে কীভাবে ব্যবহার করতে হয় তা শেখো।",
    "Learn how to collect information from users and organize data using HTML forms and tables.": "HTML Forms ও Tables ব্যবহার করে ব্যবহারকারীর কাছ থেকে তথ্য সংগ্রহ এবং সাজানো শেখো।",
    "HTML builds the structure. CSS brings it to life. Learn how to style webpages with colors, typography, spacing and beautiful layouts.": "HTML ওয়েবপেজের কাঠামো তৈরি করে, আর CSS তাতে প্রাণ যোগ করে। Color, typography, spacing ও layout দিয়ে ওয়েবপেজ সাজানো শেখো।",
    "Learn how to select HTML elements and give your website beautiful colors using CSS.": "CSS দিয়ে HTML elements নির্বাচন করে ওয়েবসাইটে সুন্দর রং যোগ করা শেখো।",
    "Learn how to arrange elements, create flexible layouts, and build clean modern website sections.": "Elements সাজানো, flexible layout তৈরি এবং আধুনিক ওয়েবসাইটের section বানানো শেখো।",
    "Build organized layouts with CSS Grid and make your website look beautiful on mobile, tablet, and desktop screens.": "CSS Grid দিয়ে গোছানো layout তৈরি করো এবং mobile, tablet ও desktop-এ ওয়েবসাইট সুন্দরভাবে দেখাও।",
    "Bring your website to life with smooth hover effects, movement, fading, and beautiful CSS animations.": "মসৃণ hover effect, movement, fading ও CSS animation দিয়ে ওয়েবসাইটকে প্রাণবন্ত করো।",
    "Create reusable design values, elegant cards, smooth effects, and consistent styles for professional websites.": "Reusable design value, সুন্দর card, মসৃণ effect এবং সামঞ্জস্যপূর্ণ style দিয়ে পেশাদার ওয়েবসাইট তৈরি করো।",
    "Learn how to style text, choose fonts, control spacing, and create beautiful readable typography for websites.": "Text সাজানো, font নির্বাচন, spacing নিয়ন্ত্রণ এবং সহজপাঠ্য typography তৈরি করা শেখো।",
    "01 — THE BASICS": "০১ — প্রাথমিক ধারণা",
    "02 — THE PURPOSE": "০২ — ব্যবহার",
    "03 — UNDER THE HOOD": "০৩ — ভেতরের কাজ",
    "04 — LET'S WRITE CODE": "০৪ — কোড লিখি",
    "01 — COLLECT INFORMATION": "০১ — তথ্য সংগ্রহ",
    "02 — USER INPUT": "০২ — ব্যবহারকারীর ইনপুট",
    "03 — BETTER FORMS": "০৩ — উন্নত Form",
    "04 — ORGANIZE DATA": "০৪ — তথ্য সাজানো",
    "02 — UNDERSTANDING TAGS": "০২ — Tag বুঝে নেওয়া",
    "03 — THE ESSENTIALS": "০৩ — প্রয়োজনীয় বিষয়",
    "04 — ADDING INFORMATION": "০৪ — তথ্য যোগ করা",
    "05 — LET'S PRACTICE": "০৫ — অনুশীলন করি",
    "01. What is HTML?": "০১. HTML কী?",
    "02. Why do we use HTML?": "০২. HTML কেন ব্যবহার করি?",
    "03. How HTML works": "০৩. HTML কীভাবে কাজ করে",
    "04. Your first HTML document": "০৪. তোমার প্রথম HTML document",
    "What is HTML?": "HTML কী?",
    "Why do we use HTML?": "HTML কেন ব্যবহার করি?",
    "How HTML works": "HTML কীভাবে কাজ করে",
    "HTML stands for HyperText Markup Language. It is the standard language used to create the structure of webpages.": "HTML-এর পূর্ণরূপ HyperText Markup Language। ওয়েবপেজের কাঠামো তৈরির জন্য এটি ব্যবহৃত আদর্শ ভাষা।",
    "Think of a website like a house. HTML creates the structure of the house — its walls, doors, windows and rooms. CSS makes it look beautiful, while JavaScript adds interactive features.": "একটি ওয়েবসাইটকে বাড়ির মতো ভাবো। HTML বাড়ির দেয়াল, দরজা, জানালা ও ঘরের মতো কাঠামো তৈরি করে। CSS একে সুন্দর করে, আর JavaScript ইন্টারঅ্যাকটিভ সুবিধা যোগ করে।",
    "Every website you visit uses HTML to organize its content. It tells the browser what each part of a webpage represents.": "তুমি যে ওয়েবসাইটই দেখো, তার content সাজাতে HTML ব্যবহার করা হয়। ওয়েবপেজের প্রতিটি অংশ কী বোঝায়, HTML browser-কে তা জানায়।",
    "Create headings and paragraphs.": "Heading ও paragraph তৈরি করো।",
    "Add images, links and buttons.": "Image, link ও button যোগ করো।",
    "Organize forms, tables and page sections.": "Form, table ও page section সাজাও।",
    "Give browsers a meaningful document structure.": "Browser-কে অর্থবহ document structure দাও।",
    "HTML uses elements. Most elements have an opening tag, some content and a closing tag.": "HTML-এ element ব্যবহার করা হয়। অধিকাংশ element-এ একটি opening tag, content এবং closing tag থাকে।",
    "The opening tag tells the browser where an element begins. The closing tag tells it where that element ends.": "Opening tag browser-কে element কোথা থেকে শুরু হয়েছে তা জানায়। Closing tag element কোথায় শেষ হয়েছে তা জানায়।",
    "Your first HTML document.": "তোমার প্রথম HTML document।",
    "Now it is time to write your first complete HTML document. This simple example creates a webpage with a heading and a paragraph.": "এবার তোমার প্রথম সম্পূর্ণ HTML document লেখার সময়। এই সহজ উদাহরণে একটি heading ও paragraph-সহ ওয়েবপেজ তৈরি হবে।",
    "THINK OF IT THIS WAY": "এভাবে চিন্তা করো",
    "Structure": "কাঠামো",
    "Design": "ডিজাইন",
    "Interaction": "ইন্টারঅ্যাকশন",
    "A SIMPLE HTML ELEMENT": "একটি সাধারণ HTML element",
    "YOUR FIRST HTML FILE": "তোমার প্রথম HTML ফাইল",
    "index.html": "index.html",
    "✓ HTML means HyperText Markup Language.": "✓ HTML-এর পূর্ণরূপ HyperText Markup Language।",
    "✓ HTML creates the structure of webpages.": "✓ HTML ওয়েবপেজের কাঠামো তৈরি করে।",
    "✓ HTML uses tags to organize content.": "✓ HTML content সাজাতে tag ব্যবহার করে।",
    "✓ A webpage starts with a basic HTML document.": "✓ একটি ওয়েবপেজের শুরু হয় HTML document দিয়ে।",
    "01. What is an HTML Element?": "০১. HTML Element কী?",
    "An HTML element is a building block of a webpage. It usually consists of an opening tag, content and a closing tag.": "HTML element হলো ওয়েবপেজ তৈরির একটি মৌলিক অংশ। সাধারণত এতে opening tag, content ও closing tag থাকে।",
    "Here, the complete heading — including its opening tag, text and closing tag — is one HTML element.": "এখানে opening tag, text ও closing tag-সহ সম্পূর্ণ heading-টিই একটি HTML element।",
    "Opening and Closing Tags": "Opening ও Closing Tag",
    "Most HTML elements use two tags. The opening tag starts the element, and the closing tag ends it.": "বেশিরভাগ HTML element-এ দুটি tag থাকে। Opening tag element শুরু করে এবং closing tag element শেষ করে।",
    "OPENING TAG": "OPENING TAG",
    "Starts a paragraph.": "একটি paragraph শুরু করে।",
    "CLOSING TAG": "CLOSING TAG",
    "Ends a paragraph.": "একটি paragraph শেষ করে।",
    "Notice the forward slash": "Forward slash লক্ষ্য করো",
    "in the closing tag. It indicates the end of the element.": "closing tag-এ এটি element-এর সমাপ্তি নির্দেশ করে।",
    "Common HTML Tags": "প্রচলিত HTML Tag",
    "HTML provides many tags for different kinds of content. Here are some of the most useful ones.": "বিভিন্ন ধরনের content-এর জন্য HTML-এ অনেক tag রয়েছে। এখানে কয়েকটি গুরুত্বপূর্ণ tag দেওয়া হলো।",
    "Note: Some elements, such as img, do not use a separate closing tag.": "মনে রাখবে: img-এর মতো কিছু element-এ আলাদা closing tag লাগে না।",
    "HTML Attributes": "HTML Attributes",
    "Attributes provide extra information about an HTML element. They are written inside the opening tag.": "Attribute HTML element সম্পর্কে অতিরিক্ত তথ্য দেয়। এগুলো opening tag-এর ভেতরে লেখা হয়।",
    "In this example, href is an attribute. It tells the browser where the link should take the visitor.": "এই উদাহরণে href একটি attribute। এটি browser-কে জানায় link-এ click করলে visitor কোথায় যাবে।",
    "See HTML in action.": "HTML-এর কাজ দেখে নাও।",
    "Watch how a simple HTML example is written. Notice the different elements and attributes.": "একটি সহজ HTML উদাহরণ কীভাবে লেখা হয় দেখো। বিভিন্ন element ও attribute লক্ষ্য করো।",
    "HTML ELEMENTS EXAMPLE": "HTML ELEMENTS-এর উদাহরণ",
    "✓ HTML elements build webpage content.": "✓ HTML element ওয়েবপেজের content তৈরি করে।",
    "✓ Opening and closing tags define elements.": "✓ Opening ও closing tag element নির্ধারণ করে।",
    "✓ Different tags have different purposes.": "✓ বিভিন্ন tag-এর কাজও ভিন্ন।",
    "✓ Attributes provide extra information.": "✓ Attribute অতিরিক্ত তথ্য দেয়।",
    "✓ Some HTML elements do not need closing tags.": "✓ কিছু HTML element-এর closing tag প্রয়োজন হয় না।",
    "Build forms and organize information.": "Form তৈরি করো এবং তথ্য সাজাও।",
    "01. What are Forms?": "০১. Form কী?",
    "02. Input Fields": "০২. Input Field",
    "03. Labels & Buttons": "০৩. Label ও Button",
    "04. HTML Tables": "০৪. HTML Table",
    "05. Code Practice": "০৫. Code অনুশীলন",
    "What are HTML Forms?": "HTML Form কী?",
    "An HTML form allows visitors to enter information on a website. For example, login pages, registration pages and contact forms use HTML forms.": "HTML Form visitor-দের ওয়েবসাইটে তথ্য দেওয়ার সুযোগ দেয়। যেমন login page, registration page ও contact form-এ HTML Form ব্যবহার হয়।",
    "WHERE FORMS ARE USED": "Form কোথায় ব্যবহৃত হয়",
    "Registration": "নিবন্ধন",
    "Create an account": "একটি account তৈরি করো",
    "Login": "লগইন",
    "Enter account details": "Account-এর তথ্য দাও",
    "Contact": "যোগাযোগ",
    "Send a message": "একটি message পাঠাও",
    "Understanding Input Fields": "Input Field বুঝে নেওয়া",
    "The HTML input element creates a field where users can enter information. The type attribute determines what kind of information the field accepts.": "HTML input element এমন একটি field তৈরি করে যেখানে ব্যবহারকারী তথ্য দিতে পারে। type attribute নির্ধারণ করে field-টি কী ধরনের তথ্য নেবে।",
    "You can combine different input types to build a complete registration or contact form.": "বিভিন্ন input type একসঙ্গে ব্যবহার করে সম্পূর্ণ registration বা contact form তৈরি করা যায়।",
    "Labels and Buttons": "Label ও Button",
    "A label describes an input field. A button allows users to perform an action, such as submitting a form.": "Label একটি input field-এর পরিচয় দেয়। Button ব্যবহারকারীকে form submit করার মতো কাজ করতে দেয়।",
    "FORM PREVIEW": "Form-এর preview",
    "Submit Form →": "Form জমা দাও →",
    "Demo only — this form does not send or store information.": "শুধু Demo — এই form কোনো তথ্য পাঠায় বা সংরক্ষণ করে না।",
    "What are HTML Tables?": "HTML Table কী?",
    "HTML tables organize information into rows and columns. They are useful for displaying student lists, prices, schedules and other structured information.": "HTML Table তথ্যকে row ও column-এ সাজায়। শিক্ষার্থীদের তালিকা, মূল্য, সময়সূচি এবং অন্যান্য গোছানো তথ্য দেখাতে এটি কাজে লাগে।",
    "STUDENT TABLE PREVIEW": "শিক্ষার্থীদের Table-এর preview",
    "The th element creates a heading cell. The td element creates an ordinary data cell.": "th element heading cell তৈরি করে। td element সাধারণ data cell তৈরি করে।",
    "See the code in action.": "Code কীভাবে কাজ করে দেখো।",
    "Select a code example and watch how HTML forms and tables are written, one character at a time.": "একটি code উদাহরণ নির্বাচন করো এবং HTML Form ও Table কীভাবে অক্ষর ধরে লেখা হয় দেখো।",
    "HTML CODE EDITOR": "HTML CODE EDITOR",
    "Form Example": "Form-এর উদাহরণ",
    "Table Example": "Table-এর উদাহরণ",
    "✓ HTML forms collect information from users.": "✓ HTML Form ব্যবহারকারীর কাছ থেকে তথ্য সংগ্রহ করে।",
    "✓ Input fields accept different kinds of data.": "✓ Input field বিভিন্ন ধরনের data গ্রহণ করে।",
    "✓ Labels describe input fields.": "✓ Label input field-এর পরিচয় দেয়।",
    "✓ Buttons allow users to perform actions.": "✓ Button ব্যবহারকারীকে বিভিন্ন কাজ করতে দেয়।",
    "✓ Tables organize information into rows and columns.": "✓ Table তথ্যকে row ও column-এ সাজায়।",
    "✓ The tr, th and td elements build tables.": "✓ tr, th ও td element দিয়ে Table তৈরি হয়।",
    "01. What is CSS?": "০১. CSS কী?",
    "02. Why use CSS?": "০২. CSS কেন ব্যবহার করব?",
    "03. Types of CSS": "০৩. CSS-এর ধরন",
    "04. CSS Selectors": "০৪. CSS Selector",
    "05. CSS Properties": "০৫. CSS Property",
    "06. Code Practice": "০৬. Code অনুশীলন",
    "What is CSS?": "CSS কী?",
    "CSS stands for Cascading Style Sheets. It is the language used to control how HTML elements look on a webpage.": "CSS-এর পূর্ণরূপ Cascading Style Sheets। ওয়েবপেজে HTML element দেখতে কেমন হবে তা নিয়ন্ত্রণের ভাষা হলো CSS।",
    "With CSS, you can change colors, fonts, spacing, backgrounds, borders and layouts. It transforms a basic HTML document into a beautiful website.": "CSS দিয়ে color, font, spacing, background, border ও layout পরিবর্তন করা যায়। এটি সাধারণ HTML document-কে সুন্দর ওয়েবসাইটে রূপ দেয়।",
    "UNDERSTAND THE DIFFERENCE": "পার্থক্যটি বুঝে নাও",
    "WITHOUT CSS": "CSS ছাড়া",
    "WITH CSS": "CSS-সহ",
    "Welcome to my website.": "আমার ওয়েবসাইটে স্বাগতম।",
    "Why do we use CSS?": "CSS কেন ব্যবহার করি?",
    "CSS gives you control over the visual appearance of a webpage. It helps make websites attractive, consistent and easier to use.": "CSS ওয়েবপেজের দৃশ্যমান রূপ নিয়ন্ত্রণের সুযোগ দেয়। এটি ওয়েবসাইটকে আকর্ষণীয়, সামঞ্জস্যপূর্ণ ও ব্যবহারবান্ধব করে।",
    "Types of CSS": "CSS-এর ধরন",
    "There are three common ways to add CSS to an HTML document.": "HTML document-এ CSS যোগ করার তিনটি প্রচলিত পদ্ধতি রয়েছে।",
    "01. Inline CSS": "০১. Inline CSS",
    "Inline CSS is written directly inside an HTML element using the style attribute.": "Inline CSS style attribute ব্যবহার করে সরাসরি HTML element-এর ভেতরে লেখা হয়।",
    "02. Internal CSS": "০২. Internal CSS",
    "Internal CSS is written inside a style element in the HTML document head.": "Internal CSS HTML document-এর head-এর style element-এর ভেতরে লেখা হয়।",
    "03. External CSS": "০৩. External CSS",
    "External CSS is stored in a separate .css file and connected to HTML using a link element.": "External CSS আলাদা .css file-এ রাখা হয় এবং link element দিয়ে HTML-এর সঙ্গে যুক্ত করা হয়।",
    "External CSS is especially useful for larger websites because one stylesheet can style multiple pages.": "বড় ওয়েবসাইটে External CSS বিশেষভাবে উপকারী, কারণ একটি stylesheet দিয়ে একাধিক page-এর style নিয়ন্ত্রণ করা যায়।",
    "04 — TARGET ELEMENTS": "০৪ — Element নির্বাচন",
    "A CSS selector identifies which HTML elements should receive a particular style.": "কোন HTML element-এ নির্দিষ্ট style প্রয়োগ হবে, CSS selector তা নির্ধারণ করে।",
    "05 — STYLE YOUR PAGE": "০৫ — Page সাজাও",
    "Common CSS Properties": "প্রচলিত CSS Property",
    "CSS properties control different visual features. Here are some important properties to remember.": "CSS property বিভিন্ন দৃশ্যমান বৈশিষ্ট্য নিয়ন্ত্রণ করে। মনে রাখার মতো কয়েকটি গুরুত্বপূর্ণ property এখানে দেওয়া হলো।",
    "06 — LET'S EXPERIMENT": "০৬ — পরীক্ষা করে দেখি",
    "Watch CSS being written.": "CSS লেখা দেখো।",
    "Choose an example and watch the CSS code type itself. Then explore the design preview below.": "একটি উদাহরণ নির্বাচন করো এবং CSS code স্বয়ংক্রিয়ভাবে লেখা দেখো। এরপর নিচের design preview দেখো।",
    "CSS CODE EDITOR": "CSS CODE EDITOR",
    "Basic CSS": "সাধারণ CSS",
    "Background": "Background",
    "Selectors": "Selector",
    "LIVE DESIGN PREVIEW": "LIVE DESIGN PREVIEW",
    "Example of CSS styling": "CSS styling-এর উদাহরণ",
    "WELCOME TO CSS": "CSS-এ স্বাগতম",
    "Make it beautiful.": "এটিকে সুন্দর করে তোলো।",
    "Add colors, typography and spacing to transform a simple webpage into something special.": "Color, typography ও spacing যোগ করে সাধারণ ওয়েবপেজকে বিশেষ কিছুতে রূপ দাও।",
    "Explore CSS →": "CSS শেখো →",
    "✓ CSS means Cascading Style Sheets.": "✓ CSS-এর পূর্ণরূপ Cascading Style Sheets।",
    "✓ CSS controls the visual appearance of webpages.": "✓ CSS ওয়েবপেজের দৃশ্যমান রূপ নিয়ন্ত্রণ করে।",
    "✓ There are Inline, Internal and External CSS methods.": "✓ Inline, Internal ও External CSS—এই তিনটি পদ্ধতি রয়েছে।",
    "✓ Selectors target HTML elements.": "✓ Selector নির্দিষ্ট HTML element নির্বাচন করে।",
    "✓ CSS properties control colors, fonts and spacing.": "✓ CSS property color, font ও spacing নিয়ন্ত্রণ করে।",
    "01. What are CSS Selectors?": "০১. CSS Selector কী?",
    "CSS selectors tell the browser which HTML elements you want to style. You can select headings, paragraphs, buttons, or specific elements using classes and IDs.": "CSS selector browser-কে জানায় কোন HTML element-এ style প্রয়োগ করতে হবে। Heading, paragraph, button অথবা class ও ID ব্যবহার করে নির্দিষ্ট element নির্বাচন করা যায়।",
    "02. Types of Selectors": "০২. Selector-এর ধরন",
    "Element Selector": "Element Selector",
    "Selects all HTML elements with the same tag name.": "একই tag name-এর সব HTML element নির্বাচন করে।",
    "Class Selector": "Class Selector",
    "Selects elements with a particular class. It starts with a dot.": "নির্দিষ্ট class-যুক্ত element নির্বাচন করে। এটি dot দিয়ে শুরু হয়।",
    "ID Selector": "ID Selector",
    "Selects one element by its unique ID. It starts with #.": "unique ID দিয়ে একটি element নির্বাচন করে। এটি # দিয়ে শুরু হয়।",
    "03. Understanding CSS Colors": "০৩. CSS Color বুঝে নেওয়া",
    "CSS allows you to change text, background, and border colors. You can use color names, HEX values, RGB, and HSL.": "CSS দিয়ে text, background ও border-এর color পরিবর্তন করা যায়। Color name, HEX value, RGB ও HSL ব্যবহার করা যায়।",
    "04. Watch CSS code being written": "০৪. CSS code লেখা দেখো",
    "Select an example and watch how CSS styles are written automatically.": "একটি উদাহরণ নির্বাচন করো এবং CSS style কীভাবে স্বয়ংক্রিয়ভাবে লেখা হয় দেখো।",
    "05. Live design preview": "০৫. Live design preview",
    "Here is how CSS selectors and colors can transform a simple element.": "CSS selector ও color কীভাবে একটি সাধারণ element বদলে দিতে পারে, এখানে দেখো।",
    "Beautiful Design": "সুন্দর Design",
    "CSS makes websites attractive, readable, and enjoyable.": "CSS ওয়েবসাইটকে আকর্ষণীয়, সহজপাঠ্য ও উপভোগ্য করে।",
    "Explore More": "আরও জানো",
    "✓ What CSS selectors do": "✓ CSS selector-এর কাজ কী",
    "✓ Element, class, and ID selectors": "✓ Element, class ও ID selector",
    "✓ CSS color names and HEX values": "✓ CSS color name ও HEX value",
    "✓ How selectors and colors style a webpage": "✓ Selector ও color কীভাবে ওয়েবপেজ সাজায়",
    "01. What is CSS Layout?": "০১. CSS Layout কী?",
    "CSS Layout controls how elements appear on a webpage. You can arrange items horizontally, vertically, or inside different sections.": "CSS Layout ওয়েবপেজে element কীভাবে দেখাবে তা নিয়ন্ত্রণ করে। Item-গুলো horizontal, vertical অথবা বিভিন্ন section-এ সাজানো যায়।",
    "02. What is Flexbox?": "০২. Flexbox কী?",
    "Flexbox is a CSS layout system that makes it easier to arrange elements in a row or column. It also helps control spacing and alignment.": "Flexbox হলো CSS layout system, যা element-গুলোকে row বা column-এ সাজানো সহজ করে। এটি spacing ও alignment নিয়ন্ত্রণেও সাহায্য করে।",
    "Without Flexbox": "Flexbox ছাড়া",
    "With Flexbox": "Flexbox-সহ",
    "Item 1": "আইটেম ১",
    "Item 2": "আইটেম ২",
    "Item 3": "আইটেম ৩",
    "03. Important Flexbox Properties": "০৩. গুরুত্বপূর্ণ Flexbox Property",
    "04. Watch Flexbox Code": "০৪. Flexbox Code দেখো",
    "Choose an example and watch the CSS code being written automatically.": "একটি উদাহরণ নির্বাচন করো এবং CSS code স্বয়ংক্রিয়ভাবে লেখা দেখো।",
    "05. Live Flexbox Preview": "০৫. Live Flexbox Preview",
    "This example uses Flexbox to create a flexible row of learning cards.": "এই উদাহরণে Flexbox দিয়ে শেখার card-গুলোর একটি flexible row তৈরি করা হয়েছে।",
    "✓ What CSS Layout means": "✓ CSS Layout-এর অর্থ",
    "✓ How Flexbox works": "✓ Flexbox কীভাবে কাজ করে",
    "✓ Main Flexbox properties": "✓ Flexbox-এর প্রধান property",
    "✓ How to arrange items in a row": "✓ কীভাবে item-গুলো row-তে সাজাতে হয়",
    "✓ How to create flexible layouts": "✓ কীভাবে flexible layout তৈরি করতে হয়",
    "01. What is CSS Grid?": "০১. CSS Grid কী?",
    "CSS Grid is a layout system that lets you arrange elements into rows and columns. It is useful for building galleries, dashboards, course cards, and complete website layouts.": "CSS Grid হলো এমন একটি layout system, যা element-গুলোকে row ও column-এ সাজাতে দেয়। Gallery, dashboard, course card এবং সম্পূর্ণ website layout তৈরিতে এটি উপকারী।",
    "02. Create Your First Grid": "০২. তোমার প্রথম Grid তৈরি করো",
    "To create a grid, set display to grid on the container. Then define the columns and the space between items.": "Grid তৈরি করতে container-এর display property-তে grid সেট করো। এরপর column এবং item-গুলোর মধ্যবর্তী space নির্ধারণ করো।",
    "03. Important Grid Properties": "০৩. গুরুত্বপূর্ণ Grid Property",
    "04. What is Responsive Design?": "০৪. Responsive Design কী?",
    "Responsive design makes a website adapt to different screen sizes. A layout that has three columns on a desktop can become one column on a mobile phone.": "Responsive design ওয়েবসাইটকে বিভিন্ন screen size-এর সঙ্গে মানিয়ে নেয়। Desktop-এ তিনটি column থাকা layout mobile-এ একটি column হতে পারে।",
    "DESKTOP": "DESKTOP",
    "Three columns": "তিনটি column",
    "MOBILE": "MOBILE",
    "One column": "একটি column",
    "05. Watch CSS Code Being Written": "০৫. CSS Code লেখা দেখো",
    "Select an example and watch the CSS code appear automatically.": "একটি উদাহরণ নির্বাচন করো এবং CSS code স্বয়ংক্রিয়ভাবে দেখা দেখো।",
    "06. Live Responsive Grid": "০৬. Live Responsive Grid",
    "Resize your browser window to see the cards adapt.": "Card-গুলো কীভাবে মানিয়ে নেয় দেখতে browser window-এর আকার পরিবর্তন করো।",
    "✓ What CSS Grid is": "✓ CSS Grid কী",
    "✓ How to create rows and columns": "✓ Row ও column কীভাবে তৈরি করতে হয়",
    "✓ Important Grid properties": "✓ গুরুত্বপূর্ণ Grid property",
    "✓ What responsive design means": "✓ Responsive design-এর অর্থ",
    "✓ How to use media queries": "✓ Media query কীভাবে ব্যবহার করতে হয়",
    "01. What is a CSS Transition?": "০১. CSS Transition কী?",
    "A transition makes a change happen smoothly over time. For example, a button can slowly change its color or move when someone places the mouse over it.": "Transition কোনো পরিবর্তনকে সময়ের সঙ্গে মসৃণভাবে ঘটায়। যেমন, mouse রাখলে button ধীরে ধীরে রং বদলাতে বা নড়তে পারে।",
    "HOVER OVER THE BUTTON": "BUTTON-এর ওপর mouse রাখো",
    "Smooth Transition": "মসৃণ Transition",
    "02. What is CSS Animation?": "০২. CSS Animation কী?",
    "CSS animation can move, rotate, fade, or change an element automatically. It can repeat without requiring the user to hover or click.": "CSS animation স্বয়ংক্রিয়ভাবে কোনো element-কে সরাতে, ঘোরাতে, fade করতে বা পরিবর্তন করতে পারে। ব্যবহারকারীর hover বা click ছাড়াই এটি বারবার চলতে পারে।",
    "03. Keyframes": "০৩. Keyframes",
    "The @keyframes rule defines the steps of an animation. You can describe what happens at the beginning, middle, and end of the animation.": "@keyframes rule animation-এর ধাপ নির্ধারণ করে। Animation-এর শুরু, মাঝখান ও শেষে কী ঘটবে তা নির্দিষ্ট করা যায়।",
    "An animation can move from its starting state, change in the middle, and return to its final state.": "একটি animation শুরুর অবস্থা থেকে নড়তে পারে, মাঝখানে পরিবর্তিত হতে পারে এবং শেষে নির্দিষ্ট অবস্থায় ফিরতে পারে।",
    "04. Watch CSS Code Being Written": "০৪. CSS Code লেখা দেখো",
    "Choose an example and watch the code appear automatically.": "একটি উদাহরণ নির্বাচন করো এবং code স্বয়ংক্রিয়ভাবে দেখা দেখো।",
    "05. Animation Playground": "০৫. Animation Playground",
    "These examples demonstrate different CSS animation effects.": "এই উদাহরণগুলো বিভিন্ন CSS animation effect দেখায়।",
    "Float": "ভেসে ওঠা",
    "Pulse": "স্পন্দন",
    "Rotate": "ঘূর্ণন",
    "Fade": "ধীরে মিলিয়ে যাওয়া",
    "✓ What CSS transitions do": "✓ CSS Transition-এর কাজ",
    "✓ How hover effects work": "✓ Hover effect কীভাবে কাজ করে",
    "✓ What CSS animations are": "✓ CSS Animation কী",
    "✓ How @keyframes works": "✓ @keyframes কীভাবে কাজ করে",
    "✓ How to create movement and fading": "✓ Movement ও fading কীভাবে তৈরি করতে হয়",
    "01. What is Typography?": "০১. Typography কী?",
    "Typography is the way text looks on a website. Good typography makes content easier to read and helps create a clear visual hierarchy.": "Typography হলো ওয়েবসাইটে text-এর উপস্থাপনার ধরন। ভালো typography content সহজে পড়তে সাহায্য করে এবং স্পষ্ট visual hierarchy তৈরি করে।",
    "TYPOGRAPHY EXAMPLE": "TYPOGRAPHY-এর উদাহরণ",
    "Design with words.": "শব্দ দিয়ে Design করো।",
    "The right font, size, and spacing can make a simple sentence feel clear, elegant, and professional.": "সঠিক font, size ও spacing একটি সাধারণ বাক্যকেও স্পষ্ট, সুন্দর ও পেশাদার করে তুলতে পারে।",
    "02. Font Family": "০২. Font Family",
    "The font-family property selects the typeface. You can use common system fonts or load a custom font.": "font-family property typeface নির্বাচন করে। সাধারণ system font ব্যবহার করতে পারো অথবা custom font load করতে পারো।",
    "SANS-SERIF": "SANS-SERIF",
    "Modern & Clean": "আধুনিক ও পরিচ্ছন্ন",
    "SERIF": "SERIF",
    "Classic & Elegant": "ক্লাসিক ও মার্জিত",
    "03. Font Size & Weight": "০৩. Font Size ও Weight",
    "Use font-size to control text size and font-weight to control how thick or bold the letters appear.": "Text-এর আকার নিয়ন্ত্রণে font-size এবং অক্ষর কতটা মোটা বা bold হবে তা নিয়ন্ত্রণে font-weight ব্যবহার করো।",
    "FONT SIZE SCALE": "FONT SIZE-এর ধাপ",
    "Heading · 32px": "Heading · 32px",
    "Subheading · 20px": "Subheading · 20px",
    "Body text · 16px": "Body text · 16px",
    "Small text · 14px": "ছোট text · 14px",
    "04. Line Height & Spacing": "০৪. Line Height ও Spacing",
    "Line-height controls the vertical space between lines. Letter-spacing controls the space between characters.": "line-height লাইনের মধ্যকার vertical space নিয়ন্ত্রণ করে। letter-spacing অক্ষরের মধ্যকার space নিয়ন্ত্রণ করে।",
    "READABILITY": "সহজপাঠ্যতা",
    "A comfortable line height makes paragraphs easier to read. Give your text enough room to breathe.": "উপযুক্ত line height paragraph পড়া সহজ করে। Text-কে পর্যাপ্ত জায়গা দাও।",
    "SPACED LETTERS": "অক্ষরের ব্যবধান",
    "05. Text Alignment & Decoration": "০৫. Text Alignment ও Decoration",
    "Text-align changes the horizontal alignment. Text-decoration adds or removes lines from text.": "text-align horizontal alignment পরিবর্তন করে। text-decoration text-এর নিচে বা ওপরের রেখা যোগ বা সরায়।",
    "Center aligned text": "মাঝখানে সাজানো text",
    "Right aligned text": "ডানদিকে সাজানো text",
    "Underlined text": "নিচে দাগ দেওয়া text",
    "06. Watch CSS Code Being Written": "০৬. CSS Code লেখা দেখো",
    "Select a code example and watch the CSS appear automatically.": "একটি code উদাহরণ নির্বাচন করো এবং CSS স্বয়ংক্রিয়ভাবে দেখা দেখো।",
    "07. Practice It Yourself": "০৭. নিজে অনুশীলন করো",
    "Now it is your turn. Write your own HTML and CSS. Change fonts, sizes, colors, and spacing. Your website preview will update as you work.": "এবার তোমার পালা। নিজের HTML ও CSS লেখো। Font, size, color ও spacing পরিবর্তন করো। কাজ করার সঙ্গে সঙ্গে website preview আপডেট হবে।",
    "08. Live Typography Preview": "০৮. Live Typography Preview",
    "YOUR WEBSITE": "তোমার ওয়েবসাইট",
    "Make every word count.": "প্রতিটি শব্দকে অর্থবহ করে তোলো।",
    "Beautiful typography creates a better reading experience. Start with a clear heading and comfortable body text.": "সুন্দর typography পড়ার অভিজ্ঞতা উন্নত করে। স্পষ্ট heading ও আরামদায়ক body text দিয়ে শুরু করো।",
    "Explore more": "আরও জানো",
    "✓ Font family and font types": "✓ Font family ও font-এর ধরন",
    "✓ Font size and font weight": "✓ Font size ও font weight",
    "✓ Line height and letter spacing": "✓ Line height ও letter spacing",
    "✓ Text alignment and decoration": "✓ Text alignment ও decoration",
    "✓ How to improve text readability": "✓ Text কীভাবে আরও সহজপাঠ্য করা যায়",
    "✓ How to write and preview your own code": "✓ নিজের code কীভাবে লিখে preview দেখতে হয়",
    "01. Typography": "০১. Typography",
    "03. Size & Weight": "০৩. Size ও Weight",
    "04. Line Height": "০৪. Line Height",
    "05. Text Alignment": "০৫. Text Alignment",
    "06. Code Animation": "০৬. Code Animation",
    "07. Practice Editor": "০৭. Practice Editor",
    "08. Live Preview": "০৮. Live Preview",
    "09. Lesson Recap": "০৯. লেসনের সারসংক্ষেপ",
    "01. What are CSS Variables?": "০১. CSS Variable কী?",
    "CSS variables are reusable values that you define once and use in many places. They make it easier to maintain colors, spacing, and other design settings.": "CSS variable হলো পুনরায় ব্যবহারযোগ্য value, যা একবার নির্ধারণ করে অনেক জায়গায় ব্যবহার করা যায়। Color, spacing ও অন্যান্য design setting বজায় রাখা সহজ হয়।",
    "DESIGN VARIABLES": "DESIGN VARIABLE",
    "02. The :root Selector": "০২. :root Selector",
    "The :root selector is commonly used to store global CSS variables. Values defined there can be reused throughout the stylesheet.": ":root selector সাধারণত global CSS variable সংরক্ষণে ব্যবহৃত হয়। সেখানে নির্ধারিত value পুরো stylesheet-এ পুনরায় ব্যবহার করা যায়।",
    "Keep your shared design values in one place. If a color changes, update the variable once.": "তোমার shared design value এক জায়গায় রাখো। কোনো color পরিবর্তন হলে শুধু variable-টি একবার update করলেই হবে।",
    "03. Using var()": "০৩. var() ব্যবহার",
    "The var() function reads the value of a CSS variable. This helps reuse the same color or spacing in different elements.": "var() function CSS variable-এর value পড়ে। এতে বিভিন্ন element-এ একই color বা spacing পুনরায় ব্যবহার করা যায়।",
    "Reusable Brand Color": "পুনরায় ব্যবহারযোগ্য Brand Color",
    "Brand Button": "Brand Button",
    "04. Advanced Card Styling": "০৪. Advanced Card Styling",
    "Combine border, radius, shadow, and transition properties to create polished cards for courses and learning sections.": "border, radius, shadow ও transition property একসঙ্গে ব্যবহার করে course ও learning section-এর জন্য পরিপাটি card তৈরি করো।",
    "DESIGN SYSTEM": "DESIGN SYSTEM",
    "Premium Course Card": "Premium Course Card",
    "Clean spacing, subtle shadow, and a warm color palette.": "পরিচ্ছন্ন spacing, হালকা shadow এবং উষ্ণ color palette।",
    "Hover over the card to see the effect.": "Effect দেখতে card-এর ওপর mouse রাখো।",
    "06. Live Style Preview": "০৬. Live Style Preview",
    "See how a consistent design system can make a page feel professional.": "সামঞ্জস্যপূর্ণ design system কীভাবে একটি page-কে পেশাদার করে তোলে দেখো।",
    "01 · LEARN": "০১ · শেখো",
    "Design Basics": "Design-এর ভিত্তি",
    "Create a consistent visual language.": "একটি সামঞ্জস্যপূর্ণ visual language তৈরি করো।",
    "02 · BUILD": "০২ · তৈরি করো",
    "Reusable Styles": "পুনরায় ব্যবহারযোগ্য Style",
    "Maintain colors and spacing with variables.": "Variable দিয়ে color ও spacing নিয়ন্ত্রণ করো।",
    "✓ What CSS variables are": "✓ CSS variable কী",
    "✓ How :root stores shared values": "✓ :root কীভাবে shared value সংরক্ষণ করে",
    "✓ How to use var()": "✓ var() কীভাবে ব্যবহার করতে হয়",
    "✓ How to create reusable design colors": "✓ পুনরায় ব্যবহারযোগ্য design color কীভাবে তৈরি করতে হয়",
    "✓ How to style premium cards": "✓ Premium card কীভাবে style করতে হয়",
    "01. CSS Variables": "০১. CSS Variable",
    "02. :root Selector": "০২. :root Selector",
    "03. var() Function": "০৩. var() Function",
    "04. Advanced Styling": "০৪. Advanced Styling",
    "INTERACTIVE PLAYGROUND": "ইন্টারঅ্যাকটিভ Playground",
    "Write. Run. Explore.": "লেখো। চালাও। অন্বেষণ করো।",
    "Reset code ↺": "Code reset করো ↺",
    "EDIT YOUR CODE": "তোমার Code সম্পাদনা করো",
    "Run Preview ↗": "Preview চালাও ↗",
    "LIVE PREVIEW": "LIVE PREVIEW",
    "Preview hidden": "Preview লুকানো আছে",
    "Click Show to see your website.": "তোমার ওয়েবসাইট দেখতে Show-তে click করো।",
    "Your code runs in a separate preview window.": "তোমার code আলাদা preview window-তে চলে।",
    "✦ Experiment freely. Your changes appear in the preview.": "✦ নির্দ্বিধায় পরীক্ষা করো। তোমার পরিবর্তন preview-তে দেখা যাবে।",
    "Restore example": "উদাহরণ ফিরিয়ে আনো",
    "Reset code": "Code reset করো",
    "Show": "দেখাও",
    "Hide": "লুকাও",
    "MY FIRST WEBSITE": "আমার প্রথম ওয়েবসাইট",
    "I am learning HTML and CSS.": "আমি HTML ও CSS শিখছি।",
    "Learn. Practice. Build.": "শেখো। অনুশীলন করো। তৈরি করো।",
    "← HTML & CSS Course": "← HTML ও CSS কোর্স",
    "Lesson 11 · CSS Fundamentals": "লেসন ১১ · CSS-এর মৌলিক বিষয়",
    "Understand the": "বুঝে নাও",
    "CSS Box Model.": "CSS Box Model।",
    "10 min lesson": "১০ মিনিটের লেসন",
    "Interactive practice": "ইন্টারঅ্যাকটিভ অনুশীলন",
    "Box Model Preview": "Box Model-এর Preview",
    "Live": "লাইভ",
    "Your element": "তোমার Element",
    "The four layers": "চারটি স্তর",
    "Every element has four parts.": "প্রতিটি Element-এর চারটি অংশ রয়েছে।",
    "Try it yourself": "নিজে চেষ্টা করো",
    "Move the sliders.": "Slider-গুলো সরাও।",
    "Learn by changing.": "পরিবর্তন করে শেখো।",
    "Show measurement labels": "পরিমাপের Label দেখাও",
    "Orange = margin · Green = padding · Teal = border": "কমলা = margin · সবুজ = padding · Teal = border",
    "Reset values": "মান Reset করো",
    "Practice": "অনুশীলন",
    "Write your own CSS.": "নিজের CSS লেখো।",
    "01. CSS Grid": "০১. CSS Grid",
    "02. Grid Layout": "০২. Grid Layout",
    "03. Grid Properties": "০৩. Grid Property",
    "04. Responsive Design": "০৪. Responsive Design",
    "05. Code Animation": "০৫. Code Animation",
    "06. Live Preview": "০৬. Live Preview",
    "07. Lesson Recap": "০৭. লেসনের সারসংক্ষেপ",
    "01. CSS Layout": "০১. CSS Layout",
    "02. Flexbox": "০২. Flexbox",
    "03. Properties": "০৩. Property",
    "04. Code Animation": "০৪. Code Animation",
    "05. Live Preview": "০৫. Live Preview",
    "06. Lesson Recap": "০৬. লেসনের সারসংক্ষেপ",
    "01. CSS Selectors": "০১. CSS Selector",
    "03. CSS Colors": "০৩. CSS Color",
    "01. CSS Transitions": "০১. CSS Transition",
    "02. CSS Animations": "০২. CSS Animation",
    "style.css": "style.css",
    "Lesson 07 of 31": "লেসন ০৭ / ৩১",
    "Lesson 06 of 31": "লেসন ০৬ / ৩১",
    "Lesson 05 of 31": "লেসন ০৫ / ৩১",
    "Lesson 08 of 31": "লেসন ০৮ / ৩১",
    "Lesson 10 of 31": "লেসন ১০ / ৩১",
    "Lesson 09 of 31": "লেসন ০৯ / ৩১",
    "© 2026 JavaQuizPro Academy. Learn. Practice. Build.": "© ২০২৬ JavaQuizPro Academy। শেখো। অনুশীলন করো। তৈরি করো।",
    "© 2026 JavaQuizPro Academy.": "© ২০২৬ JavaQuizPro Academy।",
    "01. HTML Elements": "০১. HTML Element",
    "02. Opening & Closing Tags": "০২. Opening ও Closing Tag",
    "03. Common HTML Tags": "০৩. প্রচলিত HTML Tag",
    "04. HTML Attributes": "০৪. HTML Attribute",
    "05. Code Example": "০৫. Code-এর উদাহরণ",
    "What is an HTML Element?": "HTML Element কী?",
    "05 — WATCH THE CODE": "০৫ — Code দেখো",
    "Give your HTML pages a beautiful design.": "তোমার HTML page-গুলোকে সুন্দর Design দাও।",
    "Learn to target elements and style them with colors.": "Element নির্বাচন করে Color দিয়ে Style করা শেখো।",
    "Before building beautiful websites, you need to understand the language behind every webpage. Let&apos;s start with HTML.": "সুন্দর ওয়েবসাইট তৈরির আগে প্রতিটি ওয়েবপেজের পেছনের ভাষাটি বুঝতে হবে। চলো HTML দিয়ে শুরু করি।",
    "04 — LET&apos;S WRITE CODE": "০৪ — চলো Code লিখি",
    "This document contains the basic structure of an HTML page. The browser reads these elements and displays the webpage.": "এই document-এ একটি HTML page-এর মৌলিক কাঠামো রয়েছে। Browser এই element-গুলো পড়ে ওয়েবপেজ দেখায়।",
    "Your Name": "তোমার নাম",
    "Your Email": "তোমার Email",
    "Submit": "জমা দাও",
    "Visit Website": "ওয়েবসাইট দেখো",
    "My First Heading": "আমার প্রথম Heading",
    "My first paragraph.": "আমার প্রথম Paragraph।",
    "HTML Elements &amp; Tags": "HTML Elements ও Tags",
    "My First Page": "আমার প্রথম Page",
    "Hello, World!": "হ্যালো, বিশ্ব!",
    "HTML document": "HTML document",
    "CSS stylesheet": "CSS stylesheet",
    "Edit HTML code": "HTML code সম্পাদনা করো",
    "Edit CSS code": "CSS code সম্পাদনা করো",
    "& Colors.": "ও Colors।",
    "03 — THREE METHODS": "০৩ — তিনটি পদ্ধতি",
    "Explore →": "আরও দেখো →",
    "My first webpage.": "আমার প্রথম ওয়েবপেজ।",
    "Name": "নাম",
    "Course": "কোর্স",
    "Level": "স্তর",
    "Edit": "সম্পাদনা করো",
    "code": "কোড",
    "Basic Grid": "সাধারণ Grid",
    "Three Columns": "তিনটি Column",
    "Responsive Grid": "Responsive Grid",
    "Media Query": "Media Query",
    "Flex Container": "Flex Container",
    "Justify Content": "Justify Content",
    "Align Items": "Align Items",
    "Flex Direction": "Flex Direction",
    "Transition": "Transition",
    "Scale Effect": "Scale Effect",
    "Keyframes": "Keyframes",
    "Fade In": "Fade In",
    "Font Family": "Font Family",
    "Font Size": "Font Size",
    "Font Weight": "Font Weight",
    "Line Height": "Line Height",
    "Reusable Colors": "পুনরায় ব্যবহারযোগ্য Color",
    "Box Shadow": "Box Shadow",
    "Advanced Styling": "উন্নত Styling",
    "CSS Colors": "CSS Colors",
    "Content": "Content",
    "Padding": "Padding",
    "Margin": "Margin",
    "Border": "Border",
    "Choose an example and watch the CSS code appear automatically.": "একটি উদাহরণ নির্বাচন করো এবং CSS code স্বয়ংক্রিয়ভাবে লেখা দেখো।",
    "TYPING...": "লেখা হচ্ছে..."
};
function translateText(text, language) {
    if (language === "en") return text;
    return translations[text] ?? text;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0murgwodnvh3i._.js.map