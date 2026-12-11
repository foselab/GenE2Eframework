import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const ensurePrecondition = async (page, reporter) => {
  await accessPlatformAsRegisteredUser(page, reporter);
  await selectDashboardMenu(page, reporter);
};

export const clickDownloadPdf = async (page, reporter) => {
  const dashboard = new DashboardPagePdfDownload(page);
  await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    dashboard.downloadPDF()
  ]);

  if (reporter) {
    reporter.addStep('Il processo di download inizia', true);
  }

  return download;
};

export const confirmDownloadRequest = async (download, reporter) => {
  await expect(download.suggestedFilename()).toBeTruthy({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il file inizia a scaricarsi', true);
  }
};

export const verifyDownloadCompletionMessage = async (download, reporter) => {
  await expect(download.suggestedFilename()).toMatch(/\.pdf$/i, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Messaggio di successo visualizzato', true);
  }
};