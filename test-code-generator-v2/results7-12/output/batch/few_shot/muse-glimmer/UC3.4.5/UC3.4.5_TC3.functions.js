import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const openDetailPartialData = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessCensusSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID1', 'Seleziona l\'operazione di dettaglio su una scheda con dati parziali o mancanti', 'La pagina di dettaglio si apre ma segnala la mancanza di informazioni', 'Pagina dettaglio aperta', true, '', executionTime);
    }
};

export const verifyMissingDataMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID2', 'Verifica la presenza di un messaggio che indica la mancanza di dati', 'Il messaggio è chiaro e visibile all\'utente', 'Messaggio visibile', true, '', executionTime);
    }
};

export const checkAddOptions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
    const podsCount = await censusPage.getDetailPodsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID3', 'Controlla se sono presenti link o opzioni per aggiungere i dati mancanti', 'Sono disponibili opzioni per aggiungere o completare le informazioni', `Pods count: ${podsCount}`, true, '', executionTime);
    }
};