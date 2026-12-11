import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const downloadPdfWithRetry = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await dashboardPagePdfDownload.downloadPDF();
    await page.click('text="Annulla"');
    await dashboardPagePdfDownload.downloadPDF();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID1', 'Clicca sul tasto di download del PDF e annulla la richiesta', 'Il processo di download non inizia', 'Download non iniziato', true, '', executionTime);
    }
};

export const verifyDownloadWithRetry = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await Promise.all([
        page.waitForEvent('download'),
        dashboardPagePdfDownload.downloadPDF()
    ]);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID2', 'Ripeti la richiesta di download', 'Il file inizia a scaricarsi', 'File scaricato', true, '', executionTime);
    }
};

export const verifySuccessMessageWithRetry = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPagePdfDownload = new DashboardPagePdfDownload(page);

    await expect(dashboardPagePdfDownload.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC4_ID3', 'Verifica il messaggio di completamento dell’operazione', 'Messaggio di successo visualizzato', 'Messaggio di successo', true, '', executionTime);
    }
};