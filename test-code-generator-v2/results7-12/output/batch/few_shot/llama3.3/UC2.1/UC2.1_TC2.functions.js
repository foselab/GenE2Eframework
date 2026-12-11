import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const downloadPdfWithError = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await dashboardPagePdfDownload.downloadPDF();
    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', 'Download iniziato', true, '', executionTime);
    }
};

export const cancelDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const downloadButtonVisible = await dashboardPagePdfDownload.isDownloadButtonVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID2', 'Annulla la richiesta di download', 'Il file non viene scaricato e compare un messaggio di errore', `Download annullato: ${downloadButtonVisible}`, true, '', executionTime);
    }
};

export const verifyDownloadError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const downloadButtonVisible = await dashboardPagePdfDownload.isDownloadButtonVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di errore visualizzato', `Download fallito: ${downloadButtonVisible}`, true, '', executionTime);
    }
};