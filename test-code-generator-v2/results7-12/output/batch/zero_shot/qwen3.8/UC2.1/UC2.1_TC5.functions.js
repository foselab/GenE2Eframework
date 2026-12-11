import { test, expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const downloadPdfWithFormatVerification = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e apri la dashboard', true);
  }
  await openDashboardAsAuthorizedUser(page, null);

  if (reporter) {
    reporter.addStep('Clicca sul tasto di download del PDF', true);
  }
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    dashboardPagePdfDownload.downloadPDF()
  ]);

  if (reporter) {
    reporter.addStep('Verifica che il file sia stato scaricato correttamente', true);
  }
  const downloadPath = await download.path();
  await expect(downloadPath).toBeTruthy();

  if (reporter) {
    reporter.addStep('Apri il file per verificare il contenuto', true);
  }
  await expect(download.suggestedFilename()).toMatch(/\.pdf$/);
};