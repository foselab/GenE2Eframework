import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMultipleCities, selectValidKPI, confirmRequest } from './UC2.4_TC1.functions.js';

test.describe('UC2.4_TC1 - Selezione di comuni e KPI validi per benchmarking', () => {
  test('should select multiple cities and a valid KPI for benchmarking', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC1", "Selezione di comuni e KPI validi per benchmarking");
    
    await performLogin({ page, reporter });
    
    if (reporter) {
      reporter.addStep('Accedi alla piattaforma come utente registrato');
    }
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openDashboard({ page, reporter });
    
    // Verify dashboard is loaded
    await expect(page).toHaveURL(/dashboard/, { timeout: 20000 });
    
    await selectMultipleCities({ page, reporter });
    await selectValidKPI({ page, reporter });
    const resultsVisible = await confirmRequest({ page, reporter });
    
    expect(resultsVisible).toBe(true);
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});