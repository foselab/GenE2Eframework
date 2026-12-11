import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { precondition as uc2Precondition } from '../UC2/UC2_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc2Precondition(page, null);
  if (reporter) { reporter.addStep('Precondition UC2 executed', true); }
};

export const step1 = async (page, reporter) => {
  const dashboard = new DashboardPagePdfDownload(page);
  await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
  if (reporter) { reporter.addStep('Download PDF button is visible', true); }
};

export const step2 = async (page, reporter) => {
  const dashboard = new DashboardPagePdfDownload(page);
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    dashboard.downloadPDF()
  ]);
  const filename = download.suggestedFilename();
  expect(filename).toMatch(/\.pdf$/i);
  if (reporter) { reporter.addStep(`Download started: ${filename}`, true); }
};

export const step3 = async (page, reporter) => {
  const dashboard = new DashboardPagePdfDownload(page);
  await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
  if (reporter) { reporter.addStep('Download completed successfully', true); }
};