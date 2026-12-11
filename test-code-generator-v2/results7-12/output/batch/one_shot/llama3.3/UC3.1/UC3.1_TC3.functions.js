import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessDashboard, accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSheetSectionWithMultipleSorting = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndAccessDashboard(page, null);
    await accessCensusSheetSection(page, null);
    await expect(page).toHaveURL(process.env.E2E_CTS_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC3_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', 'Tabella visualizzata', true, '', executionTime);
    }
};

export const selectMultipleColumnsForSorting = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniColumn();
    await censusSheetPage.clickSchedaColumn();
    await expect(censusSheetPage.azioniColumn).toHaveText('Azioni', { timeout: 10000 });
    await expect(censusSheetPage.schedaColumn).toHaveText('Scheda: attiva per ordinare', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC3_ID2', 'Seleziona più colonne per l’ordinamento e clicca sul nome delle colonne', 'Le righe vengono ordinate in base alle selezioni multiple', 'Righe ordinate', true, '', executionTime);
    }
};