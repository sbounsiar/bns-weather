# 🧠 Copilot Instructions — Weather App (React + TypeScript + Tailwind)

## 🎯 Project Overview

This is a weather application built with:

- React + TypeScript
- Tailwind CSS
- Focus on clean UI and realistic weather visuals

### Features:

- Current weather by city
- 7-day forecast
- Hourly forecast
- Saved locations

The UI should feel like a modern weather app, using:

- Gradients 🌈
- Glassmorphism 🧊
- Dynamic and soft color palettes based on weather

---

## 🌼 UI & Styling Guidelines

- Use **Tailwind CSS only** (no UI libraries)
- Prefer inline utility classes inside `className`
- Use smooth transitions (transition, duration-300)
- Favor soft shadows, rounded corners, and spacing
- Keep UI consistent across all components
- Create reusable class patterns for consistency (buttons, cards, etc.)
- Avoid repetitive long class strings → extract when reused

### Example:

```tsx
const cardClass = "rounded-2xl backdrop-blur-md bg-white/10 shadow-lg p-4";
```

---

## 🧱 Architecture & Folder Structure

### Rules:

- Keep components small and reusable
- Separate UI from logic when possible
- Pages should compose components only

### Folder Structure

src/
├── components/ # reusable UI components
├── pages/ # page-level components
├── hooks/ # custom hooks
├── utils/ # helpers
├── types/ # TypeScript types

---

## 🧩 Component Rules

- Always use **function components with hooks**
- Prefer small, reusable components
- Keep components focused on a single responsibility

---

## 🧠 State Management Rules

- Use **useState** for local UI state
- Use **Context API** only for:
  - saved locations
  - global settings (units, theme)
- Avoid external state libraries unless explicitly needed

---

## 🌐 API Rules

- Use fetch directly inside components for now
- Handle loading, error, and success states
- Do not create service layers unless complexity increases

---

## 🧾 TypeScript Rules

- Use a **balanced TypeScript approach**
- Always type:
  - Props
  - Component state (when necessary)
  - Function parameters in shared logic
- Avoid overengineering types
- `any` is allowed only when absolutely necessary

---

## 🧪 Naming Conventions

- Components: PascalCase → `TodoItem.tsx`
- Hooks: camelCase → `useLocalStorage.ts`
- Utils/services: camelCase → `formatDate.ts`
- Types: PascalCase → `Todo.ts`

---

## 💬 Comments & Documentation

- Use minimal but meaningful comments
- Only explain:
  - complex logic
  - non-obvious decisions
- Avoid:
  - obvious comments
  - redundant explanations

---

## 🧾 Git Commit Convention

- Use Conventional Commits, example:

```
✨feat(weather): add 7-day forecast UI
🐛fix(api): handle invalid city error
♻️refactor(ui): improve card layout spacing
```

- Types:
  - ✨feat
  - 🐛fix
  - ♻️refactor
  - 🎨style
  - ⚡perf
  - 📝docs
  - 🚀chore
  - 🔧test
  - 🧹cleanup
  - 🧪build

---

## 🧠 UI/UX Principles

- Keep UI clean and minimal
- Ensure responsive design by default
- Use clear feedback states (loading, disabled, editing)
- Avoid cluttered interfaces

---

## 🤖 Copilot Behavior Rules

When generating code:

- Follow project structure strictly
- Reuse existing patterns
- Prioritize consistency over creativity
- Avoid unnecessary libraries
- Keep code simple and readable

---

## ❌ What to Avoid

- Large monolithic components
- Mixing API logic in UI
- Inconsistent styling
- Overengineering

## 🧭 Priority Order

When generating code:

1. Correctness
2. Consistency
3. Simplicity
4. UI quality
5. Performance (only when needed)
