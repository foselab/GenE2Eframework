import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndAccessCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openCensusSheetDetailPageWithMissingData = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAccessCensusSheet(page, null);
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioneDettaglio();
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID1', 'Seleziona l’operazione di dettaglio su una scheda con dati parziali o mancanti', 'La pagina di dettaglio si apre ma segnala la mancanza di informazioni', 'Pagina di dettaglio aperta con messaggio di mancanza di informazioni', true, '', executionTime);
    }
};

export const verifyMissingDataMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.detailReadOnlyMessage).toContainText('Dati non disponibili', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID2', 'Verifica la presenza di un messaggio che indica la mancanza di dati', 'Il messaggio è chiaro e visibile all’utente', 'Messaggio di mancanza di dati visibile', true, '', executionTime);
    }
};

export const verifyAddDataOptions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID3', 'Controlla se sono presenti link o opzioni per aggiungere i dati mancanti', 'Sono disponibili opzioni per aggiungere o completare le informazioni', 'Opzioni per aggiungere dati visibili', true, '', executionTime);
    }
};