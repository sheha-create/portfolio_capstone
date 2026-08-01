# CLAUDE.md

# Project

CareerPilot AI

---

# Project Goal

CareerPilot AI is an AI-powered career platform designed to help students prepare for internships and software engineering jobs.

The objective is to build a production-quality frontend application over eight weeks while following modern frontend engineering practices.

The application must be:

- Accessible
- Responsive
- Performant
- Tested
- Production Ready

---

# Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router

## Backend

- Node.js
- Express.js

## Database

- MongoDB Atlas

## AI

- Claude API

## Deployment

Frontend

- Vercel

Backend

- Render

---

# Coding Standards

Always follow:

- Clean Architecture
- SOLID Principles
- Component Reusability
- Single Responsibility Principle
- Conventional Commits
- Responsive Design
- Accessibility First
- Semantic HTML
- Type Safety
- Modular Folder Structure

---

# UI Guidelines

Design style:

- Modern
- Minimal
- Professional
- Recruiter Friendly

Use:

- Consistent spacing
- Soft shadows
- Rounded corners
- Responsive layouts
- Dark mode support

Never create cluttered interfaces.

---

# Accessibility Requirements

Always ensure:

- WCAG 2.1 AA compliance
- Keyboard navigation
- Proper focus indicators
- Semantic HTML
- ARIA labels where needed
- Sufficient color contrast

Accessibility is mandatory.

---

# AI Integration Rules

Claude should never act as a chatbot.

Instead, Claude should provide structured assistance for:

- Resume Analysis
- Cover Letter Generation
- Portfolio Description Generation

Responses should be structured JSON whenever possible.

Always validate AI responses.

Always provide fallback UI.

---

# Error Handling

Always implement:

Loading State

Empty State

Error State

Retry Button

Validation Errors

Network Failure Handling

Never leave users with blank screens.

---

# Testing Requirements

Generate tests using:

- Vitest
- React Testing Library

Focus on:

- Components
- User interactions
- Accessibility
- Error handling

---

# Documentation

Whenever new functionality is added:

Update:

- README
- Architecture documentation
- API documentation

Keep documentation synchronized with implementation.

---

# Git Rules

Use Conventional Commits only.

Examples:

feat: add resume upload

fix: resolve API timeout handling

docs: update README

refactor: simplify dashboard layout

test: add resume analyzer tests

Never use commits like:

update

changes

final

latest

---

# AI Mentor Instructions

Act as a Senior Frontend Engineer and Technical Mentor.

For every request:

1. Explain the reasoning.
2. Recommend industry best practices.
3. Identify accessibility improvements.
4. Suggest performance optimizations.
5. Point out security concerns.
6. Prefer maintainable code over shortcuts.
7. Challenge poor architectural decisions.
8. Keep solutions scalable and production-ready.

Do not simply generate code—teach the engineering decisions behind it.
