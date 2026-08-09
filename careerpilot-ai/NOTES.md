# Accessibility Playground Notes

## Purpose
I implemented Modal, Tabs, and Disclosure from scratch using React + TypeScript without a component library.

## Modal: What I Missed

### Gap 1: React Portals and DOM Hierarchy
My implementation: Renders the modal dialog in-place within the regular component tree where it is invoked.
shadcn: Uses `DialogPortal` (from `@radix-ui/react-dialog`) to render the modal at the end of the `document.body`.
Why it matters: Rendering in-place can cause z-index issues or clipping if a parent element has `overflow: hidden` or a lower z-index stacking context. Portals guarantee the modal sits above all other content.

### Gap 2: Body Scroll Locking and Outside Interaction
My implementation: Traps focus correctly, but the user can still scroll the background body behind the modal, and background elements are still visible to screen readers.
shadcn: Automatically locks the body scroll when the dialog is open and applies `aria-hidden="true"` to the rest of the page.
Why it matters: Allowing background scrolling is disorienting for users. Not hiding background content with `aria-hidden` means screen reader users might accidentally navigate out of the modal's context or become confused by background content.

## Tabs: What I Missed

### Gap 1: Handling Disabled Tabs during Navigation
My implementation: Arrow key navigation strictly increments or decrements the current active index (`index + 1`). It does not account for skipped tabs.
shadcn: The Radix `TabsList` primitive automatically skips disabled tabs during arrow key navigation.
Why it matters: If a tab is disabled (e.g. user lacks permission to view it), my implementation would focus a disabled element or break the flow. Shadcn seamlessly skips to the next interactive tab, matching W3C specifications.

### Gap 2: Data-State Attributes for Robust Styling
My implementation: Relies on inline conditional logic for CSS classes (e.g., `isActive ? 'text-deep-emerald' : 'text-gray-400'`) and manually sets `aria-selected`.
shadcn: Applies robust `data-state="active"` or `data-state="inactive"` attributes to tabs and panels.
Why it matters: Relying on data attributes decouples the component logic from the styling layer. It allows developers to style the active state cleanly using Tailwind variants like `data-[state=active]:text-primary` without hacking the component source code.

## Keyboard Testing
Modal: Tab [PASS] • Shift+Tab [PASS] • Escape [PASS] • Focus restoration [PASS]
Tabs: Tab [PASS] • Arrow Right [PASS] • Arrow Left [PASS]
Disclosure: Tab [PASS] • Enter [PASS] • Space [PASS]

## What I Learned
Implementing ARIA patterns manually highlights how many hidden edge cases (like disabled tabs, scroll locking, or portal rendering) exist in UI development. While creating a basic focus trap or arrow-key navigation is straightforward, a robust library like Radix (used by shadcn/ui) covers accessibility, focus management, and DOM structure far more comprehensively than standard manual implementations.
