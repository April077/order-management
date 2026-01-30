# Next.js Order Management Project

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app). It is an **Order Management System** that allows users to place orders, view status, and manage cart items.

---

## Tech Stack

- **Frontend:** Next.js 13 (App Router), React, TypeScript
- **State Management:** Zustand (`useCartStore`) for lightweight state handling
- **Backend / API:** Next.js API Routes with in-memory database
- **Styling:** Tailwind CSS
- **Testing:** Jest + React Testing Library for unit and integration tests
- **Deployment:** Vercel

---

## Design Choices

- **Next.js App Router:** Enables file-based routing with server and client components.
- **TypeScript:** Ensures type safety and better developer experience.
- **Zustand:** Chosen for simplicity and performance for global state (cart management).
- **In-Memory Database:** All orders are stored in memory for simplicity and fast prototyping.
- **Tailwind CSS:** Fast utility-first styling with consistent responsive design.
- **Testing:** 
  - Unit tests for API routes and components.
  - React Testing Library for UI interaction and form validation.
- **Modal Forms:** User-friendly modal for order placement with validation.

---

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
