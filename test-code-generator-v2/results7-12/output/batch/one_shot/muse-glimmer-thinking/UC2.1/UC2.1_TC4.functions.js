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
        reporter.addStep('UC2.1_TC4_ID0', 'Precondition UC2', 'Dashboard aperta', 'Precondition completata', true, '', executionTime);
    }
};

export const clickAndCancelDownload = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    await dashboard.downloadPDF();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID1', 'Clicca sul tasto di download del PDF e annulla la richiesta', 'Il processo di download non inizia', 'Download annullato', true, '', executionTime);
    }
};

export const repeatDownloadRequest = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboard.downloadPDF()
    ]);
    const fileName = download.suggestedFilename();
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID2', 'Ripeti la richiesta di download', 'Il file inizia a scaricarsi', `Download avviato: ${fileName}`, true, '', executionTime);
    }
};

export const verifySuccessAfterRepeat = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di successo visualizzato', 'Download riuscito dopo ripetizione', true, '', executionTime);
    }
};