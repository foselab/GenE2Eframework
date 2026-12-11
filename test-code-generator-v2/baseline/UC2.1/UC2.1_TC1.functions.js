import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

export const downloadPdf = async (page, reporter) => {
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    dashboardPagePdfDownload.downloadPDF(),
  ]);

  const suggestedFilename = download.suggestedFilename();
  await expect(suggestedFilename).toBeTruthy();

  if (reporter) {
    reporter.addStep(`Il browser ha avviato il download del file "${suggestedFilename}"`, true);
  }

  const downloadPath = await download.path();
  await expect(downloadPath).toBeTruthy();

  if (reporter) {
    reporter.addStep(`Il file "${suggestedFilename}" è stato salvato su disco`, true);
  }

  return downloadPath;
};
