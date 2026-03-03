# FinFlow — Architecture Document

## 1. Overview

FinFlow is a modular financial management system designed to evolve from a personal tool into a multi-tenant SaaS platform.

Architecture priorities:

- Modular domain
- Clean separation of concerns
- Scalable database modeling
- Multi-entity ready
- SaaS-ready foundation

---

## 2. System Architecture

Monorepo powered by Turborepo + Bun.

### Applications

- API → NestJS + Fastify + Prisma
- Web → Next.js (App Router)
- Mobile → React Native (Expo)

---

## 3. Backend Architecture

### 3.1 Framework

- NestJS
- Fastify Adapter
- Prisma ORM
- PostgreSQL

---

## 4. Architectural Pattern

We adopt a modular clean architecture:

Module Structure:

src/modules/{module}/

- controller/
- service/
- repository/
- dto/
- domain/

Separation:

- Controller → HTTP layer
- Service → Application logic
- Repository → Data access
- Domain → Business rules

---

## 5. Domain Core

Entities:

- User
- Entity
- Account
- Category (hierarchical)
- Transaction

---

## 6. Security

- JWT Authentication
- Entity-level isolation
- Guards for protected routes

---

## 7. Future Scalability

Prepared for:

- Multi-tenant SaaS
- Module marketplace
- AI financial insights
- Enterprise extensions

---

## 8. Design System

### Color Palette

Primary: #0F4C75  
Secondary: #32E0C4  
Accent: #FF6B35  
Background: #FFFFFF  
Background Alt: #F8F9FA  
Text Primary: #222831  
Text Secondary: #6D7F9B  

### Typography

Headings: Montserrat  
Body: Inter / Open Sans