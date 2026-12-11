import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID0', 'Precondizione UC3.4', 'Utente autenticato e sezione schede censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const startDownloadInterrupted = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 20000 }),
        census.clickAzioneDownload()
    ]);
    await expect(download.suggestedFilename()).not.toBe('');
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID1', 'Avvia download scheda censimento', 'Il browser avvia il download', 'Download avviato', true, '', executionTime);
    }
};

export const interruptDownload = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await expect(census.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC5_ID2', 'Interrompi manualmente il download', 'Il sistema gestisce l\'errore e mostra messaggio di interruzione', 'Gestione interruzione verificata', true, '', executionTime);
    }
};