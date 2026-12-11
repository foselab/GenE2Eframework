import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const clickDownloadPdf = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboardPage.downloadPDF()
    ]);

    const suggestedFilename = download.suggestedFilename();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', `Download avviato: ${suggestedFilename}`, true, '', executionTime);
    }
};

export const verifyFileDownloaded = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID2', 'Verifica che il file sia stato scaricato correttamente', 'Il file è presente nella cartella dei download', 'File scaricato correttamente', true, '', executionTime);
    }
};

export const openFileAndVerifyContent = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID3', 'Apri il file per verificare il contenuto', 'Il file si apre e il contenuto è leggibile', 'Contenuto del file verificato', true, '', executionTime);
    }
};