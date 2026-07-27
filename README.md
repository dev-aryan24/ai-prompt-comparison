# AI Prompting Workflow Comparison

This project was completed as part of the **FlyRank Frontend AI Engineering Internship** to compare the effectiveness of vague versus detailed AI prompting while building the same feature.

## Objective

The goal was to implement the same **Settings Form** twice:

- **Round 1:** A basic implementation generated from a vague AI prompt.
- **Round 2:** A production-ready implementation generated using a detailed prompt with constraints, validation requirements, accessibility considerations, testing, and verification.

The comparison demonstrates how prompt quality affects the quality, correctness, and maintainability of AI-generated code.

---

## Tech Stack

- React (Vite)
- React Hook Form
- Zod
- @hookform/resolvers
- Vitest
- React Testing Library
- CSS

---

## Features

### Round 1

- Basic React state management
- Simple settings form
- Inline styling
- No validation
- No automated tests

### Round 2

- React Hook Form
- Zod schema validation
- Inline validation messages
- Accessible labels
- Responsive layout
- Separate CSS
- Save button disabled until form is valid
- Unit tests using Vitest and React Testing Library

---

## Project Structure

```text
src/
├── components/
│   ├── FormField.jsx
│   ├── SettingsForm.jsx
│   └── SettingsForm.css
│
├── validation/
│   └── settingsSchema.js
│
└── test/
    ├── setup.js
    └── SettingsForm.test.jsx

WORKFLOW.md
CLAUDE.md
README.md
```

---

## Getting Started

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Run tests:

```bash
npx vitest run
```

---

## Branches

- `main` – Base project setup
- `round1-vague` – Basic AI-generated implementation
- `round2-detailed` – Improved implementation using detailed prompting and verification

---

## Key Learnings

- Detailed prompts produce higher-quality code.
- Verification and testing significantly reduce debugging effort.
- Clear constraints improve maintainability and accessibility.
- Human review remains essential even when using AI-generated code.

---

## Author

**Aryan Verma**

Frontend AI Engineering Intern Assignment