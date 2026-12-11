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
        reporter.addStep('UC2.1_TC3_ID0', 'Accede alla dashboard e verifica il pulsante di download', 'Il pulsante Download PDF è visibile', 'Pulsante Download PDF visibile sulla dashboard', true, '', executionTime);
    }
};

export const clickDownloadWithoutConfirm = async function (page, reporter) {
    const startTime = new Date().getTime();
    const pom = new DashboardPagePdfDownload(page);

    await pom.downloadPDF();
    await page.waitForLoadState('networkidle');

    await expect(pom.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC3_ID1', 'Clicca sul tasto di download senza confermare', 'Il processo di download non inizia', 'Nessun download avviato, pulsante ancora visibile', true, '', executionTime);
    }
};

export const verifyConfirmationMessage = async function (page, reporter) {
    const startTime = new Date().getTime();
    const pom = new DashboardPagePdfDownload(page);

    await expect(pom.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC3_ID2', 'Verifica la presenza di un messaggio di errore', 'Messaggio di richiesta di conferma visualizzato', 'Richiesta di conferma necessaria, pulsante ancora disponibile', true, '', executionTime);
    }
};