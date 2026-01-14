# Authentication Standards

## Overview

All authentication in LinkShortenerProject is handled exclusively by **Clerk**. No alternative authentication methods are permitted.

## Core Rules

### ✅ Required Patterns

- **Clerk Integration**: Use Clerk for all authentication operations
- **Protected Routes**: `/dashboard` and all admin routes require authentication
- **Modal Auth UI**: Sign up and sign in flows must launch as modals (not full-page redirects)
- **Redirect Logic**: Authenticated users accessing home page must redirect to `/dashboard`
- **Auth Guards**: Use Clerk middleware to protect routes before they render

### ❌ Prohibited

- Custom authentication implementations
- Database-managed user credentials
- Alternative OAuth providers (use Clerk's provider integrations instead)
- Unprotected access to `/dashboard`
- Full-page authentication redirects (must use modals)

## Implementation Details

### Protected Routes

Use Clerk's authentication middleware to protect the `/dashboard` route:

```typescript
import { auth } from '@clerk/nextjs/server'

export default async function DashboardLayout({ children }) {
  const { userId } = await auth()
  
  if (!userId) {
    // Redirect to home or Clerk will handle
    redirect('/')
  }
  
  return <>{children}</>
}
```

### Home Page Redirect Logic

For authenticated users on home page, redirect to dashboard:

```typescript
'use client'

import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { useEffect } from 'react'

export default function HomePage() {
  const router = useRouter()
  const { isSignedIn, isLoaded } = useUser()

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push('/dashboard')
    }
  }, [isLoaded, isSignedIn, router])

  if (!isLoaded) return null
  
  return <YourHomePageContent />
}
```

### Modal-Based Auth UI

Clerk sign-in and sign-up must use modal components:

```typescript
import { SignIn, SignUp } from '@clerk/nextjs/components'

// Use modal variants
<SignIn routing="virtual" />
<SignUp routing="virtual" />
```

## Environment Variables

Required Clerk environment variables in `.env.local`:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=<your_key>
CLERK_SECRET_KEY=<your_secret>
```

## User Object Access

Access authenticated user information throughout the app:

```typescript
// Server Component
import { auth } from '@clerk/nextjs/server'

const { userId, sessionId } = await auth()

// Client Component
import { useUser } from '@clerk/nextjs'

const { user, isSignedIn, isLoaded } = useUser()
```

## Middleware (if needed)

Configure Clerk middleware in `middleware.ts`:

```typescript
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)'])

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect()
})

export const config = {
  matcher: ['/((?!_next|static|public).*)'],
}
```

## Clerk Provider Setup

Ensure `ClerkProvider` wraps your app in `layout.tsx`:

```typescript
import { ClerkProvider } from '@clerk/nextjs'

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html>
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}
```

## Testing Authentication

When testing protected routes:
- Verify unauthenticated users cannot access `/dashboard`
- Verify signed-in users are redirected from `/` to `/dashboard`
- Verify modal auth UI loads without full-page redirects
- Test across sign-in, sign-up, and sign-out flows

## References

- [Clerk Documentation](https://clerk.com/docs)
- [Clerk Next.js Integration](https://clerk.com/docs/references/nextjs/overview)
- [AGENTS.md](../AGENTS.md) - Main development standards

---

**Last Updated**: January 2026
