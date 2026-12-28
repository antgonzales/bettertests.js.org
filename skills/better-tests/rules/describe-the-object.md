---
title: Describe the object
order: 1
---

Be clear about what function, class constructor, or component you are
describing. [MDN](https://developer.mozilla.org/) shows how to describe
JavaScript objects and their usage. For example, MDN represents the function
`parseInt()` with open parentheses and no parameters. Check the documentation
for framework-specific examples.

## Bad

<!-- example:bad rules/01-describe-the-object.test.jsx -->

```jsx
// Problem: prose titles drift from the code and are hard to grep for.
describe("a function to transform data", () => {
  it("drops rows without an id", () => {
    const rows = [{ display_name: "No id", price_cents: 100 }];
    assert.deepEqual(transformData(rows), []);
  });
});

describe("the sign up form component", () => {
  it("asks for an email", () => {
    render(<SignUpForm />);
    expect(screen.getByRole("textbox", { name: "Email" })).toBeRequired();
  });
});
```

<!-- /example -->

## Good

<!-- example:good rules/01-describe-the-object.test.jsx -->

```jsx
describe("transformData()", () => {
  it("drops rows without an id", () => {
    const rows = [{ display_name: "No id", price_cents: 100 }];
    assert.deepEqual(transformData(rows), []);
  });
});

describe("<SignUpForm />", () => {
  it("asks for an email", () => {
    render(<SignUpForm />);
    expect(screen.getByRole("textbox", { name: "Email" })).toBeRequired();
  });
});
```

<!-- /example -->
