import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_1_tc4Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPagePdfDownload(page);

  if (reporter) reporter.addStep('Clicca sul tasto di download del PDF e annulla la richiesta', true);
  await dashboard.downloadPDF();
  await expect(dashboard.isDownloadButtonVisible()).resolves.toBeTruthy();

  if (reporter) reporter.addStep('Ripeti la richiesta di download', true);
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    dashboard.downloadPDF()
  ]);

  if (reporter) reporter.addStep('Verifica il messaggio di completamento dell\'operazione', true);
  await expect(download.suggestedFilename()).toContain('.pdf', { timeout: 10000 });
};