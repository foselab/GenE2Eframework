import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performLoginAndOpenUserMenu, selectItalianLanguage, verifyItalianLanguage } from './UC5_TC1.functions.js';

test.describe('UC5_TC1 - Selezione lingua italiana', () => {
  test('should select italian language successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");
    
    try {
      await performValidLogin(page, null);
      
      await performLoginAndOpenUserMenu(page, reporter);
      await selectItalianLanguage(page, reporter);
      await verifyItalianLanguage(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});