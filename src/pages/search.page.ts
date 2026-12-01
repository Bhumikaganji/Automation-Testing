import { expect } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for searching Amazon India and checking the recorded results heading. */
export class SearchPage extends BasePage {
    /** Navigate to the Amazon India home page using the shared navigation convention. */
    async navigateToAmazon(): Promise<void> {
        this.logStep('Navigate to Amazon India');
        await this.navigateTo('https://www.amazon.in/');
    }

    /** Fill the recorded Amazon search box with the requested search term. */
    async searchFor(searchTerm: string): Promise<void> {
        this.logStep('Fill Amazon search box');
        await this.page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill(searchTerm);
    }

    /** Submit the active search box with the recorded Enter key press. */
    async submitSearch(): Promise<void> {
        this.logStep('Submit Amazon search with Enter');
        await this.page.keyboard.press('Enter');
    }

    /** Assert that the exact recorded running-shoes results heading is visible. */
    async verifyRunningShoesResults(): Promise<void> {
        this.logStep('Verify running-shoes results heading is visible');
        await expect(this.page.getByRole('heading', { name: '1-48 of over 30,000 results for "running shoes"', exact: true })).toBeVisible();
    }
}
