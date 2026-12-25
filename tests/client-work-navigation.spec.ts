import { test, expect } from '@playwright/test';

test('navigate from Services to Client Work and verify the page heading', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  // Select Services from the header navigation.
  await page.getByRole('link', { name: 'Services', exact: true }).last().click();
  await expect(page).toHaveURL(/epam\.com\/services$/);

  // Open Client Work from the Services page.
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Verify the Client Work page heading is visible.
  await expect(page.getByRole('heading', { name: 'Client Work', level: 1 })).toBeVisible();
});
