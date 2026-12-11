import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { downloadCensusSheet, waitForDownloadToComplete } from './UC3.4.1_TC1.functions.js';

test.describe('UC3.4.1_TC1 - Download scheda censimento con successo', () => {
  test('should download census sheet successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC1", "Download scheda censimento con successo");
    
    await performLogin({ page, reporter });
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openCensusSheetSection({ page, reporter });
    
    // Verify the census sheet section is opened
    await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
    
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchByName();
    
    // Wait for results to load
    await censusSheetPage.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 });
    
    // Verify the list of census sheets is visible
    const hasResults = await censusSheetPage.hasResults();
    expect(hasResults).toBe(true);
    
    // Click on download action
    await downloadCensusSheet({ page, reporter });
    
    // Wait for download to complete
    await waitForDownloadToComplete({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});