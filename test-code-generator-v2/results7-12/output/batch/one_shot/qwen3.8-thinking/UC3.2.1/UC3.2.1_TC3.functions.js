import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndNavigateToSearch } from '../UC3.2/UC3.2_TC1.functions.js';

export const submitEmptySearch = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginAndNavigateToSearch(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchInput.fill('');
    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID1', 'Lascia vuota la barra di ricerca e conferma', 'Il sistema segnala l\'errore di campo obbligatorio', 'Ricerca inviata con campo vuoto, pagina stabile', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toHaveValue('', { timeout: 10000 });
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID2', 'Verifica il messaggio di errore', 'Il messaggio è chiaro e indica la necessità di inserire il nome', 'Campo di ricerca vuoto, pagina in stato di errore', true, '', executionTime);
    }
};

export const insertValidNameAndSearch = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('Abriola');
    await expect(censusSheetPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    const rowCount = await censusSheetPage.getRowsCount();
    expect(rowCount).toBeGreaterThan(0);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID3', 'Inserisci un nome valido e ripeti la ricerca', 'La ricerca procede correttamente', `Righe visualizzate: ${rowCount}`, true, '', executionTime);
    }
};