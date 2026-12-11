import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSheetSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', 'Sezione schede censimento aperta', true, '', executionTime);
    }
};

export const selectMultipleActions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDownload();
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneEdit();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4_TC4_ID2', 'Seleziona più azioni sulla stessa scheda censimento', 'Il sistema esegue le azioni selezionate correttamente', 'Azioni multiple eseguite correttamente', true, '', executionTime);
    }
};