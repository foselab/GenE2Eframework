import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { attemptAccessWithoutPermission, verifyErrorMessage } from './UC4_TC2.functions.js';

test.describe('UC4_TC2 - Apertura modulo SAVE senza autorizzazione', () => {
  test('should block access to SAVE tool without permission and show error message', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC2", "Apertura modulo SAVE senza autorizzazione");
    
    try {
      await performValidLogin(page, null);
      
      await attemptAccessWithoutPermission(page, reporter);
      await verifyErrorMessage(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});