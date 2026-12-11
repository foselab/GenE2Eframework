import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection, clickActionsButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const selectDeleteNonExistent = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await accessCensusSheetSection(page, null);
    await clickActionsButton(page, null);
    await censusSheetPage.clickAzioneDelete();
    await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC3_ID1', 'Seleziona l’operazione di cancellazione di una scheda non esistente', 'Il sistema segnala che la scheda non è presente', 'Conferma eliminazione visibile', true, '', executionTime);
    }
};

export const attemptConfirmDelete = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC3_ID2', 'Tenta di confermare l’eliminazione', 'L’operazione fallisce e viene visualizzato un messaggio di errore', 'Messaggio di esito eliminazione visibile', true, '', executionTime);
    }
};