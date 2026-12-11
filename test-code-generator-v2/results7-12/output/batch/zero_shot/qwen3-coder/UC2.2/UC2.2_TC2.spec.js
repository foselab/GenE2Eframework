import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { performSearchWithoutSelectingComune } from './UC2.2_TC2.functions.js';

test.describe('UC2.2_TC2 - Ricerca senza selezionare il comune', () => {
  test('should show error when no comune is selected', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC2", "Ricerca senza selezionare il comune");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboard(page, reporter);
      
      await performSearchWithoutSelectingComune(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});