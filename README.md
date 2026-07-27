# frontend-interview

This project was created with [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack), a modern TypeScript stack that combines Next.js, and more.

## Features

- **TypeScript** - For type safety and improved developer experience
- **Next.js** - Full-stack React framework
- **TailwindCSS** - Utility-first CSS for rapid UI development
- **shadcn/ui** - Reusable UI components
- **Turborepo** - Optimized monorepo build system
- **Biome** - Linting and formatting

## Getting Started

First, install the dependencies:

```bash
pnpm install
```


Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser to see the web application.

## Search exercise

The web app provides a minimal starting point for building a catalog search experience. The candidate owns the interface, data fetching, filtering, debouncing, and loading, empty, and error states.

The `GET /api` route waits two seconds to make asynchronous states observable, then returns the catalog fixture defined in the route. It does not accept or apply a query; filtering belongs in the client.

The starter intentionally does not include a prebuilt input, result card, skeleton, search hook, or search-state implementation. Use the existing UI primitives or build the presentation from scratch.



## Project Structure

```
frontend-interview/
├── apps/
│   ├── web/         # Frontend application (Next.js)
```

## Available Scripts

- `pnpm dev`: Start all applications in development mode
- `pnpm build`: Build all applications
- `pnpm dev:web`: Start only the web application
- `pnpm check-types`: Check TypeScript types across all apps
- `pnpm check`: Run Biome formatting and linting
