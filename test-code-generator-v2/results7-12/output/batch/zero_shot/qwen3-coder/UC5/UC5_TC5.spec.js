import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performLoginAndOpenUserMenu, selectLanguageWithSpecialCharacters, verifyDefaultLanguage } from './UC5_TC5.functions.js';

test.describe('UC5_TC5 - Selezione lingua con caratteri speciali', () => {
  test('should handle language selection with special characters gracefully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC5", "Selezione lingua con caratteri speciali");
    
    try {
      await performValidLogin(page, null);
      
      await performLoginAndOpenUserMenu(page, reporter);
      await selectLanguageWithSpecialCharacters(page, reporter);
      await verifyDefaultLanguage(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});