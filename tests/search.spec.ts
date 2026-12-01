import { test } from '../test-setup/fixtures';
import { SearchPage } from '../src/pages/search.page';

/** Runs the recorded Amazon India search for running shoes and verifies its results. */
test('search Amazon India for running shoes', async ({ page, context, browser, logger, allureReporter }) => {
    logger.info('Step 1: Navigate to Amazon India');
    allureReporter.addStep('Step 1: Navigate to Amazon India');
    const searchPage = new SearchPage(page, context, browser);
    await searchPage.navigateToAmazon();

    logger.info('Step 2: Search for running shoes');
    allureReporter.addStep('Step 2: Search for running shoes');
    await searchPage.searchFor('running shoes');

    logger.info('Step 3: Submit the search with Enter');
    allureReporter.addStep('Step 3: Submit the search with Enter');
    await searchPage.submitSearch();

    logger.info('Step 4: Verify running-shoes results');
    allureReporter.addStep('Step 4: Verify running-shoes results');
    await searchPage.verifyRunningShoesResults();
});
