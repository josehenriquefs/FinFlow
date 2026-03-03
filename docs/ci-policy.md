# FinFlow — CI Policy

## 🎯 Goal

Guarantee deterministic builds and architectural consistency.

---

## 1. Node Version

CI must use:

Node 20.x LTS

---

## 2. Package Manager

Use Bun only.
Version must match root package.json "packageManager".

---

## 3. Required Checks

CI pipeline must run:

- bun install
- bun run lint
- bun run build

If any step fails → pipeline fails.

---

## 4. Lockfile

bun.lock must always be committed.

---

## 5. Dependency Rules

- No "latest"
- No "^" for core dependencies
- All versions must be exact