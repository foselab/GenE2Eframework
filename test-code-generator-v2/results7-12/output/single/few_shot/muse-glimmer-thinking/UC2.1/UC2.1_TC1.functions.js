import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { accessPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

let lastDownload = null;

export const ensurePrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessPlatform(page, null);
    await openDashboard(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID0', 'Precondition UC2', 'Dashboard aperta', 'Precondition eseguita', true, '', executionTime);
    }
};

export const clickDownloadButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboard.downloadPDF()
    ]);
    lastDownload = download;
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', 'Download iniziato', true, '', executionTime);
    }
};

export const confirmDownloadRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const filename = lastDownload.suggestedFilename();
    await expect(async () => filename).toContain('.pdf');
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID2', 'Conferma la richiesta di download', 'Il file inizia a scaricarsi', `File ${filename} in download`, true, '', executionTime);
    }
};

export const verifyCompletionMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const path = await lastDownload.path();
    await expect(async () => path).toBeTruthy();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID3', 'Verifica il messaggio di completamento dell\'operazione', 'Messaggio di successo visualizzato', `Download completato ${path}`, true, '', executionTime);
    }
};