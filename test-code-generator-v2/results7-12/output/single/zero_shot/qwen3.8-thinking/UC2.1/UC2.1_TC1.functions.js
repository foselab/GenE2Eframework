import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import {
  precondition_loggedIn,
  step2_selectDashboard
} from '../UC2/UC2_TC1.functions.js';

export const precondition_onDashboard = async (page, reporter) => {
  await precondition_loggedIn(page, null);
  await step2_selectDashboard(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato e dashboard aperta', true);
  }
};

export const step1_clickDownloadPDF = async (page, reporter) => {
  const dashboardPage = new DashboardPagePdfDownload(page);
  await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    dashboardPage.downloadPDF()
  ]);

  if (reporter) {
    reporter.addStep('Download PDF avviato', true);
  }

  return download;
};

export const step2_verifyDownloadStarted = async (page, download, reporter) => {
  const suggestedFilename = download.suggestedFilename();
  expect(suggestedFilename).toBeTruthy();
  if (reporter) {
    reporter.addStep(`File in download: ${suggestedFilename}`, true);
  }
};

export const step3_verifyCompletion = async (page, download, reporter) => {
  const downloadPath = await download.path();
  expect(downloadPath).toBeTruthy();
  if (reporter) {
    reporter.addStep(`File scaricato con successo: ${downloadPath}`, true);
  }
};