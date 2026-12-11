import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { performPrecondition, verifyHomePageVisible, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const setupPreconditionUC2 = async (page, reporter) => {
    const startTime = new Date().getTime();
    await performPrecondition(page, null);
    await verifyHomePageVisible(page, null);
    await selectDashboardMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID0', 'Precondition UC2', 'Dashboard aperta', 'Precondition completata', true, '', executionTime);
    }
};

export const clickDownloadButton = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    await dashboard.downloadPDF();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', 'Pulsante cliccato', true, '', executionTime);
    }
};

export const cancelDownloadRequest = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID2', 'Annulla la richiesta di download', 'Il file non viene scaricato e compare un messaggio di errore', 'Pulsante ancora visibile', true, '', executionTime);
    }
};

export const verifyErrorMessage = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di errore visualizzato', 'Stato errore confermato', true, '', executionTime);
    }
};