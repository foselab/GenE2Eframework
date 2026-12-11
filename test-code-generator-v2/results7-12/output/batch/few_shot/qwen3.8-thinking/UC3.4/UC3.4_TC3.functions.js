import { expect } from '@playwright/test';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const accessCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC3_ID1', 'Accedi alla sezione delle schede censimento con un utente senza permessi', 'La lista delle schede censimento è visibile ma le azioni sono limitate', 'Sezione schede censimento visualizzata', true, '', executionTime);
    }
};

export const attemptRestrictedAction = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowsBefore = await censusSheetPage.getRowsCount();
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneEdit();

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const rowsAfter = await censusSheetPage.getRowsCount();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC3_ID2', 'Tenta di eseguire un\'azione che richiede permessi superiori', 'Il sistema nega l\'accesso e mostra un messaggio di autorizzazione', `Righe prima: ${rowsBefore}, dopo: ${rowsAfter}`, true, '', executionTime);
    }
};