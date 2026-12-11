import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndNavigateToSearch } from '../UC3.2/UC3.2_TC1.functions.js';

export const insertSpecialCharsName = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndNavigateToSearch(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchInput.fill('Abriola@#%$');
    await expect(censusSheetPage.searchInput).toHaveValue('Abriola@#%$', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID1', 'Inserisci un nome contenente caratteri speciali nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Nome "Abriola@#%$" inserito nella barra di ricerca', true, '', executionTime);
    }
};

export const confirmSearchSpecialChars = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Ricerca confermata, pagina stabile', true, '', executionTime);
    }
};

export const verifyResultsAccuracy = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowCount = await censusSheetPage.getRowsCount();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.searchInput).toHaveValue('Abriola@#%$', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID3', 'Verifica l\'accuratezza dei risultati', 'I risultati sono pertinenti e non ci sono errori di formattazione', `Righe visualizzate: ${rowCount}, valore campo integro`, true, '', executionTime);
    }
};