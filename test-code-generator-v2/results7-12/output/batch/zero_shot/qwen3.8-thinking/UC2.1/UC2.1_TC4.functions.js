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

export const step2_downloadAndCancel = async (page, reporter) => {
  const downloadPage = new DashboardPagePdfDownload(page);
  await expect(downloadPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

  page.once('dialog', dialog => dialog.dismiss());
  const downloadPromise = page.waitForEvent('download', { timeout: 3000 }).catch(() => null);
  await downloadPage.downloadPDF();
  const download = await downloadPromise;
  expect(download).toBeNull();
  if (reporter) {
    reporter.addStep('Prima richiesta annullata, download non avviato', true);
  }
};

export const step3_retryDownload = async (page, reporter) => {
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
    reporter.addStep(`Ripetizione riuscita, file scaricato: ${suggestedFilename}`, true);
  }
  return downloadPath;
};

export const step4_verifySuccess = async (page, reporter, downloadPath) => {
  const stats = fs.statSync(downloadPath);
  expect(stats.size).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`Messaggio di successo: file scaricato, dimensione ${stats.size} byte`, true);
  }
};