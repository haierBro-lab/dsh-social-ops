window.__ModuleLoader__.load({id:"dsh-social-ops",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.jsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react2 = __toESM(require("react"), 1);

// ../sites/social-ops-brief/public/ui.js
var numberOrNull = (value) => value === "" || value === null || value === void 0 ? null : Number(value);
var formatUsd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format;
var dateFormat = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Shanghai" });

// ../sites/social-ops-brief/public/pricing.js
function lineTotal(row) {
  if (!row.quantity || !row.months || row.unitPrice === null || row.unitPrice === "") return null;
  return Math.round(Number(row.unitPrice) * 100) * Number(row.quantity) * Number(row.months) / 100;
}
function quoteTotals(rows) {
  let cents = 0;
  let pending = 0;
  for (const row of rows) {
    const amount = lineTotal(row);
    if (amount === null) pending++;
    else cents += Math.round(amount * 100);
  }
  return { total: cents / 100, pending };
}

// src/brief-fields.js
var defaultBrief = (templates) => templates.find((item) => item.slot === "brief");
var maxBriefFieldLength = 1e4;
function reviewFields(project, template) {
  const latest = project.confirmations[0];
  const saved = new Map((latest?.templateId === template.id ? latest.fields : []).map((field) => [field.id, field]));
  const analysis = new Map((project.analysis?.templateId === template.id ? project.analysis.briefFields ?? [] : []).map((field) => [field.id, field]));
  const titles = new Map(project.materials.map((material) => [material.id, material.title]));
  return template.fields.map(({ id }) => {
    const prior = saved.get(id);
    const field = prior?.value ? prior : analysis.get(id);
    const value = field?.value?.trim().slice(0, maxBriefFieldLength) ?? "";
    const evidence = (field?.evidence ?? []).filter((ref) => titles.has(ref?.sourceId) && ref.excerpt?.trim()).slice(0, 2).map((ref) => ({ sourceId: ref.sourceId, title: titles.get(ref.sourceId), excerpt: ref.excerpt.trim().slice(0, 1e3) }));
    return { id, value, evidence, evidenceValue: evidence.length ? field.evidenceValue ?? value : void 0 };
  });
}

// src/quote-plan.js
var platforms = { xhs: "\u5C0F\u7EA2\u4E66", douyin: "\u6296\u97F3", wechat: "\u5FAE\u4FE1\u516C\u4F17\u53F7", bilibili: "B\u7AD9", facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", x: "X", youtube: "YouTube" };
var mainlandPlatforms = /* @__PURE__ */ new Set(["xhs", "douyin", "wechat", "bilibili"]);
var quoteLibrarySlot = (platform) => mainlandPlatforms.has(platform) ? "domestic" : "overseas";
var contentTypes = {
  image: { label: "\u56FE\u6587\u7B14\u8BB0", unit: "\u7BC7" },
  edit: { label: "2D \u6DF7\u526A", unit: "\u6761" },
  koc: { label: "\u8FBE\u4EBA\u7D20\u6750\uFF08KOC\uFF09", unit: "\u6761" },
  live: { label: "\u771F\u4EBA\u6F14\u7ECE", unit: "\u6761" },
  article: { label: "\u516C\u4F17\u53F7\u6587\u7AE0\u64B0\u5199", unit: "\u7BC7" },
  articleLayout: { label: "\u516C\u4F17\u53F7\u6587\u7AE0\u6392\u7248", unit: "\u7BC7" },
  longVideo: { label: "\u957F\u89C6\u9891", unit: "\u6761" },
  shortVideo: { label: "\u77ED\u89C6\u9891", unit: "\u6761" }
};
function platformOf(value) {
  const name = String(value ?? "");
  if (Object.hasOwn(platforms, name)) return name;
  return [
    [/小红书|rednote|xiao\s*hong\s*shu/i, "xhs"],
    [/抖音|douyin/i, "douyin"],
    [/微信|we\s*chat/i, "wechat"],
    [/B站|bilibili/i, "bilibili"],
    [/Facebook|\bFB\b/i, "facebook"],
    [/Instagram|\bIG\b/i, "instagram"],
    [/Tik\s*Tok/i, "tiktok"],
    [/Twitter|\bX\b/i, "x"],
    [/YouTube/i, "youtube"]
  ].find(([pattern]) => pattern.test(name))?.[1] ?? "";
}
function newPlatformScope(platform = "", suggested = {}) {
  const count = (value) => /^[1-9]\d{0,3}$/.test(String(value ?? "")) ? Number(value) : null;
  return {
    platform,
    language: ["zh", "en"].includes(suggested.language) ? suggested.language : "",
    currency: ["USD", "CNY"].includes(suggested.currency) ? suggested.currency : "",
    accounts: count(suggested.accounts),
    months: count(suggested.months),
    accountSetup: ["new", "existing"].includes(suggested.accountSetup) ? suggested.accountSetup : "unknown",
    certification: suggested.certification === "yes",
    boost: suggested.boost === "yes",
    quantities: Object.fromEntries((suggested.quantities ?? []).filter((item) => Object.hasOwn(contentTypes, item.type) && count(item.count)).map((item) => [item.type, count(item.count)]))
  };
}
function availablePackages(items, scope) {
  if (!scope.language || !scope.currency) return [];
  return items.filter((item) => item.slot === quoteLibrarySlot(scope.platform)).flatMap((item) => item.packages.filter((pack) => pack.platform === scope.platform && pack.language === scope.language && pack.currency === scope.currency).map((pack) => ({
    ...pack,
    key: JSON.stringify([item.slot, pack.sheet, pack.name, pack.id]),
    templateId: item.id,
    templateName: item.name,
    createdAt: item.createdAt
  })));
}
function packageQuantities(pack) {
  const quantities = {};
  for (const row of pack.rows) {
    if (Object.hasOwn(contentTypes, row.code) && row.defaultQuantity !== null) quantities[row.code] = row.defaultQuantity;
  }
  return quantities;
}
function recommendPackage(options, scope) {
  const wanted = Object.entries(scope.quantities).filter(([, count]) => count !== null);
  const exact = options.filter((pack) => {
    const content = packageQuantities(pack);
    return wanted.length === Object.keys(content).length && wanted.every(([key, count]) => content[key] === count);
  });
  return exact.length === 1 ? exact[0].key : "";
}
function currencyValue(value, currency) {
  return new Intl.NumberFormat("zh-CN", { style: "currency", currency, currencyDisplay: "narrowSymbol" }).format(value);
}

// src/library-panel.jsx
var import_react = __toESM(require("react"), 1);
var slots = [
  ["brief", "Brief \u6A21\u677F"],
  ["domestic", "\u4E2D\u56FD\u5E73\u53F0\u62A5\u4EF7\u4EF7\u5361"],
  ["overseas", "\u6D77\u5916\u5E73\u53F0\u62A5\u4EF7\u4EF7\u5361"]
];
function WorksheetNames({ tabs }) {
  return /* @__PURE__ */ import_react.default.createElement("ul", { className: "so-template-tabs" }, tabs.map((tab) => /* @__PURE__ */ import_react.default.createElement("li", { key: tab.name }, tab.name)));
}
function LibrarySlot({ slot, label, item, ready, wikiAuthorization, onPreview, onBind, onRemove }) {
  const [url, setUrl] = (0, import_react.useState)("");
  const [preview, setPreview] = (0, import_react.useState)(null);
  const [confirmRemove, setConfirmRemove] = (0, import_react.useState)(false);
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "so-card so-template-slot" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "so-section-title" }, /* @__PURE__ */ import_react.default.createElement("h2", null, label), /* @__PURE__ */ import_react.default.createElement("span", { className: "so-template-state", "data-bound": Boolean(item) }, item ? "\u5DF2\u6DFB\u52A0" : "\u5F85\u6DFB\u52A0")), item ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("a", { className: "so-template-link", href: item.url, target: "_blank", rel: "noreferrer" }, item.name), /* @__PURE__ */ import_react.default.createElement("details", null, /* @__PURE__ */ import_react.default.createElement("summary", null, item.tabs.length, " \u5F20\u5DE5\u4F5C\u8868"), /* @__PURE__ */ import_react.default.createElement(WorksheetNames, { tabs: item.tabs })), confirmRemove ? /* @__PURE__ */ import_react.default.createElement("div", { className: "so-actions so-template-remove" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5220\u9664\u8D44\u6599\u5E93\u4E2D\u7684\u94FE\u63A5\uFF1F"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", onClick: async () => {
    if (await onRemove(slot)) setConfirmRemove(false);
  } }, "\u786E\u8BA4\u5220\u9664"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", onClick: () => setConfirmRemove(false) }, "\u53D6\u6D88")) : /* @__PURE__ */ import_react.default.createElement("div", { className: "so-actions so-template-remove" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "so-text-button", onClick: () => setConfirmRemove(true) }, "\u79FB\u9664\u94FE\u63A5"))) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("form", { className: "so-template-form", onSubmit: async (event) => {
    event.preventDefault();
    if (!ready) return;
    setPreview(null);
    setPreview(await onPreview(slot, url));
  } }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "url",
      required: true,
      "aria-label": `${label}\u94FE\u63A5`,
      value: url,
      placeholder: "\u7C98\u8D34\u98DE\u4E66\u8868\u683C\u6216\u77E5\u8BC6\u5E93\u94FE\u63A5",
      maxLength: 2048,
      onChange: (event) => {
        setUrl(event.target.value);
        setPreview(null);
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement("button", { type: "submit", disabled: !ready || !url.trim() }, "\u8BFB\u53D6\u8868\u683C")), preview && /* @__PURE__ */ import_react.default.createElement("div", { className: "so-template-preview" }, /* @__PURE__ */ import_react.default.createElement("a", { href: preview.url, target: "_blank", rel: "noreferrer" }, /* @__PURE__ */ import_react.default.createElement("strong", null, preview.name)), /* @__PURE__ */ import_react.default.createElement(WorksheetNames, { tabs: preview.tabs }), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "so-primary", onClick: async () => {
    if (await onBind(slot, preview.id)) {
      setPreview(null);
      setUrl("");
    }
  } }, "\u786E\u8BA4\u6DFB\u52A0"))), wikiAuthorization);
}
function LibraryPanel({ items, ready, authorization, wikiSlot, wikiAuthorization, onPreview, onBind, onRemove }) {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("section", { className: "so-card so-library-intro" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h2", null, "\u98DE\u4E66\u6A21\u677F"), /* @__PURE__ */ import_react.default.createElement("p", { className: "so-muted" }, "\u6DFB\u52A0\u56E2\u961F\u7684 Brief \u6A21\u677F\u548C\u62A5\u4EF7\u4EF7\u5361\u3002\u56E2\u961F\u66F4\u65B0\u539F\u8868\u540E\uFF0C\u4E0B\u6B21\u62C6\u89E3\u6216\u751F\u6210\u62A5\u4EF7\u65F6\u4F1A\u8BFB\u53D6\u6700\u65B0\u5185\u5BB9\u3002")), authorization), slots.map(([slot, label]) => /* @__PURE__ */ import_react.default.createElement(
    LibrarySlot,
    {
      key: slot,
      slot,
      label,
      item: items.find((item) => item.slot === slot),
      ready,
      wikiAuthorization: wikiSlot === slot ? wikiAuthorization : null,
      onPreview,
      onBind,
      onRemove
    }
  )));
}

// src/feishu-quote.js
function trustedFeishuUrl(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    const approvedHost = ["feishu.cn", "larksuite.com", "larkoffice.com"].some((host) => url.hostname === host || url.hostname.endsWith("." + host));
    if (approvedHost && url.protocol === "https:" && !url.username && !url.password && !url.port) return value;
  } catch {
  }
  return null;
}
function quoteFeishuResult(quote) {
  const result = quote?.feishu;
  if (result?.format !== "template" || result.revision !== quote.revision) return null;
  const url = trustedFeishuUrl(result.url);
  if (result.completed === true && url) return { state: "complete", url, profile: result.profile };
  if (result.completed === false && result.ticket) return { state: "pending", profile: result.profile };
  return null;
}

