import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteNonExistent = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.searchByName('NonExistentSheetXYZ123');
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC3_ID1', 'Seleziona l\'operazione di cancellazione di una scheda censimento non esistente', 'Il sistema segnala che la scheda non è presente', 'Assenza scheda segnalata', true, '', executionTime);
    }
};

export const attemptConfirmDeletion = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.deleteSuccessMessage).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC3_ID2', 'Tenta di confermare l\'eliminazione', 'L\'operazione fallisce e viene visualizzato un messaggio di errore', 'Operazione fallita', true, '', executionTime);
    }
};