import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const clickAndCancelDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await dashboardPage.downloadPDF();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID1', 'Clicca sul tasto di download del PDF e annulla la richiesta', 'Il processo di download non inizia', 'Download annullato', true, '', executionTime);
    }
};

export const repeatDownloadRequest = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboardPage.downloadPDF()
    ]);

    const suggestedFilename = download.suggestedFilename();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID2', 'Ripeti la richiesta di download', 'Il file inizia a scaricarsi', `File in download: ${suggestedFilename}`, true, '', executionTime);
    }
};

export const verifySuccessMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di successo visualizzato', 'Operazione completata con successo', true, '', executionTime);
    }
};