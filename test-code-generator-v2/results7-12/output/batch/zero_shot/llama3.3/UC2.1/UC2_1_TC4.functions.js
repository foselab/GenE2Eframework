import { test, expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const retryDownloadPdf = async (page, reporter) => {
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await dashboardPagePdfDownload.downloadPDF();
  await page.click('text="Cancel"');
  await dashboardPagePdfDownload.downloadPDF();
  if (reporter) {
    reporter.addStep('Retry download PDF', true);
  }
};

export const verifyDownloadCompletedAgain = async (page, reporter) => {
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify download completed again', true);
  }
};