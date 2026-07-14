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

The web app is pre-wired as a small client-side catalog search. It includes:

- A controlled search input and result list
- A `/api?query=...` route that returns filtered catalog items
- A fetch helper with no artificial delay
- Loading, empty, error, and stale-request handling
- An intentionally incomplete `useDebounce` hook at `apps/web/src/hooks/use-debounce.ts`

The candidate exercise is to implement the debounce behavior in the hook without changing the surrounding search flow.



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
