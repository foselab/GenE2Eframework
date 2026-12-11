import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenCensusSheet } from '../UC3.2/UC3.2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const searchWithEmptyName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('');
    await censusSheetPage.searchInput.press('Enter');
    await expect(censusSheetPage.detailReadOnlyMessage).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID1', 'Lascia vuota la barra di ricerca e conferma', 'Il sistema segnala l’errore di campo obbligatorio', 'Errore di campo obbligatorio segnalato', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const message = await page.locator('.swal2-html-container').filter({ hasText: "Inserisci un nome" }).first().innerText();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID2', 'Verifica il messaggio di errore', 'Il messaggio è chiaro e indica la necessità di inserire il nome', message, true, '', executionTime);
    }
};

export const searchWithValidNameAfterError = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchByName('Abriola');
    await censusSheetPage.searchInput.press('Enter');
    await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID3', 'Inserisci un nome valido e ripeti la ricerca', 'La ricerca procede correttamente', 'Ricerca procede correttamente', true, '', executionTime);
    }
};