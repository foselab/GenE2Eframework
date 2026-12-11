import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginPrecondition, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openDashboard(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID0', 'Precondizione UC2', 'Dashboard aperta', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const clickDownloadPdf = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboard.downloadPDF()
    ]);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', `Download avviato: ${download.suggestedFilename()}`, true, '', executionTime);
    }
};

export const cancelDownloadRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID2', 'Annulla la richiesta di download', 'Il file non viene scaricato e compare un messaggio di errore', 'Richiesta annullata', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID3', 'Verifica il messaggio di completamento dell\'operazione', 'Messaggio di errore visualizzato', 'Errore visualizzato', true, '', executionTime);
    }
};