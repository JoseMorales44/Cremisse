<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Commit Message Convention

Use this structure for all commits:

```
<type>(<scope>): <subject>

Why: <reason for change>

What:
- <change 1>
- <change 2>
- <change 3>

Impact: <what this affects>
Architecture: <technical approach if relevant>
```

## Types
- **feat**: New feature
- **fix**: Bug fix
- **refactor**: Code restructuring without changing functionality
- **style**: UI/UX changes, styling
- **docs**: Documentation changes
- **test**: Adding or updating tests
- **chore**: Build process, dependencies, config updates

## Examples

```
feat(analytics): add Google Analytics 4 and Search Console integration with JSON-LD store schema
Why: Client requested analytics tracking, search console verification, and proper store schema markup for SEO.

What:
- Added GA4 gtag.js snippet in index.html with Vite env variable injection
- Added Google Search Console verification meta tag with env variable placeholder
- Declared VITE_GA4_MEASUREMENT_ID and VITE_GSC_VERIFICATION_CODE in .env.example and .env.local
- Added TypeScript type declarations for new env vars in vite-env.d.ts
- Updated JSON-LD schema with two Store entries (Norte and Sur locations)

Impact: GA4 tracking active with real measurement ID; GSC verification ready when code is provided; structured data improves local SEO for both physical stores.
Architecture: Vite HTML env replacement (%VITE_VAR%) for build-time injection, keeping secrets out of source control.
```

```
feat(cart): implement shopping cart with context API
Why: Users need to add products and checkout.

What:
- Created CartContext with add/remove/update quantity functions
- Added cart icon with item count badge in navigation
- Implemented cart drawer component with item list and totals
- Added "Add to cart" buttons in product pages

Impact: Users can now shop and manage cart before checkout.
Architecture: React Context for state management, persisted in localStorage.
```
