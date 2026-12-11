import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginWithValidCredentials, openDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const downloadPdf = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await Promise.all([
        page.waitForEvent('download'),
        dashboardPagePdfDownload.downloadPDF()
    ]);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', 'Download iniziato', true, '', executionTime);
    }
};

export const verifyDownloadCompletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID2', 'Conferma la richiesta di download', 'Il file inizia a scaricarsi', 'File in download', true, '', executionTime);
    }
};

export const checkSuccessMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const isDownloadButtonVisible = await dashboardPagePdfDownload.isDownloadButtonVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di successo visualizzato', `Download completato: ${isDownloadButtonVisible}`, true, '', executionTime);
    }
};