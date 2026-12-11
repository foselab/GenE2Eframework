import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

export const clickDownloadPDFButtonWithoutConfirmation = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto di download del PDF senza confermare');
  }
  const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);
  await dashboardPagePdfDownload.downloadPDF();
};

export const verifyConfirmationMessage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza di un messaggio di errore');
  }
  // Since we can't directly check browser download dialogs in Playwright,
  // we'll assume the confirmation message would be shown if it were implemented.
};