// src/style.css
var style_default = '.so-workspace {\n  --so-ink: var(--dsw-alias-label-primary, light-dark(#202124, #f1f1f3));\n  --so-muted: var(--dsw-alias-label-secondary, light-dark(#62646d, #aeaeb7));\n  --so-empty: var(--dsw-alias-label-tertiary, light-dark(#858891, #a2a4ad));\n  --so-border: var(--dsw-alias-border-l2, light-dark(#e3e3e8, #393a40));\n  --so-line: var(--dsw-alias-border-l4, light-dark(#d4d5db, #53555d));\n  --so-page: var(--dsw-alias-bg-base, light-dark(#f5f5f7, #1b1c20));\n  --so-card: var(--dsw-alias-bg-layer-2, light-dark(#fff, #25262b));\n  --so-hover: var(--dsw-alias-interactive-bg-hover, light-dark(#ededf1, #33343b));\n  --so-primary: var(--dsw-alias-button-primary-fill, light-dark(#202124, #ececf1));\n  --so-primary-hover: var(--dsw-alias-button-primary-hover, light-dark(#35363a, #d7d7de));\n  --so-on-primary: var(--dsw-alias-label-primary-inverted, light-dark(#fff, #222));\n  --so-link: var(--dsw-alias-link, light-dark(#365b9a, #a2bdff));\n  --so-shadow: var(--dsw-elevation-soft, 0 2px 12px rgb(0 0 0 / .06));\n  --so-r-sm: var(--dsw-radius-sm, 8px);\n  --so-r-md: var(--dsw-radius-md, 12px);\n  --so-r-lg: var(--dsw-radius-lg, 16px);\n  --so-r-xl: var(--dsw-radius-xl, 20px);\n  --so-gutter: clamp(14px, 3.2cqw, 42px);\n  color-scheme: light;\n  container: so / inline-size;\n  color: var(--so-ink);\n  background:\n    radial-gradient(ellipse 620px 290px at 8% 0%, light-dark(#eaedfa, #20232d), transparent),\n    color-mix(in srgb, var(--so-page) 97%, var(--so-ink));\n  height: 100%;\n  min-height: 0;\n  overflow: auto;\n  scroll-behavior: smooth;\n  scroll-padding-top: 72px;\n  font: 14px/1.55 var(--dsw-font-family, system-ui, sans-serif);\n}\nbody[data-ds-dark-theme] .so-workspace { color-scheme: dark; }\n.so-workspace *, .so-workspace *::before { box-sizing: border-box; }\n.so-wrap, .so-topbar-inner { max-width: 1340px; margin-inline: auto; padding-inline: var(--so-gutter); }\n.so-wrap { padding-block: 22px 44px; }\n.so-workspace h1, .so-workspace h2, .so-workspace h3, .so-workspace p { margin: 0; }\n.so-workspace h1 { min-width: 0; overflow-wrap: anywhere; font-size: clamp(25px, 4cqw, 34px); font-weight: 520; line-height: 1.2; }\n.so-workspace h2 { font-size: 17px; font-weight: 620; }\n.so-workspace h3 { font-size: 14px; font-weight: 600; margin: 18px 0 8px; }\n.so-workspace label { min-width: 0; }\n.so-workspace :is(button, input, textarea, select, .so-button) {\n  color: inherit;\n  background: var(--so-card);\n  border: 1px solid var(--so-border);\n  border-radius: var(--so-r-md);\n  font: inherit;\n  font-size: 13px;\n  min-height: 36px;\n  padding: 7px 12px;\n  transition: background-color .16s, border-color .16s, box-shadow .16s;\n}\n.so-workspace :is(button, .so-button) { cursor: pointer; white-space: nowrap; }\n.so-workspace :is(button:not(:disabled):where(:not([aria-disabled="true"])), .so-button):hover { background-color: var(--so-hover); border-color: var(--so-line); }\n.so-workspace :is(button, select, input):is(:disabled, [aria-disabled="true"]) { opacity: .55; cursor: default; }\n.so-workspace button:focus-visible, .so-workspace input:focus-visible, .so-workspace textarea:focus-visible,\n.so-workspace select:focus-visible, .so-workspace a:focus-visible, .so-table-overflow:focus-visible {\n  outline: 2px solid var(--so-link); outline-offset: 2px;\n}\n.so-workspace textarea { display: block; width: 100%; resize: vertical; min-height: 46px; }\n.so-workspace :is(input:not([type="checkbox"]), select, textarea) { min-width: 0; background: var(--so-page); }\n.so-workspace :is(input, textarea)::placeholder { color: var(--so-muted); }\n.so-workspace input[type="checkbox"] { min-height: unset; accent-color: var(--so-primary); }\n.so-workspace :is(option, optgroup) { background: var(--so-card); color: var(--so-ink); }\n.so-workspace .so-primary { border-color: transparent; background: var(--so-primary); color: var(--so-on-primary); font-weight: 600; }\n.so-workspace .so-primary:not(:disabled):where(:not([aria-disabled="true"])):hover { background: var(--so-primary-hover); border-color: transparent; }\n.so-workspace a { color: var(--so-link); text-underline-offset: 2px; }\n.so-header, .so-section-title { display: flex; align-items: center; justify-content: space-between; gap: 14px; }\n.so-header { padding-bottom: 18px; flex-wrap: wrap; }\n.so-topbar {\n  position: sticky; top: 0; z-index: 10;\n  background: color-mix(in srgb, var(--so-page) 84%, transparent);\n  backdrop-filter: blur(20px) saturate(160%);\n  border-bottom: 1px solid var(--so-border);\n}\n.so-topbar-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; min-height: 64px; gap: 8px 16px; padding-block: 10px; }\n.so-topbar-inner { padding-inline-start: max(var(--so-gutter), var(--dsh-frame-leading-clearance, 0px)); }\n.so-project-select, .so-actions, .so-checks { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.so-project-select { margin-inline-start: auto; min-width: 0; flex-wrap: nowrap; }\n.so-project-select select { width: 230px; max-width: min(36cqw, 230px); }\n.so-workspace .so-project-select select { background: var(--so-card); }\n.so-fieldset { min-inline-size: 0; margin: 0; padding: 0; border: 0; }\n.so-tabs, .so-view-switch { display: inline-flex; max-width: 100%; gap: 3px; padding: 4px; border-radius: var(--so-r-lg); }\n.so-tabs { background: color-mix(in srgb, var(--so-card) 84%, transparent); box-shadow: var(--so-shadow); }\n.so-view-switch { background: var(--so-hover); }\n.so-workspace :is(.so-tabs, .so-view-switch) button { min-height: 31px; border: 0; padding: 5px 12px; background: transparent; color: var(--so-muted); }\n.so-workspace :is(.so-tabs, .so-view-switch) button[aria-pressed="false"]:not(:disabled):hover { background: var(--so-page); color: var(--so-ink); }\n.so-workspace .so-tabs button[aria-pressed="true"] { background: var(--so-primary); color: var(--so-on-primary); }\n.so-workspace .so-tabs button[aria-pressed="true"]:disabled { opacity: 1; }\n.so-workspace .so-view-switch button[aria-pressed="true"] { background: var(--so-card); color: var(--so-ink); box-shadow: var(--so-shadow); }\n.so-version { display: flex; align-items: center; gap: 8px; color: var(--so-muted); font-size: 13px; }\n.so-workspace .so-version select { background: var(--so-card); color: var(--so-ink); }\n.so-card { min-width: 0; background: var(--so-card); border: 1px solid var(--so-border); border-radius: var(--so-r-xl);\n  box-shadow: var(--so-shadow); padding: clamp(15px, 2.2cqw, 24px); margin-bottom: 16px; }\n.so-section:focus { outline: none; }\n.so-section:focus-visible { outline: 2px solid var(--so-link); outline-offset: 3px; }\n.so-section-title { flex-wrap: wrap; margin-bottom: 14px; }\n.so-section-title .so-actions { margin-top: 0; }\n.so-sticky-actions { position: sticky; top: 65px; z-index: 3; padding-block: 8px; margin-block: -8px 12px; background: var(--so-card); }\n.so-sticky-actions .so-section-title { margin-bottom: 0; }\n.so-page-enter { animation: so-enter .26s cubic-bezier(.2, .8, .2, 1) backwards; }\n@keyframes so-enter { from { opacity: 0; translate: 0 5px; } }\n.so-operation {\n  display: flex; align-items: center; gap: 10px; position: absolute; inset-inline-start: 50%; top: calc(100% + 10px);\n  transform: translateX(-50%); width: max-content; max-width: min(600px, calc(100% - 28px)); padding: 10px 16px;\n  border: 1px solid var(--so-border); border-radius: var(--so-r-md); background: var(--so-card); box-shadow: var(--so-shadow);\n  color: var(--so-ink); font-size: 16px; line-height: 1.45; font-weight: 550;\n}\n.so-operation[data-state="running"] { pointer-events: none; }\n.so-operation[data-state="error"] { color: light-dark(#8f271e, #ffb4a9); }\n.so-operation-message { display: flex; align-items: center; gap: 10px; min-width: 0; overflow-wrap: anywhere; }\n.so-operation-spinner { width: 16px; height: 16px; border: 2px solid var(--so-line); border-top-color: var(--so-link);\n  border-radius: 50%; animation: so-spin .75s linear infinite; flex: none; }\n.so-workspace .so-operation button { flex: none; min-height: 26px; min-width: 26px; padding: 0; color: var(--so-muted);\n  border: 0; background: transparent; font-size: 18px; line-height: 1; border-radius: var(--so-r-sm); }\n.so-workspace .so-operation button:hover { background: var(--so-hover); }\n@keyframes so-spin { to { rotate: 360deg; } }\n.so-create { display: flex; align-items: flex-end; flex-wrap: wrap; gap: 9px; }\n.so-create label { display: grid; flex: 1 1 260px; gap: 5px; }\n.so-inputs { display: grid; gap: 10px; }\n.so-inputs > label, .so-scope label { display: grid; gap: 4px; }\n.so-inputs .so-actions { margin-top: 0; }\n.so-sources { display: grid; gap: 5px; margin-top: 14px; }\n.so-material-row {\n  display: flex; align-items: flex-start; gap: 8px; justify-content: space-between;\n  padding: 3px 6px 3px 10px; border-radius: var(--so-r-sm); background: var(--so-page);\n}\n.so-material-row > details { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n.so-workspace .so-remove-material { min-height: 28px; min-width: 28px; padding: 0 5px; line-height: 1; font-size: 17px;\n  color: var(--so-muted); background: transparent; border: 0; }\n.so-workspace .so-remove-material:hover { color: var(--so-ink); }\n.so-workspace details { padding: 4px 0; }\n.so-workspace summary { cursor: pointer; }\n.so-source-text { white-space: pre-wrap; overflow-wrap: anywhere; max-height: 240px; overflow: auto; padding: 8px; color: var(--so-muted); }\n.so-actions { margin-top: 12px; }\n.so-analysis-actions { justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--so-border); }\n.so-hint-anchor { display: inline-flex; position: relative; }\n.so-hint-anchor > button:disabled { pointer-events: none; }\n.so-hint-anchor-end { margin-inline-start: auto; }\n.so-action-hint {\n  position: absolute; bottom: calc(100% + 7px); inset-inline-start: 0; z-index: 4;\n  width: max-content; max-width: min(330px, calc(100cqw - var(--so-gutter) * 2 - 32px));\n  padding: 7px 10px; border-radius: var(--so-r-sm); box-shadow: var(--so-shadow); background: var(--so-primary);\n  color: var(--so-on-primary); font-size: 13px; line-height: 1.5; white-space: pre-line; overflow-wrap: anywhere;\n  pointer-events: none;\n}\n.so-hint-anchor-end .so-action-hint { inset-inline: auto 0; }\n.so-model { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-width: 0; font-size: 13px; }\n.so-model label { display: flex; align-items: center; gap: 6px; }\n.so-model select { max-width: min(300px, 51cqw); }\n.so-model > span { flex-basis: 100%; }\n.so-quote-actions > a.so-button, .so-feishu-flow .so-button { display: inline-flex; align-items: center; color: var(--so-link); text-decoration: none; }\n.so-quote-toolbar { margin-bottom: 16px; }\n.so-quote-actions { align-items: center; margin-top: 0; }\n.so-quote-actions .so-view-switch { margin-inline-end: auto; }\n.so-quote-actions > button, .so-quote-actions > .so-button, .so-feishu-menu > summary { min-height: 34px; }\n.so-feishu-menu { position: relative; }\n.so-workspace .so-feishu-menu { padding: 0; }\n.so-feishu-menu summary::-webkit-details-marker { display: none; }\n.so-feishu-menu summary { display: grid; width: 36px; padding: 0; place-items: center; font-size: 16px; line-height: 1; }\n.so-feishu-menu > div { display: grid; gap: 4px; position: absolute; top: calc(100% + 5px); right: 0; z-index: 2; }\n.so-feishu-menu button { box-shadow: 0 2px 8px #0002; }\n.so-feishu-error { flex-basis: 100%; overflow-wrap: anywhere; }\n.so-feishu-flow { flex: 1 1 100%; display: grid; justify-items: start; gap: 8px; margin-top: 4px;\n  padding: 12px; border: 1px solid var(--so-border); border-radius: var(--so-r-md); }\n.so-feishu-auth { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }\n.so-feishu-auth img { background: white; border-radius: 4px; }\n.so-feishu-auth p { margin-top: 6px; }\n.so-feishu-actions { display: flex; flex-wrap: wrap; gap: 5px; }\n.so-attachment { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; padding: 4px 0; }\n.so-attachment a { text-decoration: underline; overflow-wrap: anywhere; }\n.so-attachment small { color: var(--so-muted); }\n.so-muted, .so-table small { color: var(--so-muted); }\n.so-workspace .so-error { padding: 8px 12px; margin-bottom: 12px; border-radius: var(--so-r-sm); overflow-wrap: anywhere; }\n.so-error { background: light-dark(#fcebea, #482a29); color: light-dark(#8f271e, #ffb4a9); }\n.so-workspace .so-feedback { margin: 10px 0; }\n.so-workspace .so-requirements { margin: 10px 0 0; padding: 10px 12px; border-radius: var(--so-r-sm); background: var(--so-page); }\n.so-requirements p + p { margin-top: 4px; }\n.so-requirements .so-text-button { min-height: 0; padding: 0 4px; color: var(--so-link); text-decoration: underline; }\n.so-onboarding { max-width: 660px; padding: clamp(18px, 4cqw, 34px); }\n.so-onboarding p { margin: 8px 0 14px; }\n.so-library-intro {\n  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px 18px;\n  background: radial-gradient(ellipse at top right, color-mix(in srgb, var(--so-link) 10%, transparent), transparent 65%), var(--so-card);\n}\n.so-library-intro > .so-actions { margin-top: 0; }\n.so-quote-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 275px), 1fr)); gap: 12px; align-items: start; }\n.so-template-slot .so-section-title { gap: 6px; }\n.so-template-state { font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--so-hover); color: var(--so-muted); }\n.so-template-state[data-bound="true"] { background: color-mix(in srgb, var(--so-link) 9%, var(--so-card)); color: var(--so-link); }\n.so-template-link, .so-connected { color: var(--so-link); overflow-wrap: anywhere; }\n.so-template-remove { border-top: 1px solid var(--so-border); padding-top: 7px; margin-top: 8px; }\n.so-template-form { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }\n.so-template-preview { margin-top: 12px; padding: 12px; border: 1px solid var(--so-border); border-radius: var(--so-r-sm); }\n.so-template-tabs { display: grid; gap: 6px; margin: 8px 0 12px; padding-left: 19px; }\n.so-template-tabs li { overflow-wrap: anywhere; }\n.so-analysis h2 { margin-bottom: 7px; }\n.so-analysis ol, .so-analysis ul { margin: 0; padding-left: 22px; }\n.so-analysis li { padding: 4px 0 7px 3px; }\n.so-analysis li p { margin-top: 3px; color: var(--so-muted); }\n.so-analysis .so-muted { margin-top: 10px; }\n.so-workspace .so-template-name { margin-bottom: 8px; }\n.so-table-overflow { overflow-x: auto; border: 1px solid var(--so-border); border-radius: var(--so-r-md); }\n.so-table { border-collapse: collapse; width: 100%; text-align: left; }\n.so-table thead { background: var(--so-page); white-space: nowrap; }\n.so-table th, .so-table td { vertical-align: top; padding: 9px 11px; border-bottom: 1px solid var(--so-border); overflow-wrap: anywhere; }\n.so-table tbody tr:last-child :is(th, td) { border-bottom: 0; }\n.so-table tbody tr:hover { background: color-mix(in srgb, var(--so-hover) 45%, transparent); }\n.so-table th[scope="row"] { font-weight: 550; }\n.so-table small { display: block; font-weight: normal; line-height: 1.4; }\n.so-review { min-width: 525px; table-layout: fixed; }\n.so-review th:first-child { width: 18%; }\n.so-review th:last-child { width: 27%; }\n.so-brief-editor { display: grid; }\n.so-brief-measure, .so-workspace .so-brief-editor textarea { grid-area: 1 / 1; min-width: 0; margin: 0;\n  font: inherit; padding: 6px 9px; white-space: pre-wrap; overflow-wrap: anywhere; }\n.so-brief-measure { visibility: hidden; border: 1px solid transparent; }\n.so-workspace .so-brief-editor textarea { height: 100%; resize: none; overflow: hidden; scroll-margin-top: 110px; }\n.so-workspace .so-review textarea::placeholder, .so-empty { color: var(--so-empty); opacity: 1; }\n.so-brief-value, .so-evidence p { white-space: pre-wrap; }\n.so-evidence { display: grid; gap: 6px; }\n.so-evidence strong { font-weight: 550; }\n.so-evidence p { color: var(--so-muted); }\n.so-checks { margin-bottom: 12px; }\n.so-checks label { display: inline-flex; gap: 5px; align-items: center; }\n.so-scope { display: grid; grid-template-columns: repeat(4, minmax(100px, 1fr)); gap: 10px; }\n.so-scope-options { grid-column: 2 / -1; display: flex; gap: 8px 22px; flex-wrap: wrap; align-items: center; align-self: end; min-height: 33px; }\n.so-scope .so-scope-options label { display: inline-flex; gap: 7px; align-items: center; }\n.so-scope-options input { margin: 0; }\n.so-scope-platform { display: grid; gap: 8px; padding: 12px; margin: 10px 0; border: 1px solid var(--so-border); border-radius: 8px; }\n.so-scope-platform select { max-width: min(100%, 680px); }\n.so-workspace .so-add-platform { background: var(--so-card); cursor: pointer; }\n.so-workspace .so-add-platform:disabled { cursor: default; }\n.so-package-choice { justify-items: start; }\n.so-package-choice label { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; max-width: 100%; }\n.so-package-choice select { min-width: 0; }\n.so-brief-quantity { display: flex; flex-wrap: wrap; gap: 2px 9px; }\n.so-quote-scroll { max-width: 100%; }\n.so-quote-table { min-width: 990px; }\n.so-quote-table th[scope="row"] { min-width: 136px; }\n.so-quote-table :is(td:nth-child(2), td:last-child) { min-width: 215px; white-space: pre-wrap; }\n.so-quote-table :is(td:nth-child(n+3):nth-child(-n+8), th:nth-child(n+3):nth-child(-n+8)) { white-space: nowrap; }\n.so-quote-groups { display: grid; gap: 17px; }\n.so-workspace .so-quote-group h3 { margin: 0 0 9px; color: var(--so-muted); font-size: 13px; }\n.so-quote-edit-list { display: grid; gap: 9px; }\n.so-quote-line {\n  min-width: 0; padding: 13px 14px; border: 1px solid var(--so-border); border-radius: var(--so-r-lg);\n  background: var(--so-page); overflow-wrap: anywhere;\n}\n.so-quote-edit-list .so-quote-line { background: var(--so-card); }\n.so-quote-line-head { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: 12px; }\n.so-quote-line-head > strong { font-size: 14px; font-weight: 620; }\n.so-quote-line-amount { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 8px; color: var(--so-ink); }\n.so-quote-line-amount strong { white-space: nowrap; font-variant-numeric: tabular-nums; }\n.so-workspace .so-text-button { background: transparent; border-color: transparent; color: var(--so-muted); }\n.so-quote-metrics, .so-quote-text { display: grid; gap: 8px 14px; margin: 9px 0 0; }\n.so-quote-metrics { grid-template-columns: repeat(auto-fit, minmax(min(100%, 90px), 1fr)); }\n.so-quote-metrics dt { color: var(--so-muted); font-size: 12px; }\n.so-quote-metrics dd { margin: 2px 0 0; }\n.so-quote-metrics input, .so-quote-metrics select { width: 100%; }\n.so-quote-text { grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); }\n.so-quote-text p { white-space: pre-wrap; }\n.so-quote-text .so-muted { margin-bottom: 3px; }\n.so-total { display: grid; text-align: right; white-space: nowrap; color: var(--so-muted); font-size: 12px; }\n.so-total strong { color: var(--so-ink); font-size: 27px; font-weight: 600; line-height: 1.2; font-variant-numeric: tabular-nums; }\n@container so (max-width: 620px) {\n  .so-scope { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .so-quote-title { flex-wrap: wrap; }\n  .so-project-select select { max-width: 100%; }\n  .so-project-select { justify-content: flex-start; margin-inline-start: 0; flex-basis: 100%; }\n  .so-topbar-inner { padding-block: 7px; }\n  .so-section { scroll-margin-top: 37px; }\n  .so-sticky-actions { top: 99px; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .so-workspace { scroll-behavior: auto; }\n  .so-page-enter, .so-operation-spinner { animation: none; }\n  .so-workspace :is(button, input, textarea, select, .so-button) { transition: none; }\n}\n';

