# LLM Agent Instructions for LinkShortenerProject

This document provides coding standards and best practices for all LLM-assisted development on the LinkShortenerProject. These standards ensure consistency, maintainability, and quality across the codebase.

## Quick Reference

- **Language**: TypeScript (strict mode)
- **Framework**: Next.js 16+ with App Router
- **Database**: Drizzle ORM with Neon PostgreSQL
- **Authentication**: Clerk
- **Styling**: Tailwind CSS v4 with class-variance-authority
- **Linting**: ESLint 9 with Next.js config

## ⚠️ CRITICAL: READ /docs FILES FIRST

**ALWAYS read the relevant individual instructions file in the `/docs` directory BEFORE generating ANY code related to the user's query.**

Each feature area has detailed standards:
- [UI Component Standards](docs/ui-component-standards.md) - for all UI/component work
- [Authentication Standards](docs/authentication-standards.md) - for auth-related features
- Database schema documentation - for database changes

This is non-negotiable. Consult the appropriate `/docs` file first, every time.

## Core Principles

1. **Type Safety First**: All code must be written with strict TypeScript (strictNullChecks, noImplicitAny enabled)
2. **Server/Client Clarity**: Explicitly mark components with `"use client"` when needed; prefer server components by default
3. **DRY Code**: Avoid duplication; extract reusable utilities to `lib/utils.ts` or create new utility modules
4. **Defensive Programming**: Always validate inputs, handle null/undefined cases
5. **Performance Matters**: Use React best practices (memoization, lazy loading, code splitting)
6. **Documentation**: Complex logic should include inline comments explaining the "why"

## Detailed Standards

**BEFORE CODING: Always consult the relevant documentation file in `/docs` directory.**

Comprehensive coding standards are provided in the following documentation files:
- [UI Component Standards](docs/ui-component-standards.md)
- [Authentication Standards](docs/authentication-standards.md)

**Read these files first.** Do not skip this step. Every feature has specific requirements documented there.

## Key Development Workflows

### Building UI Components

1. Use [UI Component Standards](docs/ui-component-standards.md) for all UI elements
2. All components must use shadcn/ui - no custom components allowed
3. Compose and combine shadcn/ui components to build features
4. Style using Tailwind CSS and class-variance-authority (CVA)

### Adding a New Feature



### Authentication Implementation

1. Use [Authentication Standards](docs/authentication-standards.md) for all auth features
2. Clerk handles all authentication - no alternative methods permitted
3. Protected routes must use Clerk middleware
4. Auth UI must use shadcn/ui Dialog components per [UI Component Standards](docs/ui-component-standards.md)

### Database Changes

1. Update schema in [db/schema.ts](db/schema.ts)
2. Generate and run migrations via drizzle-kit
3. Test queries before deployment

### Creating API Routes

1. Place in `app/api/` directory following Next.js conventions
2. Implement proper error handling and validation
3. Document endpoint parameters and responses

## Quick Rules

### TypeScript

- ✅ Use `interface` for object contracts, `type` for unions/primitives
- ✅ Export types from modules that export values using those types
- ✅ Use `const` by default, `let` only when necessary
- ❌ Avoid `any` type - use `unknown` with type guards instead
- ❌ Never leave `TODO` or `FIXME` comments without context

### React

- ✅ Prefer server components by default
- ✅ Use `"use client"` for interactive features
- ✅ Extract component styles using CVA (class-variance-authority)
- ✅ Use proper event handler typing
- ❌ Don't use `index.ts` for default exports from components
- ❌ Avoid prop drilling - consider context or composition

### Naming

- **Components**: PascalCase (e.g., `UserCard.tsx`)
- **Utils/Hooks**: camelCase (e.g., `formatDate.ts`, `useAuth.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`)
- **Database tables**: snake_case (e.g., `shortened_urls`)
- **CSS classes**: kebab-case (via Tailwind)

### Imports

- ✅ Group imports: React → External → Relative
- ✅ Use absolute imports from project root
- ✅ Import only what you need
- ❌ Avoid circular dependencies
- ❌ Don't import from index files unnecessarily

### Code Quality

- ✅ Run `npm run lint` before committing
- ✅ Keep functions small and focused (max ~50 lines)
- ✅ Use early returns to avoid deep nesting
- ✅ Add error boundaries for component trees
- ❌ Don't suppress TypeScript errors without understanding why
- ❌ Don't hardcode values - use environment variables or constants

## Environment & Tools

### Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Required Environment Variables

See `.env.local` file (not tracked in git). Key variables:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `DATABASE_URL`

## When in Doubt

1. Check existing code patterns in the project
2. Review the relevant standard file in `/docs`
3. Run `npm run lint` to catch obvious issues
4. Ensure TypeScript compilation succeeds
5. Test functionality before committing

## Updates to These Standards

These standards evolve with the project. When proposing changes:
1. Update the relevant `/docs` file
2. Update this AGENTS.md if necessary
3. Document the rationale for the change

---

**Last Updated**: January 2026  
**Framework Version**: Next.js 16.1.1, TypeScript 5, React 19
