# FinFlow — Dependency Versioning Policy

## 🎯 Objective

Ensure deterministic builds, reproducibility and long-term stability.

---

## 📦 Versioning Rules

### 1. Infrastructure & Core Libraries

The following MUST use exact versions (no ^, no ~):

- typescript
- prisma
- @prisma/client
- turbo
- @nestjs/*
- @inovatecjp/eslint-config

Reason:
These libraries affect architecture, compilation and runtime stability.

---

### 2. Application Libraries

Can use caret (^) only if:
- Non-core utility
- No impact on runtime architecture

Example:
- date-fns
- lodash

---

### 3. No "latest"

Using "latest" is strictly forbidden.

---

### 4. Lockfile

bun.lock must always be committed.

---

### 5. Dependency Updates

Dependency upgrades must:

- Be done manually
- Have a dedicated commit
- Be validated locally
- Pass lint and build

---

## 🚀 Long-term Strategy

When the project matures:
- Use Renovate or Dependabot
- Review updates manually