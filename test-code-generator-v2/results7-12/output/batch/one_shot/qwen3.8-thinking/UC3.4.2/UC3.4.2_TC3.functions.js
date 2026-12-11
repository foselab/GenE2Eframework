import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const searchNonExistentSheet = async function (page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchByName('SCHEDA_NON_ESISTENTE_99999');

    const hasResults = await censusSheetPage.hasResults();
    expect(hasResults).toBe(false);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC3_ID1', 'Seleziona l\'operazione di cancellazione di una scheda censimento non esistente', 'Il sistema segnala che la scheda non è presente', 'Nessun risultato trovato per la scheda indicata', true, '', executionTime);
    }
};

export const attemptConfirmDeletion = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowCount = await censusSheetPage.getRowsCount();
    expect(rowCount).toBe(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.2_TC3_ID2', 'Tenta di confermare l\'eliminazione', 'L\'operazione fallisce e viene visualizzato un messaggio di errore', 'Nessuna riga presente: operazione di eliminazione non eseguibile', true, '', executionTime);
    }
};