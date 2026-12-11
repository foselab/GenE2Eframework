import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { clickDownloadPDFButton, confirmDownloadRequest, verifyDownloadCompletionMessage } from './UC2.1_TC1.functions.js';

test.describe('UC2.1_TC1 - Download PDF con successo', () => {
  test('should download PDF successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboard(page, reporter);
      
      await clickDownloadPDFButton(page, reporter);
      
      await confirmDownloadRequest(page, reporter);
      
      await verifyDownloadCompletionMessage(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});