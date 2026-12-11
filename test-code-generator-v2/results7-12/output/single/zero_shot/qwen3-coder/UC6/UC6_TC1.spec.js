import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { performLogout } from './UC6_TC1.functions.js';

test.describe('UC6_TC1 - Logout utente con successo', () => {
  test('should logout successfully and show success message', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC1", "Logout utente con successo");
    
    await performLogin({ page, reporter });
    
    if (reporter) {
      reporter.addStep('Accedi al sistema come utente registrato');
    }
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await performLogout({ page, reporter });
    
    // Verify the user is logged out by checking that the user icon is not visible
    await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});