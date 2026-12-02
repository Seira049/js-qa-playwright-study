// Answers a learner might type for each practice, and whether the book should accept them.
// Used by check-variants.mjs. Add a few here whenever you add a practice:
//   - at least two different CORRECT answers (pass: true), written differently
//   - the common WRONG answers and any "cheat" that skips the point (pass: false)
//
// Shape: { chapterId: { "Practice title": [{ label, pass, code }] } }

export const VARIANTS = {
  "js-01": {
    "Add your first type annotation": [
      { label: "annotation + print", pass: true, code: "const testsFailed: number = 2;\nconsole.log(testsFailed);\n" },
      { label: "tight spacing", pass: true, code: "const testsFailed:number=2;console.log(testsFailed)\n" },
      { label: "annotated but never printed", pass: false, code: "const testsFailed: number = 2;\n" },
      { label: "wrong type (string)", pass: false, code: "const testsFailed: string = 2;\nconsole.log(testsFailed);\n" },
      { label: "printed but no annotation", pass: false, code: "const testsFailed = 2;\nconsole.log(testsFailed);\n" },
    ],
    "Print a run header": [
      { label: "double quotes", pass: true, code: 'console.log("Browser:", "chromium");\nconsole.log({ passed: 3, failed: 1 });\n' },
      { label: "single quotes", pass: true, code: "console.log('Browser:', 'chromium');\nconsole.log({passed: 3, failed: 1});\n" },
      { label: "one joined string instead of two values", pass: false, code: 'console.log("Browser: chromium");\nconsole.log({ passed: 3, failed: 1 });\n' },
      { label: "object printed as JSON text", pass: false, code: 'console.log("Browser:", "chromium");\nconsole.log(JSON.stringify({ passed: 3, failed: 1 }));\n' },
      { label: "second line missing", pass: false, code: 'console.log("Browser:", "chromium");\n' },
    ],
    "Make every step print": [
      { label: "both fixed in place", pass: true, code: 'console.log("step 1");\nconsole.log("step 2");\nconsole.log("step 3");\n' },
      { label: "single quotes", pass: true, code: "console.log('step 1');\nconsole.log('step 2');\nconsole.log('step 3');\n" },
      { label: "only the capital C fixed", pass: false, code: 'console.log("step 1");\n// console.log("step 2");\nconsole.log("step 3");\n' },
      { label: "step 2 printed twice", pass: false, code: 'console.log("step 1");\nconsole.log("step 2");\nconsole.log("step 2");\nconsole.log("step 3");\n' },
    ],
    "Read the error, then fix it": [
      { label: "3-letter string", pass: true, code: 'const title = "Pay";\nconsole.log("checking title");\nconsole.log(title.length);\nconsole.log("done");\n' },
      { label: "another 3-letter string", pass: true, code: 'const title = "abc";\nconsole.log("checking title");\nconsole.log(title.length);\nconsole.log("done");\n' },
      { label: "string of the wrong length", pass: false, code: 'const title = "Payment";\nconsole.log("checking title");\nconsole.log(title.length);\nconsole.log("done");\n' },
      { label: "error hidden with try/catch", pass: false, code: 'const title = undefined;\nconsole.log("checking title");\ntry { console.log(title.length); } catch {}\nconsole.log("done");\n' },
      { label: "cheat: print a literal 3", pass: false, code: 'const title = undefined;\nconsole.log("checking title");\nconsole.log(3);\nconsole.log("done");\n' },
    ],
  },

  "js-02": {
    "A counter that changes": [
      { label: "retries = retries + 1", pass: true, code: 'const browser = "firefox";\nlet retries = 0;\nretries = retries + 1;\nretries = retries + 1;\nconsole.log(browser, retries);\n' },
      { label: "retries++", pass: true, code: 'const browser = "firefox";\nlet retries = 0;\nretries++;\nretries++;\nconsole.log(browser, retries);\n' },
      { label: "retries += 1", pass: true, code: 'const browser = "firefox";\nlet retries = 0;\nretries += 1;\nretries += 1;\nconsole.log(browser, retries);\n' },
      { label: "browser declared with let", pass: false, code: 'let browser = "firefox";\nlet retries = 0;\nretries++;\nretries++;\nconsole.log(browser, retries);\n' },
      { label: "retries is a const (can't change)", pass: false, code: 'const browser = "firefox";\nconst retries = 0;\nretries++;\nconsole.log(browser, retries);\n' },
      { label: "only added once", pass: false, code: 'const browser = "firefox";\nlet retries = 0;\nretries++;\nconsole.log(browser, retries);\n' },
    ],
    "Give these variables good names": [
      { label: "both renamed", pass: true, code: 'let userEmail = "qa@test.io";\nlet isSignedIn = true;\nconsole.log(userEmail, isSignedIn);\n' },
      { label: "const works too", pass: true, code: 'const userEmail = "qa@test.io";\nconst isSignedIn = true;\nconsole.log(userEmail, isSignedIn);\n' },
      { label: "renamed but the log still uses x and y", pass: false, code: 'let userEmail = "qa@test.io";\nlet isSignedIn = true;\nconsole.log(x, y);\n' },
      { label: "different names", pass: false, code: 'let emailAddress = "qa@test.io";\nlet signedIn = true;\nconsole.log(emailAddress, signedIn);\n' },
    ],
    "Check the types in a response": [
      { label: "canonical", pass: true, code: 'const response = { id: "42", tags: ["smoke"], owner: null };\nconsole.log(typeof response.id);\nconsole.log(Array.isArray(response.tags));\nconsole.log(response.owner === null);\n' },
      { label: "bracket access", pass: true, code: 'const response = { id: "42", tags: ["smoke"], owner: null };\nconsole.log(typeof response["id"]);\nconsole.log(Array.isArray(response["tags"]));\nconsole.log(null === response.owner);\n' },
      { label: "typeof for the array (the trap)", pass: false, code: 'const response = { id: "42", tags: ["smoke"], owner: null };\nconsole.log(typeof response.id);\nconsole.log(typeof response.tags);\nconsole.log(response.owner === null);\n' },
      { label: "typeof for null (the trap)", pass: false, code: 'const response = { id: "42", tags: ["smoke"], owner: null };\nconsole.log(typeof response.id);\nconsole.log(Array.isArray(response.tags));\nconsole.log(typeof response.owner === "object");\n' },
    ],
    "Compare a total safely": [
      { label: "Math.round", pass: true, code: 'const total = 0.1 + 0.2;\nconst matches = Math.round(total * 100) / 100 === 0.3;\nconsole.log(matches);\n' },
      { label: "tolerance with Math.abs", pass: true, code: 'const total = 0.1 + 0.2;\nconst matches = Math.abs(total - 0.3) < 0.0001;\nconsole.log(matches);\n' },
      { label: "toFixed then Number", pass: true, code: 'const total = 0.1 + 0.2;\nconst matches = Number(total.toFixed(2)) === 0.3;\nconsole.log(matches);\n' },
      { label: "cheat: hard-coded true", pass: false, code: 'const total = 0.1 + 0.2;\nconst matches = true;\nconsole.log(matches);\n' },
      { label: "still compares the raw total", pass: false, code: 'const total = 0.1 + 0.2;\nconst matches = total == 0.3;\nconsole.log(matches);\n' },
    ],
    "Read a count from the page": [
      { label: "parseInt with radix", pass: true, code: 'const badgeText = "12 items";\nconst count = parseInt(badgeText, 10);\nconsole.log(count, typeof count);\n' },
      { label: "Number.parseInt", pass: true, code: 'const badgeText = "12 items";\nconst count = Number.parseInt(badgeText, 10);\nconsole.log(count, typeof count);\n' },
      { label: "split then Number", pass: true, code: 'const badgeText = "12 items";\nconst count = Number(badgeText.split(" ")[0]);\nconsole.log(count, typeof count);\n' },
      { label: "cheat: typed 12", pass: false, code: 'const badgeText = "12 items";\nconst count = 12;\nconsole.log(count, typeof count);\n' },
      { label: "unchanged Number() gives NaN", pass: false, code: 'const badgeText = "12 items";\nconst count = Number(badgeText);\nconsole.log(count, typeof count);\n' },
    ],
    "Was it created?": [
      { label: "statusCode === 201", pass: true, code: 'const statusCode = 201;\nconst isCreated = statusCode === 201;\nconsole.log(isCreated);\n' },
      { label: "reversed operands", pass: true, code: 'const statusCode = 201;\nconst isCreated = 201 === statusCode;\nconsole.log(isCreated);\n' },
      { label: "cheat: hard-coded true", pass: false, code: 'const statusCode = 201;\nconst isCreated = true;\nconsole.log(isCreated);\n' },
      { label: "loose == instead of ===", pass: false, code: 'const statusCode = 201;\nconst isCreated = statusCode == 201;\nconsole.log(isCreated);\n' },
    ],
    "What does the API really send?": [
      { label: "canonical", pass: true, code: 'const payload = { id: 7, nickname: undefined, avatar: null };\nconsole.log(JSON.stringify(payload));\n' },
      { label: "nickname null instead of undefined", pass: false, code: 'const payload = { id: 7, nickname: null, avatar: null };\nconsole.log(JSON.stringify(payload));\n' },
      { label: "printed without JSON.stringify", pass: false, code: 'const payload = { id: 7, nickname: undefined, avatar: null };\nconsole.log(payload);\n' },
    ],
    "Change what's inside a const": [
      { label: "push and assign", pass: true, code: 'const tags = ["smoke"];\nconst settings = { retries: 0 };\ntags.push("regression");\nsettings.retries = 2;\nconsole.log(tags, settings);\n' },
      { label: "index assignment", pass: true, code: 'const tags = ["smoke"];\nconst settings = { retries: 0 };\ntags[1] = "regression";\nsettings["retries"] = 2;\nconsole.log(tags, settings);\n' },
      { label: "reassigning the const throws", pass: false, code: 'const tags = ["smoke"];\nconst settings = { retries: 0 };\ntags = ["smoke", "regression"];\nsettings.retries = 2;\nconsole.log(tags, settings);\n' },
      { label: "cheat: changed const to let", pass: false, code: 'let tags = ["smoke"];\nlet settings = { retries: 0 };\ntags = ["smoke", "regression"];\nsettings = { retries: 2 };\nconsole.log(tags, settings);\n' },
    ],
    "Allow null on purpose": [
      { label: "string | null", pass: true, code: "let lastError: string | null = null;\nconsole.log(lastError);\n" },
      { label: "null | string", pass: true, code: "let lastError: null | string = null;\nconsole.log(lastError);\n" },
      { label: "no spaces", pass: true, code: "let lastError:string|null=null;\nconsole.log(lastError);\n" },
      { label: "also allows undefined", pass: true, code: "let lastError: string | undefined | null = null;\nconsole.log(lastError);\n" },
      { label: "any hides the problem", pass: false, code: "let lastError: any = null;\nconsole.log(lastError);\n" },
      { label: "unchanged (still a TypeScript problem)", pass: false, code: "let lastError: string = null;\nconsole.log(lastError);\n" },
      { label: "value changed to a string", pass: false, code: 'let lastError: string | null = "oops";\nconsole.log(lastError);\n' },
    ],
  },
};
