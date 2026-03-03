# 📘 FINFLOW — DOMAIN DOCUMENT

## 🎯 Domain Objective

Enable structured financial organization based on:

- Financial entities

- Accounts

- Hierarchical categories

- Rich transactions

- Future projection

##

### 🧩 Main Entities

##

👤 User

Responsible only for authentication and access.

Does not own money.
Does not own transactions.

##

🏢 Entity

Represents who owns money.

Types:

- PERSONAL

- BUSINESS (future)

Rules:

- A User can have multiple Entities

- An Entity has accounts

- An Entity has categories

- An Entity has transactions

##

💳 Account

Represents a financial location.

Types:

- CHECKING

- SAVINGS

- CREDIT_CARD

- INVESTMENT

- CASH

Rules:

- Belongs to an Entity
-
- Has balance

- Receives transactions

##

🏷 Category

Hierarchical.

Types:

- INCOME

- EXPENSE

Rules:

- Can have a parent

- Cannot create a cycle

- Can only post transactions compatible with its type

##

💸 Transaction

Represents a financial movement.

Types:

- INCOME

- EXPENSE

- TRANSFER (future)

Rules:

- Always belongs to an Entity

- Always belongs to an Account

- Always belongs to a Category

- Can be recurring

- Can be installment-based

- Impacts account balance

##

### 🧠 Important Business Rules

##

1️⃣ Balance impact

INCOME → adds
EXPENSE → subtracts

##

2️⃣ Credit Card

Initially:

- It will be treated as an account

- Balance represents accumulated debt

Future phase:

- Bill closing system

##

3️⃣ Safe Deletion

- Cannot delete an account with transactions

- Cannot delete a used category

- Soft delete can be implemented later

##

📊 Future Derived Concepts

From this domain, we can calculate:

- Cash flow

- Total net worth

- Monthly commitment

- Concentration by category

- Future projection

- Financial score

##

🎯 What is NOT in the domain yet

- Open banking

- Automatic subscriptions

- Goals

- Complex investments

- Taxation

##

🧠 Architectural Strategy

The domain is independent of:

- Framework

- Database

- Interface

##

🚀 Current State

FinFlow is officially defined as:

Modular financial management platform with a solid domain prepared for SaaS.
