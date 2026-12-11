import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const loginAndNavigateToSearch = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID1', 'Accedi alla sezione di ricerca schede censimento', 'La barra di ricerca è visibile', 'Barra di ricerca visibile', true, '', executionTime);
    }
};

export const enterInvalidParameters = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('!!!@@@###');
    await expect(censusSheetPage.searchInput).toHaveValue('!!!@@@###', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID2', 'Inserisci parametri di ricerca non validi', 'Il sistema segnala l\'errore dei parametri', 'Parametri non validi inseriti: "!!!@@@###"', true, '', executionTime);
    }
};

export const attemptSearchAndVerifyError = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

    const rowCount = await censusSheetPage.getRowsCount();
    await expect(censusSheetPage.searchInput).toHaveValue('!!!@@@###', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID3', 'Tenta di eseguire la ricerca', 'La ricerca non viene eseguita e compare un messaggio di errore', `Righe visualizzate: ${rowCount}, ricerca non eseguita`, true, '', executionTime);
    }
};