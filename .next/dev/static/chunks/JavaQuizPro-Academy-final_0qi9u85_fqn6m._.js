(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useRouterBFCache", {
    enumerable: true,
    get: function() {
        return useRouterBFCache;
    }
});
const _react = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// When the flag is disabled, only track the currently active tree
const MAX_BF_CACHE_ENTRIES = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 1;
function useRouterBFCache(activeTree, activeRenderTree, activeStateKey) {
    // The currently active entry. The entries form a linked list, sorted in
    // order of most recently active. This allows us to reuse parts of the list
    // without cloning, unless there's a reordering or removal.
    // TODO: Once we start tracking back/forward history at each route level,
    // we should use the history order instead. In other words, when traversing
    // to an existing entry as a result of a popstate event, we should maintain
    // the existing order instead of moving it to the front of the list. I think
    // an initial implementation of this could be to pass an incrementing id
    // to history.pushState/replaceState, then use that here for ordering.
    const [prevActiveEntry, setPrevActiveEntry] = (0, _react.useState)(()=>{
        const initialEntry = {
            tree: activeTree,
            renderTree: activeRenderTree,
            stateKey: activeStateKey,
            next: null
        };
        return initialEntry;
    });
    if (prevActiveEntry.tree === activeTree) {
        // Fast path. The active tree hasn't changed, so we can reuse the
        // existing state.
        return prevActiveEntry;
    }
    // The route tree changed. Note that this doesn't mean that the tree changed
    // *at this level* — the change may be due to a child route. Either way, we
    // need to either add or update the router tree in the bfcache.
    //
    // The rest of the code looks more complicated than it actually is because we
    // can't mutate the state in place; we have to copy-on-write.
    // Create a new entry for the active cache key. This is the head of the new
    // linked list.
    const newActiveEntry = {
        tree: activeTree,
        renderTree: activeRenderTree,
        stateKey: activeStateKey,
        next: null
    };
    // We need to append the old list onto the new list. If the head of the new
    // list was already present in the cache, then we'll need to clone everything
    // that came before it. Then we can reuse the rest.
    let n = 1;
    let oldEntry = prevActiveEntry;
    let clonedEntry = newActiveEntry;
    while(oldEntry !== null && n < MAX_BF_CACHE_ENTRIES){
        if (oldEntry.stateKey === activeStateKey) {
            // Fast path. This entry in the old list that corresponds to the key that
            // is now active. We've already placed a clone of this entry at the front
            // of the new list. We can reuse the rest of the old list without cloning.
            // NOTE: We don't need to worry about eviction in this case because we
            // haven't increased the size of the cache, and we assume the max size
            // is constant across renders. If we were to change it to a dynamic limit,
            // then the implementation would need to account for that.
            clonedEntry.next = oldEntry.next;
            break;
        } else {
            // Clone the entry and append it to the list.
            n++;
            const entry = {
                tree: oldEntry.tree,
                renderTree: oldEntry.renderTree,
                stateKey: oldEntry.stateKey,
                next: null
            };
            clonedEntry.next = entry;
            clonedEntry = entry;
        }
        oldEntry = oldEntry.next;
    }
    setPrevActiveEntry(newActiveEntry);
    return newActiveEntry;
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// Browser variant of `./client-boundary-params`. In the browser the params and
// searchParams are created at render time rather than dynamically tracked.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createClientParams: null,
    createClientSearchParams: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createClientParams: function() {
        return _paramsbrowser.createRenderParamsFromClient;
    },
    createClientSearchParams: function() {
        return _searchparamsbrowser.createRenderSearchParamsFromClient;
    }
});
const _paramsbrowser = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)");
const _searchparamsbrowser = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/client-page.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientPageRoot", {
    enumerable: true,
    get: function() {
        return ClientPageRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientPageRoot({ Component, serverProvidedParams }) {
    let searchParams;
    let params;
    if (serverProvidedParams !== null) {
        searchParams = serverProvidedParams.searchParams;
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params as
        // props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
        // This is an intentional behavior change: when Cache Components is enabled,
        // client segments receive the "canonical" search params, not the
        // rewritten ones. Users should either call useSearchParams directly or pass
        // the rewritten ones in from a Server Component.
        // TODO: Log a deprecation error when this object is accessed
        searchParams = (0, _routeparams.urlSearchParamsToParsedUrlQuery)((0, _react.use)(_hooksclientcontextsharedruntime.SearchParamsContext));
    }
    const clientSearchParams = (0, _clientboundaryparams.createClientSearchParams)(searchParams);
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        params: clientParams,
        searchParams: clientSearchParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/client-segment.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientSegmentRoot", {
    enumerable: true,
    get: function() {
        return ClientSegmentRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientSegmentRoot({ Component, slots, serverProvidedParams }) {
    let params;
    if (serverProvidedParams !== null) {
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params
        // as props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
    }
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        ...slots,
        params: clientParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return _impl.InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return _impl.PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return _impl.RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return _impl.SlotMarker;
    }
});
const _impl = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return SlotMarker;
    }
});
const InstantValidationBoundaryContext = null;
const PlaceValidationBoundaryBelowThisLevel = null;
const RenderValidationBoundaryAtThisLevel = null;
const SlotMarker = null;
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/layout-router.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use client';
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    LoadingBoundaryProvider: null,
    default: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    LoadingBoundaryProvider: function() {
        return LoadingBoundaryProvider;
    },
    /**
 * OuterLayoutRouter handles the current segment as well as <Offscreen> rendering of other segments.
 * It can be rendered next to each other with a different `parallelRouterKey`, allowing for Parallel routes.
 */ default: function() {
        return OuterLayoutRouter;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _unresolvedthenable = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/unresolved-thenable.js [app-client] (ecmascript)");
const _errorboundary = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/error-boundary.js [app-client] (ecmascript)");
const _disablesmoothscroll = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)");
const _redirectboundary = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/redirect-boundary.js [app-client] (ecmascript)");
const _errorboundary1 = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/http-access-fallback/error-boundary.js [app-client] (ecmascript)");
const _boundary = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)");
const _createsegmentkey = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/router-reducer/create-segment-key.browser.js [app-client] (ecmascript)");
const _bfcachestatemanager = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)");
const _apppaths = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/router/utils/app-paths.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _rendertree = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/render-tree.js [app-client] (ecmascript)");
/**
 * Resolve the root scroll padding used by the viewport check.
 *
 * Computed lengths serialize as pixels, but percentages remain relative to
 * the scrollport. Preserve the existing behavior for values that still
 * contain unresolved CSS math.
 */ function getScrollPaddingTopInPixels(htmlElement, viewportHeight) {
    const scrollPaddingTop = getComputedStyle(htmlElement).scrollPaddingTop;
    const value = Number.parseFloat(scrollPaddingTop);
    if (!Number.isFinite(value) || value < 0) {
        return 0;
    }
    if (scrollPaddingTop.endsWith('px')) {
        return value;
    }
    if (scrollPaddingTop.endsWith('%')) {
        return value / 100 * viewportHeight;
    }
    return 0;
}
/**
 * Check where the top corner of the HTMLElement is relative to the usable
 * viewport.
 *
 * Scroll padding is resolved lazily so an empty Fragment does not trigger a
 * computed style read. The caller caches the value for the second check.
 */ function getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) {
    const rects = instance.getClientRects();
    if (rects.length === 0) {
        return 0;
    }
    let elementTop = Number.POSITIVE_INFINITY;
    for(let i = 0; i < rects.length; i++){
        const rect = rects[i];
        if (rect.top < elementTop) {
            elementTop = rect.top;
        }
    }
    return elementTop >= getScrollPaddingTop() && elementTop <= viewportHeight ? 1 : 2;
}
/**
 * Find the DOM node for a hash fragment.
 * If `top` the page has to scroll to the top of the page. This mirrors the browser's behavior.
 * If the hash fragment is an id, the page has to scroll to the element with that id.
 * If the hash fragment is a name, the page has to scroll to the first element with that name.
 */ function getHashFragmentDomNode(hashFragment) {
    // If the hash fragment is `top` the page has to scroll to the top of the page.
    if (hashFragment === 'top') {
        return document.body;
    }
    // If the hash fragment is an id, the page has to scroll to the element with that id.
    return document.getElementById(hashFragment) ?? // If the hash fragment is a name, the page has to scroll to the first element with that name.
    document.getElementsByName(hashFragment)[0] ?? null;
}
/**
 * Uses Fragment refs for scrolling.
 * Does not focus the first host descendant.
 */ function InnerScrollHandler(props) {
    const childrenRef = _react.default.useRef(null);
    (0, _react.useLayoutEffect)(()=>{
        const { scrollRef: scrollHandlerRef, renderTree } = props;
        const scrollRef = scrollHandlerRef.forceScroll ? scrollHandlerRef.scrollRef : renderTree.data.scrollRef;
        if (scrollRef === null || !scrollRef.current) return;
        let instance = null;
        const hashFragment = scrollHandlerRef.hashFragment;
        if (hashFragment) {
            instance = getHashFragmentDomNode(hashFragment);
            if (instance === null) {
                // A missing hash target is still a handled scroll intent. Do not
                // fall back to the route Fragment or leave the intent pending.
                scrollRef.current = false;
                scrollHandlerRef.onlyHashChange = false;
                scrollHandlerRef.hashFragment = null;
                return;
            }
        } else {
            instance = childrenRef.current;
        }
        // If there is no DOM node this layout-router level is skipped. It'll be handled higher-up in the tree.
        if (instance === null) {
            return;
        }
        let didHandleScroll = false;
        (0, _disablesmoothscroll.disableSmoothScrollDuringRouteTransition)(()=>{
            const htmlElement = document.documentElement;
            let viewportHeight = null;
            let initialTargetState = null;
            let scrollPaddingTop = null;
            const getScrollPaddingTop = ()=>{
                if (scrollPaddingTop === null) {
                    // Reuse the style and layout update from the geometry read.
                    scrollPaddingTop = getScrollPaddingTopInPixels(htmlElement, viewportHeight);
                }
                return scrollPaddingTop;
            };
            if (!hashFragment) {
                // Store the current viewport height because reading `clientHeight` causes a reflow,
                // and it won't change during this function.
                viewportHeight = htmlElement.clientHeight;
                initialTargetState = getScrollTargetState(instance, viewportHeight, getScrollPaddingTop);
                // An empty Fragment is not a scroll target. In particular, avoid
                // React's sibling fallback and leave the scroll signal available
                // for another changed segment.
                if (initialTargetState === 0) {
                    return;
                }
            }
            didHandleScroll = true;
            // Mark as scrolled so no other segment scrolls for this navigation.
            scrollRef.current = false;
            // This handler intentionally leaves focus untouched; resetting focus on
            // navigation is deferred.
            // In case of hash scroll, we only need to scroll the element into view
            if (hashFragment) {
                instance.scrollIntoView();
                return;
            }
            // If the element's top edge is already in the viewport, exit early.
            if (initialTargetState === 1) {
                return;
            }
            // Otherwise, try scrolling go the top of the document to be backward compatible with pages
            // scrollIntoView() called on `<html/>` element scrolls horizontally on chrome and firefox (that shouldn't happen)
            // We could use it to scroll horizontally following RTL but that also seems to be broken - it will always scroll left
            // scrollLeft = 0 also seems to ignore RTL and manually checking for RTL is too much hassle so we will scroll just vertically
            htmlElement.scrollTop = 0;
            // Scroll to domNode if domNode is not in viewport when scrolled to top of document
            if (getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) === 2) {
                // Scroll into view doesn't scroll horizontally by default when not needed
                instance.scrollIntoView();
            }
        }, {
            // We will force layout by querying domNode position
            dontForceLayout: true,
            onlyHashChange: scrollHandlerRef.onlyHashChange
        });
        if (!didHandleScroll) {
            return;
        }
        // Mutate after scrolling so that it can be read by `disableSmoothScrollDuringRouteTransition`
        scrollHandlerRef.onlyHashChange = false;
        scrollHandlerRef.hashFragment = null;
    }, // but be prepared for lots of manual testing.
    undefined);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Fragment, {
        ref: childrenRef,
        children: props.children
    });
}
function ScrollHandler({ children, renderTree }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerScrollHandler, {
        scrollRef: context.scrollRef,
        renderTree: renderTree,
        children: children
    });
}
/**
 * InnerLayoutRouter handles rendering the provided segment based on the cache.
 */ function InnerLayoutRouter({ tree, segmentPath, debugNameContext, renderTree, params, url, isActive }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    const parentNavPromises = (0, _react.useContext)(_hooksclientcontextsharedruntime.NavigationPromisesContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    // `rsc` represents the renderable node for this segment.
    // If this segment has a `prefetchRsc`, it's the statically prefetched data.
    // We should use that on initial render instead of `rsc`. Then we'll switch
    // to `rsc` when the dynamic response streams in.
    //
    // If no prefetch data is available, then we go straight to rendering `rsc`.
    const resolvedPrefetchRsc = renderTree.data.prefetchRsc !== null ? renderTree.data.prefetchRsc : renderTree.data.rsc;
    // We use `useDeferredValue` to handle switching between the prefetched and
    // final values. The second argument is returned on initial render, then it
    // re-renders with the first argument.
    const rsc = (0, _react.useDeferredValue)(renderTree.data.rsc, resolvedPrefetchRsc);
    // `rsc` is either a React node or a promise for a React node, except we
    // special case `null` to represent that this segment's data is missing. If
    // it's a promise, we need to unwrap it so we can determine whether or not the
    // data is missing.
    let resolvedRsc;
    if ((0, _rendertree.isDeferredRsc)(rsc)) {
        const unwrappedRsc = (0, _react.use)(rsc);
        if (unwrappedRsc === null) {
            // If the promise was resolved to `null`, it means the data for this
            // segment was not returned by the server. Suspend indefinitely. When this
            // happens, the router is responsible for triggering a new state update to
            // un-suspend this segment.
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = unwrappedRsc;
    } else {
        // This is not a deferred RSC promise. Don't need to unwrap it.
        if (rsc === null) {
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = rsc;
    }
    // In dev, we create a NavigationPromisesContext containing the instrumented promises that provide
    // `useSelectedLayoutSegment` and `useSelectedLayoutSegments`.
    // Promises are cached outside of render to survive suspense retries.
    let navigationPromises = null;
    if ("TURBOPACK compile-time truthy", 1) {
        const { createNestedLayoutNavigationPromises } = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/navigation-devtools.js [app-client] (ecmascript)");
        navigationPromises = createNestedLayoutNavigationPromises(tree, parentNavPromises);
    }
    let children = resolvedRsc;
    if (navigationPromises) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_hooksclientcontextsharedruntime.NavigationPromisesContext.Provider, {
            value: navigationPromises,
            children: resolvedRsc
        });
    }
    children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: tree,
            parentRenderTree: renderTree,
            parentSegmentPath: segmentPath,
            parentParams: params,
            // This is always set to null as we enter a child segment. It's
            // populated by LoadingBoundaryProvider the next time we reach a
            // loading boundary.
            parentLoadingData: null,
            debugNameContext: debugNameContext,
            // TODO-APP: overriding of url for parallel routes
            url: url,
            isActive: isActive
        },
        children: children
    });
    return children;
}
function LoadingBoundaryProvider({ loading, children }) {
    // Provides the data needed to render a loading.tsx boundary, via context.
    //
    // loading.tsx creates a Suspense boundary around each of a layout's child
    // slots. (Might be bit confusing to think about the data flow, but: if
    // loading.tsx and layout.tsx are in the same directory, they are assigned
    // to the same render tree.)
    //
    // This provider component does not render the Suspense boundary directly;
    // that's handled by LoadingBoundary.
    //
    // TODO: For simplicity, we should combine this provider with LoadingBoundary
    // and render the Suspense boundary directly. The only real benefit of doing
    // it separately is so that when there are multiple parallel routes, we only
    // send the boundary data once, rather than once per child. But that's a
    // negligible benefit and can be achieved via caching instead.
    const parentContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
    if (parentContext === null) {
        return children;
    }
    // All values except for parentLoadingData are the same as the parent context.
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: parentContext.parentTree,
            parentRenderTree: parentContext.parentRenderTree,
            parentSegmentPath: parentContext.parentSegmentPath,
            parentParams: parentContext.parentParams,
            parentLoadingData: loading,
            debugNameContext: parentContext.debugNameContext,
            url: parentContext.url,
            isActive: parentContext.isActive
        },
        children: children
    });
}
/**
 * Renders suspense boundary with the provided "loading" property as the fallback.
 * If no loading property is provided it renders the children without a suspense boundary.
 */ function LoadingBoundary({ name, loading, children }) {
    // TODO: For LoadingBoundary, and the other built-in boundary types, don't
    // wrap in an extra function component if no user-defined boundary is
    // provided. In other words, inline this conditional wrapping logic into
    // the parent component. More efficient and keeps unnecessary junk out of
    // the component stack.
    if (loading !== null) {
        const loadingRsc = loading[0];
        const loadingStyles = loading[1];
        const loadingScripts = loading[2];
        return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Suspense, {
            name: name,
            fallback: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_jsxruntime.Fragment, {
                children: [
                    loadingStyles,
                    loadingScripts,
                    loadingRsc
                ]
            }),
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
function OuterLayoutRouter({ parallelRouterKey, error, errorStyles, errorScripts, templateStyles, templateScripts, template, notFound, forbidden, unauthorized, segmentViewBoundaries }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.LayoutRouterContext);
    if (!context) {
        throw new Error('invariant expected layout router to be mounted');
    }
    const { parentTree, parentRenderTree, parentSegmentPath, parentParams, parentLoadingData, url, isActive, debugNameContext } = context;
    // Get the render tree for this segment by reading it from the parent segment's
    // child map.
    const parentTreeSegment = parentTree[0];
    const segmentPath = parentSegmentPath === null ? // the code. We should clean this up.
    [
        parallelRouterKey
    ] : parentSegmentPath.concat([
        parentTreeSegment,
        parallelRouterKey
    ]);
    // The "state" key of a segment is the one passed to React. In the browser it
    // represents the identity of the UI tree. Whenever the state key changes,
    // the tree is recreated and the state is reset. In the App Router model,
    // search params do not cause state to be lost, so two segments with the same
    // segment path but different search params should have the same state key.
    // On the server, the key describes the segment's structure instead, so it
    // stays the same when unknown params become known during HTML resume.
    //
    // Whether the data can be reused is tracked separately, by the segment
    // cache's vary paths.
    const activeTree = parentTree[1][parallelRouterKey];
    const activeRenderTree = parentRenderTree.slots?.get(parallelRouterKey);
    if (activeTree === undefined || activeRenderTree === undefined) {
        // Could not find a matching segment. The client tree is inconsistent with
        // the server tree. Suspend indefinitely; the router will have already
        // detected the inconsistency when handling the server response, and
        // triggered a refresh of the page to recover.
        (0, _react.use)(_unresolvedthenable.unresolvedThenable);
    }
    let maybeValidationBoundaryId = null;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const activeSegment = activeTree[0];
    const activeStateKey = (0, _createsegmentkey.createSegmentKey)(activeSegment);
    // At each level of the route tree, not only do we render the currently
    // active segment — we also render the last N segments that were active at
    // this level inside a hidden <Activity> boundary, to preserve their state
    // if or when the user navigates to them again.
    //
    // bfcacheEntry is a linked list of FlightRouterStates.
    let bfcacheEntry = (0, _bfcachestatemanager.useRouterBFCache)(activeTree, activeRenderTree, activeStateKey);
    let children = [];
    do {
        const tree = bfcacheEntry.tree;
        const renderTree = bfcacheEntry.renderTree;
        const stateKey = bfcacheEntry.stateKey;
        const segment = tree[0];
        /*
    - Error boundary
      - Only renders error boundary if error component is provided.
      - Rendered for each segment to ensure they have their own error state.
      - When gracefully degrade for bots, skip rendering error boundary.
    - Loading boundary
      - Only renders suspense boundary if loading components is provided.
      - Rendered for each segment to ensure they have their own loading state.
      - Passed to the router during rendering to ensure it can be immediately rendered when suspending on a Flight fetch.
  */ let segmentBoundaryTriggerNode = null;
        let segmentViewStateNode = null;
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentBoundaryTriggerNode, SegmentViewStateNode } = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            const pagePrefix = (0, _apppaths.normalizeAppPath)(url);
            segmentViewStateNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentViewStateNode, {
                page: pagePrefix
            }, pagePrefix);
            segmentBoundaryTriggerNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
                children: /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentBoundaryTriggerNode, {})
            });
        }
        let params = parentParams;
        if (Array.isArray(segment)) {
            // This segment contains a route param. Accumulate these as we traverse
            // down the router tree. The result represents the set of params that
            // the layout/page components are permitted to access below this point.
            const paramName = segment[0];
            const paramCacheKey = segment[1];
            const paramType = segment[2];
            const paramValue = (0, _routeparams.getParamValueFromCacheKey)(paramCacheKey, paramType);
            if (paramValue !== null) {
                params = {
                    ...parentParams,
                    [paramName]: paramValue
                };
            }
        }
        const debugName = getBoundaryDebugNameFromSegment(segment);
        // `debugNameContext` represents the nearest non-"virtual" parent segment.
        // `getBoundaryDebugNameFromSegment` returns undefined for virtual segments.
        // So if `debugName` is undefined, the context is passed through unchanged.
        const childDebugNameContext = debugName ?? debugNameContext;
        // In practical terms, clicking this name in the Suspense DevTools
        // should select the child slots of that layout.
        //
        // So the name we apply to the Activity boundary is actually based on
        // the nearest parent segments.
        //
        // We skip over "virtual" parents, i.e. ones inserted by Next.js that
        // don't correspond to application-defined code.
        const isVirtual = debugName === undefined;
        const debugNameToDisplay = isVirtual ? undefined : debugNameContext;
        let templateValue = /*#__PURE__*/ (0, _jsxruntime.jsxs)(ScrollHandler, {
            renderTree: renderTree,
            children: [
                /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary.ErrorBoundary, {
                    errorComponent: error,
                    errorStyles: errorStyles,
                    errorScripts: errorScripts,
                    children: /*#__PURE__*/ (0, _jsxruntime.jsx)(LoadingBoundary, {
                        name: debugNameToDisplay,
                        // TODO: The loading module data for a segment is stored on the
                        // parent, then applied to each of that parent segment's
                        // parallel route slots. In the simple case where there's only
                        // one parallel route (the `children` slot), this is no
                        // different from if the loading module data were stored on the
                        // child directly. But I'm not sure this actually makes sense
                        // when there are multiple parallel routes. It's not a huge
                        // issue because you always have the option to define a narrower
                        // loading boundary for a particular slot. But this sort of
                        // smells like an implementation accident to me.
                        loading: parentLoadingData,
                        children: /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary1.HTTPAccessFallbackBoundary, {
                            notFound: notFound,
                            forbidden: forbidden,
                            unauthorized: unauthorized,
                            children: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_redirectboundary.RedirectBoundary, {
                                children: [
                                    /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerLayoutRouter, {
                                        url: url,
                                        tree: tree,
                                        params: params,
                                        renderTree: renderTree,
                                        segmentPath: segmentPath,
                                        debugNameContext: childDebugNameContext,
                                        isActive: isActive && stateKey === activeStateKey
                                    }),
                                    segmentBoundaryTriggerNode
                                ]
                            })
                        })
                    })
                }),
                segmentViewStateNode
            ]
        });
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        let child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(_approutercontextsharedruntime.TemplateContext.Provider, {
            value: templateValue,
            children: [
                templateStyles,
                templateScripts,
                template
            ]
        }, stateKey);
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentStateProvider } = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(SegmentStateProvider, {
                children: [
                    child,
                    segmentViewBoundaries
                ]
            }, stateKey);
        }
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        children.push(child);
        bfcacheEntry = bfcacheEntry.next;
    }while (bfcacheEntry !== null)
    return children;
}
function getBoundaryDebugNameFromSegment(segment) {
    if (segment === '/') {
        // Reached the root
        return '/';
    }
    if (typeof segment === 'string') {
        if (isVirtualLayout(segment)) {
            return undefined;
        } else {
            return segment + '/';
        }
    }
    const paramCacheKey = segment[1];
    return paramCacheKey + '/';
}
function isVirtualLayout(segment) {
    return(// (like __PAGE__ and __DEFAULT__) to avoid collisions with
    // user-defined route groups.
    segment === '(__SLOT__)');
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/components/render-from-template-context.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return RenderFromTemplateContext;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
function RenderFromTemplateContext() {
    const children = (0, _react.useContext)(_approutercontextsharedruntime.TemplateContext);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedParams = new WeakMap();
function makeDynamicallyTrackedParamsWithDevWarnings(underlyingParams) {
    const cachedParams = CachedParams.get(underlyingParams);
    if (cachedParams) {
        return cachedParams;
    }
    const promise = Promise.resolve(underlyingParams);
    const proxiedProperties = new Set();
    Object.keys(underlyingParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (proxiedProperties.has(prop)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('params', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return _reflect.ReflectAdapter.set(target, prop, value, receiver);
        },
        ownKeys (target) {
            warnForEnumeration();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingParams;
    CachedParams.set(underlyingParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A param property was accessed directly with ${expression}. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForEnumeration() {
    console.error(`params are being enumerated. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderParamsFromClient(clientParams) {
    return makeDynamicallyTrackedParamsWithDevWarnings(clientParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const createRenderParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)").createRenderParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedSearchParams = new WeakMap();
function makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams) {
    const cachedSearchParams = CachedSearchParams.get(underlyingSearchParams);
    if (cachedSearchParams) {
        return cachedSearchParams;
    }
    const proxiedProperties = new Set();
    const promise = Promise.resolve(underlyingSearchParams);
    Object.keys(underlyingSearchParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return Reflect.set(target, prop, value, receiver);
        },
        has (target, prop) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeHasCheckingStringProperty)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return Reflect.has(target, prop);
        },
        ownKeys (target) {
            warnForSyncSpread();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingSearchParams;
    CachedSearchParams.set(underlyingSearchParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A searchParam property was accessed directly with ${expression}. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForSyncSpread() {
    console.error(`The keys of \`searchParams\` were accessed directly. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderSearchParamsFromClient(underlyingSearchParams) {
    return makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const createRenderSearchParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)").createRenderSearchParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/lib/metadata/generate/icon-mark.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IconMark", {
    enumerable: true,
    get: function() {
        return IconMark;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const IconMark = ()=>{
    if (typeof window !== 'undefined') {
        return null;
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)("meta", {
        name: "\xabnxt-icon\xbb"
    });
};
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReflectAdapter", {
    enumerable: true,
    get: function() {
        return ReflectAdapter;
    }
});
class ReflectAdapter {
    static get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);
        if (typeof value === 'function') {
            return value.bind(target);
        }
        return value;
    }
    static set(target, prop, value, receiver) {
        return Reflect.set(target, prop, value, receiver);
    }
    static has(target, prop) {
        return Reflect.has(target, prop);
    }
    static deleteProperty(target, prop) {
        return Reflect.deleteProperty(target, prop);
    }
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * Run function with `scroll-behavior: auto` applied to `<html/>`.
 * This css change will be reverted after the function finishes.
 */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "disableSmoothScrollDuringRouteTransition", {
    enumerable: true,
    get: function() {
        return disableSmoothScrollDuringRouteTransition;
    }
});
function disableSmoothScrollDuringRouteTransition(fn, options = {}) {
    // if only the hash is changed, we don't need to disable smooth scrolling
    // we only care to prevent smooth scrolling when navigating to a new page to avoid jarring UX
    if (options.onlyHashChange) {
        fn();
        return;
    }
    const htmlElement = document.documentElement;
    const hasDataAttribute = htmlElement.dataset.scrollBehavior === 'smooth';
    if (!hasDataAttribute) {
        // Warn if smooth scrolling is detected but no data attribute is present
        if (("TURBOPACK compile-time value", "development") === 'development' && getComputedStyle(htmlElement).scrollBehavior === 'smooth') {
            const { warnOnce } = __turbopack_context__.r("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
            warnOnce('Detected `scroll-behavior: smooth` on the `<html>` element. To disable smooth scrolling during route transitions, ' + 'add `data-scroll-behavior="smooth"` to your <html> element. ' + 'Learn more: https://nextjs.org/docs/messages/missing-data-scroll-behavior');
        }
        // No smooth scrolling configured, run directly without style manipulation
        fn();
        return;
    }
    // Proceed with temporarily disabling smooth scrolling
    const existing = htmlElement.style.scrollBehavior;
    htmlElement.style.scrollBehavior = 'auto';
    if (!options.dontForceLayout) {
        // In Chrome-based browsers we need to force reflow before calling `scrollTo`.
        // Otherwise it will not pickup the change in scrollBehavior
        // More info here: https://github.com/vercel/next.js/issues/40719#issuecomment-1336248042
        htmlElement.getClientRects();
    }
    fn();
    htmlElement.style.scrollBehavior = existing;
}
}),
"[project]/JavaQuizPro-Academy-final/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This regex will have fast negatives meaning valid identifiers may not pass
// this test. However this is only used during static generation to provide hints
// about why a page bailed out of some or all prerendering and we can use bracket notation
// for example while `ಠ_ಠ` is a valid identifier it's ok to print `searchParams['ಠ_ಠ']`
// even if this would have been fine too `searchParams.ಠ_ಠ`
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    describeHasCheckingStringProperty: null,
    describeStringPropertyAccess: null,
    wellKnownProperties: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    describeHasCheckingStringProperty: function() {
        return describeHasCheckingStringProperty;
    },
    describeStringPropertyAccess: function() {
        return describeStringPropertyAccess;
    },
    wellKnownProperties: function() {
        return wellKnownProperties;
    }
});
const isDefinitelyAValidIdentifier = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function describeStringPropertyAccess(target, prop) {
    if (isDefinitelyAValidIdentifier.test(prop)) {
        return `\`${target}.${prop}\``;
    }
    return `\`${target}[${JSON.stringify(prop)}]\``;
}
function describeHasCheckingStringProperty(target, prop) {
    const stringifiedProp = JSON.stringify(prop);
    return `\`Reflect.has(${target}, ${stringifiedProp})\`, \`${stringifiedProp} in ${target}\`, or similar`;
}
const wellKnownProperties = new Set([
    'hasOwnProperty',
    'isPrototypeOf',
    'propertyIsEnumerable',
    'toString',
    'valueOf',
    'toLocaleString',
    // Promise prototype
    'then',
    'catch',
    'finally',
    // React Promise extension
    'status',
    // 'value',
    // 'error',
    // React introspection
    'displayName',
    '_debugInfo',
    // Common tested properties
    'toJSON',
    '$$typeof',
    '__esModule',
    // Tested by flight when checking for iterables
    '@@iterator'
]);
}),
"[project]/JavaQuizPro-Academy-final/src/components/LanguageProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$translations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/src/components/translations.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const STORAGE_KEY = "academy-language";
function LanguageProvider({ children }) {
    _s();
    const [language, setLanguage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("en");
    const [storageReady, setStorageReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Read the saved preference only after hydration to avoid server/client mismatch.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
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
        }
    }["LanguageProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            document.documentElement.lang = language;
            if (!storageReady) return;
            try {
                window.localStorage.setItem(STORAGE_KEY, language);
            } catch  {
            // Language switching still works for the current session.
            }
        }
    }["LanguageProvider.useEffect"], [
        language,
        storageReady
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LanguageProvider.useMemo[value]": ()=>({
                language,
                setLanguage,
                t: ({
                    "LanguageProvider.useMemo[value]": (text)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$translations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["translateText"])(text, language)
                })["LanguageProvider.useMemo[value]"]
            })
    }["LanguageProvider.useMemo[value]"], [
        language
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/JavaQuizPro-Academy-final/src/components/LanguageProvider.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
_s(LanguageProvider, "PCbAfmBBa/z96ZimS9SFse8HnHk=");
_c = LanguageProvider;
function useLanguage() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used inside LanguageProvider");
    }
    return context;
}
_s1(useLanguage, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "LanguageProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/JavaQuizPro-Academy-final/src/components/LanguageSwitcher.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LanguageSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/JavaQuizPro-Academy-final/src/components/LanguageProvider.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function LanguageSwitcher() {
    _s();
    const { language, setLanguage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "group",
        "aria-label": "Select website language",
        className: "fixed right-4 top-4 z-50 flex items-center gap-1 rounded-full border border-[#E8E2D9] bg-white/95 p-1 shadow-sm backdrop-blur",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
_s(LanguageSwitcher, "UZUYajh7f/ecAaqs8+JAYjvISYI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$JavaQuizPro$2d$Academy$2d$final$2f$src$2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = LanguageSwitcher;
var _c;
__turbopack_context__.k.register(_c, "LanguageSwitcher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/JavaQuizPro-Academy-final/src/components/translations.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=JavaQuizPro-Academy-final_0qi9u85_fqn6m._.js.map