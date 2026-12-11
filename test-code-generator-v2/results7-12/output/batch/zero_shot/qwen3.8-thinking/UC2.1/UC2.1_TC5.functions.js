import { expect } from '@playwright/test';

import fs from 'fs';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_loginAndVerifyHome(page, null);
  await step2_navigateToDashboard(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato e dashboard aperta', true);
  }
};

export const step2_downloadPDF = async (page, reporter) => {
  const downloadPage = new DashboardPagePdfDownload(page);
  await expect(downloadPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

  page.once('dialog', dialog => dialog.accept());
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    downloadPage.downloadPDF()
  ]);

  const suggestedFilename = download.suggestedFilename();
  const downloadPath = await download.path();
  if (reporter) {
    reporter.addStep(`Download completato, file: ${suggestedFilename}`, true);
  }
  return downloadPath;
};

export const step3_verifyFileDownloaded = async (page, reporter, downloadPath) => {
  const stats = fs.statSync(downloadPath);
  expect(stats.size).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`File presente nella cartella dei download, dimensione: ${stats.size} byte`, true);
  }
};

export const step4_verifyFileContent = async (page, reporter, downloadPath) => {
  const buffer = fs.readFileSync(downloadPath);
  const magicBytes = buffer.slice(0, 4).toString();
  expect(magicBytes).toBe('%PDF');
  if (reporter) {
    reporter.addStep('File aperto e contenuto verificato: formato PDF valido', true);
  }
};