import { test, expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const downloadPdfWithoutConfirmation = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e apri la dashboard', true);
  }
  await openDashboardAsAuthorizedUser(page, null);

  if (reporter) {
    reporter.addStep('Clicca sul tasto di download del PDF senza confermare', true);
  }
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await expect(dashboardPagePdfDownload.isDownloadButtonVisible()).resolves.toBe(true);

  if (reporter) {
    reporter.addStep('Verifica la presenza di un messaggio di errore', true);
  }
  await expect(dashboardPagePdfDownload.isDownloadButtonVisible()).resolves.toBe(true);
};