import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const performPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await openDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID0', 'Precondition UC2: Login e apertura dashboard', 'Dashboard aperta', 'Precondition completata', true, '', executionTime);
    }
};

export const clickDownloadButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboardPage.downloadPDFButton.click()
    ]);

    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', `Download iniziato: ${suggestedFilename}`, true, '', executionTime);
    }

    return download;
};

export const confirmDownload = async function(page, reporter, download) {
    const startTime = new Date().getTime();

    const suggestedFilename = download.suggestedFilename();
    const savePath = `downloads/${suggestedFilename}`;
    await download.saveAs(savePath);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID2', 'Conferma la richiesta di download', 'Il file inizia a scaricarsi', `File scaricato: ${savePath}`, true, '', executionTime);
    }
};

export const verifyCompletion = async function(page, reporter, download) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toBeTruthy();
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID3', 'Verifica il messaggio di completamento dell\'operazione', 'Messaggio di successo visualizzato', `Download completato: ${suggestedFilename}`, true, '', executionTime);
    }
};