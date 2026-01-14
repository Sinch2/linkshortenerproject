# UI Component Standards

All UI components in LinkShortenerProject must use **shadcn/ui** components. No custom components are permitted.

## Core Rules

- ✅ Use shadcn/ui components directly for all UI needs
- ✅ Compose and combine shadcn/ui components to build features
- ✅ Style using Tailwind CSS and class-variance-authority (CVA)
- ✅ Follow shadcn/ui documentation for component usage
- ✅ Install components via `npx shadcn-ui@latest add <component>` when needed
- ❌ Do NOT create custom component wrappers
- ❌ Do NOT build components from scratch - use shadcn/ui
- ❌ Do NOT bypass shadcn/ui for "simplicity"

## Component Usage

### Importing Components

```typescript
// ✅ Correct
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

// ❌ Wrong
import MyCustomButton from "@/components/MyCustomButton"
```

### Styling Components

Use Tailwind CSS classes and CVA for styling:

```typescript
import { Button } from "@/components/ui/button"
import { cva, type VariantProps } from "class-variance-authority"

// Using CVA with shadcn/ui
const buttonVariants = cva(
  "inline-flex items-center justify-center",
  {
    variants: {
      variant: {
        primary: "bg-blue-600 text-white",
        secondary: "bg-gray-200 text-gray-900",
      },
    },
  }
)

export function CustomButton(props: VariantProps<typeof buttonVariants>) {
  return <Button className={buttonVariants(props)} />
}
```

### Common Component Needs

| Need | Solution |
|------|----------|
| Buttons | `shadcn/ui Button` |
| Forms & Inputs | `shadcn/ui Form`, `Input`, `Textarea`, etc. |
| Dropdowns | `shadcn/ui Select` or `DropdownMenu` |
| Modals/Dialogs | `shadcn/ui Dialog` |
| Alerts | `shadcn/ui Alert`, `AlertDialog` |
| Data Tables | `shadcn/ui` table primitives with TanStack Table |
| Cards | `shadcn/ui Card` |
| Navigation | `shadcn/ui NavigationMenu`, `Tabs` |
| Loading States | `shadcn/ui Skeleton`, `Spinner` (if available) |

## Component Installation

When you need a component:

1. Check if it's already installed: `ls components/ui/`
2. If not, install it: `npx shadcn-ui@latest add <component-name>`
3. Import and use immediately
4. Do NOT modify the installed component files

## Best Practices

### Composition Over Customization

```typescript
// ✅ Good: Compose existing components
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent } from "@/components/ui/card"

export function MyFeature() {
  return (
    <Card>
      <CardHeader>Title</CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  )
}
```

```typescript
// ❌ Bad: Creating custom wrappers
export function MyCustomCard({ title, children }) {
  return <div className="custom-card">{children}</div>
}
```

### Use shadcn/ui Form for All Forms

```typescript
import { useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormLabel, FormControl } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function MyForm() {
  const form = useForm()

  return (
    <Form {...form}>
      <FormField
        control={form.control}
        name="username"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Username</FormLabel>
            <FormControl>
              <Input placeholder="Enter username" {...field} />
            </FormControl>
          </FormItem>
        )}
      />
      <Button type="submit">Submit</Button>
    </Form>
  )
}
```

## Accessible Components

All shadcn/ui components are built with accessibility in mind:

- Use semantic HTML
- Follow ARIA guidelines automatically
- Test with keyboard navigation
- shadcn/ui handles focus management and screen readers

## When to Use Client Components

UI components typically need `"use client"` because they handle user interactions:

```typescript
"use client"

import { Button } from "@/components/ui/button"

export function InteractiveComponent() {
  return <Button onClick={() => alert("Clicked!")}>Click</Button>
}
```

---

**Last Updated**: January 2026
