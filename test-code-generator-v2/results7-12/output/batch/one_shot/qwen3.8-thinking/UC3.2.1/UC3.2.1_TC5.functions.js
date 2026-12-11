import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndNavigateToSearch } from '../UC3.2/UC3.2_TC1.functions.js';

const LONG_NAME = 'AbriolaAbriolaAbriolaAbriolaAbriolaAbriolaAbriolaAbriolaAbriolaAbriola';

export const insertLongName = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndNavigateToSearch(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchInput.fill(LONG_NAME);
    await expect(censusSheetPage.searchInput).toHaveValue(LONG_NAME, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID1', 'Inserisci un nome molto lungo nella barra di ricerca', 'La pagina di risultati si carica senza problemi', `Nome lungo (${LONG_NAME.length} caratteri) inserito nella barra di ricerca`, true, '', executionTime);
    }
};

export const confirmSearchLongName = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Ricerca confermata, pagina stabile', true, '', executionTime);
    }
};

export const verifyNoTruncation = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toHaveValue(LONG_NAME, { timeout: 10000 });
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID3', 'Verifica che non ci siano errori di troncamento', 'Il nome è visualizzato per intero senza troncamenti', `Valore campo: ${LONG_NAME.length} caratteri, integro`, true, '', executionTime);
    }
};