import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openSaveTool, verifySaveToolInterface } from './UC4_TC1.functions.js';

test.describe('UC4_TC1 - Apertura modulo SAVE con successo', () => {
  test('should open SAVE tool successfully and verify interface elements', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC1", "Apertura modulo SAVE con successo");
    
    try {
      await performValidLogin(page, null);
      
      await openSaveTool(page, reporter);
      await verifySaveToolInterface(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});