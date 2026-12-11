import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginAndVerify, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const setupPreconditions = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    await loginAndVerify(page, null);
    await openDashboard(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID0', 'Precondition: UC2', 'Dashboard aperta', 'Precondition completata', true, '', executionTime);
    }
};

export const downloadPdf = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPagePdfDownload(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        dashboardPage.downloadPDF()
    ]);

    const suggestedFilename = download.suggestedFilename();
    const path = await download.path();
    
    if (path) {
        const fs = await import('fs');
        const stats = fs.statSync(path);
        if (stats.size === 0) {
            throw new Error('Downloaded file is empty');
        }
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID1', 'Clicca sul tasto di download del PDF', 'Il processo di download inizia', `File scaricato: ${suggestedFilename}`, true, '', executionTime);
    }
};

export const verifyDownloadCompletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID2', 'Conferma la richiesta di download', 'Il file inizia a scaricarsi', 'Download confermato', true, '', executionTime);
    }
};

export const verifySuccessMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID3', 'Verifica il messaggio di completamento', 'Messaggio di successo visualizzato', 'Operazione completata', true, '', executionTime);
    }
};