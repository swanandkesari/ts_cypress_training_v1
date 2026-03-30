import { Page } from '@playwright/test';

/**
 * Page Object Model Template
 * Copy this template and customize for your page
 */
export class PageTemplate {
  /**
   * Private selectors: Centralize all selectors as static properties
   * This makes them easy to maintain if the UI changes
   */
  private static readonly SELECTORS = {
    // Form fields
    firstNameInput: '#firstName',
    lastNameInput: '#lastName',
    emailInput: '#userEmail',
    phoneInput: '#userNumber',
    
    // Buttons
    submitButton: '#submit',
    resetButton: '#reset',
    cancelButton: '.btn-cancel',
    
    // Verification elements
    successMessage: '.alert-success',
    errorMessage: '.alert-danger',
    resultContainer: '#result',
  };

  constructor(private page: Page) {}

  /**
   * Navigate to the page
   * @param baseURL - Base URL of the test site
   * @param path - Page path (e.g., '/form', '/login')
   */
  async goto(baseURL: string, path: string): Promise<void> {
    await this.page.goto(`${baseURL}${path}`);
  }

  /**
   * Wait for page to be fully loaded
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Fill form with data
   */
  async fillForm(data: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
  }): Promise<void> {
    if (data.firstName) {
      await this.page.fill(PageTemplate.SELECTORS.firstNameInput, data.firstName);
    }
    if (data.lastName) {
      await this.page.fill(PageTemplate.SELECTORS.lastNameInput, data.lastName);
    }
    if (data.email) {
      await this.page.fill(PageTemplate.SELECTORS.emailInput, data.email);
    }
    if (data.phone) {
      await this.page.fill(PageTemplate.SELECTORS.phoneInput, data.phone);
    }
  }

  /**
   * Submit the form
   */
  async submitForm(): Promise<void> {
    await this.page.click(PageTemplate.SELECTORS.submitButton);
  }

  /**
   * Get success message text
   */
  async getSuccessMessage(): Promise<string | null> {
    return this.page.locator(PageTemplate.SELECTORS.successMessage).textContent();
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string | null> {
    return this.page.locator(PageTemplate.SELECTORS.errorMessage).textContent();
  }

  /**
   * Check if page is in success state
   */
  async isSuccess(): Promise<boolean> {
    return this.page.locator(PageTemplate.SELECTORS.successMessage).isVisible();
  }

  /**
   * Check if page is in error state
   */
  async isError(): Promise<boolean> {
    return this.page.locator(PageTemplate.SELECTORS.errorMessage).isVisible();
  }

  /**
   * Reset the form
   */
  async resetForm(): Promise<void> {
    await this.page.click(PageTemplate.SELECTORS.resetButton);
  }

  /**
   * Cancel and go back
   */
  async cancel(): Promise<void> {
    await this.page.click(PageTemplate.SELECTORS.cancelButton);
  }
}
