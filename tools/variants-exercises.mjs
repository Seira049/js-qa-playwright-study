// Answers a learner might type for each ```exercise, and whether the book should accept them.
// Most are made by changing the book's own solution (mut(chapter, title, [from, to], ...)),
// so they follow the solution when it changes. Merged into VARIANTS by variants.mjs.
import { mut } from "./lib.mjs";
const ok = (label, code) => ({ label, pass: true, code });
const no = (label, code) => ({ label, pass: false, code });

export const EXERCISE_VARIANTS = {
  "checkpoint-1": {
    "Run report module": (() => {
      const T = "Run report module";
      return [
        ok("summarize counts with filter", mut("checkpoint-1", T, ["  for (const r of results) counts[r.status]++;\n", '  counts.passed = results.filter((r) => r.status === "passed").length;\n  counts.failed = results.filter((r) => r.status === "failed").length;\n  counts.skipped = results.filter((r) => r.status === "skipped").length;\n'])),
        ok("failedTitles uses a plain sort()", mut("checkpoint-1", T, [".toSorted((a, b) => a.localeCompare(b))", ".sort()"])),
        no("formatDuration rounds down", mut("checkpoint-1", T, ["(ms / 1000).toFixed(1)", "Math.floor(ms / 100) / 10"])),
        no("buildReport does not throw for an empty list", mut("checkpoint-1", T, ['  if (results.length === 0) throw new Error("No results");\n', ""])),
        no("slowest finds the shortest test", mut("checkpoint-1", T, ["r.durationMs > best.durationMs", "r.durationMs < best.durationMs"])),
        no("slowest keeps the last of a tie", mut("checkpoint-1", T, ["r.durationMs > best.durationMs", "r.durationMs >= best.durationMs"])),
        ok("summarize with the keys in another order", mut("checkpoint-1", T, ["const counts = { total: results.length, passed: 0, failed: 0, skipped: 0 };", "const counts = { skipped: 0, failed: 0, passed: 0, total: results.length };"])),
        no("failedTitles is not sorted", mut("checkpoint-1", T, ["\n    .toSorted((a, b) => a.localeCompare(b))", ""])),
        no("failedTitles sorts the caller's array", mut("checkpoint-1", T, ["  return results\n    .filter", "  results.sort((a, b) => a.title.localeCompare(b.title));\n  return results\n    .filter"])),
      ];
    })(),
  },
  "checkpoint-2": {
    "Typed order loader": (() => {
      const T = "Typed order loader";
      return [
        ok("revenue with reduce-free loop and Math.round per status", mut("checkpoint-2", T, ["  for (const s of STATUSES) totals[s] = Math.round(totals[s] * 100) / 100;\n", "  for (const s of STATUSES) totals[s] = Number(totals[s].toFixed(2));\n"])),
        ok("latestOrder with sort", mut("checkpoint-2", T, [
          "  let latest: Order | undefined;\n  for (const o of orders) {\n    if (!latest || new Date(o.createdAt).getTime() > new Date(latest.createdAt).getTime()) latest = o;\n  }\n  return latest;\n",
          "  return orders.toSorted((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];\n"])),
        no("isOrder accepts any status string", mut("checkpoint-2", T, ["(STATUSES as readonly string[]).includes(v.status) &&\n    ", ""])),
        no("isOrder is only typed as boolean", mut("checkpoint-2", T, ["export function isOrder(value: unknown): value is Order {", "export function isOrder(value: unknown): boolean {"])),
        no("isOrder is not exported", mut("checkpoint-2", T, ["export function isOrder", "function isOrder"])),
        ok("revenue accumulator in another key order", mut("checkpoint-2", T, ["{ paid: 0, pending: 0, cancelled: 0 }", "{ cancelled: 0, pending: 0, paid: 0 }"])),
        ok("type guard with another parameter name", mut("checkpoint-2", T, ["export function isOrder(value: unknown): value is Order {", "export function isOrder(input: unknown): input is Order {\n  const value = input;"])),
        ok("export{ } written without a space", mut("checkpoint-2", T, ["export function isOrder", "function isOrder"], ["export const STATUSES =", "export{ isOrder };\nexport const STATUSES ="])),
        no("isOrder is boolean; a decoy interface method has the predicate", mut("checkpoint-2", T, ["export function isOrder(value: unknown): value is Order {", "export interface DecoyGuard { isOrder(value: unknown): value is Order; }\nexport function isOrder(value: unknown): boolean {"])),
        no("isOrder is boolean; another function has the predicate", mut("checkpoint-2", T, ["export function isOrder(value: unknown): value is Order {", "export function isOrder(value: unknown): boolean {"], ["export function parseOrders", "function check(value: unknown): value is Order { return isOrder(value); }\nexport function parseOrders"])),
        ok("isOrder as an arrow function", mut("checkpoint-2", T, ["export function isOrder(value: unknown): value is Order {", "export const isOrder = (value: unknown): value is Order => {"])),
        ok("types exported with export type { }", mut("checkpoint-2", T, ["export type Status =", "type Status ="], ["export interface Order", "interface Order"], ["export const STATUSES =", "export type { Status, Order };\nexport const STATUSES ="])),
        no("isOrder accepts a createdAt that is not a date", mut("checkpoint-2", T, ["typeof v.createdAt === \"string\" &&\n    !Number.isNaN(new Date(v.createdAt).getTime())", "typeof v.createdAt === \"string\""])),
        no("revenue is not rounded", mut("checkpoint-2", T, ["  for (const s of STATUSES) totals[s] = Math.round(totals[s] * 100) / 100;\n", ""])),
        no("customers not sorted", mut("checkpoint-2", T, [".toSorted()", ""])),
        no("ValidationError index is off by one", mut("checkpoint-2", T, ["throw new ValidationError(index);", "throw new ValidationError(index + 1);"])),
        no("required names exported only under other names", mut("checkpoint-2", T, ["export function isOrder", "function isOrder"], ["export function parseOrders", "function parseOrders"], ["export const STATUSES =", "export { isOrder as hiddenIsOrder, parseOrders as hiddenParseOrders };\nexport const STATUSES ="])),
      ];
    })(),
  },
  "js-01": {
    "Print a test run summary": [
      ok("single quotes", "console.log('Test run started');\nconsole.log('Passed:', 5);\nconsole.log('Run finished');\n"),
      no("label and number joined in one string", 'console.log("Test run started");\nconsole.log("Passed: 5");\nconsole.log("Run finished");\n'),
      no("typo not fixed", 'console.log("Test run started");\nconsole.log("Passed:", 5);\nconsole.log("Run finished");\nconsol.log("x");\n'),
      no("last line missing", 'console.log("Test run started");\nconsole.log("Passed:", 5);\n'),
    ],
  },
  "js-02": {
    "Store some test settings": (() => {
      const T = "Store some test settings";
      return [
        ok("attempts++", mut("js-02", T, ["attempts = 1;", "attempts++;"])),
        ok("null | string", mut("js-02", T, ["string | null", "null | string"])),
        no("maxRetries declared with let", mut("js-02", T, ["const maxRetries = 3;", "let maxRetries = 3;"])),
        no("attempts starts at 1", mut("js-02", T, ["let attempts = 0;\nattempts = 1;", "let attempts = 1;"])),
        no("price typed in", mut("js-02", T, ["const price = Number(priceText);", "const price = 19.99;"])),
        no("price decoy: Number(priceText) unused", mut("js-02", T, ["const price = Number(priceText);", "Number(priceText);\nconst price = 19.99;"])),
        no("lastError is not null", mut("js-02", T, ["let lastError: string | null = null;", 'let lastError: string | null = "none";'])),
      ];
    })(),
    "Fix the type annotations": [
      ok("annotations removed (inferred)", "const statusCode = 404;\nconst isVisible = false;\nlet userName = \"qa_ana\";\nconsole.log(statusCode, isVisible, userName);\n"),
      ok("annotations fixed", 'const statusCode: number = 404;\nconst isVisible: boolean = false;\nlet userName: string = "qa_ana";\nconsole.log(statusCode, isVisible, userName);\n'),
      no("values changed instead", 'const statusCode: string = "404";\nconst isVisible: number = 0;\nlet userName: boolean = true;\nconsole.log(statusCode, isVisible, userName);\n'),
      no("any everywhere", 'const statusCode: any = 404;\nconst isVisible: any = false;\nlet userName: any = "qa_ana";\nconsole.log(statusCode, isVisible, userName);\n'),
      no("one annotation still wrong", 'const statusCode: number = 404;\nconst isVisible: number = false;\nlet userName: string = "qa_ana";\nconsole.log(statusCode, isVisible, userName);\n'),
    ],
  },
  "js-03": {
    "Evaluate an API response": (() => {
      const T = "Evaluate an API response";
      return [
        ok("<= 299", mut("js-03", T, ["statusCode < 300", "statusCode <= 299"])),
        ok("nickname with explicit null/undefined test", mut("js-03", T, ['nickname ?? "Guest"', 'nickname === null || nickname === undefined ? "Guest" : nickname'])),
        no("size uses ||", mut("js-03", T, ["pageSize ?? 20", "pageSize || 20"])),
        no("isSuccess typed in", mut("js-03", T, ["statusCode >= 200 && statusCode < 300", "true"])),
        no("isSuccess excludes 200", mut("js-03", T, ["statusCode >= 200", "statusCode > 200"])),
        no("displayName typed in", mut("js-03", T, ['nickname ?? "Guest"', '"Guest"'])),
      ];
    })(),
    "Fix the buggy checks": (() => {
      const T = "Fix the buggy checks";
      return [
        ok("!errors.length", mut("js-03", T, ["errors.length === 0", "!errors.length"])),
        ok("errors.length < 1", mut("js-03", T, ["errors.length === 0", "errors.length < 1"])),
        no("idMatches typed in", mut("js-03", T, ["responseId === expectedId", "false"])),
        no("noErrors typed in", mut("js-03", T, ["errors.length === 0", "true"])),
        no("loose ==", mut("js-03", T, ["responseId === expectedId", "responseId == expectedId"])),
        no("noErrors still !errors", mut("js-03", T, ["errors.length === 0", "!errors"])),
      ];
    })(),
  },
  "js-04": {
    "Clean up page text": (() => {
      const T = "Clean up page text";
      return [
        ok("heading with a regex", mut("js-04", T, ["headingText.trim()", 'headingText.replace(/^\\s+|\\s+$/g, "")'])),
        ok("total with parseFloat", mut("js-04", T, ['Number(totalText.replace("Total: $", "").replaceAll(",", ""))', 'parseFloat(totalText.replace(/[^0-9.]/g, ""))'])),
        ok("orderId with [0-9]+", mut("js-04", T, ['confirmationText.match(/ORD-\\d+/)?.[0] ?? ""', 'confirmationText.match(/ORD-[0-9]+/)![0]'])),
        no("orderId typed in (with a decoy match)", mut("js-04", T, ['confirmationText.match(/ORD-\\d+/)?.[0] ?? ""', '(confirmationText.match(/x/), "ORD-88213")'])),
        no("summary typed in (with a template literal)", mut("js-04", T, ["`Order ${orderId}: $${total}`", "`Order ORD-88213: $${2450.5}`"])),
        no("total keeps the comma", mut("js-04", T, ['.replaceAll(",", "")', ""])),
        no("heading not trimmed", mut("js-04", T, ["headingText.trim()", "headingText"])),
      ];
    })(),
    "Case-insensitive check": [
      ok("regex with i", 'const pageText = "  WELCOME BACK, ANA  ";\nconst isWelcome = /welcome/i.test(pageText);\nconsole.log(isWelcome);\n'),
      ok("toUpperCase", 'const pageText = "  WELCOME BACK, ANA  ";\nconst isWelcome = pageText.toUpperCase().includes("WELCOME");\nconsole.log(isWelcome);\n'),
      no("unchanged (case matters)", 'const pageText = "  WELCOME BACK, ANA  ";\nconst isWelcome = pageText.includes("welcome");\nconsole.log(isWelcome);\n'),
      no("typed in", 'const pageText = "  WELCOME BACK, ANA  ";\nconst isWelcome = true; // pageText.toLowerCase()\nconsole.log(isWelcome);\n'),
      no("regex without i", 'const pageText = "  WELCOME BACK, ANA  ";\nconst isWelcome = /welcome/.test(pageText);\nconsole.log(isWelcome);\n'),
    ],
  },
  "js-05": {
    "Check an API response": (() => {
      const T = "Check an API response";
      return [
        ok("destructured map", mut("js-05", T, ["body.users.map((u) => u.email)", "body.users.map(({ email }) => email)"])),
        ok("totalMatches reversed", mut("js-05", T, ["body.total === body.users.length", "body.users.length === body.total"])),
        ok("two filters", mut("js-05", T, ['body.users.filter((u) => u.role === "qa" && u.active).length', 'body.users.filter((u) => u.role === "qa").filter((u) => u.active).length'])),
        no("activeQaCount ignores active", mut("js-05", T, ['u.role === "qa" && u.active', 'u.role === "qa"'])),
        no("totalMatches typed in", mut("js-05", T, ["body.total === body.users.length;", "true; void body.users.length;"])),
        no("allIdsAreNumbers typed in", mut("js-05", T, ['typeof u.id === "number"', "true"])),
        no("adminEmail typed in", mut("js-05", T, ['body.users.find((u) => u.role === "admin")?.email', '"ana@test.io"'])),
      ];
    })(),
    "Build test data without changing the base": (() => {
      const T = "Build test data without changing the base";
      return [
        ok("Object.assign", mut("js-05", T, ['{ ...baseUser, role: "admin" }', 'Object.assign({}, baseUser, { role: "admin" })'])),
        ok("JSON deep copy", mut("js-05", T, ["structuredClone(baseUser)", "JSON.parse(JSON.stringify(baseUser))"])),
        no("editorUser is a shallow copy", mut("js-05", T, ["structuredClone(baseUser)", "{ ...baseUser }"])),
        no("adminUser is the same object", mut("js-05", T, ['{ ...baseUser, role: "admin" }', "baseUser"])),
      ];
    })(),
  },
  "js-06": {
    "Write test helpers": (() => {
      const T = "Write test helpers";
      return [
        ok("formatStatus with switch", mut("js-06", T, ['  if (code === 200) return "OK";\n  if (code === 201) return "Created";\n  return `Status ${code}`;', '  switch (code) {\n    case 200: return "OK";\n    case 201: return "Created";\n    default: return `Status ${code}`;\n  }'])),
        ok("isPositiveNumber rejects NaN explicitly", mut("js-06", T, ['typeof value === "number" && value > 0', 'typeof value === "number" && !Number.isNaN(value) && value > 0'])),
        no("formatStatus has no Created", mut("js-06", T, ['  if (code === 201) return "Created";\n', ""])),
        no("buildProduct returns one shared object", mut("js-06", T, ["const buildProduct = (overrides: { name?: string; price?: number; inStock?: boolean } = {}) => ({\n  name: \"Test Product\",\n  price: 10,\n  inStock: true,\n  ...overrides,\n});", 'const defaults = { name: "Test Product", price: 10, inStock: true };\nconst buildProduct = (overrides: { name?: string; price?: number; inStock?: boolean } = {}) => Object.assign(defaults, overrides);'])),
        no("isPositiveNumber accepts the string 5", mut("js-06", T, ['typeof value === "number" && value > 0', "(value as number) > 0"])),
      ];
    })(),
    "A unique email generator": [
      ok("pre-increment", "function createEmailGenerator(domain) {\n  let n = 0;\n  return () => `user${++n}@${domain}`;\n}\nconst nextEmail = createEmailGenerator(\"test.io\");\nconsole.log(nextEmail(), nextEmail());\n"),
      no("one counter shared by every generator", "let count = 0;\nfunction createEmailGenerator(domain) {\n  return () => {\n    count++;\n    return `user${count}@${domain}`;\n  };\n}\nconst nextEmail = createEmailGenerator(\"test.io\");\nconsole.log(nextEmail(), nextEmail());\n"),
      no("always user1", "function createEmailGenerator(domain) {\n  return () => `user1@${domain}`;\n}\nconst nextEmail = createEmailGenerator(\"test.io\");\nconsole.log(nextEmail(), nextEmail());\n"),
      no("returns the email, not a function", "function createEmailGenerator(domain) {\n  return `user1@${domain}`;\n}\nconst nextEmail = createEmailGenerator(\"test.io\");\nconsole.log(nextEmail);\n"),
    ],
  },
  "js-07": {
    "Classify response times": (() => {
      const T = "Classify response times";
      return [
        ok("ternary chain", mut("js-07", T, ['  if (Number.isNaN(ms) || ms < 0) return "invalid";\n  if (ms < 200) return "fast";\n  if (ms < 1000) return "ok";\n  return "slow";', '  return Number.isNaN(ms) || ms < 0 ? "invalid" : ms < 200 ? "fast" : ms < 1000 ? "ok" : "slow";'])),
        no("200 counts as fast", mut("js-07", T, ["ms < 200", "ms <= 200"])),
        no("NaN not handled", mut("js-07", T, ["Number.isNaN(ms) || ", ""])),
        no("slowCount typed in, loop does nothing", mut("js-07", T, ['let slowCount = 0;\nfor (const ms of timings) {\n  if (classify(ms) === "slow") slowCount++;\n}', "let slowCount = 2;\nfor (const ms of timings) {\n  void ms;\n}"])),
        no("negative numbers allowed", mut("js-07", T, [" || ms < 0", ""])),
      ];
    })(),
    "Parse a response safely": (() => {
      const T = "Parse a response safely";
      return [
        ok("fixed message", mut("js-07", T, ["`Invalid JSON: ${text.slice(0, 30)}`", '"Invalid JSON"'])),
        no("no cause", mut("js-07", T, [", { cause: err }", ""])),
        no("the original error escapes", mut("js-07", T, ["  try {\n    return JSON.parse(text);\n  } catch (err) {\n    throw new Error(`Invalid JSON: ${text.slice(0, 30)}`, { cause: err });\n  }", "  return JSON.parse(text);"])),
        no("invalid JSON returns undefined", mut("js-07", T, ["throw new Error(`Invalid JSON: ${text.slice(0, 30)}`, { cause: err });", "return undefined;"])),
      ];
    })(),
  },
  "js-08": {
    "Turn helpers into a module": (() => {
      const T = "Turn helpers into a module";
      return [
        ok("export list at the end", mut("js-08", T, ["export const DEFAULT_TIMEOUT", "const DEFAULT_TIMEOUT"], ["export function buildOrder", "function buildOrder"], ["// Another file", "export { DEFAULT_TIMEOUT, buildOrder };\n// Another file"])),
        ok("formatTotal exported as default in an export list", mut("js-08", T, ["export default function formatTotal", "function formatTotal"], ["// Another file", "export { formatTotal as default };\n// Another file"])),
        no("nextId exported too", mut("js-08", T, ["function nextId", "export function nextId"])),
        no("formatTotal is a named export", mut("js-08", T, ["export default function formatTotal", "export function formatTotal"])),
        no("no exports at all", mut("js-08", T, ["export const", "const"], ["export default function", "function"], ["export function", "function"])),
        no("buildOrder not exported", mut("js-08", T, ["export function buildOrder", "function buildOrder"])),
      ];
    })(),
  },
  "js-09": {
    "Build a ShoppingCart class": (() => {
      const T = "Build a ShoppingCart class";
      return [
        ok("itemCount with a loop", mut("js-09", T, ["    return this.#items.reduce((sum, item) => sum + item.qty, 0);", "    let n = 0;\n    for (const item of this.#items) n += item.qty;\n    return n;"])),
        no("total is not rounded", mut("js-09", T, ["return Math.round(raw * 100) / 100;", "return raw;"])),
        no("items are public", mut("js-09", T, ["#items", "items"])),
        no("clear does nothing", mut("js-09", T, ["  clear(): void {\n    this.#items = [];\n  }", "  clear(): void {}"])),
        no("itemCount counts lines, not quantities", mut("js-09", T, ["this.#items.reduce((sum, item) => sum + item.qty, 0)", "this.#items.length"])),
      ];
    })(),
    "Fix the lost this": (() => {
      const T = "Fix the lost this";
      return [
        ok("bind in the constructor", mut("js-09", T, ["  log = (message) => {\n    this.lines.push(`[report] ${message}`);\n  };", "  constructor() {\n    this.log = this.log.bind(this);\n  }\n  log(message) {\n    this.lines.push(`[report] ${message}`);\n  }"])),
        ok("callback wrapper at the call site", mut("js-09", T, ['.forEach(reporter.log);', '.forEach((m) => reporter.log(m));', "  log = (message) => {\n    this.lines.push(`[report] ${message}`);\n  };", "  log(message) {\n    this.lines.push(`[report] ${message}`);\n  }"])),
        ok("thisArg for forEach", mut("js-09", T, ['.forEach(reporter.log);', '.forEach(reporter.log, reporter);', "  log = (message) => {\n    this.lines.push(`[report] ${message}`);\n  };", "  log(message) {\n    this.lines.push(`[report] ${message}`);\n  }"])),
        no("unchanged (this is lost)", mut("js-09", T, ["  log = (message) => {\n    this.lines.push(`[report] ${message}`);\n  };", "  log(message) {\n    this.lines.push(`[report] ${message}`);\n  }"])),
        no("errors swallowed", mut("js-09", T, ["  log = (message) => {\n    this.lines.push(`[report] ${message}`);\n  };", "  log(message) {\n    try {\n      this.lines.push(`[report] ${message}`);\n    } catch {}\n  }"])),
      ];
    })(),
  },
  "js-10": {
    "Load test data in parallel": (() => {
      const T = "Load test data in parallel";
      return [
        ok("start both, then await both", mut("js-10", T, ["  const [user, orders] = await Promise.all([api.getUser(userId), api.getOrders(userId)]);", "  const userRequest = api.getUser(userId);\n  const ordersRequest = api.getOrders(userId);\n  const user = await userRequest;\n  const orders = await ordersRequest;"])),
        no("one after the other", mut("js-10", T, ["  const [user, orders] = await Promise.all([api.getUser(userId), api.getOrders(userId)]);", "  const user = await api.getUser(userId);\n  const orders = await api.getOrders(userId);"])),
        no("dashboard not awaited", mut("js-10", T, ["const dashboard = await loadDashboard(7);", "const dashboard = loadDashboard(7);"])),
        no("wrong order count", mut("js-10", T, ["orderCount: orders.length", "orderCount: orders.length + 1"])),
      ];
    })(),
    "Fix the async loop": (() => {
      const T = "Fix the async loop";
      return [
        ok("Promise.all", mut("js-10", T, ["  for (const name of names) {\n    await save(name);\n  }", "  await Promise.all(names.map((name) => save(name)));"])),
        ok("classic for loop", mut("js-10", T, ["  for (const name of names) {\n    await save(name);\n  }", "  for (let i = 0; i < names.length; i++) {\n    await save(names[i]);\n  }"])),
        no("forEach kept", mut("js-10", T, ["  for (const name of names) {\n    await save(name);\n  }", "  names.forEach(async (name) => {\n    await save(name);\n  });"])),
        no("map without waiting", mut("js-10", T, ["  for (const name of names) {\n    await save(name);\n  }", "  names.map(async (name) => {\n    await save(name);\n  });"])),
      ];
    })(),
  },
  "js-11": {
    "Model and summarise test results": (() => {
      const T = "Model and summarise test results";
      return [
        ok("if/else counting", mut("js-11", T, ["    summary[r.status]++;          // r.status is \"passed\" | \"failed\" | \"skipped\"\n", '    if (r.status === "passed") summary.passed++;\n    else if (r.status === "failed") summary.failed++;\n    else summary.skipped++;\n'])),
        ok("union without a semicolon", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status = "passed" | "failed" | "skipped"'])),
        no("extra string member, with if/else counting", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status = "passed" | "failed" | "skipped" | string;'], ["    summary[r.status]++;          // r.status is \"passed\" | \"failed\" | \"skipped\"\n", '    if (r.status === "passed") summary.passed++;\n    else if (r.status === "failed") summary.failed++;\n    else summary.skipped++;\n'])),
        no("union with an extra string member", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status = "passed" | "failed" | "skipped" | string;'])),
        ok("union in parentheses", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status = ("passed" | "failed" | "skipped");'])),
        ok("union with a trailing comment, no semicolon", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status = "passed" | "failed" | "skipped" // the three outcomes'])),
        ok("union with a block comment before the semicolon", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status = "passed" | "failed" | "skipped" /* outcomes */;'])),
        ok("union over several lines", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status =\n  | "passed"\n  | "failed"\n  | "skipped";'])),
        no("totalMs never added", mut("js-11", T, ["    summary.totalMs += r.durationMs;\n", ""])),
        no("Status has a made-up extra member", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status = "passed" | "failed" | "skipped" | "other";'])),
        no("Status misses a member", mut("js-11", T, ['type Status = "passed" | "failed" | "skipped";', 'type Status = "passed" | "failed";'])),
        no("parameter typed as any[]", mut("js-11", T, ["function summarise(results: TestResult[])", "function summarise(results: any[])"])),
        no("error is required", mut("js-11", T, ["error?: string;", "error: string;"])),
      ];
    })(),
    "Validate an API response": (() => {
      const T = "Validate an API response";
      return [
        ok("filter instead of every", mut("js-11", T, ['    Array.isArray(v.items) &&\n    v.items.every((item) => typeof item === "string")', '    Array.isArray(v.items) &&\n    v.items.filter((item) => typeof item !== "string").length === 0'])),
        no("items are not checked", mut("js-11", T, ['typeof v.total === "number" &&\n    Array.isArray(v.items) &&\n    v.items.every((item) => typeof item === "string")', 'typeof v.total === "number"'])),
        no("null is not rejected", mut("js-11", T, ['typeof value !== "object" || value === null', 'typeof value !== "object"'])),
        no("id can be any value", mut("js-11", T, ['typeof v.id === "number"', "v.id !== undefined"])),
        no("always true", mut("js-11", T, ["  if (typeof value !== \"object\" || value === null) return false;\n  const v = value as Record<string, unknown>;\n  return (\n    typeof v.id === \"number\" &&\n    typeof v.total === \"number\" &&\n    Array.isArray(v.items) &&\n    v.items.every((item) => typeof item === \"string\")\n  );", "  return true;"])),
      ];
    })(),
  },
  "js-12": {
    "Typed test data": (() => {
      const T = "Typed test data";
      return [
        ok("arrow generic with at(-1)", mut("js-12", T, ["function lastItem<T>(items: T[]): T | undefined {\n  return items[items.length - 1];\n}", "const lastItem = <T,>(items: T[]): T | undefined => items.at(-1);"])),
        ok("generic named Item", mut("js-12", T, ["function lastItem<T>(items: T[]): T | undefined {", "function lastItem<Item>(items: Item[]): Item | undefined {"])),
        no("lastItem returns the first", mut("js-12", T, ["return items[items.length - 1];", "return items[0];"])),
        no("buildProduct without Partial", mut("js-12", T, ["overrides: Partial<Product> = {}", "overrides: Product = {} as Product"])),
        no("CreateProductRequest still has id", mut("js-12", T, ['type CreateProductRequest = Omit<Product, "id">;', "type CreateProductRequest = Product;"])),
        no("perCategory without Record", mut("js-12", T, ["const perCategory: Record<Product[\"category\"], number> =", "const perCategory ="])),
      ];
    })(),
  },
  "js-13": {
    "Check dates from an API": (() => {
      const T = "Check dates from an API";
      return [
        ok("toLocaleDateString", mut("js-13", T, ['new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(iso))', 'new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" })'])),
        ok("Date.parse", mut("js-13", T, ["!Number.isNaN(new Date(text).getTime())", "Number.isFinite(Date.parse(text))"])),
        no("no time zone given", mut("js-13", T, [', timeZone: "UTC"', ""])),
        no("days computed as hours", mut("js-13", T, ["/ DAY_MS", "/ (60 * 60 * 1000)"])),
        no("isValidIso always true", mut("js-13", T, ["!Number.isNaN(new Date(text).getTime())", "true"])),
      ];
    })(),
    "Compare expected and actual tags": (() => {
      const T = "Compare expected and actual tags";
      return [
        ok("filter with has instead of difference", mut("js-13", T, ["[...expected.difference(actual)]", "expectedTags.filter((t) => !actual.has(t))"], ["[...actual.difference(expected)]", "actualTags.filter((t) => !expected.has(t))"])),
        no("duplicates lists every tag", mut("js-13", T, ["n > 1", "n >= 1"])),
        no("answers typed in (with a decoy Set)", 'const expectedTags = ["smoke", "login", "checkout", "search"];\nconst actualTags = ["login", "smoke", "smoke", "payments", "search"];\nnew Set(actualTags);\nconst duplicates = ["smoke"];\nconst missing = ["checkout"];\nconst unexpected = ["payments"];\nconsole.log(duplicates, missing, unexpected);\n'),
        no("missing and unexpected swapped", mut("js-13", T, ["const missing = [...expected.difference(actual)]", "const missing = [...actual.difference(expected)]"], ["const unexpected = [...actual.difference(expected)]", "const unexpected = [...expected.difference(actual)]"])),
      ];
    })(),
  },
  "js-14": {
    "Build API URLs": (() => {
      const T = "Build API URLs";
      return [
        ok("searchParams.append", mut("js-14", T, ["url.searchParams.set(", "url.searchParams.append("])),
        ok("base + path inside new URL", mut("js-14", T, ["new URL(path, base)", "new URL(base + path)"])),
        no("undefined values are added", mut("js-14", T, ["    if (value !== undefined) url.searchParams.set(name, String(value));", "    url.searchParams.set(name, String(value));"])),
        no("the /api/ part is lost", mut("js-14", T, ["new URL(path, base)", 'new URL("/" + path, base)'])),
        no("built by hand, without new URL", 'function buildApiUrl(base: string, path: string, params: Record<string, string | number | undefined> = {}): string {\n  const query = Object.entries(params).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}=${v}`).join("&");\n  return base + path + (query ? "?" + query : "");\n}\nconsole.log(buildApiUrl("https://shop.test/api/", "users", { role: "qa" }));\n'),
      ];
    })(),
    "Read test settings from the environment": (() => {
      const T = "Read test settings from the environment";
      return [
        ok("Number(...) || 0", mut("js-14", T, ['Number(env.RETRIES ?? "0")', "Number(env.RETRIES) || 0"])),
        ok("missing check with !baseURL", mut("js-14", T, ['baseURL === undefined || baseURL === ""', "!baseURL"])),
        no("headless uses Boolean()", mut("js-14", T, ['env.HEADLESS !== "false"', "Boolean(env.HEADLESS)"])),
        no("a missing BASE_URL does not throw", mut("js-14", T, ['  if (baseURL === undefined || baseURL === "") {\n    throw new Error("Missing environment variable BASE_URL");\n  }\n', ""])),
        no("retries stays a string", mut("js-14", T, ['Number(env.RETRIES ?? "0")', 'env.RETRIES ?? "0"'])),
        no("error does not name BASE_URL", mut("js-14", T, ["Missing environment variable BASE_URL", "Missing setting"])),
      ];
    })(),
  },
  "js-15": {
    "Load and check product data": (() => {
      const T = "Load and check product data";
      return [
        ok("sort() without a comparer", mut("js-15", T, [".toSorted((a, b) => a.localeCompare(b))", ".sort()"])),
        ok("throws a different message with the status", mut("js-15", T, ["`Request failed: ${response.status}`", "`HTTP ${response.status}`"])),
        no("a failed request is not detected", mut("js-15", T, ["  if (!response.ok) {\n    throw new Error(`Request failed: ${response.status}`);\n  }\n", ""])),
        no("out-of-stock products included", mut("js-15", T, ["p.inStock && p.price <= maxPrice", "p.price <= maxPrice"])),
        no("the error does not include the status", mut("js-15", T, ["`Request failed: ${response.status}`", '"Request failed"'])),
      ];
    })(),
  },
  "js-16": {
    "A typed API helper": (() => {
      const T = "A typed API helper";
      return [
        ok("asserts response", mut("js-16", T, ["asserts response is ResponseLike & { ok: true }", "asserts response"])),
        no("not an assertion function", mut("js-16", T, ["asserts response is ResponseLike & { ok: true }", "void"])),
        no("name is not set", mut("js-16", T, ['    this.name = "HttpError";\n', ""])),
        no("message has the wrong format", mut("js-16", T, ["super(`${status} for ${url}`);", "super(`${url} ${status}`);"])),
        no("assertOk never throws", mut("js-16", T, ["  if (!response.ok) throw new HttpError(response.status, response.url);\n", ""])),
      ];
    })(),
    "Typed test settings": (() => {
      const T = "Typed test settings";
      return [
        ok("satisfies after a multi-line object", mut("js-16", T, ['{ browser: "firefox", retries: 2 } satisfies Settings', '{\n  browser: "firefox",\n  retries: 2,\n} satisfies Settings'])),
        ok("typeof BROWSERS[number] without parentheses", mut("js-16", T, ["(typeof BROWSERS)[number]", "typeof BROWSERS[number]"])),
        no("settings uses an annotation instead of satisfies", mut("js-16", T, ['const settings = { browser: "firefox", retries: 2 } satisfies Settings;', 'const settings: Settings = { browser: "firefox", retries: 2 };'])),
        no("BROWSERS is not as const", mut("js-16", T, [" as const;", ";"], ["(typeof BROWSERS)[number]", "string"])),
        no("isBrowserName always true", mut("js-16", T, ["return (BROWSERS as readonly string[]).includes(value);", "return true;"])),
      ];
    })(),
  },
  "sql-01": {
    "Find cheap products in stock": [
      ok("conditions swapped", "SELECT name, price FROM products WHERE price < 40 AND in_stock = 1 ORDER BY price;\n"),
      ok("in_stock as a truth value", "SELECT name, price FROM products WHERE in_stock AND price < 40 ORDER BY price ASC;\n"),
      no("out-of-stock products instead", "SELECT name, price FROM products WHERE in_stock = 0 AND price < 40 ORDER BY price;\n"),
      no("no price filter", "SELECT name, price FROM products WHERE in_stock = 1 ORDER BY price;\n"),
      no("sorted from the most expensive", "SELECT name, price FROM products WHERE in_stock = 1 AND price < 40 ORDER BY price DESC;\n"),
    ],
  },
  "sql-02": {
    "Revenue per product": [
      ok("a subquery per product", "SELECT p.name,\n  COALESCE((SELECT SUM(oi.quantity) FROM order_items AS oi JOIN orders AS o ON o.id = oi.order_id WHERE oi.product_id = p.id AND o.status <> 'cancelled'), 0) AS units_sold\nFROM products AS p\nORDER BY units_sold DESC, p.name;\n"),
      no("inner joins drop unsold products", "SELECT p.name, SUM(oi.quantity) AS units_sold\nFROM products AS p\nJOIN order_items AS oi ON oi.product_id = p.id\nJOIN orders AS o ON o.id = oi.order_id\nWHERE o.status <> 'cancelled'\nGROUP BY p.id, p.name\nORDER BY units_sold DESC, p.name;\n"),
      no("cancelled orders counted", mut("sql-02", "Revenue per product", ["SUM(CASE WHEN o.status <> 'cancelled' THEN oi.quantity END)", "SUM(oi.quantity)"])),
      no("no COALESCE (NULL instead of 0)", mut("sql-02", "Revenue per product", ["COALESCE(SUM(CASE WHEN o.status <> 'cancelled' THEN oi.quantity END), 0)", "SUM(CASE WHEN o.status <> 'cancelled' THEN oi.quantity END)"])),
      no("ordered by name only", mut("sql-02", "Revenue per product", ["ORDER BY units_sold DESC, p.name", "ORDER BY p.name"])),
    ],
  },
  "sql-03": {
    "Top product per category": [
      ok("correlated subquery", "SELECT category, name, price FROM products AS p\nWHERE price = (SELECT MAX(price) FROM products WHERE category = p.category)\nORDER BY category;\n"),
      ok("RANK instead of ROW_NUMBER", mut("sql-03", "Top product per category", ["ROW_NUMBER()", "RANK()"])),
      no("cheapest instead of the most expensive", mut("sql-03", "Top product per category", ["ORDER BY price DESC", "ORDER BY price ASC"])),
      no("second place", mut("sql-03", "Top product per category", ["WHERE rn = 1", "WHERE rn = 2"])),
      no("one row for the whole table", "SELECT category, name, price FROM products ORDER BY price DESC LIMIT 1;\n"),
    ],
  },
};
