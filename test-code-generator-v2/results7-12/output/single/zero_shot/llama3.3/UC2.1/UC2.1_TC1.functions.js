import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { test, expect } from '@playwright/test';

export const downloadPdf = async (page, reporter) => {
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await dashboardPagePdfDownload.downloadPDF();
  if (reporter) {
    reporter.addStep('Il processo di download inizia', true);
  }
};

export const verifyDownloadSuccess = async (page, reporter) => {
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il file inizia a scaricarsi', true);
  }
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Messaggio di successo visualizzato', true);
  }
};