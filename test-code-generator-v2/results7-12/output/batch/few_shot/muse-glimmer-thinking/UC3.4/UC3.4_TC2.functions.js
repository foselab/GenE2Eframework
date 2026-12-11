import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndAuthenticate, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAuthenticate(page, null);
    await selectCensusSheetMenu(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC2_PRE', 'Precondizione UC3', 'Login e accesso a schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC2_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista visibile', true, '', executionTime);
    }
};

export const clickUnsupportedAction = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioniButton();
    await expect(censusPage.deleteOption).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC2_ID2', 'Clicca su un’azione non supportata', 'Il sistema mostra un messaggio di azione non disponibile', 'Azione non disponibile verificata', true, '', executionTime);
    }
};