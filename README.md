# React Components Assignment — InputField & DataTable

A small component library demonstrating a polished **InputField** and **DataTable** built with **React + TypeScript + Tailwind**, fully tested with **Vitest + Testing Library**, and documented in **Storybook**.

---

## ✨ Features

### InputField
- Variants: `filled`, `outlined`, `ghost`
- Sizes: `sm`, `md`, `lg`
- States: disabled, invalid (with error), loading
- Extras: clear button, password visibility toggle
- Accessibility: proper labels & ARIA attributes

### DataTable
- Sortable columns
- Row selection (single & multiple)
- Loading & empty states
- Custom `rowKey`
- Accessibility: roles, aria-sort, etc.

---

## 🚀 Quick Start

```bash
# 1. Install
npm install

# 2. Run dev server (Vite)
npm run dev
# -> http://localhost:5173

# 3. Run Storybook (component playground)
npm run storybook
# -> http://localhost:6006

# 4. Run tests
npm run test

# 5. Coverage report (HTML)
npm run coverage
# then open coverage/index.html
