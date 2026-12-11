import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { searchCensusSheetByName, viewCensusSheetDetails } from './UC3.2.1_TC1.functions.js';

test.describe('UC3.2.1_TC1 - Ricerca scheda censimento per nome con risultati validi', () => {
  test('should search census sheet by name and view details', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC1", "Ricerca scheda censimento per nome con risultati validi");
    
    await performLogin({ page, reporter });
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openCensusSheetSection({ page, reporter });
    
    await searchCensusSheetByName({ page, reporter });
    
    // Click on the first result to view details
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.page.locator('table tbody tr').first().click();
    
    await viewCensusSheetDetails({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});