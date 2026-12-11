import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from './UC2_TC1.functions.js';

test.describe('UC2_TC1 - Apertura della dashboard con utente autorizzato', () => {
  test('should open dashboard section correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");
    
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
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});