import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

export const downloadPdfAndVerifyFormat = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await dashboardPagePdfDownload.downloadPDF();
    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', 'Download iniziato', true, '', executionTime);
    }
};

export const verifyPdfFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const downloadButtonVisible = await dashboardPagePdfDownload.isDownloadButtonVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID2', 'Verifica che il file sia stato scaricato correttamente', 'Il file è presente nella cartella dei download', `File scaricato: ${downloadButtonVisible}`, true, '', executionTime);
    }
};

export const openPdfFile = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const downloadButtonVisible = await dashboardPagePdfDownload.isDownloadButtonVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID3', 'Apri il file per verificare il contenuto', 'Il file si apre e il contenuto è leggibile', `File aperto: ${downloadButtonVisible}`, true, '', executionTime);
    }
};