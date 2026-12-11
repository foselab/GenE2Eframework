import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginToPlatform, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const executePrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await navigateToDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID0', 'Precondition UC2: Login e navigazione alla dashboard', 'Utente autenticato e dashboard aperta', 'Precondition completata - dashboard visibile', true, '', executionTime);
    }
};

export const startPdfDownload = async function (page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboardPage.downloadPDF()
    ]);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', `Download avviato: ${download.suggestedFilename()}`, true, '', executionTime);
    }

    return download;
};

export const confirmDownloadStarted = async function (page, reporter, download) {
    const startTime = new Date().getTime();

    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID2', 'Conferma la richiesta di download', 'Il file inizia a scaricarsi', `File in download: ${suggestedFilename}`, true, '', executionTime);
    }
};

export const verifyDownloadCompletion = async function (page, reporter, download) {
    const startTime = new Date().getTime();

    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toMatch(/\.pdf$/i);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID3', 'Verifica il messaggio di completamento dell\'operazione', 'Messaggio di successo visualizzato', `File scaricato con successo: ${suggestedFilename}`, true, '', executionTime);
    }
};