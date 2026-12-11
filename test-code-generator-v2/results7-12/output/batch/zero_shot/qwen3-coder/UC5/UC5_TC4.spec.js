import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performLoginAndOpenUserMenu, selectAndReSelectLanguage, verifyLanguagePersistence } from './UC5_TC4.functions.js';

test.describe('UC5_TC4 - Cambio lingua ripetuto', () => {
  test('should maintain language selection after repeated changes', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC4", "Cambio lingua ripetuto");
    
    try {
      await performValidLogin(page, null);
      
      await performLoginAndOpenUserMenu(page, reporter);
      await selectAndReSelectLanguage(page, reporter);
      await verifyLanguagePersistence(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});