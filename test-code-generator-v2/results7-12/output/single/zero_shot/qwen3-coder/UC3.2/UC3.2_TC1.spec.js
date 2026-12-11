import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { searchCensusSheet } from './UC3.2_TC1.functions.js';

test.describe('UC3.2_TC1 - Ricerca con parametri validi', () => {
  test('should search census sheets with valid parameters', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC1", "Ricerca con parametri validi");
    
    await performLogin({ page, reporter });
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openCensusSheetSection({ page, reporter });
    
    await searchCensusSheet({ page, reporter });
    
    // Verify results are displayed
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.page.locator('table tbody tr')).toHaveCount(1, { timeout: 10000 });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});