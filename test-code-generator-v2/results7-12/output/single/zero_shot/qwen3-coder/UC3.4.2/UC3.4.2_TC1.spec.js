import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { deleteCensusSheet, confirmCensusSheetDeletion } from './UC3.4.2_TC1.functions.js';

test.describe('UC3.4.2_TC1 - Elimina scheda censimento con conferma', () => {
  test('should delete census sheet with confirmation', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC1", "Elimina scheda censimento con conferma");
    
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
    
    // Delete census sheet
    await deleteCensusSheet({ page, reporter });
    
    // Confirm deletion
    await confirmCensusSheetDeletion({ page, reporter });
    
    // Verify success message is displayed
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});