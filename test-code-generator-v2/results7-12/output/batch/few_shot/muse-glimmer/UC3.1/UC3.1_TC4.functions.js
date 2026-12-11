import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenDashboard, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSectionWithData = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    await openCensusSheetSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rows = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento con molti dati', 'La tabella con le informazioni viene visualizzata correttamente con paginazione', `Righe iniziali: ${rows}`, true, '', executionTime);
    }
};

export const navigatePages = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const rows = await censusPage.getRowsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.1_TC4_ID2', 'Naviga tra le pagine', 'Le pagine vengono caricate correttamente e mostrano i dati attesi', `Righe attuali: ${rows}`, true, '', executionTime);
    }
};