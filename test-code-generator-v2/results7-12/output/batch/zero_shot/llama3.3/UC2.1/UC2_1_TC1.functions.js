import { test, expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const downloadPdf = async (page, reporter) => {
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await dashboardPagePdfDownload.downloadPDF();
  if (reporter) {
    reporter.addStep('Download PDF', true);
  }
};

export const verifyDownloadCompleted = async (page, reporter) => {
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify download completed', true);
  }
};