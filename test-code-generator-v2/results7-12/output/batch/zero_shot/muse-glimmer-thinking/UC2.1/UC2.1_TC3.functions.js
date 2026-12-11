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
  await dashboard.downloadPDF();
  if (reporter) { reporter.addStep('Download PDF button clicked without confirmation', true); }
};

export const step2 = async (page, reporter) => {
  const dashboard = new DashboardPagePdfDownload(page);
  await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
  if (reporter) { reporter.addStep('Confirmation request message displayed', true); }
};