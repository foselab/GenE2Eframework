import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { performSearch } from './UC2.2_TC1.functions.js';

test.describe('UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi', () => {
  test('should search and display illumination installations with valid parameters', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC1", "Ricerca impianti di illuminazione con parametri validi");
    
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
    
    await performSearch({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});