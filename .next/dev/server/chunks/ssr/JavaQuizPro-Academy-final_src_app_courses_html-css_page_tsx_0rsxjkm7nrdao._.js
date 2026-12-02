module.exports = [
"[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HtmlCssCourse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/src/components/LanguageProvider.tsx [app-ssr] (ecmascript)");
"use client";
;
;
const topics = [
    {
        number: "01",
        title: {
            en: "Introduction to HTML",
            bn: "HTML পরিচিতি"
        },
        detail: {
            en: "Understand HTML and how websites are structured.",
            bn: "HTML কী এবং ওয়েবসাইট কীভাবে তৈরি হয় তা জানো।"
        },
        lessons: {
            en: "4 lessons",
            bn: "৪টি লেসন"
        }
    },
    {
        number: "02",
        title: {
            en: "HTML Elements & Tags",
            bn: "HTML Elements ও Tags"
        },
        detail: {
            en: "Learn headings, paragraphs, links, images and more.",
            bn: "Heading, paragraph, link, image এবং আরও অনেক কিছু শেখো।"
        },
        lessons: {
            en: "6 lessons",
            bn: "৬টি লেসন"
        }
    },
    {
        number: "03",
        title: {
            en: "HTML Forms & Tables",
            bn: "HTML Forms ও Tables"
        },
        detail: {
            en: "Build forms and organize information using tables.",
            bn: "Form তৈরি করো এবং Table দিয়ে তথ্য সাজাও।"
        },
        lessons: {
            en: "5 lessons",
            bn: "৫টি লেসন"
        }
    },
    {
        number: "04",
        title: {
            en: "Introduction to CSS",
            bn: "CSS পরিচিতি"
        },
        detail: {
            en: "Style web pages with colors, fonts and selectors.",
            bn: "Color, font এবং selector দিয়ে ওয়েব পেজ সাজাও।"
        },
        lessons: {
            en: "5 lessons",
            bn: "৫টি লেসন"
        }
    },
    {
        number: "05",
        title: {
            en: "CSS Layout & Flexbox",
            bn: "CSS Layout ও Flexbox"
        },
        detail: {
            en: "Create clean layouts using modern CSS techniques.",
            bn: "আধুনিক CSS ব্যবহার করে সুন্দর layout তৈরি করো।"
        },
        lessons: {
            en: "6 lessons",
            bn: "৬টি লেসন"
        }
    },
    {
        number: "06",
        title: {
            en: "Responsive Web Design",
            bn: "Responsive Web Design"
        },
        detail: {
            en: "Make websites look great on phones and desktops.",
            bn: "মোবাইল ও কম্পিউটারে সুন্দর দেখায় এমন ওয়েবসাইট তৈরি করো।"
        },
        lessons: {
            en: "5 lessons",
            bn: "৫টি লেসন"
        }
    }
];
function HtmlCssCourse() {
    const { language } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const bn = language === "bn";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen bg-[#FAF9F6] text-[#242424]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "border-b border-[#E9E5DE]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-6xl items-center justify-between px-6 py-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/",
                            className: "text-lg font-bold tracking-tight",
                            children: [
                                "JavaQuizPro",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-serif font-normal italic text-[#D66A45]",
                                    children: "Academy"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/",
                            className: "text-sm font-medium text-[#716B63] transition hover:text-[#D66A45]",
                            children: bn ? "← হোম পেজে ফিরে যাও" : "← Back to home"
                        }, void 0, false, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                    lineNumber: 70,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "mx-auto max-w-6xl px-6 py-16 lg:py-24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-3xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-xs font-bold uppercase tracking-[0.2em] text-[#D66A45]",
                            children: bn ? "কোর্স ০১ · ওয়েব ডেভেলপমেন্ট" : "COURSE 01 · WEB DEVELOPMENT"
                        }, void 0, false, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 89,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "mt-6 text-5xl font-semibold leading-tight tracking-[-0.05em] sm:text-6xl",
                            children: [
                                "HTML & CSS.",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "block font-serif font-normal italic text-[#D66A45]",
                                    children: bn ? "তোমার প্রথম ওয়েবসাইট তৈরি করো।" : "Build your first website."
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 95,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-7 max-w-2xl text-lg leading-8 text-[#716B63]",
                            children: bn ? "ওয়েবসাইট কীভাবে তৈরি ও ডিজাইন করা হয় তা শেখো। HTML দিয়ে শুরু করো, CSS দিয়ে ডিজাইন করো এবং ধাপে ধাপে Responsive ওয়েব পেজ তৈরি করো।" : "Learn how websites are built and designed. Start with HTML structure, explore CSS styling and create responsive pages step by step."
                        }, void 0, false, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 100,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-8 flex flex-wrap gap-3 text-xs font-medium text-[#716B63]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-full border border-[#E5DED5] px-4 py-2",
                                    children: bn ? "নতুনদের জন্য" : "Beginner friendly"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 107,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-full border border-[#E5DED5] px-4 py-2",
                                    children: bn ? "৩১টি লেসন" : "31 lessons"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 110,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-full border border-[#E5DED5] px-4 py-2",
                                    children: bn ? "লিখিত লেসন" : "Written lessons"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#curriculum",
                            className: "mt-9 inline-flex rounded-full bg-[#D66A45] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B95736]",
                            children: bn ? "কোর্সের বিষয়গুলো দেখো →" : "Explore curriculum →"
                        }, void 0, false, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 118,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                    lineNumber: 88,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border-y border-[#E9E5DE] bg-[#F2F0EB]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-serif text-3xl italic text-[#D66A45]",
                                    children: "01"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 font-semibold",
                                    children: bn ? "ভিত্তি তৈরি করো" : "Learn the foundations"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 131,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm leading-6 text-[#716B63]",
                                    children: bn ? "ওয়েব ডেভেলপমেন্টের মূল বিষয়গুলো বুঝে নাও।" : "Understand the building blocks of web development."
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 134,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-serif text-3xl italic text-[#D66A45]",
                                    children: "02"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 142,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 font-semibold",
                                    children: bn ? "প্রতিটি বিষয় অনুশীলন করো" : "Practice every concept"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm leading-6 text-[#716B63]",
                                    children: bn ? "উদাহরণ অনুসরণ করো এবং নিজের কোড পরীক্ষা করো।" : "Follow examples and experiment with your own code."
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 146,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-serif text-3xl italic text-[#D66A45]",
                                    children: "03"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 154,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 font-semibold",
                                    children: bn ? "বাস্তব ওয়েবসাইট তৈরি করো" : "Create a real website"
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 155,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm leading-6 text-[#716B63]",
                                    children: bn ? "HTML ও CSS একসঙ্গে ব্যবহার করে প্রথম প্রজেক্ট তৈরি করো।" : "Combine HTML and CSS to build your first project."
                                }, void 0, false, {
                                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                    lineNumber: 158,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "curriculum",
                className: "mx-auto max-w-6xl px-6 py-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-xs font-bold uppercase tracking-[0.2em] text-[#D66A45]",
                        children: bn ? "কোর্সের পাঠ্যক্রম" : "THE CURRICULUM"
                    }, void 0, false, {
                        fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "mt-4 text-4xl font-semibold tracking-tight",
                        children: bn ? "তোমার শেখার পথ।" : "Your learning roadmap."
                    }, void 0, false, {
                        fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-[#716B63]",
                        children: bn ? "প্রতিটি অধ্যায় ধারাবাহিকভাবে অনুসরণ করো এবং ধাপে ধাপে শেখো।" : "Follow each chapter in order and build your knowledge step by step."
                    }, void 0, false, {
                        fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                        lineNumber: 176,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 divide-y divide-[#E9E5DE] border-y border-[#E9E5DE]",
                        children: topics.map((topic)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#curriculum",
                                className: "group flex flex-col gap-4 py-7 transition hover:bg-[#F2F0EB] sm:flex-row sm:items-center sm:px-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "font-serif text-2xl italic text-[#D66A45]",
                                        children: topic.number
                                    }, void 0, false, {
                                        fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                        lineNumber: 189,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-semibold transition group-hover:text-[#B95736]",
                                                children: topic.title[language]
                                            }, void 0, false, {
                                                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                                lineNumber: 194,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm leading-6 text-[#716B63]",
                                                children: topic.detail[language]
                                            }, void 0, false, {
                                                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                                lineNumber: 197,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                        lineNumber: 193,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between gap-5 text-xs text-[#827A71] sm:justify-end",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: topic.lessons[language]
                                            }, void 0, false, {
                                                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                                lineNumber: 203,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-lg transition group-hover:translate-x-1 group-hover:text-[#D66A45]",
                                                children: "→"
                                            }, void 0, false, {
                                                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                                lineNumber: 204,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                        lineNumber: 202,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, topic.number, true, {
                                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                                lineNumber: 184,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                        lineNumber: 182,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-[#242424] px-6 py-16 text-[#FAF9F6]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-6xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-xs font-bold uppercase tracking-[0.2em] text-[#E6A083]",
                            children: bn ? "শুরু করতে প্রস্তুত?" : "READY TO BEGIN?"
                        }, void 0, false, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 215,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "mt-5 max-w-2xl text-4xl font-semibold tracking-tight",
                            children: bn ? "প্রতিটি সুন্দর ওয়েবসাইট শুরু হয় কোডের প্রথম লাইন থেকে।" : "Every great website starts with a first line of code."
                        }, void 0, false, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 219,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-5 text-sm leading-7 text-[#BEB7AB]",
                            children: bn ? "মৌলিক বিষয়গুলো দিয়ে শুরু করো। নিজের গতিতে শেখো। তৈরি করতে থাকো।" : "Start with the basics. Learn at your own pace. Keep building."
                        }, void 0, false, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 225,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#curriculum",
                            className: "mt-8 inline-flex rounded-full bg-[#D66A45] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B95736]",
                            children: bn ? "শেখা শুরু করো →" : "Start learning →"
                        }, void 0, false, {
                            fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                            lineNumber: 231,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                    lineNumber: 214,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                lineNumber: 213,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "px-6 py-8 text-center text-xs text-[#827A71]",
                children: [
                    "© ",
                    new Date().getFullYear(),
                    " JavaQuizPro Academy"
                ]
            }, void 0, true, {
                fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/JavaQuizPro-Academy-final/src/app/courses/html-css/page.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=JavaQuizPro-Academy-final_src_app_courses_html-css_page_tsx_0rsxjkm7nrdao._.js.map