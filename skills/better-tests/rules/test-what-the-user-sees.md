---
title: Test what the user sees
category: isolation
order: 8
---

## When

Testing a component or page.

## Rule

Drive the UI the way a user does and assert on what a user can perceive.

- Find elements by role, label, or text. Use `data-testid` only when nothing else identifies the element.
- Interact with `userEvent` or real browser input, not by calling handlers or setting state.
- Assert on visible text, accessible state, and navigation. Don't read component state, props, hooks, or class names.

Use [Testing Library](https://testing-library.com/) for component tests and [Playwright](https://playwright.dev/) for tests in a real browser.

## Why

Users don't see state or props. A test that reads them passes when the screen is broken and fails when the internals are renamed. Role and label queries also fail when the markup stops being accessible, which is a real bug.

## Bad

```javascript
it('opens the menu', () => {
  const { container } = render(<Menu />);

  fireEvent.click(container.querySelector('.menu__toggle'));

  expect(container.querySelector('.menu')).toHaveClass('menu--open');
});
```

## Good

```javascript
it('opens the menu', async () => {
  render(<Menu />);

  await userEvent.click(screen.getByRole('button', { name: 'Menu' }));

  expect(screen.getByRole('menu')).toBeVisible();
});
```
