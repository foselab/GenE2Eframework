import { test, expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const downloadPdfWithErrorConfirmation = async (page, reporter) => {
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
    reporter.addStep('Annulla la richiesta di download', true);
  }
  await download.cancel();

  if (reporter) {
    reporter.addStep('Verifica il messaggio di completamento dell’operazione', true);
  }
  await expect(download.path()).rejects.toThrow();
};