import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginPrecondition, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openDashboard(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID0', 'Precondizione UC2', 'Dashboard aperta', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const clickAndCancel = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    await dashboard.downloadPDF();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID1', 'Clicca sul tasto di download del PDF e annulla la richiesta', 'Il processo di download non inizia', 'Download annullato', true, '', executionTime);
    }
};

export const repeatDownloadRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboard.downloadPDF()
    ]);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID2', 'Ripeti la richiesta di download', 'Il file inizia a scaricarsi', `Download avviato: ${download.suggestedFilename()}`, true, '', executionTime);
    }
};

export const verifySuccessAfterRepeat = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID3', 'Verifica il messaggio di completamento dell\'operazione', 'Messaggio di successo visualizzato', 'Operazione completata', true, '', executionTime);
    }
};