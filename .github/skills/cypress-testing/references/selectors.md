# Selector Strategies

## Priority Order

Use selectors in this order of preference:

### 1. IDs (Most Reliable)
```typescript
await page.click('#submitButton');
await page.fill('#emailInput', 'test@example.com');
```

### 2. Data Attributes (Test-Specific)
```typescript
await page.click('[data-testid="submit"]');
await page.locator('[data-automation="user-list"]');
```

### 3. ARIA/Semantic Selectors
```typescript
await page.click(page.getByRole('button', { name: 'Submit' }));
await page.getByLabel('Email Address').fill('test@example.com');
await page.getByPlaceholder('Enter your name');
```

### 4. XPath (Last Resort)
```typescript
// Only use when other methods fail
await page.click('//button[contains(text(), "Submit")]');
```

## Common Selector Patterns

### Form Elements

```typescript
// Input fields
await page.fill('#username', 'john');
await page.fill('input[type="password"]', 'pass123');

// Selects
await page.selectOption('#countrySelect', 'USA');

// Checkboxes
await page.check('label[for="agreeCheckbox"]');

// Radio buttons
await page.click('label[for="optionRadio"]');

// Textareas
await page.fill('#comments', 'My feedback...');
```

### Multiple Elements

```typescript
// Get by index
await page.locator('button').nth(0).click(); // First button
await page.locator('button').nth(-1).click(); // Last button

// Filter by text
await page.locator('button:has-text("Delete")').click();

// Filter by visible state
await page.locator('button:visible').first().click();
```

### Complex Selectors

```typescript
// Parent > Child
await page.click('.dialog >> button[type="submit"]');

// Element with attribute containing value
await page.click('button[class*="primary"]');

// Element with exact attribute
await page.click('button[data-status="active"]');

// Multiple conditions
await page.click('button:has-text("Save")[class="btn-primary"]');
```

## Playwright Locator Methods

### Precise Locators

```typescript
// By role (semantic, accessible)
page.getByRole('button', { name: 'Submit' })
page.getByRole('textbox', { name: 'Email' })

// By label text
page.getByLabel('Email Address')

// By placeholder
page.getByPlaceholder('Enter date')

// By text
page.getByText('Submit')

// By alt text (images)
page.getByAltText('Company logo')
```

### Relative Locators

```typescript
// Find button near label
page.getByRole('button', { name: 'Login' })
  .locator('..')  // Parent
  .locator('span')  // Sibling span

// Find input after label
page.getByText('Email').locator('../input')
```

## Debugging Selectors

### Verify Selector Works

```typescript
// Check if element exists
const exists = await page.locator('#elementId').isVisible();

// Get element count
const count = await page.locator('button').count();
console.log(`Found ${count} buttons`);

// Get all texts
const texts = await page.locator('button').allTextContents();
console.log(texts);
```

### Use Browser DevTools

1. Right-click on element → Inspect
2. Hover over elements in DevTools to highlight them
3. Test selectors in DevTools console:
   ```javascript
   document.querySelectorAll('#myId')
   document.querySelector('[data-testid="btn"]')
   ```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Selector times out | Element not loaded, use `waitForSelector()` |
| "Strict mode violation" | Multiple elements match; make selector more specific |
| Element is not clickable | Element may be hidden; check visibility |
| Text not found | Verify exact text match (case-sensitive) |
| XPath fragile | Use CSS selectors or data attributes instead |

## Best Practices

✅ Use stable, semantic selectors
✅ Prefer IDs and data attributes
✅ Use accessibility locators when possible
✅ Keep selectors readable and maintainable
✅ Extract complex selectors into page objects

❌ Avoid fragile class selectors
❌ Avoid generic selectors like `div`
❌ Don't hardcode text in XPath
❌ Don't rely on element position
