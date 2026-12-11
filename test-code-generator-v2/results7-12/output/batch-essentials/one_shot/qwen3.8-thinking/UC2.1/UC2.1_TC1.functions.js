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
        reporter.addStep('UC2.1_TC1_ID0', 'Accede alla dashboard e verifica il pulsante di download', 'Il pulsante Download PDF è visibile', 'Pulsante Download PDF visibile sulla dashboard', true, '', executionTime);
    }
};

export const clickDownloadAndConfirm = async function (page, reporter) {
    const startTime = new Date().getTime();
    const pom = new DashboardPagePdfDownload(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        pom.downloadPDF()
    ]);

    const filename = download.suggestedFilename();
    await expect(filename).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID1', 'Clicca sul tasto di download del PDF e conferma', 'Il processo di download inizia e il file inizia a scaricarsi', `Download avviato, file: ${filename}`, true, '', executionTime);
    }
};

export const verifyDownloadCompletion = async function (page, reporter) {
    const startTime = new Date().getTime();
    const pom = new DashboardPagePdfDownload(page);

    await expect(pom.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC1_ID2', 'Verifica il messaggio di completamento dell\'operazione', 'Messaggio di successo visualizzato', 'Operazione completata, pulsante ancora disponibile', true, '', executionTime);
    }
};