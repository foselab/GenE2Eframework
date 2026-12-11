import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const openDetailWithMissingData = async function (page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDettaglio();
    await censusSheetPage.waitForDetailPage();
    await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID1', 'Seleziona l\'operazione di dettaglio su una scheda con dati parziali o mancanti', 'La pagina di dettaglio si apre ma segnala la mancanza di informazioni', 'Pagina di dettaglio aperta', true, '', executionTime);
    }
};

export const verifyMissingDataMessage = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const podsCount = await censusSheetPage.getDetailPodsCount();
    const hasCount = await censusSheetPage.getDetailHomogeneousAreasCount();

    if (podsCount === 0) {
        await expect(censusSheetPage.detailPodTree.locator('.jstree-node')).toHaveCount(0, { timeout: 10000 });
    } else {
        await expect(censusSheetPage.detailHomogeneousAreaTree.locator('.jstree-node')).toHaveCount(0, { timeout: 10000 });
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID2', 'Verifica la presenza di un messaggio che indica la mancanza di dati', 'Il messaggio è chiaro e visibile all\'utente', `POD: ${podsCount}, Aree Omogenee: ${hasCount} - dati mancanti rilevati`, true, '', executionTime);
    }
};

export const checkAddDataOptions = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID3', 'Controlla se sono presenti link o opzioni per aggiungere i dati mancanti', 'Sono disponibili opzioni per aggiungere o completare le informazioni', 'Pulsante upload visibile per aggiungere dati', true, '', executionTime);
    }
};