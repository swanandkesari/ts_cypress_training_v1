/**
 * Page Object Template Generator
 * 
 * Usage: node ./scripts/generate-page-object.js PageName
 * Example: node ./scripts/generate-page-object.js LoginPage
 */

const fs = require('fs');
const path = require('path');

const pageName = process.argv[2];

if (!pageName) {
  console.error('Error: Page name required');
  console.error('Usage: node generate-page-object.js PageName');
  process.exit(1);
}

// Convert PascalCase to camelCase for filename
const fileName = pageName.charAt(0).toLowerCase() + pageName.slice(1);
const filePath = path.join(__dirname, '..', 'page', `${fileName}.ts`);

// Check if file already exists
if (fs.existsSync(filePath)) {
  console.error(`Error: File already exists at ${filePath}`);
  process.exit(1);
}

// Template
const template = `import { Page } from '@playwright/test';

/**
 * Page Object Model for ${pageName}
 * Contains selectors and methods for interacting with ${pageName}
 */
export class ${pageName} {
  /**
   * Selectors as private static properties
   * Keep selectors centralized for easy maintenance
   */
  private static readonly SELECTORS = {
    // Example selectors
    // mainHeading: 'h1',
    // submitButton: '#submit',
    // emailInput: '#email',
  };

  constructor(private page: Page) {}

  /**
   * Navigate to this page
   */
  async goto(baseURL: string): Promise<void> {
    await this.page.goto(\`\${baseURL}/${'TODO_PAGE_PATH'}\`);
  }

  /**
   * Example method: Fill email field
   */
  async fillEmail(email: string): Promise<void> {
    // TODO: Update selector
    // await this.page.fill(${pageName}.SELECTORS.emailInput, email);
  }

  /**
   * Example method: Click submit button
   */
  async submitForm(): Promise<void> {
    // TODO: Update selector
    // await this.page.click(${pageName}.SELECTORS.submitButton);
  }

  /**
   * Example method: Get page heading text
   */
  async getHeadingText(): Promise<string | null> {
    // TODO: Update selector
    // return this.page.locator(${pageName}.SELECTORS.mainHeading).textContent();
    return null;
  }

  /**
   * Example method: Verify page loaded
   */
  async isLoaded(): Promise<boolean> {
    // TODO: Add verification logic
    return true;
  }
}
`;

// Ensure directory exists
const dir = path.dirname(filePath);
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// Write file
fs.writeFileSync(filePath, template);
console.log(`✓ Created page object: ${filePath}`);
console.log('');
console.log('Next steps:');
console.log('1. Update SELECTORS with actual element selectors');
console.log('2. Implement page-specific methods');
console.log('3. Use in tests: import { ${pageName} } from \'./page/${fileName}\'');
