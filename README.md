# BuyerForeSight User Directory Dashboard

A production-ready React application built for the Frontend Engineer Assessment. This dashboard fetches, displays, sorts, and filters user data using modern React patterns, strict TypeScript, and a highly optimized rendering strategy.

## 🚀 Live Demo

[Insert Vercel/Netlify Deployment Link Here]

## 🛠️ Tech Stack & Architecture

- **Core Framework:** React 18 + Vite (for lightning-fast HMR and optimized builds)
- **Language:** TypeScript (Strict Mode enabled for bulletproof type safety)
- **Routing:** React Router DOM (with Lazy Loading for code splitting)
- **Data Fetching & Caching:** TanStack React Query v5
- **Styling:** Emotion (CSS-in-JS for scoped, maintainable styles)
- **Security:** DOMPurify (to sanitize search inputs against XSS)

## 💡 Advanced Implementations & Why I Chose Them

1. **Memoized Client-Side Engine:** The sorting and filtering logic is extracted into a custom `useSortAndFilter` hook. It uses `useMemo` to ensure the expensive array recalculations only happen when the search term or sort config actually changes, preventing unnecessary re-renders.
2. **Resilient Data Layer:** Instead of relying on raw `useEffect` fetches, I implemented TanStack React Query. This gives us automatic caching (set to 5 minutes), background refetching, and simplified loading/error state management.
3. **Strict Type Safety:** Fully mapped interfaces for the API response (`User`, `Company`, `Address`) ensure the IDE catches property errors before runtime.
4. **Custom Global Error Boundary:** If a component deeply nested in the tree throws an error, the custom Class-based Error Boundary catches it and displays a user-friendly fallback UI instead of "white-screening" the entire application.

## ✅ Production Readiness Checklist Handled

- **[x] Input Validation & Sanitization:** Implemented `DOMPurify` on the client-side search input to prevent injection attacks.
- **[x] Error Handling (Frontend):** Global `ErrorBoundary` implemented. No raw stack traces are ever exposed to the user.
- **[x] Performance Optimization:** Implemented `Suspense` and `lazy()` for route-based code splitting. The initial JS bundle only loads the Dashboard, deferring the Detail and 404 pages until needed.
- **[x] Graceful Degradation:** A dedicated `404 Not Found` page catches invalid route parameters.

_(Note: Features like DB Indexing, Backend Rate Limiting, and strict CORS were omitted as the prompt utilizes a public mock API, but the frontend architecture is designed to seamlessly integrate with secure JWT-based backend systems)._

## 🏃‍♂️ Running Locally

1. Clone the repository.
2. Ensure you are using Node >= 18.
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`
