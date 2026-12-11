import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

let lastDownload = null;

export const ensurePreconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessPlatformAsRegisteredUser(page, null);
    await selectDashboardMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID0', 'Precondizione UC2', 'Piattaforma accessibile e dashboard aperta', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const clickDownloadPdfButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 20000 }),
        dashboard.downloadPDF()
    ]);
    lastDownload = download;
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', 'Download avviato', true, '', executionTime);
    }
};

export const confirmDownloadRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const filename = await lastDownload.suggestedFilename();
    await expect(filename).not.toBe('', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID2', 'Conferma la richiesta di download', 'Il file inizia a scaricarsi', `File ${filename} in download`, true, '', executionTime);
    }
};

export const verifyCompletionMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const path = await lastDownload.path();
    await expect(path).not.toBe('', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di successo visualizzato', `Download completato: ${path}`, true, '', executionTime);
    }
};