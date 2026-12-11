import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { clickDownloadPDFButton, cancelDownloadRequest, verifyDownloadErrorMessage } from './UC2.1_TC2.functions.js';

test.describe('UC2.1_TC2 - Download PDF con errore di conferma', () => {
  test('should show error when download is cancelled', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC2", "Download PDF con errore di conferma");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboard(page, reporter);
      
      await clickDownloadPDFButton(page, reporter);
      
      await cancelDownloadRequest(page, reporter);
      
      await verifyDownloadErrorMessage(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});