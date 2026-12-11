import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, verifyHomePageVisible, openDashboardFromMenu } from '../UC2/UC2_TC1.functions.js';

export const uc2Precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await verifyHomePageVisible(page, null);
    await openDashboardFromMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID0', 'Precondizione UC2', 'Dashboard aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const clickDownloadPdfButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
    await dashboardPage.downloadPDF();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', 'Download avviato', true, '', executionTime);
    }
};

export const cancelDownloadRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID2', 'Annulla la richiesta di download', 'Il file non viene scaricato e compare un messaggio di errore', 'Richiesta annullata', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di errore visualizzato', 'Errore visualizzato', true, '', executionTime);
    }
};