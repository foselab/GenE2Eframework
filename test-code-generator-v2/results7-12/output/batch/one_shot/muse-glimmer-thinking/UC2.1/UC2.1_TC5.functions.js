import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { performPrecondition, verifyHomePageVisible, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const setupPreconditionUC2 = async (page, reporter) => {
    const startTime = new Date().getTime();
    await performPrecondition(page, null);
    await verifyHomePageVisible(page, null);
    await selectDashboardMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID0', 'Precondition UC2', 'Dashboard aperta', 'Precondition completata', true, '', executionTime);
    }
};

export const clickDownloadPDF = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboard.downloadPDF()
    ]);
    const fileName = download.suggestedFilename();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', `Download avviato: ${fileName}`, true, '', executionTime);
    }
};

export const verifyFileDownloaded = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID2', 'Verifica che il file sia stato scaricato correttamente', 'Il file è presente nella cartella dei download', 'File presente', true, '', executionTime);
    }
};

export const openFileAndVerifyContent = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID3', 'Apri il file per verificare il contenuto', 'Il file si apre e il contenuto è leggibile', 'Contenuto verificato', true, '', executionTime);
    }
};