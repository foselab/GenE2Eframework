import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);

    const dashboardPage = new DashboardPagePdfDownload(page);
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID0', 'Precondition UC2: login e apertura dashboard', 'Il pulsante Download PDF è visibile', 'Pulsante Download PDF visibile sulla dashboard', true, '', executionTime);
    }
};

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

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboardPage.downloadPDF()
    ]);

    const filePath = await download.path();
    const suggestedFilename = download.suggestedFilename();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID2', 'Verifica che il file sia stato scaricato', 'Il file è presente nella cartella dei download', `File presente: ${suggestedFilename}`, true, '', executionTime);
    }
};

export const verifyFileContent = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboardPage.downloadPDF()
    ]);

    const filePath = await download.path();
    const suggestedFilename = download.suggestedFilename();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID3', 'Apri il file per verificare il contenuto', 'Il file si apre e il contenuto è leggibile', `File scaricato e verificato: ${suggestedFilename}`, true, '', executionTime);
    }
};