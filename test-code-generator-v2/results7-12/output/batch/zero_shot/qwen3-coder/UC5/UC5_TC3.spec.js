import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performLoginAndOpenUserMenu, selectUnsupportedLanguage, verifyDefaultLanguage } from './UC5_TC3.functions.js';

test.describe('UC5_TC3 - Selezione lingua non supportata', () => {
  test('should handle unsupported language selection gracefully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC3", "Selezione lingua non supportata");
    
    try {
      await performValidLogin(page, null);
      
      await performLoginAndOpenUserMenu(page, reporter);
      await selectUnsupportedLanguage(page, reporter);
      await verifyDefaultLanguage(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});