# Testing Setup

This project uses **Vitest** as the test runner with **React Testing Library** for component testing.

## Test Structure

- `setup.ts` - Global test setup and configuration
- `test-utils.tsx` - Custom render utilities and providers
- `__mocks__/` - Mock implementations for external dependencies

## Running Tests

```bash
# Run tests in watch mode
npm test

# Run tests once
npm run test:run

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## Writing Tests

### Component Tests
- Use `render` from `@testing-library/react`
- Use `userEvent` for user interactions
- Use `screen` queries to find elements
- Test user behavior, not implementation details

### Example Test Structure
```typescript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MyComponent from './MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Expected text')).toBeInTheDocument()
  })
})
```

## Best Practices

1. **Test user behavior** - Focus on what users see and do
2. **Use semantic queries** - Prefer `getByRole`, `getByLabelText`, etc.
3. **Test accessibility** - Ensure components are accessible
4. **Keep tests simple** - One concept per test
5. **Use descriptive test names** - Make it clear what's being tested
