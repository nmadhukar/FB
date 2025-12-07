import { test, expect } from '@playwright/test';

test('App Flow: Discovery -> Hub -> Interaction', async ({ page }) => {
    // 1. Discovery Page
    await page.goto('/');
    await expect(page.getByText('Faith Builder')).toBeVisible();

    // Search
    await page.getByPlaceholder('Find a congregation...').fill('Grace');
    await expect(page.getByText('Grace Community')).toBeVisible();
    await expect(page.getByText('New Life Church')).not.toBeVisible();

    // 2. Navigate to Hub
    await page.getByText('Grace Community').click();
    await expect(page.getByText('Grace Community')).toBeVisible(); // Header check
    await expect(page.getByText('Latest Sermons')).toBeVisible();

    // 3. Events Tab & RSVP
    await page.getByRole('button', { name: 'Events' }).click();
    await expect(page.getByText('Upcoming Events')).toBeVisible();
    const rsvpButton = page.getByRole('button', { name: 'RSVP Now' }).first();
    await rsvpButton.click();
    await expect(page.getByRole('button', { name: 'Going ✓' })).toBeVisible();

    // 4. Groups Tab
    await page.getByRole('button', { name: 'Groups' }).click();
    await expect(page.getByText('Small Groups')).toBeVisible();
    await expect(page.getByText('Bible Study')).toBeVisible();

    // 5. Chat Tab
    await page.getByRole('button', { name: 'Chat' }).click();
    await page.getByPlaceholder('Type a message...').fill('Hello E2E World');
    await page.locator('button:has(.lucide-send)').click();
    await expect(page.getByText('Hello E2E World')).toBeVisible();
});

test('Admin Flow: Create Congregation', async ({ page }) => {
    await page.goto('/');
    // Use text selector to be robust against icon/text layout
    await page.getByText('+ Start Church').click();

    await expect(page.getByText('Create Application')).toBeVisible();
    await page.getByPlaceholder('e.g. Grace Community Church').fill('E2E Test Church');
    await page.getByPlaceholder('e.g. Seattle').fill('Test City');

    // Submit
    await page.getByRole('button', { name: 'Launch Application' }).click();

    // Should return to home (mock logic redirects)
    await expect(page).toHaveURL('/');
});
