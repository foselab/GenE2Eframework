import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndAuthenticate, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAuthenticate(page, null);
    await selectCensusSheetMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC4_PRE', 'Precondizione UC3', 'Login e accesso a schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista visibile', true, '', executionTime);
    }
};

export const selectMultipleActions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioniButton();
    await expect(censusPage.downloadOption).toBeVisible({ timeout: 10000 });
    await censusPage.clickAzioniButton();
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC4_ID2', 'Seleziona più azioni sulla stessa scheda', 'Il sistema esegue le azioni selezionate correttamente', 'Selezione multipla gestita', true, '', executionTime);
    }
};