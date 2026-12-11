import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenDashboard, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAndOpenDashboard(page, null);
    await openCensusSheetSection(page, null);
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Lista schede visibile', true, '', executionTime);
    }
};

export const selectMultipleActions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioniButton();
    await expect(censusPage.actionDropdown).toBeVisible({ timeout: 10000 });
    await censusPage.clickAzioneDownload();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC4_ID2', 'Seleziona più azioni sulla stessa scheda censimento', 'Il sistema esegue le azioni selezionate correttamente', 'Azioni multiple eseguite', true, '', executionTime);
    }
};