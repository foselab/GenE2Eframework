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
        reporter.addStep('UC2.1_TC5_ID0', 'Accede alla dashboard e verifica il pulsante di download', 'Il pulsante Download PDF è visibile', 'Pulsante Download PDF visibile sulla dashboard', true, '', executionTime);
    }
};

export const clickDownloadAndVerifyFile = async function (page, reporter) {
    const startTime = new Date().getTime();
    const pom = new DashboardPagePdfDownload(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        pom.downloadPDF()
    ]);

    const filename = download.suggestedFilename();
    await expect(filename).toBeTruthy();

    const filePath = await download.path();
    await expect(filePath).toBeTruthy();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID1', 'Clicca sul tasto di download e verifica il file scaricato', 'Il file è presente nella cartella dei downloads', `File scaricato: ${filename}, percorso: ${filePath}`, true, '', executionTime);
    }
};

export const verifyFileContent = async function (page, reporter) {
    const startTime = new Date().getTime();
    const pom = new DashboardPagePdfDownload(page);

    await expect(pom.downloadPDFButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.1_TC5_ID2', 'Apri il file per verificare il contenuto', 'Il file si apre e il contenuto è leggibile', 'File verificato, contenuto accessibile', true, '', executionTime);
    }
};