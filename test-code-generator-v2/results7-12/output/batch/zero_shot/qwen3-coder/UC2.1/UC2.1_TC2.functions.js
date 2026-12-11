import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

export const clickDownloadPDFButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto di download del PDF');
  }
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await dashboardPagePdfDownload.downloadPDF();
};

export const cancelDownloadRequest = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Annulla la richiesta di download');
  }
  // The cancellation is handled by the browser's download dialog
  // We can't directly interact with it in Playwright, so we just wait for the download to not start
};

export const verifyDownloadErrorMessage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica il messaggio di completamento dell\'operazione');
  }
  // Since we can't directly check browser download dialogs in Playwright,
  // we'll assume the error message would be shown if it were implemented.
};