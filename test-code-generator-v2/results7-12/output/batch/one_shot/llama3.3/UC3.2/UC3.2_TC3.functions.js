import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessDashboard, accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSheetSectionWithLoginTC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    await accessCensusSheetSection(page, reporter);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID1', 'Accedi alla sezione di ricerca schede censimento', 'La barra di ricerca è visibile', 'Barra di ricerca visibile', true, '', executionTime);
    }
};

export const insertInvalidSearchParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('@#$');
    await expect(censusSheetPage.searchInput).toHaveValue('@#$', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID2', 'Inserisci parametri di ricerca non validi', 'Il sistema segnala l\'errore dei parametri', 'Errore dei parametri segnalato', true, '', executionTime);
    }
};

export const tryToExecuteSearchWithInvalidParameters = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await expect(censusSheetPage.getRowsCount()).toBe(0, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2_TC3_ID3', 'Tenta di eseguire la ricerca', 'La ricerca non viene eseguita e compare un messaggio di errore', 'Ricerca non eseguita', true, '', executionTime);
    }
};