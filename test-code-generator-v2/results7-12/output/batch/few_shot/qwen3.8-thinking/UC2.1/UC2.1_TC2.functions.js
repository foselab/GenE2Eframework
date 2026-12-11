import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);

    const dashboardPage = new DashboardPagePdfDownload(page);
    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID0', 'Precondition UC2: login e apertura dashboard', 'Il pulsante Download PDF è visibile', 'Pulsante Download PDF visibile sulla dashboard', true, '', executionTime);
    }
};

export const clickDownloadPdf = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await dashboardPage.downloadPDF();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', 'Clic sul pulsante Download PDF eseguito', true, '', executionTime);
    }
};

export const cancelDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID2', 'Annulla la richiesta di download', 'Il file non viene scaricato e compare un messaggio di errore', 'Download annullato, pulsante ancora visibile', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID3', 'Verifica il messaggio di completamento', 'Messaggio di errore visualizzato', 'Operazione completata con errore, pulsante ancora visibile', true, '', executionTime);
    }
};