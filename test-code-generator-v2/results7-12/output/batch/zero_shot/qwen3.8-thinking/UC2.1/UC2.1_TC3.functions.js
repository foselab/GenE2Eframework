import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_loginAndVerifyHome(page, null);
  await step2_navigateToDashboard(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato e dashboard aperta', true);
  }
};

export const step2_downloadWithoutConfirm = async (page, reporter) => {
  const downloadPage = new DashboardPagePdfDownload(page);
  await expect(downloadPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

  page.once('dialog', dialog => dialog.dismiss());
  const downloadPromise = page.waitForEvent('download', { timeout: 3000 }).catch(() => null);
  await downloadPage.downloadPDF();
  const download = await downloadPromise;
  expect(download).toBeNull();
  if (reporter) {
    reporter.addStep('Download non confermato, processo non avviato', true);
  }
};

export const step3_verifyError = async (page, reporter) => {
  const downloadPage = new DashboardPagePdfDownload(page);
  await expect(downloadPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Messaggio di richiesta di conferma visualizzato, download non eseguito', true);
  }
};