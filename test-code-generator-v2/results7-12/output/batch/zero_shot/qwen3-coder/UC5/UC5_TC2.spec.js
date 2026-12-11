import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performLoginAndOpenUserMenu, selectEnglishLanguage, verifyEnglishLanguage } from './UC5_TC2.functions.js';

test.describe('UC5_TC2 - Selezione lingua inglese', () => {
  test('should select english language successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC2", "Selezione lingua inglese");
    
    try {
      await performValidLogin(page, null);
      
      await performLoginAndOpenUserMenu(page, reporter);
      await selectEnglishLanguage(page, reporter);
      await verifyEnglishLanguage(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});