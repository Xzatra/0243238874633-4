import ar from "./ar.json";

export type Lang = "en" | "ar";
const dict = ar as Record<string, string>;
const STORAGE_KEY = "go-lang";
const EVENT = "go-lang-change";
const ATTRS = ["placeholder", "aria-label", "alt", "title"] as const;

/** Team-only areas stay in English. */
const ENGLISH_ONLY = ["/admin", "/portal", "/submit", "/auth", "/reset-password", "/james"];
export function isTranslatablePath(pathname: string): boolean {
  return !ENGLISH_ONLY.some((p) => pathname === p || pathname.startsWith(`${p}/`) || pathname.startsWith(`${p}_`));
}

/** Arabic for an English string, keeping surrounding whitespace; null when unknown. */
export function translateText(value: string): string | null {
  const key = value.replace(/\s+/g, " ").trim();
  if (!key) return null;
  const hit = dict[key];
  if (!hit) return null;
  const lead = value.match(/^\s*/)?.[0] ?? "";
  const trail = value.match(/\s*$/)?.[0] ?? "";
  return lead + hit + trail;
}

export function readLang(): Lang {
  return localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
}
export function setLang(lang: Lang) {
  localStorage.setItem(STORAGE_KEY, lang);
  window.dispatchEvent(new CustomEvent(EVENT));
}
export function onLangChange(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

const originals = new WeakMap<Node, string>();
const attrOriginals = new WeakMap<Element, Record<string, string>>();
const touched = new Set<Node>();
const touchedEls = new Set<Element>();

function skip(el: Element | null) {
  return !el || !!el.closest("script,style,noscript,[data-no-translate]");
}
function doText(n: Text) {
  if (skip(n.parentElement)) return;
  const t = translateText(n.nodeValue ?? "");
  if (t && t !== n.nodeValue) {
    originals.set(n, n.nodeValue ?? "");
    touched.add(n);
    n.nodeValue = t;
  }
}
function doEl(el: Element) {
  if (skip(el)) return;
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (!v) continue;
    const t = translateText(v);
    if (t && t !== v) {
      const o = attrOriginals.get(el) ?? {};
      o[a] = v;
      attrOriginals.set(el, o);
      touchedEls.add(el);
      el.setAttribute(a, t);
    }
  }
}
function walk(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) return doText(root as Text);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  doEl(root as Element);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n: Node | null;
  while ((n = w.nextNode())) n.nodeType === Node.TEXT_NODE ? doText(n as Text) : doEl(n as Element);
}

/** Translate the page into Arabic and keep translating as content changes. Returns an undo function. */
export function startArabic(): () => void {
  const html = document.documentElement;
  html.lang = "ar";
  html.dir = "rtl";
  walk(document.body);
  const obs = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === "characterData") doText(m.target as Text);
      else if (m.type === "attributes") doEl(m.target as Element);
      else m.addedNodes.forEach(walk);
    }
  });
  obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
  return () => {
    obs.disconnect();
    html.lang = "en";
    html.dir = "ltr";
    touched.forEach((n) => {
      const o = originals.get(n);
      if (o !== undefined && n.isConnected && translateText(o) === n.nodeValue) n.nodeValue = o;
    });
    touchedEls.forEach((el) => {
      const o = attrOriginals.get(el);
      if (o) for (const [a, v] of Object.entries(o)) el.setAttribute(a, v);
    });
    touched.clear();
    touchedEls.clear();
  };
}
