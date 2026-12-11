import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { clickDownloadPDFButton, confirmDownloadRequest, verifyDownloadCompletionMessage } from './UC2.1_TC1.functions.js';

test.describe('UC2.1_TC1 - Download PDF con successo', () => {
  test('should download PDF successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");
    
    await performLogin({ page, reporter });
    
    if (reporter) {
      reporter.addStep('Accedi alla piattaforma come utente registrato');
    }
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openDashboard({ page, reporter });
    
    // Verify dashboard is loaded
    await expect(page).toHaveURL(/dashboard/, { timeout: 20000 });
    
    // Click download PDF button
    await clickDownloadPDFButton({ page, reporter });
    
    // Confirm download request (handled by browser)
    await confirmDownloadRequest({ page, reporter });
    
    // Wait for download to complete and verify it started
    const downloadPromise = page.waitForEvent('download');
    await clickDownloadPDFButton({ page, reporter });
    const download = await downloadPromise;
    
    // Verify the download started
    expect(download.suggestedFilename()).toContain('.pdf');
    
    // Verify completion message (we can't directly check for a success message after download)
    await verifyDownloadCompletionMessage({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});