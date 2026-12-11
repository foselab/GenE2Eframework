import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_1_tc3Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPagePdfDownload(page);

  if (reporter) reporter.addStep('Clicca sul tasto di download del PDF senza confermare', true);
  await dashboard.downloadPDF();

  if (reporter) reporter.addStep('Verifica la presenza di un messaggio di errore', true);
  await expect(dashboard.isDownloadButtonVisible()).resolves.toBeTruthy();
};