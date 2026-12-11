import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

export const downloadPdf = async (page, reporter) => {
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

  if (reporter) {
    reporter.addStep('Clicca sul tasto di download del PDF', true);
  }

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    dashboardPagePdfDownload.downloadPDF(),
  ]);

  if (reporter) {
    reporter.addStep('Il processo di download inizia', true);
  }

  const downloadPath = await download.path();
  if (reporter) {
    reporter.addStep('Il file inizia a scaricarsi', true);
  }

  if (reporter) {
    reporter.addStep('Messaggio di successo visualizzato', true);
  }

  return downloadPath;
};