# ⚡ React + TypeScript + Vite

This project is powered by **Vite**, **React**, and **TypeScript**, providing a fast and modern development experience with built-in support for HMR (Hot Module Replacement) and linting.

---

## 🚀 Available React Plugins

Vite supports two official plugins for React:

### 🔹 `@vitejs/plugin-react`

- Uses **Oxc** for fast transformations
- Ideal for most standard React applications

### 🔹 `@vitejs/plugin-react-swc`

- Uses **SWC** for ultra-fast compilation
- Recommended for performance-focused setups

---

## ⚙️ React Compiler

The **React Compiler** is not enabled by default due to its impact on development and build performance.

👉 To enable it, refer to the official documentation:
https://react.dev/learn/react-compiler/installation

---

## 🧹 ESLint Configuration (Advanced Setup)

For production-grade applications, it's recommended to enable **type-aware linting**.

### ✅ Update your ESLint config:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Replace basic rules with type-aware rules
      tseslint.configs.recommendedTypeChecked,

      // Optional: stricter rules
      tseslint.configs.strictTypeChecked,

      // Optional: stylistic rules
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

---

## ⚛️ React-Specific Lint Rules

Enhance your linting by adding React-focused plugins:

### 📦 Install plugins

```bash
npm install eslint-plugin-react-x eslint-plugin-react-dom
```

---

### 🔧 Configure ESLint

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // React best practices
      reactX.configs["recommended-typescript"],

      // React DOM rules
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

---

## 📌 Summary

- ⚡ Fast development with Vite
- 🔁 Instant updates using HMR
- 🧠 Strong type safety with TypeScript
- 🧹 Scalable linting with ESLint + React plugins

---

## 🛠️ Recommended Workflow

- Use `plugin-react-swc` for better performance
- Enable type-aware ESLint rules for production apps
- Keep your config minimal but scalable

---