// src/client.jsx
var prefix = "/dsh-social-ops";
var panel = "social-ops";
var lastProject = "dsh-social-ops:project";
var onboardingKey = "dsh-social-ops:template-intro";
async function request(path = "", data) {
  const response = await fetch(prefix + path, data === void 0 ? void 0 : {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data)
  });
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error(result.error || `\u64CD\u4F5C\u5931\u8D25\uFF08${response.status}\uFF09`), { status: response.status });
  return result;
}
function filePayload(file) {
  if (!file.size || file.size > 1e7) throw new Error(`\u300C${file.name}\u300D\u4E3A\u7A7A\u6216\u8D85\u8FC7 10 MB\u3002`);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("\u65E0\u6CD5\u8BFB\u53D6\u6587\u4EF6\u3002"));
    reader.onload = () => resolve({ title: file.name, file: reader.result.split(",", 2)[1] });
    reader.readAsDataURL(file);
  });
}
function output(action, model) {
  return `${action}${model ? " \xB7 " + model : ""}`;
}
function Workspace() {
  const [catalog, setCatalog] = (0, import_react2.useState)(null);
  const [library, setLibrary] = (0, import_react2.useState)([]);
  const [onboarding, setOnboarding] = (0, import_react2.useState)(false);
  const [showLibrary, setShowLibrary] = (0, import_react2.useState)(false);
  const [project, setProject] = (0, import_react2.useState)(null);
  const [newName, setNewName] = (0, import_react2.useState)("");
  const [showCreate, setShowCreate] = (0, import_react2.useState)(false);
  const [tab, setTab] = (0, import_react2.useState)("brief");
  const [materialDraft, setMaterialDraft] = (0, import_react2.useState)({ title: "", text: "" });
  const [versionId, setVersionId] = (0, import_react2.useState)("");
  const [review, setReview] = (0, import_react2.useState)(null);
  const [rows, setRows] = (0, import_react2.useState)(null);
  const [quoteView, setQuoteView] = (0, import_react2.useState)("table");
  const [pending, setPending] = (0, import_react2.useState)("");
  const [error, setError] = (0, import_react2.useState)("");
  const [notice, setNotice] = (0, import_react2.useState)("");
  const [models, setModels] = (0, import_react2.useState)(null);
  const [modelError, setModelError] = (0, import_react2.useState)("");
  const [modelsLoading, setModelsLoading] = (0, import_react2.useState)(false);
  const [feishu, setFeishu] = (0, import_react2.useState)(null);
  const [feishuRead, setFeishuRead] = (0, import_react2.useState)(null);
  const [feishuWiki, setFeishuWiki] = (0, import_react2.useState)(null);
  const [wikiSlot, setWikiSlot] = (0, import_react2.useState)(null);
  const feishuRequest = (0, import_react2.useRef)(0);
  const workspace = (0, import_react2.useRef)(null);
  const [section, setSection] = (0, import_react2.useState)("");
  const confirmation = project?.confirmations.find((entry) => entry.id === versionId) ?? project?.confirmations[0];
  const quote = project?.quotes[confirmation?.id];
  const template = defaultBrief(library);
  const editing = Boolean(review || rows);
  function openProject(item) {
    setProject(item);
    localStorage.setItem(lastProject, item.id);
    setTab("brief");
    setMaterialDraft({ title: "", text: "" });
    setVersionId(item.confirmations[0]?.id || "");
    setReview(null);
    setRows(null);
  }
  const dismissFeedback = (0, import_react2.useCallback)(() => {
    setError("");
    setNotice("");
  }, []);
  async function run(label, action) {
    setPending(label);
    dismissFeedback();
    try {
      return await action();
    } catch (cause) {
      setError(cause.message || "\u64CD\u4F5C\u672A\u5B8C\u6210\u3002");
    } finally {
      setPending("");
    }
  }
  async function load() {
    const [response, items] = await Promise.all([request(), request("/library")]);
    setCatalog(response);
    setLibrary(items);
    setOnboarding(!items.length && !localStorage.getItem(onboardingKey));
    const id = localStorage.getItem(lastProject);
    const selected = response.projects.find((item) => item.id === id) ?? response.projects[0];
    if (selected) openProject(await request("/" + selected.id));
  }
  function updateLibrary(item) {
    setLibrary((previous) => [...previous.filter((entry) => entry.slot !== item.slot), item]);
  }
  function finishOnboarding(openLibrary) {
    localStorage.setItem(onboardingKey, "1");
    setOnboarding(false);
    setShowLibrary(openLibrary);
  }
  async function refreshModels(announce = false) {
    setModelsLoading(true);
    setModelError("");
    try {
      setModels(await request("/models"));
      if (announce) setNotice("\u6A21\u578B\u5217\u8868\u5DF2\u66F4\u65B0\u3002");
    } catch (cause) {
      const message = cause.message || "\u65E0\u6CD5\u8BFB\u53D6 DSH \u7684\u6A21\u578B\u5217\u8868\u3002";
      if (announce) setError(message);
      else setModelError(message);
    } finally {
      setModelsLoading(false);
    }
  }
  (0, import_react2.useEffect)(() => {
    void run("\u6B63\u5728\u6253\u5F00\u5DE5\u4F5C\u53F0\u2026", load);
    void refreshModels();
  }, []);
  (0, import_react2.useEffect)(() => {
    workspace.current.scrollTo({ top: 0, behavior: "instant" });
  }, [showLibrary, tab, project?.id]);
  function jumpTo(id) {
    const element = workspace.current?.querySelector("#" + id);
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ block: "start" });
  }
  (0, import_react2.useEffect)(() => {
    if (!section) return;
    jumpTo(section);
    setSection("");
  }, [section]);
  function change(operation, payload, label, then) {
    return run(label, async () => {
      try {
        const updated = await request(`/${project.id}/${operation}`, payload);
        setProject(updated);
        then?.(updated);
      } finally {
        if (operation === "analyze" || operation === "make-quote") {
          await request("/library").then(setLibrary).catch(() => {
          });
        }
      }
    });
  }
  function buildReview() {
    return run("\u6B63\u5728\u51C6\u5907 Brief \u6838\u5BF9\u2026", async () => {
      const active = await request(`/${project.id}/review-template`, {});
      const latest = project.confirmations[0];
      const previous = latest?.templateId === active.id ? latest : null;
      const analysis = project.analysis?.templateId === active.id ? project.analysis : null;
      const proposals = new Map((analysis?.quotePlatforms ?? []).flatMap((entry) => {
        const platform = platformOf(entry.platform);
        return platform ? [[platform, newPlatformScope(platform, entry)]] : [];
      }));
      const reviewed = Array.isArray(previous?.quoteScope) ? previous.quoteScope : null;
      setReview({
        base: latest?.id ?? null,
        fields: reviewFields(project, active),
        template: active,
        templateId: active.id,
        platforms: reviewed ?? [...proposals.values()]
      });
      setSection("so-confirmation");
    });
  }
  function refreshQuotes(entry = confirmation) {
    if (!entry || entry !== project?.confirmations[0] || project.quotes[entry.id] || !entry.quoteScope.length) return;
    return run("\u6B63\u5728\u8BFB\u53D6\u6700\u65B0\u98DE\u4E66\u4EF7\u5361\u2026", async () => {
      setLibrary(await request(`/${project.id}/quote-templates`, { confirmationId: entry.id }));
    });
  }
  function openView(view) {
    if (view === (showLibrary ? "library" : tab)) return;
    dismissFeedback();
    setShowLibrary(view === "library");
    if (view === "library") return;
    if (view === "quote" && (tab !== "quote" || showLibrary)) void refreshQuotes();
    setTab(view);
  }
  function selectVersion(id) {
    setVersionId(id);
    setReview(null);
    setRows(null);
    if (tab === "quote") void refreshQuotes(project.confirmations.find((entry) => entry.id === id));
  }
  function saveReview(event) {
    event.preventDefault();
    const { base, templateId, fields, platforms: platforms2 } = review;
    return change("confirm", { base, templateId, platforms: platforms2, fields: fields.map(({ id, value }) => ({ id, value })) }, "\u6B63\u5728\u4FDD\u5B58 Brief\u2026", (updated) => {
      selectVersion(updated.confirmations[0].id);
      setNotice("Brief V" + updated.confirmations[0].version + " \u5DF2\u4FDD\u5B58\u3002");
      setSection("so-confirmation");
    });
  }
  function saveQuoteAction() {
    return change(
      "save-quote",
      { confirmationId: confirmation.id, revision: quote.revision, rows },
      "\u6B63\u5728\u4FDD\u5B58\u62A5\u4EF7\u2026",
      () => {
        setRows(null);
        setNotice("\u62A5\u4EF7\u5DF2\u4FDD\u5B58\u3002");
      }
    );
  }
  function exportWorkbook(operation = "export") {
    return run("\u6B63\u5728\u51C6\u5907 Excel\u2026", async () => {
      const response = await fetch(`${prefix}/${project.id}/${operation}/${confirmation.id}`);
      if (!response.ok) throw new Error((await response.json()).error);
      const filename = response.headers.get("content-disposition").split("''")[1];
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = decodeURIComponent(filename);
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1e3);
      setNotice("Excel \u5DF2\u4EA4\u7ED9\u684C\u9762\u7AEF\u4FDD\u5B58\u3002");
    });
  }
  const feishuPurpose = showLibrary ? wikiSlot ? "wiki" : "read" : tab === "quote" && quote ? "export" : null;
  const feishuStatus = feishuPurpose === "wiki" ? feishuWiki : feishuPurpose === "read" ? feishuRead : feishu;
  const setStatus = feishuPurpose === "wiki" ? setFeishuWiki : feishuPurpose === "read" ? setFeishuRead : setFeishu;
  const connecting = ["connecting", "setup-link", "authorize-link"].includes(feishuStatus?.state);
  const loadFeishu = feishuStatus === null;
  (0, import_react2.useEffect)(() => {
    if (!feishuPurpose) return;
    let active = true;
    let inFlight = false;
    const refresh = async () => {
      if (inFlight) return;
      inFlight = true;
      const requestId = feishuRequest.current;
      try {
        const status = await request(`/feishu/status?purpose=${feishuPurpose}`);
        if (active && requestId === feishuRequest.current) setStatus(status);
      } catch {
        if (active && requestId === feishuRequest.current && loadFeishu) {
          setStatus({ state: "error", message: "\u65E0\u6CD5\u8BFB\u53D6\u98DE\u4E66\u8FDE\u63A5\u72B6\u6001\u3002" });
        }
      } finally {
        inFlight = false;
      }
    };
    void refresh();
    const poll = connecting ? setInterval(refresh, 1300) : void 0;
    const onVisible = () => {
      if (!document.hidden) void refresh();
    };
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      clearInterval(poll);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [feishuPurpose, connecting, loadFeishu]);
  function changeFeishu(operation, payload, purpose = feishuPurpose) {
    return run("\u6B63\u5728\u66F4\u65B0\u98DE\u4E66\u8FDE\u63A5\u2026", async () => {
      feishuRequest.current++;
      const status = await request(`/feishu/${operation}`, { ...payload, purpose });
      feishuRequest.current++;
      if (purpose === "wiki") setFeishuWiki(status);
      else if (purpose === "read") setFeishuRead(status);
      else setFeishu(status);
    });
  }
  function connectFeishu(reconfigure = false, retry = false, purpose = feishuPurpose) {
    return changeFeishu("start", { reconfigure, retry }, purpose);
  }
  function exportFeishu() {
    if (feishu?.state !== "ready") return connectFeishu();
    return run("\u6B63\u5728\u521B\u5EFA\u5E76\u5199\u5165\u98DE\u4E66\u7535\u5B50\u8868\u683C\u2026", async () => {
      try {
        const updated = await request(`/${project.id}/export-feishu`, { confirmationId: confirmation.id, revision: quote.revision });
        setProject(updated);
        const result = quoteFeishuResult(updated.quotes[confirmation.id]);
        if (result?.state === "complete") setNotice({ message: "\u62A5\u4EF7\u5DF2\u5BFC\u51FA\u5230\u98DE\u4E66\u3002", url: result.url });
        else if (result?.state === "pending") setNotice("\u98DE\u4E66\u6B63\u5728\u8F6C\u6362\u62A5\u4EF7\u8868\uFF0C\u7A0D\u540E\u53EF\u67E5\u770B\u8FDB\u5EA6\u3002");
        else throw new Error("\u98DE\u4E66\u672A\u8FD4\u56DE\u8868\u683C\u94FE\u63A5\u6216\u5BFC\u5165\u8FDB\u5EA6\u3002");
      } catch (cause) {
        setFeishu(await request("/feishu/status").catch(() => null));
        throw cause;
      }
    });
  }
  const authActions = { onRetry: () => connectFeishu(false, true), onCancel: () => changeFeishu("cancel", {}) };
  return /* @__PURE__ */ import_react2.default.createElement("main", { className: "so-workspace", ref: workspace }, /* @__PURE__ */ import_react2.default.createElement("style", null, style_default), /* @__PURE__ */ import_react2.default.createElement("header", { className: "so-topbar" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-topbar-inner" }, catalog && !onboarding && /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("nav", { className: "so-tabs", "aria-label": "\u5DE5\u4F5C\u53F0\u5BFC\u822A" }, /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      "aria-pressed": !showLibrary && tab === "brief",
      disabled: Boolean(pending || rows),
      onClick: () => openView("brief")
    },
    "Brief \u62C6\u89E3"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      "aria-pressed": !showLibrary && tab === "quote",
      disabled: !project || Boolean(pending || review),
      onClick: () => openView("quote")
    },
    "\u62A5\u4EF7\u751F\u6210"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      "aria-pressed": showLibrary,
      disabled: Boolean(pending || editing),
      onClick: () => openView("library")
    },
    "\u8D44\u6599\u5E93"
  )), !showLibrary && /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-project-select" }, catalog.projects.length > 0 && /* @__PURE__ */ import_react2.default.createElement(
    "select",
    {
      "aria-label": "\u9879\u76EE",
      value: project?.id ?? "",
      disabled: Boolean(pending || editing),
      onChange: (event) => {
        const id = event.target.value;
        if (id) void run("\u6B63\u5728\u6253\u5F00\u9879\u76EE\u2026", async () => {
          openProject(await request("/" + id));
          setShowCreate(false);
          setNewName("");
        });
      }
    },
    /* @__PURE__ */ import_react2.default.createElement("option", { value: "", disabled: true }, "\u9009\u62E9\u9879\u76EE"),
    catalog.projects.map((item) => /* @__PURE__ */ import_react2.default.createElement("option", { key: item.id, value: item.id }, item.name))
  ), project && /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      "aria-expanded": showCreate,
      disabled: Boolean(pending || editing),
      onClick: () => setShowCreate((value) => !value)
    },
    "\uFF0B \u65B0\u5EFA\u9879\u76EE"
  )))), /* @__PURE__ */ import_react2.default.createElement(
    OperationFeedback,
    {
      pending: pending || (connecting && !feishuStatus.url ? "\u6B63\u5728\u83B7\u53D6\u98DE\u4E66\u6388\u6743\u94FE\u63A5\u2026" : ""),
      error,
      notice,
      onDismiss: dismissFeedback
    }
  )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-wrap" }, /* @__PURE__ */ import_react2.default.createElement("header", { className: "so-header" }, /* @__PURE__ */ import_react2.default.createElement("h1", null, showLibrary ? "\u8D44\u6599\u5E93" : project?.name || "\u793E\u5A92\u8FD0\u8425"), !showLibrary && !onboarding && confirmation && /* @__PURE__ */ import_react2.default.createElement("label", { className: "so-version" }, "Brief \u7248\u672C", /* @__PURE__ */ import_react2.default.createElement("select", { disabled: Boolean(pending || editing), value: confirmation.id, onChange: (event) => selectVersion(event.target.value) }, project.confirmations.map((item) => /* @__PURE__ */ import_react2.default.createElement("option", { value: item.id, key: item.id }, "V", item.version))))), !catalog && !pending && /* @__PURE__ */ import_react2.default.createElement("button", { onClick: () => run("\u6B63\u5728\u6253\u5F00\u5DE5\u4F5C\u53F0\u2026", load) }, "\u91CD\u65B0\u8FDE\u63A5"), catalog && onboarding && /* @__PURE__ */ import_react2.default.createElement("section", { className: "so-card so-onboarding" }, /* @__PURE__ */ import_react2.default.createElement("h2", null, "\u5BFC\u5165\u98DE\u4E66\u5728\u7EBF\u6A21\u677F"), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u8FDE\u63A5\u98DE\u4E66\u540E\uFF0C\u6DFB\u52A0\u56E2\u961F\u7684 Brief \u6A21\u677F\uFF0C\u4EE5\u53CA\u8981\u4F7F\u7528\u7684\u4E2D\u56FD\u6216\u6D77\u5916\u5E73\u53F0\u62A5\u4EF7\u4EF7\u5361\u3002\u4E5F\u53EF\u4EE5\u7A0D\u540E\u5230\u8D44\u6599\u5E93\u6DFB\u52A0\u3002"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions" }, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "so-primary", onClick: () => finishOnboarding(true) }, "\u5BFC\u5165\u98DE\u4E66\u6A21\u677F"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => finishOnboarding(false) }, "\u8DF3\u8FC7"))), catalog && showLibrary && /* @__PURE__ */ import_react2.default.createElement("fieldset", { disabled: Boolean(pending), className: "so-fieldset so-page-enter" }, /* @__PURE__ */ import_react2.default.createElement(
    LibraryPanel,
    {
      items: library,
      ready: feishuRead?.state === "ready",
      authorization: connecting && feishuPurpose === "read" ? /* @__PURE__ */ import_react2.default.createElement(FeishuAuthorization, { status: feishuRead, purpose: "read", ...authActions }) : /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions" }, feishuRead?.state === "ready" ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("strong", { className: "so-connected" }, "\u98DE\u4E66\u5DF2\u8FDE\u63A5"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "so-text-button", disabled: connecting, onClick: () => {
        setWikiSlot(null);
        setFeishuWiki(null);
        connectFeishu(true, false, "read");
      } }, "\u5207\u6362\u8D26\u53F7")) : /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "so-primary", onClick: () => {
        setWikiSlot(null);
        setFeishuWiki(null);
        connectFeishu(false, false, "read");
      } }, "\u8FDE\u63A5\u98DE\u4E66"), ["error", "missing"].includes(feishuRead?.state) && /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-error so-feedback", role: "alert" }, feishuRead.message)),
      wikiSlot,
      wikiAuthorization: wikiSlot && (connecting ? /* @__PURE__ */ import_react2.default.createElement(FeishuAuthorization, { status: feishuWiki, purpose: "wiki", ...authActions }) : /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions" }, feishuWiki?.state === "ready" ? /* @__PURE__ */ import_react2.default.createElement("strong", { className: "so-connected" }, "\u77E5\u8BC6\u5E93\u5DF2\u6388\u6743\uFF0C\u53EF\u4EE5\u8BFB\u53D6\u8868\u683C\u3002") : /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => connectFeishu() }, "\u6388\u6743\u8BFB\u53D6\u77E5\u8BC6\u5E93"), ["error", "missing"].includes(feishuWiki?.state) && /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-error so-feedback", role: "alert" }, feishuWiki.message))),
      onPreview: (slot, url) => run("\u6B63\u5728\u8BFB\u53D6\u98DE\u4E66\u6A21\u677F\u2026", async () => {
        try {
          const result = await request("/library/preview", { slot, url });
          if (wikiSlot === slot) setWikiSlot(null);
          return result;
        } catch (cause) {
          if (cause.status === 428) {
            setFeishuWiki(null);
            setWikiSlot(slot);
          } else if (cause.status === 412) setFeishuRead(await request("/feishu/status?purpose=read").catch(() => null));
          throw cause;
        }
      }),
      onBind: (slot, id) => run("\u6B63\u5728\u6DFB\u52A0\u6A21\u677F\u2026", async () => {
        updateLibrary(await request("/library/bind", { slot, id }));
        setNotice("\u6A21\u677F\u5DF2\u6DFB\u52A0\u3002");
        return true;
      }),
      onRemove: (slot) => run("\u6B63\u5728\u5220\u9664\u94FE\u63A5\u2026", async () => {
        await request("/library/remove", { slot });
        setLibrary((current) => current.filter((item) => item.slot !== slot));
        setNotice("\u6A21\u677F\u94FE\u63A5\u5DF2\u79FB\u9664\u3002");
        return true;
      })
    }
  )), catalog && !onboarding && !showLibrary && (showCreate || !project) && /* @__PURE__ */ import_react2.default.createElement("form", { className: "so-create so-card so-page-enter", onSubmit: (event) => {
    event.preventDefault();
    void run("\u6B63\u5728\u65B0\u5EFA\u9879\u76EE\u2026", async () => {
      const item = await request("", { name: newName });
      setCatalog((previous) => ({ ...previous, projects: [{ id: item.id, name: item.name }, ...previous.projects] }));
      openProject(item);
      setNewName("");
      setShowCreate(false);
      setNotice("\u9879\u76EE\u5DF2\u521B\u5EFA\u3002");
    });
  } }, /* @__PURE__ */ import_react2.default.createElement("label", null, "\u9879\u76EE\u540D\u79F0", /* @__PURE__ */ import_react2.default.createElement(
    "input",
    {
      autoFocus: showCreate,
      placeholder: "\u4F8B\u5982 \u54C1\u724C\u540D \xB7 \u8FD0\u8425\u9879\u76EE",
      maxLength: "100",
      required: true,
      value: newName,
      disabled: Boolean(pending),
      onChange: (event) => setNewName(event.target.value)
    }
  )), /* @__PURE__ */ import_react2.default.createElement("button", { className: "so-primary", disabled: Boolean(pending) || !newName.trim() }, "\u521B\u5EFA\u9879\u76EE"), project && /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", disabled: Boolean(pending), onClick: () => setShowCreate(false) }, "\u53D6\u6D88")), project && !onboarding && !showLibrary && /* @__PURE__ */ import_react2.default.createElement("fieldset", { key: tab, disabled: Boolean(pending), className: "so-fieldset so-page-enter" }, tab === "brief" && /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(
    BriefInputs,
    {
      project,
      template,
      review: Boolean(review),
      draft: materialDraft,
      setDraft: setMaterialDraft,
      modelReady: Boolean(project.modelOverride || (models ? models.defaultModel : catalog.model)),
      addText: () => change("material", materialDraft, "\u6B63\u5728\u4FDD\u5B58\u6750\u6599\u2026", () => {
        setMaterialDraft({ title: "", text: "" });
        setNotice("\u6587\u5B57\u6750\u6599\u5DF2\u6DFB\u52A0\u3002");
      }),
      onAnalyze: () => change("analyze", {}, "\u6B63\u5728\u8C03\u7528\u6A21\u578B\u5206\u6790 Brief\u2026", () => {
        setSection("so-analysis");
        setNotice("Brief \u5206\u6790\u5DF2\u5B8C\u6210\u3002");
      }),
      remove: (id) => change("remove-material", { id }, "\u6B63\u5728\u79FB\u9664\u6750\u6599\u2026", (updated) => {
        setReview((current) => current && { ...current, fields: reviewFields(updated, current.template).map((field, index) => ({ ...field, value: current.fields[index].value })) });
        setNotice("\u6750\u6599\u5DF2\u79FB\u9664\u3002");
      }),
      modelPicker: /* @__PURE__ */ import_react2.default.createElement(
        ModelPicker,
        {
          models,
          initialDefault: catalog.model,
          override: project.modelOverride,
          loading: modelsLoading,
          error: modelError,
          refresh: () => run("\u6B63\u5728\u5237\u65B0\u6A21\u578B\u5217\u8868\u2026", () => refreshModels(true)),
          select: (selection) => change("model", { selection }, "\u6B63\u5728\u5207\u6362\u6A21\u578B\u2026", () => setNotice("\u5206\u6790\u6A21\u578B\u5DF2\u5207\u6362\u3002"))
        }
      ),
      importFiles: (files) => run("\u6B63\u5728\u4FDD\u5B58\u6587\u4EF6\u2026", async () => {
        const payloads = await Promise.all(files.map(filePayload));
        for (const payload of payloads) setProject(await request(`/${project.id}/material`, payload));
        setNotice(`\u5DF2\u4FDD\u5B58 ${payloads.length} \u4EFD\u539F\u6587\u4EF6\u3002`);
      })
    }
  ), /* @__PURE__ */ import_react2.default.createElement(BriefAnalysis, { project }), /* @__PURE__ */ import_react2.default.createElement("section", { className: "so-card so-section", id: "so-confirmation", tabIndex: -1 }, /* @__PURE__ */ import_react2.default.createElement("div", { className: review ? "so-sticky-actions" : void 0 }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-section-title" }, /* @__PURE__ */ import_react2.default.createElement("h2", null, review ? "\u6838\u5BF9 Brief" : "Brief \u786E\u8BA4\u7248" + (confirmation ? " V" + confirmation.version : "")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions" }, review ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => setReview(null) }, "\u53D6\u6D88\u6838\u5BF9"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "submit", form: "so-review-form", className: "so-primary" }, "\u786E\u8BA4\u5E76\u4FDD\u5B58 Brief")) : /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, confirmation?.templateId && /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => exportWorkbook("export-brief") }, "\u4E0B\u8F7D Brief Excel"), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      disabled: !template && !project.analysis?.templateId || !project.materials.length || confirmation && confirmation !== project.confirmations[0],
      onClick: buildReview
    },
    confirmation ? "\u65B0\u5EFA\u786E\u8BA4\u7248\u672C" : "\u5F00\u59CB\u6838\u5BF9"
  ))))), review && /* @__PURE__ */ import_react2.default.createElement(
    ReviewForm,
    {
      review,
      setReview,
      fields: review.template.fields,
      onSubmit: saveReview
    }
  ), !review && confirmation && /* @__PURE__ */ import_react2.default.createElement(SavedBrief, { confirmation }), !review && !confirmation && /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted" }, "\u6838\u5BF9\u5BA2\u6237\u9700\u6C42\u3001\u539F\u6587\u51FA\u5904\u548C\u62A5\u4EF7\u8303\u56F4\u540E\uFF0C\u4FDD\u5B58\u786E\u8BA4\u7248\u3002"))), tab === "quote" && /* @__PURE__ */ import_react2.default.createElement(
    QuotePanel,
    {
      key: confirmation?.id ?? "quote",
      quote,
      rows,
      setRows,
      confirmation,
      isLatest: confirmation === project.confirmations[0],
      library,
      view: quoteView,
      setView: setQuoteView,
      openBrief: () => openView("brief"),
      openLibrary: () => openView("library"),
      make: (choices) => change("make-quote", { confirmationId: confirmation.id, choices }, "\u6B63\u5728\u751F\u6210\u62A5\u4EF7\u2026", () => setNotice("\u62A5\u4EF7\u8349\u7A3F\u5DF2\u751F\u6210\u3002")),
      save: saveQuoteAction,
      download: () => exportWorkbook(),
      feishuPanel: /* @__PURE__ */ import_react2.default.createElement(
        FeishuPanel,
        {
          status: feishu,
          connecting,
          onExport: exportFeishu,
          onReconfigure: () => connectFeishu(true),
          ...authActions,
          quote
        }
      )
    }
  ))));
}
function OperationFeedback({ pending, error, notice, onDismiss }) {
  const message = pending || error || notice;
  (0, import_react2.useEffect)(() => {
    if (pending || !message) return;
    const timer = setTimeout(onDismiss, 3e3);
    return () => clearTimeout(timer);
  }, [pending, message, onDismiss]);
  if (!message) return null;
  const failed = !pending && Boolean(error);
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-operation", "data-state": pending ? "running" : failed ? "error" : "done" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-operation-message", role: failed ? "alert" : "status" }, pending && /* @__PURE__ */ import_react2.default.createElement("span", { className: "so-operation-spinner", "aria-hidden": "true" }), typeof message === "string" ? message : /* @__PURE__ */ import_react2.default.createElement("span", null, message.message, " ", /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: message.url,
      target: "_blank",
      rel: "noreferrer"
    },
    "\u6253\u5F00\u98DE\u4E66\u62A5\u4EF7\u8868"
  ))), !pending && /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", "aria-label": "\u5173\u95ED\u64CD\u4F5C\u63D0\u793A", onClick: onDismiss }, "\xD7"));
}
function modelKey(provider, model) {
  return JSON.stringify([provider, model]);
}
function ModelPicker({ models, initialDefault, override, loading, error, refresh, select }) {
  const defaultName = (models?.defaultModel ?? initialDefault)?.model;
  const available = models?.providers ?? [];
  const unavailable = override && !available.some((provider) => provider.id === override.provider && provider.models.some((model) => model.id === override.model));
  const current = override ? modelKey(override.provider, override.model) : "";
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-model" }, /* @__PURE__ */ import_react2.default.createElement("label", null, "\u5206\u6790\u6A21\u578B ", /* @__PURE__ */ import_react2.default.createElement("select", { "aria-label": "\u5206\u6790\u6A21\u578B", value: current, disabled: loading || !models, onChange: (event) => {
    const value = event.target.value;
    if (!value) return select(null);
    const [provider, model] = JSON.parse(value);
    return select({ provider, model });
  } }, /* @__PURE__ */ import_react2.default.createElement("option", { value: "" }, defaultName ? `${defaultName}\uFF08\u9ED8\u8BA4\uFF09` : "\u672A\u8BBE\u7F6E\u9ED8\u8BA4\u6A21\u578B"), unavailable && /* @__PURE__ */ import_react2.default.createElement("option", { value: current, disabled: true }, override.model, models ? "\uFF08\u5F53\u524D\u672A\u5217\u51FA\uFF09" : ""), available.map((provider) => /* @__PURE__ */ import_react2.default.createElement("optgroup", { label: provider.name, key: provider.id }, provider.models.map((model) => /* @__PURE__ */ import_react2.default.createElement("option", { key: model.id, value: modelKey(provider.id, model.id) }, model.name)))))), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", disabled: loading, onClick: () => void refresh() }, loading ? "\u8BFB\u53D6\u4E2D\u2026" : "\u5237\u65B0\u6A21\u578B"), error && /* @__PURE__ */ import_react2.default.createElement("span", { className: "so-muted", role: "status" }, error), models?.unavailable.length > 0 && /* @__PURE__ */ import_react2.default.createElement("span", { className: "so-muted" }, "\u90E8\u5206\u63D0\u4F9B\u65B9\u6682\u4E0D\u53EF\u8BFB\uFF1A", models.unavailable.join("\u3001")));
}
function ActionWithHint({ hintId, hint, alignEnd, onClick, children, ...props }) {
  const [showHint, setShowHint] = (0, import_react2.useState)(false);
  return /* @__PURE__ */ import_react2.default.createElement(
    "span",
    {
      className: alignEnd ? "so-hint-anchor so-hint-anchor-end" : "so-hint-anchor",
      onPointerEnter: () => setShowHint(true),
      onPointerLeave: () => setShowHint(false)
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        ...props,
        "aria-disabled": hint ? true : void 0,
        "aria-describedby": hint ? hintId : void 0,
        onFocus: (event) => {
          if (event.currentTarget.matches(":focus-visible")) setShowHint(true);
        },
        onBlur: () => setShowHint(false),
        onKeyDown: (event) => {
          if (event.key === "Escape") setShowHint(false);
        },
        onClick: (event) => {
          if (hint) event.preventDefault();
          else onClick?.(event);
        }
      },
      children
    ),
    hint && /* @__PURE__ */ import_react2.default.createElement("span", { id: hintId, className: "so-action-hint", role: "tooltip", hidden: !showHint }, hint)
  );
}
function BriefInputs({ project, modelPicker, importFiles, remove, template, review, modelReady, onAnalyze, addText, draft, setDraft }) {
  const fileInput = (0, import_react2.useRef)(null);
  const textReady = Boolean(draft.title.trim() && draft.text.trim());
  const analysisRequirements = [
    !project.materials.length && "\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4EFD\u5BA2\u6237\u6750\u6599\u3002",
    !template && "\u8BF7\u5148\u5728\u8D44\u6599\u5E93\u6DFB\u52A0\u98DE\u4E66 Brief \u6A21\u677F\u3002",
    !modelReady && "\u8BF7\u5148\u9009\u62E9\u5206\u6790\u6A21\u578B\uFF0C\u6216\u5728 DSH \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u9ED8\u8BA4\u6A21\u578B\u3002",
    review && "\u8BF7\u5148\u4FDD\u5B58\u6216\u53D6\u6D88\u5F53\u524D Brief \u6838\u5BF9\u3002"
  ].filter(Boolean);
  return /* @__PURE__ */ import_react2.default.createElement("section", { className: "so-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-section-title" }, /* @__PURE__ */ import_react2.default.createElement("h2", null, "\u5BA2\u6237\u6750\u6599\u4E0E\u7B54\u590D")), /* @__PURE__ */ import_react2.default.createElement("form", { className: "so-inputs", onSubmit: (event) => {
    event.preventDefault();
    if (textReady) void addText();
  } }, /* @__PURE__ */ import_react2.default.createElement("label", null, "\u6750\u6599\u6807\u9898", /* @__PURE__ */ import_react2.default.createElement(
    "input",
    {
      placeholder: "\u5982 \u5BA2\u6237\u6C9F\u901A\u8BB0\u5F55",
      value: draft.title,
      required: true,
      maxLength: "160",
      onChange: (event) => setDraft({ ...draft, title: event.target.value })
    }
  )), /* @__PURE__ */ import_react2.default.createElement("label", null, "\u6750\u6599\u5185\u5BB9", /* @__PURE__ */ import_react2.default.createElement(
    "textarea",
    {
      rows: "4",
      value: draft.text,
      required: true,
      maxLength: "40000",
      placeholder: "\u7C98\u8D34\u804A\u5929\u8BB0\u5F55\u3001\u6587\u6863\u5185\u5BB9\u6216\u5BA2\u6237\u7B54\u590D",
      onChange: (event) => setDraft({ ...draft, text: event.target.value })
    }
  )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions" }, /* @__PURE__ */ import_react2.default.createElement(ActionWithHint, { type: "submit", hintId: "so-material-hint", hint: !textReady && "\u8BF7\u5148\u586B\u5199\u6750\u6599\u6807\u9898\u548C\u5185\u5BB9\u3002" }, "\u6DFB\u52A0\u6587\u5B57\u6750\u6599"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => fileInput.current.click() }, "\u5BFC\u5165\u672C\u5730\u6587\u4EF6"))), /* @__PURE__ */ import_react2.default.createElement("input", { ref: fileInput, type: "file", hidden: true, multiple: true, onChange: (event) => {
    const files = Array.from(event.currentTarget.files);
    event.currentTarget.value = "";
    if (files.length) void importFiles(files);
  } }), project.materials.length > 0 && /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-sources" }, project.materials.map((item) => /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-material-row", key: item.id }, item.kind === "file" ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-attachment" }, /* @__PURE__ */ import_react2.default.createElement("a", { download: true, href: `${prefix}/${project.id}/attachment/${item.id}` }, item.id, " \xB7 ", item.title), /* @__PURE__ */ import_react2.default.createElement("small", null, new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 }).format(item.attachment.bytes / 1e3), " KB")) : /* @__PURE__ */ import_react2.default.createElement("details", null, /* @__PURE__ */ import_react2.default.createElement("summary", null, item.id, " \xB7 ", item.title), /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-source-text" }, item.text)), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      className: "so-remove-material",
      type: "button",
      "aria-label": `\u79FB\u9664 ${item.id} \xB7 ${item.title}`,
      title: "\u79FB\u9664\u6750\u6599",
      onClick: () => remove(item.id)
    },
    "\xD7"
  )))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions so-analysis-actions" }, modelPicker, /* @__PURE__ */ import_react2.default.createElement(
    ActionWithHint,
    {
      type: "button",
      className: "so-primary",
      hintId: "so-analysis-hint",
      alignEnd: true,
      hint: analysisRequirements.length ? analysisRequirements.join("\n") : null,
      onClick: onAnalyze
    },
    project.analysis ? "\u66F4\u65B0 Brief \u5206\u6790" : "\u62C6\u89E3 Brief"
  )));
}
function BriefAnalysis({ project }) {
  if (!project.analysis) return null;
  const { problem, questions = [], assumptions = [], recommendations = [] } = project.analysis ?? {};
  const last = project.turns.at(-1);
  return /* @__PURE__ */ import_react2.default.createElement("section", { className: "so-card so-section so-analysis", id: "so-analysis", tabIndex: -1 }, problem && /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("h2", null, "\u5BA2\u6237\u95EE\u9898"), /* @__PURE__ */ import_react2.default.createElement("p", null, problem)), questions.length > 0 && /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("h3", null, "\u4F18\u5148\u8FFD\u95EE"), /* @__PURE__ */ import_react2.default.createElement("ol", null, questions.slice(0, 3).map((item, index) => /* @__PURE__ */ import_react2.default.createElement("li", { key: index }, /* @__PURE__ */ import_react2.default.createElement("strong", null, item.text), /* @__PURE__ */ import_react2.default.createElement("p", null, [item.why, item.impact].filter(Boolean).join(" \xB7 ")))))), assumptions.length > 0 && /* @__PURE__ */ import_react2.default.createElement("details", null, /* @__PURE__ */ import_react2.default.createElement("summary", null, "\u67E5\u770B\u5047\u8BBE\u4E0E\u672A\u51B3\u4E8B\u9879"), /* @__PURE__ */ import_react2.default.createElement("ul", null, assumptions.map((item, index) => /* @__PURE__ */ import_react2.default.createElement("li", { key: index }, item)))), recommendations.length > 0 && /* @__PURE__ */ import_react2.default.createElement("details", null, /* @__PURE__ */ import_react2.default.createElement("summary", null, "\u67E5\u770B\u65B9\u6848\u5EFA\u8BAE"), recommendations.map((item, index) => /* @__PURE__ */ import_react2.default.createElement("p", { key: index }, /* @__PURE__ */ import_react2.default.createElement("strong", null, item.title), "\u3000", item.approach))), project.analysis && last && /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted" }, output(last.reply, last.model)));
}
function BriefEvidence({ field }) {
  if (!field.evidence?.length) return /* @__PURE__ */ import_react2.default.createElement("span", { className: "so-empty" }, "\u2014");
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-evidence" }, field.evidenceValue !== void 0 && field.evidenceValue !== field.value.trim() && /* @__PURE__ */ import_react2.default.createElement("small", null, "\u5DF2\u7F16\u8F91 \xB7 \u539F\u51FA\u5904"), field.evidence.map((entry, index) => /* @__PURE__ */ import_react2.default.createElement("div", { key: `${entry.sourceId}-${index}` }, /* @__PURE__ */ import_react2.default.createElement("strong", null, entry.sourceId, " \xB7 ", entry.title), entry.excerpt && /* @__PURE__ */ import_react2.default.createElement("p", null, entry.excerpt))));
}
function ReviewForm({ fields, review, setReview, onSubmit }) {
  const availablePlatforms = Object.entries(platforms).filter(([id]) => !review.platforms.some((scope) => scope.platform === id));
  function changeField(index, patch) {
    setReview((current) => ({ ...current, fields: current.fields.map((item, position) => position === index ? { ...item, ...patch } : item) }));
  }
  function changeScopes(update) {
    setReview((current) => ({ ...current, platforms: update(current.platforms) }));
  }
  return /* @__PURE__ */ import_react2.default.createElement("form", { id: "so-review-form", onSubmit }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-table-overflow", tabIndex: 0, role: "region", "aria-label": "Brief \u6838\u5BF9\u8868" }, /* @__PURE__ */ import_react2.default.createElement("table", { className: "so-table so-review" }, /* @__PURE__ */ import_react2.default.createElement("thead", null, /* @__PURE__ */ import_react2.default.createElement("tr", null, /* @__PURE__ */ import_react2.default.createElement("th", null, "\u9700\u6C42\u5B57\u6BB5"), /* @__PURE__ */ import_react2.default.createElement("th", null, "\u5BA2\u6237\u9700\u6C42"), /* @__PURE__ */ import_react2.default.createElement("th", null, "\u51FA\u5904"))), /* @__PURE__ */ import_react2.default.createElement("tbody", null, fields.map((definition, index) => {
    const item = review.fields[index];
    return /* @__PURE__ */ import_react2.default.createElement("tr", { key: definition.id }, /* @__PURE__ */ import_react2.default.createElement("th", { scope: "row" }, /* @__PURE__ */ import_react2.default.createElement("small", null, definition.group), definition.label), /* @__PURE__ */ import_react2.default.createElement("td", null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-brief-editor" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-brief-measure", "aria-hidden": "true" }, item.value || definition.question, "\u200B"), /* @__PURE__ */ import_react2.default.createElement(
      "textarea",
      {
        "aria-label": definition.label,
        rows: "1",
        maxLength: maxBriefFieldLength,
        value: item.value,
        placeholder: definition.question,
        onChange: (event) => changeField(index, { value: event.target.value })
      }
    ))), /* @__PURE__ */ import_react2.default.createElement("td", null, /* @__PURE__ */ import_react2.default.createElement(BriefEvidence, { field: item })));
  })))), /* @__PURE__ */ import_react2.default.createElement("h3", null, "\u786E\u8BA4\u62A5\u4EF7\u8303\u56F4"), /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted" }, "\u672C\u6B21\u586B\u5199\u7684\u62A5\u4EF7\u8303\u56F4\u968F Brief \u4E00\u8D77\u4FDD\u5B58\u3002\u62A5\u4EF7\u53EA\u8BFB\u53D6\u8FD9\u4EFD\u4EBA\u5DE5\u786E\u8BA4\u7684\u7248\u672C\u3002"), review.platforms.map((scope) => {
    const change = (patch) => changeScopes((current) => current.map((entry) => entry.platform === scope.platform ? { ...entry, ...patch } : entry));
    const numeric = (name, value, max, save) => /* @__PURE__ */ import_react2.default.createElement("label", null, name, /* @__PURE__ */ import_react2.default.createElement(
      "input",
      {
        type: "number",
        min: "1",
        max,
        value: value ?? "",
        onChange: (event) => save(numberOrNull(event.target.value))
      }
    ));
    return /* @__PURE__ */ import_react2.default.createElement("section", { className: "so-scope-platform", key: scope.platform }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-section-title" }, /* @__PURE__ */ import_react2.default.createElement("strong", null, platforms[scope.platform]), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => changeScopes((current) => current.filter((entry) => entry.platform !== scope.platform)) }, "\u79FB\u9664\u6B64\u5E73\u53F0")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-scope" }, /* @__PURE__ */ import_react2.default.createElement("label", null, "\u62A5\u4EF7\u8BED\u8A00", /* @__PURE__ */ import_react2.default.createElement("select", { required: true, value: scope.language, onChange: (event) => change({ language: event.target.value }) }, /* @__PURE__ */ import_react2.default.createElement("option", { value: "" }), /* @__PURE__ */ import_react2.default.createElement("option", { value: "zh" }, "\u4E2D\u6587"), /* @__PURE__ */ import_react2.default.createElement("option", { value: "en" }, "\u82F1\u6587"))), /* @__PURE__ */ import_react2.default.createElement("label", null, "\u62A5\u4EF7\u5E01\u79CD", /* @__PURE__ */ import_react2.default.createElement("select", { required: true, value: scope.currency, onChange: (event) => change({ currency: event.target.value }) }, /* @__PURE__ */ import_react2.default.createElement("option", { value: "" }), /* @__PURE__ */ import_react2.default.createElement("option", { value: "USD" }, "USD"), /* @__PURE__ */ import_react2.default.createElement("option", { value: "CNY" }, "CNY"))), numeric("\u8D26\u53F7\u6570", scope.accounts, 1e4, (accounts) => change({ accounts })), numeric("\u8FD0\u8425\u6708\u6570", scope.months, 120, (months) => change({ months })), /* @__PURE__ */ import_react2.default.createElement("label", null, "\u8D26\u53F7\u72B6\u6001", /* @__PURE__ */ import_react2.default.createElement("select", { value: scope.accountSetup, onChange: (event) => change({ accountSetup: event.target.value }) }, /* @__PURE__ */ import_react2.default.createElement("option", { value: "unknown" }), /* @__PURE__ */ import_react2.default.createElement("option", { value: "existing" }, "\u6CBF\u7528\u73B0\u6709\u8D26\u53F7"), /* @__PURE__ */ import_react2.default.createElement("option", { value: "new" }, "\u65B0\u5EFA\u8D26\u53F7"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-scope-options" }, /* @__PURE__ */ import_react2.default.createElement("label", null, /* @__PURE__ */ import_react2.default.createElement("input", { type: "checkbox", checked: scope.certification, onChange: (event) => change({ certification: event.target.checked }) }), "\u9700\u8981\u5E73\u53F0\u8BA4\u8BC1"), /* @__PURE__ */ import_react2.default.createElement("label", null, /* @__PURE__ */ import_react2.default.createElement("input", { type: "checkbox", checked: scope.boost, onChange: (event) => change({ boost: event.target.checked }) }), "\u9700\u8981\u5185\u5BB9\u52A0\u70ED"))), /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted" }, "\u6BCF\u6708\u5236\u4F5C\u603B\u91CF"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-scope" }, Object.entries(contentTypes).map(([code, definition]) => /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, { key: code }, numeric(
      `${definition.label}\uFF08${definition.unit}\uFF09`,
      scope.quantities[code],
      1e4,
      (count) => change({ quantities: { ...scope.quantities, [code]: count } })
    )))));
  }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions" }, /* @__PURE__ */ import_react2.default.createElement("select", { className: "so-add-platform", "aria-label": "\u6DFB\u52A0\u62A5\u4EF7\u5E73\u53F0", value: "", disabled: !availablePlatforms.length, onChange: (event) => {
    const platform = event.target.value;
    changeScopes((current) => [...current, newPlatformScope(platform)]);
  } }, /* @__PURE__ */ import_react2.default.createElement("option", { value: "", disabled: true }, "\u6DFB\u52A0\u62A5\u4EF7\u5E73\u53F0"), availablePlatforms.map(([id, name]) => /* @__PURE__ */ import_react2.default.createElement("option", { key: id, value: id }, name)))));
}
function SavedBrief({ confirmation }) {
  return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, confirmation.templateName && /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted so-template-name" }, "\u6A21\u677F \xB7 ", confirmation.templateName), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-table-overflow", tabIndex: 0, role: "region", "aria-label": "Brief \u786E\u8BA4\u660E\u7EC6" }, /* @__PURE__ */ import_react2.default.createElement("table", { className: "so-table so-review" }, /* @__PURE__ */ import_react2.default.createElement("thead", null, /* @__PURE__ */ import_react2.default.createElement("tr", null, /* @__PURE__ */ import_react2.default.createElement("th", null, "\u9700\u6C42\u5B57\u6BB5"), /* @__PURE__ */ import_react2.default.createElement("th", null, "\u5BA2\u6237\u9700\u6C42"), /* @__PURE__ */ import_react2.default.createElement("th", null, "\u51FA\u5904"))), /* @__PURE__ */ import_react2.default.createElement("tbody", null, confirmation.fields.map((item) => /* @__PURE__ */ import_react2.default.createElement("tr", { key: item.id }, /* @__PURE__ */ import_react2.default.createElement("th", { scope: "row" }, /* @__PURE__ */ import_react2.default.createElement("small", null, item.group), item.label), /* @__PURE__ */ import_react2.default.createElement("td", { className: "so-brief-value" }, item.value || /* @__PURE__ */ import_react2.default.createElement("span", { className: "so-empty" }, "\u2014")), /* @__PURE__ */ import_react2.default.createElement("td", null, /* @__PURE__ */ import_react2.default.createElement(BriefEvidence, { field: item }))))))), Array.isArray(confirmation.quoteScope) && /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("h3", null, "\u5DF2\u786E\u8BA4\u7684\u62A5\u4EF7\u8303\u56F4"), confirmation.quoteScope.length ? /* @__PURE__ */ import_react2.default.createElement("ul", null, confirmation.quoteScope.map((scope) => {
    const services = Object.entries(scope.quantities).map(([key, count]) => `\u6BCF\u6708 ${count}${contentTypes[key].unit}${contentTypes[key].label}`);
    return /* @__PURE__ */ import_react2.default.createElement("li", { key: scope.platform }, [
      platforms[scope.platform],
      { zh: "\u4E2D\u6587", en: "\u82F1\u6587" }[scope.language],
      scope.currency,
      scope.accounts != null && `${scope.accounts} \u4E2A\u8D26\u53F7`,
      scope.months != null && `${scope.months} \u4E2A\u6708`,
      ...services
    ].filter(Boolean).join(" \xB7 "));
  })) : /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted" }, "\u672C\u7248\u8FD8\u6CA1\u6709\u786E\u8BA4\u62A5\u4EF7\u5E73\u53F0\u3002")));
}
function FeishuAuthorization({ status, purpose, onRetry, onCancel }) {
  const config = status.state === "setup-link" || status.step === "setup";
  const read = purpose === "read";
  const wiki = purpose === "wiki";
  const title = config ? "\u914D\u7F6E\u98DE\u4E66\u5E94\u7528" : status.state === "authorize-link" || status.step === "authorize" ? wiki ? "\u6388\u6743\u8BFB\u53D6\u77E5\u8BC6\u5E93" : read ? "\u6388\u6743\u8BFB\u53D6\u6A21\u677F" : "\u6388\u6743\u5BFC\u51FA\u62A5\u4EF7" : "\u8FDE\u63A5\u98DE\u4E66";
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-feishu-flow", "aria-live": "polite" }, /* @__PURE__ */ import_react2.default.createElement("strong", null, title), status.url ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-feishu-auth" }, status.qr && /* @__PURE__ */ import_react2.default.createElement("img", { src: status.qr, width: "116", height: "116", alt: config ? "\u5E94\u7528\u914D\u7F6E\u4E8C\u7EF4\u7801" : "\u98DE\u4E66\u6388\u6743\u4E8C\u7EF4\u7801" }), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("a", { className: "so-button", href: status.url, target: "_blank", rel: "noreferrer" }, config ? "\u6253\u5F00\u98DE\u4E66\u914D\u7F6E\u9875" : "\u6253\u5F00\u98DE\u4E66\u6743\u9650\u6388\u6743\u9875"), /* @__PURE__ */ import_react2.default.createElement("p", null, config ? "\u98DE\u4E66\u663E\u793A\u300C\u914D\u7F6E\u6210\u529F\u300D\u540E\uFF0C\u56DE\u5230\u63D2\u4EF6\u7EE7\u7EED\u6388\u6743\u3002" : wiki ? "\u8BF7\u5728\u98DE\u4E66\u786E\u8BA4\u77E5\u8BC6\u5E93\u8BFB\u53D6\u6743\u9650\uFF0C\u518D\u8FD4\u56DE\u8FD9\u91CC\u8BFB\u53D6\u8868\u683C\u3002" : read ? "\u5728\u98DE\u4E66\u6388\u4E88\u5BFC\u51FA\u4E91\u6587\u6863\u6743\u9650\uFF0C\u8FD4\u56DE\u540E\u5373\u53EF\u8BFB\u53D6\u8868\u683C\u94FE\u63A5\u3002" : "\u5728\u98DE\u4E66\u786E\u8BA4\u4E0A\u4F20\u548C\u5BFC\u5165\u4E91\u6587\u6863\u6743\u9650\uFF0C\u5B8C\u6210\u540E\u8FD9\u91CC\u4F1A\u66F4\u65B0\u3002"))) : null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-feishu-actions" }, status.url && /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "so-text-button", onClick: onRetry }, "\u91CD\u65B0\u83B7\u53D6\u94FE\u63A5"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "so-text-button", onClick: onCancel }, "\u53D6\u6D88")));
}
function FeishuPanel({ status, connecting, onExport, onReconfigure, onRetry, onCancel, quote }) {
  const result = quoteFeishuResult(quote);
  const openLink = result?.state === "complete" ? /* @__PURE__ */ import_react2.default.createElement("a", { className: "so-button", href: result.url, target: "_blank", rel: "noreferrer" }, "\u6253\u5F00\u98DE\u4E66\u62A5\u4EF7\u8868") : null;
  if (connecting) return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, openLink, /* @__PURE__ */ import_react2.default.createElement(FeishuAuthorization, { status, purpose: "export", onRetry, onCancel }));
  const ready = status?.state === "ready";
  const sameAccount = ready && status.profile && status.profile === result?.profile;
  const pending = result?.state === "pending" && sameAccount;
  const canExportAgain = openLink && ready && status.profile && !sameAccount;
  return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, openLink ?? /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: onExport }, pending ? "\u67E5\u770B\u98DE\u4E66\u5BFC\u5165\u8FDB\u5EA6" : "\u5BFC\u51FA\u5230\u98DE\u4E66\u6587\u6863"), status && status.state !== "setup" && status.state !== "missing" && /* @__PURE__ */ import_react2.default.createElement("details", { className: "so-feishu-menu" }, /* @__PURE__ */ import_react2.default.createElement("summary", { className: "so-button", "aria-label": "\u66F4\u591A\u98DE\u4E66\u64CD\u4F5C", title: "\u66F4\u591A\u98DE\u4E66\u64CD\u4F5C" }, "\u22EF"), /* @__PURE__ */ import_react2.default.createElement("div", null, canExportAgain && /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: (event) => {
    event.currentTarget.closest("details").open = false;
    onExport();
  } }, "\u7528\u5F53\u524D\u8D26\u53F7\u5BFC\u51FA"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: (event) => {
    event.currentTarget.closest("details").open = false;
    onReconfigure();
  } }, "\u5207\u6362\u98DE\u4E66\u8D26\u53F7"))), ready && /* @__PURE__ */ import_react2.default.createElement("small", { className: "so-muted", role: "status" }, "\u98DE\u4E66\u5DF2\u8FDE\u63A5"), ["error", "missing"].includes(status?.state) && /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted so-feishu-error", role: "status" }, status.message));
}
function QuotePanel({
  quote,
  rows,
  setRows,
  confirmation,
  isLatest,
  library,
  make,
  save,
  download,
  feishuPanel,
  view,
  setView,
  openBrief,
  openLibrary
}) {
  const [addPlatform, setAddPlatform] = (0, import_react2.useState)("");
  const [choices, setChoices] = (0, import_react2.useState)({});
  const [newService, setNewService] = (0, import_react2.useState)("");
  if (!confirmation) return /* @__PURE__ */ import_react2.default.createElement("section", { className: "so-card" }, /* @__PURE__ */ import_react2.default.createElement("h2", null, "\u751F\u6210\u62A5\u4EF7\u8349\u7A3F"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-requirements" }, /* @__PURE__ */ import_react2.default.createElement("p", null, "\u8BF7\u5148\u6838\u5BF9\u5BA2\u6237\u9700\u6C42\u548C\u62A5\u4EF7\u8303\u56F4\uFF0C\u518D\u4FDD\u5B58 Brief \u786E\u8BA4\u7248\u3002"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: openBrief }, "\u524D\u5F80 Brief \u62C6\u89E3")));
  const scopes = Array.isArray(confirmation.quoteScope) ? confirmation.quoteScope : [];
  if (!quote) {
    const candidates = scopes.map((scope) => {
      const options = availablePackages(library, scope);
      const suggested = recommendPackage(options, scope);
      const previous = choices[scope.platform];
      const selected = previous === "" || options.some((option) => option.key === previous) ? previous : suggested;
      return { scope, options, selected };
    });
    const needsPackage = candidates.some((entry) => entry.options.length && !entry.selected);
    return /* @__PURE__ */ import_react2.default.createElement("section", { className: "so-card" }, /* @__PURE__ */ import_react2.default.createElement("h2", null, "\u751F\u6210\u62A5\u4EF7\u8349\u7A3F"), !isLatest ? /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-requirements" }, "\u8BF7\u5207\u6362\u5230\u6700\u65B0\u7684 Brief \u786E\u8BA4\u7248\u3002") : !scopes.length ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-requirements" }, /* @__PURE__ */ import_react2.default.createElement("p", null, "\u8BF7\u5148\u5728 Brief \u786E\u8BA4\u7248\u4E2D\u52A0\u5165\u62A5\u4EF7\u5E73\u53F0\u5E76\u4FDD\u5B58\u3002"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: openBrief }, "\u524D\u5F80 Brief \u62C6\u89E3")) : /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, candidates.map(({ scope, options, selected }) => {
      const services = Object.entries(scope.quantities ?? {}).flatMap(([type, quantity]) => {
        const service = contentTypes[type];
        return service && quantity != null ? [`${service.label} ${quantity} ${service.unit}`] : [];
      });
      return /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-scope-platform so-package-choice", key: scope.platform }, /* @__PURE__ */ import_react2.default.createElement("strong", null, platforms[scope.platform], " \xB7 ", scope.language === "zh" ? "\u4E2D\u6587" : "\u82F1\u6587", " \xB7 ", scope.currency), options.length ? /* @__PURE__ */ import_react2.default.createElement("label", null, "\u4EF7\u5361\u5957\u9910", /* @__PURE__ */ import_react2.default.createElement(
        "select",
        {
          "aria-label": `${platforms[scope.platform]}\u4EF7\u5361\u5957\u9910`,
          value: selected,
          onChange: (event) => setChoices((previous) => ({ ...previous, [scope.platform]: event.target.value }))
        },
        /* @__PURE__ */ import_react2.default.createElement("option", { value: "" }, "\u8BF7\u9009\u62E9"),
        options.map((pack) => /* @__PURE__ */ import_react2.default.createElement("option", { key: pack.key, value: pack.key }, pack.name))
      )) : /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted" }, "\u6682\u65E0\u5339\u914D\u4EF7\u5361\uFF0C\u53EF\u4EE5\u5148\u751F\u6210\u8349\u7A3F\u5E76\u624B\u586B\u5355\u4EF7\u3002 ", /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "so-text-button", onClick: openLibrary }, "\u67E5\u770B\u8D44\u6599\u5E93")), /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-brief-quantity" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "so-muted" }, "Brief V", confirmation.version, " \u5DF2\u786E\u8BA4"), services.length ? services.join("\u3001") : "\u672A\u586B\u5199\u670D\u52A1\u6570\u91CF"));
    }), /* @__PURE__ */ import_react2.default.createElement(
      ActionWithHint,
      {
        type: "button",
        className: "so-primary",
        hintId: "so-quote-package-hint",
        hint: needsPackage && "\u8BF7\u4E3A\u6709\u5339\u914D\u4EF7\u5361\u7684\u5E73\u53F0\u9009\u4E00\u4E2A\u5957\u9910\u3002",
        onClick: () => make(Object.fromEntries(candidates.map((entry) => [entry.scope.platform, entry.selected])))
      },
      "\u751F\u6210\u62A5\u4EF7\u8349\u7A3F"
    )));
  }
  const displayed = rows ?? quote.rows.map((row) => {
    if (row.description !== void 0 || !row.origin) return row;
    const ref = quote.references?.find((entry) => entry.platform === row.platform);
    const pack = library.find((item) => item.id === ref?.templateId)?.packages.find((entry) => entry.sheet === ref.sheet && entry.name === ref.package);
    const original = pack?.rows.find((entry) => entry.address === row.origin.cell);
    const description = original?.description ?? "";
    const note = description && row.note.startsWith(description) ? row.note.slice(description.length).trim() : row.note;
    return { ...row, description, note };
  });
  const currencies = [...new Set(displayed.map((row) => row.currency ?? "USD"))];
  const pending = quoteTotals(displayed).pending;
  function update(id, delta) {
    setRows((current) => current.map((item) => item.id === id ? { ...item, ...delta } : item));
  }
  const groups = /* @__PURE__ */ new Map();
  displayed.forEach((row, index) => {
    const key = `${row.platform ?? ""}/${row.currency ?? "USD"}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ item: row, index });
  });
  return /* @__PURE__ */ import_react2.default.createElement("section", { className: "so-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-section-title so-quote-title" }, /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("h2", null, "\u62A5\u4EF7\u8349\u7A3F"), /* @__PURE__ */ import_react2.default.createElement("p", { className: "so-muted" }, "Brief V", confirmation.version)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-total" }, /* @__PURE__ */ import_react2.default.createElement("span", null, pending ? "\u5DF2\u5B9A\u4EF7\u5C0F\u8BA1" : "\u5408\u8BA1"), currencies.map((currency) => /* @__PURE__ */ import_react2.default.createElement("strong", { key: currency }, currencyValue(
    quoteTotals(displayed.filter((row) => (row.currency ?? "USD") === currency)).total,
    currency
  ))), pending > 0 && /* @__PURE__ */ import_react2.default.createElement("small", null, pending, " \u9879\u5F85\u8865"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: rows ? "so-quote-toolbar so-sticky-actions" : "so-quote-toolbar" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions so-quote-actions" }, rows ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => {
    setRows(null);
    setNewService("");
  } }, "\u53D6\u6D88\u7F16\u8F91"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "so-primary", disabled: !rows.length, onClick: save }, "\u4FDD\u5B58\u62A5\u4EF7")) : /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-view-switch", role: "group", "aria-label": "\u62A5\u4EF7\u89C6\u56FE" }, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", "aria-pressed": view === "table", onClick: () => setView("table") }, "\u8868\u683C"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", "aria-pressed": view === "cards", onClick: () => setView("cards") }, "\u5361\u7247")), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => {
    setNewService("");
    setRows(displayed);
  } }, "\u7F16\u8F91\u62A5\u4EF7"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "so-primary", onClick: download }, "\u5BFC\u51FA Excel"), feishuPanel))), rows || view === "cards" ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-quote-groups" }, [...groups].map(([key, services]) => {
    const { platform, currency = "USD" } = services[0].item;
    return /* @__PURE__ */ import_react2.default.createElement("section", { key, className: "so-quote-group" }, /* @__PURE__ */ import_react2.default.createElement("h3", null, [platforms[platform], currency].filter(Boolean).join(" \xB7 ")), /* @__PURE__ */ import_react2.default.createElement("div", { className: rows ? "so-quote-edit-list" : "so-quote-cards" }, services.map(({ item, index }) => /* @__PURE__ */ import_react2.default.createElement(
      QuoteLine,
      {
        key: item.id,
        item,
        index,
        autofocus: item.id === newService,
        update: rows ? (patch) => update(item.id, patch) : void 0,
        remove: () => setRows((current) => current.filter((row) => row.id !== item.id))
      }
    ))));
  })) : /* @__PURE__ */ import_react2.default.createElement(QuoteTable, { rows: displayed }), rows && /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-actions" }, scopes.length > 1 && /* @__PURE__ */ import_react2.default.createElement("select", { "aria-label": "\u65B0\u589E\u670D\u52A1\u6240\u5C5E\u5E73\u53F0", value: addPlatform, onChange: (event) => setAddPlatform(event.target.value) }, /* @__PURE__ */ import_react2.default.createElement("option", { value: "" }, "\u9009\u62E9\u5E73\u53F0"), scopes.map((scope) => /* @__PURE__ */ import_react2.default.createElement("option", { key: scope.platform, value: scope.platform }, platforms[scope.platform]))), /* @__PURE__ */ import_react2.default.createElement("button", { disabled: rows.length >= 60 || scopes.length > 1 && !addPlatform, onClick: () => {
    const scope = scopes.find((entry) => entry.platform === addPlatform) ?? scopes[0];
    const id = crypto.randomUUID();
    setRows((current) => [...current, {
      id,
      platform: scope?.platform,
      currency: scope?.currency ?? "USD",
      name: "",
      description: "",
      unit: "\u9879",
      frequency: "once",
      quantity: null,
      months: 1,
      unitPrice: null,
      note: ""
    }]);
    setNewService(id);
  } }, "\uFF0B \u6DFB\u52A0\u81EA\u5B9A\u4E49\u670D\u52A1")));
}
function QuoteTable({ rows }) {
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-table-overflow so-quote-scroll", tabIndex: 0, role: "region", "aria-label": "\u62A5\u4EF7\u660E\u7EC6" }, /* @__PURE__ */ import_react2.default.createElement("table", { className: "so-table so-quote-table" }, /* @__PURE__ */ import_react2.default.createElement("thead", null, /* @__PURE__ */ import_react2.default.createElement("tr", null, ["\u670D\u52A1\u7C7B\u578B", "\u670D\u52A1\u5185\u5BB9", "\u5355\u4F4D", "\u6536\u8D39\u5468\u671F", "\u6570\u91CF", "\u8BA1\u8D39\u6B21\u6570", "\u5355\u4EF7", "\u603B\u4EF7", "\u5907\u6CE8"].map((label) => /* @__PURE__ */ import_react2.default.createElement("th", { key: label, scope: "col" }, label)))), /* @__PURE__ */ import_react2.default.createElement("tbody", null, rows.map((item) => {
    const currency = item.currency ?? "USD";
    const amount = lineTotal(item);
    return /* @__PURE__ */ import_react2.default.createElement("tr", { key: item.id }, /* @__PURE__ */ import_react2.default.createElement("th", { scope: "row" }, item.name, item.platform && /* @__PURE__ */ import_react2.default.createElement("small", null, platforms[item.platform], " \xB7 ", currency)), /* @__PURE__ */ import_react2.default.createElement("td", null, item.description || "\u2014"), /* @__PURE__ */ import_react2.default.createElement("td", null, item.unit), /* @__PURE__ */ import_react2.default.createElement("td", null, item.frequency === "once" ? "\u4E00\u6B21\u6027" : "\u6309\u6708"), /* @__PURE__ */ import_react2.default.createElement("td", null, item.quantity ?? "\u5F85\u8865"), /* @__PURE__ */ import_react2.default.createElement("td", null, item.months ?? "\u5F85\u8865"), /* @__PURE__ */ import_react2.default.createElement("td", null, item.unitPrice == null ? "\u5F85\u8865" : currencyValue(item.unitPrice, currency)), /* @__PURE__ */ import_react2.default.createElement("td", null, amount === null ? "\u5F85\u8865" : currencyValue(amount, currency)), /* @__PURE__ */ import_react2.default.createElement("td", null, item.note || "\u2014"));
  }))));
}
function QuoteTextInput({ value, onChange, maxLength, label, autofocus }) {
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-brief-editor" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-brief-measure", "aria-hidden": "true" }, value, "\u200B"), /* @__PURE__ */ import_react2.default.createElement("textarea", { "aria-label": label, autoFocus: autofocus, rows: "1", maxLength, value, onChange }));
}
function QuoteLine({ item, index, update, remove, autofocus }) {
  const label = `\u7B2C ${index + 1} \u9879`;
  const count = lineTotal(item);
  const currency = item.currency ?? "USD";
  const number = (key, title, min, max, step = 1) => /* @__PURE__ */ import_react2.default.createElement(
    "input",
    {
      type: "number",
      "aria-label": label + title,
      value: item[key] ?? "",
      min,
      max,
      step,
      placeholder: "\u5F85\u8865",
      onChange: (event) => update({ [key]: numberOrNull(event.target.value) })
    }
  );
  const frequency = item.frequency === "once" ? "\u4E00\u6B21\u6027" : "\u6309\u6708";
  const fields = [
    ["\u5355\u4F4D", update ? /* @__PURE__ */ import_react2.default.createElement(
      "input",
      {
        "aria-label": label + "\u5355\u4F4D",
        value: item.unit,
        maxLength: "30",
        onChange: (event) => update({ unit: event.target.value })
      }
    ) : item.unit],
    ["\u6536\u8D39\u5468\u671F", update ? /* @__PURE__ */ import_react2.default.createElement("select", { "aria-label": label + "\u6536\u8D39\u5468\u671F", value: item.frequency, onChange: (event) => update({ frequency: event.target.value, months: event.target.value === "once" ? 1 : null }) }, /* @__PURE__ */ import_react2.default.createElement("option", { value: "once" }, "\u4E00\u6B21\u6027"), /* @__PURE__ */ import_react2.default.createElement("option", { value: "monthly" }, "\u6309\u6708")) : frequency],
    ["\u6570\u91CF", update ? number("quantity", "\u6570\u91CF", 1, 1e4) : item.quantity ?? "\u5F85\u8865"],
    ["\u8BA1\u8D39\u6B21\u6570", update && item.frequency === "monthly" ? number("months", "\u8BA1\u8D39\u6B21\u6570", 1, 120) : item.months ?? "\u5F85\u8865"],
    ["\u5355\u4EF7", update ? number("unitPrice", "\u5355\u4EF7", 0, 1e6, 0.01) : item.unitPrice === null ? "\u5F85\u8865" : currencyValue(item.unitPrice, currency)]
  ];
  return /* @__PURE__ */ import_react2.default.createElement("article", { className: "so-quote-line", "aria-label": item.name || label }, /* @__PURE__ */ import_react2.default.createElement("header", { className: "so-quote-line-head" }, update ? /* @__PURE__ */ import_react2.default.createElement(
    QuoteTextInput,
    {
      label: label + "\u670D\u52A1\u9879",
      value: item.name,
      maxLength: 120,
      autofocus,
      onChange: (event) => update({ name: event.target.value.replace(/\r?\n/g, " ") })
    }
  ) : /* @__PURE__ */ import_react2.default.createElement("strong", null, item.name), /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-quote-line-amount" }, /* @__PURE__ */ import_react2.default.createElement("strong", { className: count === null ? "so-muted" : "", "aria-label": count === null ? void 0 : "\u603B\u4EF7" }, count === null ? "\u5F85\u8865" : currencyValue(count, currency)), update && /* @__PURE__ */ import_react2.default.createElement("button", { className: "so-text-button", type: "button", onClick: remove, "aria-label": `\u79FB\u9664${label}` }, "\u79FB\u9664"))), /* @__PURE__ */ import_react2.default.createElement("dl", { className: "so-quote-metrics" }, fields.map(([title, value]) => /* @__PURE__ */ import_react2.default.createElement("div", { key: title }, /* @__PURE__ */ import_react2.default.createElement("dt", null, title), /* @__PURE__ */ import_react2.default.createElement("dd", { title: !update && title === "\u5355\u4EF7" && item.origin ? `\u4EF7\u5361\u5355\u4EF7\u4F4D\u7F6E ${item.origin.cell}` : void 0 }, value)))), (update || item.description || item.note) && /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-quote-text" }, [["description", "\u670D\u52A1\u5185\u5BB9"], ["note", "\u5907\u6CE8"]].map(([key, title]) => {
    const value = item[key] ?? "";
    return (update || value) && /* @__PURE__ */ import_react2.default.createElement("div", { key }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "so-muted" }, title), update ? /* @__PURE__ */ import_react2.default.createElement(
      QuoteTextInput,
      {
        label: label + title,
        maxLength: 2e3,
        value,
        onChange: (event) => update({ [key]: event.target.value })
      }
    ) : /* @__PURE__ */ import_react2.default.createElement("p", null, value));
  })));
}
function Icon({ size }) {
  return /* @__PURE__ */ import_react2.default.createElement(
    "svg",
    {
      "aria-hidden": "true",
      width: size || 20,
      height: size || 20,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.65",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    /* @__PURE__ */ import_react2.default.createElement("rect", { x: "3", y: "5", width: "18", height: "14", rx: "3" }),
    /* @__PURE__ */ import_react2.default.createElement("path", { d: "M7 10h10M7 14h6" })
  );
}
var inject = ["slots"];
function apply(ctx) {
  ctx.slots.inject("main", () => ctx.slots.register({ name: "main", key: panel }, Workspace));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: panel,
    order: 8,
    label: () => "\u793E\u5A92\u8FD0\u8425"
  }, Icon));
}
return module.exports;}});
