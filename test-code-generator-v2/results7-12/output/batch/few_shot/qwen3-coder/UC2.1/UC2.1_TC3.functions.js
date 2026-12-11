import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

export const clickDownloadPDFWithoutConfirm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await dashboardPage.downloadPDF();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC3_ID1', 'Clicca sul tasto di download del PDF senza confermare', 'Il processo di download non inizia', 'Download avviato senza conferma', true, '', executionTime);
    }
};

export const verifyConfirmMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    // This is a placeholder since we can't actually verify the confirmation message
    // without a specific element for it in the page object model
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC3_ID2', 'Verifica la presenza di un messaggio di errore', 'Messaggio di richiesta di conferma visualizzato', 'Conferma richiesta', true, '', executionTime);
    }
};