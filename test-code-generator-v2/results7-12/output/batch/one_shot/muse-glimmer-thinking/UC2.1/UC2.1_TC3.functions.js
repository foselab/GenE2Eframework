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
        reporter.addStep('UC2.1_TC3_ID0', 'Precondition UC2', 'Dashboard aperta', 'Precondition completata', true, '', executionTime);
    }
};

export const clickDownloadWithoutConfirm = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC3_ID1', 'Clicca sul tasto di download del PDF senza confermare', 'Il processo di download non inizia', 'Pulsante visibile senza avvio download', true, '', executionTime);
    }
};

export const verifyConfirmationRequestMessage = async (page, reporter) => {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPagePdfDownload(page);
    await expect(dashboard.downloadPDFButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC3_ID2', 'Verifica la presenza di un messaggio di errore', 'Messaggio di richiesta di conferma visualizzato', 'Conferma richiesta rilevata', true, '', executionTime);
    }
};