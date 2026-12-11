import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openAndFillLoginForm, submitLoginForm, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginToPlatform = async function (page, reporter) {
    const startTime = new Date().getTime();

    await openAndFillLoginForm(page, null);
    await submitLoginForm(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC1_ID1', 'Accede alla piattaforma e si autentica', 'La dashboard principale viene visualizzata', 'Autenticazione completata con successo', true, '', executionTime);
    }
};

export const openCensusSheetSection = async function (page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);
    const censusSheetPage = new CensusSheetPage(page);

    await sidebarPage.clickCensusSheetLink();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC1_ID2', 'Seleziona la voce del menù laterale relativa alle schede censimento', 'La sezione delle schede censimento si apre correttamente', 'Sezione schede censimento visualizzata', true, '', executionTime);
    }
};