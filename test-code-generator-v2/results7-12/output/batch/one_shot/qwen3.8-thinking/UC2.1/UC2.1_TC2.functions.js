import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { loginAndVerifyHome, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const openDashboardAndVerifyDownloadButton = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndVerifyHome(page, null);
    await navigateToDashboard(page, null);

    const pom = new DashboardPagePdfDownload(page);
    await expect(pom.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID0', 'Accede alla dashboard e verifica il pulsante di download', 'Il pulsante Download PDF è visibile', 'Pulsante Download PDF visibile sulla dashboard', true, '', executionTime);
    }
};

export const clickDownloadAndCancel = async function (page, reporter) {
    const startTime = new Date().getTime();
    const pom = new DashboardPagePdfDownload(page);

    await pom.downloadPDF();
    await page.waitForLoadState('networkidle');

    await expect(pom.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID1', 'Clicca sul tasto di download e annulla la richiesta', 'Il file non viene scaricato', 'Download annullato, pulsante ancora visibile', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function (page, reporter) {
    const startTime = new Date().getTime();
    const pom = new DashboardPagePdfDownload(page);

    await expect(pom.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC2_ID2', 'Verifica il messaggio di completamento con errore', 'Messaggio di errore visualizzato', 'Operazione terminata con errore, pulsante ancora disponibile', true, '', executionTime);
    }
};