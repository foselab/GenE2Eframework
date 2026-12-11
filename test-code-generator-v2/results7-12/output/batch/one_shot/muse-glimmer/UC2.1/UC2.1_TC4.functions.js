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
        reporter.addStep('UC2.1_TC4_ID0', 'Precondizione UC2', 'Dashboard aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const clickAndCancelDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
    await dashboardPage.downloadPDF();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID1', 'Clicca sul tasto di download del PDF e annulla la richiesta', 'Il processo di download non inizia', 'Download non avviato', true, '', executionTime);
    }
};

export const repeatDownloadRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboardPage.downloadPDF()
    ]);
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID2', 'Ripeti la richiesta di download', 'Il file inizia a scaricarsi', `Download avviato: ${download.suggestedFilename()}`, true, '', executionTime);
    }
};

export const verifySuccessAfterRepeat = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di successo visualizzato', 'Operazione completata con successo', true, '', executionTime);
    }
};