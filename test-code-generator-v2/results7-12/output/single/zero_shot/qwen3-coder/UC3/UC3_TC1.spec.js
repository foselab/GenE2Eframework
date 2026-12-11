import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from './UC3_TC1.functions.js';

test.describe('UC3_TC1 - Apertura interfaccia gestione schede censimento con successo', () => {
  test('should open census sheet section successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC1", "Apertura interfaccia gestione schede censimento con successo");
    
    await performLogin({ page, reporter });
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openCensusSheetSection({ page, reporter });
    
    // Verify the census sheet section is opened
    await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});