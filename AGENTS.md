# AGENTS.md - Developer Guidelines

This document provides guidelines for agents working on this Angular + DaisyUI landing page project.

## Project Overview

- **Framework**: Angular 21 (standalone components)
- **Styling**: Tailwind CSS 4 + DaisyUI 5
- **Testing**: Vitest (via Angular CLI)
- **TypeScript**: Strict mode enabled

## Build & Development Commands

### Development Server
```bash
npm start        # Start dev server at http://localhost:4200
npm run watch    # Build with watch mode for development
```

### Building
```bash
npm run build    # Production build (outputs to dist/)
```

### Testing
```bash
npm test                    # Run all tests with Vitest
npm test -- --watch         # Run tests in watch mode
npm test -- src/app/app.spec.ts           # Run single test file
npm test -- --run          # Run tests once (no watch)
```

### Code Quality
```bash
npx prettier --write .     # Format all files
npx prettier --check .     # Check formatting without writing
```

## Code Style Guidelines

### General Principles

- Use **standalone components** (Angular 21 default)
- Prefer **signal-based** state management where appropriate
- Use **OnPush change detection** for all components
- Keep components small and focused
- Use **readonly** for immutable data structures

### File Structure

```
src/app/
├── core/
│   ├── models/           # TypeScript interfaces/types
│   └── services/         # Angular services (injectable)
├── shared/
│   ├── components/       # Reusable UI components
│   └── ui/              # Small UI elements (section-title, etc.)
├── layout/              # Layout components (main-layout)
├── app.ts              # Root component
├── app.config.ts       # App configuration
└── app.routes.ts       # Routing configuration
```

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Components | kebab-case | `navbar.ts`, `footer.ts` |
| Classes | PascalCase | `Navbar`, `FooterComponent` |
| Interfaces | PascalCase | `NavItem`, `HeroContent` |
| Services | PascalCase | `LandingDataService` |
| Files (TS+HTML) | Same name | `navbar.ts` + `navbar.html` |

### Imports

- Use **path aliases** from `tsconfig.json` when available
- Group imports in this order:
  1. Angular core (`@angular/*`)
  2. External libraries (`@angular/router`, etc.)
  3. Internal services/models
  4. Relative imports (`../`, `./`)
- Use **barrel exports** (`index.ts`) for cleaner imports when appropriate

```typescript
// Good
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LandingDataService } from '../../../core/services/landing-data.service';
```

### TypeScript Guidelines

- **Always enable strict mode** - this project has `"strict": true`
- Use explicit types for function parameters and return types
- Use `readonly` for arrays and objects that shouldn't be mutated
- Avoid `any` - use `unknown` when type is truly unknown
- Use `interface` for object shapes, `type` for unions/aliases

```typescript
// Good
readonly navigation: readonly NavItem[] = [...];

// Avoid
navigation: NavItem[] = mutableArray;
```

### Component Structure

Use the standard Angular standalone component pattern:

```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

@Component({
  selector: 'app-component-name',
  imports: [],
  templateUrl: './component-name.html',
  styleUrl: './component-name.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComponentName {
  private readonly service = inject(ServiceName);

  protected readonly data = this.service.data;
}
```

### Template Guidelines

- Use **DaisyUI classes** for all UI components
- Use **semantic HTML** elements
- Keep templates clean - move logic to component class
- Use `*ngFor` with `trackBy` for lists
- Use async pipe with observables/signals when possible

### CSS/Styling

- This project uses **Tailwind CSS 4** with **DaisyUI 5**
- Import Tailwind and DaisyUI in `styles.css`:
  ```css
  @import "tailwindcss";
  @plugin "daisyui" {
    themes: dark --default;
  }
  ```
- Use DaisyUI component classes (btn, card, navbar, etc.)
- Use custom CSS only when DaisyUI doesn't provide needed styling

### Error Handling

- Use try/catch for async operations
- Return typed results from services
- Handle errors gracefully in components
- Use Angular's error handling mechanisms

### Testing Guidelines

- Create test files with `.spec.ts` suffix
- Use Vitest syntax (`describe`, `it`, `expect`)
- Test component rendering and basic interactions
- Mock services using Angular's testing utilities
- Run single tests with: `npm test -- <filepath>`

```typescript
import { describe, it, expect } from 'vitest';

describe('ComponentName', () => {
  it('should render', () => {
    // Test implementation
  });
});
```

### Prettier Configuration

The project uses Prettier with these settings (from package.json):
- Code is formatted with Prettier
- Run `npx prettier --write .` before committing

### Things to Avoid

- Don't use `ngModule` - use standalone components only
- Don't use `ViewEncapsulation.Emulated` - use `None` or default
- Don't mutate `readonly` properties
- Don't use `any` type
- Don't skip strict TypeScript checks
- Don't forget `ChangeDetectionStrategy.OnPush`
