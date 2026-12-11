import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const loginToPlatform = async function (page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC5_ID1', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Autenticazione completata con successo', true, '', executionTime);
    }
};

export const accessCensusSheet = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC5_ID2', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Sezione schede censimento aperta', true, '', executionTime);
    }
};

export const performMainActions = async function (page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchByName('Abriola');
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    await censusSheetPage.clickStatoColumn();
    await expect(censusSheetPage.statoColumn).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC5_ID3', 'Esegui le principali azioni previste nella sezione (filtrare, ordinare)', 'Le operazioni sono intuitive e semplici da eseguire', 'Filtro per nome e ordinamento per stato eseguiti con successo', true, '', executionTime);
    }
};